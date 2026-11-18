import * as THREE from 'three';

export function buildPlants(ctx) {
  const { R, RoomEnvironment, THREE, cyl, put, room, scene, std } = ctx;

// ---- Plants ----
  const leafGeo = (() => {
    const g = new THREE.PlaneGeometry(0.2, 0.42, 4, 8),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        t = (p.getY(i) + 0.21) / 0.42,
        w = Math.sin(Math.PI * Math.pow(t, 0.75));
      p.setXYZ(i, x * (0.15 + w * 1.1), t * 0.42, t * t * 0.1 + Math.abs(x) * w * 0.9);
    }
    g.computeVertexNormals();
    return g;
  })();
  const lf1 = std(0x2f6b3a, 0.55, 0, { side: THREE.DoubleSide }),
    lf2 = std(0x469a4f, 0.5, 0, { side: THREE.DoubleSide }),
    lf3 = std(0x1f4f33, 0.6, 0, { side: THREE.DoubleSide });
  const leafAt = (x, y, z, az, tilt, s, m, p) => {
    const l = put(leafGeo, m, x, y, z, p || room, false);
    l.rotation.set(tilt, az, 0, 'YXZ');
    l.scale.set(s, s, s);
    return l;
  };
  const rosette = (x, y, z, n, s, m, p) => {
    for (let i = 0; i < n; i++)
      leafAt(x, y, z, i * 2.4, 0.75 + (i % 3) * 0.18, s * (1 - (i % 3) * 0.12), m, p);
  };
  const pot = (x, z, r, h, c, y0 = 0) => {
    const m = std(c, 0.5);
    cyl(r * 1.05, r * 0.95, 0.016, 20, m, x, y0 + 0.008, z, room);
    cyl(r, r * 0.72, h, 20, m, x, y0 + 0.016 + h / 2, z, room);
    cyl(r * 1.07, r, 0.035, 20, m, x, y0 + 0.016 + h, z, room);
    cyl(r * 0.93, r * 0.93, 0.01, 16, std(0x2a1f18, 1), x, y0 + 0.016 + h + 0.004, z, room);
    return y0 + 0.016 + h + 0.009;
  };
  try {
    const pm = new THREE.PMREMGenerator(R);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    pm.dispose();
  } catch (e) {}

  Object.assign(ctx, { leafAt, lf1, lf2, lf3, pot, rosette });
}
