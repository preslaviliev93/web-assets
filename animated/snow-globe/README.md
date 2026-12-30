# Snow globe

Grab the globe and shake it. The snow swirls up, hangs in the water and settles on the roofs again.

![Snow globe preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Mountains of Christmas.

**Make it yours:** The harder you shake, the more snow lifts. Swap the little town for your own drawing inside the glass.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mountains+of+Christmas:wght@700&amp;display=swap">

<style>
  .globe {
    position: relative;
    display: grid;
    place-items: center;
    height: 100vh;
    min-height: 500px;
    overflow: hidden;
    background: #c22a3c;
    color: #fff;
    font: 700 31px/1.2 "Mountains of Christmas", Georgia, serif;

    & .globe-ball { position: relative; width: 400px; max-width: 88vw; margin: 0; padding: 0; border: 0; background: none; cursor: grab; touch-action: none; user-select: none; } & .globe-ball:active { cursor: grabbing; } & .globe-ball:focus-visible { outline: 4px dashed #ffe9b0; outline-offset: 10px; border-radius: 40px; }
    & svg { display: block; width: 100%; overflow: visible; } & canvas { position: absolute; left: 5%; top: 1.600%; width: 90%; aspect-ratio: 1; border-radius: 50%; }
    & .globe-shine { position: absolute; left: 5%; top: 1.600%; width: 90%; aspect-ratio: 1; border-radius: 50%; background: radial-gradient(circle at 30% 24%, #ffffffb0 0 5%, #fff0 13%), radial-gradient(circle at 50% 50%, #fff0 62%, #ffffff66 100%); pointer-events: none; }
    & p { position: absolute; left: 0; right: 0; bottom: 22px; margin: 0; text-align: center; }
  }
</style>

<section class="globe">
  <button type="button" class="globe-ball" aria-label="Snow globe. Press to shake">
    <svg viewBox="0 0 400 460" aria-hidden="true"><circle cx="200" cy="187" r="180" fill="#2b5fb0" /><path d="M36 262a180 180 0 0 0 328 0q-60-30-164-30T36 262z" fill="#eef6ff" />
      <path d="M80 250q40-70 74-80 50 10 86 60 40-54 76-52 26 10 36 50v30z" fill="#4d82cc" /><path d="M36 262q80-34 164-32t164 32q-10 30-30 52H66q-22-24-30-52z" fill="#fff" />
      <path d="M150 262v-60l38-34 38 34v60z" fill="#f2b53c" /><path d="M140 208l48-44 48 44" fill="none" stroke="#fff" stroke-width="15" stroke-linejoin="round" /><path d="M178 262v-28h20v28z" fill="#8c2f1b" /><path d="M160 214h14v14h-14zM202 214h14v14h-14z" fill="#fff3b0" />
      <path d="M244 264v-44h46v44z" fill="#e2624a" /><path d="M238 224l29-24 29 24" fill="none" stroke="#fff" stroke-width="12" stroke-linejoin="round" /><path d="M258 234h16v16h-16z" fill="#fff3b0" /><path d="M96 266l24-34h-13l19-28h-11l17-30 17 30h-11l19 28h-13l24 34z" fill="#1c7a55" /><path d="M127 266h11v12h-11z" fill="#6b3f22" />
      <path d="M70 332h260l34 96q-164 40-328 0z" fill="#6b1b26" /><path d="M66 322h268v24q-134 26-268 0z" fill="#ffe9b0" /><path d="M118 388q82 18 164 0" stroke="#ffe9b0" stroke-width="5" fill="none" stroke-linecap="round" /></svg>
    <canvas width="720" height="720" aria-hidden="true"></canvas><span class="globe-shine"></span>
  </button><p>Go on, shake it</p>
</section>
<script>
  {
    document.querySelectorAll('.globe').forEach((stage) => {
      const ball = stage.querySelector('.globe-ball'), canvas = stage.querySelector('canvas'), ctx = canvas.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const C = 360, R = 348;
      // The snow lies on a curve that follows the ground.
      const ground = (x) => 508 + Math.cos((x - C) / R * 1.300) * -62 + 60 + Math.sin(x / 31) * 5;
      const flakes = Array.from({ length: 420 }, (_, i) => { const x = C + (i * 97 % 600) - 300; return { x, y: ground(x) + (i % 9) * 3, vx: 0, vy: 0, r: 2.300 + i % 4, w: i * .7 }; });
      let x = 0, y = 0, vx = 0, vy = 0, held = null, last = 0, swirl = 0, shake = 0;

      function step(now) {
        const dt = Math.min(.033, (now - last) / 1000 || .016), t = now / 1000, ox = x, oy = y;
        last = now;
        if (shake > 0) { shake -= dt; x = Math.sin(t * 34) * 38 * Math.min(1, shake * 2); y = Math.cos(t * 27) * 14 * Math.min(1, shake * 2); }
        else if (held) { x += (held.x - x) * .35; y += (held.y - y) * .35; }
        else { vx += (-x * 130 - vx * 11) * dt; vy += (-y * 130 - vy * 11) * dt; x += vx * dt; y += vy * dt; }
        const mx = (x - ox) / dt, my = (y - oy) / dt;
        if (held || shake > 0) { vx = mx; vy = my; }
        ball.style.transform = `translate(${x}px, ${y}px) rotate(${Math.max(-24, Math.min(24, x * .13))}deg)`;
        swirl += (Math.max(-9, Math.min(9, mx * .012)) - swirl) * dt * 2;
        ctx.clearRect(0, 0, 720, 720);
        ctx.fillStyle = '#fff';
        const push = Math.min(1, Math.hypot(mx, my) / 900);
        for (const f of flakes) {
          // Moving glass drags the water, and the water drags the snow.
          if (push > .12 && Math.random() < push * .5) { f.vx += (Math.random() - .5) * 900 * push - mx * .25; f.vy -= Math.random() * 760 * push; }
          const dx = f.x - C, dy = f.y - C, down = ground(f.x) + (f.w % 9) * 2;
          if (f.y < down || f.vy < 0) {
            f.vx += (-dy * swirl * .6 - f.vx * 1.300 + Math.sin(t * 1.500 + f.w) * 34) * dt;
            f.vy += (dx * swirl * .6 + 60 + f.w * 17 % 200 - f.vy * 1.300) * dt;
            f.x += f.vx * dt; f.y += f.vy * dt;
          } else { f.vx = 0; f.vy = 0; f.y = Math.min(f.y, down + 4); }
          const far = Math.hypot(f.x - C, f.y - C);
          if (far > R - 8) { const k = (R - 8) / far; f.x = C + (f.x - C) * k; f.y = C + (f.y - C) * k; f.vx *= -.3; f.vy *= -.3; }
          ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill();
        }
        requestAnimationFrame(step);
      }
      ball.addEventListener('pointerdown', (event) => {
        ball.setPointerCapture(event.pointerId);
        const from = { x: event.clientX - x, y: event.clientY - y };
        held = { x, y };
        ball.onpointermove = (e) => { held = { x: Math.max(-240, Math.min(240, e.clientX - from.x)), y: Math.max(-90, Math.min(90, e.clientY - from.y)) }; };
        ball.onlostpointercapture = () => { held = null; ball.onpointermove = null; };
      });
      // Keyboard, screen reader and simple clicks shake it too.
      ball.addEventListener('click', (event) => { if (event.detail === 0 || Math.abs(x) + Math.abs(y) < 12) shake = calm ? .3 : 1.100; });
      requestAnimationFrame(step);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/snow-globe/), see [more animated](../README.md) or [everything in the collection](../../README.md)
