# Black hole

A black hole that really bends light. The glowing ring behind it is lifted over the top, and you can drag to fly around.

![Black hole preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Every pixel follows a ray of light past the hole. Lower `STEPS` in the shader if you need it to run on old phones.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .blackhole { position: relative; height: 100vh; min-height: 380px; overflow: hidden; background: #0d1147; & canvas { display: block; width: 100%; height: 100%; cursor: grab; touch-action: none; } & canvas:active { cursor: grabbing; } & canvas:focus-visible { outline: 4px solid #ffc15e; outline-offset: -8px; } }
</style>

<section class="blackhole"><canvas tabindex="0" role="img" aria-label="A black hole with a glowing ring. Drag or use the arrow keys to look around"></canvas></section>
<script>
  {
    document.querySelectorAll('.blackhole').forEach((box) => {
      const canvas = box.querySelector('canvas'), gl = canvas.getContext('webgl2', { antialias: false }), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!gl) return;
      const vertex = `#version 300 es
    in vec2 p; void main() { gl_Position = vec4(p, 0, 1); }`;
      const fragment = `#version 300 es
    precision highp float;
    #define STEPS 130
    uniform vec2 size; uniform float time; uniform vec2 look; out vec4 color;
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
    vec3 sky(vec3 d) {
      vec2 uv = vec2(atan(d.z, d.x) * 2.5, asin(clamp(d.y, -1., 1.)) * 3.);
      float cloud = noise(uv * 1.3) * .6 + noise(uv * 3.) * .3 + noise(uv * 7.) * .1;
      vec3 c = mix(vec3(.045, .06, .27), vec3(.36, .1, .46), smoothstep(.35, .85, cloud)) + vec3(.0, .16, .26) * smoothstep(.55, .95, noise(uv * 1.7 + 9.));
      for (float k = 0.; k < 2.; k++) { vec2 q = uv * (11. + k * 13.), i = floor(q), f = fract(q) - .5; float h = hash(i + k * 7.); vec2 o = vec2(hash(i + 3.), hash(i + 5.)) - .5; c += step(.8, h) * smoothstep(.09, .0, length(f - o * .7)) * mix(vec3(1, .8, .6), vec3(.7, .85, 1), hash(i + 1.)) * 1.2; }
      return c;
    }
    vec4 disk(vec3 p, vec3 ray) {
      float r = length(p.xz), a = atan(p.z, p.x), spin = time * 2.4 / pow(r, 1.5);
      // Rings of gas turn faster close to the hole. Two layers fade into each other so they never wind up.
      float t1 = fract(time * .05), t2 = fract(time * .05 + .5), mixer = abs(t1 * 2. - 1.), s = 48. / pow(r, 1.5);
      vec2 e1 = vec2(cos(a - t1 * s), sin(a - t1 * s)), e2 = vec2(cos(a - t2 * s), sin(a - t2 * s));
      float n = mix(noise(e1 * 2.6 + r * 3.2) * .55 + noise(e1 * 6. + r * 9.) * .45, noise(e2 * 2.6 + r * 3.2) * .55 + noise(e2 * 6. + r * 9.) * .45, mixer);
      float edge = smoothstep(2.7, 3.4, r) * smoothstep(8.4, 5., r);
      float heat = smoothstep(8.6, 2.6, r);
      vec3 c = mix(vec3(.86, .13, .34), vec3(1., .5, .16), smoothstep(.0, .55, heat)); c = mix(c, vec3(1., .93, .74), smoothstep(.5, 1., heat));
      // The side that comes towards us is brighter.
      float toward = dot(normalize(vec3(-p.z, 0, p.x)), -ray);
      return vec4(c * (.55 + n * 1.5) * (1. + toward * .62) * (.6 + heat * 1.2), edge * smoothstep(.1, .62, n + heat * .35));
    }
    void main() {
      vec2 uv = (gl_FragCoord.xy - size * .5) / min(size.y, size.x * 1.15);
      float cy = cos(look.y), sy = sin(look.y), cx = cos(look.x), sx = sin(look.x);
      vec3 eye = vec3(cx * cy, sy, sx * cy) * 15., f = normalize(-eye), r = normalize(cross(f, vec3(.12, 1, 0))), u = cross(r, f);
      vec3 p = eye, v = normalize(f * 1.05 + uv.x * r + uv.y * u);
      vec3 h = cross(p, v); float h2 = dot(h, h), clear = 1., fell = 0.; vec3 c = vec3(0);
      for (int i = 0; i < STEPS; i++) {
        float d = length(p), dt = clamp(d * .085, .05, 1.1);
        if (d < 1.) { fell = 1.; break; }
        if (d > 17. && dot(p, v) > 0.) break;
        vec3 old = p;
        v += -1.5 * h2 * p / pow(d, 5.) * dt; // gravity bends the ray
        p += v * dt;
        if (old.y * p.y < 0.) { vec3 hit = mix(old, p, old.y / (old.y - p.y)); float q = length(hit.xz); if (q > 2.7 && q < 8.4) { vec4 g = disk(hit, normalize(v)); c += clear * g.rgb * g.a; clear *= 1. - g.a * .85; } }
        c += clear * vec3(1., .42, .2) * .0035 * dt * exp(-abs(p.y) * 1.6) * smoothstep(9., 3., d) * 4.;
      }
      if (fell < .5) c += clear * sky(normalize(v));
      c = c / (1. + c * .32);
      color = vec4(pow(c, vec3(.88)), 1);
    }`;
      const program = gl.createProgram();
      for (const [type, code] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) { const s = gl.createShader(type); gl.shaderSource(s, code); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(program, s); }
      gl.linkProgram(program);
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const at = gl.getAttribLocation(program, 'p'), u = Object.fromEntries(['size', 'time', 'look'].map((n) => [n, gl.getUniformLocation(program, n)]));
      gl.enableVertexAttribArray(at);
      gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
      let x = .6, y = .17, gx = x, gy = y, last = 0, time = 40, slow = 0, quality = Math.min(1.25, devicePixelRatio);

      function size() { canvas.width = Math.round(box.clientWidth * quality); canvas.height = Math.round(box.clientHeight * quality); gl.viewport(0, 0, canvas.width, canvas.height); }
      function draw(now) {
        const gap = now - last, dt = Math.min(.05, gap / 1000 || .016);
        last = now;
        // Draw fewer pixels when the device cannot keep up.
        slow = gap > 34 && gap < 400 ? slow + 1 : Math.max(0, slow - .3);
        if (slow > 14 && quality > .45) { quality *= .8; slow = 0; size(); }
        if (!calm) { time += dt; gx += dt * .025; }
        x += (gx - x) * .12; y += (gy - y) * .12;
        canvas.dataset.look = `${gx.toFixed(2)} ${gy.toFixed(2)}`;
        gl.uniform2f(u.size, canvas.width, canvas.height);
        gl.uniform1f(u.time, time);
        gl.uniform2f(u.look, x, y);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        requestAnimationFrame(draw);
      }
      const turn = (dx, dy) => { gx += dx; gy = Math.max(-1.2, Math.min(1.2, gy + dy)); };
      canvas.addEventListener('pointerdown', (event) => canvas.setPointerCapture(event.pointerId));
      canvas.addEventListener('pointermove', (event) => { if (canvas.hasPointerCapture(event.pointerId)) turn(event.movementX * .005, event.movementY * .004); });
      canvas.addEventListener('keydown', (event) => { const by = { ArrowLeft: [-.15, 0], ArrowRight: [.15, 0], ArrowUp: [0, .1], ArrowDown: [0, -.1] }[event.key]; if (by) { event.preventDefault(); turn(...by); } });
      addEventListener('resize', size);
      size();
      requestAnimationFrame(draw);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/black-hole/), see [more animated](../README.md) or [everything in the collection](../../README.md)
