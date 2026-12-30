# Nine small loaders

Loading indicators that each tell a tiny story: a kettle, a snail, a bouncing ball, a bookworm and more. CSS only.

![Nine small loaders preview](preview.webp)

**Uses:** HTML and CSS only, no libraries and no build step.

**Make it yours:** Copy only the loader you need. Each one is a single class name and scales with `font-size`.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  /* Sizes are in em, so set font-size to scale a loader. */

  /* 1. Ball that squashes when it lands */
  .load-ball { position: relative; width: .5em; height: 1em; }
  .load-ball::before { content: ""; position: absolute; left: 0; bottom: 0; width: .5em; height: .5em; border-radius: 50%; background: #d6322b; transform-origin: 50% 100%; animation: load-ball .48s cubic-bezier(.2, .6, .4, 1) infinite alternate; }
  .load-ball::after { content: ""; position: absolute; left: 0; bottom: -.08em; width: .5em; height: .07em; border-radius: 50%; background: #0003; animation: load-shadow .48s cubic-bezier(.2, .6, .4, 1) infinite alternate; }
  @keyframes load-ball { from { transform: scale(1.3, .68); } 18% { transform: none; } to { transform: translateY(-.55em); } }
  @keyframes load-shadow { from { transform: scale(1.250); } to { transform: scale(.5); opacity: .5; } }

  /* 2. Lighthouse beam */
  .load-lighthouse { position: relative; width: 1.4em; height: 1em; overflow: hidden; background: linear-gradient(#fff 0 0) 50% 100% / .22em .6em no-repeat, linear-gradient(#ff6b5c 0 0) 50% 100% / .22em .75em no-repeat; }
  .load-lighthouse::before { content: ""; position: absolute; left: 50%; top: .17em; width: 1.6em; height: .34em; margin-top: -.09em; background: linear-gradient(90deg, #ffe27a, #ffe27a00 45%); clip-path: polygon(0 38%, 100% 0, 100% 100%, 0 62%); transform-origin: 0 50%; animation: load-beam 2s ease-in-out infinite alternate; }
  .load-lighthouse::after { content: ""; position: absolute; left: 50%; top: .06em; width: .2em; height: .2em; margin-left: -.1em; border-radius: 50%; background: #ffe27a; }
  @keyframes load-beam { from { transform: rotate(0deg) scaleX(1); } 50% { transform: scaleX(.05); } to { transform: scaleX(-1); } }

  /* 3. Heartbeat line */
  .load-pulse { width: 1.5em; height: .7em; background: #b3123f; animation: load-pulse 1.4s linear infinite; clip-path: polygon(0 46%, 30% 46%, 38% 20%, 48% 92%, 58% 4%, 67% 60%, 72% 46%, 100% 46%, 100% 56%, 75% 56%, 66% 84%, 58% 34%, 47% 100%, 38% 48%, 34% 56%, 0 56%); mask: linear-gradient(90deg, #0002 0 40%, #000 50%, #0002 60%) 0 0 / 300% 100%; }
  @keyframes load-pulse { from { mask-position: 100% 0; } to { mask-position: 0 0; } }

  /* 4. Pendulum */
  .load-swing { display: flex; padding-top: .1em; border-top: .06em solid #fff2dc; }
  .load-swing i { width: .24em; height: .74em; margin-top: -.1em; background: radial-gradient(circle at 50% calc(100% - .12em), #fff2dc .115em, #0000 .125em), linear-gradient(#fff2dc 0 0) 50% 0 / .02em calc(100% - .2em) no-repeat; transform-origin: 50% 0; }
  .load-swing i:first-child { animation: load-left 1s infinite; }
  .load-swing i:last-child { animation: load-right 1s infinite; }
  @keyframes load-left { 0%, 50%, 100% { transform: none; animation-timing-function: cubic-bezier(.2, .6, .5, 1); } 25% { transform: rotate(38deg); animation-timing-function: cubic-bezier(.5, 0, .8, .4); } }
  @keyframes load-right { 0%, 50%, 100% { transform: none; animation-timing-function: cubic-bezier(.2, .6, .5, 1); } 75% { transform: rotate(-38deg); animation-timing-function: cubic-bezier(.5, 0, .8, .4); } }

  /* 5. Growing sprout */
  .load-sprout { position: relative; width: .8em; height: 1em; border-bottom: .09em solid #8a5a36; overflow: hidden; }
  .load-sprout::before { content: ""; position: absolute; left: 50%; bottom: 0; width: .07em; height: .62em; margin-left: -.035em; background: #2f8f4e; transform-origin: 50% 100%; animation: load-stem 2.4s ease-in-out infinite; }
  .load-sprout i { position: absolute; left: 50%; bottom: .52em; width: .34em; height: .26em; border-radius: 0 100% 0 100%; background: #46b567; transform-origin: 0 100%; animation: load-leaf 2.4s ease-in-out infinite; }
  .load-sprout i + i { border-radius: 100% 0 100% 0; left: auto; right: 50%; transform-origin: 100% 100%; }
  @keyframes load-stem { 0%, 100% { transform: scaleY(0); } 40%, 80% { transform: none; } }
  @keyframes load-leaf { 0%, 30%, 100% { transform: scale(0); } 55%, 80% { transform: none; } }

  /* 6. Moon phases */
  .load-moon { width: .8em; height: .8em; border-radius: 50%; overflow: hidden; background: #6b4596; }
  .load-moon::before { content: ""; display: block; width: 300%; height: 100%; background: radial-gradient(circle at 50% 50%, #ffeeb5 .4em, #0000 .41em) 0 0 / 33.330% 100% no-repeat; animation: load-moon 2.6s linear infinite; }
  @keyframes load-moon { from { transform: translateX(-33.330%); } to { transform: translateX(33.330%); } }

  /* 7. Paper boat on waves */
  .load-boat { position: relative; width: 1.4em; height: .9em; overflow: hidden; }
  .load-boat::before { content: ""; position: absolute; left: .4em; bottom: .16em; width: .6em; height: .5em; background: #fff; clip-path: polygon(0 58%, 30% 58%, 50% 0, 70% 58%, 100% 58%, 80% 100%, 20% 100%); animation: load-bob 1.2s ease-in-out infinite alternate; }
  .load-boat::after { content: ""; position: absolute; inset: auto 0 0; height: .24em; background: radial-gradient(circle at 50% 0, #0000 .1em, #1b6fb5 .105em) 0 0 / .28em 100%; animation: load-sea .8s linear infinite; }
  @keyframes load-bob { from { transform: rotate(-9deg); } to { transform: translateY(-.05em) rotate(9deg); } }
  @keyframes load-sea { to { background-position: .28em 0; } }

  /* 8. Page turning */
  .load-book { position: relative; width: 1.1em; height: .7em; background: linear-gradient(90deg, #fff 48.5%, #c9ded4 50%, #fff 51.5%); border-radius: .04em; perspective: 3em; box-shadow: 0 .06em 0 #1c5f46; }
  .load-book i { position: absolute; left: 50%; top: 0; width: 50%; height: 100%; background: #fff; border-left: .015em solid #c9ded4; transform-origin: 0 50%; animation: load-page 1.5s cubic-bezier(.5, 0, .3, 1) infinite; }
  .load-book i + i { animation-delay: .5s; }
  .load-book i + i + i { animation-delay: 1s; }
  @keyframes load-page { from { transform: none; background: #fff; } 50% { background: #dcebe4; } to { transform: rotateY(-180deg); background: #fff; } }

  /* 9. Cat tail */
  .load-cat { position: relative; width: .74em; height: .66em; margin-right: .2em; border-radius: 50% 50% 18% 18%; background: #2e2622; }
  .load-cat::before { content: ""; position: absolute; left: .14em; top: -.25em; width: .46em; height: .4em; background: #2e2622; clip-path: polygon(0 0, 28% 26%, 72% 26%, 100% 0, 100% 70%, 74% 100%, 26% 100%, 0 70%); }
  .load-cat::after { content: ""; position: absolute; left: 90%; bottom: .02em; width: .34em; height: .5em; border: .1em solid #2e2622; border-width: 0 .1em .1em 0; border-radius: 0 0 .3em 0; transform-origin: 0 100%; animation: load-tail .9s ease-in-out infinite alternate; }
  @keyframes load-tail { from { transform: rotate(-8deg); } to { transform: rotate(24deg) scaleX(.8); } }

  @media (prefers-reduced-motion: reduce) {
    [class^="load-"], [class^="load-"]::before, [class^="load-"]::after, [class^="load-"] i { animation-duration: 6s !important; }
  }
</style>

<div class="demo-grid">
  <div><div class="load-ball" role="status" aria-label="Loading"></div></div>
  <div><div class="load-lighthouse" role="status" aria-label="Loading"></div></div>
  <div><div class="load-pulse" role="status" aria-label="Loading"></div></div>
  <div><div class="load-swing" role="status" aria-label="Loading"><i></i><i></i><i></i><i></i><i></i></div></div>
  <div><div class="load-sprout" role="status" aria-label="Loading"><i></i><i></i></div></div>
  <div><div class="load-moon" role="status" aria-label="Loading"></div></div>
  <div><div class="load-boat" role="status" aria-label="Loading"></div></div>
  <div><div class="load-book" role="status" aria-label="Loading"><i></i><i></i><i></i></div></div>
  <div><div class="load-cat" role="status" aria-label="Loading"></div></div>
</div>
```

[Try it live](https://preslaviliev93.github.io/web-assets/components/loaders/), see [more components](../README.md) or [everything in the collection](../../README.md)
