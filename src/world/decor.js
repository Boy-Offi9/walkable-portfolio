import * as THREE from 'three';
import { cvs, hr, mkTex, rr, wrapText } from '../world/utils.js';

export function buildDecor(ctx) {
  const { A, BOX, D, NP, PAL, PBR, THREE, accent, brass, bx, cyl, dark, frameM, glow, halo, haloTex, imgs, leaf, leafAt, lf1, lf2, lf3, makeScreen, metal, pbr, pbrT, pill, pivot, posterPaint, pot, projects, put, redo, rgbMat, rnd, room, rosette, screenMat, site, std, trim, walnut, white, wood } = ctx;
  const sv = ctx.s;

// ---- Bookshelf and clock ----
  bx(0.03, 2.1, 1.6, walnut, -3.96, 1.05, 3.4, room);
  [-0.785, 0.785].forEach(o => bx(0.35, 2.1, 0.03, walnut, -3.8, 1.05, 3.4 + o, room));
  [0.03, 0.45, 0.9, 1.35, 1.8, 2.1].forEach(y => bx(0.35, 0.03, 1.6, walnut, -3.8, y, 3.4, room));
  const bpal = [0x27407a, 0xa8402b, 0xd6a75c, 0x2e6b5e, 0xe8e4dc, 0x5a3a6b, accent.getHex()],
    books = new THREE.InstancedMesh(BOX, std(0xffffff, 0.7), 56),
    col = new THREE.Color();
  let bi = 0;
  for (let r = 0; r < 4; r++) {
    let zz = 2.7;
    for (let k = 0; k < 14; k++) {
      const w = 0.04 + rnd() * 0.04,
        h = 0.26 + rnd() * 0.12;
      zz += w / 2;
      D.position.set(-3.78, [0.045, 0.465, 0.915, 1.365][r] + h / 2, zz);
      D.rotation.set(0, 0, 0);
      D.scale.set(0.24, h, w);
      D.updateMatrix();
      books.setMatrixAt(bi, D.matrix);
      books.setColorAt(bi++, col.setHex(bpal[Math.floor(rnd() * bpal.length)]));
      zz += w / 2 + 0.005;
    }
  }
  books.castShadow = books.receiveShadow = true;
  room.add(books);
  cyl(0.22, 0.16, 0.38, 14, std(0xb5654a, 0.9), 3.5, 0.19, 4.3, room);
  cyl(0.02, 0.03, 0.9, 6, std(0x5a4030, 1), 3.5, 0.8, 4.3, room);
  for (let k = 0; k < 9; k++) {
    const a = k * 0.7,
      l = put(
        new THREE.SphereGeometry(0.2, 10, 8),
        leaf,
        3.5 + Math.cos(a) * 0.28,
        1.0 + (k % 3) * 0.28,
        4.3 + Math.sin(a) * 0.28,
        room
      );
    l.scale.set(1, 0.35, 0.6);
    l.rotation.y = -a;
  }
  const cc = cvs(256, 256),
    cx2 = cc.getContext('2d');
  cx2.fillStyle = '#f7f5ef';
  cx2.beginPath();
  cx2.arc(128, 128, 126, 0, 6.283);
  cx2.fill();
  cx2.fillStyle = '#222';
  for (let k = 0; k < 12; k++) {
    cx2.save();
    cx2.translate(128, 128);
    cx2.rotate(k * 0.5236);
    cx2.fillRect(-3, -118, 6, k % 3 ? 14 : 24);
    cx2.restore();
  }
  const face = new THREE.Mesh(
    new THREE.CircleGeometry(0.24, 40),
    new THREE.MeshBasicMaterial({ map: mkTex(cc), toneMapped: false })
  );
  face.position.set(0.9, 2.3, -4.965);
  room.add(face);
  const hourH = new THREE.Group(),
    minH = new THREE.Group();
  hourH.position.set(0.9, 2.3, -4.96);
  minH.position.set(0.9, 2.3, -4.955);
  room.add(hourH, minH);
  bx(0.014, 0.12, 0.004, metal, 0, 0.06, 0, hourH, false);
  bx(0.009, 0.18, 0.004, metal, 0, 0.09, 0, minH, false);

  
// ---- Room fill ----
  const grp = (x, y, z, ry = 0, p = room) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    g.userData.merge = true;
    p.add(g);
    return g;
  };
  const plant = (x, z, h) => {
    const b = pot(x, z, 0.17, 0.3, 0xd8d2c6);
    cyl(0.012, 0.02, h * 0.9, 6, std(0x6b4a34, 0.9), x, b + h * 0.45, z, room);
    for (let k = 0; k < 16; k++) {
      const u = k / 15,
        az = k * 2.4,
        r = 0.02 + 0.03 * u,
        sc = (1.15 - 0.45 * u) * (h / 0.9);
      leafAt(
        x + Math.sin(az) * r,
        b + h * (0.3 + 0.7 * u),
        z + Math.cos(az) * r,
        az,
        1.0 - 0.6 * u,
        sc,
        [lf1, lf2, lf3][k % 3]
      );
    }
  };
  const snake = (x, z, h) => {
    const b = pot(x, z, 0.15, 0.26, 0x3b4048);
    for (let k = 0; k < 9; k++) {
      const az = k * 2.4,
        hh = h * (0.6 + (0.4 * ((k * 5) % 9)) / 8),
        l = leafAt(
          x + Math.sin(az) * 0.04,
          b,
          z + Math.cos(az) * 0.04,
          az,
          0.06 + (k % 4) * 0.08,
          1,
          [lf3, lf1][k % 2]
        );
      l.scale.set(0.55, hh / 0.42, 0.7);
    }
  };
  const hubC = cvs(256, 160),
    hubTex = mkTex(hubC);
  
  const hubPaint = () => {
    const x = hubC.getContext('2d'),
      m = Math.round(sv.curH * 60) % 1440;
    x.fillStyle = '#08101c';
    x.fillRect(0, 0, 256, 160);
    x.fillStyle = `rgb(${A})`;
    x.font = '700 56px "Exo 2",sans-serif';
    x.fillText(String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'), 16, 70);
    x.fillStyle = '#9fb4c8';
    x.font = '500 20px "Exo 2",sans-serif';
    x.fillText(sv.wxText || 'Home hub', 16, 106, 224);
    x.fillText((site.weather && site.weather.label) || '', 16, 134, 224);
    hubTex.needsUpdate = true;
  };
  hubPaint();
  redo.push(hubPaint);
  const metalL = pbrT(PBR.brushed, 0.3, 0xc9ced6, { metalness: 0.9 }),
    stoolM = std(0x23282f, 0.6),
    quartz = pbrT(PBR.marble, 1.6, 0xffffff, { metalness: 0.05 }),
    slats = pbrT(PBR.wood, 0.5, 0x6b4a38),
    lth = pbrT(PBR.leather, 0.5, 0x9a5b3c);

  
// ---- Bar ----
  bx(2.4, 1.0, 0.6, slats, 1.95, 0.5, 4.7, room);
  bx(2.5, 0.04, 0.72, quartz, 1.95, 1.02, 4.66, room);
  bx(2.3, 0.02, 0.02, rgbMat(0.55), 1.95, 0.08, 4.38, room, false);
  [1.3, 1.95, 2.6].forEach(x => {
    cyl(0.18, 0.18, 0.05, 20, stoolM, x, 0.68, 3.95, room);
    cyl(0.025, 0.025, 0.64, 8, metalL, x, 0.34, 3.95, room);
    cyl(0.17, 0.17, 0.02, 16, metalL, x, 0.01, 3.95, room);
  });
  bx(0.3, 0.34, 0.3, metalL, 1.25, 1.21, 4.78, room);
  bx(0.3, 0.08, 0.3, dark, 1.25, 1.42, 4.78, room);
  bx(0.12, 0.012, 0.1, dark, 1.25, 1.06, 4.64, room);
  cyl(0.03, 0.025, 0.05, 10, std(0xf4f0e8, 0.4), 1.25, 1.09, 4.64, room);
  const hubM = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.125), screenMat(hubTex));
  hubM.position.set(1.8, 1.14, 4.6);
  hubM.rotation.set(-0.35, Math.PI, 0);
  room.add(hubM);
  bx(0.22, 0.14, 0.015, dark, 1.8, 1.14, 4.61, room).rotation.set(-0.35, Math.PI, 0);
  cyl(0.12, 0.08, 0.05, 16, std(0xd9d3c6, 0.5), 2.5, 1.065, 4.6, room);
  [0xe8553a, 0xf2c14e, 0x7cc36a, 0xe8553a].forEach((c, i) =>
    put(
      new THREE.SphereGeometry(0.045, 10, 8),
      std(c, 0.6),
      2.5 + Math.cos(i * 1.6) * 0.05,
      1.12 + (i % 2) * 0.03,
      4.6 + Math.sin(i * 1.6) * 0.05,
      room,
      false
    )
  );
  [1.5, 1.85].forEach((y, r) => {
    bx(2.2, 0.03, 0.16, walnut, 1.95, y, 4.9, room);
    for (let k = 0; k < 7; k++) {
      const c = [0x2e6b5e, 0xa8402b, 0x27407a, 0xd6a75c, 0x5a3a6b][(k + r * 2) % 5];
      if ((k + r) % 3 === 0) bx(0.1, 0.12, 0.1, std(c, 0.6), 0.95 + k * 0.3, y + 0.075, 4.9, room);
      else
        cyl(
          0.03,
          0.035,
          0.2 + (k % 3) * 0.04,
          10,
          std(c, 0.15, 0.1, { transparent: true, opacity: 0.85 }),
          0.95 + k * 0.3,
          y + 0.115,
          4.9,
          room
        );
    }
  });
  bx(2.2, 0.012, 0.012, rgbMat(0.7), 1.95, 1.47, 4.84, room, false);
  bx(2.2, 0.012, 0.012, rgbMat(0.85), 1.95, 1.82, 4.84, room, false);
  const signC = cvs(512, 180),
    signT = mkTex(signC),
    signDraw = () => {
      const x = signC.getContext('2d');
      x.clearRect(0, 0, 512, 180);
      x.textAlign = 'center';
      x.font = '800 78px "Exo 2",sans-serif';
      x.shadowColor = '#ff3df2';
      x.shadowBlur = 26;
      x.fillStyle = '#ffd6fb';
      x.fillText(String(site.world.name).toUpperCase(), 256, 100, 480);
      x.shadowBlur = 0;
      x.strokeStyle = '#33e6ff';
      x.lineWidth = 5;
      rr(x, 8, 20, 496, 130, 26);
      x.stroke();
      signT.needsUpdate = true;
    };
  signDraw();
  redo.push(signDraw);
  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(1.4, 0.5),
    glow(0xffffff, 0.22, 1.5, {
      map: signT,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  sign.position.set(1.95, 2.4, 4.955);
  sign.rotation.y = Math.PI;
  room.add(sign);
  halo(1.95, 2.4, 4.8, 2.6, 0.85, 0.55);

  
// ---- Fridge ----
  bx(0.7, 1.8, 0.7, metalL, 0.3, 0.9, 4.62, room);
  bx(0.012, 1.0, 0.012, dark, 0.3, 0.4, 4.265, room);
  bx(0.03, 0.6, 0.03, metal, 0.52, 1.15, 4.25, room);
  bx(0.22, 0.14, 0.008, glow(0x6fd8ff, 0.5, 1.1), 0.3, 1.38, 4.266, room, false);

  
// ---- Armchair ----
  const ac = grp(3.1, 0, 1.7, 2.82);
  bx(0.75, 0.16, 0.72, lth, 0, 0.34, 0, ac);
  bx(0.75, 0.5, 0.14, lth, 0, 0.66, -0.3, ac).rotation.x = -0.12;
  [-0.37, 0.37].forEach(x => bx(0.1, 0.28, 0.66, lth, x, 0.46, 0, ac));
  [
    [-0.3, -0.28],
    [0.3, -0.28],
    [-0.3, 0.28],
    [0.3, 0.28],
  ].forEach(([a, b]) => cyl(0.02, 0.014, 0.2, 6, metalL, a, 0.1, b, ac));
  bx(0.3, 0.3, 0.08, pill, 0.2, 0.62, -0.12, ac).rotation.set(-0.2, 0, 0.2);
  cyl(0.22, 0.22, 0.03, 22, wood, 3.55, 0.5, 2.3, room);
  cyl(0.02, 0.02, 0.48, 8, metalL, 3.55, 0.25, 2.3, room);
  cyl(0.14, 0.14, 0.015, 16, metalL, 3.55, 0.01, 2.3, room);
  cyl(0.07, 0.1, 0.14, 14, glow(0xffe0b0, 0.6, 1.3), 3.55, 0.6, 2.3, room);
  cyl(0.16, 0.18, 0.03, 20, metalL, 3.65, 0.015, 2.9, room);
  cyl(0.012, 0.012, 1.7, 8, metalL, 3.65, 0.85, 2.9, room);
  bx(0.015, 0.015, 0.9, metalL, 3.65, 1.7, 2.45, room);
  cyl(0.08, 0.2, 0.18, 18, glow(0xffe6c0, 0.55, 1.2), 3.65, 1.6, 2.0, room);

  
// ---- Server rack and 3D printer ----
  bx(0.62, 1.8, 0.62, dark, 0.25, 0.9, -4.65, room);
  const unit = std(0x151a22, 0.4, 0.7);
  for (let u = 0; u < 8; u++) bx(0.56, 0.13, 0.01, unit, 0.25, 0.3 + u * 0.17, -4.335, room);
  const ledM = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }),
    leds = new THREE.InstancedMesh(BOX, ledM, 32),
    LEDC = [0x39ff88, 0xffb000, 0x33e6ff, 0xff3df2];
  for (let i = 0; i < 32; i++) {
    D.position.set(0.25 + ((i % 4) - 1.5) * 0.12, 0.3 + Math.floor(i / 4) * 0.17, -4.328);
    D.rotation.set(0, 0, 0);
    D.scale.set(0.025, 0.025, 0.008);
    D.updateMatrix();
    leds.setMatrixAt(i, D.matrix);
    leds.setColorAt(i, col.setHex(LEDC[i % 4]));
  }
  room.add(leds);
  halo(0.25, 1.2, -4.2, 1.6, 0.5, 0.35);
  halo(-2.2, 2.0, -4.7, 5.0, 0.55, 0.3);
  halo(-3.2, 1.2, -4.6, 2.6, 0.85, 0.22);
  halo(1.7, 1.4, -4.6, 2.8, 0.5, 0.2);
  bx(1.2, 0.04, 0.7, wood, 1.65, 0.74, -4.6, room);
  bx(1.12, 0.08, 0.62, walnut, 1.65, 0.68, -4.6, room);
  bx(1.1, 0.02, 0.6, wood, 1.65, 0.2, -4.6, room);
  [
    [-0.55, -0.3],
    [0.55, -0.3],
    [-0.55, 0.3],
    [0.55, 0.3],
  ].forEach(([a, b]) => {
    bx(0.04, 0.72, 0.04, metal, 1.65 + a, 0.36, -4.6 + b, room);
    cyl(0.028, 0.028, 0.012, 8, dark, 1.65 + a, 0.006, -4.6 + b, room);
  });
  [
    [1.3, 0xe8553a],
    [1.5, 0x3d86d8],
    [1.7, 0xffd23d],
  ].forEach(([x, c]) => {
    cyl(0.06, 0.06, 0.05, 20, std(c, 0.6), x, 0.235, -4.6, room);
    cyl(0.02, 0.02, 0.052, 10, std(0xd8d2c6, 0.6), x, 0.235, -4.6, room);
  });

  const px = 1.65,
    pz = -4.6,
    frameP = std(0x1a1e24, 0.5, 0.6),
    acrylic = std(0x7a8b9c, 0.08, 0.2, { transparent: true, opacity: 0.16, depthWrite: false });
  bx(0.46, 0.05, 0.46, pbrT(PBR.brushed, 0.3, 0x3a4048, { metalness: 0.8 }), px, 0.785, pz, room);
  [
    [-0.22, -0.22],
    [0.22, -0.22],
    [-0.22, 0.22],
    [0.22, 0.22],
  ].forEach(([a, b]) => bx(0.022, 0.46, 0.022, frameP, px + a, 1.03, pz + b, room));
  bx(0.46, 0.025, 0.46, frameP, px, 1.265, pz, room);
  bx(0.44, 0.4, 0.012, std(0x0f1216, 0.6, 0.4), px, 1.04, pz - 0.215, room);
  [-0.22, 0.22].forEach(a => bx(0.008, 0.42, 0.42, acrylic, px + a, 1.04, pz, room, false));
  bx(0.42, 0.42, 0.008, acrylic, px, 1.04, pz + 0.225, room, false);
  bx(0.1, 0.014, 0.014, metalL, px, 1.2, pz + 0.235, room);
  bx(0.44, 0.006, 0.006, rgbMat(0.2), px, 1.245, pz + 0.2, room, false);
  bx(0.27, 0.012, 0.27, std(0x3b4350, 0.35, 0.8), px, 0.822, pz + 0.02, room);
  bx(0.3, 0.012, 0.3, frameP, px, 0.81, pz + 0.02, room);
  [-0.2, 0.2].forEach(a => cyl(0.006, 0.006, 0.42, 6, metalL, px + a, 1.04, pz - 0.19, room));
  const gantry = bx(0.42, 0.016, 0.024, metalL, px, 1.045, pz, room);
  gantry.userData.m = 0;
  const pobj = put(
    new THREE.CylinderGeometry(0.04, 0.05, 1, 10),
    std(accent, 0.4, 0.1, { emissive: accent, emissiveIntensity: 0.25 }),
    px,
    0.9,
    pz + 0.02,
    room
  );
  pobj.userData.m = 0;
  const hot = new THREE.Group();
  hot.position.set(px, 1.0, pz);
  room.add(hot);
  bx(0.055, 0.045, 0.045, frameP, 0, 0.015, 0, hot, false);
  bx(0.03, 0.03, 0.012, glow(0x58e6ff, 0.6, 1.6), 0, 0.012, 0.03, hot, false);
  cyl(0.003, 0.014, 0.018, 8, brass, 0, -0.016, 0, hot, false);
  const pdT = (() => {
    const c = cvs(256, 128),
      x = c.getContext('2d');
    x.fillStyle = '#04101a';
    x.fillRect(0, 0, 256, 128);
    x.fillStyle = '#58e6ff';
    x.font = '700 30px monospace';
    x.fillText('NOZ 210C', 14, 44);
    x.fillStyle = '#ffd23d';
    x.fillText('BED  60C', 14, 84);
    x.fillStyle = '#3ddc84';
    x.fillRect(14, 104, 170, 8);
    return mkTex(c);
  })();
  {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.055), screenMat(pdT));
    m.position.set(px + 0.12, 0.787, pz + 0.2315);
    room.add(m);
  }
  cyl(0.09, 0.09, 0.012, 24, std(0x20242a, 0.5), px, 1.38, pz - 0.05, room).rotation.x = Math.PI / 2;
  cyl(0.09, 0.09, 0.012, 24, std(0x20242a, 0.5), px, 1.38, pz + 0.01, room).rotation.x = Math.PI / 2;
  cyl(0.082, 0.082, 0.06, 24, std(accent, 0.5), px, 1.38, pz - 0.02, room).rotation.x = Math.PI / 2;
  cyl(0.03, 0.03, 0.065, 12, std(0xd8d2c6, 0.6), px, 1.38, pz - 0.02, room).rotation.x = Math.PI / 2;
  bx(0.02, 0.12, 0.02, frameP, px, 1.325, pz - 0.02, room);
  [
    [2.0, 0.78, -4.45, 0xe8553a, 0.04],
    [2.1, 0.78, -4.36, 0x3d86d8, 0.03],
  ].forEach(([x, y, z, c, r]) =>
    put(new THREE.CylinderGeometry(r * 0.6, r, 0.07, 10), std(c, 0.5), x, y + 0.015, z, room)
  );
  plant(3.5, -4.3, 0.9);

  
