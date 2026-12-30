# Domino headline

Each letter stands on a domino. Push the first one and the whole word goes down.

![Domino headline preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Rubik.

**Make it yours:** Write any word in the `h2`. Screen readers get the plain text, and a second push stands them back up.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Rubik:wght@800&amp;display=swap">

<style>
  .domino {
    display: grid;
    justify-items: center;
    gap: 70px;

    & h2 { display: flex; gap: clamp(5px, 1.7vw, 16px); margin: 0; perspective: 1100px; perspective-origin: 50% 0; transform-style: preserve-3d; }
    & h2 span {
      --tall: clamp(74px, 17vw, 168px);
      position: relative;
      display: grid;
      place-items: center;
      width: calc(var(--tall) * .54);
      height: var(--tall);
      border-radius: 10px;
      background: linear-gradient(#0000 calc(50% - 2px), #1a4a45 calc(50% - 2px) calc(50% + 2px), #0000 calc(50% + 2px)), #fffdf5;
      color: #ff3f34;
      font-size: calc(var(--tall) * .42);
      line-height: 1;
      transform-origin: 100% 100%;
      box-shadow: -7px 0 0 #d5cdb6, 0 16px 16px -8px #0f6b6280;
      transform: rotate(0deg);
      transition: transform .45s cubic-bezier(.3, 1.4, .5, 1);
      transition-delay: calc((var(--n) - var(--i)) * 45ms);
    }
    & h2 b { padding: .06em .1em; background: #fffdf5; font-weight: inherit; }
    &.is-down h2 span { transform: rotate(var(--lean)); transition: transform .3s cubic-bezier(.6, 0, 1, .7); transition-delay: calc(var(--i) * 95ms); }
    &.is-down h2 span:last-child { transition: transform .6s cubic-bezier(.5, 0, .9, 1); transition-delay: calc(var(--i) * 95ms); }
    & button { height: 60px; padding: 0 32px; border: 0; border-radius: 99px; background: #0f4b45; color: #fff; font-family: inherit; font-size: 20px; font-weight: 800; cursor: pointer; }
    & button:focus-visible { outline: 3px solid #fff; outline-offset: 4px; }
  }
  @media (prefers-reduced-motion: reduce) { .domino h2 span { transition: none !important; } }
</style>

<div class="domino"><h2>TIMBER</h2><button aria-pressed="false">Push the first one</button></div>
<script>
  {
    document.querySelectorAll('.domino').forEach((row) => {
      const title = row.querySelector('h2'), button = row.querySelector('button');
      const letters = [...title.textContent.trim()];
      title.setAttribute('aria-label', letters.join(''));
      title.innerHTML = letters.map((letter, i) => `<span aria-hidden="true" style="--i:${i}"><b></b></span>`).join('');
      const tiles = [...title.children];
      tiles.forEach((tile, i) => { tile.firstChild.textContent = letters[i]; });
      row.style.setProperty('--n', letters.length);

      // Every tile leans until it rests on its neighbour. The last one lies flat.
      function lean() {
        const gap = parseFloat(getComputedStyle(title).columnGap), tall = tiles[0].offsetHeight, wide = tiles[0].offsetWidth;
        tiles.forEach((tile, i) => tile.style.setProperty('--lean', i === tiles.length - 1 ? '90deg' : `${Math.min(60, (Math.asin(Math.min(1, (gap + wide * 0.42) / tall)) * 180) / Math.PI + i * 2.2)}deg`));
      }
      lean();
      addEventListener('resize', lean);
      button.addEventListener('click', () => {
        const down = row.classList.toggle('is-down');
        button.setAttribute('aria-pressed', down);
        button.textContent = down ? 'Stand them up' : 'Push the first one';
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/domino-text/), see [more animated](../README.md) or [everything in the collection](../../README.md)
