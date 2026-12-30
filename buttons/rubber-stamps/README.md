# Rubber stamps

Approve or decline by slamming a stamp on the page. The ink lands a little crooked every time.

![Rubber stamps preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Special Elite.

**Make it yours:** Add a stamp with its own `data-mark` word and `--ink` colour. The chosen word is kept in `data-verdict` on the page.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Special+Elite&amp;display=swap">

<style>
  .desk {
    display: grid;
    grid-template-columns: 300px 150px;
    align-items: center;
    gap: 52px;
    font: 17px/1.55 "Special Elite", "Courier New", monospace;
    color: #2b2b33;

    & .desk-page { position: relative; min-height: 350px; padding: 28px 28px 24px; box-sizing: border-box; background: #fff; box-shadow: 7px 7px 0 #2b4d39; }
    & h2 { margin: 0 0 14px; font: inherit; font-size: 25px; line-height: 1.1; }
    & p { margin: 0 0 12px; }
    & .desk-mark { position: absolute; left: 50%; top: 66%; padding: 9px 15px 3px; border: 5px solid; border-radius: 7px; color: var(--ink); font-size: 34px; line-height: 1.1; letter-spacing: .04em; transform: translate(-50%, -50%) rotate(var(--turn)); mix-blend-mode: multiply; mask: radial-gradient(circle at 20% 30%, #0006 0 2%, #000 6%) 0 0 / 23px 19px, linear-gradient(#000, #000); mask-composite: intersect; }
    & .desk-stamps { display: grid; gap: 34px; justify-items: center; }
    & button { position: relative; padding: 0; border: 0; background: none; color: #fff; font: inherit; cursor: pointer; }
    & button svg { display: block; width: 104px; margin: auto; transition: transform .2s; }
    & button:hover svg { transform: translateY(-7px); }
    & button:focus-visible { outline: 3px dashed #fff; outline-offset: 7px; }
    & .is-flying { z-index: 2; pointer-events: none; }
    @media (max-width: 620px) { grid-template-columns: min(300px, 90vw); gap: 22px; & .desk-page { min-height: 300px; } & .desk-stamps { grid-auto-flow: column; } }
  }
</style>

<div class="desk">
  <article class="desk-page">
    <h2>Holiday request</h2>
    <p>From: Priya, accounts<br>Two weeks in August</p>
    <p>Reason: &ldquo;I have not seen the sea since the merger.&rdquo;</p>
  </article>
  <div class="desk-stamps">
    <button type="button" data-mark="APPROVED" style="--ink: #1f7a3f">Approve</button>
    <button type="button" data-mark="DECLINED" style="--ink: #c22a2a">Decline</button>
  </div>
</div>
<script>
  {
    document.querySelectorAll('.desk').forEach((desk) => {
      const page = desk.querySelector('.desk-page');
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let busy = false;

      desk.querySelectorAll('button').forEach((button) => {
        button.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 104 96" aria-hidden="true"><path d="M52 4c17 0 25 11 21 24-3 11-9 16-9 34H40c0-18-6-23-9-34C27 15 35 4 52 4z" fill="#a4562a"/><path d="M41 12q-6 8-1 18" fill="none" stroke="#e39a64" stroke-width="5" stroke-linecap="round"/><path d="M8 62h88v18H8z" fill="#7c3d1b"/><path d="M12 80h80v9H12z" fill="var(--ink)"/></svg>`);

        button.addEventListener('click', async () => {
          if (busy) return;
          busy = true;
          page.querySelector('.desk-mark')?.remove();
          const turn = `${Math.round(Math.random() * 16 - 14)}deg`;
          const stamp = button.querySelector('svg'), from = stamp.getBoundingClientRect(), to = page.getBoundingClientRect();
          const x = to.left + to.width / 2 - from.left - from.width / 2, y = to.top + to.height * .66 - from.top - from.height * .75;
          const spot = `translate(${x}px, ${y}px) rotate(${turn})`;
          button.classList.add('is-flying');
          if (!calm) {
            await stamp.animate([{ transform: 'none' }, { transform: `translate(${x}px, ${y - 90}px) scale(1.5)`, offset: .62, easing: 'ease-in' }, { transform: `${spot} scale(1.4)` }], { duration: 520, easing: 'ease-out', fill: 'forwards' }).finished;
            page.animate([{ transform: 'translateY(5px) rotate(.5deg)' }, { transform: 'none' }], 160);
          }
          const mark = document.createElement('strong');
          mark.className = 'desk-mark';
          mark.textContent = button.dataset.mark;
          mark.style.setProperty('--ink', button.style.getPropertyValue('--ink'));
          mark.style.setProperty('--turn', turn);
          page.append(mark);
          page.dataset.verdict = button.dataset.mark;
          if (!calm) await stamp.animate([{ transform: `${spot} scale(1.4)` }, { transform: `translate(${x}px, ${y - 110}px) scale(1.5)`, offset: .4 }, { transform: 'none' }], { duration: 560, delay: 120, easing: 'ease-in-out', fill: 'forwards' }).finished;
          stamp.getAnimations().forEach((move) => move.cancel());
          button.classList.remove('is-flying');
          busy = false;
        });
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/rubber-stamps/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
