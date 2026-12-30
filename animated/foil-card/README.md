# Holographic foil card

A collectible card that tilts under the pointer while the foil shifts colour and the art moves in layers.

![Holographic foil card preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Change `--foil` for the strength of the effect. The art is one inline SVG with three depth layers.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .foil {
    --mx: 50%;
    --my: 50%;
    --rx: 0deg;
    --ry: 0deg;
    --foil: .55;
    width: 310px;
    height: 434px;
    perspective: 900px;
    touch-action: none;

    & .foil-card {
      position: relative;
      display: flex;
      flex-direction: column;
      box-sizing: border-box;
      height: 100%;
      padding: 14px;
      border-radius: 20px;
      background: #ffcf4d;
      color: #2b1a4a;
      transform: rotateX(var(--rx)) rotateY(var(--ry));
      transform-style: preserve-3d;
      transition: transform .5s cubic-bezier(.2, 1.4, .4, 1);
      box-shadow: 0 30px 44px -18px #130a2bcc;
    }
    &.is-active .foil-card { transition-duration: .06s; }

    & .foil-head { display: flex; justify-content: space-between; align-items: baseline; padding: 0 6px 9px; font-size: 23px; font-weight: 700; }
    & .foil-head small { font-size: 16px; }
    & .foil-art { position: relative; height: 236px; border-radius: 11px; overflow: hidden; background: #0f8ba0; }
    & .foil-art svg { position: absolute; inset: -14px; width: calc(100% + 28px); height: calc(100% + 28px); }
    & .foil-art g { transition: transform .1s; }
    & .foil-art g:nth-of-type(1) { transform: translate(calc(var(--ry) / 1deg * -.25px), calc(var(--rx) / 1deg * .25px)); }
    & .foil-art g:nth-of-type(2) { transform: translate(calc(var(--ry) / 1deg * .35px), calc(var(--rx) / 1deg * -.35px)); }
    & .foil-art g:nth-of-type(3) { transform: translate(calc(var(--ry) / 1deg * .8px), calc(var(--rx) / 1deg * -.8px)); }
    & p { margin: 13px 6px 0; font-size: 16px; line-height: 1.4; }
    & .foil-foot { margin-top: auto; padding: 0 6px; font-size: 14px; font-weight: 700; }

    /* Text stays above the foil, so it is always readable. */
    & .foil-head, & p, & .foil-foot { position: relative; z-index: 1; }

    /* The rainbow bands slide with the pointer. The glare is a soft white spot on top. */
    & .foil-shine, & .foil-glare { position: absolute; inset: 0; border-radius: inherit; pointer-events: none; transition: opacity .4s; }
    & .foil-shine {
      opacity: calc(var(--foil) * .5);
      mix-blend-mode: color-dodge;
      background:
        repeating-linear-gradient(115deg, #ff3d6e 0, #ffb13d 7%, #f6ff5c 14%, #4dffb0 21%, #3dc8ff 28%, #a06bff 35%, #ff3d6e 42%) var(--mx) var(--my) / 260% 260%,
        repeating-linear-gradient(65deg, #0000 0 5px, #fff3 5px 7px);
      background-blend-mode: soft-light;
      
      mask: radial-gradient(circle at var(--mx) var(--my), #000, #0004 70%);
    }
    & .foil-glare { opacity: 0; background: radial-gradient(circle at var(--mx) var(--my), #ffffffb0, #fff0 45%); mix-blend-mode: overlay; }
    &.is-active .foil-shine { opacity: var(--foil); }
    &.is-active .foil-glare { opacity: 1; }
  }
  @media (prefers-reduced-motion: reduce) { .foil .foil-card { transform: none; } }
</style>

<div class="foil">
  <article class="foil-card">
    <div class="foil-head"><span>Mosshell</span><small>Age 412</small></div>
    <div class="foil-art">
      <svg viewBox="0 0 310 264" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A giant tortoise with a forest growing on its shell">
        <g><circle cx="226" cy="74" r="38" fill="#ffe9a6" /><path fill="#0b6f86" d="M-20 170 50 82l52 60 46-70 84 98 40-40 70 60v110H-20z" /></g>
        <g><path fill="#7aa84a" d="M60 196q2-86 96-86t96 86z" /><path fill="#5b8636" d="M60 196q2-86 96-86-46 20-50 86zM252 196q-2-86-96-86 46 20 50 86z" /><path fill="#d9b36c" d="M246 176q14-34 42-26 26 8 18 34-6 16-30 14l-34 8zM74 190h34v42H80zM204 190h34v42h-28zM60 190l-24 14 28 4z" /><circle cx="286" cy="166" r="5" fill="#2b1a4a" /><path fill="#1e6b4a" d="m122 118 18-46 18 46zM152 114l22-62 22 62zM96 130l14-34 14 34zM188 126l14-36 16 36z" /></g>
        <g><path fill="#07485c" d="M-20 226q50-22 96-6t100 2 92-8 70 10v60H-20z" /><path d="M36 226q-4-30-20-40M36 226q2-34 16-48M268 222q-2-28 12-42M268 222q-6-20-18-28" stroke="#07485c" stroke-width="7" fill="none" stroke-linecap="round" /></g>
      </svg>
    </div>
    <p>Sleeps for a decade at a time. Hikers often camp on it without noticing.</p>
    <div class="foil-foot">Forest giants, 7 of 60</div>
    <div class="foil-shine"></div>
    <div class="foil-glare"></div>
  </article>
</div>
<script>
  {
    document.querySelectorAll('.foil').forEach((card) => {
      const set = (name, value) => card.style.setProperty(name, value);

      card.addEventListener('pointermove', (e) => {
        const box = card.getBoundingClientRect();
        const x = Math.max(0, Math.min(1, (e.clientX - box.left) / box.width));
        const y = Math.max(0, Math.min(1, (e.clientY - box.top) / box.height));
        set('--mx', `${x * 100}%`);
        set('--my', `${y * 100}%`);
        set('--ry', `${(x - 0.5) * 34}deg`);
        set('--rx', `${(0.5 - y) * 28}deg`);
        card.classList.add('is-active');
      });
      ['pointerleave', 'pointerup'].forEach((type) => card.addEventListener(type, () => {
        card.classList.remove('is-active');
        set('--rx', '0deg');
        set('--ry', '0deg');
      }));
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/foil-card/), see [more animated](../README.md) or [everything in the collection](../../README.md)
