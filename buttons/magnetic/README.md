# Magnetic button

Leans toward the pointer on a spring, and the iron filings around it follow the field.

![Magnetic button preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** `reach` is how close the pointer must be, `pull` is how far the button follows. Remove the canvas if you only want the button.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .magnet {
    position: relative;
    display: grid;
    place-items: center;
    color: #8a9a94;

    & canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
    & button {
      position: relative;
      width: 156px;
      height: 156px;
      border: 0;
      border-radius: 50%;
      background: #d3202f;
      color: #fff;
      font: 650 21px/1.2 sans-serif;
      font-family: inherit;
      cursor: pointer;
      box-shadow: inset 0 -10px 18px #0003, inset 0 6px 12px #fff4, 0 16px 26px -10px #5b0d1699;
    }
    & button span { display: block; }
    & button:focus-visible { outline: 3px solid #1f2a26; outline-offset: 5px; }
  }
</style>

<div class="magnet">
  <canvas aria-hidden="true"></canvas>
  <button><span>Say hello</span></button>
</div>
<script>
  {
    document.querySelectorAll('.magnet').forEach((area) => {
      const reach = 230, pull = 0.42, stiffness = 0.12, friction = 0.76, gap = 27;
      const button = area.querySelector('button');
      const label = button.querySelector('span');
      const canvas = area.querySelector('canvas');
      const ctx = canvas.getContext('2d');
      const pos = { x: 0, y: 0 }, vel = { x: 0, y: 0 }, target = { x: 0, y: 0 };
      let width, height;

      new ResizeObserver(() => {
        ({ width, height } = area.getBoundingClientRect());
        canvas.width = width * devicePixelRatio;
        canvas.height = height * devicePixelRatio;
        draw();
      }).observe(area);

      area.addEventListener('pointermove', (e) => {
        const box = area.getBoundingClientRect();
        const x = e.clientX - box.left - width / 2;
        const y = e.clientY - box.top - height / 2;
        const near = Math.hypot(x, y) < reach;
        target.x = near ? x * pull : 0;
        target.y = near ? y * pull : 0;
        wake();
      });
      area.addEventListener('pointerleave', () => { target.x = target.y = 0; wake(); });

      function draw() {
        ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
        ctx.clearRect(0, 0, width, height);
        ctx.strokeStyle = getComputedStyle(area).color;
        ctx.lineCap = 'round';
        for (let gx = gap / 2; gx < width; gx += gap) {
          for (let gy = gap / 2; gy < height; gy += gap) {
            const dx = gx - width / 2 - pos.x;
            const dy = gy - height / 2 - pos.y;
            const r = Math.hypot(dx, dy) || 1;
            if (r < 88) continue;
            // Direction of a dipole field with its poles left and right.
            const angle = Math.atan2(3 * dx * dy, 2 * dx * dx - dy * dy);
            const strength = Math.min(1, 150 / r);
            const half = 3 + strength * 8;
            ctx.globalAlpha = 0.25 + strength * 0.75;
            ctx.lineWidth = 1.2 + strength * 1.8;
            ctx.beginPath();
            ctx.moveTo(gx - Math.cos(angle) * half, gy - Math.sin(angle) * half);
            ctx.lineTo(gx + Math.cos(angle) * half, gy + Math.sin(angle) * half);
            ctx.stroke();
          }
        }
      }

      let frame = 0;
      function wake() { frame ||= requestAnimationFrame(step); }
      function step() {
        for (const axis of ['x', 'y']) {
          vel[axis] = (vel[axis] + (target[axis] - pos[axis]) * stiffness) * friction;
          pos[axis] += vel[axis];
        }
        button.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
        label.style.transform = `translate(${pos.x * 0.25}px, ${pos.y * 0.25}px)`;
        draw();
        const moving = Math.abs(vel.x) + Math.abs(vel.y) + Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) > 0.05;
        frame = moving ? requestAnimationFrame(step) : 0;
      }
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/magnetic/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
