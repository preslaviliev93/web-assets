# Paint mixer

Squeeze cyan, magenta and yellow into a bowl and mix any colour. It tells you what you made.

![Paint mixer preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Outfit.

**Make it yours:** Read the result from the hidden input named `colour`. The mix works like paint, so more of everything gets darker.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;700&amp;display=swap">

<style>
  .mixer {
    display: grid;
    grid-template-columns: 1fr 380px;
    align-items: center;
    gap: 50px;
    width: min(820px, 92vw);
    color: #1c2230;
    font: 500 19px/1.3 Outfit, "Trebuchet MS", sans-serif;

    & .mixer-tubes { display: grid; gap: 24px; }
    & label { display: grid; grid-template-columns: 1fr auto; gap: 9px; }
    & input[type="range"] { grid-column: 1 / -1; appearance: none; width: 100%; height: 46px; margin: 0; border-radius: 8px 23px 23px 8px; background: linear-gradient(90deg, var(--c) calc(var(--v) * 1%), #dfe4ec 0); cursor: pointer; }
    & input::-webkit-slider-thumb { -webkit-appearance: none; width: 26px; height: 60px; border-radius: 7px; background: #1c2230; box-shadow: 0 4px 0 #0003; }
    & input::-moz-range-thumb { width: 26px; height: 60px; border: 0; border-radius: 7px; background: #1c2230; }
    & input:focus-visible { outline: 3px solid #1c2230; outline-offset: 9px; }
    & svg { display: block; width: 100%; overflow: visible; }
    & .mixer-swirl { transform-origin: 190px 150px; animation: mixer-turn 16s linear infinite; }
    & .mixer-spoon { transform-origin: 190px 150px; }
    & output { display: flex; justify-content: space-between; align-items: baseline; margin-top: 14px; font-size: 27px; font-weight: 700; }
    & output small { font-size: 19px; font-weight: 500; font-variant-numeric: tabular-nums; }
    @media (max-width: 760px) { grid-template-columns: min(340px, 86vw); justify-content: center; gap: 22px; & .mixer-tubes { order: 1; gap: 14px; } & svg { width: 74%; margin: auto; } }
  }
  @keyframes mixer-turn { to { transform: rotate(360deg); } }
  @media (prefers-reduced-motion: reduce) { .mixer * { animation: none !important; } }
</style>

<div class="mixer">
  <div class="mixer-tubes">
    <label style="--c: #00a9e0">Cyan <span></span><input type="range" min="0" max="100" value="15"></label>
    <label style="--c: #e6007e">Magenta <span></span><input type="range" min="0" max="100" value="55"></label>
    <label style="--c: #ffde00">Yellow <span></span><input type="range" min="0" max="100" value="80"></label>
  </div>
  <div>
    <svg viewBox="0 0 380 300" aria-hidden="true">
      <ellipse cx="196" cy="166" rx="172" ry="132" fill="#d3dae5" />
      <ellipse cx="190" cy="150" rx="172" ry="138" fill="#fff" /><ellipse cx="190" cy="150" rx="172" ry="138" fill="none" stroke="#c6cfdc" stroke-width="4" />
      <clipPath id="mixer-bowl"><ellipse cx="190" cy="152" rx="142" ry="112" /></clipPath>
      <g clip-path="url(#mixer-bowl)"><path class="mixer-paint" d="M0 0h380v300H0z" /><g class="mixer-swirl" fill="none" stroke-linecap="round"></g></g>
      <g transform="rotate(38 190 150)"><path d="M181 150h18v-190h-18z" fill="#c78a52" /><ellipse cx="190" cy="160" rx="24" ry="36" fill="#a96d37" /></g>
    </svg>
    <output><span></span><small></small></output>
  </div>
  <input type="hidden" name="colour">
</div>
<script>
  {
    document.querySelectorAll('.mixer').forEach((mixer) => {
      const tubes = [...mixer.querySelectorAll('[type="range"]')], swirl = mixer.querySelector('.mixer-swirl');
      const names = { 'Empty bowl': '#ffffff', 'Lemon': '#fff23d', 'Mango': '#ffa62b', 'Tomato': '#e8402a', 'Pumpkin': '#ea7a1e', 'Rust': '#c4602a', 'Brick': '#a5422f', 'Coral': '#ff8a72', 'Bubblegum': '#ff8fc8', 'Raspberry': '#d81b6a', 'Plum': '#7a1f6b', 'Lavender': '#b79be8', 'Violet': '#5b35b5', 'Ink': '#1f2a6b', 'Sky': '#8fd3f5', 'Pool': '#1fa9dd', 'Lagoon': '#1b8f8d', 'Mint': '#a8ecc9', 'Lime': '#a9d72f', 'Leaf': '#3f9b3f', 'Pine': '#1f4d2f', 'Mustard': '#c99b1d', 'Chocolate': '#5a3420', 'Sand': '#e8d3a6', 'Slate': '#6b7280', 'Tar': '#15130f' };
      const parts = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

      // Each paint lets some red, green and blue through. Layers multiply, like real pigment.
      const paints = [[.02, .62, .87], [.9, .03, .47], [1, .86, .02]];
      function mix(amounts) {
        return [0, 1, 2].map((channel) => Math.round(255 * paints.reduce((light, paint, i) => light * (1 - amounts[i] * (1 - paint[channel])), 1)));
      }
      const hex = (rgb) => `#${rgb.map((v) => v.toString(16).padStart(2, '0')).join('')}`;

      function draw() {
        const amounts = tubes.map((tube) => tube.value / 100), rgb = mix(amounts), colour = hex(rgb);
        tubes.forEach((tube) => {
          tube.style.setProperty('--v', tube.value);
          tube.parentElement.querySelector('span').textContent = `${tube.value}%`;
        });
        const far = (name) => { const [r, g, b] = parts(names[name]); return 2 * (r - rgb[0]) ** 2 + 4 * (g - rgb[1]) ** 2 + 3 * (b - rgb[2]) ** 2; };
        const name = Object.keys(names).reduce((best, n) => (far(n) < far(best) ? n : best));
        mixer.querySelector('.mixer-paint').setAttribute('fill', colour);
        mixer.querySelector('output span').textContent = name;
        mixer.querySelector('output small').textContent = colour;
        mixer.querySelector('[name="colour"]').value = colour;
        // Ribbons of the paints that are not fully stirred in yet.
        swirl.innerHTML = tubes.map((tube, i) => {
          if (!amounts[i]) return '';
          const bent = hex(mix(amounts.map((a, j) => (j === i ? Math.min(1, a + .25) : a * .75))));
          const line = Array.from({ length: 46 }, (_, k) => {
            const angle = k * .2 + i * 2.1, r = 30 + k * 2.3;
            return `${(190 + Math.cos(angle) * r).toFixed(1)} ${(150 + Math.sin(angle) * r * .82).toFixed(1)}`;
          });
          return `<path d="M${line.join('L')}" stroke="${bent}" stroke-width="${5 + amounts[i] * 12}"/>`;
        }).join('');
      }
      mixer.addEventListener('input', draw);
      draw();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/fields/paint-mixer/), see [more fields](../README.md) or [everything in the collection](../../README.md)
