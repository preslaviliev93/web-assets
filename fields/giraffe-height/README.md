# Giraffe height

A height picker where the giraffe stretches its neck to match. Shows centimetres and feet.

![Giraffe height preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Lilita One.

**Make it yours:** Set the range with `min` and `max` on the input. The neck follows `--at`, a number from 0 to 1.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lilita+One&amp;display=swap">

<style>
  .giraffe {
    position: relative;
    display: grid;
    grid-template-columns: 1fr 74px 190px;
    align-items: end;
    gap: 26px;
    width: min(620px, 94vw);
    height: 470px;
    padding-bottom: 30px;
    box-sizing: border-box;
    color: #4b2a12;
    font: 21px/1.2 "Lilita One", "Arial Black", sans-serif;

    & svg { width: 100%; height: 440px; overflow: visible; }
    & .giraffe-head { transform: translateY(calc(var(--at) * -190px)); transition: transform .35s cubic-bezier(.3, 1.6, .5, 1); }
    & .giraffe-neck { transform-origin: 0 300px; transform: scaleY(calc((40 + var(--at) * 190) / 230)); transition: transform .35s cubic-bezier(.3, 1.6, .5, 1); }
    & .giraffe-stick { position: relative; height: 380px; border-radius: 8px; background: repeating-linear-gradient(0deg, #4b2a12 0 3px, #0000 3px 38px) 100% 0 / 26px 100% no-repeat, #fff; box-shadow: 5px 5px 0 #0001; }
    & input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; writing-mode: vertical-lr; direction: rtl; appearance: none; background: none; cursor: ns-resize; touch-action: none; }
    & input::-webkit-slider-thumb { -webkit-appearance: none; width: var(--thumb, 86px); height: 24px; border: 0; border-radius: 12px; background: #e4442f; box-shadow: 0 4px 0 #0003; }
    & input::-moz-range-thumb { width: var(--thumb, 86px); height: 24px; border: 0; border-radius: 12px; background: #e4442f; }
    & input:focus-visible { outline: 4px solid #4b2a12; outline-offset: 4px; }
    & .giraffe-text { align-self: center; }
    & output { display: block; margin: 9px 0 4px; font-size: 50px; line-height: 1; }
    @media (max-width: 560px) { --thumb: 66px; grid-template-columns: 1fr 60px 112px; gap: 14px; & output { font-size: 31px; } font-size: 18px; }
  }
  @media (prefers-reduced-motion: reduce) { .giraffe * { transition: none !important; } }
</style>

<div class="giraffe">
  <svg viewBox="0 0 240 440" aria-hidden="true" preserveAspectRatio="xMidYMax meet">
    <g fill="#f6b73c"><path d="M52 300q0-26 34-26h84q34 0 34 30v34q0 14-16 14v88h-20v-84h-66v84H82v-84q-30-4-30-36z" /></g>
    <path d="M50 304q-24 10-20 44" fill="none" stroke="#f6b73c" stroke-width="8" stroke-linecap="round" /><circle cx="30" cy="352" r="9" fill="#7a4317" />
    <g fill="#c4752a"><path d="M72 292l20-6 10 16-14 14-18-8zM116 288h22l4 18-18 8-12-12zM84 326l18-6 6 14-14 8zM128 324l20-4 4 16-18 6z" /><path d="M82 424h20v16H82zM168 424h20v16h-20z" /></g>
    <g class="giraffe-neck"><path d="M152 300V70h42v230z" fill="#f6b73c" /><path d="M150 300V70h8v230z" fill="#7a4317" /><g fill="#c4752a"><path d="M168 90h18v26h-18zM162 134h16v26h-16zM176 172h18v26h-18zM162 206h16v26h-16zM174 246h18v26h-18z" /></g></g>
    <g class="giraffe-head">
      <path d="M160 224v-24M182 224v-24" stroke="#f6b73c" stroke-width="7" /><circle cx="160" cy="198" r="7" fill="#7a4317" /><circle cx="182" cy="198" r="7" fill="#7a4317" />
      <path d="M150 234l-26-12q0 20 24 24z" fill="#f6b73c" />
      <path d="M148 266q-6-46 26-46 24 0 30 16l28 12q10 6 6 18-4 10-20 10h-34z" fill="#f6b73c" /><path d="M214 244l18 5q9 6 6 17-4 10-20 10h-8q-8-18 4-32z" fill="#ffdf9b" />
      <circle cx="180" cy="238" r="5" fill="#33190a" /><circle cx="227" cy="256" r="3" fill="#7a4317" /><path d="M214 270q8 2 14-2" stroke="#7a4317" stroke-width="3" fill="none" stroke-linecap="round" />
    </g>
  </svg>
  <div class="giraffe-stick"><input type="range" id="giraffe-input" name="height" min="100" max="210" value="172"></div>
  <div class="giraffe-text"><label for="giraffe-input">How tall are you?</label><output for="giraffe-input"></output><span></span></div>
</div>
<script>
  {
    document.querySelectorAll('.giraffe').forEach((field) => {
      const input = field.querySelector('input');
      function draw() {
        const cm = Number(input.value), inches = Math.round(cm / 2.54);
        field.style.setProperty('--at', (cm - input.min) / (input.max - input.min));
        field.querySelector('output').textContent = `${cm} cm`;
        field.querySelector('.giraffe-text span').textContent = `${Math.floor(inches / 12)} ft ${inches % 12} in`;
      }
      input.addEventListener('input', draw);
      draw();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/fields/giraffe-height/), see [more fields](../README.md) or [everything in the collection](../../README.md)
