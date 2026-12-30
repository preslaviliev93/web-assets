# Ticket tear

A paper ticket whose stub rips off along the perforation when you buy.

![Ticket tear preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Change `--paper` and `--print` for other events. `data-done` is the text shown after the tear.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .ticket {
    --paper: #ffc94d;
    --print: #43176b;
    --notch: 11px;
    display: flex;
    padding: 0;
    border: 0;
    background: none;
    color: var(--print);
    font: 700 24px/1 sans-serif;
    font-family: inherit;
    cursor: pointer;
    filter: drop-shadow(0 12px 14px #1b073566);
    transition: rotate .25s, translate .25s;

    & span {
      display: grid;
      place-items: center;
      height: 96px;
      background: var(--paper);
    }
    & .ticket-main {
      width: 250px;
      mask: radial-gradient(circle var(--notch) at 0 50%, #0000 98%, #000);
    }
    & .ticket-stub {
      width: 104px;
      border-left: 3px dotted color-mix(in oklab, var(--print) 60%, var(--paper));
      transform-origin: 0 100%;
      mask: radial-gradient(circle var(--notch) at 100% 50%, #0000 98%, #000);
    }

    &:hover:not(.is-torn) { rotate: -2deg; translate: 0 -3px; }
    &:hover:not(.is-torn) .ticket-stub { rotate: 3deg; }
    & .ticket-stub { transition: rotate .25s; }
    &.is-torn { cursor: default; }
    &.is-torn .ticket-stub { animation: ticket-tear 1.1s cubic-bezier(.5, 0, .8, .6) forwards; }
    &:focus-visible { outline: 3px solid #fff; outline-offset: 6px; }
  }

  @keyframes ticket-tear {
    0% { transform: rotate(3deg); }
    28% { transform: rotate(17deg) translate(8px, -4px); }
    40% { transform: rotate(13deg) translate(20px, -8px); opacity: 1; }
    100% { transform: rotate(82deg) translate(260px, -110px); opacity: 0; }
  }

  @media (prefers-reduced-motion: reduce) {
    .ticket.is-torn .ticket-stub { animation: none; visibility: hidden; }
  }
</style>

<button class="ticket" data-done="See you Friday">
  <span class="ticket-main">Buy a ticket</span>
  <span class="ticket-stub">$24</span>
</button>
<script>
  {
    document.querySelectorAll('.ticket').forEach((ticket) => {
      ticket.addEventListener('click', () => {
        if (ticket.classList.contains('is-torn')) return;
        ticket.classList.add('is-torn');
        ticket.querySelector('.ticket-main').textContent = ticket.dataset.done;
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/ticket-tear/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
