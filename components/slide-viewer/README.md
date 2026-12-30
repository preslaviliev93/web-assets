# Slide viewer carousel

A carousel that works like a toy slide viewer. Pull the lever and the reel turns to the next picture.

![Slide viewer carousel preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Chango.

**Make it yours:** Add slides to the `slides` array as inline SVG or `<img>` tags. Arrow keys and swipes work too.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chango&amp;display=swap">

<style>
  .viewer {
    position: relative;
    width: 620px;
    text-align: center;
    color: #fff;
    zoom: min(.9, calc(100vw / 740px));

    & .viewer-reel { position: absolute; left: 50%; top: -34px; width: 420px; height: 420px; margin-left: -210px; border-radius: 50%; background: radial-gradient(circle, #2b9eb3 0 5%, #0000 5.4%), #fff8e8; box-shadow: 0 0 0 3px #0000001a; transition: rotate .6s cubic-bezier(.5, -.2, .3, 1.25); }
    & .viewer-reel i { position: absolute; left: 50%; top: 50%; width: 46px; height: 38px; margin: -19px -23px; border-radius: 5px; background: var(--c); transform: rotate(var(--turn)) translateY(-176px); }
    & .viewer-body { position: relative; margin-top: 74px; padding: 34px 40px 30px; border-radius: 40px 40px 120px 120px; background: linear-gradient(#ef3e36, #c4201f); box-shadow: inset 0 6px 0 #ff7a6c, 0 24px 26px -14px #0d4a5599; }
    & .viewer-screen { position: relative; height: 300px; border: 13px solid #2d0f0f; border-radius: 30px; background: #000; overflow: hidden; touch-action: pan-y; }
    & .viewer-screen svg, & .viewer-screen img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; animation: viewer-in .35s .22s backwards; }
    &.is-back .viewer-screen svg { animation-name: viewer-back; }
    & .viewer-screen::after { content: ""; position: absolute; inset: 0; border-radius: 17px; box-shadow: inset 0 0 34px 8px #000a; }
    & .viewer-lever { position: absolute; right: -36px; top: 96px; width: 62px; height: 132px; border: 0; border-radius: 0 20px 20px 0; background: linear-gradient(90deg, #a81817, #fff8e8 26%, #e3d6b8); cursor: pointer; transition: translate .2s cubic-bezier(.3, 1.6, .5, 1); z-index: -1; }
    & .viewer-body > .viewer-lever { z-index: 0; clip-path: inset(-9px -9px -9px 36px); }
    & .viewer-lever:hover { translate: 4px 0; }
    &.is-pulled .viewer-lever { translate: -6px 34px; }
    & .viewer-lever:focus-visible, & .viewer-screen:focus-visible { outline: 4px solid #ffe066; outline-offset: 3px; }
    & h2 { margin: 18px 0 4px; font: 400 29px/1.1 Chango, "Arial Black", sans-serif; }
    & p { margin: 0; font-size: 18px; }
  }
  @keyframes viewer-in { from { transform: translateY(100%); } }
  @keyframes viewer-back { from { transform: translateY(-100%); } }
  @media (prefers-reduced-motion: reduce) { .viewer * { animation-duration: .01s !important; animation-delay: 0s !important; transition-duration: .01s !important; } }
</style>

<section class="viewer" aria-roledescription="carousel" aria-label="Holiday slides">
  <div class="viewer-reel"></div>
  <div class="viewer-body">
    <div class="viewer-screen" tabindex="0"></div>
    <button class="viewer-lever" aria-label="Next picture"></button>
    <div aria-live="polite"><h2></h2><p></p></div>
  </div>
</section>
<script>
  {
    document.querySelectorAll('.viewer').forEach((viewer) => {
      const slides = [
        ['Desert road', 'Two cars in four hours', '#f2a23a', '<path fill="#f7b267" d="M0 0h540v300H0z"/><circle cx="380" cy="92" r="40" fill="#fff1c9"/><path d="M0 190 90 120h70l40 40h60l50-60h96l54 90h80v110H0z" fill="#c8553d"/><path d="M0 200h540v100H0z" fill="#e58c4b"/><path d="M262 200h16l120 100H142z" fill="#4a4250"/><path d="M270 208v14M270 236v18M270 268v26" stroke="#ffe066" stroke-width="5"/><path d="M92 252v-70m0 40H70v-22m22 34h22v-28" fill="none" stroke="#3f7d4e" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>'],
        ['Night market', 'We ate at every stall', '#7b4bb7', '<path fill="#2c1a4d" d="M0 0h540v300H0z"/><path d="M0 60q135 60 270 0t270 0" fill="none" stroke="#7b5ba8" stroke-width="3"/><g fill="#ffcf4a"><circle cx="60" cy="86" r="13"/><circle cx="140" cy="94" r="13"/><circle cx="220" cy="78" r="13"/><circle cx="320" cy="44" r="13"/><circle cx="400" cy="30" r="13"/><circle cx="480" cy="42" r="13"/></g><path d="M40 160h200v120H40z" fill="#8f3b5e"/><path d="M28 130h224v40l-28 14-28-14-28 14-28-14-28 14-28-14-28 14-28-14z" fill="#ff6f59"/><path d="M300 170h190v110H300z" fill="#2f6f73"/><path d="M288 142h214v40l-27 14-26-14-27 14-27-14-27 14-26-14-27 14-27-14z" fill="#43b9a0"/><g fill="#ffd9a0"><circle cx="90" cy="214" r="17"/><circle cx="140" cy="214" r="17"/><circle cx="190" cy="214" r="17"/></g><g fill="#ff8c5a"><circle cx="350" cy="228" r="15"/><circle cx="395" cy="228" r="15"/><circle cx="440" cy="228" r="15"/></g><path d="M0 280h540v20H0z" fill="#180d2e"/>'],
        ['Whale at nine', 'Nobody said a word', '#2f7de1', '<path fill="#cdeaf2" d="M0 0h540v300H0z"/><path d="M0 160h540v140H0z" fill="#2f7f9d"/><path d="M160 190q20-86 130-90 116 2 146 82-40 30-90 28 70 40 20 90H190q-60-60-30-110z" fill="#2b3f57"/><path d="M196 206q70 34 150 4l-40 90H214z" fill="#dfe8ea"/><circle cx="232" cy="172" r="6" fill="#fff"/><path d="M280 96q-6-40-36-52M280 96q6-40 36-52" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M0 250q45-20 90 0t90 0 90 0 90 0 90 0 90 0v60H0z" fill="#246781"/>'],
        ['Pink mountain', 'Colder than it looks', '#e85d8a', '<path fill="#ffd3c4" d="M0 0h540v300H0z"/><path d="M60 300 270 50l210 250z" fill="#e5739a"/><path d="M270 50 210 122l32 20 24-20 26 24 38-26z" fill="#fff"/><path d="M0 300 110 180l120 120zM330 300l110-140 130 140z" fill="#b84f84"/><path d="M0 262q140-30 270 0t270-8v46H0z" fill="#5c3a75"/><g fill="#3c2452"><path d="M60 280l16-44 16 44zM100 288l13-36 13 36zM440 284l16-44 16 44z"/></g>'],
        ['The ferry cat', 'Rides free since 2019', '#3aa76d', '<path fill="#f7e7c6" d="M0 0h540v300H0z"/><path d="M0 0h540v44H0z" fill="#3c7a8c"/><circle cx="400" cy="130" r="54" fill="#8fd0e0"/><circle cx="400" cy="130" r="54" fill="none" stroke="#c78a3b" stroke-width="13"/><path d="M0 230h540v70H0z" fill="#3aa76d"/><path d="M150 240q-10-90 50-104l-8-40 32 24h36l32-24-8 40q56 20 44 104z" fill="#f08a3c"/><path d="M322 236q56-6 44-60" fill="none" stroke="#f08a3c" stroke-width="20" stroke-linecap="round"/><path d="M214 146h16M254 146h16M234 160h16l-8 8z" stroke="#4a2411" stroke-width="5" stroke-linecap="round" fill="#4a2411"/><path d="M176 196h26M172 212h30M282 196h28M282 212h30" stroke="#c96420" stroke-width="7" stroke-linecap="round"/>'],
      ];
      const reel = viewer.querySelector('.viewer-reel'), screen = viewer.querySelector('.viewer-screen');
      let now = 0, turns = 0, swipe = null;
      reel.innerHTML = slides.map(([, , color], i) => `<i style="--c:${color};--turn:${(i * 360) / slides.length}deg"></i>`).join('');

      function show(step) {
        now = (now + step + slides.length) % slides.length;
        turns -= (step * 360) / slides.length;
        const [title, note, , art] = slides[now];
        viewer.classList.toggle('is-back', step < 0);
        reel.style.rotate = `${turns}deg`;
        screen.innerHTML = `<svg viewBox="0 0 540 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${title}">${art}</svg>`;
        viewer.querySelector('h2').textContent = title;
        viewer.querySelector('p').textContent = note;
      }
      function pull(step) {
        viewer.classList.add('is-pulled');
        setTimeout(() => viewer.classList.remove('is-pulled'), 180);
        show(step);
      }
      viewer.querySelector('.viewer-lever').addEventListener('click', () => pull(1));
      viewer.addEventListener('keydown', (e) => { const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (step) { e.preventDefault(); pull(step); } });
      screen.addEventListener('pointerdown', (e) => { swipe = e.clientX; });
      addEventListener('pointerup', (e) => { if (swipe !== null && Math.abs(e.clientX - swipe) > 40) pull(e.clientX < swipe ? 1 : -1); swipe = null; });
      show(0);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/components/slide-viewer/), see [more components](../README.md) or [everything in the collection](../../README.md)
