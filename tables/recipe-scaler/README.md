# Recipe scaler

An ingredient table that follows the number of people, in grams or cups, with sensible fractions and a pot that grows.

![Recipe scaler preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Gloock, Work Sans.

**Make it yours:** Amounts are per person in grams or millilitres. Add `cup` (grams in one cup) or `piece` to choose how each one is shown.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gloock&amp;family=Work+Sans:wght@500;700&amp;display=swap">

<style>
  .recipe {
    display: grid;
    grid-template-columns: 330px 1fr;
    width: min(940px, 94vw);
    background: #fff;
    color: #2a1410;
    font: 500 18px/1.35 "Work Sans", "Trebuchet MS", sans-serif;

    & .recipe-side { display: grid; align-content: space-between; gap: 18px; padding: 34px 30px; background: #ffc93c; }
    & h2 { margin: 0; font: 43px/1.02 Gloock, Georgia, serif; }
    & svg { display: block; width: 100%; height: 210px; overflow: visible; }
    & .recipe-pot { transform-origin: 130px 190px; transform: scale(var(--pot, 1)); transition: transform .4s cubic-bezier(.3, 1.7, .5, 1); }
    & .recipe-steam { fill: none; stroke: #fff; stroke-width: 7; stroke-linecap: round; animation: recipe-steam 2.4s infinite; }
    & .recipe-steam + .recipe-steam { animation-delay: .8s; } & .recipe-steam + .recipe-steam + .recipe-steam { animation-delay: 1.6s; }
    & .recipe-people { display: flex; align-items: center; justify-content: space-between; }
    & .recipe-people output { text-align: center; } & .recipe-people b { display: block; font: 53px/1 Gloock, Georgia, serif; }
    & .recipe-people button { width: 58px; height: 58px; border: 0; border-radius: 50%; background: #2a1410; color: #fff; font: 700 31px/1 "Work Sans", sans-serif; cursor: pointer; }
    & .recipe-people button:disabled { opacity: .3; }
    & .recipe-list { padding: 28px 34px 30px; }
    & fieldset { display: flex; gap: 20px; margin: 0 0 10px; padding: 0; border: 0; }
    & fieldset label { display: flex; align-items: center; gap: 8px; cursor: pointer; }
    & input { width: 22px; height: 22px; margin: 0; accent-color: #d63a2f; cursor: pointer; }
    & table { width: 100%; border-collapse: collapse; }
    & td { padding: 10px 0; border-top: 2px solid #f3e2dc; }
    & td:first-child { width: 38px; line-height: 0; } & td:last-child { text-align: right; }
    & td label { cursor: pointer; }
    & .recipe-amount { font-weight: 700; font-variant-numeric: tabular-nums; }
    & tr:has(:checked) td { color: #b39a93; } & tr:has(:checked) label { text-decoration: line-through; }
    & .recipe-amount.is-new { animation: recipe-new .35s; }
    & :is(button, input):focus-visible { outline: 3px solid #d63a2f; outline-offset: 3px; }
    @media (max-width: 760px) { grid-template-columns: 1fr; & svg { height: 150px; } & .recipe-side, & .recipe-list { padding: 22px; } & h2 { font-size: 35px; } }
  }
  @keyframes recipe-steam { 0% { opacity: 0; transform: translateY(12px); } 40% { opacity: 1; } 100% { opacity: 0; transform: translateY(-22px); } }
  @keyframes recipe-new { from { transform: translateY(-9px); opacity: 0; } }
  @media (prefers-reduced-motion: reduce) { .recipe * { animation: none !important; transition: none !important; } .recipe-steam { opacity: 1; } }
</style>

<section class="recipe" aria-label="Tomato stew">
  <div class="recipe-side">
    <h2>Smoky tomato stew</h2>
    <svg viewBox="0 0 260 210" aria-hidden="true"><path class="recipe-steam" d="M95 62q-14-14 0-28t0-28" /><path class="recipe-steam" d="M130 56q-14-14 0-28t0-28" /><path class="recipe-steam" d="M165 62q-14-14 0-28t0-28" /><g class="recipe-pot"><path d="M58 100h144v66q0 24-24 24H82q-24 0-24-24z" fill="#d63a2f" /><path d="M58 118H36q-8 0-8-8t8-8h22zM202 118h22q8 0 8-8t-8-8h-22z" fill="#2a1410" /><path d="M50 88h160v15H50z" fill="#2a1410" /><path d="M78 118v44" stroke="#ff8f7d" stroke-width="10" stroke-linecap="round" /></g></svg>
    <div class="recipe-people"><button type="button" data-by="-1" aria-label="One person less">&minus;</button><output aria-live="polite"><b></b><span></span></output><button type="button" data-by="1" aria-label="One person more">+</button></div>
  </div>
  <div class="recipe-list">
    <fieldset aria-label="Units"><label><input type="radio" name="recipe-units" value="metric" checked>Grams</label><label><input type="radio" name="recipe-units" value="cups">Cups and spoons</label></fieldset>
    <table><tbody></tbody></table>
  </div>
</section>
<script>
  {
    document.querySelectorAll('.recipe').forEach((recipe) => {
      // Amount for one person. `cup` is the weight of one US cup of it.
      const items = [
        { name: 'Tinned tomatoes', g: 200, cup: 240 }, { name: 'Red lentils', g: 50, cup: 190 }, { name: 'Onions', piece: .5 }, { name: 'Garlic cloves', piece: 1.5 },
        { name: 'Vegetable stock', ml: 150, cup: 240 }, { name: 'Olive oil', ml: 10, cup: 218 }, { name: 'Smoked paprika', g: 1.5, cup: 110 }, { name: 'Sugar', g: 2, cup: 200 }, { name: 'Bread, for the pot', piece: 1.5 },
      ];
      const body = recipe.querySelector('tbody'), [less, more] = recipe.querySelectorAll('[data-by]');
      let people = 4;

      const signs = [[0, ''], [.25, '\u00bc'], [1 / 3, '\u2153'], [.5, '\u00bd'], [2 / 3, '\u2154'], [.75, '\u00be'], [1, '']];
      function fraction(n) { // nearest quarter or third, the way measuring cups come
        const whole = Math.floor(n), [part, sign] = signs.reduce((a, b) => (Math.abs(b[0] - n + whole) < Math.abs(a[0] - n + whole) ? b : a));
        const base = whole + (part === 1);
        return `${base || (sign ? '' : 0)}${sign}`;
      }
      function amount(item, cups) {
        const n = (item.piece ?? item.g ?? item.ml) * people;
        if (item.piece) return fraction(n);
        if (!cups) return `${n >= 1000 ? `${+(n / 1000).toFixed(2)} ${item.g ? 'kg' : 'l'}` : `${n >= 20 ? Math.round(n / 5) * 5 : +n.toFixed(1)} ${item.g ? 'g' : 'ml'}`}`;
        const cup = n / item.cup, spoons = cup * 16;
        if (cup >= .24) return `${fraction(cup)} ${cup > 1.1 ? 'cups' : 'cup'}`;
        return spoons >= .9 ? `${fraction(spoons)} tbsp` : `${fraction(spoons * 3)} tsp`;
      }
      body.innerHTML = items.map(({ name }, i) => `<tr><td><input type="checkbox" id="recipe-${i}"></td><td><label for="recipe-${i}">${name}</label></td><td><span class="recipe-amount"></span></td></tr>`).join('');
      function draw() {
        const cups = recipe.querySelector('[value="cups"]').checked;
        body.querySelectorAll('.recipe-amount').forEach((cell, i) => {
          const text = amount(items[i], cups);
          if (cell.textContent === text) return;
          cell.textContent = text;
          cell.classList.remove('is-new');
          void cell.offsetWidth;
          cell.classList.add('is-new');
        });
        recipe.querySelector('output b').textContent = people;
        recipe.querySelector('output span').textContent = people === 1 ? 'person' : 'people';
        recipe.style.setProperty('--pot', .5 + Math.min(12, people) * .062);
        less.disabled = people === 1;
        more.disabled = people === 24;
      }
      recipe.addEventListener('click', ({ target }) => { if (target.dataset.by) { people += Number(target.dataset.by); draw(); } });
      recipe.querySelector('fieldset').addEventListener('change', draw);
      draw();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/tables/recipe-scaler/), see [more tables](../README.md) or [everything in the collection](../../README.md)
