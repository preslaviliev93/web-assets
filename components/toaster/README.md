# Toast notifications from a toaster

Notifications that pop out of an actual toaster, stack up, and slide away on their own.

![Toast notifications from a toaster preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Call `toaster.pop('Text', 'butter')` from anywhere. The tones are `butter`, `jam` and `burnt`.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .toaster {
    position: relative;
    width: 360px;
    height: 420px;

    & ol { position: absolute; left: 0; right: 0; bottom: 146px; height: 270px; margin: 0; padding: 0; list-style: none; }
    & li {
      position: absolute;
      left: 40px;
      right: 40px;
      bottom: 0;
      display: flex;
      align-items: center;
      gap: 12px;
      box-sizing: border-box;
      min-height: 68px;
      padding: 12px 12px 12px 20px;
      border: 6px solid #a8642a;
      border-radius: 24px 24px 12px 12px;
      background: #f3c98b;
      color: #3d1f0a;
      font-size: 17px;
      font-weight: 700;
      transform: translateY(calc(var(--i) * -76px));
      transition: transform .45s cubic-bezier(.3, 1.5, .5, 1), opacity .3s;
      animation: toaster-pop .6s cubic-bezier(.2, 1.3, .4, 1);
    }
    & li[data-tone="jam"] { background: #e85a6b; border-color: #a8642a; color: #360610; }
    & li[data-tone="burnt"] { background: #4d3222; border-color: #2a1a10; color: #ffe9cf; }
    & li.is-gone { opacity: 0; transform: translate(130%, calc(var(--i) * -76px)) rotate(14deg); }
    & li button { flex: none; width: 34px; height: 34px; margin-left: auto; border: 0; border-radius: 50%; background: #00000018; color: inherit; font: 700 19px/1 sans-serif; cursor: pointer; }
    & li button:hover { background: #0003; }

    & .toaster-body { position: absolute; left: 0; right: 0; bottom: 0; height: 160px; border-radius: 42px 42px 22px 22px; background: linear-gradient(#ff7d6b, #ee5a48); box-shadow: inset 0 9px 0 #ffffff40, inset 0 -14px 0 #0000001c, 0 20px 22px -14px #29585c; }
    & .toaster-slot { position: absolute; left: 34px; right: 34px; top: 12px; height: 13px; border-radius: 9px; background: #5e160d; }
    & .toaster-lever { position: absolute; right: -15px; top: 48px; width: 26px; height: 17px; border-radius: 7px; background: #33292a; transition: top .16s; }
    &.is-down .toaster-lever { top: 104px; }
    & .toaster-buttons { position: absolute; left: 0; right: 0; bottom: 34px; display: flex; justify-content: center; gap: 10px; }
    & .toaster-buttons button { padding: 13px 18px; border: 0; border-radius: 12px; background: #fff; color: #5e160d; font: 700 16px/1 sans-serif; font-family: inherit; cursor: pointer; }
    & .toaster-buttons button:hover { background: #fff1dc; }
    & button:focus-visible { outline: 3px solid #33292a; outline-offset: 2px; }
  }
  @keyframes toaster-pop {
    from { transform: translateY(84px); }
    45% { transform: translateY(-46px) rotate(-3deg); }
    to { transform: translateY(0); }
  }
  @media (prefers-reduced-motion: reduce) { .toaster li { animation: none; transition: opacity .2s; } }
</style>

<div class="toaster">
  <ol role="status" aria-live="polite"></ol>
  <div class="toaster-body">
    <div class="toaster-slot"></div>
    <div class="toaster-lever"></div>
    <div class="toaster-buttons">
      <button data-say="Changes saved" data-tone="butter">Saved</button>
      <button data-say="Ana sent you a file" data-tone="jam">Message</button>
      <button data-say="Upload failed. Try again." data-tone="burnt">Error</button>
    </div>
  </div>
</div>
<script>
  {
    document.querySelectorAll('.toaster').forEach((toaster) => {
      const list = toaster.querySelector('ol');
      const keep = 3, stay = 4500;

      function restack() {
        [...list.children].filter((t) => !t.classList.contains('is-gone')).reverse().forEach((toast, i) => {
          toast.style.setProperty('--i', i);
          if (i >= keep) remove(toast);
        });
      }
      function remove(toast) {
        if (toast.classList.contains('is-gone')) return;
        toast.classList.add('is-gone');
        setTimeout(() => toast.remove(), 450);
        restack();
      }

      toaster.pop = (text, tone = 'butter') => {
        toaster.classList.add('is-down');
        setTimeout(() => {
          toaster.classList.remove('is-down');
          const toast = document.createElement('li');
          const close = document.createElement('button');
          toast.dataset.tone = tone;
          toast.append(text, close);
          close.textContent = '×';
          close.setAttribute('aria-label', 'Dismiss');
          close.addEventListener('click', () => remove(toast));
          list.append(toast);
          restack();

          // Hovering pauses the countdown.
          let timer = setTimeout(() => remove(toast), stay);
          toast.addEventListener('pointerenter', () => clearTimeout(timer));
          toast.addEventListener('pointerleave', () => { timer = setTimeout(() => remove(toast), stay / 2); });
        }, 170);
      };

      toaster.querySelector('.toaster-buttons').addEventListener('click', ({ target }) => {
        if (target.dataset.say) toaster.pop(target.dataset.say, target.dataset.tone);
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/components/toaster/), see [more components](../README.md) or [everything in the collection](../../README.md)
