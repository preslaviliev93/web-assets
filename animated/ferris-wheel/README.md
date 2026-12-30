# Ferris wheel

A fairground wheel at dusk with a face in every cabin. Drag it round, let it spin, or press the button for the lights.

![Ferris wheel preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Cabins always hang straight down because each one turns back by the angle of the wheel. Change `cabins` for a bigger ride.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .ferris {
    position: relative;
    height: 100vh;
    min-height: 460px;
    overflow: hidden;
    background: linear-gradient(#5a3fa8, #e0598b 60%, #ffb35c 84%);

    & svg { display: block; width: 100%; height: 100%; } & [data-wheel] { cursor: grab; touch-action: none; outline: none; } & [data-wheel]:active { cursor: grabbing; } & [data-wheel]:focus-visible [data-rim] { stroke: #ffe45c; }
    & .ferris-bulb { fill: #ffd9a0; opacity: .55; } &.is-lit .ferris-bulb { opacity: 1; animation: ferris-blink .9s steps(2, jump-none) infinite; animation-delay: calc(var(--i) * -.3s); }
    & button { position: absolute; right: 26px; bottom: 26px; width: 62px; height: 62px; padding: 0; border: 0; border-radius: 50%; background: #ffe45c; cursor: pointer; } & button svg { width: 30px; height: 30px; margin: auto; } & button:focus-visible { outline: 4px solid #fff; outline-offset: 3px; }
  }
  @keyframes ferris-blink { from { fill: #fff; } to { fill: #ffd23f; } }
  @media (prefers-reduced-motion: reduce) { .ferris .ferris-bulb { animation: none !important; } }
</style>

<section class="ferris"><svg viewBox="0 0 960 600" preserveAspectRatio="xMidYMax slice"><g data-sky fill="#fff"></g><path d="M0 520q120-40 250-12t260-14 250 10 200-10v106H0z" fill="#3c2168" /><g fill="#2b174f"><path d="M70 560v-60l46-34 46 34v60zM810 560v-70l40-30 40 30v70z" /></g><path d="M60 502l56-42 56 42z" fill="#ffd23f" /><path d="M802 492l48-38 48 38z" fill="#4fd1c5" /><path d="M480 286L380 566M480 286l100 280" stroke="#2b174f" stroke-width="20" stroke-linecap="round" /><g data-wheel tabindex="0" role="slider" aria-label="Turn the wheel" aria-valuemin="0" aria-valuemax="359"><circle cx="480" cy="286" r="262" fill="#0000" /><g data-spin></g><g data-cabins></g></g><circle cx="480" cy="286" r="26" fill="#ffd23f" /><path d="M480 272l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill="#e0598b" /><path d="M0 562h960v38H0z" fill="#1f1040" /></svg><button type="button" aria-label="Lights" aria-pressed="false"><svg viewBox="0 0 30 30" aria-hidden="true"><path d="M15 2a10 10 0 0 0-5 18v3h10v-3A10 10 0 0 0 15 2zM11 25h8v3h-8z" fill="#3c2168" /></svg></button></section>
<script>
  {
    document.querySelectorAll('.ferris').forEach((fair) => {
      const cabins = 10, R = 212, cx = 480, cy = 286, $ = (s) => fair.querySelector(s), svg = $('svg'), wheel = $('[data-wheel]'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const colours = ['#ffd23f', '#4fd1c5', '#ff6b4a', '#8ee06b', '#59b4ff'], skins = ['#f2b48c', '#8a5232', '#ffd9b8', '#c98a5c'], around = (i, n, r) => [Math.cos(i / n * Math.PI * 2) * r, Math.sin(i / n * Math.PI * 2) * r];
      $('[data-sky]').innerHTML = Array.from({ length: 40 }, (_, i) => `<circle cx="${i * 173 % 960}" cy="${i * 61 % 250}" r="${1 + i % 3 * .6}" opacity="${.4 + i % 4 * .15}"/>`).join('');
      $('[data-spin]').innerHTML = `<g fill="none" stroke="#fff" stroke-width="5"><circle data-rim r="${R}"/><circle r="${R - 24}" stroke-width="3"/><circle r="${R * .45}" stroke-width="3"/>${Array.from({ length: cabins }, (_, i) => { const [x, y] = around(i, cabins, R), [a, b] = around(i + .5, cabins, R - 24); return `<path d="M0 0L${x} ${y}"/><path d="M${x} ${y}L${a} ${b}" stroke-width="3"/>`; }).join('')}</g>${Array.from({ length: 40 }, (_, i) => { const [x, y] = around(i, 40, R); return `<circle class="ferris-bulb" style="--i:${i % 3}" cx="${x}" cy="${y}" r="5"/>`; }).join('')}`;
      $('[data-cabins]').innerHTML = Array.from({ length: cabins }, (_, i) => { const c = colours[i % 5]; return `<g><g><path d="M0 0v18" stroke="#2b174f" stroke-width="4"/><path d="M-27 34h54v18h-54z" fill="#2b174f"/><circle cx="-9" cy="36" r="10" fill="${skins[i % 4]}"/><path d="M-19 34a10 10 0 0 1 20 0q-10-5-20 0z" fill="${['#2b174f', '#c2452a', '#ffe08a'][i % 3]}"/><circle cx="-12" cy="38" r="1.500" fill="#2b174f"/><circle cx="-6" cy="38" r="1.500" fill="#2b174f"/>${i % 3 ? `<circle cx="11" cy="37" r="9" fill="${skins[(i + 2) % 4]}"/><path d="M2 35a9 9 0 0 1 18 0q-9-5-18 0z" fill="${['#ffe08a', '#2b174f', '#c2452a'][i % 3]}"/><circle cx="8" cy="39" r="1.500" fill="#2b174f"/><circle cx="14" cy="39" r="1.500" fill="#2b174f"/>` : ''}<path d="M-30 50h60l-6 24q-3 7-10 7h-28q-7 0-10-7z" fill="${c}"/><path d="M-33 26Q0-4 33 26z" fill="${c}"/><path d="M-26 26v25M26 26v25" stroke="${c}" stroke-width="4"/></g></g>`; }).join('');
      const boxes = [...$('[data-cabins]').children], tilt = boxes.map(() => 0), tiltV = boxes.map(() => 0);
      let angle = .2, speed = .16, held = null, last = 0;

      function draw() {
        $('[data-spin]').setAttribute('transform', `translate(${cx} ${cy}) rotate(${angle * 57.296})`);
        boxes.forEach((g, i) => { const a = angle + i / cabins * Math.PI * 2; g.setAttribute('transform', `translate(${cx + Math.cos(a) * R} ${cy + Math.sin(a) * R})`); g.firstChild.setAttribute('transform', `rotate(${tilt[i]})`); });
        wheel.setAttribute('aria-valuenow', Math.round(((angle * 57.296 % 360) + 360) % 360));
      }
      function step(now) {
        const dt = Math.min(.04, (now - last) / 1000 || .016), was = speed;
        last = now;
        if (held === null) { speed += ((calm ? 0 : .16) - speed) * dt * .35; angle += speed * dt; }
        // Cabins lag behind when the wheel speeds up or slows down.
        boxes.forEach((_, i) => { tiltV[i] += (-tilt[i] * 40 - tiltV[i] * 1.600 + (speed - was) * 2600 * Math.sin(angle + i / cabins * Math.PI * 2) + speed * Math.sin(now / 400 + i) * 14) * dt; tilt[i] = Math.max(-32, Math.min(32, tilt[i] + tiltV[i] * dt)); });
        draw();
        requestAnimationFrame(step);
      }
      const at = (e) => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return Math.atan2(p.y - cy, p.x - cx); };
      wheel.addEventListener('pointerdown', (event) => { wheel.setPointerCapture(event.pointerId); held = { a: at(event), t: event.timeStamp }; speed = 0; });
      wheel.addEventListener('pointermove', (event) => {
        if (!held) return;
        let by = at(event) - held.a;
        by -= Math.round(by / (Math.PI * 2)) * Math.PI * 2;
        const dt = Math.max(.008, (event.timeStamp - held.t) / 1000);
        angle += by;
        speed = Math.max(-5, Math.min(5, speed * .6 + by / dt * .4));
        held = { a: held.a + by, t: event.timeStamp };
      });
      wheel.addEventListener('lostpointercapture', () => { held = null; });
      wheel.addEventListener('keydown', (event) => { const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key]; if (by) { event.preventDefault(); if (calm) angle += by * .15; else speed += by * .5; } });
      $('button').addEventListener('click', ({ currentTarget }) => currentTarget.setAttribute('aria-pressed', fair.classList.toggle('is-lit')));
      draw();
      requestAnimationFrame(step);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/ferris-wheel/), see [more animated](../README.md) or [everything in the collection](../../README.md)
