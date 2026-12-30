# Postcard contact form

Write on the back of a postcard. Sending it stamps a postmark and slides it into the post.

![Postcard contact form preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Caveat, Alegreya Sans.

**Make it yours:** Listen for `submit` as on any form. The postmark uses the visitor's own date.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caveat:wght@600&amp;family=Alegreya+Sans:wght@500;700&amp;display=swap">

<style>
  .postcard {
    --ink: #1d3557;
    position: relative;
    display: grid;
    grid-template-columns: 1.15fr 1fr;
    width: min(760px, 92vw);
    min-height: 440px;
    border-radius: 6px;
    background: #fdfbf5;
    color: var(--ink);
    box-shadow: 0 26px 40px -18px #0b2545b3;

    & * { box-sizing: border-box; }
    & .postcard-side { display: flex; flex-direction: column; padding: 30px 32px; }
    & .postcard-side + .postcard-side { border-left: 2px solid #1d355733; margin: 28px 0; padding: 0 32px; }
    & label { display: flex; flex-direction: column; font-size: 17px; font-weight: 500; }
    & .postcard-message { flex: 1; }
    & input, & textarea { width: 100%; border: 0; outline: 0; background: none; color: #24418a; font: 600 29px/40px Caveat, "Segoe Print", cursive; }
    & textarea {
      flex: 1;
      min-height: 280px;
      margin-top: 6px;
      padding: 0;
      resize: none;
      background: repeating-linear-gradient(#0000 0 38px, #1d355733 38px 40px) local;
    }
    & input { height: 42px; border-bottom: 2px solid #1d355733; }
    & input:focus { border-color: var(--ink); }
    & textarea:focus { background: repeating-linear-gradient(#0000 0 38px, #1d355780 38px 40px) local; }

    & .postcard-stamp {
      align-self: flex-end;
      width: 92px;
      height: 112px;
      margin-bottom: 14px;
      padding: 9px;
      background: radial-gradient(circle at 50% 50%, #fdfbf5 0 3px, #0000 3.5px) -5.750px -5.6px / 11.5px 11.2px, #e76f51;
    }
    & .postcard-stamp svg { display: block; width: 100%; height: 100%; }
    & .postcard-fields { display: grid; gap: 14px; }
    & button { margin-top: auto; height: 52px; border: 0; border-radius: 5px; background: #e76f51; color: #2a0d05; font: 700 20px/1 sans-serif; font-family: inherit; cursor: pointer; }
    & button:hover { background: #f08468; }
    & button:focus-visible { outline: 3px solid var(--ink); outline-offset: 3px; }

    & .postcard-mark { position: absolute; right: 78px; top: 16px; width: 176px; color: #1d3557; opacity: 0; pointer-events: none; }
    & .postcard-mark text { font: 700 13px/1 sans-serif; font-family: inherit; fill: currentColor; text-anchor: middle; }
    &.is-sent .postcard-mark { animation: postcard-stamp .35s .1s cubic-bezier(.3, 0, .3, 1) both; }
    &.is-sent { animation: postcard-go 1s 1.1s cubic-bezier(.6, -.2, .7, .5) forwards; }

    @media (max-width: 700px) {
      grid-template-columns: 1fr;
      & textarea { min-height: 160px; }
      & .postcard-side + .postcard-side { border-left: 0; margin: 0 0 24px; gap: 14px; }
    }
  }
  .postcard-sent { grid-area: 1 / 1; margin: 0; color: #fff; font: 600 44px/1.2 Caveat, "Segoe Print", cursive; opacity: 0; transition: opacity .5s 2s; }
  .postcard.is-sent ~ .postcard-sent { opacity: 1; }
  .postcard { grid-area: 1 / 1; }

  @keyframes postcard-stamp { from { opacity: 0; scale: 1.9; rotate: 12deg; } to { opacity: .8; scale: 1; rotate: -9deg; } }
  @keyframes postcard-go { to { transform: translate(40px, -120vh) rotate(9deg); } }
  @media (prefers-reduced-motion: reduce) { .postcard.is-sent { animation: none; visibility: hidden; } }
</style>

<form class="postcard">
  <div class="postcard-side">
    <label class="postcard-message">Your message
      <textarea name="message" required maxlength="260"></textarea>
    </label>
  </div>
  <div class="postcard-side">
    <div class="postcard-stamp">
      <svg viewBox="0 0 74 94" aria-hidden="true"><path fill="#f4a261" d="M0 0h74v94H0z" /><circle cx="52" cy="26" r="13" fill="#fff3d6" /><path fill="#2a9d8f" d="M0 62q18-14 37 0t37 0v32H0z" /><path fill="#264653" d="M0 76q18-12 37 0t37 0v18H0z" /><path fill="#fdfbf5" d="M30 60V30l17 26zM27 60V38L16 56zM14 63h34l-6 9H20z" /></svg>
    </div>
    <div class="postcard-fields">
      <label>From<input name="name" required autocomplete="name"></label>
      <label>Reply to<input name="email" type="email" required autocomplete="email"></label>
    </div>
    <button>Post it</button>
  </div>
  <svg class="postcard-mark" viewBox="0 0 176 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3">
    <circle cx="50" cy="50" r="46" /><circle cx="50" cy="50" r="30" />
    <path d="M100 28q12-8 24 0t24 0 24 0M102 44q12-8 24 0t24 0 24 0M102 60q12-8 24 0t24 0 24 0M100 76q12-8 24 0t24 0 24 0" />
    <text x="50" y="47" stroke="none" data-day></text><text x="50" y="63" stroke="none" data-year></text>
  </svg>
</form>
<p class="postcard-sent" role="status"></p>
<script>
  {
    document.querySelectorAll('.postcard').forEach((card) => {
      const today = new Date();
      card.querySelector('[data-day]').textContent = today.toLocaleDateString('en', { day: 'numeric', month: 'short' });
      card.querySelector('[data-year]').textContent = today.getFullYear();

      card.addEventListener('submit', (e) => {
        e.preventDefault();
        // Send new FormData(card) to your server here.
        card.classList.add('is-sent');
        card.parentElement.querySelector('.postcard-sent').textContent = 'It’s in the post. We’ll write back soon.';
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/forms/postcard/), see [more forms](../README.md) or [everything in the collection](../../README.md)
