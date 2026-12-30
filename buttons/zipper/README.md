# Zipper button

The fabric unzips from left to right and shows what is underneath. Click again to close it.

![Zipper button preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Put the hidden content in `.zip-inside`. The `--cloth` and `--lining` colours do the rest.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .zip {
    --cloth: #28527a;
    --lining: #ffce54;
    position: relative;
    width: 340px;
    height: 130px;
    padding: 0;
    border: 0;
    border-radius: 18px;
    overflow: hidden;
    background: var(--lining);
    color: #fff;
    font: inherit;
    cursor: pointer;
    box-shadow: 0 16px 20px -12px #1c3a2a99;

    & svg { position: absolute; inset: 0; width: 100%; height: 100%; }
    & .zip-cloth { fill: var(--cloth); }
    & .zip-seam { fill: none; stroke: #ffffff59; stroke-width: 2; stroke-dasharray: 7 5; }
    & .zip-teeth { fill: none; stroke: #e8edf0; stroke-width: 9; stroke-dasharray: 4 3; }
    & .zip-pull { fill: #e8edf0; stroke: #8b9aa5; stroke-width: 2; }
    & .zip-inside { position: absolute; inset: 0; display: grid; place-content: center start; padding-left: 26px; color: #4a3200; font-size: 22px; font-weight: 700; text-align: left; }
    & .zip-label { position: absolute; left: 0; right: 0; top: 20px; font-size: 20px; font-weight: 700; transition: opacity .2s; }
    &[aria-expanded="true"] .zip-label { opacity: 0; }
    &:focus-visible { outline: 3px solid #28527a; outline-offset: 5px; }
  }
</style>

<button class="zip" aria-expanded="false">
  <span class="zip-inside">Code: WARM20</span>
  <svg viewBox="0 0 340 130" aria-hidden="true">
    <path class="zip-cloth" data-top /><path class="zip-cloth" data-bottom />
    <path class="zip-seam" d="M0 10H340M0 120H340" />
    <path class="zip-teeth" data-teeth />
    <g data-pull><rect class="zip-pull" x="-9" y="-13" width="24" height="26" rx="6" /><rect class="zip-pull" x="9" y="-6" width="34" height="12" rx="6" /></g>
  </svg>
  <span class="zip-label">Unzip your discount</span>
</button>
<script>
  {
    document.querySelectorAll('.zip').forEach((zip) => {
      const part = (name) => zip.querySelector(`[data-${name}]`);
      const width = 340, middle = 72, start = 24, end = 296;
      let x = start, goal = start, frame = 0;

      function draw() {
        // The further the slider travels, the wider the left side opens.
        const open = ((x - start) / (end - start)) * 62;
        part('top').setAttribute('d', `M0 0H${width}V${middle}H${x}Q${x * 0.5} ${middle - open * 0.35} 0 ${middle - open}Z`);
        part('bottom').setAttribute('d', `M0 130H${width}V${middle}H${x}Q${x * 0.5} ${middle + open * 0.3} 0 ${middle + open * 0.85}Z`);
        part('teeth').setAttribute('d', `M0 ${middle - open}Q${x * 0.5} ${middle - open * 0.35} ${x} ${middle}H${width}M0 ${middle + open * 0.85}Q${x * 0.5} ${middle + open * 0.3} ${x} ${middle}`);
        part('pull').setAttribute('transform', `translate(${x} ${middle})`);
      }
      function step() {
        x += (goal - x) * 0.1;
        if (Math.abs(goal - x) < 0.4) x = goal;
        draw();
        frame = x === goal ? 0 : requestAnimationFrame(step);
      }
      zip.addEventListener('click', () => {
        const open = zip.getAttribute('aria-expanded') !== 'true';
        zip.setAttribute('aria-expanded', open);
        goal = open ? end : start;
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) x = goal;
        frame ||= requestAnimationFrame(step);
      });
      draw();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/zipper/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
