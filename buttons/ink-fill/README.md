# Ink fill

Ink spreads from the exact spot where the pointer enters and drains toward where it leaves.

![Ink fill preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Set `--ink` for the fill colour and `--paper` for the text on top of it.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .ink {
    --ink: #2436b5;
    --paper: #fff;
    position: relative;
    isolation: isolate;
    overflow: hidden;
    padding: 21px 38px;
    border: 2px solid var(--ink);
    border-radius: 6px;
    background: none;
    color: var(--ink);
    font: 400 23px/1.1 sans-serif;
    font-family: inherit;
    cursor: pointer;
    transition: color .3s .05s;

    &::before {
      content: "";
      position: absolute;
      z-index: -1;
      left: var(--x, 50%);
      top: var(--y, 50%);
      width: 250%;
      aspect-ratio: 1;
      border-radius: 47% 53% 44% 56% / 52% 46% 54% 48%;
      background: var(--ink);
      transform: translate(-50%, -50%) scale(0) rotate(0deg);
      transition: transform .65s cubic-bezier(.25, .7, .25, 1);
    }

    &:hover, &:focus-visible { color: var(--paper); }
    &:hover::before, &:focus-visible::before { transform: translate(-50%, -50%) scale(1) rotate(70deg); }
    &:active { translate: 0 2px; }
    &:focus-visible { outline: 2px solid var(--ink); outline-offset: 4px; }
  }

  @media (prefers-reduced-motion: reduce) {
    .ink::before { transition-duration: .01s; }
  }
</style>

<div class="demo-row">
  <button class="ink">Read the letter</button>
  <button class="ink" style="--ink: #b3205a">Write back</button>
  <button class="ink" style="--ink: #11694f">Keep a copy</button>
</div>
<script>
  {
    document.querySelectorAll('.ink').forEach((button) => {
      const track = (e) => {
        const box = button.getBoundingClientRect();
        button.style.setProperty('--x', `${e.clientX - box.left}px`);
        button.style.setProperty('--y', `${e.clientY - box.top}px`);
      };
      button.addEventListener('pointerenter', track);
      button.addEventListener('pointerleave', track);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/ink-fill/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
