# Pull-cord lamp

Tug the cord and it swings, clicks and lights the room. The rope is a small physics simulation.

![Pull-cord lamp preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** The lamp sends a `toggle` event with `detail.on`, so you can use it as a theme switch.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .lamp {
    position: relative;
    width: 100vw;
    height: 100vh;
    min-height: 420px;
    color: #aab0d6;
    transition: color .35s;

    & svg { position: absolute; left: 50%; top: 0; width: 800px; height: 100%; margin-left: -400px; overflow: visible; }
    & .lamp-light { fill: #fff0b8; opacity: 0; transition: opacity .25s; }
    & .lamp-shade { fill: #e2553d; }
    & .lamp-inside { fill: #7c2a20; transition: fill .25s; }
    & .lamp-bulb { fill: #8b8fae; transition: fill .2s; }
    & .lamp-cord { fill: none; stroke: #f4ead2; stroke-width: 3; stroke-linecap: round; }
    & .lamp-handle { fill: #f4ead2; stroke: #0000; stroke-width: 34; cursor: grab; touch-action: none; outline: 0; }
    & .lamp-handle:focus-visible { stroke: #ffffff70; stroke-width: 8; }
    & .lamp-handle:active { cursor: grabbing; }
    & p { position: absolute; left: 0; right: 0; bottom: 11%; margin: 0; text-align: center; font-size: 46px; pointer-events: none; }

    &.is-on { color: #5a2a14; }
    &.is-on .lamp-light { opacity: .8; }
    &.is-on .lamp-inside { fill: #ffe58f; }
    &.is-on .lamp-bulb { fill: #fff; }
    &.is-on :is(.lamp-cord) { stroke: #7a3b1c; }
    &.is-on .lamp-handle { fill: #7a3b1c; }
  }
</style>

<div class="lamp" data-on="Good evening" data-off="Pull the cord">
  <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMin meet">
    <path class="lamp-light" d="M302 190h196l190 330H112z" />
    <path d="M400-10V84" stroke="#15172b" stroke-width="5" />
    <ellipse class="lamp-bulb" cx="400" cy="190" rx="27" ry="25" />
    <path class="lamp-shade" d="M366 82h68l68 108H298z" />
    <ellipse class="lamp-inside" cx="400" cy="190" rx="102" ry="9" />
    <path class="lamp-cord" />
    <circle class="lamp-handle" r="11" role="switch" tabindex="0" aria-label="Lamp" aria-checked="false" />
  </svg>
  <p></p>
</div>
<script>
  {
    document.querySelectorAll('.lamp').forEach((lamp) => {
      const svg = lamp.querySelector('svg');
      const cord = lamp.querySelector('.lamp-cord');
      const handle = lamp.querySelector('.lamp-handle');
      const text = lamp.querySelector('p');
      const anchor = { x: 462, y: 192 }, segment = 12, count = 11, stretch = 34;
      const points = Array.from({ length: count }, (_, i) => ({ x: anchor.x, y: anchor.y + i * segment, px: anchor.x, py: anchor.y + i * segment }));
      const end = points[count - 1];
      let held = null, armed = true;

      function toggle() {
        const on = lamp.classList.toggle('is-on');
        handle.setAttribute('aria-checked', on);
        text.textContent = on ? lamp.dataset.on : lamp.dataset.off;
        lamp.dispatchEvent(new CustomEvent('toggle', { detail: { on } }));
      }

      // Verlet integration: speed is just the distance to the previous position.
      function step() {
        for (const p of points.slice(1)) {
          const vx = (p.x - p.px) * 0.985, vy = (p.y - p.py) * 0.985;
          p.px = p.x; p.py = p.y;
          p.x += vx; p.y += vy + 0.45;
        }
        if (held) {
          const dx = held.x - anchor.x, dy = held.y - anchor.y;
          const reach = Math.hypot(dx, dy), limit = segment * (count - 1) + stretch;
          const k = Math.min(1, limit / reach);
          end.x = anchor.x + dx * k; end.y = anchor.y + dy * k;
          if (armed && reach > limit - 8) { armed = false; toggle(); }
        }
        for (let pass = 0; pass < 16; pass++) {
          points[0].x = anchor.x; points[0].y = anchor.y;
          for (let i = 1; i < count; i++) {
            const a = points[i - 1], b = points[i];
            const dx = b.x - a.x, dy = b.y - a.y, length = Math.hypot(dx, dy) || 1;
            const move = (length - segment) / length / 2;
            const fixed = held && i === count - 1;
            a.x += dx * move * (fixed ? 2 : 1); a.y += dy * move * (fixed ? 2 : 1);
            if (!fixed) { b.x -= dx * move; b.y -= dy * move; }
          }
        }
        points[0].x = anchor.x; points[0].y = anchor.y;
        cord.setAttribute('d', `M${points.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('L')}`);
        handle.setAttribute('cx', end.x);
        handle.setAttribute('cy', end.y + 8);
        requestAnimationFrame(step);
      }

      const toSvg = (e) => new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
      handle.addEventListener('pointerdown', (e) => { handle.setPointerCapture(e.pointerId); held = toSvg(e); armed = true; });
      handle.addEventListener('pointermove', (e) => { if (held) held = toSvg(e); });
      ['pointerup', 'pointercancel'].forEach((type) => handle.addEventListener(type, () => { held = null; }));
      handle.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        end.y += 24;
        toggle();
      });

      text.textContent = lamp.dataset.off;
      end.px -= 5; // A small nudge, so the cord hints that it moves.
      step();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/pull-lamp/), see [more animated](../README.md) or [everything in the collection](../../README.md)
