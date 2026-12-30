# Zen garden

Rake patterns in the sand with your pointer. The rings bend around the stones and one button smooths it all away.

![Zen garden preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Yuji Syuku.

**Make it yours:** The furrows are drawn as soft light and dark lines on a canvas, so you can rake for as long as you like.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Yuji+Syuku&amp;display=swap">

<style>
  .sand {
    position: relative;
    height: 100vh;
    min-height: 420px;
    overflow: hidden;
    background: #efdcb4;
    color: #4a3b2a;
    font: 400 22px/1.2 "Yuji Syuku", Georgia, serif;

    & canvas { position: absolute; inset: 0; width: 100%; height: 100%; touch-action: none; cursor: none; }
    & .sand-stones, & .sand-rake { position: absolute; overflow: visible; pointer-events: none; } & .sand-stones { inset: 0; width: 100%; height: 100%; } & .sand-rake { left: 0; top: 0; width: 120px; height: 220px; margin: -12px 0 0 -60px; transform-origin: 60px 12px; opacity: 0; }
    & button { position: absolute; right: 24px; bottom: 22px; padding: 12px 22px; border: 0; background: #b23a2a; color: #fff; font: inherit; cursor: pointer; } & button:hover { background: #8f2a1d; } & button:focus-visible { outline: 3px solid #4a3b2a; outline-offset: 3px; }
  }
</style>

<section class="sand"><canvas aria-label="Sand garden. Drag to rake" role="img"></canvas><svg class="sand-stones" aria-hidden="true"><g><path d="M222 262q-8-62 46-74 62-12 82 34 16 48-30 60-84 14-98-20z" fill="#5d6a72" /><path d="M232 238q8-40 44-42 34-2 50 16-46-6-94 26z" fill="#87959d" /><path d="M330 284q-4-26 24-28 28 0 26 24-6 18-28 16-20-2-22-12z" fill="#4c575e" /><path d="M206 282q-26-4-34 10 6 16 40 12 14-14-6-22z" fill="#7eab57" /></g><g><path d="M640 408q-4-50 44-54 54 0 58 44-4 36-50 38-46 2-52-28z" fill="#6b625c" /><path d="M652 388q10-26 40-26 22 2 34 16-40-8-74 10z" fill="#978c84" /><path d="M730 430q30-10 44 8 18 0 14 14-22 14-56 2-16-14-2-24z" fill="#6f9a4c" /></g></svg><svg class="sand-rake" viewBox="0 0 120 220" aria-hidden="true"><path d="M60 26v190" stroke="#9c6a35" stroke-width="9" stroke-linecap="round" /><path d="M8 14h104v13H8z" fill="#7d5226" /><path d="M14 14V2M32 14V2M51 14V2M69 14V2M88 14V2M106 14V2" stroke="#5b3a18" stroke-width="6" stroke-linecap="round" /></svg><button type="button">Smooth it over</button></section>
<script>
  {
    document.querySelectorAll('.sand').forEach((garden) => {
      const canvas = garden.querySelector('canvas'), ctx = canvas.getContext('2d'), rake = garden.querySelector('.sand-rake'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const art = [[288, 238, 74], [692, 394, 60]], rocks = garden.querySelectorAll('.sand-stones g'), teeth = [-46, -28, -9, 9, 28, 46], before = document.createElement('canvas');
      let wide, high, scale, stones = [], from = null, way = 0, line = [], due = false;

      function grain() {
        ctx.fillStyle = '#efdcb4';
        ctx.fillRect(0, 0, wide, high);
        for (let i = 0; i < wide * high / 90; i++) { ctx.fillStyle = i % 2 ? '#fff6dc80' : '#cdb48260'; ctx.fillRect(Math.random() * wide, Math.random() * high, 1.500, 1.500); }
      }
      function furrow(path, width = 9) { // a dark side, a light side and a floor make a groove
        ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        for (const [c, dx, dy, w] of [['#c4a670', 1.200, 1.600, width], ['#fff7df', -1.400, -1.700, width * .8], ['#e2ca98', 0, 0, width * .62]]) { ctx.save(); ctx.translate(dx, dy); ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); path(); ctx.stroke(); ctx.restore(); }
      }
      function lay() { // straight lines first, then rings around each stone
        grain();
        for (let y = 10; y < high; y += 18) furrow(() => { ctx.moveTo(-10, y); ctx.lineTo(wide + 10, y); }, 8);
        for (const [x, y, r] of stones) {
          const px = x, py = y;
          ctx.fillStyle = '#efdcb4'; ctx.beginPath(); ctx.ellipse(px, py, (r + 88) * scale, (r + 66) * scale, 0, 0, 7); ctx.fill();
          for (let k = 0; k < 5; k++) furrow(() => ctx.ellipse(px, py, (r + 14 + k * 17) * scale, (r - 6 + k * 17) * scale, 0, 0, 7), 8);
        }
      }
      function size() {
        const dpr = Math.min(2, devicePixelRatio);
        wide = garden.clientWidth; high = garden.clientHeight;
        canvas.width = wide * dpr; canvas.height = high * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const tall = high > wide;
        scale = tall ? Math.min(1, wide / 560) : Math.max(wide / 960, high / 600);
        stones = art.map(([x, y, r], i) => [tall ? wide * (i ? .64 : .36) : wide / 2 + (x - 480) * scale, tall ? high * (i ? .66 : .3) : high / 2 + (y - 300) * scale, r]);
        rocks.forEach((g, i) => g.setAttribute('transform', `translate(${stones[i][0]} ${stones[i][1]}) scale(${scale}) translate(${-art[i][0]} ${-art[i][1]})`));
        lay();
      }
      function hold(p) { // the rake cannot pass through a stone, so it slides around it
        for (const [x, y, r] of stones) { const dx = p.x - x, dy = p.y - y, far = Math.hypot(dx, dy) || 1, min = (r + 50) * scale; if (far < min) { p.x += dx / far * (min - far); p.y += dy / far * (min - far); } }
        return p;
      }
      function pull(to) {
        const dx = to.x - from.x, dy = to.y - from.y, far = Math.hypot(dx, dy);
        if (far < (line.length < 2 ? 14 : 3)) return;
        let turn = Math.atan2(dy, dx) - way;
        turn -= Math.round(turn / (Math.PI * 2)) * Math.PI * 2;
        way += turn * (line.length < 2 ? 1 : Math.min(1, far / 26));
        line.push({ ...to, way });
        from = to;
        if (!due) { due = true; requestAnimationFrame(comb); }
        if (line.length > 160) { comb(); begin(line.at(-1)); } // keep long strokes quick
      }
      function begin(p) { // remember the sand as it was before this stroke
        before.width = canvas.width; before.height = canvas.height;
        before.getContext('2d').drawImage(canvas, 0, 0);
        line = [{ ...p, way }];
      }
      function comb() {
        due = false;
        if (line.length < 2) return;
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(before, 0, 0); ctx.restore();
        line[0].way = line[1].way;
        // Clear the old pattern under the rake, then draw one groove for each tooth.
        ctx.strokeStyle = '#efdcb4'; ctx.lineCap = 'butt'; ctx.lineJoin = 'round'; ctx.lineWidth = 112;
        ctx.beginPath(); line.forEach((p) => ctx.lineTo(p.x, p.y)); ctx.stroke();
        for (const t of teeth) furrow(() => line.forEach((p) => ctx.lineTo(p.x - Math.sin(p.way) * t, p.y + Math.cos(p.way) * t)));
      }
      const spot = (e) => { const box = canvas.getBoundingClientRect(); return hold({ x: e.clientX - box.left, y: e.clientY - box.top }); };
      function show(p) { rake.style.opacity = 1; rake.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${way * 57.296 - 90}deg)`; }
      canvas.addEventListener('pointerdown', (event) => { canvas.setPointerCapture(event.pointerId); from = spot(event); begin(from); });
      canvas.addEventListener('pointermove', (event) => {
        if (from) for (const e of event.getCoalescedEvents?.() ?? [event]) pull(spot(e));
        show(from ?? spot(event));
      });
      canvas.addEventListener('lostpointercapture', () => { from = null; });
      canvas.addEventListener('pointerleave', () => { if (!from) rake.style.opacity = 0; });
      garden.querySelector('button').addEventListener('click', () => {
        if (calm) return lay();
        // A clean copy is wiped across the old sand from left to right.
        const old = document.createElement('canvas');
        old.width = canvas.width; old.height = canvas.height;
        old.getContext('2d').drawImage(canvas, 0, 0);
        lay();
        const clean = document.createElement('canvas');
        clean.width = canvas.width; clean.height = canvas.height;
        clean.getContext('2d').drawImage(canvas, 0, 0);
        const start = performance.now();
        requestAnimationFrame(function wipe(now) {
          const t = Math.max(0, Math.min(1, (now - start) / 900)), x = Math.round(canvas.width * t);
          ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.drawImage(old, 0, 0);
          if (x) ctx.drawImage(clean, 0, 0, x, canvas.height, 0, 0, x, canvas.height);
          ctx.restore();
          if (t < 1) requestAnimationFrame(wipe);
        });
      });
      size();
      addEventListener('resize', size);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/zen-garden/), see [more animated](../README.md) or [everything in the collection](../../README.md)
