# Mailbox sign-up

A newsletter form that posts your address. The envelope flies into the mailbox, the door shuts and the flag goes up.

![Mailbox sign-up preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Caprasimo, Figtree.

**Make it yours:** Send the address in the `submit` handler where the comment is. The animation only plays when the email is valid.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caprasimo&amp;family=Figtree:wght@500;700&amp;display=swap">

<style>
  .mailbox {
    display: grid;
    grid-template-columns: 1fr 350px;
    align-items: center;
    gap: 40px;
    width: min(840px, 92vw);
    color: #1d2a57;
    font: 500 18px/1.5 Figtree, "Trebuchet MS", sans-serif;

    & h2 { margin: 0 0 10px; font: 46px/1.04 Caprasimo, Georgia, serif; }
    & p { margin: 0 0 24px; }
    & label { display: block; margin-bottom: 7px; font-weight: 700; }
    & .mailbox-letter { position: relative; display: flex; background: #fff; box-shadow: 0 7px 0 #1d2a5726; }
    & .mailbox-letter::before { content: ""; position: absolute; inset: 0 0 auto; height: 7px; background: repeating-linear-gradient(115deg, #e63950 0 16px, #fff 16px 26px, #2f59d9 26px 42px, #fff 42px 52px); }
    & input { flex: 1; min-width: 0; padding: 27px 18px 20px; border: 0; background: none; color: inherit; font: inherit; font-size: 19px; }
    & button { padding: 7px 24px 0; border: 0; background: #1d2a57; color: #fff; font: inherit; font-weight: 700; cursor: pointer; }
    & button:hover { background: #2f59d9; }
    & :is(input, button):focus-visible { outline: 4px solid #2f59d9; outline-offset: 2px; }
    & output { display: block; min-height: 3em; margin-top: 14px; }
    & svg { display: block; width: 100%; overflow: visible; }
    & .mailbox-door { transform-origin: 0 232px; transform: scaleY(-.3); transition: transform .3s; }
    & .mailbox-flag { transform-origin: 264px 160px; transform: rotate(90deg); transition: transform .5s cubic-bezier(.3, 1.9, .5, 1); }
    &.is-sent .mailbox-door { transform: none; }
    &.is-sent .mailbox-flag { transform: none; transition-delay: .3s; }
    & .mailbox-fly { position: fixed; z-index: 5; width: 118px; pointer-events: none; }
    @media (max-width: 760px) { grid-template-columns: 1fr; gap: 10px; & h2 { font-size: 37px; } & svg { width: 220px; margin: auto; } }
  }
  @media (prefers-reduced-motion: reduce) { .mailbox * { transition: none !important; } }
</style>

<form class="mailbox" novalidate>
  <div>
    <h2>One good letter a month</h2>
    <p>Slow recipes, a crossword, and a photo of somebody&rsquo;s dog.</p>
    <label for="mailbox-email">Your email</label>
    <div class="mailbox-letter"><input id="mailbox-email" type="email" name="email" autocomplete="email" required><button>Post it</button></div>
    <output></output>
  </div>
  <svg viewBox="0 0 350 440" aria-hidden="true">
    <path d="M166 220h30v200h-30z" fill="#a4663a" /><path d="M166 220h10v200h-10z" fill="#c98755" />
    <path d="M60 232V138a54 54 0 0 1 54-54h134a54 54 0 0 1 54 54v94z" fill="#2f59d9" />
    <path d="M168 232V138a54 54 0 0 0-54-54h22a54 54 0 0 1 54 54v94z" fill="#1f45b5" />
    <path data-slot d="M60 232V138a54 54 0 0 1 108 0v94z" fill="#13204d" />
    <g class="mailbox-door"><path d="M60 232V138a54 54 0 0 1 108 0v94z" fill="#5c82f2" /><path d="M96 136h36v9H96z" fill="#13204d" /></g>
    <g class="mailbox-flag"><path d="M259 162V92h10v70z" fill="#e63950" /><path d="M259 72h50v34h-50z" fill="#e63950" /></g><circle cx="264" cy="160" r="8" fill="#ffd447" />
    <path d="M50 230h262v12H50z" fill="#13204d" />
  </svg>
</form>
<script>
  {
    document.querySelectorAll('.mailbox').forEach((form) => {
      const input = form.querySelector('input'), output = form.querySelector('output');

      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (!input.checkValidity()) {
          output.textContent = input.value ? 'That address is missing something. It should look like name@place.com.' : 'Write your email on the envelope first.';
          return input.focus();
        }
        // Send input.value to your mailing list here.
        const email = input.value;
        form.querySelector('button').disabled = true;
        form.classList.remove('is-sent');
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
          const from = form.querySelector('.mailbox-letter').getBoundingClientRect(), to = form.querySelector('[data-slot]').getBoundingClientRect();
          const letter = document.createElement('div');
          letter.className = 'mailbox-fly';
          letter.innerHTML = '<svg viewBox="0 0 118 76"><path d="M0 0h118v76H0z" fill="#fff"/><path d="M0 0l59 42L118 0" fill="#ffe3ea" stroke="#1d2a57" stroke-width="3"/><path d="M1 1h116v74H1z" fill="none" stroke="#1d2a57" stroke-width="3"/><circle cx="59" cy="40" r="9" fill="#e63950"/></svg>';
          form.append(letter);
          const x = from.left + from.width / 2 - 59, y = from.top, dx = to.left + to.width / 2 - 59 - x, dy = to.top + to.height / 2 - 30 - y;
          Object.assign(letter.style, { left: `${x}px`, top: `${y}px` });
          await letter.animate([
            { transform: 'scale(.2, .1)' },
            { transform: 'translateY(-40px) rotate(-8deg)', offset: .3, easing: 'ease-in-out' },
            { transform: `translate(${dx * .55}px, ${dy - 150}px) rotate(12deg)`, offset: .66, easing: 'ease-in' },
            { transform: `translate(${dx}px, ${dy}px) scale(.62)`, opacity: 1, offset: .96 },
            { transform: `translate(${dx + 8}px, ${dy}px) scale(.5)`, opacity: 0 },
          ], { duration: 1300, easing: 'ease-out' }).finished;
          letter.remove();
        }
        form.classList.add('is-sent');
        output.textContent = `Posted. The first letter goes to ${email}.`;
        input.value = '';
        form.querySelector('button').disabled = false;
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/forms/mailbox-signup/), see [more forms](../README.md) or [everything in the collection](../../README.md)
