# Plug-in checkboxes

Four checkboxes as plugs over a power strip. Tick one and its plug drops in and the gadget comes to life.

![Plug-in checkboxes preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Quicksand.

**Make it yours:** Each one is a normal checkbox named `power`. Swap the small drawings and labels for your own options.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Quicksand:wght@600;700&amp;display=swap">

<style>
  .plugs {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    width: min(740px, 100vw);
    margin: 0;
    padding: 0;
    border: 0;
    color: #2b1d57;
    font: 700 20px/1.2 Quicksand, "Trebuchet MS", sans-serif;

    & legend { width: 100%; margin-bottom: 26px; padding: 0; font-size: 30px; text-align: center; }
    & label { position: relative; display: grid; justify-items: center; cursor: pointer; }
    & input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
    & svg { width: 100%; max-width: 185px; overflow: visible; }
    & .plug { transition: transform .22s cubic-bezier(.5, 0, .9, .6); }
    & .plug-cable { fill: none; stroke: #2b1d57; stroke-width: 7; stroke-linecap: round; }
    & :checked ~ svg .plug { transform: translateY(49px); }
    & .is-lit { opacity: 0; transition: opacity .1s; }
    & :checked ~ svg .is-lit { opacity: 1; transition-delay: .24s; }
    & .plug-spin { transform-origin: 100px 58px; }
    & :checked ~ svg .plug-spin { animation: plug-spin .45s .24s linear infinite; }
    & .plug-shake { transform-origin: 100px 100px; }
    & :checked ~ svg .plug-shake { animation: plug-shake .16s .24s infinite alternate; }
    & .plug-note { opacity: 0; }
    & :checked ~ svg .plug-note { animation: plug-note 1.4s .3s infinite; }
    & :checked ~ svg .plug-note + .plug-note { animation-delay: 1s; }
    & .plug-strip { position: relative; margin-top: -72px; width: 100%; height: 86px; background: #fff; box-shadow: inset 0 -10px 0 #e3dbf7; }
    & label:first-of-type .plug-strip { border-radius: 24px 0 0 24px; } & label:last-of-type .plug-strip { border-radius: 0 24px 24px 0; }
    & .plug-strip::before { content: ""; position: absolute; left: 50%; top: 12px; width: 50px; height: 50px; margin-left: -25px; border-radius: 50%; background: radial-gradient(circle at 32% 50%, #2b1d57 0 5px, #0000 6px), radial-gradient(circle at 68% 50%, #2b1d57 0 5px, #0000 6px), #e3dbf7; }
    & svg { position: relative; z-index: 1; }
    & .plug-name { margin-top: 16px; }
    & label:has(:focus-visible) .plug-name { outline: 3px solid #2b1d57; outline-offset: 5px; border-radius: 4px; }
    @media (max-width: 560px) { font-size: 16px; & legend { font-size: 25px; } & .plug-strip { height: 60px; margin-top: -42px; } & .plug-strip::before { scale: .62; top: 0; } }
  }
  @keyframes plug-spin { to { transform: rotate(360deg); } }
  @keyframes plug-shake { from { transform: rotate(-1.200deg); } to { transform: rotate(1.200deg); } }
  @keyframes plug-note { 0% { opacity: 0; transform: none; } 30% { opacity: 1; } 100% { opacity: 0; transform: translate(12px, -44px); } }
  @media (prefers-reduced-motion: reduce) { .plugs * { animation: none !important; } .plugs :checked ~ svg .plug-note { opacity: 1; } }
</style>

<fieldset class="plugs">
  <legend>What should wake you up?</legend>
  <label><input type="checkbox" name="power" value="lamp" checked>
    <svg viewBox="0 0 200 270" aria-hidden="true"><circle class="is-lit" cx="100" cy="66" r="66" fill="#ffe873" /><path d="M66 20h68l18 58H48z" fill="#ff6b4a" /><path d="M95 78h10v40h-10zM70 116h60v10H70z" fill="#2b1d57" /><g data-plug></g></svg><span class="plug-strip"></span><span class="plug-name">Lamp</span></label>
  <label><input type="checkbox" name="power" value="radio">
    <svg viewBox="0 0 200 270" aria-hidden="true"><path class="plug-note" d="M140 40v-26l14-4v24" fill="none" stroke="#2b1d57" stroke-width="5" /><path class="plug-note" d="M56 40V16l14-4v22" fill="none" stroke="#2b1d57" stroke-width="5" /><path d="M120 54 150 10" stroke="#2b1d57" stroke-width="5" stroke-linecap="round" /><rect x="40" y="52" width="120" height="74" rx="12" fill="#13a08a" /><circle cx="76" cy="89" r="22" fill="#0b6e60" /><path d="M112 72h34v12h-34z" fill="#0b6e60" /><path class="is-lit" d="M112 72h34v12h-34z" fill="#ffe873" /><circle cx="119" cy="104" r="6" fill="#fff" /><circle cx="139" cy="104" r="6" fill="#fff" /><g data-plug></g></svg><span class="plug-strip"></span><span class="plug-name">Radio</span></label>
  <label><input type="checkbox" name="power" value="coffee">
    <svg viewBox="0 0 200 270" aria-hidden="true"><g class="plug-shake"><path d="M52 12h96v30H52zM52 12h26v114H52zM52 112h96v14H52z" fill="#3f6fe8" /><path d="M94 42h32v10H94z" fill="#2b1d57" /><path d="M88 74h44l-5 38H93z" fill="#fff" /><path class="is-lit" d="M90 88h40l-3 24H93z" fill="#7a4522" /><path class="is-lit" d="M108 52h5v38h-5z" fill="#7a4522" /></g><g data-plug></g></svg><span class="plug-strip"></span><span class="plug-name">Coffee</span></label>
  <label><input type="checkbox" name="power" value="fan">
    <svg viewBox="0 0 200 270" aria-hidden="true"><path d="M95 58h10v60h-10zM68 114h64v12H68z" fill="#2b1d57" /><circle cx="100" cy="58" r="54" fill="#fff" stroke="#2b1d57" stroke-width="5" /><g class="plug-spin"><path d="M100 58q-26-16-14-42 30 4 14 42zM100 58q26-14 42 9-18 24-42-9zM100 58q0 30-28 33-12-28 28-33z" fill="#ff8fb3" /></g><circle cx="100" cy="58" r="8" fill="#2b1d57" /><g data-plug></g></svg><span class="plug-strip"></span><span class="plug-name">Fan</span></label>
</fieldset>
<script>
  {
    // Every gadget gets the same plug. The cable has slack, so it can follow the plug down.
    document.querySelectorAll('.plugs [data-plug]').forEach((spot) => {
      spot.outerHTML = `<path class="plug-cable" d="M100 126v24"/><g class="plug"><path class="plug-cable" d="M100 100v50"/><path d="M88 176v18M112 176v18" stroke="#8a86a0" stroke-width="7"/><path d="M76 146h48v24q0 10-10 10H86q-10 0-10-10z" fill="#2b1d57"/></g>`;
    });
    document.querySelectorAll('.plugs svg').forEach((svg) => {
      const [cable] = svg.querySelectorAll('.plug-cable');
      svg.insertBefore(cable, svg.firstChild);
      svg.insertBefore(svg.querySelector('.plug'), svg.firstChild);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/fields/plug-checks/), see [more fields](../README.md) or [everything in the collection](../../README.md)
