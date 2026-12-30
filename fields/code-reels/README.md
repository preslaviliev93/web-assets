# One-time code reels

A six-digit code input where every digit rolls into place like a combination lock.

![One-time code reels preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** It is one real input, so paste and SMS autofill work. The demo code is 246810. Replace the check in `verify()` with your server call.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .code {
    --ink: #2c1a5e;
    --size: 78px;
    position: relative;
    color: var(--ink);
    text-align: center;

    & label { display: block; margin-bottom: 18px; font-size: 21px; font-weight: 650; }
    & .code-reels { display: flex; gap: 8px; justify-content: center; }
    & .code-reel {
      width: calc(var(--size) * .8);
      height: var(--size);
      border-radius: 12px;
      overflow: hidden;
      background: linear-gradient(#b9aee3, #fff 32% 68%, #b9aee3);
      box-shadow: inset 0 0 0 2px #2c1a5e2e;
      transition: box-shadow .2s, translate .2s;
    }
    & .code-reel:nth-child(3) { margin-right: 18px; }
    & .code-reel.is-active { box-shadow: inset 0 0 0 3px var(--ink), 0 8px 16px -8px var(--ink); translate: 0 -3px; }
    & .code-strip {
      display: block;
      font-size: calc(var(--size) * .56);
      font-weight: 700;
      line-height: var(--size);
      font-variant-numeric: tabular-nums;
      transform: translateY(calc(var(--digit, 0) * var(--size) * -1));
      transition: transform .5s cubic-bezier(.25, 1.35, .45, 1);
    }
    & .code-strip b { display: block; height: var(--size); font-weight: inherit; }

    /* The real input lies invisibly over the reels. */
    & input {
      position: absolute;
      left: 0;
      bottom: 40px;
      width: 100%;
      height: var(--size);
      border: 0;
      opacity: 0;
      font-size: 16px;
      cursor: pointer;
    }
    & output { display: block; height: 22px; margin-top: 18px; font-size: 16px; }

    &.is-wrong .code-reels { animation: code-shake .4s; }
    &.is-wrong { --ink: #b01a3c; }
    &.is-right { --ink: #0f6b4b; }
  }

  @keyframes code-shake {
    20%, 60% { transform: translateX(-9px); }
    40%, 80% { transform: translateX(9px); }
  }

  @media (max-width: 520px) { .code { --size: 58px; } }
  @media (prefers-reduced-motion: reduce) {
    .code .code-strip { transition: none; }
    .code.is-wrong .code-reels { animation: none; }
  }
</style>

<div class="code">
  <label for="code-input">Enter the code we texted you</label>
  <div class="code-reels" aria-hidden="true"></div>
  <input id="code-input" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}">
  <output for="code-input">Try 246810</output>
</div>
<script>
  {
    document.querySelectorAll('.code').forEach((field) => {
      const input = field.querySelector('input');
      const output = field.querySelector('output');
      const reels = field.querySelector('.code-reels');
      const strip = ['&nbsp;', ...'0123456789'].map((d) => `<b>${d}</b>`).join('');
      reels.innerHTML = `<div class="code-reel"><span class="code-strip">${strip}</span></div>`.repeat(input.maxLength);

      const verify = async (code) => code === '246810';

      function render() {
        [...reels.children].forEach((reel, i) => {
          const digit = input.value[i];
          reel.firstChild.style.setProperty('--digit', digit === undefined ? 0 : Number(digit) + 1);
          reel.classList.toggle('is-active', document.activeElement === input && i === Math.min(input.value.length, input.maxLength - 1));
        });
      }

      input.addEventListener('input', async () => {
        input.value = input.value.replace(/\D/g, '');
        field.classList.remove('is-wrong', 'is-right');
        output.textContent = '';
        render();
        if (input.value.length < input.maxLength) return;
        const right = await verify(input.value);
        field.classList.add(right ? 'is-right' : 'is-wrong');
        output.textContent = right ? 'That’s it. You’re signed in.' : 'That code doesn’t match. Check the text and try again.';
      });

      // Keep the caret at the end so the reels always fill left to right.
      ['focus', 'click', 'keyup'].forEach((type) => input.addEventListener(type, () => {
        input.setSelectionRange(input.value.length, input.value.length);
        render();
      }));
      input.addEventListener('blur', render);
      render();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/fields/code-reels/), see [more fields](../README.md) or [everything in the collection](../../README.md)
