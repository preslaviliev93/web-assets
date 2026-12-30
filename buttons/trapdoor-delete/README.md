# Trapdoor delete

A delete button with a floor that opens. The rubbish falls through, and for a few seconds a rope is there to pull it back.

![Trapdoor delete preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Sigmar One, Nunito.

**Make it yours:** Delete for real in the `gone` event, which only fires after the undo time is over.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sigmar+One&amp;family=Nunito:wght@700&amp;display=swap">

<style>
  .trapdoor {
    display: grid;
    justify-items: center;
    gap: 16px;
    width: 340px;
    color: #10233f;
    font: 700 19px/1.3 Nunito, "Trebuchet MS", sans-serif;

    & button { position: relative; width: 100%; height: 190px; padding: 0; border: 0; border-radius: 22px; background: #e8344e; overflow: hidden; cursor: pointer; } & button:hover .trapdoor-item { transform: translateY(-9px) rotate(-4deg); } & button:focus-visible { outline: 4px solid #10233f; outline-offset: 5px; }
    & svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; } & text { font: 400 35px/1 "Sigmar One", "Arial Black", sans-serif; fill: #fff; text-anchor: middle; }
    & .trapdoor-flap { transition: transform .22s cubic-bezier(.6, 0, 1, .6); } & .trapdoor-item { transition: transform .2s; transform-origin: 170px 90px; }
    & .is-open .trapdoor-flap:nth-of-type(1) { transform: rotate(96deg); } & .is-open .trapdoor-flap:nth-of-type(2) { transform: rotate(-96deg); }
    & .is-open .trapdoor-item, & .is-open:hover .trapdoor-item { transform: translateY(190px) rotate(38deg); transition: transform .55s .1s cubic-bezier(.5, 0, 1, .7); } & .is-back .trapdoor-item { animation: trapdoor-back .7s; }
    & .trapdoor-rope { transform: translateY(-190px); transition: transform .4s; } & .is-open .trapdoor-rope { transform: none; transition: transform .5s .75s cubic-bezier(.3, 1.500, .5, 1); }
    & .trapdoor-time { transform-origin: 40px 0; transform: scaleX(0); } & .is-open .trapdoor-time { animation: trapdoor-time var(--time) .6s linear both; }
    & .is-gone { filter: saturate(.15) brightness(1.1); cursor: default; } & .is-gone .trapdoor-rope { transform: translateY(-190px); }
    & p { margin: 0; min-height: 1.3em; }
  }
  @keyframes trapdoor-time { from { transform: scaleX(1); } to { transform: scaleX(0); } }
  @keyframes trapdoor-back { from { transform: translateY(190px) rotate(38deg); } 55% { transform: translateY(-40px) rotate(-9deg); } 80% { transform: translateY(6px); } }
  @media (prefers-reduced-motion: reduce) { .trapdoor * { transition-duration: .01s !important; } .trapdoor .trapdoor-item { animation: none !important; } }
</style>

<div class="trapdoor"><button type="button" aria-label="Delete the old couch"><svg viewBox="0 0 340 190" aria-hidden="true"><path d="M0 126h340v64H0z" fill="#10233f" /><path d="M44 148h252" stroke="#1d3a66" stroke-width="5" stroke-dasharray="14 12" /><path class="trapdoor-time" d="M40 172h260v7H40z" fill="#ffd23f" /><g class="trapdoor-item"><path d="M98 62q0-22 22-22h100q22 0 22 22v28H98z" fill="#ffd23f" /><path d="M82 74q18-8 24 10v14h128V84q6-18 24-10 10 8 4 22l-6 22H84l-6-22q-6-14 4-22z" fill="#ffb01f" /><path d="M170 42v54" stroke="#e08d0a" stroke-width="4" /><path d="M96 118v8M244 118v8" stroke="#10233f" stroke-width="9" /><path d="M136 58l14 14M150 58l-14 14" stroke="#e08d0a" stroke-width="4" stroke-linecap="round" /></g><path class="trapdoor-flap" style="transform-origin:0 130px" d="M0 126h170v14H0z" fill="#8a1a2c" /><path class="trapdoor-flap" style="transform-origin:340px 130px" d="M170 126h170v14H170z" fill="#a32338" /><g class="trapdoor-rope"><path d="M170-10V62" stroke="#ffe9b0" stroke-width="8" /><path d="M170 62q-26 6-22 28t24 20 22-22-24-26" fill="none" stroke="#ffe9b0" stroke-width="8" /><path d="M62 36h216v0" /></g><text x="170" y="32" data-word>Delete</text></svg></button><p aria-live="polite">One old couch</p></div>
<script>
  {
    document.querySelectorAll('.trapdoor').forEach((box) => {
      const seconds = 4, button = box.querySelector('button'), word = box.querySelector('[data-word]'), say = box.querySelector('p');
      let timer;
      box.style.setProperty('--time', `${seconds}s`);
      function set(state, label, line, aria) { button.className = state; word.textContent = label; say.textContent = line; button.setAttribute('aria-label', aria); }
      button.addEventListener('click', () => {
        clearTimeout(timer);
        if (button.classList.contains('is-open')) {
          if (button.classList.contains('is-gone')) return;
          return set('is-back', 'Delete', 'Pulled it back up', 'Delete the old couch');
        }
        set('is-open', 'Undo', 'Falling. Pull the rope to undo', 'Undo, bring the couch back');
        timer = setTimeout(() => {
          set('is-open is-gone', 'Gone', 'Gone for good. Nobody liked it', 'The couch is deleted');
          button.setAttribute('aria-disabled', true);
          box.dispatchEvent(new CustomEvent('gone', { bubbles: true }));
        }, seconds * 1000 + 600);
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/trapdoor-delete/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
