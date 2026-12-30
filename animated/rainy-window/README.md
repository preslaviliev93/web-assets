# Rainy window

Drops gather and run down a foggy window at night. Wipe the glass with your pointer to see out.

![Rainy window preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** The view behind the glass is drawn with code. Use a photo instead by drawing it in `paintView()`.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .rain { position: relative; overflow: hidden; background: #101a33; cursor: grab; touch-action: none; }
  .rain canvas { display: block; width: 100%; height: 100%; }
</style>

<div class="rain"><canvas role="img" aria-label="A rainy city seen through a foggy window"></canvas></div>
<script>
  {
    document.querySelectorAll('.rain').forEach((pane) => {
      const canvas = pane.querySelector('canvas'), ctx = canvas.getContext('2d');
      const layer = () => document.createElement('canvas');
      const view = layer(), blurred = layer(), fog = layer(), mist = fog.getContext('2d');
      let w, h, drops = [], wipe = null;
      const random = (a, b) => a + Math.random() * (b - a);

      function paintView() {
        const c = view.getContext('2d');
        view.width = w; view.height = h;
        const sky = c.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, '#131c44'); sky.addColorStop(0.7, '#5a3f78'); sky.addColorStop(1, '#c96a62');
        c.fillStyle = sky; c.fillRect(0, 0, w, h);
        c.fillStyle = '#ffeec2'; c.beginPath(); c.arc(w * 0.78, h * 0.2, 34, 0, 7); c.fill();
        [['#2b2d5c', 0.42, 74], ['#191c3f', 0.62, 98]].forEach(([color, top, wide], row) => {
          for (let x = -20, i = 0; x < w; i++) {
            const bw = wide * (0.7 + ((i * 37 + row * 11) % 10) / 14), bt = h * (top + (((i * 53 + row * 7) % 10) / 10 - 0.5) * 0.24);
            c.fillStyle = color; c.fillRect(x, bt, bw + 1, h - bt);
            for (let wy = bt + 14, r = 0; wy < h - 40; wy += 24, r++) for (let wx = x + 10, q = 0; wx < x + bw - 14; wx += 19, q++) if ((i * 3 + r * 7 + q * 5 + row) % 5 < 2) { c.fillStyle = ['#ffd166', '#ff9f5a', '#ffe9b0', '#8fd3ff'][(i + r + q) % 4]; c.fillRect(wx, wy, 10, 15); }
            x += bw + 5;
          }
        });
      }
      function resize() {
        w = pane.clientWidth; h = pane.clientHeight;
        const ratio = Math.min(2, devicePixelRatio);
        canvas.width = w * ratio; canvas.height = h * ratio;
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        paintView();
        blurred.width = fog.width = w; blurred.height = fog.height = h;
        const b = blurred.getContext('2d');
        b.filter = 'blur(11px) brightness(1.25)'; b.drawImage(view, -20, -20, w + 40, h + 40);
        b.filter = 'none'; b.fillStyle = '#c9d8ec38'; b.fillRect(0, 0, w, h);
        mist.drawImage(blurred, 0, 0);
        drops = Array.from({ length: Math.round((w * h) / 3400) }, () => ({ x: random(0, w), y: random(0, h), r: random(1.5, 6), speed: 0 }));
      }
      function clean(x, y, r, soft) {
        mist.globalCompositeOperation = 'destination-out';
        mist.fillStyle = '#000';
        if (soft) { // a finger leaves a soft edge
          const brush = mist.createRadialGradient(x, y, r * 0.45, x, y, r);
          brush.addColorStop(0, '#0009'); brush.addColorStop(1, '#0000');
          mist.fillStyle = brush;
        }
        mist.beginPath(); mist.arc(x, y, r, 0, 7); mist.fill();
        mist.globalCompositeOperation = 'source-over';
      }

      function rain(s) {
        if (Math.random() < s * 34) drops.push({ x: random(0, w), y: random(0, h * 0.9), r: random(2, 5.500), speed: 0 });
        // Fog slowly creeps back over the clear parts.
        mist.globalAlpha = 0.006; mist.drawImage(blurred, 0, 0); mist.globalAlpha = 1;
        drops.forEach((d) => {
          if (d.r > 7.2 || d.speed) { // heavy enough to run
            d.speed += ((d.r - 4) * 42 - d.speed) * s * 2;
            d.y += Math.max(0, d.speed * s * (0.4 + Math.abs(Math.sin(d.y / 27 + d.x)) * 1.2));
            d.x += Math.sin(d.y / 21 + d.x) * 0.25;
            d.r -= s * 0.7;
            clean(d.x, d.y, d.r * 0.8);
            if (Math.random() < s * 7) drops.push({ x: d.x + random(-1, 1), y: d.y - d.r * 2, r: random(1, 2.2), speed: 0 });
            if (d.r < 4.4) d.speed = 0;
          } else d.r += s * 0.05;
        });
        // Running drops swallow the ones they touch.
        const runners = drops.filter((d) => d.speed);
        runners.forEach((a) => drops.forEach((b) => { if (a !== b && !b.gone && !a.gone && b.r <= a.r && Math.abs(a.x - b.x) < a.r + b.r && Math.abs(a.y - b.y) < a.r + b.r) { a.r = Math.min(10, Math.cbrt(a.r ** 3 + b.r ** 3)); b.gone = true; } }));
        drops = drops.filter((d) => !d.gone && d.y < h + 20).slice(-900);
      }
      function draw() {
        ctx.drawImage(view, 0, 0, w, h);
        ctx.drawImage(fog, 0, 0, w, h);
        drops.forEach((d) => {
          // A drop is a tiny lens, so it shows the view upside down.
          const tall = d.speed ? 1.35 : 1.06, r = d.r;
          ctx.save();
          ctx.beginPath(); ctx.ellipse(d.x, d.y, r, r * tall, 0, 0, 7);
          if (r > 3) {
            ctx.clip(); ctx.translate(d.x, d.y); ctx.scale(1, -1);
            ctx.drawImage(view, Math.max(0, Math.min(w - 120, d.x - 60)), Math.max(0, Math.min(h - 150, d.y - 75)), 120, 150, -r, -r * tall, r * 2, r * tall * 2);
            ctx.fillStyle = '#ffffff1f'; ctx.fillRect(-r, -r * 2, r * 2, r * 4);
            ctx.restore(); ctx.save(); ctx.strokeStyle = '#0a102a66'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(d.x, d.y, r, r * tall, 0, 0, 7); ctx.stroke();
            ctx.fillStyle = '#ffffffd9'; ctx.beginPath(); ctx.arc(d.x - r * 0.35, d.y - r * 0.45, r * 0.2, 0, 7); ctx.fill();
          } else { ctx.fillStyle = '#dfeaff80'; ctx.fill(); }
          ctx.restore();
        });
      }
      let last = performance.now();
      function frame(now) { rain(Math.min(0.05, (now - last) / 1000)); last = now; draw(); requestAnimationFrame(frame); }

      pane.addEventListener('pointermove', (e) => {
        const box = pane.getBoundingClientRect(), x = e.clientX - box.left, y = e.clientY - box.top;
        if (e.pointerType === 'mouse' && !e.buttons && !pane.matches(':hover')) return;
        if (wipe) { const [px, py] = wipe, n = Math.ceil(Math.hypot(x - px, y - py) / 8); for (let i = 0; i <= n; i++) clean(px + ((x - px) * i) / n, py + ((y - py) * i) / n, 46, true); }
        // The wiped water collects along the lower edge.
        drops = drops.filter((d) => Math.hypot(d.x - x, d.y - y) > 34);
        if (Math.random() < 0.25) drops.push({ x: x + random(-18, 18), y: y + 36, r: random(4, 8), speed: 0 });
        wipe = [x, y];
        pane.dataset.wiped = 'true';
      });
      ['pointerleave', 'pointerup'].forEach((type) => pane.addEventListener(type, () => { wipe = null; }));
      new ResizeObserver(() => { if (w !== pane.clientWidth || h !== pane.clientHeight) resize(); }).observe(pane);
      resize();
      for (let i = 0; i < 90; i++) rain(0.05);
      draw();
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(frame);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/rainy-window/), see [more animated](../README.md) or [everything in the collection](../../README.md)
