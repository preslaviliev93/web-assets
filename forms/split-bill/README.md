# Split the bill

A paper receipt that works out the tip and each person's share. It tears off one slip per guest.

![Split the bill preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Money is counted in whole cents, so the shares always add up to the total exactly.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .bill {
    display: grid;
    grid-template-columns: 370px 340px;
    gap: 56px;
    align-items: center;
    color: #1f2a2b;

    & .bill-paper { padding: 32px 28px 40px; background: #fff; clip-path: polygon(0 0, 100% 0, 100% calc(100% - 9px), 95% 100%, 90% calc(100% - 9px), 85% 100%, 80% calc(100% - 9px), 75% 100%, 70% calc(100% - 9px), 65% 100%, 60% calc(100% - 9px), 55% 100%, 50% calc(100% - 9px), 45% 100%, 40% calc(100% - 9px), 35% 100%, 30% calc(100% - 9px), 25% 100%, 20% calc(100% - 9px), 15% 100%, 10% calc(100% - 9px), 5% 100%, 0 calc(100% - 9px)); }
    & h2 { margin: 0 0 22px; font-size: 27px; text-align: center; }
    & .bill-line { display: flex; justify-content: space-between; align-items: center; min-height: 48px; font-size: 19px; }
    & .bill-line.is-total { margin-top: 12px; border-top: 2px dashed; font-size: 25px; font-weight: 700; min-height: 62px; }
    & .bill-money { display: flex; align-items: center; gap: 4px; }
    & input[type="number"] { width: 104px; height: 44px; box-sizing: border-box; border: 0; border-bottom: 3px solid; background: #eef6f5; color: inherit; font: inherit; font-size: 21px; text-align: right; }
    & .bill-people { display: flex; align-items: center; gap: 12px; font-size: 21px; }
    & .bill-people button { width: 44px; height: 44px; border: 2px solid; border-radius: 50%; background: none; color: inherit; font: inherit; font-size: 25px; line-height: 1; cursor: pointer; }
    & .bill-tips { display: flex; gap: 6px; }
    & .bill-tips label { padding: 10px 9px; border-radius: 6px; cursor: pointer; }
    & .bill-tips label:has(:checked) { background: #1f2a2b; color: #fff; }
    & .bill-tips input { position: absolute; opacity: 0; }
    & :focus-visible, & label:has(:focus-visible) { outline: 3px solid #e2574c; outline-offset: 2px; }
    & .bill-slips { position: relative; height: 420px; }
    & .bill-slip { position: absolute; left: 0; right: 0; top: calc(var(--i) * var(--step)); height: 88px; display: flex; align-items: center; justify-content: space-between; padding: 0 24px; background: #fff; border-top: 2px dashed #5fa8a0; box-shadow: 0 5px 9px #1f4a4540; font-size: 19px; rotate: var(--tilt); transition: top .3s; animation: bill-tear .45s cubic-bezier(.3, 1.3, .5, 1) backwards; }
    & .bill-slip b { font-size: 29px; }
    @media (max-width: 860px) { grid-template-columns: min(350px, 90vw); gap: 24px; padding: 24px 0; & .bill-paper { padding: 24px 16px 36px; } }
  }
  @keyframes bill-tear { from { translate: -130px -20px; rotate: -16deg; opacity: 0; } }
  @media (prefers-reduced-motion: reduce) { .bill .bill-slip { animation: none; transition: none; } }
</style>

<form class="bill">
  <div class="bill-paper">
    <h2>Osteria Lupo</h2>
    <div class="bill-line"><label for="bill-sum">Dinner</label><span class="bill-money">$<input id="bill-sum" type="number" min="0" step="0.01" value="86.40"></span></div>
    <div class="bill-line"><span>Tip</span><span class="bill-tips" role="radiogroup" aria-label="Tip">
      <label><input type="radio" name="tip" value="0">None</label><label><input type="radio" name="tip" value="10" checked>10%</label><label><input type="radio" name="tip" value="15">15%</label><label><input type="radio" name="tip" value="20">20%</label></span></div>
    <div class="bill-line"><span>People</span><span class="bill-people"><button type="button" data-add="-1" aria-label="One less">-</button><output>3</output><button type="button" data-add="1" aria-label="One more">+</button></span></div>
    <div class="bill-line is-total"><span>Total</span><span data-total></span></div>
  </div>
  <div class="bill-slips" aria-live="polite"></div>
</form>
<script>
  {
    document.querySelectorAll('.bill').forEach((form) => {
      const slips = form.querySelector('.bill-slips'), sum = form.querySelector('#bill-sum');
      const names = ['You', 'Mara', 'Teo', 'Ines', 'Jonas', 'Priya', 'Oskar', 'Lena'];
      const money = (cents) => `$${(cents / 100).toFixed(2)}`;
      let people = 3;

      function update() {
        const cents = Math.round(Math.max(0, sum.value) * 100);
        const total = cents + Math.round((cents * form.querySelector('[name="tip"]:checked').value) / 100);
        const share = Math.floor(total / people), left = total % people;
        form.querySelector('[data-total]').textContent = money(total);
        form.querySelector('.bill-people output').textContent = people;
        slips.style.setProperty('--step', `${Math.min(100, 330 / Math.max(1, people - 1))}px`);
        while (slips.children.length > people) slips.lastChild.remove();
        while (slips.children.length < people) {
          const i = slips.children.length;
          slips.insertAdjacentHTML('beforeend', `<div class="bill-slip" style="--i:${i};--tilt:${[-1.2, 0.9, -0.5, 1.4][i % 4]}deg;animation-delay:${i * 40}ms"><span>${names[i]}</span><b></b></div>`);
        }
        // Leftover cents go to the first few people, one each.
        [...slips.children].forEach((slip, i) => { slip.querySelector('b').textContent = money(share + (i < left)); });
      }
      form.addEventListener('input', update);
      form.addEventListener('submit', (e) => e.preventDefault());
      form.addEventListener('click', ({ target }) => {
        if (!target.dataset.add) return;
        people = Math.min(names.length, Math.max(1, people + Number(target.dataset.add)));
        update();
      });
      update();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/forms/split-bill/), see [more forms](../README.md) or [everything in the collection](../../README.md)
