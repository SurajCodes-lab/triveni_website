'use client';

// src/components/tourguide/GuideScene.jsx
//
// The WebGL layer behind a guide-page hero.
//
// WHAT IT IS
// ----------
// The city's own photograph, pushed into three dimensions: the image is sampled
// through a shader that displaces it against a flow field, so the foreground and
// the sky drift at different rates as you move the pointer and scroll. Over it
// sits a field of accent-coloured motes at real depth, a palette-tinted
// volumetric wash, chromatic separation that increases toward the frame edge,
// and animated grain. The camera itself orbits a couple of degrees to the
// pointer, which is what makes the photograph feel like a space rather than a
// picture.
//
// HOW IT LOADS
// ------------
// The hero is complete, server-rendered HTML with a real <Image> in it before
// this file is ever requested. The canvas is dynamically imported after mount,
// decodes the texture, and only then fades itself in over the static photograph
// it is replacing. So the page paints immediately, looks finished at once, and
// becomes dimensional a moment later. If WebGL is unavailable, the import fails
// or the reader has asked for reduced motion, the static hero simply stays —
// there is no fallback to build because the fallback is the default state.
//
// WHAT IT COSTS, AND WHAT THAT BUYS
// ---------------------------------
// The loop is bound to visibility: an IntersectionObserver stops it the moment
// the hero scrolls away, and a visibilitychange handler stops it when the tab is
// backgrounded, so a reader who scrolls past in two seconds pays for two seconds
// of GPU. Device pixel ratio is capped at 1.6 and the mote count scales with
// viewport area, so a mid-range phone draws a quarter of what a desktop does.

import { useEffect, useRef } from 'react';

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// The photographic shader. Three things happen here, in order: the UV is warped
// by a slow flow field whose amplitude is driven by pointer and scroll, the
// warped UV is sampled three times at slightly different offsets to separate the
// colour channels toward the edge of the frame, and the result is graded into the
// city's palette and grained.
const FRAG = /* glsl */ `
  precision highp float;

  uniform sampler2D uTex;
  uniform vec2  uRes;        // canvas size in px
  uniform vec2  uTexRes;     // texture size in px, for cover-fit
  uniform vec2  uPointer;    // -1..1
  uniform float uTime;
  uniform float uScroll;     // 0..1 through the hero
  uniform float uIntro;      // 0..1 fade-in
  uniform vec3  uAccent;
  uniform vec3  uInk;
  uniform float uDepth;      // displacement strength

  varying vec2 vUv;

  // Cheap value noise. Two octaves is plenty for a flow field this slow.
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    return noise(p) * 0.65 + noise(p * 2.07) * 0.35;
  }

  // object-fit: cover, in UV space.
  vec2 coverUv(vec2 uv, vec2 res, vec2 texRes) {
    float rCanvas = res.x / res.y;
    float rTex    = texRes.x / texRes.y;
    vec2 s = rCanvas > rTex
      ? vec2(1.0, rTex / rCanvas)
      : vec2(rCanvas / rTex, 1.0);
    return (uv - 0.5) * s + 0.5;
  }

  void main() {
    vec2 uv = coverUv(vUv, uRes, uTexRes);

    // Pull the frame slightly up as the hero scrolls, the way a long lens does.
    uv.y += uScroll * 0.055;

    // A depth proxy: luminance is a poor depth map, but the vertical gradient of
    // a landscape photograph is a good one — sky far, ground near. Combined with
    // the flow field it reads convincingly as parallax without a real depth pass.
    float depthMask = smoothstep(0.08, 0.92, vUv.y);
    float flow = fbm(uv * 2.4 + vec2(uTime * 0.016, uTime * -0.011));

    vec2 drift = vec2(
      (uPointer.x * 0.5 + (flow - 0.5) * 0.35) * uDepth,
      (uPointer.y * 0.34 + (flow - 0.5) * 0.22) * uDepth
    );

    // Near things move more than far things. That inversion is the whole effect.
    uv += drift * mix(0.35, 1.0, depthMask);

    // Chromatic separation, zero at the centre and rising to the corners.
    float r = length(vUv - 0.5);
    vec2 ca = normalize(vUv - 0.5 + 1e-5) * r * r * 0.0075;

    vec3 col;
    col.r = texture2D(uTex, uv + ca).r;
    col.g = texture2D(uTex, uv).g;
    col.b = texture2D(uTex, uv - ca).b;

    // Grade toward the city's ink in the shadows and its accent in the lights,
    // so the photograph belongs to the same palette as the page around it.
    float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col = mix(col, uInk, (1.0 - lum) * 0.34);
    col += uAccent * pow(lum, 2.4) * 0.22;

    // A soft volumetric wash from the upper right, drifting with the pointer.
    vec2 lampPos = vec2(0.78 + uPointer.x * 0.06, 0.18 + uPointer.y * 0.05);
    float lamp = 1.0 - smoothstep(0.0, 0.72, length((vUv - lampPos) * vec2(1.0, 1.25)));
    col += uAccent * lamp * 0.3;

    // Vignette.
    col *= 1.0 - smoothstep(0.42, 1.08, r) * 0.78;

    // Animated grain, which hides the banding the gradients above would show.
    float grain = hash(vUv * uRes + fract(uTime) * 311.0) - 0.5;
    col += grain * 0.035;

    gl_FragColor = vec4(col, uIntro);
  }
`;

