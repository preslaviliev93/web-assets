# Hold to delete

A destructive button that needs a steady press. Let go early and nothing happens.

![Hold to delete preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Set `--hold` to change how long the press takes. Listen for the `confirm` event on the button.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .hold {
    --hold: 1.3s;
    position: relative;
    display: grid;
    min-width: 270px;
    padding: 0;
    border: 0;
    border-radius: 999px;
    overflow: hidden;
    background: #fff;
    color: #a51d12;
    font: 700 19px/1 sans-serif;
    font-family: inherit;
    cursor: pointer;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    transition: scale .2s;

    & span { grid-area: 1 / 1; padding: 24px 34px; }

    /* The filled copy sits on top and is uncovered from the left. */
    & .hold-fill {
      background: #c42516;
      color: #fff;
      clip-path: inset(0 100% 0 0);
      transition: clip-path .25s ease-out;
    }

    &.is-holding { scale: .96; animation: hold-shake .12s linear infinite; }
    &.is-holding .hold-fill { clip-path: inset(0); transition: clip-path var(--hold) linear; }
    &.is-done .hold-fill { clip-path: inset(0); transition: none; }
    &.is-done { background: #c42516; cursor: default; }
    &:focus-visible { outline: 3px solid #a51d12; outline-offset: 4px; }
  }

  @keyframes hold-shake {
    25% { transform: translate(1px, -1px) rotate(.3deg); }
    75% { transform: translate(-1px, 1px) rotate(-.3deg); }
  }

  @media (prefers-reduced-motion: reduce) {
    .hold.is-holding { animation: none; }
  }
</style>

<button class="hold" data-done="Project deleted">
  <span class="hold-label">Hold to delete</span>
  <span class="hold-fill" aria-hidden="true">Hold to delete</span>
</button>
<script>
  {
    document.querySelectorAll('.hold').forEach((button) => {
      const fill = button.querySelector('.hold-fill');
      const label = button.querySelector('.hold-label');
      const start = () => !button.classList.contains('is-done') && button.classList.add('is-holding');
      const cancel = () => button.classList.remove('is-holding');

      button.addEventListener('pointerdown', start);
      ['pointerup', 'pointerleave', 'pointercancel', 'blur'].forEach((type) => button.addEventListener(type, cancel));

      // Holding Space or Enter works too.
      button.addEventListener('keydown', (e) => (e.key === ' ' || e.key === 'Enter') && start());
      button.addEventListener('keyup', cancel);
      button.addEventListener('contextmenu', (e) => e.preventDefault());

      fill.addEventListener('transitionend', () => {
        if (!button.classList.contains('is-holding')) return;
        cancel();
        button.classList.add('is-done');
        label.textContent = fill.textContent = button.dataset.done;
        button.dispatchEvent(new CustomEvent('confirm', { bubbles: true }));
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/hold-to-delete/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
