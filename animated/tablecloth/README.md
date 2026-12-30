# Tablecloth physics

A gingham cloth on a washing line. Grab it, fling it, and let the wind settle it.

![Tablecloth physics preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Change `colors` for a different pattern and `wind` for the weather. The cloth resizes with its canvas.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .cloth { display: block; cursor: grab; touch-action: none; }
  .cloth:active { cursor: grabbing; }
</style>

<canvas class="cloth" role="img" aria-label="A red gingham tablecloth moving in the wind"></canvas>
<script>
  {
    document.querySelectorAll('.cloth').forEach((canvas) => {
      const columns = 32, rows = 20, wind = 0.13;
      const colors = [[255, 252, 246], [240, 128, 128], [214, 48, 58]]; // white, single thread, crossed thread
      const ctx = canvas.getContext('2d');
      let points = [], size, width, height, grabbed = null, mouse = { x: 0, y: 0 }, time = 0;

      function build() {
        size = Math.min((width * 0.72) / columns, (height * 0.68) / rows);
        const left = (width - columns * size) / 2, top = height * 0.13;
        points = [];
        for (let y = 0; y <= rows; y++) {
          for (let x = 0; x <= columns; x++) {
            const px = left + x * size, py = top + y * size;
            points.push({ x: px, y: py, ox: px, oy: py, pin: y === 0 && x % 4 === 0 });
          }
        }
      }
      const at = (x, y) => points[y * (columns + 1) + x];

      function pull(a, b) {
        const dx = b.x - a.x, dy = b.y - a.y, length = Math.hypot(dx, dy) || 1;
        const move = (length - size) / length / 2;
        if (!a.pin && a !== grabbed) { a.x += dx * move; a.y += dy * move; }
        if (!b.pin && b !== grabbed) { b.x -= dx * move; b.y -= dy * move; }
      }

      function step() {
        time += 0.016;
        for (const p of points) {
          if (p.pin) continue;
          if (p === grabbed) { p.ox = p.x; p.oy = p.y; p.x += (mouse.x - p.x) * 0.5; p.y += (mouse.y - p.y) * 0.5; continue; }
          const gust = Math.sin(time * 1.3 + p.y * 0.012) * Math.cos(time * 0.7 + p.x * 0.008) * wind;
          const vx = (p.x - p.ox) * 0.985, vy = (p.y - p.oy) * 0.985;
          p.ox = p.x; p.oy = p.y;
          p.x += vx + gust; p.y += vy + 0.22;
        }
        for (let pass = 0; pass < 6; pass++) {
          for (let y = 0; y <= rows; y++) {
            for (let x = 0; x <= columns; x++) {
              if (x < columns) pull(at(x, y), at(x + 1, y));
              if (y < rows) pull(at(x, y), at(x, y + 1));
            }
          }
        }
      }

      function draw() {
        ctx.clearRect(0, 0, width, height);
        ctx.strokeStyle = '#55707c'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(0, height * 0.1);
        for (let x = 0; x <= columns; x += 4) ctx.lineTo(at(x, 0).x, at(x, 0).y);
        ctx.lineTo(width, height * 0.1); ctx.stroke();

        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < columns; x++) {
            const a = at(x, y), b = at(x + 1, y), c = at(x + 1, y + 1), d = at(x, y + 1);
            const [red, green, blue] = colors[(Math.floor(x / 2) % 2) + (Math.floor(y / 2) % 2)];
            // Folds are read from how much a square leans, which is enough for believable shading.
            const lean = (b.y - a.y) / size + (d.x - a.x) / size;
            const light = Math.max(0.8, Math.min(1.05, 0.98 - lean * 0.3));
            ctx.fillStyle = ctx.strokeStyle = `rgb(${red * light}, ${green * light}, ${blue * light})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.lineTo(c.x, c.y); ctx.lineTo(d.x, d.y); ctx.closePath();
            ctx.fill(); ctx.stroke();
          }
        }
        ctx.fillStyle = '#c98f4e';
        for (const p of points) if (p.pin) { ctx.beginPath(); ctx.roundRect(p.x - 5, p.y - 13, 10, 32, 3); ctx.fill(); }
      }

      const locate = (e) => { const box = canvas.getBoundingClientRect(); mouse = { x: e.clientX - box.left, y: e.clientY - box.top }; };
      canvas.addEventListener('pointerdown', (e) => {
        locate(e);
        canvas.setPointerCapture(e.pointerId);
        const near = (p) => Math.hypot(p.x - mouse.x, p.y - mouse.y);
        const closest = points.filter((p) => !p.pin).reduce((best, p) => (near(p) < near(best) ? p : best));
        if (near(closest) < size * 2) grabbed = closest;
      });
      canvas.addEventListener('pointermove', locate);
      ['pointerup', 'pointercancel'].forEach((type) => canvas.addEventListener(type, () => { grabbed = null; }));

      new ResizeObserver(() => {
        ({ width, height } = canvas.getBoundingClientRect());
        canvas.width = width * devicePixelRatio; canvas.height = height * devicePixelRatio;
        ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
        build();
        for (let i = 0; i < 60; i++) step();
        draw();
      }).observe(canvas);

      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      (function loop() { if (points.length) { step(); draw(); } requestAnimationFrame(loop); })();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/tablecloth/), see [more animated](../README.md) or [everything in the collection](../../README.md)