const MOTE_VERT = /* glsl */ `
  attribute float aSize;
  attribute float aSeed;
  uniform float uTime;
  uniform vec2  uPointer;
  uniform float uPx;
  varying float vFade;

  void main() {
    vec3 p = position;

    // Each mote drifts on its own slow lissajous, seeded so the field never
    // looks like it is pulsing in unison.
    p.x += sin(uTime * 0.14 + aSeed * 6.283) * 0.42;
    p.y += cos(uTime * 0.11 + aSeed * 4.712) * 0.34 + uTime * 0.021;
    p.z += sin(uTime * 0.09 + aSeed * 2.094) * 0.3;

    // Wrap vertically so the field never empties.
    p.y = mod(p.y + 3.0, 6.0) - 3.0;

    // Parallax: motes nearer the camera answer the pointer harder.
    float near = smoothstep(-3.0, 1.5, p.z);
    p.xy += uPointer * mix(0.08, 0.6, near);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);

    // Depth of field: fade and shrink the far ones.
    vFade = smoothstep(-4.2, 0.4, mv.z) * 0.9 + 0.1;

    gl_PointSize = aSize * uPx * (3.4 / max(0.3, -mv.z));
    gl_Position = projectionMatrix * mv;
  }
`;

const MOTE_FRAG = /* glsl */ `
  precision mediump float;
  uniform vec3  uAccent;
  uniform float uIntro;
  varying float vFade;

  void main() {
    // Round, soft-edged sprite with a hot core. No texture request.
    vec2 d = gl_PointCoord - 0.5;
    float r = length(d);
    if (r > 0.5) discard;
    float a = pow(1.0 - r * 2.0, 2.2);
    gl_FragColor = vec4(uAccent + a * 0.35, a * vFade * 0.72 * uIntro);
  }
`;

