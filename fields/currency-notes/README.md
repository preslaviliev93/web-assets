# Currency notes

Two linked amounts on banknotes. Type on either one, or swap them and they change places.

![Currency notes preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Playfair Display.

**Make it yours:** The `rates` object is demo data with one euro as the base. Replace it with rates from your own source.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;800&amp;display=swap">

<style>
  .notes {
    position: relative;
    display: grid;
    gap: 18px;
    width: min(480px, 92vw);
    font: 600 18px/1.2 "Playfair Display", Georgia, serif;

    & .note { position: relative; display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 14px; height: 164px; padding: 0 30px; box-sizing: border-box; overflow: hidden; background: repeating-radial-gradient(circle at 12% 130%, #0000 0 7px, #0000000f 7px 9px), repeating-radial-gradient(circle at 92% -40%, #0000 0 7px, #0000000f 7px 9px), var(--c); color: var(--ink); box-shadow: 0 9px 0 -3px #0004; transition: background-color .4s, color .4s; }
    & .note::before { content: ""; position: absolute; inset: 9px; border: 2px solid; opacity: .45; pointer-events: none; }
    & .note input { width: 100%; min-width: 0; padding: 4px 0; border: 0; border-bottom: 3px solid #0000; background: none; color: inherit; font: inherit; font-size: 48px; font-weight: 800; font-variant-numeric: lining-nums; outline: none; }
    & .note input:focus { border-color: currentColor; }
    & select { padding: 11px 13px; border: 2px solid currentColor; border-radius: 30px; background: #ffffff59; color: inherit; font: inherit; cursor: pointer; }
    & select option { color: #111; }
    & select:focus-visible { outline: 3px solid currentColor; outline-offset: 2px; }
    & button { position: absolute; z-index: 1; left: 50%; top: 173px; width: 66px; height: 66px; margin: -33px; border: 6px solid #14323a; border-radius: 50%; background: #ffc94a; color: #14323a; cursor: pointer; }
    & button svg { display: block; width: 28px; margin: auto; transition: rotate .4s; }
    & button.is-turned svg { rotate: 180deg; }
    & button:focus-visible { outline: 4px solid #fff; }
    & p { margin: 0; color: #b9d7d2; text-align: center; font-family: inherit; }
    @media (max-width: 420px) { & .note { padding: 0 22px; } & .note input { font-size: 36px; } }
  }
</style>

<div class="notes">
  <div class="note"><input inputmode="decimal" aria-label="Amount you have" value="250"><select aria-label="Currency you have"></select></div>
  <button type="button" aria-label="Swap the two currencies"><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M9 3v20m0 0-6-6m6 6 6-6M19 25V5m0 0-6 6m6-6 6 6" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round" /></svg></button>
  <div class="note"><input inputmode="decimal" aria-label="Amount you get"><select aria-label="Currency you get"></select></div>
  <p aria-live="polite"></p>
</div>
<script>
  {
    document.querySelectorAll('.notes').forEach((notes) => {
      const rates = { EUR: 1, USD: 1.16, GBP: .87, JPY: 180, CHF: .93 }; // example rates
      const looks = { EUR: ['#a9c8f0', '#173766'], USD: ['#b9dcae', '#1d4a26'], GBP: ['#e3b8dd', '#5c1c56'], JPY: ['#f3d19c', '#6d3910'], CHF: ['#f6b3ab', '#7a1a1a'] };
      const cards = [...notes.querySelectorAll('.note')], button = notes.querySelector('button');
      const amounts = cards.map((c) => c.querySelector('input')), kinds = cards.map((c) => c.querySelector('select'));
      const read = (text) => Number.parseFloat(text.replace(/[^\d.,]/g, '').replace(/,(?=\d{3}\b)/g, '').replace(',', '.')) || 0;
      const write = (value, kind) => value.toLocaleString('en', { maximumFractionDigits: kind === 'JPY' ? 0 : 2 });

      kinds.forEach((select, i) => {
        select.innerHTML = Object.keys(rates).map((name) => `<option>${name}</option>`).join('');
        select.value = ['EUR', 'JPY'][i];
      });
      function convert(from) {
        const to = 1 - from, a = kinds[from].value, b = kinds[to].value;
        amounts[to].value = write(read(amounts[from].value) / rates[a] * rates[b], b);
        cards.forEach((card, i) => { [card.style.cssText] = [`--c:${looks[kinds[i].value][0]};--ink:${looks[kinds[i].value][1]}`]; });
        const [x, y] = kinds.map((k) => k.value);
        notes.querySelector('p').textContent = `1 ${x} is ${(rates[y] / rates[x]).toPrecision(4) * 1} ${y}`;
      }
      amounts.forEach((input, i) => input.addEventListener('input', () => convert(i)));
      kinds.forEach((select) => select.addEventListener('change', () => convert(0)));
      button.addEventListener('click', () => {
        [kinds[0].value, kinds[1].value] = [kinds[1].value, kinds[0].value];
        [amounts[0].value, amounts[1].value] = [amounts[1].value, amounts[0].value];
        convert(0);
        button.classList.toggle('is-turned');
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const gap = cards[1].offsetTop - cards[0].offsetTop;
        cards.forEach((card, i) => card.animate([{ transform: `translateY(${i ? -gap : gap}px)` }, { transform: `translate(${i ? 46 : -46}px, ${(i ? -gap : gap) / 2}px) rotate(${i ? 4 : -4}deg)` }, { transform: 'none' }], { duration: 520, easing: 'ease-in-out' }));
      });
      convert(0);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/fields/currency-notes/), see [more fields](../README.md) or [everything in the collection](../../README.md)
