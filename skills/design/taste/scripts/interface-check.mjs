#!/usr/bin/env node
// Common rendered checks for working interfaces. Run via run-in-agent-browser.mjs.
import fs from 'node:fs/promises';
import path from 'node:path';
import http from 'node:http';
import { managedBrowserUrl } from './managed-browser.mjs';

const args = process.argv.slice(2);
const opt = (key, fallback) => {
  const i = args.indexOf('--' + key);
  if (i < 0) return fallback;
  if (!args[i + 1] || args[i + 1].startsWith('--')) throw new Error(`--${key} needs a value`);
  return args[i + 1];
};
const target = args[0];
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const checks = ['overflow-x', 'a11y-name', 'field-label', 'img-alt', 'image-load',
  'tabindex', 'duplicate-id', 'lang', 'title', 'heading-order', 'tap-size', 'runtime'];
const report = { mode: 'interface', page: target, widths: [], checks: {},
  notApplicable: ['packaging hero', 'screen-sized sections', 'photography quotas',
    'hero entrance and decorative moments', 'marketing copy lint'],
  manual: ['task completion and navigation', 'keyboard and focus', 'contrast',
    'zoom and localization', 'loading/empty/error/recovery', 'reduced motion'] };
let server, ws, code = 0;
const pending = new Map();
const guard = setTimeout(() => {
  console.error('interface-check: timed out');
  process.exit(2);
}, 180000);

function inspect() {
  const findings = [];
  const selector = el => {
    if (el.id) return '#' + CSS.escape(el.id);
    const parts = [];
    while (el?.tagName && parts.length < 5) {
      const tag = el.tagName.toLowerCase();
      const siblings = el.parentElement ? [...el.parentElement.children].filter(e => e.tagName === el.tagName) : [el];
      parts.unshift(tag + (siblings.length > 1 ? `:nth-of-type(${siblings.indexOf(el) + 1})` : ''));
      el = el.parentElement;
    }
    return parts.join(' > ');
  };
  const add = (check, el, msg, fix, sev = 'FAIL') => findings.push({ check, sel: selector(el), msg, fix, sev });
  const visible = el => {
    const r = el.getBoundingClientRect(), style = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && style.visibility !== 'hidden' && style.display !== 'none';
  };
  const textAlternative = el => {
    const ids = el.getAttribute('aria-labelledby');
    if (ids) {
      const label = ids.split(/\s+/).map(id => document.getElementById(id)?.textContent || '').join(' ').trim();
      if (label) return label;
    }
    if (el.getAttribute('aria-label')?.trim()) return el.getAttribute('aria-label').trim();
    if (el.labels?.length) {
      const label = [...el.labels].map(label => label.textContent).join(' ').trim();
      if (label) return label;
    }
    if (el.matches('input[type=submit],input[type=reset]')) return el.value || el.type;
    if (el.matches('input[type=button]')) return el.value.trim();
    if (el.matches('input[type=image]')) return el.alt.trim();
    return (el.textContent?.trim() || [...el.querySelectorAll('img[alt]')].map(img => img.alt).join(' ').trim() || el.getAttribute('title')?.trim() || '');
  };
  if (document.documentElement.scrollWidth > document.documentElement.clientWidth + 1)
    add('overflow-x', document.documentElement, 'The page scrolls sideways.', 'Contain wide content in its own usable scroll area or adapt the layout.');
  if (!document.documentElement.lang.trim()) add('lang', document.documentElement, 'Document language is missing.', 'Set the actual document language.');
  if (!document.title.trim()) add('title', document.documentElement, 'Page title is missing.', 'Name this route and product in the document title.');
  const ids = new Set();
  for (const el of document.querySelectorAll('[id]')) {
    if (!el.id) continue;
    if (ids.has(el.id)) add('duplicate-id', el, `Duplicate id: ${el.id}`, 'Give elements unique ids and update their references.');
    ids.add(el.id);
  }
  for (const el of document.querySelectorAll('[tabindex]')) if (visible(el) && Number(el.getAttribute('tabindex')) > 0)
    add('tabindex', el, 'Positive tabindex changes the natural focus order.', 'Use DOM order and tabindex 0/-1 where appropriate.');
  for (const img of document.querySelectorAll('img')) if (visible(img)) {
    if (!img.hasAttribute('alt') && !['presentation', 'none'].includes(img.getAttribute('role')) && img.getAttribute('aria-hidden') !== 'true')
      add('img-alt', img, 'Image has no text alternative.', 'Use descriptive alt text, or empty alt for decoration.');
    if (img.currentSrc && img.complete && img.naturalWidth === 0)
      add('image-load', img, 'Image failed to load.', 'Fix the source or provide a working fallback.');
  }
  const controls = document.querySelectorAll('a[href],button,input:not([type=hidden]),select,textarea,[role=button],[role=link],[role=tab],[role=switch],[role=checkbox],[role=radio],summary');
  for (const el of controls) if (visible(el) && !el.closest('[inert]')) {
    // Input values and option text are data, never field labels.
    const field = el.matches('input:not([type=button]):not([type=submit]):not([type=reset]):not([type=image]),select,textarea');
    const labelled = el.getAttribute('aria-label')?.trim() ||
      el.getAttribute('aria-labelledby')?.split(/\s+/).some(id => document.getElementById(id)?.textContent.trim()) ||
      [...(el.labels || [])].some(label => label.textContent.trim()) || el.getAttribute('title')?.trim();
    if (field ? !labelled : !textAlternative(el))
      add(field ? 'field-label' : 'a11y-name', el, field ? 'Field has no label.' : 'Control has no accessible name.', field ? 'Provide a persistent label associated with the field.' : 'Give the control a name matching its action.');
    const r = el.getBoundingClientRect();
    if (innerWidth <= 600 && (r.width < 24 || r.height < 24) && !el.matches('a'))
      add('tap-size', el, `Small control (${Math.round(r.width)}×${Math.round(r.height)}px).`, 'Inspect target spacing; provide a usable touch target.', 'WARN');
  }
  let level = 0;
  for (const el of document.querySelectorAll('h1,h2,h3,h4,h5,h6')) if (visible(el)) {
    const next = Number(el.tagName[1]);
    if (level && next > level + 1) add('heading-order', el, `Heading jumps from h${level} to h${next}.`, 'Use a semantic heading hierarchy.', 'WARN');
    level = next;
  }
  return findings;
}

