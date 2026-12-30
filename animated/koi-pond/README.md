# Koi pond

Fish wander under the lily pads and come over for food when you click the water.

![Koi pond preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Set the number of fish and their colours at the top of the script. It fills whatever box you put it in.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .pond { position: relative; overflow: hidden; background: #1c7c7d; cursor: pointer; touch-action: manipulation; }
  .pond canvas { display: block; width: 100%; height: 100%; }
</style>

<div class="pond"><canvas role="img" aria-label="A pond with koi. Click to drop food."></canvas></div>
<script>
  {
    document.querySelectorAll('.pond').forEach((pond) => {
      const canvas = pond.querySelector('canvas'), ctx = canvas.getContext('2d');
      const colors = [['#ff7a2f', '#fff'], ['#fff', '#e8432e'], ['#ffc53d', '#fff'], ['#fff', '#2b2b33'], ['#e8432e', '#ffd9c9'], ['#fff', '#ff7a2f'], ['#f7a35c', '#fff']];
      const joints = 11, pads = [[0.1, 0.2, 62], [0.19, 0.34, 40], [0.88, 0.76, 74], [0.77, 0.9, 44], [0.92, 0.14, 48], [0.32, 0.94, 52]];
      const food = [], rings = [];
      let w, h, last = performance.now();

      function resize() {
        const ratio = Math.min(2, devicePixelRatio);
        w = pond.clientWidth; h = pond.clientHeight;
        canvas.width = w * ratio; canvas.height = h * ratio;
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      }
      resize();
      const fish = colors.map(([body, spot], i) => {
        const x = Math.random() * w, y = Math.random() * h;
        return { body, spot, size: 0.8 + (i % 3) * 0.2, angle: Math.random() * 7, phase: i, x, y, spine: Array.from({ length: joints }, () => [x, y]) };
      });

      function swim(f, s, time) {
        const meal = food.reduce((best, m) => { const d = Math.hypot(m.x - f.x, m.y - f.y); return d < (best?.d ?? 420) ? { m, d } : best; }, null);
        let want = f.angle + Math.sin(time / 1900 + f.phase * 2.1) * 0.9;
        if (meal) want = Math.atan2(meal.m.y - f.y, meal.m.x - f.x);
        else {
          const edge = 70;
          if (f.x < edge || f.x > w - edge || f.y < edge || f.y > h - edge) want = Math.atan2(h / 2 - f.y, w / 2 - f.x);
          // Steer away from close neighbours.
          fish.forEach((o) => { if (o !== f && Math.hypot(o.x - f.x, o.y - f.y) < 62) want = Math.atan2(f.y - o.y, f.x - o.x); });
        }
        const turn = Math.atan2(Math.sin(want - f.angle), Math.cos(want - f.angle));
        f.angle += Math.max(-2.6, Math.min(2.6, turn * (meal ? 5 : 1.5))) * s;
        const speed = (meal ? 130 : 46) * (0.85 + Math.sin(time / 700 + f.phase) * 0.15);
        f.beat = (f.beat ?? 0) + s * (meal ? 13 : 6);
        f.x += Math.cos(f.angle) * speed * s;
        f.y += Math.sin(f.angle) * speed * s;
        if (meal && meal.d < 15) { food.splice(food.indexOf(meal.m), 1); rings.push({ x: f.x, y: f.y, age: 0, big: 34 }); }

        // The spine follows the head like a chain, with a wiggle that grows towards the tail.
        f.spine[0] = [f.x, f.y];
        for (let i = 1; i < joints; i++) {
          const [px, py] = f.spine[i - 1], [x, y] = f.spine[i], a = Math.atan2(y - py, x - px) + Math.sin(f.beat - i * 0.55) * 0.045 * i * 0.4;
          f.spine[i] = [px + Math.cos(a) * 8.4 * f.size, py + Math.sin(a) * 8.4 * f.size];
        }
      }
      const wide = [7, 12, 14.5, 15, 14, 12, 9.5, 7, 4.6, 2.8, 1.6];
      function side(f, i, sign, extra = 0) {
        const [ax, ay] = f.spine[Math.max(0, i - 1)], [bx, by] = f.spine[Math.min(joints - 1, i + 1)], a = Math.atan2(by - ay, bx - ax) + (Math.PI / 2) * sign;
        return [f.spine[i][0] + Math.cos(a) * (wide[i] + extra) * f.size, f.spine[i][1] + Math.sin(a) * (wide[i] + extra) * f.size];
      }
      function shape(f) {
        ctx.beginPath();
        const [hx, hy] = f.spine[0], nose = [hx + Math.cos(f.angle) * 11 * f.size, hy + Math.sin(f.angle) * 11 * f.size];
        const outline = [nose, ...f.spine.map((_, i) => side(f, i, 1)), ...f.spine.map((_, i) => side(f, joints - 1 - i, -1))];
        outline.forEach(([x, y], i) => { const [nx, ny] = outline[(i + 1) % outline.length]; i ? ctx.quadraticCurveTo(x, y, (x + nx) / 2, (y + ny) / 2) : ctx.moveTo((x + nx) / 2, (y + ny) / 2); });
        ctx.closePath();
      }
      function paint(f) {
        const k = f.size, tail = f.spine[joints - 1], before = f.spine[joints - 3], ta = Math.atan2(tail[1] - before[1], tail[0] - before[0]);
        ctx.save(); ctx.translate(9, 13); ctx.fillStyle = '#0b4a4d55'; shape(f); ctx.fill(); ctx.restore();
        ctx.fillStyle = f.body; ctx.globalAlpha = 0.72;
        for (const s of [1, -1]) { // tail and side fins
          ctx.beginPath(); ctx.moveTo(...tail);
          ctx.quadraticCurveTo(tail[0] + Math.cos(ta + s * 0.8) * 22 * k, tail[1] + Math.sin(ta + s * 0.8) * 22 * k, tail[0] + Math.cos(ta + s * 0.4) * 36 * k, tail[1] + Math.sin(ta + s * 0.4) * 36 * k);
          ctx.quadraticCurveTo(tail[0] + Math.cos(ta) * 14 * k, tail[1] + Math.sin(ta) * 14 * k, ...tail); ctx.fill();
          const [fx, fy] = side(f, 2, s, -3), fa = f.angle + Math.PI - s * (0.75 + Math.sin(f.beat * 0.5) * 0.18);
          ctx.beginPath(); ctx.moveTo(fx, fy);
          ctx.quadraticCurveTo(fx + Math.cos(fa - s * 0.5) * 22 * k, fy + Math.sin(fa - s * 0.5) * 22 * k, fx + Math.cos(fa) * 29 * k, fy + Math.sin(fa) * 29 * k);
          ctx.quadraticCurveTo(fx + Math.cos(fa + s * 0.6) * 13 * k, fy + Math.sin(fa + s * 0.6) * 13 * k, fx, fy); ctx.fill();
        }
        ctx.globalAlpha = 1;
        shape(f); ctx.fill();
        ctx.save(); shape(f); ctx.clip(); ctx.fillStyle = f.spot;
        [[1, 11, 3], [4, 12, -5], [7, 9, 4]].forEach(([i, r, off]) => { ctx.beginPath(); ctx.arc(f.spine[i][0] + off * k, f.spine[i][1] - off * k, r * k, 0, 7); ctx.fill(); });
        ctx.restore();
        ctx.fillStyle = '#15202a';
        for (const s of [1, -1]) { const [ex, ey] = side(f, 0, s, -2); ctx.beginPath(); ctx.arc(ex + Math.cos(f.angle) * 3 * k, ey + Math.sin(f.angle) * 3 * k, 2.1 * k, 0, 7); ctx.fill(); }
      }
      function pad([px, py, r], i, time) {
        const x = px * w + Math.sin(time / 2600 + i) * 5, y = py * h + Math.cos(time / 3100 + i) * 5, a = i * 1.3 + Math.sin(time / 4000 + i) * 0.08;
        for (const [dx, dy, color] of [[8, 12, '#0b4a4d55'], [0, 0, i % 2 ? '#5fae57' : '#4a9a53']]) { ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(x + dx, y + dy); ctx.arc(x + dx, y + dy, r, a + 0.28, a + 6.0); ctx.fill(); }
        ctx.strokeStyle = '#ffffff38'; ctx.lineWidth = 2; ctx.beginPath();
        for (let n = 1; n < 9; n++) { ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a + n * 0.7) * r * 0.82, y + Math.sin(a + n * 0.7) * r * 0.82); }
        ctx.stroke();
        if (i % 3 === 0) for (const [count, length, color] of [[8, 27, '#ffb7d0'], [6, 17, '#ffe1ec'], [1, 7, '#ffd23f']]) {
          ctx.fillStyle = color;
          for (let n = 0; n < count; n++) { ctx.save(); ctx.translate(x - r * 0.25, y - r * 0.2); ctx.rotate(n * 6.283 / count + i); ctx.beginPath(); ctx.ellipse(count > 1 ? length * 0.55 : 0, 0, length * 0.6, length * 0.27 + (count === 1 ? 2 : 0), 0, 0, 7); ctx.fill(); ctx.restore(); }
        }
      }
      function frame(now) {
        const s = Math.min(0.05, (now - last) / 1000); last = now;
        const water = ctx.createRadialGradient(w * 0.45, h * 0.4, 0, w * 0.5, h * 0.5, Math.max(w, h) * 0.75);
        water.addColorStop(0, '#37a9a0'); water.addColorStop(1, '#16676d');
        ctx.fillStyle = water; ctx.fillRect(0, 0, w, h);
        fish.forEach((f) => { swim(f, s, now); paint(f); });
        ctx.fillStyle = '#8a4b1f'; food.forEach((m) => { ctx.beginPath(); ctx.arc(m.x, m.y, 4.5, 0, 7); ctx.fill(); });
        for (let i = rings.length - 1; i >= 0; i--) {
          const r = rings[i]; r.age += s * 0.8;
          if (r.age > 1) { rings.splice(i, 1); continue; }
          ctx.strokeStyle = `rgba(255,255,255,${(1 - r.age) * 0.6})`; ctx.lineWidth = 2;
          for (const lag of [0, 0.25]) if (r.age > lag) { ctx.beginPath(); ctx.arc(r.x, r.y, (r.age - lag) * r.big, 0, 7); ctx.stroke(); }
        }
        pads.forEach((p, i) => pad(p, i, now));
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(frame);
      }
      pond.addEventListener('pointerdown', (e) => {
        const box = pond.getBoundingClientRect(), x = e.clientX - box.left, y = e.clientY - box.top;
        rings.push({ x, y, age: 0, big: 90 });
        for (let i = 0; i < 5; i++) food.push({ x: x + (Math.random() - 0.5) * 70, y: y + (Math.random() - 0.5) * 70 });
        if (food.length > 40) food.splice(0, 5);
        pond.dataset.fed = Number(pond.dataset.fed ?? 0) + 1;
      });
      new ResizeObserver(resize).observe(pond);
      for (let i = 0; i < 200; i++) fish.forEach((f) => swim(f, 0.03, i * 30));
      requestAnimationFrame(frame);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/koi-pond/), see [more animated](../README.md) or [everything in the collection](../../README.md)
