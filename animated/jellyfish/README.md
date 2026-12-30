# Jellyfish

A slow drift of glowing jellyfish. They push away from your pointer and trail their arms behind them.

![Jellyfish preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Every jelly has a hue, a size and a pulse. Add more to the `jellies` list to fill the sea.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .jellies { display: block; width: 100%; height: 100vh; min-height: 420px; background: linear-gradient(#0d5a8f, #0a2f6e 48%, #160f4a); }
</style>

<canvas class="jellies" role="img" aria-label="Glowing jellyfish drifting in deep water"></canvas>
<script>
  {
    document.querySelectorAll('.jellies').forEach((canvas) => {
      const ctx = canvas.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let wide, high, pointer = null, last = 0;
      const jellies = [[.2, .62, 62, 325], [.5, .4, 92, 190], [.78, .6, 70, 28], [.34, .22, 34, 280], [.9, .24, 38, 165], [.63, .84, 40, 340], [.08, .24, 28, 50]].map(([x, y, r, hue], i) => ({ x, y, r, hue, phase: i * 1.300, vx: 0, vy: 0, turn: 0, arms: Array.from({ length: 7 }, () => Array.from({ length: 15 }, () => null)) }));
      const specks = Array.from({ length: 80 }, (_, i) => ({ x: i * .618 % 1, y: i * .381 % 1, r: .6 + i % 4 * .5 }));

      function size() {
        const dpr = Math.min(2, devicePixelRatio), w = canvas.clientWidth, h = canvas.clientHeight;
        canvas.width = w * dpr; canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        for (const j of jellies) { j.x = wide ? j.x / wide * w : j.x * w; j.y = high ? j.y / high * h : j.y * h; for (const arm of j.arms) arm.fill(null); }
        wide = w; high = h;
      }
      function jelly(j, t, dt) {
        // Squeeze quickly, open slowly. The squeeze is what moves it.
        const beat = (t * .42 + j.phase) % 1, squeeze = beat < .25 ? Math.sin(beat / .25 * Math.PI / 2) : Math.cos((beat - .25) / .75 * Math.PI / 2);
        if (beat < .25) { j.vx += Math.sin(j.turn) * 74 * dt; j.vy -= Math.cos(j.turn) * 74 * dt; }
        j.vy += 6.500 * dt;
        if (pointer) { const dx = j.x - pointer.x, dy = j.y - pointer.y, far = Math.hypot(dx, dy) || 1; if (far < 190) { const f = (190 - far) * 2.400 * dt; j.vx += dx / far * f; j.vy += dy / far * f; } }
        j.vx *= 1 - .75 * dt; j.vy *= 1 - .75 * dt;
        j.x += j.vx * dt; j.y += j.vy * dt;
        j.turn += (Math.max(-.6, Math.min(.6, j.vx * .02 + Math.sin(t * .2 + j.phase) * .3)) - j.turn) * dt;
        const pad = j.r * 3.500;
        if (j.y < -pad) { j.y = high + pad * .6; j.arms.forEach((a) => a.fill(null)); }
        if (j.x < -pad) { j.x = wide + pad * .6; j.arms.forEach((a) => a.fill(null)); }
        if (j.x > wide + pad) { j.x = -pad * .6; j.arms.forEach((a) => a.fill(null)); }
        const w = j.r * (1.050 - squeeze * .26), h = j.r * (.86 + squeeze * .24), c = Math.cos(j.turn), s = Math.sin(j.turn), spot = (x, y) => [j.x + x * c - y * s, j.y + x * s + y * c];
        ctx.lineCap = 'round';
        j.arms.forEach((arm, k) => {
          const inner = k % 2, reach = j.r * (inner ? .19 : .3), [ax, ay] = spot((k - 3) / 3 * w * .78, h * .18);
          arm[0] = [ax, ay];
          for (let i = 1; i < arm.length; i++) {
            const prev = arm[i - 1], sway = Math.sin(t * 1.400 - i * .5 + k + j.phase) * 13 * dt;
            arm[i] ??= [prev[0], prev[1] + reach];
            arm[i][0] += sway; arm[i][1] += 17 * dt;
            const dx = arm[i][0] - prev[0], dy = arm[i][1] - prev[1], far = Math.hypot(dx, dy) || 1;
            arm[i][0] = prev[0] + dx / far * reach; arm[i][1] = prev[1] + dy / far * reach;
          }
          ctx.strokeStyle = `hsla(${j.hue + (inner ? 24 : 0)} 100% ${inner ? 82 : 72}% / ${inner ? .55 : .42})`;
          for (let i = 1; i < arm.length; i++) { ctx.lineWidth = (inner ? j.r * .13 : j.r * .045) * (1 - i / arm.length) + .7; ctx.beginPath(); ctx.moveTo(...arm[i - 1]); ctx.lineTo(...arm[i]); ctx.stroke(); }
        });
        ctx.save();
        ctx.translate(j.x, j.y); ctx.rotate(j.turn);
        const halo = ctx.createRadialGradient(0, 0, j.r * .3, 0, 0, j.r * 2.200);
        halo.addColorStop(0, `hsla(${j.hue} 100% 65% / .3)`); halo.addColorStop(1, `hsla(${j.hue} 100% 60% / 0)`);
        ctx.fillStyle = halo; ctx.fillRect(-j.r * 2.200, -j.r * 2.200, j.r * 4.400, j.r * 4.400);
        const bell = ctx.createRadialGradient(0, -h * .2, 2, 0, -h * .2, j.r * 1.150);
        bell.addColorStop(0, `hsla(${j.hue + 20} 100% 90% / .75)`); bell.addColorStop(.6, `hsla(${j.hue} 95% 68% / .6)`); bell.addColorStop(1, `hsla(${j.hue - 14} 95% 76% / .92)`);
        ctx.fillStyle = bell;
        ctx.beginPath(); ctx.moveTo(-w, h * .2); ctx.bezierCurveTo(-w * 1.050, -h * 1.250, w * 1.050, -h * 1.250, w, h * .2);
        for (let i = 6; i > 0; i--) { const x1 = -w + (i - 1) / 6 * w * 2, x2 = -w + i / 6 * w * 2; ctx.quadraticCurveTo((x1 + x2) / 2, h * (.04 + (i % 2) * .05), x1, h * .2); }
        ctx.fill();
        ctx.strokeStyle = `hsla(${j.hue + 30} 100% 92% / .5)`; ctx.lineWidth = j.r * .035;
        for (const k of [-.55, -.2, .2, .55]) { ctx.beginPath(); ctx.moveTo(k * w * .3, -h * .72); ctx.quadraticCurveTo(k * w * 1.200, -h * .4, k * w * 1.250, h * .02); ctx.stroke(); }
        ctx.restore();
      }
      function step(now) {
        const dt = Math.min(.05, (now - last) / 1000 || .016), t = now / 1000 + 4;
        last = now;
        ctx.clearRect(0, 0, wide, high);
        ctx.fillStyle = '#bfe6ff66';
        for (const s of specks) { ctx.beginPath(); ctx.arc((s.x * wide + Math.sin(t * .3 + s.y * 9) * 12), (s.y * high + t * 5 * s.r) % high, s.r, 0, 7); ctx.fill(); }
        [...jellies].sort((a, b) => a.r - b.r).forEach((j) => jelly(j, t, dt));
        if (!calm) requestAnimationFrame(step);
      }
      canvas.addEventListener('pointermove', (event) => { const box = canvas.getBoundingClientRect(); pointer = { x: event.clientX - box.left, y: event.clientY - box.top }; });
      canvas.addEventListener('pointerleave', () => { pointer = null; });
      new ResizeObserver(size).observe(canvas);
      size();
      requestAnimationFrame(step);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/jellyfish/), see [more animated](../README.md) or [everything in the collection](../../README.md)
