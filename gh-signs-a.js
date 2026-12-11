// GeoHints-based clues: signs-a (stop, yield, chevrons, speed signs). Drawings are our own schematic SVGs;
// geohints.com photos were used only as reference. Notes are our own words.
(() => {
  const A = FM_CLUE_ART, col = A.col, svg = A.svg;
  const FONT = 'font-family="Arial, sans-serif" font-weight="bold"';
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const wide = ch => /[฀-໿ក-៿　-鿿가-힯ঀ-৿᐀-ᙿ]/.test(ch) ? 1.0 : /[A-Z0-9ÀÂÉÊÍÎÓÔÚÜÖ]/.test(ch) ? 0.68 : /[ .,'/:]/.test(ch) ? 0.32 : 0.56;
  // centred text; cy = visual centre, w = max width
  const T = (x, cy, s, size, fill, w, extra = '') => {
    const est = [...String(s)].reduce((n, ch) => n + wide(ch), 0) * size;
    const fit = w && est > w ? ` textLength="${w.toFixed(1)}" lengthAdjust="spacingAndGlyphs"` : '';
    return `<text x="${x}" y="${(cy + size * 0.36).toFixed(1)}" text-anchor="middle" font-size="${size}" fill="${fill}" ${FONT}${fit}${extra}>${esc(s)}</text>`;
  };
  const pts = p => p.map(q => q.map(v => v.toFixed(1)).join(',')).join(' ');
  const octP = (cx, cy, r) => { const p = []; for (let i = 0; i < 8; i++) { const an = Math.PI / 8 + i * Math.PI / 4; p.push([cx + r * Math.cos(an), cy + r * Math.sin(an)]); } return pts(p); };
  const post = (x, y0, y1 = 150) => `<rect x="${x - 3.5}" y="${y0}" width="7" height="${y1 - y0}" fill="#8a9098"/>`;
  const hand = (cx, cy, s, c) => `<g fill="${c}" transform="translate(${cx},${cy}) scale(${s})"><rect x="-13" y="-8" width="26" height="26" rx="8"/><rect x="-13" y="-30" width="6" height="26" rx="3"/><rect x="-5.5" y="-34" width="6" height="30" rx="3"/><rect x="2" y="-32" width="6" height="28" rx="3"/><rect x="9" y="-26" width="5.5" height="22" rx="2.7"/><rect x="-24" y="-4" width="16" height="6" rx="3" transform="rotate(-35 -16 -1)"/></g>`;
  const arrowUp = (cx, top, h, c) => `<polygon points="${pts([[cx, top], [cx + h * 0.5, top + h * 0.5], [cx + h * 0.16, top + h * 0.5], [cx + h * 0.16, top + h], [cx - h * 0.16, top + h], [cx - h * 0.16, top + h * 0.5], [cx - h * 0.5, top + h * 0.5]])}" fill="${c}"/>`;
  const raIcon = (cx, cy, r, c) => { let s = ''; for (let i = 0; i < 3; i++) { const a0 = i * 2.094 + 0.35, a1 = a0 + 1.45; const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1); s += `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 0 1 ${x1.toFixed(1)},${y1.toFixed(1)}" fill="none" stroke="${c}" stroke-width="${(r * 0.32).toFixed(1)}"/>`; const ah = a1 + 0.25, tx = cx + r * Math.cos(ah), ty = cy + r * Math.sin(ah), k = r * 0.38; s += `<polygon points="${pts([[tx + k * Math.cos(ah + 1.57), ty + k * Math.sin(ah + 1.57)], [cx + (r + k) * Math.cos(a1), cy + (r + k) * Math.sin(a1)], [cx + (r - k) * Math.cos(a1), cy + (r - k) * Math.sin(a1)]])}" fill="${c}"/>`; } return s; };
  const kids = (cx, cy, s, c) => { const f = (x) => `<circle cx="${x}" cy="-14" r="4"/><path d="M${x - 4},-9 h8 l3,14 h-3 l2,14 h-4 l-2,-10 l-2,10 h-4 l2,-14 h-3 z"/>`; return `<g fill="${c}" transform="translate(${cx},${cy}) scale(${s})">${f(-8)}${f(9)}</g>`; };
  const cam = (cx, cy, s, c) => `<g fill="${c}" transform="translate(${cx},${cy}) scale(${s})"><rect x="-12" y="-7" width="24" height="15" rx="3"/><rect x="-5" y="-11" width="10" height="5" rx="1"/><circle cx="0" cy="0.5" r="5" fill="#fff"/><circle cx="0" cy="0.5" r="3"/></g>`;
  const truck = (cx, cy, s, c) => `<g fill="${c}" transform="translate(${cx},${cy}) scale(${s})"><rect x="-14" y="-8" width="18" height="12"/><path d="M5,-5 h6 l4,5 v4 h-10 z"/><circle cx="-9" cy="6" r="3"/><circle cx="9" cy="6" r="3"/></g>`;
  const car = (cx, cy, s, c) => `<g fill="${c}" transform="translate(${cx},${cy}) scale(${s})"><path d="M-14,4 v-6 l5,-1 l4,-6 h11 l5,6 l4,1 v6 z"/><circle cx="-8" cy="5" r="3"/><circle cx="8" cy="5" r="3"/></g>`;

  // ---------- speed circle (shared) ----------
  // o: { n, bg, ring, fg, rw, sub, sup, ar, end, g, arc, split }
  function circle(cx, cy, r, o) {
    const bg = col(o.bg || 'W'), ring = col(o.ring || 'R'), fg = col(o.fg || 'K');
    const rw = o.arc ? 0.25 : (o.rw || 0.17);
    let s = '', ri;
    if (o.end && !o.ring) { ri = r * 0.95; s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${bg}" stroke="#222" stroke-width="${(r * 0.04).toFixed(1)}"/>`; }
    else { ri = r * (1 - rw); s += `<circle cx="${cx}" cy="${cy}" r="${r + 1.5}" fill="#fff" stroke="#0005"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${o.end && o.end !== 'red' ? '#9a9a9a' : ring}"/><circle cx="${cx}" cy="${cy}" r="${ri.toFixed(1)}" fill="${bg}"/>`; }
    const nc = o.g ? '#9a9a9a' : fg, n = String(o.n ?? '');
    const L = [...n].length, big = ri * (L >= 3 ? 0.98 : 1.28), wmax = ri * (L >= 3 ? 1.62 : 1.5);
    if (o.split) {
      const [t1, t2] = o.split;
      s += `<line x1="${cx - ri}" y1="${cy}" x2="${cx + ri}" y2="${cy}" stroke="${ring}" stroke-width="${(ri * 0.08).toFixed(1)}"/>`;
      s += truck(cx - ri * 0.45, cy - ri * 0.45, ri / 40, fg) + T(cx + ri * 0.3, cy - ri * 0.42, t1, ri * 0.5, fg, ri * 0.8);
      s += car(cx - ri * 0.45, cy + ri * 0.45, ri / 40, fg) + T(cx + ri * 0.3, cy + ri * 0.46, t2, ri * 0.5, fg, ri * 0.8);
    } else if (o.ar) {
      s += T(cx, cy - ri * 0.42, o.ar, ri * 0.62, nc, ri * 1.2) + `<line x1="${cx - ri * 0.9}" y1="${cy}" x2="${cx + ri * 0.9}" y2="${cy}" stroke="${fg}" stroke-width="${(ri * 0.05).toFixed(1)}"/>` + T(cx, cy + ri * 0.45, n, ri * 0.62, nc, ri * 1.2);
    } else if (o.veh) {
      s += T(cx, cy - ri * 0.2, n, big * 0.72, nc, wmax * 0.9) + (o.veh === 'truck' ? truck : car)(cx, cy + ri * 0.55, ri / 34, nc);
    } else if (o.sub) {
      s += T(cx, cy - ri * 0.16, n, big * 0.8, nc, wmax * 0.92) + T(cx, cy + ri * 0.58, o.sub, ri * 0.34, nc, ri * 1.1);
    } else if (o.sup) {
      s += T(cx - ri * 0.18, cy + ri * 0.02, n, big * 0.86, nc, ri * 1.2) + T(cx + ri * 0.64, cy - ri * 0.36, o.sup, ri * 0.32, nc);
    } else s += T(cx, cy + ri * 0.02, n, big, nc, wmax);
    if (o.arc) {
      const id = A.uid(), ra = r * (1 - rw / 2) - r * 0.03;
      s += `<path id="${id}" d="M${(cx - ra).toFixed(1)},${cy} A${ra.toFixed(1)},${ra.toFixed(1)} 0 0 1 ${(cx + ra).toFixed(1)},${cy}" fill="none"/><text font-size="${(r * rw * 0.62).toFixed(1)}" fill="#fff" ${FONT} text-anchor="middle"><textPath href="#${id}" startOffset="50%">${esc(o.arc)}</textPath></text>`;
    }
    if (o.end) {
      const id = A.uid(); let l = '';
      const d = ri * 0.72, line = (off, w, c = '#111') => `<line x1="${(cx + d + off).toFixed(1)}" y1="${(cy - d + off).toFixed(1)}" x2="${(cx - d + off).toFixed(1)}" y2="${(cy + d + off).toFixed(1)}" stroke="${c}" stroke-width="${w.toFixed(1)}"/>`;
      const L2 = (off, w, c) => `<line x1="${(cx + ri * 1.2 + off).toFixed(1)}" y1="${(cy - ri * 1.2 + off).toFixed(1)}" x2="${(cx - ri * 1.2 + off).toFixed(1)}" y2="${(cy + ri * 1.2 + off).toFixed(1)}" stroke="${c}" stroke-width="${w.toFixed(1)}"/>`;
      if (o.end === 'bars') for (let i = -2; i <= 2; i++) l += L2(i * ri * 0.1, ri * 0.045, '#111');
      else if (o.end === 'band') l += L2(0, ri * 0.3, '#111');
      else if (o.end === 'slash') l += line(0, ri * 0.06);
      else if (o.end === 'red') l += L2(0, ri * 0.12, col('R'));
      s += `<clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${ri.toFixed(1)}"/></clipPath><g clip-path="url(#${id})">${l}</g>`;
    }
    return s;
  }

  // sa-spd: a round sign, optionally on a backing board or with a small plate underneath
  A.add('sa-spd', a => {
    let s = '', cx = 100, cy = 75, r = 62;
    if (a.back === 'rect') { s += `<rect x="54" y="6" width="92" height="138" rx="7" fill="#fff" stroke="#0007" stroke-width="1.5"/>`; r = 42; }
    else if (a.back === 'sq') { s += `<rect x="30" y="5" width="140" height="140" rx="16" fill="#fff" stroke="#0007" stroke-width="1.5"/>`; r = 58; }
    if (a.pl) { cy = 58; r = Math.min(r, 52); s += post(100, cy + r, 150) + `<rect x="62" y="116" width="76" height="26" rx="2" fill="${col(a.pbg || 'W')}" stroke="#111" stroke-width="2"/>` + T(100, 129, a.pl, 18, col(a.pfg || 'K'), 66); }
    return svg(s + circle(cx, cy, r, a), 'Speed sign');
  });

  // sa-txt: rectangular/diamond plates with rows of text and small symbols
  // rows: [text, size, colour?]; special texts: '^' arrow, 'O' circle (row[2]=number), 'OO'/'OOO' circles (row[2..]), 'V' yield, 'S' stop, 'CAM', 'RA', 'KIDS', 'HAND'
  const SH = { tall: [56, 6, 88, 138], xtall: [66, 4, 68, 142], sq: [32, 10, 136, 130], wide: [12, 32, 176, 86], vwide: [8, 46, 184, 58], dia: [30, 5, 140, 140] };
  A.add('sa-txt', a => {
    const [x, y, w, h] = SH[a.sh || 'tall'], bg = col(a.bg || 'W'), fg = col(a.fg || 'K'), bd = col(a.bd || 'K');
    let s = '';
    if (a.sh === 'dia') s += `<polygon points="${pts([[100, 4], [170, 75], [100, 146], [30, 75]])}" fill="${bg}" stroke="${bd}" stroke-width="4"/>`;
    else s += post(100, y + h, 150) + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${a.rx ?? 6}" fill="${bg}" stroke="${bd}" stroke-width="${a.bw ?? 3}"/>`;
    let top = a.sh === 'dia' ? 38 : y + 5, bot = a.sh === 'dia' ? 112 : y + h - 5, iw = a.sh === 'dia' ? 74 : w - 12;
    const band = (b, yy, hh) => `<rect x="${x + 2.5}" y="${yy}" width="${w - 5}" height="${hh}" rx="3" fill="${col(b[1])}"/>` + T(100, yy + hh / 2, b[0], hh * 0.7, col(b[2] || 'W'), w - 12);
    if (a.tb) { const hh = a.tb[3] || 22; s += band(a.tb, y + 2.5, hh); top = y + 2.5 + hh + 2; }
    if (a.bb) { const hh = a.bb[3] || 22; s += band(a.bb, y + h - 2.5 - hh, hh); bot = y + h - 2.5 - hh - 2; }
    const rows = a.rows || [], tot = rows.reduce((n, r) => n + r[1] * 1.06, 0);
    let yy = (top + bot) / 2 - tot / 2;
    for (const r of rows) {
      const [t, sz] = r, c = r[2] && !/^O+$/.test(t) ? col(r[2]) : fg, mid = yy + sz * 0.53;
      if (t === '^') s += arrowUp(100, yy + sz * 0.04, sz, c);
      else if (/^O+$/.test(t)) { const k = t.length, gap = Math.min(sz * 1.08, (iw) / k); for (let i = 0; i < k; i++) s += circle(100 + (i - (k - 1) / 2) * gap, mid, Math.min(sz * 0.48, gap * 0.46), { n: r[2 + i] }); }
      else if (t === 'V') s += `<polygon points="${pts([[100 - sz * 0.56, yy + sz * 0.06], [100 + sz * 0.56, yy + sz * 0.06], [100, yy + sz]])}" fill="${col('R')}" stroke="#fff" stroke-width="1"/><polygon points="${pts([[100 - sz * 0.3, yy + sz * 0.2], [100 + sz * 0.3, yy + sz * 0.2], [100, yy + sz * 0.72]])}" fill="#fff"/>`;
      else if (t === 'S') s += `<polygon points="${octP(100, mid, sz * 0.5)}" fill="${col('R')}" stroke="#fff" stroke-width="1.5"/>` + T(100, mid, 'STOP', sz * 0.3, '#fff', sz * 0.8);
      else if (t === 'CAM') s += cam(100, mid, sz / 22, c);
      else if (t === 'RA') s += raIcon(100, mid, sz * 0.34, c);
      else if (t === 'KIDS') s += kids(100, mid + sz * 0.05, sz / 34, c);
      else if (t === 'HAND') s += hand(100, mid + sz * 0.1, sz / 60, c);
      else s += T(100, mid, t, sz, c, iw);
      yy += sz * 1.06;
    }
    return svg(s, 'Road sign');
  });

  // sa-pan: a round speed sign on a white (or coloured) panel, with words above / below / left; end = striped through
  A.add('sa-pan', a => {
    const tall = a.sh !== 'sq' && a.sh !== 'wide';
    const [x, y, w, h] = a.sh === 'wide' ? [14, 30, 172, 90] : a.sh === 'sq' ? [34, 9, 132, 132] : [52, 4, 96, 142];
    const tc = col(a.tc || 'K');
    let s = post(100, y + h, 150) + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${col(a.pbg || 'W')}" stroke="${col(a.pbd || 'K')}" stroke-width="3"/>`;
    const top = a.top ? a.top.split('|') : [], bot = a.bot ? a.bot.split('|') : [];
    const fsT = a.fs || (tall ? 15 : 17), r = a.sh === 'wide' ? 34 : tall ? Math.min(38, (h - 14 - (top.length + bot.length) * fsT * 1.15) / 2) : Math.min(46, (h - 14 - (top.length + bot.length) * fsT * 1.15) / 2);
    const cx = a.left ? x + w - r - 12 : 100;
    const used = a.sh === 'wide' ? 0 : (top.length + bot.length) * fsT * 1.15 + 2 * r + (top.length ? 4 : 0) + (bot.length ? 4 : 0);
    let yy = y + h / 2 - used / 2;
    top.forEach(t => { s += T(100, yy + fsT * 0.55, t, fsT, tc, w - 12); yy += fsT * 1.15; });
    if (top.length) yy += 4;
    const cy = a.sh === 'wide' ? y + h / 2 : yy + r;
    if (a.left) { const ll = a.left.split('|'), lx = x + (w - 2 * r - 12) / 2 + 2; ll.forEach((t, i) => { s += T(lx, cy + (i - (ll.length - 1) / 2) * fsT * 1.3, t, fsT * 1.1, tc, w - 2 * r - 30); }); }
    const c = a.c || {};
    s += circle(cx, cy, r, a.end ? { ...c, g: 1, ring: '#9a9a9a' } : c);
    if (a.sh !== 'wide') yy += 2 * r + (bot.length ? 4 : 0);
    bot.forEach(t => { s += T(100, yy + fsT * 0.55, t, fsT, tc, w - 12); yy += fsT * 1.15; });
    if (a.end) { const id = A.uid(); let l = ''; for (let i = -2; i <= 2; i++) l += `<line x1="${x + w + 20 + i * 7}" y1="${y - 20 + i * 7}" x2="${x - 20 + i * 7}" y2="${y + h + 20 + i * 7}" stroke="#111" stroke-width="2.6"/>`; s += `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/></clipPath><g clip-path="url(#${id})">${l}</g>`; }
    return svg(s, 'Speed zone sign');
  });

  // sa-dkx: Danish/Faroese exit speed sign: white square, red curved band, number bottom right
  A.add('sa-dkx', a => svg(post(100, 140) + `<rect x="36" y="12" width="128" height="128" rx="8" fill="#fff" stroke="#111" stroke-width="3"/><path d="M62,134 L62,96 Q62,40 128,24" fill="none" stroke="${col('R')}" stroke-width="18"/>` + T(124, 112, a.n, 46, '#111', 64), 'Exit speed sign'));

  // ---------- stop signs ----------
  // { sh: oct|circ|tri|plate|old|fiold|ahead|dia|ctl, bg, bd, fg, w ('|' lines), fs, fs2, hand }
  A.add('sa-stop', a => {
    const sh = a.sh || 'oct', bg = col(a.bg || 'R'), bd = col(a.bd || 'W'), fg = col(a.fg || (sh === 'plate' || sh === 'ctl' ? 'K' : 'W'));
    const lines = a.w ? String(a.w).split('|') : [];
    let s = '';
    const text = (cyy, fs, fs2, maxw) => { const f = i => (i && fs2 ? fs2 : fs); let tot = 0; lines.forEach((_, i) => tot += f(i) * 1.12); let yy = cyy - tot / 2; return lines.map((t, i) => { const r = T(100, yy + f(i) * 0.56, t, f(i), fg, maxw); yy += f(i) * 1.12; return r; }).join(''); };
    const auto = lines.length > 1 ? 24 : 34;
    if (sh === 'oct' || sh === 'circ') {
      s += post(100, 130);
      s += sh === 'oct' ? `<polygon points="${octP(100, 75, 65)}" fill="${bd}" stroke="#0006"/><polygon points="${octP(100, 75, 59)}" fill="${bg}"/>` : `<circle cx="100" cy="75" r="64" fill="${bd}" stroke="#0006"/><circle cx="100" cy="75" r="58" fill="${bg}"/>`;
      if (a.hand) s += hand(100, 80, 1.45, fg);
      s += text(75, a.fs || auto, a.fs2, 104);
    } else if (sh === 'tri') {
      s += post(100, 135) + `<polygon points="24,14 176,14 100,142" fill="${bd}" stroke="#0006"/><polygon points="34,20 166,20 100,131" fill="${bg}"/>` + text(54, a.fs || 22, a.fs2, 92);
    } else if (sh === 'plate') {
      s += post(70, 108) + post(130, 108) + `<rect x="18" y="38" width="164" height="70" rx="6" fill="#fff" stroke="#111" stroke-width="4"/>` + text(73, a.fs || (lines.length > 1 ? 24 : 36), a.fs2, 144);
    } else if (sh === 'old') {
      s += post(100, 130) + `<circle cx="100" cy="75" r="64" fill="#fff" stroke="#0006"/><circle cx="100" cy="75" r="60" fill="${col('R')}"/><polygon points="48,42 152,42 100,128" fill="#fff"/>` + T(100, 60, lines[0] || 'STOP', 20, col('K'), 56);
    } else if (sh === 'fiold') {
      s += post(100, 130) + `<circle cx="100" cy="75" r="64" fill="${col('R')}" stroke="#0006"/><circle cx="100" cy="75" r="55" fill="${col('Y')}"/><polygon points="52,48 148,48 100,128" fill="${col('R')}"/><polygon points="66,56 134,56 100,114" fill="${col('Y')}"/>` + hand(100, 82, 0.7, '#111');
    } else if (sh === 'ahead') {
      s += post(100, 138) + `<polygon points="100,8 180,140 20,140" fill="${col('R')}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><polygon points="100,34 157,128 43,128" fill="#fff"/><polygon points="${octP(100, 98, 24)}" fill="${col('R')}"/>` + lines.map((t, i) => T(100, 98 + (i - (lines.length - 1) / 2) * 12, t, lines.length > 1 ? 10 : 13, '#fff', 38)).join('');
    } else if (sh === 'dia') {
      s += post(100, 140) + `<polygon points="100,6 168,75 100,144 32,75" fill="${col(a.bg || 'Y')}" stroke="#111" stroke-width="4"/>` + arrowUp(100, 26, 34, '#111') + `<polygon points="${octP(100, 98, 22)}" fill="${col('R')}" stroke="#fff" stroke-width="1.5"/>` + (lines[0] ? T(100, 98, lines[0], 11, '#fff', 36) : '');
    } else if (sh === 'ctl') {
      s += post(100, 130) + `<circle cx="100" cy="75" r="64" fill="#fff" stroke="#0006"/><circle cx="100" cy="75" r="61" fill="${col('R')}"/><circle cx="100" cy="75" r="51" fill="#fff"/>` + T(100, 68, lines[0], 30, '#111', 92) + (lines[1] ? T(100, 98, lines[1], 13, '#111', 84) : '');
    }
    return svg(s, 'Stop sign');
  });

  // ---------- yield signs ----------
  // { bd, in, tx ('|'), tc, fs, sym:'ra', pl (plate text '|'), pbg, pfg, out, sh:'dia' }
  A.add('sa-yld', a => {
    let s = '';
    if (a.sh === 'dia') {
      return svg(post(100, 140) + `<polygon points="100,6 168,75 100,144 32,75" fill="${col(a.in || 'Y')}" stroke="#111" stroke-width="4"/>` + arrowUp(100, 24, 32, '#111') + `<polygon points="76,74 124,74 100,116" fill="${col('R')}" stroke="#fff" stroke-width="1.5"/><polygon points="88,81 112,81 100,102" fill="#fff"/>`, 'Yield ahead sign');
    }
    const plate = a.pl ? a.pl.split('|') : [];
    const top = 10, apex = plate.length ? 100 : 140, hw = plate.length ? 58 : 76, cx = 100;
    s += post(100, apex - 8, 150);
    if (plate.length) { const ph = 12 + plate.length * 12; s += `<rect x="58" y="${146 - ph}" width="84" height="${ph}" rx="3" fill="${col(a.pbg || 'W')}" stroke="#111" stroke-width="1.5"/>` + plate.map((t, i) => T(100, 146 - ph + 13 + i * 12, t, 11, col(a.pfg || 'K'), 76)).join(''); }
    const tri = (k, fill, extra = '') => { const gy = (2 * top + apex) / 3; const P = [[cx - hw, top], [cx + hw, top], [cx, apex]].map(([x, y]) => [cx + (x - cx) * k, gy + (y - gy) * k]); return `<polygon points="${pts(P)}" fill="${fill}" ${extra}/>`; };
    if (a.out) s += tri(1.12, col(a.out), 'stroke="#0006"');
    s += tri(1, col(a.bd || 'R'), 'stroke="#fff" stroke-width="3" stroke-linejoin="round"') + tri(0.58, col(a.in || 'W'));
    const lines = a.tx ? a.tx.split('|') : [];
    if (lines.length) {
      const fs = a.fs || (plate.length ? 15 : 19), gy = (2 * top + apex) / 3, it = gy + (top - gy) * 0.58, ia = gy + (apex - gy) * 0.58, ihw = hw * 0.58;
      lines.forEach((t, i) => { const yy = it + fs * 0.62 + i * fs * 1.06; const wAt = 2 * ihw * (ia - (yy + fs * 0.42)) / (ia - it) - 4; s += T(cx, yy, t, fs, col(a.tc || 'K'), Math.max(10, wAt)); });
    }
    if (a.sym === 'ra') s += raIcon(cx, top + (apex - top) * 0.32, plate.length ? 11 : 15, '#111');
    return svg(s, 'Yield sign');
  });

  // ---------- chevrons ----------
  // { bg, fg, n (1 = single panel), bi (bidirectional), fr (frame colour) }
  A.add('sa-chev', a => {
    const bg = col(a.bg), fg = col(a.fg), n = a.n || 1;
    let s = '';
    if (n === 1) {
      s += post(100, 132) + `<rect x="56" y="12" width="88" height="120" rx="4" fill="${bg}" stroke="${a.fr ? col(a.fr) : '#0007'}" stroke-width="${a.fr ? 5 : 1.5}"/>`;
      s += `<polygon points="72,24 100,24 128,72 100,120 72,120 100,72" fill="${fg}"/>`;
    } else {
      s += post(56, 104) + post(144, 104) + `<rect x="10" y="44" width="180" height="60" rx="3" fill="${bg}" stroke="${a.fr ? col(a.fr) : '#0007'}" stroke-width="${a.fr ? 4 : 1.5}"/>`;
      const w = 172 / n;
      for (let i = 0; i < n; i++) {
        const x0 = 14 + i * w, left = a.bi && i < n / 2;
        const P = [[0.12, 49], [0.5, 49], [0.88, 74], [0.5, 99], [0.12, 99], [0.5, 74]].map(([f, y]) => [x0 + w * (left ? 1 - f : f), y]);
        s += `<polygon points="${pts(P)}" fill="${fg}"/>`;
      }
    }
    return svg(s, 'Chevron sign');
  });

  // ---------- helpers for canonical art specs (sorted keys so look-alikes merge) ----------
  const canon = v => Array.isArray(v) ? v.map(canon) : v && typeof v === 'object' ? Object.keys(v).sort().reduce((o, k) => { if (v[k] !== undefined && v[k] !== null && v[k] !== '') o[k] = canon(v[k]); return o; }, {}) : v;
  const art = (t, o) => ({ t, ...canon(o) });
  const I = (c, a, n, tier = 1) => ({ c, art: a, n, tier });

  // ======================= STOP =======================
  const ST = (w, o = {}) => art('sa-stop', { w, ...o });
  const STOP = ST('STOP');
  FM_CLUE_SET({
    id: 'stop', name: 'Stop signs', section: 'Signs', icon: '⯃', desc: 'Most say STOP. The ones that don\'t, or add a second language, are great clues.',
    guessQ: 'Which country has this stop sign?', spotQ: 'Which stop sign would you see in {c}?',
    items: [
      I('bw gh ke ls na ng rw sn za st ug sz aq bt cx hk in id kz kg la mo ph ru sg lk my vn al ad at by be ba bg hr cy cz dk ee fo fi fr ge de gi gr hu is ie im it je xk lv li lt lu mt mc me nl mk no pl pt ro sm rs sk si es se ch ua gb bm ca cw gl pm us vi as au gu nz mp mx', STOP, 'Plain English STOP is the default across Europe (even Russia and Ukraine), Africa, North America and Oceania. Look for the exceptions instead.'),
      I('tr', ST('DUR'), 'Turkey: DUR. The only European country that doesn\'t say STOP.'),
      I('ie', ST('STAD'), 'Ireland: STAD (Irish) appears in Gaeltacht areas; elsewhere it is STOP.', 2),
      I('mx gt cr pa', ST('ALTO'), 'ALTO: Mexico and Central America (Guatemala, Costa Rica, Panama).'),
      I('pe', ST('ALTO'), 'Peru uses both PARE and ALTO.', 2),
      I('br ar cl co ec uy py bo pe pr do', ST('PARE'), 'PARE: Brazil, most of South America, Puerto Rico and the Dominican Republic.'),
      I('cl', ST('PARE|STOP', { fs: 26 }), 'Chile: some signs say PARE with STOP underneath.', 3),
      I('ca', ST('ARRÊT', { fs: 32 }), 'ARRÊT: Quebec. The only French-only stop signs in the world.'),
      I('ca', ST('STOP|ARRÊT'), 'STOP above ARRÊT: bilingual Canada (New Brunswick, Ottawa area, federal land).', 2),
      I('ca', ST('ARRÊT|STOP'), 'ARRÊT above STOP: bilingual signs in Quebec and Acadian areas.', 2),
      I('ca', ST('STOP|NUTQARRIT', { fs2: 18 }), 'Nunavut: STOP with Inuktitut underneath.', 3),
      I('ca', ST('ᓄᖅᑲᕆᑦ', { fs: 30 }), 'Inuktitut syllabics on a stop sign: Nunavut or northern Quebec.', 3),
      I('ca', ST('NAKAI'), 'Canada: many First Nations reserves have stop signs in their own language (here NAKAI).', 3),
      I('ca', ST('NAQA\'SI', { fs: 30 }), 'Canada: an Indigenous-language stop sign (British Columbia coast).', 3),
      I('ca', ST('ESTÍL|STOP'), 'Canada (BC): an Indigenous word above STOP.', 3),
      I('ca us', ST('WHOA'), 'WHOA: a joke-style stop sign seen in a few rural places (Utah, and a Doukhobor village in BC).', 3),
      I('us', ST('ÁŁTSÉ', { fs: 30 }), 'Navajo Nation (Arizona/New Mexico/Utah): stop signs in Navajo.', 3),
      I('us', ST('STOP', { bg: 'B' }), 'USA: blue stop signs exist on some private roads (e.g. Hawaii).', 3),
      I('jp', ST('止まれ', { sh: 'tri', fs: 26 }), 'Japan: an upside-down red triangle saying 止まれ (tomare).'),
      I('jp', ST('止まれ|STOP', { sh: 'tri', fs: 22, fs2: 16 }), 'Japan: newer triangles add STOP in English.'),
      I('kr', ST('정지|STOP'), 'South Korea: 정지 (jeongji) above STOP.'),
      I('cn tw', ST('停', { fs: 64 }), 'China and Taiwan: a single character, 停 (ting).'),
      I('hk', ST('STOP|停', { fs: 28, fs2: 30 }), 'Hong Kong: STOP above 停.'),
      I('th', ST('หยุด', { fs: 40 }), 'Thailand: หยุด (yut).'),
      I('th', ST('หยุด|STOP', { fs: 30, fs2: 22 }), 'Thailand: Thai above English.', 2),
      I('la', ST('ຢຸດ', { fs: 44 }), 'Laos: ຢຸດ (yut), rounder letters than Thai.'),
      I('la', ST('ຢຸດ|STOP', { fs: 32, fs2: 20 }), 'Laos: Lao above English.', 2),
      I('kh', ST('ឈប់|STOP', { fs: 34, fs2: 18 }), 'Cambodia: Khmer ឈប់ (chhob) above a small STOP.'),
      I('my', ST('BERHENTI', { fs: 24 }), 'Malaysia: BERHENTI.'),
      I('mn', ST('ЗОГС'), 'Mongolia: ЗОГС (zogs), Cyrillic.'),
      I('bd', ST(''), 'Bangladesh: blank red octagons are often seen.', 3),
      I('rw', ST('stop', { fs: 36 }), 'Rwanda: some stop signs use lowercase "stop".', 3),
      I('ng', ST('STOP', { bd: 'Y', fg: 'Y' }), 'Nigeria: some stop signs have yellow letters and a yellow border.', 3),
      I('il ps', ST('', { hand: 1 }), 'Israel and Palestine: a red octagon with a white raised hand, no text.'),
      I('tn jo lb om qa ae', ST('قف|STOP', { fs: 34, fs2: 22 }), 'Arabic قف (qif) above STOP: Tunisia, Jordan, Lebanon, Oman, Qatar, UAE.'),
      I('sa', ST('قف', { fs: 54 }), 'Arabic only: Saudi Arabia and some older Gulf signs.', 2),
      I('eg', ST('قف|STOP', { sh: 'circ', bg: 'B', fs: 34, fs2: 22 }), 'Egypt: a blue circle with قف and STOP. Very unusual.', 2),
      I('ir', ST('ایست', { fs: 40 }), 'Iran: Persian ایست (ist).', 2),
      I('et', ST('ቁም|STOP', { fs: 30, fs2: 22 }), 'Ethiopia: Ge\'ez ቁም above STOP.', 2),
      I('am', ST('ԿԱՆԳ|STOP', { fs: 24, fs2: 22 }), 'Armenia: Armenian above STOP.', 2),
      I('sz ls na za', ST('STOP', { sh: 'ahead' }), 'Southern Africa: a red-bordered triangle with a small stop sign means "stop ahead".', 2),
      I('ae', ST('قف|STOP', { sh: 'ahead' }), 'UAE: the stop-ahead triangle has Arabic too.', 3),
      I('ca us au', ST('', { sh: 'dia' }), 'Yellow diamond with an arrow and a stop sign: "stop ahead" in North America and Australia.', 2),
      I('ca', ST('', { sh: 'dia', bg: 'O' }), 'Canada: orange stop-ahead diamonds at road works.', 3),
      I('mg fr pt es gb it', ST('STOP', { sh: 'old' }), 'Old style: STOP in a white triangle on a red disc. Still seen in Madagascar, and as old signs in France, Spain, Portugal, Italy and the UK.', 3),
      I('fi', ST('', { sh: 'fiold' }), 'Finland (old, 1957-1971): a yellow disc with a red triangle and a hand.', 3),
      I('ru ua', ST('СТОП', { sh: 'plate' }), 'Russia and Ukraine: a white plate saying СТОП (marks where to stop, e.g. at a checkpoint).', 2),
      I('by lt', ST('STOP', { sh: 'plate' }), 'Belarus and Lithuania: a white STOP plate (stop line marker).', 3),
      I('ee', ST('STOPP', { sh: 'plate' }), 'Estonia: STOPP, with a double P.', 3),
      I('kz', ST('ТОҚТА|СТОП', { sh: 'plate' }), 'Kazakhstan: Kazakh ТОҚТА above Russian СТОП.', 3),
      I('sk', ST('STOP|Kontrola', { sh: 'ctl' }), 'Slovakia: a round control-stop sign (customs/police).', 3),
      I('ua', ST('STOP|КОНТРОЛЬ', { sh: 'ctl' }), 'Ukraine: STOP КОНТРОЛЬ, a round checkpoint sign.', 3),
      I('au', ST('STOP', { sh: 'circ' }), 'Australia: round STOP signs are hand-held by school crossing supervisors.', 3),
    ],
  });

  // ======================= YIELD =======================
  const Y = (o = {}) => art('sa-yld', o);
  const TX = (sh, rows, o = {}) => art('sa-txt', { sh, rows, ...o });
  FM_CLUE_SET({
    id: 'yield', name: 'Yield signs', section: 'Signs', icon: '🔻', desc: 'The upside-down triangle: plain almost everywhere, but text, colours and extra plates give countries away.',
    guessQ: 'Which country uses this yield sign?', spotQ: 'Which yield sign would you see in {c}?',
    items: [
      I('bw sz ke ls na rw re za st tn ug bd bt kh cx id il jo kz kg la lb mo my mn om ps ru lk ae al ad at by be bg hr cy cz dk ee fo fr ge de hu it lv li lt lu mt mc me nl mk no pt ro sm rs sk si es sj ch tr ua gb bm ca cw gl pa pm au nz ar br cl co py', Y(), 'A plain red-bordered triangle is used across most of the world. Look for text or colours instead.'),
      I('gr is se fi ax pl rs mk si hr vn', Y({ in: 'Y' }), 'Yellow inside: Greece, Iceland, Sweden, Finland and Åland, Poland, plus some in Serbia, North Macedonia, Slovenia, Croatia (old) and Vietnam.'),
      I('bw na', Y({ in: 'B' }), 'Botswana and Namibia: some yield signs are blue inside, a striking local quirk.', 2),
      I('gh ke ng ug bt cx cc in lk im je gi gb bm au', Y({ tx: 'GIVE|WAY' }), 'GIVE WAY in black: British-influenced countries (Ghana, Kenya, Nigeria, Uganda, India, Sri Lanka, Bhutan), the Crown dependencies and Australia\'s islands.'),
      I('nz pn', Y({ tx: 'GIVE|WAY', tc: 'R' }), 'GIVE WAY in red letters: New Zealand and Pitcairn.', 2),
      I('ng', Y({ tx: 'GIVE|WAY', in: 'Y' }), 'Nigeria: some have GIVE WAY on a yellow background.', 3),
      I('sg', Y({ tx: 'GIVE|WAY', out: 'W' }), 'Singapore: GIVE WAY with a wide white surround.', 2),
      I('ie', Y({ tx: 'YIELD' }), 'Ireland: YIELD in black. The only yield sign in Europe with this word.'),
      I('ie', Y({ tx: 'GÉILL|SLÍ', fs: 17 }), 'Ireland (Gaeltacht): GÉILL SLÍ.', 2),
      I('ie', Y({ tx: 'YIELD|RIGHT|OF WAY', fs: 13 }), 'Ireland: YIELD RIGHT OF WAY.', 3),
      I('us vi as gu mp ug', Y({ tx: 'YIELD', tc: 'R' }), 'YIELD in red: the USA and its territories (Uganda has a few too).'),
      I('pr', Y({ tx: 'CEDA', tc: 'R' }), 'Puerto Rico: US-style sign with CEDA in red.'),
      I('do gt mx pa cr bo pe ec uy ar co', Y({ tx: 'CEDA EL|PASO', fs: 16 }), 'CEDA EL PASO: Spanish-speaking Latin America.'),
      I('gb', Y({ tx: 'ILDIWCH|GIVE WAY', fs: 14 }), 'Wales: bilingual Welsh and English.', 2),
      I('jp', Y({ tx: '徐行', tc: 'B', fs: 22 }), 'Japan: 徐行 ("go slowly") in blue, the Japanese yield sign.'),
      I('jp', Y({ tx: '徐行|SLOW', tc: 'B', fs: 18 }), 'Japan: newer signs add SLOW.'),
      I('kr', Y({ tx: '양 보|YIELD', fs: 16 }), 'South Korea: 양보 with YIELD.'),
      I('hk', Y({ tx: 'GIVE|WAY|讓', fs: 15 }), 'Hong Kong: GIVE WAY with 讓.'),
      I('tw', Y({ tx: '讓', fs: 32 }), 'Taiwan: a single character, 讓.'),
      I('th', Y({ tx: 'ให้ทาง', fs: 24 }), 'Thailand: ให้ทาง.'),
      I('qa', Y({ tx: 'افسح', fs: 24 }), 'Qatar: Arabic افسح.', 2),
      I('ae', Y({ tx: 'افسح الطريق|GIVE|WAY', fs: 13 }), 'UAE: Arabic and English.', 2),
      I('tr', Y({ tx: 'YOL|VER' }), 'Turkey: YOL VER.'),
      I('za cx au nz ca fr', Y({ sym: 'ra' }), 'Yield with roundabout arrows inside: South Africa, Australia, New Zealand, Canada, France.', 2),
      I('re sn mc fr pm', Y({ pl: 'CÉDEZ LE|PASSAGE' }), 'A CÉDEZ LE PASSAGE plate: France and French-speaking places (Réunion, Senegal, Monaco, Saint-Pierre).', 2),
      I('ca', Y({ sym: 'ra', pl: 'VOUS N\'AVEZ PAS|LA PRIORITÉ' }), 'Quebec: "you do not have priority" under a roundabout yield sign.', 3),
      I('my', Y({ pl: 'BERI LALUAN', pbg: 'R', pfg: 'W' }), 'Malaysia: a red BERI LALUAN plate under the triangle.', 2),
      I('cc', Y({ tx: 'GIVE|WAY', pl: 'KASI JALAN', pbg: 'R', pfg: 'W' }), 'Cocos Islands: GIVE WAY with a Malay KASI JALAN plate.', 3),
      I('ph', Y({ pl: 'MAGBIGAY|DAAN' }), 'Philippines: a MAGBIGAY DAAN plate.', 2),
      I('qa', Y({ pl: 'Give Way' }), 'Qatar: a small Give Way plate under the sign.', 3),
      I('gb', Y({ tx: 'GIVE|WAY', pl: '150 yds', pbg: 'Y' }), 'UK: distance in yards on a plate.', 3),
      I('ca us pr au cl co', Y({ sh: 'dia' }), 'Yield-ahead diamond: yellow, with an arrow above a small yield triangle.', 2),
      I('ca', Y({ tx: 'YIELD', in: 'Y', bd: 'K' }), 'Canada (old): a yellow triangle with a black border and YIELD.', 3),
      I('au', Y({ tx: 'GIVE|WAY', out: 'Y' }), 'Queensland: a give-way sign with a yellow surround.', 3),
      I('je', TX('sq', [['FILTER', 26], ['IN', 26], ['TURN', 26]]), 'Jersey: FILTER IN TURN signs at junctions.', 2),
      I('ca', TX('tall', [['V', 34], ['YIELD TO', 13], ['BICYCLES', 13]]), 'Canada: a white sign with YIELD TO BICYCLES.', 3),
      I('ca', TX('tall', [['YIELD TO', 11], ['TRAFFIC IN', 11], ['ROUNDABOUT', 11], ['CÉDER LE', 9], ['PASSAGE', 9]]), 'Canada: bilingual roundabout yield plates.', 3),
      I('us', TX('tall', [['LEFT TURN', 13], ['YIELD', 15], ['ON FLASHING', 11], ['YELLOW', 11], ['ARROW', 11]]), 'USA: LEFT TURN YIELD ON FLASHING YELLOW ARROW.', 3),
      I('au', TX('sq', [['GIVE WAY', 20], ['TO', 16], ['PEDESTRIANS', 16]]), 'Australia: GIVE WAY TO PEDESTRIANS.', 2),
      I('au', TX('sq', [['PEDESTRIANS', 16], ['GIVE WAY', 18], ['TO VEHICLES', 16]], { bg: 'Y' }), 'Australia: yellow PEDESTRIANS GIVE WAY TO VEHICLES.', 3),
      I('au', TX('sq', [['GIVE WAY', 20], ['TO TRAMS', 20]]), 'Australia (Melbourne, Adelaide): GIVE WAY TO TRAMS.', 3),
      I('au', TX('sq', [['GIVE', 22], ['WAY', 22], ['WHEN', 22], ['MERGING', 22]]), 'Australia: GIVE WAY WHEN MERGING.', 3),
      I('nz', TX('wide', [['GIVE WAY', 32, 'R']], { bd: 'R' }), 'New Zealand: a rectangular red-bordered GIVE WAY plate.', 2),
      I('nz', TX('tall', [['GIVE WAY', 15, 'R'], ['WHEN', 15], ['TURNING', 15], ['LEFT', 15]], { bd: 'R' }), 'New Zealand: GIVE WAY WHEN TURNING LEFT.', 3),
      I('ng', TX('sq', [['GIVE WAY TO', 17, 'W'], ['PEDESTRIAN', 17, 'W'], ['CROSSING', 17, 'W']], { bg: 'B', bd: 'W' }), 'Nigeria: blue GIVE WAY TO PEDESTRIAN CROSSING signs.', 3),
      I('tr', TX('tall', [['SAĞA', 13], ['DÖNÜŞTE', 13], ['YAYAYA', 13], ['YOL VER', 13], ['V', 30]], { bg: 'Y' }), 'Turkey: yellow "give way to pedestrians when turning" signs.', 3),
    ],
  });

  // ======================= CHEVRONS =======================
  const CV = (bg, fg, n = 1, o = {}) => art('sa-chev', { bg, fg, n, ...o });
  FM_CLUE_SET({
    id: 'chevrons', name: 'Chevrons', section: 'Signs', icon: '❯', desc: 'The arrow boards on bends: single big chevrons or long boards, in many colours.',
    guessQ: 'Which country uses this chevron sign?', spotQ: 'Which chevron sign would you see in {c}?',
    items: [
      I('bw sz ls na za jo ph ae at ba be bg hr cy cz de fo hu xk lt mk nl pl ro sk si es tr ua cw gl jp', CV('W', 'R'), 'Red chevron on white: southern Africa and most of Central and Eastern Europe, plus Germany, the Benelux and Turkey.'),
      I('ar', CV('W', 'R'), 'Argentina: red on white, unusual in the Americas.', 2),
      I('mn qa ru it ge hu dk at ca', CV('R', 'W'), 'White chevron on red: Russia, Mongolia, Georgia, Italy (some), Hungary, Denmark, Austria, and Quebec in Canada.'),
      I('bd cx np al gr it xk me mt si ch au nz', CV('K', 'W'), 'White chevron on black: Greece, Italy, Switzerland, Malta, the western Balkans, Bangladesh, Australia and New Zealand.'),
      I('kh jp fi is ie lu no pt tr br fo ng', CV('K', 'Y'), 'Yellow chevron on black: Norway, Finland, Iceland, Ireland, Portugal, Luxembourg, Brazil, Cambodia.'),
      I('ke ls za la mo my vn ca gt us as au gu nz cl co ec pe jp', CV('Y', 'K'), 'Black chevron on yellow: North America, much of Latin America, Australia/NZ and Southeast Asia.'),
      I('in id jp kz my om sg kr tw th gi cr do mx pr vi au bo co pe uy', CV('O', 'K'), 'Black chevron on orange: very common in Asia (India, Japan, Korea, Taiwan, Thailand, Singapore) and Latin America (Mexico, Uruguay). Gibraltar too.'),
      I('re tn lb fr es', CV('B', 'W'), 'White chevron on blue: France (and Réunion), Spain, Tunisia, Lebanon.'),
      I('jp at hr cz me sm', CV('Y', 'R'), 'Red chevron on yellow: Austria, Croatia, Czechia, Montenegro, San Marino, Japan.', 2),
      I('at sk ch', CV('#c8e63c', 'R'), 'Red chevron on fluorescent yellow-green: Austria, Slovakia, Switzerland (newer signs).', 2),
      I('se lu', CV('B', 'Y'), 'Yellow chevron on blue: Sweden. Luxembourg has some too.'),
      I('se', CV('R', 'Y'), 'Sweden: newer yellow-on-red chevrons.', 3),
      I('id au rs', CV('W', 'K'), 'Black chevron on white: Serbia, some in Indonesia and Australia.', 2),
      I('au', CV('W', 'G'), 'Australia: green chevrons on white (some states).', 3),
      I('lk tr', CV('K', 'R'), 'Red chevron on black: Sri Lanka and some in Turkey.', 3),
      I('ug hk il ph ae im je es gb bm nz ch', CV('K', 'W', 4), 'Long black board with white chevrons: UK and Crown dependencies, Spain, Israel, Hong Kong, Philippines, NZ.'),
      I('hk ug gb', CV('K', 'W', 4, { fr: 'Y' }), 'Black board with white chevrons and a yellow frame: Hong Kong, Uganda, UK.', 2),
      I('bw is ie qa', CV('K', 'Y', 5), 'Long black board with yellow chevrons: Iceland, Ireland, Botswana, Qatar.', 2),
      I('gh in kr ca st ug', CV('Y', 'K', 4), 'Long yellow board with black chevrons: Ghana, India, Korea, Canada.', 2),
      I('ng rw sn al bg ee fr lv lu es bm kg ae', CV('W', 'R', 5), 'Long red-and-white striped chevron board: France, Spain, Baltics, Bulgaria, Albania, Senegal, Rwanda.'),
      I('kz lt', CV('W', 'R', 6, { bi: 1 }), 'Two-way red-and-white board (chevrons pointing both ways): Kazakhstan, Lithuania.', 2),
      I('at', CV('W', 'R', 2, { bi: 1 }), 'Austria: a short two-way board for T-junctions.', 3),
      I('li', CV('K', 'W', 6, { bi: 1 }), 'Liechtenstein: a two-way black-and-white board.', 3),
      I('sn qa ad pa ar', CV('B', 'W', 5), 'Long blue-and-white chevron board: Andorra, Senegal, Qatar, Panama, Argentina.', 2),
      I('ng qa au', CV('Y', 'R', 4), 'Red-and-yellow chevron board: Nigeria, Qatar, Australia.', 3),
      I('hu ca us', CV('W', 'K', 4), 'White board with black chevrons: Hungary, Canada, USA.', 2),
      I('om', CV('O', 'K', 5), 'Oman: long orange boards with black chevrons.', 2),
      I('au', CV('W', 'G', 4), 'Australia: green-and-white chevron boards.', 3),
      I('au', CV('Y', 'B', 4), 'Australia: blue chevrons on yellow (some councils).', 3),
    ],
  });

  // ======================= SPEED =======================
  const SP = (n, o = {}) => art('sa-spd', { n: String(n), ...o });
  const PN = (c, o = {}) => art('sa-pan', { c: canon(c), ...o });
  const GEN = SP(50);
  FM_CLUE_SET({
    id: 'speed', name: 'Speed limit signs', section: 'Signs', icon: '🚦', desc: 'The everyday maximum-speed sign: red ring or rectangle, units, numerals, backing boards.',
    guessQ: 'Which country uses this speed limit sign?', spotQ: 'Which speed limit sign would you see in {c}?',
    items: [
      I('bw gh ke ls mg na ng rw re sn za st tn ug sz bd bt kh cn hk in il jo kz kg la lb mo mn ph ru kr th ae om qa id al ad at be ba bg hr cy cz dk ee fr ge de gi gr hu is im it je xk lv li lt lu mt mc me nl mk no pl pt ro sm rs sk si es ch tr ua gb cw do ar cl co py gl pm nz', GEN, 'A white disc with a red ring is the norm almost everywhere outside North America. The UK, Isle of Man and Jersey use the same sign but in mph.'),
      I('fi se ax', SP(80, { bg: 'Y' }), 'Yellow inside the red ring: Sweden, Finland and Åland use this as their normal speed sign.'),
      I('is', SP(80, { bg: 'Y' }), 'Iceland has some yellow-backed speed signs too (mostly older ones).', 2),
      I('bw', SP(60, { bg: 'B', fg: 'W' }), 'Botswana: some speed signs are blue inside with white numbers.', 2),
      I('za', SP(60, { bg: 'B', fg: 'W' }), 'South Africa: old speed signs were blue inside, like Botswana\'s.', 3),
      I('jp', SP(40, { fg: 'B', rw: 0.12 }), 'Japan: blue numbers inside a thin red ring.'),
      I('tw', SP(50, { ring: 'DR', rw: 0.22 }), 'Taiwan: a very thick dark red ring.'),
      I('tw', art('sa-txt', { sh: 'xtall', rows: [['限', 22], ['速', 22], ['30', 26], ['公', 22], ['里', 22]] }), 'Taiwan: vertical 限速30公里 plates ("speed limit 30 km").', 3),
      I('ie br uy', SP(60, { sub: 'km/h' }), 'km/h written under the number: Ireland (since 2005), Brazil and Uruguay.'),
      I('ng mt', SP(60, { sub: 'km/h' }), 'km/h under the number also appears in Nigeria and Malta.', 2),
      I('dk fo', SP(50, { sub: 'km' }), 'A small "km" under the number: Denmark and the Faroe Islands.'),
      I('be', SP(50, { sub: 'km' }), 'Belgium: "km" under the number on some signs.', 2),
      I('lk', SP(50, { sub: 'kmph' }), 'Sri Lanka: "kmph" under the number.'),
      I('pe pa ng', SP(35, { sub: 'KPH' }), 'KPH under the number: Peru, Panama, Nigeria.', 2),
      I('id', SP(40, { sup: 'km' }), 'Indonesia: a small superscript "km" next to the number.'),
      I('my', SP(60, { pl: 'km/j' }), 'Malaysia: a separate km/j ("km per hour" in Malay) plate under the sign.'),
      I('om ae qa', SP(80, { ar: '٨٠' }), 'Eastern Arabic numerals above Western ones, split by a line: Oman, UAE, Qatar.'),
      I('bd', SP('৪০'), 'Bangladesh: Bengali numerals.', 2),
      I('bd', PN({ n: '50' }, { sh: 'sq', pbg: 'B', pbd: 'W', tc: 'W', top: 'SPEED LIMIT', bot: 'km/h' }), 'Bangladesh: blue SPEED LIMIT boards.', 3),
      I('au cx', SP(60, { back: 'rect' }), 'Australia (and Christmas Island): the ring sits on a tall white rectangle.'),
      I('sg', SP(50, { back: 'sq', rw: 0.12 }), 'Singapore: a thin ring on a white rounded square.'),
      I('li ch', SP(50, { arc: 'GENERELL' }), 'GENERELL on the ring: the general limit in towns, Liechtenstein and German-speaking Switzerland.', 2),
      I('ch', SP(50, { arc: 'Limite générale' }), 'Limite générale: French-speaking Switzerland.', 2),
      I('ch', SP(50, { arc: 'Limita generala' }), 'Limita generala: Romansh-speaking Graubünden, Switzerland.', 3),
      I('mx pa ec', PN({ n: '60', sub: 'km/h' }, { sh: 'sq' }), 'A ring with km/h on a white square board: Mexico, Panama, Ecuador.'),
      I('cr gt pa bo pe ec', PN({ n: '40' }, { bot: 'VELOCIDAD|MAXIMA' }), 'VELOCIDAD MAXIMA under the ring: Central America and the Andes (Costa Rica, Guatemala, Bolivia, Peru, Ecuador).'),
      I('cl ar', PN({ n: '40' }, { bot: 'VELOCIDAD|MAXIMA' }), 'Chile and Argentina also have some VELOCIDAD MAXIMA boards.', 2),
      I('br', PN({ n: '70' }, { sh: 'wide', left: 'VELOCIDADE|MÁXIMA' }), 'Brazil: VELOCIDADE MÁXIMA boards beside the ring.', 2),
      I('ec', art('sa-txt', { sh: 'tall', rows: [['VELOCIDAD', 13], ['LIMITE', 15], ['40', 52]], bb: ['km/h', 'K', 'W'] }), 'Ecuador: VELOCIDAD LIMITE rectangles with a black km/h band.', 2),
      I('us vi as gu mp', TX('tall', [['SPEED', 20], ['LIMIT', 20], ['55', 58]]), 'SPEED LIMIT on a white rectangle: the USA and its territories. Numbers are in mph.'),
      I('us', TX('tall', [['SPEED', 22], ['45', 64]]), 'Oregon: just SPEED, without the word LIMIT.', 2),
      I('us', TX('tall', [['SPEED', 20], ['LIMIT', 20], ['35', 58]], { bg: '#d4f03c' }), 'Alaska: some fluorescent yellow-green speed limit signs.', 3),
      I('us', TX('tall', [['CITY', 16], ['SPEED', 16], ['LIMIT', 16], ['25', 50]]), 'USA: CITY SPEED LIMIT (New York and elsewhere).', 3),
      I('pr', TX('tall', [['VELOCIDAD', 14], ['MAXIMA', 16], ['45', 58]]), 'Puerto Rico: US-style rectangle in Spanish, VELOCIDAD MAXIMA.'),
      I('ca', TX('tall', [['MAXIMUM', 16], ['80', 62]]), 'Canada: MAXIMUM above the number, on a white rectangle.'),
      I('ca', TX('tall', [['MAXIMUM', 16], ['80', 52], ['km/h', 18]]), 'Canada (BC, Atlantic provinces): MAXIMUM with km/h underneath.'),
      I('ca', TX('tall', [['MAXIMUM', 16], ['80', 56]], { bb: ['km/h', 'K', 'W'] }), 'Ontario: km/h in a black band at the bottom.'),
      I('ca', TX('tall', [['MAXIMUM', 16], ['70', 50]], { bb: ['BEGINS', 'K', 'W'] }), 'Ontario: a black BEGINS band where a new limit starts.', 3),
      I('ca', TX('tall', [['60', 60, 'W'], ['MAXIMUM', 13, 'W']], { bg: 'K', bd: 'W' }), 'Canada: rare black speed signs with white text.', 3),
      I('ca', TX('tall', [['60', 66]], { bg: 'Y', bb: ['km/h', 'K', 'Y'] }), 'Ontario: yellow speed signs (school and community safety zones).', 3),
      I('ls', TX('sq', [['SPEED LIMIT', 18, 'W'], ['40', 56, 'W'], ['KPH', 18, 'W']], { bg: '#6b4a2e', bd: 'W' }), 'Lesotho: brown SPEED LIMIT boards in some towns.', 3),
      I('at', SP(140), 'Austria: 140 km/h on some motorway sections, the highest posted limit in Europe.', 2),
      I('fr hr nl al mk rs sk', SP(130), '130: a common motorway limit in France, Croatia, the Netherlands, Serbia, Slovakia, Albania, North Macedonia (and others).', 2),
      I('tr', SP(82), 'Turkey: odd limits like 82 appear on some motorways.', 3),
    ],
  });

  const ZN = (word, pos, codes, n, tier, o = {}) => [
    I(codes, PN({ n: '30', ...(o.c || {}) }, { [pos]: word, ...(o.p || {}) }), n, tier),
    I(codes, PN({ n: '30', ...(o.c || {}) }, { [pos]: word, end: 1, ...(o.p || {}) }), 'End of zone: ' + n.replace(/^[^:]*: /, ''), Math.min(3, tier + 1)),
  ];
  FM_CLUE_SET({
    id: 'speed-end', name: 'End & zone speed signs', section: 'Signs', icon: '🚫', desc: 'How a limit ends (bars, a band, one thin line) and how zones are labelled (ZONE, ZONA, CONA, ЗОНА, Sone...).',
    guessQ: 'Which country uses this sign?', spotQ: 'Which of these signs would you see in {c}?',
    items: [
      I('gh de dk ge kz lv lt lu mt nl no es lk mn gl hr li', SP(50, { end: 'bars', g: 1 }), 'End of limit: grey number crossed by thin black bars. The standard European design.'),
      I('ke si me ch ua', SP(60, { end: 'bars' }), 'End of limit with a black (not grey) number under the bars: Slovenia, Montenegro, Switzerland, Ukraine, Kenya.', 2),
      I('at fr re be pt rs', SP(70, { end: 'band' }), 'End of limit with one thick black band: Austria, France, Belgium, Portugal, Serbia.'),
      I('it pl tr sk ro', SP(30, { end: 'slash', g: 1 }), 'End of limit with a single thin line over a grey number: Italy, Poland, Turkey, Slovakia, Romania.'),
      I('ax fi', SP(50, { end: 'bars', g: 1, bg: 'Y' }), 'Yellow end-of-limit sign: Åland and Finland.', 2),
      I('li ch', SP(50, { arc: 'GENERELL', end: 'bars' }), 'End of the GENERELL town limit: Liechtenstein, Switzerland.', 2),
      I('gb au', SP('', { end: 'band' }), 'A white disc with a black diagonal band: the UK national speed limit (60/70 mph). Australia used it as a de-restriction sign.'),
      I('kr', PN({ n: '30', end: 'red' }, { sh: 'sq', bot: '해제' }), 'South Korea: a red slash and 해제 ("released") end a limit.', 3),
      I('il', PN({ n: '30', end: 'slash' }, { sh: 'sq', pbg: 'B', pbd: 'W' }), 'Israel: zone limits are on blue square boards, crossed out at the end.', 3),
      I('au', TX('tall', [['END', 22], ['O', 66, '80']]), 'Australia: END above the speed circle.', 2),
      I('us', TX('tall', [['END', 22], ['40', 52], ['SPEED', 20]]), 'USA: END ... SPEED limit plates.', 3),
      ...ZN('ZONE', 'top', 'fr be nl ch re', 'ZONE above the circle: France, Belgium, the Netherlands, Switzerland.', 1),
      ...ZN('ZONE', 'bot', 'de at gb', 'ZONE below the circle: Germany, Austria, the UK.', 1),
      ...ZN('ZONA', 'top', 'es pt it lt', 'ZONA above the circle: Spain, Portugal, Italy, Lithuania.', 1),
      ...ZN('ZONA', 'bot', 'lv hr ro', 'ZONA below the circle: Latvia, Croatia, Romania.', 2),
      ...ZN('ZÓNA', 'top', 'sk', 'ZÓNA with an accent: Slovakia.', 2),
      ...ZN('CONA', 'top', 'si', 'CONA: Slovenia.', 1),
      ...ZN('Sone', 'top', 'no', 'Sone: Norway.', 1),
      ...ZN('ALA', 'top', 'ee', 'ALA: Estonia.', 2),
      ...ZN('øki', 'bot', 'fo', 'øki: the Faroe Islands.', 2),
      ...ZN('ЗОНА', 'top', 'ru bg ua', 'ЗОНА above: Russia, Bulgaria, Ukraine.', 1),
      ...ZN('ЗОНА', 'bot', 'mk', 'ЗОНА below: North Macedonia.', 2),
      ...ZN('ÖVEZET', 'bot', 'hu', 'ÖVEZET: Hungary.', 1),
      ...ZN('', 'top', 'pl', 'Poland: a plain white square with the circle and no word (sometimes STREFA).', 1, { p: { sh: 'sq' } }),
      ...ZN('', 'top', 'fi is', 'Finland and Iceland: zone signs are yellow squares.', 2, { c: { bg: 'Y' }, p: { sh: 'sq', pbg: 'Y' } }),
      I('lu', PN({ n: '30' }, { top: 'ZONE', pbg: 'Y' }), 'Luxembourg: yellow ZONE boards.', 2),
      I('fr pm', PN({ n: '30' }, { top: 'FIN DE ZONE', end: 1, fs: 12 }), 'FIN DE ZONE written at the top: France and Saint-Pierre.', 2),
      I('gb', PN({ n: '20' }, { bot: 'PARTH|ZONE' }), 'Wales: 20 PARTH ZONE.', 3),
      I('gb', PN({ n: '20', end: 'bars' }, { top: 'Zone', bot: 'ENDS' }), 'UK: "Zone ENDS".', 3),
      I('gl', TX('sq', [['max', 18, 'W'], ['30', 52, 'W'], ['km', 18, 'W'], ['Zone', 18, 'W']], { bg: 'B', bd: 'W' }), 'Greenland: blue "max 30 km Zone" boards.', 2),
      I('se', TX('sq', [['max', 20, 'W'], ['30', 56, 'W'], ['km/tim', 20, 'W']], { bg: 'B', bd: 'W' }), 'Sweden: blue "max 30 km/tim" low-speed street signs.', 2),
      I('tr', PN({ n: '50' }, { pbg: 'B', pbd: 'W', tc: 'W', top: 'Hız Sınırı|Bölgesi', fs: 13 }), 'Turkey: blue "Hız Sınırı Bölgesi" (speed limit zone) boards.', 2),
    ],
  });

  const YW = '#c8e63c';
  FM_CLUE_SET({
    id: 'speed-other', name: 'Other speed signs', section: 'Signs', icon: '⏱', desc: 'Minimum, advisory, road-works, exit, ahead, school and truck speed signs.',
    guessQ: 'Which country uses this speed sign?', spotQ: 'Which speed sign would you see in {c}?',
    items: [
      // minimum
      I('id za mo tw th fr ge pt ar gb ro', SP(60, { bg: 'B', ring: 'B', fg: 'W' }), 'Minimum speed: a blue disc with a white number (Indonesia, South Africa, Macau, Taiwan, Thailand, France, Portugal...).', 2),
      I('ae', SP(60, { bg: 'B', ring: 'B', fg: 'W', ar: '٦٠' }), 'UAE: blue minimum-speed signs with both kinds of numerals.', 3),
      I('kr', SP(50, { sub: '———' }), 'South Korea: an underlined number in a red ring is a minimum speed.', 3),
      I('us', TX('sq', [['MINIMUM', 26], ['40', 60]]), 'USA: MINIMUM speed plates on freeways.', 2),
      I('ca', TX('tall', [['60', 58], ['MINIMUM', 15]]), 'Canada: number above MINIMUM.', 3),
      // advisory
      I('nl dk fi', TX('sq', [['50', 66, 'W'], ['km/h', 24, 'W']], { bg: 'B', bd: 'W' }), 'Advisory speed on a blue square with km/h: Netherlands, Denmark, Finland.', 2),
      I('es pt si rs ru mk lv sk ge', TX('sq', [['60', 84, 'W']], { bg: 'B', bd: 'W' }), 'Advisory speed as a white number on a blue square: Spain, Portugal, the Balkans, Russia, Latvia, Slovakia, Georgia.', 2),
      I('it', TX('sq', [['80', 84, 'W']], { bg: 'G', bd: 'W' }), 'Italy: green squares give advisory speeds on motorways.', 3),
      I('is', PN({ n: '30', ring: 'W', bg: 'B', fg: 'W' }, { sh: 'sq', pbg: 'B', pbd: 'W' }), 'Iceland: advisory speeds in a white ring on blue.', 2),
      I('dk fo', TX('sq', [['70', 72], ['km', 24]]), 'Denmark and the Faroes: a black number on a plain white square is an advisory speed.', 2),
      I('no', TX('sq', [['30', 68], ['km/t', 24]]), 'Norway: white "km/t" signs give a recommended speed.', 3),
      I('au cx ca', TX('sq', [['25', 72], ['km/h', 24]], { bg: 'Y' }), 'Yellow square with km/h: advisory speed in Australia (and Canada).'),
      I('nz', TX('wide', [['55', 74]], { bg: 'Y' }), 'New Zealand: advisory speeds are just a number on a yellow board.'),
      I('us as', TX('sq', [['25', 72], ['MPH', 24]], { bg: 'Y' }), 'USA: yellow MPH advisory plates.'),
      I('nz au', TX('vwide', [['<<<<  65', 44]], { bg: 'Y' }), 'Chevron boards with the advisory speed on them: New Zealand and Victoria (Australia).', 2),
      I('my', TX('wide', [['KURANGKAN', 24], ['LAJU', 24], ['60 km/j', 20]], { bg: 'Y' }), 'Malaysia: KURANGKAN LAJU ("reduce speed").', 2),
      I('th', TX('sq', [['30', 70], ['กม.', 28]], { bg: 'O' }), 'Thailand: orange advisory signs with กม. (km).', 2),
      I('th', TX('vwide', [['ลดความเร็ว  30', 30]], { bg: 'Y' }), 'Thailand: long yellow "reduce speed" boards (also at schools).', 2),
      I('om kh', TX('wide', [['30km/hr', 44]]), 'Oman and Cambodia: plain white "km/hr" boards.', 3),
      // road works / temporary
      I('hr mk si es rs ro bg ad lv me za sz tn fi se ax', SP(40, { bg: 'Y' }), 'Yellow inside the ring: road works or temporary limits in much of Europe and southern Africa (but normal signs in Sweden and Finland).', 2),
      I('kz ru qa ge', SP(50, { bg: 'O' }), 'Orange-filled speed sign: road works in Kazakhstan, Russia, Georgia, Qatar.', 2),
      I('no ae ge', SP(50, { bg: YW }), 'Fluorescent yellow-green fill: road works in Norway, the UAE and Georgia.', 3),
      I('bg tr', PN({ n: '70' }, { sh: 'sq', pbg: 'Y' }), 'Speed circle on a yellow square: road works in Bulgaria and Turkey.', 2),
      I('my', SP(30, { bg: 'O', pl: 'km/j', pbg: 'O' }), 'Malaysia: road-works speed signs are orange, with an orange km/j plate.', 2),
      I('au', TX('xtall', [['O', 62, '40'], ['ROAD', 15], ['WORK', 15]]), 'Australia: ROAD WORK under the speed circle.', 2),
      // exit / ramp
      I('ca', TX('tall', [['EXIT', 22], ['50', 54], ['km/h', 18]], { bg: 'Y' }), 'Canada: yellow EXIT speed signs in km/h.'),
      I('ca', TX('tall', [['SORTIE', 20], ['35', 54], ['km/h', 18]], { bg: 'Y' }), 'Quebec: SORTIE.', 2),
      I('ca', TX('tall', [['EXIT', 15], ['SORTIE', 15], ['50', 46], ['km/h', 15]], { bg: 'Y' }), 'Canada: bilingual EXIT/SORTIE plates (Alberta, Manitoba).', 3),
      I('ca', TX('tall', [['RAMP', 17], ['SPEED', 17], ['40', 46], ['km/h', 15]], { bg: 'Y' }), 'Newfoundland and Labrador: RAMP SPEED.', 3),
      I('au', TX('tall', [['EXIT', 17], ['SPEED', 17], ['60', 46], ['km/h', 15]], { bg: 'Y' }), 'Australia: EXIT SPEED in km/h.', 2),
      I('ph', TX('tall', [['EXIT', 17], ['SPEED', 17], ['40', 44], ['Kph', 15]]), 'Philippines: white EXIT SPEED boards in Kph.', 3),
      I('ca', TX('tall', [['EXIT', 17], ['SPEED', 17], ['40', 52]]), 'Canada: white EXIT SPEED plates.', 3),
      I('us', TX('tall', [['30', 56], ['MPH', 20]], { bg: 'Y', tb: ['EXIT', 'Y', 'K', 24] }), 'USA: yellow EXIT ... MPH plates.'),
      I('us', TX('tall', [['35', 56], ['MPH', 20]], { bg: 'Y', tb: ['RAMP', 'Y', 'K', 24] }), 'USA: yellow RAMP ... MPH plates.'),
      I('dk fo', art('sa-dkx', { n: '45' }), 'Denmark: a white square with a red curving band shows the exit speed.', 2),
      // ahead
      I('us', TX('dia', [['^', 22], ['SPEED', 10], ['LIMIT', 10], ['45', 26]], { bg: 'Y' }), 'USA: a yellow diamond warns of a lower speed limit ahead.', 2),
      I('us', TX('tall', [['55', 56], ['ZONE', 20], ['AHEAD', 20]]), 'USA: SPEED ZONE AHEAD.', 3),
      I('ca', TX('tall', [['^', 34], ['60', 58]]), 'Canada: an arrow above the number = new limit ahead.', 2),
      I('ca', TX('dia', [['MAXIMUM', 10], ['70', 34]], { bg: 'Y' }), 'Canada: a MAXIMUM sign inside a yellow diamond.', 3),
      I('au', TX('tall', [['O', 62, '60'], ['AHEAD', 20]]), 'Australia: AHEAD under the speed circle.', 2),
      I('nz', TX('dia', [['O', 64, '30']], { bg: 'Y' }), 'New Zealand: a speed circle in a yellow diamond means the limit is ahead.', 2),
      I('nz', TX('wide', [['30 km/h AHEAD', 26]]), 'New Zealand: "30 km/h AHEAD" boards.', 3),
      I('hk', TX('xtall', [['Ahead', 13, 'W'], ['前面', 22, 'W'], ['50', 38, 'W'], ['km/h', 13, 'W']], { bg: 'R', bd: 'W' }), 'Hong Kong: red bilingual "Ahead" plates.', 3),
      I('gb', TX('xtall', [['O', 58, '30'], ['\\  \\  \\', 34]]), 'UK: countdown plates (with one, two or three bars) before a lower limit.', 3),
      // school
      I('us', TX('tall', [['SPEED', 14], ['LIMIT', 14], ['15', 44], ['WHEN', 11], ['FLASHING', 11]], { tb: ['SCHOOL', YW, 'K', 18] }), 'USA: SCHOOL SPEED LIMIT signs with a fluorescent top.', 2),
      I('pr', TX('tall', [['VELOCIDAD', 12], ['MAXIMA', 12], ['15', 44], ['6AM-7PM', 12]], { tb: ['ESCUELA', YW, 'K', 18] }), 'Puerto Rico: ESCUELA school-speed signs.', 3),
      I('au', TX('tall', [['O', 46, '40'], ['8-9.30 AM', 12], ['2.30-4 PM', 12], ['SCHOOL DAYS', 11]], { tb: ['SCHOOL ZONE', 'Y', 'K', 20] }), 'Australia: SCHOOL ZONE signs with times and SCHOOL DAYS.', 2),
      I('nz', TX('tall', [['O', 46, '40'], ['WHEN', 12], ['CHILDREN', 12], ['PRESENT', 12]], { tb: ['SCHOOL ZONE', YW, 'K', 20] }), 'New Zealand: 40 WHEN CHILDREN PRESENT.', 2),
      I('my', TX('tall', [['SEKOLAH', 15], ['HAD LAJU', 15], ['30', 44], ['km/j', 15]], { bg: '#f2b01e' }), 'Malaysia: SEKOLAH HAD LAJU (school speed limit).', 2),
      I('tr', PN({ n: '30' }, { pbg: 'Y', top: 'OKUL|BÖLGESİ', fs: 13 }), 'Turkey: OKUL BÖLGESİ (school zone).', 2),
      I('mn', PN({ n: '20' }, { pbg: YW, bot: 'СУРГУУЛЬ|ОРЧИМ', fs: 11 }), 'Mongolia: fluorescent school-zone boards.', 3),
      I('ec', PN({ n: '30', sub: 'km/h' }, { top: 'ZONA|ESCOLAR', fs: 13 }), 'Ecuador: ZONA ESCOLAR.', 3),
      I('qa', PN({ n: '30' }, { pbg: 'Y', bot: 'مدرسة|School' }), 'Qatar: yellow school boards in Arabic and English.', 3),
      // vehicles
      I('jo ae in', SP('', { split: ['80', '100'] }), 'A circle split in two, with a truck/bus limit and a car limit: Jordan, UAE, India.', 2),
      I('om', SP(120, { veh: 'car' }), 'Oman: a car (or truck) symbol under the number.', 3),
      I('us', TX('sq', [['TRUCKS', 28], ['60', 66]]), 'USA: separate TRUCKS limits.', 2),
      I('ca', TX('tall', [['TRUCKS', 14], ['SPEED', 14], ['MAXIMUM', 14], ['30', 46]]), 'Canada: TRUCKS SPEED MAXIMUM.', 3),
      I('au', TX('wide', [['OO', 56, '40', '60'], ['TRUCKS & BUSES    ALL OTHERS', 11]]), 'New South Wales: separate limits for trucks and buses.', 3),
      I('cl', TX('wide', [['OO', 58, '90', '100'], ['CAMIONES       BUSES', 12]]), 'Chile: separate limits for trucks (CAMIONES) and buses.', 3),
      I('br', TX('xtall', [['O', 46, '110'], ['LEVES', 11], ['O', 46, '90'], ['PESADOS', 11]]), 'Brazil: light (LEVES) and heavy (PESADOS) vehicle limits.', 2),
      I('pe', TX('wide', [['VELOCIDAD MAXIMA', 14], ['OOO', 48, '100', '90', '80'], ['AUTO     BUS     CAMION', 11]]), 'Peru: three limits on one board (car, bus, truck).', 3),
      I('us', TX('sq', [['45', 72, 'W']], { bg: 'K', bd: 'W', tb: ['NIGHT', 'K', 'W', 26] }), 'USA: black NIGHT speed limits.', 3),
      // cameras, weather, misc
      I('gb', TX('xtall', [['CAM', 40, 'W'], ['O', 56, '30']], { bg: 'B', bd: 'W' }), 'UK: blue speed camera signs with a speed circle.', 2),
      I('au', TX('sq', [['SPEED CAMERA', 16, 'B'], ['CAM', 30, 'B'], ['O', 56, '60']]), 'Australia: SPEED CAMERA warning boards.', 2),
      I('au', TX('sq', [['HEAVY FINES', 16, 'B'], ['LOSS OF LICENCE', 11, 'B'], ['O', 58, '80']]), 'New South Wales: HEAVY FINES boards.', 3),
      I('es', PN({ n: '50' }, { bot: 'VELOCIDAD|CONTROLADA|POR RADAR', fs: 10 }), 'Spain: "speed checked by radar" boards.', 2),
      I('es', PN({ n: '20' }, { top: 'ATENCIÓN', bot: 'PRIORIDAD|PEATONAL', fs: 11 }), 'Spain: PRIORIDAD PEATONAL (pedestrian priority) streets.', 3),
      I('ro', TX('xtall', [['O', 48, '130'], ['O', 48, '80']], { bg: 'G', bd: 'W' }), 'Romania: green motorway boards with dry and wet limits.', 3),
      I('au', TX('xtall', [['O', 54, '90'], ['WHEN', 12], ['RAINING', 12], ['HERE', 12]]), 'Australia: WHEN RAINING HERE.', 3),
      I('ar', TX('sq', [['EN CASO DE', 16], ['NIEBLA', 16], ['O', 58, '40']], { bg: 'O' }), 'Argentina: a limit for fog (EN CASO DE NIEBLA).', 3),
      I('no', SP(10, { ring: 'K' }), 'Norway: black-ringed signs on private roads.', 3),
      I('gb', SP(20, { ring: 'G' }), 'Scotland/UK: "Twenty\'s Plenty" signs with a green ring.', 3),
      I('gb', TX('wide', [['Max speed  20', 34]]), 'UK: "Max speed" plates on private roads and car parks.', 3),
      I('au cx', TX('tall', [['O', 64, '40'], ['AREA', 22]]), 'Australia: AREA under the circle marks an area-wide limit.', 2),
      I('au', TX('tall', [['END', 18], ['O', 50, '40'], ['AREA', 18]]), 'Australia: end of an area limit.', 3),
      I('au cx', TX('tall', [['O', 50, '40'], ['KIDS', 28], ['LOCAL TRAFFIC', 10], ['AREA', 10]]), 'Australia: LOCAL TRAFFIC AREA.', 3),
      I('au', TX('tall', [['O', 46, '10'], ['SHARED', 14], ['ZONE', 14], ['KIDS', 26]]), 'Australia: SHARED ZONE.', 3),
      I('fr lu ch', TX('sq', [['KIDS', 60, 'W'], ['O', 44, '20']], { bg: 'B', bd: 'W' }), 'Blue "meeting zone" signs with 20: France, Luxembourg, Switzerland.', 3),
      I('nz', TX('tall', [['O', 52, '30'], ['City', 16, 'W'], ['Centre', 16, 'W']], { bg: 'B', bd: 'W' }), 'New Zealand: blue locality boards with a speed circle.', 3),
      I('nz', TX('tall', [['O', 50, '40'], ['MOTORWAY', 12, 'W'], ['ENDS', 14, 'W']], { bg: 'G', bd: 'W' }), 'New Zealand: green MOTORWAY ENDS boards.', 3),
      I('bo', TX('wide', [['ZONA URBANA', 22, 'W'], ['VEL. MAX. 40 km/h', 18, 'W']], { bg: 'G', bd: 'W' }), 'Bolivia: green ZONA URBANA boards.', 3),
      I('pe', TX('tall', [['REDUCIR', 14], ['VELOCIDAD', 14], ['20', 46], ['KPH', 14]]), 'Peru: REDUCIR VELOCIDAD.', 2),
      I('ec', TX('tall', [['REDUZCA', 14], ['LA', 12], ['VELOCIDAD', 14], ['O', 42, '30']]), 'Ecuador: REDUZCA LA VELOCIDAD.', 3),
    ],
  });
})();
