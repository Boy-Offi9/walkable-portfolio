import * as THREE from 'three';
import { C, cvs, mkTex, rr } from '../world/utils.js';

export function buildRoom(ctx) {
  const { PBR, THREE, bx, pbr, pbrT, put, rgbMat, rnd, scene, std } = ctx;

// ---- Room shell ----
  const room = new THREE.Group();
  room.userData.merge = true;
  scene.add(room);
  const fc = cvs(256, 256),
    fx = fc.getContext('2d');
  for (let i = 0; i < 4; i++) {
    const l = 150 + Math.floor(rnd() * 40);
    fx.fillStyle = `rgb(${l},${(l * 0.72) | 0},${(l * 0.46) | 0})`;
    fx.fillRect(i * 64, 0, 64, 256);
    for (let k = 0; k < 30; k++) {
      fx.fillStyle = `rgba(0,0,0,${rnd() * 0.08})`;
      fx.fillRect(i * 64 + rnd() * 60, rnd() * 256, 1.5, rnd() * 60 + 10);
    }
    fx.fillStyle = 'rgba(0,0,0,.45)';
    fx.fillRect(i * 64, 0, 2, 256);
    fx.fillRect(i * 64, rnd() * 256, 64, 2);
  }
  const floor = put(new THREE.PlaneGeometry(8, 10), pbr(PBR.floor, 4, 5, 0xffffff), 0, 0, 0, room, false);
  floor.rotation.x = -Math.PI / 2;
  const plaster = pbrT(PBR.plaster, 2, 0xe9e4da),
    slate = pbrT(PBR.concrete, 2.4, 0x7e8a99),
    trim = std(0xf2eee6, 0.7),
    frameM = std(0x15191d, 0.5, 0.4),
    wood = pbrT(PBR.wood, 0.9, 0xffffff),
    metal = pbrT(PBR.metal, 0.8, 0x2c323a, { metalness: 0.8 }),
    dark = std(0x0e1114, 0.4, 0.6),
    walnut = pbrT(PBR.wood, 0.9, 0x7a5a48),
    leaf = std(0x2f6b3a, 0.8);
  const ceilPl = pbrT(PBR.plaster, 2, 0xf0ece4);
  const CEIL_N = C(0x2a2838);
  bx(8.4, 3, 0.2, slate, 0, 1.5, -5.1, room);
  bx(8.4, 3, 0.2, plaster, 0, 1.5, 5.1, room);
  bx(0.2, 3, 10.4, plaster, -4.1, 1.5, 0, room);
  bx(8.4, 0.2, 10.4, ceilPl, 0, 3.1, 0, room);
  bx(0.2, 3, 2.6, plaster, 4.1, 1.5, -3.9, room);
  bx(0.2, 3, 4.6, plaster, 4.1, 1.5, 2.9, room);
  bx(0.2, 0.9, 3.2, plaster, 4.1, 0.45, -1, room);
  bx(0.2, 0.5, 3.2, plaster, 4.1, 2.75, -1, room);
  bx(0.05, 1.6, 0.035, frameM, 4, 1.7, -1, room);
  bx(0.05, 0.035, 3.2, frameM, 4, 1.7, -1, room);
  bx(0.4, 0.05, 3.4, trim, 3.9, 0.92, -1, room);
  bx(0.1, 0.06, 3.3, frameM, 4, 2.5, -1, room);
  bx(0.1, 1.6, 0.07, frameM, 4, 1.7, -2.6, room);
  bx(0.1, 1.6, 0.07, frameM, 4, 1.7, 0.6, room);
  bx(0.03, 0.14, 0.03, metal, 3.95, 1.7, -0.9, room, false);
  bx(8, 0.1, 0.03, trim, 0, 0.05, 4.97, room, false);
  bx(0.03, 0.1, 9.9, trim, -3.97, 0.05, 0, room, false);
  bx(8, 0.1, 0.03, trim, 0, 0.05, -4.97, room, false);
  
// ---- Window glass ----
  const glass = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 1.6),
    new THREE.MeshPhysicalMaterial({
      color: 0xdfeeff,
      transparent: true,
      opacity: 0.16,
      roughness: 0.04,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.4,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  glass.position.set(4.02, 1.7, -1);
  glass.rotation.y = Math.PI / 2;
  room.add(glass);
  const glc = cvs(256, 256),
    glx = glc.getContext('2d'),
    glg = glx.createLinearGradient(0, 0, 256, 256);
  [
    [0.25, 0],
    [0.38, 0.55],
    [0.46, 0],
    [0.58, 0.3],
    [0.62, 0],
  ].forEach(([s, a]) => glg.addColorStop(s, `rgba(255,255,255,${a})`));
  glx.fillStyle = glg;
  glx.fillRect(0, 0, 256, 256);
  const glareM = new THREE.MeshBasicMaterial({
    map: mkTex(glc),
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    opacity: 0.4,
    toneMapped: false,
  });
  const glare = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.6), glareM);
  glare.position.set(4.0, 1.7, -1);
  glare.rotation.y = Math.PI / 2;
  room.add(glare);
  const curt = pbrT(PBR.fabric, 0.5, 0xcfc6b4);
  bx(0.05, 2.3, 0.55, curt, 3.88, 1.45, -2.95, room);
  bx(0.05, 2.3, 0.55, curt, 3.88, 1.45, 0.95, room);
  bx(0.03, 0.03, 4.6, metal, 3.86, 2.65, -1, room, false);
  
