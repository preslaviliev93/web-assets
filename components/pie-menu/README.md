# Pie menu

Hold down anywhere and flick towards a slice. After a few tries you won't need to look.

![Pie menu preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Gluten.

**Make it yours:** Listen for `pick` on the area. A quick click keeps the menu open, and it also opens with right click or the Menu key.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gluten:wght@500;700&amp;display=swap">

<style>
  .pie {
    position: relative;
    width: min(880px, 94vw);
    height: 540px;
    color: #2b2350;
    font-family: Gluten, "Trebuchet MS", system-ui, sans-serif;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    cursor: crosshair;
    outline: 0;

    & > p { position: absolute; left: 0; right: 0; top: 14px; margin: 0; text-align: center; font-size: 23px; pointer-events: none; }
    & .pie-stamps { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
    & .pie-stamps svg { position: absolute; width: 74px; height: 74px; margin: -37px; rotate: var(--tilt); animation: pie-stamp .35s cubic-bezier(.3, 1.8, .5, 1); }
    & .pie-menu { position: absolute; width: 300px; height: 300px; margin: -150px; overflow: visible; filter: drop-shadow(0 12px 14px #2b235055); animation: pie-open .2s cubic-bezier(.3, 1.5, .5, 1); }
    & .pie-menu[hidden] { display: none; }
    & .pie-slice { fill: #fff; stroke: #faf3e0; stroke-width: 5; transition: fill .1s; }
    & .is-aimed .pie-slice { fill: var(--c); }
    & .pie-menu g { transition: transform .15s; }
    & .pie-menu g.is-aimed { transform: scale(1.07); }
    & .pie-menu text { font-size: 21px; font-weight: 700; text-anchor: middle; fill: #2b2350; }
    &:focus-visible > p { text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 6px; }
  }
  @keyframes pie-open { from { transform: scale(.4); opacity: 0; } }
  @keyframes pie-stamp { from { transform: scale(2.2); opacity: 0; } }
  @media (prefers-reduced-motion: reduce) { .pie * { animation: none !important; transition: none !important; } }
</style>

<div class="pie" tabindex="0" aria-label="Sticker board. Press Enter for the menu, then arrow keys to aim."><p role="status">Hold anywhere, then flick to pick a sticker</p><div class="pie-stamps"></div><svg class="pie-menu" viewBox="-150 -150 300 300" hidden></svg></div>
<script>
  {
    document.querySelectorAll('.pie').forEach((area) => {
      const items = [
        ['Sun', '#ffd23f', '<circle r="17" fill="#ffb800"/><path d="M0-32v9M0 32v-9M-32 0h9M32 0h-9M-23-23l6 6M23 23l-6-6M23-23l-6 6M-23 23l6-6" stroke="#ffb800" stroke-width="6" stroke-linecap="round"/>'],
        ['Fish', '#7fd8f0', '<path d="M-26 0Q-4-24 18 0-4 24-26 0z" fill="#1e96c8"/><path d="M14 0l18-14v28z" fill="#1e96c8"/><circle cx="-13" cy="-3" r="3" fill="#fff"/>'],
        ['Leaf', '#a5dd8b', '<path d="M-22 22Q-30-22 24-26 26 26-22 22z" fill="#46a049"/><path d="M-26 28 10-10" stroke="#2a6b30" stroke-width="4" stroke-linecap="round"/>'],
        ['Heart', '#ff9db0', '<path d="M0 28C-50-6-24-36 0-14 24-36 50-6 0 28z" fill="#e63960"/>'],
        ['Star', '#c9b3ff', '<path d="M0-31l9 20 22 2-17 15 5 22L0 16l-19 12 5-22-17-15 22-2z" fill="#7a4ce0"/>'],
        ['Wipe', '#dcd6c8', '<path d="M-26 10 4-22l22 20-24 26h-14z" fill="#fff" stroke="#2b2350" stroke-width="5" stroke-linejoin="round"/><path d="M-10-7 12 13" stroke="#2b2350" stroke-width="5"/>'],
      ];
      const menu = area.querySelector('.pie-menu'), stamps = area.querySelector('.pie-stamps'), status = area.querySelector('p');
      const step = 360 / items.length, dead = 34, rad = Math.PI / 180;
      let center = null, aimed = -1, openedAt = 0;
      const at = (deg, r) => `${Math.sin(deg * rad) * r} ${-Math.cos(deg * rad) * r}`;

      menu.innerHTML = items.map(([name, color, art], i) => {
        const a = i * step - step / 2, b = a + step, [x, y] = at(i * step, 94).split(' ');
        return `<g style="--c:${color}"><path class="pie-slice" d="M${at(a, 42)}L${at(a, 144)}A144 144 0 0 1 ${at(b, 144)}L${at(b, 42)}A42 42 0 0 0 ${at(a, 42)}z"/><g transform="translate(${x} ${y - 9}) scale(.8)">${art}</g><text x="${x}" y="${Number(y) + 34}">${name}</text></g>`;
      }).join('');
      const slices = [...menu.children];

      function aim(i) { aimed = i; slices.forEach((s, n) => s.classList.toggle('is-aimed', n === i)); }
      function open(x, y) {
        // Keep the whole circle inside the area.
        const room = Math.min(150, area.clientWidth / 2);
        center = [Math.max(room, Math.min(area.clientWidth - room, x)), Math.max(room, Math.min(area.clientHeight - room, y)), x, y];
        menu.style.left = `${center[0]}px`; menu.style.top = `${center[1]}px`;
        menu.removeAttribute('hidden');
        openedAt = performance.now();
        aim(-1);
      }
      function close() { menu.setAttribute('hidden', ''); center = null; }
      function pick() {
        if (aimed >= 0) {
          const [name, , art] = items[aimed];
          if (name === 'Wipe') stamps.replaceChildren();
          else stamps.insertAdjacentHTML('beforeend', `<svg viewBox="-37 -37 74 74" style="left:${center[2]}px;top:${center[3]}px;--tilt:${Math.round(Math.random() * 40 - 20)}deg">${art}</svg>`);
          status.textContent = name === 'Wipe' ? 'All clean' : `${name} added`;
          area.dispatchEvent(new CustomEvent('pick', { detail: name }));
        }
        close();
      }
      function track(e) {
        if (!center) return;
        const box = area.getBoundingClientRect(), dx = e.clientX - box.left - center[0], dy = e.clientY - box.top - center[1];
        aim(Math.hypot(dx, dy) < dead ? -1 : Math.round(((Math.atan2(dx, -dy) / rad + 360) % 360) / step) % items.length);
      }
      area.addEventListener('pointerdown', (e) => {
        const box = area.getBoundingClientRect();
        if (center) { track(e); pick(); return; }
        area.setPointerCapture(e.pointerId);
        open(e.clientX - box.left, e.clientY - box.top);
      });
      area.addEventListener('pointermove', track);
      area.addEventListener('pointerup', () => { if (center && (aimed >= 0 || performance.now() - openedAt > 350)) pick(); });
      area.addEventListener('contextmenu', (e) => e.preventDefault());
      area.addEventListener('keydown', (e) => {
        const turn = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'ContextMenu') { e.preventDefault(); center ? pick() : open(area.clientWidth / 2 + stamps.children.length * 26 % 200, area.clientHeight / 2); }
        if (e.key === 'Escape') close();
        if (turn && center) { e.preventDefault(); aim((Math.max(aimed, turn < 0 ? 0 : -1) + turn + items.length) % items.length); status.textContent = items[aimed][0]; }
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/components/pie-menu/), see [more components](../README.md) or [everything in the collection](../../README.md)
