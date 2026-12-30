# Marble run

Marbles roll down a run you build yourself. Turn the wooden planks and see if you can land them in the cup.

![Marble run preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Lilita One.

**Make it yours:** Planks are a list with a position, length and angle. Gravity, bounce and marble size are the first line of the script.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lilita+One&amp;display=swap">

<style>
  .marbles {
    position: relative;
    height: 100vh;
    min-height: 420px;
    overflow: hidden;
    background: #9fdcc0;
    color: #17443a;
    font: 400 24px/1.2 "Lilita One", "Arial Black", sans-serif;

    & svg { width: 100%; height: 100%; display: block; touch-action: none; }
    & .marbles-plank { cursor: grab; outline: none; } & .marbles-plank:active { cursor: grabbing; } & .marbles-plank:hover rect, & .marbles-plank:focus-visible rect { fill: #ffb45c; } & .marbles-plank:focus-visible rect { stroke: #17443a; stroke-width: 4; }
    & output { position: absolute; right: 24px; top: 20px; }
  }
</style>

<section class="marbles">
  <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet"><defs><pattern id="marbles-wall" width="800" height="250" patternUnits="userSpaceOnUse"><path d="M0 0h400v125H0zM400 125h400v125H400z" fill="#8bcfb0" /></pattern></defs><path d="M-800-1500h2400v3500H-800z" fill="url(#marbles-wall)" /><path d="M96-1500h70v1534q0 14-12 14h-46q-12 0-12-14z" fill="#ff5c49" /><path d="M112 40h38v16h-38z" fill="#d43e2c" /><g data-planks></g><g data-marbles></g><path d="M596 422h110l-13 66q-1 8-9 8h-66q-8 0-9-8z" fill="#ff5c49" /><path d="M588 412h126v16H588z" fill="#d43e2c" /><g data-spark></g></svg>
  <output>0 in the cup</output>
</section>
<script>
  {
    document.querySelectorAll('.marbles').forEach((stage) => {
      const gravity = 760, bounce = .38, r = 12, every = 1100;
      const planks = [{ x: 190, y: 150, w: 230, a: 15 }, { x: 470, y: 232, w: 210, a: -14 }, { x: 250, y: 322, w: 230, a: 17 }, { x: 470, y: 392, w: 204, a: 10 }];
      const svg = stage.querySelector('svg'), wood = svg.querySelector('[data-planks]'), layer = svg.querySelector('[data-marbles]'), colours = ['#2f6df0', '#ffd02e', '#a13fd1', '#ff5c49', '#ffffff'];
      let marbles = [], score = 0, made = 0, last = 0, next = 0;

      wood.innerHTML = planks.map((p, i) => `<g class="marbles-plank" role="slider" tabindex="0" data-i="${i}" aria-label="Plank ${i + 1} angle" aria-valuemin="-45" aria-valuemax="45"><rect x="${-p.w / 2}" y="-8" width="${p.w}" height="16" rx="8" fill="#e8913a"/><path d="M${-p.w / 2 + 22} 0h${p.w * .3}M${p.w * .12} 1h${p.w * .2}" stroke="#c06f20" stroke-width="3" stroke-linecap="round"/><circle r="7" fill="#17443a"/><path d="M${-p.w / 2 - 14}-28h${p.w + 28}v56H${-p.w / 2 - 14}z" fill="#0000"/></g>`).join('');
      const nodes = [...wood.children];
      function place(i) { const p = planks[i]; nodes[i].setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${p.a})`); nodes[i].setAttribute('aria-valuenow', Math.round(p.a)); }

      function hit(m, p) {
        // Work in the plank's own space, where it is a flat rounded bar.
        const a = p.a * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), dx = m.x - p.x, dy = m.y - p.y, u = dx * c + dy * s, near = Math.max(-p.w / 2 + 8, Math.min(p.w / 2 - 8, u));
        const nx = dx - near * c, ny = dy - near * s, far = Math.hypot(nx, ny), deep = r + 8 - far;
        if (deep <= 0 || !far) return;
        const x = nx / far, y = ny / far, into = m.vx * x + m.vy * y;
        m.x += x * deep; m.y += y * deep;
        if (into < 0) { const back = into * (1 + (into < -60 ? bounce : 0)); m.vx -= back * x; m.vy -= back * y; }
      }
      function step(now) {
        let left = Math.min(.04, (now - last) / 1000 || .016);
        last = now;
        if (now > next) {
          next = now + every;
          const el = document.createElementNS('http://www.w3.org/2000/svg', 'g');
          el.innerHTML = `<circle r="${r}" fill="${colours[made % 5]}"/><path d="M${-r + 2} 2q${r - 2}-9 ${r * 2 - 4} 0" stroke="#17443a" stroke-width="2.500" fill="none" opacity=".55"/><circle cx="-4" cy="-5" r="3" fill="#fff" opacity=".85"/>`;
          layer.append(el);
          marbles.push({ el, x: 131 + (made % 3 - 1) * 2, y: 40, vx: 0, vy: 0, turn: 0 });
          made++;
        }
        while (left > 0) {
          const dt = Math.min(.005, left);
          left -= dt;
          for (const m of marbles) {
            m.vy += gravity * dt;
            m.x += m.vx * dt; m.y += m.vy * dt; m.turn += m.vx * dt / r * 57;
            for (const p of planks) hit(m, p);
            if (m.x < r) { m.x = r; m.vx = Math.abs(m.vx) * .5; }
            if (m.x > 800 - r) { m.x = 800 - r; m.vx = -Math.abs(m.vx) * .5; }
          }
        }
        marbles = marbles.filter((m) => {
          const cup = m.y > 424 && m.x > 594 && m.x < 708;
          if (cup) { score++; stage.querySelector('output').textContent = `${score} in the cup`; m.el.animate([{ opacity: 1 }, { opacity: 0 }], 120).onfinish = () => m.el.remove(); return false; }
          if (m.y > 530) { m.el.remove(); return false; }
          m.el.setAttribute('transform', `translate(${m.x} ${m.y}) rotate(${m.turn})`);
          return true;
        });
        requestAnimationFrame(step);
      }
      wood.addEventListener('pointerdown', (event) => {
        const g = event.target.closest('.marbles-plank'), i = Number(g.dataset.i), p = planks[i];
        g.setPointerCapture(event.pointerId);
        const angle = (e) => { const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return Math.atan2(q.y - p.y, q.x - p.x) * 57.296; };
        const from = angle(event), start = p.a;
        const move = (e) => { let turn = angle(e) - from; turn -= Math.round(turn / 360) * 360; p.a = Math.max(-45, Math.min(45, start + turn)); place(i); };
        g.addEventListener('pointermove', move);
        g.addEventListener('lostpointercapture', () => g.removeEventListener('pointermove', move), { once: true });
      });
      wood.addEventListener('keydown', (event) => {
        const by = { ArrowRight: 2, ArrowDown: 2, ArrowLeft: -2, ArrowUp: -2 }[event.key], i = event.target.dataset.i;
        if (by && i) { event.preventDefault(); planks[i].a = Math.max(-45, Math.min(45, planks[i].a + by)); place(i); }
      });
      planks.forEach((_, i) => place(i));
      requestAnimationFrame(step);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/marble-run/), see [more animated](../README.md) or [everything in the collection](../../README.md)
