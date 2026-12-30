# Copy button

A second sheet slides out from behind the first when the text lands on the clipboard.

![Copy button preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Put the text to copy in `data-copy`. It falls back to a clear message if the browser blocks the clipboard.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .sheet {
    display: flex;
    align-items: center;
    gap: 20px;
    padding: 18px 28px 18px 24px;
    border: 2px solid #14213d;
    border-radius: 14px;
    background: #fff;
    color: #14213d;
    font: inherit;
    font-size: 21px;
    font-weight: 650;
    cursor: pointer;

    & .sheet-icon { position: relative; width: 46px; height: 54px; }
    & i { position: absolute; left: 0; top: 0; width: 34px; height: 44px; box-sizing: border-box; border: 2.5px solid #14213d; border-radius: 6px; background: repeating-linear-gradient(#0000 0 6px, #14213d 6px 8px) 7px 6px / 15px 24px no-repeat, #fff; transition: transform .4s cubic-bezier(.3, 1.5, .5, 1), background-color .3s; }
    &:hover i + i { transform: translate(5px, 4px); }
    &.is-copied i { transform: translate(-3px, -2px) rotate(-7deg); }
    &.is-copied i + i { transform: translate(14px, 9px) rotate(6deg); background: #fca311; }
    & svg { position: absolute; left: 17px; top: 20px; width: 28px; fill: none; stroke: #14213d; stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 26; stroke-dashoffset: 26; }
    &.is-copied svg { stroke-dashoffset: 0; transition: stroke-dashoffset .3s .22s; }
    & span:last-child { min-width: 118px; text-align: left; }
    &:hover { background: #fff7e8; }
    &:focus-visible { outline: 3px solid #fca311; outline-offset: 3px; }
  }
  @media (prefers-reduced-motion: reduce) { .sheet * { transition: none !important; } }
</style>

<button class="sheet" data-copy="https://example.com/invite/4821">
  <span class="sheet-icon"><i></i><i></i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 13 5 5L20 6" /></svg></span>
  <span role="status">Copy invite link</span>
</button>
<script>
  {
    document.querySelectorAll('.sheet').forEach((button) => {
      const label = button.querySelector('[role="status"]');
      const original = label.textContent;
      let timer;

      button.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(button.dataset.copy);
          label.textContent = 'Copied';
          button.classList.add('is-copied');
        } catch {
          label.textContent = 'Copy was blocked';
        }
        clearTimeout(timer);
        timer = setTimeout(() => { label.textContent = original; button.classList.remove('is-copied'); }, 2000);
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/copy-sheet/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
