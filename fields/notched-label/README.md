# Notched label inputs

Labels slide up into the border when you type. Validation messages included, no JavaScript.

![Notched label inputs preview](preview.webp)

**Uses:** HTML and CSS only, no libraries and no build step.

**Make it yours:** CSS only. Keep `placeholder=" "` on the input, because the label position depends on it.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .notch {
    --line: #8b9a94;
    --focus: #00664a;
    --error: #b3261e;
    position: relative;
    display: block;
    color: #17211d;

    & input {
      box-sizing: border-box;
      width: 100%;
      height: 62px;
      padding: 0 20px;
      border: 1.5px solid var(--line);
      border-radius: 10px;
      background: #fff;
      color: inherit;
      font: inherit;
      font-size: 18px;
      outline: 0;
      transition: border-color .15s, box-shadow .15s;
    }
    & .notch-label {
      position: absolute;
      left: 13px;
      top: 20px;
      padding: 0 7px;
      background: #fff;
      color: #5c6b65;
      font-size: 18px;
      line-height: 22px;
      pointer-events: none;
      transform-origin: 0 50%;
      transition: transform .18s cubic-bezier(.3, 0, .2, 1), color .15s;
    }
    & .notch-hint { display: block; min-height: 20px; padding: 5px 21px 0; font-size: 14px; color: #5c6b65; }
    & .notch-error { display: none; }

    & input:focus + .notch-label,
    & input:not(:placeholder-shown) + .notch-label { transform: translateY(-31px) scale(.8); }

    & input:hover { border-color: #17211d; }
    & input:focus { border-color: var(--focus); box-shadow: inset 0 0 0 1px var(--focus); }
    & input:focus + .notch-label { color: var(--focus); }

    & input:user-invalid { border-color: var(--error); box-shadow: inset 0 0 0 1px var(--error); }
    & input:user-invalid + .notch-label { color: var(--error); }
    & input:user-invalid ~ .notch-hint { color: var(--error); }
    & input:user-invalid ~ .notch-hint .notch-help { display: none; }
    & input:user-invalid ~ .notch-hint .notch-error { display: inline; }
  }

  @media (prefers-reduced-motion: reduce) { .notch .notch-label { transition: none; } }
</style>

<form class="demo-col">
  <label class="notch">
    <input name="name" placeholder=" " required autocomplete="name">
    <span class="notch-label">Full name</span>
    <span class="notch-hint"><span class="notch-help">As written on your ID</span><span class="notch-error">Enter your name</span></span>
  </label>
  <label class="notch">
    <input name="email" type="email" placeholder=" " required autocomplete="email">
    <span class="notch-label">Email</span>
    <span class="notch-hint"><span class="notch-help">We send the receipt here</span><span class="notch-error">Enter an address like ana@mail.com</span></span>
  </label>
  <label class="notch">
    <input name="phone" type="tel" placeholder=" " pattern="[0-9 +]{7,}" autocomplete="tel">
    <span class="notch-label">Phone</span>
    <span class="notch-hint"><span class="notch-help">Optional</span><span class="notch-error">Use at least 7 digits</span></span>
  </label>
</form>
```

[Try it live](https://preslaviliev93.github.io/web-assets/fields/notched-label/), see [more fields](../README.md) or [everything in the collection](../../README.md)
