# Paper plane send

The button folds itself into a paper plane and flies away, then lands as a confirmation.

![Paper plane send preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Swap the two label strings in the markup. The animation takes 1.7 seconds in total.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .plane {
    position: relative;
    width: 210px;
    height: 68px;
    padding: 0;
    border: 0;
    background: none;
    font: 650 20px/68px sans-serif;
    font-family: inherit;
    color: #14445a;
    cursor: pointer;

    & .plane-sheet {
      position: absolute;
      inset: 0;
      background: #fff;
      clip-path: polygon(0 0, 50% 0, 100% 0, 100% 100%, 50% 100%, 0 100%, 0 50%);
    }
    /* The shaded lower wing, only visible once folded. */
    & .plane-sheet::after {
      content: "";
      position: absolute;
      inset: 50% 0 0;
      background: #b9cfda;
      opacity: 0;
    }
    & .plane-label { position: relative; display: block; }
    &:hover .plane-sheet { background: #f3fbff; }
    &:focus-visible { outline: 3px solid #14445a; outline-offset: 5px; }
  }
</style>

<button class="plane" data-sent="Sent">
  <span class="plane-sheet"></span>
  <span class="plane-label">Send message</span>
</button>
<script>
  {
    document.querySelectorAll('.plane').forEach((button) => {
      const sheet = button.querySelector('.plane-sheet');
      const label = button.querySelector('.plane-label');
      const original = label.textContent;
      const flat = 'polygon(0 0, 50% 0, 100% 0, 100% 100%, 50% 100%, 0 100%, 0 50%)';
      const dart = 'polygon(0 4%, 50% 27%, 100% 50%, 100% 50%, 50% 73%, 0 96%, 20% 50%)';
      let busy = false;

      button.addEventListener('click', async () => {
        if (busy) return;
        busy = true;

        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
          label.animate({ opacity: [1, 0] }, { duration: 180, fill: 'forwards' });
          sheet.animate({ opacity: [0, 1] }, { duration: 420, fill: 'forwards', pseudoElement: '::after' });
          await sheet.animate([
            { clipPath: flat, transform: 'none' },
            { clipPath: dart, transform: 'scaleX(.62) rotate(0deg)' },
          ], { duration: 460, easing: 'cubic-bezier(.6,0,.2,1)', fill: 'forwards' }).finished;

          await sheet.animate([
            { transform: 'translate(0, 0) rotate(0deg) scaleX(.62)' },
            { transform: 'translate(-46px, 14px) rotate(-14deg) scaleX(.62)', offset: .22, easing: 'cubic-bezier(.5,0,.9,.6)' },
            { transform: 'translate(60vw, -46vh) rotate(-34deg) scaleX(.5)' },
          ], { duration: 900, easing: 'ease-out', fill: 'forwards' }).finished;

          [button, ...button.children].forEach((el) => el.getAnimations({ subtree: true }).forEach((a) => a.cancel()));
          button.animate([
            { transform: 'translateY(16px)', opacity: 0 },
            { transform: 'none', opacity: 1 },
          ], { duration: 320, easing: 'cubic-bezier(.2,1.4,.4,1)' });
        }

        label.textContent = button.dataset.sent;
        setTimeout(() => { label.textContent = original; busy = false; }, 2200);
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/paper-plane/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
