// Start this coordinator locally, then pass its generated browser-code file to
// Executor Agent Browser browser_run_code_unsafe on the same machine.
// The existing checkers run as child processes; CDP travels over IPC through the
// already controlled browser. Only targets created by this run may be modified.
import { fork } from 'node:child_process';
import http from 'node:http';
import { randomUUID } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const scripts = {
  moments: path.join(here, 'moments.mjs'),
  effects: path.join(here, 'effects.mjs'),
  icons: path.join(here, 'icons.mjs'),
  scenes: path.join(here, '../assets/scenes/_demo/shoot.mjs'),
  posters: path.join(here, '../assets/objects/product-render/make-posters.mjs'),
  backgrounds: path.join(here, '../assets/backgrounds/check.mjs'),
  interface: path.join(here, 'interface-check.mjs'),
  consistency: path.join(here, 'consistency.mjs'),
  layout: path.join(here, '../assets/layout/check.mjs'),
  screenshot: path.join(here, 'shoot.mjs'),
  performance: path.join(here, 'perf.mjs'),
  gate: path.join(here, 'gate.mjs'),
};

export class ManagedCdp {
  constructor(cdp, emit) {
    this.cdp = cdp;
    this.emit = emit;
    this.targets = new Set();
    this.sessions = new Set();
    cdp.on('Target.receivedMessageFromTarget', ({ sessionId, message }) => {
      if (this.sessions.has(sessionId)) this.emit({ ...JSON.parse(message), sessionId });
    });
  }
  async request(message) {
    const { id, method, params = {}, sessionId } = message;
    try {
      if (sessionId) {
        if (!this.sessions.has(sessionId)) throw new Error('CDP session is not owned by this check.');
        if (/^(Browser|Target)\./.test(method)) throw new Error('Browser-wide commands require the ownership-checked route.');
        await this.cdp.send('Target.sendMessageToTarget', {
          sessionId, message: JSON.stringify({ id, method, params }),
        });
        return; // The response arrives through Target.receivedMessageFromTarget.
      }
      let result;
      if (method === 'Target.createTarget') {
        result = await this.cdp.send(method, { ...params, newWindow: false, background: true });
        this.targets.add(result.targetId);
      } else if (method === 'Target.attachToTarget') {
        if (!this.targets.has(params.targetId)) throw new Error('Target is not owned by this check.');
        result = await this.cdp.send(method, { ...params, flatten: false });
        this.sessions.add(result.sessionId);
      } else if (method === 'Target.closeTarget') {
        if (!this.targets.has(params.targetId)) throw new Error('Target is not owned by this check.');
        result = await this.cdp.send(method, params);
        this.targets.delete(params.targetId);
      } else if (method === 'Target.detachFromTarget') {
        if (!this.sessions.has(params.sessionId)) throw new Error('Session is not owned by this check.');
        result = await this.cdp.send(method, params);
        this.sessions.delete(params.sessionId);
      } else if (method === 'Browser.close') {
        // Original standalone engines close their browser. Here, close only
        // this run's tabs; the persistent browser and other tabs stay alive.
        await this.closeTargets();
        result = {};
      } else if (method === 'Browser.getVersion' || method === 'SystemInfo.getInfo') {
        result = await this.cdp.send(method, params);
      } else {
        throw new Error(`Browser-wide command is not allowed by this adapter: ${method}`);
      }
      this.emit({ id, result });
    } catch (error) {
      this.emit({ id, error: { message: error.message } });
    }
  }
  async closeTargets() {
    for (const targetId of this.targets) {
      await this.cdp.send('Target.closeTarget', { targetId }).catch(() => {});
    }
    this.targets.clear();
    this.sessions.clear();
  }
  async close() {
    await this.closeTargets();
    await this.cdp.detach().catch(() => {});
  }
}

