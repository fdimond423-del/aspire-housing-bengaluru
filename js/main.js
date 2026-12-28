/**
 * ASPIRE HOUSING
 * Kinetic Animation Engine: Vertical Bar Reveal, Scrubbed Hero Canvas,
 * Character-Blur Typography, Pinned 3D Perspective Gallery with Glitch Scramble,
 * Clip-Path Photo Wipe Stages, Parallax Band, GSAP Flip Tabs, and WhatsApp Concierge.
 */

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeIO = (x) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(x));
const smoothstep = (x) => {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
};
const isSmallScreen = () => window.matchMedia('(max-width: 820px), (orientation: portrait) and (max-width: 960px)').matches;
const isMotionOff = () =>
  document.documentElement.dataset.motion === 'off' ||
  (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

let lenis = null;
let introDone = false;

window.addEventListener('beforeunload', () => {
  if (document.getElementById('hero')) window.scrollTo(0, 0);
});

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('hero')) window.scrollTo(0, 0);

  initMobileMenu();
  initRevealObserver();
  initPropertyFilter();
  initProjectSliders();
  initCounters();
  initEmiCalculator();
  initModalScheduler();
  initPlanLightbox();
  initHomeExperienceEnhancements();

  // Initialize Lenis & Cliff House Single RAF Loop across ALL Pages
  initSmoothScroll();
  initCellsLoadReveal();
  initHeroSequence();
  initInnerHeroParallax();
  initInteractiveMicroPhysics();
  initGallerySequence();
  initProcessSequence();
  initBandSequence();

  startMainRafLoop();
});

/* ==========================================================================
   1. SMOOTH SCROLL (LENIS 1.1.13)
   ========================================================================== */
function initSmoothScroll() {
  if (isMotionOff() || typeof Lenis === 'undefined' || lenis) return;
  lenis = new Lenis({
    lerp: 0.09,
    wheelMultiplier: 1,
    smoothWheel: true
  });

  // Smooth anchor scrolling
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (!id || id.length < 2) return;
      const el = document.querySelector(id);
      if (el && lenis) {
        e.preventDefault();
        lenis.scrollTo(el, { duration: 1.1 });
      }
    });
  });
}

/* ==========================================================================
   2. UNIVERSAL CHARACTER-BLUR HERO ENGINE (HOME + ALL INNER PAGES)
   ========================================================================== */
function splitElementChars(el) {
  if (!el || el.dataset.charSplit) return;
  // Remove pre-existing .rv/.ln wrappers on hero H1 so every letter blurs in cleanly
  if (el.classList.contains('rv')) el.classList.remove('rv', 'in');
  const lns = Array.from(el.querySelectorAll(':scope > .ln'));
  if (lns.length) {
    el.innerHTML = lns.map((ln) => {
      const inner = ln.querySelector(':scope > span');
      return inner ? inner.innerHTML : ln.innerHTML;
    }).join('<br>');
  }

  function splitNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const frag = document.createDocumentFragment();
      const parts = node.textContent.split(/(\s+)/);
      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(' '));
        } else {
          const wd = document.createElement('span');
          wd.className = 'wd';
          for (const ch of part) {
            const sp = document.createElement('span');
            sp.className = 'ch';
            sp.textContent = ch;
            wd.appendChild(sp);
          }
          frag.appendChild(wd);
        }
      });
      node.parentNode.replaceChild(frag, node);
    } else if (node.nodeType === Node.ELEMENT_NODE && node.tagName !== 'BR') {
      Array.from(node.childNodes).forEach(splitNode);
    }
  }

  Array.from(el.childNodes).forEach(splitNode);
  el.dataset.charSplit = 'true';
}

function getInnerHeroScope() {
  if (document.getElementById('hero') || document.querySelector('.pp-hero')) return null;
  const h1 = document.querySelector('main section h1');
  if (!h1) return null;
  return h1.closest('section') || h1.parentElement;
}

function splitHeroChars() {
  // Home Copy A & Copy B
  document.querySelectorAll('.hero-copy h1.split').forEach((h1) => {
    if (h1.dataset.charSplit) return;
    h1.querySelectorAll('.l1, .l2').forEach((lineEl) => splitElementChars(lineEl));
    h1.dataset.charSplit = 'true';
  });

  // Inner Pages Hero H1 + subtitles/CTAs
  const innerScope = getInnerHeroScope();
  if (innerScope) {
    const h1 = innerScope.querySelector('h1');
    if (h1) {
      splitElementChars(h1);
      h1.classList.add('split');
    }
    innerScope.querySelectorAll('.section-subtitle, .breadcrumbs-nav, .hero-badge-pill, .btn-primary, .btn-secondary').forEach((el) => {
      if (!el.closest('.monograph-card, .glass-card')) el.classList.add('hero-fadeup');
    });
  }
}

const blockTimers = new WeakMap();

function charsIn(block, on) {
  if (!block) return;
  const existing = blockTimers.get(block);
  if (existing) {
    existing.forEach((t) => clearTimeout(t));
    blockTimers.set(block, []);
  }
  const list = [];
  const chs = block.querySelectorAll('.ch');
  const fadeups = block.querySelectorAll('.fadeup, .hero-fadeup');

  if (!on) {
    chs.forEach((c) => c.classList.remove('in'));
    fadeups.forEach((f) => f.classList.remove('in'));
    return;
  }

  const lines = block.querySelectorAll('.l1, .l2');
  if (lines.length) {
    lines.forEach((line, li) => {
      line.querySelectorAll('.ch').forEach((ch, ci) => {
        const t = setTimeout(() => ch.classList.add('in'), li * 20 + ci * 5);
        list.push(t);
      });
    });
  } else {
    const stepMs = chs.length > 35 ? 4 : 6;
    chs.forEach((ch, ci) => {
      const t = setTimeout(() => ch.classList.add('in'), Math.min(ci * stepMs, 260));
      list.push(t);
    });
  }

  fadeups.forEach((f, k) => {
    const t = setTimeout(() => f.classList.add('in'), 80 + k * 60);
    list.push(t);
  });

  // Safety sweep guarantees no hero text remains blurred
  list.push(setTimeout(() => {
    chs.forEach((c) => c.classList.add('in'));
    fadeups.forEach((f) => f.classList.add('in'));
  }, 420));

  blockTimers.set(block, list);
}