function hexToRgb(hex) {
  const h = String(hex || '#ffffff').replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(full, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export default function GuideScene({
  image,
  accent = '#FACF2D',
  ink = '#161412',
  depth = 0.04,
  motes = true,
  className = '',
}) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || !image) return;

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let disposed = false;
    const cleanups = [];

    (async () => {
      let THREE;
      try {
        THREE = await import('three');
      } catch {
        return; // the static hero stays, which is a perfectly good hero
      }
      if (disposed) return;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: false,
          powerPreference: 'high-performance',
        });
      } catch {
        return; // no WebGL on this device
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      renderer.setPixelRatio(dpr);
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.style.cssText =
        'position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity 900ms ease';
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
      camera.position.set(0, 0, 3.2);

      const accentRgb = hexToRgb(accent);
      const inkRgb = hexToRgb(ink);

      // ---- the photographic plane ----
      const texture = await new Promise((resolve) => {
        const loader = new THREE.TextureLoader();
        loader.setCrossOrigin('anonymous');
        loader.load(image, resolve, undefined, () => resolve(null));
      });
      if (disposed || !texture) {
        renderer.dispose();
        renderer.domElement.remove();
        return;
      }

      texture.colorSpace = THREE.SRGBColorSpace;
      texture.minFilter = THREE.LinearFilter;
      texture.generateMipmaps = false;
      texture.wrapS = THREE.ClampToEdgeWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;

      const planeUniforms = {
        uTex: { value: texture },
        uRes: { value: new THREE.Vector2(1, 1) },
        uTexRes: {
          value: new THREE.Vector2(
            texture.image?.width || 1600,
            texture.image?.height || 900
          ),
        },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uIntro: { value: 0 },
        uAccent: { value: new THREE.Vector3(...accentRgb) },
        uInk: { value: new THREE.Vector3(...inkRgb) },
        uDepth: { value: depth },
      };

      // A plane sized to exactly fill the frustum at z=0, so the shader can do
      // its own cover-fit in UV space and the geometry never needs resizing.
      const fovTan = Math.tan((camera.fov * Math.PI) / 360);
      const planeH = 2 * fovTan * camera.position.z;
      const planeMat = new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        uniforms: planeUniforms,
        transparent: true,
        depthWrite: false,
      });
      const planeGeo = new THREE.PlaneGeometry(1, 1);
      const plane = new THREE.Mesh(planeGeo, planeMat);
      scene.add(plane);

      // ---- the mote field ----
      let moteMat = null;
      let moteGeo = null;
      let moteUniforms = null;
      if (motes) {
        const area = window.innerWidth * window.innerHeight;
        const count = Math.round(Math.max(90, Math.min(420, area / 5200)));
        const pos = new Float32Array(count * 3);
        const size = new Float32Array(count);
        const seed = new Float32Array(count);
        for (let i = 0; i < count; i++) {
          pos[i * 3] = (Math.random() - 0.5) * 9;
          pos[i * 3 + 1] = (Math.random() - 0.5) * 6;
          pos[i * 3 + 2] = -Math.random() * 4.2 + 0.6;
          size[i] = 0.5 + Math.random() * 1.9;
          seed[i] = Math.random();
        }
        moteGeo = new THREE.BufferGeometry();
        moteGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        moteGeo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
        moteGeo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));

        moteUniforms = {
          uTime: { value: 0 },
          uPointer: { value: new THREE.Vector2(0, 0) },
          uPx: { value: dpr },
          uAccent: { value: new THREE.Vector3(...accentRgb) },
          uIntro: { value: 0 },
        };
        moteMat = new THREE.ShaderMaterial({
          vertexShader: MOTE_VERT,
          fragmentShader: MOTE_FRAG,
          uniforms: moteUniforms,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });
        scene.add(new THREE.Points(moteGeo, moteMat));
      }

      // ---- sizing ----
      const resize = () => {
        const w = host.clientWidth || window.innerWidth;
        const h = host.clientHeight || window.innerHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        const aspect = w / h;
        plane.scale.set(planeH * aspect, planeH, 1);
        planeUniforms.uRes.value.set(w * dpr, h * dpr);
      };
      resize();

      const ro = new ResizeObserver(resize);
      ro.observe(host);
      cleanups.push(() => ro.disconnect());

      // ---- input ----
      // Targets are lerped toward rather than applied, so a fast pointer sweep
      // reads as weight instead of a jump.
      const target = { x: 0, y: 0 };
      const current = { x: 0, y: 0 };

      const onPointer = (e) => {
        const r = host.getBoundingClientRect();
        target.x = ((e.clientX - r.left) / r.width) * 2 - 1;
        target.y = -(((e.clientY - r.top) / r.height) * 2 - 1);
      };
      const onLeave = () => {
        target.x = 0;
        target.y = 0;
      };
      window.addEventListener('pointermove', onPointer, { passive: true });
      host.addEventListener('pointerleave', onLeave);
      cleanups.push(() => window.removeEventListener('pointermove', onPointer));
      cleanups.push(() => host.removeEventListener('pointerleave', onLeave));

      // On a touch device there is no pointer to track, so the device's own
      // orientation drives the parallax instead. Opt-in only: iOS requires a
      // permission prompt for this and we never ask for one.
      const onTilt = (e) => {
        if (e.gamma == null || e.beta == null) return;
        target.x = Math.max(-1, Math.min(1, e.gamma / 28));
        target.y = Math.max(-1, Math.min(1, (e.beta - 42) / -28));
      };
      if (window.matchMedia('(hover: none)').matches && typeof DeviceOrientationEvent !== 'undefined') {
        window.addEventListener('deviceorientation', onTilt, { passive: true });
        cleanups.push(() => window.removeEventListener('deviceorientation', onTilt));
      }

      let scrollT = 0;
      const onScroll = () => {
        const r = host.getBoundingClientRect();
        scrollT = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height)));
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      cleanups.push(() => window.removeEventListener('scroll', onScroll));

      // ---- the loop, bound to visibility ----
      let raf = 0;
      let running = false;
      let t0 = performance.now();
      let intro = 0;

      const frame = (now) => {
        if (disposed) return;
        const t = (now - t0) / 1000;

        current.x += (target.x - current.x) * 0.055;
        current.y += (target.y - current.y) * 0.055;

        intro = Math.min(1, intro + 0.02);

        planeUniforms.uTime.value = t;
        planeUniforms.uPointer.value.set(current.x, current.y);
        planeUniforms.uScroll.value = scrollT;
        planeUniforms.uIntro.value = intro;

        if (moteUniforms) {
          moteUniforms.uTime.value = t;
          moteUniforms.uPointer.value.set(current.x, current.y);
          moteUniforms.uIntro.value = intro;
        }

        // The camera orbit. Two degrees, and it does more for the sense of
        // depth than any of the shader work above.
        camera.position.x = current.x * 0.12;
        camera.position.y = current.y * 0.09;
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
        raf = requestAnimationFrame(frame);
      };

      const start = () => {
        if (running || disposed) return;
        running = true;
        t0 = performance.now() - 1000 * planeUniforms.uTime.value;
        raf = requestAnimationFrame(frame);
      };
      const stop = () => {
        running = false;
        cancelAnimationFrame(raf);
      };

      const io = new IntersectionObserver(
        ([entry]) => (entry.isIntersecting ? start() : stop()),
        { threshold: 0 }
      );
      io.observe(host);
      cleanups.push(() => io.disconnect());

      const onVis = () => (document.hidden ? stop() : start());
      document.addEventListener('visibilitychange', onVis);
      cleanups.push(() => document.removeEventListener('visibilitychange', onVis));

      // Fade the canvas in over the static photograph it replaces.
      requestAnimationFrame(() => {
        if (!disposed) renderer.domElement.style.opacity = '1';
      });

      cleanups.push(() => {
        stop();
        texture.dispose();
        planeGeo.dispose();
        planeMat.dispose();
        moteGeo?.dispose();
        moteMat?.dispose();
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
          /* teardown is best-effort */
        }
      });
    };
  }, [image, accent, ink, depth, motes]);

  return <div ref={hostRef} aria-hidden="true" className={className} />;
}
