// Writes every README, the category covers, cover.png and the gallery (index.html).
// Run it after changing a component or catalog.json:  npm run build
import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const at = (...parts) => path.join(root, ...parts);
const read = (file) => fs.readFileSync(at(file), 'utf8').replace(/\r/g, '');
const catalog = JSON.parse(read('catalog.json'));

const groups = {
  buttons: ['Buttons', 'Things worth pressing.'],
  fields: ['Fields', 'Single inputs, all built on real form controls.'],
  forms: ['Forms', 'Complete forms with validation and a finished state.'],
  tables: ['Tables', 'Data people can sort, compare and read.'],
  dashboards: ['Dashboards', 'Full screens with live charts and working controls.'],
  templates: ['Templates', 'Whole pages, ready for your own words.'],
  animated: ['Animated', 'Physics, shaders and things that flip.'],
  components: ['Components', 'Menus, players, notifications and loaders.'],
};
const pages = ['dashboards', 'templates'];
const image = (item) => (fs.existsSync(at(item.slug, 'preview.webp')) ? 'preview.webp' : 'preview.png');

// The copyable part is the second <style> plus the body, without the demo page styles.
function snippet(slug) {
  const html = read(`${slug}/index.html`);
  const dedent = (text) => {
    const lines = text.replace(/^\n+|\s+$/g, '').split('\n');
    const pad = Math.min(...lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length));
    return lines.map((l) => l.slice(pad)).join('\n');
  };
  const font = html.match(/ *<!-- Optional web font[\s\S]*?(?=\n *<style data-demo>)/)?.[0];
  const style = html.match(/ *<style>[\s\S]*?<\/style>/)[0];
  const body = html.match(/<body>\n([\s\S]*?)<\/body>/)[1];
  return [font, style, body].filter(Boolean).map(dedent).join('\n\n');
}

const repo = 'https://github.com/preslaviliev93/web-assets';
const site = 'https://preslaviliev93.github.io/web-assets/';
// The main README shows every component at once, so only the lightest animations play there. The rest get a small still.
const moves = (item) => image(item) === 'preview.webp' && fs.statSync(at(item.slug, 'preview.webp')).size < 130e3;
const thumb = (item) => `tools/thumbs/${item.slug.replace('/', '-')}.webp`;
const light = (item) => (moves(item) ? `${item.slug}/preview.webp` : thumb(item));
const stale = catalog.filter((c) => !moves(c) && !(fs.existsSync(at(thumb(c))) && fs.statSync(at(thumb(c))).mtimeMs > fs.statSync(at(c.slug, 'preview.png')).mtimeMs));
fs.mkdirSync(at('tools/thumbs'), { recursive: true });
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let c; (c = stale.pop());) await promisify(execFile)('ffmpeg', ['-y', '-loglevel', 'error', '-i', at(c.slug, 'preview.png'), '-vf', 'scale=600:-1:flags=lanczos', '-c:v', 'libwebp', '-quality', '80', at(thumb(c))]);
}));
const grid = (items, prefix, columns = 3, pick = (c) => `${prefix(c)}/${image(c)}`) => {
  const cell = (c) => `    <td width="${Math.floor(100 / columns)}%" valign="top"><a href="${prefix(c)}"><img src="${pick(c)}" alt="${c.name}"></a><br><b><a href="${prefix(c)}">${c.name}</a></b><br>${c.blurb}</td>`;
  const rows = [];
  for (let i = 0; i < items.length; i += columns) rows.push(`  <tr>\n${items.slice(i, i + columns).map(cell).join('\n')}\n  </tr>`);
  return `<table>\n${rows.join('\n')}\n</table>`;
};

for (const item of catalog) {
  const group = item.slug.split('/')[0];
  const needs = [
    item.js ? 'HTML, CSS and a little JavaScript' : 'HTML and CSS only',
    'no libraries and no build step',
    item.font && `optional web font: ${item.font}`,
  ].filter(Boolean).join(', ');
  fs.writeFileSync(at(item.slug, 'README.md'), `# ${item.name}

${item.blurb}

![${item.name} preview](${image(item)})

**Uses:** ${needs}.

**Make it yours:** ${item.tip}

## Copy it

${pages.includes(group)
    ? 'This is a full page, so take the whole file: open [index.html](index.html) and press the copy button at the top right.'
    : `Paste this into your page, or open [index.html](index.html) in a browser to try it first.\n\n\`\`\`html\n${snippet(item.slug)}\n\`\`\``}

[Try it live](${site}${item.slug}/), see [more ${groups[group][0].toLowerCase()}](../README.md) or [everything in the collection](../../README.md)
`);
}

for (const [id, [title, line]] of Object.entries(groups)) {
  const items = catalog.filter((c) => c.slug.startsWith(`${id}/`));
  fs.writeFileSync(at(id, 'README.md'), `# ${title}

${line}

${grid(items, (c) => c.slug.split('/')[1], 2)}

[Back to the whole collection](../README.md)
`);
}

const list = Object.entries(groups).map(([id, [title, line]]) => {
  const items = catalog.filter((c) => c.slug.startsWith(`${id}/`));
  return `## [${title}](${id})\n\n${line}\n\n${grid(items, (c) => c.slug, 3, light)}`;
}).join('\n\n');
const jump = Object.entries(groups).map(([id, [title]]) => `[${title}](#${id})`).join(' | ');

