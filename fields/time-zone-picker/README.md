# Time zone picker

Search a city and see what time it is there right now, with a small sky that shows day or night.

![Time zone picker preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Sora.

**Make it yours:** Add any place to `cities` with its IANA zone name. The chosen zone is stored in `data-zone`.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600&amp;display=swap">

<style>
  .zone {
    position: relative;
    width: min(470px, 90vw);
    color: #1d2a44;

    & label { display: block; margin-bottom: 10px; font-size: 19px; font-weight: 600; }
    & input { box-sizing: border-box; width: 100%; height: 62px; padding: 0 20px; border: 2px solid #1d2a44; border-radius: 12px; background: #fff; color: inherit; font: inherit; font-size: 19px; outline: 0; }
    & input:focus { box-shadow: 0 0 0 4px #e76f5180; }
    & ul { position: absolute; left: 0; right: 0; top: 104px; z-index: 1; max-height: 340px; margin: 0; padding: 7px; box-sizing: border-box; overflow: auto; border-radius: 14px; background: #fff; list-style: none; box-shadow: 0 22px 40px -14px #5c321c8c; }
    & ul[hidden] { display: none; }
    & li { display: grid; grid-template-columns: 44px 1fr auto; align-items: center; gap: 14px; padding: 9px 12px; border-radius: 9px; cursor: pointer; }
    & li[aria-selected="true"] { background: #fbeee4; }
    & li small { display: block; font-size: 14px; color: #5d6a85; }
    & li b { font-size: 19px; font-weight: 600; font-variant-numeric: tabular-nums; }
    & .zone-sky { position: relative; width: 44px; height: 44px; border-radius: 50%; overflow: hidden; background: var(--sky); }
    & .zone-sky::after { content: ""; position: absolute; left: var(--x); top: var(--y); width: 14px; height: 14px; margin: -7px; border-radius: 50%; background: var(--orb); }
    & .zone-none { display: block; padding: 24px 14px; color: #5d6a85; cursor: default; }
  }
</style>

<div class="zone">
  <label for="zone-input">Where are you calling?</label>
  <input id="zone-input" role="combobox" aria-expanded="false" aria-controls="zone-list" aria-autocomplete="list" autocomplete="off" placeholder="City or country">
  <ul id="zone-list" role="listbox" hidden></ul>
</div>
<script>
  {
    document.querySelectorAll('.zone').forEach((field) => {
      const cities = [
        ['Auckland', 'New Zealand', 'Pacific/Auckland'], ['Bogotá', 'Colombia', 'America/Bogota'], ['Cairo', 'Egypt', 'Africa/Cairo'],
        ['Cape Town', 'South Africa', 'Africa/Johannesburg'], ['Chicago', 'United States', 'America/Chicago'], ['Delhi', 'India', 'Asia/Kolkata'],
        ['Dubai', 'United Arab Emirates', 'Asia/Dubai'], ['Honolulu', 'United States', 'Pacific/Honolulu'], ['Istanbul', 'Türkiye', 'Europe/Istanbul'],
        ['Lagos', 'Nigeria', 'Africa/Lagos'], ['Lima', 'Peru', 'America/Lima'], ['London', 'United Kingdom', 'Europe/London'],
        ['New York', 'United States', 'America/New_York'], ['Reykjavík', 'Iceland', 'Atlantic/Reykjavik'], ['São Paulo', 'Brazil', 'America/Sao_Paulo'],
        ['Seoul', 'South Korea', 'Asia/Seoul'], ['Sofia', 'Bulgaria', 'Europe/Sofia'], ['Sydney', 'Australia', 'Australia/Sydney'], ['Tokyo', 'Japan', 'Asia/Tokyo'],
      ];
      const input = field.querySelector('input'), list = field.querySelector('ul');
      const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      let found = [], active = 0;

      function clock(zone) {
        const text = new Date().toLocaleTimeString('en-GB', { timeZone: zone, hour: '2-digit', minute: '2-digit' });
        const [h, m] = text.split(':').map(Number);
        return { text, hour: h + m / 60 };
      }
      // The sun or moon crosses the little sky from left to right.
      function sky(hour) {
        const day = hour >= 6 && hour < 20;
        const t = day ? (hour - 6) / 14 : ((hour + 4) % 24) / 10;
        const color = !day ? '#1f2a5a' : hour < 8 || hour > 18 ? '#f4a261' : '#7cc6ee';
        return `--sky:${color};--orb:${day ? '#fff0a8' : '#dfe4f5'};--x:${15 + t * 70}%;--y:${68 - Math.sin(t * Math.PI) * 38}%`;
      }

      function render() {
        const words = plain(input.value.trim());
        found = cities.filter(([city, country]) => plain(`${city} ${country}`).split(' ').some((w) => w.startsWith(words)) || plain(`${city} ${country}`).includes(words));
        active = Math.min(active, Math.max(0, found.length - 1));
        list.innerHTML = found.map(([city, country, zone], i) => {
          const { text, hour } = clock(zone);
          return `<li role="option" id="zone-${i}" data-i="${i}" aria-selected="${i === active}"><span class="zone-sky" style="${sky(hour)}"></span><span>${city}<small>${country}</small></span><b>${text}</b></li>`;
        }).join('') || '<li class="zone-none">No city by that name yet.</li>';
        input.setAttribute('aria-activedescendant', found.length ? `zone-${active}` : '');
        list.children[active]?.scrollIntoView({ block: 'nearest' });
      }
      function toggle(open) { list.hidden = !open; input.setAttribute('aria-expanded', open); if (open) render(); }
      function choose(i) {
        if (!found[i]) return;
        const [city, , zone] = found[i];
        input.value = `${city}, ${clock(zone).text}`;
        field.dataset.zone = zone;
        toggle(false);
        field.dispatchEvent(new CustomEvent('zone', { detail: zone }));
      }

      input.addEventListener('focus', () => { input.select(); active = 0; toggle(true); if (field.dataset.zone) { input.value = ''; render(); } });
      input.addEventListener('input', () => { active = 0; toggle(true); });
      input.addEventListener('blur', () => setTimeout(() => toggle(false), 120));
      input.addEventListener('keydown', (e) => {
        const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
        if (step && found.length) { e.preventDefault(); active = (active + step + found.length) % found.length; list.hidden ? toggle(true) : render(); }
        if (e.key === 'Enter' && !list.hidden) { e.preventDefault(); choose(active); }
        if (e.key === 'Escape') toggle(false);
      });
      list.addEventListener('pointerdown', (e) => { e.preventDefault(); const row = e.target.closest('[data-i]'); if (row) choose(row.dataset.i); });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/fields/time-zone-picker/), see [more fields](../README.md) or [everything in the collection](../../README.md)
