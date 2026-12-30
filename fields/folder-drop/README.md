# Folder drop zone

A file field shaped like a folder. It opens when you drag something over it and swallows the files.

![Folder drop zone preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** `upload(file, onProgress)` is a stand-in. Swap it for your own request. Files never leave the page in the demo.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .folder {
    --folder: #f2b134;
    display: grid;
    grid-template-columns: 280px 300px;
    gap: 40px;
    align-items: center;
    color: #2b3522;

    & .folder-drop { position: relative; display: block; height: 214px; perspective: 700px; cursor: pointer; }
    & input { position: absolute; inset: 0; opacity: 0; cursor: pointer; width: 100%; }
    & .folder-back, & .folder-front, & .folder-paper { position: absolute; border-radius: 14px; pointer-events: none; }
    & .folder-back { inset: 22px 0 0; background: color-mix(in oklab, var(--folder) 78%, #7a3d00); }
    & .folder-back::before { content: ""; position: absolute; left: 0; top: -22px; width: 112px; height: 40px; border-radius: 12px 16px 0 0; background: inherit; }
    & .folder-paper { left: 22px; right: 22px; top: 44px; height: 120px; background: #fff; box-shadow: 0 1px 4px #0002; transition: transform .35s cubic-bezier(.3, 1.5, .5, 1); }
    & .folder-paper + .folder-paper { rotate: -2deg; background: #eef4ea; }
    & .folder-front {
      inset: 62px 0 0;
      display: grid;
      place-content: center;
      text-align: center;
      background: var(--folder);
      transform-origin: 50% 100%;
      transition: transform .35s cubic-bezier(.3, 1.5, .5, 1);
      box-shadow: inset 0 2px 0 #fff6;
    }
    & strong { font-size: 23px; }
    & .folder-front small { font-size: 16px; margin-top: 5px; }

    & .folder-drop:hover .folder-front { transform: rotateX(-14deg); }
    &.is-over .folder-front { transform: rotateX(-46deg); }
    &.is-over .folder-paper { transform: translateY(-34px); }
    &.is-over .folder-paper + .folder-paper { transform: translateY(-20px) rotate(4deg); }
    & .folder-drop:has(:focus-visible) { outline: 3px solid #2b3522; outline-offset: 8px; border-radius: 14px; }

    & ul { display: grid; gap: 12px; min-height: 200px; align-content: center; margin: 0; padding: 0; list-style: none; font-size: 17px; }
    & li { display: grid; grid-template-columns: 1fr auto; gap: 2px 12px; animation: folder-in .3s; }
    & li span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    & li small { font-size: 15px; color: #52613f; }
    & progress { grid-column: 1 / -1; width: 100%; height: 7px; border: 0; border-radius: 9px; overflow: hidden; appearance: none; background: #aecb9e; }
    & progress::-webkit-progress-bar { background: #aecb9e; }
    & progress::-webkit-progress-value { background: #38761d; transition: width .2s; }
    & progress::-moz-progress-bar { background: #38761d; }

    @media (max-width: 680px) { grid-template-columns: min(280px, 86vw); }
  }

  @keyframes folder-in { from { opacity: 0; transform: translateX(-14px); } }

  @media (prefers-reduced-motion: reduce) {
    .folder * { transition: none !important; animation: none !important; }
  }
</style>

<div class="folder">
  <label class="folder-drop">
    <span class="folder-back"></span>
    <span class="folder-paper"></span>
    <span class="folder-paper"></span>
    <span class="folder-front"><strong>Drop files here</strong><small>or click to choose them</small></span>
    <input type="file" multiple>
  </label>
  <ul aria-live="polite"><li class="folder-empty">Nothing in the folder yet.</li></ul>
</div>
<script>
  {
    document.querySelectorAll('.folder').forEach((folder) => {
      const drop = folder.querySelector('.folder-drop');
      const input = folder.querySelector('input');
      const list = folder.querySelector('ul');

      // Replace with a real upload.
      function upload(file, onProgress) {
        let done = 0;
        const timer = setInterval(() => {
          done = Math.min(1, done + Math.random() * 0.12);
          onProgress(done);
          if (done === 1) clearInterval(timer);
        }, 120);
      }

      const size = (bytes) => (bytes > 1e6 ? `${(bytes / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1e3))} KB`);

      function add(files) {
        list.querySelector('.folder-empty')?.remove();
        for (const file of files) {
          const row = document.createElement('li');
          const name = document.createElement('span');
          const note = document.createElement('small');
          const bar = document.createElement('progress');
          name.textContent = file.name;
          note.textContent = size(file.size);
          bar.value = 0;
          row.append(name, note, bar);
          list.append(row);
          upload(file, (value) => {
            bar.value = value;
            if (value === 1) note.textContent = 'Saved';
          });
        }
      }

      input.addEventListener('change', () => { add(input.files); input.value = ''; });
      ['dragenter', 'dragover'].forEach((type) => drop.addEventListener(type, (e) => { e.preventDefault(); folder.classList.add('is-over'); }));
      ['dragleave', 'drop'].forEach((type) => drop.addEventListener(type, () => folder.classList.remove('is-over')));
      drop.addEventListener('drop', (e) => { e.preventDefault(); add(e.dataTransfer.files); });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/fields/folder-drop/), see [more fields](../README.md) or [everything in the collection](../../README.md)
