import * as THREE from 'three';

export function buildLiving(ctx) {
  const { PBR, THREE, accent, bx, cyl, dark, lf2, metal, pbrT, pot, put, rgbMat, room, rosette, screenMat, std, tabTex, tvTex, walnut, wood } = ctx;

// ---- Living area ----
  const tvG = new THREE.Group();
  tvG.position.set(-3.93, 1.4, 1.2);
  tvG.rotation.y = Math.PI / 2;
  room.add(tvG);
  bx(1.5, 0.86, 0.04, dark, 0, 0, 0, tvG);
  const tvS = new THREE.Mesh(new THREE.PlaneGeometry(1.44, 0.8), screenMat(tvTex));
  tvS.position.z = 0.022;
  tvG.add(tvS);
  bx(1.58, 0.02, 0.02, rgbMat(0.1), 0, 0.44, -0.03, tvG, false);
  bx(1.58, 0.02, 0.02, rgbMat(0.3), 0, -0.44, -0.03, tvG, false);
  bx(0.02, 0.9, 0.02, rgbMat(0.5), -0.78, 0, -0.03, tvG, false);
  bx(0.02, 0.9, 0.02, rgbMat(0.7), 0.78, 0, -0.03, tvG, false);
  bx(1.1, 0.07, 0.1, dark, 0, -0.6, 0.04, tvG);
  bx(0.4, 0.45, 2, walnut, -3.77, 0.225, 1.2, room);
  bx(0.3, 0.06, 0.4, dark, -3.77, 0.48, 0.6, room);
  bx(0.06, 0.02, 0.06, rgbMat(0.2), -3.62, 0.5, 0.6, room, false);
  {
    const b = pot(-3.75, 1.9, 0.07, 0.12, 0xb5654a, 0.45);
    rosette(-3.75, b, 1.9, 9, 0.3, lf2);
  }
  const sofa = new THREE.Group();
  sofa.userData.merge = true;
  sofa.position.set(-1.2, 0, 1.2);
  sofa.rotation.y = -Math.PI / 2;
  room.add(sofa);
  const fabric = pbrT(PBR.fabric, 0.5, 0x7a8696),
    cush = pbrT(PBR.fabric, 0.5, 0x8c98a8),
    pill = pbrT(PBR.fabric, 0.5, accent.clone().multiplyScalar(0.85));
  bx(2.1, 0.4, 0.95, fabric, 0, 0.25, 0, sofa);
  bx(0.98, 0.13, 0.8, cush, -0.5, 0.52, 0.06, sofa);
  bx(0.98, 0.13, 0.8, cush, 0.5, 0.52, 0.06, sofa);
  bx(2.1, 0.6, 0.2, fabric, 0, 0.75, -0.38, sofa);
  [-0.5, 0.5].forEach(o => {
    bx(0.95, 0.42, 0.16, cush, o, 0.8, -0.24, sofa).rotation.x = -0.18;
  });
  [-1.05, 1.05].forEach(o => bx(0.2, 0.58, 0.95, fabric, o, 0.43, 0, sofa));
  bx(0.34, 0.34, 0.1, pill, 0.7, 0.78, -0.08, sofa).rotation.set(-0.2, 0, 0.3);
  [
    [-0.95, 0.05],
    [0.95, 0.05],
    [-0.95, 0.85],
    [0.95, 0.85],
  ].forEach(([a, b]) => bx(0.05, 0.06, 0.05, metal, a, 0.03, b - 0.45, sofa, false));
  const brass = std(0xb08d57, 0.3, 0.9);
  {
    const top = put(new THREE.CylinderGeometry(0.45, 0.45, 0.035, 40), wood, -2.4, 0.3825, 1.2, room);
    top.scale.set(0.67, 1, 1);
    const lip = put(new THREE.CylinderGeometry(0.43, 0.41, 0.03, 40), walnut, -2.4, 0.35, 1.2, room);
    lip.scale.set(0.67, 1, 1);
    const sh = put(new THREE.CylinderGeometry(0.36, 0.36, 0.02, 32), walnut, -2.4, 0.16, 1.2, room);
    sh.scale.set(0.67, 1, 1);
    [
      [-0.2, -0.32],
      [0.2, -0.32],
      [-0.2, 0.32],
      [0.2, 0.32],
    ].forEach(([a, b]) => {
      const l = cyl(0.022, 0.012, 0.36, 10, walnut, -2.4 + a * 1.06, 0.18, 1.2 + b * 1.06, room);
      l.rotation.set(b > 0 ? -0.07 : 0.07, 0, a > 0 ? 0.07 : -0.07);
      cyl(0.013, 0.013, 0.02, 8, brass, -2.4 + a * 1.1, 0.01, 1.2 + b * 1.1, room);
    });
  }
  cyl(0.04, 0.035, 0.09, 12, std(0xe8e4dc, 0.4), -2.45, 0.44, 0.95, room);
  const remote = bx(0.05, 0.015, 0.16, dark, -2.35, 0.405, 1.45, room);
  remote.userData.m = 0;
  cyl(0.07, 0.05, 0.08, 12, std(0xb5654a, 0.9), -2.4, 0.44, 1.2, room);

  
// ---- Dining table ----
  bx(0.95, 0.035, 1.7, wood, 2.55, 0.7475, -1, room);
  bx(0.91, 0.02, 1.66, walnut, 2.55, 0.72, -1, room);
  bx(0.97, 0.012, 1.72, walnut, 2.55, 0.7655 - 0.0155, -1, room, false);
  [-0.37, 0.37].forEach(a => bx(0.03, 0.08, 1.5, walnut, 2.55 + a, 0.675, -1, room));
  [-0.76, 0.76].forEach(b => bx(0.74, 0.08, 0.03, walnut, 2.55, 0.675, -1 + b, room));
  [
    [-0.4, -0.78],
    [0.4, -0.78],
    [-0.4, 0.78],
    [0.4, 0.78],
  ].forEach(([a, b]) => {
    cyl(0.032, 0.018, 0.68, 10, walnut, 2.55 + a, 0.35, -1 + b, room);
    cyl(0.02, 0.02, 0.02, 8, brass, 2.55 + a, 0.01, -1 + b, room);
  });
  bx(0.03, 0.03, 1.4, walnut, 2.55, 0.2, -1, room);
  bx(0.8, 0.025, 0.025, walnut, 2.55, 0.2, -1, room);
  const dChair = (x, z, ry) => {
    const g = new THREE.Group();
    g.userData.merge = true;
    g.position.set(x, 0, z);
    g.rotation.y = ry;
    room.add(g);
    const cu = pbrT(PBR.fabric, 0.5, 0x7d9279);
    bx(0.44, 0.04, 0.44, wood, 0, 0.43, 0, g);
    bx(0.4, 0.045, 0.4, cu, 0, 0.475, 0.005, g);
    [
      [-0.19, 0.19],
      [0.19, 0.19],
    ].forEach(([a, b]) => {
      cyl(0.02, 0.014, 0.43, 8, wood, a, 0.215, b, g).rotation.x = -0.04;
    });
    [-0.19, 0.19].forEach(a => {
      bx(0.035, 0.55, 0.035, wood, a, 0.7, -0.2, g).rotation.x = -0.08;
      cyl(0.02, 0.014, 0.43, 8, wood, a, 0.215, -0.19, g).rotation.x = 0.04;
    });
    bx(0.42, 0.07, 0.03, wood, 0, 0.96, -0.235, g).rotation.x = -0.08;
    for (let k = -2; k <= 2; k++) bx(0.022, 0.32, 0.016, wood, k * 0.085, 0.74, -0.215, g).rotation.x = -0.08;
    bx(0.36, 0.018, 0.018, wood, 0, 0.15, 0.19, g);
    bx(0.36, 0.018, 0.018, wood, 0, 0.15, -0.19, g);
    bx(0.018, 0.018, 0.36, wood, -0.19, 0.15, 0, g);
    bx(0.018, 0.018, 0.36, wood, 0.19, 0.15, 0, g);
  };
  dChair(1.7, -0.75, Math.PI / 2);
  dChair(2.55, 0.3, Math.PI);
  cyl(0.04, 0.035, 0.09, 12, std(0xe8e4dc, 0.4), 2.85, 0.81, -0.35, room);
  cyl(0.05, 0.04, 0.16, 10, std(0x9ebfd9, 0.2, 0.2), 2.6, 0.85, -0.3, room);
  for (let k = 0; k < 4; k++)
    put(
      new THREE.SphereGeometry(0.035, 8, 6),
      std([0xff7a8a, 0xffd166, 0xfff1f1, 0xff9f68][k], 0.8),
      2.6 + (k - 1.5) * 0.03,
      0.97 + (k % 2) * 0.03,
      -0.3,
      room,
      false
    );
  const tg = new THREE.Group();
  tg.position.set(2.5, 0.765, -1.55);
  tg.rotation.y = Math.PI;
  room.add(tg);
  bx(0.25, 0.01, 0.1, dark, 0, 0.005, 0.04, tg);
  const lean = new THREE.Group();
  lean.rotation.x = -0.3;
  tg.add(lean);
  bx(0.25, 0.17, 0.01, dark, 0, 0.09, 0, lean);
  const tabS = new THREE.Mesh(new THREE.PlaneGeometry(0.235, 0.16), screenMat(tabTex));
  tabS.position.set(0, 0.09, 0.0055);
  lean.add(tabS);

  Object.assign(ctx, { brass, pill, remote, sofa, tvG });
}
