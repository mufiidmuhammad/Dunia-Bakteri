(function () {
  'use strict';
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  const CLEAR = 'transform,opacity,visibility,filter';
  let pageCtx = null, lenis = null, lenisTicker = null, ambientInited = false;

  function isExplicitReducedMotion() {
    const root = document.documentElement;
    if (root.getAttribute('data-motion') === 'reduce') return true;
    try {
      if (localStorage.getItem('dunia-bakteri-motion') === 'reduce') return true;
    } catch (e) { }
    return false;
  }

  // Pecah teks judul menjadi <span class="gsap-word"> per kata tanpa mengubah textContent atau tag anak
  function splitWords(el) {
    if (!el || el.dataset.wordSplit === '1') {
      return el ? Array.from(el.querySelectorAll('.gsap-word')) : [];
    }
    el.dataset.wordSplit = '1';
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    const textNodes = [];
    let n;
    while ((n = walker.nextNode())) {
      if (n.nodeValue && n.nodeValue.trim()) textNodes.push(n);
    }
    textNodes.forEach(node => {
      const parts = node.nodeValue.split(/(\s+)/);
      const frag = document.createDocumentFragment();
      parts.forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          const sp = document.createElement('span');
          sp.textContent = part;
          frag.appendChild(sp);
        } else {
          const span = document.createElement('span');
          span.className = 'gsap-word';
          span.textContent = part;
          frag.appendChild(span);
        }
      });
      node.parentNode.replaceChild(frag, node);
    });
    return Array.from(el.querySelectorAll('.gsap-word'));
  }

  function isDesktopViewport() {
    return typeof window.innerWidth !== 'number' || window.innerWidth > 768;
  }

  // Tambahkan orb Liquid Glass yang bergerak lembut di latar
  function initAmbientOrbs() {
    if (ambientInited) return;
    ambientInited = true;
    const bg = document.getElementById('bgBacteria');
    if (!bg) return;
    ['orb-1', 'orb-2', 'orb-3'].forEach((cls, idx) => {
      if (bg.querySelector('.' + cls)) return;
      const orb = document.createElement('div');
      orb.className = 'liquid-orb ' + cls;
      bg.appendChild(orb);
      gsap.to(orb, {
        x: idx % 2 === 0 ? 70 : -70,
        y: idx === 1 ? -60 : 55,
        scale: 1.14,
        duration: 6 + idx * 1.8,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1
      });
    });
  }

  // Animasi judul muncul per kata saat discroll (berulang saat scroll turun & naik kembali)
  function revealHeadingWords(scope, selector) {
    const root = scope || document;
    const headings = gsap.utils.toArray(root.querySelectorAll(selector)).filter(el => el.offsetParent !== null);
    const useBlur = isDesktopViewport();
    headings.forEach(h => {
      const words = splitWords(h);
      if (!words.length) return;
      gsap.fromTo(words,
        useBlur
          ? { autoAlpha: 0, y: 36, rotateX: -28, filter: 'blur(8px)' }
          : { autoAlpha: 0, y: 26 },
        {
          autoAlpha: 1,
          y: 0,
          rotateX: 0,
          ...(useBlur ? { filter: 'blur(0px)' } : {}),
          duration: 0.72,
          stagger: 0.065,
          ease: 'back.out(1.4)',
          overwrite: 'auto',
          scrollTrigger: {
            trigger: h,
            start: 'top 90%',
            end: 'bottom 10%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });
  }

  // Animasi masuk card secara bertahap saat masuk viewport (dan beranimasi ulang saat di-scroll kembali)
  function reveal(targets, vars = {}) {
    const els = gsap.utils.toArray(targets).filter(el => el.offsetParent !== null);
    if (!els.length) return;
    gsap.set(els, { autoAlpha: 0, y: 36, scale: 0.96 });
    ScrollTrigger.batch(els, {
      start: 'top 91%',
      onEnter: b => gsap.to(b, {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.72,
        ease: 'back.out(1.25)',
        stagger: 0.085,
        clearProps: CLEAR,
        overwrite: true,
        ...vars
      }),
      onEnterBack: b => gsap.to(b, {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.55,
        ease: 'power3.out',
        stagger: 0.06,
        clearProps: CLEAR,
        overwrite: true
      }),
      onLeaveBack: b => gsap.set(b, { autoAlpha: 0, y: 32, scale: 0.96 })
    });
  }

  function buildHome() {
    const heroTitle = document.querySelector('.lh-title');
    const heroWords = splitWords(heroTitle);
    const useBlur = isDesktopViewport();

    // Hero entrance timeline setiap kali berada di Beranda
    const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.78, clearProps: CLEAR } })
      .from('.lh-badge', { y: 20, scale: 0.92, autoAlpha: 0 });
    if (heroWords.length) {
      tl.from(heroWords, {
        y: 44,
        rotateX: -35,
        autoAlpha: 0,
        ...(useBlur ? { filter: 'blur(10px)' } : {}),
        duration: 0.78,
        stagger: 0.09,
        ease: 'back.out(1.6)'
      }, '-=0.42');
    } else {
      tl.from('.lh-title', { y: 32, autoAlpha: 0 }, '-=0.45');
    }
    tl.from('.lh-subtitle', { y: 24, autoAlpha: 0 }, '-=0.48')
      .from('.hero-cta-row > *', { y: 20, scale: 0.94, autoAlpha: 0, stagger: 0.12, ease: 'back.out(1.5)' }, '-=0.45')
      .from('.hero-illustration', { scale: 0.88, y: 24, autoAlpha: 0, duration: 0.95, ease: 'back.out(1.3)' }, '-=0.78')
      .from('.stat-item', { y: 28, scale: 0.94, autoAlpha: 0, stagger: 0.09, ease: 'back.out(1.35)' }, '-=0.55')
      .from('.hero-search-wrap', { y: 24, autoAlpha: 0 }, '-=0.42');

    // Judul section di landing muncul per kata saat discroll
    revealHeadingWords(
      document.getElementById('page-home'),
      '.ms-title, .why-title, #flowTitle, #ctaTitle'
    );

    // Animasi hidup & berkelanjutan pada bakteri di dalam ilustrasi mikroskop Hero
    gsap.utils.toArray('.hero-illustration circle.il-forest, .hero-illustration circle.il-forest-soft').forEach((el, i) => {
      gsap.to(el, {
        x: (i % 2 ? 10 : -10),
        y: (i % 3 === 0 ? -12 : 12),
        scale: 1.08,
        duration: 2.2 + (i % 3) * 0.45,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1
      });
    });
    gsap.utils.toArray('.hero-illustration path').forEach((el, i) => {
      gsap.to(el, {
        x: i % 2 ? -12 : 12,
        y: i % 2 ? 10 : -10,
        rotation: i % 2 ? 8 : -8,
        duration: 2.6 + i * 0.4,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1
      });
    });
    gsap.to('.hero-illustration .il-field', {
      scale: 1.025,
      duration: 3.2,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1
    });

    // Stat counters (numeric only): simpan nilai akhir di data-final-num
    const nums = gsap.utils.toArray('.stat-num').filter(n => /^\d+$/.test((n.dataset.finalNum || n.textContent).trim()));
    const finals = nums.map(n => {
      if (!n.dataset.finalNum) n.dataset.finalNum = n.textContent.trim();
      return n.dataset.finalNum;
    });
    if (!buildHome._counted) {
      buildHome._counted = true;
      nums.forEach((n, i) => {
        const o = { v: 0 };
        gsap.to(o, {
          v: +finals[i],
          duration: 1.4,
          ease: 'power2.out',
          snap: { v: 1 },
          onUpdate: () => { n.textContent = o.v; },
          scrollTrigger: { trigger: n, start: 'top 92%', once: true }
        });
      });
    } else {
      nums.forEach((n, i) => { n.textContent = finals[i]; });
    }

    reveal('.menu-section-header .ms-subtitle, .ms-filter-tabs, .landing-progress-bar');
    reveal('#menuGrid .menu-card', { stagger: 0.08 });
    reveal('.why-section .section-head p, .feature-tile, .mascot-guide-section .section-head p, .flow-card');
    reveal('.cta-band p, .cta-band .btn-cta, .site-footer .footer-inner > *');

    // Scrub parallax pada ilustrasi hero saat halaman di-scroll
    if (isDesktopViewport()) {
      gsap.to('.hero-illustration', {
        y: -48,
        rotation: 1.5,
        ease: 'none',
        scrollTrigger: { trigger: '.landing-hero', start: 'top top', end: 'bottom top', scrub: 0.6 }
      });
    }

    return () => {
      nums.forEach((n, i) => { n.textContent = finals[i]; });
    };
  }

  function buildInner(pageId) {
    const page = document.getElementById('page-' + pageId);
    if (!page) return;
    const titleEl = page.querySelector('.page-title');
    const titleWords = splitWords(titleEl);
    const headerOther = Array.from(page.querySelectorAll('.page-header > *:not(.page-title)'));
    const useBlur = isDesktopViewport();

    const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.52, clearProps: CLEAR } });
    if (headerOther.length) tl.from(headerOther, { y: 16, autoAlpha: 0, stagger: 0.06 });
    if (titleWords.length) {
      tl.from(titleWords, {
        y: 28,
        rotateX: -25,
        autoAlpha: 0,
        ...(useBlur ? { filter: 'blur(6px)' } : {}),
        duration: 0.6,
        stagger: 0.06,
        ease: 'back.out(1.5)'
      }, '-=0.35');
    }

    revealHeadingWords(page, '.section-title2, .ref-section h2, .quiz-type-select h2');

    reveal(page.querySelectorAll(
      '.objective-item, .info-grid-card, .feature-card, .shape-card, .gallery-card, ' +
      '.ref-card, .quiz-type-card, .control-section, .eval-score-card, .eval-progress-card, ' +
      '.eval-badges-card, .eval-objectives, .eval-recommendations, .exp-mini-lab, ' +
      '.exp-record-form, .obs-table-wrap, .mat-hero-card, .type-main, .experiment-mission, ' +
      '.about-card, .mat-image-card, .profile-bar-card, .video-card'
    ));
  }

  function build(pageId) {
    if (pageCtx) pageCtx.revert();
    pageCtx = gsap.context(() => (pageId === 'home' ? buildHome() : buildInner(pageId)));
    if (lenis) lenis.resize();
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }

  function updateNavScrollState(scrollY) {
    const y = typeof scrollY === 'number' ? scrollY : (window.scrollY || window.pageYOffset || 0);
    const scrolled = y > 20;
    document.querySelectorAll('.hero-nav, .top-nav').forEach(nav => {
      nav.classList.toggle('nav-scrolled', scrolled);
    });
  }

  function startLenis() {
    if (!window.Lenis || lenis) return;
    try {
      lenis = new Lenis({
        duration: 1.1,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5
      });
      lenis.on('scroll', e => {
        ScrollTrigger.update();
        updateNavScrollState(e && typeof e.scroll === 'number' ? e.scroll : undefined);
      });
      lenisTicker = (time) => { lenis.raf(time * 1000); };
      gsap.ticker.add(lenisTicker);
      gsap.ticker.lagSmoothing(0);
    } catch (e) {
      lenis = null;
    }
  }

  function stopLenis() {
    if (lenisTicker) {
      gsap.ticker.remove(lenisTicker);
      lenisTicker = null;
    }
    if (lenis) {
      if (typeof lenis.destroy === 'function') lenis.destroy();
      lenis = null;
    }
  }

  function init() {
    document.documentElement.classList.add('gsap-ready');
    if (isExplicitReducedMotion()) return;

    initAmbientOrbs();
    startLenis();
    const onNativeScroll = () => { if (!lenis) updateNavScrollState(); };
    window.addEventListener('scroll', onNativeScroll, { passive: true });
    updateNavScrollState(0);

    // 3D Tilt & Specular Glass Highlight saat kursor bergerak di atas card & ilustrasi hero
    const CARD_SEL = '.menu-card, .feature-tile, .flow-card, .quiz-type-card, .info-grid-card, .feature-card, .shape-card, .gallery-card, .ref-card, .stat-item';
    let activeCard = null;
    const resetCardTilt = (card) => {
      if (!card) return;
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        y: 0,
        scale: 1,
        duration: 0.5,
        ease: 'power3.out',
        clearProps: 'transform'
      });
    };

    const onPointerMove = e => {
      if (!e.target || typeof e.target.closest !== 'function') return;

      // Parallax interaktif pada ilustrasi Hero
      const heroSvg = e.target.closest('.hero-illustration');
      if (heroSvg && isDesktopViewport()) {
        const r = heroSvg.getBoundingClientRect();
        if (r.width && r.height) {
          const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
          const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
          gsap.to(heroSvg, {
            rotateY: nx * 8,
            rotateX: -ny * 8,
            transformPerspective: 900,
            duration: 0.4,
            ease: 'power2.out',
            overwrite: 'auto'
          });
        }
      }

      const card = e.target.closest(CARD_SEL);
      if (activeCard && activeCard !== card) {
        resetCardTilt(activeCard);
        activeCard = null;
      }
      if (!card) return;
      activeCard = card;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mx', x + 'px');
      card.style.setProperty('--my', y + 'px');
      if (isDesktopViewport()) {
        const rx = ((y / rect.height) - 0.5) * -7;
        const ry = ((x / rect.width) - 0.5) * 7;
        gsap.to(card, {
          rotateX: rx,
          rotateY: ry,
          y: -6,
          scale: 1.018,
          transformPerspective: 800,
          duration: 0.3,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      }
    };
    document.addEventListener('pointermove', onPointerMove, { passive: true });

    const heroIl = document.querySelector('.hero-illustration');
    if (heroIl) {
      heroIl.addEventListener('pointerleave', () => {
        gsap.to(heroIl, { rotateX: 0, rotateY: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
      });
    }

    const origNav = window.navigateTo;
    window.navigateTo = function (pageId) {
      origNav.apply(this, arguments);
      if (lenis) lenis.scrollTo(0, { immediate: true });
      updateNavScrollState(0);
      build(pageId);
    };

    const origScrollMenus = typeof window.scrollToMenus === 'function' ? window.scrollToMenus : null;
    if (origScrollMenus) {
      window.scrollToMenus = function () {
        const fc = document.getElementById('flowchartSection');
        if (lenis && fc) {
          lenis.scrollTo(fc, { offset: -24, duration: 1.1 });
        } else {
          origScrollMenus.apply(this, arguments);
        }
      };
    }

    const origRenderQ = typeof window.renderQuestion === 'function' ? window.renderQuestion : null;
    if (origRenderQ) {
      window.renderQuestion = function () {
        origRenderQ.apply(this, arguments);
        gsap.from('#questionCard', { y: 18, scale: 0.98, autoAlpha: 0, duration: 0.42, ease: 'back.out(1.4)', clearProps: CLEAR, overwrite: true });
      };
    }

    const origShowResult = typeof window.showQuizResult === 'function' ? window.showQuizResult : null;
    if (origShowResult) {
      window.showQuizResult = function () {
        origShowResult.apply(this, arguments);
        gsap.from('#quizResult .result-card', { y: 22, scale: 0.96, autoAlpha: 0, duration: 0.5, ease: 'back.out(1.4)', clearProps: CLEAR, overwrite: true });
      };
    }

    const startPage = typeof AppState !== 'undefined' ? AppState.currentPage : 'home';
    build(startPage);

    const onTab = e => {
      const t = e.target.closest('.mat-tab, .type-tab, .ms-filter-tab');
      if (!t) return;
      requestAnimationFrame(() => {
        if (t.classList.contains('mat-tab')) {
          revealHeadingWords(document.querySelector('.mat-content.active'), '.section-title2');
        }
        const tgt = t.classList.contains('mat-tab')
          ? '.mat-content.active > *'
          : t.classList.contains('type-tab')
            ? '#typeContent > *'
            : '#menuGrid .menu-card:not([style*="display: none"])';
        gsap.from(tgt, { y: 18, scale: 0.98, autoAlpha: 0, duration: 0.45, stagger: 0.06, ease: 'back.out(1.35)', clearProps: CLEAR, overwrite: true });
        if (lenis) lenis.resize();
        ScrollTrigger.refresh();
      });
    };
    document.addEventListener('click', onTab);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
