import * as THREE from 'three';
import { cvs, hr, mkTex, rr } from '../world/utils.js';

export function buildDesk(ctx) {
  const { A, PBR, THREE, accent, bx, cream, cyl, dark, frameM, grp, leaf, makeScreen, metal, metalL, pbrT, pcTex, put, rbMat, redo, rgbMat, room, scene, screenMat, site, s: sv, std, walnut } = ctx;

// ---- Workstation ----
  const deploy = [],
    glowL = [],
    halos = [],
    scr = [],
    rotors = [];
  const pivot = (x, y, z, night, ry = 0) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    room.add(g);
    deploy.push({ g, n: night });
    return g;
  };
  const glow = (hex, lo, hi, o) => {
    const m = new THREE.MeshBasicMaterial(Object.assign({ color: 0xffffff, toneMapped: false }, o));
    glowL.push({ m, c: new THREE.Color(hex), lo, hi });
    return m;
  };
  const haloTex = (() => {
    const c = cvs(64, 64),
      x = c.getContext('2d'),
      g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.3, 'rgba(255,255,255,.35)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 64, 64);
    return mkTex(c);
  })();
  const halo = (x, y, z, s, off, max = 0.8) => {
    const m = new THREE.SpriteMaterial({
        map: haloTex,
        color: 0xffffff,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        opacity: 0,
        fog: false,
      }),
      sp = new THREE.Sprite(m);
    sp.position.set(x, y, z);
    sp.scale.set(s, s, 1);
    sp.visible = false;
    scene.add(sp);
    halos.push({ m, sp, off, max });
    return sp;
  };
  const PAL = seed => ({ c1: [`rgb(${A})`, '#3dd7ff', '#ffd23d'][seed % 3], c2: '#ff3df2', seed });
  const white = pbrT(PBR.plastic, 0.3, 0xe9ecef),
    alu = pbrT(PBR.brushed, 0.3, 0xcfd4da, { metalness: 0.9 }),
    deskTop = pbrT(PBR.wood, 0.7, 0xd8c1a0);

  bx(2.4, 0.04, 0.8, deskTop, -2.2, 0.74, -4.55, room);
  [-3.3, -1.1].forEach(x => {
    bx(0.06, 0.7, 0.06, metal, x, 0.35, -4.55, room);
    bx(0.06, 0.03, 0.72, metal, x, 0.015, -4.55, room);
  });
  bx(2.2, 0.04, 0.05, metal, -2.2, 0.69, -4.8, room);
  bx(2.3, 0.015, 0.015, rgbMat(0.0), -2.2, 0.7, -4.2, room, false);
  bx(2.3, 0.02, 0.02, rgbMat(0.4), -2.2, 0.8, -4.94, room, false);

  
// ---- Main monitor ----
  const mon = new THREE.Group();
  mon.position.set(-2.2, 0.76, -4.65);
  room.add(mon);
  bx(0.84, 0.49, 0.025, dark, 0, 0.36, 0, mon);
  const monS = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.45), screenMat(pcTex));
  monS.position.set(0, 0.36, 0.014);
  mon.add(monS);
  cyl(0.02, 0.02, 0.12, 8, metal, 0, 0.06, -0.02, mon);
  bx(0.3, 0.012, 0.18, metal, 0, 0.006, 0, mon);
  bx(0.05, 0.014, 0.02, dark, 0, 0.617, 0.005, mon);
  bx(0.86, 0.015, 0.015, rgbMat(0.15), 0, 0.62, -0.02, mon, false);
  bx(0.86, 0.015, 0.015, rgbMat(0.45), 0, 0.1, -0.02, mon, false);
  [-0.42, 0.42].forEach((o, i) => bx(0.015, 0.5, 0.015, rgbMat(0.25 + i * 0.3), o, 0.36, -0.02, mon, false));
  [-3.3, -1.1].forEach(x => {
    bx(0.1, 0.2, 0.1, dark, x, 0.86, -4.8, room);
    put(new THREE.CircleGeometry(0.03, 12), std(0x20252b, 0.5, 0.6), x, 0.9, -4.748, room, false).rotation.y =
      x < -2 ? 0.2 : -0.2;
  });

  
