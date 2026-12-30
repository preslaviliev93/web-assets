# Firefly jar

A jar of fireflies on a summer night. Open the lid and they drift out, then hold your pointer still and they gather around it.

![Firefly jar preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Delius.

**Make it yours:** Change `count` for more fireflies. They are drawn on one canvas, so a few hundred is no problem.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Delius:wght@400&amp;display=swap">

<style>
  .jar7 {
    position: relative;
    height: 100vh;
    min-height: 460px;
    overflow: hidden;
    background: linear-gradient(#1d2f6f, #35589c 58%, #6b7fc0 74%, #14402f 74%, #0c2a20);
    color: #fff;
    font: 400 19px/1.4 Delius, "Trebuchet MS", sans-serif;

    & canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
    & svg { position: absolute; left: 50%; bottom: 7%; width: 230px; margin-left: -115px; overflow: visible; }
    & .jar7-lid { transition: transform .8s cubic-bezier(.4, 0, .2, 1); transform-origin: 40px 60px; }
    &.is-open .jar7-lid { transform: translate(148px, 208px) rotate(96deg); }
    & button { position: absolute; left: 50%; bottom: 7%; width: 230px; height: 290px; margin-left: -115px; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; border-radius: 40px; } & button:focus-visible { outline: 3px dashed #ffe873; outline-offset: 10px; }
    & p { position: absolute; left: 0; right: 0; top: 30px; margin: 0; text-align: center; }
    @media (prefers-reduced-motion: reduce) { & .jar7-lid { transition: none; } }
  }
</style>

<section class="jar7">
  <svg viewBox="0 0 230 290" aria-hidden="true"><ellipse cx="115" cy="282" rx="112" ry="12" fill="#081d16" /><path d="M42 62h146q-2 16 12 26 14 10 14 30v128q0 34-34 34H50q-34 0-34-34V118q0-20 14-30 14-10 12-26z" fill="#dff0ff" opacity=".2" /><path d="M42 62h146q-2 16 12 26 14 10 14 30v128q0 34-34 34H50q-34 0-34-34V118q0-20 14-30 14-10 12-26z" fill="none" stroke="#e8f5ff" stroke-width="5" /><path d="M36 118v104" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".55" /><path d="M54 276q22-60 12-96M74 276q26-32 46-36" stroke="#55a65f" stroke-width="5" fill="none" stroke-linecap="round" />
    <g class="jar7-lid"><path d="M34 34h162v30H34z" fill="#d8a13a" /><path d="M34 34h162v9H34z" fill="#f2c766" /><path d="M52 46v16M72 46v16M92 46v16M112 46v16M132 46v16M152 46v16M172 46v16" stroke="#a87722" stroke-width="4" /></g></svg>
  <canvas aria-hidden="true"></canvas>
  <p aria-live="polite">Tap the jar to let them out</p><button type="button" aria-label="Open the jar" aria-pressed="false"></button>
</section>
<script>
  {
    document.querySelectorAll('.jar7').forEach((night) => {
      const count = 46, canvas = night.querySelector('canvas'), ctx = canvas.getContext('2d'), button = night.querySelector('button'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let wide, high, open = false, pointer = null, last = 0;
      const flies = Array.from({ length: count }, (_, i) => ({ a: i * 2.4, r: Math.sqrt(i / count), phase: i * 1.700, x: null, y: null, vx: 0, vy: 0, out: 0 }));

      function size() {
        const dpr = Math.min(2, devicePixelRatio);
        wide = night.clientWidth; high = night.clientHeight;
        canvas.width = wide * dpr; canvas.height = high * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      function step(now) {
        const dt = Math.min(.05, (now - last) / 1000 || .016), t = now / 1000, cx = wide / 2, cy = high * .93 - 108;
        last = now;
        ctx.clearRect(0, 0, wide, high);
        ctx.globalCompositeOperation = 'lighter';
        flies.forEach((f, i) => {
          // Inside the jar each firefly wanders around its own small spot.
          let tx = cx + Math.cos(f.a + t * .5) * f.r * 78, ty = cy + Math.sin(f.a * 1.3 + t * .6) * f.r * 72;
          f.x ??= tx; f.y ??= ty;
          const free = open ? t - f.out > 0 : false;
          if (free) {
            const inside = Math.abs(f.x - cx) < 100 && f.y > cy - 120;
            if (inside) { tx = cx + Math.sin(f.phase) * 30; ty = cy - 210; }
            else if (pointer) { const ring = 26 + (i % 6) * 17; tx = pointer.x + Math.cos(t * 1.200 + f.a) * ring; ty = pointer.y + Math.sin(t * 1.500 + f.a) * ring * .8; }
            else { tx = wide * (.5 + .46 * Math.sin(t * .13 * (1 + i % 5 * .2) + f.phase)); ty = high * (.36 + .3 * Math.sin(t * .17 * (1 + i % 4 * .3) + f.phase * 2)); }
          } else if (!open && Math.abs(f.x - cx) > 80 && f.y > cy - 200) { tx = f.x; ty = cy - 230; } else if (!open && f.y < cy - 100 && Math.abs(f.x - cx) > 26) { tx = cx; ty = cy - 170; }
          const pull = free ? 2.200 : 5;
          f.vx += ((tx - f.x) * pull - f.vx * 2.600 + Math.sin(t * 5 + f.phase) * 90) * dt;
          f.vy += ((ty - f.y) * pull - f.vy * 2.600 + Math.cos(t * 4 + f.phase) * 90) * dt;
          f.x += f.vx * dt; f.y += f.vy * dt;
          const glow = .25 + .75 * Math.max(0, Math.sin(t * 1.700 + f.phase)) ** 2, r = 13 + glow * 13;
          const light = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, r);
          light.addColorStop(0, `rgba(255,255,190,${glow})`);
          light.addColorStop(.22, `rgba(226,255,90,${glow * .75})`);
          light.addColorStop(1, 'rgba(190,255,60,0)');
          ctx.fillStyle = light;
          ctx.fillRect(f.x - r, f.y - r, r * 2, r * 2);
        });
        if (!calm) requestAnimationFrame(step);
      }
      button.addEventListener('click', () => {
        open = !open;
        const now = performance.now() / 1000;
        flies.forEach((f, i) => { f.out = now + .5 + i * .07; });
        night.classList.toggle('is-open', open);
        button.setAttribute('aria-pressed', open);
        button.setAttribute('aria-label', open ? 'Call them back' : 'Open the jar');
        night.querySelector('p').textContent = open ? 'Hold still and they will come to you' : 'Tap the jar to let them out';
      });
      night.addEventListener('pointermove', (event) => { const box = night.getBoundingClientRect(); pointer = { x: event.clientX - box.left, y: event.clientY - box.top }; });
      night.addEventListener('pointerleave', () => { pointer = null; });
      new ResizeObserver(size).observe(night);
      size();
      requestAnimationFrame(step);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/firefly-jar/), see [more animated](../README.md) or [everything in the collection](../../README.md)
