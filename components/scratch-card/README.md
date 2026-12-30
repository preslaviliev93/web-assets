# Scratch card

Rub the silver off to see what is underneath. When enough is gone the rest falls away by itself.

![Scratch card preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Titan One, Nunito.

**Make it yours:** Put the prize in the HTML and the foil draws itself on top. There is a button for people who cannot scratch.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Titan+One&amp;family=Nunito:wght@600;800&amp;display=swap">

<style>
  .scratch {
    width: min(440px, 92vw);
    padding: 22px;
    box-sizing: border-box;
    border-radius: 24px;
    background: #ffd92e;
    color: #3a1059;
    text-align: center;
    font: 600 17px/1.4 Nunito, "Trebuchet MS", sans-serif;
    rotate: -2deg;

    & h2 { margin: 0 0 14px; font: 37px/1.05 "Titan One", "Arial Black", sans-serif; }
    & .scratch-area { position: relative; height: 190px; overflow: hidden; border-radius: 14px; background: #fff; }
    & .scratch-prize { display: flex; align-items: center; justify-content: center; gap: 18px; height: 100%; font: 31px/1.05 "Titan One", "Arial Black", sans-serif; text-align: left; } & .scratch-prize svg { width: 122px; } & .scratch-area:not(.is-done) .scratch-prize { user-select: none; }
    & canvas { position: absolute; inset: 0; width: 100%; height: 100%; touch-action: none; cursor: grab; transition: opacity .5s; } & canvas:active { cursor: grabbing; } & .is-done canvas { opacity: 0; pointer-events: none; }
    & .is-done .scratch-prize { animation: scratch-pop .5s cubic-bezier(.3, 1.700, .5, 1); }
    & footer { display: flex; justify-content: space-between; align-items: center; margin-top: 14px; min-height: 44px; text-align: left; } & button { padding: 9px 16px; border: 0; border-radius: 30px; background: #3a1059; color: #fff; font: inherit; font-weight: 800; cursor: pointer; } & button:hover { background: #5d2389; } & button:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
  }
  @keyframes scratch-pop { 40% { transform: scale(1.12); } }
  @media (prefers-reduced-motion: reduce) { .scratch * { animation: none !important; transition: none !important; } }
</style>

<section class="scratch">
  <h2>Three doughnuts wins</h2>
  <div class="scratch-area"><div class="scratch-prize" aria-hidden="true"><svg viewBox="0 0 122 110"><g id="scratch-d"><circle cx="34" cy="36" r="30" fill="#e39a49" /><path d="M6 34a28 28 0 0 1 56 0q-6 9-13 3-7 9-14 2-8 8-15 0-9 5-14-5z" fill="#ff6fa8" /><circle cx="34" cy="36" r="10" fill="#fff" /><path d="M18 24l5 3M44 18l-3 5M52 30l-6 1M26 14l2 5" stroke="#fff" stroke-width="4" stroke-linecap="round" /></g><use href="#scratch-d" x="53" y="4" /><use href="#scratch-d" x="26" y="40" /></svg><span>You won<br>breakfast</span></div><canvas aria-hidden="true"></canvas></div>
  <footer><span aria-live="polite">Rub here with a coin, or a finger</span><button type="button">Just show me</button></footer>
</section>
<script>
  {
    document.querySelectorAll('.scratch').forEach((card) => {
      const enough = .52, area = card.querySelector('.scratch-area'), canvas = card.querySelector('canvas'), ctx = canvas.getContext('2d', { willReadFrequently: true }), button = card.querySelector('button'), say = card.querySelector('footer span');
      let from = null, dust = 0;

      function foil() {
        const w = canvas.width = area.clientWidth, h = canvas.height = area.clientHeight, shine = ctx.createLinearGradient(0, 0, w, h);
        [['#b9c0cc', 0], ['#eef1f6', .3], ['#a7afbd', .5], ['#e6eaf1', .72], ['#b1b8c5', 1]].forEach(([c, at]) => shine.addColorStop(at, c));
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = shine;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#8d95a5';
        ctx.font = '24px "Titan One", sans-serif';
        ctx.textAlign = 'center';
        for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) { ctx.save(); ctx.translate(x * 92 + (y % 2) * 46, y * 42 + 18); ctx.rotate(-.2); ctx.fillText('scratch', 0, 0); ctx.restore(); }
        area.classList.remove('is-done');
        button.textContent = 'Just show me';
        say.textContent = 'Rub here with a coin, or a finger';
      }
      function gone() { // look at every 16th pixel, which is plenty
        const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let clear = 0, all = 0;
        for (let i = 3; i < data.length; i += 64) { all++; if (data[i] < 40) clear++; }
        return clear / all;
      }
      function done() {
        area.classList.add('is-done');
        area.firstElementChild.removeAttribute('aria-hidden');
        say.textContent = 'Three doughnuts. You won breakfast';
        button.textContent = 'New card';
      }
      function rub(to) {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.lineCap = 'round';
        // A few thin strokes side by side leave ragged edges, like a real coin.
        for (let i = -3; i <= 3; i++) {
          ctx.lineWidth = 7 + Math.random() * 6;
          ctx.beginPath();
          ctx.moveTo(from.x + i * 2.500, from.y + i * 6 + Math.random() * 3);
          ctx.lineTo(to.x + i * 2.500, to.y + i * 6 + Math.random() * 3);
          ctx.stroke();
        }
        from = to;
        if (++dust % 6 === 0 && gone() > enough) done();
      }
      const spot = (e) => { const box = canvas.getBoundingClientRect(); return { x: (e.clientX - box.left) / box.width * canvas.width, y: (e.clientY - box.top) / box.height * canvas.height }; };
      canvas.addEventListener('pointerdown', (event) => { canvas.setPointerCapture(event.pointerId); from = spot(event); rub(from); });
      canvas.addEventListener('pointermove', (event) => { if (canvas.hasPointerCapture(event.pointerId)) for (const e of event.getCoalescedEvents?.() ?? [event]) rub(spot(e)); });
      button.addEventListener('click', () => (area.classList.contains('is-done') ? foil() : done()));
      (document.fonts?.load('24px "Titan One"') ?? Promise.resolve()).then(foil, foil);
      foil();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/components/scratch-card/), see [more components](../README.md) or [everything in the collection](../../README.md)
