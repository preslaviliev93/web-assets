# Paint fan deck

Choose a colour from a fan of paint strips. Each one lifts out when you point at it.

![Paint fan deck preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Add shades to the `paints` array. The radio value is the hex code.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .paint {
    position: relative;
    width: 760px;
    height: 480px;
    margin: 0;
    padding: 0;
    border: 0;
    color: #22201d;

    & legend { width: 100%; padding: 0; text-align: center; font-size: 27px; }
    & output { position: absolute; left: 0; right: 0; bottom: 0; z-index: 40; text-align: center; font-size: 23px; pointer-events: none; }
    & label {
      position: absolute;
      left: 50%;
      bottom: 78px;
      width: 92px;
      height: 312px;
      margin-left: -46px;
      border-radius: 9px;
      background: linear-gradient(var(--c) 74%, #fff 74%);
      box-shadow: 0 2px 7px #0004;
      transform-origin: 50% calc(100% - 24px);
      transform: rotate(var(--turn)) translateY(var(--lift, 0px));
      transition: transform .3s cubic-bezier(.3, 1.4, .5, 1);
      cursor: pointer;
    }
    & label::after { content: ""; position: absolute; left: 50%; bottom: 17px; width: 14px; height: 14px; margin-left: -7px; border-radius: 50%; background: #7b7f83; box-shadow: inset 0 1px 3px #0008; }
    & label span { position: absolute; left: 9px; right: 6px; bottom: 44px; font-size: 14px; line-height: 1.1; }
    & label:hover { --lift: -20px; }
    & label:has(:checked) { --lift: -42px; }
    & label:has(:focus-visible) { outline: 3px solid #22201d; outline-offset: 2px; }
    & input { position: absolute; opacity: 0; }
    @media (max-width: 800px) { zoom: .46; }
  }
  @media (prefers-reduced-motion: reduce) { .paint label { transition: none; } }
</style>

<fieldset class="paint">
  <legend>Pick a colour for the hallway</legend>
  <output></output>
</fieldset>
<script>
  {
    document.querySelectorAll('.paint').forEach((deck) => {
      const paints = [
        ['Brick dust', '#a4432e'], ['Peach skin', '#ee8a65'], ['Butter dish', '#f4c95d'], ['Old piano', '#d9c7a0'], ['Pea shoot', '#9cbf6b'],
        ['Wet moss', '#4f7d4a'], ['Sea glass', '#8fcabd'], ['Harbour', '#3a7d8c'], ['Rain cloud', '#8fa3b5'], ['Night bus', '#2f4468'],
        ['Plum stone', '#6b4272'], ['Rhubarb', '#d3607f'], ['Rose tin', '#f0b7bd'],
      ];
      const output = deck.querySelector('output');
      const spread = 124;

      paints.forEach(([name, color], i) => {
        const strip = document.createElement('label');
        strip.style.setProperty('--c', color);
        strip.style.setProperty('--turn', `${(i / (paints.length - 1) - 0.5) * spread}deg`);
        strip.innerHTML = `<input type="radio" name="paint" value="${color}" ${i === 6 ? 'checked' : ''}><span>${name}</span>`;
        output.before(strip);
      });

      function show() {
        const picked = deck.querySelector(':checked');
        output.textContent = `${picked.parentElement.textContent.trim()}, ${picked.value}`;
        // Tint the page a little, so you can judge the shade.
        document.body.style.background = `color-mix(in oklab, ${picked.value} 32%, white)`;
      }
      deck.addEventListener('change', show);
      show();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/fields/paint-fan/), see [more fields](../README.md) or [everything in the collection](../../README.md)
