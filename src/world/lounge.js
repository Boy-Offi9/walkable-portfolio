import * as THREE from 'three';

export function buildLounge(ctx) {
  const { PBR, THREE, bx, cone, cyl, dark, glow, leaf, leafAt, lf1, lf2, metalL, pbr, pbrT, pool, pot, put, room, rosette, sofa, std, tx2 } = ctx;

// ---- Dining lights and rug ----
  [-1.6, -1.0, -0.4].forEach(z => cone(2.55, 1.96, z, 0.12, 0.5, 1.18, 0xffe2b0, 0.06, 0.14));
  pool(2.55, 0.768, -1, 1.5, 0xffd9a0, 0.3, 0.55);
  {
    const r1 = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 2.5), std(0x7a6244, 1)),
      r2 = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 2.3), pbr(PBR.fabric, 4, 5, 0xc8b48c));
    [r1, r2].forEach((m, i) => {
      m.rotation.x = -Math.PI / 2;
      m.position.set(2.55, 0.007 + i * 0.002, -1);
      m.receiveShadow = true;
      room.add(m);
    });
  }

  
// ---- Sofa and coffee table ----
  const plaid = tx2(
    64,
    64,
    (x, W, H) => {
      x.fillStyle = '#c0583a';
      x.fillRect(0, 0, W, H);
      x.fillStyle = 'rgba(20,20,30,.55)';
      x.fillRect(0, 10, W, 8);
      x.fillRect(10, 0, 8, H);
      x.fillStyle = 'rgba(255,230,190,.45)';
      x.fillRect(0, 36, W, 3);
      x.fillRect(36, 0, 3, H);
    },
    [2, 2]
  );
  const throwM = new THREE.MeshStandardMaterial({ map: plaid, roughness: 1 });
  bx(0.8, 0.035, 0.62, throwM, -0.55, 0.605, 0.07, sofa).rotation.z = 0.04;
  bx(0.8, 0.3, 0.035, throwM, -0.55, 0.45, 0.5, sofa);
  bx(0.3, 0.3, 0.1, pbrT(PBR.fabric, 0.5, 0xd9a441), -0.82, 0.78, -0.08, sofa).rotation.set(-0.2, 0, -0.3);
  [
    [-0.5, 0x27407a, 0.025],
    [-0.5, 0xa8402b, 0.0],
    [-0.5, 0x2e6b5e, -0.02],
  ].forEach(([_, c, o], i) => {
    const b = bx(0.2, 0.025, 0.15, std(c, 0.6), -2.52 + o, 0.4125 + i * 0.025, 1.25, room);
    b.rotation.y = i * 0.35;
  });
  cyl(0.03, 0.025, 0.04, 10, std(0xe8e4dc, 0.6), -2.52, 0.495, 1.25, room);
  for (let k = 0; k < 5; k++)
    put(
      new THREE.SphereGeometry(0.02, 8, 6),
      leaf,
      -2.52 + Math.cos(k * 1.26) * 0.022,
      0.53 + (k % 2) * 0.01,
      1.25 + Math.sin(k * 1.26) * 0.022,
      room,
      false
    ).scale.set(1, 0.6, 1);
  cyl(0.032, 0.032, 0.06, 14, std(0xf3efe6, 0.5), -2.25, 0.43, 1.06, room);
  put(new THREE.SphereGeometry(0.009, 8, 6), glow(0xffb347, 1.2, 1.6), -2.25, 0.47, 1.06, room, false);
  pool(-2.25, 0.403, 1.06, 0.45, 0xffb347, 0.12, 0.22);

  
// ---- Curtains and sill plants ----
  cyl(0.012, 0.012, 4.2, 8, dark, 3.93, 2.68, -1, room).rotation.x = Math.PI / 2;
  [-3.1, 1.1].forEach(z => put(new THREE.SphereGeometry(0.024, 10, 8), metalL, 3.93, 2.68, z, room, false));
  const curtains = [-2.88, 0.88].map(z => {
    const g = new THREE.PlaneGeometry(0.55, 1.95, 14, 1),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 22) * 0.03);
    g.computeVertexNormals();
    const m = new THREE.Mesh(
      g,
      new THREE.MeshLambertMaterial({
        color: 0xf4efe6,
        transparent: true,
        opacity: 0.7,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    m.position.set(3.93, 1.65, z);
    m.rotation.y = -Math.PI / 2;
    room.add(m);
    return m;
  });
  [
    [-2.2, 0],
    [-1.7, 1],
    [0.1, 2],
  ].forEach(([z, kind]) => {
    const b = pot(3.88, z, 0.05, 0.06, [0xb5654a, 0xe8e4dc, 0x3c4a5a][kind], 0.945);
    if (kind === 0) {
      cyl(0.028, 0.03, 0.17, 10, lf1, 3.88, b + 0.085, z, room);
      [-1, 1].forEach(s2 => {
        cyl(0.012, 0.012, 0.06, 6, lf1, 3.88, b + 0.09, z + s2 * 0.04, room).rotation.x = s2 * 0.9;
      });
    } else if (kind === 1) rosette(3.88, b, z, 10, 0.3, lf2);
    else {
      for (let k = 0; k < 6; k++) leafAt(3.88, b, z, k * 1.3, 0.7 + (k % 2) * 0.3, 0.26, lf1);
      for (let k = 0; k < 5; k++)
        leafAt(3.86 + (k % 2) * 0.03, 0.96 - k * 0.07, z + (k - 2) * 0.02, k * 2 + 1, 2.7, 0.2, lf2);
    }
  });

  Object.assign(ctx, { curtains });
}
