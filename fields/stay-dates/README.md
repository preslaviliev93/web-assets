# Date range picker

Pick two dates and a band stretches between them, counting nights as you hover.

![Date range picker preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Nunito Sans.

**Make it yours:** Read the ISO dates from the hidden `from` and `to` inputs. Past days are switched off.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600;800&amp;display=swap">

<style>
  .stay {
    --pick: #ff7f50;
    --band: #ffe0d4;
    width: min(720px, 94vw);
    box-sizing: border-box;
    padding: 28px 32px 24px;
    border-radius: 20px;
    background: #fff;
    color: #10302f;

    & .stay-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
    & output { font-size: 23px; font-weight: 800; }
    & .stay-turn { display: flex; gap: 8px; }
    & .stay-turn button { width: 44px; height: 44px; border: 2px solid #c9d8d7; border-radius: 50%; background: none; color: inherit; font: inherit; font-size: 20px; cursor: pointer; }
    & .stay-turn button:hover:not(:disabled) { border-color: var(--pick); }
    & .stay-turn button:disabled { opacity: .35; }
    & .stay-months { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; }
    & h3 { margin: 0 0 10px; font-size: 18px; }
    & .stay-grid { display: grid; grid-template-columns: repeat(7, 1fr); row-gap: 3px; min-height: 290px; align-content: start; }
    & .stay-grid span { height: 28px; text-align: center; font-size: 14px; color: #587371; }
    & .stay-grid button { height: 40px; padding: 0; border: 0; border-radius: 0; background: none; color: inherit; font: inherit; font-size: 16px; font-variant-numeric: tabular-nums; cursor: pointer; }
    & .stay-grid button:disabled { color: #a9b9b8; cursor: default; }
    & .stay-grid button:hover:not(:disabled) { border-radius: 12px; box-shadow: inset 0 0 0 2px var(--pick); }
    & .stay-grid .is-between { background: var(--band); }
    & .stay-grid .is-first, & .stay-grid .is-last { background: var(--pick); font-weight: 800; }
    & .stay-grid .is-first { border-radius: 12px 0 0 12px; }
    & .stay-grid .is-last { border-radius: 0 12px 12px 0; }
    & .stay-grid .is-first.is-last { border-radius: 12px; }
    & :focus-visible { outline: 3px solid #10302f; outline-offset: -2px; }
    @media (max-width: 640px) { padding: 20px 16px; & .stay-months { grid-template-columns: 1fr; } & .stay-months > :last-child { display: none; } & output { font-size: 19px; } }
  }
</style>

<div class="stay">
  <div class="stay-top">
    <output aria-live="polite"></output>
    <div class="stay-turn"><button type="button" data-turn="-1" aria-label="Earlier month">‹</button><button type="button" data-turn="1" aria-label="Later month">›</button></div>
  </div>
  <div class="stay-months"></div>
  <input type="hidden" name="from"><input type="hidden" name="to">
</div>
<script>
  {
    document.querySelectorAll('.stay').forEach((picker) => {
      const months = picker.querySelector('.stay-months');
      const [from, to] = picker.querySelectorAll('input');
      const day = 864e5;
      // Work in UTC days, so daylight saving never adds or drops one.
      const now = new Date();
      const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
      let year = now.getFullYear(), month = now.getMonth(), first = null, last = null, hover = null;
      const iso = (t) => (t === null ? '' : new Date(t).toISOString().slice(0, 10));
      const pretty = (t) => new Date(t).toLocaleDateString('en', { day: 'numeric', month: 'short', timeZone: 'UTC' });

      function build() {
        months.innerHTML = [0, 1].map((offset) => {
          const start = Date.UTC(year, month + offset, 1);
          const length = new Date(Date.UTC(year, month + offset + 1, 0)).getUTCDate();
          const blanks = (new Date(start).getUTCDay() + 6) % 7;
          const title = new Date(start).toLocaleDateString('en', { month: 'long', year: 'numeric', timeZone: 'UTC' });
          return `<div><h3>${title}</h3><div class="stay-grid">${['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => `<span>${d}</span>`).join('')}${Array.from({ length }, (_, i) => {
            const t = start + i * day;
            return `<button type="button" data-t="${t}" ${i ? '' : `style="grid-column:${blanks + 1}"`} ${t < today ? 'disabled' : ''} aria-label="${pretty(t)}">${i + 1}</button>`;
          }).join('')}</div></div>`;
        }).join('');
        picker.querySelector('[data-turn="-1"]').disabled = Date.UTC(year, month, 1) <= today;
        paint();
      }
      function paint() {
        const end = last ?? (hover > first ? hover : null);
        months.querySelectorAll('button').forEach((b) => {
          const t = Number(b.dataset.t);
          b.classList.toggle('is-first', first !== null && t === first);
          b.classList.toggle('is-last', first !== null && t === (end ?? first));
          b.classList.toggle('is-between', end !== null && first !== null && t > first && t < end);
          b.setAttribute('aria-pressed', t === first || t === last);
        });
        const nights = end ? (end - first) / day : 0;
        picker.querySelector('output').textContent = first === null ? 'When are you coming?' : !end ? `From ${pretty(first)}. Now pick a leaving day.` : `${pretty(first)} to ${pretty(end)}, ${nights} night${nights === 1 ? '' : 's'}`;
        from.value = iso(first); to.value = iso(last);
      }

      months.addEventListener('click', (e) => {
        const t = Number(e.target.dataset.t);
        if (!t) return;
        if (first === null || last !== null || t <= first) { first = t; last = null; } else last = t;
        hover = null;
        paint();
        if (last) picker.dispatchEvent(new CustomEvent('stay', { detail: { from: from.value, to: to.value } }));
      });
      const preview = (e) => { if (first !== null && last === null && e.target.dataset.t) { hover = Number(e.target.dataset.t); paint(); } };
      months.addEventListener('pointerover', preview);
      months.addEventListener('focusin', preview);
      months.addEventListener('keydown', (e) => {
        const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
        if (!step) return;
        e.preventDefault();
        months.querySelector(`[data-t="${Number(e.target.dataset.t) + step * day}"]:not(:disabled)`)?.focus();
      });
      picker.querySelector('.stay-turn').addEventListener('click', ({ target }) => {
        if (!target.dataset.turn) return;
        month += Number(target.dataset.turn);
        build();
      });
      build();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/fields/stay-dates/), see [more fields](../README.md) or [everything in the collection](../../README.md)
