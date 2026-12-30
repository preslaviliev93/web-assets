# Sticky note board

A to-do board with notes you drag between columns. They tilt as they move and make room for each other.

![Sticky note board preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Shantell Sans.

**Make it yours:** Listen for `board` to save changes. With the keyboard, focus a note and use Ctrl with the arrow keys.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Shantell+Sans:wght@400;600&amp;display=swap">

<style>
  .board {
    width: min(1020px, 94vw);
    padding: 28px 30px 32px;
    box-sizing: border-box;
    border: 14px solid #d9d9d6;
    border-radius: 14px;
    background: linear-gradient(120deg, #fff 30%, #f3f6f6 50%, #fff 64%);
    color: #26282c;
    box-shadow: 0 24px 30px -12px #2e1d1099;

    & .board-columns { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 26px; }
    & h2 { display: flex; justify-content: space-between; margin: 0 0 16px; padding-bottom: 8px; border-bottom: 5px solid var(--pen); border-radius: 3px 6px 4px 8px; font-size: 26px; font-weight: 600; color: var(--pen); }
    & ul { display: grid; grid-template-columns: 1fr 1fr; grid-auto-rows: 136px; align-content: start; gap: 14px; min-height: 436px; margin: 0; padding: 0; list-style: none; }
    & li { position: relative; padding: 16px 13px; background: var(--c); font-size: 18px; line-height: 1.25; rotate: var(--tilt); box-shadow: 0 12px 10px -8px #0005; cursor: grab; touch-action: none; user-select: none; -webkit-user-select: none; }
    & li.is-held { z-index: 5; cursor: grabbing; scale: 1.08; box-shadow: 0 26px 22px -12px #0007; pointer-events: none; }
    & li:focus-visible { outline: 3px solid #26282c; outline-offset: 3px; }
    @media (max-width: 760px) { padding: 14px 12px; border-width: 8px; & .board-columns { gap: 9px; } & h2 { font-size: 16px; } & ul { grid-template-columns: 1fr; grid-auto-rows: 96px; } & li { padding: 9px 7px; font-size: 14px; } }
  }
</style>

<div class="board">
  <div class="board-columns">
    <section style="--pen: #c2331f"><h2>To do</h2><ul><li style="--c: #ffe66d; --tilt: -2deg">Order more flour</li><li style="--c: #ff9f9f; --tilt: 1.5deg">Call the piano tuner</li><li style="--c: #a8e6cf; --tilt: 1deg">Find out who owns the parrot</li><li style="--c: #ffe66d; --tilt: -1deg">Fix the door that sings</li></ul></section>
    <section style="--pen: #1f5fc2"><h2>Doing</h2><ul><li style="--c: #a9d6ff; --tilt: 2deg">Paint the sign, again</li><li style="--c: #a8e6cf; --tilt: -1.5deg">Teach Otto the till</li></ul></section>
    <section style="--pen: #1d7f45"><h2>Done</h2><ul><li style="--c: #ff9f9f; --tilt: -1deg">Say sorry to the baker</li></ul></section>
  </div>
</div>
<script>
  {
    document.querySelectorAll('.board').forEach((board) => {
      const lists = [...board.querySelectorAll('ul')], calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      lists.forEach((list) => list.previousElementSibling.append(document.createElement('span')));
      const count = () => lists.forEach((list) => { list.previousElementSibling.lastChild.textContent = list.children.length; });

      // Change the order, then slide every other note from its old place to the new one.
      function reorder(change, skip) {
        const notes = [...board.querySelectorAll('li')], before = notes.map((n) => [n.offsetLeft, n.offsetTop, n.offsetParent]);
        change();
        count();
        if (!calm) notes.forEach((note, i) => {
          if (note === skip) return;
          const x = before[i][0] - note.offsetLeft, y = before[i][1] - note.offsetTop;
          if (x || y) note.animate([{ translate: `${x}px ${y}px` }, { translate: '0 0' }], { duration: 260, easing: 'cubic-bezier(.3, 1.3, .5, 1)' });
        });
      }
      const save = () => board.dispatchEvent(new CustomEvent('board', { detail: lists.map((l) => [...l.children].map((n) => n.textContent)) }));

      board.querySelectorAll('li').forEach((note) => {
        let grab = null;
        note.tabIndex = 0;
        note.addEventListener('pointerdown', (e) => {
          note.setPointerCapture(e.pointerId);
          const box = note.getBoundingClientRect();
          grab = { dx: e.clientX - box.left - box.width / 2, dy: e.clientY - box.top - box.height / 2, lean: 0 };
          note.classList.add('is-held');
        });
        note.addEventListener('pointermove', (e) => {
          if (!grab) return;
          // Find what is under the pointer and take that place.
          const under = document.elementFromPoint(e.clientX, e.clientY), other = under?.closest('.board li'), list = under?.closest('section')?.querySelector('ul');
          if (other && other !== note && board.contains(other)) {
            const all = [...other.parentElement.children], after = other.parentElement === note.parentElement && all.indexOf(note) < all.indexOf(other);
            reorder(() => (after ? other.after(note) : other.before(note)), note);
          } else if (!other && list && list !== note.parentElement && lists.includes(list)) reorder(() => list.append(note), note);
          note.style.translate = '';
          const home = note.getBoundingClientRect();
          note.style.translate = `${e.clientX - grab.dx - home.left - home.width / 2}px ${e.clientY - grab.dy - home.top - home.height / 2}px`;
          grab.lean += (Math.max(-14, Math.min(14, e.movementX * 1.6)) - grab.lean) * 0.25;
          note.style.rotate = `${grab.lean}deg`;
        });
        ['pointerup', 'pointercancel'].forEach((type) => note.addEventListener(type, () => {
          if (!grab) return;
          grab = null;
          const from = note.style.translate;
          note.style.translate = note.style.rotate = '';
          note.classList.remove('is-held');
          if (from && !calm) note.animate([{ translate: from }, { translate: '0 0' }], { duration: 240, easing: 'cubic-bezier(.3, 1.3, .5, 1)' });
          save();
        }));
        note.addEventListener('keydown', (e) => {
          if (!e.ctrlKey) return;
          const at = lists.indexOf(note.parentElement);
          const move = {
            ArrowRight: () => lists[at + 1]?.append(note), ArrowLeft: () => lists[at - 1]?.append(note),
            ArrowUp: () => note.previousElementSibling?.before(note), ArrowDown: () => note.nextElementSibling?.after(note),
          }[e.key];
          if (move) { e.preventDefault(); reorder(move); note.focus(); save(); }
        });
      });
      count();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/components/sticky-board/), see [more components](../README.md) or [everything in the collection](../../README.md)
