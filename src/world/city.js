import * as THREE from 'three';
import { cvs, mkTex } from '../world/utils.js';

export function buildCity(ctx) {
  const { A, BOX, D, PBR, THREE, accent, bx, col, cyl, haloTex, metal, neon, pbr, pbrT, projects, put, redo, rnd, scene, site, std } = ctx;

// ---- Outside: day ----
  const day = new THREE.Group(),
    night = new THREE.Group();
  scene.add(day, night);
  const gcv = cvs(256, 256),
    gx = gcv.getContext('2d');
  gx.fillStyle = '#5b8a3f';
  gx.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 3500; k++) {
    gx.fillStyle = `rgb(${(70 + rnd() * 40) | 0},${(120 + rnd() * 40) | 0},${(48 + rnd() * 24) | 0})`;
    gx.fillRect(rnd() * 256, rnd() * 256, 2, 3);
  }
  put(
    new THREE.PlaneGeometry(400, 400),
    pbr(PBR.grass, 80, 80, 0xffffff),
    60,
    -0.02,
    0,
    day,
    false
  ).rotation.x = -Math.PI / 2;
  const house = new THREE.Group();
  house.position.set(15, 0, -4);
  house.rotation.y = -Math.PI / 2;
  day.add(house);
  const brickM = pbrT(PBR.brick, 2.2, 0xe0b098),
    roofM = pbrT(PBR.roof, 1.5, 0xffffff),
    whiteT = std(0xf6f4ee, 0.5),
    glassD = std(0x9ebfd9, 0.08, 0.5);
  bx(6, 3.2, 5, brickM, 0, 1.6, 0, house);
  bx(6.1, 0.18, 5.1, std(0xe9e4da, 0.8), 0, 3.25, 0, house);
  const roofSlab = (z, rx) => {
    const r = bx(6.7, 0.14, 3.2, roofM, 0, 3.2 + 0.82, z, house);
    r.rotation.x = rx;
    return r;
  };
  roofSlab(1.38, 0.49);
  roofSlab(-1.38, -0.49);
  bx(6.75, 0.12, 0.3, roofM, 0, 3.2 + 1.5, 0, house);
  [-1, 1].forEach(sd => {
    const sh = new THREE.Shape();
    sh.moveTo(-2.5, 0);
    sh.lineTo(2.5, 0);
    sh.lineTo(0, 1.5);
    const g = new THREE.ExtrudeGeometry(sh, { depth: 0.12, bevelEnabled: false });
    g.rotateY(Math.PI / 2);
    put(g, brickM, sd * 3.0 - 0.06, 3.3, 0, house);
  });
  bx(0.6, 1.5, 0.6, brickM, 1.8, 4.5, -0.9, house);
  bx(0.72, 0.1, 0.72, std(0x7d7a74, 0.9), 1.8, 5.3, -0.9, house);
  bx(1.0, 2.1, 0.1, std(0x3f5f7a, 0.6), -1.3, 1.05, 2.53, house);
  bx(0.08, 0.5, 0.04, glassD, -1.3, 1.5, 2.6, house);
  put(new THREE.SphereGeometry(0.04, 8, 6), std(0xd6b45c, 0.3, 0.9), -1.0, 1.0, 2.6, house);
  bx(1.8, 0.14, 1.0, std(0xb0aca4, 0.9), -1.3, 0.07, 3.0, house);
  bx(1.9, 0.1, 1.1, whiteT, -1.3, 2.35, 3.0, house);
  [-2.15, -0.45].forEach(x => bx(0.08, 2.3, 0.08, whiteT, x, 1.15, 3.45, house));
  [0.9, 2.2].forEach(x => {
    bx(1.16, 1.36, 0.08, whiteT, x, 1.75, 2.5, house);
    bx(1.0, 1.2, 0.06, glassD, x, 1.75, 2.54, house);
    bx(0.04, 1.2, 0.04, whiteT, x, 1.75, 2.58, house);
    bx(1.0, 0.04, 0.04, whiteT, x, 1.75, 2.58, house);
    bx(1.3, 0.06, 0.2, std(0xb0aca4, 0.9), x, 1.04, 2.6, house);
  });
  [-2, 0, 2].forEach(x => bx(0.9, 1.0, 0.06, glassD, x, 1.8, -2.54, house));
  const bench = new THREE.Group();
  bench.position.set(8.6, 0, -1.2);
  bench.rotation.y = -Math.PI / 2;
  day.add(bench);
  const slat = pbrT(PBR.wood, 0.7, 0xd9a070);
  for (let k = 0; k < 4; k++) bx(1.5, 0.04, 0.08, slat, 0, 0.46, -0.15 + k * 0.1, bench);
  for (let k = 0; k < 3; k++) {
    const b = bx(1.5, 0.08, 0.03, slat, 0, 0.7 + k * 0.1, -0.28, bench);
    b.rotation.x = -0.15;
  }
  [-0.65, 0.65].forEach(x => {
    bx(0.05, 0.46, 0.5, metal, x, 0.23, 0, bench);
    bx(0.05, 0.4, 0.05, metal, x, 0.66, -0.27, bench);
  });
  const trees = [];
  [
    [11, 4.5],
    [18, 7],
    [17, -11],
    [10.5, -6.5],
    [24, -2],
  ].forEach(([x, z]) => {
    const t = new THREE.Group();
    t.position.set(x, 0, z);
    cyl(0.18, 0.28, 2.2, 8, std(0x5a4030, 1), 0, 1.1, 0, t);
    const lm = std(0x3f7a3c, 0.9);
    [
      [0, 3.2, 0, 1.5],
      [0.7, 2.7, 0.3, 1.1],
      [-0.6, 2.8, -0.3, 1.2],
    ].forEach(([a, b, c, r]) => put(new THREE.IcosahedronGeometry(r, 1), lm, a, b, c, t));
    day.add(t);
    trees.push(t);
  });
  const fence = new THREE.InstancedMesh(BOX, std(0xf1ede4, 0.8), 34);
  let fi = 0;
  for (let k = 0; k < 40 && fi < 34; k++) {
    const z = -9 + k * 0.3;
    if (z > -6.2 && z < -4.4) continue;
    D.position.set(11.2, 0.45, z);
    D.rotation.set(0, 0, 0);
    D.scale.set(0.03, 0.9, 0.06);
    D.updateMatrix();
    fence.setMatrixAt(fi++, D.matrix);
  }
  fence.count = fi;
  fence.castShadow = true;
  day.add(fence);
  bx(0.04, 0.05, 9, std(0xf1ede4, 0.8), 11.2, 0.7, -4.5, day);
  bx(0.04, 0.05, 9, std(0xf1ede4, 0.8), 11.2, 0.25, -4.5, day);
  for (let k = 0; k < 7; k++)
    bx(0.8, 0.04, 0.5, std(0xa9a49a, 1), 9.8 + k * 0.4, 0.02, -1.6 - k * 0.55, day, false);
  const clouds = [],
    cloudMats = [];
  for (let i = 0; i < 7; i++) {
    const g = new THREE.Group(),
      mt = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, fog: false });
    for (let k = 0; k < 4; k++)
      put(
        new THREE.SphereGeometry(6 + rnd() * 5, 12, 8),
        mt,
        k * 8 - 12,
        rnd() * 3,
        rnd() * 6,
        g,
        false
      ).scale.y = 0.4;
    g.position.set(70 + rnd() * 90, 45 + rnd() * 25, -140 + rnd() * 280);
    day.add(g);
    clouds.push(g);
    cloudMats.push(mt);
  }
  [
    [170, -60, 40],
    [190, 10, 55],
    [180, 70, 35],
  ].forEach(([x, z, r]) => {
    const h = put(new THREE.SphereGeometry(r, 16, 10), std(0x6f9a68, 1), x, 0, z, day, false);
    h.scale.set(1.6, 0.45, 1.3);
  });
  
