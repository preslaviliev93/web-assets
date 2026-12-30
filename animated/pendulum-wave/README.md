# Pendulum wave

Fifteen lamps on strings of different lengths. Let go together, they fall out of step, make waves and meet again.

![Pendulum wave preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** The whole pattern repeats after `round` seconds. Each lamp makes one more swing than its neighbour in that time.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .waves15 {
    position: relative;
    height: 100vh;
    min-height: 440px;
    overflow: hidden;
    background: #ff7e67;

    & canvas { display: block; width: 100%; height: 100%; cursor: grab; touch-action: pan-y; } & canvas:active { cursor: grabbing; } & canvas:focus-visible { outline: 4px solid #fff; outline-offset: -8px; }
  }
</style>

<section class="waves15"><canvas tabindex="0" role="button" aria-label="Pendulum wave. Press to start again"></canvas></section>
<script>
  {
    document.querySelectorAll('.waves15 canvas').forEach((canvas) => {
      const round = 40, count = 15, slowest = 17, ctx = canvas.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const colours = ['#fff3b8', '#ffe07a', '#ffc93d', '#ff9f1c', '#ff5d8f', '#d63aa8', '#8f3fd1', '#5a49e8', '#2f7bff', '#19b3e6', '#12c2b2', '#25c26e', '#8fd42e', '#e4e02a', '#ffffff'];
      let wide, high, time = 0, last = 0, held = null, lift = 1;
      function size() {
        const dpr = Math.min(2, devicePixelRatio);
        wide = canvas.clientWidth; high = canvas.clientHeight;
        canvas.width = wide * dpr; canvas.height = high * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      function step(now) {
        const dt = Math.min(.05, (now - last) / 1000 || 0);
        last = now;
        if (held === null) { time += calm ? 0 : dt; lift += (1 - lift) * Math.min(1, dt * 4); }
        ctx.clearRect(0, 0, wide, high);
        const s = Math.min(wide / 620, high / 600), roof = (high - 600 * s) / 2 + 42 * s, floor = roof + 516 * s;
        ctx.fillStyle = '#e85f4d'; ctx.beginPath(); ctx.ellipse(wide / 2, floor, 300 * s, 21 * s, 0, 0, 7); ctx.fill();
        // Seen from a little above: far lamps are higher, smaller and drawn first.
        for (let i = count - 1; i >= 0; i--) {
          const depth = i / (count - 1), k = (1 - depth * .42) * s, swings = slowest + i, wave = held === null ? Math.cos(time / round * swings * Math.PI * 2) * lift : held;
          const top = roof + depth * 26 * s, length = (430 - depth * 150) * s, a = wave * .62, x = wide / 2 + Math.sin(a) * length, y = top + Math.cos(a) * length + depth * -26 * s, r = 34 * k;
          ctx.strokeStyle = '#4a1f3d'; ctx.lineWidth = 2.200 * k; ctx.beginPath(); ctx.moveTo(wide / 2 - 60 * k, top); ctx.lineTo(x, y); ctx.moveTo(wide / 2 + 60 * k, top); ctx.lineTo(x, y); ctx.stroke();
          ctx.fillStyle = '#d9543f'; ctx.beginPath(); ctx.ellipse(x, floor - depth * 14 * s, r * .9, r * .16, 0, 0, 7); ctx.fill();
          ctx.fillStyle = colours[i % colours.length]; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
          ctx.fillStyle = '#ffffffb0'; ctx.beginPath(); ctx.ellipse(x - r * .34, y - r * .4, r * .25, r * .15, -.7, 0, 7); ctx.fill();
          ctx.fillStyle = '#4a1f3d'; ctx.fillRect(x - 5 * k, y - r - 7 * k, 10 * k, 10 * k);
        }
        ctx.fillStyle = '#4a1f3d'; ctx.beginPath(); ctx.roundRect(wide / 2 - 84 * s, roof - 16 * s, 168 * s, 46 * s, 9 * s); ctx.fill();
        requestAnimationFrame(step);
      }
      // Pull them all to one side by hand, then let go.
      const pull = (event) => { const box = canvas.getBoundingClientRect(); held = Math.max(-1, Math.min(1, (event.clientX - box.left - wide / 2) / (Math.min(wide / 620, high / 600) * 250))); };
      const free = () => { if (held === null) return; lift = Math.abs(held) < .15 ? 1 : held; time = 0; held = null; };
      canvas.addEventListener('pointerdown', (event) => { canvas.setPointerCapture(event.pointerId); pull(event); });
      canvas.addEventListener('pointermove', (event) => { if (canvas.hasPointerCapture(event.pointerId)) pull(event); });
      canvas.addEventListener('lostpointercapture', free);
      canvas.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); time = 0; lift = 1; } });
      new ResizeObserver(size).observe(canvas);
      size();
      requestAnimationFrame(step);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/pendulum-wave/), see [more animated](../README.md) or [everything in the collection](../../README.md)
