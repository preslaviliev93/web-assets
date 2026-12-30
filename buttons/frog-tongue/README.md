# Frog snack

A subscribe button guarded by a frog. Press it and the tongue shoots out, grabs the fly and the deal is done.

![Frog snack preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Mochiy Pop One.

**Make it yours:** The frog sits on top of the button and never blocks it. Use the `aria-live` text to tell people what happened.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mochiy+Pop+One&amp;display=swap">

<style>
  .frogbtn {
    position: relative;
    padding: 24px 46px 24px 128px;
    border: 0;
    border-radius: 30px;
    background: #0f7a4a;
    color: #fff;
    font: 400 27px/1.1 "Mochiy Pop One", "Arial Black", sans-serif;
    cursor: pointer;
    box-shadow: 0 9px 0 #0a5533;

    &:hover { background: #128a54; } &:active { translate: 0 6px; box-shadow: 0 3px 0 #0a5533; } &:focus-visible { outline: 4px solid #17355c; outline-offset: 5px; }
    & svg { position: absolute; left: 4px; top: -62px; width: 330px; height: 150px; overflow: visible; pointer-events: none; }
    & .frogbtn-body { transform-origin: 60px 130px; animation: frogbtn-breathe 2.800s infinite ease-in-out; } & .frogbtn-lid { transform: scaleY(0); animation: frogbtn-blink 4.200s infinite; } & .frogbtn-lid:first-of-type { transform-origin: 0 28px; }
    & .frogbtn-fly { animation: frogbtn-buzz 1.700s infinite linear; } & .frogbtn-wing { transform-origin: 0 0; animation: frogbtn-flap .09s infinite alternate; }
    & .frogbtn-tongue { stroke-dasharray: 1; stroke-dashoffset: 1; }
    &.is-fed .frogbtn-tongue { animation: frogbtn-lick .5s; } &.is-fed .frogbtn-fly { animation: frogbtn-caught .5s forwards; } &.is-fed .frogbtn-cheek { animation: frogbtn-gulp .7s .45s; } &.is-fed .frogbtn-mouth { d: path("M34 72q26 22 52 0"); }
  }
  @keyframes frogbtn-breathe { 50% { transform: scale(1.03, .96); } }
  @keyframes frogbtn-blink { 0%, 93%, 100% { transform: scaleY(0); } 96% { transform: scaleY(1); } }
  @keyframes frogbtn-buzz { 0%, 100% { transform: translate(270px, 10px); } 25% { transform: translate(284px, -8px); } 50% { transform: translate(262px, -14px); } 75% { transform: translate(254px, 6px); } }
  @keyframes frogbtn-flap { to { transform: scaleY(.2); } }
  @keyframes frogbtn-lick { 45%, 58% { stroke-dashoffset: 0; } }
  @keyframes frogbtn-caught { 0%, 45% { transform: translate(270px, 0); opacity: 1; } 99% { transform: translate(72px, 66px); opacity: 1; } 100% { transform: translate(72px, 66px); opacity: 0; } }
  @keyframes frogbtn-gulp { 40% { transform: scale(1.5); } }
  @media (prefers-reduced-motion: reduce) { .frogbtn * { animation-duration: .01s !important; animation-iteration-count: 1 !important; } }
</style>

<button type="button" class="frogbtn"><svg viewBox="0 0 330 150" aria-hidden="true"><g class="frogbtn-body"><path d="M12 132q-14-40 18-52h60q32 12 18 52z" fill="#3fb84a" /><path d="M8 134q4-26 26-22M112 134q-4-26-26-22" stroke="#2c9a3c" stroke-width="13" fill="none" stroke-linecap="round" /><path d="M6 70q0-34 54-34t54 34-54 32T6 70z" fill="#54cf52" /><circle cx="28" cy="36" r="20" fill="#54cf52" /><circle cx="92" cy="36" r="20" fill="#54cf52" /><circle cx="28" cy="34" r="13" fill="#fff" /><circle cx="92" cy="34" r="13" fill="#fff" /><circle cx="32" cy="34" r="6.500" fill="#17355c" /><circle cx="96" cy="34" r="6.500" fill="#17355c" /><g class="frogbtn-lid" fill="#3fb84a"><path d="M14 20h28v28H14zM78 20h28v28H78z" /></g><g fill="#ff8fb0"><ellipse class="frogbtn-cheek" style="transform-origin:20px 70px" cx="20" cy="70" rx="9" ry="6" /><ellipse class="frogbtn-cheek" style="transform-origin:100px 70px" cx="100" cy="70" rx="9" ry="6" /></g><path class="frogbtn-mouth" d="M34 74q26 13 52 0" stroke="#17355c" stroke-width="5" fill="none" stroke-linecap="round" /></g><path class="frogbtn-tongue" pathLength="1" d="M70 78Q170 74 270 6" stroke="#ff5578" stroke-width="11" fill="none" stroke-linecap="round" /><g class="frogbtn-fly"><ellipse class="frogbtn-wing" cx="-3" cy="-9" rx="6" ry="10" fill="#fff" stroke="#17355c" stroke-width="2" /><ellipse class="frogbtn-wing" cx="6" cy="-8" rx="6" ry="10" fill="#fff" stroke="#17355c" stroke-width="2" /><ellipse rx="10" ry="7" fill="#17355c" /></g></svg><span aria-live="polite">Feed me news</span></button>
<script>
  {
    document.querySelectorAll('.frogbtn').forEach((button) => {
      const label = button.querySelector('span'), first = label.textContent;
      button.addEventListener('click', () => {
        const fed = button.classList.toggle('is-fed');
        // Keep the old words until the fly is gone.
        setTimeout(() => { if (button.classList.contains('is-fed') === fed) label.textContent = fed ? 'Yum. Signed up' : first; }, fed ? 480 : 0);
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/frog-tongue/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
