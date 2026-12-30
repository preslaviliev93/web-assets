# Data table

Search, sort, select, bulk actions and paging in one small script. Shown here as a plant nursery's stock list.

![Data table preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Figtree.

**Make it yours:** Edit `columns` and `rows`. Each column can bring its own `render` function, and sorting follows the raw value.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;700&amp;display=swap">

<style>
  .stock {
    --ink: #1f2d1c;
    --soft: #5d6b57;
    --line: #dfe5d8;
    --leaf: #2d6a35;
    width: min(1000px, 94vw);
    border-radius: 14px;
    background: #fff;
    color: var(--ink);
    font-size: 16px;

    & * { box-sizing: border-box; }
    & .stock-top { display: flex; align-items: center; gap: 16px; height: 78px; padding: 0 24px; }
    & h2 { margin: 0 auto 0 0; font-size: 24px; }
    & input[type="search"] { width: 250px; height: 44px; padding: 0 16px; border: 1.5px solid #b9c4b1; border-radius: 9px; font: inherit; color: inherit; background: #fff; }
    & .stock-scroll { overflow-x: auto; }
    & table { width: 100%; border-collapse: collapse; }
    & th, & td { padding: 0 14px; height: 52px; text-align: left; white-space: nowrap; border-top: 1px solid var(--line); }
    & thead th { height: 44px; background: #f4f7f0; font-size: 15px; }
    & :is(th, td):first-child { width: 54px; padding-left: 24px; }
    & :is(th, td):last-child { padding-right: 24px; }
    & .is-number { text-align: right; font-variant-numeric: tabular-nums; }
    & thead button { padding: 6px 0; border: 0; background: none; color: inherit; font: inherit; font-weight: 700; cursor: pointer; }
    & thead button::after { content: ""; display: inline-block; width: 9px; height: 6px; margin-left: 7px; background: currentColor; clip-path: polygon(0 0, 100% 0, 50% 100%); opacity: .2; vertical-align: 2px; transition: rotate .2s; }
    & [aria-sort="ascending"] button::after { opacity: 1; rotate: 180deg; }
    & [aria-sort="descending"] button::after { opacity: 1; }
    & tbody tr:hover { background: #f8faf5; }
    & tbody tr:has(:checked) { background: #e9f3e4; }
    & input[type="checkbox"] { width: 18px; height: 18px; margin: 0; accent-color: var(--leaf); vertical-align: middle; }
    & .stock-latin { color: var(--soft); font-style: italic; }

    & .stock-level { display: inline-flex; align-items: center; gap: 8px; }
    & .stock-level::before { content: ""; width: 10px; height: 10px; border-radius: 50%; background: #2f8f46; }
    & .stock-level[data-level="low"]::before { border-radius: 2px; rotate: 45deg; background: #d98a00; }
    & .stock-level[data-level="out"]::before { height: 4px; border-radius: 2px; background: #c43d2e; }

    & .stock-foot { position: relative; display: flex; align-items: center; gap: 10px; height: 66px; padding: 0 24px; border-top: 1px solid var(--line); overflow: hidden; border-radius: 0 0 14px 14px; }
    & .stock-foot output { margin-right: auto; color: var(--soft); }
    & .stock-button { height: 40px; padding: 0 16px; border: 1.5px solid #b9c4b1; border-radius: 9px; background: #fff; color: inherit; font: inherit; font-weight: 600; cursor: pointer; }
    & .stock-button:hover:not(:disabled) { border-color: var(--leaf); color: var(--leaf); }
    & .stock-button:disabled { opacity: .4; cursor: default; }
    & :focus-visible { outline: 3px solid #7fb685; outline-offset: 2px; }

    /* Slides over the paging row while something is selected. */
    & .stock-bulk { position: absolute; inset: 0; display: flex; align-items: center; gap: 10px; padding: 0 24px; background: var(--leaf); color: #fff; transform: translateY(100%); visibility: hidden; transition: transform .3s cubic-bezier(.3, 1.2, .5, 1), visibility .3s; }
    & .stock-bulk.is-open { transform: none; visibility: visible; }
    & .stock-bulk span { margin-right: auto; font-weight: 600; }
    & .stock-bulk .stock-button { border-color: #fff6; background: none; }
    & .stock-bulk .stock-button:hover:not(:disabled) { background: #fff; color: var(--leaf); }
    & .stock-empty { height: 312px; text-align: center; color: var(--soft); }
    @media (max-width: 640px) { & .stock-top { height: auto; padding: 18px 24px; flex-wrap: wrap; } & input[type="search"] { width: 100%; } }
  }
  @media (prefers-reduced-motion: reduce) { .stock * { transition: none !important; } }
</style>

<section class="stock" aria-labelledby="stock-title">
  <div class="stock-top">
    <h2 id="stock-title">Greenhouse stock</h2>
    <input type="search" placeholder="Search plants" aria-label="Search plants">
  </div>
  <div class="stock-scroll"><table><thead></thead><tbody></tbody></table></div>
  <div class="stock-foot">
    <output></output>
    <button class="stock-button" data-page="-1">Previous</button>
    <button class="stock-button" data-page="1">Next</button>
    <div class="stock-bulk" aria-live="polite">
      <span></span>
      <button class="stock-button" data-bulk="restock">Restock 20</button>
      <button class="stock-button" data-bulk="remove">Remove</button>
      <button class="stock-button" data-bulk="clear">Clear</button>
    </div>
  </div>
</section>
<script>
  {
    document.querySelectorAll('.stock').forEach((table) => {
      const pageSize = 6;
      const level = (n) => (n === 0 ? ['out', 'Sold out'] : n < 10 ? ['low', 'Running low'] : ['ok', 'In stock']);
      const columns = [
        { key: 'name', label: 'Plant' },
        { key: 'latin', label: 'Latin name', render: (r) => `<span class="stock-latin">${r.latin}</span>` },
        { key: 'house', label: 'House' },
        { key: 'pots', label: 'Pots', number: true },
        { key: 'price', label: 'Price', number: true, render: (r) => `$${r.price.toFixed(2)}` },
        { key: 'pots', id: 'status', label: 'Status', render: (r) => { const [id, text] = level(r.pots); return `<span class="stock-level" data-level="${id}">${text}</span>`; } },
      ];
      let rows = [
        ['Swiss cheese plant', 'Monstera deliciosa', 'Tropical', 34, 28], ['Snake plant', 'Dracaena trifasciata', 'Arid', 61, 16.5],
        ['Lemon verbena', 'Aloysia citrodora', 'Herbs', 8, 6.25], ['Bird of paradise', 'Strelitzia reginae', 'Tropical', 0, 54],
        ['String of pearls', 'Curio rowleyanus', 'Arid', 19, 12], ['Boston fern', 'Nephrolepis exaltata', 'Shade', 27, 14.75],
        ['Thai basil', 'Ocimum basilicum', 'Herbs', 73, 3.8], ['Prayer plant', 'Maranta leuconeura', 'Shade', 5, 18],
        ['Jade plant', 'Crassula ovata', 'Arid', 42, 11.25], ['Moth orchid', 'Phalaenopsis amabilis', 'Tropical', 16, 32],
        ['French lavender', 'Lavandula dentata', 'Herbs', 0, 7.4], ['Rubber fig', 'Ficus elastica', 'Tropical', 22, 26.5],
        ['Bear’s paw', 'Cotyledon tomentosa', 'Arid', 7, 9.8], ['Cast iron plant', 'Aspidistra elatior', 'Shade', 13, 38],
        ['Curry leaf', 'Murraya koenigii', 'Herbs', 11, 15], ['Peace lily', 'Spathiphyllum wallisii', 'Shade', 48, 17.25],
      ].map(([name, latin, house, pots, price], id) => ({ id, name, latin, house, pots, price }));

      const $ = (selector) => table.querySelector(selector);
      const selected = new Set();
      let sort = { key: 'name', id: 'name', dir: 1 }, page = 0, query = '';

      $('thead').innerHTML = `<tr><th><input type="checkbox" aria-label="Select this page"></th>${columns.map((c) =>
        `<th scope="col" data-id="${c.id ?? c.key}" class="${c.number ? 'is-number' : ''}"><button>${c.label}</button></th>`).join('')}</tr>`;

      const visible = () => rows
        .filter((r) => Object.values(r).join(' ').toLowerCase().includes(query))
        .sort((a, b) => sort.dir * (typeof a[sort.key] === 'number' ? a[sort.key] - b[sort.key] : a[sort.key].localeCompare(b[sort.key])));

      function render() {
        const found = visible();
        const last = Math.max(0, Math.ceil(found.length / pageSize) - 1);
        page = Math.min(page, last);
        const shown = found.slice(page * pageSize, (page + 1) * pageSize);

        $('tbody').innerHTML = shown.map((r) => `<tr>
          <td><input type="checkbox" data-row="${r.id}" aria-label="Select ${r.name}" ${selected.has(r.id) ? 'checked' : ''}></td>
          ${columns.map((c) => `<td class="${c.number ? 'is-number' : ''}">${c.render ? c.render(r) : r[c.key]}</td>`).join('')}
        </tr>`).join('') || `<tr><td class="stock-empty" colspan="${columns.length + 1}">No plants match that search. Try a shorter word.</td></tr>`;

        table.querySelectorAll('th[data-id]').forEach((th) => {
          th.dataset.id === sort.id ? th.setAttribute('aria-sort', sort.dir > 0 ? 'ascending' : 'descending') : th.removeAttribute('aria-sort');
        });
        const all = $('thead input');
        all.checked = shown.length > 0 && shown.every((r) => selected.has(r.id));
        all.indeterminate = !all.checked && shown.some((r) => selected.has(r.id));
        $('output').textContent = found.length ? `${page * pageSize + 1} to ${page * pageSize + shown.length} of ${found.length} plants` : 'No plants';
        $('[data-page="-1"]').disabled = page === 0;
        $('[data-page="1"]').disabled = page === last;
        $('.stock-bulk').classList.toggle('is-open', selected.size > 0);
        if (selected.size) $('.stock-bulk span').textContent = `${selected.size} selected`;
      }

      $('input[type="search"]').addEventListener('input', (e) => { query = e.target.value.trim().toLowerCase(); page = 0; render(); });

      $('thead').addEventListener('click', (e) => {
        const id = e.target.closest('button')?.parentElement.dataset.id;
        if (!id) return;
        const column = columns.find((c) => (c.id ?? c.key) === id);
        sort = { key: column.key, id, dir: sort.id === id ? -sort.dir : 1 };
        render();
      });

      table.addEventListener('change', (e) => {
        if (e.target.type !== 'checkbox') return;
        const boxes = e.target.dataset.row ? [e.target] : table.querySelectorAll('[data-row]');
        boxes.forEach((box) => selected[e.target.checked ? 'add' : 'delete'](Number(box.dataset.row)));
        render();
      });

      $('.stock-foot').addEventListener('click', ({ target }) => {
        if (target.dataset.page) page += Number(target.dataset.page);
        if (target.dataset.bulk === 'restock') rows = rows.map((r) => (selected.has(r.id) ? { ...r, pots: r.pots + 20 } : r));
        if (target.dataset.bulk === 'remove') rows = rows.filter((r) => !selected.has(r.id));
        if (target.dataset.bulk) selected.clear();
        render();
      });

      render();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/tables/stock-table/), see [more tables](../README.md) or [everything in the collection](../../README.md)
