# Desk bell

A reception bell that rings, shakes and gets less patient the more you hit it.

![Desk bell preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: DM Serif Display.

**Make it yours:** Edit the replies in the `replies` list. Set `data-sound="off"` to keep the bell silent.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&amp;display=swap">

<style>
  .bell {
    position: relative;
    display: grid;
    justify-items: center;
    width: 320px;
    padding: 0;
    border: 0;
    background: none;
    color: #ffe9c7;
    font: 25px/1.2 "DM Serif Display", Georgia, serif;
    cursor: pointer;

    & svg { width: 260px; margin-top: 46px; overflow: visible; }
    & .bell-pin { transition: transform .12s; }
    &:active .bell-pin, &.is-down .bell-pin { transform: translateY(11px); }
    & .bell-dome { transform-origin: 130px 150px; }
    &.is-ringing .bell-dome { animation: bell-shake .09s 7 alternate; }
    & .bell-wave { fill: none; stroke: #ffd36b; stroke-width: 6; stroke-linecap: round; opacity: 0; transform-origin: 130px 110px; }
    &.is-ringing .bell-wave { animation: bell-wave .6s; }
    &.is-ringing .bell-wave + .bell-wave { animation-delay: .12s; }
    & .bell-say { min-height: 1.2em; }
    &:focus-visible { outline: 3px solid #ffd36b; outline-offset: 14px; border-radius: 12px; }
  }
  @keyframes bell-shake { from { transform: rotate(-1.800deg); } to { transform: rotate(1.800deg); } }
  @keyframes bell-wave { 0% { opacity: 0; transform: scale(.8); } 30% { opacity: 1; } 100% { opacity: 0; transform: scale(1.25); } }
  @media (prefers-reduced-motion: reduce) { .bell * { animation: none !important; } }
</style>

<button class="bell" type="button">
  <svg viewBox="0 0 260 190" aria-hidden="true">
    <path class="bell-wave" d="M18 130q-8-54 26-92M242 130q8-54-26-92" />
    <path class="bell-wave" d="M-6 136q-12-74 34-124M266 136q12-74-34-124" />
    <g class="bell-pin"><path d="M122 18h16v36h-16z" fill="#c79a3b" /><path d="M108 8h44q6 0 6 8t-6 8h-44q-6 0-6-8t6-8z" fill="#ffe08a" /></g>
    <g class="bell-dome">
      <path d="M36 148a94 100 0 0 1 188 0z" fill="#f2bd45" /><path d="M150 57a94 100 0 0 1 74 91h-40q-2-60-34-91z" fill="#c98a22" />
      <path d="M64 124q8-38 40-52" fill="none" stroke="#fff3cd" stroke-width="11" stroke-linecap="round" />
      <path d="M30 146h200v13H30z" fill="#ffdc7d" />
    </g>
    <path d="M52 162h156l16 26H36z" fill="#241016" />
  </svg>
  <span class="bell-say" aria-live="polite">Ring for service</span>
</button>
<script>
  {
    document.querySelectorAll('.bell').forEach((bell) => {
      const say = bell.querySelector('.bell-say');
      const replies = ['Someone is on the way', 'Yes, still on the way', 'We did hear you', 'The bell is antique, you know', 'Please stop'];
      let rings = 0, audio, rest;

      function ding() {
        if (bell.dataset.sound === 'off') return;
        audio ??= new AudioContext();
        // Three quiet overtones make a sine wave sound like metal.
        for (const [pitch, loud] of [[2093, .16], [4270, .07], [6310, .03]]) {
          const tone = audio.createOscillator(), gain = audio.createGain(), now = audio.currentTime;
          tone.frequency.value = pitch;
          gain.gain.setValueAtTime(loud, now);
          gain.gain.exponentialRampToValueAtTime(.0001, now + 1.6);
          tone.connect(gain).connect(audio.destination);
          tone.start(now);
          tone.stop(now + 1.6);
        }
      }

      bell.addEventListener('click', () => {
        bell.classList.remove('is-ringing');
        void bell.offsetWidth;
        bell.classList.add('is-ringing');
        say.textContent = replies[Math.min(rings++, replies.length - 1)];
        ding();
        clearTimeout(rest);
        rest = setTimeout(() => { rings = 0; say.textContent = 'Ring for service'; }, 7000);
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/desk-bell/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