/* ==========================================================================
   3. BRANDED LOADING CURTAIN (#siteLoader) + VERTICAL BAR REVEAL (#cells)
   ========================================================================== */
function initCellsLoadReveal() {
  splitHeroChars();

  const loader = document.getElementById('siteLoader');
  const canvas = document.getElementById('cells');
  const copyA = document.querySelector('.hero-copy--a');
  const innerHeroScope = getInnerHeroScope();
  const initialTarget = copyA || innerHeroScope;

  if (!canvas) {
    if (loader) loader.style.display = 'none';
    introDone = true;
    charsIn(initialTarget, true);
    return;
  }

  if (isMotionOff()) {
    if (loader) loader.style.display = 'none';
    canvas.style.display = 'none';
    introDone = true;
    charsIn(initialTarget, true);
    return;
  }

  const ctx = canvas.getContext('2d');
  const small = isSmallScreen();
  const GC = small ? 5 : 10;
  const BAR = 230;
  const STAG = small ? 60 : 38;
  const DUR = (GC - 1) * STAG + BAR;

  function resizeCells() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCells();
  window.addEventListener('resize', resizeCells, { passive: true });

  function drawCells(ms) {
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#FFF4EE';
    for (let c = 0; c < GC; c++) {
      const p = easeIO((ms - c * STAG) / BAR);
      if (p < 1) {
        const x0 = Math.round((c * W) / GC);
        const x1 = Math.round(((c + 1) * W) / GC);
        const y0 = Math.round(p * H);
        ctx.fillRect(x0, y0, x1 - x0, H - y0);
      }
    }
  }

  // Paint initial 100% crisp white cover beneath loader immediately
  drawCells(0);

  let warmVisit = false;
  try { warmVisit = sessionStorage.getItem('aspire:loaded') === '1'; } catch (e) {}
  const loaderHoldMs = warmVisit ? 140 : 320;

  const heroMedia = document.getElementById('heroPlate') || document.querySelector('.project-detail-hero-bg img');
  let started = false;

  function startReveal() {
    if (started) return;
    started = true;

    try { sessionStorage.setItem('aspire:loaded', '1'); } catch (e) {}

    if (loader) {
      loader.classList.add('is-leaving');
      setTimeout(() => { loader.style.display = 'none'; }, 260);
    }

    setTimeout(() => {
      const startTime = performance.now();
      let charsTriggered = false;

      function tick(now) {
        const ms = now - startTime;
        drawCells(ms);

        if (!charsTriggered && ms >= DUR - 220) {
          charsTriggered = true;
          introDone = true;
          charsIn(initialTarget, true);
        }

        if (ms < DUR) {
          requestAnimationFrame(tick);
        } else {
          setTimeout(() => {
            canvas.style.display = 'none';
          }, 40);
        }
      }
      requestAnimationFrame(tick);
    }, 45);
  }

  setTimeout(() => {
    if (!heroMedia || heroMedia.complete) {
      startReveal();
    } else {
      heroMedia.addEventListener('load', startReveal, { once: true });
      setTimeout(startReveal, 260);
    }
  }, loaderHoldMs);
}

/* ==========================================================================
   4. HERO SCROLL-SCRUB CONSTRUCTION SEQUENCE (sketch -> estate -> camera glide)
   ========================================================================== */
let heroState = null;

function initHeroSequence() {
  const hero = document.getElementById('hero');
  const plate = document.getElementById('heroPlate');
  const canvas = document.getElementById('heroCv');
  const scrimL = document.querySelector('#hero .scrimL');
  const scrimR = document.querySelector('#hero .scrimR');
  const copyA = document.querySelector('.hero-copy--a');
  const copyB = document.querySelector('.hero-copy--b');
  if (!hero || !canvas) return;

  const ctx = canvas.getContext('2d');
  const imgSketch = plate;
  const imgBuilt = new Image();
  imgBuilt.decoding = 'async';
  imgBuilt.onload = () => { if (imgBuilt.decode) imgBuilt.decode().catch(() => {}); };
  imgBuilt.src = 'assets/images/plot-aerial-master.webp';
  const imgAerial = new Image();
  imgAerial.decoding = 'async';
  imgAerial.onload = () => { if (imgAerial.decode) imgAerial.decode().catch(() => {}); };
  imgAerial.src = 'assets/images/user-plot-aerial-fields.webp';

  function sizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  sizeCanvas();
  window.addEventListener('resize', sizeCanvas, { passive: true });

  heroState = {
    hero, plate, canvas, ctx, scrimL, scrimR, copyA, copyB,
    imgSketch, imgBuilt, imgAerial,
    tShow: 0,
    lastDrawnKey: '',
    lastScrimL: -1,
    lastScrimR: -1,
    lastCopyAOp: -1,
    lastTime: 0,
    copyAVisible: null,
    copyBVisible: false
  };
}

function drawCoverImage(ctx, img, W, H, anchorX, scaleFactor, alpha) {
  if (!img || !img.complete || !img.naturalWidth) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  const baseScale = Math.max(W / iw, H / ih) * scaleFactor;
  const dw = iw * baseScale;
  const dh = ih * baseScale;
  const dx = (W - dw) * anchorX;
  const dy = (H - dh) * 0.5;
  ctx.drawImage(img, dx, dy, dw, dh);
  ctx.restore();
}

