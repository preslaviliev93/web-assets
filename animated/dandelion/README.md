# Dandelion

Blow a dandelion clock. Move fast across it and the seeds tear off, drift away and grow into new ones.

![Dandelion preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Caveat Brush.

**Make it yours:** Seeds break loose at the pointer speed set in `hold`. Each one that lands grows a small flower.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caveat+Brush&amp;display=swap">

<style>
  .clock9 {
    position: relative;
    height: 100vh;
    min-height: 460px;
    overflow: hidden;
    background: linear-gradient(#ff9e7a, #ffcf8a 60%, #ffe7ac);
    color: #5a2b33;
    font: 400 28px/1.2 "Caveat Brush", "Trebuchet MS", cursive;

    & canvas { position: absolute; inset: 0; width: 100%; height: 100%; touch-action: pan-y; }
    & button { position: absolute; right: 26px; top: 24px; padding: 10px 22px; border: 3px solid #5a2b33; border-radius: 30px 24px 32px 22px; background: none; color: inherit; font: inherit; cursor: pointer; } & button:hover { background: #5a2b33; color: #ffe7ac; } & button:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
    & p { position: absolute; left: 28px; top: 26px; margin: 0; }
  }
</style>

<section class="clock9"><canvas aria-hidden="true"></canvas><p aria-live="polite">Make a wish</p><button type="button">Blow</button></section>
<script>
  {
    document.querySelectorAll('.clock9').forEach((field) => {
      const hold = 520, canvas = field.querySelector('canvas'), ctx = canvas.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let wide, high, seeds = [], flowers = [], last = 0, sway = 0, swayV = 0, wind = 0, grow = 1;
      const hills = [[.86, '#e8787a'], [.93, '#a34a63']];
      function size() {
        const dpr = Math.min(2, devicePixelRatio);
        wide = field.clientWidth; high = field.clientHeight;
        canvas.width = wide * dpr; canvas.height = high * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      const root = () => [wide * .5, high * .95], crown = () => [wide * .5 + sway, high * .43 + Math.abs(sway) * .16], ball = () => Math.min(130, high * .23);
      function fill() { // seeds spread evenly over a ball
        seeds = Array.from({ length: 150 }, (_, i) => { const y = 1 - (i + .5) / 75, r = Math.sqrt(1 - y * y), a = i * 2.39996; return { dx: Math.cos(a) * r, dy: y, dz: Math.sin(a) * r, on: true, x: 0, y: 0, vx: 0, vy: 0, turn: 0, w: i }; });
      }
      function seed(x, y, angle, depth, s = 1) {
        const l = 30 * s, tx = x + Math.cos(angle) * l, ty = y + Math.sin(angle) * l;
        ctx.globalAlpha = depth;
        ctx.strokeStyle = '#7a4a3c'; ctx.lineWidth = 1.200; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(tx, ty); ctx.stroke();
        ctx.fillStyle = '#6b3327'; ctx.beginPath(); ctx.ellipse(x, y, 5 * s, 1.900 * s, angle, 0, 7); ctx.fill();
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.500; ctx.beginPath();
        for (let k = -4; k <= 4; k++) { ctx.moveTo(tx, ty); ctx.lineTo(tx + Math.cos(angle + k * .27) * 19 * s, ty + Math.sin(angle + k * .27) * 19 * s); }
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
      function tear(s, vx, vy) {
        if (!s.on) return;
        s.on = false;
        s.vx = vx + (Math.random() - .5) * 90; s.vy = vy - 50 - Math.random() * 90;
        const left = seeds.filter((k) => k.on).length;
        field.querySelector('p').textContent = left ? `${left} seeds to go` : 'Granted. Probably';
        if (!left) setTimeout(() => { fill(); grow = calm ? 1 : 0; field.querySelector('p').textContent = 'Make a wish'; }, 5200);
      }
      const land = (x) => high * (.93 + .02 * Math.sin(x / 170));
      function step(now) {
        const dt = Math.min(.04, (now - last) / 1000 || .016), t = now / 1000;
        last = now;
        swayV += (-sway * 26 - swayV * 2.400 + wind * 5 + Math.sin(t) * 16) * dt; sway += swayV * dt; wind *= 1 - 1.600 * dt; grow = Math.min(1, grow + dt * .7);
        ctx.clearRect(0, 0, wide, high);
        ctx.fillStyle = '#fff3cf'; ctx.beginPath(); ctx.arc(wide * .78, high * .5, high * .17, 0, 7); ctx.fill();
        for (const [h, c] of hills) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, high); for (let x = 0; x <= wide + 20; x += 20) ctx.lineTo(x, high * (h + .02 * Math.sin(x / 170 + (h > .9 ? 0 : 2)))); ctx.lineTo(wide, high); ctx.fill(); }
        for (const f of flowers) {
          f.age = Math.min(1, f.age + dt * .8); const h = 46 * f.age * f.s, lean = Math.sin(t * 1.300 + f.x) * 3;
          ctx.strokeStyle = '#3c7a45'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(f.x, f.y + 4); ctx.quadraticCurveTo(f.x, f.y - h / 2, f.x + lean, f.y - h); ctx.stroke();
          ctx.fillStyle = '#ffc21a'; for (let k = 0; k < 9; k++) { ctx.beginPath(); ctx.ellipse(f.x + lean + Math.cos(k * .7) * 8 * f.age, f.y - h + Math.sin(k * .7) * 8 * f.age, 6 * f.age, 6 * f.age, 0, 0, 7); ctx.fill(); }
          ctx.fillStyle = '#ff9d0a'; ctx.beginPath(); ctx.arc(f.x + lean, f.y - h, 6 * f.age, 0, 7); ctx.fill();
        }
        const [rx, ry] = root(), [cx, cy] = crown(), r = ball();
        ctx.strokeStyle = '#3c7a45'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(rx, ry + 30); ctx.quadraticCurveTo(rx, (ry + cy) / 2, cx, cy); ctx.stroke();
        ctx.fillStyle = '#4c9455'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(rx, ry + 20); ctx.quadraticCurveTo(rx + s * 50, ry - 70, rx + s * 130, ry - 34); ctx.quadraticCurveTo(rx + s * 60, ry - 10, rx, ry + 20); ctx.fill(); }
        ctx.fillStyle = '#8a5a3a'; ctx.beginPath(); ctx.arc(cx, cy, 15, 0, 7); ctx.fill();
        const spin = t * .06;
        for (const s of seeds) if (s.on) {
          const x = s.dx * Math.cos(spin) + s.dz * Math.sin(spin), z = s.dz * Math.cos(spin) - s.dx * Math.sin(spin), k = r * .6 * grow;
          s.x = cx + x * k; s.y = cy + s.dy * k; s.turn = Math.atan2(s.dy, x);
          seed(s.x, s.y, s.turn, .45 + (z + 1) * .27, (.45 + Math.hypot(x, s.dy) * .55) * grow * r / 120);
        }
        for (const s of seeds) if (!s.on && !s.gone) {
          s.vx += ((46 + Math.sin(t * .7 + s.w) * 40) - s.vx) * dt * .8; s.vy += ((15 + Math.sin(t * 1.100 + s.w * 2) * 30) - s.vy) * dt * .9;
          s.x += s.vx * dt; s.y += s.vy * dt; s.turn += (-Math.PI / 2 + s.vx * .004 - s.turn) * dt * 2;
          seed(s.x, s.y, s.turn, 1, r / 120);
          if (s.y > land(s.x) && s.vy > 0) { s.gone = true; if (s.x > 0 && s.x < wide) { flowers.push({ x: s.x, y: land(s.x), age: 0, s: .7 + (s.w % 5) * .13 }); if (flowers.length > 40) flowers.shift(); } }
          if (s.x > wide + 80) s.gone = true;
        }
        requestAnimationFrame(step);
      }
      let from = null;
      canvas.addEventListener('pointermove', (event) => {
        const box = canvas.getBoundingClientRect(), p = { x: event.clientX - box.left, y: event.clientY - box.top, t: event.timeStamp };
        if (from) {
          const dt = Math.max(.004, (p.t - from.t) / 1000), vx = (p.x - from.x) / dt, vy = (p.y - from.y) / dt, fast = Math.hypot(vx, vy);
          if (Math.hypot(p.x - crown()[0], p.y - crown()[1]) < ball() * 1.400) {
            wind += vx * .02;
            if (fast > hold) for (const s of seeds) if (s.on && Math.hypot(s.x - p.x, s.y - p.y) < 48) tear(s, vx * .16, vy * .1);
          }
        }
        from = p;
      });
      field.querySelector('button').addEventListener('click', () => {
        wind += 95;
        const ready = seeds.filter((s) => s.on);
        ready.sort(() => Math.random() - .5).slice(0, Math.max(40, ready.length / 2)).forEach((s, i) => setTimeout(() => tear(s, 230 + Math.random() * 130, -20), i * 9));
      });
      new ResizeObserver(size).observe(field);
      size();
      fill();
      requestAnimationFrame(step);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/dandelion/), see [more animated](../README.md) or [everything in the collection](../../README.md)
