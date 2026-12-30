# Worry shredder

Write down what is bothering you, press one button and watch it go through the shredder. Nothing is ever sent.

![Worry shredder preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Gaegu, Lilita One.

**Make it yours:** The text never leaves the page. Listen for the `shredded` event if you want to say something kind afterwards.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gaegu:wght@700&amp;family=Lilita+One&amp;display=swap">

<style>
  .shred {
    position: relative;
    width: 330px;
    height: 410px;
    font: 700 25px/1.25 Gaegu, "Comic Sans MS", cursive;
    color: #20305f;

    & .shred-in, & .shred-out { position: absolute; left: 35px; width: 260px; overflow: hidden; } & .shred-in { top: 0; height: 178px; } & .shred-out { top: 262px; height: 150px; }
    & textarea, & .shred-strip div { box-sizing: border-box; width: 260px; height: 170px; padding: 16px 18px; border: 0; border-radius: 0; background: repeating-linear-gradient(#0000 0 30px, #b9d6f5 30px 32px) 0 14px, #fff; color: inherit; font: inherit; line-height: 32px; white-space: pre-wrap; overflow-wrap: anywhere; } & textarea { position: absolute; top: 8px; resize: none; outline-offset: -4px; } & textarea:focus-visible { outline: 3px solid #20305f; }
    & .shred-strip { position: absolute; top: 0; width: 13px; height: 170px; overflow: hidden; } & .shred-strip div { position: absolute; top: 0; }
    & button { position: absolute; left: 0; top: 176px; width: 330px; height: 92px; border: 0; border-radius: 18px; background: #ee4266; color: #fff; font: 400 29px/1 "Lilita One", "Arial Black", sans-serif; cursor: pointer; box-shadow: inset 0 -13px 0 #c22b4c; } & button::before { content: ""; position: absolute; left: 26px; right: 26px; top: 0; height: 9px; border-radius: 0 0 8px 8px; background: #20305f; } & button:hover:enabled { background: #ff5577; } & button:focus-visible { outline: 3px solid #20305f; outline-offset: 4px; } & button:disabled { cursor: progress; } &.is-on button { animation: shred-buzz .09s infinite alternate; }
  }
  @keyframes shred-buzz { from { transform: translate(-1.500px, 0); } to { transform: translate(1.500px, 1px); } }
  @media (prefers-reduced-motion: reduce) { .shred button { animation: none !important; } }
</style>

<form class="shred"><div class="shred-in"><textarea aria-label="Your worry" maxlength="110">I said "you too" when the waiter told me to enjoy my meal. In 2014.</textarea></div><div class="shred-out" aria-hidden="true"></div><button>Shred it</button></form>
<script>
  {
    document.querySelectorAll('.shred').forEach((form) => {
      const paper = form.querySelector('textarea'), out = form.querySelector('.shred-out'), button = form.querySelector('button'), count = 20, wide = 13, time = 1900, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const kind = ['Gone. Breathe out', 'It is confetti now', 'Nobody remembers', 'All done'];
      let turn = 0;

      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (!paper.value.trim()) { paper.focus(); return; }
        button.disabled = true;
        button.textContent = 'Brrrrrr';
        form.classList.add('is-on');
        if (!calm) {
          // Every strip is a thin window onto its own copy of the page.
          const strips = Array.from({ length: count }, (_, i) => {
            const strip = document.createElement('div'), copy = document.createElement('div');
            strip.className = 'shred-strip';
            strip.style.left = `${i * wide}px`;
            copy.style.left = `${-i * wide}px`;
            copy.textContent = paper.value;
            strip.append(copy);
            out.append(strip);
            strip.animate([{ transform: 'translateY(-170px)' }, { transform: 'translateY(-14px)' }], { duration: time, fill: 'both' });
            return strip;
          });
          await paper.animate([{ transform: 'none' }, { transform: 'translateY(172px)' }], { duration: time, fill: 'forwards' }).finished;
          await Promise.all(strips.map((strip, i) => strip.animate([{ transform: 'translateY(-14px)' }, { transform: `translate(${(i % 5 - 2) * 13}px, 190px) rotate(${(i % 7 - 3) * 11}deg)` }], { duration: 480 + i * 37 % 330, delay: i * 53 % 260, easing: 'cubic-bezier(.5, 0, 1, .6)', fill: 'both' }).finished));
          out.replaceChildren();
        }
        form.classList.remove('is-on');
        form.dispatchEvent(new CustomEvent('shredded', { bubbles: true }));
        paper.value = '';
        paper.placeholder = 'Anything else?';
        button.textContent = kind[turn++ % kind.length];
        paper.getAnimations().forEach((a) => a.cancel());
        if (!calm) paper.animate([{ transform: 'translateY(-180px)' }, { transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.2, .9, .3, 1)' });
        button.disabled = false;
        setTimeout(() => { if (!button.disabled) button.textContent = 'Shred it'; }, 1900);
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/forms/worry-shredder/), see [more forms](../README.md) or [everything in the collection](../../README.md)
