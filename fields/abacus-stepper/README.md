# Abacus counter

Set a number by pushing beads along two rods, or type it. Both stay in step.

![Abacus counter preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** The number input holds the value. Beads count tens on the top rod and ones on the bottom.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .abacus {
    --wood: #9a5b34;
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: center;
    gap: 18px 30px;
    color: #2b2118;

    & label { font-size: 25px; }
    & input { width: 92px; height: 58px; box-sizing: border-box; border: 3px solid var(--wood); border-radius: 10px; background: #fff; color: inherit; font: inherit; font-size: 30px; text-align: center; appearance: textfield; -moz-appearance: textfield; }
    & input::-webkit-inner-spin-button { display: none; }
    & .abacus-frame { grid-column: 1 / -1; width: min(520px, 88vw); box-sizing: border-box; padding: 16px 0; border: 16px solid var(--wood); border-width: 14px 20px; border-radius: 14px; background: #f7ecdb; box-shadow: 0 20px 24px -16px #2d4a5e99, inset 0 3px 6px #0003; }
    & .abacus-rod { position: relative; height: 72px; background: linear-gradient(#0000 33px, #7a838a 33px 39px, #0000 39px); }
    & .abacus-rod button {
      position: absolute;
      left: calc(var(--i) * 7.6%);
      top: 8px;
      width: 7.6%;
      height: 56px;
      padding: 0;
      border: 0;
      border-radius: 40% / 50%;
      background: radial-gradient(ellipse at 50% 24%, #fff9, #0000 45%), var(--bead);
      box-shadow: inset -3px -5px 6px #0003;
      transform: translateX(calc(var(--away, 1) * 416%));
      transition: transform .28s calc(var(--i) * 12ms) cubic-bezier(.3, 1.2, .5, 1);
      cursor: pointer;
    }
    & .abacus-rod button.is-on { --away: 0; }
    & :focus-visible { outline: 3px solid #2b2118; outline-offset: 2px; }
  }
  @media (prefers-reduced-motion: reduce) { .abacus button { transition: none !important; } }
</style>

<div class="abacus">
  <label for="abacus-input">How many eggs?</label>
  <input id="abacus-input" type="number" min="0" max="99" value="24">
  <div class="abacus-frame">
    <div class="abacus-rod" data-unit="10" style="--bead: #d1495b" role="group" aria-label="Tens"></div>
    <div class="abacus-rod" data-unit="1" style="--bead: #2e8b7a" role="group" aria-label="Ones"></div>
  </div>
</div>
<script>
  {
    document.querySelectorAll('.abacus').forEach((field) => {
      const input = field.querySelector('input');
      const rods = [...field.querySelectorAll('.abacus-rod')];
      const digit = (unit) => Math.floor(input.value / unit) % 10;

      rods.forEach((rod) => {
        const unit = Number(rod.dataset.unit);
        rod.innerHTML = Array.from({ length: 9 }, (_, i) => `<button type="button" style="--i:${i}" aria-label="${(i + 1) * unit}"></button>`).join('');
        rod.addEventListener('click', (e) => {
          const i = [...rod.children].indexOf(e.target);
          if (i < 0) return;
          // Pushing a bead takes its neighbours along. Pushing the last counted bead takes it back.
          const now = digit(unit), next = i < now ? i : i + 1;
          input.value = Number(input.value) + (next - now) * unit;
          input.dispatchEvent(new Event('input', { bubbles: true }));
        });
      });

      function render() {
        rods.forEach((rod) => [...rod.children].forEach((bead, i) => bead.classList.toggle('is-on', i < digit(Number(rod.dataset.unit)))));
      }
      input.addEventListener('input', () => { if (input.value > 99) input.value = 99; render(); });
      render();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/fields/abacus-stepper/), see [more fields](../README.md) or [everything in the collection](../../README.md)
