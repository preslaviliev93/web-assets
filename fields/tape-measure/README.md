# Tape measure slider

Pull the case along and the tape comes out of it, with real centimetre marks to read.

![Tape measure slider preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Archivo.

**Make it yours:** Set `max` and `value` on the range input. The marks are drawn to match, and `data-unit` changes the label.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@112,600;112,800&amp;display=swap">

<style>
  .tape {
    --case: 132px;
    position: relative;
    width: min(690px, 94vw);
    height: 190px;
    color: #10131a;
    font: 600 17px/1.2 Archivo, "Arial Narrow", sans-serif;

    & > label { display: block; margin-bottom: 26px; color: #fff; font-size: 23px; font-weight: 800; }
    & .tape-row { position: relative; height: var(--case); user-select: none; -webkit-user-select: none; }
    & .tape-strip, & .tape-case { pointer-events: none; }
    & .tape-strip { position: absolute; left: 0; bottom: 14px; height: 46px; width: calc((100% - var(--case)) * var(--at) + 20px); overflow: hidden; background: #ffd629; box-shadow: 0 4px 0 #0003; }
    & .tape-strip svg { display: block; height: 46px; }
    & .tape-strip::before { content: ""; position: absolute; z-index: 1; inset: 0 auto 0 0; width: 7px; background: #aeb6c4; }
    & .tape-case { position: absolute; left: calc((100% - var(--case)) * var(--at)); bottom: 0; width: var(--case); height: var(--case); box-sizing: border-box; border-radius: 40px 46px 14px 10px; background: #14171f; box-shadow: 0 7px 0 #0003; display: grid; place-items: center; }
    & output { display: grid; place-content: center; width: 88px; height: 88px; border-radius: 50%; background: #ffd629; text-align: center; font-size: 32px; font-weight: 800; line-height: 1; }
    & output small { display: block; margin-top: 2px; font-size: 15px; font-weight: 600; }
    & input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: grab; touch-action: pan-y; }
    & input::-webkit-slider-thumb { width: var(--case); height: var(--case); -webkit-appearance: none; }
    & input::-moz-range-thumb { width: var(--case); height: var(--case); border: 0; }
    & input:active { cursor: grabbing; }
    & input:focus-visible ~ .tape-case { outline: 4px solid #fff; outline-offset: 4px; }
    @media (max-width: 480px) { --case: 104px; & output { width: 74px; height: 74px; font-size: 26px; } }
  }
</style>

<div class="tape" data-unit="cm">
  <label for="tape-input">How wide is the shelf?</label>
  <div class="tape-row">
    <input id="tape-input" type="range" name="width" min="0" max="60" step="0.5" value="32">
    <div class="tape-strip" aria-hidden="true"></div>
    <div class="tape-case"><output for="tape-input"></output></div>
  </div>
</div>
<script>
  {
    document.querySelectorAll('.tape').forEach((tape) => {
      const input = tape.querySelector('input'), strip = tape.querySelector('.tape-strip'), output = tape.querySelector('output');
      const max = Number(input.max), unit = tape.dataset.unit;

      function rule() {
        // One centimetre on the tape is exactly one step of slider travel.
        const cm = (input.clientWidth - tape.querySelector('.tape-case').clientWidth) / max;
        const label = cm < 9 ? 10 : 5;
        let marks = '', numbers = '';
        for (let half = 1; half <= max * 2 + 6; half++) {
          const n = half / 2;
          if (cm < 6 && half % 2) continue;
          marks += `M${(n * cm).toFixed(1)} 0v${n % 5 === 0 ? 20 : half % 2 ? 7 : 12}`;
          if (n % label === 0) numbers += `<text x="${n * cm}" y="38" text-anchor="middle" fill="${n % 10 ? '#10131a' : '#d0212e'}">${n}</text>`;
        }
        strip.innerHTML = `<svg width="${(max + 4) * cm}" height="46"><path d="${marks}" stroke="#10131a" stroke-width="1.5"/>${numbers}</svg>`;
      }
      function draw() {
        tape.style.setProperty('--at', input.value / max);
        output.innerHTML = `${Number(input.value)}<small>${unit}</small>`;
      }
      input.addEventListener('input', draw);
      new ResizeObserver(rule).observe(tape);
      draw();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/fields/tape-measure/), see [more fields](../README.md) or [everything in the collection](../../README.md)
