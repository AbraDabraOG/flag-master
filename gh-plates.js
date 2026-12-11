// GeoHints-based clues: plates (licence plates, state plates, house numbers, street words, driving side, domains,
// phone codes, currencies). Drawings are our own schematic SVGs; geohints.com photos were used only as reference.
// Notes are our own words.
(() => {
  const A = FM_CLUE_ART, col = A.col, svg = A.svg;
  const f1 = v => (Math.round(v * 10) / 10).toString();
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const PF = `font-family="'Bahnschrift','DIN Alternate','Arial Narrow',Arial,sans-serif" font-weight="bold"`;
  const SF = 'font-family="Arial, sans-serif" font-weight="bold"';
  const SCR = 'font-family="Georgia, \'Times New Roman\', serif" font-style="italic" font-weight="bold"';
  const cw = ch => /[฀-໿ក-៿　-鿿가-힯ༀ-࿿]/.test(ch) ? 1 : /[ऀ-৿]/.test(ch) ? 0.75 : /[A-Z0-9ÅÄÖŠ★]/.test(ch) ? 0.6 : /[ .,:·\-–=/']/.test(ch) ? 0.3 : 0.52;
  const est = s => [...String(s)].reduce((n, ch) => n + cw(ch), 0);
  // text centred on (x, cy), squeezed to maxW
  const T = (x, cy, s, fs, fill, maxW, font = PF, anchor = 'middle') => {
    if (s === '' || s == null) return '';
    const L = Math.min(est(s) * fs, maxW);
    return `<text x="${f1(x)}" y="${f1(cy + fs * 0.36)}" text-anchor="${anchor}" font-size="${f1(fs)}" fill="${col(fill)}" ${font} textLength="${f1(L)}" lengthAdjust="spacingAndGlyphs">${esc(s)}</text>`;
  };

  // ---------- mini flags ----------
  const rect = (x, y, w, h, c) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${c}"/>`;
  const STRIPES = {
    ru: ['h', '#fff', '#1c3f94', '#d52b1e'], ua: ['h', '#0057b7', '#ffd700'], ng: ['v', '#008751', '#fff', '#008751'], mn: ['v', '#c4272f', '#015197', '#c4272f'],
    bo: ['h', '#d52b1e', '#f9e300', '#007934'], pe: ['v', '#d91023', '#fff', '#d91023'], gh: ['h', '#ce1126', '#fcd116', '#006b3f'], ug: ['h', '#000', '#fcdc04', '#d90000', '#000', '#fcdc04', '#d90000'],
    cr: ['h', '#002b7f', '#fff', '#ce1126', '#ce1126', '#fff', '#002b7f'], mc: ['h', '#ce1126', '#fff'], al: ['h', '#e41e20'], lb: ['h', '#ed1c24', '#fff', '#fff', '#ed1c24'],
    kg: ['h', '#e8112d'], kz: ['h', '#00afca'], mk: ['h', '#d20000'], ar: ['h', '#74acdf', '#fff', '#74acdf'], br: ['h', '#009c3b'], py: ['h', '#d52b1e', '#fff', '#0038a8'], uy: ['h', '#fff', '#0038a8', '#fff', '#0038a8', '#fff'],
    us: ['h', '#b22234', '#fff', '#b22234', '#fff', '#b22234', '#fff', '#b22234'], gb: ['h', '#012169'], eu: ['h', '#003399'], ge: ['h', '#fff'], np: ['h', '#fff'], ch: ['h', '#d52b1e'], eng: ['h', '#fff'], sco: ['h', '#005eb8'], wls: ['h', '#fff', '#00b140'],
    ax: ['h', '#0064ae'], fo: ['h', '#fff'], is: ['h', '#02529c'], no: ['h', '#ba0c2f'], il: ['h', '#fff'], ls: ['h', '#00209f', '#fff', '#009543'], cant: ['h', '#fff'], bg: ['h', '#fff', '#00966e', '#d62612'],
    za: ['h', '#de3831', '#fff', '#002395'], pk: ['v', '#fff', '#01411c', '#01411c', '#01411c'], ae: ['h', '#00732f', '#fff', '#000'], ca: ['v', '#d52b1e', '#fff', '#fff', '#d52b1e'], au: ['h', '#00247d'],
  };
  function flag(k, x, y, w, h) {
    const st = STRIPES[k] || ['h', '#888'];
    const n = st.length - 1;
    let s = st.slice(1).map((c, i) => st[0] === 'h' ? rect(x, y + i * h / n, w, h / n + 0.05, c) : rect(x + i * w / n, y, w / n + 0.05, h, c)).join('');
    const cx = x + w / 2, cy = y + h / 2;
    const nordic = (c1, c2) => rect(x + w * 0.28, y, w * 0.2, h, c1) + rect(x, cy - h * 0.12, w, h * 0.24, c1) + (c2 ? rect(x + w * 0.33, y, w * 0.1, h, c2) + rect(x, cy - h * 0.06, w, h * 0.12, c2) : '');
    if (k === 'no') s += nordic('#fff', '#00205b');
    if (k === 'is') s += nordic('#fff', '#dc1e35');
    if (k === 'fo') s += nordic('#0065bd', '#ef303e');
    if (k === 'ax') s += nordic('#ffd300', '#dd0000');
    if (k === 'ch') s += rect(cx - w * 0.1, y + h * 0.18, w * 0.2, h * 0.64, '#fff') + rect(cx - w * 0.3, cy - h * 0.1, w * 0.6, h * 0.2, '#fff');
    if (k === 'cant') s += `<path d="M${f1(x + w * 0.15)},${f1(y)} h${f1(w * 0.7)} v${f1(h * 0.55)} q0,${f1(h * 0.4)} -${f1(w * 0.35)},${f1(h * 0.45)} q-${f1(w * 0.35)},-${f1(h * 0.05)} -${f1(w * 0.35)},-${f1(h * 0.45)}z" fill="#1f8a3b"/>`;
    if (k === 'eng' || k === 'ge') s += rect(cx - w * 0.08, y, w * 0.16, h, '#ce1124') + rect(x, cy - h * 0.1, w, h * 0.2, '#ce1124');
    if (k === 'sco') s += `<path d="M${f1(x)},${f1(y)} L${f1(x + w)},${f1(y + h)} M${f1(x + w)},${f1(y)} L${f1(x)},${f1(y + h)}" stroke="#fff" stroke-width="${f1(h * 0.18)}"/>`;
    if (k === 'gb' || k === 'au') { const gw = k === 'au' ? w * 0.5 : w, gh = k === 'au' ? h * 0.5 : h, gx = x + gw / 2, gy = y + gh / 2; s += `<path d="M${f1(x)},${f1(y)} L${f1(x + gw)},${f1(y + gh)} M${f1(x + gw)},${f1(y)} L${f1(x)},${f1(y + gh)}" stroke="#fff" stroke-width="${f1(gh * 0.2)}"/>` + rect(gx - gw * 0.13, y, gw * 0.26, gh, '#fff') + rect(x, gy - gh * 0.17, gw, gh * 0.34, '#fff') + rect(gx - gw * 0.07, y, gw * 0.14, gh, '#c8102e') + rect(x, gy - gh * 0.09, gw, gh * 0.18, '#c8102e'); if (k === 'au') s += `<circle cx="${f1(x + w * 0.25)}" cy="${f1(y + h * 0.75)}" r="${f1(h * 0.1)}" fill="#fff"/><circle cx="${f1(x + w * 0.75)}" cy="${f1(y + h * 0.5)}" r="${f1(h * 0.07)}" fill="#fff"/>`; }
    if (k === 'wls') s += `<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(w * 0.3)}" ry="${f1(h * 0.28)}" fill="#d30731"/>`;
    if (k === 'eu') for (let i = 0; i < 12; i++) { const an = i * Math.PI / 6; s += `<circle cx="${f1(cx + w * 0.3 * Math.cos(an))}" cy="${f1(cy + h * 0.36 * Math.sin(an))}" r="${f1(Math.max(0.6, h * 0.06))}" fill="#ffd21f"/>`; }
    if (k === 'kg' || k === 'kz' || k === 'mk') s += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(h * 0.26)}" fill="${k === 'kg' ? '#ffef00' : k === 'kz' ? '#fec50c' : '#ffe600'}"/>`;
    if (k === 'mn') s += rect(x + w * 0.1, y + h * 0.25, w * 0.13, h * 0.5, '#f9cf02');
    if (k === 'al') s += `<path d="M${f1(cx - w * 0.22)},${f1(cy - h * 0.2)} l${f1(w * 0.22)},${f1(h * 0.42)} l${f1(w * 0.22)},-${f1(h * 0.42)} l-${f1(w * 0.22)},${f1(h * 0.12)}z" fill="#000"/>`;
    if (k === 'lb') s += `<path d="M${f1(cx)},${f1(y + h * 0.2)} l${f1(w * 0.18)},${f1(h * 0.55)} h-${f1(w * 0.36)}z" fill="#00a651"/>`;
    if (k === 'il') s += rect(x, y + h * 0.12, w, h * 0.13, '#0038b8') + rect(x, y + h * 0.75, w, h * 0.13, '#0038b8');
    if (k === 'np') s = `<path d="M${f1(x + w * 0.15)},${f1(y)} L${f1(x + w * 0.85)},${f1(y + h * 0.45)} L${f1(x + w * 0.4)},${f1(y + h * 0.45)} L${f1(x + w * 0.85)},${f1(y + h)} L${f1(x + w * 0.15)},${f1(y + h)}z" fill="#dc143c" stroke="#003893" stroke-width="${f1(w * 0.07)}"/>`;
    if (k === 'us') s += rect(x, y, w * 0.45, h * 0.55, '#3c3b6e');
    if (k === 'ae') s += rect(x, y, w * 0.25, h, '#ff0000');
    if (k === 'za') s += `<path d="M${f1(x)},${f1(y)} L${f1(cx)},${f1(cy)} L${f1(x)},${f1(y + h)}z" fill="#007a4d" stroke="#ffb612" stroke-width="${f1(h * 0.08)}"/>`;
    if (k === 'pk') s += `<circle cx="${f1(x + w * 0.6)}" cy="${f1(cy)}" r="${f1(h * 0.25)}" fill="#fff"/><circle cx="${f1(x + w * 0.64)}" cy="${f1(cy - h * 0.04)}" r="${f1(h * 0.21)}" fill="#01411c"/>`;
    if (k === 'ca') s += `<path d="M${f1(cx)},${f1(y + h * 0.18)} l${f1(w * 0.12)},${f1(h * 0.3)} l-${f1(w * 0.06)},0 l0,${f1(h * 0.3)} h-${f1(w * 0.12)} l0,-${f1(h * 0.3)} l-${f1(w * 0.06)},0z" fill="#d52b1e"/>`;
    if (k === 'br') s += `<path d="M${f1(cx)},${f1(y + h * 0.12)} L${f1(x + w * 0.9)},${f1(cy)} L${f1(cx)},${f1(y + h * 0.88)} L${f1(x + w * 0.1)},${f1(cy)}z" fill="#ffdf00"/><circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(h * 0.22)}" fill="#002776"/>`;
    if (k === 'py' || k === 'ar' || k === 'uy') s += `<circle cx="${f1(k === 'uy' ? x + w * 0.2 : cx)}" cy="${f1(k === 'uy' ? y + h * 0.25 : cy)}" r="${f1(h * 0.13)}" fill="#f6b40e"/>`;
    if (k === 'ls') s += `<path d="M${f1(cx - w * 0.14)},${f1(cy + h * 0.08)} l${f1(w * 0.14)},-${f1(h * 0.2)} l${f1(w * 0.14)},${f1(h * 0.2)}z" fill="#000"/>`;
    return `<g>${s}</g>`;
  }

  // ---------- emblems (small marks between characters) ----------
  function emblem(k, cx, cy, r) {
    if (!k) return '';
    if (k.startsWith('fl:')) return flag(k.slice(3), cx - r * 1.1, cy - r * 0.75, r * 2.2, r * 1.5) + `<rect x="${f1(cx - r * 1.1)}" y="${f1(cy - r * 0.75)}" width="${f1(r * 2.2)}" height="${f1(r * 1.5)}" fill="none" stroke="#0005" stroke-width=".5"/>`;
    if (k === 'seal') return `<circle cx="${f1(cx)}" cy="${f1(cy - r * 0.55)}" r="${f1(r * 0.5)}" fill="#3a6fc4" stroke="#555" stroke-width=".4"/><circle cx="${f1(cx)}" cy="${f1(cy + r * 0.6)}" r="${f1(r * 0.55)}" fill="#ccc" stroke="#555" stroke-width=".4"/>`;
    if (k === 'chk') { let s = ''; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) s += rect(cx - r * 0.7 + i * r * 0.47, cy - r * 0.8 + j * r * 0.47, r * 0.47, r * 0.47, (i + j) % 2 ? '#fff' : '#d0102c'); return s + `<rect x="${f1(cx - r * 0.7)}" y="${f1(cy - r * 0.8)}" width="${f1(r * 1.41)}" height="${f1(r * 1.41)}" fill="none" stroke="#555" stroke-width=".4"/>`; }
    if (k === 'box3') return `<rect x="${f1(cx - r * 0.75)}" y="${f1(cy - r)}" width="${f1(r * 1.5)}" height="${f1(r * 2)}" rx="1" fill="#3a78d0"/>` + T(cx, cy, '3', r * 1.4, '#fff', r * 1.2, SF);
    if (k === 'dot') return `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r * 0.35)}" fill="#333"/>`;
    // shield in colour k
    return `<path d="M${f1(cx - r * 0.75)},${f1(cy - r)} h${f1(r * 1.5)} v${f1(r * 0.9)} q0,${f1(r * 0.8)} -${f1(r * 0.75)},${f1(r * 1.1)} q-${f1(r * 0.75)},-${f1(r * 0.3)} -${f1(r * 0.75)},-${f1(r * 1.1)}z" fill="${col(k)}" stroke="#0006" stroke-width=".5"/>`;
  }

  // ---------- background motifs (state plates etc.) ----------
  function motif(m, x, y, W, H) {
    if (!m) return '';
    const c = col(m.c || '#3a7a3a'), b = y + H, F = f1;
    switch (m.k) {
      case 'mtn': return `<path d="M${F(x)},${F(b)} L${F(x)},${F(b - H * 0.25)} L${F(x + W * 0.18)},${F(b - H * 0.55)} L${F(x + W * 0.32)},${F(b - H * 0.3)} L${F(x + W * 0.5)},${F(b - H * 0.62)} L${F(x + W * 0.68)},${F(b - H * 0.28)} L${F(x + W * 0.84)},${F(b - H * 0.5)} L${F(x + W)},${F(b - H * 0.22)} L${F(x + W)},${F(b)}z" fill="${c}" opacity=".55"/>`;
      case 'hill': return `<path d="M${F(x)},${F(b)} L${F(x)},${F(b - H * 0.22)} Q${F(x + W * 0.3)},${F(b - H * 0.42)} ${F(x + W * 0.55)},${F(b - H * 0.24)} T${F(x + W)},${F(b - H * 0.3)} L${F(x + W)},${F(b)}z" fill="${c}" opacity=".6"/>`;
      case 'wave': return `<path d="M${F(x)},${F(b)} L${F(x)},${F(b - H * 0.2)} q${F(W * 0.125)},-${F(H * 0.12)} ${F(W * 0.25)},0 t${F(W * 0.25)},0 t${F(W * 0.25)},0 t${F(W * 0.25)},0 L${F(x + W)},${F(b)}z" fill="${c}" opacity=".55"/>`;
      case 'sun': return `<circle cx="${F(x + W * 0.5)}" cy="${F(y + H * 0.55)}" r="${F(H * 0.3)}" fill="${c}" opacity=".45"/>`;
      case 'tree': return `<path d="M${F(x + W * 0.5)},${F(y + H * 0.12)} l${F(H * 0.22)},${F(H * 0.7)} h-${F(H * 0.44)}z" fill="${c}" opacity=".7"/>`;
      case 'stars': { let s = ''; for (let i = 0; i < 9; i++) s += `<circle cx="${F(x + W * (0.08 + i * 0.105))}" cy="${F(y + H * (i % 2 ? 0.8 : 0.88))}" r="${F(H * 0.035)}" fill="${c}"/>`; return s; }
      case 'city': { let s = ''; [0.1, 0.18, 0.28, 0.6, 0.7, 0.8, 0.88].forEach((p, i) => { const hh = H * (0.16 + (i * 37 % 5) * 0.05); s += rect(x + W * p, b - hh, W * 0.07, hh, c); }); return `<g opacity=".5">${s}</g>`; }
      case 'arch': return `<path d="M${F(x + W * 0.35)},${F(b)} v-${F(H * 0.55)} a${F(W * 0.15)},${F(H * 0.3)} 0 0 1 ${F(W * 0.3)},0 v${F(H * 0.55)} h-${F(W * 0.07)} v-${F(H * 0.5)} a${F(W * 0.08)},${F(H * 0.2)} 0 0 0 -${F(W * 0.16)},0 v${F(H * 0.5)}z" fill="${c}" opacity=".6"/>`;
      case 'cactus': return `<path d="M${F(x + W * 0.47)},${F(b)} v-${F(H * 0.7)} a${F(W * 0.03)},${F(W * 0.03)} 0 0 1 ${F(W * 0.06)},0 v${F(H * 0.7)}z M${F(x + W * 0.4)},${F(b - H * 0.3)} v-${F(H * 0.2)} h${F(W * 0.07)} v${F(H * 0.08)}z" fill="${c}" opacity=".7"/>`;
      case 'circle': return `<circle cx="${F(x + W * 0.5)}" cy="${F(y + H * 0.52)}" r="${F(H * 0.27)}" fill="${c}" opacity=".75"/>`;
      case 'band': return rect(x, y + H * 0.42, W, H * 0.22, c);
      case 'rainbow': return ['#e84a4a', '#f2a03a', '#f2d23a', '#4ab04a', '#4a7ae8'].map((cc, i) => `<path d="M${F(x + W * 0.12)},${F(b)} a${F(W * 0.38 - i * 4)},${F(H * 0.7 - i * 4)} 0 0 1 ${F(W * 0.76 - i * 8)},0" transform="translate(${i * 4},0)" fill="none" stroke="${cc}" stroke-width="3.5" opacity=".6"/>`).join('');
      case 'swoosh': return `<path d="M${F(x)},${F(b - H * 0.15)} Q${F(x + W * 0.5)},${F(b - H * 0.6)} ${F(x + W)},${F(b - H * 0.3)}" fill="none" stroke="${c}" stroke-width="${F(H * 0.08)}" opacity=".7"/>`;
      case 'field': return rect(x, b - H * 0.3, W, H * 0.3, c) + `<path d="M${F(x)},${F(b - H * 0.3)} h${F(W)}" stroke="#0002"/>`;
      default: return '';
    }
  }

  // ---------- one plate ----------
  // p: { s, bg, bg2, fg, bd, fr, tb, sp, L, R, H, F, fl, tx, em, mo }
  const SH = { eu: [184, 40], mid: [168, 56], us: [150, 76], sq: [100, 74], short: [118, 54], jp: [140, 70] };
  function drawPlate(p, cx, cy, scale) {
    const [w0, h0] = SH[p.s || 'eu'];
    const W = w0 * scale, H = h0 * scale, x = cx - W / 2, y = cy - H / 2, rr = Math.min(6, H * 0.12);
    const id = A.uid();
    let s = `<defs><clipPath id="${id}"><rect x="${f1(x)}" y="${f1(y)}" width="${f1(W)}" height="${f1(H)}" rx="${f1(rr)}"/></clipPath>`;
    let fill = col(p.bg || 'W');
    if (p.bg2) { s += `<linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col(p.bg)}"/><stop offset="1" stop-color="${col(p.bg2)}"/></linearGradient>`; fill = `url(#${id}g)`; }
    s += `</defs><g clip-path="url(#${id})"><rect x="${f1(x)}" y="${f1(y)}" width="${f1(W)}" height="${f1(H)}" fill="${fill}"/>`;
    s += motif(p.mo, x, y, W, H);
    if (p.sp) s += rect(x, y, W * p.sp.f, H, col(p.sp.c));
    let x0 = x, x1 = x + W, top = y, bot = y + H;
    if (p.tb) { s += rect(x, y + H * 0.04, W, H * 0.09, col(p.tb)) + rect(x, y + H * 0.87, W, H * 0.09, col(p.tb)); top += H * 0.12; bot -= H * 0.12; }
    const bandW = H * 0.42;
    const band = (b, side) => {
      const bw = b.w ? b.w * scale : bandW, bx = side === 'L' ? x : x + W - bw;
      if (b.c) s += rect(bx, y, bw, H, col(b.c));
      const hasTop = b.eu || b.fl;
      if (b.eu) s += flag('eu', bx + bw * 0.08, y + H * 0.08, bw * 0.84, Math.min(H * 0.46, bw * 0.84));
      else if (b.fl) { const fw = bw * 0.78, fh = Math.min(fw * 0.66, H * 0.36); s += flag(b.fl, bx + (bw - fw) / 2, y + (b.code ? H * 0.12 : (H - fh) / 2), fw, fh); }
      if (b.code) { const fs = Math.min(H * 0.24, bw * 0.55); s += T(bx + bw / 2, hasTop ? y + H * 0.74 : (b.t ? y + H * 0.78 : y + H / 2), b.code, fs, b.fg || (b.c && !/^(W|Y|#fff)/.test(b.c) ? 'W' : 'K'), bw * 0.9, SF); }
      if (b.t) { const lines = String(b.t).split('|'), sh = b.code ? 0.75 : 1; lines.forEach((ln, i) => { const fs = Math.min(H * 0.5 * sh / lines.length, bw * 0.86 / Math.max(0.6, est(ln))); s += T(bx + bw / 2, y + H * sh * (i + 1) / (lines.length + 1), ln, fs, b.fg || 'W', bw * 0.86, SF); }); }
      if (side === 'L') x0 += bw; else x1 -= bw;
    };
    if (p.L) band(p.L, 'L');
    if (p.R) band(p.R, 'R');
    if (p.H) {
      const hh = H * (p.H.h || 0.24);
      if (p.H.c) s += rect(x0, y, x1 - x0, hh, col(p.H.c));
      if (p.H.t) s += T((x0 + x1) / 2, y + hh * 0.52, p.H.t, hh * (p.H.sc ? 0.95 : 0.72), p.H.fg || 'W', (x1 - x0) * 0.86, p.H.sc ? SCR : SF);
      top += hh;
    }
    if (p.F) {
      const fh = H * (p.F.h || 0.2);
      if (p.F.c) s += rect(x0, y + H - fh, x1 - x0, fh, col(p.F.c));
      if (p.F.t) s += T((x0 + x1) / 2, y + H - fh * 0.52, p.F.t, fh * (p.F.sc ? 0.95 : 0.8), p.F.fg || 'K', (x1 - x0) * 0.86, p.F.sc ? SCR : SF);
      bot -= fh;
    }
    if (p.fl) { const fw = H * 0.3; s += flag(p.fl, x1 - fw - H * 0.06, y + H * 0.05, fw, fw * 0.66); }
    // main characters
    const lines = String(p.tx || '').split('|'), ah = bot - top, aw = x1 - x0 - W * 0.05, n = lines.length;
    lines.forEach((ln, i) => {
      const lh = ah / n, ly = top + lh * (i + 0.5), fs = lh * (n > 1 ? 0.8 : 0.74);
      const toks = ln.split(/([*~])/).filter(t => t !== ''), wOf = t => t === '*' ? 0.62 : t === '~' ? 0.3 : est(t);
      if (!toks.length) return;
      const tot = toks.reduce((q, t) => q + wOf(t), 0), Wt = Math.min(tot * fs, aw), k = Wt / (tot * fs);
      let xx = (x0 + x1) / 2 - Wt / 2;
      toks.forEach(t => { const w = wOf(t) * fs * k; if (t === '*') s += emblem(p.em, xx + w / 2, ly, fs * 0.3); else if (t !== '~') s += T(xx + w / 2, ly, t, fs, p.fg || 'K', w); xx += w; });
    });
    s += '</g>';
    if (p.fr) s += `<rect x="${f1(x + 2.2 * scale)}" y="${f1(y + 2.2 * scale)}" width="${f1(W - 4.4 * scale)}" height="${f1(H - 4.4 * scale)}" rx="${f1(rr * 0.7)}" fill="none" stroke="${col(p.fr)}" stroke-width="${f1(1.6 * scale)}"/>`;
    s += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(W)}" height="${f1(H)}" rx="${f1(rr)}" fill="none" stroke="${p.bd ? col(p.bd) : '#0008'}" stroke-width="${p.bd ? f1(2 * scale) : 1}"/>`;
    return s;
  }
  A.add('pl-plate', a => {
    if (a.rear) {
      const r = { ...a, ...a.rear };
      const fit = q => { const [w, h] = SH[q.s || 'eu']; return Math.min(186 / w, 56 / h); };
      const lab = (y, t) => `<text x="6" y="${y}" font-size="9" fill="#555" ${SF}>${t}</text>`;
      return svg(lab(10, 'FRONT') + drawPlate(a, 100, 42, fit(a)) + lab(82, 'REAR') + drawPlate(r, 100, 114, fit(r)), 'Licence plates, front and rear');
    }
    const [w, h] = SH[a.s || 'eu'], sc = Math.min(190 / w, 124 / h);
    return svg(drawPlate(a, 100, 75, sc), 'Licence plate');
  });

  // ---------- spec helpers (fixed key order, so identical looks give identical keys) ----------
  const KEYS = ['s', 'bg', 'bg2', 'fg', 'bd', 'fr', 'tb', 'sp', 'L', 'R', 'H', 'F', 'fl', 'tx', 'em', 'mo', 'rear'];
  const pa = o => { const a = { t: 'pl-plate' }; KEYS.forEach(k => { if (o[k] !== undefined) a[k] = o[k]; }); return a; };
  const band = (c, code, fl, eu, fg, w, t) => { const b = {}; if (c) b.c = c; if (eu) b.eu = 1; if (fl) b.fl = fl; if (code) b.code = code; if (fg) b.fg = fg; if (w) b.w = w; if (t) b.t = t; return b; };
  const E = code => band('B', code, 0, 1);
  const Hd = (t, fg, c, sc, h) => { const o = { t }; if (fg) o.fg = fg; if (c) o.c = c; if (sc) o.sc = 1; if (h) o.h = h; return o; };
  const Ft = Hd;
  const M = (k, c) => ({ k, c });
  const rearOf = o => { const r = {}; ['s', 'bg', 'fg', 'L', 'tx'].forEach(k => { if (o[k] !== undefined) r[k] = o[k]; }); return r; };
  const P = (c, o, n, tier = 1) => ({ c, art: pa(o), n, tier });
  // white front, yellow rear (same layout)
  const WY = (o, rear = {}) => ({ ...o, bg: 'W', rear: rearOf({ bg: 'Y', ...rear }) });
  const MERC = (name, fl, tx) => ({ s: 'mid', bg: 'W', fg: 'K', H: Hd(name, 'W', '#1f4fa8', 0, 0.28), fl, tx });

  // ---------------- licence plates (country deck) ----------------
  const plates = [
    // Africa
    P('bw', WY({ s: 'eu', fg: 'K', tx: 'B 962 ATH' }), 'Botswana: white front, yellow rear, and the number starts with B.'),
    P('bw', { s: 'eu', bg: 'R', fg: 'W', tx: 'BX 153042' }, 'Botswana: red plates are government vehicles.', 3),
    P('bw', { s: 'eu', bg: 'B', fg: 'W', tx: 'B 853 BAG' }, 'Botswana: blue plates are public-service vehicles.', 3),
    P('eg', { s: 'mid', bg: 'W', fg: 'K', H: Hd('EGYPT          مصر', 'K', '#7cc4e8', 0, 0.26), F: Ft('3 9 5     B T N', 'K'), tx: '٣٩٥~ن ط ب' }, 'Egypt: a pale blue top strip saying EGYPT and مصر, with Arabic letters and numerals (Latin copies below).'),
    P('sz', { s: 'eu', bg: '#f2df6a', fg: 'K', tx: 'JSD 884*BM', em: '#2f62b8' }, 'Eswatini: pale yellow plates with a small shield between the groups.'),
    P('gh', { s: 'mid', bg: '#e8e8e2', fg: 'K', fl: 'gh', tx: 'GS|3493-13' }, 'Ghana: silver-white plates, often on two lines, with a little Ghana flag and GH in the corner.'),
    P('ke', { s: 'eu', bg: 'W', fg: 'K', tx: 'KAH 625E', rear: { s: 'sq', bg: 'Y', tx: 'KBW|257H' } }, 'Kenya: long white front plate, square yellow rear plate. Numbers start with K.'),
    P('ls', { s: 'eu', bg: 'W', fg: '#1f62c4', tx: '*A 1705', em: '#1f62c4' }, 'Lesotho: blue characters on white with a small blue emblem (Basotho hat) on the left.'),
    P('mg', { s: 'eu', bg: 'K', fg: 'W', tx: '8847 TAK' }, 'Madagascar: black plates with white characters; four digits then letters ending in T.'),
    P('na', { s: 'eu', bg: '#e2b33a', fg: 'K', tx: 'N 108-053 W' }, 'Namibia: dark-yellow plates; the number starts with N and ends with a town letter (W = Windhoek).'),
    P('ng', { s: 'mid', bg: 'W', fg: '#1f62c4', H: Hd('LAGOS', '#1d7a3a', 0, 0, 0.22), F: Ft('CENTRE OF EXCELLENCE', '#1d7a3a'), fl: 'ng', tx: 'APP-456CV', mo: M('hill', '#3aa05a') }, 'Nigeria: white plates with a green map, the state name on top and a state slogan underneath.'),
    P('rw', WY({ s: 'eu', fg: 'K', tx: 'RAF 518 H' }, { tx: 'RAB 454 E' }), 'Rwanda: white front, yellow rear. Numbers start with RA.'),
    P('sn', { s: 'eu', bg: '#1d2f8c', fg: 'W', tx: 'DK-8969-C' }, 'Senegal: dark blue plates with white characters; DK = Dakar.'),
    P('za', { s: 'eu', bg: 'W', fg: 'K', tx: 'CA 123-456' }, 'South Africa: the Western Cape uses plain white plates starting with C (CA = Cape Town). Other provinces have coloured designs.'),
    P('za', { s: 'eu', bg: '#dfe6f2', fg: '#2a3a7a', tx: 'RDW 112*GP', em: '#e0b020', mo: M('band', '#f1d36a') }, 'South Africa: provincial plates end in the province code; GP = Gauteng.'),
    P('st', { s: 'eu', bg: 'K', fg: 'W', tx: 'STP 85-38 N' }, 'São Tomé and Príncipe: black plates starting with STP.', 2),
    P('tn', { s: 'eu', bg: 'K', fg: 'W', tx: '73~تونس~3294' }, 'Tunisia: black plates with تونس (Tunis) in Arabic between the numbers.'),
    P('ug', WY({ s: 'eu', fg: 'K', L: band('W', '', 'ug'), tx: 'UAG 181Y' }, { tx: 'UAJ 979B' }), 'Uganda: white front and yellow rear with a small flag; numbers start with U.'),
    // Asia
    P('bd', { s: 'mid', bg: 'W', fg: 'K', tx: 'ঢাকা মেট্রো-খ|১২-৮৬৯১' }, 'Bangladesh: two lines of Bengali script and numerals.'),
    P('bt', { s: 'mid', bg: '#d0282a', fg: 'W', H: Hd('འབྲུག', '#ffd84a', 0, 0, 0.3), tx: 'BP-2-A7662' }, 'Bhutan: red plates for private cars, with Dzongkha script on top.'),
    P('kh', { s: 'mid', bg: 'W', fg: '#1f62c4', H: Hd('ភ្នំពេញ', '#1f62c4', 0, 0, 0.28), F: Ft('PHNOM PENH', '#d0282a', 0, 0, 0.2), tx: '3A-1851' }, 'Cambodia: blue characters on white, the province in Khmer on top and in red English underneath.'),
    P('cn', { s: 'eu', bg: '#1f4fa8', fg: 'W', fr: 'W', tx: '京A·12345' }, 'China: blue plates with white characters and a white frame; the first character is the province. Electric cars have green plates.'),
    P('cx', { s: 'mid', bg: '#d9d63a', fg: 'K', H: Hd('CHRISTMAS ISLAND', 'K', 0, 0, 0.18), F: Ft('INDIAN OCEAN AUSTRALIA', 'K'), tx: 'CI 0001' }, 'Christmas Island: yellow-green plates starting with CI.', 3),
    P('cc', { s: 'mid', bg: 'W', fg: '#1f62c4', F: Ft('COCOS KEELING ISLANDS', '#1f62c4'), tx: 'C · 400' }, 'Cocos (Keeling) Islands: blue on white, starting with C.', 3),
    P('in', { s: 'eu', bg: 'W', fg: 'K', L: band('W', 'IND', 0, 0, '#1f4fa8', 12), tx: 'TS 07 EG 6635' }, 'India: white private plates (yellow for taxis and trucks); state code first, e.g. TS 07, and a small blue IND.'),
    P('id', { s: 'eu', bg: 'K', fg: 'W', F: Ft('07.13', 'W', 0, 0, 0.22), tx: 'B 1234 XYZ' }, 'Indonesia: older black plates with white characters and the expiry date (month.year) underneath.'),
    P('id', { s: 'eu', bg: 'W', fg: 'K', F: Ft('08.28', 'K', 0, 0, 0.22), tx: 'B 1234 XYZ' }, 'Indonesia: since 2022 plates are white with black characters, same layout with the date underneath.'),
    P('il', { s: 'eu', bg: 'Y', fg: 'K', L: band('B', 'IL', 'il'), tx: '12-345-67' }, 'Israel: long yellow plates with a blue IL band.'),
    P('jp', { s: 'jp', bg: 'W', fg: '#1d6b3a', bd: '#1d6b3a', tx: '品川 500|あ 12-34' }, 'Japan: small white plates with green characters.'),
    P('jp', { s: 'jp', bg: 'Y', fg: 'K', tx: '長野 41|せ 47-29' }, 'Japan: yellow plates are small "kei" cars.'),
    P('jo', { s: 'eu', bg: 'W', fg: 'K', L: band('W', 'JOR', 0, 0, 'K', 18, 'الأردن'), tx: '10-61492' }, 'Jordan: white plates with الأردن / JORDAN at the left and a number like 10-61492.'),
    P('kz', { s: 'eu', bg: 'W', fg: 'K', L: band('W', 'KZ', 'kz', 0, 'K'), R: band('W', '', 0, 0, 'K', 24, '15'), tx: '573 ABX' }, 'Kazakhstan: KZ flag on the left and the region number in a box on the right.'),
    P('kz', { s: 'eu', bg: 'W', fg: 'K', tx: 'A 553 ZYM' }, 'Kazakhstan: older plates (1994-2012) are plain white, region letter first.', 3),
    P('kg', { s: 'eu', bg: 'W', fg: 'K', L: band('W', 'KG', 'kg', 0, 'K'), tx: '01 123 ABC' }, 'Kyrgyzstan: a red flag with KG at the left; region number first.'),
    P('kg', { s: 'eu', bg: 'W', fg: 'K', L: band('W', '', 'kg'), tx: 'B 0123 BI' }, 'Kyrgyzstan: older format with a red flag on the left.', 2),
    P('la', { s: 'mid', bg: 'Y', fg: '#1d2f8c', H: Hd('ນະຄອນຫຼວງວຽງຈັນ', '#1d2f8c', 0, 0, 0.3), tx: 'ກກ 5555' }, 'Laos: yellow plates with dark blue Lao script.'),
    P('lb', { s: 'eu', bg: 'W', fg: 'K', L: band('#1f62c4', '', 'lb'), tx: 'A 123456' }, 'Lebanon: European-size plates with a narrow blue band and a cedar.'),
    P('lb', { s: 'us', bg: 'W', fg: 'K', H: Hd('لبنان', 'W', '#1f62c4', 0, 0.24), tx: 'A123456' }, 'Lebanon: American-size plates with a blue top strip.', 2),
    P('my', { s: 'eu', bg: 'K', fg: 'W', tx: 'PFQ 5217' }, 'Malaysia: black plates with white characters (the first letter is the state).'),
    P('mn', { s: 'eu', bg: 'W', fg: 'K', L: band('W', 'MNG', 'mn', 0, 'K'), tx: '1234 УБА' }, 'Mongolia: four digits then three Cyrillic letters, with MNG and the flag at the left.'),
    P('np', { s: 'eu', bg: 'W', fg: 'K', L: band('W', 'NEP', 'np', 0, '#1f4fa8'), H: Hd('BAGMATI', 'K', 0, 0, 0.2), tx: 'B AB 0123', rear: { s: 'sq', tx: 'B AB|0123' } }, 'Nepal: new embossed plates (2020-) with the flag and province name; square rear plate.'),
    P('np', { s: 'eu', bg: '#d0282a', fg: 'W', tx: 'बा १२ च ३४५७', rear: { s: 'sq', tx: 'बा १२ च|३४५६' } }, 'Nepal: older private plates are red with white Devanagari characters.'),
    P('om', { s: 'eu', bg: 'Y', fg: 'K', R: band('Y', '', 0, 0, 'K', 44, 'عمان'), tx: '4517~ب م' }, 'Oman: yellow plates with عمان (Oman) at the right.'),
    P('om', { s: 'eu', bg: '#d0282a', fg: 'W', R: band('#d0282a', '', 0, 0, 'W', 44, 'عمان'), tx: '1255~ك ك' }, 'Oman: taxis have red plates.', 2),
    P('pk', { s: 'mid', bg: 'Y', fg: 'K', F: Ft('SINDH', 'K', 0, 0, 0.2), tx: 'ABC · 123' }, 'Pakistan (Sindh): yellow plates with SINDH underneath.'),
    P('pk', { s: 'mid', bg: 'W', fg: 'K', L: band('#1d7a3a', '', 0, 0, 0, 30), tx: 'LER - 20|1234' }, 'Pakistan (Punjab, 2006-2022): white plates with a green band on the left.'),
    P('ph', { s: 'eu', bg: 'W', fg: 'K', H: Hd('PILIPINAS', '#1f4fa8', 0, 0, 0.18), F: Ft('NCR', 'K'), tx: 'AAA 4890' }, 'Philippines: white plates, three letters and four digits, region underneath.'),
    P('ph', { s: 'eu', bg: 'W', fg: '#1d7a5a', F: Ft('MATATAG NA REPUBLIKA', '#d0282a'), tx: 'TOY 432', mo: M('circle', '#9cd0c0') }, 'Philippines (2003-2014): green characters over a picture of the Rizal monument.', 2),
    P('qa', { s: 'eu', bg: 'W', fg: 'K', L: band('#8a1538', '', 0, 0, 'W', 26, 'قطر'), tx: '123456' }, 'Qatar: white plates with a maroon قطر band at the left and six digits.'),
    P('qa', { s: 'mid', bg: '#2a7fc1', fg: 'W', tx: '7464|قطر~شرطة' }, 'Qatar: police plates are blue.', 3),
    P('ru', { s: 'eu', bg: 'W', fg: 'K', R: band('W', 'RUS', 'ru', 0, 'K', 28), tx: 'A 123 BC' }, 'Russia: no left band; a region number with RUS and a small flag on the right.'),
    P('sg', WY({ s: 'eu', fg: 'K', tx: 'SBA 1234 A' }), 'Singapore: white front and yellow rear like the UK, but the format is S + letters, digits, check letter.'),
    P('sg', { s: 'eu', bg: 'K', fg: 'W', tx: 'SBA 1234 A' }, 'Singapore: black plates with white characters are also allowed.', 2),
    P('kr', { s: 'eu', bg: 'W', fg: 'K', tx: '12가 3456' }, 'South Korea: long white plates with one Hangul character.'),
    P('lk', { s: 'eu', bg: 'W', fg: 'K', tx: 'WP ND-8740', rear: { s: 'sq', bg: 'Y', tx: 'SP QL|9904' } }, 'Sri Lanka: white front, yellow two-line rear; the province code (WP, SP...) comes first.'),
    P('tw', { s: 'jp', bg: 'W', fg: 'K', tx: '9155-UZ' }, 'Taiwan: white plates with black characters; a small 臺灣 or province label sits at the top.'),
    P('th', { s: 'jp', bg: 'W', fg: 'K', F: Ft('กรุงเทพมหานคร', 'K', 0, 0, 0.26), tx: 'กค 9535' }, 'Thailand: Thai letters and digits with the province name underneath.'),
    P('ae', { s: 'eu', bg: 'W', fg: 'K', L: band('W', 'A', 0, 0, '#1f62c4', 32, 'DUBAI'), tx: '10234' }, 'UAE (Dubai): white plates with a code letter and DUBAI at the left.'),
    P('ae', { s: 'eu', bg: 'W', fg: 'K', L: band('#d0282a', '', 0, 0, 'W', 20, '20'), tx: '10234' }, 'UAE (Abu Dhabi): a red box with a number code at the left.'),
    P('vn', { s: 'eu', bg: '#e8e8e8', fg: 'K', tx: '15A-000.01' }, 'Vietnam: white plates: two-digit province, a letter, then a number like 000.01. Yellow plates are commercial.'),
    // Europe
    P('al', { s: 'eu', bg: 'W', fg: 'K', L: band('B', 'AL', 'al'), tx: 'AA 558 EE' }, 'Albania: a blue band with AL and the flag (no EU stars).'),
    P('al', { s: 'eu', bg: 'W', fg: 'K', L: band('R', 'AL', 0, 0, 'W'), tx: 'KO-3692 B' }, 'Albania (2002-2011): a red band with the eagle.', 3),
    P('ad', { s: 'mid', bg: '#e6e6e6', fg: 'K', F: Ft("AND   PRINCIPAT D'ANDORRA", '#1f4fa8'), tx: '*L 3705', em: '#e8a020' }, 'Andorra: light plates with the coat of arms at the left and PRINCIPAT D\'ANDORRA underneath.'),
    P('at', { s: 'eu', bg: 'W', fg: 'K', tb: 'R', L: E('A'), tx: 'W*12345 A', em: 'R' }, 'Austria: red-white-red stripes along the top and bottom, and the state arms after the district code.'),
    P('be', { s: 'eu', bg: 'W', fg: '#c8102e', L: E('B'), tx: '1-ABC-234' }, 'Belgium: red characters on white, unique in the EU.'),
    P('be', { s: 'eu', bg: 'W', fg: '#c8102e', bd: '#c8102e', tx: '911·BXS' }, 'Belgium: older plates have red characters too, with a red edge.', 3),
    P('ba', { s: 'eu', bg: 'W', fg: 'K', L: band('B', 'BIH'), tx: 'M48-E-415' }, 'Bosnia and Herzegovina: a blue BIH band and a letter-digit mix like M48-E-415.'),
    P('bg', { s: 'eu', bg: 'W', fg: 'K', L: E('BG'), tx: 'CA 3362 MB' }, 'Bulgaria: EU band; one or two Latin letters for the province first.'),
    P('bg', { s: 'eu', bg: 'W', fg: 'K', L: band('B', 'BG', 'bg'), tx: 'C 9396 HP' }, 'Bulgaria (2000-2008): a blue band with the flag but no stars.', 3),
    P('hr', { s: 'eu', bg: 'W', fg: 'K', L: E('HR'), tx: 'DE*194-FK', em: 'chk' }, 'Croatia: EU band and the red-white checkerboard shield between the city code and the number.'),
    P('hr', { s: 'eu', bg: 'W', fg: 'K', tx: 'RI*761-CC', em: 'chk' }, 'Croatia (1992-2016): the checkerboard without a band.', 2),
    P('cy', { s: 'eu', bg: 'W', fg: 'K', L: E('CY'), tx: 'AAA 000' }, 'Cyprus: since 2013 white at both ends, three letters and three digits.'),
    P('cy', WY({ s: 'eu', fg: 'K', L: E('CY'), tx: 'LAT 416' }, { tx: 'KQL 343' }), 'Cyprus (2004-2013): white front and yellow rear with the EU band.', 2),
    P('cz', { s: 'eu', bg: 'W', fg: 'K', L: E('CZ'), tx: '4A2 3000' }, 'Czechia: digit, region letter, digit, then four digits.'),
    P('dk', { s: 'eu', bg: 'W', fg: 'K', fr: 'R', L: E('DK'), tx: 'DD 12 312' }, 'Denmark: a thin red frame.'),
    P('dk', { s: 'eu', bg: 'Y', fg: 'K', fr: 'R', L: E('DK'), tx: 'DD 12 312' }, 'Denmark: yellow with a red frame for commercial vehicles.', 2),
    P('dk', { s: 'eu', bg: 'W', fg: 'K', fr: 'R', sp: { c: 'Y', f: 0.42 }, L: E('DK'), tx: 'DD 12 312' }, 'Denmark: half-yellow plates for semi-commercial vans.', 3),
    P('ee', { s: 'eu', bg: 'W', fg: 'K', L: E('EST'), tx: '307 RTB' }, 'Estonia: three digits and three letters with EST.'),
    P('fo', { s: 'eu', bg: 'W', fg: '#1f4fa8', L: band('B', 'FO', 'fo'), tx: 'GT 916' }, 'Faroe Islands: blue characters, the Faroese flag and FO.'),
    P('fi', { s: 'eu', bg: 'W', fg: 'K', fr: 'K', L: E('FIN'), tx: 'MMG-418' }, 'Finland: a thin black frame, letters-dash-digits.'),
    P('fr', { s: 'eu', bg: 'W', fg: 'K', L: E('F'), R: band('B', '75', 0, 0, 'W'), tx: 'AB-123-CD' }, 'France: blue bands at both ends; the right one has a region logo and department number.'),
    P('fr', WY({ s: 'eu', fg: 'K', L: E('F'), tx: '608 RBN 75' }, { tx: '3676 YH 27' }), 'France (old system, still seen): white front, yellow rear, ending in the department number.', 2),
    P('ge', { s: 'eu', bg: 'W', fg: 'K', L: band('W', 'GE', 'ge', 0, 'K'), tx: 'AB-440-BA' }, 'Georgia: the white flag with red crosses and GE at the left.'),
    P('de', { s: 'eu', bg: 'W', fg: 'K', L: E('D'), tx: 'M*AB 123', em: 'seal' }, 'Germany: round seals between the city code and the rest.'),
    P('gi', WY({ s: 'eu', fg: 'K', L: E('GBZ'), tx: 'G 6442 F' }), 'Gibraltar: white front and yellow rear with GBZ, and a G at the start.', 2),
    P('gr', { s: 'eu', bg: 'W', fg: 'K', L: E('GR'), tx: 'KNK-6949' }, 'Greece: three letters (that also exist in Greek) and four digits.'),
    P('hu', { s: 'eu', bg: 'W', fg: 'K', L: E('H'), tx: 'AA BH-008' }, 'Hungary: EU band with H; new plates have two groups of letters before the digits.'),
    P('is', { s: 'eu', bg: 'W', fg: '#1f4fa8', L: band('B', 'IS', 'is'), tx: 'MO*R58', em: 'fl:is' }, 'Iceland: blue characters with a small flag between the groups.'),
    P('ie', { s: 'eu', bg: 'W', fg: 'K', L: E('IRL'), H: Hd('BAILE ÁTHA CLIATH', 'K', 0, 0, 0.2), tx: '131-D-12345' }, 'Ireland: year-county-number, with the county name in Irish above.'),
    P('im', WY({ s: 'eu', fg: 'K', L: band('R', 'GBM'), tx: 'BMN-302-D' }, { tx: '4433-MAN' }), 'Isle of Man: white front, yellow rear, with a red GBM band (three legs).', 2),
    P('it', { s: 'eu', bg: 'W', fg: 'K', L: E('I'), R: band('B', 'RM', 0, 0, 'W'), tx: 'AB 123 CD' }, 'Italy: two blue bands. The front plate is often shorter.'),
    P('it', { s: 'eu', bg: 'W', fg: 'K', tx: 'AX 700 ZZ' }, 'Italy (1994-1999): the same letters with no blue bands.', 3),
    P('je', WY({ s: 'eu', fg: 'K', tx: '*J 21762', em: 'R' }), 'Jersey: white front, yellow rear, a J and digits.', 2),
    P('xk', { s: 'eu', bg: 'W', fg: 'K', L: band('B', 'RKS'), tx: '01*999-AD', em: '#2f62b8' }, 'Kosovo: blue RKS band and the Kosovo emblem after the district number.'),
    P('lv', { s: 'eu', bg: 'W', fg: 'K', L: E('LV'), tx: 'FM-5463' }, 'Latvia: two letters, dash, up to four digits.'),
    P('li', { s: 'eu', bg: 'K', fg: 'W', tx: 'FL*40001', em: '#e0b020' }, 'Liechtenstein: black plates with white characters and the crest after FL.'),
    P('lt', { s: 'eu', bg: 'W', fg: 'K', L: E('LT'), tx: 'CHP 670' }, 'Lithuania: three letters, three digits.'),
    P('lu', { s: 'eu', bg: 'Y', fg: 'K', L: E('L'), tx: 'KS 9412' }, 'Luxembourg: yellow plates like the Netherlands, but two letters and four digits.'),
    P('mt', { s: 'eu', bg: 'W', fg: 'K', L: E('M'), tx: 'JBT 951' }, 'Malta: white EU plates; Malta drives on the left.'),
    P('mc', { s: 'short', bg: 'W', fg: '#1f62c4', L: band('W', 'MC', 'mc', 0, '#1f62c4'), F: Ft('PRINCIPAUTÉ DE MONACO', '#1f62c4'), tx: '4740' }, 'Monaco: short white plates with blue characters and the crest.'),
    P('me', { s: 'eu', bg: 'W', fg: 'K', L: band('B', 'MNE'), tx: 'PG*DK430', em: '#c8102e' }, 'Montenegro: blue MNE band, city code, then the red crest.'),
    P('me', { s: 'eu', bg: 'W', fg: '#555', L: band('B', 'MNE'), tx: 'PG=78-63' }, 'Montenegro (2003-2007): an older layout with a dash-like sign after the city code.', 3),
    P('nl', { s: 'eu', bg: 'Y', fg: 'K', L: E('NL'), tx: 'J-206-FV' }, 'Netherlands: yellow at front and back with the EU band.'),
    P('nl', { s: 'eu', bg: '#5ab4ec', fg: 'K', L: E('NL'), tx: '40-GRG-5' }, 'Netherlands: light blue plates are taxis.', 2),
    P('mk', { s: 'eu', bg: 'W', fg: 'K', L: band('B', 'NMK', 'mk'), tx: 'SK*8546 AR', em: 'R' }, 'North Macedonia: blue NMK band with the flag; red mark after the city code.'),
    P('mk', { s: 'eu', bg: 'W', fg: 'K', L: band('B', 'MK'), tx: 'PP*368-AE', em: 'R' }, 'North Macedonia (1993-2012): MK band and a red square mark.', 3),
    P('no', { s: 'eu', bg: 'W', fg: 'K', L: band('B', 'N', 'no'), tx: 'AB 12345' }, 'Norway: a blue band with the Norwegian flag (not the EU stars); two letters, five digits.'),
    P('no', { s: 'eu', bg: '#2fb06a', fg: 'K', L: band('B', 'N', 'no'), tx: 'KT 82023' }, 'Norway: green plates are vans registered for business use.', 2),
    P('pl', { s: 'eu', bg: 'W', fg: 'K', L: E('PL'), tx: 'WW 8653G' }, 'Poland: two or three letters for the district (W = Warsaw), then the rest.'),
    P('pt', { s: 'eu', bg: 'W', fg: 'K', L: E('P'), tx: 'AA-16-AA' }, 'Portugal (2020-): letters-digits-letters, no yellow band.'),
    P('pt', { s: 'eu', bg: 'W', fg: 'K', L: E('P'), R: band('Y', '', 0, 0, 'K', 0, '05|07'), tx: '48-DZ-16' }, 'Portugal (1998-2020): a yellow band on the right with the year and month.'),
    P('ro', { s: 'eu', bg: 'W', fg: 'K', L: E('RO'), tx: 'BN 18 CTL' }, 'Romania: county code, two digits, three letters.'),
    P('sm', { s: 'mid', bg: 'W', fg: '#4a90d9', tx: '*J0484', em: '#4a90d9' }, 'San Marino: light blue characters and the crest on white.', 2),
    P('rs', { s: 'eu', bg: 'W', fg: 'K', L: band('B', 'SRB'), tx: 'KŠ*055-HI', em: 'R' }, 'Serbia: blue SRB band and the Serbian arms after the city code.'),
    P('rs', { s: 'eu', bg: 'W', fg: 'K', bd: 'K', tx: 'BG*851-953', em: 'R' }, 'Serbia (2003-2010): no band.', 3),
    P('sk', { s: 'eu', bg: 'W', fg: 'K', L: E('SK'), tx: 'IL*485BA', em: 'R' }, 'Slovakia: the Slovak arms after the district code.'),
    P('si', { s: 'eu', bg: 'W', fg: 'K', fr: '#2f9a48', L: E('SLO'), tx: 'LJ*898-KP', em: '#d0282a' }, 'Slovenia: a green frame and a city crest after the city code.'),
    P('si', { s: 'eu', bg: 'W', fg: 'K', fr: '#2f9a48', tx: 'LJ*D0-29C', em: '#d0282a' }, 'Slovenia (1992-2004): green frame without the EU band.', 3),
    P('es', { s: 'eu', bg: 'W', fg: 'K', L: E('E'), tx: '2008 ZGZ' }, 'Spain: four digits and three consonants.'),
    P('se', { s: 'eu', bg: 'W', fg: 'K', L: E('S'), tx: 'DLH 15S' }, 'Sweden: three letters, two digits and a digit or letter.'),
    P('se', { s: 'eu', bg: 'W', fg: 'K', tx: 'JEK*970', em: 'box3' }, 'Sweden (1972-2003): a small blue tax box in the middle.', 3),
    P('ch', { s: 'short', bg: 'W', fg: 'K', tx: 'ZH 123456', rear: { s: 'eu', L: band('W', '', 'ch'), R: band('W', '', 'cant') } }, 'Switzerland: short front plate with no band; long rear plate with the Swiss flag and canton arms.'),
    P('tr', { s: 'eu', bg: 'W', fg: 'K', L: band('B', 'TR'), tx: '38 VU 055' }, 'Turkey: a blue TR band without stars; province number first.'),
    P('ua', { s: 'eu', bg: 'W', fg: 'K', L: band('B', 'UA', 'ua'), tx: 'AK 9265 AK' }, 'Ukraine: a blue band with the flag and UA; two letters both sides of the digits.'),
    P('ua', { s: 'eu', bg: 'W', fg: 'K', L: band('W', 'UA', 'ua', 0, 'K'), tx: 'AK 6592 KK' }, 'Ukraine (2004-2015): flag and UA on white.', 2),
    P('ua', { s: 'eu', bg: 'Y', fg: 'K', L: band('B', 'UA', 'ua'), tx: 'AK 9265 AK' }, 'Ukraine: yellow plates for buses and other public transport.', 2),
    P('gb', WY({ s: 'eu', fg: 'K', tx: 'BD51 SMR' }), 'UK: white front, yellow rear. Two letters, two digits, three letters.'),
    P('gb', WY({ s: 'eu', fg: 'K', L: band('B', 'UK', 'gb'), tx: 'BD51 SMR' }), 'UK: an optional Union flag band (GB or UK).'),
    P('gb', WY({ s: 'eu', fg: 'K', L: E('GB'), tx: 'BD51 SMR' }), 'UK: EU-band plates from before 2021 are still around.', 2),
    P('gb', WY({ s: 'eu', fg: 'K', L: band('B', 'ENG', 'eng'), tx: 'HX02 YTW' }), 'UK: England flag band (optional).', 3),
    P('gb', WY({ s: 'eu', fg: 'K', L: band('B', 'SCO', 'sco'), tx: 'SA51 ABC' }), 'UK: Scotland saltire band (optional).', 2),
    P('gb', WY({ s: 'eu', fg: 'K', L: band('B', 'CYM', 'wls'), tx: 'CF07 NAV' }), 'UK: Welsh dragon band with CYM (optional).', 2),
    P('gb', WY({ s: 'eu', fg: 'K', L: band('#2fb05a', '', 0, 0, 0, 9), tx: 'BD51 SMR' }), 'UK: a green flash at the left marks a zero-emission car.', 2),
    P('ax', { s: 'mid', bg: 'W', fg: '#1f62c4', H: Hd('ÅLAND', '#1f62c4', 0, 0, 0.24), fl: 'ax', tx: 'ÅLG 798' }, 'Åland: blue characters, ÅLAND on top and the Åland flag.'),
    // North America
    P('bm', { s: 'mid', bg: '#ececec', fg: 'K', tx: '05293' }, 'Bermuda: small plain plates with just digits.', 2),
    P('ca', { s: 'us', bg: 'W', fg: '#1d3f94', H: Hd('ONTARIO', '#1d3f94', 0, 0, 0.22), F: Ft('YOURS TO DISCOVER', '#1d3f94'), tx: 'CAJA·723', mo: M('circle', '#c9d8ee') }, 'Canada (Ontario): blue on white, ONTARIO and "Yours to discover". Ontario has front plates.'),
    P('ca', { s: 'us', bg: 'W', fg: '#1d3f94', H: Hd('Québec', '#1d3f94', 0, 1, 0.22), F: Ft('Je me souviens', '#1d3f94', 0, 1), tx: 'G12 MCM' }, 'Canada (Quebec): "Je me souviens" at the bottom; rear plates only.'),
    P('cr', { s: 'us', bg: 'W', fg: '#1d3f94', H: Hd('COSTA RICA', '#1d3f94', 0, 0, 0.18), F: Ft('CENTROAMÉRICA', '#1d3f94'), fl: 'cr', tx: 'BBB-123' }, 'Costa Rica: blue characters, COSTA RICA on top with the flag, CENTROAMÉRICA underneath.'),
    P('cr', { s: 'us', bg: 'W', fg: '#d0282a', L: band('Y', 'C', 0, 0, '#d0282a', 24), H: Hd('COSTA RICA', '#d0282a', 0, 0, 0.18), F: Ft('CENTROAMÉRICA', '#d0282a'), fl: 'cr', tx: '457611' }, 'Costa Rica: commercial plates have red characters and a yellow C band.', 3),
    P('cr', { s: 'us', bg: '#2fb59a', fg: '#1d3f94', H: Hd('COSTA RICA', '#1d3f94', 0, 0, 0.18), F: Ft('CENTROAMÉRICA', '#1d3f94'), fl: 'cr', tx: 'FGM-226' }, 'Costa Rica: green plates for electric cars.', 3),
    P('cr', { s: 'us', bg: 'W', fg: 'K', L: band('Y', '', 0, 0, 'K', 24, 'A|B'), H: Hd('COSTA RICA', 'K', 0, 0, 0.18), F: Ft('CENTROAMÉRICA', 'K'), fl: 'cr', tx: '1234' }, 'Costa Rica: buses have a yellow band with route letters.', 3),
    P('cw', { s: 'us', bg: '#e4e8ec', fg: 'K', H: Hd('CURAÇAO', '#1f4fa8', 0, 0, 0.2), tx: 'L 1-5', mo: M('city', '#3a78d0') }, 'Curaçao: CURAÇAO on top and a Willemstad waterfront picture.', 2),
    P('do', { s: 'us', bg: '#eef06a', bg2: '#fafad8', fg: 'K', H: Hd('REP. DOMINICANA', 'K', 0, 0, 0.18), tx: 'A 0212091' }, 'Dominican Republic: yellowish plates with REP. DOMINICANA and a letter plus six digits.'),
    P('gl', { s: 'eu', bg: 'W', fg: 'K', fr: 'R', tx: 'GR 35 383' }, 'Greenland: Danish-style red frame but no band, starting with GR.'),
    P('gt', { s: 'us', bg: 'W', fg: '#1d3f94', H: Hd('GUATEMALA', '#1d3f94', 0, 0, 0.2), F: Ft('CENTRO AMÉRICA', '#1d3f94'), tx: 'P 600DQT' }, 'Guatemala: blue characters, GUATEMALA on top; private cars start with P.'),
    P('pa', { s: 'us', bg: '#f1ead2', fg: 'K', H: Hd('PANAMÁ', 'K', 0, 0, 0.2), F: Ft('2007', 'K', 0, 0, 0.2), tx: '806387' }, 'Panama: plates are re-issued with a year on them, so colours change; just digits.'),
    P('pr', { s: 'us', bg: 'W', fg: 'K', H: Hd('PUERTO RICO', 'W', '#1f3f8c', 0, 0.22), tx: 'JCB 679', mo: M('wave', '#7ab0e0') }, 'Puerto Rico: US-style plates saying PUERTO RICO; rear plates only.'),
    P('pr', { s: 'us', bg: 'W', fg: 'K', H: Hd('PUERTO RICO DOES IT BETTER', 'K', 0, 0, 0.16), F: Ft(' ', 0, '#5ab45a', 0, 0.2), tx: 'HYM 004' }, 'Puerto Rico (2011-2019).', 2),
    P('pr', { s: 'us', bg: '#e8e0cc', fg: 'K', H: Hd('PUERTO RICO', 'K', 0, 0, 0.2), F: Ft('ISLA DEL ENCANTO', 'K'), tx: 'JFG 919', mo: M('arch', '#9a8a6a') }, 'Puerto Rico (2008-2011): "Isla del Encanto" and an old fort.', 3),
    P('us', { s: 'us', bg: 'W', fg: 'K', H: Hd('TEXAS', 'K', 0, 0, 0.2), F: Ft('THE LONE STAR STATE', 'K'), tx: 'LHD★8448' }, 'USA (Texas): almost every US plate is about 2:1 with the state name on it.'),
    P('us', { s: 'us', bg: 'W', fg: '#1d3f94', H: Hd('California', '#c8102e', 0, 1, 0.24), F: Ft('dmv.ca.gov', '#1d3f94'), tx: '6TRJ244' }, 'USA (California): red script name, blue characters.'),
    P('vi', { s: 'us', bg: '#1d2f6a', bg2: '#d86a3a', fg: 'W', H: Hd('VIRGIN ISLANDS', 'W', 0, 0, 0.2), tx: 'TGD 832' }, 'US Virgin Islands: dark blue sunset plates. They drive on the left in American cars.'),
    P('vi', { s: 'us', bg: '#4ac6d8', fg: 'K', H: Hd('U.S. Virgin Islands', 'K', 0, 1, 0.2), F: Ft("America's Caribbean", 'K', 0, 1), tx: 'TEN 965', mo: M('sun', '#f2d03a') }, 'US Virgin Islands (2006-2016): turquoise with "America\'s Caribbean".', 3),
    // Oceania
    P('as', { s: 'us', bg: 'W', fg: 'K', H: Hd('MOTU O FIAFIAGA', 'K', 0, 0, 0.18), F: Ft('AMERICAN SAMOA', 'K'), tx: '5819', mo: M('hill', '#3a8a4a') }, 'American Samoa: an island picture and MOTU O FIAFIAGA; just digits.'),
    P('as', { s: 'us', bg: 'W', fg: '#1f62c4', H: Hd('CENTENNIAL 2000', '#1f62c4', 0, 0, 0.18), F: Ft('AMERICAN SAMOA', '#1f62c4'), tx: '9035' }, 'American Samoa (1999-2010): blue centennial plates.', 3),
    P('au', { s: 'mid', bg: 'Y', fg: 'K', F: Ft('NEW SOUTH WALES', 'K'), tx: 'CJ·39·PX' }, 'Australia (NSW): black on yellow with the state name underneath.'),
    P('au', { s: 'mid', bg: 'W', fg: '#1d3f94', F: Ft('VICTORIA - THE EDUCATION STATE', '#1d3f94'), tx: '1NC 1QD' }, 'Australia (Victoria): blue on white with a slogan underneath.'),
    P('gu', { s: 'us', bg: 'W', fg: 'K', H: Hd('GUAM U.S.A.', 'K', 0, 0, 0.18), F: Ft('TANO Y CHAMORRO', 'K'), tx: 'TU*250', em: 'R' }, 'Guam: GUAM U.S.A. and a red latte stone in the middle.'),
    P('gu', { s: 'us', bg: '#efe2c0', fg: 'K', H: Hd('GUAM U.S.A.', 'K', 0, 0, 0.18), F: Ft('TANO Y CHAMORRO', 'K'), tx: '4817PDE', mo: M('circle', '#e8a040') }, 'Guam (1994-2009): beige plates with an orange latte stone behind the characters.', 3),
    P('nz', { s: 'mid', bg: 'W', fg: 'K', fr: 'K', tx: 'DMN112' }, 'New Zealand: white plates with black characters and a black frame; three letters, three digits.'),
    P('mp', { s: 'us', bg: 'W', fg: '#1f62c4', H: Hd('HAFA ADAI', '#1f62c4', 0, 0, 0.18), F: Ft('C.N.M.I.-U.S.A.', '#1f62c4'), tx: 'ADK*563', em: '#3a78d0' }, 'Northern Mariana Islands: HAFA ADAI on top and a star with a latte stone.'),
    // South America
    P('ar', MERC('REPUBLICA ARGENTINA', 'ar', 'AG 759 LH'), 'Argentina: Mercosur plates with REPUBLICA ARGENTINA on the blue band; two letters, three digits, two letters.'),
    P('ar', { s: 'mid', bg: 'K', fg: 'W', H: Hd('ARGENTINA', 'K', '#9cc8ec', 0, 0.2), tx: 'NVZ 087' }, 'Argentina (1995-2016): black plates with white characters, still very common.'),
    P('bo', { s: 'us', bg: 'W', fg: '#1f62c4', H: Hd('BOLIVIA', 'W', '#1f62c4', 0, 0.2), fl: 'bo', tx: '1852PHD' }, 'Bolivia: blue characters and a blue BOLIVIA strip with the flag.'),
    P('br', MERC('BRASIL', 'br', 'ABC1D23'), 'Brazil: Mercosur plates with BRASIL; letters and digits mixed (ABC1D23).'),
    P('br', { s: 'mid', bg: '#c8cdd2', fg: 'K', H: Hd('RJ - RIO DE JANEIRO', 'K', 0, 0, 0.22), tx: 'LBZ·7493' }, 'Brazil (1990-2018): grey plates with the state and town on top.', 2),
    P('br', { s: 'mid', bg: '#d0282a', fg: 'W', H: Hd('SP - SANTA BÁRBARA D\'OESTE', 'W', 0, 0, 0.22), tx: 'BUS·9021' }, 'Brazil: red plates for buses and commercial vehicles (old system).', 3),
    P('cl', { s: 'us', bg: 'W', fg: 'K', F: Ft('CHILE', 'K'), tx: 'GK·SB*78', em: '#1f62c4' }, 'Chile: CHILE underneath; four letters and two digits with a small crest.'),
    P('co', { s: 'us', bg: 'Y', fg: 'K', F: Ft('SOATA', 'K'), tx: 'SYK·235' }, 'Colombia: yellow private plates with the town name underneath.'),
    P('ec', { s: 'us', bg: '#e8eaec', fg: 'K', H: Hd('ECUADOR', 'K', 0, 0, 0.22), tx: 'PPM-992' }, 'Ecuador: ECUADOR on top; private cars white or silver (commercial orange, government gold).'),
    P('py', MERC('PARAGUAY', 'py', 'AAAA 123'), 'Paraguay: Mercosur plates with PARAGUAY; four letters, three digits.'),
    P('pe', { s: 'us', bg: 'W', fg: 'K', H: Hd('PERU', 'K', 0, 0, 0.22), fl: 'pe', tx: 'A4M-352' }, 'Peru: PERU on top with the flag; letter-digit-letter, dash, three digits.'),
    P('uy', MERC('URUGUAY', 'uy', 'KMC 1535'), 'Uruguay: Mercosur plates with URUGUAY; three letters, four digits.'),
    P('uy', { s: 'mid', bg: '#ece6c8', fg: 'K', F: Ft('URUGUAY', 'K'), tx: 'LAA 2821' }, 'Uruguay (2000-2015): pale yellowish plates.', 2),
  ];
  FM_CLUE_SET({
    id: 'plates', name: 'Licence plates', section: 'Plates & cars', icon: '▭',
    desc: 'Plate colours, bands and layouts, front and rear, even when the numbers are blurred.',
    guessQ: 'Which country is this plate from?', spotQ: 'Which plate would you see in {c}?',
    items: plates,
  });

  // ---------------- state & province plates ----------------
  const BL = '#1d3f94', RD = '#c8102e', GN = '#1d6b3a';
  const US = (name, o, n, tier = 1) => P('us', { s: 'us', bg: 'W', fg: 'K', ...o }, `USA (${name}): ${n}`, tier);
  const CA = (name, o, n, tier = 1) => P('ca', { s: 'us', bg: 'W', fg: BL, ...o }, `Canada (${name}): ${n}`, tier);
  const AU = (name, o, n, tier = 1) => P('au', { s: 'mid', bg: 'W', fg: BL, ...o }, `Australia (${name}): ${n}`, tier);
  const ZA = (name, o, n, tier = 1) => P('za', { s: 'eu', bg: 'W', fg: 'K', ...o }, `South Africa (${name}): ${n}`, tier);
  const PK = (name, o, n, tier = 1) => P('pk', { s: 'mid', bg: 'W', fg: 'K', ...o }, `Pakistan (${name}): ${n}`, tier);
  const AE = (name, code, ar, tx, n, tier = 1) => P('ae', { s: 'eu', bg: 'W', fg: 'K', L: band('W', 'U.A.E', 0, 0, 'K', 34, ar), tx: code + '~' + tx }, `UAE (${name}): ${n}`, tier);
  const stateplates = [
    // USA
    US('Utah', { fg: BL, H: Hd('UTAH', 'W', RD, 0, 0.22), F: Ft('LIFE ELEVATED', BL), tx: 'A34 5BC' }, 'red UTAH banner on a white plate.'),
    US('Utah', { bg: '#f6d6a8', bg2: '#d8703a', H: Hd('UTAH', 'K', 0, 0, 0.22), F: Ft('LIFE ELEVATED', 'K'), tx: 'V57 6AE', mo: M('arch', '#a8401a') }, 'the orange Delicate Arch design.'),
    US('Ohio', { fg: BL, bg2: '#cfe2f4', H: Hd('OHIO', RD, 0, 0, 0.22), F: Ft('MONTGOMERY', 'K'), tx: 'HTM 9194', mo: M('hill', '#6aa05a') }, 'OHIO in red over a sky-and-farmland picture, county underneath (2013-2021).', 2),
    US('Ohio', { fg: BL, H: Hd('OHIO', RD, 0, 0, 0.22), tx: 'AAA 0000', mo: M('swoosh', RD) }, 'white with a red swoosh (2001-2010).', 2),
    US('Ohio', { fg: BL, bg: '#f4eca8', bg2: '#9ac87a', H: Hd('Beautiful Ohio', BL, 0, 1, 0.24), tx: 'FDF 7936', mo: M('hill', '#5a9a4a') }, '"Beautiful Ohio" landscape (2009-2013).', 2),
    US('Ohio', { fg: BL, bg: '#a8d0f4', bg2: '#f0e0b0', H: Hd('OHIO', BL, 0, 0, 0.22), F: Ft('BIRTHPLACE OF AVIATION', BL), tx: 'JKL 1234', mo: M('field', '#8ac06a') }, 'sunrise-over-fields design (2021-).'),
    US('Wisconsin', { H: Hd('WISCONSIN', RD, 0, 0, 0.22), F: Ft("America's Dairyland", BL, 0, 1), tx: 'AJA-6236', mo: M('field', '#cfe0c0') }, 'WISCONSIN in red and "America\'s Dairyland".'),
    US('California', { fg: BL, H: Hd('California', RD, 0, 1, 0.24), F: Ft('dmv.ca.gov', BL), tx: '6TRJ244' }, 'red script name and blue characters (1994-2012 and still everywhere).'),
    US('Louisiana', { H: Hd('Louisiana', RD, 0, 1, 0.24), F: Ft("Sportsman's Paradise", BL, 0, 1), tx: 'XJT 717', mo: M('circle', '#d8dce6') }, 'red script name, a pelican, "Sportsman\'s Paradise".'),
    US('Mississippi', { bg: '#ead8a8', H: Hd('MISSISSIPPI', 'K', 0, 0, 0.22), tx: 'AAA 0000', mo: M('circle', '#a8784a') }, 'gold plates with a guitar (2019-).'),
    US('Mississippi', { fg: BL, bg2: '#bcd8f0', H: Hd('MISSISSIPPI', BL, 0, 0, 0.22), F: Ft('RANKIN', BL), tx: 'RAF 660' }, 'blue-tinted plates with the county (2012-2019).', 2),
    US('Georgia', { H: Hd('GEORGIA', 'K', 0, 0, 0.22), F: Ft('FULTON', 'K'), tx: 'CDD7066', mo: M('circle', '#f4a85a') }, 'a big peach behind the characters, county underneath.'),
    US('Florida', { fg: GN, H: Hd('MYFLORIDA.COM', GN, 0, 0, 0.2), F: Ft('SUNSHINE STATE', GN), tx: 'SAMPLE', mo: M('circle', '#f4983a') }, 'green characters and an orange in the middle.'),
    US('Alaska', { bg: '#e8683a', H: Hd('ALASKA', 'W', 0, 0, 0.22), tx: 'JAA 102', mo: M('circle', '#6a2a1a') }, 'orange plates with a grizzly bear (2015-).', 2),
    US('Alaska', { fg: BL, bg: '#f4d43a', bg2: '#4a7ad0', H: Hd('ALASKA', BL, 0, 0, 0.22), F: Ft('CELEBRATING STATEHOOD 1959-2009', 'W'), tx: 'FJK634' }, 'the 50th-anniversary design (2008).', 3),
    US('Alaska', { fg: BL, bg: '#f4d43a', H: Hd('ALASKA', BL, 0, 0, 0.22), F: Ft('THE LAST FRONTIER', BL), tx: 'KAS 976' }, 'blue on yellow, "The Last Frontier" (2004-).'),
    US('Alaska', { bg: '#9ab0c8', bg2: '#e8eef4', H: Hd('ALASKA', 'K', 0, 0, 0.22), tx: 'ART PL8', mo: M('mtn', '#4a5a7a') }, 'grey-blue mountains (2018-).'),
    US('Alaska', { fg: BL, bg: '#f4d43a', bg2: '#8ab0e0', H: Hd('ALASKA', BL, 0, 0, 0.22), tx: 'EFA 778', mo: M('mtn', BL) }, 'gold with a blue mountain range (1997-2004).', 3),
    US('Michigan', { bg: '#f4c24a', bg2: '#5a8ad0', H: Hd('PURE MICHIGAN', 'K', 0, 0, 0.22), tx: 'CBH 347', mo: M('swoosh', '#2a3a6a') }, 'the Mackinac Bridge design (2014-).', 2),
    US('Michigan', { fg: BL, bg2: '#a8c8e8', H: Hd('MICHIGAN', BL, 0, 0, 0.22), tx: '1HA W48', mo: M('wave', '#4a7ad0') }, 'Great Lakes landscape (2007-2021).', 2),
    US('Michigan', { fg: BL, H: Hd('MICHIGAN', BL, 0, 0, 0.22), F: Ft('GREAT LAKES', BL), tx: 'AHV 5920' }, 'plain blue-on-white "Great Lakes" (1983-2007).', 3),
    US('Michigan', { fg: BL, H: Hd('MICHIGAN', BL, 0, 0, 0.22), F: Ft('www.Michigan.gov', BL), tx: 'BEE 6610' }, 'blue on white with the website (2007-2013).', 3),
    US('Michigan', { fg: BL, H: Hd('PURE MICHIGAN', BL, 0, 0, 0.22), F: Ft('michigan.org', BL), tx: 'DNJ 0955' }, 'blue on white, "Pure Michigan" (2013-).'),
    US('New Mexico', { bg: '#f4d43a', fg: RD, F: Ft('NEW MEXICO USA', RD), tx: 'CDD339', mo: M('circle', '#f0a83a') }, 'red on yellow with the Zia sun (1999-).'),
    US('New Mexico', { bg: '#f4d43a', fg: RD, F: Ft('New Mexico USA', RD, 0, 1), tx: '999 NNN', mo: M('sun', RD) }, 'the older red-and-yellow Zia plate (1990-).', 2),
    US('New Mexico', { bg: '#2fb0b0', H: Hd('LAND OF ENCHANTMENT', 'K', 0, 0, 0.2), F: Ft('NEW MEXICO USA', 'K'), tx: 'PDK 095', mo: M('circle', '#f2c22a') }, 'turquoise with a yellow Zia (2016-).'),
    US('New Mexico', { bg: '#2a2a2a', fg: '#f2c22a', H: Hd('CHILE CAPITAL OF THE WORLD', '#f2c22a', 0, 0, 0.2), F: Ft('New Mexico USA', '#f2c22a', 0, 1), tx: 'ACKY51', mo: M('circle', RD) }, 'the dark red-chile plate (2017-).', 3),
    US('New York', { fg: BL, bg: '#f4b03a', H: Hd('NEW YORK', BL, 0, 0, 0.22), F: Ft('EMPIRE STATE', BL), tx: 'FBY-2093' }, 'blue on gold-orange (2010-2020, now the standard).'),
    US('New York', { fg: BL, H: Hd('NEW YORK', BL, 0, 0, 0.22), F: Ft('THE EMPIRE STATE', BL), tx: 'EAV-3910', mo: M('city', '#f4a83a') }, 'white with an orange skyline (2001-2010).', 2),
    US('Alabama', { bg: '#f0d070', H: Hd('ALABAMA', 'K', 0, 0, 0.22), tx: '0000000' }, 'gold plates (2022-).'),
    US('Alabama', { fg: BL, bg2: '#f2d890', H: Hd('Alabama', RD, 0, 1, 0.24), F: Ft('Sweet Home Alabama', BL, 0, 1), tx: 'UBIQTUS' }, '"Sweet Home Alabama" (2014-2022).', 2),
    US('Alabama', { fg: BL, bg: '#9ad0e8', bg2: '#f2e0b0', H: Hd('Sweet Home Alabama', BL, 0, 1, 0.24), tx: '0000000', mo: M('wave', '#4a9ad0') }, 'beach scene (2009-2013).', 3),
    US('New Jersey', { bg: '#f4e48a', bg2: '#f8f4e0', H: Hd('New Jersey', 'K', 0, 0, 0.22), F: Ft('Garden State', 'K'), tx: 'WAA 33A' }, 'yellow fading to cream, "Garden State".'),
    US('Nebraska', { fg: BL, H: Hd('NEBRASKA', BL, 0, 0, 0.22), tx: 'TFV 376', mo: M('circle', '#a8c4e8') }, 'a meadowlark design (2011-2016).', 2),
    US('Nebraska', { fg: BL, bg2: '#cfe0f0', H: Hd('NEBRASKA', BL, 0, 0, 0.22), tx: 'APD 718', mo: M('hill', '#8ab0d8') }, 'blue and white (2023-).'),
    US('Nebraska', { H: Hd('NEBRASKA', BL, 0, 0, 0.22), F: Ft('1867 - 2017', 'K'), tx: '14-H463' }, 'the sesquicentennial plate (2017-).'),
    US('Indiana', { H: Hd('INDIANA', BL, 0, 0, 0.22), F: Ft('BICENTENNIAL 1816-2016', BL), tx: '999AAA', mo: M('circle', '#cfd8f0') }, 'the bicentennial torch design (2013-2017).', 2),
    US('Indiana', { fg: BL, H: Hd('INDIANA', BL, 0, 0, 0.22), tx: '262ST', mo: M('hill', '#6aa05a') }, 'green landscape (2017-).'),
    US('Indiana', { bg: '#1d2f6a', fg: 'W', F: Ft('INDIANA', 'W'), tx: '690AVV', mo: M('stars', 'W') }, 'dark blue with stars (2008-2013).', 3),
    US('Indiana', { fg: BL, bg2: '#cfd8f0', H: Hd('INDIANA', BL, 0, 0, 0.22), F: Ft('IN GOD WE TRUST', BL), tx: 'AAC929' }, 'flag design, "In God We Trust" (2012-).'),
    US('Tennessee', { fg: BL, bg: '#e8f0f8', bg2: '#a8c8a8', H: Hd('Tennessee', GN, 0, 1, 0.24), F: Ft('BLOUNT', 'K'), tx: 'D36-94K', mo: M('hill', '#5a9a5a') }, 'green hills and a script name (2006-2022).', 2),
    US('Tennessee', { bg: BL, fg: 'W', H: Hd('TENNESSEE', 'W', 0, 0, 0.22), F: Ft('KNOX', 'W'), tx: 'BDK 4221' }, 'dark blue (2022-).'),
    US('Maine', { H: Hd('MAINE', 'K', 0, 0, 0.22), F: Ft('vacationland', 'K'), tx: '7740 TP', mo: M('tree', '#3a7a3a') }, 'a pine cone and "vacationland".'),
    US('Oregon', { fg: BL, bg: '#d8e8f8', bg2: 'W', H: Hd('Oregon', BL, 0, 1, 0.24), tx: 'YWT 225', mo: M('tree', GN) }, 'a fir tree in the middle.'),
    US('New Hampshire', { fg: GN, bg2: '#cfe8d0', H: Hd('LIVE FREE OR DIE', GN, 0, 0, 0.2), F: Ft('NEW HAMPSHIRE', GN), tx: '418 0852', mo: M('mtn', '#7ab07a') }, 'green, "Live free or die".'),
    US('Vermont', { bg: GN, fg: 'W', H: Hd('Vermont', 'W', 0, 0, 0.22), F: Ft('Green Mountain State', 'W'), tx: 'HBP 245' }, 'white on green.'),
    US('Colorado', { bg: '#2f9a4a', fg: 'W', F: Ft('COLORADO', 'W'), tx: 'MAA2555', mo: M('mtn', 'W') }, 'white mountains on green (1992-1999).', 3),
    US('Colorado', { fg: GN, bg2: '#9ad0a0', F: Ft('COLORADO', 'K'), tx: 'EQR-590', mo: M('mtn', GN) }, 'green mountains along the bottom (2000-).'),
    US('Missouri', { fg: BL, H: Hd('MISSOURI', BL, 0, 0, 0.22), F: Ft('SHOW-ME STATE', RD), tx: '4BK 91L', mo: M('circle', '#c8dcf0') }, '"Show-Me State" with a bluebird (1997-2018).', 2),
    US('Missouri', { fg: BL, bg2: '#cfe8d0', H: Hd('Missouri', BL, 0, 1, 0.24), tx: 'DE8 Y2A', mo: M('circle', '#a8c8e8') }, 'blue-green bluebird design (2008-2018).', 2),
    US('Montana', { bg: BL, fg: 'W', H: Hd('TREASURE STATE', 'W', 0, 0, 0.2), F: Ft('MONTANA', 'W'), tx: '6-68450B' }, 'dark blue "Treasure State" (2010-).'),
    US('Montana', { bg: '#f0e8d8', H: Hd('MONTANA', '#8a1a1a', 0, 0, 0.22), tx: '3C-63926', mo: M('mtn', '#a89a7a') }, 'pale plates with a mountain skyline (2012-).'),
    US('Nevada', { bg: BL, fg: '#e8e8e8', H: Hd('NEVADA', 'W', 0, 0, 0.22), F: Ft('CLARK', 'W'), tx: '864ALF' }, 'blue and silver (a 1982-style replica).', 3),
    US('Nevada', { fg: BL, bg: '#7aa8e0', bg2: '#f2c08a', H: Hd('NEVADA', BL, 0, 0, 0.22), F: Ft('THE SILVER STATE', BL), tx: '248-UGM', mo: M('mtn', '#5a6a9a') }, 'sunset mountains (2001-2017).', 2),
    US('Nevada', { fg: BL, bg: '#cfe0f4', H: Hd('NEVADA', BL, 0, 0, 0.22), F: Ft('Home Means Nevada', BL, 0, 1), tx: '890-H14', mo: M('mtn', '#6a8aba') }, '"Home Means Nevada" (2016-).'),
    US('Minnesota', { fg: BL, H: Hd('Minnesota', BL, 0, 1, 0.24), F: Ft('10,000 lakes', BL, 0, 1), tx: 'AYP 197', mo: M('wave', '#8ab0e0') }, 'a lake and trees, "10,000 lakes".'),
    US('Massachusetts', { fg: RD, H: Hd('Massachusetts', BL, 0, 1, 0.24), F: Ft('The Spirit of America', RD, 0, 1), tx: '215 BG2' }, 'red characters and blue script.'),
    US('Rhode Island', { fg: BL, H: Hd('Rhode Island', BL, 0, 0, 0.22), F: Ft('Ocean State', BL), tx: '570-184', mo: M('wave', '#8ab0e0') }, 'waves and an anchor, "Ocean State".'),
    US('Oklahoma', { bg2: '#bcd8f0', H: Hd('EXPLORE OKLAHOMA', 'K', 0, 0, 0.2), F: Ft('TRAVELOK.COM', 'K'), tx: 'CNV 799', mo: M('circle', '#8ab0d8') }, 'a scissor-tailed flycatcher (2017-).'),
    US('Oklahoma', { fg: RD, H: Hd('OKLAHOMA', BL, 0, 0, 0.22), F: Ft('NATIVE AMERICA', BL), tx: 'ABC123', mo: M('circle', '#c8d4e4') }, 'an archer statue, "Native America" (2009-2016).', 2),
    US('Kansas', { bg2: '#9ac0e0', H: Hd('KANSAS', BL, 0, 0, 0.22), tx: '626 LRP', mo: M('field', '#e8c860') }, 'the state seal over wheat (2007-).'),
    US('Kansas', { bg: '#9ac0e0', bg2: '#e8c860', H: Hd('KANSAS', BL, 0, 0, 0.22), tx: 'SGI 647', mo: M('field', '#e0b850') }, 'sky and wheat (2001-2007).', 3),
    US('Illinois', { fg: RD, H: Hd('ILLINOIS', RD, 0, 0, 0.22), F: Ft('LAND OF LINCOLN', BL), tx: 'AD7 1111', mo: M('city', '#8ab0d8') }, 'Lincoln and the Chicago skyline (2017-).'),
    US('Illinois', { fg: RD, H: Hd('Illinois', RD, 0, 1, 0.24), F: Ft('Land of Lincoln', RD, 0, 1), tx: 'AAG 777', mo: M('circle', '#d8dce8') }, 'Lincoln portrait, red characters (2001-2016).', 2),
    US('Iowa', { fg: BL, bg2: '#cfe0c0', H: Hd('Iowa', BL, 0, 1, 0.24), F: Ft('CLINTON', BL), tx: '467 GYA', mo: M('field', '#8ac06a') }, 'farm scene (1998-2018).', 2),
    US('Iowa', { H: Hd('IOWA', BL, 0, 0, 0.22), F: Ft('SCOTT', 'K'), tx: 'HXS 791', mo: M('hill', '#6aa05a') }, 'blue IOWA and green hills (2018-).'),
    US('Connecticut', { fg: BL, bg2: '#a8c8e8', H: Hd('Connecticut', BL, 0, 0, 0.22), F: Ft('Constitution State', BL), tx: '784·PAJ' }, 'white fading to blue.'),
    US('Arkansas', { fg: BL, H: Hd('Arkansas', RD, 0, 1, 0.24), F: Ft('The Natural State', BL, 0, 1), tx: '514 KZE', mo: M('circle', '#f2d8d8') }, 'red script name, "The Natural State".'),
    US('Virginia', { fg: BL, H: Hd('VIRGINIA', BL, 0, 0, 0.22), F: Ft('VIRGINIA IS FOR LOVERS', BL), tx: 'VCT-7519' }, 'blue on white.'),
    US('North Carolina', { fg: BL, H: Hd('First in Flight', RD, 0, 0, 0.22), F: Ft('NORTH CAROLINA', RD), tx: 'HLD-6357', mo: M('circle', '#dce4f0') }, '"First in Flight" with the Wright Flyer.'),
    US('West Virginia', { fg: BL, H: Hd('West Virginia', '#f2c22a', BL, 0, 0.24), F: Ft('Wild Wonderful', BL, 0, 1), tx: '2WP 941' }, 'a blue top band with gold lettering.'),
    US('Washington', { fg: BL, H: Hd('Washington', RD, 0, 1, 0.24), F: Ft('EVERGREEN STATE', BL), tx: 'AZM9590', mo: M('mtn', '#c8d8ec') }, 'red script name and Mount Rainier.'),
    US('Kentucky', { fg: BL, bg2: '#9ac0e8', H: Hd('KENTUCKY', BL, 0, 0, 0.22), F: Ft('IN GOD WE TRUST', BL), tx: 'ABC 123' }, 'white fading to blue at the bottom.'),
    US('South Carolina', { bg2: '#f4c890', F: Ft('SOUTH CAROLINA', BL), tx: 'PBU 221', mo: M('tree', BL) }, 'the palmetto tree and crescent (2016-).'),
    US('South Carolina', { fg: BL, bg: '#f2b8a0', bg2: '#6a8ad0', H: Hd('South Carolina', BL, 0, 1, 0.24), F: Ft('TRAVEL2SC.COM', 'W'), tx: 'IZI 693', mo: M('tree', '#1d2f4a') }, 'sunset with a palmetto (2008-2016).', 2),
    US('Delaware', { bg: '#1d2f6a', fg: '#f2c22a', H: Hd('THE FIRST STATE', '#f2c22a', 0, 0, 0.2), F: Ft('DELAWARE', '#f2c22a'), tx: '111111' }, 'gold on dark blue, just digits.'),
    US('Hawaii', { H: Hd('HAWAII', 'K', 0, 0, 0.22), F: Ft('ALOHA STATE', 'K'), tx: 'MNG 728', mo: M('rainbow') }, 'a rainbow.'),
    US('Texas', { H: Hd('TEXAS', 'K', 0, 0, 0.2), F: Ft('THE LONE STAR STATE', 'K'), tx: 'LHD★8448' }, 'black on white with a star (2012-).'),
    US('Texas', { bg2: '#bcd0e8', H: Hd('TEXAS', BL, 0, 0, 0.22), F: Ft('The Lone Star State', BL), tx: 'BK6★H598', mo: M('stars', BL) }, 'sky and stars (2009-2012).', 2),
    US('Idaho', { fg: RD, H: Hd('Scenic IDAHO', BL, 0, 0, 0.22), F: Ft('FAMOUS POTATOES', RD), tx: '1A WJ785', mo: M('mtn', '#bcd0e8') }, '"Famous Potatoes".'),
    US('Maryland', { bg: '#f2e8d0', H: Hd('MARYLAND', 'K', 0, 0, 0.22), tx: 'SAMPLE', mo: M('stars', RD) }, 'War of 1812 flag and fireworks (2010-2016).', 2),
    US('Maryland', { fg: '#8a1a1a', H: Hd('Maryland', 'K', 0, 1, 0.24), tx: '7DC0657', mo: M('circle', '#f6e6a8') }, 'dark red characters (2016-).'),
    US('South Dakota', { fg: BL, bg: '#f2d8a0', bg2: '#8ab0d8', H: Hd('South Dakota', BL, 0, 1, 0.24), F: Ft('GREAT FACES. GREAT PLACES.', BL), tx: '19M 463', mo: M('mtn', '#9a9a9a') }, 'Mount Rushmore.'),
    US('Wyoming', { fg: BL, bg: '#9ac8f0', bg2: '#e8c890', H: Hd('WYOMING', RD, 0, 0, 0.22), tx: '2 48344', mo: M('circle', '#3a2a1a') }, 'the bucking horse and rider.'),
    US('North Dakota', { bg: '#f2b060', bg2: '#4a6a9a', H: Hd('NORTH DAKOTA', 'K', 0, 0, 0.22), F: Ft('LEGENDARY', 'W'), tx: '753 BNH', mo: M('hill', '#2a3a5a') }, 'sunset and bison (2015-).'),
    US('North Dakota', { fg: BL, bg2: '#d8e8f8', H: Hd('Discover the Spirit', BL, 0, 1, 0.24), F: Ft('NORTH DAKOTA', BL), tx: 'DAK 367', mo: M('circle', '#c8b8a0') }, '"Discover the Spirit" (1993-2015).', 2),
    US('Pennsylvania', { fg: BL, H: Hd('PENNSYLVANIA', 'W', BL, 0, 0.22), F: Ft('visitPA.com', BL, '#f2c22a', 0, 0.2), tx: 'HMM-3999' }, 'blue top band and yellow bottom band.'),
    US('Arizona', { fg: BL, bg: '#e8a070', bg2: '#f2e0b0', H: Hd('ARIZONA', BL, 0, 0, 0.22), F: Ft('GRAND CANYON STATE', BL), tx: 'CCX4344', mo: M('cactus', GN) }, 'desert sunset with a saguaro.'),
    // Canada
    CA('Alberta', { fg: RD, H: Hd('Alberta', RD, 0, 1, 0.24), F: Ft('Wild Rose Country', RD), tx: 'CFT-4539' }, 'red on white, "Wild Rose Country"; rear only.'),
    CA('British Columbia', { bg2: '#bcd8f0', H: Hd('Beautiful British Columbia', BL, 0, 1, 0.22), tx: 'CF3·46E', mo: M('sun', '#f2b03a') }, 'a setting sun, "Beautiful British Columbia".'),
    CA('Manitoba', { bg2: '#cfe0f0', H: Hd('Friendly Manitoba', BL, 0, 1, 0.24), tx: 'ACC 678', mo: M('circle', '#a8b8d0') }, 'a bison, "Friendly Manitoba".'),
    CA('New Brunswick', { fg: RD, H: Hd('New Brunswick', BL, 0, 1, 0.24), tx: 'JNI 717', mo: M('wave', '#c8d8ec') }, 'red characters and a ship.'),
    CA('Newfoundland and Labrador', { F: Ft('Newfoundland Labrador', BL, 0, 1), tx: 'JEJ 371' }, 'blue on white; rear only.'),
    CA('Northwest Territories', { bg: '#cfe8f8', H: Hd('NORTHWEST TERRITORIES', BL, 0, 0, 0.2), F: Ft('SPECTACULAR', BL), tx: '331758' }, 'the famous polar-bear-shaped plate.'),
    CA('Nova Scotia', { bg2: '#bcd8f0', H: Hd('NOVA SCOTIA', BL, 0, 0, 0.22), F: Ft("CANADA'S OCEAN PLAYGROUND", BL), tx: 'FRP 490', mo: M('wave', '#6a9ad0') }, 'a schooner, "Canada\'s Ocean Playground".'),
    CA('Nunavut', { H: Hd('NUNAVUT', BL, 0, 0, 0.22), tx: 'ABC 123', mo: M('circle', '#b8d0e8') }, 'a polar bear and inuksuk.', 2),
    CA('Ontario', { H: Hd('ONTARIO', BL, 0, 0, 0.22), F: Ft('YOURS TO DISCOVER', BL), tx: 'CAJA·723', mo: M('circle', '#c9d8ee') }, 'blue on white, "Yours to discover"; front plates too.'),
    CA('Prince Edward Island', { fg: 'K', H: Hd('Prince Edward Island', BL, 0, 1, 0.24), F: Ft('Birthplace of Confederation', BL), tx: '3JE', mo: M('hill', '#c86a4a') }, 'red soil and dunes.'),
    CA('Quebec', { H: Hd('Québec', BL, 0, 1, 0.22), F: Ft('Je me souviens', BL, 0, 1), tx: 'G12 MCM' }, '"Je me souviens"; rear only.'),
    CA('Saskatchewan', { fg: GN, bg2: '#f2e8a0', H: Hd('Saskatchewan', GN, 0, 1, 0.24), F: Ft('Land of Living Skies', GN), tx: '000 SAM', mo: M('field', '#e8c860') }, 'green on a wheat field, "Land of Living Skies".'),
    CA('Yukon', { fg: 'K', H: Hd('The Klondike', RD, 0, 0, 0.22), F: Ft('Yukon', RD, 0, 1), tx: 'EVT36', mo: M('circle', '#f2d24a') }, 'a gold prospector, "The Klondike".'),
    // Australia
    AU('ACT', { L: band('W', 'ACT', 0, 0, BL, 22), F: Ft("CANBERRA - THE NATION'S CAPITAL", BL), tx: 'YLE·395' }, 'blue on white, "Canberra - the nation\'s capital".'),
    AU('NSW', { bg: 'Y', fg: 'K', F: Ft('NEW SOUTH WALES', 'K'), tx: 'CJ·39·PX' }, 'black on yellow.'),
    AU('Northern Territory', { fg: '#c8401a', F: Ft('N.T. OUTBACK AUSTRALIA', '#c8401a'), tx: 'CC·73·IQ' }, 'ochre characters, "Outback Australia".'),
    AU('Queensland', { fg: '#7a1a2a', F: Ft('QUEENSLAND - SUNSHINE STATE', '#7a1a2a'), tx: '374·HQR' }, 'maroon on white.'),
    AU('South Australia', { fg: 'K', F: Ft('SOUTH AUSTRALIA', 'K'), tx: 'S279·AVB' }, 'black on white, starting with S.'),
    AU('Tasmania', { F: Ft('Tasmania - Explore the possibilities', BL), tx: 'A 22 ZJ', mo: M('circle', '#f0c890') }, 'a Tasmanian tiger behind the characters.'),
    AU('Victoria', { F: Ft('VICTORIA - THE EDUCATION STATE', BL), tx: '1NC 1QD' }, 'blue on white.'),
    AU('Western Australia', { H: Hd('WESTERN AUSTRALIA', BL, 0, 0, 0.2), tx: '1GOR·024' }, 'blue on white with the state name on top.'),
    // South Africa
    ZA('Eastern Cape', { bg: '#f2ead0', tx: 'FMJ 541 EC', mo: M('circle', '#c8a060') }, 'sandy plates ending in EC.'),
    ZA('Free State', { bg2: '#cfe0f0', tx: 'FST 853 FS', mo: M('sun', '#e8c060') }, 'ending in FS.'),
    ZA('Gauteng', { bg: '#dfe6f2', fg: '#2a3a7a', tx: 'RDW 112*GP', em: '#e0b020', mo: M('band', '#f1d36a') }, 'blue-grey with a yellow band, ending in GP.'),
    ZA('KwaZulu-Natal', { fg: BL, tx: 'ND 109' }, 'blue characters, starting with N.'),
    ZA('Limpopo', { bg2: '#e0ead0', tx: 'CHZ 231 L', mo: M('circle', '#9ac08a') }, 'ending in L.'),
    ZA('Mpumalanga', { bg2: '#e8d8e0', tx: 'CDS 791 MP', mo: M('swoosh', '#a8708a') }, 'ending in MP.'),
    ZA('North West', { bg2: '#f0e0a0', tx: 'DHS 970 NW', mo: M('hill', '#6aa05a') }, 'ending in NW.'),
    ZA('Northern Cape', { bg: '#e8e0c8', fg: '#2a6a4a', tx: 'BJW 595 NC', mo: M('circle', '#c89a6a') }, 'a gemsbok, ending in NC.'),
    ZA('Western Cape', { tx: 'CA 123-456' }, 'plain white, starting with C (CA = Cape Town).'),
    // Pakistan
    PK('Azad Kashmir', { H: Hd('AJ&K', 'K', 0, 0, 0.22), F: Ft('MIRPUR', 'K'), tx: '*AB-123', em: '#1d7a3a' }, 'a green leaf and AJ&K on top.'),
    PK('Balochistan', { H: Hd('BALOCHISTAN', 'K', 0, 0, 0.22), F: Ft('QUETTA', 'K'), tx: 'AB*1234', em: '#1d7a3a' }, 'BALOCHISTAN on top, the city underneath.'),
    PK('Islamabad', { L: band('#8a9ab0', '', 0, 0, 0, 40), F: Ft('ICT-ISLAMABAD', 'K'), tx: 'AB-123' }, 'a picture of the Faisal Mosque on the left.'),
    PK('Khyber Pakhtunkhwa', { H: Hd('KHYBER PAKHTUNKHWA', 'K', 0, 0, 0.22), F: Ft('PESHAWAR', 'K'), tx: 'AB 1234' }, 'KHYBER PAKHTUNKHWA on top.'),
    PK('Punjab', { L: band('#1d7a3a', '', 0, 0, 0, 30), tx: 'LER - 20|1234' }, 'a green band on the left (2006-2022).', 2),
    PK('Punjab', { bg: '#e4e4dc', bg2: '#b8b8b0', H: Hd('PUNJAB', 'K', 0, 0, 0.22), tx: 'ABP 422', mo: M('circle', '#d4d4cc') }, 'silver-grey plates with PUNJAB on top (2022-).'),
    PK('Sindh', { bg: 'Y', F: Ft('SINDH', 'K', 0, 0, 0.2), tx: 'ABC · 123' }, 'yellow plates.'),
    // UAE
    AE('Ajman', 'B', 'عجمان', '12345', 'a code letter, U.A.E and عجمان at the left.'),
    AE('Fujairah', 'B', 'الفجيرة', '12345', 'U.A.E and الفجيرة at the left.'),
    AE('Ras Al Khaimah', 'B', 'رأس الخيمة', '10234', 'U.A.E and رأس الخيمة at the left.'),
    AE('Sharjah', '2', 'الشارقة', '14567', 'a number code and الشارقة.'),
    AE('Umm Al Quwain', 'B', 'أم القيوين', '12345', 'U.A.E and أم القيوين at the left.'),
    P('ae', { s: 'eu', bg: 'W', fg: 'K', L: band('W', 'A', 0, 0, '#1f62c4', 32, 'DUBAI'), tx: '10234' }, 'UAE (Dubai): a code letter and DUBAI at the left.'),
    P('ae', { s: 'eu', bg: 'W', fg: 'K', L: band('#d0282a', '', 0, 0, 'W', 20, '20'), tx: '10234' }, 'UAE (Abu Dhabi): a red box with a number code at the left.'),
  ];
  FM_CLUE_SET({
    id: 'stateplates', name: 'State & province plates', section: 'Plates & cars', icon: '🚘',
    desc: 'US, Canadian and Australian state plates, plus the provincial designs of South Africa, Pakistan and the UAE.',
    guessQ: 'Which country is this plate from?', spotQ: 'Which plate would you see in {c}?',
    // Only six countries (mostly US): guessing the country would nearly always be "United States".
    modes: ['spot'],
    items: stateplates,
  });

  // ---------------- house numbers ----------------
  // a: { s:'sq'|'rect'|'tall'|'long'|'house', orn, bg, fg, bd, nf, top, n, n2, bot, st, side:{pos,c,fg,t,w}, scr, stack:{...same} }
  const HS = { sq: [104, 104], rect: [150, 104], tall: [96, 128], long: [190, 62], house: [130, 124] };
  const NF = { serif: 'font-family="Georgia, \'Times New Roman\', serif" font-weight="bold"', frak: 'font-family="\'Old English Text MT\', \'UnifrakturMaguntia\', Georgia, serif" font-weight="bold"' };
  function housePlate(p, cx, cy, sc) {
    const [w0, h0] = HS[p.s || 'rect'], W = w0 * sc, H = h0 * sc, x = cx - W / 2, y = cy - H / 2;
    const outline = ins => {
      const X = x + ins, Y = y + ins, w = W - 2 * ins, h = H - 2 * ins, r = Math.min(w, h) * 0.07, F = f1;
      if (p.s === 'house') return `M${F(X)},${F(Y + h * 0.3)} L${F(X + w / 2)},${F(Y)} L${F(X + w)},${F(Y + h * 0.3)} V${F(Y + h)} H${F(X)}Z`;
      if (p.orn) { const k = Math.min(w, h) * 0.13; return `M${F(X + k)},${F(Y)} H${F(X + w - k)} A${F(k)},${F(k)} 0 0 0 ${F(X + w)},${F(Y + k)} V${F(Y + h - k)} A${F(k)},${F(k)} 0 0 0 ${F(X + w - k)},${F(Y + h)} H${F(X + k)} A${F(k)},${F(k)} 0 0 0 ${F(X)},${F(Y + h - k)} V${F(Y + k)} A${F(k)},${F(k)} 0 0 0 ${F(X + k)},${F(Y)}Z`; }
      return `M${F(X + r)},${F(Y)} H${F(X + w - r)} Q${F(X + w)},${F(Y)} ${F(X + w)},${F(Y + r)} V${F(Y + h - r)} Q${F(X + w)},${F(Y + h)} ${F(X + w - r)},${F(Y + h)} H${F(X + r)} Q${F(X)},${F(Y + h)} ${F(X)},${F(Y + h - r)} V${F(Y + r)} Q${F(X)},${F(Y)} ${F(X + r)},${F(Y)}Z`;
    };
    const m = Math.min(W, H);
    let s = `<path d="${outline(0)}" fill="${col(p.bg)}" stroke="#0007" stroke-width="1"/>`;
    if (p.bd) s += `<path d="${outline(m * 0.05)}" fill="none" stroke="${col(p.bd)}" stroke-width="${f1(Math.max(1.5, m * 0.025))}"/>`;
    if (p.scr) [[0.08, 0.5], [0.92, 0.5]].forEach(([u, v]) => { s += `<circle cx="${f1(x + W * u)}" cy="${f1(y + H * v)}" r="${f1(m * 0.025)}" fill="#888"/>`; });
    const pad = m * 0.11;
    let x0 = x + pad, x1 = x + W - pad, y0 = y + (p.s === 'house' ? H * 0.2 : pad), y1 = y + H - pad;
    const fg = p.fg || 'W';
    if (p.side) {
      const sw = (p.side.w || 0.3) * W, sx = p.side.pos === 'l' ? x0 - pad * 0.4 : x1 - sw + pad * 0.4;
      if (p.side.c) s += `<rect x="${f1(sx)}" y="${f1(y0 - pad * 0.4)}" width="${f1(sw)}" height="${f1(y1 - y0 + pad * 0.8)}" rx="${f1(m * 0.03)}" fill="${col(p.side.c)}"/>`;
      const ls = String(p.side.t).split('|'), lh = (y1 - y0) / ls.length;
      ls.forEach((t, i) => { const big = ls.length === 1; s += T(sx + sw / 2, y0 + lh * (i + 0.5), t, Math.min(lh * (big ? 0.8 : 0.75), sw * 0.85 / Math.max(0.6, est(t))), p.side.fg || fg, sw * 0.88, big ? SF : SF); });
      if (p.side.pos === 'l') x0 = sx + sw + pad * 0.3; else x1 = sx - pad * 0.3;
    }
    // rows: [text, weight, font]
    const rows = [];
    const add = (v, wgt, font) => { if (v != null && v !== '') String(v).split('|').forEach(t => rows.push([t, wgt, font])); };
    add(p.top, 0.55, SF); add(p.st, 1, SF); add(p.n, 2.4, NF[p.nf] || SF); add(p.bot, 0.55, NF[p.nf] && p.nf === 'frak' ? NF.frak : SF);
    const tot = rows.reduce((q, r) => q + r[1], 0), uh = (y1 - y0) / tot, aw = x1 - x0;
    let yy = y0;
    rows.forEach(([t, wgt, font]) => {
      const h = uh * wgt, fs = Math.min(h * 0.86, aw / Math.max(0.6, est(t)) * (wgt > 2 ? 1.1 : 1));
      if (p.n2 && wgt > 2) {
        s += `<path d="M${f1(cx)},${f1(yy + h * 0.05)} V${f1(yy + h * 0.95)}" stroke="${col(fg)}" stroke-width="${f1(m * 0.02)}"/>`;
        s += T((x0 + cx) / 2, yy + h / 2, t, Math.min(h * 0.8, (cx - x0) * 0.9 / Math.max(0.6, est(t))), fg, (cx - x0) * 0.85, font);
        s += T((cx + x1) / 2, yy + h / 2, p.n2, Math.min(h * 0.8, (x1 - cx) * 0.9 / Math.max(0.6, est(p.n2))), fg, (x1 - cx) * 0.85, font);
      } else s += T((x0 + x1) / 2, yy + h / 2, t, fs, fg, aw, font);
      yy += h;
    });
    return s;
  }
  A.add('pl-house', a => {
    if (a.stack) {
      const [w1, h1] = HS[a.s || 'rect'], b = { s: a.s, ...a.stack }, [w2, h2] = HS[b.s || 'rect'];
      const sc = Math.min(130 / Math.max(w1, w2), 136 / (h1 + h2));
      const ht = (h1 + h2) * sc, top = 75 - ht / 2;
      return svg(housePlate(a, 100, top + h1 * sc / 2, sc) + housePlate(b, 100, top + h1 * sc + h2 * sc / 2, sc), 'House number plates');
    }
    const [w, h] = HS[a.s || 'rect'], sc = Math.min(186 / w, 136 / h);
    return svg(housePlate(a, 100, 75, sc), 'House number plate');
  });
  const HK = ['s', 'orn', 'bg', 'fg', 'bd', 'nf', 'top', 'st', 'n', 'n2', 'bot', 'side', 'scr', 'stack'];
  const ha = o => { const a = { t: 'pl-house' }; HK.forEach(k => { if (o[k] !== undefined) a[k] = o[k]; }); return a; };
  const HN = (c, o, n, tier = 1) => ({ c, art: ha(o), n, tier });
  const sideP = (pos, t, c, fg, w) => { const o = { pos, t }; if (c) o.c = c; if (fg) o.fg = fg; if (w) o.w = w; return o; };
  const houses = [
    HN('eg', { s: 'rect', bg: '#2a2a2a', fg: '#e4e4e4', bd: '#bbb', n: '٣٤', n2: '34' }, 'Egypt: dark plates with the number twice, in Arabic and Western digits.'),
    HN('il ru vn gr mk ba', { s: 'sq', bg: '#2a62c8', fg: 'W', bd: 'W', n: '11' }, 'A plain blue square with a white border and a white number: Tel Aviv (Israel), Russia, Vietnam, Greece, North Macedonia and Bosnia all use this look.'),
    HN('kz', { s: 'long', bg: '#2a3ab0', fg: 'W', bd: 'W', side: sideP('r', 'КӨШЕСІ|УЛИЦА|STREET', 0, 0, 0.3), st: 'БАКИНСКАЯ', n: '47/53' }, 'Kazakhstan: long blue street plates in Kazakh, Russian and English, with the house number.'),
    HN('ru', { s: 'long', bg: 'W', fg: '#1f4fa8', bd: '#1f4fa8', side: sideP('r', '20', '#1f4fa8', 'W', 0.22), st: 'Микрорайон 1' }, 'Russia: white plate with a blue frame and the number in a blue box.'),
    HN('ru', { s: 'long', bg: '#1f4fa8', fg: 'W', bd: 'W', side: sideP('l', '8', 'W', '#1f4fa8', 0.2), st: 'УЛИЦА|АРОМАТНАЯ' }, 'Russia: blue street plate with the house number in a white box.'),
    HN('kr', { s: 'house', bg: '#1d2a6a', fg: 'W', bd: 'W', top: '홍길동로|Honggildong-ro', n: '1' }, 'South Korea: house-shaped navy plates with the road name in Hangul and English.'),
    HN('kr', { s: 'tall', bg: '#1d2a6a', fg: 'W', bd: 'W', top: '홍길동로', n: '1', bot: 'Honggildong-ro' }, 'South Korea: rectangular navy road-name plates.'),
    HN('tw', { s: 'rect', bg: '#2a9a5a', fg: 'W', bd: 'W', side: sideP('l', '三|重|區', 0, 0, 0.22), top: '中正北路', n: '2' }, 'Taiwan: green plates (New Taipei) with the district down the side.'),
    HN('tw', { s: 'rect', bg: '#2a5a9a', fg: 'W', bd: 'W', side: sideP('r', '塩|埕|區', 0, 0, 0.22), top: '大勇路', n: '1' }, 'Taiwan: blue plates with road name, number and district (Kaohsiung).'),
    HN('tw', { s: 'rect', bg: 'W', fg: '#1d3a8a', bd: '#1d3a8a', side: sideP('l', '嘉西|劉厝里', 0, 0, 0.26), top: '大信街', n: '150附1' }, 'Taiwan: white plates with blue Chinese characters; 附 marks a sub-number.'),
    HN('at', { s: 'rect', bg: '#1d2a6a', fg: 'W', bd: 'W', n: '61', bot: 'Lindengasse' }, 'Austria (Vienna): navy plates with the number and the street name ("-gasse").'),
    HN('at', { s: 'rect', orn: 1, bg: '#2f7a4a', fg: 'W', bd: 'W', n: '12', bot: 'Pestalozzistraße' }, 'Austria (Graz): green plates with cut-in corners.'),
    HN('at', { s: 'rect', orn: 1, bg: '#2a5a3a', fg: 'W', bd: 'W', nf: 'frak', n: '30', bot: 'Pestalozzi-Straße' }, 'Austria (Graz): old green plates in blackletter.', 3),
    HN('ba', { s: 'sq', orn: 1, bg: '#2a62c8', fg: '#f2c22a', bd: 'W', n: '27' }, 'Bosnia (Tuzla): blue plates with fancy corners and a yellow number.', 2),
    HN('hr', { s: 'rect', bg: '#1d2a6a', fg: 'W', bd: 'W', n: '2', bot: 'N. TESLA' }, 'Croatia: navy plates with the number and the street name.'),
    HN('cz', { s: 'sq', bg: '#c8202a', fg: 'W', n: '3', bot: 'TYRŠOVA', stack: { bg: '#1f4fa8', n: '1095' } }, 'Czechia: a red plate and a blue plate together (two numbering systems).'),
    HN('cz', { s: 'sq', bg: 'W', fg: '#c8202a', n: '14', bot: 'Hybešova', stack: { bg: '#4a4a4a', fg: 'W', n: '227', bot: 'Staré Brno' } }, 'Czechia (Brno): a white-and-red street plate over a grey plate with the district.'),
    HN('fr', { s: 'rect', orn: 1, bg: '#1d2a6a', fg: 'W', bd: 'W', n: '4' }, 'France (Paris): blue enamel plates with a white number and corners cut inwards.'),
    HN('ge', { s: 'house', bg: '#2a6ac8', fg: 'W', side: sideP('r', '4', 0, 0, 0.25), st: 'ზუბალაშვილის ქ.|S. ZUBALASHVILI st.' }, 'Georgia: house-shaped blue plates in Georgian and English.'),
    HN('ge', { s: 'rect', bg: '#3a7ad0', fg: 'W', side: sideP('r', '12', 0, 0, 0.34), st: 'ლადო ასათიანის ქ.|Lado Asatiani St.' }, 'Georgia: blue street plates with a big number at the right.'),
    HN('ge', { s: 'long', bg: '#a8c8e8', fg: 'W', side: sideP('r', '3', 'W', '#7aa0d0', 0.16), st: 'ვაზისუბნის ქ.|Vazisubani St.' }, 'Georgia: pale blue street plates.', 2),
    HN('lv', { s: 'tall', bg: '#1d2a6a', fg: 'W', bd: 'W', top: 'Džohara|Dudajeva gatve', n: '11', bot: 'Pašvaldības īpašums' }, 'Latvia (Riga): tall navy plates with the street ("gatve", "iela") and the number.'),
    HN('nl', { s: 'sq', bg: '#f2f2f2', fg: 'K', n: '30', scr: 1 }, 'Netherlands: plain white plates with black numbers.'),
    HN('rs', { s: 'sq', orn: 1, bg: '#3a4050', fg: 'W', bd: '#f2ead0', n: '5' }, 'Serbia: dark plates with a cream border and cut corners.'),
    HN('sk', { s: 'rect', bg: 'W', fg: 'K', n: '2907', stack: { bg: '#c8202a', fg: 'W', n: '73' } }, 'Slovakia: a white plate and a red plate (two numbers).'),
    HN('si', { s: 'rect', bg: '#c8202a', fg: 'W', bd: 'W', n: '54', bot: 'BLATNO' }, 'Slovenia: red plates with the village name.'),
    HN('si', { s: 'sq', bg: '#2a8a5a', fg: 'W', n: '25', bot: 'C XV' }, 'Slovenia (Ljubljana): green plates.', 2),
  ];
  const oldAddr = (FM_CLUE_GET('addresses') || { items: [] }).items.map(r => Array.isArray(r) ? { c: r[0], v: r[1], n: r[2], tier: 2 } : r);
  FM_CLUE_SET({
    id: 'addresses', name: 'House numbers', section: 'Around town', icon: '#', style: 'text',
    desc: 'House number and address plates: colours, shapes and odd numbering systems.',
    guessQ: 'Which country is this?', spotQ: 'Which of these would you see in {c}?',
    items: [...houses, ...oldAddr],
  });

  // ---------------- street suffixes (geohints streetSuffix) ----------------
  // 'cc': 'Language: word/word=Meaning; word=Meaning | Language: ...'. Minority languages and dialects are tier 3.
  const SUF = {
    eg: 'Egyptian Arabic: شارع=Street',
    mg: 'French: Rue=Street | Malagasy: Lalana=Road',
    sn: 'French: Allées=Alley; Rue=Street',
    za: 'Afrikaans: Einde=End; Kringweg=Boulevard; Laan=Avenue; Oord=Place; Pad=Path; Plein=Square; Rylaan=Drive; Singel=Crescent; Steeg=Alley; Straat=Street; Weg=Road',
    st: 'Portuguese: Rua=Street',
    tn: 'Arabic: شارع=Avenue; نهج=Street | French: Rue=Street',
    bd: 'Bengali: রাস্তা=Street; লেইন=Lane; সড়ক=Road',
    cx: 'Malay: Jalan=Street',
    hk: 'Chinese: 街=Street; 道=Road; 路=Road; 里=Lane; 徑=Path; 臺=Terrace',
    in: 'Hindi: मार्ग=Way (Marg); रोड=Road | Punjabi: ਮਾਰਗ=Way (Marg); ਰੋਡ=Road',
    id: 'Indonesian: Gang=Alley; Jalan=Street; Lorong=Lane | Balinese*: ᬚᬮᬦ᭄=Road (Jalan) | Cia-Cia (Hangul)*: 잘란=Road (Jalan) | Toba Batak*: ᯐᯞᯉ᯲=Street (Jalan)',
    il: 'Arabic: طريق=Road | Hebrew: דרך=Road (Derech)',
    jp: 'Japanese: 通り=Street (dori); 大通り=Avenue (o-dori); 道路=Road; 橋=Bridge; 公園=Park',
    jo: 'Arabic: ش=Street (abbreviation)',
    kg: 'Kyrgyz: Көчөсү=Street; Проспекти=Avenue; Бульвары=Boulevard',
    la: 'French: Rue=Street | Lao: ຖະໜົນ=Road (Thanon); ຂົວ=Bridge',
    mo: 'Portuguese: Avenida=Avenue; Beco=Alley; Calçada=Cobbled lane; Caminho=Way; Estrada=Road; Praça/Praceta/Largo=Square; Rampa=Ramp; Rotunda=Roundabout; Rua=Street; Travessa=Lane',
    my: 'Malay: Jalan/جالن=Street; Lorong=Lane; Persiaran=Promenade',
    mn: 'Mongolian: гудамж=Street (gudamj); зам=Road (zam)',
    pk: 'Urdu: شاہراہ=Road (Shahrah); خیابان=Road (Khayaban); چوک=Square (Chowk)',
    ph: 'Philippine Spanish: Calle=Street; Paseo=Walk',
    qa: 'Arabic: شارع=Street; طريق=Road',
    ru: 'Russian: улица=Street; Проспект=Avenue; Переулок=Lane; бульвар=Boulevard; Набережная=Embankment; проезд=Passage; тупик=Dead end; аллея=Alley',
    sa: 'Arabic: طريق=Road',
    sg: 'Malay: Jalan=Street; Lorong=Lane; Lengkong=Bend; Taman=Park',
    kr: 'Korean: 길=Road (gil); 로=Road (ro); 대로=Big road (daero)',
    lk: 'Sinhala: වීදිය=Street; පාර=Road; මාවත=Avenue (Mawatha); පටුමග=Lane; පෙදෙස=Place; උද්යානය=Garden | Tamil: வீதி=Street; பாதை=Road; மாவத்தை=Avenue (Mawatha); ஒழுங்கை=Lane; இடம்=Place; தோட்டம்=Garden | Sri Lankan English: Mawatha=Avenue',
    tw: 'Chinese: 街=Street; 路=Road; 巷=Lane; 弄=Alley; 橋=Bridge; 高速公路=Freeway',
    th: 'Thai: ถนน=Road (Thanon); ซอย=Alley (Soi); Soi=Alley; Thanon=Road',
    ae: 'Arabic: شارع=Street',
    vn: 'Vietnamese: Đường=Road',
    al: 'Albanian: Rruga=Street; Bulevardi=Boulevard',
    ad: 'Catalan: Carrer=Street; Avinguda=Avenue; Plaça=Square; Camí=Way; Baixada=Descent',
    at: 'German: Straße/Strasse=Street; Gasse=Alley; Weg=Way; Platz=Square; Allee=Avenue; Kai=Quay; Gürtel=Belt; Ring=Ring; Tangente=Bypass; Feld=Field; -wiese=Meadow; -grund=Ground; Steig=Path; Am=At; An der=At; Im=In; In der=In',
    by: 'Belarusian: вуліца=Street; завулак=Lane',
    be: 'Dutch: Straat=Street; Steenweg=Road; Weg=Road; Baan=Road; Laan=Avenue; Plein=Square; Steeg=Alley; Pad=Path; Dreef=Droveway; Kaai=Quay; Dijk=Dike; Oprit=Ramp | French: Rue=Street; Chaussée=Road; Chemin=Way; Allée=Alley; Impasse=Dead end; Clos=Dead end; Quai=Quay; Digue=Dike; Drève=Tree lane; Cité=City; Rampe=Ramp | German: Strasse=Street; Weg=Way; Pfad=Path; Gasse=Alley; Platz=Square; Hof=Court; Bach=Stream; Bahn=Lane; Berg=Hill; Feld=Field; Rain=Line',
    ba: 'Bosnian: Ulica/Улица=Street',
    bg: 'Bulgarian: Улица=Street (ulitsa); Булевард=Boulevard; Площад=Square',
    hr: 'Croatian: Ulica=Street; Cesta=Road; Put=Way; Trg=Square; Avenija=Avenue; Aleja/Prilaz=Alley; Obala=Shore; Šetalište=Promenade; Prolaz=Passage; Odvojak=Branch; Ogranak=Branch; Vijenac=Crescent; Prečac=Shortcut; Zavoj=Curve; Uspon=Ascent; Stube=Stairway; Breg/Brijeg/Gora=Hill; Dol=Valley; Gaj/Lug=Grove; Lozica=Vineyard; Obronak=Slope; Poljana=Meadow; Potok=Stream; Vrt=Garden | Italian: Via=Street; Strada=Road | Old Croatian*: Vulicza=Street; Terg=Square',
    cz: 'Czech: Náměstí=Square; Třída=Avenue; Nábřeží=Embankment; Kopec/Vrch=Hill; Údolí=Valley',
    dk: 'Danish: Gade=Street; Stræde=Street; -vej=Road; Allé=Avenue; Plads=Square; Sti=Path; Motorvej=Motorway; Gangen=Corridor; Bro=Bridge; Have=Park; Å=Stream',
    ee: 'Estonian: Tänav=Street; Tee=Road; Puiestee=Boulevard; Väljak/Plats=Square; Allee=Alley; Põik=Cross lane; Käik=Way',
    fo: 'Faroese: Gøta=Street; Vegur=Road; -ákið=Drive; Brekka=Slope',
    fi: 'Finnish: Katu=Street; -tie=Road; -kuja=Alley; -polku=Path; -penger=Embankment; -mäki/-ahde=Hill; -rinne=Slope; -ranta=Shore; -puisto=Park; -portti=Gate; -niitty/-haka=Meadow; -kallio=Cliff | Swedish: -gatan=Street; -vägen=Road; -stigen=Path; -backa/-brinken=Hill; -branten=Slope; -berget=Cliff; -parken=Park; -porten=Gate; -ängen/-hagen=Meadow',
    fr: 'French: Rue=Street; Route=Road; Chemin=Way; Sentier=Path; Sente=Path; Allée=Alley; Ruelle=Alley; Venelle=Alley; Impasse=Dead end; Quai=Quay; Cour=Court; Cité=City; Villa=Passageway; Périphérique=Ring road; Rond-point=Roundabout; Carrefour=Crossroads; Pont=Bridge; Jardin=Garden; Parc=Park; Hameau=Hamlet; Jetée=Pier; Barrage=Dam | Alsatian*: Stross=Street; Gass=Lane; Giesse=Alley; Stade=Quay | Basque*: Karrika=Street; Bide=Road; Bidea/Bidexka=Way; Etorbidea=Avenue; Bidehandia=Boulevard; Ibilbidea/Ateka=Alley; Atekamotza=Dead end; Kaia=Quay; Pasealekua=Promenade; Plaza=Square | Breton*: Straed=Street; Hent=Road; Hentig=Path; Hent-dall=Dead end; Bali=Avenue; Kae=Quay; Plasenn=Square | Occitan*: Carrièra=Street; Andadas=Alley; Plaça=Square; Ort=Garden',
    de: 'German: Straße=Street; Weg=Way; Pfad=Path; Gasse=Alley; Gang=Alley; Allee=Avenue; Platz=Square; Damm=Dam; Deich=Dike; Ufer=Shore; Graben=Ditch; Hof=Court; Kamp=Field; Ring=Ring; Brücke=Bridge; Feld=Field; -wiese=Meadow; Stieg=Path; Trift=Droveway | Low German*: Strot=Street; Diek=Dike',
    gr: 'Greek: Οδός=Street; Λεωφόρος=Avenue; Πλατεία=Square; Αυτοκινητόδρομος=Motorway; Περιφερειακός=Ring road; Γέφυρα=Bridge; Πάρκο=Park; Φράγμα=Dam',
    hu: 'Hungarian: Utca=Street; Út=Road; Útja=Road; Körút=Boulevard; Sugárút=Avenue; Tér=Square; Körtér=Round square; Köz=Alley; Sor=Row; Rakpart=Embankment; Sétány=Promenade; Fasor=Tree lane; Határút=Border road; Lakótelep=Estate; Liget=Grove; Dűlő=Vineyard; Híd=Bridge',
    is: 'Icelandic: Gata=Street; Stræti=Street; Vegur=Road; Braut=Lane; Gránd=Alley; Hlíð/Hólar/Hæð=Hill; Lundur=Grove; Mýri=Swamp; Tún/Akur=Field',
    ie: 'Irish: Sráid=Street; Bóthar=Road; Ascaill=Avenue; Lána=Lane; Bealach=Way; Cosán=Path; Cearnóg=Square; Corrán=Crescent; Clós=Close; Céide=Drive; Ardán=Terrace; Plás=Place; Cé=Quay; Scabhat=Alley; Páirc=Park; Radharc=View; Cnoc=Hill; Gleann=Glen; Ard=Rise; Arda=Heights; Droim=Ridge; Faiche=Green; Gort=Field; Goirt=Fields; Móinéar=Meadow; Garrán=Grove; Geata=Gate; Cúirt=Court; Eastát=Estate; Gairdíní=Garden; Caisleán=Castle; Mainistir=Abbey; Muileann=Mill; Margadh=Market; Cuan=Harbour; Cuas=Cove; Crois=Cross; Crosaire=Crossing; Eachlann=Mews; Mainéar=Manor; Gráig=Hamlet; Gráinseach=Grange; Halla=Hall; Promanáid=Promenade; Páraid=Parade; Rae=Row; Tearmann=Haven; Leamháin=Elms; Iostain=Cottages; Feirme=Farm; Foirgnimh=Buildings; Fraoch=Heath; Diméin=Demesne; Ceapach=Glade; Gleanntán=Dale; Mulláin=Downs; Meal=Mall',
    im: 'Manx*: Straid=Street; Keiy=Quay; Dreeym=Ridge',
    it: 'Italian: Via=Street; Strada=Road; Piazza=Square; Vicolo=Alley | German (South Tyrol): Straße=Street; Gasse=Alley; Weg=Way',
    je: 'Jersey French: Rue=Street; Route=Road; Ruelle=Alley; Mont=Hill',
    lv: 'Latvian: Iela=Street; Gatve=Avenue; Prospekts=Avenue; Bulvāris=Boulevard; Šoseja=Road; Laukums=Square; Aleja=Alley; Dambis/Krastmala=Embankment; Līnija=Line',
    lt: 'Lithuanian: Gatvė=Street; Prospektas=Avenue; Alėja=Avenue; Kelias=Road; Plentas=Road; Aikštė=Square; Skveras=Square; Skersgatvis=Alley; Akligatvis=Dead end; Takas=Path; Tiltas=Bridge; Parkas=Park',
    lu: 'French: Rue=Street; Allée=Alley | Luxembourgish: Strooss=Street; Gaass=Alley; Plëss=Square',
    mt: 'Maltese: Triq=Street; Trejqa=Alley; Sqaq=Alley; Vjal=Avenue; Pjazza=Square; Xatt=Shore; Telgħa=Ascent; Moll=Pier',
    mc: 'French: Rue=Street; Allée=Alley; Chemin=Way; Quai=Quay; Escalier=Stairs; Traverse=Crossing; Giratoire=Roundabout',
    me: 'Montenegrin: Ulica/Улица=Street; Trg/Трг=Square',
    nl: 'Dutch: Straat=Street; -straat=Street; Weg=Road; Baan=Road; Laan=Avenue; Plein=Square; Steeg=Alley; Pad=Path; Gracht=Canal; Singel=Moat; Kade=Quay; Dijk=Dike; Dreef=Droveway; Hof=Court; Markt=Market; Molen=Mill; Sloot=Ditch; Streek=Region; Kamp=Camp | West Frisian*: -strjitte=Street; -wei=Road; -leane=Lane; Dyk=Dike | Limburgish*: -straot=Street; -straete=Street; -plaetse=Place; -brögk=Bridge',
    mk: 'Macedonian: улица=Street | Albanian: Rruga=Road',
    no: 'Norwegian: Gate/-gata=Street; -veien/-vegen=Road; -stien=Path; Allé=Avenue; Plass/Torget=Square; Kai/Brygge=Quay; Svingen=Bend; Terrasse=Terrace; Utsikt=View; -brua=Bridge; -parken=Park; -hagen=Garden; Engen=Meadow | Northern Sámi*: Geaidnu=Street; Luodda=Road; Bálggis=Path; Várri=Mountain; Dievvá=Hill; Johkas=Stream; Geavli=Curve',
    pl: 'Polish: Ulica=Street; Aleja=Avenue; Plac=Square; Droga=Road; Bulwar=Boulevard; Most=Bridge',
    pt: 'Portuguese: Rua=Street; Avenida=Avenue; Alameda=Avenue; Estrada=Road; Travessa=Lane; Calçada=Cobbled lane; Largo=Square; Praça/Praceta=Square; Azinhaga=Alley; Beco=Alley; Caminho=Way; Rampa=Ramp; Ladeira=Slope; Escadas/Escadinhas=Stairs; Impasse=Dead end; Jardim=Garden; Pateo=Court; Alto=Heights; Arco=Archway; Canto=Corner; Volta=Turn; Vila=Village; Urbanização=Housing estate; Parada=Parade',
    ro: 'Romanian: Strada=Street; Bulevardul=Boulevard; Calea=Way; Aleea=Alley; Piața=Square; Splaiul=Embankment; Intrarea=Entry; Parcul=Park | Hungarian: Utca=Street; Tér=Square; Sugárút=Boulevard; Sétány=Promenade',
    sm: 'Italian: Via=Street; Viale=Avenue; Strada=Road; Piazza=Square; Contrada=Quarter; Salita=Ascent; Scala=Stairs; Vicolo=Alley',
    rs: 'Serbian: улица=Street',
    sk: 'Slovak: Ulica=Street; Nábrežie=Embankment; Údolie=Valley; Rameno=Shoulder',
    si: 'Slovenian: Ulica=Street; Cesta=Road; Pot=Path; Trg=Square; Nabrežje=Embankment; Drevored=Tree lane; Most=Bridge; Predor=Tunnel; Vas=Village | Italian: Via=Street; Piazza=Square | Hungarian: Utca=Street',
    es: 'Spanish: Calle=Street; Avenida=Avenue; Camino=Road; Ruta=Road; Plaza=Square; Paseo=Promenade; Alameda=Promenade; Autovía=Motorway; Muelle=Pier; Puente=Bridge; Parque=Park; Jardines=Garden | Catalan: Carrer=Street; Carretera=Road; Passeig=Promenade | Galician: Rúa=Street | Basque*: Kalea=Street; Bidea=Way; Etorbidea/Hiribidea=Avenue; Pasealekua=Promenade; Plaza=Square; Kaia=Pier; Zubia=Bridge; Parkea=Park; Lorategia=Garden',
    se: 'Swedish: -gatan/-gata=Street; -vägen=Road; Gränd=Alley; Allé=Avenue; Torg/Plats=Square; Stigen=Path; Liden=Ascent | Elfdalian*: -weg=Road | Översiljan dialect*: -wejjen=Road',
    ch: 'German: Strasse=Street; Gasse/Gässchen=Alley; Weg=Way; Platz=Square; Graben=Ditch; Hof=Court; Halde=Slope; Rain=Slope; Berg=Hill; Garten=Garden; Stadt=City | French: Rue=Street; Route=Road; Chemin=Way; Ruelle=Alley; Impasse=Dead end; Quai=Quay; Esplanade=Promenade; Pont=Bridge; Parc=Park | Italian: Via=Street; Vicolo=Alley; Corso=Avenue; Riva=Shore; Salita=Ascent; Scalinata=Stairway; Gradinata=Stairway; Sentiero/Viottolo=Path; Contrada=Quarter | Romansh*: Via=Street; Plazza=Square; Truoch=Path; Vietta=Lane',
    tr: 'Turkish: Cadde/Caddesi=Avenue; Sokak/Sokağı=Street; Bulvar/Bulvarı=Boulevard; Yol=Road',
    ua: 'Ukrainian: вулиця=Street; проспект=Avenue; бульвар=Boulevard; площа=Square; набережна=Embankment; в\'їзд=Entrance | Russian: улица=Street | Hungarian: Utca=Street',
    gb: 'Welsh: Stryd=Street; Heol=Road; Lôn=Lane; Rhodfa=Avenue; Cilgant=Crescent; Clos=Close; Teras=Terrace; Rhes=Row; Sgwâr=Square; Bryn=Hill; Cwm=Valley; Maes=Field; Cae=Field; Gerddi=Garden; Llwyn/Coedlan=Grove; Gwyrdd=Green',
    ca: 'Canadian French: Rue=Street; Chemin=Way; Montée=Climb; Rang=Concession road; Croissant=Crescent; Terrasse=Terrace; Allée=Alley | Canadian English: Wynd=Alley | Dogrib*: Tili=Road | Shuswap*: Sexqelt=Road | Ukrainian*: вулиця=Street',
    cw: 'Papiamentu: Kaya=Street; Kaminda=Road',
    do: 'Spanish: Calle=Street; Avenida=Avenue; Carretera=Road',
    gl: 'Greenlandic: Aqqutaa=Road',
    gt: 'Spanish: Calle=Street; Avenida=Avenue; Diagonal=Diagonal',
    mx: 'Spanish: Calle=Street; Avenida=Avenue; Camino=Road; Callejón=Alley; Cerrada/Privada=Dead end; Circuito=Circuit; Prolongación=Extension; Paseo=Walk; Bosques=Forest; Cabo=Cape; Puerto=Port',
    pa: 'Spanish: Calle=Street; Avenida=Avenue; Camino=Way',
    pr: 'Spanish: Calle=Street; Avenida=Avenue; Conector=Connector; Marginal=Frontage road',
    pm: 'French: Route=Road',
    us: 'Klallam*: súɬ=Street',
    vi: 'Danish: Gade=Street | French: Rue=Street',
    gu: 'Chamorro: Chålan=Street; Kayen=Way',
    mp: 'Chamorro: Chålan=Street',
    nz: 'Māori: Ara=Avenue; Te Ara=Way',
    ar: 'Spanish: Calle=Street; Avenida=Avenue; Pasaje=Passage; Diagonal=Diagonal',
    bo: 'Spanish: Calle=Street; Avenida=Avenue',
    br: 'Portuguese: Rua=Street; Avenida=Avenue; Alameda=Avenue; Estrada=Road; Travessa=Lane; Beco=Alley; Praça=Square; Ponte=Bridge; Praia=Beach; Túnel=Tunnel',
    cl: 'Spanish: Calle=Street; Avenida=Avenue; Camino=Road; Pasaje=Passage; Diagonal=Diagonal; Vía=Way',
    co: 'Spanish: Calle=Street; Carrera=Avenue; Avenida=Avenue',
    ec: 'Spanish: Calle=Street; Avenida=Avenue; Camino=Road; Callejón=Alley; Pasaje=Passage; Paseo=Walk; Peatonal=Pedestrian street',
    pe: 'Spanish: Calle=Street; Jirón=Street; Avenida=Avenue; Pasaje=Passage',
    uy: 'Spanish: Calle=Street; Avenida=Avenue; Camino=Road; Pasaje=Passage; Rambla=Promenade',
  };
  // A few very common words are used far beyond the countries geohints lists: accept all of their users.
  const ES = 'es mx gt hn sv ni cr pa cu do pr co ve ec pe bo cl ar uy py gq', PT = 'pt br st mo ao mz cv gw tl';
  const WIDER = {
    calle: ES + ' ph', avenida: ES + ' ' + PT, plaza: ES, camino: ES, pasaje: ES, paseo: ES + ' ph', 'callejón': ES, carretera: ES, parque: ES, puente: ES, diagonal: 'gt ar cl co',
    estrada: PT, travessa: PT, 'praça': PT, beco: PT, jalan: 'id my bn sg cx', lorong: 'id my bn sg', ulica: 'pl sk hr ba me si rs mk', trg: 'hr si me ba rs mk', cesta: 'si hr ba rs',
    gasse: 'at de ch it li', platz: 'de at ch li be it', straat: 'nl be za sr na', laan: 'nl be za sr na', piazza: 'it sm ch va', strada: 'it sm ro md hr',
    rua: PT, rue: 'fr be ch lu mc ca mg sn tn la je vi ci cm bj bf ml ne tg ga cg cd gn ht re yt mq gp gf pm bl mf nc pf wf dz ma',
    'straße': 'de at it', strasse: 'at be ch li', via: 'it sm ch va si hr', 'улица': 'ru ba bg me mk rs ua kz kg by',
  };
  const CORE = /^(Street|Road|Avenue|Boulevard|Lane|Alley|Square|Big road)( \(.*\))?$/;
  const WAYS = /^(Way|Path|Dead end|Passage|Passageway|Promenade|Embankment|Quay|Dike|Pier|Shore|Canal|Moat|Ditch|Stream|Bridge|Tunnel|Dam|Motorway|Freeway|Ring road|Ring|Belt|Bypass|Crescent|Drive|Close|Terrace|Place|Court|Row|Walk|Ramp|Stairs|Stairway|Ascent|Descent|Climb|Slope|Curve|Bend|Turn|Crossroads|Roundabout|Crossing|Cross|Cross lane|Line|Entry|Entrance|Diagonal|Connector|Frontage road|Droveway|Tree lane|Shortcut|Branch|Corridor|Circuit|Extension|Cobbled lane|Pedestrian street|Border road|Concession road|Round square|At|In|Mews|Parade|Mall|Gate|Archway|Corner|Beach|Harbour|Cove|Port|Cape)( \(.*\))?$/;
  const NAMES = { at: 'Austria', be: 'Belgium', ch: 'Switzerland', it: 'Italy', de: 'Germany' };
  const words = {};
  Object.entries(SUF).forEach(([cc, spec]) => spec.split(' | ').forEach(part => {
    const [langRaw, list] = part.split(': '), minor = langRaw.endsWith('*'), lang = langRaw.replace('*', '');
    list.split('; ').forEach(e => {
      const [ws, meaning] = e.split('=');
      ws.split('/').forEach(w0 => {
        const w = w0.trim(), key = w.replace(/^-/, '').toLowerCase();
        const o = words[key] || (words[key] = { disp: w, c: new Set(), mean: new Set(), lang: new Set(), minor: true });
        if (!w.startsWith('-') && o.disp.startsWith('-')) o.disp = w;
        o.c.add(cc); o.mean.add(meaning); o.lang.add(lang); if (!minor) o.minor = false;
      });
    });
  }));
  const sufCore = [], sufMore = [], sufLand = [];
  Object.entries(words).forEach(([key, o]) => {
    const cs = new Set([...o.c, ...(WIDER[key] ? WIDER[key].split(' ') : [])]);
    const means = [...o.mean], core = means.some(m => CORE.test(m));
    const tier = o.minor ? 3 : core ? 1 : 2;
    const n = `${means.join(' / ')} (${[...o.lang].join(', ')}).`;
    (core ? sufCore : means.some(m => WAYS.test(m)) ? sufMore : sufLand).push({ c: [...cs].join(' '), v: o.disp, n, tier });
  });
  FM_CLUE_SET({
    id: 'suffix', name: 'Street suffixes', section: 'Writing & language', icon: '🛣', style: 'street',
    desc: 'The word for "street", "road", "square" or "alley" on a street sign: rue, iela, gatvė, sokak, jalan...',
    guessQ: 'Where would a street name use this word?', spotQ: 'Which street word would you see in {c}?',
    items: sufCore,
  });
  FM_CLUE_SET({
    id: 'suffix2', name: 'Street words: ways & water', section: 'Writing & language', icon: '🌉', style: 'street',
    desc: 'Paths, dead ends, quays, promenades, bridges and crescents on street signs: Impasse, Quai, Nábřeží, -polku, Kaai...',
    guessQ: 'Where would a street name use this word?', spotQ: 'Which street word would you see in {c}?',
    items: sufMore,
  });
  FM_CLUE_SET({
    id: 'suffix3', name: 'Street words: places', section: 'Writing & language', icon: '⛰', style: 'street',
    desc: 'Street-name words for hills, fields, parks, gardens, valleys and buildings: -mäki, Brücke, Cnoc, Lozica, -wiese...',
    guessQ: 'Where would a street name use this word?', spotQ: 'Which street word would you see in {c}?',
    items: sufLand,
  });

  // ---------------- driving side (adds the places the base deck leaves out) ----------------
  const drv = FM_CLUE_GET('drive');
  if (drv) {
    const add = { vi: ['Left', 'US Virgin Islands: the only US place that drives on the left, mostly in left-hand-drive American cars.'],
      pr: ['Right', 'Puerto Rico drives on the right, like the mainland US.'], gu: ['Right', 'Guam drives on the right.'], as: ['Right', 'American Samoa drives on the right, unlike neighbouring Samoa (left since 2009).'], mp: ['Right', 'The Northern Mariana Islands drive on the right.'],
      re: ['Right', 'Réunion is part of France and drives on the right, though nearby Mauritius drives on the left.'], yt: ['Right', 'Mayotte drives on the right (French).'], mq: ['Right', 'Martinique drives on the right (French), unlike its left-driving neighbours Dominica and St Lucia.'],
      gp: ['Right', 'Guadeloupe drives on the right (French).'], gf: ['Right', 'French Guiana drives on the right, unlike Suriname and Guyana next door.'], pm: ['Right', 'Saint Pierre and Miquelon drive on the right.'],
      bl: ['Right', 'Saint Barthélemy drives on the right.'], mf: ['Right', 'Saint Martin (French side) drives on the right, but nearby Anguilla drives on the left.'], sj: ['Right', 'Svalbard drives on the right.'], bq: ['Right', 'Bonaire and the Caribbean Netherlands drive on the right.'], um: ['Right', 'US Minor Outlying Islands: right.'] };
    const more = { sx: 'Sint Maarten drives on the right, but Anguilla, a few kilometres away, drives on the left.', ai: 'Anguilla drives on the left, while St Martin/Sint Maarten next door drives on the right.', tl: 'Timor-Leste drives on the left, like Indonesia.', mz: 'Mozambique drives on the left like all its neighbours, despite being Portuguese-speaking.', ck: 'The Cook Islands drive on the left, like New Zealand.', ky: 'The Cayman Islands drive on the left.', bm: 'Bermuda drives on the left.', vg: 'The British Virgin Islands drive on the left, like the US Virgin Islands next door.', gg: 'Guernsey drives on the left.', je: 'Jersey drives on the left.', im: 'The Isle of Man drives on the left.', fk: 'The Falklands drive on the left.' };
    const items = drv.items.filter(r => !add[r[0]]).map(r => [r[0], r[1], r[2] || more[r[0]]]);
    Object.entries(add).forEach(([cc, [side, note]]) => items.push([cc, side, note]));
    FM_CLUE_SET({ ...drv, items });
  }

  // ---------------- internet domains (adds .eu and non-Latin domains) ----------------
  const dom = FM_CLUE_GET('domains');
  if (dom) {
    const EU27 = 'at be bg hr cy cz dk ee fi fr de gr hu ie it lv lt lu mt nl pl pt ro sk si es se';
    const idn = [
      [EU27, '.eu', 'The EU-wide domain: any EU country.', 2], ['bg', '.бг', 'Bulgaria in Cyrillic.', 3], ['bg', '.ею', '.eu in Cyrillic, seen in Bulgaria.', 3], ['ru', '.рф', 'Russia in Cyrillic (Rossiyskaya Federatsiya).', 2],
      ['rs', '.срб', 'Serbia in Cyrillic.', 3], ['ua', '.укр', 'Ukraine in Cyrillic.', 3], ['mk', '.мкд', 'North Macedonia in Cyrillic.', 3], ['mn', '.мон', 'Mongolia in Cyrillic.', 3],
      ['kr', '.한국', 'South Korea in Hangul.', 3], ['tw', '.台灣', 'Taiwan in traditional characters.', 3], ['tw', '.台湾', 'Taiwan in simplified characters.', 3], ['th', '.ไทย', 'Thailand in Thai.', 3], ['la', '.ລາວ', 'Laos in Lao.', 3],
      ['gr', '.ελ', 'Greece in Greek.', 3], ['ge', '.გე', 'Georgia in Georgian.', 3], ['bd', '.বাংলা', 'Bangladesh in Bengali.', 3], ['in', '.भारत', 'India (Bharat) in Devanagari; India has versions in many scripts.', 3],
      ['in', '.இந்தியா', 'India in Tamil.', 3], ['in', '.ভারত', 'India in Bengali script.', 3], ['lk', '.ලංකා', 'Sri Lanka in Sinhala.', 3], ['lk', '.இலங்கை', 'Sri Lanka in Tamil.', 3],
      ['jo', '.الاردن', 'Jordan in Arabic.', 3], ['ae', '.امارات', 'UAE in Arabic.', 3], ['tn', '.تونس', 'Tunisia in Arabic.', 3], ['my', '.مليسيا', 'Malaysia in Jawi (Arabic script).', 3], ['ch', '.swiss', 'Switzerland\'s own generic domain.', 2],
    ].map(([c, v, n, tier]) => ({ c, v, n, tier }));
    FM_CLUE_SET({ ...dom, items: [...dom.items, ...idn] });
  }

  // ---------------- phone codes (adds geohints' territories and area prefixes) ----------------
  const ph = FM_CLUE_GET('phones');
  if (ph) {
    const extra = [
      ['cx', '+61 8 9164', 'Christmas Island uses Australia\'s +61 with its own prefix.'], ['cc', '+61 8 9162', 'Cocos (Keeling) Islands: Australia\'s +61 with its own prefix.'],
      ['im', '+44 1624', 'Isle of Man: the UK code plus 1624.'], ['je', '+44 1534', 'Jersey: the UK code plus 1534.'], ['gg', '+44 1481', 'Guernsey: the UK code plus 1481.'],
      ['ax', '+358 18', 'Åland: Finland\'s code plus 18.'], ['sj', '+47 79', 'Svalbard: Norway\'s code plus 79.'], ['sm', '+39 0549', 'San Marino can also be dialled through Italy\'s +39 with 0549.'],
      ['do', '+1 829', 'Dominican Republic: +1 with 809, 829 or 849.'], ['do', '+1 849', 'Dominican Republic: +1 with 809, 829 or 849.'], ['pr', '+1 939', 'Puerto Rico: +1 with 787 or 939.'],
      ['vi', '+1 340', 'US Virgin Islands: +1 340.'], ['as', '+1 684', 'American Samoa: +1 684.'], ['gu', '+1 671', 'Guam: +1 671.'], ['mp', '+1 670', 'Northern Mariana Islands: +1 670.'], ['um', '+1', ''],
      ['re yt', '+262', 'Réunion and Mayotte share +262.'], ['mq', '+596', 'Martinique.'], ['gp bl mf', '+590', 'Guadeloupe, Saint Barthélemy and Saint Martin.'], ['gf', '+594', 'French Guiana.'], ['pm', '+508', 'Saint Pierre and Miquelon.'],
      ['fk', '+500', 'The Falklands (shared with South Georgia).'], ['pn', '+64', 'Pitcairn uses New Zealand\'s +64.'], ['ps', '+972', 'Palestine uses +970, and +972 is also common.'], ['ps', '+970', 'Palestine.'],
    ].map(([c, v, n]) => ({ c, v, n, tier: 2 }));
    FM_CLUE_SET({ ...ph, items: [...ph.items, ...extra] });
  }

  // ---------------- currencies (adds geohints' extra currencies and price symbols) ----------------
  const mon = FM_CLUE_GET('money');
  if (mon) {
    const widen = { 'US dollar ($)': ['us ec sv pa tl fm mh pw pr as gu mp vi bq um kh', 'The US dollar: also Ecuador, El Salvador, Panama, Timor-Leste, the US territories and the Pacific states, and it is used alongside the riel in Cambodia.'],
      Rupee: ['in pk np lk mu sc bt', 'India, Pakistan, Nepal, Sri Lanka, Mauritius and Seychelles use a rupee; Bhutan accepts the Indian rupee too.'],
      'Rand (R)': ['za ls sz na', 'South Africa. The rand is also legal tender in Lesotho, Eswatini and Namibia.'] };
    const items = mon.items.map(r => { const o = Array.isArray(r) ? { c: r[0], v: r[1], n: r[2] } : r; return widen[o.v] ? { ...o, c: widen[o.v][0], n: widen[o.v][1] } : o; });
    const extra = [
      ['fo', 'Faroese króna (kr)', 'The Faroe Islands print their own króna, at par with the Danish krone.', 2], ['gi', 'Gibraltar pound (£)', 'Gibraltar issues its own pound, equal to sterling.', 2],
      ['im', 'Manx pound (£)', 'The Isle of Man issues its own pound.', 2], ['je', 'Jersey pound (£)', 'Jersey issues its own pound.', 2], ['cw sx', 'Antillean guilder (ƒ)', 'Curaçao and Sint Maarten (guilder, NAƒ).', 2],
      ['hr', 'Kuna (kn)', 'Croatia used the kuna until the end of 2022; old prices still turn up.', 3], ['lv', 'Lats (Ls)', 'Latvia used the lats until 2013.', 3], ['lt', 'Litas (Lt)', 'Lithuania used the litas until 2014.', 3],
    ].map(([c, v, n, tier]) => ({ c, v, n, tier }));
    const SYM = [['ge', '₾'], ['ua', '₴ / грн'], ['kz', '₸'], ['mn', '₮'], ['ng', '₦'], ['ph', '₱'], ['py', '₲'], ['cr', '₡'], ['vn', '₫'], ['la', '₭'], ['kh', '៛'], ['bd', '৳'], ['in bt', '₹'], ['il ps', '₪'], ['tr', '₺ / TL'], ['ru', '₽ / руб'], ['kr kp', '₩'], ['th', '฿'],
      ['cz', 'Kč'], ['pl', 'zł'], ['hu', 'Ft'], ['bg', 'лв.'], ['my', 'RM'], ['id', 'Rp'], ['br', 'R$'], ['pe', 'S/'], ['bo', 'Bs'], ['gh', 'GH₵'], ['ke', 'KSh'], ['ug', 'USh'], ['rw', 'FRw'], ['gt', 'Q'], ['mg', 'Ar'], ['bt', 'Nu.'], ['ba', 'KM'],
      ['mk', 'ден'], ['rs', 'дин.'], ['ro md', 'lei'], ['ch li', 'CHF / Fr.'], ['jp cn', '¥'], ['jp', '円'], ['cn tw hk mo', '元'], ['dk no se is fo gl', 'kr'], ['sg', 'S$'], ['tw', 'NT$'], ['do', 'RD$'], ['nz ck nu tk pn', 'NZ$'], ['au', 'A$'], ['mx', 'MX$'], ['uy', '$U'],
      ['ae', 'د.إ'], ['qa', 'ر.ق'], ['jo', 'JD'], ['tn', 'DT'], ['lk', 'රු'], ['np', 'रु'], ['kg', 'сом'], ['sn ci ml bf ne tg bj gw cm cf td cg gq ga', 'CFA'], ['bw', 'P (pula)'], ['ls', 'M (loti)'], ['sz', 'E (lilangeni)']]
      .map(([c, v]) => ({ c, v, n: 'Price symbol or abbreviation.', tier: 2 }));
    FM_CLUE_SET({ ...mon, items: [...items, ...extra, ...SYM] });
  }

})();
