# Habit stamps

A month of habits to stamp. Drag across days to fill them in, and watch the streaks grow.

![Habit stamps preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Gaegu.

**Make it yours:** Listen for `change` to save. Each cell is a checkbox with `name` and `value`, so the table also works inside a form.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gaegu:wght@400;700&amp;display=swap">

<style>
  .habits {
    color: #22304f;
    font: 700 23px/1.1 Gaegu, "Comic Sans MS", cursive;
    max-width: 96vw;

    & h2 { margin: 0 0 12px; font-size: 46px; line-height: 1; }
    & .habits-table { overflow-x: auto; }
    & table { border-collapse: collapse; user-select: none; -webkit-user-select: none; }
    & th { font-weight: 700; }
    & thead th { padding: 0 0 8px; font-size: 19px; font-weight: 400; }
    & thead th.is-today { background: #22304f; color: #fff; border-radius: 9px 9px 0 0; padding-top: 5px; }
    & tbody th { position: sticky; left: 0; z-index: 1; padding-right: 16px; background: #fff; text-align: right; white-space: nowrap; }
    & td { padding: 0; border: 2px solid #c9d6f2; }
    & td.is-late { border-left: 5px solid #c9d6f2; }
    & label { position: relative; display: block; width: 33px; height: 60px; cursor: pointer; }
    & label:has(:disabled) { background: repeating-linear-gradient(45deg, #f1f4fb 0 5px, #fff 5px 10px); cursor: default; }
    & input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: inherit; }
    & label svg { position: absolute; left: -4px; top: 9px; width: 41px; height: 41px; transform: scale(0); rotate: var(--r); pointer-events: none; }
    & :checked + svg { transform: none; transition: transform .16s cubic-bezier(.3, 1.4, .6, 1); }
    & label:has(:focus-visible) { box-shadow: inset 0 0 0 3px #22304f; }
    & .habits-streak { padding-left: 18px; border: 0; white-space: nowrap; }
    & .habits-streak b { display: inline-block; min-width: 1.2em; font-size: 38px; text-align: right; }
    @media (max-width: 700px) { font-size: 18px; & h2 { font-size: 34px; } & tbody th { padding-right: 9px; } }
  }
  @media (prefers-reduced-motion: reduce) { .habits svg { transition: none !important; } }
</style>

<section class="habits" aria-label="Habits">
  <h2>October, more or less</h2>
  <div class="habits-table"><table><thead></thead><tbody></tbody></table></div>
</section>
<script>
  {
    document.querySelectorAll('.habits').forEach((habits) => {
      const days = 21, today = 19;
      const shapes = {
        sun: '<circle cx="20" cy="20" r="9" fill="#ffb000"/><path d="M20 2v6M20 32v6M2 20h6M32 20h6M7 7l4 4M29 29l4 4M33 7l-4 4M11 29l-4 4" stroke="#ffb000" stroke-width="4" stroke-linecap="round"/>',
        drop: '<path d="M20 3q14 16 14 23a14 12 0 0 1-28 0Q6 19 20 3z" fill="#2f9bea"/><path d="M13 25q1 6 7 7" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>',
        book: '<path d="M3 8q9-4 17 2 8-6 17-2v24q-9-3-17 2-8-5-17-2z" fill="#e4483a"/><path d="M20 10v24M8 15l7 2M8 22l7 2M32 15l-7 2M32 22l-7 2" stroke="#fff" stroke-width="2.500"/>',
        leaf: '<path d="M5 34Q2 6 36 5q0 32-31 29z" fill="#3fa650"/><path d="M4 37 26 15" stroke="#22622d" stroke-width="3" stroke-linecap="round"/>',
        moon: '<path d="M26 4a17 17 0 1 0 11 24A15 15 0 0 1 26 4z" fill="#7a5ae0"/><circle cx="16" cy="22" r="2" fill="#fff"/><path d="M14 29q4 2 7-1" stroke="#fff" stroke-width="2.500" fill="none" stroke-linecap="round"/>',
      };
      const list = [['Up before eight', 'sun', '111011111100111'], ['Enough water', 'drop', '1101101111011111111'], ['Ten pages', 'book', '0111110111111001101'], ['Walk outside', 'leaf', '1010111010111111011'], ['Phone away at night', 'moon', '0001001000110000111']];

      habits.querySelector('thead').innerHTML = `<tr><td style="border:0"></td>${Array.from({ length: days }, (_, i) => `<th scope="col" class="${i + 1 === today ? 'is-today' : ''}">${i + 1}</th>`).join('')}<th></th></tr>`;
      habits.querySelector('tbody').innerHTML = list.map(([name, shape, done]) => `<tr><th scope="row">${name}</th>${Array.from({ length: days }, (_, i) => `<td class="${i && i % 7 === 0 ? 'is-late' : ''}"><label><input type="checkbox" name="${shape}" value="${i + 1}" aria-label="${name}, day ${i + 1}" ${done[i] === '1' ? 'checked' : ''} ${i >= today ? 'disabled' : ''}><svg viewBox="0 0 40 40" style="--r:${Math.round(Math.sin(i * 7 + name.length) * 17)}deg" aria-hidden="true">${shapes[shape]}</svg></label></td>`).join('')}<td class="habits-streak"><b></b> in a row</td></tr>`).join('');

      function streaks() {
        habits.querySelectorAll('tbody tr').forEach((row) => {
          const cells = [...row.querySelectorAll('input:enabled')].reverse().map((c) => c.checked);
          if (!cells[0]) cells.shift(); // today can still be done, so it does not break a streak
          const gap = cells.indexOf(false);
          row.querySelector('b').textContent = gap < 0 ? cells.length : gap;
        });
      }
      // Press on one day and drag: every day you cross gets the same value.
      let paint = null;
      habits.addEventListener('pointerdown', (event) => {
        const box = event.target.closest('label')?.querySelector('input:enabled');
        if (!box) return;
        event.preventDefault();
        box.focus();
        paint = !box.checked;
        set(box);
      });
      function set(box) { if (box.checked === paint) return; box.checked = paint; box.dispatchEvent(new Event('change', { bubbles: true })); }
      habits.addEventListener('pointermove', (event) => {
        if (paint === null) return;
        const box = document.elementFromPoint(event.clientX, event.clientY)?.closest('.habits label')?.querySelector('input:enabled');
        if (box) set(box);
      });
      addEventListener('pointerup', () => setTimeout(() => { paint = null; }));
      addEventListener('pointercancel', () => { paint = null; });
      habits.addEventListener('click', (event) => { if (event.detail && event.target.closest('label')) event.preventDefault(); });
      habits.addEventListener('change', streaks);
      streaks();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/tables/habit-stamps/), see [more tables](../README.md) or [everything in the collection](../../README.md)
