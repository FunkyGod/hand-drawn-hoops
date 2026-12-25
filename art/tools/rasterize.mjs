// ============================================================
// 把 art/assets/scenes/*.svg 用无头 Chrome 栅格化为 2x 透明底 PNG
// 运行前先生成 SVG：node art/tools/gen-scenes.mjs
// 运行：node art/tools/rasterize.mjs
// ============================================================
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIR = path.resolve(__dirname, '../assets/scenes');
const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, 'asset-manifest.json'), 'utf8'));
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PORT = 9347;
const profile = path.join(os.tmpdir(), 'hoops_art_raster_prof');
const sleep = ms => new Promise(r => setTimeout(r, ms));

if (fs.existsSync(profile)) fs.rmSync(profile, { recursive: true, force: true });
const proc = spawn(CHROME, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
  '--remote-debugging-port=' + PORT, '--user-data-dir=' + profile, 'about:blank'
], { stdio: 'ignore' });

async function waitJson(url, tries = 60) {
  for (let i = 0; i < tries; i++) {
    try { const r = await fetch(url); if (r.ok) return await r.json(); } catch (e) {}
    await sleep(150);
  }
  throw new Error('Chrome DevTools 未就绪: ' + url);
}

let failed = 0;
try {
  await waitJson(`http://127.0.0.1:${PORT}/json/version`);
  const targets = manifest.filter(m => m.png !== false);
  for (const t of targets) {
    const svgFile = path.join(DIR, t.name + '.svg');
    if (!fs.existsSync(svgFile)) { console.error('缺少 SVG', svgFile); failed++; continue; }
    const tab = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' })).json();
    const ws = new WebSocket(tab.webSocketDebuggerUrl);
    let id = 0; const pending = new Map();
    ws.onmessage = ev => {
      const m = JSON.parse(ev.data);
      if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
    };
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    const send = (method, params = {}) => new Promise(res => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
    await send('Page.enable');
    await send('Runtime.enable');
    await send('Emulation.setDeviceMetricsOverride', { width: t.w, height: t.h, deviceScaleFactor: 2, mobile: false });
    await send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
    await send('Page.navigate', { url: pathToFileURL(svgFile).href });
    for (let k = 0; k < 40; k++) {
      await sleep(80);
      const r = await send('Runtime.evaluate', { expression: 'document.readyState', returnByValue: true });
      if (r.result && r.result.result && r.result.result.value === 'complete') break;
    }
    await sleep(220);
    const shot = await send('Page.captureScreenshot', { format: 'png', omitBackground: true, fromSurface: true, clip: { x: 0, y: 0, width: t.w, height: t.h, scale: 1 } });
    ws.close();
    try { await fetch(`http://127.0.0.1:${PORT}/json/close/${tab.id}`); } catch (e) {}
    if (!shot.result || !shot.result.data) { console.error('截图失败', t.name, JSON.stringify(shot.error || shot)); failed++; continue; }
    const buf = Buffer.from(shot.result.data, 'base64');
    const pw = buf.readUInt32BE(16), ph = buf.readUInt32BE(20);
    fs.writeFileSync(path.join(DIR, t.name + '.png'), buf);
    const ok = pw === t.w * 2 && ph === t.h * 2;
    if (!ok) failed++;
    console.log(ok ? 'png ' : 'SIZE?', (t.name + '.png').padEnd(28), `${pw}x${ph}`, (buf.length / 1024).toFixed(1) + 'KB', 'ct=' + buf[25]);
  }
} catch (e) {
  console.error(e);
  failed++;
} finally {
  try { proc.kill(); } catch (e) {}
  await sleep(300);
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch (e) {}
}
console.log(failed ? `\n完成，但有 ${failed} 项异常` : '\n全部 PNG 栅格化完成（2x 透明底）');
process.exit(failed ? 1 : 0);