function heroFrame(now) {
  if (!heroState) return;
  const s = heroState;
  const rect = s.hero.getBoundingClientRect();
  if (rect.bottom < 0 || rect.top > window.innerHeight) return;

  const maxScroll = Math.max(1, s.hero.offsetHeight - window.innerHeight);
  const raw = clamp(-rect.top / maxScroll);
  const heroP = clamp(raw / 0.84);

  const dt = s.lastTime ? clamp((now - s.lastTime) / 1000, 0, 0.05) : 0.016;
  s.lastTime = now;

  // Map scroll progress into damped 0..8.6s scrub timeline
  const tTarget = heroP < 0.42 ? (6.0 * heroP) / 0.42 : 6.0 + (2.6 * (heroP - 0.42)) / 0.58;
  const step = (tTarget - s.tShow) * (1 - Math.exp(-9 * dt));
  s.tShow += clamp(step, -9 * dt, 9 * dt);
  if (Math.abs(tTarget - s.tShow) < 0.002) s.tShow = tTarget;

  // Draw construction sequence ONLY when tShow or viewport changes cleanly
  if (s.tShow > 0.02 && s.imgBuilt.complete) {
    s.canvas.style.opacity = '1';
    if (s.plate) s.plate.style.visibility = 'hidden';

    const W = s.canvas.width;
    const H = s.canvas.height;
    const drawKey = `${Math.round(s.tShow * 250)}_${W}_${H}`;
    if (drawKey !== s.lastDrawnKey) {
      s.lastDrawnKey = drawKey;
      s.ctx.clearRect(0, 0, W, H);

      const buildMix = smoothstep(clamp(s.tShow / 3.2));
      const travel = smoothstep(clamp((s.tShow - 5.4) / 2.8));

      const anchorX = isSmallScreen() ? 0.75 - 0.46 * travel : 0.72 - 0.36 * travel;
      const zoom = 1.0 + 0.16 * travel;

      // 1. Blueprint Base Sketch
      if (buildMix < 1) {
        drawCoverImage(s.ctx, s.imgSketch, W, H, anchorX, 1.0 + 0.04 * buildMix, 1 - buildMix * 0.35);
      }

      // 2. Constructed Estate Curtain Wipe + Blend
      if (buildMix > 0) {
        s.ctx.save();
        const wipeX = Math.round(W * (1 - buildMix));
        s.ctx.beginPath();
        s.ctx.rect(wipeX, 0, W - wipeX, H);
        s.ctx.clip();
        drawCoverImage(s.ctx, s.imgBuilt, W, H, anchorX, zoom, smoothstep(buildMix));
        s.ctx.restore();
      }

      // 3. Final Panoramic Aerial Horizon Blend during end glide
      if (travel > 0.15 && s.imgAerial.complete) {
        drawCoverImage(s.ctx, s.imgAerial, W, H, anchorX, zoom * 1.02, clamp((travel - 0.15) * 0.85));
      }
    }
  } else {
    s.canvas.style.opacity = '0';
    if (s.plate) s.plate.style.visibility = 'visible';
  }

  // Cached scrim & GPU compositor opacity/transform (zero blur rasterization on scroll)
  const slOp = Number((1 - clamp((s.tShow - 1.5) / 2.2)).toFixed(3));
  if (s.scrimL && slOp !== s.lastScrimL) {
    s.lastScrimL = slOp;
    s.scrimL.style.opacity = String(slOp);
  }
  const srOp = Number(clamp((heroP - 0.52) / 0.14).toFixed(3));
  if (s.scrimR && srOp !== s.lastScrimR) {
    s.lastScrimR = srOp;
    s.scrimR.style.opacity = String(srOp);
  }

  // Copy A GPU fade & gentle lift (no per-frame CPU filter blur)
  if (s.copyA) {
    const a = Number((1 - clamp((heroP - 0.45) / 0.1)).toFixed(3));
    if (a !== s.lastCopyAOp) {
      s.lastCopyAOp = a;
      s.copyA.style.opacity = String(a);
      s.copyA.style.transform = a < 0.999 ? `translate3d(0, ${((1 - a) * -18).toFixed(1)}px, 0)` : '';
    }
    if (introDone) {
      if (heroP < 0.43 && s.copyAVisible !== true) {
        s.copyAVisible = true;
        charsIn(s.copyA, true);
      } else if (heroP > 0.55 && s.copyAVisible !== false) {
        s.copyAVisible = false;
        charsIn(s.copyA, false);
      }
    }
  }

  // Copy B arrive
  if (s.copyB) {
    if (heroP > 0.56 && !s.copyBVisible) {
      s.copyBVisible = true;
      s.copyB.classList.add('on');
      charsIn(s.copyB, true);
    } else if (heroP <= 0.52 && s.copyBVisible) {
      s.copyBVisible = false;
      s.copyB.classList.remove('on');
      charsIn(s.copyB, false);
    }
  }
}

/* ==========================================================================
   5. UNIVERSAL LINE-MASK & STAGGERED REVEAL OBSERVER (ALL 12 PAGES)
   ========================================================================== */
function initRevealObserver() {
  // Wrap every section H2 (including .js-split-lines, .js-scroll-split, .section-title, inner H2s)
  document.querySelectorAll('main section h2:not(.band-head), .js-split-lines, .js-scroll-split').forEach((el) => {
    if (el.tagName === 'H1') return;
    if (el.classList.contains('rv') || el.dataset.wrappedRv || el.querySelector('.ln')) {
      el.classList.add('rv');
      return;
    }
    el.dataset.wrappedRv = 'true';
    el.innerHTML = '<span class="ln"><span>' + el.innerHTML.trim() + '</span></span>';
    el.classList.add('rv');
  });

  // Staggered card & metric fade-ups across Home & all Inner Pages
  document.querySelectorAll(
    '.bento-grid .glass-card, .bento-grid .pillar-card, .testimonial-card, .monograph-item, .calculator-box, .project-detail-hero + section .col-3, .project-detail-hero + section .col-4, .stats-ledger-cell, .segment-tabs-bar, main .section-subtitle:not(.hero-fadeup)'
  ).forEach((el, idx) => {
    if (el.closest('dialog') || el.classList.contains('hero-fadeup')) return;
    if (!el.classList.contains('fadeup')) {
      el.classList.add('fadeup');
      el.style.transitionDelay = ((idx % 4) * 0.065) + 's';
    }
  });

  const targets = document.querySelectorAll('.rv, .fadeup:not(.hero-copy .fadeup)');
  if (!targets.length) return;

  if (isMotionOff()) {
    targets.forEach((el) => el.classList.add('in'));
    return;
  }

  const pending = new Set();
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add('in');
        pending.delete(el);
        obs.unobserve(el);
      });
    },
    { threshold: 0, rootMargin: '220px 0px 280px 0px' }
  );

  function revealVisible() {
    const limit = window.innerHeight * 1.15;
    pending.forEach((el) => {
      if (el.getBoundingClientRect().top < limit) {
        el.classList.add('in');
        pending.delete(el);
        obs.unobserve(el);
      }
    });
  }

  targets.forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight * 1.1) el.classList.add('in');
    else {
      pending.add(el);
      obs.observe(el);
    }
  });

  if (pending.size > 0) {
    let tickPending = false;
    function onScrollCheck() {
      if (tickPending || pending.size === 0) return;
      tickPending = true;
      requestAnimationFrame(() => {
        revealVisible();
        tickPending = false;
        if (pending.size === 0) window.removeEventListener('scroll', onScrollCheck);
      });
    }
    window.addEventListener('scroll', onScrollCheck, { passive: true });
    window.addEventListener('hashchange', revealVisible, { passive: true });
    if (lenis && typeof lenis.on === 'function') {
      lenis.on('scroll', onScrollCheck);
    }
    // Fallback safety: reveal any elements still unseen after 1.1s so sections never stay blank
    setTimeout(() => {
      targets.forEach((el) => {
        el.classList.add('in');
        pending.delete(el);
        obs.unobserve(el);
      });
    }, 1100);
  }
}

