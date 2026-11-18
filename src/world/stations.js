import * as THREE from 'three';
import { cvs, mkTex } from '../world/utils.js';

export function buildStations(ctx) {
  const { THREE, redo, site } = ctx;

// ---- Stations ----
  const projects = site.projects,
    NP = projects.length;
  const st = [
    {
      type: 'about',
      x: -1.8,
      z: -0.3,
      look: [-3.95, 1.35, 1.2],
      zoom: 0.8,
      anchor: new THREE.Vector3(-3.7, 2.2, 1.2),
    },
    {
      type: 'projects',
      x: 1.2,
      z: -1.3,
      look: [2.5, 0.78, -0.8],
      zoom: 0.5,
      anchor: new THREE.Vector3(2.45, 1.3, -0.8),
    },
    {
      type: 'skills',
      x: 2.6,
      z: -2.6,
      look: [2.5, 0.88, -1.55],
      zoom: 0.6,
      anchor: new THREE.Vector3(2.5, 1.3, -1.55),
    },
    {
      type: 'contact',
      x: -2.2,
      z: -3.1,
      look: [-2.2, 1.3, -4.5],
      zoom: 0.75,
      anchor: new THREE.Vector3(-2.2, 1.9, -4.5),
    },
  ];
  st.forEach((s, i) => {
    s.i = i;
  });
  const screenMat = t => new THREE.MeshBasicMaterial({ map: t, toneMapped: false });
  const dots = x =>
    [
      ['#ff5f57', 18],
      ['#febc2e', 38],
      ['#28c840', 58],
    ].forEach(([c, cx]) => {
      x.fillStyle = c;
      x.beginPath();
      x.arc(cx, 17, 6, 0, 6.283);
      x.fill();
    });
  const screen = (w, h, paint) => {
    const cv = cvs(w, h),
      t = mkTex(cv),
      go = () => {
        paint(cv.getContext('2d'), w, h);
        t.needsUpdate = true;
      };
    go();
    redo.push(go);
    t.userData.go = go;
    return t;
  };

  Object.assign(ctx, { NP, dots, projects, screen, screenMat, st });
}
