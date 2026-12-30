# Keycap button

A mechanical keyboard key that travels when you press it, by mouse or by the real key.

![Keycap button preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Change `--cap` and `--legend` to recolour a key. Add `data-key="s"` to link it to a physical key.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .keycap {
    --cap: #eef0ee;
    --legend: #2c333c;
    padding: 5px 9px 17px;
    border: 0;
    border-radius: 13px;
    background: linear-gradient(90deg,
      color-mix(in oklab, var(--cap) 72%, black),
      color-mix(in oklab, var(--cap) 84%, black) 12% 88%,
      color-mix(in oklab, var(--cap) 66%, black));
    box-shadow: 0 9px 0 -3px #14191f, 0 16px 14px -4px #0007;
    font: 600 17px/1 sans-serif;
    font-family: inherit;
    color: var(--legend);
    cursor: pointer;
    transition: transform .07s, box-shadow .07s;

    & span {
      display: grid;
      place-items: end start;
      box-sizing: border-box;
      min-width: 70px;
      height: 70px;
      padding: 12px 14px;
      border-radius: 10px;
      background: radial-gradient(120% 90% at 50% 20%, color-mix(in oklab, var(--cap) 90%, black), var(--cap) 75%);
      box-shadow: inset 0 1px 1px #fff9, inset 0 -2px 3px #0001, 0 1px 2px #0003;
    }

    &:active, &.is-down {
      transform: translateY(8px);
      box-shadow: 0 1px 0 -3px #14191f, 0 4px 5px -2px #0009;
    }

    &:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
  }
</style>

<div class="case">
  <button class="keycap" data-key="escape" style="--cap: #e4572e; --legend: #fff"><span>Esc</span></button>
  <button class="keycap" data-key="z"><span>Undo</span></button>
  <button class="keycap" data-key="s"><span style="min-width: 150px">Save</span></button>
  <button class="keycap" data-key="enter" style="--cap: #2f7f86; --legend: #fff"><span style="min-width: 110px">Publish</span></button>
</div>
<script>
  {
    document.querySelectorAll('.keycap[data-key]').forEach((cap) => {
      const matches = (e) => e.key.toLowerCase() === cap.dataset.key && !e.target.matches?.('input, textarea, button');

      addEventListener('keydown', (e) => {
        if (!matches(e) || e.repeat) return;
        cap.classList.add('is-down');
        cap.click();
      });
      addEventListener('keyup', () => cap.classList.remove('is-down'));
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/keycap/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
