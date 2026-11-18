import * as THREE from 'three';
import { rr, wrapText } from '../../world/utils.js';

export function buildTv(ctx) {
  const { A, loadImage, screen, site } = ctx;
  const sv = ctx.s;

// ---- Smart TV screen ----
  let photoImg = null;
  const tvTex = screen(1024, 576, (x, W, H) => {
    const g = x.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#0a1020');
    g.addColorStop(1, '#14203a');
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
    const rg = x.createRadialGradient(W * 0.8, H * 0.3, 10, W * 0.8, H * 0.3, 380);
    rg.addColorStop(0, `rgba(${A},.35)`);
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = rg;
    x.fillRect(0, 0, W, H);
    x.font = '600 26px "Exo 2",sans-serif';
    ['Home', 'Apps', 'Library', 'Settings'].forEach((t, i) => {
      x.fillStyle = i ? '#7f93a8' : '#fff';
      x.fillText(t, 48 + i * 130, 56);
    });
    x.fillStyle = `rgb(${A})`;
    x.fillRect(48, 68, 56, 4);
    x.textAlign = 'right';
    x.fillStyle = '#8aa4bd';
    x.fillText((sv.wxText ? sv.wxText + '   ' : '') + 'Smart TV', W - 48, 56);
    x.textAlign = 'left';
    x.fillStyle = '#e8f6ff';
    x.font = '800 84px "Exo 2",sans-serif';
    x.fillText(site.name, 48, 230, W - 420);
    x.fillStyle = `rgb(${A})`;
    x.font = '600 36px "Exo 2",sans-serif';
    x.fillText(site.role, 48, 284, W - 420);
    x.fillStyle = '#9fb4c8';
    x.font = '400 28px "Exo 2",sans-serif';
    wrapText(x, site.tagline, 48, 336, W - 480, 38);
    const av = x.createRadialGradient(W - 190, 210, 10, W - 190, 230, 120);
    av.addColorStop(0, `rgba(${A},.9)`);
    av.addColorStop(1, `rgba(${A},.25)`);
    x.fillStyle = av;
    x.beginPath();
    x.arc(W - 190, 230, 105, 0, 6.283);
    x.fill();
    if (photoImg) {
      x.save();
      x.beginPath();
      x.arc(W - 190, 230, 105, 0, 6.283);
      x.clip();
      const pw = photoImg.width,
        ph = photoImg.height,
        sc = Math.max(210 / pw, 210 / ph);
      x.drawImage(photoImg, W - 190 - (pw * sc) / 2, 230 - (ph * sc) / 2, pw * sc, ph * sc);
      x.restore();
      x.strokeStyle = `rgb(${A})`;
      x.lineWidth = 5;
      x.beginPath();
      x.arc(W - 190, 230, 105, 0, 6.283);
      x.stroke();
    } else {
      x.fillStyle = '#04101a';
      x.font = '800 80px "Exo 2",sans-serif';
      x.textAlign = 'center';
      x.fillText(
        site.name
          .split(/\s+/)
          .map(w => w[0])
          .join('')
          .slice(0, 2)
          .toUpperCase(),
        W - 190,
        258
      );
    }
    x.textAlign = 'left';
    site.skills.slice(0, 6).forEach((s, i) => {
      const tx = 48 + i * 156,
        ty = H - 170;
      rr(x, tx, ty, 142, 112, 16);
      x.fillStyle = `hsla(${(i * 47 + 200) % 360},55%,35%,.9)`;
      x.fill();
      x.fillStyle = '#fff';
      x.textAlign = 'center';
      x.font = '700 46px "Exo 2",sans-serif';
      x.fillText(s[0].toUpperCase(), tx + 71, ty + 58);
      x.font = '500 22px "Exo 2",sans-serif';
      x.fillText(s, tx + 71, ty + 94, 128);
      x.textAlign = 'left';
    });
  });
  if (site.photo)
    loadImage(site.photo, 512)
      .then(im => {
        photoImg = im;
        if (sv.tvMode === 'home') tvTex.userData.go();
      })
      .catch(() => {});

  Object.assign(ctx, { tvTex });
}
