# Shopping trolley

A cart you can see filling up. Things you add hop off the shelf into the trolley, and a click on them puts them back.

![Shopping trolley preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Paytone One, Nunito.

**Make it yours:** Your products live in one list. Read `cart` whenever you need the items and the total for the checkout.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Paytone+One&amp;family=Nunito:wght@700&amp;display=swap">

<style>
  .trolley {
    display: grid;
    grid-template-columns: 1fr 380px;
    gap: 40px;
    align-items: end;
    width: min(880px, 94vw);
    color: #321455;
    font: 700 18px/1.25 Nunito, "Trebuchet MS", sans-serif;

    & .trolley-shelf { display: grid; grid-template-columns: repeat(3, 1fr); gap: 26px 0; } & .trolley-shelf button { position: relative; display: grid; justify-items: center; gap: 0; padding: 0 0 8px; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; } & .trolley-shelf button svg { width: 92px; height: 92px; overflow: visible; transition: transform .2s; transform-origin: 50% 100%; } & .trolley-shelf button:hover svg { transform: translateY(-7px) rotate(-4deg); } & .trolley-shelf button span { justify-self: stretch; margin-bottom: 7px; padding: 5px; background: #ff5f8f; box-shadow: 0 7px 0 #c93a67; color: #321455; } & .trolley-shelf button b { font: 400 21px/1.1 "Paytone One", "Arial Black", sans-serif; } & button:focus-visible { outline: 3px solid #321455; outline-offset: 3px; }
    & .trolley-cart { position: relative; height: 330px; } & .trolley-cart > svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; } & .trolley-cart.is-bump { animation: trolley-bump .35s; } & .trolley-items { position: absolute; left: 88px; bottom: 116px; width: 240px; height: 200px; } & .trolley-items button { position: absolute; width: 66px; height: 66px; margin: 0 0 0 -33px; padding: 0; border: 0; background: none; cursor: pointer; transition: left .3s, bottom .3s; } & .trolley-items svg { width: 100%; height: 100%; rotate: var(--r); overflow: visible; }
    & .trolley-sum { display: flex; justify-content: space-between; align-items: center; margin-top: 12px; padding: 13px 13px 13px 20px; border-radius: 18px; background: #321455; color: #fff; } & .trolley-sum output { font: 400 25px/1.1 "Paytone One", "Arial Black", sans-serif; } & .trolley-sum output small { display: block; font: 700 16px/1.3 Nunito, sans-serif; } & .trolley-sum button { padding: 13px 22px; border: 0; border-radius: 12px; background: #ffd938; color: #321455; font: 400 19px/1 "Paytone One", "Arial Black", sans-serif; cursor: pointer; } & .trolley-sum button:disabled { opacity: .45; cursor: default; }
    & .trolley-fly { position: fixed; z-index: 9; width: 80px; height: 80px; pointer-events: none; overflow: visible; }
    @media (max-width: 820px) { grid-template-columns: 1fr; gap: 14px; justify-items: center; & .trolley-shelf { width: 100%; } & .trolley-shelf button svg { width: 66px; height: 66px; } & .trolley-basket { width: min(350px, 92vw); } & .trolley-cart { height: 290px; } & .trolley-items { bottom: 102px; left: 80px; width: 220px; } }
  }
  @keyframes trolley-bump { 30% { transform: translateX(9px) rotate(1.500deg); } 65% { transform: translateX(-5px); } }
  @media (prefers-reduced-motion: reduce) { .trolley * { animation: none !important; transition: none !important; } }
</style>

<section class="trolley"><div class="trolley-shelf"></div><div class="trolley-basket"><div class="trolley-cart"><div class="trolley-items"></div><svg viewBox="0 0 380 330" aria-hidden="true"><path d="M20 62h34l44 176h212" stroke="#321455" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round" /><path d="M66 112h286l-34 104H92z" fill="#fff" fill-opacity=".1" stroke="#321455" stroke-width="9" stroke-linejoin="round" /><path d="M76 146h264M84 180h246M118 114l18 100M170 114l8 100M222 114v100M274 114l-9 100M322 114l-18 98" stroke="#321455" stroke-width="5" /><path d="M10 62h34" stroke="#ff5f8f" stroke-width="18" stroke-linecap="round" /><circle cx="130" cy="282" r="25" fill="#321455" /><circle cx="130" cy="282" r="10" fill="#ffd938" /><circle cx="286" cy="282" r="25" fill="#321455" /><circle cx="286" cy="282" r="10" fill="#ffd938" /></svg></div><div class="trolley-sum"><output aria-live="polite"></output><button type="button">Pay</button></div></div></section>
<script>
  {
    document.querySelectorAll('.trolley').forEach((shop) => {
      const goods = [
        { name: 'Milk', price: 1.40, art: '<path d="M28 32L40 14h24l10 18v60H28z" fill="#fff"/><path d="M28 32h46l-10-18H40z" fill="#3a8bea"/><path d="M28 56h46v20H28z" fill="#3a8bea"/><path d="M40 8h24v8H40z" fill="#256cc0"/>' }, { name: 'Cheese', price: 3.20, art: '<path d="M8 62L78 32q14 10 14 30z" fill="#ffd13d"/><path d="M8 62h84v28H8z" fill="#ffb81c"/><circle cx="32" cy="76" r="7" fill="#e09510"/><circle cx="62" cy="80" r="5" fill="#e09510"/><circle cx="72" cy="54" r="6" fill="#ffb81c"/>' }, { name: 'Pineapple', price: 2.50, art: '<ellipse cx="50" cy="64" rx="24" ry="28" fill="#f5a623"/><path d="M32 48l36 34M28 62l26 28M44 38l30 28M68 48L32 82M72 62L46 90M56 38L26 66" stroke="#c97a10" stroke-width="3"/><path d="M50 38L30 14l16 6 4-18 6 18 16-6z" fill="#2fa35a"/>' },
        { name: 'Ketchup', price: 2.10, art: '<path d="M42 8h16v14H42z" fill="#fff"/><path d="M36 24h28q8 12 8 26v36q0 6-6 6H34q-6 0-6-6V50q0-14 8-26z" fill="#e5322d"/><path d="M28 52h44v24H28z" fill="#fff"/><path d="M50 56l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#e5322d"/>' }, { name: 'Fish', price: 4.80, art: '<path d="M8 60q26-30 58-6l24-18v48L66 68q-32 22-58-8z" fill="#35b6c9"/><circle cx="26" cy="56" r="5" fill="#321455"/><path d="M42 48q8 12 0 24" stroke="#1d8696" stroke-width="4" fill="none" stroke-linecap="round"/>' }, { name: 'Cake', price: 5.60, art: '<path d="M12 50h76v42H12z" fill="#a4582c"/><path d="M12 50q38-22 76 0v13q-6 10-13 0-7 10-13 0-6 10-12 0-6 10-13 0-6 10-12 0-7 9-13 0z" fill="#fff"/><path d="M48 18h6v24h-6z" fill="#3a8bea"/><path d="M51 4q8 9 0 14-8-5 0-14z" fill="#ff8a1f"/>' },
      ];
      const $ = (s) => shop.querySelector(s), items = $('.trolley-items'), cart = shop.cart = [], calm = matchMedia('(prefers-reduced-motion: reduce)').matches, most = 14;
      const svg = (g, cls = '') => `<svg class="${cls}" viewBox="0 0 100 94" aria-hidden="true">${g.art}</svg>`;
      $('.trolley-shelf').innerHTML = goods.map((g, i) => `<button type="button" value="${i}" aria-label="Add ${g.name}, $${g.price.toFixed(2)}">${svg(g)}<span>${g.name}</span><b>$${g.price.toFixed(2)}</b></button>`).join('');

      function lay() { // fill the trolley row by row, each row sits in the gaps of the one below
        [...items.children].forEach((el, i) => { let row = 0, k = i, size = 5; while (k >= size) { k -= size; row++; size = row % 2 ? 4 : 5; } el.style.left = `${(k + (row % 2 ? 1 : .5)) * 20}%`; el.style.bottom = `${row * 42}px`; });
        const sum = cart.reduce((n, g) => n + g.price, 0);
        $('output').innerHTML = `$${sum.toFixed(2)}<small>${cart.length ? `${cart.length} ${cart.length === 1 ? 'thing' : 'things'}` : 'Nothing yet'}</small>`;
        $('.trolley-sum button').disabled = !cart.length;
      }
      function fly(g, from, to, done) {
        if (calm) return done();
        const ghost = document.createElement('div');
        ghost.innerHTML = svg(g, 'trolley-fly');
        const el = ghost.firstChild, dx = to.x - from.x, dy = to.y - from.y, up = Math.min(from.y, to.y) - 110;
        shop.append(el);
        const frames = Array.from({ length: 13 }, (_, i) => { const t = i / 12, y = (1 - t) ** 2 * from.y + 2 * t * (1 - t) * up + t * t * to.y; return { transform: `translate(${from.x + dx * t - 40}px, ${y - 40}px) rotate(${t * 360 * Math.sign(dx || 1)}deg) scale(${1 - t * .18})` }; });
        el.style.left = el.style.top = 0;
        el.animate(frames, { duration: 520 }).finished.then(() => { el.remove(); done(); });
      }
      const middle = (el) => { const b = el.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; };
      $('.trolley-shelf').addEventListener('click', (event) => {
        const button = event.target.closest('button'), g = goods[button?.value];
        if (!g) return;
        if (cart.length >= most) { $('output small').textContent = 'It is full. Get a bigger car'; return; }
        cart.push(g);
        const el = document.createElement('button');
        el.type = 'button';
        el.setAttribute('aria-label', `Put back ${g.name}`);
        el.style.setProperty('--r', `${(cart.length * 47 % 40) - 20}deg`);
        el.innerHTML = svg(g);
        el.good = g;
        items.append(el);
        lay();
        el.style.visibility = 'hidden';
        fly(g, middle(button.querySelector('svg')), middle(el), () => { el.style.visibility = ''; const c = $('.trolley-cart'); c.classList.remove('is-bump'); c.offsetWidth; c.classList.add('is-bump'); });
      });
      items.addEventListener('click', (event) => {
        const el = event.target.closest('button');
        if (!el) return;
        const home = $('.trolley-shelf').children[goods.indexOf(el.good)], next = el.nextElementSibling || el.previousElementSibling || home;
        fly(el.good, middle(el), middle(home.querySelector('svg')), () => {});
        cart.splice([...items.children].indexOf(el), 1);
        el.remove();
        lay();
        if (event.detail === 0) next.focus();
      });
      $('.trolley-sum button').addEventListener('click', ({ currentTarget }) => { currentTarget.textContent = 'Thank you'; setTimeout(() => { currentTarget.textContent = 'Pay'; }, 1600); });
      lay();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/components/shopping-trolley/), see [more components](../README.md) or [everything in the collection](../../README.md)
