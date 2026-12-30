# Share fan

One button opens into a hand of choices, dealt out like cards along an arc.

![Share fan preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Add or remove links and the arc spaces itself. Works with Escape and arrow keys.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .fan {
    position: relative;
    width: 92px;
    height: 92px;

    & > button { position: relative; z-index: 1; width: 100%; height: 100%; border: 0; border-radius: 50%; background: #4b1d52; color: #fff; font: inherit; font-size: 19px; font-weight: 650; cursor: pointer; transition: scale .2s; }
    & > button:active { scale: .93; }
    & a {
      --turn: calc((var(--i) - (var(--n) - 1) / 2) * 40deg);
      position: absolute;
      left: 14px;
      top: 14px;
      display: grid;
      place-items: center;
      width: 64px;
      height: 64px;
      border-radius: 50%;
      background: var(--c);
      color: #fff;
      visibility: hidden;
      transform: rotate(0deg) translateY(0) scale(.4);
      transition: transform .4s calc(var(--i) * 28ms) cubic-bezier(.3, 1.5, .5, 1), visibility .4s;
    }
    &.is-open a { visibility: visible; transform: rotate(var(--turn)) translateY(-142px) rotate(calc(var(--turn) * -1)) scale(1); }
    & a:hover svg { scale: 1.2; }
    & svg { width: 30px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; transition: scale .15s; }
    & :focus-visible { outline: 3px solid #4b1d52; outline-offset: 4px; }
  }
  @media (prefers-reduced-motion: reduce) { .fan a { transition-duration: .01s; transition-delay: 0s; } }
</style>

<div class="fan">
  <button aria-expanded="false">Share</button>
  <a href="#mail" style="--c: #e4572e" aria-label="Share by email"><svg viewBox="0 0 24 24"><path d="M3 6h18v12H3zM3 7l9 7 9-7" /></svg></a>
  <a href="#chat" style="--c: #1f8a5b" aria-label="Share in a chat"><svg viewBox="0 0 24 24"><path d="M4 5h16v11h-9l-5 4v-4H4z" /></svg></a>
  <a href="#link" style="--c: #2764c5" aria-label="Copy the link"><svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1" /></svg></a>
  <a href="#print" style="--c: #8a3ab9" aria-label="Print"><svg viewBox="0 0 24 24"><path d="M7 9V3h10v6M7 17H4V9h16v8h-3M7 14h10v7H7z" /></svg></a>
</div>
<script>
  {
    document.querySelectorAll('.fan').forEach((fan) => {
      const button = fan.querySelector('button');
      const links = [...fan.querySelectorAll('a')];
      fan.style.setProperty('--n', links.length);
      links.forEach((link, i) => link.style.setProperty('--i', i));

      function toggle(open) {
        fan.classList.toggle('is-open', open);
        button.setAttribute('aria-expanded', open);
        button.textContent = open ? 'Close' : 'Share';
      }
      button.addEventListener('click', () => toggle(!fan.classList.contains('is-open')));
      links.forEach((link) => link.addEventListener('click', () => toggle(false)));
      addEventListener('pointerdown', (e) => !fan.contains(e.target) && toggle(false));
      fan.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') { toggle(false); button.focus(); }
        const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (step && fan.classList.contains('is-open')) links.at((links.indexOf(document.activeElement) + step) % links.length).focus();
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/share-fan/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
