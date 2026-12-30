# Tear-off calendar

One page for every day. Pull the page off and it flutters away, with tomorrow waiting underneath.

![Tear-off calendar preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Alfa Slab One, Nunito Sans.

**Make it yours:** It starts at today's date. Fill `notes` with your own events, sayings or opening times.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alfa+Slab+One&amp;family=Nunito+Sans:wght@600&amp;display=swap">

<style>
  .tearoff {
    position: relative;
    width: 290px;
    height: 320px;
    margin-bottom: 64px;
    color: #221a3d;
    font: 600 18px/1.35 "Nunito Sans", "Trebuchet MS", sans-serif;
    text-align: center;

    & .tearoff-top { position: absolute; z-index: 5; inset: 0 -8px auto; height: 48px; border-radius: 9px 9px 0 0; background: #e8303d; } & .tearoff-top::before, & .tearoff-top::after { content: ""; position: absolute; top: 12px; width: 22px; height: 22px; border-radius: 50%; background: #3d6bff; box-shadow: inset 0 3px 0 #0003; } & .tearoff-top::before { left: 60px; } & .tearoff-top::after { right: 60px; }
    & .tearoff-pad { position: absolute; inset: 40px 0 0; background: #fff; box-shadow: 0 5px 0 #d9def2, 0 10px 0 #fff, 0 15px 0 #d9def2, 0 20px 0 #fff, 0 25px 0 #1f43b8; }
    & .tearoff-page { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; padding: 14px 20px 16px; box-sizing: border-box; background: #fff; transform-origin: 50% 0; cursor: grab; touch-action: none; user-select: none; } & .tearoff-page:active { cursor: grabbing; } & .tearoff-page::before { content: ""; position: absolute; inset: -6px 0 auto; height: 7px; background: repeating-linear-gradient(90deg, #fff 0 8px, #0000 8px 11px); }
    & .tearoff-page strong { font: 132px/1.02 "Alfa Slab One", "Rockwell", serif; letter-spacing: -.04em; } & .tearoff-page.is-sunday strong { color: #e8303d; } & .tearoff-page b { font: 25px/1.2 "Alfa Slab One", "Rockwell", serif; } & .tearoff-page span { margin-top: auto; }
    & .tearoff-page.is-torn { pointer-events: none; }
    & button { position: absolute; left: 0; right: 0; bottom: -66px; margin: auto; width: max-content; padding: 8px 18px; border: 0; background: none; color: #fff; font: inherit; text-decoration: underline; text-underline-offset: 4px; cursor: pointer; } & button:focus-visible { outline: 3px solid #fff; }
  }
</style>

<section class="tearoff" aria-label="Calendar"><div class="tearoff-pad"></div><div class="tearoff-top"></div><button type="button">Tear off a day</button></section>
<script>
  {
    document.querySelectorAll('.tearoff').forEach((box) => {
      const notes = ['Bins tonight. The green one.', 'Call someone who talks too long.', 'Good day for soup.', 'The library wants its book back.', 'Do the small thing first.', 'Take the stairs, then complain.', 'Nothing planned. Keep it so.', 'Buy stamps.', 'Water the fern. It knows.', 'Wear the good socks.'];
      const pad = box.querySelector('.tearoff-pad'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const start = box.dataset.date ? new Date(`${box.dataset.date}T12:00`) : new Date();
      let torn = 0;

      function sheet(n) {
        const day = new Date(start), page = document.createElement('div');
        day.setDate(day.getDate() + n);
        const say = (options) => day.toLocaleDateString('en', options);
        page.className = `tearoff-page${day.getDay() ? '' : ' is-sunday'}`;
        page.innerHTML = `<b>${say({ month: 'long', year: 'numeric' })}</b><strong>${day.getDate()}</strong><b>${say({ weekday: 'long' })}</b><span>${notes[(day.getDate() * 7 + day.getMonth()) % notes.length]}</span>`;
        return page;
      }
      function deal() { // the next page waits underneath the current one
        while (pad.children.length < 2) pad.prepend(sheet(torn + pad.children.length));
        pad.lastElementChild.setAttribute('aria-live', 'polite');
      }
      // Let go of the page and it falls like paper: swinging, turning and slowing down.
      function fly(page, x, y, vx, vy) {
        const rest = page.getBoundingClientRect();
        page.classList.add('is-torn');
        torn++;
        Object.assign(page.style, { position: 'fixed', inset: 'auto', left: `${rest.left}px`, top: `${rest.top}px`, width: `${pad.clientWidth}px`, height: `${pad.clientHeight}px`, zIndex: 9, transform: 'none', transformOrigin: '50% 50%' });
        document.body.append(Object.assign(document.createElement('div'), { className: 'tearoff', style: 'position:fixed;width:0;height:0;margin:0' }));
        const home = document.body.lastElementChild;
        home.append(page);
        deal();
        if (calm) return home.remove();
        let px = 0, py = 0, t = 0, last = performance.now();
        const spin = Math.sign(vx || 1);
        requestAnimationFrame(function step(now) {
          const dt = Math.min(.04, (now - last) / 1000);
          last = now; t += dt;
          vy += (900 - vy * 2.400) * dt; vx += (Math.sin(t * 4) * 620 * spin - vx * 1.400) * dt;
          px += vx * dt; py += vy * dt;
          page.style.transform = `translate(${px}px, ${py}px) rotate(${Math.sin(t * 4 - .6) * 24 * spin}deg) rotateX(${Math.sin(t * 5) * 50}deg) rotateY(${t * 70 * spin}deg)`;
          if (rest.top + py < innerHeight + 200) requestAnimationFrame(step); else home.remove();
        });
      }
      pad.addEventListener('pointerdown', (event) => {
        const page = pad.lastElementChild;
        if (page.classList.contains('is-torn')) return;
        pad.setPointerCapture(event.pointerId);
        let x = 0, y = 0, vx = 0, vy = 0, then = event.timeStamp;
        const from = { x: event.clientX, y: event.clientY };
        const move = (e) => {
          const nx = e.clientX - from.x, ny = e.clientY - from.y, dt = Math.max(.008, (e.timeStamp - then) / 1000);
          vx = vx * .6 + (nx - x) / dt * .4; vy = vy * .6 + (ny - y) / dt * .4; x = nx; y = ny; then = e.timeStamp;
          // The glue holds for a while, so the page only bends at first.
          page.style.transform = `perspective(700px) rotateX(${Math.max(-8, Math.min(46, y * .28))}deg) rotate(${Math.max(-13, Math.min(13, x * -.07))}deg) scaleY(${1 + Math.max(0, y) * .0006})`;
          if (Math.hypot(x, y) > 105) { stop(); fly(page, x, y, vx * .5, Math.min(500, vy * .5)); }
        };
        const stop = () => { pad.removeEventListener('pointermove', move); pad.removeEventListener('lostpointercapture', back); };
        const back = () => { stop(); page.style.transition = 'transform .35s cubic-bezier(.3, 1.8, .5, 1)'; page.style.transform = ''; setTimeout(() => { page.style.transition = ''; }, 360); };
        pad.addEventListener('pointermove', move);
        pad.addEventListener('lostpointercapture', back);
      });
      box.querySelector('button').addEventListener('click', () => fly(pad.lastElementChild, 0, 0, torn % 2 ? -240 : 240, -120));
      deal();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/components/tear-calendar/), see [more components](../README.md) or [everything in the collection](../../README.md)
