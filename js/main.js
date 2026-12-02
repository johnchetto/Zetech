/* ============================================================
   ZETECH — John Ndegwa Macharia · main.js
   Powers: starfield · scroll progress · reveal animations ·
           typewriter · skill bars · footer year · nav state
   Works on BOTH index.html and gratitude.html
   ============================================================ */

(function () {
  'use strict';

  /* ---------- 0. HELPERS ---------- */
  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. FOOTER YEAR ---------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- 2. STARFIELD CANVAS ---------- */
  const canvas = $('#stars');

  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext('2d');
    let stars = [];
    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = null;

    function makeStar() {
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.3 + 0.3,          // radius
        baseAlpha: Math.random() * 0.5 + 0.25, // resting brightness
        alpha: 0,                              // current brightness
        speed: Math.random() * 0.015 + 0.004,  // twinkle speed
        phase: Math.random() * Math.PI * 2,    // twinkle offset
        driftX: (Math.random() - 0.5) * 0.04,  // slow horizontal drift
        driftY: (Math.random() - 0.5) * 0.04,  // slow vertical drift
        gold: Math.random() > 0.78             // ~22% of stars are gold
      };
    }

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width  = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width  = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(180, Math.floor((w * h) / 12000));
      stars = Array.from({ length: count }, makeStar);
    }

    function draw(t) {
      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        s.phase += s.speed;
        s.alpha = s.baseAlpha + Math.sin(s.phase) * 0.22;

        // gentle drift with wrap-around
        s.x += s.driftX;
        s.y += s.driftY;
        if (s.x < -4) s.x = w + 4;
        if (s.x > w + 4) s.x = -4;
        if (s.y < -4) s.y = h + 4;
        if (s.y > h + 4) s.y = -4;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.gold
          ? `rgba(232, 199, 102, ${Math.max(0, s.alpha)})`
          : `rgba(238, 241, 248, ${Math.max(0, s.alpha)})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    }

    // Pause the animation when the tab is hidden (saves battery)
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!rafId) {
        rafId = requestAnimationFrame(draw);
      }
    });

    window.addEventListener('resize', resize, { passive: true });

    resize();
    rafId = requestAnimationFrame(draw);
  }

  /* ---------- 3. SCROLL PROGRESS BAR ---------- */
  const progress = $('#progress');

  function updateProgress() {
    if (!progress) return;
    const doc = document.documentElement;
    const scrollable = doc.scrollHeight - window.innerHeight;
    const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progress.style.width = pct.toFixed(2) + '%';
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });
  updateProgress();

  /* ---------- 4. SCROLL REVEAL ---------- */
  const revealEls = $$('.reveal');

  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Small stagger based on order within viewport
          const el = entry.target;
          const siblings = Array.from(el.parentElement.children).filter(c => c.classList.contains('reveal'));
          const idx = Math.max(0, siblings.indexOf(el));
          el.style.transitionDelay = (idx * 90) + 'ms';
          el.classList.add('visible');
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback: show everything
    revealEls.forEach(el => el.classList.add('visible'));
  }

  /* ---------- 5. SKILL BARS ---------- */
  const bars = $$('.bar i');

  if (bars.length) {
    const fillBar = (bar) => {
      const target = parseInt(bar.dataset.w || '0', 10);
      bar.style.width = Math.min(100, Math.max(0, target)) + '%';
    };

    if ('IntersectionObserver' in window) {
      const barObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            fillBar(entry.target);
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.4 });
      bars.forEach(bar => barObserver.observe(bar));
    } else {
      bars.forEach(fillBar);
    }
  }

  /* ---------- 6. TYPEWRITER ---------- */
  const typeEl = $('#type');

  if (typeEl && !reduceMotion) {
    const page = document.body.dataset.page || 'journey';

    const phrasesByPage = {
      journey: [
        'HTML — giving structure to my ideas.',
        'CSS — adding beauty to the bones.',
        'JavaScript — bringing pages to life.',
        'Python — learning to think clearly.',
        'Zetech University — where it all began.',
        'And now... graduation. 🎓'
      ],
      gratitude: [
        'For every sacrifice you made — thank you.',
        'For every school fee — thank you, Mum.',
        'For every word of encouragement — thank you, Dad.',
        'This certificate is our certificate.',
        'Lucy Njeri & Joseph Macharia — my heroes. ❤'
      ]
    };

    const phrases = phrasesByPage[page] || phrasesByPage.journey;

    let phraseIdx  = 0;
    let charIdx    = 0;
    let deleting   = false;
    let timerId    = null;

    const TYPE_SPEED   = 70;   // ms per character typed
    const DELETE_SPEED = 38;   // ms per character deleted
    const HOLD_FULL    = 1800; // pause when phrase is complete
    const HOLD_EMPTY   = 380;  // pause before typing next phrase

    function tick() {
      const current = phrases[phraseIdx];
      const speed   = deleting ? DELETE_SPEED : TYPE_SPEED;
      const step    = deleting ? -1 : 1;

      charIdx += step;
      charIdx = Math.max(0, Math.min(current.length, charIdx));
      typeEl.textContent = current.slice(0, charIdx);

      let delay = speed;

      if (!deleting && charIdx === current.length) {
        // full phrase typed → hold, then start deleting
        deleting = true;
        delay = HOLD_FULL;
      } else if (deleting && charIdx === 0) {
        // fully deleted → move to next phrase
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        delay = HOLD_EMPTY;
      }

      timerId = setTimeout(tick, delay);
    }

    // Give the first phrase a tiny head start
    timerId = setTimeout(tick, 700);

    // Stop when tab is hidden, resume when visible
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        clearTimeout(timerId);
      } else {
        clearTimeout(timerId);
        timerId = setTimeout(tick, 400);
      }
    });
  } else if (typeEl) {
    // Reduced motion: show a single static line
    const page = document.body.dataset.page || 'journey';
    typeEl.textContent =
      page === 'gratitude'
        ? 'Lucy Njeri & Joseph Macharia — my heroes. ❤'
        : 'Zetech University — where it all began.';
  }

  /* ---------- 7. NAV STATE ON SCROLL ---------- */
  const nav = $('.nav');

  if (nav) {
    let lastY = window.scrollY;

    function updateNav() {
      const y = window.scrollY;
      if (y > 30) nav.classList.add('nav-scrolled');
      else nav.classList.remove('nav-scrolled');
      lastY = y;
    }

    window.addEventListener('scroll', updateNav, { passive: true });
    updateNav();
  }

  /* ---------- 8. HERO PARALLAX (subtle) ---------- */
  const hero = $('.hero');

  if (hero && !reduceMotion) {
    let ticking = false;

    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < window.innerHeight) {
          hero.style.transform = `translateY(${y * 0.18}px)`;
          hero.style.opacity = String(Math.max(0, 1 - y / (window.innerHeight * 0.9)));
        }
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- 9. SMOOTH ANCHOR (fallback for browsers without scroll-behavior) ---------- */
  if (!('scrollBehavior' in document.documentElement.style)) {
    $$('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        const id = link.getAttribute('href');
        if (id.length < 2) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 70, behavior: 'smooth' });
      });
    });
  }

  /* ---------- 10. CONSOLE SIGNATURE ---------- */
  console.log(
    '%cJohn Ndegwa Macharia  ·  Zetech University',
    'color:#e8c766;font-size:13px;font-weight:600;'
  );
  console.log(
    '%cBuilt with HTML · CSS · JavaScript · Python',
    'color:#b8c0d6;font-size:11px;'
  );

})();