fs.writeFileSync(at('README.md'), `# Web assets

**${catalog.length} buttons, fields, forms, tables, dashboards and full pages you can copy and paste.** Plain HTML, CSS and JavaScript. No framework, no install, no build step.

**[Try them all live in the gallery](${site})**

[![A wall of components from the collection](cover.png)](${site})

${jump}

## How to use it

1. Find something you like below and open its folder.
2. Copy the code block. Full pages are one \`index.html\` file.
3. Change the colours at the top of the CSS and drop in your own text.

Every component is a single file that works on its own. Controls work from the keyboard, layouts fit on a phone, and most of the motion switches off for visitors who prefer less of it. Free for personal and commercial work, no credit needed.

The [gallery](${site}) has a live preview and a copy button for each one. To run it on your own computer, download the repo and run \`npm start\`.

If one of these saves you an afternoon, a star helps other people find it.

${list}

## Add your own

New components are welcome. [CONTRIBUTING.md](CONTRIBUTING.md) explains the folder layout and how the previews are recorded.

## License

[MIT](LICENSE). Use it anywhere.
`);

// The gallery page.
const data = catalog.map((c) => ({ slug: c.slug, name: c.name, blurb: c.blurb, tip: c.tip, image: image(c), width: c.width, height: c.height }));
fs.writeFileSync(at('index.html'), read('tools/gallery.html')
  .replaceAll('{{count}}', catalog.length)
  .replace('{{repo}}', repo)
  .replaceAll('{{site}}', site)
  .replace('/*{{data}}*/', `const catalog = ${JSON.stringify(data).replace(/</g, '\\u003c')};\nconst groups = ${JSON.stringify(Object.fromEntries(Object.entries(groups).map(([k, v]) => [k, v[0]])))};`));

// Cover images: a tilted wall for the repo, a tidy grid for each category.
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1280, height: 640 }, deviceScaleFactor: 1.5 });
const tile = (c) => `<img src="${pathToFileURL(at(c.slug, 'preview.png')).href}">`;
async function shoot(html, file, width, height) {
  // A real file is needed, because blank pages may not load local images.
  const temp = at('.cover.html');
  fs.writeFileSync(temp, `<!doctype html><style>*{box-sizing:border-box}body{margin:0;overflow:hidden;width:${width}px;height:${height}px;background:#fff}img{display:block;width:100%;aspect-ratio:1.6;object-fit:cover}</style>${html}`);
  await page.setViewportSize({ width, height });
  await page.goto(pathToFileURL(temp).href, { waitUntil: 'load' });
  await page.screenshot({ path: at(file) });
  fs.rmSync(temp);
}
for (const id of Object.keys(groups)) {
  const items = catalog.filter((c) => c.slug.startsWith(`${id}/`));
  const columns = items.length > 4 ? 3 : 2;
  const shown = items.slice(0, Math.floor(items.length / columns) * columns);
  const width = 1200;
  await shoot(`<div style="display:grid;grid-template-columns:repeat(${columns},1fr)">${shown.map(tile).join('')}</div>`, `${id}/preview.png`, width, Math.round((shown.length / columns) * (width / columns / 1.6)));
}
const pick = ['animated/koi-pond', 'forms/pizza-order', 'animated/ferris-wheel', 'templates/noodle-bar', 'buttons/volcano-hold',
  'forms/lost-cat', 'templates/barber-shop', 'animated/black-hole', 'components/instant-camera', 'fields/eye-chart',
  'dashboards/bakery', 'templates/wedding-invite', 'animated/jellyfish', 'templates/lighthouse-stay', 'components/flip-book',
  'animated/ink-water', 'components/page-train', 'dashboards/sound-desk', 'templates/type-specimen', 'templates/cinema-night',
  'components/toaster', 'tables/snail-race', 'animated/clockwork', 'fields/sock-drawers', 'buttons/keycap'];
const wall = pick.map((slug) => catalog.find((c) => c.slug === slug));
await shoot(`<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:12px;width:1560px;transform:translate(-140px,-150px) rotate(-8deg)">${wall.map(tile).join('')}</div>`, 'cover.png', 1280, 640);

await Promise.race([browser.close(), new Promise((done) => setTimeout(done, 3000))]);
console.log(`Built ${catalog.length} component pages, ${Object.keys(groups).length} categories, the README and the gallery.`);
process.exit();
