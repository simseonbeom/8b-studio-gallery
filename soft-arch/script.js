(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGsap = !!(window.gsap && window.ScrollTrigger && window.ScrollSmoother && window.SplitText);
  var motion = hasGsap && !reduce;
  if (!motion) { root.classList.remove('motion'); root.classList.add('no-motion'); }

  var hero = document.querySelector('.hero');
  var videos = document.querySelectorAll('.hero__video');
  var back = videos[0], front = videos[1];
  var smoother = null;

  /* ---------------------------------------------------------------
     Hero video: back layer + masked front copy (chair). Keep in step.
  --------------------------------------------------------------- */
  if (reduce) {
    videos.forEach(function (v) { v.removeAttribute('autoplay'); v.pause(); });
  } else {
    videos.forEach(function (v) {
      v.muted = true;
      var p = v.play(); if (p && p.catch) p.catch(function () {});
    });
    var sync = function () {
      if (front.readyState < 2) return;
      if (Math.abs(front.currentTime - back.currentTime) > 0.06) front.currentTime = back.currentTime;
      if (back.paused !== front.paused) back.paused ? front.pause() : front.play().catch(function () {});
    };
    back.addEventListener('timeupdate', sync);
    back.addEventListener('playing', sync);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        var on = entries[0].isIntersecting;
        videos.forEach(function (v) { on ? v.play().catch(function () {}) : v.pause(); });
      }).observe(hero);
    }
  }

  /* ---------------------------------------------------------------
     GSAP: smooth scroll, parallax, reveals
  --------------------------------------------------------------- */
  if (motion) {
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

    smoother = ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 1.2,          // seconds to catch up with the native scroll position
      smoothTouch: 0.1,     // light smoothing on touch devices
      effects: true         // enables data-speed / data-lag (image parallax frames)
    });

    // Hero parallax: the video scene drifts slower than the page, the title lifts away faster.
    // Both video layers get the same tween so the chair mask stays aligned.
    var stages = gsap.utils.toArray('.hero__stage');
    gsap.timeline({
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true }
    })
      .to(stages, { y: function () { return hero.offsetHeight * 0.35; }, scale: 1.04, ease: 'none' }, 0)
      .to('.hero__title', { yPercent: -70, ease: 'none' }, 0);

    // Thumbnails follow the scroll with a slight lag, one after another
    smoother.effects('.hero__thumbs .thumb', { lag: function (i) { return 0.15 + i * 0.1; } });
    // Stats trail a little
    smoother.effects('.stat', { lag: function (i) { return 0.1 + i * 0.08; } });

    // Hero intro
    var title = document.querySelector('.hero__title');
    var playIntro = function () {
      if (playIntro.done) return; playIntro.done = true;
      var chars = SplitText.create(title, { type: 'chars', charsClass: 'char' }).chars;
      gsap.set(title, { visibility: 'visible' });
      gsap.timeline({ defaults: { ease: 'expo.out' } })
        .fromTo(chars, { yPercent: 35, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.6, stagger: 0.05 })
        .fromTo('.hero__nav', { y: -12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.2, clearProps: 'transform' }, 0.5)
        .fromTo(['.hero__cta', '.hero__lede'], { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.2, stagger: 0.1, clearProps: 'transform' }, 0.7)
        .fromTo('.hero__thumbs', { x: 24, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 1.2, clearProps: 'transform' }, 0.8);
    };
    document.fonts.ready.then(function () {
      if (back.readyState >= 2) playIntro();
      else back.addEventListener('loadeddata', playIntro, { once: true });
      setTimeout(playIntro, 1200);
    });

    // Section headings: lines rise out of a mask
    document.fonts.ready.then(function () {
      gsap.utils.toArray('.h2, .h2-sm, .h2-lg').forEach(function (h) {
        SplitText.create(h, {
          type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true,
          onSplit: function (self) {
            return gsap.from(self.lines, {
              yPercent: 105, duration: 1.2, ease: 'expo.out', stagger: 0.08,
              scrollTrigger: { trigger: h, start: 'top 88%', once: true }
            });
          }
        });
      });

      // About statement: words brighten as you read down
      var statement = document.querySelector('.about__statement');
      SplitText.create(statement, {
        type: 'words', autoSplit: true,
        onSplit: function (self) {
          return gsap.fromTo(self.words, { opacity: 0.15 }, {
            opacity: 1, ease: 'none', stagger: 0.1,
            scrollTrigger: { trigger: statement, start: 'top 80%', end: 'bottom 45%', scrub: true }
          });
        }
      });

      ScrollTrigger.refresh();
    });

    // Blocks fade up as they enter, in small batches
    gsap.set('.reveal', { autoAlpha: 0, y: 40 });
    ScrollTrigger.batch('.reveal', {
      start: 'top 90%',
      once: true,
      onEnter: function (batch) {
        gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1.2, ease: 'power3.out', stagger: 0.1, overwrite: true });
      }
    });

    // Back-to-top button appears after the hero
    var toTop = document.querySelector('.to-top');
    gsap.set(toTop, { y: 8 });
    ScrollTrigger.create({
      trigger: hero, start: 'bottom top',
      onEnter: function () { gsap.to(toTop, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power2.out' }); },
      onLeaveBack: function () { gsap.to(toTop, { autoAlpha: 0, y: 8, duration: 0.4, ease: 'power2.in' }); }
    });

    // In-page links go through the smoother
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute('href');
      if (id === '#') { e.preventDefault(); return; }
      var target = id === '#top' ? 0 : document.querySelector(id);
      if (target === null) return;
      e.preventDefault();
      smoother.scrollTo(target, true, 'top top');
      if (target) { target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true }); }
      history.replaceState(null, '', id);
    });
    if (location.hash && document.querySelector(location.hash)) {
      window.addEventListener('load', function () { smoother.scrollTo(location.hash, false, 'top top'); });
    }

    window.addEventListener('load', function () { ScrollTrigger.refresh(); });
  }

  /* ---------------------------------------------------------------
     Color switcher
  --------------------------------------------------------------- */
  var colors = {
    cream: { name: '크림 아이보리', material: '부클레 직물 · 기본 콘셉트(SOFT ARCH)', tint: '#EFE8DA', img: 'images/studio-cream.jpg' },
    gray:  { name: '웜그레이', material: '매끈한 직물 · 후보 색상', tint: '#C9C3B8', img: 'images/studio-gray.jpg' },
    beige: { name: '베이지', material: '패브릭 · 후보 색상', tint: '#DCC9AC', img: 'images/studio-beige.jpg' }
  };
  Object.keys(colors).forEach(function (k) { var i = new Image(); i.src = colors[k].img; });

  var stage = document.getElementById('colorStage');
  var img = document.getElementById('colorImg');
  var nameEl = document.getElementById('colorName');
  var matEl = document.getElementById('colorMaterial');
  var swatches = Array.prototype.slice.call(document.querySelectorAll('.swatch'));

  function pick(id, focus) {
    var c = colors[id];
    if (!c) return;
    swatches.forEach(function (s) {
      var on = s.dataset.id === id;
      s.setAttribute('aria-checked', on ? 'true' : 'false');
      s.tabIndex = on ? 0 : -1;
      if (on && focus) s.focus();
    });
    nameEl.textContent = c.name;
    matEl.textContent = c.material;
    if (img.getAttribute('src') === c.img) return;
    var swap = function () { img.src = c.img; img.alt = c.name + ' SOFT ARCH 스튜디오 컷'; };
    if (!motion) { stage.style.backgroundColor = c.tint; swap(); return; }
    gsap.to(stage, { backgroundColor: c.tint, duration: 0.8, ease: 'power2.out' });
    gsap.to(img, {
      autoAlpha: 0, scale: 0.98, duration: 0.3, ease: 'power2.in', overwrite: true,
      onComplete: function () {
        swap();
        gsap.to(img, { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'power3.out' });
      }
    });
  }

  swatches.forEach(function (s, i) {
    s.tabIndex = s.getAttribute('aria-checked') === 'true' ? 0 : -1;
    s.addEventListener('click', function () { pick(s.dataset.id); });
    s.addEventListener('keydown', function (e) {
      var d = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1 : (e.key === 'ArrowLeft' || e.key === 'ArrowUp') ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      pick(swatches[(i + d + swatches.length) % swatches.length].dataset.id, true);
    });
  });
})();
