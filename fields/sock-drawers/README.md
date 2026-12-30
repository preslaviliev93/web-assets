# Sock drawers

A choice of four, kept in a chest of drawers. Each option slides open to show what is inside before you commit.

![Sock drawers preview](preview.webp)

**Uses:** HTML and CSS only, no libraries and no build step, optional web font: Baloo Bhai 2.

**Make it yours:** These are plain radio buttons, so the value goes along with any form and the arrow keys work.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+Bhai+2:wght@600;800&amp;display=swap">

<style>
  .drawers {
    position: relative;
    width: 330px;
    margin: 26px 0 0;
    padding: 16px 16px 14px;
    border: 0;
    border-radius: 12px 12px 4px 4px;
    background: #b4552d;
    color: #3b1a0c;
    font: 600 21px/1.1 "Baloo Bhai 2", "Trebuchet MS", sans-serif;

    & legend { position: absolute; left: 0; top: -50px; color: #fff; font-size: 30px; font-weight: 800; } &::before { content: ""; position: absolute; inset: -10px -14px auto; height: 18px; border-radius: 8px; background: #8f3f1e; } &::after { content: ""; position: absolute; left: 18px; right: 18px; bottom: -20px; height: 20px; background: linear-gradient(90deg, #8f3f1e 26px, #0000 0 calc(100% - 26px), #8f3f1e 0); }
    & label { position: relative; display: block; height: 66px; margin-top: 9px; background: #4b1f0f; border-radius: 6px; cursor: pointer; } & label:has(:checked) { z-index: 2; }
    & input { position: absolute; opacity: 0; } & .drawers-in { position: absolute; left: 10px; right: 10px; top: 4px; height: 62px; display: block; width: calc(100% - 20px); }
    & .drawers-front { position: absolute; inset: 0; display: flex; align-items: center; justify-content: space-between; padding: 0 20px; border-radius: 6px; background: #ec8a4b; transition: transform .4s cubic-bezier(.3, 1.500, .5, 1), box-shadow .3s; } & .drawers-front::after { content: ""; width: 54px; height: 13px; border-radius: 9px; background: #ffd75e; box-shadow: 0 4px 0 #b4552d; } & label:hover .drawers-front { transform: translateY(7px); } & label:has(:checked) .drawers-front { transform: translateY(50px) scale(1.035); box-shadow: 0 12px 0 #3b1a0c40; background: #f79a5b; } & label:has(:focus-visible) .drawers-front { outline: 3px solid #fff; outline-offset: 2px; }
    @media (prefers-reduced-motion: reduce) { & .drawers-front { transition: none; } }
  }
</style>

<fieldset class="drawers"><legend>Which socks today?</legend>
  <label><svg class="drawers-in" viewBox="0 0 278 62" aria-hidden="true"><g id="drawers-sock"><path d="M14 4h26v26l18 14q8 12-6 16-10 2-20-6L14 40z" fill="var(--a, #ff8fb0)" /><path d="M14 4h26v9H14z" fill="var(--b, #fff)" /><path d="M14 20h26v7H14z" fill="var(--b, #fff)" /></g><use href="#drawers-sock" x="64" style="--a:#3fc1c9;--b:#fff" /><use href="#drawers-sock" x="128" style="--a:#ffd75e;--b:#e23a6e" /><use href="#drawers-sock" x="196" style="--a:#7ed957;--b:#2d4fd0" /></svg><input type="radio" name="socks" value="odd"><span class="drawers-front">Odd ones</span></label>
  <label><svg class="drawers-in" viewBox="0 0 278 62" aria-hidden="true"><g style="--a:#fff;--b:#e23a4e"><use href="#drawers-sock" x="6" /><use href="#drawers-sock" x="34" /><use href="#drawers-sock" x="110" /><use href="#drawers-sock" x="138" /><use href="#drawers-sock" x="206" /></g></svg><input type="radio" name="socks" value="sport" checked><span class="drawers-front">Sport</span></label>
  <label><svg class="drawers-in" viewBox="0 0 278 62" aria-hidden="true"><g fill="#e8d3b9"><path d="M20 58q-16-40 24-48 44-4 40 48zM104 58q-14-44 30-50 42 0 36 50zM192 58q-12-40 28-46 42 0 38 46z" /></g><g stroke="#b99672" stroke-width="4" fill="none"><path d="M30 30q18-10 40 0M28 44q20-10 48 0M114 28q22-12 44 0M112 44q26-10 52 0M202 30q20-10 44 0M200 46q24-10 50 0" /></g></svg><input type="radio" name="socks" value="wool"><span class="drawers-front">Woolly</span></label>
  <label><svg class="drawers-in" viewBox="0 0 278 62" aria-hidden="true"><path d="M126 58q-10-20 12-24 24 0 18 24z" fill="#7a7f99" /><circle cx="132" cy="36" r="8" fill="#7a7f99" /><circle cx="152" cy="36" r="8" fill="#7a7f99" /><circle cx="137" cy="45" r="2.500" fill="#fff" /><circle cx="148" cy="45" r="2.500" fill="#fff" /><path d="M158 54q26 6 34-10" stroke="#ffb0c4" stroke-width="4" fill="none" stroke-linecap="round" /><path d="M20 58l20-9 10 9zM222 58l12-10 16 10z" fill="#e2cfa5" /></svg><input type="radio" name="socks" value="none"><span class="drawers-front">No socks</span></label>
</fieldset>
```

[Try it live](https://preslaviliev93.github.io/web-assets/fields/sock-drawers/), see [more fields](../README.md) or [everything in the collection](../../README.md)
