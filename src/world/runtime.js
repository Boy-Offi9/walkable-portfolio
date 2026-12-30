import * as THREE from 'three';
import { C, DAY_HOR, DAY_TOP, DUSK_HOR, DUSK_TOP, GRAY_HOR, GRAY_TOP, NIGHT_HOR, NIGHT_TOP, TUNE, WHITE, cvs, hr, mix, mkTex, ss } from '../world/utils.js';

export function buildRuntime(ctx) {
    const { CEIL_N, D, DN, LEDC, PH, PW, R, RMq, THREE, beam, beams, birds, boards, book, bx, cars, ceil, ceilMat, ceilPl, chair, cityG, cloudMats, clouds, col, curtains, cvR, cyl, day, dcarBody, dcarCab, dcars, deploy, drawTerm, drone, dust, dustA, dustB, dustG, dustM, endFlip, fans, fill, floor, gantry, glareM, glowL, haloTex, halos, hemi, holoD, hot, hourH, hubPaint, hueOf, leafG, ledM, ledRug, ledRugM, leds, mergeGeometries, minH, neon, night, opts, paintReel, paintRight, penG, penRest, penTarget, plaster, pobj, rainbow, rbMat, rbMats, redo, rgb, rgbA, rgbB, rgbC, rnd, room, rotors, s, scan, scene, scr, shootStar, sky, skyU, st, std, stepRain, stopVid, sun, tR, term, towerBody, towerMat, train, trees, tv, tvTex, tx2, vac, veh, wood } = ctx;

// ---- Sun shafts ----
  const shaftTex = tx2(32, 128, (x, W, H) => {
    const g = x.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, 'rgba(255,244,214,.85)');
    g.addColorStop(1, 'rgba(255,244,214,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
    x.globalCompositeOperation = 'destination-in';
    const h = x.createLinearGradient(0, 0, W, 0);
    h.addColorStop(0, 'rgba(0,0,0,0)');
    h.addColorStop(0.5, 'rgba(0,0,0,1)');
    h.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = h;
    x.fillRect(0, 0, W, H);
  });
  const shaftM = new THREE.MeshBasicMaterial({
    map: shaftTex,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    opacity: 0,
    toneMapped: false,
    fog: false,
  });
  const shaftG = new THREE.Group();
  scene.add(shaftG);
  const shafts = [],
    shGeo = new THREE.PlaneGeometry(0.42, 6.5);
  shGeo.translate(0, -3.25, 0);
  [
    [-1.9, 1.2],
    [-1.3, 2.0],
    [-0.7, 1.4],
    [-0.1, 2.2],
    [0.35, 1.1],
    [-1.0, 0.95],
  ].forEach(([z, y]) => {
    const p = new THREE.Group();
    p.position.set(4.0, y, z);
    [0, Math.PI / 2].forEach(r => {
      const m = new THREE.Mesh(shGeo, shaftM);
      m.rotation.y = r;
      p.add(m);
    });
    shaftG.add(p);
    shafts.push(p);
  });
  const shDown = new THREE.Vector3(0, -1, 0),
    shDir = new THREE.Vector3(),
    shQ = new THREE.Quaternion();
  const detailUpdate = (t, w) => {
    const sunVis =
        Math.max(0, Math.min(1, sunDir.y * 3)) *
        Math.max(0, Math.min(1, sunDir.x * 2)) *
        (1 - s.nightK) *
        (1 - s.wxs.cloud * 0.8) *
        (1 - s.wxs.fog * 0.3),
      on = sunVis > 0.01;
    shaftG.visible = on;
    if (on) {
      shaftM.opacity = 0.13 * sunVis * (0.85 + 0.15 * Math.sin(t * 0.5 * w));
      shQ.setFromUnitVectors(shDown, shDir.copy(sunDir).negate().normalize());
      shafts.forEach(p => p.quaternion.copy(shQ));
    }
    curtains.forEach((c, i) => {
      c.rotation.z = Math.sin(t * 0.7 + i * 2) * 0.012 * w;
    });
  };

  
// ---- Time of day ----
  const matsOf = g => {
    const s = new Set();
    g.traverse(o => {
      if (o.material) [].concat(o.material).forEach(mm => s.add(mm));
    });
    return [...s];
  };
  const dayM = matsOf(day),
    nightM = matsOf(night);
  const fade = (list, grp, f) => {
    grp.visible = f > 0.01;
    list.forEach(mm => {
      if (mm.userData.o === undefined) mm.userData.o = mm.opacity;
      mm.opacity = mm.userData.o * f;
      mm.transparent = f < 0.999 || mm.userData.o < 1;
    });
  };
  const sunDir = new THREE.Vector3(),
    moonDir = new THREE.Vector3(),
    tmp = new THREE.Color();
  function setTime(h) {
    s.curH = h;
    const a = ((h - 6) / 12) * Math.PI,
      el = Math.sin(a),
      hh = h < 6 ? h + 24 : h,
      nb2 = ((hh - 18) / 12) * Math.PI,
      mel = Math.sin(nb2);
    sunDir.set(0.55 + 0.45 * Math.cos(a), el * 0.85, -0.25).normalize();
    moonDir.set(0.55 + 0.45 * Math.cos(nb2), mel * 0.85, -0.25).normalize();
    const dayF = ss(-0.12, 0.28, el),
      nightF = 1 - dayF,
      dusk = Math.exp(-Math.pow(el / 0.22, 2)),
      useSun = el >= 0,
      dir = useSun ? sunDir : moonDir;
    s.nightK = nightF;
    sun.position
      .set(dir.x, Math.max(dir.y, 0.03), dir.z)
      .normalize()
      .multiplyScalar(70)
      .add(sun.target.position);
    sun.intensity =
      (useSun ? TUNE.sun * ss(0, 0.22, el) : TUNE.moon * ss(0, 0.22, mel)) * (1 - 0.65 * s.wxs.cloud);
    sun.color.set(useSun ? 0xfff3e0 : 0x9bb8ff);
    if (useSun) sun.color.lerp(tmp.set(0xff9a55), 1 - ss(0, 0.5, el));
    skyU.top.value
      .copy(NIGHT_TOP)
      .lerp(DAY_TOP, dayF)
      .lerp(DUSK_TOP, dusk * 0.6);
    skyU.hor.value
      .copy(NIGHT_HOR)
      .lerp(DAY_HOR, dayF)
      .lerp(DUSK_HOR, dusk * 0.85);
    skyU.top.value.lerp(GRAY_TOP, s.wxs.cloud * 0.55 * dayF);
    skyU.hor.value.lerp(GRAY_HOR, s.wxs.cloud * 0.55 * dayF);
    skyU.sunDir.value.copy(sunDir);
    skyU.moonDir.value.copy(moonDir);
    skyU.night.value = nightF;
    skyU.sunVis.value = ss(-0.05, 0.1, el);
    scene.fog.color.copy(skyU.hor.value);
    hemi.color.copy(skyU.top.value).lerp(WHITE, 0.5);
    hemi.intensity = mix(TUNE.hemiNight, TUNE.hemiDay, dayF);
    if ('environmentIntensity' in scene) scene.environmentIntensity = mix(TUNE.envNight, TUNE.envDay, dayF);
    ceil.intensity = TUNE.ceiling * (dayF * 0.9 + 0.12);
    ceilMat.emissiveIntensity = 0.3 * dayF + 0.04;
    fill.intensity = TUNE.fill * (dayF * 0.9 + nightF * 0.35);
    fill.color.set(0xcfe3ff).lerp(tmp.set(0x9a6bff), nightF);
    R.toneMappingExposure = mix(0.85, 1.05, dayF);
    towerMat.emissiveIntensity = 0.15 + 0.85 * nightF;
    const vis = ss(-0.12, 0.2, el);
    fade(dayM, day, vis);
    fade(nightM, night, 1 - vis);
    const hk = Math.floor(h * 6);
    if (hk !== s.hubK) {
      s.hubK = hk;
      hubPaint();
    }
    hourH.rotation.z = -((h % 12) / 12) * 6.2832;
    minH.rotation.z = -(((h * 60) % 60) / 60) * 6.2832;
  }
  
// ---- Weather ----
  const RN = 450,
    rpos = new Float32Array(RN * 6),
    rb = [];
  for (let i = 0; i < RN; i++) rb.push([4.5 + rnd() * 22, rnd() * 16, -15 + rnd() * 30]);
  const rg = new THREE.BufferGeometry();
  rg.setAttribute('position', new THREE.BufferAttribute(rpos, 3));
  const rain = new THREE.LineSegments(
    rg,
    new THREE.LineBasicMaterial({ color: 0xaec8ff, transparent: true, opacity: 0.45 })
  );
  rain.visible = false;
  rain.frustumCulled = false;
  scene.add(rain);
  const dc = cvs(256, 256),
    dx = dc.getContext('2d');
  for (let i = 0; i < 70; i++) {
    const dxp = rnd() * 256,
      dyp = rnd() * 256,
      r = 2 + rnd() * 5,
      g = dx.createRadialGradient(dxp - r * 0.3, dyp - r * 0.3, 0, dxp, dyp, r);
    g.addColorStop(0, 'rgba(255,255,255,.9)');
    g.addColorStop(1, 'rgba(180,210,255,.15)');
    dx.fillStyle = g;
    dx.beginPath();
    dx.arc(dxp, dyp, r, 0, 6.283);
    dx.fill();
    if (rnd() < 0.25) {
      dx.strokeStyle = 'rgba(200,225,255,.25)';
      dx.lineWidth = 1.5;
      dx.beginPath();
      dx.moveTo(dxp, dyp);
      dx.lineTo(dxp + rnd() * 2 - 1, dyp - r * 6);
      dx.stroke();
    }
  }
  const dropT = mkTex(dc, [2, 1]),
    dropM = new THREE.MeshBasicMaterial({ map: dropT, transparent: true, opacity: 0, depthWrite: false }),
    dropP = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.6), dropM);
  dropP.position.set(4.03, 1.7, -1);
  dropP.rotation.y = Math.PI / 2;
  dropP.visible = false;
  room.add(dropP);
  function setWeather(w) {
    s.wxs = { cloud: w.cloud, rain: w.rain, fog: w.fog };
    s.wxText = w.text || '';
    cloudMats.forEach(m => {
      m.userData.o = 0.3 + 0.65 * s.wxs.cloud;
    });
    clouds.forEach(c => c.scale.setScalar(0.8 + 0.7 * s.wxs.cloud));
    scene.fog.density = 0.007 + s.wxs.fog * 0.02;
    rain.visible = dropP.visible = s.wxs.rain > 0;
    dropM.opacity = 0.75 * Math.min(1, s.wxs.rain);
    hubPaint();
    setTime(s.curH);
    if (s.tvMode === 'home') tvTex.userData.go();
  }
  if (document.fonts) document.fonts.ready.then(() => redo.forEach(f => f()));

  
  const TW_N = C(0x0d0f13);
  
