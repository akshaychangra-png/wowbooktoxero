'use client';

import { useEffect, useRef, useState } from 'react';
import { drawScreen } from '@/components/home/screen';

// The iPhone 16 model ("iPhone 16 - Free" by Wes on Sketchfab, Sketchfab Standard licence), driven by scroll.
// Each stage reads the scroll progress of its closest [data-phone-track] section and poses the phone with a
// pose function, the way the reference video moves its phone: rise from below, hold while panels slide in,
// then dive into the screen (variant "dive"), or swing diagonally behind a headline (variant "swing").
// three.js and the 2.5 MB model load only when the section comes near the viewport.

const MODEL = '/models/iphone-16.glb';
const PHONE_H = 14.74;
const SCREEN = { w: 6.527, h: 14.085 };
const TEX_W = 648, TEX_H = Math.round(TEX_W * SCREEN.h / SCREEN.w);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOut = t => 1 - Math.pow(1 - t, 3);
const easeInOut = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

let modelPromise;
function loadModel() {
  modelPromise ??= Promise.all([
    import('three'),
    import('three/examples/jsm/loaders/GLTFLoader.js'),
    import('three/examples/jsm/environments/RoomEnvironment.js'),
  ]).then(([THREE, { GLTFLoader }, { RoomEnvironment }]) => new Promise((resolve, reject) => {
    new GLTFLoader().load(MODEL, gltf => {
      const root = gltf.scene;
      root.updateMatrixWorld(true);
      const hsl = {};
      root.traverse(o => {
        if (!o.isMesh) return;
        o.frustumCulled = false;
        // Recolour the teal finish to the brand's ultramarine/cobalt.
        const m = o.material;
        if (m?.color && o.name !== 'Object_18') {
          m.color.getHSL(hsl);
          if (hsl.h > 0.4 && hsl.h < 0.56 && hsl.s > 0.08) m.color.setHSL(0.625, Math.min(1, hsl.s * 1.9 + 0.12), clamp(hsl.l * 0.95, 0.05, 0.6));
        }
        if (o.name === 'Object_18') {
          // Planar UVs from world x/y, so any canvas maps straight onto the display.
          const g = o.geometry, pos = g.attributes.position, v = new THREE.Vector3();
          const uv = new Float32Array(pos.count * 2);
          for (let i = 0; i < pos.count; i++) {
            v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld);
            uv[i * 2] = (v.x + SCREEN.w / 2) / SCREEN.w;
            uv[i * 2 + 1] = (v.y + SCREEN.h / 2) / SCREEN.h;
          }
          g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
        }
      });
      const box = new THREE.Box3().setFromObject(root);
      resolve({ THREE, RoomEnvironment, root, center: box.getCenter(new THREE.Vector3()) });
    }, undefined, reject);
  }));
  return modelPromise;
}

// Poses take progress p (0..1) and the view size in world units, and return the phone's transform.
const poses = {
  // Timeline (p): 0-.25 rise, .16-.46 migration runs while panels show, .45-.68 zoom into the screen.
  // During the zoom the app scrolls up and a light sheet rises inside the screen (the DOM overlay
  // [data-screen], clipped to the screen's projected rectangle) carrying the next section's content.
  dive(p, view, mobile) {
    const rise = easeOut(clamp(p / 0.25));
    // Zoom in two stages, as in the reference: first the screen grows until it fills the height (bezels
    // still visible at the sides while the sheet rises), then it stretches sideways and the bezels slide out.
    const z1 = easeInOut(clamp((p - 0.45) / 0.15));
    const z2 = easeInOut(clamp((p - 0.6) / 0.1));
    const holdY = mobile ? -view.h * 0.06 : -view.h * 0.1;
    const s1 = view.h * 1.04 / SCREEN.h;
    const wide = Math.max(s1, view.w * 1.14 / SCREEN.w);
    const s = lerp(lerp(0.82, 1, rise), s1, z1);
    return {
      x: 0,
      y: lerp(lerp(-view.h * 0.95, holdY, rise), 0, z1),
      rx: lerp(lerp(0.5, 0.06, rise), 0, z1),
      ry: lerp(lerp(-0.75, -0.12, rise), 0, z1),
      rz: lerp(lerp(0.22, 0.02, rise), 0, z1),
      s,
      sx: lerp(s, wide, z2),
      bob: 1 - clamp(z1 * 3),
      progress: clamp((p - 0.16) / 0.285),
      scroll: easeInOut(clamp((p - 0.46) / 0.13)),
      sheet: easeInOut(clamp((p - 0.47) / 0.13)),
      wash: 0,
    };
  },
  // Swings up from below with a tilt, settles upright-ish as the section centres, keeps a slow drift after.
  swing(p, view) {
    const t = easeOut(clamp((p - 0.08) / 0.42));
    const after = clamp((p - 0.5) / 0.5);
    return {
      x: 0,
      y: lerp(-view.h * 0.9, -view.h * 0.03, t) + after * view.h * 0.06,
      rx: lerp(0.55, 0.08, t),
      ry: lerp(1.1, -0.38, t) - after * 0.2,
      rz: lerp(0.5, -0.08, t) - after * 0.06,
      s: 0.84,
      bob: t,
      progress: 1,
      scroll: 0,
      sheet: 0,
      wash: 0,
    };
  },
};

