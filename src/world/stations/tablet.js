import * as THREE from 'three';
import { rr } from '../../world/utils.js';

export function buildTablet(ctx) {
  const { screen, site, cr, cg, cb } = ctx;

// ---- Tablet screen ----
  // Dark HUD look, same language as the wall screens: accent-tinted panels
  // with the full skill names legible, no rainbow tiles or fake chrome.
  const tabTex = screen(640, 440, (x, W, H) => {
    const g = x.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#0b0e1c');
    g.addColorStop(1, `rgb(${(cr * 0.35) | 0},${(cg * 0.3) | 0},${(cb * 0.5) | 0})`);
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
    // faint grid so it reads as a device, not a poster
    x.strokeStyle = 'rgba(255,255,255,.05)';
    x.lineWidth = 1;
    for (let gx = 0; gx < W; gx += 32) {
      x.beginPath(); x.moveTo(gx, 0); x.lineTo(gx, H); x.stroke();
    }
    for (let gy = 0; gy < H; gy += 32) {
      x.beginPath(); x.moveTo(0, gy); x.lineTo(W, gy); x.stroke();
    }

    const A = `rgb(${site.accentColor.split(' ').join(',')})`;
    const skills = site.skills.slice(0, 8);

    // header
    x.fillStyle = '#fff';
    x.font = '700 26px "Exo 2",sans-serif';
    x.fillText('SKILLS', 24, 38);
    const tw = x.measureText('SKILLS').width;
    x.fillStyle = A;
    x.fillRect(24, 46, tw, 3);
    x.fillStyle = 'rgba(255,255,255,.55)';
    x.font = '500 17px ui-monospace,Menlo,monospace';
    x.textAlign = 'right';
    x.fillText(`${skills.length} MODULES · SYNCED`, W - 24, 38);
    x.textAlign = 'left';

    // tiles: 4 × 2 dark panels, accent hairline, full name centred
    const cols = 4,
      tw2 = 140,
      th = 150,
      gapX = (W - 48 - cols * tw2) / (cols - 1),
      gapY = 22,
      y0 = 76;
    skills.forEach((s, i) => {
      const cx = 24 + (i % cols) * (tw2 + gapX),
        cy = y0 + Math.floor(i / cols) * (th + gapY);
      x.fillStyle = 'rgba(255,255,255,.06)';
      rr(x, cx, cy, tw2, th, 16);
      x.fill();
      x.strokeStyle = `rgba(${site.accentColor.split(' ').join(',')},${0.35 + (i % 3) * 0.2})`;
      x.lineWidth = 1.5;
      rr(x, cx + 0.5, cy + 0.5, tw2 - 1, th - 1, 16);
      x.stroke();
      // monogram chip
      const hue = (i * 47 + 200) % 360;
      x.fillStyle = `hsla(${hue},70%,55%,.18)`;
      x.beginPath();
      x.arc(cx + tw2 / 2, cy + 52, 30, 0, 6.283);
      x.fill();
      x.strokeStyle = `hsl(${hue},70%,60%)`;
      x.lineWidth = 1.5;
      x.stroke();
      x.fillStyle = '#fff';
      x.font = '700 26px "Exo 2",sans-serif';
      x.textAlign = 'center';
      x.fillText(s[0].toUpperCase(), cx + tw2 / 2, cy + 61);
      // full name, shrunk to fit
      let fs = 19;
      x.font = `600 ${fs}px "Exo 2",sans-serif`;
      while (x.measureText(s).width > tw2 - 16 && fs > 12) {
        fs--;
        x.font = `600 ${fs}px "Exo 2",sans-serif`;
      }
      x.fillStyle = 'rgba(255,255,255,.92)';
      x.fillText(s, cx + tw2 / 2, cy + th - 24, tw2 - 14);
      x.textAlign = 'left';
    });

    // bottom sync bar: filled, all modules live
    x.fillStyle = 'rgba(255,255,255,.14)';
    rr(x, 24, H - 30, W - 48, 10, 5);
    x.fill();
    x.fillStyle = A;
    rr(x, 24, H - 30, W - 48, 10, 5);
    x.fill();
  });

  Object.assign(ctx, { tabTex });
}