// ---- Garden and street ----
  const hedge = new THREE.InstancedMesh(new THREE.SphereGeometry(0.42, 9, 7), std(0x2f6b3a, 0.9), 16),
    flw = new THREE.InstancedMesh(new THREE.SphereGeometry(0.07, 6, 5), std(0xffffff, 0.7), 46);
  let hi2 = 0;
  for (let k = 0; k < 16; k++) {
    const z = -9 + k * 0.62;
    if (z > -6.3 && z < -4.3) {
      D.scale.setScalar(0.0001);
    } else D.scale.set(0.9 + rnd() * 0.4, 0.8 + rnd() * 0.5, 0.9 + rnd() * 0.4);
    D.position.set(10.85 + rnd() * 0.1, 0.35, z);
    D.rotation.set(0, 0, 0);
    D.updateMatrix();
    hedge.setMatrixAt(hi2++, D.matrix);
  }
  hedge.castShadow = true;
  day.add(hedge);
  const FP = [0xff7a8a, 0xffd166, 0xfff1f1, 0xc58cff, 0xff9f68];
  for (let k = 0; k < 46; k++) {
    D.position.set(11.7 + rnd() * 0.5, 0.1 + rnd() * 0.06, -8.6 + k * 0.18);
    D.scale.setScalar(0.8 + rnd() * 0.6);
    D.rotation.set(0, 0, 0);
    D.updateMatrix();
    flw.setMatrixAt(k, D.matrix);
    flw.setColorAt(k, col.setHex(FP[k % 5]));
  }
  day.add(flw);
  const pineM = std(0x25563a, 0.9);
  [
    [20, -15],
    [27, 11],
    [31, -9],
    [23, 16],
  ].forEach(([x, z]) => {
    const t = new THREE.Group();
    t.position.set(x, 0, z);
    cyl(0.14, 0.2, 1.4, 8, std(0x5a4030, 1), 0, 0.7, 0, t);
    [
      [1.4, 1.6, 1.3],
      [1.1, 2.4, 1.2],
      [0.8, 3.1, 1.0],
      [0.5, 3.7, 0.8],
    ].forEach(([r, y, h]) => put(new THREE.ConeGeometry(r, h, 9), pineM, 0, y, 0, t));
    day.add(t);
    trees.push(t);
  });
  put(
    new THREE.PlaneGeometry(8, 400),
    pbr(PBR.asphalt, 2, 60, 0xffffff),
    36,
    -0.005,
    0,
    day,
    false
  ).rotation.x = -Math.PI / 2;
  [31.6, 40.4].forEach(
    x =>
      (put(
        new THREE.PlaneGeometry(1.6, 400),
        pbr(PBR.concrete, 1, 100, 0xcfd2d6),
        x + (x < 36 ? -0.8 : 0.8),
        0.0,
        0,
        day,
        false
      ).rotation.x = -Math.PI / 2)
  );
  const lanes = new THREE.InstancedMesh(BOX, std(0xf2efe4, 0.8), 60);
  for (let k = 0; k < 60; k++) {
    D.position.set(36, 0.004, -90 + k * 3);
    D.scale.set(0.12, 0.01, 1.4);
    D.rotation.set(0, 0, 0);
    D.updateMatrix();
    lanes.setMatrixAt(k, D.matrix);
  }
  day.add(lanes);
  const dcarBody = new THREE.InstancedMesh(BOX, std(0xffffff, 0.35, 0.4), 8),
    dcarCab = new THREE.InstancedMesh(BOX, std(0x20262e, 0.2, 0.6), 8),
    dcars = [],
    CC = [0xd94a3a, 0x2f6fd6, 0xf2f2f2, 0x2c2f36, 0xf2b632, 0x3aa86b, 0xa0a6ae, 0x8a4fd6];
  for (let k = 0; k < 8; k++) {
    dcars.push({ z: -80 + rnd() * 160, x: k % 2 ? 34.2 : 37.8, v: (k % 2 ? 1 : -1) * (5 + rnd() * 4) });
    dcarBody.setColorAt(k, col.setHex(CC[k]));
  }
  dcarBody.frustumCulled = dcarCab.frustumCulled = false;
  day.add(dcarBody, dcarCab);
  const nbrM = [0xe9d8b8, 0xd6e0e8, 0xe8c9c0, 0xdce8d4, 0xf0e4c4];
  [-30, -14, 2, 18, 34].forEach((z, i) => {
    const g = new THREE.Group();
    g.position.set(50, 0, z);
    g.rotation.y = -Math.PI / 2;
    day.add(g);
    bx(7, 3.4, 6, pbrT(PBR.plaster, 2, nbrM[i]), 0, 1.7, 0, g);
    [1, -1].forEach(sd => {
      const r = bx(7.6, 0.14, 3.6, roofM, 0, 4.2, sd * 1.45, g);
      r.rotation.x = sd * 0.5;
    });
    bx(1, 2, 0.1, std(0x5a3a26, 0.7), -1.5, 1, 3.03, g);
    [1, 2.4].forEach(x => bx(1.1, 1.1, 0.08, glassD, x, 1.9, 3.03, g));
  });
  const sTrees = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1.4, 1), std(0x3f7a3c, 0.9), 12),
    sTrunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.12, 0.18, 1, 6), std(0x5a4030, 1), 12);
  for (let k = 0; k < 12; k++) {
    const z = -60 + k * 11 + rnd() * 3;
    D.position.set(43.5, 2.8, z);
    D.scale.setScalar(0.8 + rnd() * 0.4);
    D.rotation.set(0, 0, 0);
    D.updateMatrix();
    sTrees.setMatrixAt(k, D.matrix);
    D.position.set(43.5, 1, z);
    D.scale.set(1, 2, 1);
    D.updateMatrix();
    sTrunk.setMatrixAt(k, D.matrix);
  }
  day.add(sTrees, sTrunk);
  const birds = [];
  for (let k = 0; k < 6; k++) {
    const b = new THREE.Group(),
      bm = std(0x2a2d33, 0.8),
      wl = bx(0.5, 0.012, 0.16, bm, -0.25, 0, 0, b, false),
      wr = bx(0.5, 0.012, 0.16, bm, 0.25, 0, 0, b, false);
    b.userData = { wl, wr, r: 14 + k * 3, a: k * 1.1, y: 14 + (k % 3) * 4 };
    day.add(b);
    birds.push(b);
  }

  
