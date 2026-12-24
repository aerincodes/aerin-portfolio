// One WebGL renderer shared by every 3D area on the page. Each area is a plain
// <canvas data-stage="..."> and only the ones on screen are drawn.
import * as THREE from 'three';
import { buildMask } from './armour.js';
import { buildPanther, pantherPaint } from './panther.js';
import { buildCore } from './core.js';

const PAINTS = {
  red: { paint: '#9c0a14', trim: '#e6b94f', steel: '#5a5d69', copper: '#d9793c', glow: '#e9fbff', halo: '#7fdcff', disc: ['#ffd06a', '#e58a1c'], rim: '#ff5a3c' },
  black: { paint: '#15131c', trim: '#b9bfd2', steel: '#5b5675', copper: '#8a5cff', glow: '#f1e8ff', halo: '#9a66ff', disc: ['#c3a4ff', '#6a35e8'], rim: '#8a5cff' },
};
const FOV = 28;
const TAN = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
const outBack = (t) => { const c = 1.35; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };

function haloTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.18, 'rgba(255,255,255,.55)');
  g.addColorStop(0.45, 'rgba(255,255,255,.14)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

// A small photo studio: long softboxes give the car-paint reflections.
export function studio(renderer) {
  const s = new THREE.Scene();
  s.background = new THREE.Color(0x0a0809);
  const box = (w, h, x, y, z, i, c = 0xffffff) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
  };
  box(7, 3, 0, 9, 3, 7);
  box(1.6, 9, -8, 1.5, 3.5, 9);
  box(1.6, 9, 8, 1.5, 2.5, 7, 0xfff1e0);
  box(1.0, 8, -5, 0, -8, 8); box(1.0, 8, 5, 0, -8, 8);
  box(8, 3, 0, 1.4, 10, 1.7);
  box(1.0, 9, 0.4, 0.5, 9, 13); // the bright line down the middle of the faceplate
  box(2.2, 2.2, -4.5, 4.5, 8, 5);
  box(14, 6, 0, -9, 2, 0.4, 0xffe6da);
  const p = new THREE.PMREMGenerator(renderer);
  const t = p.fromScene(s, 0.025).texture;
  p.dispose();
  return t;
}

