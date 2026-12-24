// The power core: housing (back), coil ring (middle), front frame with the A mark.
// The three layers slide apart along z, one per service.
import * as THREE from 'three';

const TAU = Math.PI * 2;

function ringShape(outer, inner, notches = 0, depth = 0.08) {
  const s = new THREE.Shape();
  const n = 160;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * TAU;
    let r = outer;
    if (notches) {
      const f = ((a / TAU) * notches) % 1;
      if (f > 0.42 && f < 0.58) r -= depth;
    }
    s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
  }
  s.holes.push(new THREE.Path().absarc(0, 0, inner, 0, TAU, true));
  return s;
}
const extrude = (shape, depth, bevel = 0.02) => {
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 2, curveSegments: 72 });
  g.translate(0, 0, -depth / 2);
  return g;
};

// the A mark: an arrowhead "A" with no crossbar
export function markShape(k = 1) {
  const s = new THREE.Shape();
  [[0, 0.52], [0.5, -0.4], [0.24, -0.4], [0, 0.06], [-0.24, -0.4], [-0.5, -0.4]].forEach(([x, y], i) => s[i ? 'lineTo' : 'moveTo'](x * k, y * k));
  s.closePath();
  return s;
}

export function buildCore(sets) {
  const root = new THREE.Group();
  const back = new THREE.Group(), mid = new THREE.Group(), front = new THREE.Group();
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1);
  const Z = new THREE.Vector3(0, 0, 1);

  /* back: housing */
  back.add(new THREE.Mesh(extrude(ringShape(1.72, 1.28, 12, 0.09), 0.34, 0.035), sets.back.paint));
  back.add(new THREE.Mesh(extrude(ringShape(1.3, 1.2), 0.42, 0.02), sets.back.trim));
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(1.24, 1.24, 0.1, 80).rotateX(Math.PI / 2), sets.back.steel);
  plate.position.z = -0.14;
  back.add(plate);
  const bolts = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.06, 0.06, 0.08, 6).rotateX(Math.PI / 2), sets.back.trim, 12);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    bolts.setMatrixAt(i, m4.compose(new THREE.Vector3(Math.cos(a) * 1.5, Math.sin(a) * 1.5, 0.21), q.identity(), one));
  }
  back.add(bolts);

  /* mid: coils over a light ring */
  const N = 10;
  const arc = new THREE.Shape();
  const half = (TAU / N) * 0.33;
  arc.absarc(0, 0, 1.13, -half, half, false);
  arc.absarc(0, 0, 0.77, half, -half, true);
  const coilBody = extrude(arc, 0.2, 0.025);
  const coils = [];
  for (let i = 0; i < N; i++) {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(coilBody, sets.mid.steel));
    const wires = new THREE.InstancedMesh(new THREE.TorusGeometry(0.2, 0.021, 8, 28).rotateX(Math.PI / 2).scale(1.02, 1, 0.78), sets.mid.copper, 7);
    for (let k = 0; k < 7; k++) {
      const a = -half * 0.78 + (half * 1.56 * k) / 6;
      wires.setMatrixAt(k, m4.compose(new THREE.Vector3(Math.cos(a) * 0.95, Math.sin(a) * 0.95, 0), q.setFromAxisAngle(Z, a), one));
    }
    g.add(wires);
    const lampMat = sets.mid.lamp.clone();
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.055, 0.12), lampMat);
    const la = half * 1.51;
    lamp.position.set(Math.cos(la) * 0.95, Math.sin(la) * 0.95, 0);
    lamp.rotation.z = la;
    g.add(lamp);
    g.rotation.z = Math.PI / 2 - (i / N) * TAU;
    mid.add(g);
    coils.push(lampMat);
  }
  const light = new THREE.Mesh(new THREE.TorusGeometry(0.69, 0.045, 16, 96), sets.mid.glow);
  mid.add(light);
  const ringHalo = new THREE.Sprite(sets.mid.halo.clone());
  ringHalo.scale.setScalar(3.4);
  mid.add(ringHalo);

  /* front: frame, spokes and the A */
  front.add(new THREE.Mesh(extrude(ringShape(0.66, 0.56), 0.12, 0.02), sets.front.trim));
  front.add(new THREE.Mesh(extrude(ringShape(1.22, 1.12, 24, 0.035), 0.08, 0.018), sets.front.trim));
  for (let i = 0; i < 3; i++) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.5, 0.07), sets.front.trim);
    const a = Math.PI / 2 + (i / 3) * TAU + Math.PI;
    bar.position.set(Math.cos(a) * 0.89, Math.sin(a) * 0.89, 0);
    bar.rotation.z = a - Math.PI / 2;
    front.add(bar);
  }
  const mark = new THREE.Mesh(extrude(markShape(0.86), 0.09, 0.015), sets.front.glow);
  mark.position.set(0, -0.03, 0.02);
  front.add(mark);
  const markHalo = new THREE.Sprite(sets.front.halo.clone());
  markHalo.scale.setScalar(1.9); markHalo.position.z = 0.1;
  front.add(markHalo);

  root.add(back, mid, front);
  return { root, back, mid, front, coils, light, mark, ringHalo, markHalo };
}
