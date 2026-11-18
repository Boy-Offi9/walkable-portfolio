import * as THREE from 'three';

export function buildLights(ctx) {
  const { THREE, scene } = ctx;

// ---- Lights ----
  const hemi = new THREE.HemisphereLight(0xcfe3ff, 0x5a4a3a, 0.6);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffffff, 3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, near: 1, far: 160 });
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.03;
  sun.target.position.set(2, 1, -1);
  scene.add(sun, sun.target);
  const ceil = new THREE.PointLight(0xfff0dd, 0, 14, 2);
  ceil.position.set(0, 1.7, 0);
  scene.add(ceil);
  const fill = new THREE.PointLight(0xcfe3ff, 0, 9, 2);
  fill.position.set(3.2, 1.8, -1);
  scene.add(fill);
  const rgbA = new THREE.PointLight(0xffffff, 0, 9, 2),
    rgbB = new THREE.PointLight(0xffffff, 0, 9, 2);
  rgbA.position.set(-2.2, 1.15, -3.9);
  rgbB.position.set(-2.4, 1.0, 1.2);
  const rgbC = new THREE.PointLight(0xffffff, 0, 9, 2);
  rgbC.position.set(1.4, 1.15, 3.4);
  scene.add(rgbA, rgbB, rgbC);

  Object.assign(ctx, { ceil, fill, hemi, rgbA, rgbB, rgbC, sun });
}
