import * as THREE from 'three';
import { cvs, mkTex, rr } from '../../world/utils.js';

export function buildTerminal(ctx) {
  const { A, NP, THEMES, dots, projects, redo, rnd, site, cr, cg, cb } = ctx;
  const sv = ctx.s;

// ---- Terminal screen ----
  const PWd = 640,
    PHt = 360,
    rainCv = cvs(PWd, PHt),
    rx = rainCv.getContext('2d'),
    pcCv = cvs(PWd, PHt),
    pcx = pcCv.getContext('2d'),
    termCv = cvs(PWd, PHt),
    pcTex = mkTex(pcCv);
  const termLines = [];
  let termInput = '';
  const say = (...ls) => {
    termLines.push(...ls);
    while (termLines.length > 200) termLines.shift();
  };
  say(
    '> open_channel --to ' + site.name.toLowerCase().replace(/\s+/g, '.'),
    site.email,
    ...site.links.slice(0, 2).map(l => `${l.label.toLowerCase()}: ${l.url.replace(/^https?:\/\//, '')}`),
    "type 'help' for commands"
  );
  const drawTerm = () => {
    const x = termCv.getContext('2d'),
      T = THEMES[sv.theme];
    x.clearRect(0, 0, PWd, PHt);
    rr(x, 30, 24, PWd - 60, PHt - 48, 10);
    x.fillStyle = 'rgba(3,12,8,.86)';
    x.fill();
    const col2 = sv.nightK > 0.5 ? T.txt : `rgb(${A})`;
    x.strokeStyle = col2;
    x.lineWidth = 2;
    x.stroke();
    x.save();
    x.translate(30, 24);
    dots(x);
    x.restore();
    x.font = '500 24px ui-monospace,monospace';
    termLines.slice(-7).forEach((l, i) => {
      x.fillStyle = l.startsWith('>') ? col2 : '#e8f6ff';
      x.fillText(l, 54, 86 + i * 30, PWd - 110);
    });
    x.fillStyle = col2;
    x.fillText('$ ' + termInput + (sv.cursorOn ? '▌' : ''), 54, 86 + 7 * 30 + 2, PWd - 110);
  };
  drawTerm();
  redo.push(drawTerm);
  const term = {
    setInput(v) {
      termInput = v.slice(0, 40);
      drawTerm();
    },
    exec(cmd) {
      const c = cmd.trim(),
        a = c.toLowerCase().split(/\s+/);
      termInput = '';
      if (!c) {
        drawTerm();
        return null;
      }
      say('> ' + c);
      let out = null;
      if (c.toLowerCase() === 'sudo hire me') {
        say('[sudo] password for recruiter: ********', 'ACCESS GRANTED. Gold theme unlocked.', site.email);
        sv.theme = 'gold';
        sv.partyT = 4;
      } else if (a[0] === 'help')
        say('help  whoami  ls  open <n>  skills  contact', 'theme cyber|rgb|matrix|vapor|amber', 'weather  clear');
      else if (a[0] === 'skills') {
        say('skills:');
        site.skills.forEach(s => say('  ' + s));
      } else if (a[0] === 'contact') {
        say(site.email);
        site.links.forEach(l => say(`${l.label.toLowerCase()}: ${l.url.replace(/^https?:\/\//, '')}`));
      } else if (a[0] === 'whoami') say(`${site.name}, ${site.role}`);
      else if (a[0] === 'ls' || a[0] === 'projects') projects.forEach((p, i) => say(`${i + 1}. ${p.title}`));
      else if (a[0] === 'open') {
        const n = parseInt(a[1], 10);
        if (n >= 1 && n <= NP) {
          say(`opening notebook, page ${n}`);
          out = { open: n - 1 };
        } else say('usage: open <1-' + NP + '>');
      } else if (a[0] === 'theme') {
        if (a[1] && THEMES[a[1]] && a[1] !== 'gold') {
          sv.theme = a[1];
          say('theme: ' + a[1]);
        } else say('themes: cyber rgb matrix vapor amber');
      } else if (a[0] === 'weather') say(sv.wxText || 'no weather data');
      else if (a[0] === 'clear') termLines.length = 0;
      else say('command not found: ' + a[0]);
      drawTerm();
      return out;
    },
  };
  const cols = Math.floor(PWd / 16),
    drops = Array.from({ length: cols }, () => rnd() * 22),
    gly = '01{}<>/=$#@%&*+-';
  let monMode = -1,
    wallK = -1;
  const paintWall = () => {
    const g = rx.createLinearGradient(0, 0, PWd, PHt);
    g.addColorStop(0, '#0f1a30');
    g.addColorStop(1, `rgb(${(cr * 0.55) | 0},${(cg * 0.55) | 0},${(cb * 0.7) | 0})`);
    rx.fillStyle = g;
    rx.fillRect(0, 0, PWd, PHt);
    const rg2 = rx.createRadialGradient(PWd * 0.75, PHt * 0.3, 10, PWd * 0.75, PHt * 0.3, 260);
    rg2.addColorStop(0, `rgba(${A},.35)`);
    rg2.addColorStop(1, 'rgba(0,0,0,0)');
    rx.fillStyle = rg2;
    rx.fillRect(0, 0, PWd, PHt);
    rx.fillStyle = 'rgba(0,0,0,.4)';
    rx.fillRect(0, 0, PWd, 22);
    rx.fillStyle = '#e8f6ff';
    rx.font = '600 13px "Exo 2",sans-serif';
    rx.fillText('Terminal   File   Edit   View', 12, 16);
    const m = Math.round(sv.curH * 60) % 1440;
    rx.textAlign = 'right';
    rx.fillText(
      String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'),
      PWd - 12,
      16
    );
    rx.textAlign = 'left';
    rr(rx, PWd / 2 - 130, PHt - 52, 260, 42, 14);
    rx.fillStyle = 'rgba(255,255,255,.16)';
    rx.fill();
    for (let i = 0; i < 6; i++) {
      rr(rx, PWd / 2 - 118 + i * 40, PHt - 46, 30, 30, 8);
      // accent-tinted dock instead of rainbow squares
      rx.fillStyle = i === 0 ? `rgb(${A})` : `rgba(${A},${0.75 - i * 0.1})`;
      rx.fill();
    }
  };
  function stepRain() {
    const nm = sv.nightK > 0.5 ? 1 : 0;
    if (nm !== monMode) {
      monMode = nm;
      wallK = -1;
      if (nm) {
        rx.fillStyle = '#020a06';
        rx.fillRect(0, 0, PWd, PHt);
      }
      drawTerm();
    }
    if (nm) {
      rx.fillStyle = 'rgba(2,10,6,.2)';
      rx.fillRect(0, 0, PWd, PHt);
      rx.font = '16px ui-monospace,monospace';
      for (let i = 0; i < cols; i++) {
        rx.fillStyle = drops[i] * 16 < 40 ? THEMES[sv.theme].head : THEMES[sv.theme].rain;
        rx.fillText(gly[Math.floor(rnd() * gly.length)], i * 16, drops[i] * 16);
        if (drops[i] * 16 > PHt && rnd() > 0.96) drops[i] = 0;
        drops[i] += 1;
      }
    } else {
      const wk = Math.floor(sv.curH * 6);
      if (wk !== wallK) {
        wallK = wk;
        paintWall();
      }
    }
    pcx.drawImage(rainCv, 0, 0);
    pcx.drawImage(termCv, 0, 0);
    pcTex.needsUpdate = true;
  }
  rx.fillStyle = '#020a06';
  rx.fillRect(0, 0, PWd, PHt);
  for (let i = 0; i < 24; i++) stepRain();

  Object.assign(ctx, { drawTerm, pcTex, stepRain, term });
}
