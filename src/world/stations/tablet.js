import * as THREE from 'three';
import { rr } from '../../world/utils.js';

export function buildTablet(ctx) {
  const { screen, site, cr, cg, cb } = ctx;

// ---- Tablet screen ----
  // Dark HUD look that matches the wall screens: bracket corners, gradient
  // panels with an accent top edge, big legible type, segmented sync bar.
  const tabTex = screen(640, 440, (x, W, H) => {
    const A = `rgb(${site.accentColor.split(' ').join(',')})`;
    const skills = site.skills.slice(0, 8);

    const g = x.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#0a0d1a');
    g.addColorStop(1, `rgb(${(cr * 0.32) | 0},${(cg * 0.28) | 0},${(cb * 0.5) | 0})`);
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
    // faint grid
    x.strokeStyle = 'rgba(255,255,255,.045)';
    x.lineWidth = 1;
    for (let gx = 0; gx < W; gx += 32) {
      x.beginPath(); x.moveTo(gx, 0); x.lineTo(gx, H); x.stroke();
    }
    for (let gy = 0; gy < H; gy += 32) {
      x.beginPath(); x.moveTo(0, gy); x.lineTo(W, gy); x.stroke();
    }
    // soft accent bloom top-left
    const bl = x.createRadialGradient(70, 60, 8, 70, 60, 260);
    bl.addColorStop(0, `rgba(${site.accentColor.split(' ').join(',')},.16)`);
    bl.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = bl;
    x.fillRect(0, 0, W, H);

    // HUD corner brackets
    x.strokeStyle = `rgba(${site.accentColor.split(' ').join(',')},.9)`;
    x.lineWidth = 3;
    const B = 22,
      P = 14;
    [
      [P, P, 1, 1],
      [W - P, P, -1, 1],
      [P, H - P, 1, -1],
      [W - P, H - P, -1, -1],
    ].forEach(([cx, cy, sx, sy]) => {
      x.beginPath();
      x.moveTo(cx + sx * B, cy);
      x.lineTo(cx, cy);
      x.lineTo(cx, cy + sy * B);
      x.stroke();
    });

    // header
    x.fillStyle = '#fff';
    x.font = '800 30px "Exo 2",sans-serif';
    x.fillText('SKILLS', 40, 46);
    const tw = x.measureText('SKILLS').width;
    const ug = x.createLinearGradient(40, 0, 40 + tw, 0);
    ug.addColorStop(0, `rgb(${site.accentColor.split(' ').join(',')})`);
    ug.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = ug;
    x.fillRect(40, 54, tw, 3);
    x.fillStyle = 'rgba(255,255,255,.55)';
    x.font = '500 16px ui-monospace,Menlo,monospace';
    x.textAlign = 'right';
    x.fillText(`${skills.length} MODULES · SYNCED`, W - 40, 45);
    x.textAlign = 'left';

    // tiles: 4 × 2 gradient panels, accent top edge, hue ring monogram
    const cols = 4,
      tw2 = 140,
      th = 146,
      gapX = (W - 80 - cols * tw2) / (cols - 1),
      gapY = 20,
      y0 = 80;
    skills.forEach((s, i) => {
      const cx = 40 + (i % cols) * (tw2 + gapX),
        cy = y0 + Math.floor(i / cols) * (th + gapY),
        hue = (i * 47 + 200) % 360,
        ac = site.accentColor.split(' ').join(',');
      const tg = x.createLinearGradient(0, cy, 0, cy + th);
      tg.addColorStop(0, 'rgba(255,255,255,.10)');
      tg.addColorStop(1, 'rgba(255,255,255,.03)');
      x.fillStyle = tg;
      rr(x, cx, cy, tw2, th, 14);
      x.fill();
      // accent top edge
      x.fillStyle = `rgba(${ac},.85)`;
      rr(x, cx, cy, tw2, 3, 1.5);
      x.fill();
      // hairline body
      x.strokeStyle = 'rgba(255,255,255,.10)';
      x.lineWidth = 1;
      rr(x, cx + 0.5, cy + 0.5, tw2 - 1, th - 1, 14);
      x.stroke();

      // monogram ring
      x.fillStyle = `hsla(${hue},70%,55%,.16)`;
      x.beginPath();
      x.arc(cx + tw2 / 2, cy + 50, 28, 0, 6.283);
      x.fill();
      x.strokeStyle = `hsla(${hue},75%,62%,.9)`;
      x.lineWidth = 2;
      x.stroke();
      // ring tick at 45deg for a technical feel
      x.beginPath();
      x.arc(cx + tw2 / 2, cy + 50, 28, -Math.PI / 4, -Math.PI / 4 + 0.5);
      x.strokeStyle = '#fff';
      x.lineWidth = 3;
      x.stroke();
      x.fillStyle = '#fff';
      x.font = '700 24px "Exo 2",sans-serif';
      x.textAlign = 'center';
      x.fillText(s[0].toUpperCase(), cx + tw2 / 2, cy + 59);

      // full name, shrunk to fit
      let fs = 22;
      x.font = `600 ${fs}px "Exo 2",sans-serif`;
      while (x.measureText(s).width > tw2 - 14 && fs > 13) {
        fs--;
        x.font = `600 ${fs}px "Exo 2",sans-serif`;
      }
      x.fillStyle = 'rgba(255,255,255,.95)';
      x.fillText(s, cx + tw2 / 2, cy + th - 30, tw2 - 12);

      // status dot
      x.fillStyle = `hsla(${hue},80%,60%,.95)`;
      x.beginPath();
      x.arc(cx + tw2 - 16, cy + th - 16, 3.5, 0, 6.283);
      x.fill();
      x.textAlign = 'left';
    });

    // segmented sync bar
    const segs = skills.length,
      sx0 = 40,
      sw = (W - 80 - (segs - 1) * 8) / segs;
    for (let i = 0; i < segs; i++) {
      x.fillStyle = i % 2 ? `rgba(${site.accentColor.split(' ').join(',')},.85)` : 'rgba(255,255,255,.22)';
      rr(x, sx0 + i * (sw + 8), H - 34, sw, 8, 4);
      x.fill();
    }
  });

  Object.assign(ctx, { tabTex });
}
