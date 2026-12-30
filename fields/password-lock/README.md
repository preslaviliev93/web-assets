# Password lock

A padlock that closes as the password gets stronger, with an honest estimate of how long it would last.

![Password lock preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** The estimate assumes ten billion guesses per second. It is a guide for people, not a security check. Always validate on the server as well.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .lock {
    --level: #c3ccd6;
    display: grid;
    grid-template-columns: 118px 330px;
    gap: 30px;
    align-items: center;
    color: #33202a;

    &[data-level="1"] { --level: #e2483d; }
    &[data-level="2"] { --level: #f09a1a; }
    &[data-level="3"] { --level: #2f9e6b; }
    &[data-level="4"] { --level: #146c52; }

    & svg { width: 118px; overflow: visible; }
    & .lock-shackle {
      fill: none;
      stroke: #59636f;
      stroke-width: 13;
      stroke-linecap: round;
      transform-origin: 84px 60px;
      transform: translateY(calc(var(--open, 1) * -22px)) rotate(calc(var(--open, 1) * 22deg));
      transition: transform .45s cubic-bezier(.3, 1.6, .5, 1);
    }
    & .lock-body { fill: var(--level); transition: fill .3s; }
    & .lock-hole { fill: #33202a; }

    & label { display: block; margin-bottom: 8px; font-size: 18px; font-weight: 700; }
    & .lock-row { position: relative; }
    & input {
      box-sizing: border-box;
      width: 100%;
      height: 58px;
      padding: 0 76px 0 18px;
      border: 0;
      border-radius: 12px;
      background: #fff;
      color: inherit;
      font: inherit;
      font-size: 19px;
    }
    & input:focus-visible, & button:focus-visible { outline: 3px solid #33202a; outline-offset: 2px; }
    & button {
      position: absolute;
      right: 8px;
      top: 9px;
      height: 40px;
      padding: 0 13px;
      border: 0;
      border-radius: 8px;
      background: none;
      color: #8a2f51;
      font: inherit;
      font-weight: 700;
      cursor: pointer;
    }
    & output { display: block; min-height: 44px; margin-top: 11px; font-size: 16px; line-height: 1.4; }

    @media (max-width: 540px) { grid-template-columns: min(330px, 86vw); justify-items: center; }
  }
</style>

<div class="lock" data-level="0">
  <svg viewBox="0 0 118 140" aria-hidden="true">
    <path class="lock-shackle" d="M34 74V44a25 25 0 0 1 50 0v30" />
    <rect class="lock-body" x="8" y="64" width="102" height="74" rx="17" />
    <path class="lock-hole" d="M59 86a10 10 0 0 1 5 18.7l3 13.3H51l3-13.3A10 10 0 0 1 59 86z" />
  </svg>
  <div>
    <label for="lock-input">New password</label>
    <div class="lock-row">
      <input id="lock-input" type="password" autocomplete="new-password" aria-describedby="lock-note">
      <button type="button" aria-controls="lock-input">Show</button>
    </div>
    <output id="lock-note" for="lock-input"></output>
  </div>
</div>
<script>
  {
    document.querySelectorAll('.lock').forEach((field) => {
      const input = field.querySelector('input');
      const note = field.querySelector('output');
      const toggle = field.querySelector('button');
      const common = /^(password|qwerty|letmein|welcome|admin|iloveyou|123456)/i;

      function bits(text) {
        let pool = 0;
        if (/[a-z]/.test(text)) pool += 26;
        if (/[A-Z]/.test(text)) pool += 26;
        if (/\d/.test(text)) pool += 10;
        if (/[^\w]|_/.test(text)) pool += 33;
        // Repeated characters add very little, so count each one twice at most.
        const length = [...new Set(text)].length * 2;
        return common.test(text) ? 8 : Math.min(text.length, length) * Math.log2(pool || 1);
      }

      function duration(seconds) {
        const steps = [['second', 60], ['minute', 60], ['hour', 24], ['day', 365], ['year', 100], ['century', Infinity]];
        let value = seconds;
        for (const [unit, size] of steps) {
          if (value < size) {
            if (unit === 'century') return value > 1000 ? 'longer than recorded history' : `about ${Math.ceil(value)} centuries`;
            const n = Math.max(1, Math.round(value));
            return `about ${n} ${unit}${n > 1 ? 's' : ''}`;
          }
          value /= size;
        }
      }

      function render() {
        const strength = bits(input.value);
        const level = !input.value ? 0 : strength < 36 ? 1 : strength < 56 ? 2 : strength < 76 ? 3 : 4;
        field.dataset.level = level;
        field.style.setProperty('--open', 1 - Math.min(1, strength / 60));
        note.textContent = !input.value ? 'A few unrelated words work well.'
          : strength < 36 ? 'A computer would guess this almost at once.'
          : `Would take ${duration(2 ** strength / 2 / 1e10)} to guess.`;
      }

      toggle.addEventListener('click', () => {
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        toggle.textContent = show ? 'Hide' : 'Show';
      });
      input.addEventListener('input', render);
      render();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/fields/password-lock/), see [more fields](../README.md) or [everything in the collection](../../README.md)
