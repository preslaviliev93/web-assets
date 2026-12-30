# Newton's cradle

Five steel fruits on strings. Pull one, two or three aside and let go, and the same number swings out on the far side.

![Newton's cradle preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Chango, Nunito.

**Make it yours:** Energy fades slowly through `loss`. Set it to 1 for a cradle that never stops.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chango&amp;family=Nunito:wght@600&amp;display=swap">

<style>
  .cradle {
    position: relative;
    height: 100vh;
    min-height: 460px;
    overflow: hidden;
    background: #ffd23e;
    touch-action: none;

    & svg { width: 100%; height: 100%; display: block; }
    & .cradle-ball { cursor: grab; outline: none; } & .cradle-ball:active { cursor: grabbing; } & .cradle-ball:focus-visible .cradle-skin { stroke: #1b2550; stroke-width: 7; }
    & p { position: absolute; left: 0; right: 0; bottom: 20px; margin: 0; text-align: center; color: #1b2550; font: 600 19px/1.4 Nunito, "Trebuchet MS", sans-serif; }
  }
</style>

<section class="cradle"><svg viewBox="0 0 960 600" preserveAspectRatio="xMidYMid meet"><ellipse cx="480" cy="520" rx="330" ry="17" fill="#e5b018" /><path d="M196 510V104q0-24 24-24h520q24 0 24 24v406" fill="none" stroke="#1b2550" stroke-width="17" stroke-linecap="round" /><path d="M150 510h660" stroke="#1b2550" stroke-width="22" stroke-linecap="round" /><g></g></svg><p>Pull a fruit aside and let go. Take two if you like.</p></section>
<script>
  {
    document.querySelectorAll('.cradle').forEach((stage) => {
      const loss = .994, n = 5, r = 39, rope = 300, top = 88, svg = stage.querySelector('svg'), layer = svg.querySelector('g'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const fruit = [
        '<circle class="cradle-skin" r="39" fill="#e6303f"/><path d="M-20-14q8-14 22-14" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>', '<circle class="cradle-skin" r="39" fill="#ff8a1f"/><g fill="#e0700b"><circle cx="8" cy="8" r="2.500"/><circle cx="-8" cy="16" r="2.500"/><circle cx="18" cy="-8" r="2.500"/><circle cx="-2" cy="-4" r="2.500"/><circle cx="14" cy="22" r="2.500"/></g><path d="M-20-14q8-14 22-14" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>',
        '<circle class="cradle-skin" r="39" fill="#2fa84f"/><path d="M-15-35q-14 34 0 70M0-39v78M15-35q14 34 0 70M-31-24q-12 24 0 48M31-24q12 24 0 48" stroke="#1b7a37" stroke-width="7" fill="none"/>', '<circle class="cradle-skin" r="39" fill="#7b3fc9"/><path d="M0-38q-12 36 0 76" stroke="#5c2a9e" stroke-width="5" fill="none"/><path d="M-22-12q6-14 16-17" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>',
        '<circle class="cradle-skin" r="39" fill="#ff6fa1"/><path d="M2-37Q-18-4 0 38" stroke="#e24c84" stroke-width="5" fill="none"/><path d="M-26-6q2-16 14-22" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>',
      ];
      layer.innerHTML = fruit.map((art, i) => `<g class="cradle-ball" role="button" tabindex="0" aria-label="Fruit ${i + 1}, press to swing" transform="translate(${480 + (i - 2) * r * 2} ${top})"><g><path d="M0 0v${rope}" stroke="#1b2550" stroke-width="3.500"/><g transform="translate(0 ${rope})"><path d="M0-52v16" stroke="#6b4a1f" stroke-width="6" stroke-linecap="round"/><path d="M2-44q18-16 32-2-16 12-32 2z" fill="#2fa84f"/>${art}</g></g></g>`).join('');
      const nodes = [...layer.children], angle = Array(n).fill(0), speed = Array(n).fill(0);
      let held = null, last = 0;

      function step(now) {
        let left = Math.min(.033, (now - last) / 1000 || .016);
        last = now;
        // Small steps keep the hits crisp.
        while (left > 0) {
          const dt = Math.min(.002, left);
          left -= dt;
          for (let i = 0; i < n; i++) {
            if (held && (held.i < 2.500 ? i <= held.i : i >= held.i) && held.side) { angle[i] = held.angle; speed[i] = 0; continue; }
            speed[i] += -Math.sin(angle[i]) * 17 * dt;
            angle[i] += speed[i] * dt;
          }
          for (let pass = 0; pass < n; pass++) for (let i = 0; i < n - 1; i++) {
            const gap = angle[i] - angle[i + 1];
            if (gap <= 0) continue;
            // Equal weights swap speeds when they meet.
            if (speed[i] > speed[i + 1]) { const s = speed[i]; speed[i] = speed[i + 1] * loss; speed[i + 1] = s * loss; }
            if (!held) { angle[i] -= gap / 2; angle[i + 1] += gap / 2; }
          }
        }
        if (!held && Math.max(...angle.map(Math.abs)) < .012) speed.forEach((_, i) => { speed[i] *= .97; });
        nodes.forEach((g, i) => g.firstChild.setAttribute('transform', `rotate(${-angle[i] * 57.300})`));
        requestAnimationFrame(step);
      }
      const at = (event) => new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse());
      layer.addEventListener('pointerdown', (event) => {
        const i = nodes.indexOf(event.target.closest('.cradle-ball'));
        if (i < 0) return;
        layer.setPointerCapture(event.pointerId);
        speed.fill(0);
        const move = (e) => {
          const p = at(e), pivot = 480 + (i - 2) * r * 2, a = Math.max(-1.250, Math.min(1.250, Math.atan2(p.x - pivot, Math.max(30, p.y - top))));
          // Only pull outwards: left fruits to the left, right fruits to the right.
          held = { i, side: true, angle: i < 2.500 ? Math.min(0, a) : Math.max(0, a) };
        };
        move(event);
        layer.addEventListener('pointermove', move);
        layer.addEventListener('lostpointercapture', () => { layer.removeEventListener('pointermove', move); held = null; }, { once: true });
      });
      layer.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        const i = nodes.indexOf(event.target);
        speed.fill(0); angle.fill(0);
        for (let k = 0; k < n; k++) if (i < 2.500 ? k <= i : k >= i) angle[k] = i < 2.500 ? -.9 : .9;
      });
      if (!calm) angle[0] = -.95; // starts swinging on its own
      requestAnimationFrame(step);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/newtons-cradle/), see [more animated](../README.md) or [everything in the collection](../../README.md)