// ---- Outside: night ----
  put(new THREE.PlaneGeometry(400, 400), std(0x07090f, 0.35, 0.6), 60, -0.03, 0, night, false).rotation.x =
    -Math.PI / 2;
  const wc = cvs(128, 128),
    wx = wc.getContext('2d');
  wx.fillStyle = '#000';
  wx.fillRect(0, 0, 128, 128);
  const wpal = ['#ffd696', '#9ad2ff', `rgb(${A})`, '#ffe9b8'];
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++)
      if (rnd() < 0.5) {
        wx.fillStyle = wpal[Math.floor(rnd() * 4)];
        wx.fillRect(i * 32 + 5, j * 32 + 6, 22, 18);
      }
  const towerMat = std(0x0b0f18, 0.5, 0.5, {
    emissive: 0xffffff,
    emissiveMap: mkTex(wc, [1, 1]),
    emissiveIntensity: 1,
  });
  const towerG = (w, h, d) => {
    const g = new THREE.BoxGeometry(w, h, d),
      uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) {
      const f = Math.floor(i / 4);
      if (f < 2) uv.setXY(i, (uv.getX(i) * d) / 3, (uv.getY(i) * h) / 3);
      else if (f > 3) uv.setXY(i, (uv.getX(i) * w) / 3, (uv.getY(i) * h) / 3);
    }
    return g;
  };
  for (let gx2 = 0; gx2 < 7; gx2++)
    for (let gz = -6; gz <= 6; gz++) {
      const x = 18 + gx2 * 11 + (rnd() - 0.5) * 4,
        z = gz * 11 + (rnd() - 0.5) * 4;
      if (
        (x < 30 && Math.abs(z) < 16) ||
        Math.abs(z) < 4 ||
        [24, 48, 72].some(r => Math.abs(x - r) < 4) ||
        rnd() < 0.2
      )
        continue;
      const w = 5 + rnd() * 3,
        d = 5 + rnd() * 3,
        h = 10 + rnd() * 30 + gx2 * 6;
      put(towerG(w, h, d), towerMat, x, h / 2, z, night, false);
      if (rnd() < 0.45) bx(w + 0.3, 0.3, d + 0.3, neon, x, h + 0.15, z, night, false);
      if (rnd() < 0.25) cyl(0.12, 0.2, 8, 6, neon, x, h + 4, z, night).castShadow = false;
    }
  const dash = new THREE.InstancedMesh(BOX, neon, 160);
  let di = 0;
  const dashAt = (x, z, sx, sz) => {
    D.position.set(x, 0.02, z);
    D.rotation.set(0, 0, 0);
    D.scale.set(sx, 0.02, sz);
    D.updateMatrix();
    dash.setMatrixAt(di++, D.matrix);
  };
  for (let k = 0; k < 28; k++) dashAt(8 + k * 3.5, 0, 1.6, 0.18);
  [24, 48, 72].forEach(x => {
    for (let k = 0; k < 40; k++) dashAt(x, -68 + k * 3.5, 0.18, 1.6);
  });
  dash.count = di;
  night.add(dash);
  const veh = new THREE.InstancedMesh(BOX, new THREE.MeshBasicMaterial({ color: 0xffffff }), 40),
    vpal = [accent.getHex(), 0xff4fd8, 0xfff2b0],
    cars = [];
  veh.frustumCulled = false;
  for (let k = 0; k < 40; k++) {
    const ax = rnd() < 0.5;
    cars.push({
      ax,
      p: ax ? 8 + rnd() * 92 : -70 + rnd() * 140,
      lane: ax ? (Math.floor(rnd() * 7) - 3) * 9 + 4.5 : 24 + Math.floor(rnd() * 3) * 24 + 3,
      y: 5 + rnd() * 25,
      v: 6 + rnd() * 8,
    });
    veh.setColorAt(k, col.setHex(vpal[k % 3]));
  }
  night.add(veh);
  const boards = [],
    board = (txt, x, y, z) => {
      const c = cvs(512, 200),
        q = c.getContext('2d'),
        t = mkTex(c),
        draw = () => {
          q.clearRect(0, 0, 512, 200);
          q.font = '800 84px "Exo 2",sans-serif';
          q.textAlign = 'center';
          q.shadowColor = `rgb(${A})`;
          q.shadowBlur = 24;
          q.fillStyle = '#fff';
          q.fillText(txt, 256, 120, 480);
          q.strokeStyle = `rgb(${A})`;
          q.lineWidth = 6;
          q.strokeRect(6, 40, 500, 130);
          t.needsUpdate = true;
        };
      draw();
      redo.push(draw);
      const p = new THREE.Mesh(
        new THREE.PlaneGeometry(9, 3.5),
        new THREE.MeshBasicMaterial({
          map: t,
          transparent: true,
          toneMapped: false,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      p.position.set(x, y, z);
      p.rotation.y = -Math.PI / 2;
      night.add(p);
      boards.push(p);
    };
  board(site.name, 20, 14, -9);
  board(site.world.name, 27, 24, 8);
  board((projects[0] || { title: 'Hello' }).title, 19, 9, -22);
  const beams = [];
  [
    [40, -30],
    [58, 24],
  ].forEach(([x, z]) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const geo = new THREE.ConeGeometry(3, 70, 16, 1, true);
    geo.rotateX(Math.PI);
    geo.translate(0, 35, 0);
    const bm = new THREE.Mesh(
      geo,
      new THREE.MeshBasicMaterial({
        color: accent,
        transparent: true,
        opacity: 0.12,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    bm.rotation.x = 0.5;
    g.add(bm);
    night.add(g);
    beams.push(g);
  });
  
// ---- Night street ----
  const roadAt = (x, z, w, d) => {
    const r = put(
      new THREE.PlaneGeometry(w, d),
      pbr(PBR.asphalt, w / 4, d / 4, 0x7b8190, { roughness: 1, metalness: 0.15 }),
      x,
      0.004,
      z,
      night,
      false
    );
    r.rotation.x = -Math.PI / 2;
  };
  roadAt(58, 0, 100, 6);
  [24, 48, 72].forEach(x => roadAt(x, 0, 6, 140, 0));
  const lampH = new THREE.InstancedMesh(
      BOX,
      new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }),
      40
    ),
    lampP = new THREE.InstancedMesh(BOX, std(0x1a1e26, 0.5, 0.7), 40);
  let li = 0;
  for (let k = 0; k < 20; k++)
    [-4.2, 4.2].forEach(sz => {
      const x = 10 + k * 5;
      D.position.set(x, 2.4, sz);
      D.scale.set(0.14, 4.8, 0.14);
      D.rotation.set(0, 0, 0);
      D.updateMatrix();
      lampP.setMatrixAt(li, D.matrix);
      D.position.set(x, 4.85, sz * 0.88);
      D.scale.set(0.5, 0.1, 0.3);
      D.updateMatrix();
      lampH.setMatrixAt(li, D.matrix);
      lampH.setColorAt(li, col.setHex(k % 3 === 0 ? 0xff9ad8 : 0xbfe9ff));
      li++;
    });
  night.add(lampP, lampH);
  const poolM = new THREE.MeshBasicMaterial({
      map: haloTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
      opacity: 0.55,
    }),
    pools = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), poolM, 34),
    PC2 = [0x33e6ff, 0xff3df2, 0xffb347];
  for (let k = 0; k < 34; k++) {
    D.position.set(10 + k * 3.4 + rnd() * 2, 0.03, (k % 2 ? -1 : 1) * (3 + rnd() * 3));
    D.scale.set(8 + rnd() * 6, 8 + rnd() * 6, 1);
    D.rotation.set(-Math.PI / 2, 0, 0);
    D.updateMatrix();
    pools.setMatrixAt(k, D.matrix);
    pools.setColorAt(k, col.setHex(PC2[k % 3]));
  }
  night.add(pools);
  const rail = new THREE.Group();
  night.add(rail);
  bx(130, 0.5, 2.4, std(0x1a1e26, 0.5, 0.6), 70, 17.6, -26, rail, false);
  bx(130, 0.08, 0.1, neon, 70, 17.95, -24.9, rail, false);
  for (let k = 0; k < 26; k++) bx(0.8, 17.6, 0.8, std(0x1a1e26, 0.6, 0.5), 8 + k * 5, 8.8, -26, rail, false);
  const trainM = std(0x0d1118, 0.3, 0.8),
    winM = new THREE.MeshBasicMaterial({ color: 0xbfe9ff, toneMapped: false }),
    train = new THREE.Group();
  night.add(train);
  [0, 1, 2].forEach(i => {
    bx(9, 2.2, 2.2, trainM, i * 9.4, 0, 0, train, false);
    bx(8.6, 0.55, 0.05, winM, i * 9.4, 0.3, 1.13, train, false);
    bx(8.6, 0.55, 0.05, winM, i * 9.4, 0.3, -1.13, train, false);
  });
  bx(0.2, 0.1, 2.0, neon, -4.6, -0.5, 0, train, false);
  train.position.set(40, 19, -26);
  board(
    String(site.role)
      .split(/[,/·|]/)[0]
      .trim(),
    32,
    18,
    14
  );
  board(String(site.skills[0] || 'Code').toUpperCase(), 46, 30, -16);

  // Shooting star: a brief streak that fires every few seconds at night.
  const starMat = new THREE.MeshBasicMaterial({
      color: 0xdff2ff,
      transparent: true,
      opacity: 0,
      toneMapped: false,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
    shootStar = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.06), starMat);
  shootStar.visible = false;
  shootStar.raycast = () => {};
  night.add(shootStar);
  let starT = 6 + rnd() * 8,
    starLife = 0;

  Object.assign(ctx, { beams, birds, board, boards, cars, cloudMats, clouds, day, dcarBody, dcarCab, dcars, glassD, night, roofM, shootStar, towerMat, train, trees, veh });
}
