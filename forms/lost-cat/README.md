# Lost cat poster

A form that draws the poster while you fill it in. Pick the fur, the pattern and the mood of your cat, then pin it up.

![Lost cat poster preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Rowdies.

**Make it yours:** Every answer is a normal field. The poster only reads them, so the form also works with your own server.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Rowdies:wght@400;700&amp;display=swap">

<style>
  .lostcat {
    display: grid;
    grid-template-columns: 1fr 350px;
    gap: 44px;
    align-items: center;
    width: min(860px, 94vw);
    padding: 18px 0;
    color: #fff;
    font: 400 18px/1.35 Rowdies, "Trebuchet MS", sans-serif;

    & form { display: grid; grid-template-columns: 1fr 1fr; gap: 15px 18px; } & h2 { grid-column: 1 / -1; margin: 0; font-size: 42px; line-height: 1; } & label.wide, & fieldset { grid-column: 1 / -1; }
    & input:not([type="radio"]) { display: block; width: 100%; box-sizing: border-box; margin-top: 5px; padding: 12px 14px; border: 0; border-radius: 10px; background: #fff; color: #23314f; font: inherit; }
    & fieldset { display: flex; flex-wrap: wrap; gap: 9px; margin: 0; padding: 0; border: 0; } & legend { margin-bottom: 5px; padding: 0; } & fieldset label { position: relative; padding: 9px 15px; border-radius: 10px; background: #26827f; cursor: pointer; } & fieldset label.dot { width: 44px; height: 44px; padding: 0; border-radius: 50%; background: var(--c); } & fieldset input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; } & fieldset label:has(:checked) { background: #ffd53d; color: #23314f; } & fieldset label.dot:has(:checked) { background: var(--c); box-shadow: 0 0 0 4px #35a3a0, 0 0 0 8px #ffd53d; }
    & button { grid-column: 1 / -1; justify-self: start; padding: 14px 26px; border: 0; border-radius: 10px; background: #f04e4e; color: #fff; font: inherit; font-size: 21px; cursor: pointer; } & button:hover { background: #d63a3a; } & :is(button, input:not([type="radio"])):focus-visible, & label:has(:focus-visible) { outline: 3px solid #ffd53d; outline-offset: 3px; }
    & .lostcat-poster { position: relative; background: #fffbe9; color: #23314f; text-align: center; padding: 20px 18px 0; transform-origin: 50% 12px; } & .lostcat-poster strong { display: block; font-size: 50px; line-height: .95; color: #f04e4e; } & .lostcat-poster svg { display: block; width: 76%; margin: 4px auto 0; } & .lostcat-poster b { display: block; font-size: 27px; line-height: 1.1; overflow-wrap: anywhere; } & .lostcat-poster p { margin: 4px 0 12px; font-size: 17px; overflow-wrap: anywhere; }
    & .lostcat-tabs { display: flex; margin: 0 -18px; border-top: 2px dashed #23314f55; } & .lostcat-tabs i { flex: 1; height: 76px; border-right: 2px dashed #23314f55; font: 400 14px/1 Rowdies, sans-serif; writing-mode: vertical-rl; display: grid; place-items: center; overflow: hidden; transform-origin: 50% 0; transition: transform .5s, opacity .5s; } & .lostcat-tabs i:last-child { border: 0; }
    & .lostcat-pin { position: absolute; top: -9px; width: 22px; height: 22px; border-radius: 50%; background: #f04e4e; box-shadow: inset -4px -4px 0 #b52f2f; opacity: 0; transform: translateY(-50px); transition: .25s cubic-bezier(.5, 0, 1, 1); } & .lostcat-pin:nth-of-type(1) { left: 20px; } & .lostcat-pin:nth-of-type(2) { right: 20px; transition-delay: .2s; }
    &.is-up .lostcat-pin { opacity: 1; transform: none; } &.is-up .lostcat-poster { animation: lostcat-hang 1.200s .4s; } &.is-up .lostcat-tabs i:nth-child(3n + 2) { transform: translateY(70px) rotate(30deg); opacity: 0; transition-delay: calc(1s + var(--i) * .35s); }
    @media (max-width: 820px) { grid-template-columns: 1fr; gap: 26px; & .lostcat-poster { max-width: 330px; justify-self: center; } }
    @media (prefers-reduced-motion: reduce) { & * { animation: none !important; transition: none !important; } }
  }
  @keyframes lostcat-hang { 25% { transform: rotate(2.5deg); } 50% { transform: rotate(-1.700deg); } 75% { transform: rotate(.8deg); } }
</style>

<section class="lostcat">
  <form><h2>Lost a cat?</h2><label>Name<input name="cat" value="Mr Pickles" maxlength="18" required></label><label>Your phone<input name="phone" type="tel" value="555 0142" maxlength="14" required></label>
    <fieldset><legend>Fur</legend><label class="dot" style="--c:#f59331"><input type="radio" name="fur" value="#f59331" aria-label="Ginger" checked></label><label class="dot" style="--c:#2f3347"><input type="radio" name="fur" value="#2f3347" aria-label="Black"></label><label class="dot" style="--c:#f7f1e3"><input type="radio" name="fur" value="#f7f1e3" aria-label="White"></label><label class="dot" style="--c:#93a0b5"><input type="radio" name="fur" value="#93a0b5" aria-label="Grey"></label><label class="dot" style="--c:#9a6240"><input type="radio" name="fur" value="#9a6240" aria-label="Brown"></label></fieldset>
    <fieldset><legend>Pattern</legend><label><input type="radio" name="pattern" value="stripes" checked>Stripes</label><label><input type="radio" name="pattern" value="patches">Patches</label><label><input type="radio" name="pattern" value="plain">Plain</label></fieldset>
    <fieldset><legend>Mood</legend><label><input type="radio" name="mood" value="cross" checked>Cross</label><label><input type="radio" name="mood" value="sleepy">Sleepy</label><label><input type="radio" name="mood" value="sweet">Sweet</label></fieldset>
    <label class="wide">Last seen<input name="seen" value="On top of the fridge" maxlength="40" required></label><button>Pin it up</button></form>
  <div class="lostcat-poster" role="img"><i class="lostcat-pin"></i><i class="lostcat-pin"></i><strong>LOST</strong><svg viewBox="0 0 240 200" aria-hidden="true"></svg><b></b><p></p><div class="lostcat-tabs"></div></div>
</section>
<script>
  {
    document.querySelectorAll('.lostcat').forEach((box) => {
      const form = box.querySelector('form'), $ = (s) => box.querySelector(s), button = form.querySelector('button');
      // Work out a darker or lighter tone of the fur for the markings.
      const tone = (hex) => { const v = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)), dark = v[0] + v[1] + v[2] < 250; return `rgb(${v.map((n) => Math.round(dark ? n + 60 : n * .74)).join()})`; };
      function cat({ fur, pattern, mood }) {
        const m = tone(fur), marks = { stripes: `<path d="M106 42l5 28M120 38v32M134 42l-5 28M50 96l30 6M50 114l30-2M190 96l-30 6M190 114l-30-2" stroke="${m}" stroke-width="9" stroke-linecap="round"/>`, patches: `<path d="M52 82q6-46 58-48 18 34-6 56-30 14-52-8zM150 142q34-6 38-30-4 32-36 48z" fill="${m}"/>`, plain: '' }[pattern];
        const eyes = { cross: '<circle cx="90" cy="100" r="15" fill="#c8e85a"/><circle cx="150" cy="100" r="15" fill="#c8e85a"/><path d="M90 88v24M150 88v24" stroke="#1b1f33" stroke-width="8" stroke-linecap="round"/><path d="M70 78l34 14M170 78l-34 14" stroke="#1b1f33" stroke-width="8" stroke-linecap="round"/>', sleepy: '<path d="M74 100q16 14 32 0M134 100q16 14 32 0" stroke="#1b1f33" stroke-width="7" fill="none" stroke-linecap="round"/>', sweet: '<circle cx="90" cy="100" r="17" fill="#1b1f33"/><circle cx="150" cy="100" r="17" fill="#1b1f33"/><circle cx="96" cy="93" r="6" fill="#fff"/><circle cx="156" cy="93" r="6" fill="#fff"/>' }[mood];
        const mouth = { cross: 'M106 148q14-14 28 0', sleepy: 'M108 142q6 6 12 0 6 6 12 0', sweet: 'M104 138q8 12 16 0 8 12 16 0' }[mood];
        return `<path d="M26 200q0-60 94-60t94 60z" fill="${fur}"/><path d="M46 90L50 12l48 30zM194 90l-4-78-48 30z" fill="${fur}"/><path d="M58 60l2-28 22 16zM182 60l-2-28-22 16z" fill="#ff9db0"/><path d="M40 104q0-70 80-70t80 70q0 62-80 62t-80-62z" fill="${fur}"/>${marks}${eyes}<path d="M110 122h20l-10 11z" fill="#ff7d96"/><path d="${mouth}" stroke="#1b1f33" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M62 126L18 118M62 136l-42 8M178 126l44-8M178 136l42 8" stroke="${m}" stroke-width="4" stroke-linecap="round"/>`;
      }
      function draw() {
        const data = Object.fromEntries(new FormData(form));
        $('svg').innerHTML = cat(data);
        $('.lostcat-poster b').textContent = data.cat || 'No name';
        $('.lostcat-poster p').textContent = `Last seen: ${data.seen || 'somewhere'}`;
        $('.lostcat-tabs').replaceChildren(...Array.from({ length: 9 }, (_, i) => { const tab = document.createElement('i'); tab.textContent = data.phone; tab.style.setProperty('--i', i / 3 | 0); return tab; }));
        $('.lostcat-poster').setAttribute('aria-label', `Poster for ${data.cat}, last seen ${data.seen}`);
      }
      form.addEventListener('input', () => { box.classList.remove('is-up'); button.textContent = 'Pin it up'; draw(); });
      form.addEventListener('submit', (event) => { event.preventDefault(); box.classList.add('is-up'); button.textContent = 'It is up. Good luck'; });
      draw();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/forms/lost-cat/), see [more forms](../README.md) or [everything in the collection](../../README.md)
