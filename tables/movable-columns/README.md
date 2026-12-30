# Movable columns

Drag a heading to put columns in the order you like, pull its edge to resize, and switch columns off.

![Movable columns preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Hanken Grotesk.

**Make it yours:** Alt with the arrow keys moves a column from the keyboard. The order is saved with `localStorage` under `data-key`.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@500;700&amp;display=swap">

<style>
  .birds {
    width: min(1000px, 95vw);
    color: #0e2238;
    font: 500 17px/1.3 "Hanken Grotesk", "Trebuchet MS", sans-serif;

    & .birds-top { display: flex; flex-wrap: wrap; align-items: center; gap: 9px; margin-bottom: 18px; }
    & h2 { margin: 0 auto 0 0; font-size: 37px; font-weight: 700; letter-spacing: -.02em; line-height: 1.1; }
    & .birds-top label { position: relative; padding: 9px 14px; border: 2px solid #0e2238; border-radius: 30px; cursor: pointer; }
    & .birds-top label:has(:checked) { background: #0e2238; color: #fff; }
    & .birds-top label:has(:focus-visible) { outline: 3px solid #ff6a3d; outline-offset: 2px; }
    & .birds-top input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
    & .birds-table { overflow-x: auto; background: #fff; box-shadow: 0 9px 0 #9cc4ee; }
    & table { border-collapse: collapse; table-layout: fixed; }
    & th, & td { position: relative; box-sizing: border-box; padding: 15px 18px; overflow: hidden; text-align: left; text-overflow: ellipsis; white-space: nowrap; }
    & th { background: #0e2238; color: #fff; font-weight: 700; cursor: grab; touch-action: none; user-select: none; -webkit-user-select: none; }
    & th:focus-visible { outline: 3px solid #ff6a3d; outline-offset: -4px; }
    & th i { position: absolute; right: 0; top: 0; width: 13px; height: 100%; cursor: col-resize; background: linear-gradient(#fff5 0 0) 100% 50% / 3px 50% no-repeat; }
    & th i:hover { background-color: #ff6a3d; }
    & tr:nth-child(even) td { background: #f0f6fd; }
    & .is-moving { z-index: 2; background: #ff6a3d !important; color: #0e2238; cursor: grabbing; }
    & td.is-moving { background: #ffd9cb !important; }
    & .birds-colour { display: inline-block; width: 19px; height: 19px; margin-right: 10px; border-radius: 50% 50% 50% 0; background: var(--c); vertical-align: -3px; }
  }
</style>

<section class="birds" data-key="birds-columns" aria-label="Birds seen">
  <div class="birds-top"><h2>Birds from the bus</h2></div>
  <div class="birds-table"><table><thead><tr></tr></thead><tbody></tbody></table></div>
</section>
<script>
  {
    document.querySelectorAll('.birds').forEach((section) => {
      const columns = { bird: ['Bird', 210], seen: ['Seen', 110], where: ['Where', 200], doing: ['Doing', 230], wings: ['Wings', 120], mood: ['Mood', 130] };
      const rows = [['Magpie', 'Mon', 'Fence, stop 12', 'Stealing a pen lid', 56, 'Smug', '#1b2a4a'], ['Grey heron', 'Mon', 'Canal bridge', 'Nothing at all', 185, 'Patient', '#8b9bb0'], ['Goldfinch', 'Tue', 'Car park thistles', 'Eating upside down', 23, 'Busy', '#f2b807'], ['Jay', 'Wed', 'Oak by the school', 'Hiding an acorn', 55, 'Shifty', '#d98c73'], ['Starling', 'Wed', 'Bakery roof', 'Copying a car alarm', 40, 'Loud', '#3b2f63'], ['Kingfisher', 'Thu', 'Canal, one second', 'Leaving', 25, 'Late', '#0f9bd8'], ['Pigeon', 'Fri', 'On the bus', 'Travelling to work', 66, 'Calm', '#7c8aa5'], ['Robin', 'Fri', 'Stop 4', 'Shouting at a leaf', 21, 'Furious', '#e2572b']];
      const ids = Object.keys(columns), head = section.querySelector('thead tr'), body = section.querySelector('tbody'), table = section.querySelector('table');
      let saved = null;
      try { saved = JSON.parse(localStorage.getItem(section.dataset.key)); } catch { /* storage switched off */ }
      let order = saved?.order?.filter((id) => columns[id]) ?? ids;
      const hidden = new Set(saved?.hidden), width = { ...Object.fromEntries(ids.map((id) => [id, columns[id][1]])), ...saved?.width };

      const save = () => { try { localStorage.setItem(section.dataset.key, JSON.stringify({ order, hidden: [...hidden], width })); } catch { /* private window */ } };
      const cells = (id) => [...table.querySelectorAll(`[data-id="${id}"]`)];
      const shown = () => order.filter((id) => !hidden.has(id));
      function value(row, id) {
        const text = row[ids.indexOf(id)];
        return id === 'bird' ? `<span class="birds-colour" style="--c:${row[6]}"></span>${text}` : id === 'wings' ? `${text} cm` : text;
      }
      function draw() {
        const list = shown();
        head.innerHTML = list.map((id) => `<th scope="col" data-id="${id}" tabindex="0" style="width:${width[id]}px">${columns[id][0]}<i></i></th>`).join('');
        body.innerHTML = rows.map((row) => `<tr>${list.map((id) => `<td data-id="${id}">${value(row, id)}</td>`).join('')}</tr>`).join('');
        table.style.width = `${list.reduce((sum, id) => sum + width[id], 0)}px`;
        save();
      }
      // Redraw in the new order, then slide every column from where it was.
      function move(id, to, skip) {
        const list = shown(), before = new Map(list.map((c) => [c, cells(c)[0].getBoundingClientRect().left])), other = list[to];
        if (!other || other === id) return;
        const target = order.indexOf(other);
        order = order.filter((c) => c !== id);
        order.splice(target, 0, id);
        draw();
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        for (const c of shown()) {
          const gap = before.get(c) - cells(c)[0].getBoundingClientRect().left;
          if (gap && c !== skip) cells(c).forEach((cell) => cell.animate([{ transform: `translateX(${gap}px)` }, { transform: 'none' }], { duration: 220, easing: 'ease-out' }));
        }
      }
      head.addEventListener('pointerdown', (event) => {
        const cell = event.target.closest('th'), id = cell?.dataset.id;
        if (!id) return;
        event.preventDefault();
        const startX = event.clientX, grip = event.clientX - cell.getBoundingClientRect().left, sizing = event.target.matches('i'), from = width[id];
        const follow = (e) => {
          if (sizing) {
            width[id] = Math.max(70, from + e.clientX - startX);
            cells(id)[0].style.width = `${width[id]}px`;
            table.style.width = `${shown().reduce((sum, c) => sum + width[c], 0)}px`;
            return;
          }
          // Work from the widths, because the columns themselves may still be sliding.
          const start = table.getBoundingClientRect().left, list = shown(), mine = list.indexOf(id), edge = (n) => start + shown().slice(0, n).reduce((sum, c) => sum + width[c], 0);
          const x = Math.max(start + 1, Math.min(edge(list.length) - 1, e.clientX)), over = list.findIndex((_, n) => x < edge(n + 1));
          if (over !== mine) {
            const room = Math.min(width[list[over]], width[id]);
            if (over > mine ? x > edge(over + 1) - room : x < edge(over) + room) move(id, over, id);
          }
          const left = edge(shown().indexOf(id));
          cells(id).forEach((c) => { c.classList.add('is-moving'); c.style.transform = `translateX(${e.clientX - grip - left}px)`; });
        };
        const end = () => { removeEventListener('pointermove', follow); removeEventListener('pointerup', end); removeEventListener('pointercancel', end); draw(); };
        addEventListener('pointermove', follow);
        addEventListener('pointerup', end);
        addEventListener('pointercancel', end);
      });
      head.addEventListener('keydown', (event) => {
        const by = { ArrowRight: 1, ArrowLeft: -1 }[event.key], id = event.target.dataset.id;
        if (!by || !id) return;
        event.preventDefault();
        const at = shown().indexOf(id) + by;
        if (event.altKey) { move(id, at); cells(id)[0].focus(); } else head.children[at]?.focus();
      });
      section.querySelector('.birds-top').insertAdjacentHTML('beforeend', ids.slice(1).map((id) => `<label><input type="checkbox" value="${id}" ${hidden.has(id) ? '' : 'checked'}>${columns[id][0]}</label>`).join(''));
      section.querySelector('.birds-top').addEventListener('change', ({ target }) => { hidden[target.checked ? 'delete' : 'add'](target.value); draw(); });
      draw();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/tables/movable-columns/), see [more tables](../README.md) or [everything in the collection](../../README.md)
