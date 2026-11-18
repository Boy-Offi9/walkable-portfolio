// Shared helpers, tuning constants and palette for the world modules.
import * as THREE from 'three';

export const TUNE = {
  sun: 3.2,
  moon: 0.7,
  hemiDay: 0.6,
  hemiNight: 0.22,
  ceiling: 4.5,
  fill: 6,
  rgb: 8.5,
  envDay: 0.45,
  envNight: 0.1,
};
export const ss = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
export const mix = (a, b, t) => a + (b - a) * t;
export const C = h => new THREE.Color(h);
export const cvs = (w, h) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
};
export const mkTex = (c, rep) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (rep) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rep[0], rep[1]);
  }
  return t;
};
export const wrapText = (x, t, X, Y, mw, lh) => {
  let line = '',
    y = Y;
  for (const w of String(t || '').split(' ')) {
    const tt = line ? line + ' ' + w : w;
    if (x.measureText(tt).width > mw && line) {
      x.fillText(line, X, y);
      line = w;
      y += lh;
    } else line = tt;
  }
  x.fillText(line, X, y);
  return y + lh;
};
export const rr = (x, X, Y, W, H, R) => {
  x.beginPath();
  x.moveTo(X + R, Y);
  x.arcTo(X + W, Y, X + W, Y + H, R);
  x.arcTo(X + W, Y + H, X, Y + H, R);
  x.arcTo(X, Y + H, X, Y, R);
  x.arcTo(X, Y, X + W, Y, R);
  x.closePath();
};
export const hr = (k, i) => (((Math.sin(k * 12.9898 + i * 78.233) * 43758.5453) % 1) + 1) % 1;
export const NIGHT_TOP = C(0x04061a),
  NIGHT_HOR = C(0x1b1040),
  DAY_TOP = C(0x3f86d8),
  DAY_HOR = C(0xc5e1ff),
  DUSK_TOP = C(0x5b5aa8),
  DUSK_HOR = C(0xff8a4a),
  WHITE = C(0xffffff),
  GRAY_TOP = C(0x8a96a3),
  GRAY_HOR = C(0xb9c0c8);
