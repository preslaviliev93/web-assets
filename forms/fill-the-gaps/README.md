# Fill in the gaps

A sign-up written as one friendly sentence, with fields that grow to fit the words.

![Fill in the gaps preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Young Serif, Figtree.

**Make it yours:** Give every gap a `name` and an `aria-label`. Text inputs resize to their content automatically.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Young+Serif&amp;family=Figtree:wght@400;600&amp;display=swap">

<style>
  .gaps {
    width: min(780px, 90vw);
    color: #1d2b53;

    & p { margin: 0 0 40px; font: 400 46px/1.62 "Young Serif", Georgia, serif; }
    & input, & select { max-width: 100%; box-sizing: border-box; height: 1.35em; padding: 0 .25em; border: 0; border-bottom: 4px solid #1d2b53; border-radius: 0; background: #fff0b0; color: #c22a4b; font: inherit; line-height: 1.2; vertical-align: baseline; }
    & input { width: calc(var(--w, 4) * 1ch); min-width: 3ch; }
    & select { appearance: none; padding-right: .9em; background: linear-gradient(45deg, #0000 50%, #1d2b53 50%) calc(100% - 19px) 55% / 9px 9px no-repeat, linear-gradient(-45deg, #0000 50%, #1d2b53 50%) calc(100% - 10px) 55% / 9px 9px no-repeat, #fff0b0; cursor: pointer; }
    & option { font: 18px Figtree, sans-serif; color: #1d2b53; }
    & input::placeholder { color: #8d7a33; }
    & input:focus, & select:focus { outline: 0; background-color: #fff; box-shadow: 0 4px 0 #c22a4b; border-color: #c22a4b; }
    &.is-tried :invalid { border-color: #c22a4b; border-bottom-style: dashed; }
    & div { display: flex; align-items: center; gap: 22px; }
    & button { height: 60px; padding: 0 32px; border: 0; border-radius: 99px; background: #1d2b53; color: #fff; font: inherit; font-size: 20px; font-weight: 600; cursor: pointer; }
    & button:hover { background: #2c4080; }
    & button:focus-visible { outline: 3px solid #c22a4b; outline-offset: 3px; }
    & output { font-size: 19px; }
    @media (max-width: 640px) { & p { font-size: 29px; } }
  }
</style>

<form class="gaps" novalidate>
  <p>Hi, I’m <input name="name" aria-label="Your name" placeholder="name" autocomplete="given-name" required>. I play
    <select name="instrument" aria-label="Instrument"><option>the bass</option><option>the drums</option><option>the trumpet</option><option>anything</option></select>
    and I’m free on <select name="day" aria-label="Day"><option>Mondays</option><option>Thursdays</option><option selected>Sundays</option></select>.
    Write to me at <input name="email" type="email" aria-label="Your email" placeholder="email" autocomplete="email" required>.</p>
  <div><button>Join the band</button><output role="status"></output></div>
</form>
<script>
  {
    document.querySelectorAll('.gaps').forEach((form) => {
      const output = form.querySelector('output');
      // Measure the text with a canvas, so the field is as wide as its words.
      const pen = document.createElement('canvas').getContext('2d');
      function fit(field) {
        const css = getComputedStyle(field), size = parseFloat(css.fontSize);
        pen.font = `${css.fontSize} ${css.fontFamily}`;
        const text = field.matches('select') ? field.selectedOptions[0].text : field.value || field.placeholder;
        field.style.width = `${pen.measureText(text).width + size * (field.matches('select') ? 1.25 : 0.65)}px`;
      }
      const fields = form.querySelectorAll('input, select');
      const fitAll = () => fields.forEach(fit);

      form.addEventListener('input', (e) => { fit(e.target); output.textContent = ''; });
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        form.classList.add('is-tried');
        const wrong = form.querySelector('input:invalid');
        wrong?.focus();
        output.textContent = !wrong ? `See you soon, ${form.elements.name.value}!` : wrong.type === 'email' ? 'That email needs another look.' : 'What should we call you?';
      });
      document.fonts.ready.then(fitAll);
      addEventListener('resize', fitAll);
      fitAll();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/forms/fill-the-gaps/), see [more forms](../README.md) or [everything in the collection](../../README.md)
