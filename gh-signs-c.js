// GeoHints-based clues: signs-c (bus stops, tram stops, tram speed signs, backs of signs, river signs).
// Drawings are our own schematic SVGs; geohints.com photos were used only as reference. Notes are our own words.
(() => {
  const A = FM_CLUE_ART, col = A.col, svg = A.svg;
  const FONT = 'font-family="Arial, sans-serif" font-weight="bold"';
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const f1 = v => +(+v).toFixed(1);
  const wd = ch => /[฀-໿ក-៿ༀ-࿿　-鿿가-힯]/.test(ch) ? 1.0 : /[A-Z0-9Α-ΩА-ЯÀ-ÞŠŽČĆĐŁŚŻĂÂÎȘȚİŞĞ]/.test(ch) ? 0.68 : /[ .,'/:|()]/.test(ch) ? 0.3 : 0.56;
  // centred text; cy = visual centre; w = max width
  const TX = (x, cy, s, size, fill, w) => {
    const est = [...String(s)].reduce((n, ch) => n + wd(ch), 0) * size;
    const fit = w && est > w ? ` textLength="${f1(w)}" lengthAdjust="spacingAndGlyphs"` : '';
    return `<text x="${f1(x)}" y="${f1(cy + size * 0.36)}" text-anchor="middle" font-size="${f1(size)}" fill="${fill}" ${FONT}${fit}>${esc(s)}</text>`;
  };
  const R = (x, y, w, h, fill, rx = 0, extra = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}"${rx ? ` rx="${f1(rx)}"` : ''} fill="${fill}"${extra}/>`;
  const C = (x, y, r, fill, extra = '') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${fill}"${extra}/>`;

  // ---------- pictograms: each draws inside a box of height h centred on (cx, cy); k = "hole" colour ----------
  const ICON = {
    bus: [1.9, (cx, cy, h, c, k) => {
      const w = h * 1.9, x = cx - w / 2, y = cy - h / 2, bh = h * 0.8;
      let s = R(x, y, w, bh, c, h * 0.12);
      for (let i = 0; i < 4; i++) s += R(x + w * 0.06 + i * w * 0.18, y + bh * 0.16, w * 0.14, bh * 0.36, k, 1);
      s += R(x + w * 0.8, y + bh * 0.16, w * 0.14, bh * 0.5, k, 1);
      [0.22, 0.74].forEach(f => { s += C(x + w * f, y + bh, h * 0.18, c) + C(x + w * f, y + bh, h * 0.07, k); });
      return s;
    }],
    busf: [0.86, (cx, cy, h, c, k) => {
      const w = h * 0.86, x = cx - w / 2, y = cy - h / 2;
      let s = R(x, y, w, h * 0.86, c, h * 0.1) + R(x + w * 0.1, y + h * 0.1, w * 0.8, h * 0.38, k, 2);
      s += C(x + w * 0.22, y + h * 0.68, h * 0.06, k) + C(x + w * 0.78, y + h * 0.68, h * 0.06, k);
      s += R(x + w * 0.08, y + h * 0.84, w * 0.18, h * 0.16, c, 2) + R(x + w * 0.74, y + h * 0.84, w * 0.18, h * 0.16, c, 2);
      return s;
    }],
    mini: [1.5, (cx, cy, h, c, k) => {
      const w = h * 1.5, x = cx - w / 2, y = cy - h / 2;
      let s = `<path d="M${f1(x)},${f1(y + h * 0.78)} V${f1(y + h * 0.12)} Q${f1(x)},${f1(y)} ${f1(x + w * 0.1)},${f1(y)} H${f1(x + w * 0.72)} L${f1(x + w)},${f1(y + h * 0.4)} V${f1(y + h * 0.78)} Z" fill="${c}"/>`;
      s += R(x + w * 0.08, y + h * 0.12, w * 0.24, h * 0.28, k, 1) + R(x + w * 0.38, y + h * 0.12, w * 0.24, h * 0.28, k, 1);
      s += `<path d="M${f1(x + w * 0.68)},${f1(y + h * 0.12)} H${f1(x + w * 0.74)} L${f1(x + w * 0.9)},${f1(y + h * 0.4)} H${f1(x + w * 0.68)} Z" fill="${k}"/>`;
      [0.22, 0.76].forEach(f => { s += C(x + w * f, y + h * 0.8, h * 0.17, c) + C(x + w * f, y + h * 0.8, h * 0.07, k); });
      return s;
    }],
    tram: [2.3, (cx, cy, h, c, k) => {
      const w = h * 2.3, x = cx - w / 2, y = cy - h / 2, by = y + h * 0.3, bh = h * 0.56;
      let s = `<path d="M${f1(cx - h * 0.22)},${f1(by)} L${f1(cx + h * 0.08)},${f1(y + h * 0.1)} L${f1(cx - h * 0.1)},${f1(y + h * 0.04)} M${f1(cx - h * 0.4)},${f1(y + h * 0.04)} H${f1(cx + h * 0.25)}" fill="none" stroke="${c}" stroke-width="${f1(h * 0.06)}"/>`;
      s += R(x, by, w, bh, c, h * 0.1);
      for (let i = 0; i < 6; i++) s += R(x + w * 0.05 + i * w * 0.155, by + bh * 0.16, w * 0.12, bh * 0.4, k, 1);
      [0.12, 0.26, 0.74, 0.88].forEach(f => { s += C(x + w * f, by + bh + h * 0.04, h * 0.08, c); });
      return s;
    }],
    tramf: [0.84, (cx, cy, h, c, k) => {
      const w = h * 0.84, x = cx - w / 2, y = cy - h / 2, by = y + h * 0.22;
      let s = `<path d="M${f1(cx - w * 0.2)},${f1(by)} L${f1(cx + w * 0.1)},${f1(y + h * 0.08)} L${f1(cx - w * 0.05)},${f1(y + h * 0.02)} M${f1(cx - w * 0.32)},${f1(y + h * 0.02)} H${f1(cx + w * 0.28)}" fill="none" stroke="${c}" stroke-width="${f1(h * 0.05)}"/>`;
      s += R(x, by, w, h * 0.72, c, h * 0.12) + R(x + w * 0.12, by + h * 0.08, w * 0.76, h * 0.3, k, 2);
      s += C(x + w * 0.24, by + h * 0.52, h * 0.05, k) + C(x + w * 0.76, by + h * 0.52, h * 0.05, k);
      return s;
    }],
    ped: [0.55, (cx, cy, h, c) => `<g fill="${c}" transform="translate(${f1(cx)},${f1(cy)}) scale(${f1(h / 60)})"><circle cx="2" cy="-22" r="6"/><path d="M-4,-14 L7,-14 L10,4 L16,28 L9,30 L3,8 L-2,30 L-9,28 L-4,4 L-7,-4 L-13,4 L-17,1 Z"/></g>`],
    wave: [1.6, (cx, cy, h, c) => {
      const w = h * 1.6, x = cx - w / 2; let s = '';
      for (let j = 0; j < 3; j++) { const y = cy - h * 0.3 + j * h * 0.3; s += `<path d="M${f1(x)},${f1(y)} q${f1(w / 8)},${f1(-h * 0.14)} ${f1(w / 4)},0 t${f1(w / 4)},0 t${f1(w / 4)},0 t${f1(w / 4)},0" fill="none" stroke="${c}" stroke-width="${f1(h * 0.1)}" stroke-linecap="round"/>`; }
      return s;
    }],
    wave2: [3, (cx, cy, h, c) => {
      const w = h * 3, x = cx - w / 2; let s = '';
      for (let j = 0; j < 2; j++) { const y = cy - h * 0.2 + j * h * 0.42; s += `<path d="M${f1(x)},${f1(y)} q${f1(w / 12)},${f1(-h * 0.28)} ${f1(w / 6)},0 t${f1(w / 6)},0 t${f1(w / 6)},0 t${f1(w / 6)},0 t${f1(w / 6)},0 t${f1(w / 6)},0" fill="none" stroke="${c}" stroke-width="${f1(h * 0.14)}" stroke-linecap="round"/>`; }
      return s;
    }],
    lines: [1.3, (cx, cy, h, c) => { const w = h * 1.3; let s = ''; for (let j = 0; j < 5; j++) s += R(cx - w / 2, cy - h / 2 + j * h * 0.21, j % 2 ? w * 0.7 : w, h * 0.09, c); return s; }],
    chev: [1.2, (cx, cy, h, c) => { const w = h * 1.1; return `<polyline points="${f1(cx - w / 2)},${f1(cy - h * 0.28)} ${f1(cx)},${f1(cy + h * 0.3)} ${f1(cx + w / 2)},${f1(cy - h * 0.28)}" fill="none" stroke="${c}" stroke-width="${f1(h * 0.2)}"/>`; }],
    tri: [1.6, (cx, cy, h, c) => `<polygon points="${f1(cx - h * 0.8)},${f1(cy + h / 2)} ${f1(cx + h * 0.8)},${f1(cy + h / 2)} ${f1(cx)},${f1(cy - h / 2)}" fill="${c}"/>`],
    roundel: [1.3, (cx, cy, h, c) => C(cx, cy, h * 0.4, 'none', ` stroke="${c}" stroke-width="${f1(h * 0.16)}"`) + R(cx - h * 0.62, cy - h * 0.12, h * 1.24, h * 0.24, '#1f3e99') + TX(cx, cy, 'BUS', h * 0.17, '#fff', h * 1.0)],
    nopark: [1, (cx, cy, h, c) => { const r = h * 0.44; return C(cx, cy, r, '#fff', ` stroke="#d42a32" stroke-width="${f1(h * 0.1)}"`) + TX(cx, cy, 'P', h * 0.62, c) + `<line x1="${f1(cx - r * 0.7)}" y1="${f1(cy - r * 0.7)}" x2="${f1(cx + r * 0.7)}" y2="${f1(cy + r * 0.7)}" stroke="#d42a32" stroke-width="${f1(h * 0.1)}"/>`; }],
    stripes: [1.6, (cx, cy, h, c) => { const w = h * 1.6; let s = ''; for (let i = -3; i < 3; i++) s += `<polygon points="${f1(cx + i * w * 0.16)},${f1(cy + h / 2)} ${f1(cx + i * w * 0.16 + w * 0.08)},${f1(cy + h / 2)} ${f1(cx + i * w * 0.16 + w * 0.2)},${f1(cy - h / 2)} ${f1(cx + i * w * 0.16 + w * 0.12)},${f1(cy - h / 2)}" fill="${c}"/>`; return s; }],
    rainbow: [1.8, (cx, cy, h) => ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5'].map((cc, i) => { const r = h * (0.85 - i * 0.13); return `<path d="M${f1(cx - r)},${f1(cy + h * 0.45)} A${f1(r)},${f1(r)} 0 0 1 ${f1(cx + r)},${f1(cy + h * 0.45)}" fill="none" stroke="${cc}" stroke-width="${f1(h * 0.12)}"/>`; }).join('')],
  };
  const icW = (name, h) => name.split('+').reduce((n, p) => n + (ICON[p] ? ICON[p][0] : 1) * h, 0) + (name.split('+').length - 1) * h * 0.15;
  const drawIcon = (name, cx, cy, h, c, k) => {
    const parts = name.split('+'), tw = icW(name, h); let x = cx - tw / 2, s = '';
    parts.forEach(p => { const w = (ICON[p] ? ICON[p][0] : 1) * h; s += ICON[p] ? ICON[p][1](x + w / 2, cy, h, c, k) : ''; x += w + h * 0.15; });
    return s;
  };

  // ---------- generic sign: { sh, bg, bd, bw?, rows, x?, sub?, pole? } ----------
  // rows: ['T', text, colour, h, strip?] | ['=', colour, h] (full-width band) | ['_', h] | ['O', text, ring, fill, h, fg]
  //       ['W', text, colour, h, waveColour] (waves left of text) | ['IB', icon, c, panel, band, h] | [icon, c, panel|0, h] | ['H', c, fill, h]
  const SH = { tall: [86, 114], sq: [110, 110], wide: [156, 96], xwide: [186, 72], totem: [56, 136], flag: [86, 114], arch: [118, 104], circ: [110, 110], oval: [150, 100], dia: [120, 120], tri: [130, 114], tridn: [130, 114], oct: [110, 110], pent: [96, 120], small: [74, 74] };
  function shapeD(sh, x, y, w, h) {
    const cx = x + w / 2, cy = y + h / 2, P = p => 'M' + p.map(q => q.map(f1).join(',')).join(' L') + ' Z';
    switch (sh) {
      case 'circ': case 'oval': return `M${f1(x)},${f1(cy)} A${f1(w / 2)},${f1(h / 2)} 0 1 1 ${f1(x + w)},${f1(cy)} A${f1(w / 2)},${f1(h / 2)} 0 1 1 ${f1(x)},${f1(cy)} Z`;
      case 'dia': return P([[cx, y], [x + w, cy], [cx, y + h], [x, cy]]);
      case 'tri': return P([[cx, y], [x + w, y + h], [x, y + h]]);
      case 'tridn': return P([[x, y], [x + w, y], [cx, y + h]]);
      case 'pent': return P([[x, y], [x + w, y], [x + w, y + h * 0.55], [cx, y + h], [x, y + h * 0.55]]);
      case 'oct': { const p = []; for (let i = 0; i < 8; i++) { const an = Math.PI / 8 + i * Math.PI / 4; p.push([cx + w / 2 * Math.cos(an), cy + h / 2 * Math.sin(an)]); } return P(p); }
      case 'flag': case 'arch': { const r = Math.min(w / 2, h); return `M${f1(x)},${f1(y + h)} V${f1(y + r)} A${f1(r)},${f1(r)} 0 0 1 ${f1(x + w)},${f1(y + r)} V${f1(y + h)} Z`; }
      default: { const r = Math.min(w, h) * 0.07; return `M${f1(x + r)},${f1(y)} H${f1(x + w - r)} Q${f1(x + w)},${f1(y)} ${f1(x + w)},${f1(y + r)} V${f1(y + h - r)} Q${f1(x + w)},${f1(y + h)} ${f1(x + w - r)},${f1(y + h)} H${f1(x + r)} Q${f1(x)},${f1(y + h)} ${f1(x)},${f1(y + h - r)} V${f1(y + r)} Q${f1(x)},${f1(y)} ${f1(x + r)},${f1(y)} Z`; }
    }
  }
  function innerBox(sh, x, y, w, h, pad) {
    const cx = x + w / 2, cy = y + h / 2;
    switch (sh) {
      case 'circ': case 'oct': { const s = w * 0.68; return [cx - s / 2, cy - s / 2, s, s]; }
      case 'oval': return [cx - w * 0.37, cy - h * 0.33, w * 0.74, h * 0.66];
      case 'dia': return [cx - w * 0.26, cy - h * 0.26, w * 0.52, h * 0.52];
      case 'tri': return [x + w * 0.29, y + h * 0.42, w * 0.42, h * 0.48];
      case 'tridn': return [x + w * 0.26, y + h * 0.08, w * 0.48, h * 0.44];
      case 'pent': return [x + pad, y + pad, w - 2 * pad, h * 0.56];
      case 'flag': case 'arch': { const t = Math.min(w / 2, h) * 0.32; return [x + pad, y + t, w - 2 * pad, h - t - pad]; }
      default: return [x + pad, y + pad, w - 2 * pad, h - 2 * pad];
    }
  }
  const rowH = r => r[0] === 'T' || r[0] === 'W' ? r[3] : r[0] === '=' ? r[2] : r[0] === '_' ? r[1] : r[0] === 'O' ? r[4] : r[0] === 'IB' ? r[5] : r[3];
  function sign(a) {
    const id = A.uid(), bg = col(a.bg), bd = a.bd ? col(a.bd) : null, bw = a.bw || (bd ? 4 : 0);
    const sub = a.sub, pole = a.pole === undefined ? 1 : a.pole;
    let [w, h] = SH[a.sh] || SH.tall;
    const maxH = (pole ? 126 : 142) - (sub ? 26 : 0);
    if (h > maxH) { w *= maxH / h; h = maxH; }
    const x = 100 - w / 2, y = pole ? 4 : (150 - h - (sub ? 26 : 0)) / 2, d = shapeD(a.sh, x, y, w, h);
    let s = '';
    if (pole) {
      const pc = typeof pole === 'string' && pole !== 'YK' ? col(pole) : '#8a9098';
      const px = pole === 2 ? [x + w * 0.22, x + w * 0.78] : [100];
      px.forEach(p => {
        s += R(p - 3.5, y + h * 0.4, 7, 150 - y - h * 0.4, pole === 'YK' ? '#ffd21f' : pc);
        if (pole === 'YK') for (let yy = y + h + 4; yy < 150; yy += 12) s += R(p - 3.5, yy, 7, 6, '#1e1f22');
      });
    }
    s += `<path d="${d}" fill="none" stroke="#0007" stroke-width="${bw + 2.4}" stroke-linejoin="round"/>`;
    s += `<path d="${d}" fill="${bg}"${bd ? ` stroke="${bd}" stroke-width="${bw}" stroke-linejoin="round"` : ''}/>`;
    s += `<clipPath id="${id}"><path d="${d}"/></clipPath>`;
    const [bx, by, bwid, bh] = innerBox(a.sh, x, y, w, h, 5 + bw * 0.6);
    const rows = a.rows || [], gap = 3;
    const H = rows.reduce((n, r) => n + rowH(r), 0) + gap * Math.max(0, rows.length - 1);
    const k = Math.min(1, bh / H);
    let yy = by + (bh - H * k) / 2, body = '', bands = '';
    const mid = bx + bwid / 2;
    rows.forEach(r => {
      const rh = rowH(r) * k, cy = yy + rh / 2;
      if (r[0] === 'T') { if (r[4]) body += R(bx, yy, bwid, rh, col(r[4]), 2); body += TX(mid, cy, r[1], rh * 0.8, col(r[2]), bwid - 4); }
      else if (r[0] === '=') bands += R(x - 2, yy, w + 4, rh, col(r[1]));
      else if (r[0] === '_') { /* gap */ }
      else if (r[0] === 'O') { const rr = rh / 2; body += C(mid, cy, rr - rh * 0.05, col(r[3]), r[2] ? ` stroke="${col(r[2])}" stroke-width="${f1(rh * 0.1)}"` : ''); body += TX(mid, cy, r[1], rh * ([...String(r[1])].length > 2 ? 0.38 : 0.5), col(r[5] || 'K'), rh * 0.72); }
      else if (r[0] === 'H') { const rr = rh / 2; body += C(mid, cy, rr - rh * 0.05, col(r[2]), ` stroke="${col(r[1])}" stroke-width="${f1(rh * 0.09)}"`) + TX(mid, cy, 'H', rh * 0.66, col(r[1])); }
      else if (r[0] === 'W') { const wv = rh * 1.1, tw = Math.min(bwid - wv - 4, [...r[1]].reduce((n, ch) => n + wd(ch), 0) * rh * 0.72), x0 = mid - (wv + 4 + tw) / 2; body += drawIcon('wave', x0 + wv / 2, cy, rh * 0.7, col(r[4]), bg) + TX(x0 + wv + 4 + tw / 2, cy, r[1], rh * 0.72, col(r[2]), tw); }
      else if (r[0] === 'IB') { bands += R(x - 2, yy, w + 4, rh, col(r[4])); const ih = rh * 0.62, pw = Math.min(bwid, icW(r[1], ih) + rh * 0.3); body += R(mid - pw / 2, yy + rh * 0.12, pw, rh * 0.76, col(r[3]), 2) + drawIcon(r[1], mid, cy, ih, col(r[2]), col(r[3])); }
      else {
        let ih = rh * (r[2] ? 0.7 : 0.96); const maxW = bwid * (r[2] ? 0.9 : 1); if (icW(r[0], ih) > maxW) ih *= maxW / icW(r[0], ih);
        if (r[2]) { const pw = Math.min(bwid, Math.max(rh, icW(r[0], ih) + rh * 0.3)); body += R(mid - pw / 2, yy, pw, rh, col(r[2]), rh * 0.06); }
        body += drawIcon(r[0], mid, cy, ih, col(r[1]), r[2] ? col(r[2]) : bg);
      }
      yy += rh + gap * k;
    });
    s += `<g clip-path="url(#${id})">${bands}</g>`;
    if (bd && bands) s += `<path d="${d}" fill="none" stroke="${bd}" stroke-width="${bw}" stroke-linejoin="round"/>`;
    s += body;
    if (a.x) s += `<line x1="${f1(bx + 2)}" y1="${f1(by + bh - 2)}" x2="${f1(bx + bwid - 2)}" y2="${f1(by + 2)}" stroke="${col(a.x)}" stroke-width="7" stroke-linecap="round"/>`;
    if (sub) { const sw = Math.max(76, w * 0.86), sy = y + h + 4; s += R(100 - sw / 2, sy, sw, 21, col(sub[0]), 3, ' stroke="#0006"') + TX(100, sy + 10.5, sub[1], 13, col(sub[2]), sw - 6); }
    return svg(s, 'Sign');
  }
  A.add('sc-st', sign);

  // ---------- sign seen from behind: { sh, c, br, rim?, n?, mk?, pc? } ----------
  const BSH = { circ: [104, 104], oct: [104, 104], tri: [124, 108], tridn: [124, 108], rect: [84, 110], wide: [176, 100], dia: [112, 112] };
  function back(a) {
    const id = A.uid(), c = col(a.c || '#9ea4a8'), n = a.n || 1, br = a.br || 'v', rail = '#6b7177', pc = col(a.pc || '#8b9299');
    let [w, h] = BSH[a.sh] || BSH.rect;
    if (n === 2) { w *= 0.6; h *= 0.6; }
    const two = a.sh === 'wide' && /grid|ribs|frame/.test(br);
    const tops = n === 2 ? [8, 8 + h + 6] : [Math.max(6, 62 - h / 2)];
    let s = '', fronts = '';
    tops.forEach(ty => {
      const x = 100 - w / 2, d = shapeD(a.sh === 'rect' ? 'tall' : a.sh, x, ty, w, h), cx = 100, cy = ty + h / 2, sid = id + 'x' + ty;
      s += `<path d="${d}" fill="${c}"${a.rim ? ` stroke="${col(a.rim)}" stroke-width="5" stroke-linejoin="round"` : ''}/><path d="${d}" fill="none" stroke="#0008" stroke-width="1.2"/>`;
      s += `<clipPath id="${sid}"><path d="${d}"/></clipPath>`;
      let inner = '';
      const hb = (yy, x0 = x + w * 0.08, x1 = x + w * 0.92) => R(x0, yy - 3, x1 - x0, 6, rail, 1) + C(x0 + 4, yy, 1.6, '#3d4247') + C(x1 - 4, yy, 1.6, '#3d4247');
      if (br === 'ribs') for (let yy = ty + 5; yy < ty + h; yy += 7) inner += R(x, yy, w, 2.4, '#00000030');
      if (br === 'h2') inner += hb(cy - h * 0.24) + hb(cy + h * 0.24);
      if (br === 'h1' || br === 'cross') inner += hb(cy);
      if (br === 'grid') for (let i = 0; i < 4; i++) inner += hb(ty + h * (0.16 + i * 0.23), x + 4, x + w - 4);
      if (br === 'frame') inner += `<rect x="${f1(x + w * 0.06)}" y="${f1(ty + h * 0.08)}" width="${f1(w * 0.88)}" height="${f1(h * 0.84)}" fill="none" stroke="${rail}" stroke-width="5"/>` + hb(cy, x + w * 0.06, x + w * 0.94);
      if (br === 'rail') inner += R(cx - 9, ty + 4, 18, h - 8, rail, 2) + [0.2, 0.5, 0.8].map(f => C(cx - 5, ty + h * f, 1.8, '#3d4247') + C(cx + 5, ty + h * f, 1.8, '#3d4247')).join('');
      if (a.mk) inner += R(cx - 32, cy - 18, 14, 16, col(a.mk), 1) + R(cx + 18, cy - 18, 14, 16, col(a.mk), 1);
      s += `<g clip-path="url(#${sid})">${inner}</g>`;
      if (br === 'v' || br === 'cross') fronts += [-0.26, 0.26].map(f => R(cx - 9, cy + h * f - 3, 18, 6, '#5d646a', 2)).join('');
      if (br === 'diag') fronts += `<line x1="${f1(cx + 34)}" y1="${f1(150)}" x2="${f1(cx)}" y2="${f1(cy)}" stroke="#5d646a" stroke-width="7"/>` + R(cx - 16, cy - 4, 32, 8, '#5d646a', 2);
    });
    const pTop = two ? tops[0] + 6 : tops[0] - 4;
    if (br === 'diag') s += R(130, 60, 9, 90, pc);
    else (two ? [100 - w * 0.26, 100 + w * 0.26] : [100]).forEach(p => { s += R(p - 4.5, pTop, 9, 150 - pTop, pc) + R(p - 1.5, pTop, 2.5, 150 - pTop, '#ffffff30'); });
    s += fronts;
    return svg(s, 'Back of a sign');
  }
  A.add('sc-back', back);

  // ---------- item helpers (fixed key order so identical looks merge) ----------
  const ST = (sh, bg, bd, rows, o = {}) => { const a = { t: 'sc-st', sh, bg, bd: bd || 0, rows }; if (o.bw) a.bw = o.bw; if (o.x) a.x = o.x; if (o.sub) a.sub = o.sub; if (o.pole !== undefined) a.pole = o.pole; return a; };
  const T = (s, c = 'K', h = 16, strip = 0) => strip ? ['T', s, c, h, strip] : ['T', s, c, h];
  const ic = (name, c = 'K', panel = 0, h = 40) => [name, c, panel, h];
  const O = (s, ring, fill, h = 50, fg = 'K') => ['O', String(s), ring, fill, h, fg];
  const Hh = (c = 'G', fill = 'Y', h = 46) => ['H', c, fill, h];
  const BAND = (c, h = 10) => ['=', c, h];
  const IB = (name, c, panel, band, h = 24) => ['IB', name, c, panel, band, h];
  const BK = (sh, c, br, o = {}) => { const a = { t: 'sc-back', sh, c, br }; if (o.rim) a.rim = o.rim; if (o.n) a.n = o.n; if (o.mk) a.mk = o.mk; if (o.pc) a.pc = o.pc; return a; };
  const I = (c, art, n, tier = 1) => ({ c, art, n, tier });

  const NB = '#173a8a', LB = '#3d8fe0', TEAL = '#1f8a8a', BRN = '#6b3a22', DG = '#11603a', GRY = '#c9ced3', DGRY = '#4a4f55', AMB = '#f0a020';

  // ======================= BUS STOPS =======================
  const PANEL = (sh = 'tall', rows = []) => ST(sh, 'B', 'W', [ic('bus', 'K', 'W', 56), ...rows]);
  FM_CLUE_SET({
    id: 'bus-stops', name: 'Bus stop signs', section: 'Signs', icon: '🚏',
    desc: 'Bus stop signs and stop flags: national road signs, words like PARADA or ΣΤΑΣΗ, and city transit flags.',
    guessQ: 'Which country uses this bus stop sign?', spotQ: 'Which bus stop sign is from {c}?',
    items: [
      // --- the common European-style sign: blue, white square, black bus ---
      I('ru kz kg mn ua rs me mk lk ge al ba bg ro lt si es it pt pl sk ee la co', PANEL(), 'Blue sign with a white square and a black bus: the Vienna-convention bus stop, used across Eastern Europe, the ex-USSR and beyond.', 1),
      I('ec uy py co', PANEL('tall', [T('PARADA', 'W', 16)]), 'PARADA under the bus: Ecuador, Uruguay, Paraguay, Colombia.', 1),
      I('pe', PANEL('tall', [T('PARADERO', 'W', 15)]), 'Peru calls a bus stop a PARADERO.', 1),
      I('gr', PANEL('tall', [T('ΣΤΑΣΗ', 'W', 16)]), 'Greek ΣΤΑΣΗ (stop) under the bus pictogram.', 1),
      I('vn', PANEL('tall', [T('ĐIỂM DỪNG XE BUÝT', 'W', 11)]), 'Vietnam: ĐIỂM DỪNG XE BUÝT (bus stop).', 1),
      I('id', ST('tall', 'B', 'W', [ic('bus', 'K', 'W', 46), T('STOP', 'K', 16, 'W')]), 'Indonesia: blue sign with a bus and the word STOP in the white panel.', 1),
      I('cy', ST('tall', 'B', 'W', [ic('bus', 'K', 'W', 56)], { sub: ['Y', 'ΣΤΑΣΗ', 'K'] }), 'Cyprus: the blue bus sign often has a yellow plate underneath.', 1),
      I('cz sk', PANEL('tall', [T('ZASTÁVKA', 'W', 13)]), 'ZASTÁVKA = stop (Czechia, Slovakia).', 2),
      I('lt', PANEL('tall', [BAND('O', 10)]), 'Lithuania: some stops add an orange strip below the bus.', 3),
      I('la', ST('tall', 'B', 'W', [T('ບ່ອນຈອດລົດ', 'W', 12), ic('bus', 'K', 'W', 44), T('BUS STOP', 'W', 12)]), 'Laos: Lao script plus BUS STOP around the bus.', 2),
      I('hr cz lv hu si', ST('sq', 'W', 'B', [ic('bus', 'K', 0, 60)], { bw: 12 }), 'White square inside a thick blue frame with a black bus: Croatia, Czechia, Latvia, Hungary, Slovenia.', 1),
      I('fr pm', ST('sq', 'B', 'W', [ic('bus', 'W', 0, 52)]), 'France: square blue sign with a white bus (also Saint Pierre and Miquelon).', 1),
      I('no is fo fi ug dk', ST('wide', 'B', 'W', [ic('bus', 'W', 0, 56)]), 'Wide blue sign with a white bus: Norway, Iceland, Faroes, long-distance stops in Finland; also Uganda.', 1),
      I('dk fo fi gl', ST('wide', 'Y', 'K', [ic('bus', 'K', 0, 56)], { bw: 5 }), 'Yellow sign with a black bus: Denmark, Faroes, Greenland, and local stops in Finland.', 1),
      I('dk', ST('wide', 'Y', 'K', [ic('bus', 'K', 0, 40), T('Brønlundsvej', 'W', 16, 'K')], { bw: 5 }), 'Denmark: the yellow bus sign with a dark name panel.', 2),
      I('in gt', ST('tall', 'B', 'W', [ic('bus', 'W', 0, 50)]), 'Tall blue sign with a plain white bus: India, Guatemala.', 2),
      I('bw mx pa', ST('sq', 'B', 'W', [ic('busf', 'W', 0, 66)]), 'Blue square with a white bus seen from the front: Botswana, Mexico, Panama.', 2),
      I('bw', ST('tall', 'B', 'W', [ic('busf', 'B', 'W', 60)]), 'Botswana: blue bus front in a white panel.', 2),
      I('bw', ST('circ', 'B', 'W', [ic('bus', 'W', 0, 30), T('STOP', 'W', 18)]), 'Botswana: round blue BUS STOP sign.', 3),
      I('bw', ST('xwide', 'G', 'W', [T('BUS STOP', 'W', 28)], { pole: 2 }), 'Botswana: green BUS STOP boards.', 3),
      I('za bw', ST('tall', 'B', 'W', [ic('bus', 'W', 0, 22), ic('mini', 'W', 0, 18), T('R', 'W', 44)]), 'South Africa (and Botswana): bus and minibus over a big R.', 1),
      I('za', ST('tall', 'B', 'W', [T('P', 'W', 40), ic('bus', 'W', 0, 18), ic('mini', 'W', 0, 16)]), 'South Africa: P with bus and minibus pictograms.', 3),
      I('rw', ST('tall', 'B', 'W', [T('P', 'W', 52), ic('bus', 'W', 0, 22)]), 'Rwanda: a P sign with a bus under it marks bus stops.', 1),
      I('sz mc sn', ST('circ', 'B', 'W', [ic('bus', 'W', 0, 44)]), 'Round blue sign with a white bus: Eswatini, Monaco, Senegal.', 2),
      I('ls sz', ST('circ', 'B', 'W', [ic('bus', 'W', 0, 26), ic('mini', 'W', 0, 22)]), 'Lesotho/Eswatini: round blue sign with a bus and a minibus.', 2),
      I('ls', ST('tall', 'B', 'W', [T('Bus', 'W', 30), T('Stop', 'W', 30)]), 'Lesotho: plain blue "Bus Stop" text sign.', 2),
      I('gh om', ST('tall', 'G', 'W', [ic('bus', 'R', 'W', 56)]), 'Green sign, white panel, red bus: Ghana and Oman.', 2),
      I('ke', ST('sq', 'W', 'B', [ic('bus', 'B', 0, 50)], { bw: 6 }), 'Kenya: white sign with a blue bus.', 3),
      I('na', ST('tall', 'B', 'W', [ic('busf', 'K', 'W', 36), T('BUS STOP', 'W', 12), T('B 177', 'K', 14, 'W')]), 'Namibia: blue sign with BUS STOP and a numbered plate.', 2),
      I('sn', ST('dia', 'Y', 'K', [T('ARRÊT', 'K', 16), T('BUS', 'K', 16)]), 'Senegal: yellow diamond ARRÊT BUS boards.', 3),
      I('bt', ST('xwide', '#7a1f1f', 'Y', [T('ཚོང་འདུས་', 'Y', 12), T('CITY BUS STOP', 'Y', 22)], { pole: 2 }), 'Bhutan: maroon board with yellow CITY BUS STOP and Dzongkha text.', 2),
      I('kh', ST('circ', 'B', 'W', [T('24', 'W', 34), T('ចំណត', 'W', 14)]), 'Cambodia: round blue stop sign with a route number and Khmer text.', 3),
      I('cc', ST('wide', '#d8c49a', 'WOOD', [T('BUS STOP', 'K', 22), ic('bus', 'K', 0, 26)]), 'Cocos Islands: wooden-framed BUS STOP sign.', 3),
      I('hk', ST('arch', 'R', 0, [T('巴士站', 'W', 16), ic('lines', 'W', 0, 40)]), 'Hong Kong: red-topped stop poles with Chinese text and route lists.', 2),
      I('il', ST('totem', '#e9e3c9', 'K', [ic('busf', 'K', 0, 26), ic('lines', 'K', 0, 52)]), 'Israel: tall pale timetable poles at stops.', 3),
      I('jp', ST('sq', 'W', GRY, [ic('bus', 'K', 0, 40), T('バスのりば', 'K', 18)]), 'Japan: white sign with a black bus and バスのりば (bus stop).', 2),
      I('jp', ST('flag', 'W', GRY, [T('県営バス', 'R', 16), T('殿', 'K', 26), ic('lines', 'K', 0, 22)]), 'Japan: round-topped white stop flags with red operator names.', 2),
      I('jo', ST('totem', '#b6c42e', 0, [ic('busf', 'K', 0, 28), ic('lines', 'K', 0, 40)]), 'Jordan: yellow-green stop poles.', 3),
      I('my', ST('wide', GRY, 0, [ic('bus', 'K', 0, 50)]), 'Malaysia: grey board with a bus pictogram.', 3),
      I('qa', ST('tall', 'W', 'K', [ic('bus', 'K', 0, 26), T('موقف حافلات', 'K', 14), T('Bus STOP', 'K', 14)]), 'Qatar: white sign with a bus, Arabic and English.', 2),
      I('om', ST('tall', 'W', 'R', [T('موقف', 'R', 14), ic('bus', 'R', 0, 26), T('BUS STOP', 'R', 12)]), 'Oman: white sign with red lettering.', 3),
      I('sg', ST('totem', '#3a3f46', 0, [ic('busf', 'W', 0, 22), ic('lines', 'W', 0, 60)]), 'Singapore: dark grey poles with white service plates.', 2),
      I('kr', ST('totem', 'G', 0, [ic('busf', 'W', 0, 24), ic('lines', 'W', 0, 60)]), 'South Korea: green stop pillars.', 2),
      I('tw', ST('circ', 'W', 'B', [ic('busf', 'B', 0, 40), T('公車', 'B', 14)], { pole: 'YK' }), 'Taiwan (Penghu, Kinmen): round stop signs on yellow-black poles.', 3),
      I('th', ST('flag', 'B', 'W', [T('ป้ายรถเมล์', 'W', 12), ic('bus', 'W', 0, 30), T('BUS STOP', 'W', 12)]), 'Thailand: round-topped blue sign with Thai text and BUS STOP.', 1),
      I('ae', ST('totem', 'W', GRY, [T('173', 'K', 18), ic('lines', 'K', 0, 60)]), 'UAE: tall white panels listing routes.', 2),
      I('ad', ST('tall', 'W', 0, [T('parada', 'W', 16, 'R'), ic('bus', 'B', 0, 30), ic('lines', 'B', 0, 30)]), 'Andorra: white sign topped in red with "parada".', 3),
      // --- H signs ---
      I('de at', ST('tall', 'W', GRY, [Hh('G', 'Y', 56), T('Haltestelle', 'K', 11)]), 'Germany and Austria: green H in a yellow circle marks every bus stop.', 1),
      I('at', ST('arch', 'W', NB, [Hh('G', 'Y', 32), T('AUTOBUS', NB, 13), T('HALTESTELLE', NB, 12)]), 'Vienna: arched AUTOBUS HALTESTELLE signs with the H.', 2),
      I('at', ST('wide', 'Y', 'K', [Hh('G', 'Y', 34), T('Haltestelle', 'K', 14)]), 'Rural Austria: yellow boards with the H.', 3),
      // --- Benelux ---
      I('nl', ST('tall', 'W', GRY, [IB('bus', 'K', 'W', 'B', 24), T('Stationsplein', 'K', 11), ic('lines', 'B', 0, 34)]), 'Netherlands: blue top strip with a boxed bus, then the stop name.', 1),
      I('nl', ST('tall', 'Y', GRY, [IB('bus', 'K', 'W', 'B', 24), T('Dorpsstraat', 'K', 11), ic('lines', 'K', 0, 34)]), 'Netherlands: some regions use yellow stop signs under the blue strip.', 2),
      I('nl', ST('tall', TEAL, GRY, [IB('bus', 'K', 'W', 'B', 24), T('Molenweg', 'W', 11), ic('lines', 'W', 0, 34)]), 'Netherlands: teal-bodied stop signs (e.g. the Frisian islands).', 3),
      I('nl', ST('sq', 'W', 'K', [ic('busf', 'K', 0, 70)]), 'Utrecht: big square signs with a bus front.', 3),
      I('be', ST('tall', 'W', GRY, [T('DE LIJN', 'K', 14, 'Y'), ic('lines', 'K', 0, 40)]), 'Flanders: De Lijn stops, yellow and white.', 2),
      I('be', ST('tall', '#f5c400', 0, [T('TEC', 'R', 22), ic('lines', 'K', 0, 40)]), 'Wallonia: yellow TEC stops.', 2),
      I('lu', ST('tall', '#47b9d0', 0, [ic('busf', 'W', 0, 40), ic('lines', 'W', 0, 30)]), 'Luxembourg: turquoise stop signs.', 3),
      // --- rest of Europe ---
      I('hr', ST('xwide', 'W', 'K', [T('Stajalište', 'K', 20), T('autobusa', 'K', 20)]), 'Zagreb: "Stajalište autobusa" text boards.', 3),
      I('gi', ST('tall', 'W', GRY, [T('BUS', 'K', 22), T('STOP', 'K', 22), BAND('R', 10)]), 'Gibraltar: white BUS STOP flags with a red stripe.', 3),
      I('is', ST('sq', 'B', 'W', [O('S', 0, 'Y', 66, 'K')]), 'Iceland: yellow Strætó logo on a blue sign.', 2),
      I('ie', ST('circ', 'Y', 0, [ic('bus', 'K', 0, 26), T('BUS', 'K', 18)]), 'Dublin: round yellow bus stop sign.', 2),
      I('ie', ST('flag', 'W', GRY, [ic('busf', 'W', 'R', 36), T('BUS', 'R', 22)]), 'Ireland (Cork, Limerick): red-topped BUS flags.', 2),
      I('im', ST('tall', 'W', GRY, [ic('bus', 'K', 'W', 36), T('F', 'K', 30)]), 'Isle of Man: white flags with a bus and stop letters.', 3),
      I('it', ST('tall', 'W', GRY, [ic('bus', 'K', 0, 36), T('FERMATA', 'K', 16)]), 'Italy: FERMATA (stop) under a bus pictogram.', 2),
      I('li', ST('tall', '#c8d400', 0, [T('LIE', 'K', 24), T('mobil', 'K', 18)]), 'Liechtenstein: LIEmobil stop signs.', 3),
      I('mt', ST('totem', '#d9d9d9', 0, [T('BUS', 'K', 14), T('STOP', 'K', 14), ic('lines', 'K', 0, 50)]), 'Malta: tall grey BUS STOP poles.', 3),
      I('pt', ST('tall', '#8d949b', 0, [ic('bus', 'W', 0, 36), T('PARAGEM', 'W', 14)]), 'Portugal: PARAGEM (stop).', 2),
      I('ro', ST('tall', '#2b8fd6', 0, [T('CT', 'W', 34), T('bus', 'W', 22)]), 'Constanța: CT bus stop signs.', 3),
      I('sm', ST('tall', GRY, 0, [T('5', 'K', 50)]), 'San Marino: grey numbered stop boards.', 3),
      I('rs', ST('tall', 'Y', 'K', [ic('bus', 'K', 0, 50)]), 'Serbia: some stops have yellow signs.', 3),
      I('sk', ST('circ', 'W', 'B', [T('SAD', 'R', 26), T('ZASTÁVKA', 'B', 14)]), 'Slovakia: round SAD bus company stop signs.', 2),
      I('se', ST('tall', 'W', GRY, [T('SL', 'W', 16, 'R'), T('Odenplan', 'K', 11), ic('lines', 'K', 0, 34)]), 'Sweden: white stop signs with a coloured operator header; red for SL (Stockholm) and several southern counties.', 1),
      I('se', ST('tall', AMB, 0, [O('UL', 'W', AMB, 36, 'W'), ic('lines', 'W', 0, 34)]), 'Uppsala: orange UL stop signs.', 2),
      I('se', ST('tall', 'B', 'W', [T('BUSS', 'W', 18), ic('bus', 'W', 0, 28)]), 'Norrbotten: blue BUSS signs.', 2),
      I('se', ST('tall', 'W', 'G', [ic('busf', 'W', 'G', 34), T('Vårdcentralen', 'K', 11)]), 'Sweden (Skåne, Kronoberg, Södermanland): green-and-white stop signs.', 2),
      I('se', ST('tall', 'W', GRY, [O('B', 'K', 'W', 36, 'K'), T('Skår', 'K', 14)]), 'Halland: white signs with a ringed B.', 3),
      I('se', ST('tall', 'W', GRY, [O('LT', 'W', LB, 40, 'W'), T('Rudbecksgatan', 'K', 10)]), 'Örebro: blue round LT logo.', 3),
      I('se', ST('tall', 'W', GRY, [T('Åckne', 'K', 20), BAND('R', 10)]), 'Gävleborg: white name signs with a red base strip.', 3),
      I('ch', ST('tall', 'W', GRY, [T('', 'W', 12, 'R'), Hh('K', 'Y', 32), ic('lines', 'K', 0, 30)]), 'Switzerland: white stop signs with a red top.', 3),
      I('tr', ST('sq', 'W', 'B', [T('D', 'K', 76)], { bw: 10 }), 'Turkey: a big D (durak = stop) in a blue frame.', 1),
      I('tr', ST('sq', 'W', 'B', [T('D', 'K', 56), T('OTOBÜS', 'R', 16)], { bw: 10 }), 'Turkey: D with OTOBÜS underneath.', 2),
      I('tr', ST('xwide', 'Y', 'K', [T('İETT DURAĞI', 'K', 20), T('ŞAHİNTEPE', 'K', 20)], { pole: 2 }), 'Istanbul: yellow İETT DURAĞI boards.', 2),
      I('tr', ST('xwide', 'Y', 'R', [T('ESHOT OTOBÜS DURAĞI', 'R', 12), T('KÜLTÜR', 'K', 26)], { pole: 2 }), 'İzmir: yellow ESHOT boards.', 3),
      I('tr', ST('oval', 'W', 'R', [T('EGO', 'R', 40)]), 'Ankara: oval EGO stop signs.', 3),
      I('gb', ST('tall', 'W', GRY, [ic('bus', 'K', 'W', 40), T('Bus Stop', 'K', 16)]), 'UK: white flag with a bus pictogram and "Bus Stop".', 1),
      I('gb', ST('tall', 'W', GRY, [ic('roundel', 'R', 'W', 50), ic('lines', 'K', 0, 26)]), 'London: red roundel bus stop flags.', 2),
      I('gb', ST('tall', TEAL, 0, [T('Metro', 'W', 18), ic('lines', 'W', 0, 40)]), 'Belfast: teal Metro stop flags.', 3),
      I('ax', ST('arch', 'W', 0, [ic('rainbow', 'K', 0, 40), T('BUSS', 'K', 20)]), 'Åland: arched stop sign with a rainbow arc.', 3),
      // --- Americas ---
      I('ca', ST('totem', 'W', 'R', [T('TTC', 'R', 20), ic('bus', 'R', 0, 22), ic('lines', 'K', 0, 40)]), 'Toronto: red-and-white TTC stop poles.', 2),
      I('ca', ST('tall', 'B', 0, [T('T', 'W', 34), T('Bus Stop', 'W', 14), T('59761', 'W', 14)]), 'Vancouver: blue TransLink signs with a stop number.', 2),
      I('ca', ST('tall', 'W', 'K', [ic('nopark', 'K', 0, 40), ic('bus', 'G', 0, 26)]), 'Canada: no-parking circle over a bus marks many stops.', 2),
      I('ca', ST('sq', 'B', 'W', [ic('busf+ped', 'W', 0, 60)]), 'Canada (New Brunswick): blue sign with a bus and a person.', 3),
      I('ca', ST('tall', 'W', 'K', [ic('stripes', 'O', 0, 26), ic('bus', 'K', 0, 26), T('12', 'K', 18)]), 'Winnipeg: stop signs with orange diagonal stripes.', 3),
      I('ca', ST('wide', 'G', 0, [T('T3 BUS', 'Y', 30)]), 'Charlottetown: green T3 BUS signs.', 3),
      I('cw', ST('xwide', 'Y', 'K', [T('BUSHALTE', 'K', 30)]), 'Curaçao: yellow BUSHALTE (Dutch for bus stop).', 1),
      I('cw', ST('xwide', 'W', 'K', [T('BUSHALTE', 'K', 30)]), 'Curaçao: white BUSHALTE boards.', 2),
      I('do', ST('tall', 'B', 'W', [T('PARADA', 'W', 16), T('AUTOBUS', 'W', 14), ic('busf', 'W', 0, 30)]), 'Dominican Republic: PARADA AUTOBUS.', 2),
      I('do pr', ST('tall', 'G', 'W', [T('PARADA', 'W', 16), ic('bus', 'W', 0, 36)]), 'Green PARADA signs: Dominican Republic, Puerto Rico.', 2),
      I('pa co', ST('circ', 'W', 'R', [ic('bus+ped', 'K', 0, 40)], { bw: 12 }), 'Red ring with a bus and people: Panama and Colombia.', 1),
      I('pa', ST('tall', NB, 'W', [ic('busf', 'W', 0, 40), T('PARADA', 'W', 15)]), 'Panama: dark blue PARADA signs.', 2),
      I('us', ST('tall', 'W', 'B', [T('BUS', 'B', 22), T('STOP', 'B', 22), ic('bus', 'B', 0, 22), T('16  17', 'K', 12)]), 'USA: small white BUS STOP signs with route numbers, design varies by transit agency.', 1),
      I('us', ST('tall', 'B', 'W', [ic('busf', 'W', 0, 32), T('BUS STOP', 'W', 14), T('45', 'W', 14, NB)]), 'USA: blue agency bus stop signs.', 1),
      I('us ca', ST('tall', 'W', 'R', [T('NO', 'R', 14), T('PARKING', 'R', 14), ic('bus', 'R', 0, 22), T('BUS STOP', 'R', 14)]), 'USA/Canada: red-on-white NO PARKING BUS STOP signs.', 2),
      I('us', ST('tall', 'R', 'W', [T('tarc', 'W', 22), T('STOP', 'W', 24)]), 'Louisville: red TARC stop signs.', 3),
      I('us', ST('tall', 'W', GRY, [O('T', 'K', 'W', 46, 'K'), T('BUS', 'K', 18)]), 'Boston: MBTA "T" bus stop signs.', 3),
      I('us', ST('circ', 'G', 'W', [ic('busf', 'W', 0, 40), T('IndyGo', 'W', 12)]), 'Indianapolis: round green IndyGo signs.', 3),
      I('us', ST('tall', 'W', GRY, [BAND('R', 8), T('metrobus', NB, 14), ic('bus', NB, 0, 22), BAND('B', 8)]), 'Washington DC: red-white-blue Metrobus flags.', 3),
      I('us', ST('circ', 'Y', 'K', [T('gbt', 'K', 30)]), 'Bridgeport: round yellow GBT signs.', 3),
      I('vi', ST('circ', TEAL, 'W', [ic('busf', 'W', 0, 36), T('Bus Stop', 'W', 14)]), 'US Virgin Islands: round teal Bus Stop signs.', 3),
      I('as', ST('tall', 'W', 'K', [T('P', 'K', 30), ic('bus', 'K', 0, 26)]), 'American Samoa: white sign with P and a bus.', 3),
      I('bo', ST('sq', 'G', 'W', [T('P', 'W', 76)]), 'Bolivia: green P signs mark bus stops.', 2),
      I('bo', ST('circ', 'G', 'W', [T('P', 'W', 40), T('parada', 'W', 14)]), 'Bolivia: round green P parada signs.', 2),
      I('bo', ST('tall', 'B', 'W', [ic('bus', 'K', 'W', 36), T('PARADA', 'W', 13), T('TRANSPORTE PÚBLICO', 'W', 9)]), 'Bolivia: PARADA TRANSPORTE PÚBLICO.', 3),
      I('bo', ST('tall', LB, 'W', [ic('bus', 'K', 'W', 36), T('SOLO', 'W', 16), T('BUSES', 'W', 16)]), 'Bolivia: SOLO BUSES.', 3),
      I('br', ST('tall', LB, 'W', [ic('bus', 'W', 0, 36), T('ÔNIBUS', 'W', 16)]), 'Brazil: ÔNIBUS (bus) signs.', 2),
      I('cl', ST('tall', 'G', 'W', [T('PARADA', 'W', 18)]), 'Chile: green PARADA signs.', 1),
      I('ar', ST('tall', 'R', 'W', [T('514', 'W', 24), T('519A', 'W', 20)]), 'Argentina: colectivo stop flags show line numbers.', 2),
      I('ar', ST('tall', 'Y', 'K', [O('i', 'K', 'Y', 30, 'K'), ic('busf', 'K', 0, 36)]), 'Buenos Aires: yellow stop signs.', 2),
      // --- Oceania ---
      I('au', ST('arch', 'Y', 'K', [ic('busf+ped', 'K', 0, 50)]), 'Australia (Sydney): yellow round-top sign with a bus and person.', 1),
      I('au', ST('arch', 'Y', GRY, [O('', 'G', 'W', 30), T('Hawthorne Park', 'K', 12)]), 'Brisbane: yellow arched stop signs with the stop name.', 2),
      I('au', ST('tall', AMB, 'K', [T('STOP', 'K', 20), T('10', 'K', 36)]), 'Adelaide: orange signs with a big stop number.', 2),
      I('au', ST('tall', 'Y', 'K', [T('metro', 'K', 18), T('STOP', 'K', 14), T('15', 'K', 30)]), 'Hobart: yellow Metro STOP signs.', 3),
      I('au', ST('arch', 'B', 'W', [O('B', 'W', 'B', 40, 'W'), T('Long Park', 'W', 12)]), 'Sydney: blue round-top signs with a B.', 3),
      I('nz', ST('tall', 'W', 'R', [ic('nopark', 'R', 0, 34), ic('bus', 'R', 0, 30), T('Bus Stop', 'R', 14)]), 'New Zealand: red bus and no-parking symbol with "Bus Stop".', 1),
    ],
  });

  // ======================= TRAM STOPS =======================
  const TPANEL = (sh = 'tall', rows = []) => ST(sh, 'B', 'W', [ic('tram', 'K', 'W', 52), ...rows]);
  FM_CLUE_SET({
    id: 'tram-stops', name: 'Tram stop signs', section: 'Signs', icon: '🚋',
    desc: 'Tram and light-rail stop signs: national tram stop signs, H signs and city designs.',
    guessQ: 'Which country uses this tram stop sign?', spotQ: 'Which tram stop sign is from {c}?',
    items: [
      I('ru bg lv pl ro rs sk ua tr', TPANEL(), 'Blue sign with a white square and a black tram: the standard tram stop in much of Eastern Europe and Turkey.', 1),
      I('ru ua ee', TPANEL('tall', [T('КАНУТИ', 'W', 13, NB)]), 'Russia, Ukraine, Estonia: the tram sign with the stop name underneath.', 2),
      I('hu hr cz', ST('sq', 'W', 'B', [ic('tram', 'K', 0, 50)], { bw: 12 }), 'White tram sign in a thick blue frame: Hungary, Croatia, Czechia.', 1),
      I('no', ST('wide', 'B', 'W', [ic('tram', 'W', 0, 52)]), 'Norway: wide blue sign with a white tram.', 2),
      I('de at', ST('tall', 'W', GRY, [Hh('G', 'Y', 56), T('Haltestelle', 'K', 11)]), 'Germany/Austria: the same green-on-yellow H is used for tram stops.', 1),
      I('de', ST('tall', 'B', 'W', [T('U', 'W', 60)]), 'Germany (Stuttgart, Ruhr): blue U signs for Stadtbahn stops.', 2),
      I('at', ST('circ', 'W', 'R', [T('STRASSENBAHN', 'K', 12), T('HALTESTELLE', 'K', 12)], { bw: 10 }), 'Vienna: round red-ringed STRASSENBAHN HALTESTELLE signs.', 1),
      I('at', ST('sq', 'Y', 'K', [Hh('G', 'Y', 60)]), 'Graz: yellow square signs with the H.', 2),
      I('it', ST('tall', 'W', GRY, [T('FERMATA', 'R', 16), ic('tram', 'K', 0, 28)]), 'Italy: FERMATA (stop) signs.', 2),
      I('tn', ST('xwide', 'G', 0, [T('محطة', 'W', 18), T('Station', 'W', 16)], { pole: 2 }), 'Tunis: green bilingual station boards.', 2),
      I('hk', ST('totem', 'G', 0, [T('41E', 'W', 16), ic('lines', 'W', 0, 60)]), 'Hong Kong light rail: green stop posts.', 2),
      I('id', ST('xwide', 'W', GRY, [T('GARUDA DEMPO', 'K', 22)], { pole: 2 }), 'Indonesia (Palembang, Jakarta LRT): station name boards.', 3),
      I('il', ST('tri', 'W', 'R', [ic('tram', 'K', 0, 30)], { bw: 10 }), 'Israel: tram warning triangles near light-rail stops.', 2),
      I('jp', ST('sq', 'B', 'W', [ic('chev', 'W', 0, 50)]), 'Japan: blue sign with a white down-chevron marks the tram safety island.', 1),
      I('jp', ST('xwide', 'W', GRY, [T('道後公園', 'K', 24), T('Dogo Park', 'K', 12)], { pole: 2 }), 'Japan: white tram stop name boards.', 2),
      I('jp', ST('xwide', 'G', 0, [T('立町', 'W', 26), T('Tatemachi', 'W', 12)], { pole: 2 }), 'Hiroshima: green tram stop boards.', 2),
      I('qa ae', ST('totem', '#2b2f36', 0, [ic('tramf', 'W', 0, 30), ic('lines', 'W', 0, 50)]), 'Doha and Dubai: dark modern tram stop totems.', 3),
      I('tw', ST('totem', 'W', GRY, [T('C', 'G', 26), ic('lines', 'K', 0, 50)]), 'Taiwan (Kaohsiung, New Taipei): light-rail stop totems.', 3),
      I('be', ST('tall', 'W', GRY, [T('STIB', 'W', 14, 'R'), ic('tram', 'K', 0, 24), ic('lines', 'K', 0, 26)]), 'Brussels: red-and-white STIB stop flags.', 2),
      I('ba', ST('xwide', 'W', GRY, [T('POŠTA', 'K', 30)], { pole: 2 }), 'Sarajevo: plain white stop name boards.', 3),
      I('hr', ST('tall', 'B', 'W', [T('VONČININA', 'W', 14), T('linije 4, 11, 12', 'W', 11)]), 'Zagreb: blue stop signs with the name and lines.', 2),
      I('cz', ST('tall', 'W', 'B', [ic('tram', 'K', 0, 26), T('Hlavní nádraží', 'B', 11)], { bw: 6 }), 'Czechia: white tram signs with a blue border and stop name.', 2),
      I('dk', ST('xwide', DGRY, 0, [T('Vestre Stationsvej', 'W', 20)], { pole: 2 }), 'Odense: dark grey light-rail stop boards.', 3),
      I('fi', ST('tall', 'W', GRY, [T('', 'K', 10, 'Y'), T('HO607', 'K', 12), ic('lines', 'K', 0, 36)]), 'Helsinki: white tram stop signs with a yellow top.', 2),
      I('fr', ST('totem', DGRY, 0, [T('T1', 'W', 20), ic('lines', 'W', 0, 50)]), 'France: tall grey modern tramway totems.', 3),
      I('gr', ST('xwide', TEAL, 0, [T('Λουτρά Αλίμου', 'W', 18), T('Loutra Alimou', 'W', 12)], { pole: 2 }), 'Athens tram: teal bilingual boards.', 2),
      I('ie', ST('xwide', GRY, 0, [T('Luas', 'K', 16), T('Stop name', 'K', 18)], { pole: 2 }), 'Dublin: grey Luas stop boards.', 3),
      I('lu', ST('xwide', GRY, 0, [T('Pafendall', 'K', 24)], { pole: 2 }), 'Luxembourg: grey tram stop name boards.', 3),
      I('nl', ST('tall', 'W', GRY, [IB('tram', 'K', 'W', 'B', 24), T('Leidseplein', 'K', 11), ic('lines', 'B', 0, 34)]), 'Netherlands: the blue top strip with a boxed tram.', 2),
      I('pt', ST('xwide', GRY, 0, [T('25 DE ABRIL', 'K', 26)], { pole: 2 }), 'Portugal (Almada): grey station boards.', 3),
      I('ro', ST('xwide', 'B', 'W', [T('PIATA PODGORIA', 'W', 20)], { pole: 2 }), 'Romania (Arad): blue stop name boards.', 3),
      I('es', ST('wide', 'W', GRY, [O('metro', 'R', 'R', 50, 'W')]), 'Valencia: red metro roundel at tram stops.', 2),
      I('es', ST('totem', DGRY, 0, [ic('tramf', 'W', 0, 30), ic('lines', 'W', 0, 50)]), 'Spain: modern tram stop totems.', 3),
      I('se', ST('tall', 'B', 'W', [T('B', 'W', 40), T('Stop', 'W', 14)]), 'Sweden (Gothenburg): blue stop signs.', 3),
      I('ch', ST('xwide', 'W', GRY, [T('Bahnhof', 'K', 22)], { pole: 2 }), 'Switzerland: white stop name boards.', 3),
      I('tr', ST('xwide', 'B', 'W', [T('Kent Meydanı', 'W', 26)], { pole: 2 }), 'Turkey: blue tram stop name boards.', 2),
      I('gb', ST('xwide', 'W', GRY, [T('St Andrew Square', 'K', 20)], { pole: 2 }), 'UK tram stops: white name boards.', 3),
      I('ca', ST('xwide', '#2b2f36', 0, [T('Kingsway', 'W', 22)], { pole: 2 }), 'Canada: dark LRT station name boards.', 3),
      I('mx', ST('xwide', 'B', 'W', [T('HUIPULCO', 'W', 26)], { pole: 2 }), 'Mexico City: blue Tren Ligero stop boards.', 3),
      I('us', ST('circ', 'B', 'R', [T('RTA', 'W', 30)], { bw: 10 }), 'Cleveland: round RTA signs.', 3),
      I('us', ST('tall', 'G', 'W', [T('TROLLEY', 'W', 12), ic('tramf', 'W', 0, 40)]), 'Philadelphia: green TROLLEY signs.', 3),
      I('us', ST('xwide', '#2b2f36', 0, [T('PARK AVENUE', 'W', 18), T('STATION', 'W', 14)], { pole: 2 }), 'USA: dark light-rail station boards.', 3),
      I('au', ST('circ', 'R', 'W', [ic('tramf', 'W', 0, 60)]), 'Canberra: red circle with a white tram.', 2),
      I('au', ST('tall', 'G', 'W', [ic('tramf', 'W', 0, 36), T('Stop', 'W', 14), T('18', 'W', 22)]), 'Melbourne: green numbered tram stop signs.', 1),
      I('nz', ST('sq', 'W', 'R', [ic('nopark', 'R', 0, 30), ic('tram', 'R', 0, 22), T('Tram Stop', 'R', 14)]), 'Christchurch: red Tram Stop signs.', 2),
      I('ar', ST('xwide', 'Y', 0, [T('Gabino Ezeiza', 'K', 22)], { pole: 2 }), 'Buenos Aires: yellow station boards.', 3),
      I('br co', ST('xwide', 'K', 0, [T('CANDELÁRIA', 'W', 24)], { pole: 2 }), 'Rio (VLT) and Medellín: black station boards.', 3),
    ],
  });

  // ======================= TRAM SPEED SIGNS =======================
  const SP = (sh, bg, bd, n, fg = 'K', o = {}) => ST(sh, bg, bd, [T(n, fg, sh === 'dia' || sh === 'tridn' ? 50 : 58)], o);
  FM_CLUE_SET({
    id: 'tram-speed', name: 'Tram speed signs', section: 'Signs', icon: '🚃',
    desc: 'Speed limit signs meant for trams: diamonds, yellow squares and odd numbers like 4.5.',
    guessQ: 'Which country uses this tram speed sign?', spotQ: 'Which tram speed sign is from {c}?',
    items: [
      I('tn', SP('tridn', 'Y', 'K', '10'), 'Tunis: yellow downward triangles.', 2),
      I('tn', SP('tridn', 'Y', 'K', '15', 'K', { x: 'R' }), 'Tunis: end of tram limit, crossed in red.', 3),
      I('hk', ST('tall', 'W', 'K', [T('60', 'K', 30), T('LS', 'K', 26)]), 'Hong Kong: white LS (light rail speed) boards.', 3),
      I('hk', SP('tall', 'Y', 'K', '50', 'K', { x: 'K' }), 'Hong Kong: yellow end-of-limit boards.', 3),
      I('id', SP('dia', '#2f3a4a', AMB, '20', AMB, { bw: 8 }), 'Indonesia: dark diamonds with orange numbers.', 2),
      I('il', SP('tall', 'W', 'K', '3.0'), 'Israel: decimal numbers (3.0 = 30 km/h) on white boards.', 2),
      I('il', SP('tall', AMB, 'K', '2.5'), 'Israel: orange boards with decimal numbers.', 2),
      I('jp ie lu us ae be br', SP('sq', 'W', 'K', '15'), 'Plain white square with a black number: Japan, Ireland, Luxembourg, USA, UAE, Belgium, Brazil.', 1),
      I('ru', ST('wide', '#c98a3a', 'K', [T('ТРАМВАЮ', 'K', 12), T('15', 'K', 34), T('в кривой', 'K', 11)]), 'Russia: brown ТРАМВАЮ (for trams) boards.', 2),
      I('ru rs ro lv', SP('circ', 'W', 'R', '20', 'K', { bw: 12 }), 'Russia, Serbia, Romania, Latvia: ordinary red-ringed speed signs hung for trams.', 2),
      I('ru ua', ST('circ', 'W', 'K', [], { x: 'K', bw: 3 }), 'End of restrictions disc: Russia, Ukraine.', 3),
      I('tw', SP('dia', 'W', 'K', '15'), 'Taiwan: white diamonds with black numbers.', 2),
      I('tw', SP('dia', 'W', 'B', '40', 'K', { bw: 6 }), 'Taiwan: blue-bordered diamonds.', 3),
      I('tw', ST('dia', 'W', 'B', [T('10', 'K', 26), T('15', 'K', 26)], { bw: 6 }), 'Taiwan: split diamond with two limits.', 3),
      I('at de', ST('pent', AMB, 'K', [T('A', 'K', 22), T('10', 'K', 30)]), 'Austria/Germany: orange downward pentagon with A over the number (advance warning).', 2),
      I('be at', SP('sq', 'W', 'R', '35', 'R', { bw: 5 }), 'Belgium and Austria: red number in a red frame.', 2),
      I('be se', SP('sq', 'W', 'R', '', 'K', { x: 'R', bw: 5 }), 'Belgium/Sweden: end of tram limit, red slash.', 3),
      I('ba hr', SP('circ', 'Y', 'R', '20', 'K', { bw: 12 }), 'Bosnia: yellow discs with a red ring.', 2),
      I('bg', ST('wide', 'W', 'B', [T('5км', 'B', 44)], { bw: 6, pole: 0 }), 'Bulgaria: plates hung from the wire, number with км.', 2),
      I('hr', SP('dia', AMB, '#8e1d23', '30', 'K', { bw: 8 }), 'Croatia: orange diamonds with a dark red rim.', 2),
      I('hr', SP('dia', AMB, '#8e1d23', '5', 'K', { bw: 8, x: 'K' }), 'Croatia: end-of-limit diamond.', 3),
      I('cz sk', SP('tall', 'W', 'K', '', 'K', { x: 'K' }), 'Czechia/Slovakia: end of tram limit, black diagonal.', 3),
      I('dk no', SP('tall', 'Y', 'K', '4'), 'Denmark and Norway: single digits meaning ×10 km/h (yellow or orange boards).', 2),
      I('dk', ST('tall', 'Y', 'K', [T('4⁵', 'K', 54)]), 'Denmark: half values like 4⁵ (45 km/h).', 2),
      I('dk no', SP('tall', 'W', 'K', '6', 'K', { bw: 6 }), 'Denmark/Norway: white boards with a single digit.', 2),
      I('fi', ST('wide', AMB, 'K', [T('10km/h', 'K', 34)], { pole: 0 }), 'Finland: orange 10km/h plates on the wire.', 2),
      I('fr es gr de cz sk', SP('sq', 'Y', 'K', '40'), 'Yellow plate with a black number: France, Spain, Greece, Germany, Czechia, Slovakia.', 1),
      I('es', ST('sq', 'Y', 'K', [ic('tri', 'R', 0, 10), T('35', 'K', 50)]), 'Spain: yellow square with a little red catenary mark on top.', 2),
      I('es', ST('totem', 'Y', 'R', [T('1', 'K', 40), T('5', 'K', 40)]), 'Spain: tall narrow yellow boards with stacked digits.', 3),
      I('hu hk', ST('circ', AMB, 0, [T('30', 'K', 50)], { pole: 0 }), 'Orange discs with a black number: Hungary (often hung on the wire) and Hong Kong.', 2),
      I('it', ST('xwide', 'B', 'W', [T('TRAM', 'W', 20), T('A PASSO D\'UOMO', 'W', 14)]), 'Italy: TRAM A PASSO D\'UOMO (walking pace).', 2),
      I('it', ST('xwide', 'B', 'W', [T('FINE', 'W', 20), T('RALLENTAMENTO', 'W', 14)]), 'Italy: FINE RALLENTAMENTO (end of slow down).', 3),
      I('lv', ST('circ', 'B', 'W', [T('20', 'W', 50)], { x: 'R' }), 'Latvia: blue disc with a crossed-out 20.', 3),
      I('pl pt', SP('tall', 'W', 'R', '30', 'K', { bw: 6 }), 'Poland/Portugal: white boards with a red border.', 2),
      I('pl pt', SP('tall', 'W', 'R', '30', 'K', { bw: 6, x: 'K' }), 'Poland/Portugal: the crossed-out version ends the limit.', 3),
      I('ch', SP('small', 'W', 'K', '20', 'K', { pole: 0 }), 'Switzerland: small white plates hung from the wire.', 2),
      I('tr', SP('tri', 'W', 'G', '40', 'K', { bw: 9 }), 'Turkey: white triangles with a green rim.', 2),
      I('tr', ST('circ', 'W', 'R', [T('25', 'K', 30), T('HIZ SINIRI', 'W', 10, 'R')], { bw: 10 }), 'Turkey: HIZ SINIRI (speed limit) plates.', 3),
      I('ua', ST('tall', 'Y', 'K', [ic('tram', 'K', 0, 14), O('15', 'R', 'W', 44, 'K')], { pole: 0 }), 'Ukraine: yellow plates with a tram and red-ringed number.', 2),
      I('gb', SP('dia', 'W', 'K', '30'), 'UK: white diamond with a black number (tramway limit).', 1),
      I('ca', SP('dia', AMB, 'K', '20'), 'Canada: orange diamonds.', 2),
      I('mx', ST('tall', 'W', 'K', [O('40', 'R', 'W', 56, 'K')]), 'Mexico: red-ringed number on a white board.', 2),
      I('mx', ST('dia', 'W', 'K', [T('S', 'K', 22), T('20', 'K', 30)]), 'Mexico: white diamond with S over the number.', 3),
      I('us', ST('tall', 'O', 'K', [ic('tramf', 'K', 0, 26), T('10', 'K', 26), T('MPH', 'K', 14)]), 'USA: orange boards with a tram and MPH.', 2),
      I('us', ST('tall', 'W', 'K', [T('Y', 'K', 22), T('5', 'K', 36)]), 'USA: Y-prefixed yard speed boards.', 3),
      I('au', ST('tall', 'Y', 'K', [ic('tram', 'K', 0, 16), O('40', 'K', 'Y', 56, 'K')]), 'Melbourne/Canberra: yellow sign with a tram and ringed number.', 1),
      I('au', ST('tall', 'Y', 'K', [ic('tram', 'K', 0, 16), O('NS', 'K', 'Y', 56, 'K')]), 'Melbourne: NS (normal speed) boards.', 3),
      I('au', ST('tall', 'B', 'W', [ic('tram', 'W', 0, 16), O('30', 'W', 'B', 56, 'W')]), 'Sydney: blue sign with a tram and white ring.', 1),
      I('au', ST('tall', 'W', 'K', [O('60', 'R', 'W', 44, 'K'), ic('tram', 'K', 0, 16), T('ONLY', 'W', 14, 'R')]), 'Gold Coast: standard speed sign with a tram and ONLY.', 2),
      I('au', ST('tall', 'O', 'K', [ic('tram', 'K', 0, 16), O('10', 'K', 'O', 56, 'K')]), 'Adelaide: orange tram speed signs.', 2),
      I('au', ST('tall', 'B', 'W', [T('SECTION', 'W', 12), T('20', 'W', 50)]), 'Sydney: SECTION speed boards.', 3),
      I('au', ST('tall', 'Y', 'K', [ic('tram', 'K', 0, 16), O('X10', 'K', 'Y', 56, 'K')]), 'Newcastle: X10 boards.', 3),
      I('co', SP('dia', 'W', 'R', '20', 'K', { bw: 6 }), 'Colombia (Medellín): white diamonds with a red rim.', 2),
      I('co', ST('dia', 'W', 'R', [T('15', 'K', 24), T('10', 'K', 24)], { bw: 6 }), 'Colombia: split diamonds with two values.', 3),
    ],
  });

  // ======================= BACKS OF SIGNS =======================
  const G = '#9ea4a8', LG = '#c4c8cb', DK = '#4b5056', BK0 = '#2a2c2f';
  FM_CLUE_SET({
    id: 'sign-backs', name: 'Backs of signs', section: 'Signs', icon: '🔙',
    desc: 'What signs look like from behind: colour of the back, rims and mounting brackets.',
    guessQ: 'Which country has sign backs like this?', spotQ: 'Which sign back is from {c}?',
    items: [
      I('cy il ax', BK('circ', G, 'v'), 'Plain grey round sign back clamped to the pole: very common.', 2),
      I('me im pr us mp cl ec', BK('oct', G, 'v'), 'Plain grey octagon (stop sign) back.', 2),
      I('jo fo no si au gu', BK('tridn', G, 'v'), 'Plain grey yield-sign back.', 2),
      I('bw il sn', BK('tri', DK, 'v'), 'Dark grey triangle backs.', 2),
      I('na gb', BK('tri', LG, 'h2'), 'Light triangle backs with horizontal rails: Namibia, UK.', 2),
      I('ng', BK('rect', 'B', 'v'), 'Nigeria: blue-painted sign backs.', 1),
      I('za', BK('rect', G, 'ribs'), 'South Africa: ribbed metal sign backs.', 2),
      I('tn', BK('wide', G, 'h2'), 'Tunisia: wide grey backs with two rails.', 3),
      I('kh lv cr', BK('dia', G, 'cross'), 'Diamond backs with a cross-shaped bracket: Cambodia, Latvia, Costa Rica.', 3),
      I('cx vi', BK('rect', G, 'v'), 'Plain grey rectangular backs.', 3),
      I('in', BK('tri', BK0, 'h1', { rim: 'W' }), 'India: dark triangle backs with the white edge showing.', 2),
      I('id om', BK('rect', G, 'rail'), 'Indonesia/Oman: rectangular backs on a vertical channel.', 2),
      I('jp eg pm', BK('circ', G, 'rail'), 'Round signs bolted to a wide vertical channel: Japan, Egypt, Saint Pierre and Miquelon.', 2),
      I('jp hu sm', BK('circ', LG, 'rail', { n: 2 }), 'Two signs stacked on one channel: Japan, Hungary, San Marino.', 2),
      I('kz', BK('wide', G, 'h1'), 'Kazakhstan: small wide signs on one bar.', 3),
      I('la', BK('oct', TEAL, 'v'), 'Laos: teal-painted backs.', 1),
      I('my', BK('oct', LG, 'rail'), 'Malaysia: dark channel on light backs.', 2),
      I('kr', BK('circ', '#e6e8ea', 'h2'), 'South Korea: white round backs with long horizontal brackets.', 2),
      I('th cw', BK('wide', G, 'frame'), 'Big boards with a visible frame: Thailand, Curaçao.', 2),
      I('ae cz gi', BK('rect', G, 'h2'), 'Rectangular backs with two horizontal rails.', 3),
      I('al mk rs', BK('wide', BK0, 'grid'), 'Black-painted big boards with rails: Albania, North Macedonia, Serbia.', 2),
      I('ad', BK('wide', LG, 'h2'), 'Andorra: light backs with rails.', 3),
      I('ad no ae', BK('rect', LG, 'ribs'), 'Ribbed light backs: Andorra, Norway, UAE.', 3),
      I('hr ie de', BK('oct', LG, 'h2'), 'Octagon backs with two horizontal rails.', 3),
      I('hr pt gb', BK('wide', G, 'grid'), 'Grey boards with several horizontal rails.', 3),
      I('cz es se', BK('wide', G, 'ribs'), 'Ribbed grey boards on two posts.', 3),
      I('fi', BK('circ', '#8e9a86', 'v'), 'Finland: greenish-grey round backs.', 2),
      I('ge', BK('circ', DK, 'h2'), 'Georgia: dark round backs with rails.', 3),
      I('de li', BK('tridn', '#eef0f0', 'v'), 'White-painted yield backs: Germany, Liechtenstein.', 2),
      I('it', BK('rect', BK0, 'h2'), 'Italy: very dark sign backs.', 2),
      I('je', BK('tridn', LG, 'v', { pc: BK0 }), 'Jersey: light backs on dark poles.', 3),
      I('lt', BK('circ', G, 'h2'), 'Lithuania: round backs with rails.', 3),
      I('lt', BK('wide', '#b4b2c8', 'h1'), 'Lithuania: lilac-grey board backs.', 3),
      I('lu mc', BK('oct', DK, 'v'), 'Dark grey octagon backs: Luxembourg, Monaco.', 2),
      I('lu', BK('rect', DK, 'rail'), 'Luxembourg: dark backs on a channel.', 3),
      I('mt', BK('circ', DK, 'diag'), 'Malta: dark round backs on an angled arm.', 2),
      I('nl cw', BK('tri', G, 'v', { rim: 'R' }), 'Grey backs with the red edge showing: Netherlands, Curaçao.', 2),
      I('nl', BK('circ', G, 'v', { rim: 'R' }), 'Netherlands: round backs with a red rim.', 2),
      I('nl', BK('circ', G, 'v', { rim: 'B' }), 'Netherlands: round backs with a blue rim.', 2),
      I('mk', BK('wide', BK0, 'cross'), 'North Macedonia: black boards.', 3),
      I('si', BK('rect', DK, 'grid'), 'Slovenia: dark backs with rails.', 3),
      I('se', BK('circ', G, 'v', { mk: 'Y' }), 'Sweden: yellow stickers on the back of roadwork signs.', 2),
      I('cr co mx', BK('oct', LG, 'cross'), 'Octagon backs with a cross bracket: Costa Rica, Mexico, Colombia.', 2),
      I('do gu', BK('oct', '#5d6166', 'v'), 'Speckled dark backs: Dominican Republic, Guam.', 3),
      I('pa', BK('dia', DK, 'v'), 'Panama: dark diamond backs.', 3),
      I('us', BK('wide', LG, 'grid'), 'USA: big guide signs with many rails.', 3),
      I('us', BK('rect', '#e6e8ea', 'rail'), 'Wisconsin: light backs on a channel post.', 3),
      I('as', BK('oct', G, 'ribs'), 'American Samoa: ribbed octagon backs.', 3),
      I('nz', BK('tridn', LG, 'h1'), 'New Zealand: light yield backs with a top bar.', 3),
      I('nz', BK('wide', '#7f93b0', 'grid'), 'New Zealand: blue-grey big boards.', 3),
      I('br', BK('circ', BK0, 'v'), 'Brazil: black-painted sign backs.', 1),
      I('co', BK('circ', '#f2f2ee', 'cross'), 'Colombia: white round backs with a cross bracket.', 2),
      I('ec', BK('rect', TEAL, 'v'), 'Ecuador: teal-painted backs.', 2),
      I('pe uy', BK('wide', BK0, 'frame'), 'Peru/Uruguay: dark framed board backs.', 3),
    ],
  });

  // ======================= RIVER SIGNS =======================
  const RV = (bg, bd, name, fg = 'W', wave = 'W', o = {}) => {
    const lines = name.split('|'), fs = o.fs || (lines.length > 1 ? 18 : 26);
    let rows;
    if (o.left) rows = lines.map((l, i) => i === 0 ? ['W', l, fg, fs + 4, wave] : T(l, fg, fs));
    else if (o.top && wave) rows = [ic('wave2', wave, 0, 20), ...lines.map(l => T(l, fg, fs))];
    else rows = [...lines.map(l => T(l, fg, fs)), ...(wave ? [ic('wave2', wave, 0, 20)] : [])];
    return ST(o.sh || 'xwide', bg, bd, rows, { pole: 2 });
  };
  FM_CLUE_SET({
    id: 'river-signs', name: 'River name signs', section: 'Signs', icon: '🌊',
    desc: 'Signs naming rivers at bridges: colours, wave symbols and the local word for river.',
    guessQ: 'Which country has this river sign?', spotQ: 'Which river sign is from {c}?',
    items: [
      I('bw', RV(LG, 'K', 'BOTETI', 'K', 'B'), 'Southern Africa: light boards with the name over blue waves.', 1),
      I('sz', RV(LG, 'K', 'LUSUTFU', 'K', 'B'), 'Eswatini: name over blue waves.', 1),
      I('ls', RV(LG, 'K', 'TSOAING', 'K', 'B'), 'Lesotho: name over blue waves.', 1),
      I('za', RV('W', 'K', 'VAAL', 'K', 'B'), 'South Africa: white board, name over blue waves.', 1),
      I('na', RV('W', 'K', 'OMUTHIYA', 'B', 'B'), 'Namibia: blue name and waves on white.', 1),
      I('mg', RV(DGRY, 'W', 'SAMBIRANO', 'W', 'W', { left: 1 }), 'Madagascar: dark board with waves left of the name.', 2),
      I('re', RV(BRN, 'W', 'Rivière de l\'Est', 'W', 'W', { left: 1 }), 'Réunion: brown board with waves to the left.', 2),
      I('sn', RV(DGRY, 'W', 'FLEUVE GAMBIE', 'W', 'W', { left: 1 }), 'Senegal: FLEUVE with waves on the left.', 2),
      I('tn', RV(LG, 'K', 'جسر علي وادي مليان|OUVRAGE SUR OUED MELIANE', 'K', 0, { fs: 14 }), 'Tunisia: bilingual OUED (river) bridge plates.', 2),
      I('il', RV(BRN, 'W', 'הירדן|Jordan', 'W', 'W'), 'Israel: brown trilingual signs with waves.', 2),
      I('jp', RV(DG, 'W', '富士川|Fujigawa Riv.', 'W', 0), 'Japan: green signs with kanji and "Riv."', 1),
      I('kz', RV('B', 'W', 'ШАГАН өз.|riv. SHAGAN', 'W', 0), 'Kazakhstan: blue, with өз. (river) and riv.', 2),
      I('kg', RV('B', 'W', 'КАРАСУУ с.|r. KARASUU', 'W', 0), 'Kyrgyzstan: blue, with с. (suu, water).', 2),
      I('kg', RV(LB, 0, 'р. ОТМОК суусу|river OTMOK', 'W', 0), 'Kyrgyzstan: light-blue plates with суусу.', 3),
      I('my', RV(DG, 'W', 'Btg. Kayan Ulu', 'W', 0), 'Malaysia (Borneo): Btg. = Batang (river).', 2),
      I('my', RV('W', 'G', 'SG. DAMANSARA', 'G', 0, { fs: 22 }), 'Malaysia: Sg. = Sungai (river), white with green.', 2),
      I('mn', RV(LB, 'W', 'ТУУЛ ГОЛ', 'W', 0), 'Mongolia: ГОЛ = river.', 2),
      I('ru', RV('B', 'W', 'р. НАРА', 'W', 0), 'Russia: р. = река (river).', 1),
      I('tw', RV(DG, 'W', '曾文溪|Zengwun River', 'W', 0), 'Taiwan: green, 溪 or 河 with River.', 2),
      I('th', RV(DG, 'W', 'แม่น้ำท่าจีน|ทล.002 300 เมตร', 'W', 0, { fs: 16 }), 'Thailand: green boards starting แม่น้ำ (river).', 2),
      I('al', RV(LG, 'K', 'SHUSHICE', 'K', 'B', { top: 1 }), 'Albania: waves above the name.', 2),
      I('al', RV(BRN, 'W', 'Përroi KARDHIQIT', 'W', 0), 'Albania: brown boards.', 3),
      I('ad', RV(BRN, 'W', 'riu Valira', 'W', 0), 'Andorra: brown "riu" signs.', 2),
      I('at', RV('B', 'W', 'Donau', 'W', 'W'), 'Austria: blue name with white waves.', 1),
      I('at', RV(LG, 'K', 'Rußbach', 'B', 'B'), 'Austria: grey boards with blue waves for small streams.', 2),
      I('be', RV('W', 'B', 'Schelde', 'B', 'B', { left: 1 }), 'Belgium: white with blue waves on the left.', 1),
      I('be', RV('W', 'B', 'L\'Amblève', 'B', 'B'), 'Wallonia: white with blue waves.', 2),
      I('bg', RV('B', 'W', 'река Марица|Maritsa River', 'W', 0), 'Bulgaria: blue bilingual река signs.', 1),
      I('hr', RV(NB, 'W', 'Sava', 'W', 'W'), 'Croatia: blue with waves.', 1),
      I('hr', RV('Y', 'K', 'Neretva', 'K', 'K'), 'Croatia: yellow tourist-style river boards.', 2),
      I('hr', RV('G', 'W', 'Krka', 'W', 'W'), 'Croatia: green (motorway) river boards.', 2),
      I('cz', RV('B', 'W', 'LABE', 'W', 'W'), 'Czechia: blue with waves.', 1),
      I('cz', RV(NB, 'W', 'VLTAVA', 'W', 0), 'Czechia: dark blue on motorways.', 2),
      I('dk', RV('B', 'W', 'Skjern å', 'W', 'W'), 'Denmark: å = river.', 1),
      I('ee', ST('xwide', 'B', 'W', [T('EMAJÕGI', 'W', 22), T('Äksi kihelkond', 'W', 14, BRN)], { pole: 2 }), 'Estonia: jõgi = river; brown parish plate below.', 2),
      I('fi', RV('B', 'W', 'KITINEN', 'W', 0), 'Finland: blue name boards.', 2),
      I('fr', RV(BK0, 'W', 'La Loire', 'W', 'W', { left: 1 }), 'France: dark boards with waves to the left.', 1),
      I('ge', RV('B', 'W', 'მდ. ქორათი|riv. KORATI', 'W', 0), 'Georgia: მდ. = river.', 2),
      I('de', RV(BRN, 'W', 'Leine', 'W', 'W'), 'Germany: brown boards with white waves.', 1),
      I('de', RV(BRN, 'W', 'Neckar', 'W', 'W', { fs: 30 }), 'Germany: brown river signs on motorways.', 2),
      I('de', RV('G', 'Y', 'Isar', 'Y', 'Y'), 'Bavaria: green with yellow.', 2),
      I('gr', RV('B', 'W', 'Ποταμός Ευρώτας|Evrotas River', 'Y', 0), 'Greece: Ποταμός (river), blue on national roads.', 1),
      I('gr', RV('G', 'W', 'Ποταμός Κομψάτος|Kompsatos river', 'W', 0), 'Greece: green on motorways.', 2),
      I('hu', RV(BRN, 'W', 'DUNA', 'W', 'W'), 'Hungary: brown with waves.', 1),
      I('is', RV('B', 0, 'Grund', 'Y', 0), 'Iceland: blue with yellow text.', 2),
      I('ie', RV(BRN, 'W', 'An Bhóinn|RIVER BOYNE', 'W', 0, { fs: 18 }), 'Ireland: brown, Irish name over English.', 1),
      I('it', RV('W', 'K', 'fiume PIAVE|Sacro alla Patria', 'K', 'B'), 'Italy: white "fiume" boards.', 1),
      I('xk', RV(LB, 'W', 'Lumi Erenik|Reka Erenik', 'W', 0), 'Kosovo: Lumi (Albanian) and Reka (Serbian).', 2),
      I('lv', RV(NB, 'W', 'Gauja', 'W', 'W'), 'Latvia: blue with waves.', 1),
      I('lt', RV('B', 'W', 'MINIJA', 'W', 'W'), 'Lithuania: blue with waves.', 1),
      I('nl', RV(BRN, 'W', 'Lek', 'W', 'W'), 'Netherlands: brown with waves.', 1),
      I('nl', RV('B', 'W', 'Amsterdam Rijnkanaal', 'W', 'W', { fs: 20 }), 'Netherlands: blue canal signs.', 2),
      I('nl', RV('W', 'B', 'Wilhelminakanaal', 'B', 'B', { fs: 20 }), 'Netherlands: white with blue waves.', 2),
      I('mk', RV('G', 'W', 'Река Вардар|Reka Vardar', 'W', 0), 'North Macedonia: green, Река.', 2),
      I('mk', RV('B', 'W', 'Вардар|Vardar', 'W', 'W'), 'North Macedonia: blue with waves.', 2),
      I('no', RV('B', 'W', 'Glomma', 'W', 0), 'Norway: blue name boards.', 2),
      I('pl', RV(NB, 'W', 'Wisła', 'W', 'W'), 'Poland: blue with white waves.', 1),
      I('pt', RV(BRN, 'W', 'rib.ra de Mortágua', 'W', 0), 'Portugal: brown, ribeira/rio.', 2),
      I('ro', RV('G', 'W', 'Fluviul|Dunărea', 'W', 0), 'Romania: green, Fluviul or Râul.', 2),
      I('ro', RV('B', 'W', 'Râul|Dâmbovița', 'W', 'W'), 'Romania: blue Râul signs.', 1),
      I('ro', RV(NB, 'W', 'Olt', 'W', 'W', { left: 1, fs: 30 }), 'Romania: big waves left of the name.', 2),
      I('rs', RV('B', 'W', 'Дунав|Dunav', 'W', 'W', { top: 1 }), 'Serbia: Cyrillic and Latin.', 2),
      I('rs', RV('B', 'W', 'Reka|Tisa', 'W', 0), 'Serbia: Reka (river).', 2),
      I('sk', RV(LB, 'W', 'VÁH', 'W', 'W'), 'Slovakia: blue with waves.', 1),
      I('si', RV('B', 'W', 'Reka|Soča', 'W', 0), 'Slovenia: Reka.', 2),
      I('si', RV('B', 'W', 'Soča', 'W', 'W'), 'Slovenia: blue with waves.', 1),
      I('gb', RV(BRN, 'W', 'RIVER|BURE', 'W', 0), 'UK: brown RIVER boards.', 2),
      I('cr', RV(DG, 'W', 'QUEBRADA IGNACIA', 'W', 0), 'Costa Rica: QUEBRADA (stream).', 2),
      I('us', RV(DG, 'W', 'Columbia|River', 'W', 0), 'USA: green "... River" signs.', 1),
      I('au', RV('W', 'K', 'MOLONGLO RIVER', 'K', 0, { fs: 20 }), 'Australia: white RIVER boards.', 2),
    ],
  });
})();
