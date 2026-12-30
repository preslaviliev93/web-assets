# Tiny spreadsheet

A real spreadsheet in one file. Formulas, SUM, arrow keys, and cells that update each other.

![Tiny spreadsheet preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: IBM Plex Sans.

**Make it yours:** Start a cell with `=`. It understands + - * / ( ), cell names, SUM, AVG, MIN and MAX, and spots circular references.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&amp;display=swap">

<style>
  .sheetlet {
    width: min(880px, 94vw);
    border-radius: 14px;
    background: #fff;
    color: #14213a;
    overflow: hidden;
    box-shadow: 0 26px 40px -24px #1c397899;

    & .sheetlet-bar { display: grid; grid-template-columns: 74px 1fr; border-bottom: 2px solid #14213a; }
    & .sheetlet-bar output { display: grid; place-items: center; background: #14213a; color: #fff; font-size: 18px; font-weight: 600; }
    & .sheetlet-bar input { min-width: 0; height: 54px; padding: 0 18px; border: 0; background: #fff; color: inherit; font: inherit; font-size: 19px; outline: 0; }
    & .sheetlet-bar input:focus { background: #fff8d6; }
    & .sheetlet-scroll { overflow: auto; }
    & table { width: 100%; min-width: 620px; border-collapse: collapse; table-layout: fixed; font-size: 17px; font-variant-numeric: tabular-nums; }
    & th { height: 38px; background: #eaf1ff; font-weight: 500; font-size: 15px; }
    & th:first-child { width: 46px; }
    & td { height: 46px; padding: 0 12px; border: 1px solid #d3dff5; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; cursor: cell; }
    & td.is-number { text-align: right; }
    & td.is-formula { background: #f1fbf3; }
    & td.is-error { color: #b3261e; }
    & td.is-used { background: #fff1b8; }
    & td:focus { outline: 3px solid #2f6bff; outline-offset: -3px; }
    & tr:first-child td { font-weight: 600; }
  }
</style>

<div class="sheetlet">
  <div class="sheetlet-bar"><output>A1</output><input aria-label="Cell content" spellcheck="false" autocomplete="off"></div>
  <div class="sheetlet-scroll"><table role="grid" aria-label="Spreadsheet"></table></div>
</div>
<script>
  {
    document.querySelectorAll('.sheetlet').forEach((sheet) => {
      const columns = 'ABCDEF', rows = 9;
      const cells = {}; // what was typed, by name
      [['Stall', 'Sold', 'Price', 'Income', 'Costs', 'Profit'], ['Lemonade', 64, 2.5, '=B2*C2', 48, '=D2-E2'], ['Pancakes', 41, 4, '=B3*C3', 62.5, '=D3-E3'], ['Old books', 23, 3, '=B4*C4', 5, '=D4-E4'], ['Plants', 17, 6.5, '=B5*C5', 39, '=D5-E5'],
        [], ['Total', '=SUM(B2:B5)', '=AVG(C2:C5)', '=SUM(D2:D5)', '=SUM(E2:E5)', '=SUM(F2:F5)'], ['Best stall', '', '', '', '', '=MAX(F2:F5)']]
        .forEach((row, r) => row.forEach((value, c) => { if (value !== '') cells[columns[c] + (r + 1)] = String(value); }));
      const input = sheet.querySelector('input'), table = sheet.querySelector('table');
      let active = 'A1';

      const range = (a, b) => {
        const [c1, c2] = [columns.indexOf(a[0]), columns.indexOf(b[0])].sort((x, y) => x - y), [r1, r2] = [+a.slice(1), +b.slice(1)].sort((x, y) => x - y);
        const list = [];
        for (let c = c1; c <= c2; c++) for (let r = r1; r <= r2; r++) list.push(columns[c] + r);
        return list;
      };
      const functions = {
        SUM: (v) => v.reduce((a, b) => a + b, 0), AVG: (v) => (v.length ? functions.SUM(v) / v.length : 0), MIN: (v) => Math.min(...v), MAX: (v) => Math.max(...v),
      };

      // A small hand-written parser, so no eval is needed.
      function calculate(source, seen) {
        const tokens = source.toUpperCase().match(/[A-Z]+\d+|[A-Z]+|\d*\.?\d+|[-+*/():,]|\S/g) ?? [];
        let i = 0;
        const take = (t) => { if (tokens[i] !== t) throw Error('Check formula'); i++; };
        const isCell = (t) => /^[A-F][1-9]$/.test(t ?? '');
        function sum() { let v = product(); while ('+-'.includes(tokens[i] ?? ' ')) v = tokens[i++] === '+' ? v + product() : v - product(); return v; }
        function product() {
          let v = unit();
          while ('*/'.includes(tokens[i] ?? ' ')) {
            if (tokens[i++] === '*') v *= unit();
            else { const by = unit(); if (!by) throw Error('Divided by 0'); v /= by; }
          }
          return v;
        }
        function unit() {
          const t = tokens[i++];
          if (t === '-') return -unit();
          if (t === '(') { const v = sum(); take(')'); return v; }
          if (/^[\d.]/.test(t ?? '')) return Number(t);
          if (isCell(t)) { const v = value(t, seen); if (typeof v === 'string' && v) throw Error(`${t} is text`); return Number(v) || 0; }
          if (functions[t]) {
            take('(');
            const list = [];
            do {
              if (isCell(tokens[i]) && tokens[i + 1] === ':' && isCell(tokens[i + 2])) { list.push(...range(tokens[i], tokens[i + 2]).map((n) => value(n, seen)).filter((v) => typeof v === 'number')); i += 3; } else list.push(sum());
            } while (tokens[i] === ',' && ++i);
            take(')');
            return functions[t](list);
          }
          throw Error('Check formula');
        }
        const result = sum();
        if (i < tokens.length) throw Error('Check formula');
        return result;
      }
      function value(name, seen = []) {
        if (seen.includes(name)) throw Error('Goes in a circle');
        const raw = cells[name] ?? '';
        if (raw.startsWith('=')) return calculate(raw.slice(1), [...seen, name]);
        return raw !== '' && !isNaN(raw) ? Number(raw) : raw;
      }

      table.innerHTML = `<thead><tr><th></th>${[...columns].map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${Array.from({ length: rows }, (_, r) => `<tr><th>${r + 1}</th>${[...columns].map((c) => `<td data-cell="${c}${r + 1}" tabindex="-1"></td>`).join('')}</tr>`).join('')}</tbody>`;
      const cell = (name) => table.querySelector(`[data-cell="${name}"]`);

      function render() {
        table.querySelectorAll('td').forEach((td) => {
          const name = td.dataset.cell;
          let shown, error = false;
          try { shown = value(name); } catch (e) { shown = e.message; error = true; }
          td.textContent = typeof shown === 'number' ? String(Math.round(shown * 100) / 100) : shown;
          td.classList.toggle('is-number', typeof shown === 'number');
          td.classList.toggle('is-formula', Boolean(cells[name]?.startsWith('=')));
          td.classList.toggle('is-error', error);
        });
        // Light up the cells the selected formula reads from.
        const formula = cells[active]?.startsWith('=') ? cells[active].toUpperCase() : '';
        const used = [...formula.matchAll(/([A-F][1-9]):([A-F][1-9])|[A-F][1-9]/g)].flatMap((m) => (m[1] ? range(m[1], m[2]) : [m[0]]));
        table.querySelectorAll('td').forEach((td) => td.classList.toggle('is-used', used.includes(td.dataset.cell)));
      }
      function select(name, focus = true) {
        active = name;
        table.querySelectorAll('td').forEach((td) => { td.tabIndex = td.dataset.cell === name ? 0 : -1; });
        sheet.querySelector('output').textContent = name;
        input.value = cells[name] ?? '';
        if (focus) cell(name).focus();
        render();
      }
      function move(dx, dy) {
        const c = Math.max(0, Math.min(columns.length - 1, columns.indexOf(active[0]) + dx)), r = Math.max(1, Math.min(rows, Number(active.slice(1)) + dy));
        select(columns[c] + r);
      }

      table.addEventListener('click', (e) => e.target.dataset.cell && select(e.target.dataset.cell));
      table.addEventListener('dblclick', () => input.focus());
      table.addEventListener('keydown', (e) => {
        const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
        if (step) { e.preventDefault(); move(...step); }
        else if (e.key === 'Enter' || e.key === 'F2') { e.preventDefault(); input.focus(); }
        else if (e.key === 'Delete' || e.key === 'Backspace') { delete cells[active]; select(active); }
        else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) { e.preventDefault(); input.focus(); input.value = e.key; input.dispatchEvent(new Event('input')); }
      });
      input.addEventListener('input', () => { cells[active] = input.value; render(); });
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); move(0, 1); } if (e.key === 'Escape') cell(active).focus(); });
      select('A1', false);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/tables/mini-sheet/), see [more tables](../README.md) or [everything in the collection](../../README.md)
