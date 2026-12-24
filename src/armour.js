// The armour helmet, modelled from scratch. Plate outlines are drawn on a
// front view (in "sheet" pixels, left half, centre line at x = 947) and then
// wrapped onto the head, so every plate follows the same curved surface.
import * as THREE from 'three';
import { TessellateModifier } from 'three/addons/modifiers/TessellateModifier.js';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';

/* ---------- head surface ---------- */

const gauss = (d, w) => Math.exp(-(d * d) / (w * w));
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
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

function relief(X, Y, z) {
  if (z <= 0) return 0;
  const ax = Math.abs(X);
  let h = 0;
  h -= 0.05 * gauss(ax - 0.42, 0.26) * gauss(Y + 0.06, 0.1);          // eye line
  h -= 0.05 * gauss(ax - 0.6, 0.2) * gauss(Y + 0.62, 0.3);            // hollow cheeks
  h += 0.035 * gauss(X, 0.34) * gauss(Y + 0.95, 0.22);                // mouth pushes forward
  return h * smooth(0, 0.4, z);
}

// p = angle away from the tip of the nose: x to the side, y up
export function headPoint(px, py, w, out) {
  const r = Math.hypot(px, py), s = r < 1e-6 ? 1 : Math.sin(r) / r;
  const x = px * s, y = py * s, z = Math.cos(r);
  let R = radius(x, y, z);
  R += relief(x * R, y * R, z) + w;
  return out.set(x * R, y * R, z * R);
}

/* ---------- drawing on the front view ---------- */

const _p = new THREE.Vector3(), _q = new THREE.Vector3(), _r = new THREE.Vector3();
// sheet pixel -> angle on the head (Newton's method on the front projection)
function onHead([sx, sy]) {
  const X = (947 - sx) / 504, Y = (994 - sy) / 504;
  let u = X * 1.02, v = Y * 0.95;
  for (let i = 0; i < 30; i++) {
    headPoint(u, v, 0, _p);
    const ex = X - _p.x, ey = Y - _p.y;
    if (Math.abs(ex) + Math.abs(ey) < 1e-5) break;
    const e = 1e-3; headPoint(u + e, v, 0, _q); headPoint(u, v + e, 0, _r);
    const a = (_q.x - _p.x) / e, b = (_r.x - _p.x) / e, c = (_q.y - _p.y) / e, d = (_r.y - _p.y) / e;
    const det = a * d - b * c, k = Math.abs(det) < 0.03 ? 0.25 : 0.8;
    const du = (d * ex - b * ey) / (det || 1e-3), dv = (a * ey - c * ex) / (det || 1e-3), m = Math.min(1, 0.2 / (Math.hypot(du, dv) || 1));
    u += du * k * m; v += dv * k * m;
  }
  return [u, v];
}
// smooth curve through points; corners are where two curves meet
const curve = (pts, n = 6) => {
  if (pts.length < 3) return pts;
  const c = new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal');
  return c.getPoints((pts.length - 1) * n).map((p) => [p.x, p.y]);
};
const join = (...parts) => parts.flat().filter((p, i, a) => !i || Math.hypot(p[0] - a[i - 1][0], p[1] - a[i - 1][1]) > 1e-4);
// a half outline that starts and ends on the centre line -> the full outline
const whole = (half) => {
  const on = half.map(([x, y]) => [Math.abs(x) < 2e-3 ? 0 : x, y]);
  return [...on, ...on.slice().reverse().filter(([x]) => x).map(([x, y]) => [-x, y])];
};
const sheet = (...parts) => join(...parts).map(onHead);

/* ---------- plate builder ---------- */

const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3();
const _su = new THREE.Vector3(), _sv = new THREE.Vector3(), _n = new THREE.Vector3(), _t = new THREE.Vector3();

