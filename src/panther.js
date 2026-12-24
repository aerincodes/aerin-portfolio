// The black and violet helmet: a panther mask with lit line work. Outlines are
// in the pixels of two drawings: a front view whose centre line is x = 220, and
// a side view facing right.
import * as THREE from 'three';
import { createHead, assemble, litEyes, mirror, gauss, smooth, curve, join, whole } from './head.js';

const head = createHead({
  cx: 220, cy: 258, scale: 187, side: { cx: 249, cy: 228, sx: 124, sy: 111 },
  relief(X, Y, z) {
    if (z <= 0) return 0;
    const ax = Math.abs(X);
    let h = 0;
    h -= 0.075 * gauss(ax - 0.4, 0.24) * gauss(Y + 0.06, 0.15);         // eye sockets
    h += 0.05 * gauss(X, 0.13) * gauss(Y + 0.16, 0.24);                 // bridge of the nose
    h += 0.075 * gauss(X, 0.4) * gauss(Y + 0.72, 0.4);                  // muzzle
    h -= 0.04 * gauss(ax - 0.58, 0.16) * gauss(Y + 0.72, 0.3);          // hollow cheeks
    return h * smooth(0, 0.4, z);
  },
});
const { sheet, flank, onHead, onSide } = head;

/* ---------- line work (drawing pixels) ---------- */

const loop = (pts) => Object.assign(pts, { closed: true });
const inside = (poly, x, y) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};
// fills an outline with triangles of short parallel strokes, like woven cloth
function hatch(poly, { cell = 21, rows = 4, turn = 0.2, seed = 1 } = {}) {
  const out = [], h = cell * Math.sqrt(3) / 2, cos = Math.cos(turn), sin = Math.sin(turn);
  const xs = poly.map((p) => p[0]), ys = poly.map((p) => p[1]);
  const mx = (Math.min(...xs) + Math.max(...xs)) / 2, my = (Math.min(...ys) + Math.max(...ys)) / 2, R = Math.max(Math.max(...xs) - mx, Math.max(...ys) - my) * 1.5;
  const at = (x, y) => [mx + x * cos - y * sin, my + x * sin + y * cos];
  const clear = ([x, y]) => [[0, 0], [1.6, 0], [-1.6, 0], [0, 1.6], [0, -1.6]].every(([a, b]) => inside(poly, x + a, y + b));
  for (let r = -Math.ceil(R / h); r <= R / h; r++) for (let q = -Math.ceil(R / cell) - 1; q <= R / cell + 1; q++) for (const up of [0, 1]) {
    const x = q * cell + (r & 1 ? cell / 2 : 0), y = r * h;
    const tri = up ? [[x, y], [x + cell, y], [x + cell / 2, y + h]] : [[x + cell / 2, y + h], [x + cell * 1.5, y + h], [x + cell, y]];
    const k = Math.floor(Math.abs(Math.sin((r * 127.1 + q * 311.7 + up * 74.7 + seed * 19.3)) * 43758.5)) % 3;
    const [A, B, C] = [tri[k], tri[(k + 1) % 3], tri[(k + 2) % 3]];
    for (let i = 0; i < rows - 1; i++) {
      const f = (i + 0.45) / rows, g = 0.12;
      const mix = (p, o) => [p[0] + (o[0] - p[0]) * f, p[1] + (o[1] - p[1]) * f];
      const a = mix(A, C), b = mix(B, C), run = [];
      let best = [];
      for (let s = 0; s <= 14; s++) {
        const t = g + (1 - 2 * g) * s / 14, p = at(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t);
        if (clear(p)) { run.push(p); if (run.length > best.length) best = run.slice(); } else run.length = 0;
      }
      if (best.length > 4) out.push([best[0], best[best.length - 1]]);
    }
  }
  return out;
}
const even = (l) => l.every(([x, y]) => l.some(([a, b]) => Math.abs(440 - x - a) < 0.6 && Math.abs(y - b) < 0.6)); // already covers both halves
const flip = (l) => { const m = l.map(([x, y]) => [440 - x, y]); m.closed = l.closed; return m; };

