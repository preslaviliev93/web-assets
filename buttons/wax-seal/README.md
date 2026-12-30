# Wax seal

Click to sign. A brass stamp comes down and leaves your initial in red wax.

![Wax seal preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Change the letter inside `.seal-wax`. The `--wax` colour also tints the shading.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .seal {
    --wax: #b3202c;
    position: relative;
    width: 370px;
    height: 108px;
    padding: 0 130px 0 30px;
    border: 0;
    border-radius: 5px;
    background: linear-gradient(#0000 78%, #0000000d) , #fffdf6;
    color: #2f2a22;
    font: inherit;
    font-size: 25px;
    text-align: left;
    cursor: pointer;
    box-shadow: 0 14px 20px -10px #22382799;

    & .seal-spot, & .seal-wax, & .seal-stamp { position: absolute; right: 28px; top: 50%; width: 76px; height: 76px; margin-top: -38px; border-radius: 50%; }
    & .seal-spot { border: 2px dashed #a59c86; box-sizing: border-box; }
    & .seal-wax {
      display: grid;
      place-items: center;
      background: var(--wax);
      border-radius: 47% 53% 44% 56% / 55% 45% 57% 43%;
      color: color-mix(in oklab, var(--wax) 65%, black);
      font-size: 40px;
      font-style: italic;
      text-shadow: 0 1px 1px #fff6;
      box-shadow: inset 0 0 0 9px color-mix(in oklab, var(--wax) 88%, white), inset 0 0 12px 9px #0004, 0 3px 5px #0005;
      scale: 0;
    }
    & .seal-stamp { height: 150px; margin-top: -160px; border-radius: 0; opacity: 0; pointer-events: none; }
    & .seal-stamp::before { content: ""; position: absolute; left: 22px; top: 0; width: 32px; height: 104px; border-radius: 16px 16px 7px 7px; background: linear-gradient(90deg, #5b3418, #8c5a30 40%, #4c2a12); }
    & .seal-stamp::after { content: ""; position: absolute; left: 7px; right: 7px; bottom: 26px; height: 24px; border-radius: 5px; background: linear-gradient(90deg, #a77c22, #f1d27a 40%, #94691a); }

    &.is-signed { cursor: default; }
    &.is-signed .seal-stamp { animation: seal-press 1.1s cubic-bezier(.5, 0, .3, 1); }
    &.is-signed .seal-wax { scale: 1; transition: scale .22s .42s cubic-bezier(.3, 1.5, .5, 1); }
    &:hover:not(.is-signed) .seal-spot { border-color: var(--wax); }
    &:focus-visible { outline: 3px solid #fffdf6; outline-offset: 5px; }
  }
  @keyframes seal-press {
    from { transform: translateY(-70px) rotate(9deg); opacity: 0; }
    20% { transform: translateY(-46px); opacity: 1; }
    40%, 58% { transform: translateY(34px); opacity: 1; }
    to { transform: translateY(-80px) rotate(-6deg); opacity: 0; }
  }
  @media (prefers-reduced-motion: reduce) { .seal.is-signed .seal-stamp { animation: none; } }
</style>

<button class="seal" data-done="Signed, thank you">
  <span class="seal-text">Sign the letter</span>
  <span class="seal-spot"></span>
  <span class="seal-wax">A</span>
  <span class="seal-stamp"></span>
</button>
<script>
  {
    document.querySelectorAll('.seal').forEach((button) => {
      button.addEventListener('click', () => {
        if (button.classList.contains('is-signed')) return;
        button.classList.add('is-signed');
        setTimeout(() => { button.querySelector('.seal-text').textContent = button.dataset.done; }, 500);
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/wax-seal/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
