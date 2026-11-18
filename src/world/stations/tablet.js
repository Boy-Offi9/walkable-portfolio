import * as THREE from 'three';
import { rr } from '../../world/utils.js';

export function buildTablet(ctx) {
  const { screen, site, cr, cg, cb } = ctx;

// ---- Tablet screen ----
  const tabTex = screen(640, 440, (x, W, H) => {
    const g = x.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#171a3a');
    g.addColorStop(1, `rgb(${(cr * 0.5) | 0},${(cg * 0.5) | 0},${(cb * 0.6) | 0})`);
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
    x.fillStyle = '#fff';
    x.font = '600 20px "Exo 2",sans-serif';
    x.fillText('Skills', 24, 34);
    x.textAlign = 'right';
    x.fillText('Wi-Fi  ▮▮▮', W - 24, 34);
    x.textAlign = 'left';
    site.skills.slice(0, 8).forEach((s, i) => {
      const tx = 40 + (i % 4) * 150,
        ty = 70 + Math.floor(i / 4) * 150;
      rr(x, tx, ty, 100, 100, 24);
      x.fillStyle = `hsl(${(i * 53 + 190) % 360},60%,45%)`;
      x.fill();
      x.fillStyle = '#fff';
      x.textAlign = 'center';
      x.font = '700 50px "Exo 2",sans-serif';
      x.fillText(s[0].toUpperCase(), tx + 50, ty + 66);
      x.font = '500 19px "Exo 2",sans-serif';
      x.fillText(s, tx + 50, ty + 126, 140);
      x.textAlign = 'left';
    });
    rr(x, 150, H - 70, 340, 52, 26);
    x.fillStyle = 'rgba(255,255,255,.18)';
    x.fill();
    [0, 1, 2, 3].forEach(i => {
      x.fillStyle = `hsl(${i * 80 + 20},70%,60%)`;
      x.beginPath();
      x.arc(200 + i * 80, H - 44, 16, 0, 6.283);
      x.fill();
    });
  });

  Object.assign(ctx, { tabTex });
}