const LEAF_IN = [...curve([[143, 44], [161, 65], [177, 97], [188, 129], [195, 153]], 4), ...curve([[195, 153], [186, 172], [178, 181]], 3), ...curve([[178, 181], [167, 163], [157, 130], [149, 95], [144, 62]], 4)];
const LEAF_OUT = [...curve([[120, 37], [117, 60], [112, 90], [110, 120], [114, 147], [127, 171], [147, 193], [166, 208]], 4), ...curve([[160, 209], [140, 194], [117, 173], [104, 160], [97, 141], [97, 112], [100, 85], [107, 54]], 4)];

const LINES = {
  crest: [
    curve([[203.5, 57], [205, 90], [206, 160]], 3).concat([[184, 190]]),
    [[203.5, 57], ...curve([[208, 66], [210.5, 80], [211, 110], [211, 163]], 3), [215, 169]],
    loop([[220, 176], [214.5, 184], [220, 192], [225.5, 184]]),
    loop([[196, 188], [202, 194], [195, 202], [189, 196]]),
    loop([[205, 200], [193, 212], [205, 230]]),
    [[210, 202], [210, 216], [214, 220]],
    loop([[220, 206], [212, 222], [220, 240], [228, 222]]),
  ],
  nose: [
    [[201, 268], [239, 268]],
    [[210, 254], [210, 296], [213, 302], [210, 308], [208, 328]],
    [[210, 308], [230, 308]],
    [[204, 317], [204, 275], [210, 275]],
    [[217, 275], [217.6, 299]],
    curve([[194, 306], [190, 316], [183, 317], [177, 309], [180, 301], [186, 306], [189, 312]], 3),
    [[196, 276], [195, 296]],
    curve([[168, 306], [181, 321], [198, 328.5], [220, 330.5]], 4),
  ],
  side: [
    curve([[88, 256], [97, 276], [114, 293], [140, 307], [153, 312]], 4),
  ],
  guard: [
    [[148, 331], [125, 353], ...curve([[125, 353], [141, 385], [160, 409]], 4), [167, 404]],
    curve([[130, 356], [146, 385], [165, 409]], 4),
    [[134, 351], [138, 356], [150, 346], [146, 341], [140, 345]],
  ],
  chin: [
    [[156, 446], [167, 473], [185, 468], [198, 487], [181, 495], [163, 483]],
    loop([[172, 480], [184, 474], [192, 486], [181, 490]]),
    [[178, 481], [184, 480], [186, 485], [181, 486]],
  ],
  temple: [curve([[90, 100], [88, 128], [92, 150], [98, 162]], 4)],
};
// the same on the side view
const SIDE_LINES = {
  bands: [curve([[150, 128], [151, 146], [160, 165], [195, 187], [228, 206], [270, 231]], 4)],
  jaw: [[[236, 306], [262, 294], [300, 291]]],
};
const WEAVE = [...curve([[214, 126], [229, 147], [247, 168], [265, 189], [267, 203]], 4), ...curve([[253, 206], [230, 196], [204, 180], [181, 164], [173, 150], [175, 136], [184, 127]], 4)];
const PATCH = {
  leafIn: () => hatch(LEAF_IN, { cell: 30, rows: 5, turn: 0.32, seed: 3 }),
  leafOut: () => hatch(LEAF_OUT, { cell: 27, rows: 5, turn: 0.1, seed: 8 }),
  temple: () => [
    ...hatch([[95, 163], [104, 173], [84, 188], [69, 203], [70, 172]], { cell: 24, rows: 5, turn: 0.2, seed: 5 }),
  ],
};

/* ---------- the plates ---------- */

const BROW = curve([[70, 210], [86, 191], [109, 174], [129, 188], [152, 206], [178, 228], [197, 246]], 4);
const band = (line, r) => { // an even strip either side of a line
  const side = (k) => line.map(([x, y], i) => {
    const [ax, ay] = line[Math.max(0, i - 1)], [bx, by] = line[Math.min(line.length - 1, i + 1)], l = Math.hypot(bx - ax, by - ay) || 1;
    return [x - ((by - ay) / l) * r * k, y + ((bx - ax) / l) * r * k];
  });
  return [...side(-1), ...side(1).reverse()];
};
const EYE = () => sheet(curve([[121, 260], [133, 257], [147, 257], [160, 264], [178, 274]], 4), curve([[178, 274], [160, 279], [145, 278], [132, 271], [121, 260]], 4).slice(0, -1));

