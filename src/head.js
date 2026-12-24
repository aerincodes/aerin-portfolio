// Shared by both helmets. Plate outlines are drawn on a front view (left half,
// in the pixels of a drawing) and then wrapped onto the head, so every plate
// follows the same curved surface.
import * as THREE from 'three';
import { TessellateModifier } from 'three/addons/modifiers/TessellateModifier.js';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';

/* ---------- small tools ---------- */

export const gauss = (d, w) => Math.exp(-(d * d) / (w * w));
export const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// smooth curve through points; corners are where two curves meet
export const curve = (pts, n = 6) => {
  if (pts.length < 3) return pts;
  const c = new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal');
  return c.getPoints((pts.length - 1) * n).map((p) => [p.x, p.y]);
};
export const join = (...parts) => parts.flat().filter((p, i, a) => !i || Math.hypot(p[0] - a[i - 1][0], p[1] - a[i - 1][1]) > 1e-4);
// a half outline that starts and ends on the centre line -> the full outline
export const whole = (half) => {
  const on = half.map(([x, y]) => [Math.abs(x) < 2e-3 ? 0 : x, y]);
  return [...on, ...on.slice().reverse().filter(([x]) => x).map(([x, y]) => [-x, y])];
};

/* ---------- head surface ---------- */

const N = 2.4, M = 3.4, K = 16;

// distance from the centre of the head to its surface, in direction (x, y, z)
function radius(x, y, z) {
  const ax = Math.abs(x), dn = y < 0 ? -y : 0, up = y > 0 ? y : 0;
  const nx = (ax / 0.84) * (1 + 0.36 * dn * dn);
  const nz = z > 0 ? z / 1.08 : (-z / 1.1) * (1 + 0.5 * dn * dn);
  const body = Math.pow(Math.pow(nx, N) + Math.pow(nz, N), 1 / N);
  const dome = Math.pow(Math.pow(body, M) + Math.pow(up / 1.35, M), 1 / M);
  let s = Math.pow(dome, K);
  if (dn) s += Math.pow((ax + dn) / 1.62, K) + Math.pow(Math.max(0, z + 0.5 * dn) / 1.55, K) + Math.pow(dn / 1.35, K);
  return Math.pow(s, -1 / K);
}

const _p = new THREE.Vector3(), _q = new THREE.Vector3(), _r = new THREE.Vector3();
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3();
const _su = new THREE.Vector3(), _sv = new THREE.Vector3(), _n = new THREE.Vector3(), _t = new THREE.Vector3();
const toPath = (pts) => pts.map(([x, y]) => new THREE.Vector2(x, y));

