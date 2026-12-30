# Lift call button

Press to call the lift. The ring lights up, the needle sweeps down the floors and the doors slide open.

![Lift call button preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Limelight.

**Make it yours:** Set `data-floor` to where the lift is waiting, from 0 to 6. The `arrive` event fires when the doors open, so follow your link there.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Limelight&amp;display=swap">

<style>
  .lift {
    --brass: #e2b04a;
    display: grid;
    grid-template-columns: 210px 96px;
    align-items: center;
    gap: 34px;
    color: var(--brass);
    font: 17px/1.2 Limelight, Georgia, serif;

    & .lift-dial { display: block; width: 210px; overflow: visible; }
    & .lift-dial text { fill: currentColor; font-size: 15px; text-anchor: middle; dominant-baseline: central; }
    & .lift-needle { transform-origin: 105px 100px; transform: rotate(calc(var(--at, 5) * 25deg - 75deg)); }
    & .lift-door { position: relative; height: 230px; margin-top: 10px; overflow: hidden; border: 9px solid var(--brass); border-bottom-width: 5px; background: radial-gradient(circle at 50% 0, #fff2c4, #e6a84f 60%, #a5572c); display: grid; place-items: center; color: #4a2410; font-size: 25px; text-align: center; }
    & .lift-door i { position: absolute; inset: 0 50% 0 0; background: repeating-linear-gradient(135deg, #d5a13d 0 3px, #0000 3px 18px), repeating-linear-gradient(45deg, #d5a13d 0 3px, #0000 3px 18px), #0f332c; border-right: 2px solid #0a221d; transition: transform .9s cubic-bezier(.6, 0, .3, 1); }
    & .lift-door i + i { inset: 0 0 0 50%; border-width: 0 0 0 2px; border-left: 2px solid #0a221d; }
    &.is-open .lift-door i { transform: translateX(-94%); }
    &.is-open .lift-door i + i { transform: translateX(94%); }
    & .lift-plate { display: grid; justify-items: center; gap: 14px; padding: 20px 0 16px; border-radius: 6px; background: linear-gradient(115deg, #c8932f, #f4d385 45%, #c08a28); color: #3d2708; box-shadow: 0 6px 0 #0a221d; }
    & button { width: 60px; height: 60px; padding: 0; border: 0; border-radius: 50%; background: radial-gradient(circle at 40% 32%, #fff, #d9d2c2 70%); box-shadow: 0 0 0 5px #7a5614, 0 5px 0 5px #5a3e0b; color: #7a5614; cursor: pointer; transition: box-shadow .2s, translate .08s, color .2s; }
    & button:active { translate: 0 3px; }
    & button svg { display: block; margin: auto; width: 26px; }
    &.is-called button { color: #ff5a1f; box-shadow: 0 0 0 5px #ff8a3c, 0 0 26px 9px #ff8a3c; }
    & button:focus-visible { outline: 3px solid #17493f; outline-offset: 8px; }
    @media (max-width: 420px) { grid-template-columns: 190px 90px; gap: 18px; & .lift-dial { width: 190px; } }
  }
</style>

<div class="lift" data-floor="5">
  <div>
    <svg class="lift-dial" viewBox="0 0 210 104" aria-hidden="true">
      <path d="M5 104a100 100 0 0 1 200 0z" fill="none" stroke="currentColor" stroke-width="5" />
      <g class="lift-floors"></g>
      <path class="lift-needle" d="M101 100 105 44 109 100z" fill="currentColor" />
      <circle cx="105" cy="100" r="9" fill="currentColor" />
    </svg>
    <div class="lift-door"><span>Going<br>up?</span><i></i><i></i></div>
  </div>
  <div class="lift-plate">
    <button type="button" aria-label="Call the lift"><svg viewBox="0 0 26 24" aria-hidden="true"><path d="M13 2 24 22H2z" fill="currentColor" /></svg></button>
    <span role="status">Call</span>
  </div>
</div>
<script>
  {
    document.querySelectorAll('.lift').forEach((lift) => {
      const status = lift.querySelector('[role="status"]');
      const speed = 420; // milliseconds per floor
      let floor = Number(lift.dataset.floor), timer;

      lift.querySelector('.lift-floors').innerHTML = ['G', 1, 2, 3, 4, 5, 6].map((name, i) => {
        const angle = (i * 25 - 165) * Math.PI / 180;
        return `<text x="${105 + Math.cos(angle) * 78}" y="${100 + Math.sin(angle) * 78}">${name}</text>`;
      }).join('');
      const point = () => lift.style.setProperty('--at', floor);
      point();

      lift.querySelector('button').addEventListener('click', () => {
        if (lift.classList.contains('is-called')) return;
        clearTimeout(timer);
        lift.classList.remove('is-open');
        lift.classList.add('is-called');
        status.textContent = 'Coming';
        const needle = lift.querySelector('.lift-needle');
        needle.style.transition = `transform ${floor * speed + 200}ms cubic-bezier(.45, 0, .4, 1)`;
        const trip = floor * speed + 300;
        floor = 0;
        point();
        timer = setTimeout(() => {
          lift.classList.remove('is-called');
          lift.classList.add('is-open');
          status.textContent = 'Here';
          lift.dispatchEvent(new CustomEvent('arrive', { bubbles: true }));
          timer = setTimeout(() => { // Doors close and the lift goes back up.
            lift.classList.remove('is-open');
            status.textContent = 'Call';
            floor = Number(lift.dataset.floor);
            point();
          }, 5000);
        }, trip);
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/lift-call/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
