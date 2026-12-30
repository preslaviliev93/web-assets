# Thermometer slider

Drag the mercury up a glass thermometer. The scale switches between Celsius and Fahrenheit.

![Thermometer slider preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** The hidden range always stores Celsius. Set `min`, `max` and the comfort zone in the markup.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .thermo {
    display: grid;
    grid-template-columns: 150px 270px;
    align-items: center;
    gap: 44px;
    color: #15383a;

    & .thermo-glass { position: relative; height: 410px; }
    & svg { width: 100%; height: 100%; overflow: visible; }
    & svg text { font-size: 15px; fill: #15383a; }
    & [data-mercury], & [data-bulb] { transition: fill .2s; }
    & input { position: absolute; left: 32px; top: 14px; width: 52px; height: 310px; margin: 0; opacity: 0; writing-mode: vertical-lr; direction: rtl; cursor: grab; touch-action: none; }
    &:has(input:focus-visible) svg [data-tube] { stroke: #15383a; stroke-width: 7; }
    & label { font-size: 22px; font-weight: 650; }
    & output { display: block; font-size: 74px; font-weight: 700; line-height: 1.15; letter-spacing: -.03em; font-variant-numeric: tabular-nums; }
    & p { min-height: 54px; margin: 0 0 14px; font-size: 19px; line-height: 1.4; }
    & button { padding: 11px 18px; border: 2px solid #15383a; border-radius: 10px; background: none; color: inherit; font: inherit; font-size: 17px; cursor: pointer; }
    & button:hover { background: #15383a; color: #fff; }
    & button:focus-visible { outline: 3px solid #e4572e; outline-offset: 3px; }
    @media (max-width: 520px) { grid-template-columns: 110px 1fr; gap: 14px; padding: 0 14px; & output { font-size: 52px; } }
  }
</style>

<div class="thermo">
  <div class="thermo-glass">
    <svg viewBox="0 0 150 410" aria-hidden="true">
      <path data-tube d="M36 34a22 22 0 0 1 44 0v282a44 44 0 1 1-44 0z" fill="#fff" stroke="#7fa9aa" stroke-width="5" />
      <rect data-zone x="86" width="7" rx="3.5" fill="#2f9e6b" />
      <rect data-mercury x="48" width="20" rx="10" />
      <circle data-bulb cx="58" cy="354" r="32" />
      <path d="M46 40v240" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7" />
      <g data-scale></g>
    </svg>
    <input id="thermo-input" type="range" min="10" max="50" step="0.5" value="38" data-low="36" data-high="40">
  </div>
  <div>
    <label for="thermo-input">Bath water</label>
    <output for="thermo-input"></output>
    <p></p>
    <button type="button">Show Fahrenheit</button>
  </div>
</div>
<script>
  {
    document.querySelectorAll('.thermo').forEach((field) => {
      const input = field.querySelector('input'), button = field.querySelector('button');
      const $ = (name) => field.querySelector(`[data-${name}]`);
      const [min, max, low, high] = [input.min, input.max, input.dataset.low, input.dataset.high].map(Number);
      const top = 28, bottom = 312;
      const y = (c) => bottom - ((c - min) / (max - min)) * (bottom - top);
      let imperial = false;
      const convert = (c) => (imperial ? c * 1.8 + 32 : c);

      function render() {
        const c = Number(input.value);
        const color = c < low ? '#3d85c6' : c > high ? '#d62f2f' : '#e8743b';
        $('mercury').setAttribute('y', y(c));
        $('mercury').setAttribute('height', 350 - y(c));
        $('mercury').setAttribute('fill', color);
        $('bulb').setAttribute('fill', color);
        $('zone').setAttribute('y', y(high));
        $('zone').setAttribute('height', y(low) - y(high));
        $('scale').innerHTML = Array.from({ length: (max - min) / 5 + 1 }, (_, i) => min + i * 5).map((t) => `<path d="M98 ${y(t)}h${t % 10 ? 7 : 13}" stroke="#15383a" stroke-width="2"/>${t % 10 ? '' : `<text x="118" y="${y(t) + 5}">${Math.round(convert(t))}</text>`}`).join('');
        const reading = `${convert(c).toFixed(imperial ? 0 : 1).replace('.0', '')}°${imperial ? 'F' : 'C'}`;
        field.querySelector('output').textContent = reading;
        input.setAttribute('aria-valuetext', reading);
        field.querySelector('p').textContent = c < 24 ? 'Good for penguins. Add hot water.' : c < low ? 'A little cool still.' : c > 43 ? 'Too hot. Let it cool before you get in.' : c > high ? 'Hot. Test it with your elbow.' : 'Just right. In you go.';
      }
      input.addEventListener('input', render);
      button.addEventListener('click', () => { imperial = !imperial; button.textContent = imperial ? 'Show Celsius' : 'Show Fahrenheit'; render(); });
      render();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/fields/bath-thermometer/), see [more fields](../README.md) or [everything in the collection](../../README.md)
