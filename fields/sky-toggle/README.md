# Day and night toggle

A theme switch where the sun rolls into a cratered moon and the clouds give way to stars. No JavaScript.

![Day and night toggle preview](preview.webp)

**Uses:** HTML and CSS only, no libraries and no build step.

**Make it yours:** It is a checkbox. Use `:root:has(.sky input:checked)` to switch your page theme with CSS alone.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  /* Everything is sized in em, so font-size scales the whole switch. */
  .sky {
    position: relative;
    display: block;
    width: 2.3em;
    height: 1em;
    font-size: 40px;
    border-radius: 1em;
    overflow: hidden;
    background: #4aa8e8;
    box-shadow: inset 0 .05em .08em #0005, 0 .02em 0 #fff6;
    cursor: pointer;
    transition: background .6s;

    & input { position: absolute; opacity: 0; }
    &:has(:focus-visible) { outline: 4px solid #f08a24; outline-offset: 5px; }

    & .sky-orb {
      position: absolute;
      top: .12em;
      left: .12em;
      width: .76em;
      height: .76em;
      border-radius: 50%;
      background: #ffc928;
      box-shadow: 0 0 0 .16em #fff3, 0 0 0 .36em #fff2, 0 0 0 .6em #fff1, inset -.04em -.05em .06em #d9770066;
      transition: transform .6s cubic-bezier(.5, -.1, .3, 1.2), background .6s, box-shadow .6s;
    }
    & .sky-orb::before {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: 50%;
      opacity: 0;
      background:
        radial-gradient(circle at 30% 36%, #a7afc0 0 13%, #0000 14%),
        radial-gradient(circle at 66% 28%, #a7afc0 0 8%, #0000 9%),
        radial-gradient(circle at 60% 68%, #a7afc0 0 17%, #0000 18%);
      transition: opacity .4s;
    }
    & .sky-cloud {
      position: absolute;
      right: .1em;
      bottom: -.26em;
      width: .5em;
      height: .5em;
      border-radius: 50%;
      background: #fff;
      box-shadow: -.42em .1em #fff, -.8em .22em #fff, .2em -.24em #fff, -.24em -.02em 0 .04em #d5ecfb, .1em -.42em 0 .02em #d5ecfb;
      transition: transform .6s;
    }
    & .sky-stars {
      position: absolute;
      left: .3em;
      top: .2em;
      width: .035em;
      height: .035em;
      border-radius: 50%;
      background: #fff;
      box-shadow: .3em .12em #fff, .62em -.02em 0 .01em #fff, .14em .42em 0 .008em #fff, .48em .5em #fff, .8em .34em #fff, .86em .1em #fff, .34em .3em 0 .012em #fff;
      transform: translateY(-1em);
      transition: transform .6s;
    }

    &:has(:checked) {
      background: #27325c;
      & .sky-orb { transform: translateX(1.3em) rotate(200deg); background: #d6dbe6; box-shadow: 0 0 0 .16em #fff1, 0 0 0 .36em #ffffff0d, 0 0 0 .6em #ffffff08, inset .04em .05em .06em #59607a66; }
      & .sky-orb::before { opacity: 1; }
      & .sky-cloud { transform: translateY(1.1em); }
      & .sky-stars { transform: none; }
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .sky, .sky * { transition-duration: .01s !important; }
  }
</style>

<label class="sky">
  <input type="checkbox" role="switch" aria-label="Dark mode">
  <span class="sky-stars"></span>
  <span class="sky-cloud"></span>
  <span class="sky-orb"></span>
</label>
```

[Try it live](https://preslaviliev93.github.io/web-assets/fields/sky-toggle/), see [more fields](../README.md) or [everything in the collection](../../README.md)
