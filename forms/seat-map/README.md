# Cinema seats

Pick seats in a curved hall. Point at one and the screen shows the view from there.

![Cinema seats preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Archivo.

**Make it yours:** Taken seats come from `data-taken`. The chosen seats are posted in the hidden input named `seats`.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75..125,400..800&amp;display=swap">

<style>
  .seats {
    width: min(860px, 94vw);
    color: #f3e8ff;
    text-align: center;

    & .seats-screen { width: 62%; height: 92px; margin: 0 auto 4px; perspective: 500px; }
    & .seats-screen div { height: 100%; border-radius: 6px; background: linear-gradient(#ff9e6d 0 58%, #ffd9a0 58% 63%, #2f6f8f 63%); overflow: hidden; position: relative; transform: rotateX(-12deg) translateX(calc(var(--side, 0) * -14px)) rotateY(calc(var(--side, 0) * 20deg)) scale(var(--near, 1)); transition: transform .3s; box-shadow: 0 24px 60px #ff9e6d55; }
    & .seats-screen div::before { content: ""; position: absolute; left: 50%; top: 30px; width: 46px; height: 46px; margin-left: -23px; border-radius: 50%; background: #fff3cf; clip-path: inset(0 0 22px); }
    & .seats-hall { display: grid; gap: 7px; padding: 26px 0 10px; }
    & .seats-row { display: flex; justify-content: center; gap: 7px; }
    & .seats-row button { width: 42px; height: 38px; padding: 0; border: 0; border-radius: 12px 12px 6px 6px; background: #7d4fb8; color: #fff; font: inherit; font-size: 15px; cursor: pointer; transform: translateY(var(--dip)) rotate(var(--turn)); transition: background .12s, scale .15s; }
    & .seats-row button:nth-child(4), & .seats-row button:nth-child(10) { margin-right: 24px; }
    & .seats-row button:hover:not(:disabled) { scale: 1.12; }
    & .seats-row button:hover:not(:disabled, [aria-pressed="true"]) { background: #a071e0; }
    & .seats-row button[aria-pressed="true"] { background: #ffcf4a; color: #33200a; font-weight: 700; }
    & .seats-row button:disabled { background: #40285c; color: #0000; cursor: default; }
    & .seats-foot { display: flex; align-items: center; justify-content: space-between; gap: 20px; margin-top: 38px; text-align: left; }
    & output { font-size: 21px; font-weight: 600; font-stretch: 90%; }
    & output small { display: block; margin-top: 3px; font-size: 16px; font-weight: 400; color: #cdb6e6; }
    & .seats-book { height: 56px; padding: 0 30px; border: 0; border-radius: 12px; background: #ffcf4a; color: #33200a; font: inherit; font-size: 19px; font-weight: 700; cursor: pointer; }
    & .seats-book:disabled { background: #54396f; color: #cdb6e6; cursor: default; }
    & button:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
    @media (max-width: 700px) {
      & .seats-row { gap: 3px; } & .seats-row button { width: 20px; height: 26px; border-radius: 6px 6px 3px 3px; font-size: 10px; transform: translateY(calc(var(--dip) * .4)); }
      & .seats-row button:nth-child(4), & .seats-row button:nth-child(10) { margin-right: 9px; }
      & .seats-book { padding: 0 18px; } & output { font-size: 17px; }
    }
  }
</style>

<form class="seats" data-rows="ABCDEF" data-columns="14" data-price="9" data-taken="A3 A4 B9 C6 C7 C8 D2 D3 D11 D12 E7 E8 E9 F1 F13 F14">
  <div class="seats-screen" aria-hidden="true"><div></div></div>
  <div class="seats-hall"></div>
  <div class="seats-foot"><output aria-live="polite"></output><button class="seats-book" disabled>Book seats</button></div>
  <input type="hidden" name="seats">
</form>
<script>
  {
    document.querySelectorAll('.seats').forEach((form) => {
      const { rows, columns, price, taken } = form.dataset;
      const hall = form.querySelector('.seats-hall'), output = form.querySelector('output');
      const gone = taken.split(' '), middle = (columns - 1) / 2;

      hall.innerHTML = [...rows].map((row) => `<div class="seats-row" role="group" aria-label="Row ${row}">${Array.from({ length: columns }, (_, i) => {
        const off = (i - middle) / middle; // -1 at the left wall, 1 at the right
        const id = row + (i + 1);
        return `<button type="button" data-seat="${id}" data-off="${off}" aria-pressed="false" aria-label="Seat ${id}" style="--dip:${(1 - off * off) * 26}px;--turn:${off * -9}deg" ${gone.includes(id) ? 'disabled' : ''}>${i + 1}</button>`;
      }).join('')}</div>`).join('');

      function look(seat) {
        const row = rows.indexOf(seat.dataset.seat[0]);
        form.style.setProperty('--side', seat.dataset.off);
        form.style.setProperty('--near', 1.12 - (row / (rows.length - 1)) * 0.28);
      }
      function update() {
        const picked = [...hall.querySelectorAll('[aria-pressed="true"]')].map((s) => s.dataset.seat);
        form.querySelector('[name="seats"]').value = picked.join(',');
        form.querySelector('.seats-book').disabled = !picked.length;
        output.innerHTML = picked.length ? `${picked.join(', ')}<small>${picked.length} ticket${picked.length > 1 ? 's' : ''}, $${picked.length * price}</small>` : `The Long Swim, tonight at 20:15<small>Choose your seats. Every seat is $${price}.</small>`;
      }
      hall.addEventListener('click', ({ target }) => {
        if (!target.dataset.seat) return;
        target.setAttribute('aria-pressed', target.getAttribute('aria-pressed') !== 'true');
        update();
      });
      ['pointerover', 'focusin'].forEach((type) => hall.addEventListener(type, ({ target }) => target.dataset.seat && look(target)));
      hall.addEventListener('pointerleave', () => { form.style.removeProperty('--side'); form.style.removeProperty('--near'); });
      form.addEventListener('submit', (e) => { e.preventDefault(); output.innerHTML = 'Booked. See you at 20:15.<small>Your tickets are on the way.</small>'; });
      update();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/forms/seat-map/), see [more forms](../README.md) or [everything in the collection](../../README.md)
