# Spirograph

Two plastic gears draw endless flowers. Change the wheel, the pen hole or the ink and start again.

![Spirograph preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Quicksand.

**Make it yours:** The pattern closes itself after the right number of turns. The Save button gives you a PNG with no background.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Quicksand:wght@500;700&amp;display=swap">

<style>
  .spiro {
    display: grid;
    grid-template-columns: 540px 270px;
    gap: 48px;
    align-items: center;
    color: #20314f;

    & .spiro-paper { position: relative; aspect-ratio: 1; }
    & canvas, & svg { position: absolute; inset: 0; width: 100%; height: 100%; }
    & svg { overflow: visible; }
    & h2 { margin: 0 0 16px; font-size: 32px; line-height: 1.1; }
    & label { display: block; margin-bottom: 14px; font-size: 18px; }
    & input[type="range"] { display: block; width: 100%; height: 36px; margin: 0; accent-color: #20314f; cursor: pointer; }
    & fieldset { display: flex; gap: 12px; margin: 4px 0 24px; padding: 0; border: 0; }
    & fieldset label { width: 42px; height: 42px; margin: 0; border-radius: 50%; background: var(--ink); cursor: pointer; }
    & fieldset label:has(:checked) { box-shadow: 0 0 0 4px #fff, 0 0 0 7px var(--ink); }
    & fieldset label:has(:focus-visible) { outline: 3px solid #20314f; outline-offset: 9px; }
    & fieldset input { opacity: 0; }
    & button { height: 50px; margin-right: 6px; padding: 0 20px; border: 3px solid #20314f; border-radius: 99px; background: #fff; color: inherit; font: inherit; font-size: 17px; font-weight: 700; cursor: pointer; }
    & button:first-of-type { background: #20314f; color: #fff; }
    & button:focus-visible, & input[type="range"]:focus-visible { outline: 3px solid #f0427a; outline-offset: 3px; }
    @media (max-width: 900px) { grid-template-columns: min(330px, 88vw); gap: 14px; padding: 16px 0; }
  }
</style>

<div class="spiro">
  <div class="spiro-paper"><canvas></canvas><svg viewBox="-270 -270 540 540" aria-hidden="true"><path data-ring fill="#3bb6e8" fill-opacity=".28" stroke="#3bb6e8" stroke-width="2" fill-rule="evenodd" /><g data-gear><path fill="#f0427a" fill-opacity=".3" stroke="#f0427a" stroke-width="2" /><g data-holes fill="#fff" stroke="#f0427a" stroke-width="2"></g><circle data-pen r="7" /></g></svg></div>
  <div>
    <h2>Draw a flower</h2>
    <label>Wheel, <output data-out="teeth"></output> teeth<input type="range" name="teeth" min="24" max="80" value="50"></label>
    <label>Pen hole <output data-out="hole"></output><input type="range" name="hole" min="1" max="12" value="10"></label>
    <fieldset aria-label="Ink"></fieldset>
    <button data-clear>Clean paper</button><button data-save>Save</button>
  </div>
</div>
<script>
  {
    document.querySelectorAll('.spiro').forEach((toy) => {
      const canvas = toy.querySelector('canvas'), ctx = canvas.getContext('2d');
      const $ = (q) => toy.querySelector(q);
      const inks = ['#5b3cc4', '#e8432e', '#0a8f78', '#ff9d1e', '#20314f'];
      const ringTeeth = 105, ring = 232, pitch = ring / ringTeeth;
      let t = 0, from = null, ink = inks[0], frame = 0;
      const gcd = (a, b) => (b ? gcd(b, a % b) : a);

      // A gear outline: small bumps around a circle.
      const cog = (r, teeth) => `M${Array.from({ length: teeth * 4 }, (_, i) => { const a = (i / (teeth * 4)) * 2 * Math.PI, q = r + (i % 4 < 2 ? 3 : -3); return `${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }).join('L')}Z`;
      $('[data-ring]').setAttribute('d', `M-264 0a264 264 0 1 0 528 0 264 264 0 1 0-528 0Z${cog(ring, ringTeeth)}`);
      $('fieldset').innerHTML = inks.map((c, i) => `<label style="--ink:${c}"><input type="radio" name="ink" value="${c}" aria-label="Ink ${i + 1}" ${i ? '' : 'checked'}></label>`).join('');

      const teeth = () => Number($('[name="teeth"]').value), hole = () => Number($('[name="hole"]').value);
      const wheel = () => teeth() * pitch, reach = () => wheel() * (0.92 - (12 - hole()) * 0.065);
      function point(a) {
        const r = wheel(), d = reach(), turn = -a * (ring - r) / r;
        return { cx: Math.cos(a) * (ring - r), cy: Math.sin(a) * (ring - r), turn, x: Math.cos(a) * (ring - r) + Math.cos(turn) * d, y: Math.sin(a) * (ring - r) + Math.sin(turn) * d };
      }
      function place() {
        const p = point(t);
        $('[data-gear]').setAttribute('transform', `translate(${p.cx} ${p.cy}) rotate(${(p.turn * 180) / Math.PI})`);
        $('[data-pen]').setAttribute('cx', reach()); $('[data-pen]').setAttribute('fill', ink);
      }
      function setup() {
        $('[data-out="teeth"]').textContent = teeth(); $('[data-out="hole"]').textContent = hole();
        $('[data-gear] path').setAttribute('d', cog(wheel(), teeth()));
        $('[data-holes]').innerHTML = Array.from({ length: 12 }, (_, i) => { const d = wheel() * (0.92 - i * 0.065), a = i * 0.5; return `<circle r="3.500" cx="${Math.cos(a) * d}" cy="${Math.sin(a) * d}"/>`; }).join('');
        start();
      }
      function start() { t = 0; from = null; place(); if (!frame) { last = performance.now(); frame = requestAnimationFrame(draw); } }
      let last = 0;
      function draw(now) {
        // The curve meets its own start after this many laps.
        const end = (teeth() / gcd(ringTeeth, teeth())) * 2 * Math.PI;
        const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const until = calm ? end : Math.min(end, t + Math.min(50, now - last) * 0.0125);
        last = now;
        ctx.strokeStyle = ink; ctx.lineWidth = 1.7; ctx.lineJoin = 'round';
        ctx.beginPath();
        from ??= point(t);
        ctx.moveTo(from.x, from.y);
        while (t < until) { t = Math.min(until, t + 0.02); from = point(t); ctx.lineTo(from.x, from.y); }
        ctx.stroke();
        place();
        frame = t < end ? requestAnimationFrame(draw) : 0;
      }
      function clear() {
        const size = canvas.clientWidth * devicePixelRatio;
        canvas.width = canvas.height = size;
        ctx.setTransform(size / 540, 0, 0, size / 540, size / 2, size / 2);
      }
      toy.addEventListener('input', (e) => { if (e.target.name === 'ink') { ink = e.target.value; start(); } else setup(); });
      $('[data-clear]').addEventListener('click', () => { clear(); start(); });
      $('[data-save]').addEventListener('click', () => { const a = document.createElement('a'); a.href = canvas.toDataURL(); a.download = 'flower.png'; a.click(); });
      clear(); setup();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/spirograph/), see [more animated](../README.md) or [everything in the collection](../../README.md)
