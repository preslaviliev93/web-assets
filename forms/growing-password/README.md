# Plant password sign-up

A seed in a pot grows as the password gets stronger, and blooms when it is good enough.

![Plant password sign-up preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Fredoka.

**Make it yours:** Strength grows with length and variety, and common words shrink it. The button unlocks at `needed`.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600&amp;display=swap">

<style>
  .grow {
    display: grid;
    grid-template-columns: 300px 390px;
    align-items: center;
    gap: 60px;
    color: #26402c;

    & svg { width: 100%; height: 490px; overflow: visible; }
    & [data-stem] { fill: none; stroke: #3b8f4a; stroke-width: 11; stroke-linecap: round; stroke-dasharray: 1; stroke-dashoffset: calc(1 - var(--grow, 0)); transition: stroke-dashoffset .6s; }
    & .grow-leaf { fill: #52b35f; scale: 0; transition: scale .5s cubic-bezier(.3, 1.6, .5, 1); transform-origin: 0 0; }
    & .grow-leaf.is-out { scale: 1; }
    & [data-bloom] { scale: 0; rotate: -120deg; transition: scale .7s cubic-bezier(.3, 1.6, .5, 1), rotate .7s; transform-origin: 150px 96px; }
    &.is-strong [data-bloom] { scale: 1; rotate: 0deg; }
    & .grow-card { padding: 30px 32px 32px; border-radius: 26px; background: #fff; }
    & h2 { margin: 0 0 18px; font-size: 34px; font-weight: 600; line-height: 1.05; }
    & label { display: block; margin: 0 0 6px; font-size: 18px; }
    & input { box-sizing: border-box; width: 100%; height: 56px; margin-bottom: 16px; padding: 0 16px; border: 3px solid #cfe5d2; border-radius: 14px; background: #fff; color: inherit; font: inherit; font-size: 20px; }
    & input:focus { outline: 0; border-color: #3b8f4a; }
    & p { min-height: 48px; margin: -4px 0 14px; font-size: 17px; line-height: 1.4; }
    & button { width: 100%; height: 60px; border: 0; border-radius: 16px; color: #fff; font: inherit; font-size: 21px; font-weight: 600; cursor: pointer; background: #c92c55; }
    & button:disabled { background: #dfe8e0; color: #5d7562; cursor: default; }
    & button:focus-visible { outline: 3px solid #26402c; outline-offset: 3px; }
    @media (max-width: 820px) { grid-template-columns: min(340px, 90vw); gap: 0; justify-items: center; & svg { height: 270px; } & .grow-card { width: 100%; box-sizing: border-box; padding: 22px; } }
  }
  @media (prefers-reduced-motion: reduce) { .grow * { transition-duration: .01s !important; } }
</style>

<form class="grow">
  <svg viewBox="0 0 300 490" aria-hidden="true">
    <path data-stem pathLength="1" d="M150 372C146 320 184 296 164 236S136 168 150 96" />
    <path class="grow-leaf" style="translate: 160px 322px; --at: .25" d="M0 0Q18-50 74-46 60 4 0 0z" />
    <path class="grow-leaf" style="translate: 170px 268px; --at: .45" d="M0 0Q-26-46-80-34-58 12 0 0z" />
    <path class="grow-leaf" style="translate: 158px 214px; --at: .65" d="M0 0Q18-50 74-46 60 4 0 0z" />
    <path class="grow-leaf" style="translate: 146px 168px; --at: .8" d="M0 0Q-26-46-80-34-58 12 0 0z" />
    <g data-bloom><g fill="#f2587a" data-petals></g><circle cx="150" cy="96" r="25" fill="#ffc93c" /><g fill="#26402c"><circle cx="142" cy="93" r="3.500" /><circle cx="158" cy="93" r="3.500" /></g><path d="M142 102q8 8 16 0" fill="none" stroke="#26402c" stroke-width="3" stroke-linecap="round" /></g>
    <ellipse cx="150" cy="372" rx="76" ry="13" fill="#5a3823" /><path d="M66 366h168l-22 118H88z" fill="#e2703a" /><path d="M56 352h188v36H56z" fill="#f08a52" /><path d="M76 366a76 11 0 0 1 148 0" fill="#5a3823" />
  </svg>
  <div class="grow-card">
    <h2>Join the seed swap</h2>
    <label for="grow-mail">Email</label><input id="grow-mail" type="email" autocomplete="email" required>
    <label for="grow-pass">Password</label><input id="grow-pass" type="password" autocomplete="new-password" aria-describedby="grow-hint">
    <p id="grow-hint" aria-live="polite"></p>
    <button disabled>Create account</button>
  </div>
</form>
<script>
  {
    document.querySelectorAll('.grow').forEach((form) => {
      const pass = form.querySelector('#grow-pass'), hint = form.querySelector('p'), button = form.querySelector('button');
      const needed = 60; // bits
      const common = ['password', 'qwerty', '12345', 'letmein', 'welcome', 'iloveyou', 'dragon', 'monkey', 'football', 'admin', 'abc123'];

      form.querySelector('[data-petals]').innerHTML = Array.from({ length: 8 }, (_, i) => `<ellipse cx="150" cy="52" rx="19" ry="31" transform="rotate(${i * 45} 150 96)"/>`).join('');

      function strength(text) {
        const found = common.find((word) => text.toLowerCase().includes(word));
        // Common words and repeated characters count as a single character.
        const rest = text.toLowerCase().replace(found ?? '', '*').replace(/(.)\1+/g, '$1');
        const kinds = [[/[a-z]/, 26], [/[A-Z]/, 26], [/\d/, 10], [/[^\w]/, 30]].reduce((n, [test, size]) => n + (test.test(text) ? size : 0), 0);
        return { bits: rest.length * Math.log2(kinds || 1), found };
      }
      function update() {
        const { bits, found } = strength(pass.value);
        const grow = Math.min(1, bits / needed), strong = grow === 1;
        form.style.setProperty('--grow', grow);
        form.classList.toggle('is-strong', strong);
        form.querySelectorAll('.grow-leaf').forEach((leaf) => leaf.classList.toggle('is-out', grow > Number(leaf.style.getPropertyValue('--at'))));
        button.disabled = !strong;
        hint.textContent = !pass.value ? 'Plant a password. A few random words work well.'
          : found ? `“${found}” is one of the first things people guess.`
          : strong ? 'In full bloom. That will hold.'
          : grow > 0.6 ? 'Nearly there. One more word would do it.' : 'It’s sprouting. Keep typing.';
      }
      pass.addEventListener('input', update);
      form.addEventListener('submit', (e) => { e.preventDefault(); button.textContent = 'Welcome to the garden'; });
      update();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/forms/growing-password/), see [more forms](../README.md) or [everything in the collection](../../README.md)