// relief(X, Y, z): how far the face is pushed out or in. cx, cy, scale: where
// the centre of the head sits in the drawing, and its pixels per unit.
// side: the same for a side view facing right (cx, cy, and pixels per unit across and down).
export function createHead({ relief, cx, cy, scale, side }) {
  // px, py = angle away from the tip of the nose: x to the side, y up
  function point(px, py, w, out) {
    const r = Math.hypot(px, py), s = r < 1e-6 ? 1 : Math.sin(r) / r;
    const x = px * s, y = py * s, z = Math.cos(r);
    let R = radius(x, y, z);
    R += relief(x * R, y * R, z) + w;
    return out.set(x * R, y * R, z * R);
  }

  // drawing pixel -> angle on the head (Newton's method on the front projection)
  function onHead([sx, sy]) {
    const X = (cx - sx) / scale, Y = (cy - sy) / scale;
    let u = X * 1.02, v = Y * 0.95;
    for (let i = 0; i < 30; i++) {
      point(u, v, 0, _p);
      const ex = X - _p.x, ey = Y - _p.y;
      if (Math.abs(ex) + Math.abs(ey) < 1e-5) break;
      const e = 1e-3; point(u + e, v, 0, _q); point(u, v + e, 0, _r);
      const a = (_q.x - _p.x) / e, b = (_r.x - _p.x) / e, c = (_q.y - _p.y) / e, d = (_r.y - _p.y) / e;
      const det = a * d - b * c, k = Math.abs(det) < 0.03 ? 0.25 : 0.8;
      const du = (d * ex - b * ey) / (det || 1e-3), dv = (a * ey - c * ex) / (det || 1e-3), m = Math.min(1, 0.2 / (Math.hypot(du, dv) || 1));
      u += du * k * m; v += dv * k * m;
    }
    return [u, v];
  }
  const sheet = (...parts) => join(...parts).map(onHead);

  // side-view pixel -> angle on the head
  function onSide([sx, sy]) {
    const Z = (sx - side.cx) / side.sx, Y = (side.cy - sy) / side.sy;
    let u = Math.PI / 2 - Z, v = Y, best = null, off = 1e9;
    { // start from the direction of a rough skull
      const X = 0.84 * Math.pow(Math.max(0.05, 1 - Math.pow(Math.abs(Z) / 1.12, 2.4) - Math.pow(Math.abs(Y) / 1.45, 4)), 1 / 2.4), l = Math.hypot(X, Y, Z);
      const r = Math.acos(Z / l), s = Math.sin(r) || 1; u = (X / l / s) * r; v = (Y / l / s) * r;
    }
    for (let i = 0; i < 40; i++) {
      point(u, v, 0, _p);
      const ez = Z - _p.z, ey = Y - _p.y, miss = Math.abs(ez) + Math.abs(ey);
      if (miss < off) { off = miss; best = [u, v]; }
      if (miss < 1e-5) break;
      const e = 1e-3; point(u + e, v, 0, _q); point(u, v + e, 0, _r);
      const a = (_q.z - _p.z) / e, b = (_r.z - _p.z) / e, c = (_q.y - _p.y) / e, d = (_r.y - _p.y) / e, det = a * d - b * c || 1e-3;
      const du = (d * ez - b * ey) / det, dv = (a * ey - c * ez) / det, k = 0.7 * Math.min(1, 0.2 / (Math.hypot(du, dv) || 1));
      u += du * k; v += dv * k;
    }
    return best;
  }
  const flank = (...parts) => join(...parts).map(onSide);

  // surface point and its two tangents
  function tangents(u, v, c) {
    const e = 0.004;
    point(u, v, 0, c[0]);
    c[1].copy(point(u + e, v, 0, _b)).sub(point(u - e, v, 0, _c)).divideScalar(2 * e);
    c[2].copy(point(u, v + e, 0, _b)).sub(point(u, v - e, 0, _c)).divideScalar(2 * e);
    return c;
  }

  function wrap(geo, lift) {
    const pos = geo.attributes.position, nor = geo.attributes.normal, seen = new Map();
    for (let i = 0; i < pos.count; i++) {
      const u = pos.getX(i), v = pos.getY(i), w = pos.getZ(i) + lift;
      // triangles share corners, so remember each point of the head once worked out
      const id = (Math.round(u * 8192) + 65536) * 262144 + Math.round(v * 8192) + 65536;
      let c = seen.get(id);
      if (!c) seen.set(id, c = tangents(u, v, [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]));
      _a.copy(c[0]); _su.copy(c[1]); _sv.copy(c[2]);
      _n.crossVectors(_su, _sv).normalize();
      // carry the flat normal through the bend, so the paint reflects smoothly
      const nx = nor.getX(i), ny = nor.getY(i), nz = nor.getZ(i);
      _t.set(0, 0, 0)
        .addScaledVector(_b.crossVectors(_sv, _n), nx)
        .addScaledVector(_c.crossVectors(_n, _su), ny);
      const det = _su.dot(_b.crossVectors(_sv, _n)) || 1;
      _t.divideScalar(det).addScaledVector(_n, nz).normalize();
      nor.setXYZ(i, _t.x, _t.y, _t.z);
      _a.addScaledVector(_n, w);
      pos.setXYZ(i, _a.x, _a.y, _a.z);
    }
  }

  function plate(pts, { holes = [], depth = 0.05, bevel = 0.014, lift = 0, edge = 0.09, uv = false } = {}) {
    const shape = new THREE.Shape(toPath(pts));
    for (const h of holes) shape.holes.push(new THREE.Path(toPath(h)));
    let geo = new THREE.ExtrudeGeometry(shape, {
      depth, steps: 1, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 2,
    });
    geo.deleteAttribute('uv');
    geo = toCreasedNormals(geo, 0.9);
    geo = new TessellateModifier(edge, 40).modify(geo);
    if (uv) { // textures are laid out on the flat outline
      const p = geo.attributes.position, a = new Float32Array(p.count * 2);
      for (let i = 0; i < p.count; i++) { a[i * 2] = p.getX(i); a[i * 2 + 1] = p.getY(i); }
      geo.setAttribute('uv', new THREE.BufferAttribute(a, 2));
    }
    wrap(geo, lift);
    geo.computeBoundingBox();
    const centre = geo.boundingBox.getCenter(new THREE.Vector3());
    geo.translate(-centre.x, -centre.y, -centre.z);
    return { geo, centre };
  }

  // Lines drawn on the surface, `lift` above it. Each line is a flat strip with
  // a bright middle and a soft edge: colour goes from 1 to 0 across it.
  function strokes(lines, { width, lift, soft = 0 }) {
    const pos = [], shade = [], idx = [], c = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
    const across = soft ? [[-soft, 0], [-width * 1.5, 0.17], [-width, 1], [width, 1], [width * 1.5, 0.17], [soft, 0]] : [[-width, 1], [width, 1]];
    for (const line of lines) {
      const closed = line.closed, src = closed ? [...line, line[0]] : line, pts = [];
      for (let i = 1; i < src.length; i++) {
        const [x0, y0] = src[i - 1], [x1, y1] = src[i], n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 0.045));
        for (let j = i === 1 ? 0 : 1; j <= n; j++) pts.push([x0 + (x1 - x0) * j / n, y0 + (y1 - y0) * j / n]);
      }
      const dir = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
      const fade = soft && !closed;
      if (fade) { // the light dies out a little past each end
        const n = pts.length, a = dir(pts[1], pts[0]), b = dir(pts[n - 2], pts[n - 1]), k = soft * 0.7;
        pts.unshift([pts[0][0] + a[0] * k, pts[0][1] + a[1] * k]); pts.push([pts[n][0] + b[0] * k, pts[n][1] + b[1] * k]);
      }
      const L = pts.length, base = pos.length / 3;
      pts.forEach((p, i) => {
        const before = i ? pts[i - 1] : closed ? pts[L - 2] : null, after = i < L - 1 ? pts[i + 1] : closed ? pts[1] : null;
        const d0 = before ? dir(before, p) : dir(p, after), d1 = after ? dir(p, after) : d0;
        let nx = -(d0[1] + d1[1]), ny = d0[0] + d1[0]; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
        const mitre = 1 / Math.max(0.5, nx * -d0[1] + ny * d0[0]);
        for (const [o, bright] of across) {
          const s = fade && (i === 0 || i === L - 1) ? 0 : bright;
          tangents(p[0] + nx * o * mitre, p[1] + ny * o * mitre, c);
          _n.crossVectors(c[1], c[2]).normalize();
          _a.copy(c[0]).addScaledVector(_n, lift);
          pos.push(_a.x, _a.y, _a.z); shade.push(s, s, s);
        }
        if (i) for (let k = 0, w = across.length; k < w - 1; k++) {
          const q = base + (i - 1) * w + k;
          idx.push(q, q + 1, q + w, q + 1, q + w + 1, q + w);
        }
      });
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(shade, 3));
    geo.setIndex(idx);
    return geo;
  }

  // dark lining that shows through the seams
  function lining(mat) {
    const shell = new THREE.SphereGeometry(1, 72, 48), p = shell.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).normalize();
      const rho = Math.acos(Math.min(1, Math.max(-1, v.z))), q = Math.hypot(v.x, v.y) || 1;
      point((v.x / q) * rho, (v.y / q) * rho, -0.03, _a);
      p.setXYZ(i, _a.x, _a.y, _a.z);
    }
    shell.computeVertexNormals();
    return new THREE.Mesh(shell, mat);
  }

  return { point, onHead, onSide, sheet, flank, plate, strokes, lining };
}