// ---- Hologram table ----
  const ht = grp(0.9, 0, 2.0);
  cyl(0.3, 0.36, 0.04, 24, metal, 0, 0.02, 0, ht);
  cyl(0.08, 0.12, 0.8, 16, dark, 0, 0.42, 0, ht);
  cyl(0.4, 0.4, 0.04, 28, std(0x10151c, 0.1, 0.8), 0, 0.84, 0, ht);
  put(new THREE.TorusGeometry(0.4, 0.008, 6, 40), rgbMat(0.5), 0, 0.865, 0, ht, false).rotation.x =
    Math.PI / 2;
  const vaseD = pivot(0.9, 0.86, 2.0, false);
  cyl(0.05, 0.04, 0.18, 14, std(0x9ebfd9, 0.1, 0.1, { transparent: true, opacity: 0.8 }), 0, 0.09, 0, vaseD);
  for (let k = 0; k < 6; k++) {
    cyl(
      0.004,
      0.004,
      0.25 + (k % 3) * 0.04,
      4,
      leaf,
      Math.cos(k) * 0.03,
      0.28,
      Math.sin(k) * 0.03,
      vaseD
    ).rotation.z = Math.cos(k) * 0.3;
    put(
      new THREE.SphereGeometry(0.035, 8, 6),
      std([0xff7a8a, 0xffd166, 0xfff1f1][k % 3], 0.8),
      Math.cos(k) * 0.07,
      0.42 + (k % 3) * 0.02,
      Math.sin(k) * 0.07,
      vaseD,
      false
    );
  }
  bx(0.22, 0.04, 0.16, std(0x27407a, 0.7), 0.2, 0.02, 0.15, vaseD);
  bx(0.2, 0.04, 0.15, std(0xa8402b, 0.7), 0.2, 0.06, 0.15, vaseD).rotation.y = 0.3;
  const cityP = pivot(0.9, 0.86, 2.0, true),
    cityM = rgbMat(0.5);
  cityM.transparent = true;
  cityM.opacity = 0.8;
  cityM.blending = THREE.AdditiveBlending;
  cityM.depthWrite = false;
  const cityG = new THREE.Group();
  cityG.position.y = 0.3;
  cityP.add(cityG);
  const city = new THREE.InstancedMesh(BOX, cityM, 40);
  for (let i = 0; i < 40; i++) {
    const a = hr(i, 1) * 6.283,
      r = 0.04 + Math.sqrt(hr(i, 2)) * 0.26,
      hh = 0.03 + hr(i, 3) * 0.22;
    D.position.set(Math.cos(a) * r, hh / 2 - 0.18, Math.sin(a) * r);
    D.rotation.set(0, hr(i, 4), 0);
    D.scale.set(0.03 + hr(i, 5) * 0.04, hh, 0.03 + hr(i, 6) * 0.04);
    D.updateMatrix();
    city.setMatrixAt(i, D.matrix);
  }
  cityG.add(city);
  const scan = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.004, 6, 40), cityM);
  scan.rotation.x = Math.PI / 2;
  cityG.add(scan);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.5, 28, 1, true), rgbMat(0.55));
  beam.position.y = -0.0;
  beam.material.transparent = true;
  beam.material.opacity = 0.12;
  beam.material.blending = THREE.AdditiveBlending;
  beam.material.depthWrite = false;
  beam.material.side = THREE.DoubleSide;
  cityG.add(beam);
  halo(0.9, 1.3, 2.0, 1.4, 0.5, 0.45);

  
