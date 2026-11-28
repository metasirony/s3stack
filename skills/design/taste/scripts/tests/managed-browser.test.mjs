import test from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { fork } from 'node:child_process';
import { mkdtemp, writeFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ManagedCdp } from '../run-in-agent-browser.mjs';

function setup() {
  const calls = [], replies = [];
  const cdp = new EventEmitter();
  cdp.send = async (method, params) => {
    calls.push({ method, params });
    if (method === 'Target.createTarget') return { targetId: 'owned-tab' };
    if (method === 'Target.attachToTarget') return { sessionId: 'owned-session' };
    return {};
  };
  cdp.detach = async () => {};
  return { bridge: new ManagedCdp(cdp, reply => replies.push(reply)), cdp, calls, replies };
}

test('a standalone Browser.close request closes only tabs created by this check', async () => {
  const { bridge, calls } = setup();
  await bridge.request({ id: 1, method: 'Target.createTarget', params: { url: 'about:blank', newWindow: true } });
  await bridge.request({ id: 2, method: 'Browser.close' });
  assert.equal(calls[0].params.background, true);
  assert.equal(calls[0].params.newWindow, false);
  assert.deepEqual(calls.filter(call => call.method === 'Target.closeTarget').map(call => call.params.targetId), ['owned-tab']);
  assert.equal(calls.some(call => call.method === 'Browser.close'), false);
});

test('attaching to or closing another task\'s tab is rejected without sending CDP', async () => {
  const { bridge, calls, replies } = setup();
  for (const method of ['Target.attachToTarget', 'Target.closeTarget']) {
    await bridge.request({ id: 1, method, params: { targetId: 'user-tab' } });
    assert.match(replies.at(-1).error.message, /not owned/);
  }
  assert.equal(calls.length, 0);
});

test('page sessions cannot smuggle a browser-wide command', async () => {
  const { bridge, calls, replies } = setup();
  bridge.sessions.add('owned-session');
  await bridge.request({ id: 7, sessionId: 'owned-session', method: 'Browser.close' });
  assert.match(replies[0].error.message, /ownership-checked/);
  assert.equal(calls.length, 0);
});

test('page CDP responses keep their original ids and session attribution', async () => {
  const { bridge, cdp, calls, replies } = setup();
  bridge.sessions.add('owned-session');
  await bridge.request({ id: 12, sessionId: 'owned-session', method: 'Runtime.evaluate', params: { expression: '2 + 2' } });
  assert.equal(calls[0].method, 'Target.sendMessageToTarget');
  cdp.emit('Target.receivedMessageFromTarget', { sessionId: 'unrelated-session', message: '{"id":12,"result":{}}' });
  assert.equal(replies.length, 0);
  cdp.emit('Target.receivedMessageFromTarget', { sessionId: 'owned-session', message: '{"id":12,"result":{"value":4}}' });
  assert.deepEqual(replies[0], { id: 12, result: { value: 4 }, sessionId: 'owned-session' });
});

test('a checker stays alive while awaiting a browser response without another open handle', async () => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'taste-ipc-lifetime-'));
  const fixture = path.join(dir, 'checker.mjs');
  await writeFile(fixture, `
    const ws = new WebSocket('taste-managed://browser');
    ws.onopen = () => ws.send(JSON.stringify({id: 1, method: 'Browser.getVersion'}));
    ws.onmessage = event => {
      const reply = JSON.parse(event.data);
      if (reply.id === 1) { console.log(reply.result.product); ws.close(); }
    };
  `);
  const child = fork(fixture, [], {
    env: { ...process.env, TASTE_MANAGED_BROWSER: '1' },
    execArgv: ['--import', fileURLToPath(new URL('../managed-browser.mjs', import.meta.url))],
    stdio: ['ignore', 'pipe', 'pipe', 'ipc'],
  });
  let output = '', errors = '';
  child.stdout.on('data', data => { output += data; });
  child.stderr.on('data', data => { errors += data; });
  const guard = setTimeout(() => child.kill('SIGKILL'), 5000);
  child.on('message', message => {
    if (message.kind !== 'taste-browser:request') return;
    setTimeout(() => {
      if (child.connected) child.send({ kind: 'taste-browser:message', socketId: message.socketId,
        message: { id: 1, result: { product: 'managed-browser-replied' } } });
    }, 50);
  });
  try {
    const code = await new Promise(resolve => child.once('close', resolve));
    assert.equal(code, 0, errors);
    assert.equal(output.trim(), 'managed-browser-replied');
  } finally {
    clearTimeout(guard); child.kill(); await rm(dir, { recursive: true, force: true });
  }
});

test('cancelling a coordinator before a browser connects closes the waiting process', async () => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'taste-wait-cancel-'));
  const child = fork(fileURLToPath(new URL('../run-in-agent-browser.mjs', import.meta.url)), [
    '--check', 'interface', '--cwd', dir, '--browser-code', path.join(dir, 'browser.js'),
  ], { stdio: ['ignore', 'pipe', 'pipe', 'ipc'] });
  let output = '', errors = '';
  child.stdout.on('data', data => {
    output += data;
    if (output.includes('waiting for configured browser tool')) child.kill('SIGTERM');
  });
  child.stderr.on('data', data => { errors += data; });
  const guard = setTimeout(() => child.kill('SIGKILL'), 5000);
  try {
    const [code, signal] = await new Promise(resolve => child.once('close', (...values) => resolve(values)));
    assert.equal(signal, null);
    assert.equal(code, 2);
    assert.match(errors, /interrupted/);
  } finally {
    clearTimeout(guard); child.kill(); await rm(dir, { recursive: true, force: true });
  }
});
