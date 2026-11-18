// World builder: composes the modular scene sections and exposes the runtime API.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { makeCtx } from './world/context.js';
import { buildRgb } from './world/rgb.js';
import { buildLights } from './world/lights.js';
import { buildSky } from './world/sky.js';
import { buildRoom } from './world/room.js';
import { buildPlants } from './world/plants.js';
import { buildStations } from './world/stations.js';
import { buildTv } from './world/stations/tv.js';
import { buildTablet } from './world/stations/tablet.js';
import { buildTerminal } from './world/stations/terminal.js';
import { buildLiving } from './world/living.js';
import { buildNotebook } from './world/stations/notebook.js';
import { buildDesk } from './world/desk.js';
import { buildDecor } from './world/decor.js';
import { buildDeskClutter } from './world/clutter.js';
import { buildLounge } from './world/lounge.js';
import { buildCity } from './world/city.js';
import { buildRuntime } from './world/runtime.js';

export function buildWorld(R, site, opts = {}) {
  const ctx = makeCtx(R, site, opts);
  const s = ctx.s;
  // Order matters: later modules read meshes, materials and textures the earlier ones register.
  buildRgb(ctx);
  buildLights(ctx);
  buildSky(ctx);
  buildRoom(ctx);
  buildPlants(ctx);
  buildStations(ctx);
  buildTv(ctx);
  buildTablet(ctx);
  buildTerminal(ctx);
  buildLiving(ctx);
  buildNotebook(ctx);
  buildDesk(ctx);
  buildDecor(ctx);
  buildDeskClutter(ctx);
  buildLounge(ctx);
  buildCity(ctx);
  buildRuntime(ctx);

  const {
    scene, room, sun, rgbC, update, setTime, setWeather, book, term, tv, st,
    floor, plaster, wood, chair, stopVid,
  } = ctx;

  const OB = [
    [-3.5, -0.5, -5, -3.95],
    [-4, -3.4, 0.2, 2.2],
    [-1.75, -0.65, 0.15, 2.25],
    [-2.75, -2.05, 0.8, 1.6],
    [2.05, 3.05, -1.9, -0.1],
    [1.4, 2.0, -1.0, -0.5],
    [2.3, 2.8, 0, 0.55],
    [-4, -3.35, 2.5, 4.3],
    [3.2, 4, 3.9, 4.7],
    [0.7, 3.2, 4.0, 5],
    [-0.15, 0.7, 4.2, 5],
    [-0.15, 0.65, -5, -4.3],
    [0.95, 2.3, -5, -4.2],
    [3.1, 4, -4.7, -3.9],
    [0.45, 1.35, 1.55, 2.45],
    [2.7, 3.8, 1.3, 3.1],
    [-2.62, -1.78, -4.08, -3.22],
    [1.1, 2.8, 3.77, 4.13],
    [3.35, 3.75, 0.75, 1.15],
    [-3.95, -3.45, -2.6, -2.1],
  ];
  const blocked = (x, z) =>
    x < -3.7 || x > 3.6 || z < -4.7 || z > 4.6 || OB.some(([a, b, c, d]) => x > a && x < b && z > c && z < d);
  const unstick = (x, z) => {
    for (let it = 0; it < 6 && blocked(x, z); it++) {
      let best = null;
      for (const [a, b, c, d] of OB)
        if (x > a && x < b && z > c && z < d) {
          const o = [
            [x - a, -1, 0],
            [b - x, 1, 0],
            [z - c, 0, -1],
            [d - z, 0, 1],
          ].sort((p, q) => p[0] - q[0])[0];
          if (!best || o[0] < best[0]) best = o;
        }
      if (best) {
        x += best[1] * (best[0] + 0.06);
        z += best[2] * (best[0] + 0.06);
      }
      x = Math.min(3.6, Math.max(-3.7, x));
      z = Math.min(4.6, Math.max(-4.7, z));
    }
    return { x, z };
  };

  function setQuality(q) {
    const low = q === 'low',
      hi = q === 'high';
    R.shadowMap.enabled = !low;
    sun.castShadow = !low;
    R.shadowMap.autoUpdate = hi;
    R.shadowMap.needsUpdate = true;
    rgbC.visible = !low;
    R.setPixelRatio(Math.min(devicePixelRatio, low ? 1 : hi ? 1.75 : 1.5));
    R.setSize(innerWidth, innerHeight);
    scene.traverse(o => {
      if (o.material)
        [].concat(o.material).forEach(mm => {
          mm.needsUpdate = true;
        });
    });
  }

  function mergeStatic() {
    scene.updateMatrixWorld(true);
    const buckets = new Map(),
      list = [];
    room.traverse(o => {
      if (o.isMesh && !o.isInstancedMesh && o.userData.m === 1 && !Array.isArray(o.material)) list.push(o);
    });
    list.forEach(o => {
      const k = o.material.uuid + (o.castShadow ? 'c' : 'n');
      let b = buckets.get(k);
      if (!b) buckets.set(k, (b = { mat: o.material, cast: o.castShadow, geos: [], src: [] }));
      const g = o.geometry.clone();
      g.applyMatrix4(o.matrixWorld);
      b.geos.push(g);
      b.src.push(o);
    });
    buckets.forEach(b => {
      let mg = null;
      if (b.geos.length > 1) {
        try {
          mg = mergeGeometries(b.geos, false);
        } catch (e) {
          mg = null;
        }
      }
      b.geos.forEach(g => g.dispose());
      if (!mg) return;
      const m = new THREE.Mesh(mg, b.mat);
      m.castShadow = b.cast;
      m.receiveShadow = true;
      m.matrixAutoUpdate = false;
      m.updateMatrix();
      room.add(m);
      b.src.forEach(o => o.parent.remove(o));
    });
  }
  if (!opts.noMerge) mergeStatic();

  return {
    scene,
    st,
    update,
    setTime,
    blocked,
    unstick,
    setQuality,
    room,
    book,
    term,
    tv,
    setWeather,
    night: () => s.nightK,
    obstacles: OB,
    mats: { floor: floor.material, walls: plaster, desk: wood },
    parts: { chair },
    setVideo(on) {
      s.allowVideo = on;
      if (!on) stopVid();
    },
    start: { x: 0.5, z: 3.6 },
    view: { x: 3.3, z: -1, look: [10, 1.1, -1.2] },
  };
}
