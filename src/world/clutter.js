import * as THREE from 'three';

export function buildDeskClutter(ctx) {
  const { bx, cyl, dark, glow, grp, metalL, put, room, std, walnut, white } = ctx;

// ---- Desk clutter ----
  const cup = grp(-3.3, 0.765, -4.78);
  cyl(0.04, 0.035, 0.1, 14, std(0x3c4a5a, 0.5, 0.2), 0, 0.05, 0, cup);
  [
    [0.01, 0.17, 0xd6342c, 0.15],
    [-0.015, 0.15, 0x1d5fd1, -0.1],
    [0.0, 0.16, 0xffd23d, 0.02],
  ].forEach(([o, h, c, r]) => {
    const p = cyl(0.005, 0.005, h, 6, std(c, 0.5), o, 0.09, 0.005 * (r > 0 ? 1 : -1), cup);
    p.rotation.z = r;
  });
  const duck = grp(-0.74, 0.492, -4.55, -0.5);
  put(new THREE.SphereGeometry(0.03, 12, 10), std(0xffd23d, 0.4), 0, 0.03, 0, duck).scale.set(1.15, 0.9, 1);
  put(new THREE.SphereGeometry(0.02, 10, 8), std(0xffd23d, 0.4), 0, 0.068, 0.018, duck);
  bx(0.02, 0.008, 0.016, std(0xff8a1f, 0.5), 0, 0.064, 0.04, duck);
  put(new THREE.SphereGeometry(0.004, 6, 5), dark, 0.011, 0.074, 0.03, duck, false);
  put(new THREE.SphereGeometry(0.004, 6, 5), dark, -0.011, 0.074, 0.03, duck, false);
  bx(0.07, 0.022, 0.07, std(0xffe66b, 0.8), -3.0, 0.776, -4.3, room).rotation.y = 0.3;
  bx(0.07, 0.003, 0.07, std(0xff9bdc, 0.8), -2.96, 0.7685, -4.24, room, false).rotation.y = -0.2;
  bx(0.4, 0.55, 0.6, walnut, -3.1, 0.275, -4.55, room);
  [0.1, 0.38].forEach(y => {
    bx(0.36, 0.22, 0.012, std(0x8a6a52, 0.6), -3.1, y, -4.25, room);
    bx(0.12, 0.012, 0.02, metalL, -3.1, y + 0.06, -4.245, room);
  });
  cyl(0.006, 0.006, 1.46, 6, std(0x0c0e11, 0.8), -1.47, 0.012, -4.9, room).rotation.z = Math.PI / 2;
  cyl(0.006, 0.006, 0.73, 6, std(0x0c0e11, 0.8), -2.2, 0.38, -4.93, room);
  cyl(0.006, 0.006, 0.73, 6, std(0xc9ced4, 0.8), -2.12, 0.38, -4.93, room);
  bx(0.3, 0.03, 0.06, white, -1.6, 0.02, -4.88, room);
  [-0.1, -0.03, 0.04, 0.1].forEach(o => bx(0.025, 0.006, 0.02, dark, -1.6 + o, 0.037, -4.88, room, false));
  bx(0.012, 0.006, 0.012, glow(0xff3030, 0.8, 1.2), -1.72, 0.037, -4.86, room, false);
  [-3.17, -1.23].forEach(x => {
    bx(0.12, 0.22, 0.14, std(0x1a1e24, 0.5, 0.3), x, 0.875, -4.8, room);
    cyl(0.04, 0.04, 0.004, 16, dark, x, 0.88, -4.725, room).rotation.x = Math.PI / 2;
    cyl(0.014, 0.014, 0.004, 12, dark, x, 0.95, -4.725, room).rotation.x = Math.PI / 2;
  });
}
