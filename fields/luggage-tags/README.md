# Luggage tag input

Type, press Enter, and each entry becomes a tag on a string. Paste a list to add many at once.

![Luggage tag input preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** The joined value is in the hidden input named `packing`. Backspace in the empty field removes the last tag.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .tags {
    width: min(580px, 90vw);
    color: #3a2614;

    & label { display: block; margin-bottom: 14px; color: #fff; font-size: 26px; }
    & .tags-box { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; min-height: 168px; align-content: flex-start; box-sizing: border-box; padding: 20px; border-radius: 14px; background: #fff; cursor: text; }
    & .tags-box:focus-within { box-shadow: 0 0 0 5px #ffd16680; }
    & .tags-item {
      position: relative;
      display: flex;
      align-items: center;
      gap: 10px;
      height: 46px;
      padding: 0 8px 0 40px;
      background: radial-gradient(circle at 21px 50%, #fff 6px, #a87b45 6px 9px, #0000 9.5px), var(--c);
      clip-path: polygon(14px 0, 100% 0, 100% 100%, 14px 100%, 0 70%, 0 30%);
      font-size: 19px;
      transform-origin: 20px 50%;
      animation: tags-swing .7s cubic-bezier(.3, 1.4, .5, 1);
    }
    & .tags-item button { width: 32px; height: 32px; padding: 0; border: 0; border-radius: 50%; background: none; color: inherit; font: 400 23px/1 sans-serif; cursor: pointer; }
    & .tags-item button:hover { background: #0002; }
    & .tags-item.is-twin { animation: tags-shake .35s; }
    & .tags-box input { flex: 1 1 130px; min-width: 0; height: 46px; border: 0; outline: 0; background: none; color: inherit; font: inherit; font-size: 20px; }
    & button:focus-visible { outline: 3px solid #3a2614; outline-offset: -3px; }
  }
  @keyframes tags-swing { from { transform: rotate(-32deg) scale(.7); opacity: 0; } 50% { transform: rotate(9deg); } }
  @keyframes tags-shake { 25%, 75% { transform: translateX(-6px); } 50% { transform: translateX(6px); } }
  @media (prefers-reduced-motion: reduce) { .tags .tags-item { animation: none; } }
</style>

<div class="tags">
  <label for="tags-input">What are you packing?</label>
  <div class="tags-box"><input id="tags-input" placeholder="Add an item" autocomplete="off"></div>
  <input type="hidden" name="packing" value="Raincoat,Torch,Good book">
</div>
<script>
  {
    document.querySelectorAll('.tags').forEach((field) => {
      const box = field.querySelector('.tags-box');
      const input = box.querySelector('input');
      const value = field.querySelector('[type="hidden"]');
      const colors = ['#f2cc8f', '#a8d5ba', '#f4a89a', '#c5b9e8', '#9fd3e6'];
      const items = () => [...box.querySelectorAll('.tags-item')];
      let made = 0;

      const sync = () => { value.value = items().map((t) => t.dataset.name).join(','); };

      function add(raw) {
        const name = raw.trim().slice(0, 28);
        if (!name) return;
        const twin = items().find((t) => t.dataset.name.toLowerCase() === name.toLowerCase());
        if (twin) {
          twin.classList.remove('is-twin'); void twin.offsetWidth; twin.classList.add('is-twin');
          return;
        }
        const tag = document.createElement('span');
        const remove = document.createElement('button');
        tag.className = 'tags-item';
        tag.dataset.name = name;
        tag.style.setProperty('--c', colors[made++ % colors.length]);
        remove.type = 'button';
        remove.textContent = '×';
        remove.setAttribute('aria-label', `Remove ${name}`);
        remove.addEventListener('click', () => { tag.remove(); sync(); input.focus(); });
        tag.append(name, remove);
        input.before(tag);
        sync();
      }

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); add(input.value); input.value = ''; }
        if (e.key === 'Backspace' && !input.value) { items().at(-1)?.remove(); sync(); }
      });
      input.addEventListener('paste', (e) => {
        const parts = e.clipboardData.getData('text').split(/[,\n;]+/);
        if (parts.length > 1) { e.preventDefault(); parts.forEach(add); }
      });
      box.addEventListener('click', (e) => e.target === box && input.focus());
      value.value.split(',').forEach(add);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/fields/luggage-tags/), see [more fields](../README.md) or [everything in the collection](../../README.md)
