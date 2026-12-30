# Seesaw vote

Two choices on a plank. Every vote drops a weight and the seesaw tips toward the favourite.

![Seesaw vote preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Rubik.

**Make it yours:** Start counts with `data-votes` on each button. People can change their mind, and only their own weight moves over.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Rubik:wght@500;800&amp;display=swap">

<style>
  .seesaw {
    width: 600px;
    max-width: 94vw;
    text-align: center;
    font: 500 18px/1.3 Rubik, system-ui, sans-serif;
    color: #14304a;

    & h2 { margin: 0 0 92px; font-size: 29px; font-weight: 800; }
    & .seesaw-plank { position: relative; z-index: 1; display: flex; justify-content: space-between; align-items: end; height: 96px; border-bottom: 17px solid #d9632b; border-radius: 0 0 8px 8px; transform: rotate(var(--tilt, 0deg)); transform-origin: 50% 100%; transition: transform .9s cubic-bezier(.3, 1.8, .5, 1); }
    & button { position: relative; width: 41%; height: 82px; padding: 0; border: 0; border-radius: 13px 13px 0 0; background: var(--c); color: #fff; font: 800 25px/1 Rubik, system-ui, sans-serif; cursor: pointer; }
    & button small { display: block; margin-top: 7px; font-size: 16px; font-weight: 500; }
    & button:focus-visible { outline: 4px solid #14304a; outline-offset: 3px; }
    & button[aria-pressed="true"]::after { content: "Your vote"; position: absolute; left: 50%; bottom: calc(100% + 10px); padding: 13px 15px; border-radius: 50px; background: #14304a; font-size: 15px; font-weight: 500; white-space: nowrap; transform: translateX(-50%); animation: seesaw-drop .45s cubic-bezier(.6, 0, 1, .7); }
    & .seesaw-foot { display: block; width: 130px; margin: -3px auto 0; }
    @media (max-width: 480px) { & button { font-size: 20px; } & h2 { font-size: 23px; } }
  }
  @keyframes seesaw-drop { from { transform: translate(-50%, -170px); } }
  @media (prefers-reduced-motion: reduce) { .seesaw * { transition: none !important; animation: none !important; } .seesaw button::after { animation: none !important; } }
</style>

<div class="seesaw" role="group" aria-label="Pineapple on pizza">
  <h2>Pineapple on pizza</h2>
  <div class="seesaw-plank">
    <button type="button" aria-pressed="false" data-votes="7" style="--c: #1d8a4b">Always<small></small></button>
    <button type="button" aria-pressed="false" data-votes="7" style="--c: #d02f4b">Never<small></small></button>
  </div>
  <svg class="seesaw-foot" viewBox="0 0 130 70" aria-hidden="true"><path d="M65 0l60 70H5z" fill="#14304a" /></svg>
</div>
<script>
  {
    document.querySelectorAll('.seesaw').forEach((seesaw) => {
      const sides = [...seesaw.querySelectorAll('button')], votes = sides.map((side) => Number(side.dataset.votes));
      let mine = -1;

      function draw() {
        const now = votes.map((n, i) => n + (mine === i));
        sides.forEach((side, i) => {
          side.setAttribute('aria-pressed', mine === i);
          side.querySelector('small').textContent = `${now[i]} vote${now[i] === 1 ? '' : 's'}`;
        });
        const lean = (now[1] - now[0]) / Math.max(1, now[0] + now[1]);
        seesaw.style.setProperty('--tilt', `${Math.max(-11, Math.min(11, lean * 90))}deg`);
      }

      sides.forEach((side, i) => side.addEventListener('click', () => {
        mine = mine === i ? -1 : i;
        draw();
        seesaw.dispatchEvent(new CustomEvent('vote', { detail: mine, bubbles: true }));
      }));
      draw();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/seesaw-vote/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