/* ==========================================================================
   6. PINNED 3D HORIZONTAL CARD-TURN PROJECT GALLERY (#gallery)
   Includes Title Glitch Scramble & Tabular Value Counter + Lenis Arrows
   ========================================================================== */
let galleryState = null;

function scrambleText(el, finalText, duration = 340) {
  if (!el || isMotionOff()) {
    if (el) el.innerHTML = finalText;
    return;
  }
  const plain = finalText.replace(/<br\s*\/?>/gi, '\n');
  const chars = '!<>-_\\/[]{}=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const start = performance.now();

  function tick(now) {
    const k = clamp((now - start) / duration);
    let out = '';
    for (let i = 0; i < plain.length; i++) {
      const c = plain[i];
      if (c === '\n') { out += '<br>'; continue; }
      if (c === ' ') { out += ' '; continue; }
      if (i / plain.length < k * 1.15 - 0.08) {
        out += c;
      } else {
        const rand = chars[Math.floor(Math.random() * chars.length)];
        out += `<span style="opacity:.55;text-shadow:${((1 - k) * 2).toFixed(1)}px 0 rgba(253,68,0,.45)">${rand}</span>`;
      }
    }
    el.innerHTML = out;
    if (k < 1) requestAnimationFrame(tick);
    else el.innerHTML = finalText;
  }
  requestAnimationFrame(tick);
}

function animateGalleryVal(el, finalText, duration = 900) {
  if (!el || isMotionOff()) {
    if (el) el.textContent = finalText;
    return;
  }
  const start = performance.now();
  function tick(now) {
    const k = clamp((now - start) / duration);
    if (k >= 1) {
      el.textContent = finalText;
      return;
    }
    let out = '';
    for (let i = 0; i < finalText.length; i++) {
      const c = finalText[i];
      if (/\d/.test(c) && i / 12 >= k) {
        out += String(Math.floor(Math.random() * 10));
      } else {
        out += c;
      }
    }
    el.textContent = out;
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function initGallerySequence() {
  const sec = document.getElementById('gallery');
  if (!sec) return;
  const slides = Array.from(sec.querySelectorAll('.slide'));
  const progFill = sec.querySelector('.prog-fill');
  const prevBtn = sec.querySelector('.gal-arrow--prev');
  const nextBtn = sec.querySelector('.gal-arrow--next');

  const meta = slides.map((sl) => {
    const h3 = sl.querySelector('h3');
    const val = sl.querySelector('.val');
    return {
      slide: sl,
      card: sl.querySelector('.card'),
      txt: sl.querySelector('.txt'),
      h3,
      val,
      titleHTML: h3 ? h3.innerHTML : '',
      valText: val ? val.textContent : ''
    };
  });

  function setGalleryHeight() {
    const small = isSmallScreen();
    const pitch = small ? window.innerWidth : window.innerWidth * 0.8;
    const travel = pitch * Math.max(1, slides.length - 1);
    const totalH = window.innerHeight + travel * (small ? 1.1 : 1);
    sec.style.height = `${Math.round(totalH)}px`;
    return { pitch, travel, small };
  }

  let dims = setGalleryHeight();
  window.addEventListener('resize', () => { dims = setGalleryHeight(); }, { passive: true });

  function scrollToSlide(targetIdx) {
    const count = Math.max(1, slides.length - 1);
    const clampedIdx = clamp(targetIdx, 0, count);
    const top = sec.getBoundingClientRect().top + window.scrollY;
    const scrollRange = Math.max(1, sec.offsetHeight - window.innerHeight);
    const targetY = top + (clampedIdx / count) * scrollRange;
    if (lenis) lenis.scrollTo(targetY, { duration: 1.1 });
    else window.scrollTo({ top: targetY, behavior: 'smooth' });
  }

  if (prevBtn) prevBtn.addEventListener('click', () => scrollToSlide((galleryState.activeIdx || 0) - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => scrollToSlide((galleryState.activeIdx || 0) + 1));

  galleryState = {
    sec,
    meta,
    progFill,
    getDims: () => dims,
    activeIdx: -1
  };
}

function galleryFrame() {
  if (!galleryState) return;
  const g = galleryState;
  const rect = g.sec.getBoundingClientRect();
  if (rect.bottom < 0 || rect.top > window.innerHeight) return;

  const { pitch, travel, small } = g.getDims();
  const maxScroll = Math.max(1, g.sec.offsetHeight - window.innerHeight);
  const p = clamp(-rect.top / maxScroll);
  if (g.lastP !== undefined && Math.abs(p - g.lastP) < 0.00015) return;
  g.lastP = p;
  const x = -p * travel;

  g.meta.forEach((m, i) => {
    const slideX = i * pitch + x;
    m.slide.style.transform = `translate3d(${slideX.toFixed(1)}px, 0, 0)`;

    if (m.card && !isMotionOff()) {
      const cardCenterOffset = small ? window.innerWidth * 0.5 : window.innerWidth * 0.62;
      const cl = slideX + cardCenterOffset;
      const rest = cardCenterOffset;
      const d = (cl - rest) / window.innerWidth;
      const rot = clamp(d < 0 ? d * 120 : d * 70, -62, 32);
      m.card.style.transformOrigin = d < 0 ? '100% 50%' : '0% 50%';
      m.card.style.transform = `perspective(${(window.innerWidth * 0.9).toFixed(0)}px) rotateY(${rot.toFixed(2)}deg)`;
    }

    if (m.txt) {
      const op = clamp(1 - (Math.abs(slideX) / pitch) * 1.1, 0.12, 1);
      m.txt.style.opacity = op.toFixed(3);
    }
  });

  if (g.progFill) g.progFill.style.width = `${(p * 100).toFixed(2)}%`;

  // Active slide trigger
  const midVisible = rect.top <= window.innerHeight * 0.5 && rect.bottom >= window.innerHeight * 0.5;
  if (midVisible) {
    const count = Math.max(1, g.meta.length - 1);
    const idx = Math.round(p * count);
    if (idx !== g.activeIdx) {
      g.activeIdx = idx;
      const active = g.meta[idx];
      if (active) {
        scrambleText(active.h3, active.titleHTML, 340);
        animateGalleryVal(active.val, active.valText, 850);
      }
    }
  }
}

/* ==========================================================================
   7. PROCESS & ADVISORY STICKY PHOTO-WIPE (#process)
   ========================================================================== */
let processState = null;

function initProcessSequence() {
  const sec = document.getElementById('process');
  if (!sec) return;
  const stages = Array.from(sec.querySelectorAll('.stage'));
  const card = sec.querySelector('.pcard');
  const cap = sec.querySelector('.pcard .cap');
  if (!stages.length || !card) return;

  // Preload all stage wipe images in background so clip-path wipe never hits blank frame
  setTimeout(() => {
    stages.forEach((st) => {
      const url = st.getAttribute('data-img');
      if (url) {
        const pre = new Image();
        pre.decoding = 'async';
        pre.src = url;
      }
    });
  }, 500);

  processState = {
    sec,
    stages,
    card,
    cap,
    activeIdx: 0
  };
}

function processFrame() {
  if (!processState) return;
  const pr = processState;
  const rect = pr.sec.getBoundingClientRect();
  if (rect.bottom < 0 || rect.top > window.innerHeight) return;

  const refY = isSmallScreen() ? window.innerHeight * 0.65 : window.innerHeight * 0.5;
  let bestIdx = pr.activeIdx;
  let bestDist = Infinity;

  pr.stages.forEach((st, idx) => {
    const r = st.getBoundingClientRect();
    const center = r.top + r.height / 2;
    const dist = Math.abs(center - refY);
    if (dist < bestDist) {
      bestDist = dist;
      bestIdx = idx;
    }
  });

  if (bestIdx !== pr.activeIdx) {
    pr.activeIdx = bestIdx;
    const st = pr.stages[bestIdx];
    const nextImg = st.getAttribute('data-img');
    const nextCap = st.getAttribute('data-cap') || '';

    if (pr.cap) pr.cap.innerHTML = nextCap;

    if (nextImg) {
      const layer = document.createElement('div');
      layer.className = 'lay wipe';
      layer.style.backgroundImage = `url('${nextImg}')`;
      pr.card.appendChild(layer);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          layer.classList.add('go');
        });
      });

      setTimeout(() => {
        const layers = pr.card.querySelectorAll('.lay');
        for (let i = 0; i < layers.length - 1; i++) {
          layers[i].remove();
        }
        layer.classList.remove('wipe', 'go');
      }, 420);
    }
  }
}

