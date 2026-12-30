# Open door

The door swings open on hover and warm light falls onto the step. CSS only.

![Open door preview](preview.webp)

**Uses:** HTML and CSS only, no libraries and no build step.

**Make it yours:** Use it for sign-in or enter links. Change `--wall`, `--door` and `--light`.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .door {
    --wall: #c8553d;
    --door: #2f6f5e;
    --light: #ffe3a1;
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 26px;
    height: 148px;
    padding: 0 46px 0 34px;
    border-radius: 12px 12px 0 0;
    background: repeating-linear-gradient(#0000 0 20px, #00000024 20px 22px), var(--wall);
    border-bottom: 10px solid #8d9aa8;
    color: #fff;
    font-size: 32px;
    text-decoration: none;

    & .door-frame { position: relative; align-self: end; width: 78px; height: 126px; border: 7px solid #f3e9dc; border-bottom: 0; box-sizing: border-box; background: linear-gradient(var(--light), #ffc766); perspective: 420px; }
    & .door-leaf { position: absolute; inset: 0; background: linear-gradient(#0000 0 0), var(--door); transform-origin: 0 50%; transition: transform .6s cubic-bezier(.3, 1.1, .4, 1); box-shadow: inset 0 0 0 5px #0002; }
    & .door-leaf::before { content: ""; position: absolute; inset: 12px 12px auto; height: 32px; border-radius: 16px 16px 0 0; background: var(--light); opacity: .85; }
    & .door-leaf::after { content: ""; position: absolute; right: 8px; top: 62px; width: 9px; height: 9px; border-radius: 50%; background: #ffcf5c; }
    & .door-glow { position: absolute; left: 34px; top: 100%; width: 120px; height: 46px; background: linear-gradient(var(--light), #0000); clip-path: polygon(8% 0, 62% 0, 100% 100%, 0 100%); opacity: 0; transition: opacity .4s; }
    & small { display: block; margin-top: 3px; font-size: 18px; opacity: .9; }

    &:hover .door-leaf, &:focus-visible .door-leaf { transform: rotateY(-104deg); }
    &:hover .door-glow, &:focus-visible .door-glow { opacity: .8; }
    &:focus-visible { outline: 3px solid var(--light); outline-offset: 6px; }
  }
  @media (prefers-reduced-motion: reduce) { .door .door-leaf { transition-duration: .01s; } }
</style>

<a class="door" href="#inside">
  <span class="door-frame"><span class="door-leaf"></span></span>
  <span>Come in<small>We’re open until ten</small></span>
  <span class="door-glow"></span>
</a>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/open-door/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
