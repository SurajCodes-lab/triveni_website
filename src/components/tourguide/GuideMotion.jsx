'use client';

// src/components/tourguide/GuideMotion.jsx
//
// One client island per page, driving every non-WebGL effect in the family.
//
// WHY IT WORKS ON ATTRIBUTES RATHER THAN CHILDREN
// -----------------------------------------------
// Everything this file animates is rendered by server components: the rate
// cards, the licence card, the itinerary rails, the monument flip cards, the
// section reveals. Wrapping each of those in a client component would ship the
// whole page to the browser as a React tree and lose the server rendering that
// makes these pages fast and crawlable.
//
// So this component renders nothing. It mounts once, finds the elements that
// have opted in by carrying a data attribute, and drives them with transforms
// and custom properties. The markup stays server-rendered HTML; the behaviour
// is bolted on afterwards. With JavaScript off, every page is complete and
// static — which is also exactly what a crawler sees.
//
// THE READER'S PREFERENCE IS CHECKED FIRST
// ----------------------------------------
// If prefers-reduced-motion is set, this returns before binding anything, and
// the stylesheet's own reduced-motion block has already neutralised the
// transitions and set revealed elements to visible. Nothing has to be undone.

import { useEffect } from 'react';

export default function GuideMotion() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const cleanups = [];
    const raf = (fn) => requestAnimationFrame(fn);

    // ------------------------------------------------------------------
    // 1. Scroll reveal. Elements come in once and stay in — a reveal that
    //    re-plays on every scroll past is a distraction, not an effect.
    // ------------------------------------------------------------------
    const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
    if (revealEls.length) {
      // ORDER MATTERS, and this is the whole of the no-flash guarantee.
      //
      // The stylesheet leaves data-reveal blocks visible until the root carries
      // data-tg-motion, so the served page is readable with no JavaScript at
      // all. Here we (1) mark everything already on screen as revealed, and
      // only then (2) arm the hidden state. Reversing those two steps would
      // hide the visible part of the page for a frame before bringing it back,
      // which is exactly the flicker the attribute exists to prevent.
      const vh = window.innerHeight;
      revealEls.forEach((el) => {
        const r = el.getBoundingClientRect();
        // Generous margin: anything within a screen and a half counts as "here
        // already", so a fast initial scroll cannot outrun the observer.
        if (r.top < vh * 1.5) el.setAttribute('data-in', '1');
      });

      document.documentElement.setAttribute('data-tg-motion', '1');
      cleanups.push(() => document.documentElement.removeAttribute('data-tg-motion'));

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            // A stagger index lets a row of cards arrive in sequence.
            const delay = Number(el.getAttribute('data-reveal-delay') || 0);
            setTimeout(() => el.setAttribute('data-in', '1'), delay);
            io.unobserve(el);
          });
        },
        { rootMargin: '0px 0px -12% 0px', threshold: 0.08 }
      );
      revealEls.forEach((el) => {
        if (el.getAttribute('data-in') !== '1') io.observe(el);
      });
      cleanups.push(() => io.disconnect());

      // Last-resort safety net. If an observer callback never fires for some
      // element — an edge case in an old engine, a container that never scrolls
      // — the block would stay hidden, which is the failure this whole
      // arrangement exists to rule out. Three seconds after mount, anything
      // still unrevealed is revealed outright.
      const sweep = setTimeout(() => {
        revealEls.forEach((el) => el.setAttribute('data-in', '1'));
      }, 3000);
      cleanups.push(() => clearTimeout(sweep));
    }

    // ------------------------------------------------------------------
    // 2. Pointer tilt. rotateX/rotateY toward the cursor, with the specular
    //    sweep written from the same coordinates so highlight and angle agree.
    // ------------------------------------------------------------------
    const tiltEls = Array.from(document.querySelectorAll('[data-tilt]'));
    tiltEls.forEach((el) => {
      const max = Number(el.getAttribute('data-tilt')) || 7;
      let frame = 0;

      const onMove = (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        cancelAnimationFrame(frame);
        frame = raf(() => {
          const ry = (px - 0.5) * 2 * max;
          const rx = (0.5 - py) * 2 * max;
          el.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(0)`;
          el.style.setProperty('--tg-sheen-x', `${(px * 100).toFixed(1)}%`);
          el.style.setProperty('--tg-sheen-y', `${(py * 100).toFixed(1)}%`);
        });
      };

      const onEnter = () => el.setAttribute('data-tilting', '1');
      const onLeave = () => {
        cancelAnimationFrame(frame);
        el.removeAttribute('data-tilting');
        el.style.transform = '';
      };

      el.addEventListener('pointerenter', onEnter);
      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerleave', onLeave);
      cleanups.push(() => {
        cancelAnimationFrame(frame);
        el.removeEventListener('pointerenter', onEnter);
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerleave', onLeave);
      });
    });

    // ------------------------------------------------------------------
    // 3. Itinerary rails. The vertical line fills as the section passes the
    //    middle of the viewport, so a reader's progress down the day is drawn
    //    for them.
    // ------------------------------------------------------------------
    const rails = Array.from(document.querySelectorAll('[data-rail]'));
    // ------------------------------------------------------------------
    // 4. Hero and section parallax. data-parallax="0.18" moves the element at
    //    18% of scroll speed.
    // ------------------------------------------------------------------
    const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));

    if (rails.length || parallaxEls.length) {
      let ticking = false;
      const onScroll = () => {
        if (ticking) return;
        ticking = true;
        raf(() => {
          const vh = window.innerHeight;

          rails.forEach((el) => {
            const r = el.getBoundingClientRect();
            const span = r.height + vh * 0.5;
            const progress = (vh * 0.72 - r.top) / Math.max(1, span);
            el.style.setProperty('--tg-rail', `${Math.max(0, Math.min(1, progress)) * 100}%`);
          });

          parallaxEls.forEach((el) => {
            const rate = Number(el.getAttribute('data-parallax')) || 0.15;
            const r = el.getBoundingClientRect();
            // Measured from the element's own centre, so it is neutral when
            // centred and symmetric either side.
            const offset = (r.top + r.height / 2 - vh / 2) * rate;
            el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
          });

          ticking = false;
        });
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      cleanups.push(() => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      });
    }

    // ------------------------------------------------------------------
    // 5. Counting figures. A rupee amount counts up once, on entry.
    //    The element's text is the real figure in the server HTML, so a reader
    //    without JavaScript sees the number rather than a zero.
    // ------------------------------------------------------------------
    const counters = Array.from(document.querySelectorAll('[data-count]'));
    if (counters.length) {
      const fmt = new Intl.NumberFormat('en-IN');
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            io.unobserve(el);
            const to = Number(el.getAttribute('data-count'));
            if (!Number.isFinite(to)) return;
            const prefix = el.getAttribute('data-count-prefix') || '';
            const start = performance.now();
            const dur = 900;
            const tick = (now) => {
              const t = Math.min(1, (now - start) / dur);
              // easeOutExpo: fast, then settles, which reads as a price landing.
              const e = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
              el.textContent = prefix + fmt.format(Math.round(to * e));
              if (t < 1) raf(tick);
            };
            raf(tick);
          });
        },
        { threshold: 0.5 }
      );
      counters.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    }

    // ------------------------------------------------------------------
    // 6. Flip cards. Click or keyboard turns the card over; the back face is
    //    in the DOM either way, so its content is never hidden from a crawler
    //    or a screen reader.
    // ------------------------------------------------------------------
    const flips = Array.from(document.querySelectorAll('[data-flip]'));
    flips.forEach((el) => {
      const toggle = () => {
        const on = el.getAttribute('data-flipped') === '1';
        el.setAttribute('data-flipped', on ? '0' : '1');
        el.setAttribute('aria-pressed', on ? 'false' : 'true');
      };
      const onKey = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      };
      el.addEventListener('click', toggle);
      el.addEventListener('keydown', onKey);
      cleanups.push(() => {
        el.removeEventListener('click', toggle);
        el.removeEventListener('keydown', onKey);
      });
    });

    return () => cleanups.forEach((fn) => {
      try {
        fn();
      } catch {
        /* best-effort teardown */
      }
    });
  }, []);

  return null;
}
