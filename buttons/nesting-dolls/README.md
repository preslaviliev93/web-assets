# Nesting dolls confirm

A dangerous action hidden inside three dolls. Each one opens to a smaller one that asks again.

![Nesting dolls confirm preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Lobster.

**Make it yours:** Write one `<button>` per question, from biggest to smallest. The last doll fires `confirm`. Escape puts them all back.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lobster&amp;display=swap">

<style>
  .dolls {
    position: relative;
    width: 640px;
    max-width: 94vw;
    height: 330px;
    font: 23px/1.15 Lobster, "Brush Script MT", cursive;
    color: #7a0f2b;

    & button { --s: calc(1 - var(--i) * .2); position: absolute; left: calc(var(--i) * 25%); bottom: 0; width: 170px; padding: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; transform-origin: 50% 100%; transform: scale(var(--s)); transition: transform .3s; }
    & button[inert] { left: calc((var(--i) - 1) * 25%); transform: scale(calc(var(--s) * .9)); opacity: 0; }
    & button.is-jumping { animation: dolls-jump .65s cubic-bezier(.4, 0, .5, 1); }
    & svg { display: block; width: 100%; overflow: visible; }
    & .dolls-top { transition: transform .3s cubic-bezier(.3, 1.4, .5, 1); transform-box: fill-box; transform-origin: 100% 100%; }
    & .is-open .dolls-top { transform: translateY(-46px) rotate(14deg); }
    & button:hover:not(.is-opened) .dolls-top { transform: translateY(-7px) rotate(2deg); }
    & span { position: absolute; left: 50%; bottom: 100%; width: max-content; padding: 11px 19px 12px; border-radius: 18px; background: #fff; transform: translate(-50%, -12px) scale(calc(1 / var(--s))); transform-origin: 50% 100%; transition: opacity .2s; }
    & span::after { content: ""; position: absolute; left: 50%; top: 100%; margin-left: -9px; border: 9px solid #0000; border-top-color: #fff; }
    & .is-opened span { opacity: 0; }
    & button:focus-visible { outline: none; }
    & button:focus-visible span { box-shadow: 0 0 0 4px #7a0f2b; }
    @media (max-width: 700px) { height: 260px; & button { width: 110px; } font-size: 17px; }
  }
  @keyframes dolls-jump { from { left: calc((var(--i) - 1) * 25%); opacity: 1; } 45% { bottom: 150px; } }
  @media (prefers-reduced-motion: reduce) { .dolls button { animation: none !important; transition: none; } }
</style>

<div class="dolls">
  <button type="button" style="--main: #d8213f; --shawl: #f7b733"><span>Delete it all</span></button>
  <button type="button" style="--main: #14756b; --shawl: #ff8fa3"><span>Are you sure?</span></button>
  <button type="button" style="--main: #35489c; --shawl: #ffd166"><span>Really sure?</span></button>
  <button type="button" style="--main: #a3338b; --shawl: #7ee0c3"><span>Ok, tap me</span></button>
</div>
<script>
  {
    document.querySelectorAll('.dolls').forEach((dolls) => {
      const all = [...dolls.querySelectorAll('button')], last = all.at(-1).querySelector('span').textContent;

      all.forEach((doll, i) => {
        doll.style.setProperty('--i', i);
        doll.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 170 262" aria-hidden="true">
          <path d="M12 142q-10 78 24 112 49 14 98 0 34-34 24-112z" fill="var(--main)" />
          <path d="M40 154q45 24 90 0v66q-45 34-90 0z" fill="#fff" />
          <g fill="var(--main)"><circle cx="85" cy="182" r="11" /><circle cx="85" cy="209" r="11" /><circle cx="71" cy="195" r="11" /><circle cx="99" cy="195" r="11" /></g><circle cx="85" cy="195" r="8" fill="var(--shawl)" />
          <g class="dolls-top">
            <path d="M12 144q-4-34 18-54Q18 4 85 4t55 86q22 20 18 54-73 15-146 0z" fill="var(--shawl)" />
            <ellipse cx="85" cy="70" rx="36" ry="39" fill="#ffe3cf" />
            <path d="M49 68q4-40 36-38 32-2 36 38-14-20-36-26-22 6-36 26z" fill="#4a2413" />
            <circle cx="71" cy="72" r="4" fill="#33150a" /><circle cx="99" cy="72" r="4" fill="#33150a" />
            <circle cx="63" cy="84" r="7" fill="#ff9d9d" /><circle cx="107" cy="84" r="7" fill="#ff9d9d" /><path d="M77 88q8 7 16 0" fill="none" stroke="#c0213f" stroke-width="4" stroke-linecap="round" />
            <path d="M85 112l-26 14 4 14 22-14 22 14 4-14z" fill="var(--main)" />
          </g></svg>`);
        doll.addEventListener('click', () => open(i));
      });

      function reset() {
        all.at(-1).querySelector('span').textContent = last;
        all.forEach((doll, i) => { doll.className = ''; doll.inert = i > 0; });
      }
      function open(i) {
        const doll = all[i], next = all[i + 1];
        if (doll.classList.contains('is-opened')) return;
        if (!next) {
          doll.querySelector('span').textContent = 'All gone!';
          dolls.dispatchEvent(new CustomEvent('confirm', { bubbles: true }));
          return setTimeout(() => { reset(); all[0].focus({ preventScroll: true }); }, 1800);
        }
        doll.classList.add('is-open', 'is-opened');
        setTimeout(() => { next.inert = false; next.classList.add('is-jumping'); next.focus({ preventScroll: true }); }, 240);
        setTimeout(() => doll.classList.remove('is-open'), 700);
      }
      dolls.addEventListener('keydown', (event) => { if (event.key === 'Escape') { reset(); all[0].focus(); } });
      reset();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/nesting-dolls/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
