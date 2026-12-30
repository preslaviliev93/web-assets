# Bubble wrap

A sheet of buttons nobody can leave alone. Hold and drag to pop a whole row.

![Bubble wrap preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Set `data-rows` and `data-columns`. The sheet sends an `empty` event when the last bubble goes.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .wrap {
    --bubble: 46px;
    color: #43180a;
    text-align: center;

    & .wrap-sheet { display: grid; grid-template-columns: repeat(var(--columns), var(--bubble)); gap: 5px; padding: 16px; border-radius: 6px; background: #ffffff52; touch-action: none; }
    & .wrap-sheet button {
      width: var(--bubble);
      height: var(--bubble);
      padding: 0;
      border: 0;
      border-radius: 50%;
      background: radial-gradient(circle at 34% 28%, #fff 0 9%, #fff0 22%), radial-gradient(circle at 50% 45%, #ffffff70 30%, #ffffffd9 68%, #ffffff66 72%);
      box-shadow: 0 4px 5px #7c2c1355, inset 0 -5px 8px #a53d1b40;
      cursor: pointer;
      transition: scale .08s;
    }
    & .wrap-sheet button:nth-child(even) { translate: 0 0; }
    & .wrap-sheet button:active { scale: .92; }
    & .wrap-sheet button.is-popped {
      background: conic-gradient(from 40deg at 46% 54%, #ffffff8c, #ffffff2e 14%, #ffffff85 30%, #ffffff24 46%, #ffffff8c 62%, #ffffff33 80%, #ffffff8c);
      box-shadow: inset 0 2px 4px #a53d1b59;
      animation: wrap-pop .2s;
      cursor: default;
    }
    & button:focus-visible { outline: 3px solid #43180a; outline-offset: 1px; }
    & p { display: flex; justify-content: center; align-items: center; gap: 18px; height: 46px; margin: 14px 0 0; font-size: 19px; font-variant-numeric: tabular-nums; }
    & .wrap-new { padding: 9px 18px; border: 2px solid; border-radius: 99px; background: none; color: inherit; font: inherit; cursor: pointer; }
  }
  @keyframes wrap-pop { 40% { scale: 1.18; } }
  @media (max-width: 480px) { .wrap { --bubble: 28px; } }
  @media (prefers-reduced-motion: reduce) { .wrap .is-popped { animation: none !important; } }
</style>

<div class="wrap" data-rows="5" data-columns="10">
  <div class="wrap-sheet"></div>
  <p><output></output><button class="wrap-new">New sheet</button></p>
</div>
<script>
  {
    document.querySelectorAll('.wrap').forEach((wrap) => {
      const sheet = wrap.querySelector('.wrap-sheet');
      const { rows, columns } = wrap.dataset;
      const left = () => sheet.querySelectorAll(':not(.is-popped)').length;
      wrap.style.setProperty('--columns', columns);

      function count() {
        const n = left();
        wrap.querySelector('output').textContent = n ? `${n} left to pop` : 'All gone. Feel better?';
        if (!n) wrap.dispatchEvent(new CustomEvent('empty'));
      }
      function fill() {
        sheet.innerHTML = '<button aria-label="Bubble"></button>'.repeat(rows * columns);
        count();
      }
      function pop(bubble) {
        if (bubble?.parentElement !== sheet || bubble.classList.contains('is-popped')) return;
        bubble.classList.add('is-popped');
        bubble.setAttribute('aria-label', 'Popped');
        navigator.vibrate?.(12);
        count();
      }

      sheet.addEventListener('click', (e) => pop(e.target));
      sheet.addEventListener('pointerdown', (e) => pop(e.target));
      sheet.addEventListener('pointermove', (e) => e.buttons && pop(document.elementFromPoint(e.clientX, e.clientY)));
      wrap.querySelector('.wrap-new').addEventListener('click', fill);
      fill();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/bubble-wrap/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