// ---- Shelves, art and pendants ----
  [1.25, 1.65, 2.05].forEach(y => bx(0.24, 0.03, 1.6, walnut, 3.88, y, 2.7, room));
  bx(0.012, 0.012, 1.58, rgbMat(0.2), 3.99, 2.02, 2.7, room, false);
  [
    [1.28, 2.0, 0x27407a, 0.2, 0.05],
    [1.28, 2.15, 0xa8402b, 0.24, 0.05],
    [1.28, 2.3, 0x2e6b5e, 0.18, 0.05],
    [1.28, 3.2, 0xd6a75c, 0.22, 0.06],
  ].forEach(([y, z, c, h, w]) => bx(0.16, h, w, std(c, 0.6), 3.88, y + h / 2 + 0.015, z, room));
  bx(0.09, 0.1, 0.07, white, 3.88, 1.72, 2.4, room);
  bx(0.07, 0.06, 0.06, white, 3.88, 1.8, 2.4, room);
  [-0.02, 0.02].forEach(o => bx(0.012, 0.012, 0.012, rgbMat(0.5), 3.84, 1.8, 2.4 + o, room, false));
  put(new THREE.SphereGeometry(0.07, 14, 10), std(0x3d86d8, 0.4, 0.2), 3.88, 1.72, 3.0, room);
  cyl(0.03, 0.04, 0.02, 10, metal, 3.88, 1.685, 3.0, room);
  bx(0.12, 0.08, 0.1, dark, 3.88, 1.7, 3.4, room);
  put(new THREE.CylinderGeometry(0.02, 0.02, 0.05, 10), std(0xe8e4dc, 0.4), 3.88, 2.1, 2.4, room);
  const sky2 = cvs(300, 190),
    sx2 = sky2.getContext('2d'),
    sg2 = sx2.createLinearGradient(0, 0, 0, 190);
  sg2.addColorStop(0, '#2b0f5c');
  sg2.addColorStop(0.6, '#ff4f9a');
  sg2.addColorStop(1, '#ffb347');
  sx2.fillStyle = sg2;
  sx2.fillRect(0, 0, 300, 190);
  sx2.fillStyle = '#ffe9b0';
  sx2.beginPath();
  sx2.arc(210, 110, 28, 0, 6.283);
  sx2.fill();
  sx2.fillStyle = '#12081f';
  for (let i = 0; i < 16; i++) {
    const bw = 14 + hr(i, 1) * 14,
      bh = 40 + hr(i, 2) * 90;
    sx2.fillRect(i * 19, 190 - bh, bw, bh);
  }
  bx(1.5, 0.95, 0.03, frameM, -1.2, 1.75, 4.95, room);
  const artP = new THREE.Mesh(
    new THREE.PlaneGeometry(1.42, 0.87),
    glow(0xffffff, 0.55, 0.95, { map: mkTex(sky2) })
  );
  artP.position.set(-1.2, 1.75, 4.93);
  artP.rotation.y = Math.PI;
  room.add(artP);
  [-1.6, -1.0, -0.4].forEach(z => {
    cyl(0.004, 0.004, 0.9, 4, dark, 2.55, 2.55, z, room);
    cyl(0.09, 0.14, 0.14, 16, glow(0xffe6c0, 0.55, 1.15), 2.55, 2.05, z, room);
  });
  bx(0.08, 0.06, 0.8, dark, -3.8, 0.51, 1.2, room);
  cyl(0.05, 0.05, 0.14, 16, std(0x2c3138, 0.9), -3.8, 0.55, 1.72, room);
  cyl(0.052, 0.052, 0.008, 16, rgbMat(0.5), -3.8, 0.625, 1.72, room, false);
  bx(0.14, 0.03, 0.07, dark, -2.5, 0.41, 1.0, room);
  [
    [3.92, 1.5, 4.92, 0.1],
    [-3.92, 1.5, 4.92, 0.6],
    [-3.92, 1.5, -4.92, 0.35],
  ].forEach(([x, y, z, o]) => bx(0.04, 2.8, 0.04, rgbMat(o), x, y, z, room, false));
  bx(3.0, 0.03, 0.03, rgbMat(0.85), -1.2, 2.7, 4.95, room, false);
  bx(0.02, 0.02, 3.3, rgbMat(0.5), 3.97, 2.55, -1, room, false);
  const vac = new THREE.Group();
  room.add(vac);
  cyl(0.17, 0.17, 0.07, 24, std(0xdfe3e8, 0.4, 0.2), 0, 0.045, 0, vac);
  cyl(0.04, 0.04, 0.03, 12, dark, 0, 0.1, 0.02, vac);
  cyl(0.02, 0.02, 0.01, 8, rgbMat(0.35), 0.09, 0.085, 0, vac, false);

  
