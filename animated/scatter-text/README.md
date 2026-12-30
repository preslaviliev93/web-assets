# Scatter text

Words made of thousands of dots that dodge the pointer and flow into the next word when you click.

![Scatter text preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Put your words in `data-words`, separated by commas. Raise `spacing` if you need fewer particles.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .scatter {
    display: block;
    color: #1746d1;
    font-family: "Arial Black", Impact, system-ui, sans-serif;
    font-weight: 900;
    cursor: pointer;
    touch-action: none;
  }
</style>

<canvas class="scatter" data-words="Hello,Bonjour,Zdravei,Hola,Ciao" data-colors="#1746d1,#ff4f7b,#ffb400" role="img" aria-label="Hello"></canvas>
<script>
  {
    document.querySelectorAll('.scatter').forEach((canvas) => {
      const words = canvas.dataset.words.split(',');
      const colors = canvas.dataset.colors.split(',');
      const ctx = canvas.getContext('2d');
      const spacing = 6, reach = 95;
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const mouse = { x: -999, y: -999 };
      let dots = [], word = 0, width, height;

      // Draws the word off screen and keeps one target per filled cell.
      function targets(text) {
        const sketch = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
        sketch.canvas.width = width; sketch.canvas.height = height;
        const { fontWeight, fontFamily } = getComputedStyle(canvas);
        sketch.font = `${fontWeight} 100px ${fontFamily}`;
        const size = Math.min((width * 0.84) / sketch.measureText(text).width, (height * 0.5) / 100) * 100;
        sketch.font = `${fontWeight} ${size}px ${fontFamily}`;
        sketch.textAlign = 'center'; sketch.textBaseline = 'middle';
        sketch.fillText(text, width / 2, height / 2);
        const { data } = sketch.getImageData(0, 0, width, height);
        const found = [];
        for (let y = 0; y < height; y += spacing) {
          for (let x = 0; x < width; x += spacing) if (data[(y * width + x) * 4 + 3] > 128) found.push({ x, y });
        }
        return found;
      }

      function spell(text) {
        const goals = targets(text).sort(() => Math.random() - 0.5);
        while (dots.length < goals.length) {
          const from = dots[Math.floor(Math.random() * dots.length)] ?? { x: Math.random() * width, y: Math.random() * height };
          dots.push({ x: from.x, y: from.y, vx: 0, vy: 0, color: colors[Math.random() < 0.8 ? 0 : 1 + Math.floor(Math.random() * (colors.length - 1))] });
        }
        dots.length = goals.length;
        dots.forEach((dot, i) => {
          dot.goal = goals[i];
          if (calm) { dot.x = goals[i].x; dot.y = goals[i].y; return; }
          dot.vx += (Math.random() - 0.5) * 16; dot.vy += (Math.random() - 0.5) * 16;
        });
        canvas.setAttribute('aria-label', text);
      }

      function frame() {
        ctx.clearRect(0, 0, width, height);
        for (const dot of dots) {
          const dx = dot.x - mouse.x, dy = dot.y - mouse.y, distance = Math.hypot(dx, dy) || 1;
          if (distance < reach) {
            const push = ((reach - distance) / reach) ** 2 * 7;
            dot.vx += (dx / distance) * push; dot.vy += (dy / distance) * push;
          }
          dot.vx = (dot.vx + (dot.goal.x - dot.x) * 0.035) * 0.86;
          dot.vy = (dot.vy + (dot.goal.y - dot.y) * 0.035) * 0.86;
          dot.x += dot.vx; dot.y += dot.vy;
          const speed = Math.min(3, Math.hypot(dot.vx, dot.vy) * 0.35);
          ctx.fillStyle = dot.color;
          ctx.beginPath();
          ctx.arc(dot.x, dot.y, 2.3 + speed, 0, 7);
          ctx.fill();
        }
        requestAnimationFrame(frame);
      }

      canvas.addEventListener('pointermove', (e) => { const box = canvas.getBoundingClientRect(); mouse.x = e.clientX - box.left; mouse.y = e.clientY - box.top; });
      canvas.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
      canvas.addEventListener('click', () => { word = (word + 1) % words.length; spell(words[word]); });

      new ResizeObserver(() => {
        const box = canvas.getBoundingClientRect();
        width = Math.round(box.width); height = Math.round(box.height);
        if (!width || !height) return;
        canvas.width = width * devicePixelRatio; canvas.height = height * devicePixelRatio;
        ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
        spell(words[word]);
      }).observe(canvas);
      requestAnimationFrame(function wait() { dots.length ? frame() : requestAnimationFrame(wait); });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/scatter-text/), see [more animated](../README.md) or [everything in the collection](../../README.md)
