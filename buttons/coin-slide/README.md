# Slide to pay

Roll the coin into the slot to confirm. Let go too early and it rolls back.

![Slide to pay preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** It wraps a native range input, so arrow keys work. Listen for the `paid` event.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .coin {
    --v: 0;
    position: relative;
    width: 370px;
    height: 88px;
    border-radius: 44px;
    background: #f4f1ea;
    color: #22393b;
    overflow: hidden;
    box-shadow: inset 0 4px 8px #0003, 0 2px 0 #fff3;

    & .coin-text { position: absolute; inset: 0; display: grid; place-items: center; font-size: 20px; font-weight: 650; opacity: calc(1 - var(--v) * 1.8); }
    & .coin-slot { position: absolute; right: 26px; top: 14px; width: 12px; height: 60px; border-radius: 6px; background: #22393b; box-shadow: 0 0 0 6px #cfd6d3; }
    & .coin-piece {
      position: absolute;
      left: 8px;
      top: 8px;
      width: 72px;
      height: 72px;
      transform: translateX(calc(var(--v) * 264px)) rotate(calc(var(--v) * 420deg));
      filter: drop-shadow(0 4px 4px #0004);
      pointer-events: none;
    }
    & input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: grab; touch-action: none; }
    & input:active { cursor: grabbing; }
    &:has(:focus-visible) { outline: 3px solid #ffd166; outline-offset: 5px; }

    &.is-back .coin-piece, &.is-back .coin-text { transition: transform .5s cubic-bezier(.3, 1.3, .5, 1), opacity .4s; }
    &.is-paid { background: #ffd166; transition: background .3s .25s; }
    &.is-paid .coin-piece { transform: translateX(292px) rotate(450deg) scaleX(0); transition: transform .3s ease-in; }
    &.is-paid .coin-text { opacity: 1; transition: opacity .3s .3s; }
    &.is-paid input { pointer-events: none; }
  }
</style>

<div class="coin">
  <span class="coin-slot"></span>
  <span class="coin-text" role="status">Slide to pay $6</span>
  <input type="range" min="0" max="100" value="0" aria-label="Slide to the end to pay $6">
  <svg class="coin-piece" viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="36" fill="#d99a1c" /><circle cx="36" cy="36" r="31" fill="#ffc83d" /><circle cx="36" cy="36" r="25" fill="none" stroke="#d99a1c" stroke-width="3" stroke-dasharray="3 5" /><path d="M44 28q-3-5-9-5-8 0-8 7 0 6 9 7 9 1 9 7t-9 6q-7 0-10-5M36 17v38" fill="none" stroke="#a86e0a" stroke-width="5" stroke-linecap="round" /></svg>
</div>
<script>
  {
    document.querySelectorAll('.coin').forEach((slider) => {
      const input = slider.querySelector('input');
      const text = slider.querySelector('.coin-text');

      input.addEventListener('input', () => {
        slider.classList.remove('is-back');
        slider.style.setProperty('--v', input.value / 100);
        if (input.value < 98) return;
        slider.classList.add('is-paid');
        text.textContent = 'Paid. Enjoy your coffee.';
        slider.dispatchEvent(new CustomEvent('paid', { bubbles: true }));
      });
      // "change" fires on release. Anything short of the slot rolls back.
      input.addEventListener('pointerup', () => {
        if (slider.classList.contains('is-paid')) return;
        slider.classList.add('is-back');
        input.value = 0;
        slider.style.setProperty('--v', 0);
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/coin-slide/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