// long pieces fly up and out of the picture; the ones with line work stay around the photo
const list = () => [
  // the crown: a centre band, then smooth blades with woven panels between them
  { mat: 'skin', name: 'crest', lift: 0.03, pts: whole(join([[0, 2.3], [0.14, 2.3], [0.115, 1.6]], sheet([[203, 24], [203, 160], [182, 189]], curve([[182, 189], [189, 214], [202, 244]], 3), [[220, 250]]))), to: [-0.68, 0.92, 0.5], spin: [-0.15, 0.35, 0.5] },
  { mat: 'skin', name: 'bladeIn', pair: true, lift: 0.03, pts: join([[0.165, 2.3], [0.14, 1.6]], sheet([[200, 24], [200, 137]], [[194.5, 134]], curve([[194.5, 134], [181, 94], [164, 60], [145, 37]], 4)), [[0.54, 1.62], [0.72, 2.2]]), to: [0.35, 2.0, -0.6], spin: [-0.4, 0.4, -0.5] },
  { mat: 'panel', name: 'leafIn', pair: true, lift: -0.012, edge: 0.12, pts: sheet(LEAF_IN), to: [0.74, 0.74, 0.6], spin: [0, -0.35, -0.45] },
  { mat: 'skin', name: 'bladeOut', pair: true, lift: 0.03, pts: join([[0.76, 2.2], [0.575, 1.62]], sheet(curve([[141, 37], [140.5, 62], [145.5, 96], [153.5, 131], [163.5, 164], [175, 188], [185, 214], [198, 239]], 4), curve([[193, 236], [170, 207], [150, 190], [131, 169], [117.5, 146], [113.5, 120], [115.5, 90], [120.5, 60], [124, 36]], 4)), [[0.72, 1.6], [0.98, 2.1]]), to: [0.7, 2.0, -0.6], spin: [0.2, 0.7, 0.3] },
  { mat: 'panel', name: 'leafOut', pair: true, lift: -0.012, edge: 0.12, pts: sheet(LEAF_OUT), to: [0.95, 0.5, 0.7], spin: [0, 0.4, -0.3] },
  { mat: 'skin', name: 'temple', pair: true, lift: 0.012, edge: 0.12, holes: [flank(WEAVE)], pts: join([[0.97, 2.0], [0.78, 1.62]], sheet(curve([[104, 54], [97, 85], [94, 112], [94, 142], [101, 162], [107, 169]], 4), [[85, 187], [68, 206]]), flank([[272, 207], [257, 213]], curve([[257, 213], [228, 203], [196, 185], [171, 172], [157, 158], [152, 140], [154, 122]], 5))), to: [0.98, 0.14, -0.5], spin: [0, 0.5, 0.2] },
  { mat: 'panel', name: 'weave', with: true, pair: true, lift: -0.022, edge: 0.12, pts: flank(WEAVE) },
  // behind the ear: a smooth band, a violet strip, and a woven band
  { mat: 'skin', name: 'bands', pair: true, lift: 0.004, edge: 0.12, pts: join([[0.93, -0.47], [0.875, -0.42], [0.965, -0.34], [1.095, -0.165], [1.36, -0.05]], flank(curve([[258, 221], [228, 208], [194, 190], [168, 177], [153, 161], [147, 141], [149, 122]], 5), curve([[139, 126], [140, 147], [148, 168], [166, 187], [200, 205], [232, 225], [285, 256]], 5)), [[1.075, -0.43]]), to: [1.06, -0.1, -1.0], spin: [0.2, 0.7, 0.2] },
  { mat: 'weave', name: 'nape', with: true, pair: true, uv: true, lift: -0.02, edge: 0.12, pts: join([[0.796, -0.585], [0.735, -0.53], [0.8, -0.5], [0.95, -0.54]], flank(curve([[285, 260], [232, 228], [200, 208], [166, 190], [147, 170], [137, 148], [136, 130]], 5), curve([[128, 150], [132, 178], [150, 204], [190, 231], [232, 255], [270, 274], [300, 283]], 5))) },
  { mat: 'trim', name: 'stripC', with: true, pair: true, lift: 0.045, depth: 0.018, bevel: 0.01, edge: 0.12, pts: band(flank(curve([[139, 124], [140, 146], [148, 167], [166, 187], [200, 206], [232, 226], [286, 258], [306, 270], [313, 273]], 5)), 0.026) },
  { mat: 'skin', name: 'back', edge: 0.16, pts: whole([[0, 2.36], [0.16, 2.34], [0.74, 2.25], [0.99, 2.13], [1.22, 2.155], [1.49, 2.02], [1.75, 1.845], [1.9, 1.72], [2.05, 1.555], [2.16, 1.36], [2.25, 1.16], [2.32, 0.98], [2.48, 0.97], [2.62, 0.98], [2.3, 1.62], [1.6, 2.32], [0.8, 2.72], [0, 2.85]]), to: [0, 2.2, -1.8], spin: [-0.6, 0, 0] },
  { mat: 'trim', name: 'brow', pair: true, lift: 0.02, depth: 0.045, bevel: 0.01, pts: band(join([[1.5, 0.2], [1.3, 0.272]], sheet(BROW)), 0.0185), to: [1.0, 2.0, -0.8], spin: [0.5, 0.3, 0.9] },
  // the face
  { mat: 'skin', name: 'side', pair: true, pts: join(sheet(curve([[193, 251], [176, 234], [150, 212.5], [127, 194], [109, 181]], 4), [[88, 197], [69, 216]]), flank([[274, 212], [258, 217], [272, 226]]),
    sheet(curve([[73, 272], [84, 309], [101, 342], [122, 376], [137, 407], [142, 432], [145, 468]], 4), [[150, 468]], curve([[150, 440], [149, 418], [134, 392], [118, 354]], 4), curve([[118, 354], [134, 337], [147, 325], [158, 314]], 3),
      curve([[158, 314], [138, 309], [111, 294], [94, 274], [87, 253]], 4), curve([[87, 253], [101, 240], [125, 233], [152, 234], [173, 244], [185, 256]], 4))), to: [0.96, -0.36, 0.3], spin: [0.2, 0.5, -0.25] },
  { mat: 'trim', name: 'stripV', with: true, pair: true, lift: 0.045, depth: 0.018, bevel: 0.01, pts: band(join(flank([[252, 217], [272, 228]]), sheet(curve([[71.5, 274], [81.5, 310], [99, 343.5], [120.5, 377.5], [135, 408], [140, 433], [143.5, 470]], 5))), 0.022) },
  { mat: 'weave', name: 'socket', pair: true, uv: true, lift: -0.02, holes: [EYE()], pts: sheet(curve([[90, 254], [102, 243], [125, 236], [151, 237], [171, 246], [184, 259]], 4), curve([[184, 259], [182, 278], [175, 292], [160, 305]], 3), curve([[160, 305], [140, 305], [114, 291], [98, 273], [90, 254]], 4).slice(0, -1)), to: [0.8, -0.74, 0.9], spin: [0.2, -0.3, 0.35] },
  { mat: 'panel', name: 'nose', lift: 0.012, edge: 0.07, pts: whole(sheet([[220, 254], [201, 248], [188, 262]], curve([[188, 262], [185, 280], [178, 295], [164, 307]], 3), curve([[164, 307], [180, 324], [198, 333], [220, 335]], 4))), to: [0.52, -0.95, 1.0], spin: [0.2, 0.2, 0.3] },
  { mat: 'skin', name: 'guard', edge: 0.075, pts: whole(sheet(curve([[220, 339], [197, 337], [178, 328], [162, 316]], 4), [[150, 327], [121, 354]], curve([[121, 354], [137, 390], [156, 414]], 4), curve([[156, 414], [184, 427], [220, 432]], 4))), to: [-0.54, -0.93, 1.0], spin: [0.1, -0.3, 0.3] },
  { mat: 'weave', name: 'chin', uv: true, edge: 0.075, pts: whole(join(sheet(curve([[220, 436], [183, 431], [153, 418]], 4), curve([[153, 418], [152, 446], [154, 470], [166, 490]], 4)), [[0.15, -1.03], [0, -1.06]])), to: [-0.2, 2.0, -1.6], spin: [0.9, 0, -0.3] },
  { mat: 'skin', name: 'jaw', pair: true, lift: -0.012, edge: 0.12, pts: join(sheet(curve([[105, 356], [119, 379], [133.5, 409], [138.5, 434], [142, 474]], 4), [[150, 473]]), [[0.25, -1.0], [0.17, -1.09], [0.3, -1.5], [0.64, -1.62]], flank([[236, 354], [229, 314], [221, 285]], curve([[221, 285], [200, 262], [165, 245], [143, 232], [129, 209]], 4), curve([[148, 208], [188, 235], [231, 259], [270, 278], [300, 287]], 4), [[319, 288]])), to: [1.02, -0.72, -0.5], spin: [0.4, 0.5, -0.4] },
  { mat: 'weave', name: 'neck', with: true, pair: true, uv: true, lift: -0.03, edge: 0.14, pts: join(flank(curve([[150, 243], [165, 249], [200, 266], [218, 286]], 4), [[226, 314], [233, 354]]), [[0.8, -1.64], [1.3, -1.66], [1.9, -1.5], [2.38, -0.95]]) },
  { mat: 'trim', name: 'stripN', with: true, pair: true, lift: 0.03, depth: 0.018, bevel: 0.01, edge: 0.12, pts: band(flank(curve([[128, 206], [143, 230], [165, 243], [200, 260], [217, 271], [224, 288]], 4)), 0.024) },
];

