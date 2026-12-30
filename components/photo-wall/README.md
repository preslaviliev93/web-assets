# Photo wall

Instant photos pinned to a wall. Drag them around, or click one to bring it up close.

![Photo wall preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Swap the drawings for `<img>` tags. Photos stay focusable, and the large view is a native dialog.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .wall {
    position: relative;
    width: min(940px, 96vw);
    height: 560px;

    & figure { position: absolute; left: var(--x); top: var(--y); width: 208px; margin: 0; padding: 12px 12px 14px; box-sizing: border-box; background: #fff; rotate: var(--tilt); box-shadow: 0 9px 15px -4px #2a40325c; cursor: grab; touch-action: none; user-select: none; -webkit-user-select: none; transition: scale .2s, box-shadow .2s; }
    & figure::before { content: ""; position: absolute; left: 50%; top: -9px; width: 20px; height: 20px; margin-left: -10px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #fff9 0 18%, #0000 32%), var(--pin); box-shadow: 0 4px 4px #0004; }
    & figure.is-held { cursor: grabbing; scale: 1.07; box-shadow: 0 26px 30px -8px #2a40328c; }
    & svg { display: block; width: 100%; aspect-ratio: 1; }
    & figcaption { margin-top: 10px; color: #25302a; font-size: 18px; line-height: 1.2; text-align: center; }
    & figure:focus-visible { outline: 3px solid #25302a; outline-offset: 4px; }
    & dialog { padding: 24px 24px 28px; border: 0; background: #fff; }
    & dialog[open] { animation: wall-up .35s cubic-bezier(.3, 1.4, .5, 1); }
    & dialog::backdrop { background: #1d2b23c9; }
    & dialog svg { width: min(440px, 76vw, 60vh); }
    & dialog p { margin: 18px 0 0; text-align: center; font-size: 27px; color: #25302a; }
    @media (max-width: 700px) { & figure { width: 148px; padding: 8px 8px 10px; left: calc(var(--x) * .74); } & figcaption { font-size: 14px; } }
  }
  @keyframes wall-up { from { transform: translateY(40px) rotate(-5deg) scale(.6); opacity: 0; } }
  @media (prefers-reduced-motion: reduce) { .wall dialog[open] { animation: none; } }
</style>

<div class="wall">
  <figure style="--x: 2%; --y: 26px; --tilt: -6deg; --pin: #e4483a"><svg viewBox="0 0 100 100"><path d="M0 0h100v100H0z" fill="#ffb27a" /><circle cx="66" cy="42" r="17" fill="#fff0c2" /><path d="M0 60h100v40H0z" fill="#2f7f93" /><path d="M52 64h28M48 71h36M56 78h20" stroke="#ffe0ae" stroke-width="3" /><path d="M14 66h30l-6 10H20zM28 64V36l14 24z" fill="#3b2030" /></svg><figcaption>First night out</figcaption></figure>
  <figure style="--x: 25%; --y: 210px; --tilt: 4deg; --pin: #2f7de1"><svg viewBox="0 0 100 100"><path d="M0 0h100v100H0z" fill="#bfe2f2" /><path d="M-6 78 30 28l22 30 14-20 42 42z" fill="#6c7f94" /><path d="M30 28 20 42l8 5 5-6 8 3zM66 38l-7 10 6 3 5-4 6 2z" fill="#fff" /><path d="M0 74q50-12 100 2v24H0z" fill="#5a9a57" /><path d="M44 88l12-18 12 18z" fill="#f2c230" /><path d="M56 70v18" stroke="#8a6b10" stroke-width="2" /></svg><figcaption>Camp two</figcaption></figure>
  <figure style="--x: 48%; --y: 14px; --tilt: -2deg; --pin: #f2b705"><svg viewBox="0 0 100 100"><path d="M0 0h100v100H0z" fill="#f7c9d4" /><path d="M0 76h100v24H0z" fill="#c9798e" /><path d="M28 80V54l-6-20 16 10h22l16-10-6 20v26z" fill="#4a3f55" /><circle cx="40" cy="56" r="4" fill="#ffe066" /><circle cx="58" cy="56" r="4" fill="#ffe066" /><path d="M46 63h6l-3 4zM30 62H14M30 66l-15 4M68 62h16M68 66l15 4" fill="#f79ab0" stroke="#f7d9e0" stroke-width="1.500" /></svg><figcaption>Not allowed up here</figcaption></figure>
  <figure style="--x: 72%; --y: 190px; --tilt: 6deg; --pin: #3f9b57"><svg viewBox="0 0 100 100"><path d="M0 0h100v100H0z" fill="#20264d" /><g fill="#ffdf87"><path d="M22 28h9v11h-9zM36 28h9v11h-9zM22 46h9v11h-9zM60 40h9v11h-9zM74 40h9v11h-9zM74 58h9v11h-9z" /></g><path d="M0 82h100v18H0z" fill="#12152e" /><path d="M8 66h54q6 0 8 8l3 10H8z" fill="#f0523d" /><path d="M14 70h12v7H14zM30 70h12v7H30zM46 70h12v7H46z" fill="#ffeeb8" /><circle cx="22" cy="85" r="5" fill="#888fb5" /><circle cx="58" cy="85" r="5" fill="#888fb5" /></svg><figcaption>Last bus home</figcaption></figure>
  <figure style="--x: 6%; --y: 300px; --tilt: 3deg; --pin: #8a4bd0"><svg viewBox="0 0 100 100"><path d="M0 0h100v100H0z" fill="#fff0c9" /><path d="M0 72h100v28H0z" fill="#d9925c" /><path d="M24 60h52l-7 22H31z" fill="#fff" /><path d="M20 60q30-34 60 0z" fill="#e9604f" /><g fill="#fff"><circle cx="42" cy="52" r="3" /><circle cx="54" cy="47" r="3" /><circle cx="64" cy="54" r="3" /></g><path d="M44 34q-6-7 0-13t0-12M58 34q-6-7 0-13t0-12" fill="none" stroke="#c9a873" stroke-width="3" stroke-linecap="round" /></svg><figcaption>Soup of the year</figcaption></figure>
  <dialog aria-label="Photo"></dialog>
</div>
<script>
  {
    document.querySelectorAll('.wall').forEach((wall) => {
      const photos = [...wall.querySelectorAll('figure')], dialog = wall.querySelector('dialog');
      let layer = 1;

      function open(photo) {
        const note = document.createElement('p');
        note.textContent = photo.querySelector('figcaption').textContent;
        dialog.replaceChildren(photo.querySelector('svg, img').cloneNode(true), note);
        dialog.showModal();
      }
      photos.forEach((photo) => {
        let start = null, moved = false;
        photo.tabIndex = 0;
        photo.addEventListener('pointerdown', (e) => {
          photo.setPointerCapture(e.pointerId);
          start = [e.clientX - photo.offsetLeft, e.clientY - photo.offsetTop, e.clientX, e.clientY];
          moved = false;
          photo.style.zIndex = layer++;
        });
        photo.addEventListener('pointermove', (e) => {
          if (!start || (!moved && Math.hypot(e.clientX - start[2], e.clientY - start[3]) < 5)) return;
          moved = true;
          photo.classList.add('is-held');
          photo.style.left = `${Math.max(-20, Math.min(wall.clientWidth - photo.offsetWidth + 20, e.clientX - start[0]))}px`;
          photo.style.top = `${Math.max(0, Math.min(wall.clientHeight - photo.offsetHeight + 20, e.clientY - start[1]))}px`;
          photo.style.rotate = `${Math.max(-12, Math.min(12, e.movementX * 0.8))}deg`;
        });
        photo.addEventListener('pointerup', () => { photo.classList.remove('is-held'); if (start && !moved) open(photo); start = null; });
        photo.addEventListener('pointercancel', () => { photo.classList.remove('is-held'); start = null; });
        photo.addEventListener('keydown', (e) => { if (e.key === 'Enter') open(photo); });
      });
      dialog.addEventListener('click', () => dialog.close());
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/components/photo-wall/), see [more components](../README.md) or [everything in the collection](../../README.md)