try {
  if (!target || target.startsWith('--')) throw new Error('Supply a local page or dev-server URL as the first argument.');
  const widths = opt('widths', '1440,390,320').split(',').map(Number);
  if (!widths.length || widths.some(w => !Number.isInteger(w) || w < 240 || w > 7680)) throw new Error('Invalid viewport widths.');
  let url = target;
  if (/^https?:\/\//i.test(target)) {
    const host = new URL(target).hostname;
    if (!/^(localhost|127\.0\.0\.1|\[::1\])$/.test(host) && !/\.(localhost|test)$/.test(host)) throw new Error('Check a local page or dev server.');
  } else {
    let file = path.resolve(target);
    if ((await fs.stat(file)).isDirectory()) file = path.join(file, 'index.html');
    await fs.access(file);
    const root = await fs.realpath(path.resolve(opt('root', path.dirname(file))));
    const relative = path.relative(root, file);
    if (relative.startsWith('..') || path.isAbsolute(relative)) throw new Error('Page is outside --root.');
    const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2' };
    server = http.createServer(async (req, res) => {
      try {
        let requestFile = path.resolve(root, '.' + decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
        if ((await fs.stat(requestFile)).isDirectory()) requestFile = path.join(requestFile, 'index.html');
        const real = await fs.realpath(requestFile), rel = path.relative(root, real);
        if (rel.startsWith('..') || path.isAbsolute(rel)) { res.writeHead(403).end(); return; }
        const data = await fs.readFile(real);
        res.writeHead(200, { 'Content-Type': mime[path.extname(real)] || 'application/octet-stream', 'Cache-Control': 'no-store' }).end(data);
      } catch { res.writeHead(404).end(); }
    });
    await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
    url = `http://127.0.0.1:${server.address().port}/${relative.split(path.sep).map(encodeURIComponent).join('/')}`;
  }
  ws = new WebSocket(managedBrowserUrl());
  await new Promise((resolve, reject) => { ws.addEventListener('open', resolve, { once: true }); ws.addEventListener('error', reject, { once: true }); });
  let id = 0;
  const errors = [];
  let onLoad;
  ws.addEventListener('message', event => {
    const m = JSON.parse(event.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    if (m.method === 'Page.loadEventFired') onLoad?.();
  });
  const send = async (method, params = {}, sessionId) => {
    const reply = await new Promise(resolve => { const n = ++id; pending.set(n, resolve); ws.send(JSON.stringify({ id: n, method, params, sessionId })); });
    if (reply.error) throw new Error(`${method}: ${reply.error.message}`);
    return reply.result;
  };
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const S = (method, params) => send(method, params, sessionId);
  const evaluate = async expression => {
    const r = await S('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  };
  await S('Page.enable'); await S('Runtime.enable');
  for (const width of widths) {
    const height = width < 600 ? 844 : 900;
    await S('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 600 });
    let loadTimer;
    const loaded = new Promise(resolve => { onLoad = resolve; loadTimer = setTimeout(resolve, 20000); });
    const navigation = await S('Page.navigate', { url });
    if (navigation.errorText) throw new Error(navigation.errorText);
    await loaded;
    clearTimeout(loadTimer); onLoad = null;
    await evaluate(`new Promise((resolve,reject) => { const start=Date.now(); (function ready(){ if(document.readyState==='complete') resolve(); else if(Date.now()-start>20000) reject(new Error('Page did not load')); else setTimeout(ready,50); })(); })`);
    await evaluate('document.fonts?.ready.then(() => true) || true');
    await sleep(500);
    const findings = await evaluate(`(${inspect.toString()})()`);
    for (const msg of errors.splice(0)) findings.push({ check: 'runtime', sev: 'FAIL', sel: '(page)', msg, fix: 'Fix the runtime exception and repeat the affected flow.' });
    report.widths.push({ width, height, findings });
  }
  await send('Browser.close');
} catch (error) {
  report.error = error.message; code = 2;
} finally {
  clearTimeout(guard);
  ws?.close();
  server?.closeAllConnections();
  if (server) await new Promise(resolve => server.close(resolve));
}
const findings = report.widths.flatMap(w => w.findings);
report.counts = { FAIL: findings.filter(f => f.sev === 'FAIL').length, WARN: findings.filter(f => f.sev === 'WARN').length };
for (const check of checks) {
  const rows = findings.filter(f => f.check === check);
  report.checks[check] = code === 2 ? 'incomplete' : rows.some(f => f.sev === 'FAIL') ? 'FAIL' : rows.length ? 'WARN' : 'PASS';
}
try {
  const out = opt('out');
  if (out) { await fs.mkdir(out, { recursive: true }); await fs.writeFile(path.join(out, 'report.json'), JSON.stringify(report, null, 2) + '\n'); }
} catch (error) { report.error = error.message; code = 2; }
console.log(JSON.stringify(report, null, 2));
process.exit(code || (report.counts.FAIL ? 1 : 0));
