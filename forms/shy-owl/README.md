# Shy owl login

The owl reads along as you type your email, hides behind its wings for the password, and peeks if you reveal it.

![Shy owl login preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** The owl is inline SVG. Recolour it with `--feathers`, `--belly` and `--beak`.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .owl {
    --feathers: #8a5a3c;
    --belly: #e9cfa4;
    --beak: #f29f2d;
    width: min(380px, 90vw);
    color: #2c231c;

    & * { box-sizing: border-box; }
    & svg { display: block; width: 230px; margin: 0 auto -34px; overflow: visible; }
    & .owl-pupil { transform: translate(var(--look-x, 0px), var(--look-y, 0px)); transition: transform .12s; }
    & .owl-head { transform-origin: 115px 120px; transform: rotate(var(--tilt, 0deg)); transition: transform .25s; }
    & .owl-lid { transform: scaleY(0); transform-origin: 50% 0; transform-box: fill-box; animation: owl-blink 5s infinite; }
    & .owl-wing { transition: transform .45s cubic-bezier(.3, 1.3, .5, 1); transform: translateY(118px); }
    & .owl-wing-left { transform-origin: 40px 190px; }
    & .owl-wing-right { transform-origin: 190px 190px; }
    &.is-hiding .owl-wing { transform: none; }
    &.is-hiding.is-peeking .owl-wing-right { transform: translate(8px, 34px) rotate(14deg); }

    & form { position: relative; display: grid; gap: 16px; padding: 30px 28px 28px; border-radius: 22px; background: #fff; box-shadow: 0 24px 40px -20px #0b1a26; }
    & label { font-size: 16px; font-weight: 700; }
    & input { display: block; width: 100%; height: 52px; margin-top: 6px; padding: 0 15px; border: 2px solid #cdbfae; border-radius: 11px; background: #fff; color: inherit; font: 400 18px/1 sans-serif; font-family: inherit; }
    & input:focus { outline: 0; border-color: var(--feathers); }
    & .owl-row { position: relative; }
    & .owl-show { position: absolute; right: 6px; bottom: 6px; height: 40px; padding: 0 12px; border: 0; background: none; color: #7a4a2d; font: inherit; font-weight: 700; cursor: pointer; }
    & .owl-submit { height: 54px; border: 0; border-radius: 11px; background: #35526b; color: #fff; font: 700 18px/1 sans-serif; font-family: inherit; cursor: pointer; }
    & .owl-submit:hover { background: #284156; }
    & button:focus-visible { outline: 3px solid var(--beak); outline-offset: 2px; }
  }

  @keyframes owl-blink { 0%, 94%, 100% { transform: scaleY(0); } 96%, 97% { transform: scaleY(1); } }
  @media (prefers-reduced-motion: reduce) { .owl * { animation: none !important; transition: none !important; } }
</style>

<div class="owl">
  <svg viewBox="0 0 230 200" aria-hidden="true">
    <ellipse cx="115" cy="178" rx="84" ry="70" fill="var(--feathers)" />
    <ellipse cx="115" cy="190" rx="54" ry="52" fill="var(--belly)" />
    <path d="M85 168q8 10 16 0 7 10 14 0 7 10 14 0 8 10 16 0" fill="none" stroke="var(--feathers)" stroke-width="4" stroke-linecap="round" />
    <g class="owl-head">
      <path d="M34 22q22 16 81 16t81-16q10 34-1 62 0 60-80 60T35 84Q24 56 34 22z" fill="var(--feathers)" />
      <circle cx="76" cy="84" r="38" fill="var(--belly)" /><circle cx="154" cy="84" r="38" fill="var(--belly)" />
      <circle cx="76" cy="84" r="27" fill="#fff" /><circle cx="154" cy="84" r="27" fill="#fff" />
      <g class="owl-pupil">
        <circle cx="76" cy="84" r="15" fill="#2c231c" /><circle cx="154" cy="84" r="15" fill="#2c231c" />
        <circle cx="81" cy="78" r="5" fill="#fff" /><circle cx="159" cy="78" r="5" fill="#fff" />
      </g>
      <circle class="owl-lid" cx="76" cy="84" r="28" fill="var(--feathers)" /><circle class="owl-lid" cx="154" cy="84" r="28" fill="var(--feathers)" />
      <path d="M103 98h24l-12 24z" fill="var(--beak)" stroke="var(--beak)" stroke-width="5" stroke-linejoin="round" />
    </g>
    <path class="owl-wing owl-wing-left" d="M18 196Q6 96 62 52q40-8 52 24 4 40-24 60-18 28-24 60z" fill="#6f452c" />
    <path class="owl-wing owl-wing-right" d="M212 196q12-100-44-144-40-8-52 24-4 40 24 60 18 28 24 60z" fill="#6f452c" />
  </svg>
  <form>
    <label>Email<input name="email" type="email" autocomplete="username" required></label>
    <div class="owl-row">
      <label>Password<input name="password" type="password" autocomplete="current-password" required></label>
      <button type="button" class="owl-show" aria-pressed="false">Show</button>
    </div>
    <button class="owl-submit">Log in</button>
  </form>
</div>
<script>
  {
    document.querySelectorAll('.owl').forEach((owl) => {
      const { email, password } = owl.querySelector('form').elements;
      const show = owl.querySelector('.owl-show');
      const svg = owl.querySelector('svg');
      const ruler = document.createElement('canvas').getContext('2d');

      function look(x, y) {
        owl.style.setProperty('--look-x', `${x * 11}px`);
        owl.style.setProperty('--look-y', `${y * 9}px`);
        owl.style.setProperty('--tilt', `${x * 4}deg`);
      }

      // While typing, the owl follows the caret.
      function follow() {
        ruler.font = getComputedStyle(email).font;
        const caret = ruler.measureText(email.value.slice(0, email.selectionStart ?? email.value.length)).width;
        look(Math.min(1, caret / (email.clientWidth - 30)) * 2 - 1, 0.9);
      }
      ['focus', 'input', 'keyup', 'click'].forEach((type) => email.addEventListener(type, follow));

      // Otherwise it follows the pointer.
      addEventListener('pointermove', (e) => {
        if (document.activeElement === email) return;
        const box = svg.getBoundingClientRect();
        const dx = e.clientX - box.left - box.width / 2;
        const dy = e.clientY - box.top - box.height / 2;
        const far = Math.max(160, Math.hypot(dx, dy));
        look(dx / far, dy / far);
      });

      password.addEventListener('focus', () => owl.classList.add('is-hiding'));
      password.addEventListener('blur', () => owl.classList.remove('is-hiding'));
      show.addEventListener('pointerdown', (e) => e.preventDefault()); // Keep focus in the field.
      show.addEventListener('click', () => {
        const reveal = password.type === 'password';
        password.type = reveal ? 'text' : 'password';
        show.textContent = reveal ? 'Hide' : 'Show';
        show.setAttribute('aria-pressed', reveal);
        owl.classList.toggle('is-peeking', reveal);
      });
      owl.querySelector('form').addEventListener('submit', (e) => e.preventDefault());
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/forms/shy-owl/), see [more forms](../README.md) or [everything in the collection](../../README.md)
