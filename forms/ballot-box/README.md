# Ballot box

A poll on a paper slip. Your vote folds, drops through the slot and the box shows the running count.

![Ballot box preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Zilla Slab.

**Make it yours:** Set the starting counts with `data-votes`. Listen for `vote` to save the choice, and send back real totals.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Zilla+Slab:wght@500;700&amp;display=swap">

<style>
  .ballot {
    position: relative;
    display: grid;
    justify-items: center;
    width: min(520px, 94vw);
    height: 570px;
    align-content: end;
    color: #1b1b3a;
    font: 500 20px/1.35 "Zilla Slab", Rockwell, Georgia, serif;

    & .ballot-paper { position: absolute; top: 0; width: min(390px, 88vw); height: 330px; padding: 24px 30px; box-sizing: border-box; background: #fff; border: 0; margin: 0; clip-path: inset(0 0 -20px); }
    & .ballot-slip { position: absolute; top: 8px; height: 326px; width: 100%; display: grid; justify-items: center; overflow: hidden; }
    & h2 { margin: 0 0 14px; font-size: 28px; line-height: 1.12; }
    & .ballot-paper label { display: flex; align-items: center; gap: 14px; padding: 9px 0; border-top: 2px solid #1b1b3a; cursor: pointer; }
    & .ballot-paper input { appearance: none; position: relative; width: 28px; height: 28px; margin: 0; flex: none; border: 3px solid; }
    & .ballot-paper input:checked { background: linear-gradient(45deg, #0000 43%, #d5263c 43% 57%, #0000 57%), linear-gradient(-45deg, #0000 43%, #d5263c 43% 57%, #0000 57%); }
    & .ballot-paper input:focus-visible { outline: 3px solid #d5263c; outline-offset: 2px; }
    & .ballot-box { position: relative; z-index: 1; width: 100%; height: 236px; background: #2c3e9e; border-top: 18px solid #3d52c4; }
    & .ballot-box::before { content: ""; position: absolute; left: 50%; top: -14px; width: min(410px, 90vw); height: 9px; margin-left: calc(min(410px, 90vw) / -2); border-radius: 5px; background: #0f1642; }
    & .ballot-box button { display: block; margin: 66px auto 0; padding: 16px 40px; border: 0; background: #f4c430; color: #1b1b3a; font: inherit; font-size: 23px; font-weight: 700; cursor: pointer; }
    & .ballot-box button:hover { background: #ffdb62; }
    & .ballot-box button:focus-visible { outline: 4px solid #fff; outline-offset: 3px; }
    & .ballot-hint { margin: 10px 0 0; text-align: center; color: #fff; }
    & ul { display: none; margin: 0; padding: 20px 28px 0; list-style: none; color: #fff; }
    & li { display: grid; grid-template-columns: 1fr auto; margin-bottom: 9px; line-height: 1.2; }
    & li::after { content: ""; grid-column: 1 / -1; height: 15px; margin-top: 5px; background: linear-gradient(90deg, var(--c, #8fa0f0) calc(var(--v) * 1%), #1d2a75 0); background-size: 100% 100%; animation: ballot-count .8s ease-out; }
    & li.is-mine { --c: #f4c430; }
    &.is-done ul { display: block; } &.is-done .ballot-box button, &.is-done .ballot-hint { display: none; }
  }
  @keyframes ballot-count { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0); } }
  @media (prefers-reduced-motion: reduce) { .ballot li::after { animation: none; } }
</style>

<form class="ballot">
  <div class="ballot-slip"><fieldset class="ballot-paper">
    <h2>What should we build in the empty lot?</h2>
    <label><input type="radio" name="vote" value="Skate park" data-votes="212">Skate park</label>
    <label><input type="radio" name="vote" value="Orchard" data-votes="246">Orchard</label>
    <label><input type="radio" name="vote" value="Open-air cinema" data-votes="238">Open-air cinema</label>
    <label><input type="radio" name="vote" value="Just leave it alone" data-votes="97">Just leave it alone</label>
  </fieldset></div>
  <div class="ballot-box"><button>Cast my vote</button><p class="ballot-hint" aria-live="polite"></p><ul aria-live="polite"></ul></div>
</form>
<script>
  {
    document.querySelectorAll('.ballot').forEach((form) => {
      const paper = form.querySelector('.ballot-paper'), options = [...form.querySelectorAll('input')];

      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        const mine = options.find((o) => o.checked);
        if (!mine) { form.querySelector('.ballot-hint').textContent = 'Mark one box on the paper first.'; return options[0].focus(); }
        form.querySelector('button').disabled = true;
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
          await paper.animate([
            { transform: 'none', clipPath: 'inset(0)' },
            { transform: 'translateY(-26px)', clipPath: 'inset(0)', offset: .2, easing: 'ease-in' },
            { transform: 'translateY(340px)', clipPath: 'inset(0)' },
          ], { duration: 1100, easing: 'ease-out', fill: 'forwards' }).finished;
        }
        paper.style.visibility = 'hidden';
        const votes = options.map((o) => Number(o.dataset.votes) + (o === mine)), total = votes.reduce((a, b) => a + b), most = Math.max(...votes);
        form.querySelector('ul').innerHTML = options.map((o, i) => `<li class="${o === mine ? 'is-mine' : ''}" style="--v:${votes[i] / most * 100}"><span></span><b>${Math.round(votes[i] / total * 100)}%</b></li>`).join('');
        form.querySelectorAll('li span').forEach((name, i) => { name.textContent = options[i].value; });
        form.classList.add('is-done');
        form.dispatchEvent(new CustomEvent('vote', { detail: mine.value, bubbles: true }));
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/forms/ballot-box/), see [more forms](../README.md) or [everything in the collection](../../README.md)
