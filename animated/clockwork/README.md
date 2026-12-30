# Clockwork

A train of gears you can wind with one handle. Every wheel turns at the speed its teeth allow, down to a tiny bell.

![Clockwork preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** A gear only needs a number of teeth and the gear that drives it. Its place and speed follow from that.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .gears {
    height: 100vh;
    min-height: 420px;
    background: #0e8074;

    & svg { display: block; width: 100%; height: 100%; } & [data-crank] { cursor: grab; touch-action: none; outline: none; } & [data-crank]:active { cursor: grabbing; } & [data-crank]:focus-visible circle:last-child { stroke: #fff; stroke-width: 6; }
    & .gears-ding { transform-origin: 838px 118px; } & .gears-ding.is-on { animation: gears-ding .5s; } & .gears-ring { opacity: 0; } & .is-on + .gears-ring { animation: gears-ring .5s; }
  }
  @keyframes gears-ding { 20% { rotate: 16deg; } 45% { rotate: -12deg; } 70% { rotate: 7deg; } }
  @keyframes gears-ring { 30% { opacity: 1; } }
  @media (prefers-reduced-motion: reduce) { .gears * { animation: none !important; } }
</style>

<section class="gears"><svg viewBox="22 0 960 600" preserveAspectRatio="xMidYMid meet"><g data-gears></g><g transform="translate(-184 -34)"><path d="M838 118V-900" stroke="#0a4f48" stroke-width="8" /><g class="gears-ding"><path d="M800 172q0-62 38-62t38 62l12 14H788z" fill="#ffc93d" /><path d="M814 166q0-40 20-44" stroke="#fff2b8" stroke-width="7" fill="none" stroke-linecap="round" /><circle cx="838" cy="192" r="10" fill="#e8543f" /></g><g class="gears-ring" stroke="#ffe48a" stroke-width="7" stroke-linecap="round" fill="none"><path d="M770 116q-14 26-6 56M906 116q14 26 6 56M746 104q-20 36-10 80M930 104q20 36 10 80" /></g></g><g data-crank tabindex="0" role="slider" aria-label="Wind the handle" aria-valuemin="0" aria-valuemax="359" aria-valuenow="0"><path d="M0 0H96" stroke="#fff" stroke-width="22" stroke-linecap="round" /><circle r="22" fill="#0a4f48" /><circle cx="96" r="25" fill="#e8543f" /></g></svg></section>
<script>
  {
    document.querySelectorAll('.gears').forEach((box) => {
      // from: which gear drives it. way: direction to it in degrees. shaft: sits on the same axle as another gear.
      const wheels = [
        { teeth: 30, x: 190, y: 392, c: '#ffc93d' }, { teeth: 14, from: 0, way: -52, c: '#e8543f' }, { teeth: 24, from: 1, way: 12, c: '#f4f0dc' }, { teeth: 11, shaft: 2, c: '#2b5fd9' },
        { teeth: 21, from: 3, way: 82, c: '#ff8fb0' }, { teeth: 16, from: 4, way: -10, c: '#ffc93d' }, { teeth: 28, from: 5, way: -48, c: '#f08a2c' }, { teeth: 10, from: 6, way: -112, c: '#f4f0dc' },
      ];
      const size = 9.400, svg = box.querySelector('svg'), crank = box.querySelector('[data-crank]'), bell = box.querySelector('.gears-ding'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      for (const w of wheels) {
        w.r = w.teeth * size / 2;
        const d = wheels[w.from ?? w.shaft];
        if (w.shaft !== undefined) { w.x = d.x; w.y = d.y; w.rate = d.rate; w.turn = d.turn; w.top = true; } else if (d) {
          const a = w.way * Math.PI / 180;
          w.x = d.x + Math.cos(a) * (d.r + w.r); w.y = d.y + Math.sin(a) * (d.r + w.r);
          w.rate = -d.rate * d.teeth / w.teeth;
          // Line up one tooth of this wheel with a gap of the wheel that drives it.
          w.turn = w.way + 180 + (w.way - d.turn) * d.teeth / w.teeth + 180 / w.teeth;
        } else { w.rate = 1; w.turn = 0; }
      }
      function outline({ teeth, r }) {
        let d = '';
        for (let i = 0; i < teeth; i++) for (const [k, h] of [[-.27, -size * .58], [-.14, size * .46], [.14, size * .46], [.27, -size * .58]]) { const a = (i + k) / teeth * Math.PI * 2; d += `${d ? 'L' : 'M'}${(Math.cos(a) * (r + h)).toFixed(2)} ${(Math.sin(a) * (r + h)).toFixed(2)}`; }
        return `${d}z`;
      }
      box.querySelector('[data-gears]').innerHTML = wheels.map((w) => {
        const n = w.teeth > 18 ? 5 : 0, hole = Array.from({ length: n }, (_, i) => { const a1 = (i + .14) / n * Math.PI * 2, a2 = (i + .86) / n * Math.PI * 2, o = w.r * .76, q = w.r * .34, p = (a, r) => `${Math.cos(a) * r} ${Math.sin(a) * r}`; return `M${p(a1, o)}A${o} ${o} 0 0 1 ${p(a2, o)}L${p(a2 - .16, q)}A${q} ${q} 0 0 0 ${p(a1 + .16, q)}z`; }).join('');
        return `<g transform="translate(${w.x} ${w.y})"><path d="${outline(w)}${hole}" transform="translate(5 8)" fill="#0a4f48" fill-rule="evenodd" opacity="${w.top ? .3 : .6}" data-shadow/><path d="${outline(w)}${hole}" fill="${w.c}" fill-rule="evenodd" data-turn/><circle r="${Math.min(15, w.r * .22)}" fill="#0a4f48"/></g>`;
      }).join('');
      const turning = wheels.map((w, i) => { const g = box.querySelector('[data-gears]').children[i]; return [w, g.querySelector('[data-turn]'), g.querySelector('[data-shadow]')]; });
      let angle = 0, speed = calm ? 0 : 40, held = null, last = 0, rang = 0;

      function draw() {
        for (const [w, a, b] of turning) { const t = w.turn + angle * w.rate; a.setAttribute('transform', `rotate(${t})`); b.setAttribute('transform', `translate(5 8) rotate(${t})`); }
        crank.setAttribute('transform', `translate(${wheels[0].x} ${wheels[0].y}) rotate(${angle})`);
        crank.setAttribute('aria-valuenow', Math.round(((angle % 360) + 360) % 360));
        // The last wheel lifts the hammer once in every turn.
        const count = Math.floor(angle * wheels.at(-1).rate / 360);
        if (count !== rang) { rang = count; bell.classList.remove('is-on'); bell.getBoundingClientRect(); bell.classList.add('is-on'); }
      }
      function step(now) {
        const dt = Math.min(.04, (now - last) / 1000 || .016);
        last = now;
        if (!held) { speed += ((calm ? 0 : 40) - speed) * dt * .7; angle += speed * dt; }
        draw();
        requestAnimationFrame(step);
      }
      const at = (e) => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return Math.atan2(p.y - wheels[0].y, p.x - wheels[0].x) * 57.296; };
      crank.addEventListener('pointerdown', (event) => { crank.setPointerCapture(event.pointerId); held = { a: at(event), t: event.timeStamp }; });
      crank.addEventListener('pointermove', (event) => {
        if (!held) return;
        let by = at(event) - held.a;
        by -= Math.round(by / 360) * 360;
        angle += by;
        speed = Math.max(-420, Math.min(420, speed * .6 + by / Math.max(.008, (event.timeStamp - held.t) / 1000) * .4));
        held = { a: held.a + by, t: event.timeStamp };
      });
      crank.addEventListener('lostpointercapture', () => { held = null; });
      crank.addEventListener('keydown', (event) => { const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key]; if (by) { event.preventDefault(); if (calm) angle += by * 12; else speed += by * 90; } });
      draw();
      requestAnimationFrame(step);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/clockwork/), see [more animated](../README.md) or [everything in the collection](../../README.md)
