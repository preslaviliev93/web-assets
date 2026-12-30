# Download button

Shrinks to a progress bar while the file arrives, then opens out into the finished state.

![Download button preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Replace the fake timer in `start()` with your real progress and call `setProgress(0 to 1)`.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .download {
    --p: 0;
    position: relative;
    display: grid;
    place-items: center;
    width: 250px;
    height: 72px;
    padding: 0;
    border: 0;
    border-radius: 36px;
    overflow: hidden;
    background: #1d1a3d;
    color: #fff;
    font: 650 19px/1 sans-serif;
    font-family: inherit;
    cursor: pointer;
    transition: height .4s cubic-bezier(.5, 0, .1, 1), width .4s cubic-bezier(.5, 0, .1, 1), background .3s;

    &::before {
      content: "";
      position: absolute;
      inset: 0;
      background: #f0592b;
      transform: scaleX(var(--p));
      transform-origin: 0 50%;
      transition: transform .2s linear, opacity .3s;
    }

    & .download-idle, & .download-done {
      grid-area: 1 / 1;
      display: flex;
      align-items: center;
      gap: 13px;
      white-space: nowrap;
      transition: opacity .2s, transform .35s;
    }
    & .download-done { opacity: 0; transform: translateY(16px); }
    & svg { width: 26px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }

    &:hover .download-arrow { animation: download-bob .7s ease-in-out infinite alternate; }

    &.is-loading { width: 300px; height: 16px; cursor: progress; }
    &.is-loading .download-idle { opacity: 0; transform: translateY(20px); }

    &.is-done { background: #12734a; }
    &.is-done::before { opacity: 0; }
    &.is-done .download-idle { opacity: 0; }
    &.is-done .download-done { opacity: 1; transform: none; transition-delay: .2s; }
    &.is-done .download-tick { stroke-dasharray: 24; animation: download-draw .4s .35s both; }
    &:focus-visible { outline: 3px solid #1d1a3d; outline-offset: 4px; }
  }

  @keyframes download-bob { to { transform: translateY(3px); } }
  @keyframes download-draw { from { stroke-dashoffset: 24; } to { stroke-dashoffset: 0; } }

  @media (prefers-reduced-motion: reduce) {
    .download:hover .download-arrow { animation: none; }
  }
</style>

<button class="download">
  <span class="download-idle">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path class="download-arrow" d="M12 3v11m-4.5-4.5L12 14l4.5-4.5" /><path d="M4 16v4h16v-4" /></svg>
    Download report
  </span>
  <span class="download-done" aria-live="polite">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path class="download-tick" d="m4 12.5 5.5 5.5L20 7" /></svg>
    Open report
  </span>
</button>
<script>
  {
    document.querySelectorAll('.download').forEach((button) => {
      const setProgress = (value) => {
        button.style.setProperty('--p', value);
        if (value < 1) return;
        setTimeout(() => {
          button.classList.remove('is-loading');
          button.classList.add('is-done');
        }, 260);
      };

      function start() {
        button.classList.add('is-loading');
        let progress = 0;
        const timer = setInterval(() => {
          progress = Math.min(1, progress + Math.random() * 0.16);
          setProgress(progress);
          if (progress === 1) clearInterval(timer);
        }, 170);
      }

      button.addEventListener('click', () => {
        if (button.classList.contains('is-loading')) return;
        if (button.classList.contains('is-done')) {
          button.classList.remove('is-done'); // Open the file here. The demo starts over.
          button.style.setProperty('--p', 0);
          return;
        }
        start();
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/download/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
