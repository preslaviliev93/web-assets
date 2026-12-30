# Kaleidoscope

Drag to turn the tube. Loose beads tumble inside and the mirrors turn them into a star.

![Kaleidoscope preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Set `mirrors` to any even number. Beads are simple shapes, so swap in your own colours.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .kaleido { width: min(540px, 86vw, 88vh); aspect-ratio: 1; border-radius: 50%; overflow: hidden; cursor: grab; touch-action: none; box-shadow: 0 0 0 14px #c98b3c, 0 0 0 20px #7a4e1a; }
  .kaleido:active { cursor: grabbing; }
  .kaleido:focus-visible { outline: 4px solid #fff; outline-offset: 26px; }
  .kaleido canvas { display: block; width: 100%; height: 100%; }
</style>

<div class="kaleido" tabindex="0" role="slider" aria-label="Turn the kaleidoscope" aria-valuemin="0" aria-valuemax="360" aria-valuenow="0"><canvas></canvas></div>
<script>
  {
    document.querySelectorAll('.kaleido').forEach((tube) => {
      const canvas = tube.querySelector('canvas'), ctx = canvas.getContext('2d'), slice = document.createElement('canvas'), s = slice.getContext('2d');
      const mirrors = 12, wedge = (2 * Math.PI) / mirrors, size = 560, radius = size / 2;
      const colors = ['#ff3864', '#ffb700', '#00c2a8', '#3a86ff', '#ff7ac6', '#fff3d6', '#8338ec', '#fb5607'];
      const beads = Array.from({ length: 74 }, (_, i) => ({ x: ((i * 71) % 100) / 100 * radius, y: (((i * 37) % 100) / 100 - 0.5) * radius * 0.9, vx: 0, vy: 0, r: 13 + ((i * 7) % 6) * 6, spin: i, kind: i % 4, color: colors[i % colors.length] }));
      let turn = 0, speed = 0.004, held = null;

      canvas.width = canvas.height = size * Math.min(2, devicePixelRatio);
      slice.width = slice.height = canvas.width;
      const ratio = canvas.width / size;

      function tumble() {
        // Gravity turns with the tube, seen from inside the wedge.
        const gx = Math.sin(turn) * 0.07, gy = Math.cos(turn) * 0.07;
        beads.forEach((b, i) => {
          b.vx = (b.vx + gx) * 0.96; b.vy = (b.vy + gy) * 0.96;
          b.x += b.vx; b.y += b.vy; b.spin += (b.vx + b.vy) * 0.012;
          if (b.x < 0) { b.x = 0; b.vx *= -0.4; } if (b.x > radius) { b.x = radius; b.vx *= -0.4; }
          const wall = radius * 0.46; if (Math.abs(b.y) > wall) { b.y = Math.sign(b.y) * wall; b.vy *= -0.4; }
          for (let j = i + 1; j < beads.length; j++) {
            const o = beads[j], dx = o.x - b.x, dy = o.y - b.y, d = Math.hypot(dx, dy) || 1, over = (b.r + o.r) * 0.72 - d;
            if (over > 0) { const px = (dx / d) * over * 0.25, py = (dy / d) * over * 0.25; b.x -= px; b.y -= py; o.x += px; o.y += py; b.vx -= px * 0.2; b.vy -= py * 0.2; o.vx += px * 0.2; o.vy += py * 0.2; }
          }
        });
      }
      function drawBeads() {
        s.setTransform(ratio, 0, 0, ratio, 0, slice.height / 2);
        s.fillStyle = '#1b2a49'; s.fillRect(0, -radius, size, size);
        beads.forEach((b) => {
          s.save(); s.translate(b.x, b.y); s.rotate(b.spin); s.globalAlpha = 0.88; s.fillStyle = b.color; s.beginPath();
          if (b.kind === 0) s.arc(0, 0, b.r, 0, 7);
          if (b.kind === 1) { s.moveTo(0, -b.r); s.lineTo(b.r, b.r * 0.8); s.lineTo(-b.r, b.r * 0.8); s.closePath(); }
          if (b.kind === 2) s.rect(-b.r * 0.45, -b.r * 1.3, b.r * 0.9, b.r * 2.6);
          if (b.kind === 3) for (let i = 0; i < 10; i++) s.lineTo(Math.cos(i * 0.628) * b.r * (i % 2 ? 0.5 : 1.1), Math.sin(i * 0.628) * b.r * (i % 2 ? 0.5 : 1.1));
          s.fill(); s.globalAlpha = 0.35; s.fillStyle = '#fff'; s.beginPath(); s.arc(-b.r * 0.2, -b.r * 0.25, b.r * 0.3, 0, 7); s.fill(); s.restore();
        });
      }
      function reflect() {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.fillStyle = '#1b2a49'; ctx.fillRect(0, 0, canvas.width, canvas.height);
        const c = canvas.width / 2;
        for (let i = 0; i < mirrors; i++) {
          ctx.setTransform(1, 0, 0, 1, c, c);
          ctx.rotate(i * wedge + turn * 0.25);
          if (i % 2) ctx.scale(1, -1); // every other slice is a reflection
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, c * 1.05, -wedge / 2 - 0.004, wedge / 2 + 0.004); ctx.closePath();
          ctx.save(); ctx.clip(); ctx.drawImage(slice, 0, -slice.height / 2); ctx.restore();
        }
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        const shade = ctx.createRadialGradient(c, c, c * 0.6, c, c, c);
        shade.addColorStop(0, '#0000'); shade.addColorStop(1, '#0b0f1c99'); ctx.fillStyle = shade; ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      const angle = (e) => { const b = tube.getBoundingClientRect(); return Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2); };
      tube.addEventListener('pointerdown', (e) => { tube.setPointerCapture(e.pointerId); held = angle(e); });
      tube.addEventListener('pointermove', (e) => { if (held === null) return; const a = angle(e), d = Math.atan2(Math.sin(a - held), Math.cos(a - held)); speed = d * 0.6; turn += d; held = a; });
      ['pointerup', 'pointercancel'].forEach((type) => tube.addEventListener(type, () => { held = null; }));
      tube.addEventListener('keydown', (e) => { const k = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (k) { e.preventDefault(); speed += k * 0.05; turn += k * 0.1; } });

      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      function frame() {
        if (held === null) { speed += ((calm ? 0 : 0.004) - speed) * 0.03; turn += speed; }
        tumble(); drawBeads(); reflect();
        tube.setAttribute('aria-valuenow', Math.round((((turn * 180) / Math.PI) % 360 + 360) % 360));
        requestAnimationFrame(frame);
      }
      for (let i = 0; i < 120; i++) tumble();
      requestAnimationFrame(frame);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/kaleidoscope/), see [more animated](../README.md) or [everything in the collection](../../README.md)
