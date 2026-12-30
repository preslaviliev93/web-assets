# Jelly button

A button made of jelly. It dents where you poke it and wobbles until it settles.

![Jelly button preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Chango.

**Make it yours:** Tune `stiff` and `damp` in the script: lower values wobble longer. Set the flavour with `--jelly`.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chango&amp;display=swap">

<style>
  .jelly {
    --jelly: #e6355f;
    position: relative;
    width: 330px;
    height: 124px;
    padding: 0;
    border: 0;
    background: none;
    color: #fff;
    font: 31px/1 Chango, "Arial Black", sans-serif;
    cursor: pointer;
    touch-action: manipulation;

    & svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
    & .jelly-skin { fill: var(--jelly); }
    & .jelly-shade { fill: none; stroke: #0002; stroke-width: 13; }
    & .jelly-shine { fill: none; stroke: #ffffffb3; stroke-width: 9; stroke-linecap: round; stroke-dasharray: 74 18 12 2000; }
    & span { position: relative; display: inline-block; }
    &:focus-visible { outline: 4px dashed var(--jelly); outline-offset: 13px; border-radius: 60px; }
  }
  .jelly.is-lime { --jelly: #37a64a; }
</style>

<button class="jelly" type="button"><span>Wobble</span></button>
<button class="jelly is-lime" type="button"><span>Poke me</span></button>
<script>
  {
    document.querySelectorAll('.jelly').forEach((button, n) => {
      const w = 330, h = 124, r = 46, count = 44, stiff = .045, spread = .16, damp = .93;
      const label = button.querySelector('span');
      button.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true"><clipPath id="jelly-${n}"><path/></clipPath><path class="jelly-skin"/><g clip-path="url(#jelly-${n})"><path class="jelly-shade"/></g><path class="jelly-shine"/></svg>`);
      const [clip, skin, shade, shine] = button.querySelectorAll('svg path');

      // Points evenly spaced around a rounded rectangle.
      skin.setAttribute('d', `M${r} 0H${w - r}A${r} ${r} 0 0 1 ${w} ${r}V${h - r}A${r} ${r} 0 0 1 ${w - r} ${h}H${r}A${r} ${r} 0 0 1 0 ${h - r}V${r}A${r} ${r} 0 0 1 ${r} 0z`);
      const total = skin.getTotalLength();
      const points = Array.from({ length: count }, (_, i) => {
        const at = skin.getPointAtLength(total * i / count);
        return { hx: at.x, hy: at.y, x: at.x, y: at.y, vx: 0, vy: 0 };
      });

      function outline(inset) {
        const p = points.map((q) => [w / 2 + (q.x - w / 2) * (1 - inset * 2 / w), h / 2 + (q.y - h / 2) * (1 - inset * 2 / h)]);
        const middle = (a, b) => `${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}`;
        return `M${middle(p.at(-1), p[0])}${p.map((a, i) => `Q${a[0].toFixed(1)} ${a[1].toFixed(1)} ${middle(a, p[(i + 1) % count])}`).join('')}z`;
      }
      function draw() {
        const d = outline(0);
        for (const path of [clip, skin, shade]) path.setAttribute('d', d);
        shine.setAttribute('d', outline(17));
        const sum = points.reduce((s, p) => [s[0] + p.x - p.hx, s[1] + p.y - p.hy], [0, 0]);
        label.style.transform = `translate(${sum[0] / count}px, ${sum[1] / count}px) scale(${1 + (points[0].y - points[count >> 1].y + h) / h * -.25})`;
      }

      let running = 0;
      function step() {
        const pull = points.map((p, i) => {
          const a = points[(i + 1) % count], b = points.at(i - 1);
          const near = (k, hk) => (a[k] - a[hk] + b[k] - b[hk]) / 2 - (p[k] - p[hk]);
          return [near('x', 'hx') * spread, near('y', 'hy') * spread];
        });
        let energy = 0;
        points.forEach((p, i) => {
          p.vx = (p.vx + (p.hx - p.x) * stiff + pull[i][0]) * damp;
          p.vy = (p.vy + (p.hy - p.y) * stiff + pull[i][1]) * damp;
          p.x += p.vx;
          p.y += p.vy;
          energy += Math.abs(p.vx) + Math.abs(p.vy) + Math.abs(p.x - p.hx);
        });
        draw();
        running = energy > .5 ? requestAnimationFrame(step) : 0;
      }
      function poke(x, y, force) {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        for (const p of points) {
          const dx = p.x - x, dy = p.y - y, away = Math.hypot(dx, dy) || 1, push = force * Math.exp(-(away ** 2) / 5200);
          p.vx += dx / away * push;
          p.vy += dy / away * push + force * .12;
        }
        running ||= requestAnimationFrame(step);
      }
      const place = (e) => { const box = button.getBoundingClientRect(); return [(e.clientX - box.left) * w / box.width, (e.clientY - box.top) * h / box.height]; };
      button.addEventListener('pointerdown', (e) => poke(...place(e), 9));
      button.addEventListener('pointerenter', (e) => poke(...place(e), -4));
      button.addEventListener('keydown', (e) => { if (!e.repeat && (e.key === 'Enter' || e.key === ' ')) poke(w / 2, h * .8, 9); });
      draw();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/jelly/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
