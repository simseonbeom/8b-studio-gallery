const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Hero: remove the green from the video in real time ---------- */
(() => {
  const table = document.querySelector('.table');
  const video = table.querySelector('.loop');
  const canvas = table.querySelector('canvas');
  const toggle = document.querySelector('.hold');
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true });
  if (!gl || still) { video.removeAttribute('src'); video.load(); return; } // the still painting stays

  const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, `
    attribute vec2 p; varying vec2 uv;
    void main(){ uv = vec2(p.x*.5+.5, .5-p.y*.5); gl_Position = vec4(p,0.,1.); }`));
  gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, `
    precision mediump float; varying vec2 uv; uniform sampler2D t;
    const vec3 key = vec3(.092,.996,.102);
    float greenAt(vec2 o){ vec3 c = texture2D(t, uv + o / vec2(1280., 720.)).rgb; return c.g - max(c.r, c.b); }
    void main(){
      vec3 c = texture2D(t, uv).rgb;
      float green = c.g - max(c.r, c.b);
      // look one pixel around so the matte sits just inside the painted edge
      float near = max(max(greenAt(vec2(1.3,0.)), greenAt(vec2(-1.3,0.))), max(greenAt(vec2(0.,1.3)), greenAt(vec2(0.,-1.3))));
      float a = 1. - smoothstep(.06, .55, mix(green, max(green, near), .6));
      vec3 q = max(c - (1. - a) * key, 0.);
      float edge = smoothstep(.02, .25, max(green, near));
      q.g = min(q.g, mix(max(q.r, q.b) * 1.04, (q.r + q.b) * .5, edge)); // clean spill at edges, keep the teal robe
      gl_FragColor = vec4(min(q, vec3(a)), a);
    }`));
  gl.linkProgram(prog); gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
  for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);

  let broken = false;
  const paint = () => {
    if (broken) return;
    if (video.readyState >= 2) {
      try {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        table.classList.add('live'); toggle.hidden = false;
      } catch { broken = true; table.classList.remove('live'); return; } // e.g. opened straight from disk
    }
  };
  const draw = () => { paint(); if (!broken) next(); };
  video.addEventListener('seeked', paint); // scrubbing by scroll, also when paused
  const next = () => video.requestVideoFrameCallback ? video.requestVideoFrameCallback(draw) : requestAnimationFrame(draw);
  canvas.addEventListener('webglcontextlost', () => { broken = true; table.classList.remove('live'); toggle.hidden = true; });

  let wanted = true;
  const play = () => video.play().catch(() => {});
  toggle.addEventListener('click', () => {
    wanted = !wanted; wanted ? play() : video.pause();
    toggle.textContent = wanted ? 'Pause' : 'Play';
  });
  // the reel below says when the hero is on screen
  addEventListener('reel', e => e.detail.hero && wanted ? play() : video.pause());
  play();
  next();
})();

/* ---------- The reel: scroll position is the playhead ---------- */
(() => {
  const DISSOLVE = .8;      // screens of scroll that carry the hero loop into the film
  const MATCH = 7.96;       // second of the loop whose pose is the first frame of the film
  const PER_SECOND = .32;   // screens of scroll per second of film
  const STOPS = { set: 7, crew: 17, seat: 29 };   // seconds the menu jumps to
  const $ = q => document.querySelector(q);
  const reel = $('.reel'), stage = $('.stage'), film = $('.film'), loop = $('.loop'), wall = $('.wall'), bar = $('.bar'), about = $('.about'), title = $('h1'), foot = $('.foot'), shade = $('.shade');
  const timed = [...document.querySelectorAll('[data-from]')];
  const small = matchMedia('(max-width: 760px)').matches, tall = matchMedia('(max-aspect-ratio: 1/1)');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
  let length = 30, ready = false, now = 0, last = 0, hero = null, left = MATCH;

  const layout = () => {
    reel.style.setProperty('--length', (DISSOLVE + length * PER_SECOND) * 100 + 'svh');
    for (const id in STOPS) document.getElementById(id).style.top = (DISSOLVE + STOPS[id] * PER_SECOND) * 100 + 'svh';
  };
  layout();

  // Load the whole film first so every frame can be reached instantly
  (async () => {
    const url = small ? 'assets/film-small.mp4' : 'assets/film.mp4';
    film.addEventListener('loadeddata', async () => {
      length = film.duration; layout();
      try { await film.play(); } catch {}   // wakes the decoder on phones
      film.pause(); film.currentTime = 0; ready = true;
    }, { once: true });
    try { film.src = URL.createObjectURL(await (await fetch(url)).blob()); } catch { film.src = url; }
  })();

  const show = (el, o) => { el.style.opacity = o.toFixed(3); el.style.visibility = o > .01 ? 'visible' : 'hidden'; };

  const tick = t => {
    requestAnimationFrame(tick);
    const dt = Math.min(.1, (t - last) / 1000); last = t;
    const screens = scrollY / innerHeight;
    let goal = clamp((screens - DISSOLVE) / PER_SECOND, 0, length - .05);
    if (still) goal = [0, ...Object.values(STOPS)].reduce((a, b) => Math.abs(b - goal) < Math.abs(a - goal) ? b : a);
    now = still ? goal : now + (goal - now) * (1 - Math.exp(-dt * 7));   // a little weight, like a dolly
    if (Math.abs(goal - now) < .004) now = goal;
    if (ready && !film.seeking && Math.abs(film.currentTime - now) > .02) film.currentTime = now;

    // leaving the hero: scroll moves the loop to the matching pose, then the film takes over
    if (hero !== screens < .02) {
      hero = screens < .02; left = loop.currentTime || MATCH;
      dispatchEvent(new CustomEvent('reel', { detail: { hero } }));
    }
    if (!hero && screens < 1 && loop.readyState > 1 && !loop.seeking) {
      const pose = left + (MATCH - left) * smooth(.02, .58, screens);
      if (Math.abs(loop.currentTime - pose) > .02) loop.currentTime = pose;
    }
    const into = smooth(.5, DISSOLVE, screens);
    bar.classList.toggle('over', about.getBoundingClientRect().top < 90);
    film.style.opacity = ready ? into.toFixed(3) : 0;
    show(title, 1 - smooth(.04, .4, screens));
    show(foot, 1 - smooth(.04, .35, screens));
    shade.style.opacity = (1 - into).toFixed(3);
    stage.style.transform = tall.matches ? `scale(${(1 - .3 * smooth(3, 22, now)).toFixed(4)})` : '';
    wall.style.opacity = tall.matches ? (1 - smooth(1, 5.5, now)).toFixed(3) : 1;   // on phones the wall is taller than the film
    for (const el of timed) {
      const from = +el.dataset.from, to = +el.dataset.to || 1e9;
      show(el, smooth(from, from + 1, now) * (1 - smooth(to - 1, to, now)));
    }
  };
  requestAnimationFrame(tick);
})();
