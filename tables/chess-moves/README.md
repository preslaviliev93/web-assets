# Chess score sheet

A famous game as a table of moves. Click any move, or play it through, and the pieces slide on the board.

![Chess score sheet preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: EB Garamond.

**Make it yours:** Give `moves` your own list of from and to squares. Notation in the table comes from `names`, one per move.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=EB+Garamond:wght@500;700&amp;display=swap">

<style>
  .chess {
    display: grid;
    grid-template-columns: minmax(0, 560px) 300px;
    gap: 46px;
    align-items: center;
    max-width: 94vw;
    color: #fff;
    font: 500 20px/1.25 "EB Garamond", Georgia, serif;

    & .chess-board { position: relative; aspect-ratio: 1; width: min(560px, 94vw); container-type: inline-size; background: conic-gradient(#b0713c 25%, #f0d6a8 0 50%, #b0713c 0 75%, #f0d6a8 0) 0 0 / 25% 25%; box-shadow: 0 0 0 14px #5b3216, 0 24px 0 -2px #1d3d34; }
    & .chess-piece { position: absolute; width: 12.5%; height: 12.5%; display: grid; place-items: center; font: 9.6cqw/1 "Segoe UI Symbol", "Noto Sans Symbols 2", "Apple Symbols", "DejaVu Sans", serif; transform: translate(calc(var(--x) * 100%), calc(var(--y) * 100%)); transition: transform .3s ease-in-out, opacity .15s .2s; }
    & .chess-piece.is-white { color: #fff; -webkit-text-stroke: .28cqw #33190a; paint-order: stroke fill; } & .chess-piece.is-black { color: #1c1210; }
    & .chess-piece.is-out { opacity: 0; }
    & .chess-mark { position: absolute; width: 12.5%; height: 12.5%; background: #ffd84d; opacity: .6; transform: translate(calc(var(--x) * 100%), calc(var(--y) * 100%)); }
    & h2 { margin: 0 0 4px; font-size: 32px; font-weight: 700; line-height: 1.05; }
    & p { margin: 0 0 16px; }
    & .chess-table { height: 355px; overflow-y: auto; background: #fbf7e8; color: #22160c; }
    & table { width: 100%; border-collapse: collapse; }
    & th { width: 50px; padding: 0 0 0 14px; text-align: left; font-weight: 500; }
    & td { padding: 0; }
    & tr:nth-child(even) { background: #efe6c9; }
    & td button { width: 100%; padding: 7px 12px; border: 0; background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; }
    & td button:hover { background: #ffe9a0; } & td button[aria-current] { background: #22160c; color: #fff; }
    & .chess-keys { display: grid; grid-template-columns: 1fr 1.6fr 1fr; gap: 8px; margin-top: 14px; }
    & .chess-keys button { padding: 12px 0; border: 0; background: #ffd84d; color: #22160c; font: inherit; font-weight: 700; cursor: pointer; }
    & button:focus-visible { outline: 3px solid #fff; outline-offset: 2px; } & td button:focus-visible { outline-color: #b0713c; outline-offset: -3px; }
    @media (max-width: 800px) { grid-template-columns: 1fr; justify-items: center; gap: 34px; padding: 24px 0; & .chess-board { width: 84vw; } & .chess-table { height: 190px; } }
  }
  @media (prefers-reduced-motion: reduce) { .chess-piece { transition: none !important; } }
</style>

<section class="chess" aria-label="Chess game">
  <div class="chess-board" aria-hidden="true"></div>
  <div><h2>The Opera Game</h2><p>Paris, 1858. Paul Morphy plays white, from a box seat.</p>
    <div class="chess-table"><table><tbody></tbody></table></div>
    <div class="chess-keys"><button type="button" data-by="-1">Back</button><button type="button" data-play>Play</button><button type="button" data-by="1">Next</button></div>
  </div>
</section>
<script>
  {
    document.querySelectorAll('.chess').forEach((chess) => {
      const moves = 'e2e4 e7e5 g1f3 d7d6 d2d4 c8g4 d4e5 g4f3 d1f3 d6e5 f1c4 g8f6 f3b3 d8e7 b1c3 c7c6 c1g5 b7b5 c3b5 c6b5 c4b5 b8d7 e1c1 a8d8 d1d7 d8d7 h1d1 e7e6 b5d7 f6d7 b3b8 d7b8 d1d8'.split(' ');
      const names = 'e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7 Qb8+ Nxb8 Rd8#'.split(' ');
      const board = chess.querySelector('.chess-board'), table = chess.querySelector('tbody'), box = chess.querySelector('.chess-table'), play = chess.querySelector('[data-play]');
      const at = (square) => ['abcdefgh'.indexOf(square[0]), 8 - Number(square[1])];
      const signs = { r: '\u265c', n: '\u265e', b: '\u265d', q: '\u265b', k: '\u265a', p: '\u265f' };
      const castle = { e1c1: ['a1', 'd1'], e1g1: ['h1', 'f1'], e8c8: ['a8', 'd8'], e8g8: ['h8', 'f8'] };

      board.innerHTML = '<i class="chess-mark" hidden></i><i class="chess-mark" hidden></i>';
      const marks = [...board.children], pieces = [];
      'rnbqkbnr'.split('').forEach((kind, x) => { for (const [k, y, side] of [[kind, 0, 'black'], ['p', 1, 'black'], ['p', 6, 'white'], [kind, 7, 'white']]) pieces.push({ kind: k, side, home: 'abcdefgh'[x] + (8 - y) }); });
      for (const piece of pieces) {
        piece.node = document.createElement('span');
        piece.node.className = `chess-piece is-${piece.side}`;
        piece.node.textContent = `${signs[piece.kind]}\ufe0e`;
        board.append(piece.node);
      }
      let now = 0, timer;

      function show(step) {
        now = Math.max(0, Math.min(moves.length, step));
        // Replay from the start, so any move can be reached in either direction.
        const spots = new Map(pieces.map((piece) => [piece.home, piece]));
        moves.slice(0, now).forEach((move) => {
          const [from, to] = [move.slice(0, 2), move.slice(2)], piece = spots.get(from);
          for (const [a, b] of [[from, to], ...(piece.kind === 'k' && castle[move] ? [castle[move]] : [])]) { spots.set(b, spots.get(a)); spots.delete(a); }
        });
        pieces.forEach((piece) => piece.node.classList.add('is-out'));
        for (const [square, { node }] of spots) {
          const [x, y] = at(square);
          node.classList.remove('is-out');
          node.style.setProperty('--x', x);
          node.style.setProperty('--y', y);
        }
        marks.forEach((mark, i) => {
          mark.hidden = !now;
          if (!now) return;
          const [x, y] = at(moves[now - 1].slice(i * 2, i * 2 + 2));
          mark.style.setProperty('--x', x);
          mark.style.setProperty('--y', y);
        });
        table.querySelector('[aria-current]')?.removeAttribute('aria-current');
        const button = table.querySelector(`[value="${now}"]`);
        button?.setAttribute('aria-current', 'step');
        if (button) box.scrollTop = button.closest('tr').offsetTop - box.clientHeight / 2;
        if (now === moves.length) stop();
      }
      function stop() { clearInterval(timer); timer = 0; play.textContent = 'Play'; }

      for (let i = 0; i < moves.length; i += 2) table.insertAdjacentHTML('beforeend', `<tr><th scope="row">${i / 2 + 1}</th>${[i, i + 1].map((n) => `<td>${names[n] ? `<button type="button" value="${n + 1}">${names[n]}</button>` : ''}</td>`).join('')}</tr>`);
      table.addEventListener('click', ({ target }) => { if (target.value) { stop(); show(Number(target.value)); } });
      chess.querySelectorAll('[data-by]').forEach((button) => button.addEventListener('click', () => { stop(); show(now + Number(button.dataset.by)); }));
      play.addEventListener('click', () => {
        if (timer) return stop();
        if (now === moves.length) show(0);
        play.textContent = 'Pause';
        timer = setInterval(() => show(now + 1), 750);
      });
      show(0);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/tables/chess-moves/), see [more tables](../README.md) or [everything in the collection](../../README.md)