/* ==========================================================================
   8. FULL-WIDTH PARALLAX PHOTO BAND (#band)
   ========================================================================== */
let bandState = null;

function initBandSequence() {
  const band = document.getElementById('band');
  if (!band) return;
  bandState = {
    band,
    img: band.querySelector('.img'),
    wash: band.querySelector('.wash')
  };
}

function bandFrame() {
  if (!bandState) return;
  const b = bandState;
  const rect = b.band.getBoundingClientRect();
  if (rect.bottom < 0 || rect.top > window.innerHeight) return;
  if (b.lastTop !== undefined && Math.abs(rect.top - b.lastTop) < 0.25) return;
  b.lastTop = rect.top;

  if (b.img && !isMotionOff()) {
    b.img.style.transform = `translate3d(0, ${(rect.top * 0.05).toFixed(2)}px, 0)`;
  }
  if (b.wash) {
    const enter = clamp((window.innerHeight - rect.top) / (window.innerHeight * 0.75));
    b.wash.style.opacity = (0.55 * (1 - enter)).toFixed(3);
  }
}

/* ==========================================================================
   INNER HERO PARALLAX + INTERACTIVE 3D TILT & MAGNETIC CONTROLS (ALL PAGES)
   ========================================================================== */
let innerHeroImg = null;
let innerHeroSec = null;
let innerHeroLastTop = null;

function initInnerHeroParallax() {
  innerHeroSec = document.querySelector('.project-detail-hero');
  innerHeroImg = document.querySelector('.project-detail-hero-bg img');
}

function innerHeroFrame() {
  if (!innerHeroSec || !innerHeroImg || isMotionOff()) return;
  const r = innerHeroSec.getBoundingClientRect();
  if (r.bottom < 0 || r.top > window.innerHeight) return;
  if (innerHeroLastTop !== null && Math.abs(r.top - innerHeroLastTop) < 0.25) return;
  innerHeroLastTop = r.top;
  const py = (-r.top * 0.12).toFixed(2);
  innerHeroImg.style.transform = `translate3d(0, calc(-4% + ${py}px), 0) scale(1.06)`;
}

function initInteractiveMicroPhysics() {
  if (isMotionOff() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  // RAF-throttled magnetic tactile hover on primary buttons
  document.querySelectorAll('.mag-btn, .pill-cta').forEach((btn) => {
    let raf = 0;
    btn.addEventListener('mousemove', (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.16;
        btn.classList.add('is-tilting');
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        raf = 0;
      });
    });
    btn.addEventListener('mouseleave', () => {
      btn.classList.remove('is-tilting');
      btn.style.transform = '';
    });
  });

  // RAF-throttled 3D perspective card tilt without CSS transition drag
  document.querySelectorAll('.monograph-card, .testimonial-card, .pillar-card').forEach((card) => {
    let raf = 0;
    card.addEventListener('mousemove', (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.classList.add('is-tilting');
        card.style.transform = `perspective(1200px) rotateX(${(-py * 2.4).toFixed(2)}deg) rotateY(${(px * 2.8).toFixed(2)}deg) translateY(-3px)`;
        raf = 0;
      });
    });
    card.addEventListener('mouseleave', () => {
      card.classList.remove('is-tilting');
      card.style.transform = '';
    });
  });
}

/* ==========================================================================
   SINGLE UNIFIED RAF LOOP (CLIFF HOUSE ARCHITECTURE)
   ========================================================================== */