// the same plate for the other side of the face
export function mirror({ geo, centre }) {
  const g = geo.clone();
  for (const name in g.attributes) {
    const { array: a, itemSize: s } = g.attributes[name];
    if (s === 3 && name !== 'color') for (let i = 0; i < a.length; i += 3) a[i] *= -1;
    if (!g.index) for (let i = 0; i < a.length; i += s * 3) for (let k = 0; k < s; k++) { // keep the triangles facing out
      const t = a[i + s + k]; a[i + s + k] = a[i + s * 2 + k]; a[i + s * 2 + k] = t;
    }
  }
  if (g.index) { const a = g.index.array; for (let i = 0; i < a.length; i += 3) { const t = a[i + 1]; a[i + 1] = a[i + 2]; a[i + 2] = t; } }
  return { geo: g, centre: centre && new THREE.Vector3(-centre.x, centre.y, centre.z) };
}

/* ---------- putting a helmet together ---------- */

// list(): the plates. Each has an outline `pts`, a material name `mat`, and
// to: where it flies when the helmet opens (x, y as a share of the visible
// half-width / half-height, z in units), spin: how it turns on the way.
// extra(def, flip, group, home) hangs details on a plate; finish(mask) adds the rest.
// pause(): waited on between plates, so building never holds the page up for long.
export function assemble(head, mats, { list, extra, finish }, pause) {
  const root = new THREE.Group(), plates = [];
  const mask = { root, plates, inner: null, eyes: null, built: false };
  let made, host = []; // host: the last free plate, left and right
  const add = (def, flip) => {
    made = flip ? mirror(made) : head.plate(def.pts, def);
    const { geo, centre } = made;
    const g = new THREE.Group();
    g.add(new THREE.Mesh(geo, mats[def.mat]));
    if (def.with) { // rides on the plate before it
      const last = host[flip ? 1 : 0];
      g.position.copy(centre).sub(last.home); last.g.add(g);
      extra?.(def, flip, g, centre);
      return;
    }
    g.position.copy(centre);
    root.add(g);
    extra?.(def, flip, g, centre);
    const sx = flip ? -1 : 1;
    const plate = {
      g, home: centre.clone(),
      to: new THREE.Vector3(def.to[0] * sx, def.to[1], def.to[2]),
      spin: new THREE.Vector3(def.spin[0], def.spin[1] * sx, def.spin[2] * sx),
      seed: plates.length * 1.7,
      delay: Math.min(0.32, Math.abs(centre.z - 1) * 0.16 + (centre.y + 1.2) * 0.06),
    };
    plates.push(plate); host = flip ? [host[0], plate] : [plate, plate];
  };
  mask.done = (async () => {
    await pause();
    for (const def of list()) { add(def, false); if (def.pair) add(def, true); await pause(); }
    finish(mask);
    mask.built = true;
  })();
  return mask;
}

// two lit eyes from one outline, each with a soft glow in front
export function litEyes(head, mats, outline, { glow = [0.85, 0.42], out = 0.16 } = {}) {
  const eyes = new THREE.Group(), one = head.plate(outline, { depth: 0.012, bevel: 0, edge: 0.12 });
  for (const { geo, centre } of [one, mirror(one)]) {
    const m = new THREE.Mesh(geo, mats.glow);
    m.position.copy(centre);
    const halo = new THREE.Sprite(mats.halo);
    halo.position.copy(centre); halo.position.z += out; halo.scale.set(glow[0], glow[1], 1);
    eyes.add(m, halo);
  }
  return eyes;
}
