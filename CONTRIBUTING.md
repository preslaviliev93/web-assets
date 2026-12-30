# Adding a component

1. Make a folder such as `buttons/my-button` with one `index.html` in it. Copy an existing component to start.
2. Keep the page background and layout in `<style data-demo>`. Put the component itself in the second `<style>`. Only the second one ends up in the copyable code.
3. Add an entry to `catalog.json`: `slug`, `name`, `blurb`, `tip`, and the preview size. Keep the size at 16:10.
4. Describe what the preview should show in `tools/scenes.mjs`. `pose` sets up the still image and `act` is recorded as the animation.
5. Run the tools:

```
npm install
npm run preview -- buttons/my-button
npm run build
npm test
```

The preview tool needs Google Chrome and ffmpeg. READMEs, covers and the gallery are generated, so edit the component or `catalog.json` and not those files.

What makes a good fit:

- One idea, done well, with its own look.
- No libraries. A web font is fine if there is a system fallback.
- Works with a keyboard, on a phone and with reduced motion switched on.
- Your own code and artwork.
