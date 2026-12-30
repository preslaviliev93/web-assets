# Toaster save

A save button that toasts. The bread goes down, the slots glow, and it pops up with your answer burnt in.

![Toaster save preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Bowlby One SC.

**Make it yours:** Return a promise from your own save function in `save` and the toast stays down until it is ready.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bowlby+One+SC&amp;display=swap">

<style>
  .toastbtn {
    position: relative;
    width: 280px;
    height: 178px;
    padding: 0;
    border: 0;
    background: none;
    color: #fff;
    font: 400 34px/1 "Bowlby One SC", "Arial Black", sans-serif;
    cursor: pointer;

    & svg { display: block; width: 100%; overflow: visible; }
    &:focus-visible { outline: 4px dashed #fff; outline-offset: 14px; border-radius: 30px; }
    & .toastbtn-bread { transform: translateY(0); transition: transform .3s cubic-bezier(.5, 0, .8, .5); } & .toastbtn-lever { transition: transform .3s cubic-bezier(.5, 0, .8, .5); }
    & .toastbtn-crumb { fill: #ffe2ab; transition: fill 1.200s; } & .toastbtn-word { opacity: 0; } & .toastbtn-glow { opacity: 0; transition: opacity .4s; }
    &.is-down .toastbtn-bread { transform: translateY(82px); } &.is-down .toastbtn-lever { transform: translateY(58px); } &.is-down .toastbtn-glow { opacity: 1; } &.is-down .toastbtn-crumb { fill: #e9a24a; } &.is-down { cursor: progress; } &.is-down .toastbtn-case { animation: toastbtn-hum .1s infinite alternate; }
    &.is-done .toastbtn-bread { animation: toastbtn-pop .75s; } &.is-done .toastbtn-crumb { fill: #e9a24a; } &.is-done .toastbtn-word { opacity: 1; }
    & .toastbtn-text { font-size: 34px; text-anchor: middle; fill: #17305e; }
  }
  @keyframes toastbtn-pop { from { transform: translateY(82px); } 35% { transform: translateY(-74px) rotate(3deg); } 65% { transform: translateY(9px); } 82% { transform: translateY(-9px); } }
  @keyframes toastbtn-hum { from { transform: translate(-.8px, 0); } to { transform: translate(.8px, .5px); } }
  @media (prefers-reduced-motion: reduce) { .toastbtn * { animation: none !important; transition-duration: .01s !important; } }
</style>

<button type="button" class="toastbtn"><svg viewBox="0 0 280 178" aria-hidden="true"><defs><clipPath id="toastbtn-slot"><path d="M0-140h280V62H0z" /></clipPath></defs><path d="M36 52h208v14H36z" fill="#17305e" /><path class="toastbtn-glow" d="M50 56h180v8H50z" fill="#ff5a2b" /><g clip-path="url(#toastbtn-slot)"><g class="toastbtn-bread" style="transform-origin:140px 60px"><path d="M62 120V6q-16-12-8-30 10-18 40-18h92q30 0 40 18 8 18-8 30v114z" fill="#b8692a" /><path class="toastbtn-crumb" d="M74 120V2Q60-8 66-20q8-12 30-12h88q22 0 30 12 6 12-8 22v118z" /><g class="toastbtn-word" fill="none" stroke="#7a3d14" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><path d="M108 8l22 22 42-46" /></g></g></g>
  <g class="toastbtn-case"><path d="M20 62h240q14 0 14 18v66q0 20-20 20H26q-20 0-20-20V80q0-18 14-18z" fill="#fff" /><path d="M6 130h268v16q0 20-20 20H26q-20 0-20-20z" fill="#d6e2f2" /><path d="M262 80v66" stroke="#17305e" stroke-width="6" stroke-linecap="round" /><g class="toastbtn-lever"><rect x="250" y="74" width="34" height="17" rx="7" fill="#e8344e" /></g><path d="M30 166h26v12H30zM224 166h26v12h-26z" fill="#17305e" /><text class="toastbtn-text" x="130" y="124">Save</text></g></svg><span role="status" style="position:absolute;clip-path:inset(50%)">Save</span></button>
<script>
  {
    document.querySelectorAll('.toastbtn').forEach((button) => {
      const word = button.querySelector('text'), said = button.querySelector('[role="status"]');
      const save = () => new Promise((done) => setTimeout(done, 1900)); // your own request goes here
      const say = (t) => { word.textContent = t; said.textContent = t; };
      let timer;
      button.addEventListener('click', async () => {
        if (button.classList.contains('is-down')) return;
        clearTimeout(timer);
        button.classList.remove('is-done');
        button.classList.add('is-down');
        button.setAttribute('aria-busy', true);
        say('Saving');
        let ok = true;
        try { await save(); } catch { ok = false; }
        button.classList.remove('is-down');
        button.removeAttribute('aria-busy');
        if (ok) button.classList.add('is-done');
        say(ok ? 'Saved' : 'Burnt');
        timer = setTimeout(() => { button.classList.remove('is-done'); say('Save'); }, 3200);
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/toast-pop/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
