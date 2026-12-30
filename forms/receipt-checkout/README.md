# Receipt checkout

A checkout where the receipt prints out line by line as you fill in the form, and tears off when you pay.

![Receipt checkout preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: VT323, Sora.

**Make it yours:** Edit the `cart`, the delivery prices and the `codes` object in the script. Amounts are kept in cents.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=VT323&amp;family=Sora:wght@500;700&amp;display=swap">

<style>
  .till {
    display: grid;
    grid-template-columns: 1fr 350px;
    gap: 60px;
    width: min(940px, 92vw);
    height: 620px;
    color: #131c33;
    font: 500 16px/1.4 Sora, "Trebuchet MS", sans-serif;

    & h2 { margin: 0; font-size: 37px; font-weight: 700; line-height: 1.05; letter-spacing: -.02em; }
    & .till-fields { display: grid; align-content: center; gap: 19px; }
    & .till-fields label { display: grid; gap: 7px; }
    & .till-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    & [type="text"], & [type="email"] { width: 100%; box-sizing: border-box; padding: 14px 16px; border: 0; border-radius: 12px; background: #fff; color: inherit; font: inherit; }
    & :is([type="text"], [type="email"]):focus-visible { outline: 3px solid #2256e0; }
    & fieldset { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin: 0; padding: 0; border: 0; }
    & legend { margin-bottom: 7px; padding: 0; }
    & fieldset label { position: relative; padding: 13px 16px; border-radius: 12px; background: #fff6; cursor: pointer; }
    & fieldset label:has(:checked) { background: #fff; box-shadow: 0 0 0 3px #2256e0; }
    & fieldset label:has(:focus-visible) { outline: 3px solid #131c33; outline-offset: 5px; }
    & fieldset input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
    & button { padding: 18px; border: 0; border-radius: 12px; background: #2256e0; color: #fff; font: inherit; font-size: 18px; font-weight: 700; cursor: pointer; }
    & button:hover { background: #1743b8; } & button:focus-visible { outline: 3px solid #131c33; outline-offset: 3px; }
    & .till-printer { position: relative; padding-top: 40px; }
    & .till-slot { position: relative; z-index: 1; height: 58px; border-radius: 16px 16px 8px 8px; background: #29324d; box-shadow: inset 0 -14px 0 #131c33; }
    & .till-slot::after { content: ""; position: absolute; right: 22px; top: 15px; width: 13px; height: 13px; border-radius: 50%; background: #62e08a; }
    & .till-out { height: 520px; margin: -9px 22px 0; overflow: hidden; }
    & .till-paper { padding: 26px 22px 30px; background: #fff; font: 23px/1.12 VT323, "Courier New", monospace; clip-path: polygon(0 0, 100% 0, 100% calc(100% - 9px), 95% 100%, 90% calc(100% - 9px), 85% 100%, 80% calc(100% - 9px), 75% 100%, 70% calc(100% - 9px), 65% 100%, 60% calc(100% - 9px), 55% 100%, 50% calc(100% - 9px), 45% 100%, 40% calc(100% - 9px), 35% 100%, 30% calc(100% - 9px), 25% 100%, 20% calc(100% - 9px), 15% 100%, 10% calc(100% - 9px), 5% 100%, 0 calc(100% - 9px)); transition: transform .35s steps(7); }
    & .till-paper div { display: flex; justify-content: space-between; gap: 12px; overflow-wrap: anywhere; }
    & .till-paper .is-big { font-size: 33px; } & .till-paper .is-mid { justify-content: center; text-align: center; }
    & .till-paper hr { margin: 9px 0; border: 0; border-top: 2px dashed #131c33; }
    @media (max-width: 800px) { grid-template-columns: 1fr; height: auto; gap: 10px; padding: 26px 0; & .till-out { height: auto; min-height: 470px; } }
  }
</style>

<form class="till">
  <div class="till-fields">
    <h2>Almost yours</h2>
    <label>Name<input type="text" name="name" autocomplete="name" required></label>
    <div class="till-pair"><label>Street<input type="text" name="street" autocomplete="street-address" required></label><label>City<input type="text" name="city" autocomplete="address-level2" required></label></div>
    <fieldset><legend>Delivery</legend>
      <label><span><b>Bicycle</b>, 3 days, free</span><input type="radio" name="delivery" value="bicycle" checked></label><label><span><b>Van</b>, tomorrow, $6</span><input type="radio" name="delivery" value="van"></label>
    </fieldset>
    <label>Discount code<input type="text" name="code" placeholder="Try TEAPOT" autocomplete="off"></label>
    <button></button>
  </div>
  <div class="till-printer"><div class="till-slot"></div><div class="till-out"><div class="till-paper" aria-live="off"></div></div></div>
</form>
<script>
  {
    document.querySelectorAll('.till').forEach((form) => {
      const cart = [['Enamel teapot', 3400], ['Oolong, 100 g', 1250], ['2 small cups', 1800]];
      const delivery = { bicycle: ['Bicycle', 0], van: ['Van', 600] }, codes = { TEAPOT: .15 };
      const paper = form.querySelector('.till-paper'), button = form.querySelector('button');
      const money = (cents) => `${cents < 0 ? '-' : ''}$${(Math.abs(cents) / 100).toFixed(2)}`;
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let height = 0, paid = false;

      function line(left, right, kind = '') {
        const row = document.createElement('div');
        row.className = kind;
        for (const text of [left, right]) if (text !== undefined) { const span = document.createElement('span'); span.textContent = text; row.append(span); }
        return row;
      }
      function draw() {
        const data = Object.fromEntries(new FormData(form)), [way, cost] = delivery[data.delivery];
        const goods = cart.reduce((sum, [, price]) => sum + price, 0), off = -Math.round(goods * (codes[data.code.trim().toUpperCase()] ?? 0));
        const total = goods + cost + off, rule = () => document.createElement('hr');
        paper.replaceChildren(
          line('KETTLE & CO', undefined, 'is-big is-mid'), rule(), ...cart.map(([name, price]) => line(name, money(price))), rule(),
          line(way, cost ? money(cost) : 'free'), ...(off ? [line(data.code.trim().toUpperCase(), money(off))] : []), line('TOTAL', money(total), 'is-big'),
          ...(data.name || data.street || data.city ? [rule(), line('Deliver to'), ...[data.name, data.street, data.city].filter(Boolean).map((t) => line(t))] : []),
          ...(paid ? [rule(), line('PAID, THANK YOU', undefined, 'is-mid')] : []),
        );
        button.textContent = `Pay ${money(total)}`;
        // Start the paper where it was and let it feed out by the height it gained.
        const grown = paper.offsetHeight - height;
        height = paper.offsetHeight;
        if (grown > 0 && !calm) paper.animate([{ transform: `translateY(${-grown}px)` }, { transform: 'none' }], { duration: Math.min(1100, 160 + grown * 6), easing: `steps(${Math.max(3, Math.round(grown / 7))})` });
      }
      form.addEventListener('input', draw);
      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (paid) return;
        // Take the payment here.
        paid = true;
        draw();
        button.textContent = 'Paid. Here is your receipt';
        if (calm) return;
        await new Promise((done) => setTimeout(done, 700));
        paper.animate([{ transform: 'none' }, { transform: 'translateY(24px) rotate(-3deg)' }], { duration: 260, easing: 'cubic-bezier(.3, 1.6, .5, 1)', fill: 'forwards' });
      });
      draw();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/forms/receipt-checkout/), see [more forms](../README.md) or [everything in the collection](../../README.md)
