# Cohort heatmap

A retention table shaded by value. Hovering traces the row and the week and spells the number out in words.

![Cohort heatmap preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Instrument Sans.

**Make it yours:** Replace `cohorts` with your own figures. Each row is `[label, people, week 1 %, week 2 %, ...]`.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;600;700&amp;display=swap">

<style>
  .cohort {
    --ink: #16233a;
    width: min(1010px, 94vw);
    color: var(--ink);

    & * { box-sizing: border-box; }
    & h2 { margin: 0 0 6px; font-size: 29px; letter-spacing: -.01em; }
    & output { display: block; min-height: 26px; margin-bottom: 20px; font-size: 18px; color: #4c5b74; }
    & .cohort-scroll { overflow-x: auto; }
    & table { width: 100%; min-width: 760px; border-spacing: 2px; font-size: 16px; font-variant-numeric: tabular-nums; }
    & th { font-weight: 400; text-align: left; white-space: nowrap; padding: 0 14px 0 0; color: #4c5b74; transition: color .1s; }
    & thead th { height: 32px; text-align: center; padding: 0; }
    & thead th:first-child { text-align: left; }
    & th.is-lit { color: var(--ink); font-weight: 700; }
    & td { height: 48px; padding: 0; text-align: center; transition: opacity .12s; }
    & td[data-v] { border-radius: 4px; cursor: default; }
    & td.cohort-size { color: #4c5b74; }
    & table.is-tracing td[data-v]:not(.is-lit) { opacity: .35; }
    & td:focus-visible { outline: 3px solid #f47230; outline-offset: 1px; }

    & .cohort-key { display: flex; align-items: center; gap: 10px; margin-top: 20px; font-size: 15px; color: #4c5b74; }
    & .cohort-key i { width: 200px; height: 10px; border-radius: 5px; }
  }
</style>

<section class="cohort">
  <h2>Who comes back to the climbing gym</h2>
  <output>Point at a square to read it.</output>
  <div class="cohort-scroll"><table></table></div>
  <div class="cohort-key">0% <i></i> 100% of the group still climbing</div>
</section>
<script>
  {
    document.querySelectorAll('.cohort').forEach((view) => {
      const cohorts = [
        ['2 March', 184, 82, 71, 63, 58, 54, 52, 51, 49], ['9 March', 162, 79, 66, 57, 49, 46, 43, 41],
        ['16 March', 201, 85, 74, 68, 62, 59, 57], ['23 March', 147, 76, 61, 50, 44, 39],
        ['30 March', 223, 88, 79, 72, 69], ['6 April', 196, 84, 73, 66], ['13 April', 238, 91, 83], ['20 April', 209, 87],
      ];
      // One hue from light to dark, so more ink always means more people.
      const ramp = ['#cce3fd', '#9dc8f7', '#6aabf1', '#338ced', '#2370cd', '#1757ac', '#0e3d7e'];
      const shade = (v) => Math.min(ramp.length - 1, Math.floor((v / 100) * ramp.length));
      const weeks = Math.max(...cohorts.map((c) => c.length - 2));
      const table = view.querySelector('table');
      const output = view.querySelector('output');
      const idle = output.textContent;

      view.querySelector('.cohort-key i').style.background = `linear-gradient(90deg, ${ramp})`;
      table.innerHTML = `<thead><tr><th scope="col">Joined in the week of</th><th scope="col">People</th>${Array.from({ length: weeks }, (_, i) => `<th scope="col">Week ${i + 1}</th>`).join('')}</tr></thead>
        <tbody>${cohorts.map(([label, size, ...values]) => `<tr><th scope="row">${label}</th><td class="cohort-size">${size}</td>${Array.from({ length: weeks }, (_, i) =>
          i in values ? `<td data-v="${values[i]}" tabindex="-1" style="background:${ramp[shade(values[i])]};color:${shade(values[i]) > 3 ? '#fff' : '#16233a'}">${values[i]}%</td>` : '<td></td>').join('')}</tr>`).join('')}</tbody>`;
      table.querySelector('[data-v]').tabIndex = 0;

      function trace(cell) {
        table.querySelectorAll('.is-lit').forEach((el) => el.classList.remove('is-lit'));
        table.classList.toggle('is-tracing', !!cell);
        if (!cell) { output.textContent = idle; return; }
        const row = cell.parentElement, column = cell.cellIndex;
        [...row.cells].forEach((el) => el.classList.add('is-lit'));
        [...table.rows].forEach((r) => r.cells[column]?.classList.add('is-lit'));
        const [label, size] = cohorts[row.rowIndex - 1];
        const people = Math.round((size * cell.dataset.v) / 100);
        output.textContent = `${people} of the ${size} people who joined in the week of ${label} still climbed in week ${column - 1}.`;
      }

      table.addEventListener('pointerover', (e) => trace(e.target.closest('[data-v]')));
      table.addEventListener('pointerleave', () => trace(null));
      table.addEventListener('focusin', (e) => trace(e.target.closest('[data-v]')));
      table.addEventListener('focusout', () => trace(null));

      // Arrow keys move between squares.
      table.addEventListener('keydown', (e) => {
        const move = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[e.key];
        const cell = e.target.closest('[data-v]');
        if (!move || !cell) return;
        e.preventDefault();
        const next = table.rows[cell.parentElement.rowIndex + move[0]]?.cells[cell.cellIndex + move[1]];
        if (!next?.dataset.v) return;
        cell.tabIndex = -1;
        next.tabIndex = 0;
        next.focus();
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/tables/cohort-heatmap/), see [more tables](../README.md) or [everything in the collection](../../README.md)
