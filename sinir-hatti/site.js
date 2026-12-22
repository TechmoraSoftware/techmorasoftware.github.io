/* Sınır Hattı web sitesi: dil seçimi, mağaza bağlantıları, piksel ikonlar ve canlı demo */
(() => {
'use strict';

/* Mağaza bağlantıları: uygulama yayınlanınca buraya yazın, düğmeler kendiliğinden etkinleşir. */
const STORE = { ios: 'https://apps.apple.com/app/id6833582512', android: '' };

/* ---------- dil ---------- */
const EN = {
  brand: 'EDGE CLAIM', navFeatures: 'Features', navPrivacy: 'Privacy', chip: 'Retro pixel space arcade',
  title1: 'EDGE', title2: 'CLAIM', tagline: 'Trap the monster, seal the field, reveal the hidden picture.',
  lead: 'The legendary arcade area claiming genre is back as a retro pixel space adventure. Draw a line from the border and connect it back; the side without the monster becomes yours.',
  soon: 'COMING SOON', get: 'GET IT ON', fLevels: 'levels', fWorlds: 'worlds', fShips: 'ships', fLangs: 'languages',
  demoLevel: 'LEVEL 1', demoTarget: 'target 65%', demoCap: 'This is how it plays', clear: 'LEVEL CLEAR',
  howTitle: 'How to play',
  s1t: 'Draw the line', s1: 'Your ship rides the glowing border. Move into the dark area and it leaves a line behind.',
  s2t: 'Seal the field', s2: 'Connect the line back to the border. The side without the monster becomes yours and the hidden picture is revealed.',
  s3t: 'Dodge the monster', s3: 'If the monster or its minions touch your line while you draw, you lose a life. Reach the target percentage to clear the level.',
  featTitle: 'Features',
  f1t: '200 levels, 20 worlds', f1: 'A new pixel space scene in every level, with rising difficulty.',
  f2t: 'Boss fights', f2: 'Every 10th level a boss charges your line, splits and speeds up.',
  f3t: 'Collection album', f3: 'Collect all 200 pictures you reveal and claim the set rewards.',
  f4t: 'Rewards every day', f4: 'A 7 day calendar, 3 daily tasks, chests and the level of the day.',
  f5t: 'Hangar', f5: 'Build your own style with 12 ships and 7 permanent upgrades.',
  f6t: 'Combos and mystery boxes', f6: 'Quick claims build combos; boxes hold shields, speed and extra lives.',
  f7t: 'Two control styles', f7: 'Swipe anywhere or use the arcade joystick, with three sensitivity levels.',
  f8t: 'Offline, in 5 languages', f8: 'English, Spanish, Arabic, Japanese and Turkish. Play in portrait or landscape.',
  worldTitle: '20 worlds', finalTitle: 'Ready to draw the line?',
  finalText: 'Free to play. Contains ads; a one time purchase removes them.', privacy: 'Privacy policy',
  docTitle: 'Edge Claim · Retro pixel space arcade game',
  worlds: ['Nebula Gate', 'Ice Rings', 'Crimson Belt', 'Emerald Moon', 'Dune World', 'Violet Vortex', 'Amber Star', 'Ocean World', 'Black Hole', 'Final Frontier', 'Crystal Cavern', 'Storm Cloud', 'Lava Core', 'Neon City', 'Glacier Belt', 'Shadow Garden', 'Golden Nebula', 'Deep Abyss', 'Quasar Heart', 'Endless Line']
};
const TR = { soon: 'YAKINDA', get: 'HEMEN İNDİR', clear: 'BÖLÜM TAMAM', docTitle: document.title,
  worlds: ['Nebula Kapısı', 'Buz Halkaları', 'Kızıl Kuşak', 'Zümrüt Ay', 'Kum Gezegeni', 'Mor Girdap', 'Kehribar Yıldız', 'Okyanus Dünyası', 'Kara Delik', 'Son Sınır', 'Kristal Mağara', 'Fırtına Bulutu', 'Lav Çekirdeği', 'Neon Şehir', 'Buzul Kuşağı', 'Gölge Bahçesi', 'Altın Nebula', 'Derin Uçurum', 'Kuasar Kalbi', 'Sonsuz Hat'] };
const nodes = [...document.querySelectorAll('[data-i18n]')];
nodes.forEach(n => { const k = n.dataset.i18n; if (!(k in TR)) TR[k] = n.textContent; });
const WC = ['#7b4dff', '#59c8ff', '#ff4a3d', '#3fd08a', '#e0a83a', '#b04dff', '#ffb02e', '#2e8bff', '#5a5f8a', '#ff5fd2', '#6fe7ff', '#7f8cff', '#ff6a2b', '#ff3fa4', '#8fd6ff', '#4f9a6a', '#ffd23f', '#3557c9', '#d06bff', '#59e3ff'];
let lang = 'tr';
const T = k => (lang === 'en' ? EN : TR)[k];

function setLang(l) {
  lang = l === 'en' ? 'en' : 'tr';
  document.documentElement.lang = lang;
  document.title = T('docTitle');
  nodes.forEach(n => { const k = n.dataset.i18n; n.textContent = T(STORE_ON(n) ? 'get' : k); });
  document.querySelectorAll('.seg button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.l === lang)));
  const p = document.getElementById('path');
  if (p) p.innerHTML = T('worlds').map((w, i) => `<div class="w${i === 19 ? ' last' : ''}"><span class="node" style="--wc:${WC[i]}">${i + 1}</span><span>${w}</span></div>`).join('');
  try { localStorage.setItem('sh_site_lang', lang); } catch (e) {}
}
/* "YAKINDA" etiketi, bağlantısı girilmiş mağaza düğmesinde "HEMEN İNDİR" olur */
function STORE_ON(n) { const a = n.closest('a.btn'); return n.dataset.i18n === 'soon' && a && a.hasAttribute('href'); }

[['cta-ios', 'ios'], ['cta-ios2', 'ios'], ['cta-android', 'android'], ['cta-android2', 'android']].forEach(([id, k]) => {
  const a = document.getElementById(id); if (!a || !STORE[k]) return;
  a.href = STORE[k]; a.removeAttribute('aria-disabled'); a.rel = 'noopener';
});
document.querySelectorAll('.seg button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.l)));
let start = null;
try { start = new URLSearchParams(location.search).get('lang') || localStorage.getItem('sh_site_lang'); } catch (e) {}
if (!start) start = (navigator.language || 'tr').toLowerCase().startsWith('tr') ? 'tr' : 'en';
setLang(start);
const y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();

/* ---------- piksel ikonlar (8 x 8) ---------- */
const IC = {
  star: ['...XX...', '...XX...', 'XXXXXXXX', '.XXXXXX.', '..XXXX..', '.XXXXXX.', '.XX..XX.', 'XX....XX'],
  boss: ['X.X..X.X', '.XXXXXX.', 'XXXXXXXX', 'XX..XXXX', 'XX..XXXX', 'XXXXXXXX', '.XXXXXX.', 'X.X..X.X'],
  pic:  ['XXXXXXXX', 'X......X', 'X.XX...X', 'X.XX.X.X', 'X...XXXX', 'X.XXXXXX', 'XXXXXXXX', 'XXXXXXXX'],
  gift: ['.XX..XX.', '..XXXX..', 'XXXXXXXX', 'XXXXXXXX', '.XX..XX.', '.XX..XX.', '.XX..XX.', '.XXXXXX.'],
  ship: ['...XX...', '...XX...', '..XXXX..', '..XXXX..', '.XXXXXX.', 'XXXXXXXX', 'XX.XX.XX', 'X......X'],
  box:  ['XXXXXXXX', 'X..XX..X', 'X.X..X.X', 'X....X.X', 'X...X..X', 'X......X', 'X...X..X', 'XXXXXXXX'],
  joy:  ['..XXXX..', '..XXXX..', '..XXXX..', '...XX...', '...XX...', '...XX...', '.XXXXXX.', 'XXXXXXXX'],
  globe:['..XXXX..', '.X.XX.X.', 'X..XX..X', 'XXXXXXXX', 'XXXXXXXX', 'X..XX..X', '.X.XX.X.', '..XXXX..']
};
document.querySelectorAll('svg[data-ic]').forEach(s => {
  const rows = IC[s.dataset.ic]; if (!rows) return;
  s.setAttribute('viewBox', '0 0 8 8'); s.setAttribute('shape-rendering', 'crispEdges'); s.setAttribute('aria-hidden', 'true');
  let h = '';
  rows.forEach((r, yy) => [...r].forEach((c, xx) => { if (c === 'X') h += `<rect x="${xx}" y="${yy}" width="1" height="1"/>`; }));
  s.innerHTML = `<g fill="${s.dataset.c || '#fff'}">${h}</g>`;
});

/* ---------- canlı demo ---------- */
const cv = document.getElementById('demo');
if (!cv || !cv.getContext) return;
const g = cv.getContext('2d'), W = 192;
g.imageSmoothingEnabled = false;
const mk = () => { const c = document.createElement('canvas'); c.width = c.height = W; return c; };
const rnd = (a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; })(7);

/* gizli resim: 96 x 96 piksellik bulutsu ve halkalı gezegen */
const pic = mk();
(() => {
  const p = pic.getContext('2d'), px = (x, y, c) => { p.fillStyle = c; p.fillRect(x * 2, y * 2, 2, 2); };
  p.fillStyle = '#1a0b3a'; p.fillRect(0, 0, W, W);
  for (let y = 0; y < 30; y++) for (let x = 0; x < 96; x++) if ((x + y) % 2 === 0 && rnd() > y / 30) px(x, y, '#0d0626');
  for (let y = 0; y < 96; y++) for (let x = 0; x < 96; x++) {
    const d = Math.hypot(x - 27, y - 28) / 25; if (d >= 1) continue;
    if (d < .34) px(x, y, (x + y) % 2 ? '#e0357a' : '#f0508e');
    else if (d < .68) { if ((x + y) % 2 || d < .5) px(x, y, (x + y) % 2 ? '#6a2fd0' : '#c0347f'); }
    else if ((x + y) % 2 === 0 && rnd() > (d - .68) * 2.6) px(x, y, '#4a24b0');
  }
  for (let i = 0; i < 46; i++) px(Math.floor(rnd() * 96), Math.floor(rnd() * 96), rnd() > .3 ? '#ffffff' : '#bfe8ff');
  const cx = 58, cy = 63, r = 20, ring = (front) => {
    for (let a = 0; a < 6.283; a += .012) {
      const ex = Math.cos(a) * 33, ey = Math.sin(a) * 8, x = Math.round(cx + ex * .97 - ey * -.24), y = Math.round(cy + ex * .24 + ey * .97);
      if ((Math.sin(a) > 0) === front) { px(x, y, '#ffc861'); px(x, y + 1, '#e09a3a'); }
    }
  };
  ring(false);
  const bands = ['#bfe8ff', '#7cc4f5', '#3a8fe0', '#1c4fa8', '#3a8fe0', '#1c4fa8', '#12357a'];
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
    if (x * x + y * y > r * r) continue;
    let b = Math.floor((y + r + x * .25) / (2 * r + 6) * bands.length); b = Math.max(0, Math.min(bands.length - 1, b));
    const lit = (-x - y) / r;
    let c = bands[b];
    if (lit > .7 && (x + y) % 2 === 0) c = '#eaf8ff'; else if (lit < -.75 && (x + y) % 2 === 0) c = '#0a1f52';
    px(cx + x, cy + y, c);
  }
  ring(true);
})();

/* kapalı alan karoları */
const tiles = mk();
(() => {
  const p = tiles.getContext('2d');
  p.fillStyle = '#080d24'; p.fillRect(0, 0, W, W);
  for (let y = 0; y < W; y += 16) for (let x = 0; x < W; x += 16) {
    p.fillStyle = '#111a3e'; p.fillRect(x + 1, y + 1, 14, 14);
    p.fillStyle = '#0d1532'; p.fillRect(x + 1, y + 9, 14, 6);
    p.fillStyle = '#2a3a78'; p.fillRect(x + 4, y + 5, 2, 2); p.fillRect(x + 10, y + 5, 2, 2);
  }
})();

/* senaryo: kenarda yürü, hattı çiz, alanı kapat (0..1 koordinat) */
const STEPS = [
  { walk: [[.16, 1], [.42, 1]], cut: [[.42, 1], [.42, .45], [0, .45]], rect: [0, .45, .42, 1] },
  { walk: [[0, .45], [.3, .45]], cut: [[.3, .45], [.3, 0]], rect: [0, 0, .3, .45] },
  { walk: [[.3, 0], [.3, .25]], cut: [[.3, .25], [.62, .25], [.62, 0]], rect: [.3, 0, .62, .25] },
  { walk: [[.62, 0], [1, 0], [1, .6]], cut: [[1, .6], [.7, .6], [.7, 1]], rect: [.7, .6, 1, 1] },
  { walk: [[.7, 1], [.7, .75]], cut: [[.7, .75], [.42, .75]], rect: [.42, .75, .7, 1] },
  { walk: [[.42, .75], [.42, .45]], cut: [[.42, .45], [.42, .25]], rect: [.3, .25, .42, .45] }
];
const P = v => Math.round(v * (W - 4)) + 2;           // alan 2 piksellik kenarın içinde
const pts = a => a.map(([x, y]) => [P(x), P(y)]);
const len = a => { let s = 0; for (let i = 1; i < a.length; i++) s += Math.abs(a[i][0] - a[i - 1][0]) + Math.abs(a[i][1] - a[i - 1][1]); return s; };
const along = (a, d) => {
  for (let i = 1; i < a.length; i++) {
    const l = Math.abs(a[i][0] - a[i - 1][0]) + Math.abs(a[i][1] - a[i - 1][1]);
    if (d <= l) { const k = l ? d / l : 0; return [a[i - 1][0] + (a[i][0] - a[i - 1][0]) * k, a[i - 1][1] + (a[i][1] - a[i - 1][1]) * k, i]; }
    d -= l;
  }
  const e = a[a.length - 1]; return [e[0], e[1], a.length - 1];
};
const pctEl = document.getElementById('d-pct'), fillEl = document.getElementById('d-fill');
let si, phase, d, claimed, flash, ship, mon, endT, shownPct, time = 0;

function reset() {
  si = 0; phase = 'walk'; d = 0; claimed = []; flash = 0; endT = 0; shownPct = 0;
  ship = pts(STEPS[0].walk)[0].slice();
  mon = { x: P(.7), y: P(.42), vx: 19, vy: 11 };
  hud(0);
}
function area() { return claimed.reduce((s, r) => s + (r[2] - r[0]) * (r[3] - r[1]), 0); }
function hud(p) { const v = Math.round(p * 100); if (pctEl) pctEl.textContent = (lang === 'en' ? v + '%' : '%' + v); if (fillEl) fillEl.style.width = Math.min(100, v) + '%'; }

function update(dt) {
  time += dt;
  // canavar: her zaman açık kalan bölgede sekip durur
  mon.x += mon.vx * dt; mon.y += mon.vy * dt;
  if (mon.x < P(.53)) { mon.x = P(.53); mon.vx = Math.abs(mon.vx); } if (mon.x > P(.9)) { mon.x = P(.9); mon.vx = -Math.abs(mon.vx); }
  if (mon.y < P(.37)) { mon.y = P(.37); mon.vy = Math.abs(mon.vy); } if (mon.y > P(.49)) { mon.y = P(.49); mon.vy = -Math.abs(mon.vy); }
  if (flash > 0) flash = Math.max(0, flash - dt);
  const target = area(); if (shownPct < target) { shownPct = Math.min(target, shownPct + dt * .5); hud(shownPct); }
  if (phase === 'done') { endT += dt; if (endT > 3) reset(); return; }
  const st = STEPS[si], path = pts(phase === 'walk' ? st.walk : st.cut);
  d += dt * (phase === 'walk' ? 70 : 52);
  const [x, y] = along(path, d); ship = [x, y];
  if (d >= len(path)) {
    d = 0;
    if (phase === 'walk') phase = 'cut';
    else { claimed.push(st.rect); flash = .45; si++; phase = si >= STEPS.length ? 'done' : 'walk'; }
  }
}

function draw() {
  g.drawImage(tiles, 0, 0);
  // kapatılan alan: dışına beyaz kenar, içine gizli resim
  g.fillStyle = '#eef3ff';
  claimed.forEach(r => g.fillRect(P(r[0]) - 1, P(r[1]) - 1, P(r[2]) - P(r[0]) + 2, P(r[3]) - P(r[1]) + 2));
  claimed.forEach(r => { const x = P(r[0]), y = P(r[1]), w = P(r[2]) - x, h = P(r[3]) - y; g.drawImage(pic, x, y, w, h, x, y, w, h); });
  if (flash > 0 && claimed.length) { const r = claimed[claimed.length - 1]; g.globalAlpha = flash / .45 * .8; g.fillStyle = '#ffffff'; g.fillRect(P(r[0]), P(r[1]), P(r[2]) - P(r[0]), P(r[3]) - P(r[1])); g.globalAlpha = 1; }
  // alan kenarı
  g.fillStyle = '#eef3ff'; g.fillRect(0, 0, W, 2); g.fillRect(0, W - 2, W, 2); g.fillRect(0, 0, 2, W); g.fillRect(W - 2, 0, 2, W);
  // çizilen hat
  if (phase === 'cut') {
    const path = pts(STEPS[si].cut), [x, y, seg] = along(path, d), line = path.slice(0, seg).concat([[x, y]]);
    let n = 0;
    for (let i = 1; i < line.length; i++) {
      const [ax, ay] = line[i - 1], [bx, by] = line[i], l = Math.abs(bx - ax) + Math.abs(by - ay), ux = Math.sign(bx - ax), uy = Math.sign(by - ay);
      for (let k = 0; k < l; k += 2, n++) { g.fillStyle = n % 4 < 2 ? '#ffd23f' : '#ff4a3d'; g.fillRect(Math.round(ax + ux * k) - 1, Math.round(ay + uy * k) - 1, 2, 2); }
    }
  }
  // canavar
  const mx = Math.round(mon.x), my = Math.round(mon.y);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4 + time * 1.4;
    for (let k = 9; k < 16; k++) { g.fillStyle = k < 13 ? '#ff5fd2' : '#5a1f9a'; g.fillRect(Math.round(mx + Math.cos(a + (k - 9) * .07) * k) - 1, Math.round(my + Math.sin(a + (k - 9) * .07) * k) - 1, 2, 2); }
  }
  for (let y = -9; y <= 9; y++) for (let x = -9; x <= 9; x++) {
    const q = x * x + y * y; if (q > 84) continue;
    g.fillStyle = (x + y < -6) ? '#c070ff' : (x + y > 7 ? '#4a1a86' : '#8a34d6'); g.fillRect(mx + x, my + y, 1, 1);
  }
  const ea = Math.atan2(ship[1] - my, ship[0] - mx), ex = Math.round(Math.cos(ea) * 2), ey = Math.round(Math.sin(ea) * 2);
  g.fillStyle = '#f4ecff'; g.fillRect(mx - 4, my - 4, 8, 8); g.fillRect(mx - 3, my - 5, 6, 10); g.fillRect(mx - 5, my - 3, 10, 6);
  g.fillStyle = '#e0183a'; g.fillRect(mx + ex - 2, my + ey - 2, 4, 4); g.fillStyle = '#ffffff'; g.fillRect(mx + ex - 1, my + ey - 1, 2, 2);
  // gemi
  const sx = Math.round(ship[0]), sy = Math.round(ship[1]), pulse = Math.sin(time * 9) > 0 ? 1 : 0;
  g.globalAlpha = .28; g.fillStyle = '#59e3ff'; g.fillRect(sx - 6 - pulse, sy - 6 - pulse, 12 + pulse * 2, 12 + pulse * 2); g.globalAlpha = 1;
  g.fillStyle = '#59e3ff'; g.fillRect(sx - 1, sy - 5, 2, 10); g.fillRect(sx - 5, sy - 1, 10, 2); g.fillRect(sx - 3, sy - 3, 6, 6);
  g.fillStyle = '#ffffff'; g.fillRect(sx - 2, sy - 2, 4, 4); g.fillStyle = '#ff4a3d'; g.fillRect(sx - 1, sy - 1, 2, 2);
  // bölüm sonu
  if (phase === 'done' && endT > .5) {
    g.globalAlpha = .82; g.fillStyle = '#060818'; g.fillRect(0, 78, W, 36); g.globalAlpha = 1;
    g.fillStyle = '#ffd23f'; g.fillRect(0, 78, W, 2); g.fillRect(0, 112, W, 2);
    g.font = '700 16px "Pixelify Sans", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#ff4a3d'; g.fillText(T('clear'), W / 2 + 1, 97); g.fillStyle = '#ffd23f'; g.fillText(T('clear'), W / 2, 96);
  }
}

reset();
const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
if (still) {
  // hareket azaltma açıksa: bitmiş bölümün durağan görüntüsü
  claimed = STEPS.map(s => s.rect); phase = 'done'; endT = 1; ship = [P(.42), P(.25)]; shownPct = area(); hud(shownPct); draw();
} else {
  let last = 0;
  const frame = t => {
    const dt = Math.min(.05, (t - last) / 1000 || 0); last = t;
    if (!document.hidden) { update(dt); draw(); }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
})();
