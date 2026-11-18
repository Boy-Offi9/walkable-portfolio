// Builds the shared context passed to every world module.
import * as THREE from 'three';
import { makePBR, pbr, pbrT } from '../materials.js';
import { loadImage } from '../media.js';
import { makeScreen } from '../screens.js';
import { TUNE } from './utils.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export function makeCtx(R, site, opts = {}) {
  const [cr, cg, cb] = site.accentColor.trim().split(/\s+/).map(Number),
    A = `${cr},${cg},${cb}`,
    accent = new THREE.Color().setRGB(cr / 255, cg / 255, cb / 255, THREE.SRGBColorSpace);
  const dk = `rgb(${(cr * 0.45) | 0},${(cg * 0.45) | 0},${(cb * 0.45) | 0})`;
  const PBR = makePBR({ lowRes: opts.lowRes, aniso: Math.min(8, R.capabilities.getMaxAnisotropy()) }),
    RMq = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const THEMES = {
    cyber: {
      hue: (h, o) => 0.5 + 0.38 * (0.5 + 0.5 * Math.sin((h + o) * 6.283)),
      rain: '#19e3ff',
      head: '#e6ffff',
      txt: '#4be8ff',
    },
    rgb: { hue: (h, o) => (h + o) % 1, rain: '#1fe07a', head: '#d6ffe6', txt: '#28ff8c' },
    matrix: { hue: () => 0.37, rain: '#1fe07a', head: '#d6ffe6', txt: '#28ff8c' },
    vapor: {
      hue: (h, o) => 0.82 - 0.32 * (0.5 + 0.5 * Math.sin((h + o) * 6.283)),
      rain: '#ff71ce',
      head: '#ffffff',
      txt: '#ff9bdc',
    },
    amber: { hue: () => 0.09, rain: '#ffb000', head: '#ffe2a0', txt: '#ffb000' },
    gold: { hue: () => 0.13, rain: '#ffd700', head: '#fff6c0', txt: '#ffd700' },
  };
  const hueOf = (h, o) => THEMES[theme].hue(h, o);
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x9ab8d8, 0.007);
  let seed = 11;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const std = (c, ro = 0.8, me = 0, o) =>
    new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: ro, metalness: me }, o));
  const BOX = new THREE.BoxGeometry(1, 1, 1),
    D = new THREE.Object3D(),
    redo = [];
  const put = (geo, mat, x, y, z, p, cast = true) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = cast;
    m.receiveShadow = true;
    if (p && p.userData.merge) m.userData.m = 1;
    (p || scene).add(m);
    return m;
  };
  const geoCache = new Map(),
    tiledGeo = (w, h, d, t) => {
      const key = [w, h, d, t].join(',');
      let g = geoCache.get(key);
      if (g) return g;
      g = BOX.clone();
      const uv = g.attributes.uv,
        dims = [
          [d, h],
          [d, h],
          [w, d],
          [w, d],
          [w, h],
          [w, h],
        ];
      for (let f = 0; f < 6; f++)
        for (let i = 0; i < 4; i++) {
          const k = f * 4 + i;
          uv.setXY(k, (uv.getX(k) * dims[f][0]) / t, (uv.getY(k) * dims[f][1]) / t);
        }
      geoCache.set(key, g);
      return g;
    };
  const bx = (w, h, d, mat, x, y, z, p, cast) => {
    const m = put(mat.userData.tile ? tiledGeo(w, h, d, mat.userData.tile) : BOX, mat, x, y, z, p, cast);
    m.scale.set(w, h, d);
    return m;
  };
  const cyl = (r1, r2, h, seg, mat, x, y, z, p) =>
    put(new THREE.CylinderGeometry(r1, r2, h, seg), mat, x, y, z, p);
  const neon = new THREE.MeshBasicMaterial({ color: accent });
  const theme = 'cyber';
  const s = {
    nightK: 0,
    theme: 'cyber',
    wxText: '',
    partyT: 0,
    tvMode: 'home',
    tvAcc: 0,
    curH: 10.5,
    wxs: { cloud: 0.15, rain: 0, fog: 0 },
    cursorOn: true,
    page: 0,
    flipT: -1,
    flipDir: 1,
    writeT: -1,
    penK: 0,
    allowVideo: true,
    reelVid: null,
    hubK: -1,
    rainT: 0,
    scrT: 0,
    scrF: 0,
    ledT: 0,
  };
  return {
    THREE, R, site, opts, PBR, THEMES, A, accent, dk, RMq, hueOf, scene, rnd, std, BOX, D, redo,
    put, tiledGeo, geoCache, bx, cyl, neon, pbr, pbrT, makeScreen, loadImage, s, TUNE, mergeGeometries, cr, cg, cb,
  };
}
