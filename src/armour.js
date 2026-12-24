// The red and gold helmet, modelled from scratch. Outlines are in the pixels of
// a front-view drawing whose centre line is x = 947; head.js does the wrapping.
import * as THREE from 'three';
import { createHead, assemble, litEyes, gauss, smooth, curve, join, whole } from './head.js';

const head = createHead({
  cx: 947, cy: 994, scale: 504,
  relief(X, Y, z) {
    if (z <= 0) return 0;
    const ax = Math.abs(X);
    let h = 0;
    h -= 0.05 * gauss(ax - 0.42, 0.26) * gauss(Y + 0.06, 0.1);          // eye line
    h -= 0.05 * gauss(ax - 0.6, 0.2) * gauss(Y + 0.62, 0.3);            // hollow cheeks
    h += 0.035 * gauss(X, 0.34) * gauss(Y + 0.95, 0.22);                // mouth pushes forward
    return h * smooth(0, 0.4, z);
  },
});
const { onHead, sheet } = head;

/* ---------- the plates ---------- */

const peak = (dy) => curve([[947, 736 + dy], [905, 728 + dy], [862, 698 + dy], [815, 645 + dy], [768, 588 + dy], [728, 543 + dy], [692, 517 + dy], [655, 505 + dy], [618, 503 + dy]], 3);
const EYE = () => sheet(curve([[632, 962], [700, 984], [775, 1006], [846, 1022]], 3), curve([[840, 1048], [822, 1066], [770, 1064], [712, 1054], [664, 1035], [636, 1002]], 3));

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

export const buildMask = (mats, pause) => assemble(head, mats, { list: plateList, finish: (mask) => finish(mask, mats) }, pause);

function finish(mask, mats) {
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
    mask.root.add(g);
    mask.plates.push({ g, home: g.position.clone(), baseY: base, to: new THREE.Vector3(s * 0.84, 0.02, 1.2), spin: new THREE.Vector3(0.3, -s * 1.1, 0.2), seed: 40 + s, delay: 0.05 });
  }
  mask.inner = new THREE.Group();
  mask.eyes = litEyes(head, mats, EYE());
  mask.inner.add(head.lining(mats.under), mask.eyes);
  mask.root.add(mask.inner);
}