// ---- PC tower ----
  const tower = new THREE.Group();
  tower.position.set(-0.74, 0, -4.55);
  room.add(tower);
  const towerBody = pbrT(PBR.brushed, 0.3, 0xd7dce2, { metalness: 0.6 });
  bx(0.22, 0.48, 0.45, towerBody, 0, 0.24, 0, tower);
  [
    [-0.09, -0.19],
    [0.09, -0.19],
    [-0.09, 0.19],
    [0.09, 0.19],
  ].forEach(([a, b]) => cyl(0.02, 0.025, 0.03, 8, dark, a, 0.015, b, tower));
  bx(0.2, 0.012, 0.42, dark, 0, 0.486, 0, tower);
  for (let k = 0; k < 9; k++) bx(0.16, 0.004, 0.012, towerBody, 0, 0.494, -0.18 + k * 0.045, tower, false);
  bx(0.05, 0.012, 0.015, rgbMat(0.2), -0.04, 0.498, 0.2, tower, false);
  cyl(0.012, 0.012, 0.01, 10, std(0x15191d, 0.4, 0.6), 0.05, 0.496, 0.2, tower);
  const bayM = rbMat({ side: THREE.DoubleSide }),
    bay = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.42), bayM);
  bay.position.set(0.112, 0.24, 0);
  bay.rotation.y = Math.PI / 2;
  tower.add(bay);
  bx(
    0.012,
    0.4,
    0.3,
    std(0xffffff, 0.55, 0.3, {
      map: (() => {
        const c = cvs(256, 256),
          x = c.getContext('2d');
        x.fillStyle = '#0d1413';
        x.fillRect(0, 0, 256, 256);
        x.strokeStyle = 'rgba(190,150,60,.55)';
        x.lineWidth = 1.5;
        for (let i = 0; i < 46; i++) {
          let px = hr(i, 1) * 256,
            py = hr(i, 2) * 256;
          x.beginPath();
          x.moveTo(px, py);
          for (let k = 0; k < 4; k++) {
            if (k % 2) py += (hr(i, k + 3) - 0.5) * 90;
            else px += (hr(i, k + 3) - 0.5) * 90;
            x.lineTo(px, py);
          }
          x.stroke();
        }
        for (let i = 0; i < 30; i++) {
          x.fillStyle = i % 3 ? '#1b2323' : '#232b2b';
          x.fillRect(hr(i, 7) * 230, hr(i, 8) * 230, 8 + hr(i, 9) * 22, 8 + hr(i, 10) * 18);
        }
        for (let i = 0; i < 120; i++) {
          x.fillStyle = 'rgba(215,175,80,.8)';
          x.fillRect(hr(i, 11) * 256, hr(i, 12) * 256, 2, 2);
        }
        x.fillStyle = '#2a3535';
        x.fillRect(100, 150, 70, 70);
        x.fillStyle = '#566';
        x.font = '700 10px monospace';
        x.fillText('CHIPSET', 108, 188);
        return mkTex(c);
      })(),
    }),
    0.116,
    0.24,
    -0.05,
    tower
  );
  [-0.09, -0.075, -0.06, -0.045].forEach((z, i) => {
    bx(0.012, 0.13, 0.008, std(0x1b2027, 0.4, 0.6), 0.128, 0.33, z, tower);
    bx(0.014, 0.012, 0.008, rgbMat(i * 0.12), 0.128, 0.402, z, tower, false);
  });
  cyl(0.04, 0.04, 0.025, 18, std(0x1b2027, 0.3, 0.8), 0.133, 0.3, -0.14, tower).rotation.z = Math.PI / 2;
  put(new THREE.TorusGeometry(0.034, 0.004, 6, 24), rgbMat(0.5), 0.147, 0.3, -0.14, tower, false).rotation.y =
    Math.PI / 2;
  bx(0.026, 0.4, 0.15, pbrT(PBR.brushed, 0.3, 0x2a2f36, { metalness: 0.8 }), 0.123, 0.24, 0.14, tower);
  // cable runs: monitor and side displays drop behind the desk into the tower
  [
    [-2.2, 0.16],
    [-3.35, 0.1],
    [-1.05, 0.22],
  ].forEach(([cx2, sl]) => {
    cyl(0.004, 0.004, 0.24, 5, std(0x14171d, 0.5, 0.4), cx2 + 0.05, 0.64, -4.85, room).rotation.x = sl;
    cyl(0.004, 0.004, 0.18, 5, std(0x14171d, 0.5, 0.4), cx2 + 0.09, 0.5, -4.9, room).rotation.x = 1.2;
  });
  const tube = (pts, z0) => {
    for (let k = 0; k < pts.length - 1; k++) {
      const [y1, z1] = pts[k],
        [y2, z2] = pts[k + 1],
        L = Math.hypot(y2 - y1, z2 - z1),
        m = cyl(0.007, 0.007, L, 6, std(0x1a1f26, 0.3, 0.2), 0.126, (y1 + y2) / 2, (z1 + z2) / 2, tower);
      m.rotation.x = Math.atan2(z2 - z1, y2 - y1);
    }
  };
  tube([
    [0.32, -0.14],
    [0.43, -0.08],
    [0.43, 0.08],
  ]);
  tube([
    [0.28, -0.14],
    [0.17, -0.06],
    [0.1, 0.06],
  ]);
  bx(0.04, 0.06, 0.24, pbrT(PBR.carbon, 0.1, 0xffffff, { metalness: 0.5 }), 0.134, 0.16, -0.08, tower);
  bx(0.004, 0.012, 0.22, rgbMat(0.3), 0.155, 0.185, -0.08, tower, false);
  bx(0.004, 0.05, 0.05, rgbMat(0.8), 0.155, 0.16, -0.17, tower, false);
  bx(
    0.004,
    0.44,
    0.43,
    std(0x0a0f14, 0.05, 0.9, { transparent: true, opacity: 0.2 }),
    0.162,
    0.24,
    0,
    tower,
    false
  );
  [0.025, 0.455].forEach(y => bx(0.012, 0.014, 0.44, dark, 0.16, y, 0, tower));
  [-0.215, 0.215].forEach(z => bx(0.012, 0.44, 0.014, dark, 0.16, 0.24, z, tower));
  const fans = [];
  [0.1, 0.24, 0.38].forEach((y, i) => {
    const g = new THREE.Group();
    g.position.set(0.14, y, 0.14);
    g.rotation.y = Math.PI / 2;
    g.scale.setScalar(0.72);
    tower.add(g);
    const sp = new THREE.Group();
    g.add(sp);
    sp.add(new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.006, 8, 32), rgbMat(i * 0.1)));
    for (let b = 0; b < 7; b++) {
      const a = b * 0.8976,
        bl = bx(0.02, 0.07, 0.003, dark, -Math.sin(a) * 0.045, Math.cos(a) * 0.045, 0, sp, false);
      bl.rotation.z = a;
    }
    fans.push(sp);
  });

  
