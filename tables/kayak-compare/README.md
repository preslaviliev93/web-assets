# Side by side compare

Three products compared line by line. The best number in each row wins the ribbon, and one switch hides what they share.

![Side by side compare preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Familjen Grotesk.

**Make it yours:** In the `rows` list, `best` is `max`, `min` or left out. Values can be numbers with a unit, words, or true and false.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@500;700&amp;display=swap">

<style>
  .compare {
    width: min(960px, 94vw);
    color: #12302b;
    font: 500 18px/1.3 "Familjen Grotesk", "Trebuchet MS", sans-serif;

    & table { width: 100%; border-collapse: collapse; table-layout: fixed; }
    & thead th { padding: 0 12px 16px; vertical-align: bottom; font-size: 25px; font-weight: 700; line-height: 1.1; }
    & thead svg { display: block; width: 100%; margin-bottom: 14px; overflow: visible; transition: transform .5s cubic-bezier(.3, 1.6, .5, 1); }
    & thead th:hover svg { transform: rotate(-3deg) translateY(-5px); }
    & thead th:first-child { text-align: left; font-size: 38px; padding-left: 0; }
    & tbody th { padding: 15px 0; text-align: left; font-weight: 500; }
    & tbody td { padding: 6px 12px; text-align: center; font-size: 21px; font-weight: 700; }
    & tbody tr { border-top: 2px solid #bcdcd4; }
    & td span { display: inline-block; padding: 7px 24px 7px 14px; }
    & td.is-best span { background: #ff7a45; clip-path: polygon(0 0, 100% 0, calc(100% - 11px) 50%, 100% 100%, 0 100%); animation: compare-best .35s; }
    & td.is-no { color: #7b9a93; font-weight: 500; }
    & tfoot td { padding: 20px 12px 0; text-align: center; }
    & .compare-pick { width: 100%; padding: 14px 8px; border: 0; border-radius: 9px; background: #12302b; color: #fff; font: inherit; font-weight: 700; cursor: pointer; }
    & .compare-pick:hover { background: #1f5a4f; }
    & label { display: flex; align-items: center; gap: 10px; font-size: 17px; font-weight: 500; line-height: 1.2; margin-top: 14px; cursor: pointer; }
    & input { width: 22px; height: 22px; margin: 0; flex: none; accent-color: #12302b; }
    & :is(button, input):focus-visible { outline: 3px solid #ff7a45; outline-offset: 3px; }
    @media (max-width: 640px) { font-size: 15px; & thead th { font-size: 17px; padding: 0 4px 12px; } & thead th:first-child { font-size: 22px; } & tbody td { padding: 5px 2px; font-size: 16px; } & td span { padding: 6px 14px 6px 8px; } & label { font-size: 13px; gap: 6px; } & tfoot td { padding: 14px 3px; } & .compare-pick { font-size: 14px; } }
  }
  @keyframes compare-best { from { transform: scaleX(.4); opacity: 0; } }
  @media (prefers-reduced-motion: reduce) { .compare * { animation: none !important; transition: none !important; } }
</style>

<div class="compare"><table>
  <thead><tr>
    <th>Pick a kayak<label><input type="checkbox"> Only show differences</label></th>
  </tr></thead>
  <tbody></tbody>
  <tfoot><tr><td></td></tr></tfoot>
</table></div>
<script>
  {
    document.querySelectorAll('.compare').forEach((compare) => {
      const items = [{ name: 'Otter 270', c: '#ffc53d' }, { name: 'Heron Tour', c: '#3f8efc' }, { name: 'Pike Duo', c: '#ef476f' }];
      const rows = [
        { name: 'Price', unit: '$', values: [340, 780, 690], best: 'min' },
        { name: 'Weight', unit: ' kg', values: [18, 24, 31], best: 'min' },
        { name: 'Top speed', unit: ' km/h', values: [6, 10, 8], best: 'max' },
        { name: 'Room for', unit: ' kg', values: [110, 140, 230], best: 'max' },
        { name: 'Seats', values: ['One', 'One', 'Two'] },
        { name: 'Dry storage', values: [false, true, true] },
        { name: 'Paddle included', values: [true, true, true] },
      ];
      const show = (value, unit = '') => (value === true ? 'Yes' : value === false ? 'No' : unit === '$' ? `$${value}` : `${value}${unit}`);

      compare.querySelector('thead tr').insertAdjacentHTML('beforeend', items.map(({ name, c }, i) => `<th scope="col"><svg viewBox="0 0 200 70" aria-hidden="true"><path d="M2 34q98-30 196 0-98 44-196 0z" fill="${c}"/><path d="M2 34q98 22 196 0-98 44-196 0z" fill="#0002"/>${(i === 2 ? [68, 128] : [100]).map((x) => `<ellipse cx="${x}" cy="28" rx="22" ry="7" fill="#12302b"/>`).join('')}<path d="M52 66 148 2" stroke="#8a5a2b" stroke-width="5"/><path d="M40 74l20-13-5-8-20 13zM144 9l20-13-5-8-20 13z" fill="#12302b"/></svg>${name}</th>`).join(''));
      compare.querySelector('tfoot tr').insertAdjacentHTML('beforeend', items.map(({ name }) => `<td><button type="button" class="compare-pick" value="${name}">Choose</button></td>`).join(''));
      compare.querySelector('tbody').innerHTML = rows.map((row) => {
        const best = row.best && Math[row.best](...row.values);
        return `<tr ${row.values.every((v) => v === row.values[0]) ? 'data-same' : ''}><th scope="row">${row.name}</th>${row.values.map((v) => `<td class="${v === best ? 'is-best' : ''}${v === false ? ' is-no' : ''}"><span>${show(v, row.unit)}</span></td>`).join('')}</tr>`;
      }).join('');

      compare.querySelector('input').addEventListener('change', (event) => compare.querySelectorAll('[data-same]').forEach((row) => { row.hidden = event.target.checked; }));
      compare.addEventListener('click', ({ target }) => {
        if (!target.matches('.compare-pick')) return;
        compare.querySelectorAll('.compare-pick').forEach((button) => { button.textContent = button === target ? 'Chosen' : 'Choose'; });
        compare.dispatchEvent(new CustomEvent('choose', { detail: target.value, bubbles: true }));
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/tables/kayak-compare/), see [more tables](../README.md) or [everything in the collection](../../README.md)