/* ---------- ears and claws ---------- */

// The ear is a bent cone standing on the skull. a runs round it, s from base to tip.
const EAR = { base: new THREE.Vector3(0.56, 1.05, -0.4), tip: new THREE.Vector3(0.83, 1.51, -0.49), along: new THREE.Vector3(0.6, -0.8, 0).multiplyScalar(0.34), deep: 0.42 };
function earPoint(a, s, w, out) {
  const r = Math.pow(1 - s, 0.86), cos = Math.cos(a), sin = Math.sin(a);
  const hollow = sin > 0 ? 0.62 * Math.pow(sin, 1.5) * smooth(0, 0.35, s) : 0; // the front is scooped out
  out.copy(EAR.base).lerp(EAR.tip, s).addScaledVector(EAR.along, cos * r * (1 + w));
  out.z += EAR.deep * r * (sin - hollow * 1.15) + (sin > 0 ? w * 0.3 : 0);
  return out;
}
function earGeometry() {
  const A = 48, B = 18, pos = [], idx = [], v = new THREE.Vector3();
  for (let j = 0; j <= B; j++) for (let i = 0; i < A; i++) { earPoint((i / A) * Math.PI * 2, j / B, 0, v); pos.push(v.x, v.y, v.z); }
  for (let j = 0; j < B; j++) for (let i = 0; i < A; i++) { const a = j * A + i, b = j * A + (i + 1) % A; idx.push(a, b, a + A, b, b + A, a + A); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}

function earRims() {
  const up = (a, from) => Array.from({ length: 9 }, (_, i) => earPoint(a, from + (0.985 - from) * (i / 8), 0.04, new THREE.Vector3()));
  const skull = curve([[199, 182], [180, 172], [165, 161], [159, 143], [160, 124]], 3).map(onSide).map(([u, v]) => head.point(u, v, 0.085, new THREE.Vector3()));
  const tube = (pts, r) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, r, 6);
  return [tube([...skull, ...up(-1.25, 0.22)], 0.017)];
}

