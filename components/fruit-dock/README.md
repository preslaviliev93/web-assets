# Magnifying dock

Icons swell as the pointer passes, pushing their neighbours aside, and hop when you open one.

![Magnifying dock preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** `reach` sets how many neighbours react and `grow` how large they get. Icons can be any SVG, image or emoji.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .dock {
    --size: 64px;
    display: flex;
    align-items: flex-end;
    gap: 10px;
    height: calc(var(--size) + 24px);
    padding: 0 14px 12px;
    box-sizing: border-box;
    border-radius: 24px;
    background: #fdf4dc;
    box-shadow: 0 18px 26px -14px #0d331cb3;

    & a { position: relative; display: block; width: calc(var(--size) * var(--scale, 1)); height: calc(var(--size) * var(--scale, 1)); flex: none; border-radius: 28%; outline-offset: 3px; }
    & a:focus-visible { outline: 3px solid #1f4a2e; }
    & svg { display: block; width: 100%; height: 100%; }
    & a.is-open svg { animation: dock-hop .55s cubic-bezier(.3, 0, .6, 1) 2 alternate; }
    & a.is-open::after { content: ""; position: absolute; left: 50%; bottom: -9px; width: 6px; height: 6px; margin-left: -3px; border-radius: 50%; background: #1f4a2e; }
    @media (max-width: 520px) { --size: 42px; gap: 7px; }
    & span { position: absolute; left: 50%; bottom: calc(100% + 10px); padding: 5px 12px; border-radius: 8px; background: #1f4a2e; color: #fff; font-size: 16px; white-space: nowrap; transform: translateX(-50%); opacity: 0; pointer-events: none; transition: opacity .12s; }
    & a:is(:hover, :focus-visible) span { opacity: 1; }
  }
  @keyframes dock-hop { to { transform: translateY(-34px); } }
  @media (prefers-reduced-motion: reduce) { .dock a.is-open svg { animation: none; } }
</style>

<nav class="dock" aria-label="Apps">
  <a href="#home"><span>Home</span><svg viewBox="0 0 64 64"><rect width="64" height="64" rx="18" fill="#ff5a4e" /><path d="M32 22q-12-9-18 4-3 14 9 24 5 3 9 0 4 3 9 0 12-10 9-24-6-13-18-4z" fill="#fff" /><path d="M32 22q0-9 7-12" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" /></svg></a>
  <a href="#mail"><span>Mail</span><svg viewBox="0 0 64 64"><rect width="64" height="64" rx="18" fill="#ffc328" /><path d="M14 24q2 26 34 24 6-1 4-6Q32 44 24 20q-2-7-7-5-4 2-3 9z" fill="#7a4b00" /></svg></a>
  <a href="#music"><span>Music</span><svg viewBox="0 0 64 64"><rect width="64" height="64" rx="18" fill="#7a3fb8" /><g fill="#fff"><circle cx="22" cy="26" r="7" /><circle cx="36" cy="26" r="7" /><circle cx="29" cy="37" r="7" /><circle cx="43" cy="37" r="7" /><circle cx="36" cy="48" r="7" /></g><path d="M34 18q0-6 8-8" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" /></svg></a>
  <a href="#photos"><span>Photos</span><svg viewBox="0 0 64 64"><rect width="64" height="64" rx="18" fill="#ff8f1f" /><circle cx="32" cy="32" r="20" fill="#fff" /><path d="M32 32V15M32 32l14.7-8.5M32 32l14.7 8.5M32 32v17M32 32l-14.7 8.5M32 32l-14.7-8.5" stroke="#ff8f1f" stroke-width="4" /></svg></a>
  <a href="#notes"><span>Notes</span><svg viewBox="0 0 64 64"><rect width="64" height="64" rx="18" fill="#1fa86a" /><path d="M10 26h44q0 24-22 24T10 26z" fill="#fff" /><path d="M16 26h32q-1 17-16 17T16 26z" fill="#ff5a4e" /><g fill="#2b1410"><circle cx="26" cy="32" r="2" /><circle cx="33" cy="36" r="2" /><circle cx="39" cy="31" r="2" /></g></svg></a>
  <a href="#store"><span>Store</span><svg viewBox="0 0 64 64"><rect width="64" height="64" rx="18" fill="#ff86ab" /><circle cx="22" cy="42" r="10" fill="#fff" /><circle cx="43" cy="44" r="10" fill="#fff" /><path d="M22 34q6-16 22-20-4 10-2 21" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" /></svg></a>
</nav>
<script>
  {
    document.querySelectorAll('.dock').forEach((dock) => {
      const reach = 150, grow = 0.75;
      const icons = [...dock.children];
      const state = icons.map(() => ({ scale: 1, goal: 1 }));
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let frame = 0;

      function step() {
        let moving = false;
        state.forEach((s, i) => {
          s.scale += (s.goal - s.scale) * 0.28;
          if (Math.abs(s.goal - s.scale) > 0.002) moving = true;
          icons[i].style.setProperty('--scale', s.scale);
        });
        frame = moving ? requestAnimationFrame(step) : 0;
      }
      const wake = () => { frame ||= requestAnimationFrame(step); };

      dock.addEventListener('pointermove', (e) => {
        if (calm || e.pointerType === 'touch') return;
        icons.forEach((icon, i) => {
          const box = icon.getBoundingClientRect();
          const distance = Math.min(reach, Math.abs(e.clientX - box.left - box.width / 2));
          state[i].goal = 1 + grow * Math.cos((distance / reach) * (Math.PI / 2)) ** 2;
        });
        wake();
      });
      dock.addEventListener('pointerleave', () => { state.forEach((s) => { s.goal = 1; }); wake(); });
      dock.addEventListener('click', (e) => {
        const icon = e.target.closest('a');
        if (!icon) return;
        e.preventDefault(); // Remove this line to follow the links.
        icon.classList.add('is-open');
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/components/fruit-dock/), see [more components](../README.md) or [everything in the collection](../../README.md)
