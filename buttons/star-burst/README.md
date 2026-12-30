# Star burst

A star toggle with a spin, a burst of confetti and a counter that rolls to the next number.

![Star burst preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Read the state from `aria-pressed`. Set the starting number in `data-count`.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .star {
    position: relative;
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 18px 28px 18px 24px;
    border: 0;
    border-radius: 20px;
    background: #fff;
    color: #20386b;
    font: 700 22px/1.2 sans-serif;
    font-family: inherit;
    font-variant-numeric: tabular-nums;
    cursor: pointer;

    & svg { width: 38px; overflow: visible; }
    & path { fill: #dfe5f1; transition: fill .2s; }
    & .star-count { display: grid; height: 1.2em; overflow: hidden; min-width: 3.2ch; text-align: right; }
    & .star-count i { grid-area: 1 / 1; font-style: normal; }

    &[aria-pressed="true"] path { fill: #ffb800; }
    &[aria-pressed="true"] svg { animation: star-spin .7s cubic-bezier(.2, 1.5, .4, 1); }
    &:active svg { scale: .8; }
    &:focus-visible { outline: 3px solid #ffb800; outline-offset: 4px; }

    & .star-bit {
      position: absolute;
      left: 43px;
      top: 50%;
      width: 9px;
      height: 9px;
      margin: -4px;
      pointer-events: none;
    }
  }

  @keyframes star-spin {
    from { transform: rotate(-144deg) scale(.2); }
    60% { transform: rotate(10deg) scale(1.35); }
  }

  @media (prefers-reduced-motion: reduce) {
    .star[aria-pressed="true"] svg { animation: none; }
  }
</style>

<button class="star" aria-pressed="false" data-count="999">
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l3.1 6.5 7.1.9-5.2 4.9 1.3 7.1L12 17.7l-6.3 3.5L7 14.1 1.8 9.2l7.1-.9z" /></svg>
  <span>Star this</span>
  <span class="star-count"><i>999</i></span>
</button>
<script>
  {
    document.querySelectorAll('.star').forEach((button) => {
      const colors = ['#ffb800', '#ff5d73', '#34c6a4', '#7fa7ff', '#ffffff'];
      const counter = button.querySelector('.star-count');
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let count = Number(button.dataset.count);

      function roll(next, direction) {
        const options = { duration: calm ? 0 : 420, easing: 'cubic-bezier(.3, 1.3, .5, 1)', fill: 'forwards' };
        const old = counter.lastElementChild;
        const fresh = document.createElement('i');
        fresh.textContent = next.toLocaleString();
        counter.append(fresh);
        old.animate({ transform: ['none', `translateY(${-100 * direction}%)`] }, options).finished.then(() => old.remove());
        fresh.animate({ transform: [`translateY(${100 * direction}%)`, 'none'] }, options);
      }

      function burst() {
        for (let i = 0; i < 26; i++) {
          const bit = document.createElement('span');
          const angle = (i / 26) * Math.PI * 2 + Math.random() * 0.3;
          const distance = 60 + Math.random() * 90;
          const x = Math.cos(angle) * distance;
          const y = Math.sin(angle) * distance;
          bit.className = 'star-bit';
          bit.style.background = colors[i % colors.length];
          bit.style.borderRadius = i % 3 ? '2px' : '50%';
          button.append(bit);
          bit.animate([
            { transform: 'translate(0, 0) scale(0)' },
            { transform: `translate(${x}px, ${y}px) rotate(${x * 2}deg) scale(1)`, offset: 0.45, easing: 'ease-in' },
            { transform: `translate(${x * 1.15}px, ${y + 70}px) rotate(${x * 5}deg) scale(.3)`, opacity: 0 },
          ], { duration: 900 + Math.random() * 400, easing: 'cubic-bezier(.1, .8, .3, 1)' }).finished.then(() => bit.remove());
        }
      }

      button.addEventListener('click', () => {
        const on = button.getAttribute('aria-pressed') !== 'true';
        button.setAttribute('aria-pressed', on);
        count += on ? 1 : -1;
        roll(count, on ? 1 : -1);
        if (on && !calm) burst();
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/star-burst/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
