# Camera shutter

An iris of six blades snaps shut around the view, then a print slides out below.

![Camera shutter preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Put your own picture or `<video>` in `.shutter-view`. Change `--blade` and `--ring` to match your camera.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .shutter {
    --blade: #23272e;
    --ring: #eceae4;
    position: relative;
    width: 270px;
    height: 330px;
    font: 600 16px/1.2 "Gill Sans", "Trebuchet MS", sans-serif;

    & button { position: relative; z-index: 1; display: block; width: 236px; height: 236px; margin: 0 auto; padding: 0; border: 17px solid var(--ring); border-radius: 50%; background: var(--blade); overflow: hidden; box-shadow: 0 0 0 5px #0003, 0 14px 0 #0002; cursor: pointer; }
    & button:focus-visible { outline: 5px solid #23272e; outline-offset: 7px; }
    & .shutter-view, & .shutter-iris { position: absolute; inset: 0; width: 100%; height: 100%; }
    & .shutter-iris { transition: rotate .16s ease-in; }
    & .shutter-iris path { transform: rotate(calc(var(--i) * 60deg)) translateX(calc(var(--open, 74) * 1px)); fill: var(--blade); stroke: #59616d; stroke-width: 1.500; transition: transform .16s ease-in; }
    &.is-shut .shutter-iris { rotate: 70deg; }
    &.is-shut .shutter-iris path { --open: 0; }
    &:not(.is-shut) button:hover { --open: 82; }
    & figure { position: absolute; left: 50%; top: 150px; width: 128px; margin: 0 0 0 -64px; padding: 9px 9px 7px; box-sizing: border-box; background: #fff; text-align: center; color: #23272e; opacity: 0; }
    & figure svg { display: block; width: 100%; margin-bottom: 6px; }
    & figure.is-new { animation: shutter-print 2.6s cubic-bezier(.3, 1.2, .5, 1) forwards; }
  }
  @keyframes shutter-print { 0% { opacity: 1; transform: none; } 30%, 70% { opacity: 1; transform: translateY(98px) rotate(-4deg); } 100% { opacity: 0; transform: translateY(150px) rotate(7deg); } }
  @media (prefers-reduced-motion: reduce) { .shutter-iris, .shutter-iris path { transition: none !important; } }
</style>

<div class="shutter">
  <button type="button" aria-label="Take a photo">
    <svg class="shutter-view" viewBox="0 0 100 100" aria-hidden="true">
      <path d="M0 0h100v100H0z" fill="#9fd8ef" /><circle cx="68" cy="32" r="9" fill="#fff6c7" />
      <path d="M0 70 30 34l18 22 14-14 38 34v24H0z" fill="#4d6fa8" /><path d="M30 34l-9 11 7 4 4-5 7 4z" fill="#fff" />
      <path d="M0 74q30-10 56 0t44-2v28H0z" fill="#2f8f6a" /><path d="M44 74l9-14 9 14z" fill="#ffcf3a" />
    </svg>
    <svg class="shutter-iris" viewBox="-100 -100 200 200" aria-hidden="true"><g></g></svg>
  </button>
  <figure aria-hidden="true"><svg viewBox="0 0 100 78"></svg><figcaption></figcaption></figure>
</div>
<script>
  {
    document.querySelectorAll('.shutter').forEach((shutter) => {
      const print = shutter.querySelector('figure');
      let count = 0;
      shutter.querySelector('.shutter-iris g').innerHTML = [0, 1, 2, 3, 4, 5].map((i) => `<path style="--i:${i}" d="M0-160H180V160H0z" />`).join('');

      shutter.querySelector('button').addEventListener('click', () => {
        if (shutter.classList.contains('is-shut')) return;
        shutter.classList.add('is-shut');
        setTimeout(() => {
          shutter.classList.remove('is-shut');
          print.querySelector('svg').innerHTML = shutter.querySelector('.shutter-view').innerHTML;
          print.querySelector('figcaption').textContent = `Photo ${++count}`;
          print.classList.remove('is-new');
          void print.offsetWidth;
          print.classList.add('is-new');
          shutter.dispatchEvent(new CustomEvent('photo', { detail: count, bubbles: true }));
        }, 260);
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/shutter/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
