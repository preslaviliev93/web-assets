# Cake order

Build a birthday cake: tiers, flavours, candles and a piped message, drawn as you go and priced on the spot.

![Cake order preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Pacifico, Poppins.

**Make it yours:** Prices and colours sit at the top of the script. Every choice is a normal form field, so `FormData` has the whole order.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Pacifico&amp;family=Poppins:wght@500;700&amp;display=swap">

<style>
  .cake {
    display: grid;
    grid-template-columns: 1fr 370px;
    align-items: center;
    gap: 30px;
    width: min(1000px, 92vw);
    color: #47223a;
    font: 500 17px/1.4 Poppins, "Trebuchet MS", sans-serif;

    & svg { display: block; width: 100%; overflow: visible; }
    & svg text { font: 31px Pacifico, cursive; text-anchor: middle; }
    & .cake-layer { transform-box: fill-box; transform-origin: 50% 100%; animation: cake-drop .4s cubic-bezier(.3, 1.3, .5, 1); }
    & .cake-flame { transform-box: fill-box; transform-origin: 50% 100%; animation: cake-flame .3s infinite alternate; }
    & .cake-choices { display: grid; gap: 21px; padding: 30px; border-radius: 24px; background: #fff; }
    & h2 { margin: 0; font: 33px/1.2 Pacifico, cursive; }
    & fieldset { display: flex; flex-wrap: wrap; gap: 9px; margin: 0; padding: 0; border: 0; }
    & legend, & .cake-choices > label { margin-bottom: 7px; padding: 0; font-weight: 700; }
    & fieldset label { position: relative; padding: 9px 15px; border-radius: 30px; background: #f5e8f0; cursor: pointer; }
    & fieldset label:has(:checked) { background: #47223a; color: #fff; }
    & fieldset label:has(:focus-visible) { outline: 3px solid #d9487d; outline-offset: 2px; }
    & fieldset input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
    & .cake-swatch { width: 44px; height: 44px; padding: 0; box-sizing: border-box; background: var(--c) !important; box-shadow: inset 0 0 0 2px #0001; }
    & .cake-swatch:has(:checked) { box-shadow: 0 0 0 3px #fff, 0 0 0 6px #47223a; }
    & .cake-choices > label { display: grid; gap: 7px; margin: 0; }
    & [type="text"] { padding: 12px 15px; border: 2px solid #e3cbd9; border-radius: 12px; color: inherit; font: inherit; }
    & [type="range"] { width: 100%; margin: 0; accent-color: #d9487d; }
    & [type="text"]:focus-visible, & [type="range"]:focus-visible { outline: 3px solid #d9487d; outline-offset: 2px; }
    & button { padding: 16px; border: 0; border-radius: 14px; background: #d9487d; color: #fff; font: inherit; font-weight: 700; cursor: pointer; }
    & button:hover { background: #c0356a; } & button:focus-visible { outline: 3px solid #47223a; outline-offset: 3px; }
    @media (max-width: 860px) { grid-template-columns: 1fr; margin: 20px 0; & svg { max-width: 420px; margin: auto; } & .cake-choices { padding: 22px; } }
  }
  @keyframes cake-drop { from { transform: translateY(-70px) scaleY(1.1); opacity: 0; } }
  @keyframes cake-flame { to { transform: scale(.85, 1.15) rotate(3deg); } }
  @media (prefers-reduced-motion: reduce) { .cake * { animation: none !important; } }
</style>

<form class="cake">
  <svg viewBox="0 0 560 560" role="img" aria-label="Your cake"></svg>
  <div class="cake-choices">
    <h2>Build your cake</h2>
    <fieldset><legend>Tiers</legend>
      <label><input type="radio" name="tiers" value="1">One, for 8</label><label><input type="radio" name="tiers" value="2" checked>Two, for 20</label><label><input type="radio" name="tiers" value="3">Three</label>
    </fieldset>
    <fieldset><legend>Icing</legend>
      <label class="cake-swatch" style="--c: #ff9dbd"><input type="radio" name="icing" value="Strawberry" aria-label="Strawberry" checked></label><label class="cake-swatch" style="--c: #7a4a35"><input type="radio" name="icing" value="Chocolate" aria-label="Chocolate"></label><label class="cake-swatch" style="--c: #fff0b8"><input type="radio" name="icing" value="Lemon" aria-label="Lemon"></label><label class="cake-swatch" style="--c: #a9b8ff"><input type="radio" name="icing" value="Blueberry" aria-label="Blueberry"></label><label class="cake-swatch" style="--c: #b9e08a"><input type="radio" name="icing" value="Pistachio" aria-label="Pistachio"></label>
    </fieldset>
    <label><span>Candles: <b data-count></b></span><input type="range" name="candles" min="0" max="9" value="6"></label>
    <label>Message<input type="text" name="message" maxlength="16" value="Happy day, Lou"></label>
    <button></button>
  </div>
</form>
<script>
  {
    document.querySelectorAll('.cake').forEach((form) => {
      const prices = { 1: 28, 2: 54, 3: 86 }, candle = .5;
      const looks = { Strawberry: ['#ff9dbd', '#e76c95', '#fff'], Chocolate: ['#7a4a35', '#56301f', '#ffe9cf'], Lemon: ['#fff0b8', '#f0cd58', '#b0670d'], Blueberry: ['#a9b8ff', '#7184e0', '#fff'], Pistachio: ['#b9e08a', '#86b653', '#2f5a1a'] };
      const svg = form.querySelector('svg'), button = form.querySelector('button');
      let before = '';

      function tier(width, height, y, [icing, drip, ink], message) {
        const x = 280 - width / 2, r = width / 2;
        let drops = `M${x} ${y}`;
        const n = Math.round(width / 34), w = width / n;
        for (let i = 0; i < n; i++) drops += `v${[30, 18, 38, 22][i % 4]}a${w / 2} ${w / 2} 0 0 0 ${w} 0v-${[30, 18, 38, 22][i % 4]}`;
        return `<g class="cake-layer"><path d="M${x} ${y}v${height}a${r} 26 0 0 0 ${width} 0v-${height}z" fill="${icing}"/><path d="${drops}z" fill="${drip}"/><ellipse cx="280" cy="${y}" rx="${r}" ry="26" fill="${drip}"/><ellipse cx="280" cy="${y - 3}" rx="${r - 12}" ry="19" fill="${icing}"/>
          ${Array.from({ length: n }, (_, i) => { const a = Math.PI * (i + .5) / n; return `<circle cx="${280 - Math.cos(a) * r * .97}" cy="${y + height + Math.sin(a) * 26}" r="12" fill="${drip}"/>`; }).join('')}
          <text x="280" y="${y + height / 2 + 34}" fill="${ink}" data-message>${''}</text></g>`;
      }
      function draw() {
        const data = Object.fromEntries(new FormData(form)), tiers = Number(data.tiers), candles = Number(data.candles);
        const key = data.tiers + data.icing;
        if (key !== before) { // Only rebuild the cake when its shape or colour changes.
          let y = 450, html = '<ellipse cx="280" cy="497" rx="232" ry="36" fill="#fff"/><ellipse cx="280" cy="489" rx="232" ry="36" fill="#eaf7f4"/>';
          for (let i = 0; i < tiers; i++) { y = 478 - 118 * (i + 1); html += tier([380, 270, 170][i], 98, y, looks[data.icing]).replace('cake-layer"', `cake-layer" style="animation-delay:${i * .09}s"`); }
          svg.innerHTML = `${html}<g data-candles></g>`;
          svg.dataset.top = y;
          before = key;
        }
        const top = Number(svg.dataset.top), room = [330, 220, 126][tiers - 1];
        svg.querySelector('[data-message]').textContent = data.message;
        svg.querySelector('[data-candles]').innerHTML = Array.from({ length: candles }, (_, i) => {
          const x = 280 + (candles > 1 ? (i / (candles - 1) - .5) * room : 0), y = top + (i % 2 ? 4 : -9);
          return `<path d="M${x - 4} ${y}v-46h8v46z" fill="${['#fff', '#ffd23f', '#5cc8f2'][i % 3]}"/><path class="cake-flame" style="animation-delay:-${i * .13}s" d="M${x} ${y - 72}q11 15 0 24-11-9 0-24z" fill="#ff8a1f"/>`;
        }).join('');
        svg.setAttribute('aria-label', `${data.icing} cake with ${tiers} ${tiers > 1 ? 'tiers' : 'tier'} and ${candles} candles`);
        form.querySelector('[data-count]').textContent = candles;
        button.textContent = `Order for $${(prices[tiers] + candles * candle).toFixed(2)}`;
      }
      form.addEventListener('input', draw);
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        // Send new FormData(form) to your server here.
        button.textContent = 'Ordered. Ready on Saturday';
      });
      draw();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/forms/cake-order/), see [more forms](../README.md) or [everything in the collection](../../README.md)
