# Moving van quote

Add your furniture and watch it stack up in the van. The price follows how full it gets.

![Moving van quote preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Bungee, Rubik.

**Make it yours:** Each item has a size in blocks, `w` by `h`, and the van is 13 by 6. Change `base` and `perBlock` to set your prices.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bungee&amp;family=Rubik:wght@500;700&amp;display=swap">

<style>
  .van {
    width: min(1000px, 94vw);
    color: #14213d;
    font: 500 17px/1.3 Rubik, "Trebuchet MS", sans-serif;

    & .van-top { display: flex; justify-content: space-between; align-items: end; gap: 20px; margin-bottom: 18px; }
    & h2 { margin: 0; font: 34px/1.05 Bungee, "Arial Black", sans-serif; }
    & output { font: 34px/1.05 Bungee, "Arial Black", sans-serif; text-align: right; }
    & .van-road svg { display: block; width: 100%; overflow: visible; }
    & .van-body { transition: transform .1s; }
    & .van-item { transition: transform .4s cubic-bezier(.4, 0, .8, 1), opacity .2s; }
    & .van-wheel { transform-box: fill-box; transform-origin: center; }
    &.is-leaving .van-body { transform: translateX(1300px); transition: transform 2.2s cubic-bezier(.6, 0, .9, .6); }
    &.is-leaving .van-wheel { animation: van-roll .5s linear infinite; }
    & .van-items { display: grid; grid-template-columns: repeat(6, 1fr); gap: 10px; margin-top: 22px; }
    & .van-items fieldset { display: grid; grid-template-columns: 1fr 1fr; justify-items: center; gap: 7px; margin: 0; padding: 12px 10px; border: 0; background: #fff; min-width: 0; }
    & .van-items b { grid-column: 1 / -1; }
    & .van-items button { width: 44px; height: 44px; border: 0; background: var(--c); color: #fff; font: 700 25px/1 Rubik, sans-serif; cursor: pointer; }
    & .van-items button:disabled { background: #d5dbe5; cursor: default; }
    & .van-go { display: block; margin: 22px 0 0 auto; padding: 17px 32px; border: 0; background: #ffca3a; color: inherit; font: inherit; font-size: 19px; font-weight: 700; cursor: pointer; }
    & button:focus-visible { outline: 4px solid #14213d; outline-offset: 2px; }
    @media (max-width: 760px) { & .van-items { grid-template-columns: repeat(3, 1fr); gap: 7px; } & h2, & output { font-size: 22px; } }
  }
  @keyframes van-roll { to { transform: rotate(360deg); } }
  @media (prefers-reduced-motion: reduce) { .van * { transition: none !important; animation: none !important; } }
</style>

<form class="van">
  <div class="van-top"><h2>What are we moving?</h2><output aria-live="polite"></output></div>
  <div class="van-road"><svg viewBox="0 0 1000 340" role="img" aria-label="Moving van"><g class="van-body">
    <path d="M40 24h698v262H40z" fill="#e63946" /><path d="M58 42h650v238H58z" fill="#8f1d28" />
    <g class="van-load" transform="translate(58 280)"></g>
    <path d="M738 96h112q14 0 24 16l58 84q8 12 8 30v60H738z" fill="#e63946" /><path d="M766 120h74q10 0 16 10l42 62H766z" fill="#c9ecff" /><path d="M766 212h36v10h-36z" fill="#8f1d28" /><path d="M916 226h24v22h-24z" fill="#ffe58a" />
    <path d="M40 286h906v14H40z" fill="#14213d" />
    <g data-wheels></g>
  </g></svg></div>
  <div class="van-items"></div>
  <button class="van-go">Get the van</button>
</form>
<script>
  {
    document.querySelectorAll('.van').forEach((form) => {
      const base = 60, perBlock = 3.5, columns = 13, rows = 6, cellW = 50, cellH = 39.6;
      const goods = [
        { name: 'Sofa', w: 4, h: 2, count: 1, c: '#e07a1f', art: '<path d="M8 6h184v36H8z" fill="#ffb25e"/><path d="M0 30h26v46H0zM174 30h26v46h-26z" fill="#e07a1f"/><path d="M20 40h160v36H20z" fill="#f29a3f"/>' },
        { name: 'Fridge', w: 2, h: 4, count: 1, c: '#2f8f83', art: '<path d="M4 2h92v155H4z" fill="#bfeee6"/><path d="M4 56h92v6H4z" fill="#2f8f83"/><path d="M14 22h7v24h-7zM14 74h7v36h-7z" fill="#2f8f83"/>' },
        { name: 'Boxes', w: 1, h: 1, count: 5, c: '#a0713a', art: '<path d="M2 2h46v36H2z" fill="#dcae74"/><path d="M20 2h10v14H20z" fill="#a0713a"/>' },
        { name: 'Bike', w: 3, h: 2, count: 0, c: '#5a3fc0', art: '<circle cx="34" cy="48" r="26" fill="none" stroke="#fff" stroke-width="6"/><circle cx="116" cy="48" r="26" fill="none" stroke="#fff" stroke-width="6"/><path d="M34 48l24-34h44l14 34M58 14l20 34H34M78 48l24-34M94 6h18M50 10h18" fill="none" stroke="#a593ff" stroke-width="7" stroke-linejoin="round"/>' },
        { name: 'Plant', w: 1, h: 2, count: 1, c: '#3a8a3f', art: '<path d="M25 52Q2 40 6 14q18 4 19 26Q28 12 44 6q6 28-19 46z" fill="#6fd06f"/><path d="M9 50h32l-5 28H14z" fill="#ff8f6b"/>' },
        { name: 'Mattress', w: 5, h: 1, count: 0, c: '#d14d8b', art: '<rect x="3" y="4" width="244" height="33" rx="12" fill="#ffd3e6"/><path d="M50 5v31M100 5v31M150 5v31M200 5v31" stroke="#d14d8b" stroke-width="3"/>' },
      ];
      const load = form.querySelector('.van-load'), output = form.querySelector('output'), placed = new Map();
      form.querySelector('[data-wheels]').innerHTML = [170, 820].map((x) => `<g class="van-wheel"><circle cx="${x}" cy="300" r="38" fill="#14213d"/><circle cx="${x}" cy="300" r="17" fill="#c5ccd8"/><path d="M${x - 15} 300h30M${x} 285v30" stroke="#14213d" stroke-width="5"/></g>`).join('');
      form.querySelector('.van-items').innerHTML = goods.map((g, i) => `<fieldset style="--c:${g.c}" data-i="${i}"><b>${g.name}: <span></span></b><button type="button" data-by="-1" aria-label="Remove ${g.name}">&minus;</button><button type="button" data-by="1" aria-label="Add ${g.name}">+</button><input type="hidden" name="${g.name}"></fieldset>`).join('');

      // Big things go in first. Each one takes the lowest gap it fits in, then the one furthest left.
      function pack(counts) {
        const tops = Array(columns).fill(0), spots = [];
        const all = goods.flatMap((g, i) => Array.from({ length: counts[i] }, (_, n) => ({ ...g, key: `${i}-${n}` }))).sort((a, b) => b.w * b.h - a.w * a.h);
        for (const item of all) {
          let best;
          for (let x = 0; x + item.w <= columns; x++) {
            const y = Math.max(...tops.slice(x, x + item.w));
            if (y + item.h <= rows && (!best || y < best.y)) best = { x, y };
          }
          if (!best) return null;
          tops.fill(best.y + item.h, best.x, best.x + item.w);
          spots.push({ ...item, ...best });
        }
        return spots;
      }
      const counts = () => goods.map((g) => g.count);
      function draw() {
        const spots = pack(counts()), seen = new Set();
        for (const s of spots) {
          seen.add(s.key);
          const at = `translate(${s.x * cellW}px, ${-(s.y + s.h) * cellH}px)`;
          let node = placed.get(s.key);
          if (!node) {
            node = document.createElementNS('http://www.w3.org/2000/svg', 'g');
            node.setAttribute('class', 'van-item');
            node.innerHTML = s.art;
            node.style.transform = `translate(${s.x * cellW}px, -330px)`;
            load.append(node);
            placed.set(s.key, node);
            void node.getBoundingClientRect();
          }
          node.style.transform = at;
        }
        for (const [key, node] of placed) if (!seen.has(key)) { node.remove(); placed.delete(key); }
        const used = goods.reduce((sum, g) => sum + g.count * g.w * g.h, 0);
        output.textContent = `$${Math.round(base + used * perBlock)}`;
        form.querySelectorAll('fieldset').forEach((set, i) => {
          set.querySelector('span').textContent = set.querySelector('input').value = goods[i].count;
          set.querySelector('[data-by="-1"]').disabled = !goods[i].count;
          set.querySelector('[data-by="1"]').disabled = !pack(counts().map((n, k) => n + (k === i)));
        });
      }
      form.addEventListener('click', ({ target }) => {
        if (!target.dataset.by) return;
        goods[target.closest('fieldset').dataset.i].count += Number(target.dataset.by);
        draw();
      });
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        // Send new FormData(form) to your server here.
        form.classList.add('is-leaving');
        form.querySelector('h2').textContent = 'On our way!';
        setTimeout(() => { form.classList.remove('is-leaving'); form.querySelector('h2').textContent = 'What are we moving?'; }, 3200);
      });
      draw();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/forms/moving-van/), see [more forms](../README.md) or [everything in the collection](../../README.md)
