# Torch search

Search in the dark. The torch swings to the first match and lights it up, and the arrow keys move the beam.

![Torch search preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Bricolage Grotesque.

**Make it yours:** Replace the list items with your own links. Every item is a normal link, so it works without the light too.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;800&amp;display=swap">

<style>
  .torch {
    position: relative;
    display: grid;
    align-content: space-between;
    width: min(860px, 100vw);
    height: 520px;
    overflow: hidden;
    font: 500 20px/1.2 "Bricolage Grotesque", "Trebuchet MS", sans-serif;

    & ul { position: relative; display: flex; flex-wrap: wrap; justify-content: center; align-items: center; align-content: flex-start; gap: 16px 40px; margin: 0; padding: 24px 16px 0; list-style: none; }
    & .torch-lit { position: absolute; inset: 0; background: #ffe58c; clip-path: circle(96px at var(--x) var(--y)); pointer-events: none; }
    & a { font-weight: 800; font-size: var(--s, 34px); color: #232a41; text-decoration: none; white-space: nowrap; }
    & a:focus-visible { outline: 3px solid #ffe58c; outline-offset: 5px; }
    & .torch-lit span { font-weight: 800; font-size: var(--s, 34px); color: #6b3500; white-space: nowrap; }
    & .torch-beam { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
    & .torch-field { position: relative; z-index: 1; justify-self: center; width: min(400px, 88vw); margin-bottom: 18px; }
    & input { width: 100%; box-sizing: border-box; padding: 17px 24px; border: 0; border-radius: 12px; background: #e5432d; color: #fff; font: inherit; font-size: 21px; outline: none; box-shadow: inset 0 -6px 0 #0003; }
    & input::placeholder { color: #ffd9d0; }
    & input:focus-visible { box-shadow: inset 0 -6px 0 #0003, 0 0 0 4px #fff; }
    & input::-webkit-search-cancel-button { filter: brightness(9); }
    & output { display: block; margin-top: 12px; min-height: 1.2em; color: #a9b2cf; text-align: center; font-size: 17px; }
    @media (max-width: 620px) { & ul { gap: 14px 22px; } & a, & .torch-lit span { font-size: calc(var(--s, 34px) * .68); } }
  }
</style>

<div class="torch" role="search">
  <ul>
    <li><a href="#umbrella" style="--s: 44px">Umbrella</a></li>
    <li><a href="#spare-keys">Spare keys</a></li>
    <li><a href="#tent" style="--s: 52px">Tent</a></li>
    <li><a href="#passport" style="--s: 40px">Passport</a></li>
    <li><a href="#candles">Candles</a></li>
    <li><a href="#fairy-lights" style="--s: 46px">Fairy lights</a></li>
    <li><a href="#batteries" style="--s: 30px">Batteries</a></li>
    <li><a href="#skates" style="--s: 48px">Skates</a></li>
    <li><a href="#old-phone" style="--s: 36px">Old phone</a></li>
    <li><a href="#paddles" style="--s: 38px">Paddles</a></li>
    <li><a href="#tax-papers" style="--s: 28px">Tax papers</a></li>
    <li><a href="#sleeping-bag" style="--s: 42px">Sleeping bag</a></li>
  </ul>
  <svg class="torch-beam" aria-hidden="true"><defs><linearGradient id="torch-light" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffe58c" stop-opacity=".62" /><stop offset="1" stop-color="#ffe58c" stop-opacity=".16" /></linearGradient></defs><path fill="url(#torch-light)" /></svg>
  <div class="torch-field">
    <input type="search" aria-label="Search the attic" placeholder="What are you after?" autocomplete="off">
    <output>12 things in the attic</output>
  </div>
</div>
<script>
  {
    document.querySelectorAll('.torch').forEach((torch) => {
      const list = torch.querySelector('ul'), links = [...list.querySelectorAll('a')], input = torch.querySelector('input');
      const output = torch.querySelector('output'), beam = torch.querySelector('.torch-beam path'), light = torch.querySelector('linearGradient');
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

      // A second, lit copy of the list sits on top and is only visible inside the beam.
      const lit = list.cloneNode(true);
      lit.className = 'torch-lit';
      lit.setAttribute('aria-hidden', 'true');
      lit.querySelectorAll('a').forEach((a) => { const span = document.createElement('span'); span.textContent = a.textContent; span.style.cssText = a.style.cssText; a.replaceWith(span); });
      list.after(lit);

      let found = links, index = 0, x = 200, y = 120, running = 0;

      function aim() {
        const target = found[index], box = torch.getBoundingClientRect();
        if (!target) return [box.width / 2, box.height + 140];
        const b = target.getBoundingClientRect();
        return [b.left + b.width / 2 - box.left, b.top + b.height / 2 - box.top];
      }
      function step() {
        const [tx, ty] = aim(), ease = calm ? 1 : .13;
        x += (tx - x) * ease;
        y += (ty - y) * ease;
        torch.style.setProperty('--x', `${x}px`);
        torch.style.setProperty('--y', `${y}px`);
        // The beam is the two tangents from the torch to the circle of light.
        const cx = torch.clientWidth / 2, cy = torch.clientHeight - 118, away = Math.hypot(x - cx, y - cy), r = 96;
        if (away > r + 5) {
          const turn = Math.atan2(cy - y, cx - x), open = Math.acos(r / away);
          const edge = (side) => `${x + Math.cos(turn + side * open) * r} ${y + Math.sin(turn + side * open) * r}`;
          beam.setAttribute('d', `M${cx - 24} ${cy + 30}L${edge(1)}A${r} ${r} 0 0 0 ${edge(-1)}L${cx + 24} ${cy + 30}z`);
          for (const [k, v] of Object.entries({ x1: cx, y1: cy, x2: x, y2: y })) light.setAttribute(k, v);
        } else beam.setAttribute('d', '');
        running = Math.hypot(tx - x, ty - y) > .3 ? requestAnimationFrame(step) : 0;
      }
      const move = () => { running ||= requestAnimationFrame(step); };

      function search() {
        const words = input.value.trim().toLowerCase();
        found = links.filter((a) => a.textContent.toLowerCase().includes(words));
        index = 0;
        say();
      }
      function say() {
        const many = found.length;
        output.textContent = !input.value.trim() ? `${links.length} things in the attic` : many ? `${found[index].textContent}, ${index + 1} of ${many}` : 'Nothing up here with that name';
        move();
      }
      input.addEventListener('input', search);
      input.addEventListener('keydown', (event) => {
        const by = { ArrowDown: 1, ArrowUp: -1 }[event.key];
        if (by && found.length) { event.preventDefault(); index = (index + by + found.length) % found.length; say(); }
        if (event.key === 'Enter' && found[index]) found[index].click();
      });
      list.addEventListener('focusin', (event) => { found = links; index = links.indexOf(event.target); move(); });
      new ResizeObserver(move).observe(torch);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/fields/torch-search/), see [more fields](../README.md) or [everything in the collection](../../README.md)
