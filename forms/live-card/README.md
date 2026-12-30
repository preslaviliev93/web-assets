# Live card payment

The card fills in as you type, detects the brand and flips over for the security code.

![Live card payment preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** This is only the interface. Never send raw card numbers to your own server. Hand them to a payment provider such as Stripe or Adyen.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .pay {
    --ink: #12233f;
    display: grid;
    grid-template-columns: 380px 340px;
    gap: 48px;
    align-items: center;
    color: var(--ink);

    & * { box-sizing: border-box; }

    & .pay-card { height: 238px; perspective: 1100px; }
    & .pay-inner { position: relative; height: 100%; transform-style: preserve-3d; transition: transform .7s cubic-bezier(.4, .1, .2, 1); }
    &.is-flipped .pay-inner { transform: rotateY(180deg); }
    & .pay-face {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 24px 26px;
      border-radius: 20px;
      overflow: hidden;
      backface-visibility: hidden;
      background: #ff5a4e;
      color: #fff;
      box-shadow: 0 24px 34px -18px #7a1d1799;
    }
    /* Contour lines, drawn with two offset ring patterns. */
    & .pay-face::before {
      content: "";
      position: absolute;
      inset: 0;
      background:
        repeating-radial-gradient(ellipse 90% 60% at 86% 12%, #0000 0 15px, #fff3 15px 16.5px),
        repeating-radial-gradient(ellipse 60% 90% at 4% 108%, #0000 0 15px, #fff2 15px 16.5px);
    }
    & .pay-face > * { position: relative; }
    & .pay-back { transform: rotateY(180deg); justify-content: center; gap: 22px; background: #d9443a; }
    & .pay-stripe { height: 46px; margin: 0 -26px; background: #2a1010; }
    & .pay-sign { display: flex; align-items: center; justify-content: flex-end; height: 40px; padding-right: 14px; border-radius: 5px; background: #fff; color: var(--ink); font-size: 19px; }

    & .pay-row { display: flex; justify-content: space-between; align-items: center; gap: 14px; }
    & .pay-bank { font-size: 20px; font-weight: 700; }
    & .pay-chip { width: 46px; height: 34px; border-radius: 7px; background: linear-gradient(90deg, #0000 32%, #a8823a 32% 34%, #0000 34% 66%, #a8823a 66% 68%, #0000 68%), linear-gradient(#0000 48%, #a8823a 48% 52%, #0000 52%), #f0cf7f; }
    & .pay-number { font-size: 27px; font-variant-numeric: tabular-nums; letter-spacing: .03em; white-space: nowrap; }
    & .pay-number i { display: inline-block; font-style: normal; min-width: .56em; text-align: center; }
    & .pay-number i.is-new { animation: pay-digit .3s cubic-bezier(.2, 1.5, .5, 1); }
    & .pay-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 18px; }
    & .pay-date { font-size: 18px; font-variant-numeric: tabular-nums; }

    & form { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    & label { font-size: 15px; font-weight: 600; }
    & .pay-wide { grid-column: 1 / -1; }
    & input {
      display: block;
      width: 100%;
      height: 50px;
      margin-top: 6px;
      padding: 0 14px;
      border: 1.5px solid #a9b8cf;
      border-radius: 9px;
      background: #fff;
      color: inherit;
      font: inherit;
      font-size: 17px;
      font-weight: 400;
    }
    & input:focus { outline: 3px solid #ff5a4e66; border-color: #d9443a; }
    & input[aria-invalid="true"] { border-color: #b3261e; }
    & output { grid-column: 1 / -1; min-height: 20px; font-size: 15px; color: #b3261e; }
    & button { grid-column: 1 / -1; height: 54px; border: 0; border-radius: 9px; background: var(--ink); color: #fff; font: inherit; font-size: 18px; font-weight: 650; cursor: pointer; }
    & button:hover { background: #21406f; }
    & button:focus-visible { outline: 3px solid #ff5a4e; outline-offset: 3px; }

    @media (max-width: 840px) { grid-template-columns: min(380px, 90vw); gap: 26px; }
  }

  @keyframes pay-digit { from { transform: translateY(12px); opacity: 0; } }
  @media (prefers-reduced-motion: reduce) { .pay * { animation: none !important; transition: none !important; } }
</style>

<section class="pay">
  <div class="pay-card" aria-hidden="true">
    <div class="pay-inner">
      <div class="pay-face">
        <div class="pay-row"><span class="pay-bank">Northbank</span><span class="pay-brand">Card</span></div>
        <div class="pay-chip"></div>
        <div class="pay-number"></div>
        <div class="pay-row"><span class="pay-name">Your name</span><span class="pay-date">MM/YY</span></div>
      </div>
      <div class="pay-face pay-back">
        <div class="pay-stripe"></div>
        <div class="pay-sign">•••</div>
      </div>
    </div>
  </div>
  <form novalidate>
    <label class="pay-wide">Card number<input name="number" inputmode="numeric" autocomplete="cc-number" placeholder="4242 4242 4242 4242" maxlength="19"></label>
    <label class="pay-wide">Name on card<input name="name" autocomplete="cc-name" maxlength="28"></label>
    <label>Expires<input name="date" inputmode="numeric" autocomplete="cc-exp" placeholder="MM/YY" maxlength="5"></label>
    <label>Security code<input name="cvc" inputmode="numeric" autocomplete="cc-csc" maxlength="4"></label>
    <output></output>
    <button>Pay $48.00</button>
  </form>
</section>
<script>
  {
    document.querySelectorAll('.pay').forEach((pay) => {
      const form = pay.querySelector('form');
      const { number, name, date, cvc } = form.elements;
      const $ = (selector) => pay.querySelector(selector);
      const message = $('output');
      const brands = [[/^4/, 'Visa'], [/^(5[1-5]|2[2-7])/, 'Mastercard'], [/^3[47]/, 'Amex'], [/^6/, 'Discover']];
      const digits = (input) => input.value.replace(/\D/g, '');
      let shown = '';

      function drawNumber() {
        const value = digits(number);
        $('.pay-number').innerHTML = Array.from({ length: 16 }, (_, i) => {
          const fresh = value[i] && value[i] !== shown[i] ? ' class="is-new"' : '';
          return `${i && i % 4 === 0 ? '&ensp;' : ''}<i${fresh}>${value[i] ?? '•'}</i>`;
        }).join('');
        shown = value;
        $('.pay-brand').textContent = brands.find(([test]) => test.test(value))?.[1] ?? 'Card';
      }

      number.addEventListener('input', () => {
        number.value = digits(number).slice(0, 16).replace(/(.{4})(?=.)/g, '$1 ');
        drawNumber();
      });
      name.addEventListener('input', () => { $('.pay-name').textContent = name.value || 'Your name'; });
      date.addEventListener('input', () => {
        const value = digits(date).slice(0, 4);
        date.value = value.length > 2 ? `${value.slice(0, 2)}/${value.slice(2)}` : value;
        $('.pay-date').textContent = date.value || 'MM/YY';
      });
      cvc.addEventListener('input', () => { cvc.value = digits(cvc); $('.pay-sign').textContent = cvc.value || '•••'; });
      cvc.addEventListener('focus', () => pay.classList.add('is-flipped'));
      cvc.addEventListener('blur', () => pay.classList.remove('is-flipped'));

      // Luhn checksum catches typos before the number goes anywhere.
      const luhn = (value) => value.length > 13 && [...value].reverse().reduce((sum, d, i) => {
        const n = i % 2 ? d * 2 : Number(d);
        return sum + (n > 9 ? n - 9 : n);
      }, 0) % 10 === 0;

      function inFuture() {
        const [month, year] = date.value.split('/').map(Number);
        return month >= 1 && month <= 12 && new Date(2000 + year, month) > new Date();
      }

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const checks = [
          [number, luhn(digits(number)), 'Check the card number. One of the digits looks wrong.'],
          [name, name.value.trim(), 'Add the name printed on the card.'],
          [date, inFuture(), 'Check the expiry date. It should be in the future.'],
          [cvc, cvc.value.length > 2, 'Add the 3 or 4 digit security code.'],
        ];
        checks.forEach(([input, ok]) => input.setAttribute('aria-invalid', !ok));
        const problem = checks.find(([, ok]) => !ok);
        message.textContent = problem?.[2] ?? '';
        if (problem) return problem[0].focus();
        form.querySelector('button').textContent = 'Paid $48.00';
      });

      drawNumber();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/forms/live-card/), see [more forms](../README.md) or [everything in the collection](../../README.md)