export async function start(options = {}) {
  const { check, args = [], cwd, outputFile, browserCodeFile, timeoutMs = 540000 } = options;
  if (!Object.hasOwn(scripts, check)) throw new Error(`Unknown Taste check: ${check}`);
  if (!path.isAbsolute(cwd || '')) throw new Error('Supply an absolute project cwd.');
  if (!path.isAbsolute(browserCodeFile || '')) throw new Error('Supply an absolute browser-code output path.');
  if (!Array.isArray(args) || args.some(arg => typeof arg !== 'string')) throw new Error('args must be strings.');
  const preload = pathToFileURL(path.join(here, 'managed-browser.mjs')).href;
  const queue = [];
  let child, startChild, timer, result = null, stdout = '', stderr = '', timedOut = false;
  let resolveCompleted, rejectCompleted, acknowledge;
  const completed = new Promise((resolve,reject)=>{resolveCompleted=resolve;rejectCompleted=reject;});
  const delivered = new Promise(resolve=>{acknowledge=resolve;});
  let waiting = null;
  const jobId = randomUUID();
  const append = (old, value) => (old + value).slice(-4 * 1024 * 1024);
  const respond = (res, body, status = 200) => { res.writeHead(status, {'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(body)); };
  const flush = () => {
    if (!waiting || (!queue.length && !result)) return;
    const {res, timer} = waiting; waiting = null; clearTimeout(timer);
    if(result && !queue.length){respond(res,{done:true,result});acknowledge();}
    else respond(res,{messages:queue.splice(0,64)});
  };
  const server = http.createServer(async (req, res) => {
    // The bridge is local-only, accepts no browser-origin requests, and serves
    // no files. A per-run path isolates concurrent coordinators.
    if (req.headers.origin || req.url !== `/${jobId}/next` && req.url !== `/${jobId}/reply`) return respond(res,{error:'not found'},404);
    if (req.method === 'GET' && req.url.endsWith('/next')) {
      if (waiting) return respond(res,{error:'another browser controller is connected'},409);
      if (!child) startChild();
      if (queue.length) return respond(res,{messages:queue.splice(0,64)});
      if (result) {respond(res,{done:true,result});acknowledge();return;}
      const timer=setTimeout(()=>{if(waiting?.res===res){waiting=null;respond(res,{messages:[]});}},1000);
      waiting={res,timer};
      req.on('close',()=>{if(waiting?.res===res){clearTimeout(waiting.timer);waiting=null;}});
      return;
    }
    if (req.method === 'POST' && req.url.endsWith('/reply')) {
      try {
        let text='';
        for await (const chunk of req) { text+=chunk;if(text.length>32*1024*1024)throw new Error('reply too large'); }
        const message=JSON.parse(text);
        if (message.kind!=='taste-browser:message' || typeof message.socketId!=='string')throw new Error('invalid browser reply');
        if (child?.connected) child.send(message);
        respond(res,{ok:true});
      } catch(error) { respond(res,{error:error.message},400); }
      return;
    }
    respond(res,{error:'method not allowed'},405);
  });
  await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
  const base=`http://127.0.0.1:${server.address().port}/${jobId}`;
  const pump=`async (page) => {
    const ManagedCdp = ${ManagedCdp.toString()};
    const base = ${JSON.stringify(base)};
    const connections = new Map(), pending = new Set();
    const reply = (socketId, message) => {
      const work = page.request.post(base + '/reply', {data:{kind:'taste-browser:message',socketId,message}}).then(response=>{if(!response.ok())throw new Error('Taste reply HTTP '+response.status());});
      pending.add(work);work.finally(()=>pending.delete(work));return work;
    };
    try {
      for (;;) {
        const response=await page.request.get(base+'/next',{timeout:15000});
        if(!response.ok())throw new Error('Taste queue HTTP '+response.status());
        const batch=await response.json();
        if(batch.done){await Promise.all([...pending]);const r=batch.result;return {check:r.check,backend:r.backend,code:r.code,timedOut:r.timedOut,stdout:r.stdout.slice(-4000),stderr:r.stderr.slice(-2000)};}
        for(const message of batch.messages){
          const {socketId}=message;
          if(!connections.has(socketId))connections.set(socketId,new ManagedCdp(await page.context().browser().newBrowserCDPSession(), value=>reply(socketId,value)));
          const connection=connections.get(socketId);
          if(message.kind==='taste-browser:close'){await connection.close();connections.delete(socketId);}
          else await connection.request(message.message);
        }
      }
    } finally {
      for(const connection of connections.values())await connection.close();
      await Promise.allSettled([...pending]);
    }
  }`;
  await fs.mkdir(path.dirname(browserCodeFile),{recursive:true});
  await fs.writeFile(browserCodeFile,pump);
  const stop=()=>{
    if(!child || child.exitCode!==null||child.signalCode)return;
    if(process.platform!=='win32'){try{process.kill(-child.pid,'SIGKILL');return;}catch{}}
    child.kill('SIGKILL');
  };
  startChild = () => {
  child = fork(scripts[check], args, {
    cwd, execArgv: ['--import', preload],
    env: { ...process.env, TASTE_MANAGED_BROWSER: '1', NODE_OPTIONS: `${process.env.NODE_OPTIONS || ''} --import=${preload}`.trim() },
    stdio: ['ignore', 'pipe', 'pipe', 'ipc'],
    detached: process.platform !== 'win32',
  });
  child.stdout.on('data',data=>{stdout=append(stdout,data);});
  child.stderr.on('data',data=>{stderr=append(stderr,data);});
  child.on('message',message=>{if(message?.kind?.startsWith('taste-browser:')){queue.push(message);flush();}});
  timer=setTimeout(()=>{timedOut=true;stop();},timeoutMs);
  child.once('error',rejectCompleted);
  child.once('close',async(code,signal)=>{
    clearTimeout(timer);
    result={check,backend:'executor-agent-browser',code,signal,timedOut,stdout,stderr};
    try {
      if(outputFile){await fs.mkdir(path.dirname(outputFile),{recursive:true});await fs.writeFile(outputFile,JSON.stringify(result,null,2));}
      flush();resolveCompleted(result);
    } catch(error){rejectCompleted(error);}
  });
  };
  const abort = () => { stop(); rejectCompleted(new Error('Managed browser run interrupted.')); };
  process.once('SIGTERM',abort);process.once('SIGINT',abort);
  return {browserCodeFile,completed,delivered,close:()=>{clearTimeout(timer);stop();process.off('SIGTERM',abort);process.off('SIGINT',abort);if(waiting){clearTimeout(waiting.timer);respond(waiting.res,{error:'coordinator closed'},503);waiting=null;}server.closeAllConnections();server.close();}};
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const argv=process.argv.slice(2);
  const option=(name)=>{const i=argv.indexOf('--'+name);return i<0?undefined:argv[i+1];};
  let job;
  try {
    job=await start({check:option('check'),cwd:option('cwd'),args:JSON.parse(option('args-json')||'[]'),outputFile:option('output-file'),browserCodeFile:option('browser-code'),timeoutMs:Number(option('timeout-ms')||540000)});
    console.log(JSON.stringify({browserCodeFile:job.browserCodeFile,backend:'executor-agent-browser',state:'waiting for configured browser tool'}));
    const result=await job.completed;
    // Keep the terminal batch available long enough for the browser pump to
    // receive it after the checker process exits.
    let deliveryTimer;
    await Promise.race([job.delivered,new Promise(resolve=>{deliveryTimer=setTimeout(resolve,30000);})]);
    clearTimeout(deliveryTimer);
    job.close();
    console.log(JSON.stringify({check:result.check,code:result.code,timedOut:result.timedOut}));
    process.exitCode=result.code??2;
  } catch(error){job?.close();console.error(error.message);process.exitCode=2;}
}
