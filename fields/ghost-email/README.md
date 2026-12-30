# Ghost email

A small ghost finishes your email address, and points out typos like "gmial". Tab accepts.

![Ghost email preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Comfortaa.

**Make it yours:** Edit the `domains` list, most common first. The field stays a normal `type="email"` input.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Comfortaa:wght@600;700&amp;display=swap">

<style>
  .ghost {
    position: relative;
    width: min(460px, 90vw);
    padding-top: 86px;
    color: #fff;
    font: 700 18px/1.3 Comfortaa, "Trebuchet MS", sans-serif;

    & label { display: block; margin-bottom: 11px; font-size: 21px; }
    & .ghost-field { position: relative; background: #fff; border-radius: 16px; }
    & input, & .ghost-text { display: block; width: 100%; padding: 21px 22px; box-sizing: border-box; border: 0; font: 600 21px/1.2 Comfortaa, "Trebuchet MS", sans-serif; letter-spacing: 0; }
    & input { position: relative; background: none; color: #24124f; border-radius: 16px; outline: none; }
    & input:focus-visible { box-shadow: 0 0 0 5px #ffd84d; }
    & .ghost-text { position: absolute; inset: 0; color: #a494dd; white-space: pre; overflow: hidden; }
    & .ghost-text i { visibility: hidden; font-style: normal; }
    & .ghost-body { position: absolute; right: 26px; bottom: calc(100% - 13px); width: 88px; transform: translateY(88px); transition: transform .4s cubic-bezier(.3, 1.5, .5, 1); }
    &.is-helping .ghost-body { transform: none; }
    & .ghost-body svg { display: block; width: 100%; animation: ghost-bob 1.6s infinite alternate ease-in-out; }
    & .ghost-eyes { transition: transform .15s; transform: translateX(var(--look, 0)); }
    & .ghost-peek { position: absolute; inset: auto 0 100%; height: 150px; overflow: hidden; pointer-events: none; }
    & .ghost-peek .ghost-body { bottom: -13px; }
    & button { margin: 14px 0 0; padding: 10px 17px; border: 0; border-radius: 30px; background: #ffd84d; color: #24124f; font: inherit; font-size: 16px; cursor: pointer; }
    & button:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
    & .ghost-help { min-height: 58px; }
  }
  @keyframes ghost-bob { from { transform: translateY(2px); } to { transform: translateY(-5px); } }
  @media (prefers-reduced-motion: reduce) { .ghost * { animation: none !important; transition: none !important; } }
</style>

<div class="ghost">
  <label for="ghost-input">Your email</label>
  <div class="ghost-field">
    <div class="ghost-peek" aria-hidden="true"><div class="ghost-body"><svg viewBox="0 0 88 92"><path d="M6 92V46a38 42 0 0 1 76 0v46l-13-10-12 10-13-10-13 10-12-10z" fill="#fff" /><g class="ghost-eyes"><ellipse cx="32" cy="46" rx="6" ry="9" fill="#24124f" /><ellipse cx="56" cy="46" rx="6" ry="9" fill="#24124f" /></g><circle cx="20" cy="60" r="6" fill="#ffb8d0" /><circle cx="68" cy="60" r="6" fill="#ffb8d0" /><path d="M39 61q5 6 10 0" stroke="#24124f" stroke-width="4" fill="none" stroke-linecap="round" /></svg></div></div>
    <span class="ghost-text" aria-hidden="true"></span>
    <input id="ghost-input" type="email" name="email" autocomplete="off" spellcheck="false">
  </div>
  <div class="ghost-help" aria-live="polite"></div>
</div>
<script>
  {
    document.querySelectorAll('.ghost').forEach((ghost) => {
      const domains = ['gmail.com', 'outlook.com', 'yahoo.com', 'icloud.com', 'hotmail.com', 'proton.me', 'gmx.net'];
      const input = ghost.querySelector('input'), text = ghost.querySelector('.ghost-text'), help = ghost.querySelector('.ghost-help');
      let rest = '';

      // How many single letter changes turn one word into the other. Swapped neighbours count as one.
      function distance(a, b) {
        const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
        for (let j = 0; j <= b.length; j++) d[0][j] = j;
        for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
          d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1]));
          if (a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
        }
        return d[a.length][b.length];
      }
      function use(value) {
        input.value = value;
        input.focus();
        update();
      }
      function update() {
        const [name, domain] = input.value.split('@');
        rest = '';
        help.textContent = '';
        if (domain !== undefined && name) {
          const match = domains.find((d) => d.startsWith(domain.toLowerCase()) && d !== domain.toLowerCase());
          if (match) rest = match.slice(domain.length);
          const near = !match && domain.length > 4 && !domains.includes(domain) && domains.find((d) => distance(domain.toLowerCase(), d) <= 2);
          if (near) {
            const fix = document.createElement('button');
            fix.type = 'button';
            fix.textContent = `Did you mean ${near}?`;
            fix.addEventListener('click', () => use(`${name}@${near}`));
            help.append(fix);
          }
        }
        text.innerHTML = '<i></i>';
        text.firstChild.textContent = input.value;
        text.append(rest);
        text.scrollLeft = input.scrollLeft;
        ghost.classList.toggle('is-helping', Boolean(rest || help.firstChild));
        ghost.style.setProperty('--look', `${Math.min(0, input.value.length * .5 - 9)}px`);
      }
      input.addEventListener('input', update);
      input.addEventListener('keydown', (event) => {
        const end = input.value.length > 0 && rest && !event.shiftKey;
        if (end && (event.key === 'Tab' || event.key === 'ArrowRight')) { event.preventDefault(); use(input.value + rest); }
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/fields/ghost-email/), see [more fields](../README.md) or [everything in the collection](../../README.md)