// ---- Office chair ----
  const fab = std(0x2b3139, 0.9),
    meshC = (() => {
      const c = cvs(32, 32),
        x = c.getContext('2d');
      x.fillStyle = '#20262d';
      x.fillRect(0, 0, 32, 32);
      x.fillStyle = '#3a434d';
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) x.fillRect(i * 8 + 2, j * 8 + 2, 5, 5);
      return mkTex(c, [6, 7]);
    })(),
    meshM = std(0xffffff, 0.9, 0, { map: meshC }),
    chair = new THREE.Group();
  chair.position.set(-2.2, 0, -3.65);
  chair.rotation.y = Math.PI + 0.25;
  room.add(chair);
  put(new THREE.CylinderGeometry(0.27, 0.25, 0.08, 24), fab, 0, 0.5, 0, chair).scale.set(1, 1, 1.05);
  put(new THREE.TorusGeometry(0.262, 0.008, 6, 28), std(accent, 0.5), 0, 0.538, 0, chair, false).rotation.x =
    Math.PI / 2;
  cyl(0.045, 0.05, 0.1, 12, dark, 0, 0.44, 0, chair);
  cyl(0.022, 0.022, 0.3, 10, metal, 0, 0.25, 0, chair);
  cyl(0.035, 0.035, 0.14, 10, std(0x1a1e24, 0.4, 0.6), 0, 0.13, 0, chair);
  for (let k = 0; k < 5; k++) {
    const a = k * 1.2566,
      sp = cyl(0.016, 0.022, 0.32, 8, metal, Math.cos(a) * 0.15, 0.075, -Math.sin(a) * 0.15, chair);
    sp.rotation.set(0, a, Math.PI / 2);
    cyl(0.008, 0.008, 0.05, 6, dark, Math.cos(a) * 0.29, 0.055, -Math.sin(a) * 0.29, chair);
    put(new THREE.SphereGeometry(0.03, 8, 6), dark, Math.cos(a) * 0.29, 0.03, -Math.sin(a) * 0.29, chair);
  }
  const back = new THREE.Group();
  back.position.set(0, 0.56, -0.22);
  back.rotation.x = -0.12;
  chair.add(back);
  [-0.2, 0.2].forEach(x => bx(0.03, 0.66, 0.035, fab, x, 0.33, 0, back));
  bx(0.4, 0.52, 0.014, meshM, 0, 0.34, 0.004, back);
  bx(0.44, 0.05, 0.04, fab, 0, 0.67, 0, back);
  bx(0.4, 0.04, 0.04, fab, 0, 0.06, 0, back);
  bx(0.32, 0.12, 0.05, fab, 0, 0.22, 0.03, back);
  bx(0.34, 0.012, 0.052, std(accent, 0.5), 0, 0.285, 0.03, back, false);
  bx(0.03, 0.09, 0.02, metal, 0, 0.74, 0, back);
  bx(0.22, 0.1, 0.05, fab, 0, 0.82, 0.01, back);
  bx(0.025, 0.5, 0.018, rgbMat(0.6), 0, 0.34, -0.014, back, false);
  bx(0.06, 0.16, 0.05, metal, 0, 0.6, -0.2, chair);
  [-0.27, 0.27].forEach(x => {
    cyl(0.014, 0.014, 0.2, 8, metal, x, 0.62, -0.08, chair);
    bx(0.075, 0.03, 0.28, fab, x, 0.735, -0.04, chair);
  });

  