export function buildPanther(mats, pause) {
  const lit = (g, geo, home) => { const m = new THREE.Mesh(geo, mats.line); if (home) m.position.copy(home).negate(); m.renderOrder = 2; g.add(m); };
  const kept = {};
  return assemble(head, mats, {
    list,
    // the line work rides on its plate
    extra(def, flipped, g, centre) {
      const top = def.lift ?? 0, up = top + (def.depth ?? 0.05) + (def.bevel ?? 0.014) + 0.008;
      if (!flipped) {
        const drawn = LINES[def.name] || [], full = def.pair ? drawn : [...drawn, ...drawn.filter((l) => !even(l)).map(flip)];
        const at = (map) => (l) => Object.assign(l.map(map), { closed: l.closed });
        const lines = [...full.map(at(onHead)), ...(SIDE_LINES[def.name] || []).map(at(onSide))];
        const fine = def.name === 'weave' ? hatch(WEAVE, { cell: 25, rows: 5, turn: 0.15, seed: 6 }).map(at(onSide)) : (PATCH[def.name]?.() || []).map(at(onHead));
        kept.geo = [
          lines.length && head.strokes(lines, { width: 0.0052, soft: 0.023, lift: up }),
          fine.length && head.strokes(fine, { width: 0.0055, lift: up }),
        ].filter(Boolean);
      } else kept.geo = kept.geo.map((geo) => mirror({ geo }).geo);
      for (const geo of kept.geo) lit(g, geo, centre);
      if (def.name === 'temple') {
        const make = () => (kept.ear = earGeometry());
        const ear = flipped ? mirror({ geo: kept.ear }).geo : make();
        const m = new THREE.Mesh(ear, mats.skin); m.position.copy(centre).negate(); g.add(m);
        // violet rim: up the back of the ear, and on round the panel below it
        const rims = flipped ? kept.rims.map((geo) => mirror({ geo }).geo) : (kept.rims = earRims());
        for (const geo of rims) { const r = new THREE.Mesh(geo, mats.trim); r.position.copy(centre).negate(); g.add(r); }
      }
    },
    finish(mask) {
      // silver claws from the collar: hidden inside the head until it opens
      const claw = new THREE.ConeGeometry(0.085, 0.46, 5, 6), p = claw.attributes.position;
      for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setZ(i, p.getZ(i) * 0.6 + 0.35 * y * y); }
      claw.rotateX(Math.PI); claw.computeVertexNormals();
      [[-0.28, -0.995], [-0.14, -1.03], [0, -1.045], [0.14, -1.03], [0.28, -0.995]].forEach(([x, y], i) => {
        const g = new THREE.Group(); g.add(new THREE.Mesh(claw, mats.claw)); g.position.set(0, -0.3, 0); mask.root.add(g);
        mask.plates.push({ g, home: g.position.clone(), to: new THREE.Vector3(x, y, 0.7), spin: new THREE.Vector3(0.1, 0, x * 0.7), seed: 60 + i, delay: 0.1 });
      });
      mask.inner = new THREE.Group();
      mask.eyes = litEyes(head, mats, EYE(), { glow: [0.95, 0.5], out: 0.2 });
      mask.inner.add(head.lining(mats.under), mask.eyes);
      mask.root.add(mask.inner);
      mask.pulse = (v) => { mats.line.color.set('#8a74ff').multiplyScalar(v); };
    },
  }, pause);
}

