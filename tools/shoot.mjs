// Captures the four required screenshots from the running game with headless Chrome over
// the DevTools protocol. Start `node serve.ts` first, then run `node tools/shoot.mjs`.
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PORT = Number(process.env.CDP_PORT || 9333);
const BASE = process.env.SHOT_BASE || 'http://127.0.0.1:8080';
const OUT = process.env.SHOT_OUT || 'screenshots';
const MAX_BYTES = 262144;
const SHOTS = [
  { name: 'cover', file: '1-cover.jpg' },
  { name: 'codex', file: '2-codex.jpg' },
  { name: 'atlas', file: '3-atlas.jpg' },
  { name: 'hunt2', file: '4-hunt2.jpg' },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitJson(url, tries = 80) {
  for (let i = 0; i < tries; i += 1) {
    try {
      const r = await fetch(url);
      if (r.ok) return await r.json();
    } catch {
      /* not up yet */
    }
    await sleep(250);
  }
  throw new Error(`CDP endpoint not reachable: ${url}`);
}

function connect(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let id = 0;
    const pending = new Map();
    const errors = [];
    ws.addEventListener('open', () => {
      resolve({
        errors,
        send(method, params = {}) {
          id += 1;
          const mid = id;
          return new Promise((res, rej) => {
            pending.set(mid, { res, rej });
            ws.send(JSON.stringify({ id: mid, method, params }));
          });
        },
        close() {
          ws.close();
        },
      });
    });
    ws.addEventListener('error', (e) => reject(new Error(`ws error ${e.message || ''}`)));
    ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const p = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) p.rej(new Error(msg.error.message));
        else p.res(msg.result);
      } else if (msg.method === 'Runtime.exceptionThrown') {
        const d = msg.params.exceptionDetails;
        errors.push(`exception: ${d.text} ${d.exception?.description || ''}`.trim());
      } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
        errors.push(`console.error: ${msg.params.args.map((a) => a.value ?? a.description).join(' ')}`);
      }
    });
  });
}

async function main() {
  mkdirSync(OUT, { recursive: true });
  const profile = mkdtempSync(join(tmpdir(), 'atlas-shots-'));
  const chrome = spawn(CHROME, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-first-run',
    '--no-default-browser-check',
    '--mute-audio',
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${profile}`,
    '--window-size=1024,640',
    'about:blank',
  ], { stdio: 'ignore' });

  try {
    await waitJson(`http://127.0.0.1:${PORT}/json/version`);
    const target = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' })).json();
    const cdp = await connect(target.webSocketDebuggerUrl);
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1024, height: 640, deviceScaleFactor: 1, mobile: false });

    for (const shot of SHOTS) {
      const url = `${BASE}/?shot=${shot.name}`;
      await cdp.send('Page.navigate', { url });
      let ready = false;
      for (let i = 0; i < 120 && !ready; i += 1) {
        await sleep(100);
        try {
          const r = await cdp.send('Runtime.evaluate', {
            expression: `!!(window.__atlas && window.__atlas.shot === ${JSON.stringify(shot.name)} && window.__atlas.now > 0)`,
            returnByValue: true,
          });
          ready = r.result.value === true;
        } catch {
          /* navigation in flight */
        }
      }
      if (!ready) throw new Error(`shot ${shot.name} did not stage`);
      await sleep(350);
      let buf = null;
      for (const quality of [90, 86, 80, 72, 62]) {
        const r = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality });
        buf = Buffer.from(r.data, 'base64');
        if (buf.length <= MAX_BYTES) break;
      }
      if (buf.length > MAX_BYTES) throw new Error(`shot ${shot.name} is ${buf.length} bytes, over ${MAX_BYTES}`);
      writeFileSync(join(OUT, shot.file), buf);
      console.log(`shot ${shot.file} ${buf.length} bytes`);
    }
    if (cdp.errors.length) {
      console.log(`PAGE ERRORS (${cdp.errors.length}):`);
      for (const e of cdp.errors.slice(0, 12)) console.log(`  ${e}`);
    } else {
      console.log('PAGE ERRORS: none');
    }
    cdp.close();
  } finally {
    chrome.kill();
  }
}

main().catch((err) => {
  console.error(`SHOOT FAILED: ${err.message}`);
  process.exit(1);
});