// ---- Day desk ----
  const dayDesk = pivot(-2.2, 0.76, -4.3, false),
    kdC = cvs(256, 80),
    kdx = kdC.getContext('2d');
  kdx.fillStyle = '#f4f6f8';
  kdx.fillRect(0, 0, 256, 80);
  kdx.fillStyle = '#c9ced5';
  for (let r = 0; r < 4; r++)
    for (let c = 0; c < 14; c++) {
      rr(kdx, 5 + c * 17.5, 5 + r * 18.5, 14.5, 15, 3);
      kdx.fill();
      kdx.fillStyle = 'rgba(255,255,255,.5)';
      rr(kdx, 6.5 + c * 17.5, 6.5 + r * 18.5, 11.5, 4, 2);
      kdx.fillStyle = '#c9ced5';
    }
  // accent Esc + spacebar, matching the real board layout
  kdx.fillStyle = `rgb(${site.accentColor.split(' ').join(',')})`;
  rr(kdx, 5, 5, 14.5, 15, 3);
  kdx.fill();
  kdx.fillStyle = '#dde1e7';
  rr(kdx, 5 + 4 * 17.5, 5 + 3 * 18.5, 14.5 + 4 * 17.5, 15, 3);
  kdx.fill();
  bx(0.44, 0.012, 0.14, white, 0, 0.006, 0, dayDesk);
  const kd = new THREE.Mesh(new THREE.PlaneGeometry(0.43, 0.13), std(0xffffff, 0.6, 0, { map: mkTex(kdC) }));
  kd.rotation.x = -Math.PI / 2;
  kd.position.y = 0.0125;
  dayDesk.add(kd);
  // shaped mouse on the pad
  const dm = put(new THREE.SphereGeometry(0.05, 14, 10), white, 0.4, 0.021, 0, dayDesk);
  dm.scale.set(1.1, 0.5, 1.6);
  put(new THREE.CylinderGeometry(0.004, 0.004, 0.012, 10), metalL, 0.4, 0.038, -0.014, dayDesk);
  bx(0.3, 0.004, 0.24, std(0x3a4048, 0.9), 0.4, 0.002, 0, dayDesk);
  cyl(0.07, 0.08, 0.015, 16, metal, -0.95, 0.008, -0.15, dayDesk);
  bx(0.015, 0.35, 0.015, metal, -0.95, 0.19, -0.15, dayDesk);
  const la = bx(0.015, 0.28, 0.015, metal, -0.88, 0.38, -0.15, dayDesk);
  la.rotation.z = -1.1;
  const lh = cyl(
    0.02,
    0.07,
    0.07,
    14,
    std(0xf5f5f5, 0.4, 0.2, { emissive: 0xfff0d0, emissiveIntensity: 0.5 }),
    -0.75,
    0.43,
    -0.15,
    dayDesk
  );
  lh.rotation.z = 0.5;
  cyl(0.04, 0.035, 0.09, 14, std(0xe8e4dc, 0.4), 0.8, 0.045, -0.05, dayDesk);
  cyl(0.036, 0.036, 0.005, 14, std(0x3a2a20, 0.3), 0.8, 0.09, -0.05, dayDesk);
  cyl(0.035, 0.03, 0.05, 10, std(0xb5654a, 0.9), 0.95, 0.025, -0.22, dayDesk);
  for (let k = 0; k < 4; k++)
    put(
      new THREE.SphereGeometry(0.03, 8, 6),
      leaf,
      0.95 + Math.cos(k * 1.6) * 0.02,
      0.07 + (k % 2) * 0.02,
      -0.22 + Math.sin(k * 1.6) * 0.02,
      dayDesk
    ).scale.set(0.8, 1.3, 0.8);
  // phone lying by the lamp, light lockscreen
  const pdC = cvs(128, 256),
    pdx = pdC.getContext('2d'),
    pdT = mkTex(pdC);
  const paintPhoneDay = () => {
    pdx.fillStyle = '#eef1f6';
    pdx.fillRect(0, 0, 128, 256);
    pdx.fillStyle = '#1d2f52';
    pdx.font = '700 44px "Exo 2",sans-serif';
    pdx.textAlign = 'center';
    const m = Math.round(sv.curH * 60) % 1440;
    pdx.fillText(
      String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'),
      64,
      70
    );
    pdx.fillStyle = 'rgba(29,47,82,.55)';
    pdx.font = '500 15px "Exo 2",sans-serif';
    pdx.fillText(`${site.name.split(' ')[0]}'s dev phone`, 64, 94);
    [
      ['GitHub', '3 notifications'],
      ['Mail', '1 unread'],
    ].forEach(([t, d], i) => {
      pdx.fillStyle = 'rgba(29,47,82,.08)';
      rr(pdx, 10, 130 + i * 42, 108, 34, 8);
      pdx.fill();
      pdx.fillStyle = '#1d2f52';
      pdx.font = '600 14px "Exo 2",sans-serif';
      pdx.textAlign = 'left';
      pdx.fillText(t, 18, 151 + i * 42);
      pdx.fillStyle = 'rgba(29,47,82,.5)';
      pdx.font = '400 12px "Exo 2",sans-serif';
      pdx.fillText(d, 18, 160 + i * 42);
    });
    pdx.textAlign = 'center';
    pdT.needsUpdate = true;
  };
  paintPhoneDay();
  redo.push(paintPhoneDay);
  const pdG = new THREE.Group();
  pdG.position.set(-0.55, 0.006, 0.02);
  pdG.rotation.y = 0.7;
  dayDesk.add(pdG);
  bx(0.075, 0.004, 0.15, std(0x20242c, 0.5, 0.5), 0, 0, 0, pdG);
  const pdS = new THREE.Mesh(
    new THREE.PlaneGeometry(0.066, 0.14),
    new THREE.MeshBasicMaterial({ map: pdT })
  );
  pdS.rotation.x = -Math.PI / 2;
  pdS.position.y = 0.0025;
  pdG.add(pdS);
  bx(0.21, 0.014, 0.15, cream, 0.55, 0.007, 0.06, dayDesk).rotation.y = 0.2;
  const dayWall = pivot(-2.2, 2.0, -4.97, false),
    art = (seed, w, h) => {
      const c = cvs(128, 160),
        x = c.getContext('2d'),
        g = x.createLinearGradient(0, 0, 128, 160);
      g.addColorStop(0, `hsl(${(seed * 70) % 360},55%,62%)`);
      g.addColorStop(1, `hsl(${(seed * 70 + 60) % 360},60%,34%)`);
      x.fillStyle = g;
      x.fillRect(0, 0, 128, 160);
      x.fillStyle = 'rgba(255,255,255,.6)';
      x.beginPath();
      x.arc(40 + ((seed * 20) % 60), 60, 26, 0, 6.283);
      x.fill();
      x.fillStyle = 'rgba(0,0,0,.25)';
      x.fillRect(0, 110, 128, 50);
      return new THREE.Mesh(new THREE.PlaneGeometry(w, h), std(0xffffff, 0.7, 0, { map: mkTex(c) }));
    };
  [
    [-0.85, 0.4, 0.5],
    [0, 0.5, 0.36],
    [0.85, 0.4, 0.5],
  ].forEach(([x, w, h], i) => {
    bx(w + 0.04, h + 0.04, 0.02, frameM, x, 0.1, 0, dayWall);
    const a = art(i + 2, w, h);
    a.position.set(x, 0.1, 0.0115);
    dayWall.add(a);
  });
  bx(2.3, 0.025, 0.16, walnut, 0, -0.38, 0.08, dayWall);
  bx(0.2, 0.14, 0.12, std(0x2e6b5e, 0.7), -0.7, -0.3, 0.08, dayWall);
  bx(0.16, 0.1, 0.12, std(0xa8402b, 0.7), -0.5, -0.32, 0.08, dayWall);
  cyl(0.05, 0.04, 0.09, 12, std(0xe8e4dc, 0.4), 0.8, -0.325, 0.08, dayWall);

  