function wrap(geo, lift) {
  const pos = geo.attributes.position, nor = geo.attributes.normal, e = 0.004, seen = new Map();
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i), v = pos.getY(i), w = pos.getZ(i) + lift;
    // triangles share corners, so remember each point of the head once worked out
    const id = (Math.round(u * 8192) + 65536) * 262144 + Math.round(v * 8192) + 65536;
    let c = seen.get(id);
    if (!c) {
      c = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
      headPoint(u, v, 0, c[0]);
      c[1].copy(headPoint(u + e, v, 0, _b)).sub(headPoint(u - e, v, 0, _c)).divideScalar(2 * e);
      c[2].copy(headPoint(u, v + e, 0, _b)).sub(headPoint(u, v - e, 0, _c)).divideScalar(2 * e);
      seen.set(id, c);
    }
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

const toPath = (pts) => pts.map(([x, y]) => new THREE.Vector2(x, y));

function plateGeometry(pts, { holes = [], depth = 0.05, bevel = 0.014, lift = 0, edge = 0.09 } = {}) {
  const shape = new THREE.Shape(toPath(pts));
  for (const h of holes) shape.holes.push(new THREE.Path(toPath(h)));
  let geo = new THREE.ExtrudeGeometry(shape, {
    depth, steps: 1, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 2,
  });
  geo.deleteAttribute('uv');
  geo = toCreasedNormals(geo, 0.9);
  geo = new TessellateModifier(edge, 40).modify(geo);
  wrap(geo, lift);
  geo.computeBoundingBox();
  const centre = geo.boundingBox.getCenter(new THREE.Vector3());
  geo.translate(-centre.x, -centre.y, -centre.z);
  return { geo, centre };
}

// the same plate for the other side of the face
function mirror({ geo, centre }) {
  const g = geo.clone();
  for (const name of ['position', 'normal']) {
    const a = g.attributes[name].array;
    for (let i = 0; i < a.length; i += 9) for (let k = 0; k < 3; k++) {
      a[i + k * 3] *= -1;
    }
    for (let i = 0; i < a.length; i += 9) for (let k = 0; k < 3; k++) { // keep the triangles facing out
      const t = a[i + 3 + k]; a[i + 3 + k] = a[i + 6 + k]; a[i + 6 + k] = t;
    }
  }
  return { geo: g, centre: new THREE.Vector3(-centre.x, centre.y, centre.z) };
}

/* ---------- the plates ---------- */

const peak = (dy) => curve([[947, 736 + dy], [905, 728 + dy], [862, 698 + dy], [815, 645 + dy], [768, 588 + dy], [728, 543 + dy], [692, 517 + dy], [655, 505 + dy], [618, 503 + dy]], 3);
const EYE = () => sheet(curve([[632, 962], [700, 984], [775, 1006], [846, 1022]], 3), curve([[840, 1048], [822, 1066], [770, 1064], [712, 1054], [664, 1035], [636, 1002]], 3));