// ---- Ceiling lights ----
  for (let k = 0; k < 4; k++) {
    bx(1.95, 0.04, 0.06, rgbMat(k * 0.08), -2.925 + k * 1.95, 2.96, -4.94, room, false);
    bx(1.95, 0.04, 0.06, rgbMat(0.32 + k * 0.08), -2.925 + k * 1.95, 2.96, 4.94, room, false);
    bx(0.06, 0.04, 2.45, rgbMat(0.64 + k * 0.08), -3.94, 2.96, -3.675 + k * 2.45, room, false);
  }
  const ceilMat = std(0xffffff, 0.5, 0, { emissive: 0xfff2dd, emissiveIntensity: 0.3 });
  bx(1.8, 0.04, 0.5, ceilMat, -1.8, 2.98, 0, room, false);
  bx(1.8, 0.04, 0.5, ceilMat, 1.8, 2.98, 0, room, false);
  const rug = put(
    new THREE.PlaneGeometry(3.2, 2.6),
    pbr(PBR.rug, 1, 1, 0xffffff),
    -2.3,
    0.012,
    1.2,
    room,
    false
  );
  rug.rotation.x = -Math.PI / 2;
  
// ---- Rug and dust ----
  const ledC = cvs(1024, 832),
    ledX = ledC.getContext('2d'),
    LW = 1024,
    LH = 832,
    MAG = '#ff59d8',
    CYA = '#5eeaff';
  const neonStroke = (path, col, core, lw, dash) => {
    ledX.save();
    ledX.lineJoin = 'round';
    ledX.lineCap = 'round';
    ledX.shadowColor = col;
    ledX.shadowBlur = 26;
    ledX.setLineDash(dash || []);
    ledX.strokeStyle = core;
    ledX.lineWidth = lw;
    path();
    ledX.stroke();
    ledX.restore();
  };
  const rectP = (ix, iy, r) => () => {
    ledX.beginPath();
    rr(ledX, ix, iy, LW - ix * 2, LH - iy * 2, r);
  };
  const diaP = d => () => {
    ledX.beginPath();
    ledX.moveTo(LW * (0.5 - d), LH * 0.5);
    ledX.lineTo(LW * 0.5, LH * (0.5 - d));
    ledX.lineTo(LW * (0.5 + d), LH * 0.5);
    ledX.lineTo(LW * 0.5, LH * (0.5 + d));
    ledX.closePath();
  };
  neonStroke(rectP(LW * 0.0425, LH * 0.0425, 18), MAG, '#fff2fb', 12, [44, 26]);
  neonStroke(diaP(0.25), CYA, '#eafeff', 10);
  neonStroke(diaP(0.0833), MAG, '#ffc9f2', 8);
  const ledRugM = new THREE.MeshBasicMaterial({
      map: mkTex(ledC),
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    }),
    ledRug = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.6), ledRugM);
  ledRug.rotation.x = -Math.PI / 2;
  ledRug.position.set(-2.3, 0.016, 1.2);
  ledRug.visible = false;
  room.add(ledRug);
  const DN = 90,
    dustA = new Float32Array(DN * 3),
    dustB = new Float32Array(DN * 3);
  for (let i = 0; i < DN; i++) {
    dustB[i * 3] = -3.5 + rnd() * 7;
    dustB[i * 3 + 1] = 0.3 + rnd() * 2.4;
    dustB[i * 3 + 2] = -4.5 + rnd() * 9;
  }
  const dustG = new THREE.BufferGeometry();
  dustG.setAttribute('position', new THREE.BufferAttribute(dustA, 3));
  const dustM = new THREE.PointsMaterial({
      color: 0xcfe0ff,
      size: 0.03,
      map: (() => {
        const c = cvs(32, 32),
          x = c.getContext('2d'),
          g = x.createRadialGradient(16, 16, 0, 16, 16, 16);
        g.addColorStop(0, 'rgba(255,255,255,1)');
        g.addColorStop(0.4, 'rgba(255,255,255,.35)');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = g;
        x.fillRect(0, 0, 32, 32);
        return new THREE.CanvasTexture(c);
      })(),
      alphaTest: 0.01,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    }),
    dust = new THREE.Points(dustG, dustM);
  dust.frustumCulled = false;
  dust.visible = false;
  dust.raycast = () => {};
  scene.add(dust);

  Object.assign(ctx, { CEIL_N, DN, ceilMat, ceilPl, dark, dust, dustA, dustB, dustG, dustM, floor, frameM, glareM, leaf, ledRug, ledRugM, metal, plaster, room, trim, walnut, wood });
}
