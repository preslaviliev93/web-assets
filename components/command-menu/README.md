# Command menu

A Ctrl+K menu with fuzzy matching, highlighted letters and full keyboard control.

![Command menu preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Albert Sans.

**Make it yours:** Add entries to `commands`. Each has a name, a group, an optional shortcut and a `run` function.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400;500;700&amp;display=swap">

<style>
  .command-open { padding: 15px 22px; border: 2px solid #3a2a63; border-radius: 12px; background: none; color: #3a2a63; font: 500 18px/1 sans-serif; font-family: inherit; cursor: pointer; }
  .command-open:hover { background: #3a2a63; color: #fff; }
  .command-open:focus-visible { outline: 3px solid #e4572e; outline-offset: 3px; }

  .command {
    --ink: #251a43;
    --pick: #ffd9cc;
    width: min(600px, 92vw);
    margin-top: 74px;
    padding: 0;
    border: 0;
    border-radius: 18px;
    overflow: hidden;
    background: #fff;
    color: var(--ink);
    font-size: 18px;
    box-shadow: 0 36px 70px -20px #251a43a6;

    &[open] { animation: command-in .2s cubic-bezier(.2, 1.2, .4, 1); }
    &::backdrop { background: #251a4366; }
    & input { box-sizing: border-box; width: 100%; height: 70px; padding: 0 26px; border: 0; border-bottom: 2px solid #ece7f5; background: none; color: inherit; font: inherit; font-size: 22px; outline: 0; }
    & input::placeholder { color: #81779b; }
    & ul { height: 344px; margin: 0; padding: 8px 10px 12px; overflow-y: auto; list-style: none; box-sizing: border-box; }
    & .command-group { padding: 12px 16px 5px; font-size: 15px; color: #6c6187; }
    & [role="option"] { display: flex; align-items: center; justify-content: space-between; height: 46px; padding: 0 16px; border-radius: 10px; cursor: pointer; }
    & [aria-selected="true"] { background: var(--pick); }
    & mark { background: none; color: #b93511; font-weight: 700; }
    & kbd { padding: 4px 9px; border-radius: 6px; background: #ece7f5; font: 500 15px/1.2 sans-serif; font-family: inherit; }
    & [aria-selected="true"] kbd { background: #fff; }
    & .command-none { padding: 110px 20px; text-align: center; color: #6c6187; }
  }
  @keyframes command-in { from { opacity: 0; transform: translateY(-14px) scale(.98); } }
  @media (prefers-reduced-motion: reduce) { .command[open] { animation: none; } }
</style>

<button class="command-open">Search or run a command, Ctrl+K</button>
<dialog class="command" aria-label="Command menu">
  <input role="combobox" aria-expanded="true" aria-controls="command-list" aria-autocomplete="list" placeholder="What do you want to do?" autocomplete="off" spellcheck="false">
  <ul id="command-list" role="listbox"></ul>
</dialog>
<script>
  {
    const menu = document.querySelector('.command');
    const opener = document.querySelector('.command-open');
    const input = menu.querySelector('input');
    const list = menu.querySelector('ul');
    const say = (text) => () => { opener.textContent = text; };

    const commands = [
      { name: 'New recipe', group: 'Create', key: 'N', run: say('Started a new recipe') },
      { name: 'New shopping list', group: 'Create', key: 'L', run: say('Started a shopping list') },
      { name: 'Import from a photo', group: 'Create', run: say('Choose a photo to import') },
      { name: 'Go to this week’s meals', group: 'Go to', key: 'W', run: say('Showing this week') },
      { name: 'Go to the pantry', group: 'Go to', key: 'P', run: say('Showing the pantry') },
      { name: 'Go to family sharing', group: 'Go to', run: say('Showing family sharing') },
      { name: 'Switch to grams', group: 'Settings', run: say('Now measuring in grams') },
      { name: 'Change the theme', group: 'Settings', key: 'T', run: say('Theme changed') },
      { name: 'Print this recipe', group: 'Settings', run: say('Sent to the printer') },
    ];
    let results = [], active = 0;

    // Letters must appear in order. Runs of letters and word starts score higher.
    function match(text, query) {
      const hits = [];
      let score = 0, from = 0;
      for (const letter of query.toLowerCase().replace(/\s/g, '')) {
        const at = text.toLowerCase().indexOf(letter, from);
        if (at < 0) return null;
        score += at === hits.at(-1) + 1 ? 4 : text[at - 1] === ' ' || at === 0 ? 3 : 0;
        hits.push(at);
        from = at + 1;
      }
      return { score: score - text.length / 100, hits };
    }

    function render() {
      const query = input.value.trim();
      results = commands.map((c) => ({ ...c, ...match(c.name, query) })).filter((c) => c.hits);
      if (query) results.sort((a, b) => b.score - a.score);
      active = Math.min(active, Math.max(0, results.length - 1));
      let group = '';
      list.innerHTML = results.map((c, i) => {
        const heading = !query && c.group !== group ? `<li class="command-group" role="presentation">${(group = c.group)}</li>` : '';
        const name = [...c.name].map((ch, n) => (c.hits.includes(n) ? `<mark>${ch}</mark>` : ch)).join('');
        return `${heading}<li role="option" id="command-${i}" data-i="${i}" aria-selected="${i === active}"><span>${name}</span>${c.key ? `<kbd>${c.key}</kbd>` : ''}</li>`;
      }).join('') || '<li class="command-none">Nothing matches. Try fewer letters.</li>';
      input.setAttribute('aria-activedescendant', results.length ? `command-${active}` : '');
      list.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
    }
    function open() { input.value = ''; active = 0; menu.showModal(); render(); }
    function run(command) { menu.close(); command?.run(); }

    opener.addEventListener('click', open);
    addEventListener('keydown', (e) => {
      if (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); menu.open ? menu.close() : open(); }
    });
    input.addEventListener('input', () => { active = 0; render(); });
    input.addEventListener('keydown', (e) => {
      const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (step && results.length) { e.preventDefault(); active = (active + step + results.length) % results.length; render(); }
      if (e.key === 'Enter') { e.preventDefault(); run(results[active]); }
    });
    list.addEventListener('pointermove', (e) => {
      const row = e.target.closest('[data-i]');
      if (row && Number(row.dataset.i) !== active) { active = Number(row.dataset.i); render(); }
    });
    menu.addEventListener('click', (e) => {
      if (e.target === menu) menu.close(); // A click on the backdrop.
      const row = e.target.closest('[data-i]');
      if (row) run(results[row.dataset.i]);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/components/command-menu/), see [more components](../README.md) or [everything in the collection](../../README.md)
