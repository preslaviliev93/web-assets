# Pizza order

Every choice lands on the pizza. Pick a size, add toppings and watch the price keep up.

![Pizza order preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Bricolage Grotesque.

**Make it yours:** Add a topping by copying one label and giving it a price, a colour and a shape. The form posts like any other.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;700;800&amp;display=swap">

<style>
  .pizza {
    display: grid;
    grid-template-columns: 440px 440px;
    align-items: center;
    gap: 44px;
    color: #fff;

    & svg { width: 100%; overflow: visible; transition: transform .5s cubic-bezier(.3, 1.5, .5, 1); filter: drop-shadow(0 22px 18px #6e141188); }
    & h2 { margin: 0 0 16px; font-size: 44px; line-height: 1; letter-spacing: -.02em; }
    & fieldset { margin: 0 0 16px; padding: 0; border: 0; }
    & legend { padding: 0; margin-bottom: 8px; font-size: 17px; }
    & .pizza-row { display: flex; flex-wrap: wrap; gap: 8px; }
    & label { position: relative; padding: 10px 16px; border-radius: 99px; background: #b62f2a; font-size: 17px; cursor: pointer; transition: background .15s, color .15s; }
    & label:hover { background: #a02722; }
    & label:has(:checked) { background: #ffe9c4; color: #5a1512; }
    & label:has(:focus-visible) { outline: 3px solid #fff; outline-offset: 2px; }
    & label input { position: absolute; opacity: 0; pointer-events: none; }
    & .pizza-pay { width: 100%; height: 62px; margin-top: 6px; padding: 0 24px; display: flex; justify-content: space-between; align-items: center; border: 0; border-radius: 16px; background: #ffc531; color: #45100d; font: inherit; font-size: 21px; font-weight: 700; cursor: pointer; }
    & .pizza-pay:hover { background: #ffd35f; }
    & .pizza-pay:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
    & .pizza-bit { animation: pizza-land .4s var(--late) backwards cubic-bezier(.3, 1.6, .5, 1); transform-box: fill-box; transform-origin: center; }
    @media (max-width: 960px) { grid-template-columns: min(330px, 84vw); gap: 18px; padding: 24px 0; & svg { width: 74%; margin: auto; } }
  }
  @keyframes pizza-land { from { transform: translateY(-60px) scale(1.8); opacity: 0; } }
  @media (prefers-reduced-motion: reduce) { .pizza * { animation: none !important; transition: none !important; } }
</style>

<form class="pizza">
  <svg viewBox="-200 -200 400 400" role="img" aria-label="Your pizza">
    <circle r="190" fill="#d58a3a" /><circle r="190" fill="none" stroke="#b96f27" stroke-width="5" stroke-dasharray="32 11 8 21" />
    <circle r="164" fill="#c8341f" /><circle r="155" fill="#ffd77a" />
    <g fill="#ffeeb8" opacity=".9"><circle cx="-60" cy="-70" r="33" /><circle cx="54" cy="-82" r="26" /><circle cx="82" cy="28" r="37" /><circle cx="-12" cy="86" r="32" /><circle cx="-98" cy="34" r="27" /><circle cx="2" cy="-4" r="24" /></g>
    <g data-toppings></g>
  </svg>
  <div>
    <h2>Build your pizza</h2>
    <fieldset>
      <legend>Size</legend>
      <div class="pizza-row">
        <label><input type="radio" name="size" value="Small" data-price="8" data-scale=".78">Small</label>
        <label><input type="radio" name="size" value="Medium" data-price="11" data-scale=".9" checked>Medium</label>
        <label><input type="radio" name="size" value="Large" data-price="14" data-scale="1">Large</label>
      </div>
    </fieldset>
    <fieldset>
      <legend>Toppings</legend>
      <div class="pizza-row">
        <label><input type="checkbox" name="topping" value="salami" data-price="2" checked>Salami</label>
        <label><input type="checkbox" name="topping" value="olive" data-price="1" checked>Olives</label>
        <label><input type="checkbox" name="topping" value="basil" data-price="1">Basil</label>
        <label><input type="checkbox" name="topping" value="mushroom" data-price="1.5">Mushrooms</label>
        <label><input type="checkbox" name="topping" value="pepper" data-price="1.5">Peppers</label>
        <label><input type="checkbox" name="topping" value="pineapple" data-price="1.5">Pineapple</label>
      </div>
    </fieldset>
    <button class="pizza-pay"><span>Order pizza</span><output></output></button>
  </div>
</form>
<script>
  {
    document.querySelectorAll('.pizza').forEach((form) => {
      const layer = form.querySelector('[data-toppings]'), pie = form.querySelector('svg');
      const shapes = {
        salami: [9, '<circle r="25" fill="#a92a22"/><circle r="25" fill="none" stroke="#8a1d18" stroke-width="3"/><g fill="#d9695b"><circle cx="-8" cy="-7" r="4"/><circle cx="9" cy="-2" r="3"/><circle cx="-2" cy="11" r="4"/></g>'],
        olive: [13, '<circle r="9" fill="none" stroke="#2f3327" stroke-width="7"/>'],
        basil: [8, '<path d="M-22 0Q0-22 24 0 0 20-22 0z" fill="#3f8a3a"/><path d="M-18 0H18" stroke="#9fd08c" stroke-width="2"/>'],
        mushroom: [9, '<path d="M-20 2a20 18 0 0 1 40 0l-13 3v14H-7V5z" fill="#efe2cd" stroke="#a88c69" stroke-width="3" stroke-linejoin="round"/>'],
        pepper: [10, '<path d="M-20 8a21 21 0 0 1 40 0" fill="none" stroke="#2f9e5b" stroke-width="8" stroke-linecap="round"/>'],
        pineapple: [9, '<path d="M-16-12 14-9 17 12-13 15z" fill="#ffe14d" stroke="#d9a916" stroke-width="3" stroke-linejoin="round"/>'],
      };
      const names = Object.keys(shapes);

      // The golden angle spreads any number of pieces evenly over a circle.
      function pieces(name) {
        const [count, art] = shapes[name], shift = names.indexOf(name) * 1.13;
        return Array.from({ length: count }, (_, i) => {
          const angle = i * 2.39996 + shift, r = 138 * Math.sqrt((i + 0.55) / count);
          return `<g transform="translate(${Math.cos(angle) * r} ${Math.sin(angle) * r}) rotate(${(i * 71 + shift * 90) % 360})"><g class="pizza-bit" style="--late:${i * 25}ms">${art}</g></g>`;
        }).join('');
      }
      function update({ target } = {}) {
        let total = 0;
        form.querySelectorAll('input:checked').forEach((i) => { total += Number(i.dataset.price); });
        form.querySelector('output').textContent = `$${total.toFixed(2)}`;
        pie.style.transform = `scale(${form.querySelector('[name="size"]:checked').dataset.scale})`;
        form.querySelectorAll('[name="topping"]').forEach((box) => {
          if (target && target !== box) return;
          layer.querySelector(`[data-name="${box.value}"]`)?.remove();
          if (box.checked) layer.insertAdjacentHTML('beforeend', `<g data-name="${box.value}">${pieces(box.value)}</g>`);
        });
      }
      form.addEventListener('change', update);
      form.addEventListener('submit', (e) => { e.preventDefault(); form.querySelector('.pizza-pay span').textContent = 'In the oven!'; });
      update();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/forms/pizza-order/), see [more forms](../README.md) or [everything in the collection](../../README.md)
