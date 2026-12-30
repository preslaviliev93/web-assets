# Elastic slider

A range slider made of string. Pull the thumb up or down and it twangs back.

![Elastic slider preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** It wraps a native `<input type="range">`, so forms, keyboard and screen readers work as usual.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .elastic {
    --string: #3a1505;
    --thumb: #fff;
    position: relative;
    display: block;
    width: min(480px, 84vw);
    color: var(--string);
    user-select: none;
    -webkit-user-select: none;

    & .elastic-head { display: flex; justify-content: space-between; font-size: 23px; font-weight: 650; }
    & output { font-variant-numeric: tabular-nums; }
    & .elastic-track { position: relative; height: 130px; }
    & svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
    & path { fill: none; stroke: var(--string); stroke-width: 5; stroke-linecap: round; }
    & circle { fill: var(--thumb); stroke: var(--string); stroke-width: 5; }
    & input {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      margin: 0;
      opacity: 0;
      cursor: grab;
      touch-action: none;
    }
    & input:active { cursor: grabbing; }
    & input:focus-visible + svg circle { stroke-width: 9; }
  }
</style>

<label class="elastic">
  <span class="elastic-head">String tension <output>60</output></span>
  <span class="elastic-track" style="display: block">
    <input type="range" min="0" max="100" value="60">
    <svg aria-hidden="true"><path /><circle r="17" /></svg>
  </span>
</label>
<script>
  {
    document.querySelectorAll('.elastic').forEach((slider) => {
      const input = slider.querySelector('input');
      const output = slider.querySelector('output');
      const svg = slider.querySelector('svg');
      const path = svg.querySelector('path');
      const thumb = svg.querySelector('circle');
      const radius = 17, limit = 48;
      let x = null, y = 0, vy = 0, pullY = 0, held = false, frame = 0;

      function step() {
        const { width, height } = svg.getBoundingClientRect();
        const mid = height / 2;
        const ratio = (input.value - input.min) / (input.max - input.min);
        const goal = radius + ratio * (width - radius * 2);
        x = x === null ? goal : x + (goal - x) * 0.5;

        // Loose while held, a stiff underdamped spring once released.
        vy = held ? (pullY - y) * 0.45 : (vy - y * 0.32) * 0.9;
        y += vy;

        const top = mid + y;
        path.setAttribute('d', `M0 ${mid} C ${x * 0.55} ${mid} ${x * 0.72} ${top} ${x} ${top} S ${x + (width - x) * 0.45} ${mid} ${width} ${mid}`);
        thumb.setAttribute('cx', x);
        thumb.setAttribute('cy', top);
        output.textContent = input.value;

        const moving = held || Math.abs(y) + Math.abs(vy) + Math.abs(goal - x) > 0.1;
        frame = moving ? requestAnimationFrame(step) : 0;
      }
      const wake = () => { frame ||= requestAnimationFrame(step); };

      input.addEventListener('input', wake);
      input.addEventListener('pointerdown', (e) => { held = true; pull(e); });
      addEventListener('pointermove', (e) => held && pull(e));
      ['pointerup', 'pointercancel'].forEach((type) => addEventListener(type, () => { held = false; }));

      function pull(e) {
        const box = svg.getBoundingClientRect();
        const offset = e.clientY - box.top - box.height / 2;
        pullY = limit * Math.tanh(offset / limit);
        wake();
      }

      new ResizeObserver(() => { x = null; wake(); }).observe(svg);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/fields/elastic-slider/), see [more fields](../README.md) or [everything in the collection](../../README.md)