// ---- Night rig ----
  const nA = pivot(-2.2, 0.76, -4.3, true);
  bx(0.46, 0.012, 0.15, dark, 0, 0.006, 0.1, nA);
  const kg = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.13), rbMat());
  kg.rotation.x = -Math.PI / 2;
  kg.position.set(0, 0.0125, 0.1);
  nA.add(kg);
  const kc = cvs(256, 96),
    kx = kc.getContext('2d');
  // opaque deck so the rainbow base plane never bleeds through the caps
  kx.fillStyle = '#0c0e12';
  kx.fillRect(0, 0, 256, 96);
  for (let r = 0; r < 5; r++)
    for (let c = 0; c < 15; c++) {
      // per-key top highlight so caps read as 3D, not stickers
      kx.fillStyle = '#0c0e12';
      rr(kx, 3 + c * 16.8, 3 + r * 18.4, 14, 15.5, 3);
      kx.fill();
      kx.fillStyle = 'rgba(255,255,255,.07)';
      rr(kx, 4.5 + c * 16.8, 4.5 + r * 18.4, 11, 4, 2);
      kx.fill();
    }
  // accent keycaps: Esc, WASD, arrows
  const kcA = `rgba(${A.split(' ').join(',')},.9)`;
  [
    [3, 3],
    [3 + 16.8, 3 + 18.4],
    [3 + 2 * 16.8, 3 + 18.4],
    [3 + 16.8, 3 + 2 * 18.4],
    [3 + 7 * 16.8, 3 + 4 * 18.4],
    [3 + 8 * 16.8, 3 + 4 * 18.4],
    [3 + 9 * 16.8, 3 + 4 * 18.4],
  ].forEach(([px, py]) => {
    kx.fillStyle = kcA;
    rr(kx, px, py, 14, 15.5, 3);
    kx.fill();
  });
  // spacebar
  kx.fillStyle = '#151920';
  rr(kx, 3 + 3 * 16.8, 3 + 4 * 18.4, 14 + 3 * 16.8, 15.5, 3);
  kx.fill();
  const keys = new THREE.Mesh(
    new THREE.PlaneGeometry(0.44, 0.13),
    new THREE.MeshBasicMaterial({ map: mkTex(kc), transparent: true })
  );
  keys.rotation.x = -Math.PI / 2;
  keys.position.set(0, 0.0135, 0.1);
  nA.add(keys);
  // RGB underglow bleeding from under the deck
  bx(0.45, 0.004, 0.14, rgbMat(0.4), 0, 0.002, 0.1, nA, false);
  const padC = cvs(256, 128),
    pxx = padC.getContext('2d'),
    // accent edge instead of a rainbow ring
    pac = A.split(' ').join(','),
    pgr = pxx.createLinearGradient(0, 0, 256, 128);
  pgr.addColorStop(0, `rgba(${pac},.95)`);
  pgr.addColorStop(0.5, 'rgba(255,255,255,.85)');
  pgr.addColorStop(1, `rgba(${pac},.95)`);
  pxx.fillStyle = pgr;
  rr(pxx, 0, 0, 256, 128, 14);
  pxx.fill();
  pxx.fillStyle = '#0d1016';
  rr(pxx, 6, 6, 244, 116, 10);
  pxx.fill();
  const padM = rbMat();
  padM.map = mkTex(padC);
  const pad = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.25), padM);
  pad.rotation.x = -Math.PI / 2;
  pad.position.set(0.6, 0.0025, 0.08);
  nA.add(pad);
  // shaped mouse: shell, splitter line, wheel, LED edge
  const nm = put(
    new THREE.SphereGeometry(0.05, 14, 10),
    std(0x191d24, 0.35, 0.7),
    0.6,
    0.022,
    0.08,
    nA
  );
  nm.scale.set(1.15, 0.5, 1.7);
  put(new THREE.CylinderGeometry(0.004, 0.004, 0.012, 10), metal, 0.6, 0.041, 0.06, nA);
  bx(0.002, 0.004, 0.09, rgbMat(0.45), 0.6, 0.036, 0.08, nA, false);
  bx(0.075, 0.004, 0.13, rgbMat(0.3), 0.6, 0.004, 0.08, nA, false);
  // spill: a soft accent pool under the mouse instead of a rainbow tile
  const spill = new THREE.Mesh(
    new THREE.PlaneGeometry(0.2, 0.3),
    new THREE.MeshBasicMaterial({
      map: (() => {
        const c = cvs(64, 96),
          sx2 = c.getContext('2d');
        const sg = sx2.createRadialGradient(32, 48, 4, 32, 48, 46);
        sg.addColorStop(0, `rgba(${pac},.5)`);
        sg.addColorStop(1, 'rgba(0,0,0,0)');
        sx2.fillStyle = sg;
        sx2.fillRect(0, 0, 64, 96);
        return mkTex(c);
      })(),
      transparent: true,
      depthWrite: false,
    })
  );
  spill.rotation.x = -Math.PI / 2;
  spill.position.set(0.6, 0.0035, 0.08);
  nA.add(spill);
  // phone with a live lockscreen, left of the deck
  const phC = cvs(128, 256),
    phx = phC.getContext('2d'),
    phT = mkTex(phC);
  const paintPhone = () => {
    const g = phx.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, '#101423');
    g.addColorStop(1, '#1a1030');
    phx.fillStyle = g;
    phx.fillRect(0, 0, 128, 256);
    phx.fillStyle = `rgba(${A.split(' ').join(',')},.9)`;
    phx.font = '700 44px "Exo 2",sans-serif';
    phx.textAlign = 'center';
    const m = Math.round(sv.curH * 60) % 1440;
    phx.fillText(
      String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'),
      64,
      70
    );
    phx.fillStyle = 'rgba(255,255,255,.55)';
    phx.font = '500 15px "Exo 2",sans-serif';
    phx.fillText(`${site.name.split(' ')[0]}'s dev phone`, 64, 94);
    // notification chips
    [
      ['GitHub', '3 notifications'],
      ['CI', 'build passing'],
      ['Mail', '1 unread'],
    ].forEach(([t, d], i) => {
      phx.fillStyle = 'rgba(255,255,255,.1)';
      rr(phx, 10, 130 + i * 40, 108, 32, 8);
      phx.fill();
      phx.fillStyle = i ? 'rgba(255,255,255,.75)' : `rgb(${A.split(' ').join(',')})`;
      phx.font = '600 14px "Exo 2",sans-serif';
      phx.textAlign = 'left';
      phx.fillText(t, 18, 150 + i * 40);
      phx.fillStyle = 'rgba(255,255,255,.45)';
      phx.font = '400 12px "Exo 2",sans-serif';
      phx.fillText(d, 18, 158 + i * 40);
    });
    phx.textAlign = 'center';
    phT.needsUpdate = true;
  };
  paintPhone();
  redo.push(paintPhone);
  const phG = new THREE.Group();
  phG.position.set(-0.42, 0.008, 0.12);
  phG.rotation.y = -0.5;
  nA.add(phG);
  bx(0.075, 0.004, 0.15, std(0x11141c, 0.4, 0.6), 0, 0, 0, phG);
  const phS = new THREE.Mesh(
    new THREE.PlaneGeometry(0.066, 0.14),
    new THREE.MeshBasicMaterial({ map: phT })
  );
  phS.rotation.x = -Math.PI / 2;
  phS.position.y = 0.0025;
  phG.add(phS);
  cyl(0.05, 0.06, 0.012, 12, metal, -0.8, 0.006, -0.15, nA);
  cyl(0.008, 0.008, 0.22, 6, metal, -0.8, 0.12, -0.15, nA);
  const hb = put(new THREE.TorusGeometry(0.075, 0.012, 8, 20, Math.PI), dark, -0.8, 0.24, -0.15, nA);
  [-0.08, 0.08].forEach((o, i) =>
    put(new THREE.SphereGeometry(0.04, 10, 8), rgbMat(i * 0.5), -0.8 + o, 0.22, -0.15, nA, false)
  );
  const screenAt = (g, w, h, kind, seed, cw, ch, x, y, z) => {
    const s = makeScreen(kind, PAL(seed), cw, ch);
    scr.push(s);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), screenMat(s.tex));
    m.position.set(x, y, z);
    g.add(m);
    return m;
  };
  const sideMon = (x, ry, kind, seed) => {
    const g = pivot(x, 0.76, -4.72, true, ry);
    bx(0.56, 0.34, 0.02, dark, 0, 0.38, 0, g);
    screenAt(g, 0.52, 0.3, kind, seed, 256, 150, 0, 0.38, 0.0115);
    cyl(0.015, 0.015, 0.2, 8, metal, 0, 0.1, -0.02, g);
    bx(0.22, 0.01, 0.14, metal, 0, 0.005, 0, g);
    bx(0.58, 0.012, 0.012, rgbMat(seed * 0.2), 0, 0.56, -0.015, g, false);
    bx(0.58, 0.012, 0.012, rgbMat(seed * 0.2 + 0.3), 0, 0.2, -0.015, g, false);
  };
  sideMon(-2.95, 0.5, 'profile', 1);
  sideMon(-1.45, -0.5, 'radar', 2);
  const ultra = pivot(-2.2, 1.68, -4.72, true);
  bx(1.12, 0.34, 0.02, dark, 0, 0, 0, ultra);
  screenAt(ultra, 1.08, 0.3, 'wave', 3, 384, 106, 0, 0, 0.0115);
  cyl(0.015, 0.015, 0.75, 8, metal, 0, -0.545, -0.03, ultra);
  bx(1.14, 0.012, 0.012, rgbMat(0.35), 0, -0.19, 0.0, ultra, false);
  const wallScr = (x, y, w, h, kind, seed, cw, ch) => {
    const g = pivot(x, y, -4.975, true);
    bx(w + 0.04, h + 0.04, 0.02, dark, 0, 0, 0, g);
    screenAt(g, w, h, kind, seed, cw, ch, 0, 0, 0.0115);
    bx(w, 0.012, 0.012, rgbMat(seed * 0.17), 0, -(h / 2 + 0.04), 0.01, g, false);
  };
  wallScr(-3.1, 2.18, 0.72, 0.41, 'net', 4, 256, 144);
  wallScr(-2.2, 2.18, 0.72, 0.41, 'map', 5, 256, 144);
  wallScr(-1.3, 2.18, 0.72, 0.41, 'activity', 6, 256, 144);
  wallScr(-3.76, 1.95, 0.36, 0.62, 'code', 7, 144, 256);
  wallScr(-0.64, 1.95, 0.36, 0.62, 'hex', 8, 144, 256);
  const holoP = pivot(-1.15, 0.76, -4.36, true);
  cyl(0.07, 0.08, 0.02, 20, dark, 0, 0.01, 0, holoP);
  put(new THREE.TorusGeometry(0.06, 0.004, 6, 24), rgbMat(0.2), 0, 0.022, 0, holoP, false).rotation.x =
    Math.PI / 2;
  const holoM = rgbMat(0.3);
  holoM.wireframe = true;
  holoM.transparent = true;
  holoM.opacity = 0.9;
  holoM.blending = THREE.AdditiveBlending;
  holoM.depthWrite = false;
  const holoD = new THREE.Group();
  holoD.position.y = 0.2;
  holoP.add(holoD);
  holoD.add(
    new THREE.Mesh(new THREE.IcosahedronGeometry(0.09, 1), holoM),
    new THREE.Mesh(new THREE.OctahedronGeometry(0.05, 0), holoM)
  );
  const holoR = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.003, 6, 36), holoM);
  holoR.rotation.x = 1.2;
  holoD.add(holoR);
  const drone = pivot(0, 2.45, -1, true),
    droneM = std(0x1b1f26, 0.4, 0.7);
  bx(0.22, 0.05, 0.22, droneM, 0, 0, 0, drone);
  bx(0.05, 0.02, 0.05, rgbMat(0.5), 0, -0.035, 0, drone, false);
  [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ].forEach(([a, b], i) => {
    bx(0.2, 0.012, 0.012, droneM, a * 0.1, 0.005, b * 0.1, drone).rotation.y = a * b * 0.785;
    const r = cyl(
      0.07,
      0.07,
      0.004,
      14,
      std(0x8aa4bd, 0.3, 0, { transparent: true, opacity: 0.45 }),
      a * 0.17,
      0.03,
      b * 0.17,
      drone
    );
    rotors.push(r);
  });

Object.assign(ctx, { PAL, chair, deploy, drone, fans, glow, glowL, halo, haloTex, halos, holoD, pivot, rotors, scr, towerBody, white });
}