function startMainRafLoop() {
  function loop(now) {
    if (lenis) {
      try { lenis.raf(now); } catch (e) {}
    }
    try { heroFrame(now); } catch (e) {}
    try { innerHeroFrame(); } catch (e) {}
    try { galleryFrame(); } catch (e) {}
    try { processFrame(); } catch (e) {}
    try { bandFrame(); } catch (e) {}

    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

/* ==========================================================================
   9. COMPLETED / ONGOING / UPCOMING FILTERING WITH GSAP FLIP
   ========================================================================== */
function initPropertyFilter() {
  const btns = document.querySelectorAll('.filter-tab-btn');
  const cards = document.querySelectorAll('[data-category]');
  const ppGrid = document.querySelector('.pp-projects-grid');
  if (!btns.length || !cards.length) return;

  function syncGridLayout(visibleCount, filterKey) {
    if (!ppGrid) return;
    ppGrid.classList.remove('is-all', 'is-four', 'is-single');
    if (filterKey === 'all' && visibleCount === 5) ppGrid.classList.add('is-all');
    else if (visibleCount === 1) ppGrid.classList.add('is-single');
    else if (visibleCount === 4 || visibleCount === 2) ppGrid.classList.add('is-four');
  }

  function applyFilter(filterKey, animate = true) {
    btns.forEach((b) => {
      const isActive = b.getAttribute('data-filter') === filterKey;
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
    const useFlip = animate && !isMotionOff() && typeof Flip !== 'undefined';
    const state = useFlip ? Flip.getState(cards) : null;

    let visibleCount = 0;
    cards.forEach((c) => {
      const cat = c.getAttribute('data-category') || '';
      const show = filterKey === 'all' || cat.includes(filterKey);
      c.style.display = show ? '' : 'none';
      if (show) {
        visibleCount++;
        c.classList.add('is-visible');
      }
    });

    syncGridLayout(visibleCount, filterKey);

    if (useFlip && state) {
      Flip.from(state, { duration: 0.45, ease: 'power3.out', stagger: 0.03 });
    }
  }

  btns.forEach((btn) => {
    btn.addEventListener('click', () => applyFilter(btn.getAttribute('data-filter'), true));
  });

  // Read URL query ?segment=completed|ongoing|upcoming cleanly, or apply active default tab
  const params = new URLSearchParams(window.location.search);
  const seg = params.get('segment');
  if (seg && ['completed', 'ongoing', 'upcoming'].includes(seg)) {
    applyFilter(seg, false);
  } else {
    const activeBtn = document.querySelector('.filter-tab-btn.active');
    if (activeBtn) applyFilter(activeBtn.getAttribute('data-filter'), false);
  }
}

/* ==========================================================================
   10. SCROLLING PROJECT SLIDERS (AUTO-SCROLLING IMAGES + LIGHTBOX ZOOM)
   ========================================================================== */
function initProjectSliders() {
  document.querySelectorAll('.project-slider').forEach((slider, idx) => {
    const slides = slider.querySelectorAll('.project-slide');
    const dots = slider.querySelectorAll('.slider-dot');
    const prevBtn = slider.querySelector('.slider-arrow-btn.prev');
    const nextBtn = slider.querySelector('.slider-arrow-btn.next');
    const counter = slider.querySelector('.slider-counter-tag');
    const progressFill = slider.querySelector('.slider-progress-fill');
    const fsBtn = slider.querySelector('.slider-fullscreen-btn');
    if (!slides.length) return;

    let current = 0;
    let timer = null;
    let paused = false;
    const interval = 4200 + (idx % 4) * 450;

    function animateProgress() {
      if (!progressFill || isMotionOff()) return;
      progressFill.style.transition = 'none';
      progressFill.style.transform = 'scaleX(0)';
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          progressFill.style.transition = `transform ${interval}ms linear`;
          progressFill.style.transform = 'scaleX(1)';
        });
      });
    }

    function hydrateSlide(sl) {
      if (!sl) return;
      const ds = sl.getAttribute('data-src');
      if (ds) {
        sl.setAttribute('src', ds);
        sl.removeAttribute('data-src');
      }
    }

    function go(i) {
      current = (i + slides.length) % slides.length;
      hydrateSlide(slides[current]);
      hydrateSlide(slides[(current + 1) % slides.length]);
      slides.forEach((sl, sIdx) => sl.classList.toggle('active', sIdx === current));
      dots.forEach((d, dIdx) => d.classList.toggle('active', dIdx === current));
      if (counter) counter.textContent = `${current + 1} / ${slides.length}`;
      animateProgress();
    }

    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
    }

    // Only hydrate & run auto-advance timer when slider is near/in viewport
    const sliderObs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          hydrateSlide(slides[current]);
          hydrateSlide(slides[(current + 1) % slides.length]);
          paused = false;
          start();
        } else {
          paused = true;
          stop();
        }
      });
    }, { rootMargin: '150px 0px' });
    sliderObs.observe(slider);

    function start() {
      if (timer) clearInterval(timer);
      animateProgress();
      timer = setInterval(() => {
        if (!paused && !isMotionOff()) go(current + 1);
      }, interval);
    }

    if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); go(current - 1); start(); });
    if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); go(current + 1); start(); });
    dots.forEach((d, i) => d.addEventListener('click', (e) => { e.stopPropagation(); go(i); start(); }));

    function zoomCurrent() {
      const s = slides[current] || slides[0];
      if (s) openPlanLightbox(s.getAttribute('src'), `${s.getAttribute('alt') || 'Master Plan'} — High Resolution`, slider);
    }

    if (fsBtn) fsBtn.addEventListener('click', (e) => { e.stopPropagation(); zoomCurrent(); });
    slider.addEventListener('click', (e) => {
      if (e.target.closest('button, .slider-dot, .slider-counter-tag')) return;
      zoomCurrent();
    });

    slider.addEventListener('mouseenter', () => { paused = true; });
    slider.addEventListener('mouseleave', () => { paused = false; });

    let startX = 0;
    slider.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; paused = true; }, { passive: true });
    slider.addEventListener('touchend', (e) => {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) go(diff > 0 ? current + 1 : current - 1);
      setTimeout(() => { paused = false; }, 1800);
    }, { passive: true });

    // Timer now managed automatically by sliderObs visibility observer
  });
}

