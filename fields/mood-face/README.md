# Mood face rating

A rating slider with a face that changes expression all the way from furious to delighted.

![Mood face rating preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Everything is calculated from one number, so you can use any range. Edit `words` for your own labels.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .mood {
    display: grid;
    justify-items: center;
    gap: 16px;
    color: #2a1f33;

    & svg { width: 226px; overflow: visible; }
    & .mood-line { fill: none; stroke: #2a1f33; stroke-width: 7; stroke-linecap: round; }
    & label { font-size: 24px; font-weight: 700; }
    & input { width: min(360px, 80vw); height: 34px; margin: 0; appearance: none; background: linear-gradient(#2a1f33 0 0) 50% / 100% 6px no-repeat; border-radius: 3px; cursor: pointer; }
    & input::-webkit-slider-thumb { appearance: none; width: 34px; height: 34px; border: 6px solid #2a1f33; border-radius: 50%; background: #fff; }
    & input::-moz-range-thumb { width: 22px; height: 22px; border: 6px solid #2a1f33; border-radius: 50%; background: #fff; }
    & input:focus-visible { outline: 3px solid #2a1f33; outline-offset: 5px; }
    & output { font-size: 21px; }
  }
</style>

<div class="mood">
  <label for="mood-input">How was your stay?</label>
  <svg viewBox="-110 -110 220 220" aria-hidden="true">
    <circle r="104" data-skin />
    <g fill="#2a1f33"><ellipse data-eye cx="-36" cy="-14" rx="9" /><ellipse data-eye cx="36" cy="-14" rx="9" /></g>
    <path class="mood-line" data-brows />
    <path class="mood-line" data-mouth />
    <path data-tear d="M-46 6q-11 17 0 22 12-5 0-22z" fill="#5aa9e6" />
  </svg>
  <input id="mood-input" type="range" min="0" max="100" value="78">
  <output for="mood-input"></output>
</div>
<script>
  {
    document.querySelectorAll('.mood').forEach((field) => {
      const input = field.querySelector('input');
      const $ = (name) => field.querySelector(`[data-${name}]`);
      const words = ['Never again', 'Not great', 'It was fine', 'Really nice', 'Best night in years'];
      const mix = (a, b, t) => a + (b - a) * t;

      function render() {
        const t = (input.value - input.min) / (input.max - input.min);
        const smile = mix(-1, 1, t);
        const joy = Math.max(0, (t - 0.72) / 0.28), rage = Math.max(0, (0.3 - t) / 0.3);
        const hue = mix(12, 48, Math.min(1, t * 1.3)) + joy * 4;

        $('skin').setAttribute('fill', `hsl(${hue} ${mix(78, 96, t)}% 62%)`);
        document.body.style.background = `hsl(${mix(350, 165, t)} 48% 83%)`;
        // Corners go up as the middle goes down. High scores open the mouth.
        const corner = 40 - smile * 14, middle = 40 + smile * 30, open = joy * 26;
        $('mouth').setAttribute('d', `M-42 ${corner}Q0 ${middle} 42 ${corner}${joy ? `Q0 ${middle + open * 2} -42 ${corner}` : ''}`);
        $('mouth').style.fill = joy ? '#8c2f39' : 'none';
        field.querySelectorAll('[data-eye]').forEach((eye) => eye.setAttribute('ry', mix(13, 9, rage) - joy * 4));
        const lift = -44 - joy * 9 + rage * 12;
        $('brows').setAttribute('d', `M-54 ${lift - rage * 12}L-22 ${lift + rage * 10 - (1 - t) * 4}M54 ${lift - rage * 12}L22 ${lift + rage * 10 - (1 - t) * 4}`);
        $('tear').style.opacity = t > 0.3 && t < 0.42 ? 1 : 0;
        const word = words[Math.min(words.length - 1, Math.floor(t * words.length))];
        field.querySelector('output').textContent = word;
        input.setAttribute('aria-valuetext', word);
      }
      input.addEventListener('input', render);
      render();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/fields/mood-face/), see [more fields](../README.md) or [everything in the collection](../../README.md)
