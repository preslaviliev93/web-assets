# Lava lamp

Blobs of wax stretch, split and merge. Drag the heat up for a livelier lamp.

![Lava lamp preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** The goo is one SVG filter over plain circles. Change `--wax` and `--liquid` for a new mood.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .lava {
    --wax: #ff5d8f;
    --liquid: #7a1fa2;
    display: grid;
    justify-items: center;
    color: #ffe3ee;

    & > svg { height: 410px; overflow: visible; filter: drop-shadow(0 0 60px color-mix(in oklab, var(--wax) 55%, transparent)); }
    & .lava-wax { fill: var(--wax); filter: url(#lava-goo); }
    & label { display: flex; align-items: center; gap: 16px; font-size: 18px; }
    & input { width: 190px; height: 40px; margin: 0; accent-color: var(--wax); cursor: pointer; }
    & input:focus-visible { outline: 3px solid #ffe3ee; outline-offset: 2px; border-radius: 6px; }
  }
</style>

<div class="lava">
  <svg viewBox="0 0 220 420" role="img" aria-label="Lava lamp">
    <defs>
      <filter id="lava-goo" x="-20%" y="-10%" width="140%" height="120%"><feGaussianBlur stdDeviation="9" /><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10" /></filter>
      <clipPath id="lava-glass"><path d="M78 44h64l34 246q2 24-20 24H64q-22 0-20-24z" /></clipPath>
      <linearGradient id="lava-metal"><stop stop-color="#8d6a3a" /><stop offset=".35" stop-color="#ffe9b8" /><stop offset="1" stop-color="#7a5526" /></linearGradient>
    </defs>
    <path d="M78 44h64l34 246q2 24-20 24H64q-22 0-20-24z" fill="var(--liquid)" />
    <g clip-path="url(#lava-glass)"><g class="lava-wax"><rect x="30" y="296" width="160" height="40" /><rect x="60" y="34" width="100" height="18" /></g></g>
    <path d="M88 60 62 268" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".3" />
    <path d="M84 6h52l8 42H76zM46 308h128l-22 52 26 54H42l26-54z" fill="url(#lava-metal)" />
  </svg>
  <label>Heat <input type="range" min="0.2" max="3" step="0.1" value="1"></label>
</div>
<script>
  {
    document.querySelectorAll('.lava').forEach((lamp) => {
      const wax = lamp.querySelector('.lava-wax'), input = lamp.querySelector('input');
      const blobs = Array.from({ length: 9 }, (_, i) => {
        const node = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        wax.append(node);
        return { node, r: 14 + ((i * 7) % 5) * 4.5, x: 70 + ((i * 37) % 80), y: 80 + ((i * 53) % 220), speed: 0, warm: (i % 4) / 4, phase: i * 1.7 };
      });
      let last = performance.now();

      function step(now) {
        const s = Math.min(0.05, (now - last) / 1000) * input.value; last = now;
        blobs.forEach((b) => {
          // Wax warms at the bottom and cools at the top, so it rises and sinks by itself.
          b.warm += ((b.y > 270 ? 1.1 : b.y < 100 ? -0.1 : b.warm) - b.warm) * s * 0.55;
          b.speed += ((0.5 - b.warm) * 90 - b.speed) * s * 1.4;
          b.y = Math.max(52, Math.min(316, b.y + b.speed * s));
          const half = 26 + ((b.y - 44) / 246) * 32; // the glass gets wider lower down
          const x = 110 + Math.sin(now / 2600 * Math.sqrt(input.value) + b.phase) * Math.max(4, half - b.r * 0.7);
          b.x += (x - b.x) * Math.min(1, s * 0.9);
          b.node.setAttribute('cx', b.x); b.node.setAttribute('cy', b.y); b.node.setAttribute('r', b.r);
        });
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/lava-lamp/), see [more animated](../README.md) or [everything in the collection](../../README.md)