/* ==========================================================================
   11. MOBILE MENU, COUNTERS, EMI CALCULATOR & WHATSAPP LEAD FORWARDER
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const drawer = document.getElementById('mobileDrawer');
  const closeBtn = document.getElementById('mobileDrawerClose');
  if (!toggleBtn || !drawer) return;

  function close() {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function open() {
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  toggleBtn.addEventListener('click', () => {
    if (drawer.classList.contains('open')) close();
    else open();
  });

  if (closeBtn) closeBtn.addEventListener('click', close);
  drawer.querySelectorAll('a, button[data-open-modal]').forEach((el) => el.addEventListener('click', close));
}

function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseInt(el.getAttribute('data-counter'), 10);
      const prefix = el.getAttribute('data-prefix') || '';
      const suffix = el.getAttribute('data-suffix') || '';
      if (isMotionOff()) {
        el.innerText = prefix + target.toLocaleString('en-IN') + suffix;
        obs.unobserve(el);
        return;
      }
      const start = performance.now();
      function tick(now) {
        const p = Math.min((now - start) / 1400, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.innerText = prefix + Math.floor(eased * target).toLocaleString('en-IN') + suffix;
        if (p < 1) requestAnimationFrame(tick);
        else el.innerText = prefix + target.toLocaleString('en-IN') + suffix;
      }
      requestAnimationFrame(tick);
      obs.unobserve(el);
    });
  }, { threshold: 0.25 });
  counters.forEach((c) => obs.observe(c));
}

function initEmiCalculator() {
  const amt = document.getElementById('calcAmount');
  if (!amt) return;
  const down = document.getElementById('calcDown');
  const tenure = document.getElementById('calcTenure');
  const rate = document.getElementById('calcRate');

  function calc() {
    const a = parseFloat(amt.value);
    const d = parseFloat(down.value);
    const y = parseFloat(tenure.value);
    const r = parseFloat(rate.value);

    const vA = document.getElementById('valAmount');
    const vD = document.getElementById('valDown');
    const vT = document.getElementById('valTenure');
    const vR = document.getElementById('valRate');
    if (vA) vA.innerText = '₹' + (a / 100000).toFixed(1) + ' Lakhs';
    if (vD) vD.innerText = '₹' + (d / 100000).toFixed(1) + ' Lakhs';
    if (vT) vT.innerText = y + ' Years';
    if (vR) vR.innerText = r + '%';

    const p = Math.max(0, a - d);
    const mr = r / 12 / 100;
    const m = y * 12;
    const emi = mr > 0 && p > 0 ? (p * mr * Math.pow(1 + mr, m)) / (Math.pow(1 + mr, m) - 1) : p / m;
    const intTotal = Math.max(0, emi * m - p);

    const outEmi = document.getElementById('calcEmiMonthly');
    const outP = document.getElementById('calcPrincipalTotal');
    const outI = document.getElementById('calcInterestTotal');
    if (outEmi) outEmi.innerText = '₹' + Math.round(emi).toLocaleString('en-IN') + '/mo';
    if (outP) outP.innerText = '₹' + (p / 100000).toFixed(2) + ' L';
    if (outI) outI.innerText = '₹' + (intTotal / 100000).toFixed(2) + ' L';
  }

  [amt, down, tenure, rate].forEach((s) => s && s.addEventListener('input', calc));
  calc();
}

const LEAD_TARGET_EMAIL = 'vijay.ka11@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${LEAD_TARGET_EMAIL}`;

function showToastNotification(msg, duration = 4500) {
  let t = document.getElementById('aspireToast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'aspireToast';
    t.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%) translateY(90px);background:#0A0A0A;color:#FFFFFF;border:1px solid #FD4400;box-shadow:0 16px 40px rgba(253,68,0,0.28);padding:14px 22px;border-radius:999px;z-index:100000;display:flex;align-items:center;gap:10px;font-size:14px;font-weight:500;opacity:0;transition:all 0.35s ease;max-width:92vw;';
    document.body.appendChild(t);
  }
  t.innerHTML = `<span style="color:#4ADE80;font-weight:700;">✓</span><span>${msg}</span>`;
  t.style.opacity = '1';
  t.style.transform = 'translateX(-50%) translateY(0)';
  clearTimeout(t._hideTimer);
  t._hideTimer = setTimeout(() => {
    t.style.opacity = '0';
    t.style.transform = 'translateX(-50%) translateY(90px)';
  }, duration);
}

async function submitLeadToEmail(formEl, data, onSuccess) {
  const submitBtn = formEl ? formEl.querySelector('button[type="submit"]') : null;
  const origHtml = submitBtn ? submitBtn.innerHTML : '';
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending Inquiry...';
  }

  const pageName = window.location.pathname.split('/').pop() || 'index.html';
  const subject = `New Lead: ${data.project || 'Aspire Housing'} — ${data.name || 'Inquiry'}`;
  const payload = {
    'Client Name': data.name || 'Interested Buyer',
    'Project / Role': data.project || 'Bengaluru Plotted Developments',
    'Source Page': pageName,
    _subject: subject,
    _template: 'table',
    _captcha: 'false'
  };
  if (data.phone) payload['Phone / WhatsApp'] = data.phone;
  if (data.email) {
    payload.email = data.email;
    payload['Client Email'] = data.email;
  }
  if (data.message) payload['Message / Note'] = data.message;
  if (data.extra && typeof data.extra === 'object') {
    Object.entries(data.extra).forEach(([k, v]) => {
      if (v && !k.startsWith('_') && !['name', 'phone', 'email', 'project', 'message'].includes(k)) {
        payload[k] = v;
      }
    });
  }

  try {
    const res = await fetch(FORMSUBMIT_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(payload)
    });
    const result = await res.json().catch(() => ({}));

    if (res.ok && (result.success === 'true' || result.success === true)) {
      showToastNotification(`Thank you! Your inquiry has been sent to ${LEAD_TARGET_EMAIL}.`);
      if (typeof onSuccess === 'function') onSuccess();
      return;
    }

    if (result.message && /activat/i.test(result.message)) {
      showToastNotification(`One-time activation email sent to ${LEAD_TARGET_EMAIL}. Please click Activate in your inbox once.`, 6500);
      if (typeof onSuccess === 'function') onSuccess();
      return;
    }

    throw new Error(result.message || 'Email delivery failed');
  } catch (err) {
    const bodyLines = [
      `Client Name: ${data.name || 'Interested Buyer'}`,
      data.phone ? `Phone / WhatsApp: ${data.phone}` : '',
      data.email ? `Email: ${data.email}` : '',
      `Project / Role: ${data.project || 'Bengaluru Plotted Developments'}`,
      data.message ? `Message: ${data.message}` : '',
      `Source Page: ${pageName}`
    ].filter(Boolean).join('\n');

    showToastNotification(`Opening email client to send inquiry to ${LEAD_TARGET_EMAIL}...`);
    window.location.href = `mailto:${LEAD_TARGET_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines)}`;
    if (typeof onSuccess === 'function') onSuccess();
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = origHtml;
    }
  }
}

function initModalScheduler() {
  const modal = document.getElementById('siteVisitModal');
  const closeBtn = document.getElementById('closeModalBtn');
  const form = document.getElementById('modalVisitForm');
  const projField = document.getElementById('modalProjectField');
  let triggerRef = null;

  function open(btn) {
    triggerRef = btn;
    const proj = btn ? btn.getAttribute('data-project-name') : '';
    if (proj && projField) {
      let ok = false;
      for (let i = 0; i < projField.options.length; i++) {
        if (projField.options[i].value.toLowerCase().includes(proj.toLowerCase())) {
          projField.selectedIndex = i;
          ok = true;
          break;
        }
      }
      if (!ok) {
        const opt = new Option(proj, proj, true, true);
        projField.add(opt);
      }
    }
    if (modal.showModal) modal.showModal();
    else modal.setAttribute('open', 'true');
    document.documentElement.classList.add('has-dialog');
  }

  function close() {
    if (!modal) return;
    if (modal.close) modal.close();
    else modal.removeAttribute('open');
    document.documentElement.classList.remove('has-dialog');
    if (triggerRef) requestAnimationFrame(() => triggerRef.focus());
  }

  if (modal) {
    document.querySelectorAll('[data-open-modal="visit"]').forEach((b) => {
      b.addEventListener('click', (e) => { e.preventDefault(); open(b); });
    });
    if (closeBtn) closeBtn.addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    modal.addEventListener('close', () => document.documentElement.classList.remove('has-dialog'));
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      submitLeadToEmail(form, {
        project: projField ? projField.value : 'General Inquiry',
        name: form.querySelector('#visitNameInput, input[type="text"]')?.value || '',
        email: form.querySelector('#visitEmailInput, input[type="email"]')?.value || '',
        phone: form.querySelector('#visitPhoneInput, input[type="tel"]')?.value || '',
        message: form.querySelector('textarea')?.value || ''
      }, () => {
        setTimeout(() => { close(); form.reset(); }, 400);
      });
    });
  }

  document.querySelectorAll('form:not(#modalVisitForm)').forEach((f) => {
    f.removeAttribute('onsubmit');
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(f);
      const extra = {};
      fd.forEach((v, k) => { if (typeof v === 'string' && v.trim()) extra[k] = v.trim(); });
      submitLeadToEmail(f, {
        name: fd.get('name') || f.querySelector('input[type="text"]')?.value || 'Interested Buyer',
        phone: fd.get('phone') || f.querySelector('input[type="tel"]')?.value || '',
        email: fd.get('email') || f.querySelector('input[type="email"]')?.value || '',
        project: fd.get('project') || f.querySelector('select')?.value || document.title.split('|')[0].trim(),
        message: fd.get('message') || f.querySelector('textarea')?.value || '',
        extra
      }, () => {
        setTimeout(() => f.reset(), 400);
      });
    });
  });
}

let lastZoomEl = null;

function openPlanLightbox(src, capText, triggerEl = null) {
  const modal = document.getElementById('planLightboxModal');
  const img = document.getElementById('lightboxImg');
  const cap = document.getElementById('lightboxCaption');
  if (!modal || !img || !src) return;
  lastZoomEl = triggerEl || document.activeElement;
  img.src = src;
  if (cap) cap.textContent = capText || 'Full Resolution Architectural Plan';
  if (modal.showModal) modal.showModal();
  else modal.setAttribute('open', 'true');
  document.documentElement.classList.add('has-dialog');
}

function initPlanLightbox() {
  const modal = document.getElementById('planLightboxModal');
  const img = document.getElementById('lightboxImg');
  const closeBtn = document.getElementById('closeLightboxBtn');
  if (!modal || !img) return;

  document.querySelectorAll('[data-zoomable]').forEach((el) => {
    el.addEventListener('click', () => {
      openPlanLightbox(el.getAttribute('data-zoomable') || el.getAttribute('src'), el.getAttribute('data-caption') || el.getAttribute('alt'), el);
    });
  });

  function close() {
    if (modal.close) modal.close();
    else modal.removeAttribute('open');
    img.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
    document.documentElement.classList.remove('has-dialog');
    if (lastZoomEl && lastZoomEl.focus) requestAnimationFrame(() => lastZoomEl.focus());
  }

  if (closeBtn) closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  modal.addEventListener('close', () => { img.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'; document.documentElement.classList.remove('has-dialog'); });
}

/* ==========================================================================
   HOME PAGE SCROLL PROGRESS & STAGGERED REVEAL (DESKTOP + MOBILE)
   ========================================================================== */
function initHomeExperienceEnhancements() {
  const progressBar = document.getElementById('ppScrollProgress');
  if (progressBar) {
    let ticking = false;
    function updateProgress() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.max(0, Math.min(100, (scrollTop / docHeight) * 100));
      progressBar.style.width = `${pct.toFixed(2)}%`;
      ticking = false;
    }
    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateProgress);
      }
    }, { passive: true });
    updateProgress();
  }

  const revealEls = document.querySelectorAll('.pp-about-media, .pp-card, .pp-service-card, .pp-testimonials .testimonial-card');
  if (!revealEls.length) return;

  if (isMotionOff() || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  revealEls.forEach((el, idx) => {
    el.classList.add('pp-reveal');
    el.style.transitionDelay = `${(idx % 3) * 0.06}s`;
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '120px 0px 140px 0px' });

  revealEls.forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight * 1.05) {
      el.classList.add('is-visible');
    } else {
      observer.observe(el);
    }
  });

  // Safety sweep so fast scrolls on mobile never leave any card hidden
  setTimeout(() => {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }, 1200);
}
