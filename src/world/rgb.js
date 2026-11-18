import * as THREE from 'three';
import { cvs, mkTex } from '../world/utils.js';

export function buildRgb(ctx) {
  const { THREE } = ctx;

// ---- RGB lighting ----
  const rgb = [],
    rbMats = [],
    rgbMat = off => {
      const m = new THREE.MeshBasicMaterial({ color: 0xffffff });
      rgb.push({ m, off });
      return m;
    };
  const rbCv = cvs(256, 8),
    rbx = rbCv.getContext('2d');
  for (let i = 0; i < 256; i++) {
    rbx.fillStyle = `hsl(${(i / 256) * 360},100%,50%)`;
    rbx.fillRect(i, 0, 1, 8);
  }
  const rainbow = mkTex(rbCv, [2, 1]),
    rbMat = o => {
      const m = new THREE.MeshBasicMaterial(Object.assign({ map: rainbow }, o));
      rbMats.push(m);
      return m;
    };

  Object.assign(ctx, { rainbow, rbMat, rbMats, rgb, rgbMat });
}
