# Starlings

A thousand birds turning as one over a marsh at dusk. Your pointer is the hawk.

![Starlings preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Each bird only looks at a few neighbours. Change `count`, or the three numbers in `weights` for a tighter or wilder flock.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .flock { position: relative; overflow: hidden; background: linear-gradient(#5b6fa8, #f2a98c 62%, #ffd9a0 78%); }
  .flock canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
  .flock svg { position: absolute; left: 0; bottom: 0; width: 100%; height: 120px; }
</style>

<div class="flock">
  <canvas role="img" aria-label="A flock of starlings at sunset"></canvas>
  <svg viewBox="0 0 960 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70q120-24 260-8t300-6 400 4v60H0z" fill="#574a6b" /><path d="M0 94q200-18 420 0t540-6v32H0z" fill="#2f2a45" /><path d="M96 98 90 46M108 98l3-60M121 98l8-44M700 96l-5-52M713 96l2-66M727 96l9-48M742 96l12-34" stroke="#2f2a45" stroke-width="3" /><path d="M90 46l-1-16M111 38l1-17M129 54l3-15M695 44l-1-17M715 30l1-17M736 48l3-16" stroke="#2f2a45" stroke-width="7" stroke-linecap="round" /></svg>
</div>
<script>
  {
    document.querySelectorAll('.flock').forEach((sky) => {
      const canvas = sky.querySelector('canvas'), ctx = canvas.getContext('2d');
      const count = 1000, weights = { together: 0.012, follow: 0.085, apart: 0.09 };
      const near = 30, close = 11;
      const x = new Float32Array(count), y = new Float32Array(count), vx = new Float32Array(count), vy = new Float32Array(count);
      let w, h, hawk = null;

      function resize() {
        const ratio = Math.min(2, devicePixelRatio);
        w = sky.clientWidth; h = sky.clientHeight;
        canvas.width = w * ratio; canvas.height = h * ratio;
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      }
      resize();
      for (let i = 0; i < count; i++) {
        const a = i * 2.4, r = Math.sqrt(i / count) * Math.min(w, h) * 0.28;
        x[i] = w / 2 + Math.cos(a) * r * 1.6; y[i] = h * 0.38 + Math.sin(a) * r; vx[i] = 2.4; vy[i] = Math.sin(a) * 0.4;
      }

      function step(time) {
        // Sort birds into a grid, so each one only checks the squares around it.
        const columns = Math.ceil(w / near) + 2, grid = new Map();
        for (let i = 0; i < count; i++) { const key = Math.floor(y[i] / near) * columns + Math.floor(x[i] / near); grid.has(key) ? grid.get(key).push(i) : grid.set(key, [i]); }
        // The whole flock drifts after a slow, wandering point.
        const gx = w * (0.5 + Math.sin(time / 3300) * 0.27 + Math.sin(time / 1700) * 0.08), gy = h * (0.37 + Math.sin(time / 2300) * 0.17);
        for (let i = 0; i < count; i++) {
          let n = 0, mx = 0, my = 0, ax = 0, ay = 0, sx = 0, sy = 0;
          const cell = Math.floor(y[i] / near) * columns + Math.floor(x[i] / near);
          for (const o of [0, -1, 1, -columns, columns, -columns - 1, columns + 1, 1 - columns, columns - 1]) {
            const list = grid.get(cell + o);
            if (!list) continue;
            for (let k = 0; k < list.length && n < 14; k++) {
              const j = list[k], dx = x[j] - x[i], dy = y[j] - y[i], d = dx * dx + dy * dy;
              if (j === i || d > near * near) continue;
              n++; mx += dx; my += dy; ax += vx[j]; ay += vy[j];
              if (d < close * close) { sx -= dx; sy -= dy; }
            }
          }
          if (n) {
            vx[i] += (mx / n) * weights.together + (ax / n - vx[i]) * weights.follow + sx * weights.apart * 0.3;
            vy[i] += (my / n) * weights.together + (ay / n - vy[i]) * weights.follow + sy * weights.apart * 0.3;
          }
          const tx = gx - x[i], ty = gy - y[i], away = Math.hypot(tx, ty) || 1;
          vx[i] += (tx / away) * 0.075; vy[i] += (ty / away) * 0.075;
          if (hawk) { const dx = x[i] - hawk[0], dy = y[i] - hawk[1], d = Math.hypot(dx, dy); if (d < 120) { vx[i] += (dx / d) * (1 - d / 120) * 1.6; vy[i] += (dy / d) * (1 - d / 120) * 1.6; } }
          if (y[i] > h - 130) vy[i] -= 0.22;
          const speed = Math.hypot(vx[i], vy[i]) || 1, limit = Math.max(2, Math.min(4.2, speed));
          vx[i] *= limit / speed; vy[i] *= limit / speed;
          x[i] += vx[i]; y[i] += vy[i];
        }
      }
      function draw() {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#231f38';
        ctx.beginPath();
        for (let i = 0; i < count; i++) {
          // A bird is a thin triangle whose wings open and close.
          const k = 1 / Math.hypot(vx[i], vy[i]), ux = vx[i] * k, uy = vy[i] * k, s = 1.5 + (i % 5) * 0.22, wing = s * (1 + Math.sin(performance.now() / 55 + i) * 0.6);
          ctx.moveTo(x[i] + ux * 3 * s, y[i] + uy * 3 * s); ctx.lineTo(x[i] - ux * s - uy * wing, y[i] - uy * s + ux * wing); ctx.lineTo(x[i] - ux * s + uy * wing, y[i] - uy * s - ux * wing);
        }
        ctx.fill();
      }
      let last = 0, spare = 0;
      function frame(now) {
        // Fixed steps, so the flock behaves the same on every screen.
        spare = Math.min(50, spare + now - last); last = now;
        for (; spare >= 16; spare -= 16) step(now);
        draw();
        requestAnimationFrame(frame);
      }
      sky.addEventListener('pointermove', (e) => { const box = sky.getBoundingClientRect(); hawk = [e.clientX - box.left, e.clientY - box.top]; });
      sky.addEventListener('pointerleave', () => { hawk = null; });
      new ResizeObserver(resize).observe(sky);
      for (let i = 0; i < 160; i++) step(i * 16);
      draw();
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(frame);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/starlings/), see [more animated](../README.md) or [everything in the collection](../../README.md)