// to: where the plate flies when the helmet opens (x, y as a share of the
// visible half-width / half-height, z in units), spin: how it turns on the way
function plateList() {
  const brow = whole(sheet(peak(0), curve([[618, 503], [597, 590], [587, 690], [590, 790], [603, 862], [622, 908], [642, 934]], 3), curve([[642, 934], [700, 966], [780, 994], [862, 1011], [947, 1016]], 3)));
  const inset = (k) => whole(sheet(
    curve([[947, 768 + k], [898, 757 + k], [845, 722 + k], [796, 666 + k], [750, 610 + k], [712, 568 + k], [680, 546 + k], [646 + k, 534 + k]], 3),
    curve([[646 + k, 534 + k], [626 + k, 610], [615 + k, 700], [618 + k, 785], [632 + k, 850], [652 + k, 892], [672 + k, 910 - k]], 3),
    curve([[672 + k, 910 - k], [725, 936 - k], [795, 961 - k], [868, 978 - k], [947, 985 - k]], 3)));
  const [cx, cy] = onHead([608, 494]);
  const out = (pts, d) => pts.map(([x, y]) => [x + d, y]);
  const browSide = sheet(curve([[618, 503], [597, 590], [587, 690], [590, 790], [603, 862], [622, 908]], 3));
  const cheekSide = sheet(curve([[556, 850], [549, 930], [554, 1010], [572, 1084]], 3));
  return [
    // gold: brow frame, its inset panel, and the lower face
    { mat: 'trim', lift: 0.035, holes: [inset(0)], pts: brow, to: [-0.74, 0.86, 0.9], spin: [-0.5, -0.5, 0.45] },
    { mat: 'under', lift: -0.02, depth: 0.02, bevel: 0, edge: 0.16, pts: brow, to: [0, 0, 0], spin: [0, 0, 0], with: true }, // dark backing for the groove
    { mat: 'trim', lift: 0.018, edge: 0.07, pts: inset(3), to: [-0.74, 0.86, 0.9], spin: [-0.5, -0.5, 0.45], with: true },
    { mat: 'trim', edge: 0.065, pts: whole(sheet(
      [[947, 1022], [853, 1022], [846, 1052]], curve([[827, 1071], [770, 1070], [710, 1060], [660, 1041], [629, 1006], [622, 962]], 3),
      curve([[600, 925], [580, 880], [570, 836]], 3), curve([[556, 850], [549, 930], [554, 1010], [572, 1084], [612, 1152], [662, 1228], [715, 1310], [760, 1380], [798, 1438]], 3), [[947, 1438]])),
    to: [0.8, -0.62, 1.0], spin: [0.35, 0.6, -0.5] },
    // red: crown with the widow's peak
    { mat: 'paint', lift: 0.012, edge: 0.1, pts: whole(join(sheet(peak(-9), [[608, 494]]), curve([[cx, cy], [cx + 0.13, cy + 0.32], [1.02, 1.75], [0.62, 2.35], [0, 2.55]], 6))), to: [0.62, 1.12, -0.4], spin: [-0.35, 0.3, -0.35] },
    // red: sides and back
    { mat: 'paint', pair: true, edge: 0.13, pts: join(out(browSide, 0.035), sheet([[604, 916], [580, 872], [570, 828]]), out(cheekSide, 0.035), [[1.32, -0.2], [1.75, -0.37], [2.5, -0.45]], curve([[2.55, 0.3], [2.15, 1.25], [1.2, 1.98], [cx + 0.17, cy + 0.3]], 6)), to: [0.98, 0.3, -0.6], spin: [0, 0.5, 0.2] },
    // red: jaw
    { mat: 'paint', pair: true, pts: join(sheet(curve([[557, 1080], [600, 1152], [640, 1215]], 4), curve([[630, 1262], [640, 1322], [668, 1390], [706, 1444], [738, 1474]], 4), [[714, 1500], [720, 1584], [764, 1622], [806, 1668]]), curve([[0.62, -1.5], [1.2, -1.62], [1.9, -1.5], [2.4, -0.95], [2.48, -0.5]], 5), [[1.76, -0.42], [1.33, -0.25]]), to: [0.88, -0.5, 0.5], spin: [0.4, 0.5, -0.4] },
    // steel vents in the cheeks
    { mat: 'steel', pair: true, lift: -0.03, pts: sheet(curve([[646, 1226], [700, 1306], [748, 1380], [790, 1442]], 3), [[752, 1470]], curve([[712, 1440], [672, 1386], [645, 1318], [636, 1262]], 3)), holes: [sheet(curve([[667, 1290], [694, 1330], [724, 1386], [744, 1436]], 3), curve([[724, 1428], [692, 1384], [668, 1330]], 3))], to: [0.62, -0.92, 0.9], spin: [0.6, 0.3, 0.6] },
    // gold: straps beside the mouth, and the bar above it
    { mat: 'trim', pair: true, lift: 0.014, pts: sheet([[790, 1446], [804, 1446], [834, 1503], [768, 1614], [730, 1584], [722, 1501], [756, 1468]]), to: [0.7, 0.6, 0.3], spin: [0.2, 0.5, 0.5] },
    { mat: 'trim', lift: 0.012, pts: whole(sheet([[947, 1446], [812, 1446], [839, 1496], [947, 1496]])), to: [0.2, -1.0, 1.1], spin: [0.8, 0, 0.3] },
    // red: mouth and chin
    { mat: 'paint', pts: whole(sheet([[947, 1504], [843, 1504], [868, 1572], [947, 1572]])), to: [-0.24, -1.02, 1.0], spin: [0.9, 0, -0.3] },
    { mat: 'paint', pair: true, pts: sheet([[836, 1514], [860, 1577], [814, 1664], [772, 1617]]), to: [0.46, -0.98, 0.7], spin: [0.8, 0.4, 0.4] },
    { mat: 'paint', lift: -0.012, pts: whole(sheet([[947, 1580], [867, 1580], [820, 1668], [947, 1669]])), to: [0, -0.99, 0.6], spin: [0.9, 0, 0] },
  ];
}