function trackProgress(el, mode) {
  if (el.dataset.done) return 1;   // a section that has played once stays at its end
  if (el.dataset.autoplaying !== undefined) return clamp(parseFloat(el.style.getPropertyValue('--p')) || 0); // timed run (home-motion.js)
  const r = el.getBoundingClientRect(), vh = window.innerHeight;
  if (mode === 'pin') return clamp(-r.top / Math.max(1, r.height - vh));
  return clamp((vh - r.top) / (vh + r.height));
}

export default function PhoneStage({ variant = 'dive', screen = 'migrate', className = '' }) {
  const host = useRef(null);
  const [state, setState] = useState('idle');

  useEffect(() => {
    const el = host.current;
    const track = el?.closest('[data-phone-track]');
    if (!el || !track) return;
    const mode = track.dataset.phoneTrack;
    // data-phone-skip="<media query>": no phone (and no three.js download) where the query matches.
    if (track.dataset.phoneSkip && matchMedia(track.dataset.phoneSkip).matches) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let disposed = false, visible = false, raf = 0, cleanup = () => {};

    const start = async () => {
      setState('loading');
      let model;
      try { model = await loadModel(); } catch { if (!disposed) setState('failed'); return; }
      if (disposed) return;
      const { THREE, RoomEnvironment, root, center } = model;
      let renderer;
      try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); }
      catch { setState('failed'); return; }
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.setClearColor(0x000000, 0);
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
      const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(6, 10, 14); scene.add(key);
      const rim = new THREE.DirectionalLight(0x7fb4ff, 2.2); rim.position.set(-12, 4, -6); scene.add(rim);

      // One unit per phone, each with its own screen texture.
      const screens = [screen];
      const units = screens.map(name => {
        const phone = root.clone(true);
        phone.position.copy(center).multiplyScalar(-1);
        const pivot = new THREE.Group(); pivot.add(phone); scene.add(pivot);
        const canvas = document.createElement('canvas');
        canvas.width = TEX_W; canvas.height = TEX_H;
        const ctx = canvas.getContext('2d');
        const tex = new THREE.CanvasTexture(canvas);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        const mat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 2 });
        // Only the screen is shown, with no phone body around it (17 Dec 2026 notes: the phone frame made it
        // look like a mobile app); it still rises, tilts and dives exactly as the phone did.
        phone.traverse(o => { if (!o.isMesh) return; if (o.name === 'Object_18') { o.material = mat; o.renderOrder = -1; } else o.visible = false; });
        return { name, phone, pivot, ctx, tex, mat, last: '' };
      });
      const phone = units[0].phone;

      const camera = new THREE.PerspectiveCamera(28, 1, 0.5, 600);
      const view = { w: 1, h: 1 };
      let mobile = false;
      const resize = () => {
        const w = el.clientWidth, h = el.clientHeight;
        if (!w || !h) return;
        mobile = w < 760;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.75 : 2));
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        const frac = variant === 'dive' ? (mobile ? 0.5 : 0.6) : 0.8;
        const d = PHONE_H / frac / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
        camera.position.set(0, 0, d);
        camera.updateProjectionMatrix();
        view.h = 2 * d * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        view.w = view.h * camera.aspect;
      };
      resize();
      let kick = () => {};
      const ro = new ResizeObserver(() => { resize(); kick(); }); ro.observe(el);

      const paint = (result, time) => {
        const list = result.list ?? (Array.isArray(result) ? result : [result]);
        units.forEach((unit, i) => {
          const pose = list[i];
          const keyStr = [pose.progress, pose.scroll, pose.reveal ?? 1, pose.check ?? 1, pose.done ?? 1].map(v => v.toFixed(3)).join('|');
          if (keyStr !== unit.last) { drawScreen(unit.ctx, TEX_W, TEX_H, { ...pose, screen: unit.name }); unit.tex.needsUpdate = true; unit.last = keyStr; }
          const bob = reduce ? 0 : pose.bob, phase = i * 1.7;
          unit.pivot.visible = !pose.hidden;
          unit.pivot.position.set(pose.x, pose.y + Math.sin(time / 900 + phase) * 0.12 * bob, pose.z ?? 0);
          unit.pivot.rotation.set(pose.rx + Math.sin(time / 1300 + phase) * 0.025 * bob, pose.ry + Math.sin(time / 1700 + phase) * 0.05 * bob, pose.rz);
          unit.pivot.scale.set(pose.sx ?? pose.s, pose.s, pose.s);
          unit.mat.color.setScalar(pose.dim ?? 1);
        });
        renderer.render(scene, camera);
        if (overlay) clipOverlay(list[0]);
      };
      // Clips the overlay to the phone screen's on-screen rectangle, then to the rising sheet inside it.
      const overlay = variant === 'dive' && !reduce ? track.querySelector('[data-screen]') : null;
      const corner = new THREE.Vector3();
      const clipOverlay = pose => {
        phone.updateMatrixWorld(true);
        const W = el.clientWidth, H = el.clientHeight;
        let l = Infinity, r = -Infinity, t = Infinity, b = -Infinity;
        for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
          corner.set(sx * SCREEN.w / 2, sy * SCREEN.h / 2, 0.39).applyMatrix4(phone.matrixWorld).project(camera);
          const x = (corner.x + 1) / 2 * W, y = (1 - corner.y) / 2 * H;
          l = Math.min(l, x); r = Math.max(r, x); t = Math.min(t, y); b = Math.max(b, y);
        }
        const top = b - (b - t) * pose.sheet;
        const rad = Math.max(0, (r - l) * 0.13);
        overlay.style.clipPath = pose.sheet <= 0 ? 'inset(50% 50% 50% 50%)'
          : `inset(${top.toFixed(1)}px ${(W - r).toFixed(1)}px ${(H - b).toFixed(1)}px ${l.toFixed(1)}px round ${rad.toFixed(1)}px)`;
        overlay.inert = pose.sheet < 0.98;
      };
      const frame = time => {
        raf = 0;
        if (disposed) return;
        const p = reduce ? 0.5 : trackProgress(track, mode);
        paint(poses[variant](p, view, mobile), time);
        if (visible && !reduce) raf = requestAnimationFrame(frame);
      };
      kick = () => { if (!raf && !disposed) raf = requestAnimationFrame(frame); };
      document.fonts?.ready.then(() => { units.forEach(u => { u.last = ''; }); kick(); });
      kick();
      setState('ready');
      if (variant === 'dive' && !reduce) track.dataset.screen = 'clip';
      cleanup = () => {
        ro.disconnect(); cancelAnimationFrame(raf);
        units.forEach(u => { u.tex.dispose(); u.mat.dispose(); }); envTex.dispose(); pmrem.dispose(); renderer.dispose();
        renderer.domElement.remove();
      };
      startLoop = kick;
    };

    // three.js and the model (about 0.65 MB over the wire) stay out of the first load entirely: they start on the
    // visitor's first scroll, touch, key press or mouse move (the phone only rises once the page scrolls), or if the
    // section is already half on screen. Loading, decoding and shader compiling then never block the first screen.
    let startLoop = null, started = false;
    const intents = ['scroll', 'wheel', 'touchstart', 'pointerdown', 'pointermove', 'keydown'];
    const begin = () => {
      intents.forEach(t => removeEventListener(t, begin));
      if (!started && !disposed) { started = true; start(); }
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && startLoop) startLoop();
    }, { rootMargin: '60% 0px 60% 0px' });
    const near = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) begin(); }, { rootMargin: '0px 0px -50% 0px' });
    const afterLoad = () => { io.observe(track); near.observe(track); intents.forEach(t => addEventListener(t, begin, { passive: true, once: true })); };
    if (document.readyState === 'complete') afterLoad(); else addEventListener('load', afterLoad, { once: true });
    return () => { disposed = true; io.disconnect(); near.disconnect(); removeEventListener('load', afterLoad); intents.forEach(t => removeEventListener(t, begin)); cleanup(); };
  }, [variant, screen]);

  return <div ref={host} className={'hp-phone ' + className} data-state={state} aria-hidden="true">
    {state === 'failed' && <img className="hp-phone-fallback" src="/iphone-front.svg" alt="" />}
  </div>;
}