export function createStages({ photo, reduced, onSlow }) {
  const gl = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  gl.setClearColor(0, 0);
  gl.toneMapping = THREE.NeutralToneMapping;
  gl.toneMappingExposure = 1.05;
  const coarse = matchMedia('(pointer: coarse)').matches;
  let ratio = Math.min(devicePixelRatio || 1, coarse ? 2 : 1.75);

  const env = studio(gl);
  const halo = haloTexture();

  /* ---------- paint ---------- */
  const tinted = []; // [material, key]
  const mk = (key, M, opts) => { const m = new M({ ...opts, color: PAINTS.red[key] }); tinted.push([m, key]); return m; };
  const paintSet = () => ({
    paint: mk('paint', THREE.MeshPhysicalMaterial, { metalness: 0.62, roughness: 0.34, clearcoat: 1, clearcoatRoughness: 0.06 }),
    trim: mk('trim', THREE.MeshStandardMaterial, { metalness: 1, roughness: 0.27 }),
    steel: mk('steel', THREE.MeshStandardMaterial, { metalness: 1, roughness: 0.4 }),
    copper: mk('copper', THREE.MeshStandardMaterial, { metalness: 1, roughness: 0.3 }),
    under: new THREE.MeshStandardMaterial({ color: '#09080a', metalness: 0.5, roughness: 0.62 }),
    glow: mk('glow', THREE.MeshBasicMaterial, { toneMapped: false }),
    lamp: new THREE.MeshBasicMaterial({ color: '#1b1a1e', toneMapped: false }),
    halo: mk('halo', THREE.SpriteMaterial, { map: halo, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false }),
  });
  const colours = {}; // live colour per key, lerped between the two paints
  for (const k of ['paint', 'trim', 'steel', 'copper', 'glow', 'halo', 'rim']) colours[k] = new THREE.Color(PAINTS.red[k]);

  /* ---------- hero scene ---------- */
  const hero = new THREE.Scene(); hero.environment = env;
  const maskMats = paintSet();
  const rig = new THREE.Group(); hero.add(rig);
  // one helmet per paint; each is made the first time it is needed
  const makers = { red: (pause) => buildMask(maskMats, pause), black: (pause) => buildPanther(pantherPaint(maskMats), pause) }, masks = {};
  let touched = 0;
  for (const e of ['scroll', 'pointerdown', 'pointermove']) addEventListener(e, () => { touched = performance.now(); }, { passive: true });
  // Plates are made one at a time. A helmet nobody has asked for yet waits until
  // the visitor is still; once it is wanted, the rest follow without a break.
  const pauseFor = (name) => () => new Promise((go) => {
    const look = () => (!mask || (state.black ? 'black' : 'red') === name ? setTimeout(go) : performance.now() - touched > 600 ? setTimeout(go, 40) : setTimeout(look, 150));
    look();
  });
  const helmet = (name) => {
    if (!masks[name]) { masks[name] = makers[name](pauseFor(name)); masks[name].root.visible = false; rig.add(masks[name].root); }
    return masks[name];
  };
  let mask = null; // the one on show
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(-2, 4, 5); hero.add(key);
  const rimL = new THREE.PointLight(PAINTS.red.rim, 26, 12); rimL.position.set(-3, -1.5, -1.5); hero.add(rimL);
  const rimR = rimL.clone(); rimR.position.x = 3; hero.add(rimR);

  const PW = 3.9, PH = PW / 0.7053, RING = PW / 2, RY = 0.05 + (0.44 - 0.6471) * PH; // ring centre, relative to the face
  const portrait = new THREE.Group(); rig.add(portrait);
  const discCanvas = document.createElement('canvas'); discCanvas.width = discCanvas.height = 256;
  const discTex = new THREE.CanvasTexture(discCanvas); discTex.colorSpace = THREE.SRGBColorSpace;
  const drawDisc = ([a, b]) => {
    const x = discCanvas.getContext('2d'), g = x.createRadialGradient(128, 96, 10, 128, 128, 140);
    g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(0, 0, 256, 256); discTex.needsUpdate = true;
  };
  drawDisc(PAINTS.red.disc);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(RING * 1.04, 96), new THREE.MeshBasicMaterial({ map: discTex, toneMapped: false }));
  disc.position.set(0, RY, -0.16);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(RING + 0.08, 0.1, 18, 140), maskMats.steel);
  ring.position.set(0, RY, -0.12);
  const line = new THREE.Mesh(new THREE.TorusGeometry(RING + 0.24, 0.022, 10, 140), maskMats.glow);
  line.position.copy(ring.position);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  face.position.set(0, 0.05 + (0.44 - 0.5) * PH, 0);
  portrait.add(disc, ring, line, face);
  const ready = new THREE.TextureLoader().loadAsync(photo).then((t) => {
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; face.material.map = t; face.material.needsUpdate = true;
  });
  const flash = new THREE.Sprite(maskMats.halo.clone()); tinted.push([flash.material, 'halo']);
  flash.position.z = 1.3; rig.add(flash);

  /* ---------- core scene ---------- */
  const coreScene = new THREE.Scene(); coreScene.environment = env;
  const layerMats = { back: paintSet(), mid: paintSet(), front: paintSet() };
  const core = buildCore(layerMats);
  const coreRig = new THREE.Group(); coreRig.add(core.root); coreScene.add(coreRig);
  const key2 = key.clone(); coreScene.add(key2);
  for (const s of [core.ringHalo, core.markHalo]) tinted.push([s.material, 'halo']);
  const wave = new THREE.Mesh(new THREE.RingGeometry(0.93, 1, 96), mk('glow', THREE.MeshBasicMaterial, { transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
  coreRig.add(wave);

  /* ---------- state driven by the page ---------- */
  const state = { open: 0, layers: 0, focus: -1, power: 0, black: false, px: 0, py: 0, spin: 0, shutTop: 0.8, openTop: 0.68, cardTop: 0.56, nameMid: 0.2 };
  const live = { open: 0, layers: 0, power: 1, black: 0, px: 0, py: 0, spin: 0, focus: [0, 0, 0], intro: reduced ? 0 : 1, fire: 0, swap: 0, discBlack: false };
  const cam = new THREE.PerspectiveCamera(FOV, 1, 0.1, 80);

  function paintTick(dt) {
    const target = state.black ? 1 : 0;
    if (Math.abs(live.black - target) < 0.001 && live.discBlack === state.black) return;
    live.black = reduced ? target : damp(live.black, target, 5, dt);
    if (Math.abs(live.black - target) < 0.002) live.black = target;
    for (const k in colours) colours[k].set(PAINTS.red[k]).lerp(new THREE.Color(PAINTS.black[k]), live.black);
    for (const [m, k] of tinted) m.color.copy(colours[k]);
    rimL.color.copy(colours.rim); rimR.color.copy(colours.rim);
    if (live.discBlack !== state.black) { live.discBlack = state.black; drawDisc(PAINTS[state.black ? 'black' : 'red'].disc); }
  }

  // when the paint changes, the other helmet flies together in place of this one
  function pickHelmet() {
    const next = helmet(state.black ? 'black' : 'red');
    if (next === mask || !next.built) return;
    if (mask) { mask.root.visible = false; if (!reduced) { live.swap = 1; live.intro = Math.max(live.intro, 0.72); } }
    mask = next; mask.root.visible = true;
  }

  function drawHero(w, h, t, dt) {
    pickHelmet();
    live.swap = Math.max(0, live.swap - dt / 0.55);
    const a = w / h, tall = a < 0.85;
    live.open = reduced ? state.open : damp(live.open, state.open, 7, dt);
    if (live.intro > 0) live.intro = Math.max(0, live.intro - dt / 1.7);
    const o = clamp(live.open), io = live.intro;
    const cH = Math.max(3.0 / a, tall ? Math.max(5.8, 2.75 / (state.shutTop - state.nameMid)) : 4.5), oH = Math.max(4.55 / a, tall ? 5.75 / (state.openTop - 0.01) : 6.5);
    const k = smooth(0, 0.85, o), H = lerp(cH, oH, k);
    cam.aspect = a; cam.position.set(0, 0, H / (2 * TAN)); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix();
    // on phones the 3D fills the space above the text, whatever the screen height
    const yC = (0.5 - (tall ? Math.min(0.475, state.shutTop - 1.42 / cH) : 0.575)) * cH, yO = (0.5 - (tall ? state.openTop / 2 + 0.005 : 0.515)) * oH + 0.33;
    rig.position.set(tall ? 0 : lerp(0, oH * a * 0.225, k), lerp(yC, yO, k), 0);
    const sway = reduced ? 0 : 1;
    live.spin = damp(live.spin, state.spin, state.held ? 16 : 3.5, dt);
    rig.rotation.y = lerp(clamp(live.px * 0.5 * (1 - Math.min(1, Math.abs(live.spin))) + Math.sin(t * 0.55) * 0.16 * sway + live.spin, -1.6, 1.6), live.px * 0.14 + Math.sin(t * 0.5) * 0.03 * sway, k) + io * io * 1.1;
    rig.rotation.x = lerp(0.07 + live.py * 0.26 + Math.sin(t * 0.8) * 0.03 * sway, live.py * 0.08, k);

    const sx = tall ? oH * a * 0.47 : 2.95, sy = 2.75;
    for (const p of mask.plates) {
      const q = clamp((o - p.delay * 0.55) / 0.72), i = clamp((io - (0.32 - p.delay) * 0.6) / 0.72);
      const m = Math.max(q ? outBack(smooth(0, 1, q)) : 0, i ? i * i * 1.8 : 0);
      const f = clamp(m) * sway;
      p.g.position.set(
        lerp(p.home.x, p.to.x * sx, m) + Math.sin(t * 0.7 + p.seed) * 0.05 * f,
        lerp(p.home.y, p.to.y * sy - 0.33, m) + Math.cos(t * 0.6 + p.seed * 2) * 0.07 * f,
        lerp(p.home.z, p.to.z, m),
      );
      p.g.rotation.set(p.spin.x * m + Math.sin(t * 0.5 + p.seed) * 0.08 * f, (p.baseY || 0) + p.spin.y * m + Math.cos(t * 0.45 + p.seed) * 0.1 * f, p.spin.z * m);
    }
    mask.inner.visible = o < 0.27 && io < 0.42;
    const flick = reduced ? 1 : io > 0.02 ? (Math.sin(io * 90) > 0.2 ? 0.25 : 0) : 1;
    mask.eyes.visible = flick > 0;
    maskMats.halo.opacity = (0.75 + Math.sin(t * 2.2) * 0.12 * sway) * flick * (1 + o * 2);
    mask.pulse?.((0.86 + Math.sin(t * 1.9) * 0.14 * sway) * lerp(1, 0.3, smooth(0.02, 0.4, io)));
    const bell = Math.max(Math.exp(-Math.pow((o - 0.27) / 0.1, 2)), live.swap * 0.8);
    flash.visible = bell > 0.01; flash.material.opacity = clamp(bell * 1.4); flash.scale.setScalar(2 + bell * 8);

    const show = smooth(0.2, 0.36, o);
    portrait.visible = show > 0;
    face.material.opacity = show;
    portrait.scale.setScalar(lerp(0.8, 1, outBack(smooth(0.2, 0.75, o))));
    disc.scale.setScalar(Math.max(0.001, outBack(smooth(0.24, 0.7, o))));
    gl.render(hero, cam);
  }

  const ORDER = ['front', 'mid', 'back'];
  function drawCore(w, h, t, dt, contact) {
    const a = w / h, tall = a < 0.85;
    live.layers = reduced ? state.layers : damp(live.layers, contact ? 0 : state.layers, 6, dt);
    live.power = damp(live.power, contact ? state.power : 1, 4, dt);
    live.fire = Math.max(0, live.fire - dt / 1.1);
    const e = live.layers, sway = reduced ? 0 : 1, pw = live.power;
    const H = contact ? Math.max(4.1 / a, 4.4) : Math.max(lerp(4.0, 4.7, e) / a, tall ? 3.95 / state.cardTop : 5.4);
    cam.aspect = a; cam.position.set(0, 0, H / (2 * TAN)); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix();
    coreRig.position.set(contact || tall ? 0 : H * a * 0.2, contact ? 0 : tall ? H * (0.5 - (state.cardTop === 1 ? 0.5 : Math.min(0.33, state.cardTop / 2 + 0.01))) : 0, 0);
    coreRig.rotation.set(
      lerp(0, 0.3, e) + live.py * 0.18,
      lerp(0, -0.86, e) + live.px * 0.28 + Math.sin(t * 0.5) * 0.09 * sway,
      0,
    );
    ORDER.forEach((name, i) => {
      const on = !contact && state.focus === i ? 1 : 0;
      live.focus[i] = reduced ? on : damp(live.focus[i], on, 6, dt);
      const f = live.focus[i], g = core[name], dim = contact || state.focus < 0 ? 1 : lerp(0.32, 1.12, f);
      g.position.z = [0.2, 0.05, -0.16][i] + [1.55, 0.15, -1.35][i] * e;
      g.scale.setScalar(1 + f * 0.09 * e);
      const mats = layerMats[name];
      for (const m of [mats.paint, mats.trim, mats.steel, mats.copper]) m.envMapIntensity = damp(m.envMapIntensity, dim, 7, dt);
    });
    const spin = t * (contact ? 0.12 + pw * 0.5 : 0.16) * sway;
    core.mid.rotation.z = spin; core.back.rotation.z = -spin * 0.25;
    const lit = pw * core.coils.length;
    core.coils.forEach((m, i) => m.color.set('#201d24').lerp(colours.glow, clamp(lit - i)));
    const pulse = 1 + Math.sin(t * 2.4) * 0.06 * sway;
    const glowK = lerp(0.16, 1, pw);
    layerMats.mid.glow.color.copy(colours.glow).multiplyScalar(glowK);
    layerMats.front.glow.color.copy(colours.glow).multiplyScalar(lerp(0.22, 1, pw));
    core.ringHalo.material.opacity = 0.5 * pw * pulse * (contact ? 1 : lerp(1, 0.35 + live.focus[1] * 0.5, e));
    core.markHalo.material.opacity = (0.1 + 0.62 * pw) * pulse * (contact ? 1 : lerp(1, 0.35 + live.focus[0] * 0.6, e)) + live.fire;
    core.markHalo.scale.setScalar(1.9 + live.fire * 7);
    const fire = live.fire;
    core.root.position.z = Math.sin(fire * Math.PI) * 0.5;
    wave.visible = fire > 0; wave.scale.setScalar(1 + (1 - fire) * 5); wave.material.opacity = fire * 0.9; wave.position.z = 0.4;
    gl.render(coreScene, cam);
  }

  /* ---------- loop ---------- */
  const stages = [...document.querySelectorAll('canvas[data-stage]')].map((el) => ({ el, kind: el.dataset.stage, ctx: el.getContext('2d'), on: false }));
  const io = new IntersectionObserver((es) => es.forEach((e) => { stages.find((s) => s.el === e.target).on = e.isIntersecting; }), { rootMargin: '80px' });
  stages.forEach((s) => io.observe(s.el));

  let last = performance.now(), slow = 0, frames = 0;
  const t0 = last;
  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden) { last = now; return; }
    const raw = (now - last) / 1000, dt = Math.min(0.05, raw), t = (now - t0) / 1000; last = now;
    const seen = stages.filter((s) => s.on && s.el.clientWidth);
    if (!seen.length) return;
    live.px = damp(live.px, state.px, 5, dt); live.py = damp(live.py, state.py, 5, dt);
    paintTick(dt);
    for (const s of seen) {
      const w = s.el.clientWidth, h = s.el.clientHeight, W = Math.round(w * ratio), Hh = Math.round(h * ratio);
      const size = gl.domElement;
      if (size.width !== W || size.height !== Hh) { gl.setPixelRatio(1); gl.setSize(W, Hh, false); }
      if (s.el.width !== W || s.el.height !== Hh) { s.el.width = W; s.el.height = Hh; }
      if (s.kind === 'hero') drawHero(w, h, t, dt); else drawCore(w, h, t, dt, s.kind === 'contact');
      s.ctx.clearRect(0, 0, W, Hh);
      s.ctx.drawImage(size, 0, 0);
    }
    // if a phone can't keep up, draw fewer pixels rather than fewer frames
    // (frames lost while a helmet is being made don't count)
    if (Object.values(masks).some((m) => !m.built)) frames = 0;
    if (++frames > 40) { slow = slow * 0.95 + raw * 0.05; if (slow > 0.03 && ratio > 1) { ratio = Math.max(1, ratio - 0.35); slow = 0.016; frames = 0; onSlow?.(ratio); } }
  }
  // the page sets the paint right after this runs, so choose the first helmet then
  const first = Promise.resolve().then(() => helmet(state.black ? 'black' : 'red').done);
  const start = async () => {
    await first; last = performance.now(); requestAnimationFrame(frame);
    setTimeout(() => { helmet('red'); helmet('black'); }, 2500); // have the other one ready for the button
  };
  ready.then(start, start);

  return { state, live, ready, fire() { live.fire = 1; }, info: () => ({ tris: gl.info.render.triangles, calls: gl.info.render.calls, ratio, helmet: Object.keys(masks).find((k) => masks[k] === mask), ready: Object.keys(masks).filter((k) => masks[k].built) }) };
}
