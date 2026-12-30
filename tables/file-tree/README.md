# File tree table

Folders that open inside the table, with sizes that add up on their own and a bar for who takes the space.

![File tree table preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Sometype Mono.

**Make it yours:** Write your files as nested objects: a number is a file size in KB, an object is a folder. Totals are worked out for you.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sometype+Mono:wght@500;700&amp;display=swap">

<style>
  .files-tree {
    width: min(900px, 94vw);
    height: 600px;
    overflow: auto;
    background: #fff;
    color: #14183a;
    font: 500 17px/1.3 "Sometype Mono", Consolas, monospace;

    & table { width: 100%; border-collapse: collapse; }
    & thead th { position: sticky; z-index: 1; top: 0; padding: 17px 18px 13px; background: #ffd23f; text-align: left; font-weight: 700; }
    & thead th button { padding: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; text-decoration: underline; text-underline-offset: 4px; }
    & td { padding: 0 18px; height: 43px; white-space: nowrap; }
    & tbody tr { cursor: default; animation: tree-in .22s; }
    & tbody tr[aria-expanded] { cursor: pointer; font-weight: 700; }
    & tbody tr:hover { background: #edf0ff; }
    & tbody tr:focus-visible { outline: 3px solid #3454d1; outline-offset: -3px; }
    & td:first-child { padding-left: calc(18px + var(--level) * 27px); }
    & td svg { width: 27px; height: 22px; margin-right: 12px; vertical-align: -5px; overflow: visible; }
    & .tree-lid { transform-origin: 0 20px; transition: transform .2s; }
    & [aria-expanded="true"] .tree-lid { transform: skewX(-24deg) scaleY(.76); }
    & .tree-size { width: 110px; text-align: right; font-variant-numeric: tabular-nums; }
    & .tree-share { width: 210px; }
    & .tree-share i { display: block; height: 15px; background: linear-gradient(90deg, var(--c) calc(var(--v) * 1%), #e6e9fa 0); }
    @media (max-width: 640px) { font-size: 14px; & .tree-share { display: none; } & td, & thead th { padding-inline: 10px; } & td:first-child { padding-left: calc(10px + var(--level) * 15px); } & .tree-size { width: 70px; } & td svg { margin-right: 7px; } }
  }
  @keyframes tree-in { from { opacity: 0; transform: translateY(-9px); } }
  @media (prefers-reduced-motion: reduce) { .files-tree * { animation: none !important; transition: none !important; } }
</style>

<div class="files-tree"><table role="treegrid" aria-label="Files">
  <thead><tr><th scope="col"><button type="button" data-sort="name">Name</button></th><th scope="col" class="tree-size"><button type="button" data-sort="size">Size</button></th><th scope="col" class="tree-share">Share of folder</th></tr></thead>
  <tbody></tbody>
</table></div>
<script>
  {
    document.querySelectorAll('.files-tree').forEach((box) => {
      const files = {
        'band': {
          'recordings': { 'garage-take-1.wav': 48200, 'garage-take-2.wav': 51300, 'the-good-one.wav': 50100, 'dog-barking.wav': 9400 },
          'posters': { 'final.psd': 88000, 'final-2.psd': 91000, 'final-FINAL.psd': 93500, 'print.pdf': 4100 },
          'lyrics': { 'bus-stop.txt': 4, 'your-mother-called.txt': 6, 'untitled-7.txt': 3 }, 'tour-budget.xlsx': 210,
        },
        'photos': { 'lisbon': { 'tram.jpg': 6200, 'tiles.jpg': 7100, 'custard-tart.jpg': 5800 }, 'blurry-moon.jpg': 3900, 'receipt.jpg': 1200 },
        'taxes': { 'read-me-in-april.txt': 2, '2025.pdf': 830 },
        'passwords-old-dont-use.txt': 1,
      };
      const body = box.querySelector('tbody'), open = new Set(['/band']), colours = ['#ff5d73', '#ffa62b', '#2ec4b6', '#7b6cf6'];
      const size = (node) => (typeof node === 'number' ? node : Object.values(node).reduce((sum, n) => sum + size(n), 0));
      const human = (kb) => (kb >= 1000 ? `${(kb / 1000).toFixed(kb < 1e4 ? 1 : 0)} MB` : `${kb} KB`);
      let order = 'size', focus = '/band';

      function rows(folder, path = '', level = 0) {
        const total = size(folder) || 1;
        return Object.entries(folder)
          .sort(([a, x], [b, y]) => (order === 'size' ? size(y) - size(x) : (typeof x === 'number') - (typeof y === 'number') || a.localeCompare(b)))
          .flatMap(([name, node]) => {
            const at = `${path}/${name}`, isFolder = typeof node === 'object';
            return [{ at, name, node, level, share: size(node) / total * 100, isFolder }, ...(isFolder && open.has(at) ? rows(node, at, level + 1) : [])];
          });
      }
      function draw() {
        const old = new Map([...body.rows].map((row) => [row.dataset.at, row]));
        body.replaceChildren(...rows(files).map((item) => {
          const row = old.get(item.at) ?? document.createElement('tr'), { at, name, level, isFolder } = item;
          if (!row.dataset.at) {
            row.dataset.at = at;
            row.innerHTML = `<td>${isFolder ? '<svg viewBox="0 0 27 22" aria-hidden="true"><path d="M0 2h10l3 3h12v15H0z" fill="#e09b00"/><path class="tree-lid" d="M0 7h25v13H0z" fill="#ffc531"/></svg>' : '<svg viewBox="0 0 27 22" aria-hidden="true"><path d="M5 0h11l5 5v17H5z" fill="#c5ccf2"/><path d="M16 0v5h5z" fill="#8d99da"/></svg>'}<span></span></td><td class="tree-size">${human(size(item.node))}</td><td class="tree-share"><i style="--v:${item.share};--c:${colours[level % 4]}"></i></td>`;
            row.querySelector('span').textContent = name;
            row.style.setProperty('--level', level);
            row.setAttribute('aria-level', level + 1);
          }
          if (isFolder) row.setAttribute('aria-expanded', open.has(at));
          row.tabIndex = at === focus ? 0 : -1;
          return row;
        }));
      }
      function toggle(row, want = !open.has(row.dataset.at)) {
        if (!row.hasAttribute('aria-expanded')) return;
        open[want ? 'add' : 'delete'](row.dataset.at);
        go(row);
      }
      function go(row) { if (!row) return; focus = row.dataset.at; draw(); row.focus(); }

      body.addEventListener('click', (event) => toggle(event.target.closest('tr')));
      body.addEventListener('keydown', (event) => {
        const row = event.target.closest('tr'), isOpen = open.has(row.dataset.at), parent = [...body.rows].find((r) => r.dataset.at === row.dataset.at.replace(/\/[^/]+$/, ''));
        const actions = { ArrowDown: () => go(row.nextElementSibling), ArrowUp: () => go(row.previousElementSibling), ArrowRight: () => (isOpen ? go(row.nextElementSibling) : toggle(row, true)), ArrowLeft: () => (isOpen ? toggle(row, false) : go(parent)), Enter: () => toggle(row), ' ': () => toggle(row) };
        if (actions[event.key]) { event.preventDefault(); actions[event.key](); }
      });
      box.querySelector('thead').addEventListener('click', ({ target }) => { if (target.dataset.sort) { order = target.dataset.sort; draw(); } });
      draw();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/tables/file-tree/), see [more tables](../README.md) or [everything in the collection](../../README.md)
