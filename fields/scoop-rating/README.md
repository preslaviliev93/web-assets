# Ice cream rating

Rate from one to five scoops. They drop onto the cone, squash and wobble.

![Ice cream rating preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Sniglet.

**Make it yours:** It is a plain radio group named `rating`. Change the flavours with the `--c` colour on each scoop.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sniglet:wght@400;800&amp;display=swap">

<style>
  .scoops {
    display: grid;
    grid-template-columns: 200px 1fr;
    align-items: center;
    gap: 40px;
    width: min(620px, 92vw);
    margin: 0;
    padding: 0;
    border: 0;
    color: #5a2540;
    font: 400 20px/1.3 Sniglet, "Trebuchet MS", sans-serif;

    & svg { width: 200px; overflow: visible; }
    & .scoop { opacity: 0; transform: translateY(-120px); transition: transform .2s ease-in, opacity .15s; transform-box: fill-box; transform-origin: 50% 100%; }
    & .scoop.is-on { opacity: 1; transform: none; animation: scoop-land .5s .16s; }
    & .scoops-tower { transform-origin: 100px 300px; }
    &.is-swaying .scoops-tower { animation: scoop-sway .8s .1s; }
    & legend { float: left; width: 100%; margin-bottom: 22px; padding: 0; font-size: 31px; font-weight: 800; line-height: 1.1; }
    & .scoops-row { clear: both; display: flex; gap: 10px; }
    & label { position: relative; display: grid; place-items: center; width: 56px; height: 56px; border-radius: 50%; background: #fff; font-size: 23px; font-weight: 800; cursor: pointer; transition: background .15s, translate .15s; }
    & label:hover { translate: 0 -4px; }
    & label:has(:checked) { background: #ef4f7f; color: #fff; }
    & label:has(:focus-visible) { outline: 4px solid #5a2540; outline-offset: 3px; }
    & input { position: absolute; inset: 0; opacity: 0; margin: 0; cursor: pointer; }
    & output { display: block; margin-top: 20px; min-height: 1.3em; }
    @media (max-width: 560px) { grid-template-columns: 1fr; justify-items: center; gap: 24px; & svg { width: 150px; } & label { width: 50px; height: 50px; } }
  }
  @keyframes scoop-land { 0% { transform: scale(1.16, .78); } 45% { transform: scale(.94, 1.08); } 75% { transform: scale(1.04, .97); } }
  @keyframes scoop-sway { 25% { transform: rotate(-3.500deg); } 60% { transform: rotate(2.500deg); } 85% { transform: rotate(-1deg); } }
  @media (prefers-reduced-motion: reduce) { .scoops * { transition: none !important; animation: none !important; } }
</style>

<fieldset class="scoops">
  <svg viewBox="0 0 200 330" aria-hidden="true">
    <g class="scoops-tower">
      <g class="scoop" style="--c: #ffd34d"><use href="#scoop" y="-178" /></g>
      <g class="scoop" style="--c: #9a7be0"><use href="#scoop" y="-134" /></g>
      <g class="scoop" style="--c: #fff6e3"><use href="#scoop" y="-90" /></g>
      <g class="scoop" style="--c: #7b4a2e"><use href="#scoop" y="-46" /></g>
      <g class="scoop" style="--c: #ff7fa5"><use href="#scoop" y="-2" /></g>
      <path d="M52 210h96l-48 118z" fill="#e8a552" /><path d="M66 210l44 92M90 210l30 66M114 210l16 34M134 210l-44 92M110 210l-30 66M86 210l-16 34" stroke="#b97529" stroke-width="4" />
      <path d="M46 200h108v18H46z" fill="#f3bd73" />
    </g>
    <defs><g id="scoop"><path d="M50 200q-10-60 50-62 60 2 50 62-6 14-16 4-8 12-18 1-8 14-18 0-10 12-18-1-10 10-16-2-10 8-14-2z" fill="var(--c)" /><path d="M66 172q4-20 24-24" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7" /></g></defs>
  </svg>
  <div>
    <legend>How was the ice cream?</legend>
    <div class="scoops-row">
      <label><input type="radio" name="rating" value="1" aria-label="1 scoop">1</label>
      <label><input type="radio" name="rating" value="2" aria-label="2 scoops">2</label>
      <label><input type="radio" name="rating" value="3" aria-label="3 scoops">3</label>
      <label><input type="radio" name="rating" value="4" aria-label="4 scoops">4</label>
      <label><input type="radio" name="rating" value="5" aria-label="5 scoops">5</label>
    </div>
    <output>Pick a number of scoops</output>
  </div>
</fieldset>
<script>
  {
    document.querySelectorAll('.scoops').forEach((field) => {
      const scoops = [...field.querySelectorAll('.scoop')].reverse(); // the bottom scoop comes first
      const words = ['Mostly cone', 'It was cold, at least', 'A good summer ice cream', 'I would queue again', 'Brain freeze, no regrets'];

      field.addEventListener('change', ({ target }) => {
        const count = Number(target.value), before = scoops.filter((s) => s.classList.contains('is-on')).length;
        scoops.forEach((scoop, i) => {
          scoop.style.transitionDelay = scoop.style.animationDelay = '';
          if (i >= before && i < count) { // new scoops land one after the other
            scoop.style.transitionDelay = `${(i - before) * .13}s`;
            scoop.style.animationDelay = `${(i - before) * .13 + .18}s`;
          }
          scoop.classList.toggle('is-on', i < count);
        });
        field.classList.remove('is-swaying');
        void field.offsetWidth;
        field.classList.add('is-swaying');
        field.querySelector('output').textContent = words[count - 1];
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/fields/scoop-rating/), see [more fields](../README.md) or [everything in the collection](../../README.md)
