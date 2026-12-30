import * as THREE from 'three';
import { cvs, hr, mkTex, rr } from '../../world/utils.js';

export function buildNotebook(ctx) {
  const {
    A,
    NP,
    PBR,
    RMq,
    THREE,
    accent,
    bx,
    cyl,
    dk,
    loadImage,
    metal,
    neon,
    pbrT,
    projects,
    redo,
    remote,
    room,
    site,
    std,
    tvG,
    tvTex,
  } = ctx;
  const sv = ctx.s;

  // ---- Notebook ----
  const PW = 512,
    PH = 704,
    imgs = [],
    posterPaint = [],
    hostOf = u => {
      try {
        return new URL(u).host;
      } catch (e) {
        return u;
      }
    };
  const ell = (x, cx, cy, rx, ry, s) => {
    x.beginPath();
    for (let a = 0; a <= 6.4; a += 0.2) {
      const r = 1 + Math.sin(a * 3 + s) * 0.025;
      x[a ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r);
    }
    x.closePath();
  };
  const wob = (x, x1, y1, x2, y2, s) => {
    x.beginPath();
    x.moveTo(x1, y1);
    x.quadraticCurveTo((x1 + x2) / 2 + Math.sin(s) * 14, (y1 + y2) / 2 + Math.cos(s) * 14, x2, y2);
    x.stroke();
  };
  const lineWrap = (x, t, mw) => {
    const out = [];
    let line = '';
    for (const w of String(t || '').split(' ')) {
      const tt = line ? line + ' ' + w : w;
      if (x.measureText(tt).width > mw && line) {
        out.push(line);
        line = w;
      } else line = tt;
    }
    out.push(line);
    return out;
  };

  function paintRight(cv, k, prog = 1) {
    const x = cv.getContext('2d'),
      p = projects[k];
    x.fillStyle = '#f6f0e1';
    x.fillRect(0, 0, PW, PH);
    x.strokeStyle = 'rgba(90,140,200,.35)';
    x.lineWidth = 1.5;
    for (let y = 170; y < PH - 30; y += 40) {
      x.beginPath();
      x.moveTo(0, y);
      x.lineTo(PW, y);
      x.stroke();
    }
    x.strokeStyle = 'rgba(220,70,70,.45)';
    x.beginPath();
    x.moveTo(64, 0);
    x.lineTo(64, PH);
    x.stroke();
    x.font = '500 31px Caveat,cursive';
    const dl = lineWrap(x, p.description, PW - 120).slice(0, 5),
      im = imgs[k];
    const items = [
      {
        y: 100,
        w: 380,
        f: () => {
          x.fillStyle = '#1d2f52';
          x.font = '700 62px Caveat,cursive';
          x.fillText(`${k + 1}. ${p.title}`, 84, 100, PW - 110);
        },
      },
      {
        y: 118,
        w: 380,
        f: () => {
          x.strokeStyle = dk;
          x.lineWidth = 3;
          x.beginPath();
          x.moveTo(84, 118);
          for (let i = 0; i < 14; i++) x.lineTo(84 + i * 28, 118 + (i % 2 ? 5 : -3));
          x.stroke();
        },
      },
      {
        y: 158,
        w: 340,
        f: () => {
          x.fillStyle = dk;
          x.font = '600 34px Caveat,cursive';
          x.fillText(`${p.role}  /  ${p.year}`, 84, 158, PW - 110);
        },
      },
      ...dl.map((l, i) => ({
        y: 210 + i * 40,
        w: 380,
        f: () => {
          x.fillStyle = '#2a2f3a';
          x.font = '500 31px Caveat,cursive';
          x.fillText(l, 84, 210 + i * 40, PW - 110);
        },
      })),
      {
        y: 420,
        w: 380,
        f: () => {
          let tx = 84,
            ty = 420;
          (p.tags || []).slice(0, 5).forEach((t, i) => {
            x.font = '600 28px Caveat,cursive';
            const w = x.measureText(t).width + 24;
            if (tx + w > PW - 30) {
              tx = 84;
              ty += 48;
            }
            x.save();
            x.translate(tx, ty);
            x.rotate((((i * 7) % 5) - 2) * 0.012);
            x.strokeStyle = dk;
            x.lineWidth = 2.5;
            rr(x, 0, -28, w, 38, 8);
            x.stroke();
            x.fillStyle = dk;
            x.fillText(t, 12, 0);
            x.restore();
            tx += w + 14;
          });
        },
      },
      ...(p.url
        ? [
            {
              y: 492,
              w: 300,
              f: () => {
                x.fillStyle = dk;
                x.font = '600 30px Caveat,cursive';
                x.fillText('→ ' + hostOf(p.url), 84, 492, PW - 120);
              },
            },
          ]
        : []),
      {
        y: 590,
        w: 330,
        f: () => {
          if (im) {
            x.save();
            x.translate(PW / 2 + 20, 592);
            x.rotate(-0.04);
            x.fillStyle = '#fff';
            x.shadowColor = 'rgba(0,0,0,.3)';
            x.shadowBlur = 10;
            x.fillRect(-165, -90, 330, 180);
            x.shadowBlur = 0;
            x.beginPath();
            x.rect(-155, -80, 310, 160);
            x.clip();
            // contain, not cover: repo cards are 2:1 and cover-fit cut the
            // repo name off the side.
            const sc = Math.min(310 / im.width, 160 / im.height);
            x.drawImage(
              im,
              (-im.width * sc) / 2,
              -80 + (160 - im.height * sc) / 2,
              im.width * sc,
              im.height * sc
            );
            x.restore();
            x.fillStyle = 'rgba(255,230,120,.75)';
            x.fillRect(PW / 2 - 10, 496, 60, 22);
          } else {
            x.save();
            x.strokeStyle = '#3b4a63';
            x.lineWidth = 3;
            x.translate(84, 515);
            rr(x, 0, 0, 330, 140, 10);
            x.stroke();
            x.beginPath();
            x.moveTo(0, 28);
            x.lineTo(330, 28);
            x.stroke();
            for (let i = 0; i < 3; i++)
              x.strokeRect(14 + i * 105, 44 + ((k + i) % 2) * 14, 92, 56 + hr(k, i) * 30);
            x.beginPath();
            x.arc(290, 14, 6, 0, 6.283);
            x.stroke();
            x.fillStyle = dk;
            x.font = '600 26px Caveat,cursive';
            x.fillText('wireframe v' + (k + 1), 14, 172);
            x.restore();
          }
        },
      },
    ];
    const N = items.length;
    let tip = null;
    for (let i = 0; i < N; i++) {
      const fr = Math.min(1, Math.max(0, prog * N - i));
      if (fr <= 0) break;
      x.save();
      if (fr < 1) {
        // slanted reveal edge so it reads as handwriting, not a wipe
        const ex = 84 + items[i].w * fr;
        x.beginPath();
        x.moveTo(0, 0);
        x.lineTo(ex, 0);
        x.lineTo(ex - 46, PH);
        x.lineTo(0, PH);
        x.closePath();
        x.clip();
        tip = { x: ex, y: items[i].y };
      }
      items[i].f();
      x.restore();
    }
    if (prog >= 1) {
      x.fillStyle = 'rgba(40,50,70,.55)';
      x.font = '500 24px Caveat,cursive';
      x.fillText(`p. ${k + 1} / ${NP}`, PW - 100, PH - 18);
    }
    return tip;
  }
  function paintLeft(cv, k) {
    const x = cv.getContext('2d'),
      p = projects[k];
    x.fillStyle = '#f6f0e1';
    x.fillRect(0, 0, PW, PH);
    x.fillStyle = 'rgba(70,90,120,.25)';
    for (let i = 32; i < PW; i += 32) for (let j = 32; j < PH; j += 32) x.fillRect(i, j, 2, 2);
    x.fillStyle = '#1d2f52';
    x.font = '700 54px Caveat,cursive';
    x.fillText('Brainstorm', 40, 80);
    x.save();
    x.translate(PW - 150, 24);
    x.rotate(0.05);
    x.fillStyle = '#ffe66d';
    x.fillRect(0, 0, 120, 90);
    x.fillStyle = '#4a3b00';
    x.font = '600 26px Caveat,cursive';
    x.fillText('shipped', 14, 38);
    x.fillText(String(p.year), 14, 70);
    x.restore();
    const cx = PW / 2,
      cy = 330,
      tags = (p.tags || []).slice(0, 5),
      ang = [-2.6, -1.1, 0.2, 1.6, 2.9];
    x.strokeStyle = dk;
    x.lineWidth = 3;
    tags.forEach((t, i) => {
      const nx = cx + Math.cos(ang[i]) * 175,
        ny = cy + Math.sin(ang[i]) * 135;
      wob(x, cx, cy, nx, ny, i);
      x.fillStyle = '#fffaf0';
      ell(x, nx, ny, 70, 28, i);
      x.fill();
      x.stroke();
      x.fillStyle = dk;
      x.font = '600 26px Caveat,cursive';
      x.textAlign = 'center';
      x.fillText(t, nx, ny + 9, 120);
    });
    x.fillStyle = '#fffaf0';
    ell(x, cx, cy, 125, 52, 7);
    x.fill();
    x.strokeStyle = '#1d2f52';
    x.lineWidth = 4;
    x.stroke();
    x.fillStyle = '#1d2f52';
    x.font = '700 38px Caveat,cursive';
    x.textAlign = 'center';
    x.fillText(p.title, cx, cy + 12, 220);
    x.textAlign = 'left';
    const ideas = site.ideas || [];
    if (ideas.length)
      for (let i = 0; i < 3; i++) {
        x.fillStyle = '#2a2f3a';
        x.font = '500 28px Caveat,cursive';
        x.fillText('★ ' + ideas[(k + i) % ideas.length], 40, 545 + i * 44, PW - 70);
      }
  }
  const cvR = cvs(PW, PH),
    cvL = cvs(PW, PH),
    cvF = cvs(PW, PH),
    cvB = cvs(PW, PH),
    tR = mkTex(cvR),
    tL = mkTex(cvL),
    tF = mkTex(cvF),
    tB = mkTex(cvB);
  tB.center.set(0.5, 0.5);
  tB.rotation = Math.PI;
  const nb = new THREE.Group();
  nb.position.set(2.45, 0.765, -0.8);
  nb.rotation.y = -1.95;
  nb.scale.setScalar(1.25);
  room.add(nb);
  const leather = pbrT(PBR.leather, 0.5, accent.clone().multiplyScalar(0.6)),
    cream = std(0xf0e9d6, 0.9),
    paper = t => std(0xffffff, 0.9, 0, { map: t });
  bx(0.64, 0.018, 0.43, leather, 0, 0.009, 0, nb);
  bx(0.3, 0.012, 0.41, cream, -0.152, 0.024, 0, nb);
  bx(0.3, 0.012, 0.41, cream, 0.152, 0.024, 0, nb);
  bx(0.012, 0.03, 0.43, leather, 0, 0.02, 0, nb, false);
  bx(0.012, 0.002, 0.14, neon, 0, 0.0316, 0.26, nb, false);
  const penG = new THREE.Group();
  penG.position.set(0.42, 0.007, 0.1);
  penG.rotation.set(1.55, 0.2, 0);
  nb.add(penG);
  cyl(0.006, 0.006, 0.14, 8, std(0x3b6fd4, 0.35, 0.3), 0, 0.075, 0, penG);
  cyl(0.001, 0.006, 0.012, 8, metal, 0, 0.004, 0, penG);
  const penRest = { x: 0.42, y: 0.007, z: 0.1 },
    penTarget = { x: 0.4, z: 0.1 };
  const pg = (t, x) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.29, 0.4), paper(t));
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0.0305, 0);
    m.receiveShadow = true;
    nb.add(m);
  };
  pg(tL, -0.15);
  pg(tR, 0.15);
  const leafG = new THREE.Group();
  leafG.position.y = 0.0305;
  leafG.visible = false;
  nb.add(leafG);
  const lf = new THREE.Mesh(new THREE.PlaneGeometry(0.29, 0.4), paper(tF));
  lf.rotation.x = -Math.PI / 2;
  lf.position.set(0.15, 0.0008, 0);
  leafG.add(lf);
  const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.29, 0.4), paper(tB));
  lb.rotation.x = Math.PI / 2;
  lb.position.set(0.15, -0.0008, 0);
  leafG.add(lb);

  const paintStatic = () => {
    paintLeft(cvL, sv.page);
    paintRight(cvR, sv.page);
    tL.needsUpdate = tR.needsUpdate = true;
  };
  function startWrite() {
    if (sv.flipT >= 0 || sv.writeT >= 0 || RMq) return;
    sv.writeT = 0;
    paintRight(cvR, sv.page, 0);
    tR.needsUpdate = true;
  }
  const endFlip = () => {
    sv.flipT = -1;
    leafG.visible = false;
    paintStatic();
    startWrite();
  };
  function setPage(k, dir) {
    k = ((k % NP) + NP) % NP;
    if (k === sv.page) return;
    if (sv.flipT >= 0) endFlip();
    sv.writeT = -1;
    const old = sv.page;
    sv.flipDir = dir || (k > old ? 1 : -1);
    sv.page = k;
    if (sv.flipDir > 0) {
      paintRight(cvF, old);
      paintLeft(cvB, k);
      paintRight(cvR, k, 0);
      paintLeft(cvL, old);
    } else {
      paintRight(cvF, k, 0);
      paintLeft(cvB, old);
      paintLeft(cvL, k);
      paintRight(cvR, old);
    }
    tF.needsUpdate = tB.needsUpdate = tL.needsUpdate = tR.needsUpdate = true;
    leafG.visible = true;
    leafG.rotation.z = sv.flipDir > 0 ? 0 : Math.PI;
    sv.flipT = 0;
  }
  projects.forEach(async (p, k) => {
    const urls = [p.image, p.repo && `https://opengraph.githubassets.com/1/${p.repo}`].filter(Boolean);
    for (const u of urls) {
      try {
        imgs[k] = await loadImage(u);
        break;
      } catch (e) {}
    }
    if (!imgs[k]) return;
    if (k === sv.page && sv.flipT < 0) paintStatic();
    (posterPaint[k] || []).forEach(f => f());
  });
  paintStatic();
  redo.push(paintStatic);
  const book = {
    group: nb,
    count: NP,
    get page() {
      return sv.page;
    },
    set: setPage,
    flip: d => setPage(sv.page + d, d),
    write: startWrite,
  };
  const tvIni = t =>
    t
      .split(/\s+/)
      .map(w => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  const vids = [];

  const vidFor = k => {
    const p = projects[k];
    if (!sv.allowVideo || !p || !p.video) return null;
    if (vids[k] === undefined) {
      const v = document.createElement('video');
      v.muted = true;
      v.loop = true;
      v.playsInline = true;
      v.preload = 'auto';
      v.crossOrigin = 'anonymous';
      v.onerror = () => (vids[k] = null);
      v.src = p.video;
      vids[k] = v;
    }
    return vids[k];
  };
  const stopVid = () => {
    if (sv.reelVid) sv.reelVid.pause();
    sv.reelVid = null;
  };
  function paintReel(t) {
    const x = tvTex.image.getContext('2d'),
      W = 1024,
      H = 576,
      SL = 4.5,
      idx = Math.floor(t / SL) % NP,
      ph = (t % SL) / SL,
      p = projects[idx],
      vd = vidFor(idx),
      im = vd && vd.readyState >= 2 ? vd : imgs[idx],
      z = 1 + ph * 0.08,
      fa = Math.min(1, ph * 6, (1 - ph) * 6);
    x.fillStyle = '#05080f';
    x.fillRect(0, 0, W, H);
    x.save();
    x.translate(W / 2, H / 2);
    x.scale(z, z);
    x.translate(-W / 2, -H / 2);
    if (vd !== sv.reelVid) {
      stopVid();
      if (vd) {
        sv.reelVid = vd;
        vd.play().catch(() => {});
      }
    }
    if (im) {
      // Stage the card on a dark backdrop, contained. OG cards are light and
      // cover-fitting them full-bleed turns the whole TV white under the
      // screen glow, drowning the title overlay.
      const iw = im.videoWidth || im.width,
        ih = im.videoHeight || im.height,
        isVid = !!im.videoWidth,
        sc = isVid ? Math.max(W / iw, H / ih) : Math.min((W * 0.72) / iw, (H * 0.6) / ih),
        dw = iw * sc,
        dh = ih * sc,
        dx = (W - dw) / 2,
        dy = H * 0.42 - dh / 2;
      const gg = x.createRadialGradient(W / 2, H * 0.42, 40, W / 2, H * 0.42, W * 0.55);
      gg.addColorStop(0, `rgba(${A},.3)`);
      gg.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = gg;
      x.fillRect(0, 0, W, H);
      x.save();
      x.shadowColor = 'rgba(0,0,0,.65)';
      x.shadowBlur = 46;
      x.fillStyle = '#101828';
      rr(x, dx - 7, dy - 7, dw + 14, dh + 14, 20);
      x.fill();
      x.restore();
      x.strokeStyle = `rgba(${A},.5)`;
      x.lineWidth = 2;
      rr(x, dx - 7, dy - 7, dw + 14, dh + 14, 20);
      x.stroke();
      x.save();
      rr(x, dx, dy, dw, dh, 14);
      x.clip();
      x.drawImage(im, dx, dy, dw, dh);
      // settle light cards so they stop glowing
      x.fillStyle = 'rgba(8,12,24,.18)';
      x.fillRect(dx, dy, dw, dh);
      x.restore();
    } else {
      const g = x.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, `rgba(${A},.6)`);
      g.addColorStop(1, '#0a1020');
      x.fillStyle = g;
      x.fillRect(0, 0, W, H);
      x.fillStyle = `rgba(${A},.25)`;
      x.font = '800 340px "Exo 2",sans-serif';
      x.textAlign = 'center';
      x.fillText(tvIni(p.title), W / 2, H / 2 + 110);
      x.textAlign = 'left';
    }
    x.restore();
    const sh = x.createLinearGradient(0, H * 0.4, 0, H);
    sh.addColorStop(0, 'rgba(0,0,0,0)');
    sh.addColorStop(1, 'rgba(0,0,0,.85)');
    x.fillStyle = sh;
    x.fillRect(0, 0, W, H);
    x.fillStyle = '#fff';
    x.font = '800 66px "Exo 2",sans-serif';
    x.fillText(p.title, 48, H - 120, W - 96);
    x.fillStyle = `rgb(${A})`;
    x.font = '600 30px "Exo 2",sans-serif';
    x.fillText(`${p.role}  ·  ${p.year}`, 48, H - 76, W - 96);
    for (let i = 0; i < NP; i++) {
      x.fillStyle = i === idx ? `rgb(${A})` : 'rgba(255,255,255,.35)';
      x.fillRect(48 + i * 40, H - 40, 30, 5);
    }
    x.fillStyle = 'rgba(255,60,60,.95)';
    x.beginPath();
    x.arc(64, 52, 9, 0, 6.283);
    x.fill();
    x.fillStyle = '#fff';
    x.font = '700 26px "Exo 2",sans-serif';
    x.fillText('REEL', 86, 61);
    x.fillStyle = `rgba(0,0,0,${0.9 * (1 - fa)})`;
    x.fillRect(0, 0, W, H);
    tvTex.needsUpdate = true;
  }
  const tv = {
    hits: [tvG, remote],
    toggle() {
      sv.tvMode = sv.tvMode === 'home' ? 'reel' : 'home';
      if (sv.tvMode === 'home') {
        stopVid();
        tvTex.userData.go();
        // guard the direct toggle path too (the runtime loop call is wrapped)
      } else {
        try {
          paintReel(performance.now() / 1000);
        } catch (e) {
          console.warn('reel paint failed', e);
        }
      }
      return sv.tvMode;
    },
  };

  Object.assign(ctx, {
    PH,
    PW,
    book,
    cream,
    cvR,
    endFlip,
    imgs,
    leafG,
    paintReel,
    paintRight,
    penG,
    penRest,
    penTarget,
    posterPaint,
    stopVid,
    tR,
    tv,
  });
}
