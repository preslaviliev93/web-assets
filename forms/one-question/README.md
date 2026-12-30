# One question at a time

A full-page multi-step form. Enter moves on, the up arrow goes back, and the page changes colour with each answer.

![One question at a time preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Bricolage Grotesque.

**Make it yours:** Add or remove `<fieldset>` blocks and the steps update on their own. Answers arrive as a normal `FormData` object.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700&amp;display=swap">

<style>
  .ask {
    position: relative;
    width: 100vw;
    height: 100vh;
    overflow: hidden;
    background: var(--bg, #bfe3ff);
    color: #10131a;
    transition: background .6s;

    & * { box-sizing: border-box; }

    & fieldset {
      position: absolute;
      inset: 0;
      display: grid;
      align-content: center;
      gap: 28px;
      width: min(720px, 86vw);
      margin: 0 auto;
      padding: 0;
      border: 0;
      transition: transform .6s cubic-bezier(.6, 0, .15, 1), opacity .4s;
    }
    & fieldset.is-before { transform: translateY(-70vh); opacity: 0; }
    & fieldset.is-after { transform: translateY(70vh); opacity: 0; }

    & legend { float: left; padding: 0; font-size: clamp(32px, 5.5vw, 54px); font-weight: 700; line-height: 1.08; letter-spacing: -.02em; text-wrap: balance; }
    & legend + * { clear: both; }

    & input:not([type="radio"]) {
      width: 100%;
      padding: 8px 0 12px;
      border: 0;
      border-bottom: 4px solid #10131a;
      border-radius: 0;
      background: none;
      color: inherit;
      font: 500 30px/1.2 sans-serif;
      font-family: inherit;
      outline: 0;
    }
    & input::placeholder { color: #10131a80; }
    & .ask-choices { display: flex; flex-wrap: wrap; gap: 12px; }
    & .ask-choices label { padding: 16px 24px; border: 3px solid #10131a; border-radius: 14px; font-size: 22px; cursor: pointer; transition: background .15s, color .15s; }
    & .ask-choices label:hover { background: #ffffff80; }
    & .ask-choices label:has(:checked) { background: #10131a; color: #fff; }
    & .ask-choices label:has(:focus-visible) { outline: 3px solid #10131a; outline-offset: 4px; }
    & .ask-choices input { position: absolute; opacity: 0; }

    & .ask-foot { position: absolute; left: 0; right: 0; bottom: 34px; display: flex; align-items: center; gap: 18px; width: min(720px, 86vw); margin: auto; font-size: 18px; }
    & button { padding: 15px 28px; border: 0; border-radius: 14px; background: #10131a; color: #fff; font: inherit; font-weight: 700; cursor: pointer; }
    & button.ask-back { padding: 15px 0; background: none; color: inherit; text-decoration: underline; text-underline-offset: 4px; }
    & button.ask-back[hidden] { display: none; }
    & button:focus-visible { outline: 3px solid #10131a; outline-offset: 4px; }
    & .ask-steps { margin-left: auto; }
    &.is-stuck fieldset:not(.is-before, .is-after) { animation: ask-nudge .35s; }
  }

  @keyframes ask-nudge { 30% { transform: translateX(-12px); } 65% { transform: translateX(9px); } }
  @media (prefers-reduced-motion: reduce) { .ask, .ask * { transition-duration: .01s !important; animation: none !important; } }
</style>

<form class="ask" novalidate>
  <fieldset data-bg="#bfe3ff">
    <legend>What should we call you?</legend>
    <input name="name" required placeholder="First name is fine" autocomplete="given-name">
  </fieldset>
  <fieldset data-bg="#ffd66b">
    <legend>What’s wrong with your bike?</legend>
    <div class="ask-choices">
      <label><input type="radio" name="problem" value="flat" required>Flat tyre</label>
      <label><input type="radio" name="problem" value="brakes">Squeaky brakes</label>
      <label><input type="radio" name="problem" value="gears">Gears slip</label>
      <label><input type="radio" name="problem" value="unsure">No idea, it just sounds bad</label>
    </div>
  </fieldset>
  <fieldset data-bg="#ffb3a7">
    <legend>When can you drop it off?</legend>
    <div class="ask-choices">
      <label><input type="radio" name="when" value="today" required>Today</label>
      <label><input type="radio" name="when" value="tomorrow">Tomorrow</label>
      <label><input type="radio" name="when" value="weekend">This weekend</label>
    </div>
  </fieldset>
  <fieldset data-bg="#c9e8b0">
    <legend>Where do we send the repair quote?</legend>
    <input name="email" type="email" required placeholder="you@example.com" autocomplete="email">
  </fieldset>
  <fieldset data-bg="#e2cffa" data-end>
    <legend>Thanks, <span data-name>friend</span>. We’ll have the stand ready.</legend>
  </fieldset>
  <div class="ask-foot">
    <button>Next</button>
    <button type="button" class="ask-back" hidden>Back</button>
    <span class="ask-steps" aria-live="polite"></span>
  </div>
</form>
<script>
  {
    document.querySelectorAll('.ask').forEach((form) => {
      const steps = [...form.querySelectorAll('fieldset')];
      const questions = steps.filter((step) => !('end' in step.dataset));
      const next = form.querySelector('.ask-foot button');
      const back = form.querySelector('.ask-back');
      const status = form.querySelector('.ask-steps');
      let current = 0;

      function go(index) {
        current = index;
        const finished = index === questions.length;
        steps.forEach((step, i) => {
          step.classList.toggle('is-before', i < index);
          step.classList.toggle('is-after', i > index);
          step.inert = i !== index;
        });
        form.style.setProperty('--bg', steps[index].dataset.bg);
        back.hidden = index === 0 || finished;
        next.hidden = finished;
        next.style.display = finished ? 'none' : '';
        next.textContent = index === questions.length - 1 ? 'Send' : 'Next';
        status.textContent = finished ? '' : `Question ${index + 1} of ${questions.length}`;
        steps[index].querySelector('input:checked, input')?.focus({ preventScroll: true });
      }

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!steps[current].querySelector('input').checkValidity()) {
          form.classList.remove('is-stuck');
          void form.offsetWidth; // Restart the nudge.
          form.classList.add('is-stuck');
          return;
        }
        const data = Object.fromEntries(new FormData(form));
        form.querySelector('[data-name]').textContent = data.name.trim();
        if (current === questions.length - 1) form.dispatchEvent(new CustomEvent('complete', { detail: data }));
        go(current + 1);
      });

      // Picking a choice with the mouse moves on straight away.
      form.addEventListener('click', (e) => {
        if (e.target.type === 'radio' && e.detail > 0) setTimeout(() => form.requestSubmit(), 260);
      });
      form.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowUp' && e.target.type !== 'radio' && current > 0 && current < questions.length) go(current - 1);
      });
      back.addEventListener('click', () => go(current - 1));
      go(0);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/forms/one-question/), see [more forms](../README.md) or [everything in the collection](../../README.md)