export function buildMask(mats) {
  const root = new THREE.Group();
  const plates = [];

  let made;
  const add = (def, flip) => {
    made = flip ? mirror(made) : plateGeometry(def.pts, def);
    const { geo, centre } = made;
    const g = new THREE.Group();
    g.add(new THREE.Mesh(geo, mats[def.mat]));
    if (def.with) { // rides on the previous plate
      const last = plates[plates.length - 1];
      g.position.copy(centre).sub(last.home); last.g.add(g);
      return;
    }
    g.position.copy(centre);
    root.add(g);
    const sx = flip ? -1 : 1;
    plates.push({
      g, home: centre.clone(),
      to: new THREE.Vector3(def.to[0] * sx, def.to[1], def.to[2]),
      spin: new THREE.Vector3(def.spin[0], def.spin[1] * sx, def.spin[2] * sx),
      seed: plates.length * 1.7,
      delay: Math.min(0.32, Math.abs(centre.z - 1) * 0.16 + (centre.y + 1.2) * 0.06),
    });
  };
  const mask = { root, plates, inner: null, eyes: null };
  mask.done = (async () => {
    // one plate per turn, so a slow phone stays responsive while the helmet is made
    const breathe = () => new Promise((r) => setTimeout(r));
    await breathe();
    for (const def of plateList()) { add(def, false); if (def.pair) add(def, true); await breathe(); }
    finish();
  })();
  return mask;

  function finish() {

  // ear pods: red housing, gold rim, lit centre
  const pod = new THREE.SphereGeometry(1, 40, 28).scale(0.34, 0.43, 0.13);
  for (const s of [-1, 1]) {
    const g = new THREE.Group();
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.022, 12, 48).scale(1, 1.25, 1), mats.trim);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.19, 0.05, 40).rotateX(Math.PI / 2).scale(1, 1.25, 1), mats.steel);
    const dot = new THREE.Mesh(new THREE.CircleGeometry(0.06, 32), mats.glow);
    rim.position.z = 0.1; cap.position.z = 0.1; dot.position.z = 0.13;
    g.add(new THREE.Mesh(pod, mats.paint), rim, cap, dot);
    g.position.set(s * 0.82, 0.2, -0.06);
    const base = s * Math.PI / 2;
    g.rotation.y = base;
    root.add(g);
    plates.push({ g, home: g.position.clone(), baseY: base, to: new THREE.Vector3(s * 0.84, 0.02, 1.2), spin: new THREE.Vector3(0.3, -s * 1.1, 0.2), seed: 40 + s, delay: 0.05 });
  }

  // dark under-suit that shows through the seams, and the lit eyes
  const inner = new THREE.Group();
  const shell = new THREE.SphereGeometry(1, 72, 48);
  const p = shell.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).normalize();
    const rho = Math.acos(Math.min(1, Math.max(-1, v.z))), q = Math.hypot(v.x, v.y) || 1;
    headPoint((v.x / q) * rho, (v.y / q) * rho, -0.03, _a);
    p.setXYZ(i, _a.x, _a.y, _a.z);
  }
  shell.computeVertexNormals();
  inner.add(new THREE.Mesh(shell, mats.under));
  const eyes = new THREE.Group(), eye = EYE();
  const oneEye = plateGeometry(eye, { depth: 0.012, bevel: 0, edge: 0.12 });
  for (const { geo, centre } of [oneEye, mirror(oneEye)]) {
    const m = new THREE.Mesh(geo, mats.glow);
    m.position.copy(centre);
    const halo = new THREE.Sprite(mats.halo);
    halo.position.copy(centre); halo.position.z += 0.16; halo.scale.set(0.85, 0.42, 1);
    eyes.add(m, halo);
  }
  inner.add(eyes);
  root.add(inner);

  mask.inner = inner; mask.eyes = eyes;
  }
}
