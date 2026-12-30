# Rocker switch

A chunky power switch that really tips. The glow behind it changes with the state.

![Rocker switch preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Read the state from `aria-checked`, or listen for `click`. Set `--size` to scale it.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .rocker {
    --size: 108px;
    position: relative;
    width: var(--size);
    height: calc(var(--size) * 1.75);
    padding: 11px;
    border: 0;
    border-radius: 20px;
    background: linear-gradient(#24211f, #3b3633);
    box-shadow: 0 0 0 5px #efe3d5, 0 2px 0 5px #fff, 0 18px 24px 2px #6d4a2a99;
    perspective: 520px;
    cursor: pointer;

    & .rocker-key {
      position: relative;
      display: block;
      height: 100%;
      border-radius: 11px;
      background: linear-gradient(#a81c14 49.5%, #7f0f0a 50%);
      transform-origin: 50% 50% -20px;
      transform: rotateX(-17deg);
      transition: transform .13s cubic-bezier(.4, 0, .4, 1.6), background .13s;
      box-shadow: inset 0 3px 3px #fff5, inset 0 -3px 5px #0006;
    }
    & .rocker-key::before, & .rocker-key::after { content: ""; position: absolute; left: 50%; border: 4px solid #ffd9cf; box-sizing: border-box; }
    & .rocker-key::before { top: 17%; width: 0; height: 24px; margin-left: -4px; border-width: 0 0 0 6px; }
    & .rocker-key::after { bottom: 15%; width: 25px; height: 25px; margin-left: -12.5px; border-width: 5px; border-radius: 50%; }

    &[aria-checked="true"] .rocker-key {
      transform: rotateX(17deg);
      background: linear-gradient(#ff5b3e 49.5%, #ff3a20 50%);
      box-shadow: inset 0 3px 3px #fff8, inset 0 -3px 5px #0003, 0 0 34px #ff5a3ccc;
    }
    &:focus-visible { outline: 3px solid #24211f; outline-offset: 9px; }
  }
  @media (prefers-reduced-motion: reduce) { .rocker .rocker-key { transition: none; } }
</style>

<button class="rocker" role="switch" aria-checked="false" aria-label="Power"><span class="rocker-key"></span></button>
<script>
  {
    document.querySelectorAll('.rocker').forEach((button) => {
      button.addEventListener('click', () => {
        button.setAttribute('aria-checked', button.getAttribute('aria-checked') !== 'true');
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/rocker-switch/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
