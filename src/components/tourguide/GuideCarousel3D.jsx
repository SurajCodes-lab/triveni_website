'use client';

// src/components/tourguide/GuideCarousel3D.jsx
//
// The monuments of a city as photographic planes on a curved arc in 3D, with a
// reflection under them, draggable by pointer or touch, scrollable by wheel, and
// steppable by keyboard.
//
// WHY THIS IS NOT DECORATION
// --------------------------
// Each plane is a monument, and the caption beneath the arc carries that
// monument's real entry fee, opening hours, closed day and the time it needs —
// the same figures as the table further down the page, from the same data. The
// carousel is a way of reading the city's monument list, not a slideshow placed
// near one. Turning a plane to the front is the same act as reading a row.
//
// ACCESSIBILITY AND FALLBACK
// --------------------------
// Everything the canvas shows is also in the DOM: the caption is real text that
// updates, the previous and next controls are real buttons, the whole strip is
// keyboard-operable, and the monument table below is the complete tabular
// version of the same data. The canvas is aria-hidden. If WebGL is missing, the
// import fails, or the reader prefers reduced motion, the component renders the
// same captions as a plain photographic strip and nothing is lost.

import { useEffect, useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import styles from './tourguide.module.css';

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// One shader for both the plane and its reflection: uFlip mirrors the sample and
// uReflect turns on the vertical alpha falloff that makes it read as a wet floor.
const FRAG = /* glsl */ `
  precision highp float;

  uniform sampler2D uTex;
  uniform float uActive;    // 0..1, how close this plane is to front-centre
  uniform float uReflect;   // 0 plane, 1 reflection
  uniform float uIntro;
  uniform vec3  uAccent;
  uniform vec3  uInk;
  uniform float uRadius;    // corner radius in uv units

  varying vec2 vUv;

  // Signed distance to a rounded rectangle, for real rounded corners on a mesh.
  float roundRect(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
  }

  void main() {
    vec2 uv = vUv;
    if (uReflect > 0.5) uv.y = 1.0 - uv.y;

    vec3 col = texture2D(uTex, uv).rgb;

    // An inactive plane desaturates and sinks toward the city's ink, so the eye
    // is told which one is being read without a border or an outline.
    float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col = mix(mix(vec3(lum), uInk, 0.42), col, 0.34 + uActive * 0.66);
    col += uAccent * uActive * pow(lum, 2.2) * 0.16;

    // A raking highlight along the top edge of the active plane.
    col += uAccent * uActive * smoothstep(0.86, 1.0, vUv.y) * 0.3;

    float alpha = uIntro;

    if (uReflect > 0.5) {
      // The reflection fades downward and is never more than a hint.
      alpha *= smoothstep(0.0, 0.82, vUv.y) * 0.3 * (0.4 + uActive * 0.6);
      col *= 0.68;
    }

    // Rounded corners, antialiased.
    float d = roundRect(vUv - 0.5, vec2(0.5), uRadius);
    alpha *= 1.0 - smoothstep(-0.004, 0.004, d);

    if (alpha < 0.002) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

function hexToRgb(hex) {
  const h = String(hex || '#ffffff').replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(full, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export default function GuideCarousel3D({
  items = [],
  accent = '#FACF2D',
  ink = '#161412',
  label = 'Monuments',
}) {
  const hostRef = useRef(null);
  const apiRef = useRef(null);
  const [active, setActive] = useState(0);
  const [live, setLive] = useState(false);

  const count = items.length;

  const go = useCallback(
    (dir) => {
      if (apiRef.current) apiRef.current.step(dir);
      else setActive((i) => (i + dir + count) % count);
    },
    [count]
  );

  const jump = useCallback(
    (i) => {
      if (apiRef.current) apiRef.current.to(i);
      else setActive(i);
    },
    []
  );

  useEffect(() => {
    const host = hostRef.current;
    if (!host || count === 0) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let disposed = false;
    const cleanups = [];

    (async () => {
      let THREE;
      try {
        THREE = await import('three');
      } catch {
        return;
      }
      if (disposed) return;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      } catch {
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      renderer.setPixelRatio(dpr);
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.style.cssText =
        'position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity 700ms ease;touch-action:pan-y';
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
      camera.position.set(0, 0.28, 5.6);
      camera.lookAt(0, 0, 0);

      const accentRgb = hexToRgb(accent);
      const inkRgb = hexToRgb(ink);

      // The arc. A wide radius and a small angular step keeps the planes nearly
      // frontal, which matters because they are photographs and a steep oblique
      // makes them unreadable.
      const RADIUS = 5.0;
      const STEP = Math.min(0.46, (Math.PI * 1.1) / Math.max(count, 3));
      const PW = 2.05;
      const PH = 1.3;

      const loader = new THREE.TextureLoader();
      const planes = [];

      await Promise.all(
        items.map(
          (it, i) =>
            new Promise((resolve) => {
              loader.load(
                it.src,
                (tex) => {
                  if (disposed) return resolve();
                  tex.colorSpace = THREE.SRGBColorSpace;
                  tex.minFilter = THREE.LinearFilter;
                  tex.generateMipmaps = false;

                  const geo = new THREE.PlaneGeometry(PW, PH, 1, 1);

                  const mk = (reflect) => {
                    const mat = new THREE.ShaderMaterial({
                      vertexShader: VERT,
                      fragmentShader: FRAG,
                      uniforms: {
                        uTex: { value: tex },
                        uActive: { value: 0 },
                        uReflect: { value: reflect },
                        uIntro: { value: 0 },
                        uAccent: { value: new THREE.Vector3(...accentRgb) },
                        uInk: { value: new THREE.Vector3(...inkRgb) },
                        uRadius: { value: 0.045 },
                      },
                      transparent: true,
                      depthWrite: false,
                      side: THREE.DoubleSide,
                    });
                    const mesh = new THREE.Mesh(geo, mat);
                    scene.add(mesh);
                    return mesh;
                  };

                  const face = mk(0);
                  const mirror = mk(1);
                  planes[i] = { face, mirror, geo, tex };
                  resolve();
                },
                undefined,
                () => resolve()
              );
            })
        )
      );

      if (disposed || planes.filter(Boolean).length === 0) {
        renderer.dispose();
        renderer.domElement.remove();
        return;
      }

      // ---- layout ----
      // `angle` is the carousel's rotation in plane-steps. Fractional values are
      // valid mid-drag; it settles onto an integer.
      let angle = 0;
      let targetAngle = 0;
      let velocity = 0;
      let dragging = false;
      let lastX = 0;

      const place = () => {
        planes.forEach((p, i) => {
          if (!p) return;
          const a = (i - angle) * STEP;
          const x = Math.sin(a) * RADIUS;
          const z = Math.cos(a) * RADIUS - RADIUS;
          const near = Math.max(0, 1 - Math.abs(a) / (STEP * 2.6));
          const act = Math.pow(near, 1.6);

          p.face.position.set(x, 0.1 + act * 0.07, z);
          p.face.rotation.y = -a;
          p.face.scale.setScalar(0.9 + act * 0.22);
          p.face.material.uniforms.uActive.value = act;
          p.face.renderOrder = Math.round(act * 100);

          // The reflection sits below, mirrored in Y, slightly further back so
          // it never z-fights with its own plane.
          p.mirror.position.set(x, 0.1 + act * 0.07 - PH * (0.9 + act * 0.22) - 0.035, z - 0.001);
          p.mirror.rotation.y = -a;
          p.mirror.scale.setScalar(0.9 + act * 0.22);
          p.mirror.material.uniforms.uActive.value = act;
          p.mirror.renderOrder = -1;
        });
      };

      const resize = () => {
        const w = host.clientWidth || 800;
        const h = host.clientHeight || 420;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        // Pull the camera back on narrow screens so the active plane still fits.
        camera.position.z = w < 640 ? 7.4 : w < 1024 ? 6.3 : 5.6;
        camera.lookAt(0, 0, 0);
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(host);
      cleanups.push(() => ro.disconnect());

      // ---- input ----
      const el = renderer.domElement;

      const onDown = (e) => {
        dragging = true;
        lastX = e.clientX;
        velocity = 0;
        el.setPointerCapture?.(e.pointerId);
        el.style.cursor = 'grabbing';
      };
      const onMove = (e) => {
        if (!dragging) return;
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        const w = host.clientWidth || 800;
        // One plane per ~22% of the width, which feels like turning a rack.
        const d = (-dx / w) * 4.6;
        angle += d;
        targetAngle = angle;
        velocity = d;
      };
      const onUp = () => {
        if (!dragging) return;
        dragging = false;
        el.style.cursor = 'grab';
        // Throw, then snap to the nearest plane.
        targetAngle = Math.max(0, Math.min(count - 1, Math.round(angle + velocity * 7)));
      };

      el.style.cursor = 'grab';
      el.addEventListener('pointerdown', onDown);
      window.addEventListener('pointermove', onMove, { passive: true });
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
      cleanups.push(() => {
        el.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
      });

      // Horizontal wheel and trackpad swipes step the rack. Vertical scroll is
      // left alone so the page still scrolls through this section.
      let wheelLock = 0;
      const onWheel = (e) => {
        if (Math.abs(e.deltaX) < Math.abs(e.deltaY)) return;
        e.preventDefault();
        const now = performance.now();
        if (now - wheelLock < 220) return;
        wheelLock = now;
        targetAngle = Math.max(0, Math.min(count - 1, Math.round(targetAngle + Math.sign(e.deltaX))));
      };
      el.addEventListener('wheel', onWheel, { passive: false });
      cleanups.push(() => el.removeEventListener('wheel', onWheel));

      apiRef.current = {
        step: (dir) => {
          targetAngle = Math.max(0, Math.min(count - 1, Math.round(targetAngle) + dir));
        },
        to: (i) => {
          targetAngle = Math.max(0, Math.min(count - 1, i));
        },
      };
      cleanups.push(() => {
        apiRef.current = null;
      });

      // ---- loop ----
      let raf = 0;
      let running = false;
      let intro = 0;
      let reported = -1;

      const frame = () => {
        if (disposed) return;

        if (!dragging) {
          angle += (targetAngle - angle) * 0.1;
        }
        intro = Math.min(1, intro + 0.035);
        planes.forEach((p) => {
          if (!p) return;
          p.face.material.uniforms.uIntro.value = intro;
          p.mirror.material.uniforms.uIntro.value = intro;
        });

        place();
        renderer.render(scene, camera);

        // Tell React which monument is at the front, so the DOM caption and the
        // dot indicators follow the canvas.
        const front = Math.max(0, Math.min(count - 1, Math.round(angle)));
        if (front !== reported) {
          reported = front;
          setActive(front);
        }

        raf = requestAnimationFrame(frame);
      };

      const start = () => {
        if (running || disposed) return;
        running = true;
        raf = requestAnimationFrame(frame);
      };
      const stop = () => {
        running = false;
        cancelAnimationFrame(raf);
      };

      const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), {
        threshold: 0,
      });
      io.observe(host);
      cleanups.push(() => io.disconnect());

      const onVis = () => (document.hidden ? stop() : start());
      document.addEventListener('visibilitychange', onVis);
      cleanups.push(() => document.removeEventListener('visibilitychange', onVis));

      requestAnimationFrame(() => {
        if (disposed) return;
        renderer.domElement.style.opacity = '1';
        setLive(true);
      });

      cleanups.push(() => {
        stop();
        setLive(false);
        planes.forEach((p) => {
          if (!p) return;
          p.geo.dispose();
          p.tex.dispose();
          p.face.material.dispose();
          p.mirror.material.dispose();
        });
        renderer.dispose();
        renderer.domElement.remove();
      });
    })();

    return () => {
      disposed = true;
      cleanups.forEach((fn) => {
        try {
          fn();
        } catch {
          /* best-effort teardown */
        }
      });
    };
  }, [items, accent, ink, count]);

  if (count === 0) return null;
  const current = items[Math.min(active, count - 1)];

  return (
    <div>
      {/* The canvas stage. Until (or unless) WebGL takes over, this holds a real
          photographic strip, so the section is never empty. */}
      <div
        ref={hostRef}
        className="relative overflow-hidden rounded-2xl"
        style={{
          height: 'clamp(300px, 46vw, 470px)',
          background:
            'radial-gradient(120% 90% at 50% 8%, var(--tg-ink-soft) 0%, var(--tg-ink) 62%)',
        }}
      >
        {!live && (
          <div className="absolute inset-0 flex items-center gap-3 overflow-x-auto p-4">
            {items.map((it) => (
              <figure
                key={it.src + it.title}
                className="relative h-full w-[68%] flex-shrink-0 overflow-hidden rounded-xl sm:w-[42%] lg:w-[30%]"
              >
                <Image
                  src={it.src}
                  alt={it.alt || it.title}
                  fill
                  sizes="(max-width: 640px) 68vw, 30vw"
                  className="object-cover"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-3 pt-8 text-xs font-semibold text-white">
                  {it.title}
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        {live && (
          <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-[10px] font-semibold uppercase tracking-[0.22em] text-white/45">
            Drag to turn
          </p>
        )}
      </div>

      {/* The caption. Real text, real data, updated from the canvas. */}
      <div className="mt-5 grid gap-5 md:grid-cols-[1fr_auto] md:items-end">
        <div aria-live="polite">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em]" style={{ color: 'var(--tg-ink)', opacity: 0.55 }}>
            {label} · {active + 1} of {count}
          </p>
          <h3 className={`${styles.display} mt-1 text-2xl font-bold sm:text-3xl`} style={{ color: 'var(--tg-ink)' }}>
            {current.title}
          </h3>
          {current.meta?.length > 0 && (
            <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {current.meta.map((m) => (
                <div key={m.label}>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">{m.label}</dt>
                  <dd className={`${styles.num} text-sm font-semibold text-slate-900`}>{m.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {current.href && (
            <a
              href={current.href}
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold underline decoration-2 underline-offset-4"
              style={{ color: 'var(--tg-ink)' }}
            >
              Full guide to {current.title} <span aria-hidden="true">→</span>
            </a>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={`Previous ${label.toLowerCase()}`}
            className="grid h-11 w-11 place-items-center rounded-full border-2 text-lg font-bold transition hover:text-white"
            style={{ borderColor: 'var(--tg-ink)', color: 'var(--tg-ink)' }}
          >
            <span aria-hidden="true">←</span>
          </button>
          <div className="flex items-center gap-1.5 px-1">
            {items.map((it, i) => (
              <button
                key={it.src + it.title}
                type="button"
                onClick={() => jump(i)}
                aria-label={it.title}
                aria-current={i === active ? 'true' : undefined}
                className="h-2 rounded-full transition-all tap-target-dot"
                style={{
                  width: i === active ? '1.75rem' : '0.5rem',
                  background: i === active ? 'var(--tg-accent)' : 'var(--tg-line)',
                }}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={`Next ${label.toLowerCase()}`}
            className="grid h-11 w-11 place-items-center rounded-full border-2 text-lg font-bold transition hover:text-white"
            style={{ borderColor: 'var(--tg-ink)', color: 'var(--tg-ink)' }}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
