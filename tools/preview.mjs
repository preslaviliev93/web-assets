// Renders preview.png and preview.webp for every component.
//   npm run preview                 all components
//   npm run preview -- buttons/     only slugs starting with "buttons/", or a comma separated list
//   npm run preview -- buttons/ png skip the animations
// Needs Google Chrome and ffmpeg on the PATH.
import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';
import { scenes } from './scenes.mjs';

const run = promisify(execFile);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [filter = '', only] = process.argv.slice(2);
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'catalog.json'), 'utf8'));
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-webgl', '--ignore-gpu-blocklist'] });

async function open(item, scale) {
  const context = await browser.newContext({ viewport: { width: item.width, height: item.height }, deviceScaleFactor: scale });
  const page = await context.newPage();
  page.on('pageerror', (error) => console.error(`  error in ${item.slug}: ${error.message}`));
  await page.goto(pathToFileURL(path.join(root, item.slug, 'index.html')).href, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  return { context, page };
}

// Small helpers the scenes use to move a visible pointer around.
function actor(page, item) {
  let x = item.width / 2, y = item.height * 0.92;
  const to = async (nx, ny, ms = 450) => {
    const steps = Math.max(1, Math.round(ms / 16));
    const [sx, sy] = [x, y];
    for (let i = 1; i <= steps; i++) {
      const t = i / steps, e = t * t * (3 - 2 * t);
      await page.mouse.move((x = sx + (nx - sx) * e), (y = sy + (ny - sy) * e));
      await page.waitForTimeout(12);
    }
  };
  const center = async (selector, n = 0, fx = 0.5, fy = 0.5) => {
    const box = await page.locator(selector).nth(n).boundingBox();
    return [box.x + box.width * fx, box.y + box.height * fy];
  };
  return {
    page, to, center,
    wait: (ms) => page.waitForTimeout(ms),
    over: async (selector, n, fx, fy, ms) => to(...(await center(selector, n, fx, fy)), ms),
    click: async (selector, n, fx, fy) => { await to(...(await center(selector, n, fx, fy))); await page.mouse.down(); await page.waitForTimeout(90); await page.mouse.up(); },
    down: () => page.mouse.down(),
    up: () => page.mouse.up(),
    type: (text, delay = 65) => page.keyboard.type(text, { delay }),
    key: (key) => page.keyboard.press(key),
  };
}

const pointer = `(() => {
  const dot = document.createElement('div');
  dot.innerHTML = '<svg width="26" height="30" viewBox="0 0 26 30"><path d="M3 2v21l5.5-5 3.7 8.500 4.300-1.900-3.700-8.300H21z" fill="#111" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>';
  dot.style.cssText = 'position:fixed;left:-3px;top:-2px;z-index:2147483647;pointer-events:none;transform:translate(-60px,-60px)';
  document.documentElement.append(dot);
  addEventListener('pointermove', (e) => { dot.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)'; }, true);
})()`;

async function render(item) {
  const scene = scenes[item.slug] ?? {};
  const out = path.join(root, item.slug);
  try {
    const still = await open(item, scene.stillScale ?? 2);
    await scene.pose?.(actor(still.page, item));
    await still.page.screenshot({ path: path.join(out, 'preview.png') });
    await still.context.close();

    if (scene.act && only !== 'png') {
      const { context, page } = await open(item, 1);
      const frames = path.join(root, '.frames', item.slug.replace('/', '-'));
      fs.rmSync(frames, { recursive: true, force: true });
      fs.mkdirSync(frames, { recursive: true });
      if (!scene.noPointer) await page.evaluate(pointer);
      const client = await context.newCDPSession(page);
      const shots = [];
      client.on('Page.screencastFrame', ({ data, metadata, sessionId }) => {
        client.send('Page.screencastFrameAck', { sessionId }).catch(() => {});
        const file = `${String(shots.length).padStart(5, '0')}.png`;
        fs.writeFileSync(path.join(frames, file), Buffer.from(data, 'base64'));
        shots.push({ file, at: metadata.timestamp });
      });
      await client.send('Page.startScreencast', { format: 'png' });
      const started = Date.now();
      await scene.act(actor(page, item));
      const seconds = (Date.now() - started) / 1000;
      await client.send('Page.stopScreencast');
      await context.close();

      const end = Math.max(shots[0].at + seconds, shots.at(-1).at + 0.05);
      const list = shots.map((s, i) => `file '${s.file}'\nduration ${Math.max(0.001, (shots[i + 1]?.at ?? end) - s.at).toFixed(4)}`);
      fs.writeFileSync(path.join(frames, 'list.txt'), `${list.join('\n')}\nfile '${shots.at(-1).file}'\n`);
      await run('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-i', path.join(frames, 'list.txt'),
        '-vf', `fps=${scene.fps ?? 25},scale=720:-2:flags=lanczos`, '-c:v', 'libwebp_anim', '-q:v', String(scene.quality ?? 80), '-compression_level', '5', '-loop', '0',
        path.join(out, 'preview.webp')]);
      fs.rmSync(frames, { recursive: true, force: true });
    }
    const size = (f) => (fs.existsSync(path.join(out, f)) ? `${Math.round(fs.statSync(path.join(out, f)).size / 1024)} KB` : '-');
    console.log(`${item.slug}  png ${size('preview.png')}  webp ${size('preview.webp')}`);
  } catch (error) {
    console.error(`FAILED ${item.slug}: ${error.message}`);
  }
}
// Stills render six at a time. Animations record three at a time so they stay smooth.
const queue = catalog.filter((c) => filter.split(',').some((f) => c.slug.startsWith(f)));
await Promise.all(Array.from({ length: only === 'png' ? 6 : 3 }, async () => {
  while (queue.length) await render(queue.shift());
}));

// Chrome sometimes never answers the close call, so do not wait on it forever.
await Promise.race([browser.close(), new Promise((done) => setTimeout(done, 3000))]);
process.exit();