// ---- Wall decor and furnishings ----
  const tx2 = (w, h, fn, rep) => {
    const c = cvs(w, h),
      x = c.getContext('2d');
    fn(x, w, h);
    return mkTex(c, rep);
  };
  const SF = 'sans-serif',
    MF = 'monospace',
    HAND = 'italic 700 22px cursive';
  const decal = (tex, w, h, x, y, z, ry, o) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshStandardMaterial(Object.assign({ map: tex, roughness: 0.7 }, o))
    );
    m.position.set(x, y, z);
    m.rotation.y = ry;
    m.receiveShadow = true;
    room.add(m);
    return m;
  };
  const prj = i => projects[i % NP] || { title: 'Project', tags: [], role: '' };
  const spotM = (hex, lo, hi) =>
    glow(hex, lo, hi, {
      map: haloTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
  const pool = (x, y, z, s, hex, lo, hi) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), spotM(hex, lo, hi));
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, y, z);
    room.add(m);
    return m;
  };
  const beamTex = tx2(16, 128, (x, W, H) => {
    const g = x.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, 'rgba(255,255,255,.9)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
  });
  const cone = (x, y, z, r0, r1, h, hex, lo, hi) => {
    const m = new THREE.Mesh(
      new THREE.CylinderGeometry(r0, r1, h, 24, 1, true),
      glow(hex, lo, hi, {
        map: beamTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    m.position.set(x, y - h / 2, z);
    room.add(m);
    return m;
  };

  
// ---- Whiteboard ----
  const wbT = tx2(640, 400, (x, W, H) => {
    x.fillStyle = '#f3f5f6';
    x.fillRect(0, 0, W, H);
    x.fillStyle = 'rgba(0,0,0,.035)';
    for (let i = 0; i < 16; i++) x.fillRect(hr(i, 1) * W, hr(i, 2) * H, 40 + hr(i, 3) * 90, 7);
    x.lineWidth = 3.5;
    x.lineCap = 'round';
    x.lineJoin = 'round';
    x.textAlign = 'center';
    const B = '#1d5fd1',
      R2 = '#d6342c',
      G = '#1c9a55',
      K = '#2a2f36';
    const box = (X, Y, w, h, t, c) => {
      x.strokeStyle = c;
      x.fillStyle = c;
      x.beginPath();
      rr(x, X, Y, w, h, 9);
      x.stroke();
      x.font = '700 24px ' + MF;
      x.fillText(t, X + w / 2, Y + h / 2 + 8, w - 12);
    };
    const arr = (x1, y1, x2, y2, c) => {
      x.strokeStyle = c;
      x.beginPath();
      x.moveTo(x1, y1);
      x.lineTo(x2, y2);
      x.stroke();
      const a = Math.atan2(y2 - y1, x2 - x1);
      x.beginPath();
      x.moveTo(x2 - 13 * Math.cos(a - 0.45), y2 - 13 * Math.sin(a - 0.45));
      x.lineTo(x2, y2);
      x.lineTo(x2 - 13 * Math.cos(a + 0.45), y2 - 13 * Math.sin(a + 0.45));
      x.stroke();
    };
    x.fillStyle = B;
    x.font = '700 30px ' + MF;
    x.textAlign = 'left';
    x.fillText('// ' + String(site.world.name).toLowerCase() + ' · architecture', 28, 44);
    x.textAlign = 'center';
    const sk = i => String(site.skills[i % site.skills.length] || 'svc');
    box(28, 120, 120, 56, 'client', B);
    box(210, 120, 110, 56, 'edge', B);
    box(390, 70, 120, 56, 'api', G);
    box(390, 180, 120, 56, sk(1).slice(0, 10), G);
    box(530, 120, 90, 56, 'db', R2);
    arr(148, 148, 208, 148, K);
    arr(320, 140, 388, 106, K);
    arr(320, 156, 388, 205, K);
    arr(510, 98, 560, 118, K);
    arr(510, 208, 560, 178, K);
    x.strokeStyle = R2;
    x.setLineDash([9, 8]);
    x.beginPath();
    rr(x, 372, 52, 154, 200, 14);
    x.stroke();
    x.setLineDash([]);
    x.fillStyle = R2;
    x.font = HAND;
    x.fillText('hot path', 450, 276);
    x.strokeStyle = B;
    x.beginPath();
    x.ellipse(88, 148, 78, 44, 0, 0, 6.28);
    x.stroke();
    x.fillStyle = K;
    x.font = '600 22px ' + MF;
    x.textAlign = 'left';
    [prj(0).title, prj(1).title, prj(2).title].forEach((t, i) => {
      x.fillStyle = [B, G, R2][i];
      x.fillText('☐ ship: ' + String(t).slice(0, 22), 30, 310 + i * 28);
    });
    x.fillStyle = '#ffe66b';
    x.save();
    x.translate(470, 300);
    x.rotate(0.06);
    x.fillRect(0, 0, 130, 78);
    x.fillStyle = K;
    x.font = HAND;
    x.fillText('cache', 12, 30);
    x.fillText('invalidation?', 12, 58);
    x.restore();
  });
  decal(wbT, 1.5, 0.94, -3.966, 1.72, -1.4, Math.PI / 2);
  bx(0.025, 0.98, 1.56, std(0xc9ced4, 0.4, 0.8), -3.99, 1.72, -1.4, room);
  bx(0.05, 0.025, 0.55, metalL, -3.96, 1.2, -1.4, room);
  [
    [0.12, 0x1d5fd1],
    [0.2, 0xd6342c],
    [0.28, 0x1c9a55],
  ].forEach(
    ([o, c]) =>
      (cyl(0.011, 0.011, 0.12, 8, std(c, 0.5), -3.95, 1.222, -1.4 + o - 0.2, room).rotation.x = Math.PI / 2)
  );
  bx(0.02, 0.06, 0.1, white, -3.95, 1.235, -1.05, room);

  
// ---- Cork board ----
  const corkT = tx2(512, 360, (x, W, H) => {
    x.fillStyle = '#b98757';
    x.fillRect(0, 0, W, H);
    for (let i = 0; i < 1400; i++) {
      x.fillStyle = `rgba(${(60 + hr(i, 1) * 80) | 0},${(30 + hr(i, 2) * 40) | 0},10,${0.05 + hr(i, 3) * 0.14})`;
      x.fillRect(hr(i, 4) * W, hr(i, 5) * H, 1 + hr(i, 6) * 4, 1 + hr(i, 7) * 3);
    }
    const pins = [],
      pol = (X, Y, rot, g1, g2, cap, pim) => {
        x.save();
        x.translate(X, Y);
        x.rotate(rot);
        x.shadowColor = 'rgba(0,0,0,.4)';
        x.shadowBlur = 8;
        x.shadowOffsetY = 4;
        x.fillStyle = '#f7f4ec';
        x.fillRect(-52, -60, 104, 124);
        x.shadowColor = 'transparent';
        const g = x.createLinearGradient(0, -50, 0, 30);
        g.addColorStop(0, g1);
        g.addColorStop(1, g2);
        x.fillStyle = g;
        x.fillRect(-45, -53, 90, 84);
        if (pim) {
          // Real shot on the polaroid when the project has one (repo card or
          // image), contained so nothing important crops away.
          const pw = pim.width,
            ph = pim.height,
            sc = Math.min(90 / pw, 84 / ph);
          x.drawImage(pim, -45 + (90 - pw * sc) / 2, -53 + (84 - ph * sc) / 2, pw * sc, ph * sc);
        } else {
          x.fillStyle = 'rgba(0,0,0,.25)';
          x.beginPath();
          x.moveTo(-45, 31);
          x.lineTo(-18, -8);
          x.lineTo(2, 14);
          x.lineTo(20, -14);
          x.lineTo(45, 31);
          x.fill();
        }
        x.fillStyle = '#2a2f36';
        x.font = HAND;
        x.textAlign = 'center';
        // Two wrapped lines instead of a hard slice — 'Android & F' was the
        // old behaviour cutting mid-word.
        const words = String(cap).split(' ');
        const lines = [''];
        for (const wd of words) {
          const test = lines[lines.length - 1] ? lines[lines.length - 1] + ' ' + wd : wd;
          if (x.measureText(test).width > 92 && lines[lines.length - 1]) {
            lines.push(wd);
          } else lines[lines.length - 1] = test;
          if (lines.length === 2) break;
        }
        lines.forEach((ln, li) => x.fillText(ln.slice(0, 14), 0, 46 + li * 15, 94));
        x.restore();
        pins.push([X + Math.sin(rot) * -3, Y - 58]);
      };
    pol(90, 120, -0.1, '#ffb347', '#ff4f9a', prj(0).title, imgs[0 % NP]);
    pol(230, 140, 0.07, '#3dd7ff', '#27407a', prj(1).title, imgs[1 % NP]);
    pol(370, 118, -0.05, '#7cc36a', '#1f4f3a', prj(2).title, imgs[2 % NP]);
    pol(440, 250, 0.12, '#c9a7ff', '#3b2a7a', site.world.mark || 'OA');
    pol(
      150,
      262,
      0.05,
      '#ffd23d',
      '#c4602b',
      String(site.role)
        .split(/[,/·|]/)[0]
        .trim()
    );
    x.strokeStyle = '#c4261f';
    x.lineWidth = 2;
    x.beginPath();
    pins.forEach((p, i) => {
      x[i ? 'lineTo' : 'moveTo'](p[0], p[1] + (i % 2) * 6);
    });
    x.stroke();
    [
      ['#ffe66b', 285, 40, -0.08, 'todo:'],
      ['#ff9bdc', 20, 20, 0.05, 'ship it'],
    ].forEach(([c, X, Y, r, t]) => {
      x.save();
      x.translate(X, Y);
      x.rotate(r);
      x.fillStyle = c;
      x.fillRect(0, 0, 74, 74);
      x.fillStyle = '#2a2f36';
      x.font = HAND;
      x.textAlign = 'left';
      x.fillText(t, 8, 30);
      x.fillText('· · ·', 8, 54);
      x.restore();
      pins.push([X + 37, Y + 4]);
    });
    pins.forEach(([X, Y], i) => {
      x.fillStyle = ['#e8553a', '#3dd7ff', '#ffd23d'][i % 3];
      x.beginPath();
      x.arc(X, Y, 6, 0, 6.28);
      x.fill();
      x.fillStyle = 'rgba(255,255,255,.55)';
      x.beginPath();
      x.arc(X - 2, Y - 2, 2, 0, 6.28);
      x.fill();
    });
  });
  decal(corkT, 1.0, 0.7, -3.958, 1.72, -3.05, Math.PI / 2, { roughness: 1 });
  bx(0.03, 0.74, 1.06, walnut, -3.985, 1.72, -3.05, room);

  
// ---- TV slat panel ----
  bx(0.02, 2.4, 2.8, std(0x15181c, 0.9), -3.99, 1.4, 1.2, room);
  for (let k = 0; k < 22; k++) bx(0.03, 2.4, 0.07, slats, -3.972, 1.4, -0.1 + k * 0.126, room);
  [-0.12, 2.52].forEach((z, i) => bx(0.012, 2.4, 0.02, rgbMat(0.15 + i * 0.4), -3.96, 1.4, z, room, false));

  
// ---- Poster gallery ----
  [0, 1, 2].forEach(i => {
    const p = prj(i),
      hue = (i * 80 + 190) % 360;
    const paintPoster = (x, W, H) => {
      const g = x.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, `hsl(${hue},70%,22%)`);
      g.addColorStop(1, `hsl(${(hue + 60) % 360},75%,48%)`);
      x.fillStyle = g;
      x.fillRect(0, 0, W, H);
      x.strokeStyle = 'rgba(255,255,255,.18)';
      x.lineWidth = 2;
      for (let k = 0; k < 6; k++) {
        x.beginPath();
        x.arc(200, 90, 20 + k * 22, 0, 6.28);
        x.stroke();
      }
      const pim = imgs[i % NP];
      if (pim) {
        const pw = pim.width,
          ph = pim.height,
          // contain, not cover: the GitHub repo cards are 2:1 and cover-fit
          // cropped their titles off the left edge. Letterbox on the gradient.
          sc = Math.min(W / pw, 180 / ph);
        x.save();
        x.beginPath();
        x.rect(0, 0, W, 180);
        x.clip();
        x.drawImage(pim, (W - pw * sc) / 2, (180 - ph * sc) / 2, pw * sc, ph * sc);
        x.restore();
        const fade = x.createLinearGradient(0, 110, 0, 182);
        fade.addColorStop(0, 'rgba(0,0,0,0)');
        fade.addColorStop(1, `hsl(${hue},70%,20%)`);
        x.fillStyle = fade;
        x.fillRect(0, 110, W, 72);
      }
      x.fillStyle = 'rgba(255,255,255,.9)';
      x.fillRect(22, 24, 36, 5);
      x.font = '800 30px ' + SF;
      x.textAlign = 'left';
      wrapText(x, String(p.title).toUpperCase(), 22, 210, 210, 34);
      x.font = '500 14px ' + MF;
      x.fillStyle = 'rgba(255,255,255,.8)';
      x.fillText(String(p.role || '').slice(0, 28), 22, 300);
      x.fillText(((p.year || '') + '  ' + (p.tags || []).slice(0, 2).join(' · ')).slice(0, 30), 22, 322);
    };
    const pt = tx2(256, 360, paintPoster);
    (posterPaint[i % NP] ||= []).push(() => {
      paintPoster(pt.image.getContext('2d'), 256, 360);
      pt.needsUpdate = true;
    });
    const z = -4.62 + i * 0.57;
    decal(pt, 0.46, 0.64, 3.962, 1.85, z, -Math.PI / 2);
    bx(0.03, 0.68, 0.5, i === 1 ? walnut : frameM, 3.985, 1.85, z, room);
  });

  
// ---- Entrance door ----
  bx(1.05, 2.12, 0.03, trim, -3.1, 1.06, 4.985, room);
  bx(0.92, 2.05, 0.05, walnut, -3.1, 1.025, 4.97, room);
  [1.55, 0.6].forEach(y => bx(0.7, y === 1.55 ? 0.7 : 0.8, 0.012, std(0x5a3f31, 0.7), -3.1, y, 4.942, room));
  bx(0.1, 0.025, 0.04, metalL, -2.74, 1.0, 4.925, room);
  cyl(0.03, 0.03, 0.02, 14, metalL, -2.72, 1.0, 4.94, room).rotation.x = Math.PI / 2;
  cyl(0.012, 0.012, 0.01, 10, dark, -3.1, 1.65, 4.94, room).rotation.x = Math.PI / 2;
  bx(0.9, 0.006, 0.02, glow(0xfff0d0, 0.6, 0.9), -3.1, 0.004, 4.93, room, false);
  const matT = tx2(256, 160, (x, W, H) => {
    x.fillStyle = '#2b2f36';
    x.fillRect(0, 0, W, H);
    x.strokeStyle = `rgb(${A})`;
    x.lineWidth = 4;
    x.strokeRect(10, 10, W - 20, H - 20);
    x.fillStyle = '#e8eef5';
    x.font = '800 42px ' + SF;
    x.textAlign = 'center';
    x.fillText('WELCOME', W / 2, H / 2 + 14);
  });
  {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(0.9, 0.56),
      new THREE.MeshStandardMaterial({ map: matT, roughness: 1 })
    );
    m.rotation.x = -Math.PI / 2;
    m.rotation.z = Math.PI;
    m.position.set(-3.1, 0.012, 4.6);
    m.receiveShadow = true;
    room.add(m);
  }
  bx(0.32, 0.05, 0.03, walnut, -2.28, 1.62, 4.97, room);
  [-2.4, -2.28, -2.16].forEach(
    x => (cyl(0.012, 0.012, 0.05, 8, metalL, x, 1.62, 4.94, room).rotation.x = Math.PI / 2)
  );
  bx(0.17, 0.56, 0.07, std(0x2c3e50, 0.85), -2.4, 1.3, 4.92, room);
  bx(0.13, 0.12, 0.08, std(0x2c3e50, 0.85), -2.4, 1.62, 4.92, room);
  cyl(0.06, 0.06, 0.03, 14, std(0xe8553a, 0.7), -2.28, 1.56, 4.92, room);
  bx(0.2, 0.3, 0.1, std(0xe8553a, 0.7), -2.1, 1.38, 4.92, room);

  
// ---- Kitchen ----
  cyl(0.07, 0.09, 0.18, 14, metalL, 2.95, 1.13, 4.65, room);
  cyl(0.05, 0.07, 0.04, 14, dark, 2.95, 1.24, 4.65, room);
  bx(0.012, 0.1, 0.05, dark, 3.03, 1.14, 4.65, room).rotation.z = -0.2;
  bx(0.03, 0.02, 0.03, glow(0x58a6ff, 0.7, 1.2), 2.95, 1.045, 4.65, room, false);
  bx(0.2, 0.14, 0.13, std(0xd9534f, 0.4, 0.3), 1.55, 1.11, 4.8, room);
  [-0.04, 0.04].forEach(o => bx(0.02, 0.006, 0.09, dark, 1.55 + o, 1.182, 4.8, room, false));

  
// ---- Gadgets ----
  const lapS = makeScreen('code', PAL(2), 256, 144);
  lapS.paint(0);
  redo.push(() => lapS.paint(0));
  const lap = grp(-1.5, 0.766, -4.34, 0.2),
    lapM = pbrT(PBR.brushed, 0.25, 0xc4cad2, { metalness: 0.9 });
  bx(0.32, 0.012, 0.22, lapM, 0, 0.006, 0, lap);
  {
    const lkT = tx2(512, 180, (x, W, H) => {
        x.fillStyle = '#0b0d10';
        x.fillRect(0, 0, W, H);
        for (let r = 0; r < 5; r++) {
          const n = r === 4 ? 9 : 13,
            kw = W / n;
          for (let k = 0; k < n; k++) {
            const g = x.createLinearGradient(0, r * 36, 0, r * 36 + 32);
            g.addColorStop(0, '#2a2f37');
            g.addColorStop(1, '#171a20');
            x.fillStyle = g;
            rr(x, k * kw + 3, r * 36 + 3, kw - 6, 30, 5);
            x.fill();
            x.strokeStyle = 'rgba(80,220,255,.5)';
            x.lineWidth = 1.2;
            x.stroke();
          }
        }
      }),
      kb = new THREE.Mesh(
        new THREE.PlaneGeometry(0.285, 0.1),
        new THREE.MeshStandardMaterial({
          map: lkT,
          emissiveMap: lkT,
          emissive: 0xffffff,
          emissiveIntensity: 0.3,
          roughness: 0.5,
        })
      );
    kb.rotation.x = -Math.PI / 2;
    kb.position.set(0, 0.0135, -0.03);
    lap.add(kb);
  }
  bx(0.1, 0.0025, 0.06, lapM, 0, 0.0128, 0.065, lap, false);
  [-0.14, 0.14].forEach(a =>
    [-0.09, 0.09].forEach(b => cyl(0.008, 0.008, 0.004, 8, dark, a, -0.001, b, lap))
  );
  bx(0.3, 0.003, 0.003, rgbMat(0.3), 0, 0.0125, 0.108, lap, false);
  const lid = new THREE.Group();
  lid.position.set(0, 0.012, -0.108);
  lid.rotation.x = -0.3;
  lap.add(lid);
  bx(0.32, 0.22, 0.008, lapM, 0, 0.11, -0.004, lid);
  const ls = new THREE.Mesh(new THREE.PlaneGeometry(0.295, 0.2), screenMat(lapS.tex));
  ls.position.set(0, 0.112, 0.0006);
  lid.add(ls);
  cyl(0.02, 0.02, 0.002, 14, glow(0xffffff, 0.5, 1.4), 0, 0.11, -0.0085, lid).rotation.x = Math.PI / 2;
  const deckT = tx2(384, 256, (x, W, H) => {
    x.fillStyle = '#05080c';
    x.fillRect(0, 0, W, H);
    for (let i = 0; i < 6; i++) {
      const cx = (i % 3) * 128 + 10,
        cy = Math.floor(i / 3) * 128 + 10,
        S = 108,
        g = x.createLinearGradient(cx, cy, cx + S, cy + S);
      g.addColorStop(0, `hsl(${(i * 55 + 180) % 360},90%,58%)`);
      g.addColorStop(1, `hsl(${(i * 55 + 250) % 360},90%,30%)`);
      x.fillStyle = g;
      rr(x, cx, cy, S, S, 16);
      x.fill();
      const gl = x.createLinearGradient(0, cy, 0, cy + S * 0.55);
      gl.addColorStop(0, 'rgba(255,255,255,.35)');
      gl.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = gl;
      rr(x, cx + 3, cy + 3, S - 6, S * 0.55, 13);
      x.fill();
      x.strokeStyle = 'rgba(0,0,0,.45)';
      x.lineWidth = 3;
      rr(x, cx, cy, S, S, 16);
      x.stroke();
      x.strokeStyle = '#fff';
      x.fillStyle = '#fff';
      x.lineWidth = 7;
      x.lineCap = 'round';
      x.lineJoin = 'round';
      const mx = cx + S / 2,
        my = cy + S / 2;
      x.beginPath();
      if (i === 0) {
        x.moveTo(mx - 10, my - 20);
        x.lineTo(mx - 28, my);
        x.lineTo(mx - 10, my + 20);
        x.moveTo(mx + 10, my - 20);
        x.lineTo(mx + 28, my);
        x.lineTo(mx + 10, my + 20);
        x.moveTo(mx + 5, my - 26);
        x.lineTo(mx - 5, my + 26);
        x.stroke();
      } else if (i === 1) {
        x.font = '800 44px monospace';
        x.textAlign = 'center';
        x.fillText('{ }', mx, my + 15);
      } else if (i === 2) {
        x.moveTo(mx - 14, my - 22);
        x.lineTo(mx + 24, my);
        x.lineTo(mx - 14, my + 22);
        x.closePath();
        x.fill();
      } else if (i === 3) {
        rr(x, mx - 11, my - 28, 22, 38, 11);
        x.stroke();
        x.beginPath();
        x.arc(mx, my + 2, 20, 0.15 * Math.PI, 0.85 * Math.PI);
        x.stroke();
        x.beginPath();
        x.moveTo(mx, my + 22);
        x.lineTo(mx, my + 32);
        x.stroke();
      } else if (i === 4) {
        x.arc(mx, my, 24, 0.4, 5.2);
        x.stroke();
        x.beginPath();
        x.moveTo(mx + 14, my - 30);
        x.lineTo(mx + 26, my - 14);
        x.lineTo(mx + 6, my - 12);
        x.fill();
      } else {
        x.moveTo(mx - 14, my - 26);
        x.lineTo(mx - 14, my + 26);
        x.moveTo(mx - 14, my - 4);
        x.quadraticCurveTo(mx + 14, my - 4, mx + 14, my - 18);
        x.stroke();
        [
          [mx - 14, my - 28],
          [mx - 14, my + 28],
          [mx + 14, my - 20],
        ].forEach(([a, b]) => {
          x.beginPath();
          x.arc(a, b, 8, 0, 6.3);
          x.fill();
        });
      }
    }
  });
  const deck = grp(-2.76, 0.766, -4.28, 0.15);
  bx(0.17, 0.018, 0.115, pbrT(PBR.plastic, 0.2, 0x22262c), 0, 0.009, 0, deck);
  {
    const dp = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.1), glow(0xffffff, 0.5, 1.5, { map: deckT }));
    dp.rotation.x = -Math.PI / 2;
    dp.position.y = 0.0195;
    deck.add(dp);
  }
  const hp = pivot(-1.1, 0.766, -4.28, false, -0.3);
  cyl(0.05, 0.055, 0.012, 16, dark, 0, 0.006, 0, hp);
  cyl(0.008, 0.008, 0.26, 8, metalL, 0, 0.13, 0, hp);
  put(
    new THREE.TorusGeometry(0.07, 0.009, 8, 20, Math.PI),
    pbr(PBR.carbon, 6, 1, 0xffffff, { metalness: 0.3 }),
    0,
    0.2,
    0,
    hp
  );
  [-0.07, 0.07].forEach(o => {
    cyl(0.038, 0.038, 0.03, 16, pbr(PBR.plastic, 1, 1, 0x2a2f36), o, 0.2, 0, hp).rotation.z = Math.PI / 2;
    cyl(0.035, 0.035, 0.014, 16, pbr(PBR.leather, 1, 1, 0x1c1d20), o * 0.62, 0.2, 0, hp).rotation.z =
      Math.PI / 2;
    put(
      new THREE.TorusGeometry(0.028, 0.004, 6, 20),
      rgbMat(0.5),
      o + (o < 0 ? -0.017 : 0.017),
      0.2,
      0,
      hp,
      false
    ).rotation.y = Math.PI / 2;
  });
  cyl(0.055, 0.06, 0.14, 20, pbr(PBR.grille, 3, 1.2, 0x8a929c, { metalness: 0.35 }), 0.9, 1.11, 4.6, room);
  cyl(0.056, 0.056, 0.006, 20, dark, 0.9, 1.183, 4.6, room);
  put(
    new THREE.TorusGeometry(0.045, 0.004, 6, 24),
    glow(0x3dd7ff, 0.5, 1.8),
    0.9,
    1.187,
    4.6,
    room,
    false
  ).rotation.x = Math.PI / 2;
  cyl(0.13, 0.13, 0.7, 20, pbr(PBR.plastic, 2, 3, 0xf4f6f8), 3.55, 0.35, 0.95, room);
  cyl(0.125, 0.125, 0.05, 20, dark, 3.55, 0.725, 0.95, room);
  put(
    new THREE.TorusGeometry(0.1, 0.006, 6, 28),
    glow(0x58e6ff, 0.35, 1.8),
    3.55,
    0.755,
    0.95,
    room,
    false
  ).rotation.x = Math.PI / 2;
  cyl(0.1325, 0.1325, 0.34, 24, pbr(PBR.grille, 5, 2, 0x4a525c, { metalness: 0.4 }), 3.55, 0.32, 0.95, room);
  bx(0.004, 0.012, 0.06, glow(0x58e6ff, 0.7, 1.6), 3.419, 0.55, 0.95, room, false);
  cyl(0.06, 0.06, 0.02, 24, white, 3.99, 1.35, -2.85, room).rotation.z = Math.PI / 2;
  {
    const tT = tx2(128, 128, (x, W, H) => {
        x.fillStyle = '#04101a';
        x.fillRect(0, 0, W, H);
        x.strokeStyle = '#58a6ff';
        x.lineWidth = 6;
        x.beginPath();
        x.arc(64, 64, 54, 0.8, 5.6);
        x.stroke();
        x.fillStyle = '#e8f6ff';
        x.font = '700 44px sans-serif';
        x.textAlign = 'center';
        x.fillText('21°', 64, 78);
        x.font = '600 14px sans-serif';
        x.fillStyle = '#7fd0ff';
        x.fillText('HEAT', 64, 100);
      }),
      tm = new THREE.Mesh(new THREE.CircleGeometry(0.05, 28), glow(0xffffff, 0.6, 1.3, { map: tT }));
    tm.position.set(3.977, 1.35, -2.85);
    tm.rotation.y = -Math.PI / 2;
    room.add(tm);
  }
  bx(0.06, 0.08, 0.05, white, 3.88, 2.105, 2.0, room);
  bx(0.045, 0.04, 0.04, white, 3.88, 2.165, 2.0, room);
  [-0.038, 0.038].forEach(o => bx(0.016, 0.06, 0.016, white, 3.88, 2.1, 2.0 + o, room));
  bx(0.004, 0.01, 0.03, glow(0x3dd7ff, 0.7, 1.6), 3.856, 2.168, 2.0, room, false);
  cyl(0.003, 0.003, 0.04, 5, dark, 3.88, 2.205, 2.0, room);
  put(new THREE.SphereGeometry(0.008, 6, 5), glow(0xff3df2, 0.8, 1.6), 3.88, 2.228, 2.0, room, false);
  bx(0.1, 0.07, 0.12, pbrT(PBR.plastic, 0.2, 0xf3efe6), 3.88, 1.3, 3.3, room);
  cyl(0.03, 0.03, 0.04, 14, dark, 3.832, 1.31, 3.3, room).rotation.z = Math.PI / 2;
  bx(0.03, 0.02, 0.03, glow(0xfff2c0, 0.6, 1.2), 3.88, 1.345, 3.35, room, false);
  bx(0.102, 0.012, 0.122, pbrT(PBR.leather, 0.2, 0xe8553a), 3.88, 1.285, 3.3, room, false);
  cyl(0.04, 0.03, 0.06, 10, std(0xe8e4dc, 0.6), 3.88, 1.695, 3.2, room);
  rosette(3.88, 1.725, 3.2, 8, 0.14, lf2);
  const gpad = grp(-2.55, 0.402, 1.5, 0.4);
  bx(0.15, 0.03, 0.09, pbrT(PBR.plastic, 0.15, 0x2a2f36), 0, 0.015, 0, gpad);
  [-0.045, 0.045].forEach(o => cyl(0.014, 0.014, 0.014, 10, dark, o, 0.035, 0.012, gpad));
  [
    [0.05, -0.012],
    [0.062, 0.006],
    [0.038, 0.006],
    [0.05, 0.024],
  ].forEach(([a, b], i) =>
    cyl(
      0.006,
      0.006,
      0.006,
      8,
      std([0xe8553a, 0x7cc36a, 0x3d86d8, 0xffd23d][i], 0.5),
      a,
      0.032,
      b - 0.012,
      gpad
    )
  );
  put(
    new THREE.TorusGeometry(0.168, 0.012, 6, 28),
    pbr(PBR.plastic, 4, 1, 0x3a4048),
    0,
    0.045,
    0,
    vac,
    false
  ).rotation.x = Math.PI / 2;
  cyl(0.05, 0.055, 0.03, 16, dark, 0, 0.125, -0.02, vac);
  put(
    new THREE.TorusGeometry(0.095, 0.004, 6, 28),
    glow(0x58e6ff, 0.5, 1.6),
    0,
    0.083,
    0,
    vac,
    false
  ).rotation.x = Math.PI / 2;
  cyl(0.02, 0.02, 0.004, 8, std(0xd6342c, 0.6), 0.11, 0.012, 0.12, vac);
  cyl(0.02, 0.02, 0.004, 8, std(0xd6342c, 0.6), -0.11, 0.012, 0.12, vac);
  snake(-3.7, -2.35, 0.8);

  Object.assign(ctx, { HAND, LEDC, MF, SF, beam, cityG, col, cone, decal, gantry, grp, hot, hourH, hubPaint, hubTex, ledM, leds, lth, metalL, minH, plant, pobj, pool, prj, quartz, scan, slats, snake, stoolM, tx2, vac });
}