// materials only this helmet uses
export function pantherPaint(shared) {
  const c = document.createElement('canvas'); c.width = c.height = 64; // a small raised triangle weave
  const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 64, 64); x.fillStyle = '#fff';
  for (const [a, b, d] of [[0, 0, 1], [32, 0, 1], [0, 32, -1], [32, 32, -1]]) { x.beginPath(); x.moveTo(a + 4, b + (d > 0 ? 28 : 4)); x.lineTo(a + 28, b + (d > 0 ? 28 : 4)); x.lineTo(a + 16, b + (d > 0 ? 6 : 26)); x.fill(); }
  const weave = new THREE.CanvasTexture(c); weave.wrapS = weave.wrapT = THREE.RepeatWrapping; weave.repeat.set(17, 17); weave.anisotropy = 8;
  return {
    ...shared,
    skin: new THREE.MeshPhysicalMaterial({ color: '#1b1433', metalness: 0.75, roughness: 0.42, clearcoat: 0.55, clearcoatRoughness: 0.22, envMapIntensity: 0.62 }),
    panel: new THREE.MeshStandardMaterial({ color: '#120c22', metalness: 0.55, roughness: 0.5, envMapIntensity: 0.7 }),
    weave: new THREE.MeshStandardMaterial({ color: '#2a2342', metalness: 0.75, roughness: 0.42, bumpMap: weave, bumpScale: 1.3, envMapIntensity: 0.6 }),
    trim: new THREE.MeshStandardMaterial({ color: '#8f7cc4', metalness: 1, roughness: 0.3 }),
    claw: new THREE.MeshStandardMaterial({ color: '#c3c0d6', metalness: 1, roughness: 0.28, flatShading: true }),
    line: new THREE.MeshBasicMaterial({ color: '#8a74ff', vertexColors: true, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }),
    under: new THREE.MeshStandardMaterial({ color: '#07050d', metalness: 0.2, roughness: 0.9, envMapIntensity: 0.3 }),
  };
}