// ---- Wind turbines and landmark tower ----
  const turbines = [],
    twM = std(0xf1f3f5, 0.5),
    blinkers = [];
  [
    [78, -34, 1],
    [92, -12, 0.85],
    [84, 16, 1.1],
    [104, 36, 0.8],
    [98, -52, 0.9],
  ].forEach(([x, z, sc], i) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.scale.setScalar(sc);
    day.add(g);
    cyl(0.5, 0.9, 30, 10, twM, 0, 15, 0, g);
    bx(1.6, 1.4, 3, twM, 0, 30.4, 0.3, g);
    const rot = new THREE.Group();
    rot.position.set(-1.4, 30.4, 0.3);
    g.add(rot);
    cyl(0.6, 0.6, 1, 10, twM, 0, 0, 0, rot).rotation.z = Math.PI / 2;
    for (let b = 0; b < 3; b++) {
      const bl = new THREE.Group();
      bl.rotation.x = b * 2.094;
      rot.add(bl);
      bx(0.25, 13, 0.7, twM, 0, 6.8, 0, bl, false);
    }
    rot.userData.v = 0.7 + i * 0.12;
    turbines.push(rot);
  });
  {
    const T = new THREE.Group();
    T.position.set(74, 0, -18);
    night.add(T);
    const tm = std(0x10151d, 0.4, 0.8);
    cyl(3.2, 5.4, 18, 12, tm, 0, 9, 0, T);
    cyl(1.6, 3.2, 30, 12, tm, 0, 33, 0, T);
    cyl(0.5, 1.6, 24, 8, tm, 0, 60, 0, T);
    cyl(0.12, 0.3, 14, 6, tm, 0, 79, 0, T);
    [10, 26, 42, 54].forEach((y, i) => {
      const r = 4.8 - i * 0.95;
      cyl(r, r, 0.8, 24, i % 2 ? rbMat() : neon, 0, y, 0, T);
    });
    for (let k = 0; k < 24; k++)
      bx(
        0.35,
        14 + hr(k, 3) * 10,
        0.35,
        neon,
        Math.cos(k * 0.26) * 3.9,
        14,
        Math.sin(k * 0.26) * 3.9,
        T,
        false
      );
    [
      [0, 86],
      [0, 52],
    ].forEach(([_, y]) => {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: haloTex,
          color: 0xff2a2a,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          fog: false,
        })
      );
      sp.position.set(0, y, 0);
      sp.scale.set(14, 14, 1);
      T.add(sp);
      blinkers.push(sp);
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(0.5, 8, 6),
        new THREE.MeshBasicMaterial({ color: 0xff4040, toneMapped: false })
      );
      m.position.set(0, y, 0);
      T.add(m);
    });
    [
      [-2.6, 0],
      [2.6, 0],
      [0, 2.6],
      [0, -2.6],
    ].forEach(([a, b]) => {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: haloTex,
          color: 0xff2a2a,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          fog: false,
        })
      );
      sp.position.set(a, 40, b);
      sp.scale.set(5, 5, 1);
      T.add(sp);
      blinkers.push(sp);
    });
  }

    let starT = 6 + Math.random() * 8,
    starLife = 0;
  const starMat = shootStar.material;

  function update(t, dt, RM, cam, beat = 0) {
    s.partyT = Math.max(0, s.partyT - dt);
    const w = RM ? 0 : 1,
      bt = beat + (s.partyT > 0 ? 0.6 * (0.5 + 0.5 * Math.sin(t * 14)) : 0),
      k = (0.12 + 0.88 * s.nightK) * (1 + bt * 0.7),
      h0 = RM ? 0.55 : (t * 0.07) % 1;
    sky.position.copy(cam.position);
    rgb.forEach(({ m, off }) => m.color.setHSL(hueOf(h0, off), 1, 0.5).multiplyScalar(k * 1.2));
    rbMats.forEach(m => m.color.setScalar(k));
    rainbow.offset.x = (t * 0.15 * w) % 1;
    rgbA.color.setHSL(hueOf(h0, 0), 1, 0.5);
    rgbB.color.setHSL(hueOf(h0, 0.5), 1, 0.5);
    rgbC.color.setHSL(hueOf(h0, 0.25), 1, 0.5);
    rgbA.intensity = rgbB.intensity = rgbC.intensity = TUNE.rgb * (0.04 + 0.96 * s.nightK) * (1 + bt * 0.6);
    glareM.color.setHSL(h0, 1, 0.6).lerp(WHITE, 1 - s.nightK);
    glareM.opacity = 0.12 + 0.3 * (1 - s.nightK);
    fans.forEach(f => {
      f.rotation.z += dt * 5 * w;
    });

    const dn = ss(0.3, 0.7, s.nightK);
    deploy.forEach(d => {
      const f = d.n ? dn : 1 - dn;
      d.g.visible = f > 0.01;
      d.g.scale.setScalar(Math.max(f, 0.001));
    });
    glowL.forEach(({ m, c, lo, hi }) => {
      m.color.copy(c).multiplyScalar(lo + (hi - lo) * s.nightK);
    });
    halos.forEach(hh => {
      hh.sp.visible = s.nightK > 0.03;
      if (hh.sp.visible) {
        hh.m.color.setHSL(hueOf(h0, hh.off), 1, 0.6);
        hh.m.opacity = hh.max * s.nightK * (1 + bt * 0.3);
      }
    });
    ledRug.visible = s.nightK > 0.03;
    ledRugM.opacity = 0.95 * s.nightK;
    dust.visible = s.nightK > 0.05;
    if (dust.visible) {
      dustM.opacity = 0.5 * s.nightK;
      for (let i = 0; i < DN; i++) {
        const p = i * 3,
          ph = i * 1.7;
        dustA[p] = dustB[p] + Math.sin(t * 0.15 * w + ph) * 0.25;
        dustA[p + 1] = dustB[p + 1] + Math.sin(t * 0.2 * w + ph * 1.3) * 0.18;
        dustA[p + 2] = dustB[p + 2] + Math.cos(t * 0.12 * w + ph) * 0.25;
      }
      dustG.attributes.position.needsUpdate = true;
    }
    towerBody.color.setHex(0xd7dce2).lerp(TW_N, s.nightK);
    ceilPl.color.setHex(0xf0ece4).lerp(CEIL_N, s.nightK * 0.92);
    ledM.color.setScalar(0.5 + 0.9 * s.nightK);
    if (dn > 0.02) {
      holoD.rotation.y = t * 0.8 * w;
      holoD.rotation.x = Math.sin(t * 0.5) * 0.2 * w;
      cityG.rotation.y = t * 0.3 * w;
      scan.position.y = -0.18 + ((t * 0.25) % 1) * 0.4;
      beam.position.y = 0.05;
      drone.position.set(
        1.2 + 2.4 * Math.cos(t * 0.25),
        2.45 + Math.sin(t * 1.3) * 0.05,
        -0.8 + 2.2 * Math.sin(t * 0.5)
      );
      drone.rotation.y = t * 0.25;
      rotors.forEach(r => {
        r.rotation.y += dt * 40 * w;
      });
      s.scrT += dt;
      if (
        s.scrT > (opts.lowRes ? 0.14 : 0.07) &&
        dn > 0.5 &&
        Math.hypot(cam.position.x + 2.2, cam.position.z + 4.5) < 10.5
      ) {
        s.scrT = 0;
        s.scrF ^= 1;
        scr.forEach((sc, i) => {
          if ((i & 1) === s.scrF) sc.paint(t);
        });
      }
    }
    s.ledT += dt;
    if (s.ledT > 0.25 && s.nightK > 0.2) {
      s.ledT = 0;
      for (let i = 0; i < 32; i++)
        if (rnd() < 0.3) leds.setColorAt(i, col.setHex(LEDC[Math.floor(rnd() * 4)]));
      leds.instanceColor.needsUpdate = true;
    }
    vac.position.set(0.9 + 1.0 * Math.sin(0.13 * t), 0, -2 + 1.3 * Math.sin(0.21 * t + 0.5));
    vac.rotation.y = Math.atan2(1.0 * 0.13 * Math.cos(0.13 * t), 1.3 * 0.21 * Math.cos(0.21 * t + 0.5)) * w;
    {
      const hgt = 0.02 + 0.1 * ((t * 0.04) % 1);
      pobj.scale.y = hgt;
      pobj.position.y = 0.827 + hgt / 2;
      hot.position.set(
        1.65 + Math.sin(t * 3) * 0.08 * w,
        0.827 + hgt + 0.03,
        -4.58 + Math.cos(t * 2.3) * 0.06 * w
      );
      gantry.position.set(1.65, 0.827 + hgt + 0.07, hot.position.z);
    }
    if (rain.visible) {
      for (let i = 0; i < RN; i++) {
        const d = rb[i];
        if (!RMq) d[1] -= dt * 16;
        if (d[1] < 0) d[1] += 16;
        const o = i * 6;
        rpos[o] = d[0];
        rpos[o + 1] = d[1];
        rpos[o + 2] = d[2];
        rpos[o + 3] = d[0] - 0.04;
        rpos[o + 4] = d[1] + 0.55;
        rpos[o + 5] = d[2];
      }
      rg.attributes.position.needsUpdate = true;
      dropT.offset.y = (dropT.offset.y - dt * 0.01 * w) % 1;
    }
    if (s.tvMode === 'reel') {
      s.tvAcc += dt;
      const tvNear = Math.hypot(cam.position.x + 3.9, cam.position.z - 1.2) < 9;
      if (!tvNear) stopVid();
      else if (s.tvAcc > (s.reelVid ? 0.04 : 0.1)) {
        s.tvAcc = 0;
        // a paint error here must never take down the whole frame loop
        try {
          paintReel(t);
        } catch (e) {
          console.warn('reel paint failed', e);
        }
      }
    }
    if (s.writeT >= 0) {
      s.writeT += dt / 2.6;
      const pr = Math.min(1, s.writeT);
      let tip = null;
      try {
        tip = paintRight(cvR, s.page, pr);
      } catch (e) {
        console.warn('notebook paint failed', e);
        s.writeT = -1;
      }
      tR.needsUpdate = true;
      if (tip) {
        penTarget.x = 0.005 + (tip.x / PW) * 0.29;
        penTarget.z = -0.2 + (tip.y / PH) * 0.4;
      }
      if (pr >= 1) s.writeT = -1;
    }
    s.penK += ((s.writeT >= 0 ? 1 : 0) - s.penK) * (1 - Math.exp(-dt * 6));
    penG.position.set(
      mix(penRest.x, penTarget.x + Math.sin(t * 25) * 0.002, s.penK),
      mix(penRest.y, 0.0335, s.penK),
      mix(penRest.z, penTarget.z, s.penK)
    );
    penG.rotation.set(mix(1.55, 0.45, s.penK), mix(0.2, 0, s.penK), mix(0, -0.85, s.penK));
    if (day.visible) {
      birds.forEach((b, i) => {
        const u = b.userData;
        u.a += dt * 0.25 * w;
        b.position.set(28 + Math.cos(u.a) * u.r, u.y + Math.sin(u.a * 3 + i) * 0.6, -4 + Math.sin(u.a) * u.r);
        b.rotation.y = -u.a;
        const fl = Math.sin(t * 9 + i * 2) * 0.6 * w;
        u.wl.rotation.z = fl;
        u.wr.rotation.z = -fl;
        u.wl.position.y = Math.sin(fl) * 0.2;
        u.wr.position.y = Math.sin(fl) * 0.2;
      });
      dcars.forEach((c, i) => {
        c.z += c.v * dt * w;
        if (c.z > 90) c.z = -90;
        if (c.z < -90) c.z = 90;
        D.position.set(c.x, 0.4, c.z);
        D.scale.set(1.8, 0.6, 4.2);
        D.rotation.set(0, 0, 0);
        D.updateMatrix();
        dcarBody.setMatrixAt(i, D.matrix);
        D.position.set(c.x, 0.95, c.z - 0.2 * Math.sign(c.v));
        D.scale.set(1.6, 0.5, 2.2);
        D.updateMatrix();
        dcarCab.setMatrixAt(i, D.matrix);
      });
      dcarBody.instanceMatrix.needsUpdate = dcarCab.instanceMatrix.needsUpdate = true;
      turbines.forEach(r => {
        r.rotation.x += dt * r.userData.v * w;
      });
    }
    detailUpdate(t, w);
    trees.forEach((tr, i) => {
      tr.rotation.z = Math.sin(t * 0.8 + i) * 0.015 * w;
    });
    clouds.forEach(c => {
      c.position.z += dt * 0.8 * w;
      if (c.position.z > 150) c.position.z = -150;
    });
    s.rainT += dt;
    if (s.rainT > 0.1 && Math.hypot(cam.position.x + 2.2, cam.position.z + 4) < 9) {
      s.rainT = 0;
      const co = Math.floor(t * 2) % 2 === 0;
      if (co !== s.cursorOn) {
        s.cursorOn = co;
        drawTerm();
      }
      stepRain();
    }
    if (s.flipT >= 0) {
      s.flipT += dt / 0.6;
      const p = Math.min(1, s.flipT),
        e = p * p * (3 - 2 * p);
      leafG.rotation.z = s.flipDir > 0 ? e * Math.PI : (1 - e) * Math.PI;
      leafG.position.y = 0.0305 + Math.sin(p * Math.PI) * 0.03;
      if (p >= 1) {
        leafG.position.y = 0.0305;
        endFlip();
      }
    }
    if (night.visible) {
      starT -= dt * w;
      if (starT <= 0 && starLife <= 0) {
        starLife = 1;
        shootStar.position.set(60 + rnd() * 120, 34 + rnd() * 26, -140 - rnd() * 60);
        shootStar.rotation.set(0, 0, -0.62);
        shootStar.visible = true;
      }
      if (starLife > 0) {
        starLife -= dt * 1.7;
        const k = Math.max(0, starLife);
        shootStar.position.x -= dt * 90;
        shootStar.position.y -= dt * 56;
        starMat.opacity = Math.sin(k * Math.PI) * 0.9;
        if (k <= 0) {
          starLife = 0;
          shootStar.visible = false;
          starT = 5 + rnd() * 10;
        }
      }
      cars.forEach((c, i) => {
        c.p += c.v * dt * w;
        if (c.ax) {
          if (c.p > 100) c.p = 8;
          D.position.set(c.p, c.y, c.lane);
          D.scale.set(1.2, 0.2, 0.45);
        } else {
          if (c.p > 70) c.p = -70;
          D.position.set(c.lane, c.y, c.p);
          D.scale.set(0.45, 0.2, 1.2);
        }
        D.rotation.set(0, 0, 0);
        D.updateMatrix();
        veh.setMatrixAt(i, D.matrix);
      });
      blinkers.forEach((sp, i) => {
        sp.material.opacity =
          i < 2 ? (Math.sin(t * 2.4) > 0.55 ? 1 : 0.05) : Math.sin(t * 2.4 + 1.6) > 0.7 ? 0.8 : 0.05;
      });
      train.position.x += dt * 14 * w;
      if (train.position.x > 140) train.position.x = -30;
      veh.instanceMatrix.needsUpdate = true;
      boards.forEach((b, i) => {
        b.position.y += Math.sin(t * 1.2 + i) * 0.004 * w;
      });
      beams.forEach((b, i) => {
        b.rotation.y = t * 0.4 * (i ? -1 : 1) * w;
      });
    }
  }

  Object.assign(ctx, {
    RN, TW_N, detailUpdate, dropT, rain, rb, rg, rpos, setTime, setWeather, sunDir, update,
  });
}
