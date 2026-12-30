# Neon sign

A motel sign that buzzes on tube by tube, with a broken letter that never quite behaves. Click any part to switch it.

![Neon sign preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Pacifico, Tilt Neon.

**Make it yours:** Each tube is an SVG path with a colour. Text is drawn as real letters with a dark copy for the switched off glass.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Pacifico&amp;family=Tilt+Neon&amp;display=swap">

<style>
  .neon {
    display: grid;
    place-items: center;
    min-height: 100vh;
    background: #5b2333 repeating-linear-gradient(#0000 0 44px, #3d1622 44px 48px), repeating-linear-gradient(90deg, #0000 0 116px, #3d1622 116px 120px);
    background-blend-mode: normal;

    & svg { width: min(880px, 98vw); overflow: visible; }
    & g[role] { cursor: pointer; outline: none; } & g[role]:focus-visible { outline: 3px dashed #fff; outline-offset: 8px; }
    & .neon-off { opacity: .32; } & .neon-on { opacity: 0; transition: opacity .06s; }
    & .is-lit .neon-on { opacity: 1; filter: drop-shadow(0 0 3px var(--c)) drop-shadow(0 0 13px var(--c)) drop-shadow(0 0 34px var(--c)); }
    & .is-lit.is-weak .neon-on { opacity: .35; }
    & [data-tube] { fill: none; stroke: var(--c); stroke-width: 7; stroke-linecap: round; stroke-linejoin: round; } & .neon-on [data-core], & [data-core] { fill: none; stroke: #fff; stroke-width: 2.500; stroke-linecap: round; stroke-linejoin: round; }
    & text { text-anchor: middle; } & .neon-script { font: 150px/1 Pacifico, cursive; } & .neon-small { font: 58px/1 "Tilt Neon", "Trebuchet MS", sans-serif; }
  }
  @media (prefers-reduced-motion: reduce) { .neon .neon-on { transition: none; } }
</style>

<section class="neon"><svg viewBox="0 0 880 540"></svg></section>
<script>
  {
    document.querySelectorAll('.neon').forEach((wall) => {
      const svg = wall.querySelector('svg'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches, wait = (ms) => new Promise((done) => setTimeout(done, ms));
      const line = (d) => `<path data-tube d="${d}"/><path data-core d="${d}"/>`, words = (cls, x, y, t) => `<text class="${cls}" x="${x}" y="${y}" fill="var(--c)" stroke="var(--c)" stroke-width="3">${t}</text><text class="${cls}" x="${x}" y="${y}" fill="#fff">${t}</text>`;
      const parts = [
        { name: 'Palm tree', c: '#2dff8f', art: line('M700 420q34-120 14-226M714 194q-66-52-116 4 60-20 116-4zM714 194q66-60 122-10-64-14-122 10zM714 194q-52 0-78 66 52-22 78-66zM714 194q58 4 82 70-56-22-82-70zM714 194q-8-60 34-86 6 50-34 86z') },
        { name: 'Moon', c: '#ffd84d', art: line('M176 74a62 62 0 1 0 62 88A52 52 0 0 1 176 74z') }, { name: 'Flamingo', c: '#ff5ec4', art: line('M108 452V360M108 360q-52-10-46-52 8-34 60-26 44 8 62 44-34 40-76 34M122 282q-36-52-4-84 28-20 42 8l22 16-22 2M108 402l34 50') },
        { name: 'The word Lazy', c: '#ff4d6d', art: words('neon-script', 440, 210, 'Lazy') }, { name: 'The word Flamingo', c: '#ff5ec4', art: words('neon-script', 440, 352, 'Pink'), weak: true },
        { name: 'The word Motel', c: '#37d7ff', art: words('neon-small', 440, 446, 'Motel, rooms, pool') }, { name: 'Arrow', c: '#ffd84d', art: line('M250 494h330M580 494l-26-20M580 494l-26 20') },
      ];
      svg.innerHTML = parts.map((p, i) => `<g role="switch" tabindex="0" aria-checked="false" aria-label="${p.name}" data-i="${i}" style="--c:${p.c}"><g class="neon-off" style="--c:#c9a3ad">${p.art.replaceAll('data-core', 'data-none fill="none"').replaceAll('fill="#fff"', 'fill="none"')}</g><g class="neon-on">${p.art}</g></g>`).join('');
      const nodes = [...svg.children], lit = (i, on) => { nodes[i].classList.toggle('is-lit', on); };

      // Old tubes stutter a few times before the gas catches.
      async function start(i) {
        nodes[i].setAttribute('aria-checked', true);
        if (!calm) for (const [on, off] of [[40, 90], [70, 50], [30, 160], [110, 40]]) { lit(i, true); await wait(on); lit(i, false); await wait(off + i * 7); }
        if (nodes[i].getAttribute('aria-checked') === 'true') lit(i, true);
      }
      function flip(i) { if (nodes[i].getAttribute('aria-checked') === 'true') { nodes[i].setAttribute('aria-checked', false); lit(i, false); } else start(i); }
      svg.addEventListener('click', (event) => { const g = event.target.closest('[role]'); if (g) flip(Number(g.dataset.i)); });
      svg.addEventListener('keydown', (event) => { const g = event.target.closest('[role]'); if (g && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); flip(Number(g.dataset.i)); } });
      (async () => {
        for (const i of [3, 4, 2, 0, 1, 5, 6]) { start(i); await wait(calm ? 0 : 330); }
        const weak = nodes[parts.findIndex((p) => p.weak)];
        while (!calm) { await wait(1500 + Math.random() * 2200); for (let k = 0; k < 3 + Math.random() * 4; k++) { weak.classList.toggle('is-weak'); await wait(40 + Math.random() * 90); } weak.classList.remove('is-weak'); }
      })();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/neon-sign/), see [more animated](../README.md) or [everything in the collection](../../README.md)
