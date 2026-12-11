// GeoHints-based clues: signs-d (street name signs, town signs, direction signs, road numbers and
// kilometre markers, sign posts). Drawings are our own schematic SVGs; geohints.com photos were used
// only as reference. Notes are our own words.
(() => {
  const A = FM_CLUE_ART, col = A.col, svg = A.svg;
  // keep the old text decks' items before replacing them
  const OLD_STREETS = ((FM_CLUE_GET('streets') || {}).items || []).slice();
  const OLD_WORDS = ((FM_CLUE_GET('signwords') || {}).items || []).slice();
  // ---------- shared helpers ----------
  const FONTS = { s: 'Arial, sans-serif', r: 'Georgia, Times New Roman, serif', g: 'Old English Text MT, UnifrakturMaguntia, Georgia, serif', n: 'Arial Narrow, Arial, sans-serif' };
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const WIDE = /[　-鿿가-힯]/, INDIC = /[ऀ-෿ༀ-࿿ក-៿຀-໿Ⴀ-ჿ]/, THAI = /[฀-๿]/;
  const cw = ch => WIDE.test(ch) ? 1.0 : INDIC.test(ch) ? 0.72 : THAI.test(ch) ? 0.5 : /[֐-ۿ]/.test(ch) ? 0.5 : /[0-9]/.test(ch) ? 0.58 : /[ .,'’:;!|()\-\/]/.test(ch) ? 0.3 : /[MWШЩЖМЮ]/.test(ch) ? 0.88 : (ch.toUpperCase() === ch && ch.toLowerCase() !== ch) ? 0.7 : /[iljtfr]/.test(ch) ? 0.32 : 0.56;
  const tw = (s, size) => [...String(s)].reduce((n, ch) => n + cw(ch), 0) * size;
  const f1 = v => (Math.round(v * 10) / 10).toString();
  // text centred (or anchored) on visual centre cy; squeezed to maxW if needed
  const TX = (x, cy, s, size, fill, maxW, o = {}) => {
    const fit = maxW && tw(s, size) > maxW ? ` textLength="${f1(maxW)}" lengthAdjust="spacingAndGlyphs"` : '';
    return `<text x="${f1(x)}" y="${f1(cy + size * 0.35)}" text-anchor="${o.a || 'middle'}" font-family="${FONTS[o.f || 's']}" font-weight="${o.wt || 'bold'}" font-size="${size}" fill="${cc(fill)}"${o.i ? ' font-style="italic"' : ''}${fit}>${esc(s)}</text>`;
  };
  const pts = p => p.map(q => q.map(f1).join(',')).join(' ');
  const rr = (x, y, w, h, q) => `M${f1(x + q)},${f1(y)} H${f1(x + w - q)} A${q},${q} 0 0 1 ${f1(x + w)},${f1(y + q)} V${f1(y + h - q)} A${q},${q} 0 0 1 ${f1(x + w - q)},${f1(y + h)} H${f1(x + q)} A${q},${q} 0 0 1 ${f1(x)},${f1(y + h - q)} V${f1(y + q)} A${q},${q} 0 0 1 ${f1(x + q)},${f1(y)} Z`;
  // plate outlines
  const shp = (sh, x, y, w, h) => {
    const k = Math.min(h * 0.45, 26);
    switch (sh) {
      case 'round': return rr(x, y, w, h, Math.min(12, h / 3.2));
      case 'arrowR': return `M${f1(x)},${f1(y)} H${f1(x + w - k)} L${f1(x + w)},${f1(y + h / 2)} L${f1(x + w - k)},${f1(y + h)} H${f1(x)} Z`;
      case 'arrowL': return `M${f1(x + w)},${f1(y)} H${f1(x + k)} L${f1(x)},${f1(y + h / 2)} L${f1(x + k)},${f1(y + h)} H${f1(x + w)} Z`;
      case 'arrow2': return `M${f1(x + k)},${f1(y)} H${f1(x + w - k)} L${f1(x + w)},${f1(y + h / 2)} L${f1(x + w - k)},${f1(y + h)} H${f1(x + k)} L${f1(x)},${f1(y + h / 2)} Z`;
      case 'oval': return `M${f1(x)},${f1(y + h / 2)} A${f1(w / 2)},${f1(h / 2)} 0 1 1 ${f1(x + w)},${f1(y + h / 2)} A${f1(w / 2)},${f1(h / 2)} 0 1 1 ${f1(x)},${f1(y + h / 2)} Z`;
      case 'scroll': { const q = Math.min(11, h / 4); return `M${f1(x + q)},${f1(y)} H${f1(x + w - q)} A${q},${q} 0 0 0 ${f1(x + w)},${f1(y + q)} V${f1(y + h - q)} A${q},${q} 0 0 0 ${f1(x + w - q)},${f1(y + h)} H${f1(x + q)} A${q},${q} 0 0 0 ${f1(x)},${f1(y + h - q)} V${f1(y + q)} A${q},${q} 0 0 0 ${f1(x + q)},${f1(y)} Z`; }
      case 'arch': return `M${f1(x)},${f1(y + h)} V${f1(y + h * 0.32)} Q${f1(x + w / 2)},${f1(y - h * 0.3)} ${f1(x + w)},${f1(y + h * 0.32)} V${f1(y + h)} Z`;
      default: return rr(x, y, w, h, 2.5);
    }
  };
  const ARR = { U: 0, UR: 45, R: 90, DR: 135, D: 180, DL: 225, L: 270, UL: 315 };
  const arrow = (cx, cy, s, d, c) => `<g transform="translate(${f1(cx)},${f1(cy)}) rotate(${ARR[d] || 0}) scale(${f1(s / 20)})"><polygon points="0,-10 8.5,-0.5 3,-0.5 3,10 -3,10 -3,-0.5 -8.5,-0.5" fill="${cc(c)}"/></g>`;
  const dblArrow = (x0, x1, cy, c) => `<line x1="${f1(x0 + 6)}" y1="${f1(cy)}" x2="${f1(x1 - 6)}" y2="${f1(cy)}" stroke="${cc(c)}" stroke-width="3.2"/><polygon points="${pts([[x0, cy], [x0 + 8, cy - 6], [x0 + 8, cy + 6]])}" fill="${cc(c)}"/><polygon points="${pts([[x1, cy], [x1 - 8, cy - 6], [x1 - 8, cy + 6]])}" fill="${cc(c)}"/>`;
  const postV = (x, y0, y1, w = 6, c = '#8a9098') => `<rect x="${f1(x - w / 2)}" y="${f1(y0)}" width="${w}" height="${f1(y1 - y0)}" fill="${c}"/><rect x="${f1(x + w * 0.1)}" y="${f1(y0)}" width="${f1(w * 0.25)}" height="${f1(y1 - y0)}" fill="#ffffff40"/>`;
  const tag = (x, cy, spec, size = 11) => { // 'TEXT|bg|fg' -> small route box, returns [svg, width]
    const [t, bg = 'Y', fg = 'K'] = spec.split('|'); const w = Math.max(size * 1.6, tw(t, size) + 7);
    return [`<rect x="${f1(x)}" y="${f1(cy - size * 0.75)}" width="${f1(w)}" height="${f1(size * 1.5)}" rx="2" fill="${cc(bg)}" stroke="${cc(fg)}" stroke-opacity=".5" stroke-width=".8"/>` + TX(x + w / 2, cy, t, size, fg, w - 3), w];
  };
  const shield = (cx, cy, s) => `M${f1(cx - 8 * s)},${f1(cy - 10 * s)} H${f1(cx + 8 * s)} V${f1(cy)} Q${f1(cx + 8 * s)},${f1(cy + 9 * s)} ${f1(cx)},${f1(cy + 13 * s)} Q${f1(cx - 8 * s)},${f1(cy + 9 * s)} ${f1(cx - 8 * s)},${f1(cy)} Z`;
  const I = (c, art, n, tier = 1) => ({ c, art, n, tier });
  const NV = '#183f8c', BL = '#1f5fbf', GN = '#1d7a45', DG = '#1d5236', TL = '#0e7c7b', RD = '#c8282f', MR = '#7a1e2c', BR = '#6e4a2b', GY = '#8d949b', CR = '#efe7d2', STN = '#d6cfbf', MB = '#e9e6df', BK = '#1e1f22', WH = '#f6f6f2', YL = '#ffd21f', OR = '#f0921b', SL = '#3b4a5c';
  const PAL = { NV, BL, GN, DG, TL, RD, MR, BR, GY, BK, WH, YL, OR };
  function cc(c) { return PAL[c] || col(c); }

  // =====================================================================================
  // 1. Street name signs   a = { sh, bg, fg, L:[[text,size,colour?,font?,italic?]], fr, bd, f, cr, num, ar, tb, bb, roof, m, w, h }
  // =====================================================================================
  A.add('sd-street', a => {
    const L = a.L || [], gap = 1.2;
    const tH = L.reduce((n, l) => n + l[1] * gap, 0) + (a.tb ? 14 : 0) + (a.bb ? 15 : 0);
    const W = a.w || 182, H = a.h || Math.max(42, tH + 18), x0 = 100 - W / 2;
    const mount = a.m || '', roofH = a.roof ? 16 : 0;
    const y0 = mount ? Math.max(6 + roofH, 52 - H / 2) : 75 - H / 2 + roofH / 2;
    const id = A.uid(), sh = a.sh || 'rect', fr = a.fr == null ? 1 : a.fr, bd = a.bd || a.fg;
    let s = '';
    if (mount === 'post') s += postV(100, y0 + H - 2, 146, 7);
    if (mount === 'legs') s += postV(x0 + W * 0.18, y0 + H - 2, 146, 6) + postV(x0 + W * 0.82, y0 + H - 2, 146, 6);
    if (a.roof) s += `<polygon points="${pts([[x0 - 6, y0 + 1], [x0 + W + 6, y0 + 1], [x0 + W - 22, y0 - roofH], [x0 + 22, y0 - roofH]])}" fill="${cc(a.roof)}" stroke="#0005" stroke-width=".8"/><polygon points="${pts([[x0 + 22, y0 - roofH], [x0 + 14, y0 - roofH - 7], [x0 + 30, y0 - roofH]])}" fill="${cc(a.roof)}"/><polygon points="${pts([[x0 + W - 22, y0 - roofH], [x0 + W - 14, y0 - roofH - 7], [x0 + W - 30, y0 - roofH]])}" fill="${cc(a.roof)}"/>`;
    const outer = shp(sh, x0, y0, W, H);
    s += `<clipPath id="${id}"><path d="${outer}"/></clipPath><path d="${outer}" fill="${cc(a.bg)}" stroke="#0006" stroke-width=".8"/>`;
    let inner = '';
    if (sh === 'tile') { for (let gx = x0 + 22; gx < x0 + W; gx += 22) inner += `<line x1="${f1(gx)}" y1="${f1(y0)}" x2="${f1(gx)}" y2="${f1(y0 + H)}" stroke="#0002" stroke-width="1"/>`; inner += `<line x1="${f1(x0)}" y1="${f1(y0 + H / 2)}" x2="${f1(x0 + W)}" y2="${f1(y0 + H / 2)}" stroke="#0002" stroke-width="1"/>`; }
    let top = y0 + 8, bot = y0 + H - 8;
    if (a.tb) { const [bg, fg, t] = a.tb; inner += `<rect x="${f1(x0)}" y="${f1(y0)}" width="${W}" height="15" fill="${cc(bg)}"/>` + (t ? TX(100, y0 + 8, t, 10, fg, W - 20) : ''); top = y0 + 17; }
    if (a.bb) { const [bg, fg, t] = a.bb; inner += `<rect x="${f1(x0)}" y="${f1(y0 + H - 16)}" width="${W}" height="16" fill="${cc(bg)}"/>` + (t ? TX(100, y0 + H - 8, t, 10, fg, W - 20) : ''); bot = y0 + H - 18; }
    s += `<g clip-path="url(#${id})">${inner}</g>`;
    if (fr === 1) s += `<path d="${shp(sh, x0 + 4, y0 + 4, W - 8, H - 8)}" fill="none" stroke="${cc(bd)}" stroke-width="2"/>`;
    if (fr === 2) s += `<path d="${shp(sh, x0 + 2.5, y0 + 2.5, W - 5, H - 5)}" fill="none" stroke="${cc(bd)}" stroke-width="5"/>`;
    if (fr === 3) s += `<path d="${shp(sh, x0 + 3, y0 + 3, W - 6, H - 6)}" fill="none" stroke="${cc(bd)}" stroke-width="2.4" stroke-dasharray="1.5 3"/><path d="${shp(sh, x0 + 7, y0 + 7, W - 14, H - 14)}" fill="none" stroke="${cc(bd)}" stroke-width="1.5"/>`;
    const k = /arrow/.test(sh) ? Math.min(H * 0.45, 26) * 0.7 : sh === 'oval' ? 18 : 0;
    let tx0 = x0 + 9 + (sh === 'arrowL' || sh === 'arrow2' ? k : 0) + (sh === 'oval' ? k : 0), tx1 = x0 + W - 9 - (sh === 'arrowR' || sh === 'arrow2' || sh === 'oval' ? k : 0);
    const midY = (top + bot) / 2;
    if (a.cr) { const [c, kind] = a.cr; const cx = tx0 + 9; s += kind === 'c' ? `<circle cx="${f1(cx)}" cy="${f1(midY)}" r="10" fill="${cc(c)}" stroke="${cc(a.fg)}" stroke-width="1.2"/>` : `<path d="${shield(cx, midY - 1, 1.05)}" fill="${cc(c)}" stroke="${cc(a.fg)}" stroke-width="1.2"/>`; tx0 += 22; }
    if (a.num) { const [t, bg, fg] = a.num; const w = Math.max(28, tw(t, 16) + 8); s += `<rect x="${f1(tx1 - w)}" y="${f1(top - 2)}" width="${f1(w)}" height="${f1(bot - top + 4)}" rx="2" fill="${cc(bg)}"/>` + TX(tx1 - w / 2, midY, t, 16, fg, w - 4); tx1 -= w + 4; }
    if (a.ar) { const ax0 = tx1 - 34; s += `<line x1="${f1(ax0)}" y1="${f1(y0 + 5)}" x2="${f1(ax0)}" y2="${f1(y0 + H - 5)}" stroke="${cc(a.fg)}" stroke-width="2"/>`; s += a.ar === 'LR' ? dblArrow(ax0 + 4, tx1 + 2, midY, a.fg) : arrow(ax0 + 17, midY, Math.min(28, H - 14), a.ar, a.fg); tx1 = ax0 - 4; }
    let y = midY - (L.reduce((n, l) => n + l[1] * gap, 0)) / 2;
    L.forEach(l => { const [t, size, c, f, it] = l; y += size * gap / 2; s += TX((tx0 + tx1) / 2, y, t, size, c || a.fg, tx1 - tx0, { f: f || a.f, i: it }); y += size * gap / 2; });
    return svg(s, 'Street name sign');
  });
  const ST = (sh, bg, fg, L, o = {}) => ({ t: 'sd-street', sh, bg, fg, L, fr: o.fr, bd: o.bd, f: o.f, cr: o.cr, num: o.num, ar: o.ar, tb: o.tb, bb: o.bb, roof: o.roof, m: o.m, w: o.w, h: o.h });
  const usB = (bg, name, o = {}) => ST('round', bg, o.fg || WH, [[name, 30]], { m: 'post', h: 46, w: 186, cr: o.cr, fr: o.fr, bd: o.bd, num: o.num });

  const streetItems = [
    // ---- Africa ----
    I('bw', ST('round', DG, WH, [['LEOPARD RD', 28]]), 'Botswana: dark green plates with white capitals and a thin white frame; "RD" for road.'),
    I('eg', ST('rect', BL, WH, [['شارع مارى جرجس', 18], ['MARY GIRGIS ST', 15]]), 'Egypt: blue plates with Arabic on top and an English transcription below.', 2),
    I('sz', ST('rect', WH, BK, [['SOMHLOLO RD', 26]], { fr: 2 }), 'Eswatini: plain white plates with a black edge. Names are often siSwati.', 2),
    I('sz', ST('arrowR', BL, WH, [['NUMBELA ST.', 26]]), 'Eswatini: blue plates pointing along the street.', 2),
    I('gh', ST('rect', BL, WH, [['WETSE KOJO RD.', 24]], { m: 'legs' }), 'Ghana: blue, green or red plates on two posts, white capitals and a white frame.'),
    I('gh', ST('rect', GN, WH, [['ATTA MILLS STREET', 22]], { m: 'legs' }), 'Ghana: green version of the two-post street sign (colour depends on the district).'),
    I('gh', ST('rect', RD, WH, [['MANHYIA ROAD', 24]], { m: 'legs' }), 'Ghana: red version, common in Kumasi.', 2),
    I('ke', ST('rect', WH, BK, [['ACACIA DRIVE', 26]], { fr: 0, m: 'post' }), 'Kenya: simple white boards with black capitals on a single post.', 2),
    I('ml', ST('rect', WH, NV, [['RUE 413', 26]], { bd: NV }), 'Mali: white plates with a blue frame and numbered "Rue" streets.', 3),
    I('na', ST('rect', '#e6e6e2', BK, [['SOSSUSVLEI ST.', 24]], { bd: GY }), 'Namibia: light grey or white plates with black text, often Afrikaans or German names.', 2),
    I('ng', ST('rect', DG, WH, [['EMOVON STREET', 24]]), 'Nigeria: green plates with white capitals and a white frame.'),
    I('ng', ST('rect', RD, WH, [['IBADAN STR', 26]]), 'Nigeria: red plates, seen in Lagos and Ibadan. "STR" is a Nigerian abbreviation.', 2),
    I('ng', ST('rect', YL, BK, [['LISABI RD', 28]], { bd: BK }), 'Nigeria: yellow plates with black text (Lagos).', 2),
    I('ng', ST('arrowR', BL, WH, [['GASHUA CLOSE', 24]]), 'Nigeria (Abuja): arrow-shaped plates. "Close" and "Crescent" are very common in Abuja.', 2),
    I('ng', ST('rect', NV, WH, [["YAR'ADUA", 20], ['STREET', 16]], { m: 'legs', w: 120 }), 'Nigeria (Abuja): narrow blue plates on two blue posts.', 3),
    I('rw', ST('rect', WH, BK, [['KG 630 ST', 30]], { fr: 2 }), 'Rwanda: numbered streets. KG, KN and KK are the three Kigali districts.'),
    I('sn', ST('rect', BL, WH, [['Île Sud', 12], ['Rue', 12], ['Maguèye Sarr', 20], ['(IS-40)', 12]]), 'Senegal: blue French "Rue" plates that also show a code like IS-40.', 2),
    I('za', ST('rect', WH, BK, [['KERK ST', 30]], { bd: BK }), 'South Africa: plain white plates with black text; Afrikaans names like Kerk (church).'),
    I('tn', ST('rect', BL, WH, [['نهج إيران', 20], ["Rue d'Iran", 18]]), 'Tunisia: blue plates, Arabic "Nahj" above French "Rue".'),
    I('ug', ST('rect', BL, WH, [['WANDEGEYA', 28]]), 'Uganda: blue plates with white capitals.', 2),
    // ---- Asia ----
    I('bt', ST('arrowR', MR, YL, [['ལམ།', 16], ['WOGZIN LAM', 20]]), 'Bhutan: maroon arrow plates with yellow Dzongkha and English. "Lam" means road.', 2),
    I('bt', ST('arrowR', GN, WH, [['ལམ།', 16], ['NORZIN LAM', 20]]), 'Bhutan: green arrow plates with Dzongkha and English.', 2),
    I('kh', ST('rect', NV, WH, [['ផ្លូវលេខ ១១៣', 22], ['Street N° 113', 15]], { fr: 0 }), 'Cambodia: dark blue plates with Khmer and "Street N°" (most Phnom Penh streets are numbered).'),
    I('cx', ST('rect', OR, BK, [['ROCKY POINT', 26]], { bd: BK }), 'Christmas Island: orange plates with black text.', 2),
    I('cx', ST('rect', BL, WH, [['JALAN PERAK', 26]]), 'Christmas Island: blue plates with Malay "Jalan" names.', 2),
    I('id', ST('rect', GN, WH, [['JL. SUDIRMAN', 26]]), 'Indonesia: green plates starting with "Jl." (Jalan).'),
    I('id', ST('rect', GN, WH, [['JL. AS Musaffa', 24]], { roof: '#8c6a2e' }), 'Indonesia: in some regions (here Banjarmasin) the plates get a traditional roof on top.', 3),
    I('il', ST('round', WH, BK, [['הרצל', 20], ['هرتسل', 16], ['HERZL', 16]], { fr: 0 }), 'Israel: white rounded plates in Hebrew, Arabic and English (Tel Aviv).'),
    I('il', ST('round', NV, WH, [['רחוב תל חי', 18], ['شارع تل حاي', 15], ['TEL HAI ST.', 15]]), 'Israel: blue rounded trilingual plates (Haifa, Bnei Brak).'),
    I('il', ST('rect', GN, WH, [['הצבי', 20], ['الصبي', 16], ["HA'TSVI", 16]], { m: 'legs' }), 'Israel: green plates in the south (Be\'er Sheva, Eilat).', 2),
    I('jp', ST('arrowR', NV, WH, [['不忍通り', 22], ['Shinobazu-dori Ave', 13]], { num: ['437', WH, NV] }), 'Japan: blue plates with Japanese and English and a route number in a box.'),
    I('jp', ST('rect', '#5b7fae', WH, [['南6西13', 26], ['South 6 West 13', 14]]), 'Japan: Sapporo uses grid addresses like "South 6 West 13".', 2),
    I('jo', ST('rect', GN, WH, [['شارع ناصر بن جميل', 18], ['Nasser Bin Jameel St.', 15]]), 'Jordan: green plates, Arabic above English.'),
    I('jo', ST('rect', NV, WH, [['شارع حسن الكايد', 18], ['HASSAN AL-KAYED ST.', 14]]), 'Jordan: dark blue version of the bilingual plate.', 2),
    I('la', ST('rect', GN, WH, [['ຖະໜົນໜອງບອນ', 18], ['RUE NONGBONE', 18]], { roof: '#c9a227', bd: '#c9a227' }), 'Laos (Vientiane): green plates with a golden temple-roof top and French "Rue".'),
    I('la', ST('arrowR', BL, WH, [['ຖະໜົນມະໂນໄມ', 18], ['Manomai Rd', 18]]), 'Laos: blue arrow plates with Lao and English.', 2),
    I('mo', ST('tile', WH, '#1f4fa0', [['和平斜巷', 20], ['CALÇADA DA PAZ', 15]], { fr: 3, bd: '#1f4fa0' }), 'Macao: blue-and-white tiles in Chinese and Portuguese.'),
    I('my', ST('arrowR', BL, WH, [['JALAN KUNING 5', 24]]), 'Malaysia: arrow-shaped plates pointing into the street. Blue is the most common colour.'),
    I('my', ST('arrowR', YL, BK, [['جالن دوكوڠ', 14], ['JALAN DUKONG 8', 22]], { bd: BK }), 'Malaysia: yellow arrow plates with Jawi script on top (Johor and other states).', 2),
    I('my', ST('arrowR', GN, WH, [['JALAN KEBAJIKAN', 22]]), 'Malaysia: green arrow plates (Sabah, Sarawak and others).'),
    I('my', ST('rect', BL, WH, [['LORONG 5', 30]]), 'Malaysia: "Lorong" (lane) on a plain blue plate.', 2),
    I('my', ST('rect', GN, WH, [['LEBUH CARNARVON', 22]]), 'Malaysia (George Town): green plates, "Lebuh" for street.', 2),
    I('my', ST('rect', NV, WH, [['فرسيمڤڠن ڤاي رمبي', 13], ['PERSIMPANGAN PAYA RAMBAI', 15]]), 'Malaysia (Kelantan): Jawi script above the Malay name.', 2),
    I('mn', ST('arrowR', GN, WH, [['БАГА ТОЙРУУ', 20], ['BAGA TOIRUU', 18]]), 'Mongolia: green arrow plates with Cyrillic and Latin.', 2),
    I('om', ST('rect', BL, WH, [['شارع التنمية', 22], ["A'Tanmiyah Street", 16]], { num: ['24011', WH, BL] }), 'Oman: blue plates with Arabic, English and a long number.'),
    I('om', ST('rect', GN, WH, [['سكة ٦١', 22], ['Way 61', 22]]), 'Oman: small streets are numbered "Way" (سكة sikka).'),
    I('ps', ST('rect', NV, WH, [['شارع الإذاعة', 22], ['Radio St', 18]]), 'Palestine: dark blue plates with Arabic and English.', 2),
    I('qa', ST('rect', BL, WH, [['شارع الشهاب', 20], ['Al Shehab St.', 16]], { num: ['866', WH, BL] }), 'Qatar: blue plates with the street number in a white box.'),
    I('sg', ST('rect', GN, WH, [['Tampines St 44', 26]]), 'Singapore: green plates, white mixed-case text.'),
    I('sg', ST('rect', WH, BK, [['EUNOS AVE 5', 28]], { fr: 0 }), 'Singapore: older white plates with black capitals.', 2),
    I('kr', ST('arrow2', NV, WH, [['홍길동로', 24], ['Honggildong-ro', 14]], { num: ['6', WH, NV] }), 'South Korea: navy plates with pointed ends, Korean and romanised names and block numbers.'),
    I('lk', ST('rect', BL, WH, [['ගාලු පාර', 15], ['காலி வீதி', 14], ['GALLE ROAD', 15]]), 'Sri Lanka: three scripts, Sinhala, Tamil and English.'),
    I('lk', ST('rect', WH, BL, [['මේෆීල්ඩ් 5 පටුමග', 13], ['MAYFIELD 5TH LANE', 16]], { bd: BL }), 'Sri Lanka: white plates with blue text.', 2),
    I('tw', ST('rect', GN, WH, [['東泰路', 26], ['Dongtai Rd.', 16]], { ar: 'L' }), 'Taiwan: green plates with Chinese and English, often with an arrow.'),
    I('tw', ST('rect', GN, WH, [['仁愛路四段', 22], ['RenAi Rd. Sec. 4', 14]], { num: ['232', WH, GN] }), 'Taiwan: "Sec." sections and house-number ranges.', 2),
    I('th', ST('arrowR', BL, WH, [['ถนนพระราม ๕', 22], ['Rama V Rd.', 16]]), 'Thailand: blue arrow plates with Thai and English.'),
    I('th', ST('arch', BL, WH, [['ถนนดีบุก', 22], ['DIBUK RD', 15]], { fr: 0 }), 'Thailand: blue plates with an arched top (Phuket).', 2),
    I('th', ST('rect', BK, '#e0b84a', [['ถนนห้วยแก้ว', 20], ['HUAI KAEO RD', 15]], { fr: 3 }), 'Thailand (Chiang Mai): dark plates with gold ornate frames.', 3),
    I('ae', ST('rect', '#4f6f86', WH, [['شارع', 16], ['7', 44], ['Street', 16]], { w: 120, fr: 0 }), 'UAE (Dubai): a big street number with شارع and "Street".'),
    I('ae', ST('rect', '#3e454c', WH, [['AL KUWAIT ST.', 18], ['شارع الكويت', 16], ['STREET 107', 12]]), 'UAE (Sharjah): dark plates with Arabic, English and a street number.', 2),
    I('vn', ST('round', BL, WH, [['ĐƯỜNG', 14], ['MORISON', 26]]), 'Vietnam: blue plates; "Đường" (street) above the name.'),
    // ---- Europe ----
    I('al', ST('rect', WH, BK, [['RRUGA', 14], ['HOXHA TAHSIN', 24]], { bd: BK }), 'Albania: white plates, "Rruga" (street) above the name.'),
    I('ad', ST('rect', SL, WH, [['CARRER', 12], ['POMPEU FABRA', 22]], { cr: [YL] }), 'Andorra: dark slate plates with Catalan "Carrer".', 2),
    I('ad', ST('rect', BR, YL, [['PLAÇA', 14], ['DELS VAQUERS', 20]]), 'Andorra: brown plates with yellow text (Pas de la Casa).', 3),
    I('at', ST('rect', BL, WH, [['7., Schottenfeld-', 20], ['gasse', 20]], { bd: WH }), 'Austria (Vienna): blue plates starting with the district number, "7.".'),
    I('at', ST('rect', BL, WH, [['Bahnhofstraße', 26]], { fr: 0 }), 'Austria: most towns use plain blue plates with white text. Note the ß.'),
    I('at', ST('rect', GN, WH, [['IV. LEND', 12], ['Kinkgasse', 26]]), 'Austria (Graz): green plates with the district name.', 2),
    I('at', ST('rect', MR, WH, [['Meinhardstraße', 24]], { fr: 0 }), 'Austria (Innsbruck): maroon plates.', 2),
    I('at', ST('rect', BK, WH, [['Mozartstraße', 26]], { fr: 0 }), 'Austria (Linz): black plates.', 2),
    I('at', ST('rect', WH, BK, [['Dreifaltigkeits-', 20], ['Gasse', 22]], { f: 'g', fr: 2, bd: RD }), 'Austria (Salzburg old town): white plates with a red edge and gothic letters.', 3),
    I('be', ST('rect', NV, WH, [['RUE', 11], ['LOCQUENGHIEN', 24], ['STRAAT', 11]]), 'Belgium (Brussels): dark blue, bilingual: French "Rue" above, Dutch "straat" below.'),
    I('be', ST('rect', WH, BK, [['MOLENBERG', 26], ['STRAAT', 10]], { fr: 0, bb: [RD] }), 'Belgium (Antwerp): white plates with a red band at the bottom.', 2),
    I('be', ST('rect', WH, BK, [['STAD GENT', 10], ['BENNESTEEG', 26]], { bd: BK }), 'Belgium (Ghent): white plates with "STAD GENT" on top.', 2),
    I('be', ST('rect', NV, WH, [['AVENUE', 12], ["JEAN D'AVESNES", 22]]), 'Belgium (Wallonia): dark blue French plates.', 2),
    I('be', ST('rect', BL, WH, [['Brunnenstrasse', 20], ['Rue de la Fontaine', 18]]), 'Belgium (Kelmis): German and French on one plate in the German-speaking east.', 3),
    I('be', ST('rect', DG, WH, [['BEENHOUWERS-', 22], ['STRAAT', 22]]), 'Belgium (Bruges): dark green plates.', 2),
    I('ba', ST('rect', NV, WH, [['ТРГ ПАТРИЈАРХА ПАВЛА', 16], ['TRG PATRIJARHA PAVLA', 16]], { bd: WH }), 'Bosnia (Republika Srpska): Cyrillic first, Latin second.'),
    I('ba', ST('rect', GN, WH, [['ULICA', 12], ['HADŽI-', 22], ['SULEJMANOVA', 22]], { bd: WH }), 'Bosnia (Sarajevo): green plates with a white frame.'),
    I('bg', ST('round', BL, WH, [['улица', 12], ['ХРИСТО СМИРНЕНСКИ', 18]], { fr: 0 }), 'Bulgaria: blue plates with "улица" (street) above the name.'),
    I('bg', ST('rect', '#7fb2dc', NV, [['ул. ГЕН. КОЛЕВ', 20], ['ul. GEN. KOLEV', 18]], { fr: 0 }), 'Bulgaria: Cyrillic and Latin, "ул." for street.'),
    I('bg', ST('rect', WH, BK, [['Петър Парчевич', 20], ['ul. Petar Parchevich', 14]], { fr: 0, tb: [RD, WH, 'УЛИЦА'] }), 'Bulgaria (Sofia): white plates with a red top band.', 2),
    I('hr', ST('rect', NV, WH, [['ULICA', 12], ['LJUDEVITA', 20], ['GAJA', 20]], { bd: WH }), 'Croatia: dark blue with a white frame and "ULICA" on top (Zagreb style).'),
    I('hr', ST('rect', BR, WH, [['ULICA', 12], ['MATIJE GUPCA', 22]], { bd: WH }), 'Croatia: brown plates in older towns.', 2),
    I('hr', ST('rect', WH, BK, [['Primorska ulica', 26]], { bd: BK }), 'Croatia: white plates with "ulica" after the name.', 2),
    I('hr', ST('rect', BK, WH, [['Kunagorska', 22], ['ULICA', 12]], { fr: 0 }), 'Croatia (Zagreb): newer black plates.', 3),
    I('cz', ST('rect', RD, WH, [['TROJSKÁ LÁVKA', 22], ['BUBENEČ - PRAHA 7', 12]], { bd: WH }), 'Czechia: red plates with a white frame, district and city below (Prague and others).'),
    I('cz', ST('rect', WH, RD, [['Mečířova', 30]], { bd: RD }), 'Czechia (Brno): white plates with red text.', 2),
    I('cz', ST('rect', BL, WH, [['RUSKÁ', 30]], { bd: WH }), 'Czechia: blue plates in other cities (Ostrava, Hradec Králové).', 2),
    I('dk', ST('round', BL, WH, [['Kællingebyvejen', 22]], { bd: WH }), 'Denmark: blue plates with "-vej" (road) or "-gade" (street).'),
    I('dk', ST('round', BK, WH, [['Skiftevej', 28]], { bd: WH }), 'Denmark: black plates with a white frame.'),
    I('dk', ST('round', WH, BK, [['Tulipanvej', 28]], { fr: 2, bd: '#4a6fa5' }), 'Denmark: white plates with a coloured edge.', 2),
    I('dk', ST('round', GN, WH, [['Vestre Paradisvej', 22]], { bd: WH }), 'Denmark: green plates in some towns.', 2),
    I('ee', ST('rect', WH, BK, [['IDAPÕLLU', 22], ['tee', 14]], { fr: 2 }), 'Estonia: white plates with a black edge; "tee" (road) or "tänav" (street) in small letters.'),
    I('ee', ST('round', BL, WH, [['Heldri tee', 28]], { bd: WH }), 'Estonia: blue plates in some places.', 2),
    I('ee', ST('round', BK, WH, [['Aida', 30]], { bd: WH }), 'Estonia: black plates (Tartu).', 2),
    I('fo', ST('rect', DG, WH, [['Øksnagerði', 26]], { m: 'legs', bd: WH }), 'Faroe Islands: dark green plates on two white posts; ø and ð.'),
    I('fi', ST('rect', '#e4e4df', BK, [['HIETALAHDENKATU', 18], ['SANDVIKSGATAN', 18]], { fr: 0 }), 'Finland: white or light grey plates, Finnish above Swedish in bilingual towns.'),
    I('fi', ST('rect', '#e4e4df', BK, [['Takalistontie', 26]], { fr: 2, bd: BK }), 'Finland: "-tie" (road) and "-katu" (street).', 2),
    I('fr', ST('rect', NV, WH, [['RUE', 12], ['ORFILA', 26]], { fr: 2, bd: '#2f7a52', tb: [NV, WH, '20e Arr'] }), 'France (Paris): dark blue plates with a green edge and the arrondissement on top.'),
    I('fr', ST('rect', BL, WH, [['RUE', 12], ['du PROGRÈS', 24]], { cr: [WH] }), 'France: blue plates with a white frame are the most common in cities.'),
    I('fr', ST('rect', WH, NV, [['RUE', 12], ['DES LOIS', 26], ['CARRIÈRA DE LAS LÈIS', 10]], { bd: RD, cr: [RD] }), 'France (Toulouse): white plates that add the Occitan name below.', 3),
    I('pm', ST('round', BL, WH, [['Route de la', 16], ['Pointe Blanche', 20]], { bd: WH }), 'Saint Pierre and Miquelon: French-style blue plates.', 2),
    I('de', ST('rect', BL, WH, [['Severinstr.', 28]], { bd: WH }), 'Germany: blue plates with white text are common in the west and south.'),
    I('de', ST('rect', WH, BK, [['Heinrichstraße', 24], ['24 - 1', 12]]), 'Germany: white plates with a black frame, house numbers below (Berlin, Bielefeld).'),
    I('de', ST('round', WH, BK, [['Lilienthalstr.', 26]], { fr: 2 }), 'Germany (Hanover): white rounded plates with a thick black edge.', 2),
    I('de', ST('rect', RD, WH, [['Am Fort Gonsenheim', 20]], { fr: 0 }), 'Germany (Mainz): red plates.', 3),
    I('de', ST('rect', BL, WH, [['D4', 38], ['3 → 5', 14]], { w: 110 }), 'Germany (Mannheim): the centre uses grid blocks like "D4" instead of names.', 3),
    I('gi', ST('rect', '#ebe7dc', BK, [['SPILSBURY ROAD', 22]], { fr: 0 }), 'Gibraltar: British-style plain white plates.', 2),
    I('hu', ST('rect', WH, BK, [['IX. KER.', 11], ['ERKEL UTCA', 24], ['16 ← 20', 11]], { fr: 2 }), 'Hungary (Budapest): district in Roman numerals, "utca", and house numbers with an arrow.'),
    I('hu', ST('rect', BL, WH, [['Víztükör utca', 24]], { bd: WH }), 'Hungary: blue plates in some towns; "utca" (street), "út" (road), "u." for short.', 2),
    I('hu', ST('round', WH, BK, [['RÁCVÁROSI', 22], ['út', 14]], { fr: 2 }), 'Hungary: white plates with a thick black edge.', 2),
    I('is', ST('rect', MR, WH, [['Pósthússtræti', 26]], { fr: 0 }), 'Iceland: dark red plates in Reykjavík; "-stræti", "-gata", "-vegur".', 2),
    I('is', ST('rect', WH, BK, [['Barmahlíð', 28]], { fr: 2 }), 'Iceland: white plates with a black edge.', 2),
    I('ie', ST('rect', '#2b5d9a', WH, [['LÁNA PEMBRÓC', 13], ['PEMBROKE LANE', 22]], { num: ['2', WH, '#2b5d9a'] }), 'Ireland (Dublin): Irish on top, English below, and the postal district number.'),
    I('ie', ST('rect', DG, WH, [['PLÁS UÍ MHANACÁIN', 14, null, 'r'], ['MONCK PLACE', 22]]), 'Ireland (Dublin): older green plates with Irish in Gaelic-style letters.', 2),
    I('ie', ST('rect', BK, WH, [['ROXBOROUGH AVENUE', 20], ['ASCAILL ROXBOROUGH', 12]], { fr: 0 }), 'Ireland (Limerick): black plates, English first.', 3),
    I('im', ST('rect', WH, BK, [['HILARY PARK', 26]], { fr: 2 }), 'Isle of Man: British-style white plates with a black edge.', 2),
    I('it', ST('rect', WH, BK, [['via', 12], ['Enrico Caruso', 26]], { bd: NV }), 'Italy: white plates with a blue or black frame and a small "via".'),
    I('it', ST('rect', MB, '#555', [['VIA', 14, null, 'r'], ['DI BELVEDERE', 22, null, 'r']], { fr: 3, bd: '#999' }), 'Italy: carved marble plaques in old towns (Florence, Tivoli).'),
    I('it', ST('rect', WH, BK, [['CALLE LARGA', 22], ['DEL CLERO', 22]], { fr: 2 }), 'Italy (Venice): names painted straight onto the wall; "Calle" in Venice.', 2),
    I('je', ST('rect', TL, WH, [['ST. ANDREWS ROAD', 22]], { fr: 0 }), 'Jersey: teal-blue plates with white text.', 2),
    I('lv', ST('rect', NV, WH, [['Mūrnieku iela', 26]], { fr: 0 }), 'Latvia: dark blue plates with "iela" (street).'),
    I('lv', ST('rect', GN, WH, [['Zeltiņu iela', 26]], { fr: 0 }), 'Latvia: green plates in some towns.', 2),
    I('li', ST('rect', BR, WH, [['Bangarten', 30]], { fr: 0 }), 'Liechtenstein: brown plates.', 2),
    I('lt', ST('rect', WH, BK, [['BIRBYNIŲ g.', 26]], { fr: 0 }), 'Lithuania: white plates, "g." = gatvė (street).'),
    I('lu', ST('rect', WH, NV, [['RUE DES', 12], ['FOURS', 26], ['Bannuewen', 12, null, null, true]], { bd: NV, cr: [RD] }), 'Luxembourg: French name with the Luxembourgish name in italics below.'),
    I('lu', ST('rect', BL, WH, [['RUE DES', 12], ['CAPUCINS', 24], ['Kuelegaass', 12, null, null, true]]), 'Luxembourg City: blue plates with the Luxembourgish name under the French one.', 2),
    I('mt', ST('scroll', CR, RD, [['Triq', 16, null, 'r', true], ['San Ġużepp', 24, BK, 'r']], { bd: RD, cr: [RD] }), 'Malta: ornate cream plates with "Triq" (street), often with the town crest.'),
    I('mt', ST('rect', MB, BK, [['TRIQ', 16], ['IL-KARTAĠINIŻI', 22]], { bd: '#777' }), 'Malta: marble plates; Maltese letters ġ, ż, ħ.'),
    I('mc', ST('rect', WH, BK, [['RUE VOURETTE', 26]], { fr: 2, bd: RD }), 'Monaco: white plates with a red edge.', 2),
    I('me', ST('rect', NV, WH, [['УЛИЦА', 12], ['ТРИГЛАВСКА', 26]], { bd: WH }), 'Montenegro: dark blue plates, often Cyrillic.', 2),
    I('nl', ST('round', BL, WH, [['Dorpsstraat', 28]], { bd: WH }), 'Netherlands: blue plates with a white frame and rounded corners; "-straat", "-weg".'),
    I('nl', ST('round', BL, WH, [['Oppert', 30], ['Verbreding van Rotterdams oude waterweg', 8]], { bd: WH }), 'Netherlands: some plates add a line explaining the name.', 2),
    I('nl', ST('rect', BK, WH, [['Buurkerkhof', 26], ['genoemd naar de Buurkerk', 9]], { fr: 0 }), 'Netherlands (Utrecht): black plates.', 3),
    I('mk', ST('rect', BL, WH, [['Улица', 12], ['ВЛАДИМИР ПОЛЕЖИНОВСКИ', 16]], { bd: WH }), 'North Macedonia: blue plates in Cyrillic.'),
    I('mk', ST('rect', NV, WH, [['ул. Галичица', 20], ['ul. Galičica', 18]], { ar: 'L' }), 'North Macedonia: Cyrillic plus Latin with an arrow (Ohrid).', 2),
    I('no', ST('rect', NV, WH, [['Prinsens gate', 26]], { fr: 0 }), 'Norway (Oslo): dark blue plates; "gate" (street), "vei" (road).'),
    I('no', ST('rect', WH, BK, [['Tordenskjolds gate', 22], ['52 - 40', 12]], { fr: 2, bd: GY }), 'Norway: white plates with house numbers below.'),
    I('no', ST('rect', WH, BK, [['Parkveien', 22], ['Парквейен', 20]], { fr: 2 }), 'Norway (Kirkenes): Norwegian and Russian near the border.', 3),
    I('pl', ST('rect', BL, WH, [['ul. Furmańska', 26]], { fr: 0 }), 'Poland: blue plates with "ul." (ulica) are standard.'),
    I('pl', ST('rect', BL, WH, [['Nowy Świat', 26]], { fr: 0, bb: [RD, WH, 'Śródmieście'] }), 'Poland (Warsaw): blue plates with the district on a red band.'),
    I('pl', ST('rect', MR, WH, [['Mennicza', 28], ['Stare Miasto', 11]], { fr: 0 }), 'Poland (Wrocław, Łódź): dark red plates in the old town.', 2),
    I('pl', ST('rect', WH, BK, [['PLAC', 11], ['TEODORA AXENTOWICZA', 18]], { bd: BK }), 'Poland (Kraków): white plates with black text.', 2),
    I('pl', ST('rect', TL, WH, [['ul. Henryka Sienkiewicza', 18]], { fr: 0 }), 'Poland: teal plates in some cities (Białystok, Szczecin).', 3),
    I('pt', ST('rect', MB, BK, [['RUA', 16], ['ÁUREA', 28]], { fr: 0 }), 'Portugal: stone or marble plaques with black letters.'),
    I('pt', ST('tile', WH, '#1f4fa0', [['TRAVESSA DO', 16], ['POÇO DA CIDADE', 20]], { fr: 3, bd: '#1f4fa0' }), 'Portugal (Lisbon): blue-and-white azulejo tiles.'),
    I('ro', ST('rect', BL, WH, [['STR. DAVIDEȘTI', 26]], { bd: WH }), 'Romania: blue plates, "Str." (strada) and the letters ș and ț.'),
    I('ro', ST('arrow2', GN, WH, [['Strada', 14], ['Cuza Vodă', 24]], { bd: WH }), 'Romania (Bucharest): green plates with points at both ends.', 2),
    I('sm', ST('rect', WH, NV, [['via', 12], ['B. Righi', 28]], { bd: NV, fr: 2 }), 'San Marino: white plates with a blue edge.', 2),
    I('rs', ST('rect', BL, WH, [['УЛИЦА', 12], ['ЈУГ БОГДАНОВА', 24]], { bd: WH }), 'Serbia: blue plates in Cyrillic; ј is a Serbian letter.'),
    I('sk', ST('rect', WH, NV, [['BOTTOVA', 26], ['ULICA', 12]], { bd: NV }), 'Slovakia: white plates with blue text and frame.'),
    I('sk', ST('rect', RD, WH, [['M.R.ŠTEFÁNIKA', 24]], { fr: 0 }), 'Slovakia: red plates in some towns.', 2),
    I('si', ST('rect', GN, WH, [['TRDINOVA', 26], ['ULICA', 14]], { bd: WH }), 'Slovenia (Ljubljana): green plates with "ULICA" (street).'),
    I('si', ST('rect', RD, WH, [['MARUŠIČEVA ULICA', 18], ['VIA DARKO MARUŠIČ', 16]], { bd: WH }), 'Slovenia (coast): Slovene and Italian on red plates.', 2),
    I('si', ST('round', WH, BK, [['Lepi pot', 28]], { fr: 2, bd: '#999' }), 'Slovenia: white plates, "pot" (path), "cesta" (road).', 2),
    I('es', ST('tile', NV, WH, [['CALLE', 14], ['DE MENORCA', 24]], { bd: WH, cr: [RD] }), 'Spain (Madrid): dark blue painted tiles with the city crest.'),
    I('es', ST('rect', MB, BK, [['CARRER DE LA', 14], ['DIPUTACIÓ', 26]], { bd: BK }), 'Spain (Barcelona): white marble with Catalan "Carrer".'),
    I('es', ST('oval', BL, WH, [['ALAMEDA', 14], ['RECALDE', 24]], { bd: WH }), 'Spain (Bilbao): oval blue plates.', 3),
    I('es', ST('tile', WH, BK, [['FRANCISCO', 20, null, 'r'], ['MORAGA', 20, null, 'r']], { fr: 3, bd: '#b08a2e' }), 'Spain (Andalusia): ceramic tiles with ornate borders.', 2),
    I('se', ST('rect', WH, BK, [['Nylandsgatan 16-2', 22], ['kv. Rödkilen', 11]], { fr: 2 }), 'Sweden: white plates with a black edge, house numbers, and the block name "kv.".'),
    I('se', ST('rect', BL, WH, [['Kristinelunds-', 20], ['gatan 6-8', 20]], { bd: WH }), 'Sweden (Gothenburg, Malmö, Lund): blue plates.', 2),
    I('se', ST('rect', WH, BK, [['Torngränd', 30]], { f: 'g', fr: 2 }), 'Sweden (Visby): gothic letters.', 3),
    I('ch', ST('rect', BL, WH, [['Rütlistrasse', 28]], { fr: 0 }), 'Switzerland: blue plates; "strasse" is always written with ss, never ß.'),
    I('tr', ST('rect', BL, WH, [['MEŞRUTİYET', 22], ['CADDESİ', 14]], { bd: WH }), 'Turkey: blue plates; "Caddesi" (avenue), "Sokak" (street), dotted İ.'),
    I('tr', ST('arrowR', BL, WH, [['YENİGÜN MAH.', 14], ['1065 SOKAK', 24]], { bd: WH }), 'Turkey: numbered "Sokak" plates that also name the neighbourhood (Mahallesi).'),
    I('tr', ST('rect', RD, WH, [['HUZUR', 26], ['SOKAĞI', 14]], { num: ['30', WH, RD] }), 'Turkey (Istanbul): red plates with the house number.', 2),
    I('tr', ST('rect', BK, WH, [['918', 28], ['SOKAK', 14]], { w: 110, bd: WH }), 'Turkey (İzmir): small black numbered plates.', 2),
    // ---- North America ----
    I('cr', ST('rect', WH, BL, [['AVENIDA 3', 28]], { cr: [BL, 'c'], bb: [BL] }), 'Costa Rica: white plates with a blue edge and the town logo; numbered avenues and streets.'),
    I('cw', ST('rect', BL, WH, [['CUBAWEG', 28]], { bd: WH }), 'Curaçao: blue plates with Dutch-style names ("-weg").', 2),
    I('do', ST('rect', GN, WH, [['CALLE 43', 30]], { cr: [WH, 'c'] }), 'Dominican Republic: green plates with a logo.'),
    I('gl', ST('rect', BK, WH, [['Ujuaap Aqqulaa', 22]], { fr: 0 }), 'Greenland: long Greenlandic names; "Aqq." is short for the word for road.'),
    I('gl', ST('rect', WH, BK, [['Glahnip Aqq.', 26]], { fr: 2, bd: RD }), 'Greenland: white plates with a red edge.', 2),
    I('gt', ST('rect', GN, WH, [['9 AVENIDA', 24], ['ZONA 11', 16]], { cr: [YL] }), 'Guatemala: numbered avenues and "Zona" districts.'),
    I('pa', ST('rect', WH, BK, [['Calle', 14], ['6a Oeste', 26]], { bd: OR, fr: 2 }), 'Panama (Casco Viejo): white plates with an orange edge.', 3),
    I('pr', ST('rect', WH, BK, [['CALLE REINA', 26]], { fr: 0 }), 'Puerto Rico: plain white "Calle" plates.', 2),
    I('us', usB('#1e6b3c', 'Elm St', { bd: WH }), 'USA: green blades with white text, the suffix (St, Ave, Rd) in smaller letters.'),
    I('us', usB('#1e6b3c', 'Pepper Pl', { cr: [WH, 'c'], bd: WH }), 'USA: many cities add their logo at the left end.'),
    I('us', usB('#1d55a8', 'Hackberry Ln', { cr: [WH, 'c'], bd: WH }), 'USA: blue blades in some cities (Montgomery, Kansas City, many Texas suburbs).'),
    I('us', usB('#6b4423', 'Assembly St', { bd: WH }), 'USA: brown blades in historic districts.', 2),
    I('us', usB('#b82a2a', 'HIGH ST', { bd: WH }), 'USA: red blades in a few towns.', 3),
    I('us', usB('#1d55a8', '1175 NORTH', { bd: WH }), 'USA (Utah): grid street names like "1175 North".', 2),
    I('us', usB(WH, 'Bank St', { fr: 0, fg: BK }), 'USA: older white blades with black text.', 3),
    // ---- Oceania ----
    I('as', ST('rect', GN, WH, [['OTTOVILLE ROAD', 24]]), 'American Samoa: US-style green plates.', 2),
    I('gu', ST('rect', GN, WH, [['TUN JUSTO DUNGCA ST', 18]]), 'Guam: green plates; "Tun" is a Chamorro title.', 2),
    I('mp', ST('rect', BL, WH, [['AS GONNO Rd', 26]]), 'Northern Mariana Islands: blue plates with Chamorro names.', 2),
    I('nz', ST('rect', BL, WH, [['Gloucester St', 26]], { fr: 0 }), 'New Zealand: blue plates with white text are the most common.'),
    I('nz', ST('arrow2', GN, WH, [['Drury St', 30]], { bd: WH }), 'New Zealand: green plates with pointed ends (Auckland).', 2),
    I('nz', ST('rect', WH, BK, [['TRAMWAY RD', 26]], { fr: 0 }), 'New Zealand: white plates with black text.', 2),
    // ---- South America ----
    I('ar', ST('rect', BK, WH, [['Andres Piñero', 22], ['6200        6100', 11]], { ar: 'L', fr: 0 }), 'Argentina: black plates with the house-number range and an arrow for the traffic direction.'),
    I('bo', ST('rect', WH, BK, [['F. de Miranda', 22], ['2000 - 2100', 12]], { ar: 'L' }), 'Bolivia (La Paz): white plates with numbers and a one-way arrow.', 2),
    I('bo', ST('rect', BL, WH, [['AVENIDA', 12], ['HEROINAS', 26]], { ar: 'L', fr: 0 }), 'Bolivia: blue plates with a big arrow (Cochabamba).', 2),
    I('br', ST('rect', BL, WH, [['Rua da Quitanda', 24], ['CEP 20011-030', 10]], { fr: 0 }), 'Brazil: blue plates with "Rua", often with the postcode (CEP) and number range.'),
    I('br', ST('rect', BL, WH, [['Av. Cel. Lucas de Oliveira', 18], ['676 a 576', 11]], { fr: 0, tb: [WH, BL, 'Bela Vista'] }), 'Brazil: the neighbourhood name on top and house numbers below.', 2),
    I('cl', ST('rect', BK, WH, [['AV. LOS LEONES', 22], ['1763          1701', 11]], { ar: 'L', fr: 0 }), 'Chile: black plates with a white arrow and the number range.'),
    I('co', ST('rect', DG, WH, [['CL 50 Sur', 30]], { bd: WH }), 'Colombia: numbered "Calle" (CL) and "Carrera" (KR, Cra) on green plates.'),
    I('co', ST('rect', MR, WH, [['Carrera 7', 22], ['Calle 22A', 22]], { bd: WH }), 'Colombia: corner plates showing both the Carrera and the Calle.', 2),
    I('ec', ST('rect', DG, WH, [['E2', 26], ['IÑAQUITO', 24]], { bd: WH }), 'Ecuador (Quito): streets carry codes like E2 or N34 before the name.'),
    I('ec', ST('rect', GN, WH, [['AVENIDA 20', 28]], { bd: WH }), 'Ecuador: green plates with numbered streets (Manta, Guayaquil).', 2),
    I('uy', ST('rect', DG, WH, [['LUIS E. PEREZ', 26]], { bd: WH, fr: 2 }), 'Uruguay: dark green plates with a white edge.'),
  ];
  FM_CLUE_SET({
    id: 'streets', name: 'Street name signs', section: 'Signs', icon: '🪧',
    desc: 'The colour, frame and shape of street name plates, plus the words on them.',
    guessQ: 'Where is this street sign?', spotQ: 'Which street sign is from {c}?',
    items: streetItems,
  });

  // =====================================================================================
  // 2. Town entry / exit signs   a = { sh, bg, fg, bd, bw, L, sil, silc, x, tab, tb, bb, spd, rw }
  // =====================================================================================
  const SIL = {
    city: [[0, 1], [0, .55], [.08, .55], [.08, .4], [.16, .4], [.16, .6], [.22, .6], [.22, .3], [.25, .3], [.28, 0], [.31, .3], [.34, .3], [.34, .5], [.44, .5], [.44, .35], [.52, .35], [.52, .55], [.6, .55], [.6, .22], [.68, .22], [.68, .5], [.76, .5], [.76, .4], [.84, .4], [.84, .6], [.92, .6], [.92, .46], [1, .46], [1, 1]],
    church: [[0, 1], [0, .72], [.14, .72], [.14, .58], [.3, .58], [.3, .45], [.42, .45], [.5, 0], [.58, .45], [.7, .45], [.7, .62], [.86, .62], [.86, .74], [1, .74], [1, 1]],
  };
  const silP = (kind, x, y, w, h) => pts(SIL[kind].map(([u, v]) => [x + u * w, y + v * h]));
  A.add('sd-town', a => {
    const tall = a.sh === 'tall', L = a.L || [];
    const W = tall ? 120 : 186, tH = L.reduce((n, l) => n + l[1] * 1.18, 0);
    const silH = a.sil ? (L.length ? (tall ? 58 : 44) : 66) : 0, bands = (a.tb ? 14 : 0) + (a.bb ? 14 : 0);
    const H = a.h || Math.max(48, tH + silH + bands + 18) + (tall ? 20 : 0);
    const topX = a.spd ? 42 : a.tab ? 16 : 0;
    const y0 = Math.max(4 + topX, (150 - H - topX) / 2 + topX), x0 = 100 - W / 2, id = A.uid();
    let s = '';
    if (a.spd || y0 + H < 140) s += postV(x0 + W * 0.25, y0 + H - 2, 148, 6) + postV(x0 + W * 0.75, y0 + H - 2, 148, 6);
    if (a.spd) { s += postV(100, y0 - 40, y0, 5); const [n, ring] = a.spd; s += `<circle cx="100" cy="${f1(y0 - 22)}" r="19" fill="${cc(WH)}" stroke="${cc(ring || 'R')}" stroke-width="5"/>` + TX(100, y0 - 22, n, 17, BK, 26); }
    if (a.tab) { const [t, bg, fg] = a.tab; const w = tw(t, 11) + 10; s += `<rect x="${f1(100 - w / 2)}" y="${f1(y0 - 15)}" width="${f1(w)}" height="16" rx="2" fill="${cc(bg)}" stroke="#0006" stroke-width=".8"/>` + TX(100, y0 - 7, t, 11, fg, w - 4); }
    const q = a.sh === 'round' ? 10 : 3, outer = rr(x0, y0, W, H, q);
    s += `<clipPath id="${id}"><path d="${outer}"/></clipPath><path d="${outer}" fill="${cc(a.bg)}" stroke="#0006" stroke-width=".8"/>`;
    let inner = '', top = y0 + 8, bot = y0 + H - 8;
    if (a.tb) { inner += `<rect x="${x0}" y="${f1(y0)}" width="${W}" height="14" fill="${cc(a.tb)}"/>`; top += 12; }
    if (a.bb) { inner += `<rect x="${x0}" y="${f1(y0 + H - 14)}" width="${W}" height="14" fill="${cc(a.bb)}"/>`; bot -= 12; }
    if (a.rw) { for (let i = -2; i < 14; i++) inner += `<polygon points="${pts([[x0 + i * 16, y0 + H], [x0 + i * 16 + 8, y0 + H], [x0 + i * 16 + 20, y0 + H - 14], [x0 + i * 16 + 12, y0 + H - 14]])}" fill="${cc('R')}"/>`; bot -= 14; }
    if (a.sil) { const sh = L.length ? silH : bot - top - 2, sy = top; if (a.sb) inner += `<rect x="${x0}" y="${f1(y0)}" width="${W}" height="${f1(sy - y0 + sh + 4)}" fill="${cc(a.sb)}"/>`; inner += `<polygon points="${silP(a.sil, x0 + 16, sy, W - 32, sh)}" fill="${cc(a.silc || 'K')}"/>`; if (L.length) top += silH + 2; }
    s += `<g clip-path="url(#${id})">${inner}</g>`;
    if (a.bd) s += `<path d="${rr(x0 + (a.bw || 4) / 2 + 2, y0 + (a.bw || 4) / 2 + 2, W - (a.bw || 4) - 4, H - (a.bw || 4) - 4, Math.max(1, q - 3))}" fill="none" stroke="${cc(a.bd)}" stroke-width="${a.bw || 4}"/>`;
    let y = (top + bot) / 2 - tH / 2;
    L.forEach(l => { const [t, size, c, f, it] = l; y += size * 0.59; s += TX(100, y, t, size, c || a.fg, W - 22, { f, i: it }); y += size * 0.59; });
    if (a.x) s += `<line x1="${f1(x0 + 10)}" y1="${f1(y0 + H - 8)}" x2="${f1(x0 + W - 10)}" y2="${f1(y0 + 8)}" stroke="${cc('R')}" stroke-width="7" stroke-linecap="round" opacity=".92"/>`;
    return svg(s, 'Town sign');
  });
  const TW = (sh, bg, fg, bd, L, o = {}) => ({ t: 'sd-town', sh, bg, fg, bd, bw: o.bw, L, sil: o.sil, silc: o.silc, x: o.x, tab: o.tab, tb: o.tb, bb: o.bb, spd: o.spd, rw: o.rw, h: o.h, sb: o.sb });
  const townItems = [
    I('bw', TW('round', GN, WH, WH, [['Artesia', 34]], { bw: 3 }), 'Botswana: green boards with a white frame.'),
    I('bw', TW('rect', WH, BK, null, [['BOATLANAME', 28]]), 'Botswana: plain white boards also occur.', 2),
    I('gh', TW('rect', '#2b4f8a', WH, null, [['Nobekaw', 32]]), 'Ghana: blue boards with white text.', 2),
    I('ke', TW('rect', WH, BK, BL, [['Chakaleri', 34]], { bw: 5 }), 'Kenya: white boards with a blue edge.', 2),
    I('ls', TW('rect', GN, WH, null, [['Mazenod', 32]]), 'Lesotho: green boards.', 2),
    I('na', TW('rect', WH, BK, BK, [['WALVIS BAY DISTRICT', 18]], { bw: 2 }), 'Namibia: white boards with black capitals.', 2),
    I('ng', TW('rect', GN, WH, null, [['UGBEMA', 38]]), 'Nigeria: green boards with big white letters.', 2),
    I('sn', TW('rect', WH, BK, RD, [['KEUR MADABEL', 24]], { bw: 5 }), 'Senegal: French-style white boards with a red edge.'),
    I('tn', TW('rect', WH, BK, RD, [['قصور الساف', 24], ['KSOUR ESSAF', 22]], { bw: 5 }), 'Tunisia: white with a red edge, Arabic above French.'),
    I('tn', TW('rect', WH, BK, RD, [['منزل الحياة', 24], ['MENZEL HAYET', 22]], { bw: 5, x: 1 }), 'Tunisia: leaving a town, the same board with a red slash.', 2),
    I('ug', TW('rect', '#a9c9a0', BK, null, [['Mbalala', 34]]), 'Uganda: pale green boards.', 3),
    I('jp', TW('rect', BL, WH, WH, [['沙 留', 34], ['Saruru', 18]], { bw: 2 }), 'Japan: blue boards with kanji and romaji.', 2),
    I('kz', TW('rect', WH, BK, BK, [['ЖЫМПИТЫ', 26], ['ZHIMPITY', 26]], { bw: 3 }), 'Kazakhstan: white with a black edge, Cyrillic and Latin.'),
    I('kz', TW('rect', WH, BK, BK, [['ЖЫМПИТЫ', 26], ['ZHIMPITY', 26]], { bw: 3, x: 1 }), 'Kazakhstan: exit board with a red slash.', 2),
    I('kg', TW('rect', '#6c84a6', WH, null, [['IVANOVKA', 26], ['ИВАНОВКА', 26]]), 'Kyrgyzstan: blue-grey boards in Latin and Cyrillic.', 2),
    I('my', TW('rect', BK, WH, null, [['PARIT BUNTAR', 28]]), 'Malaysia: dark boards with white capitals.', 3),
    I('mn', TW('rect', BL, WH, WH, [['ЖАРГАЛАНТ СУМ', 22], ['JARGALANT SUM', 20]], { bw: 3 }), 'Mongolia: blue boards, Cyrillic above Latin, "сум" (district).'),
    I('mn', TW('rect', BL, WH, WH, [['БАТНОРОВ', 30]], { bw: 3, x: 1 }), 'Mongolia: the exit board gets a red slash.', 2),
    I('ru', TW('rect', WH, BK, BK, [['ЛИПЕЦК', 34]], { bw: 3 }), 'Russia: white with a black edge on entry.'),
    I('ru', TW('rect', WH, BK, BK, [['ЛИПЕЦК', 34]], { bw: 3, x: 1 }), 'Russia: exit board with a red slash.', 2),
    I('ru', TW('rect', BL, WH, WH, [['ОРЛОВО', 34]], { bw: 3 }), 'Russia: a blue board means the speed limit does not change.'),
    I('ru', TW('rect', WH, BK, BK, [], { sil: 'city', bw: 3 }), 'Russia: a white board with only a black skyline.', 2),
    I('kr', TW('rect', GN, WH, WH, [['나주시', 26], ['Naju', 20]], { bw: 2 }), 'South Korea: green boards in Korean and English.', 2),
    I('lk', TW('rect', TL, WH, null, [['මීගමුව', 20], ['நீர்கொழும்பு', 18], ['NEGOMBO', 22]]), 'Sri Lanka: teal boards in Sinhala, Tamil and English.'),
    I('tw', TW('rect', GN, WH, WH, [['台 南', 34], ['Tainan', 18]], { bw: 2 }), 'Taiwan: green boards with Chinese and English.', 2),
    I('th', TW('rect', WH, BK, BK, [['บ.วังตะกู', 28], ['BAN WANG TAKU', 15]], { bw: 2 }), 'Thailand: white boards, "บ." for ban (village).', 2),
    I('ae', TW('rect', BL, WH, null, [['الجير', 28], ['Al Jeer', 26]]), 'UAE: blue boards in Arabic and English.', 2),
    I('al', TW('rect', WH, BK, BK, [['NDROQ', 40]], { bw: 4 }), 'Albania: white with a black edge.'),
    I('al', TW('rect', BL, WH, null, [['MOGLICE', 32]]), 'Albania: blue boards also occur.', 2),
    I('ad', TW('rect', WH, BK, RD, [['ANDORRA LA VELLA', 22]], { bw: 2 }), 'Andorra: white boards with a thin red edge.', 2),
    I('at', TW('rect', WH, BK, BL, [['Bregenz', 38]], { bw: 6 }), 'Austria: white with a blue edge, black mixed-case name.'),
    I('at', TW('rect', WH, BK, BL, [['Bregenz', 38]], { bw: 6, x: 1 }), 'Austria: exit board with a red slash.', 2),
    I('be', TW('rect', WH, BK, BK, [['De Mokker', 22], ['Koekelare', 16]], { bw: 3 }), 'Belgium: white with a black edge; the municipality in smaller letters.'),
    I('be', TW('rect', WH, BK, BK, [['Gemeente', 18]], { sil: 'city', bw: 3 }), 'Belgium: "Gemeente" (municipality) board with a skyline.', 2),
    I('be', TW('tall', WH, BK, BK, [['Gemeente', 15]], { sil: 'church', bw: 3, h: 120 }), 'Belgium: tall version with a church.', 3),
    I('be', TW('rect', YL, BK, RD, [['Kuringen', 24], ['Hasselt', 16]], { bw: 4 }), 'Belgium (Flanders): yellow boards with a red edge for parts of a town.', 3),
    I('bg', TW('rect', WH, BK, BK, [['София', 30], ['Sofia', 26]], { bw: 3 }), 'Bulgaria: white, Cyrillic above Latin.'),
    I('hr', TW('rect', YL, BK, BK, [['Garica', 36]], { bw: 3 }), 'Croatia: yellow with a black edge.'),
    I('cz', TW('rect', WH, BK, BK, [['PLZEŇ', 36]], { bw: 4 }), 'Czechia: white with a black edge, capital letters.'),
    I('dk', TW('rect', WH, BK, BK, [['Lyngby', 32]], { sil: 'city', bw: 3 }), 'Denmark: white boards with a black skyline above the name.'),
    I('dk', TW('round', BL, WH, WH, [['Havdrup', 32]], { bw: 2 }), 'Denmark: blue boards for places where the town speed limit does not apply.', 2),
    I('ee', TW('rect', BL, WH, null, [['LEISI', 36]]), 'Estonia: blue boards.'),
    I('ee', TW('tall', WH, BK, BK, [['JÜRI', 18]], { sil: 'church', bw: 3, h: 120 }), 'Estonia: tall white boards with a church silhouette.', 2),
    I('fo', TW('rect', YL, BK, BK, [['Søldarfjørður', 18]], { sil: 'city', bw: 3 }), 'Faroe Islands: yellow boards with a skyline and the name.'),
    I('fi', TW('rect', YL, BK, BK, [], { sil: 'church', bw: 4 }), 'Finland: yellow boards with only a skyline.'),
    I('fi', TW('rect', BL, WH, null, [['PUNKAHARJU', 28]]), 'Finland: blue boards with the place name.', 2),
    I('fr', TW('rect', WH, BK, RD, [['ST VINCENT', 22], ['DE TYROSSE', 22]], { bw: 5, tab: ['D 112', YL, BK] }), 'France: white with a red edge, often with a yellow road number on top.'),
    I('fr', TW('rect', WH, BK, RD, [['ST VINCENT', 22], ['DE TYROSSE', 22]], { bw: 5, x: 1, tab: ['D 112', YL, BK] }), 'France: the exit board adds a red slash.', 2),
    I('ge', TW('rect', WH, BK, BK, [['შავგელე', 26], ['SHAVGELE', 22]], { bw: 2 }), 'Georgia: white boards in Georgian script and Latin.'),
    I('de', TW('rect', YL, BK, BK, [['Wilster', 34], ['Kreis Steinburg', 14]], { bw: 4 }), 'Germany: yellow with a black edge and the district below.'),
    I('de', TW('rect', YL, BK, BK, [['Wilster', 34], ['Kreis Steinburg', 14]], { bw: 4, x: 1 }), 'Germany: exit board with a red slash.', 2),
    I('de', TW('rect', GN, YL, null, [['Weiler', 32]]), 'Germany: green boards for hamlets with no speed limit change.', 3),
    I('gr', TW('rect', WH, BK, null, [['Θεσσαλονίκη', 24], ['Thessaloniki', 22]], { tb: BL, bb: BL }), 'Greece: white boards with blue bands at the top and bottom.'),
    I('hu', TW('rect', WH, BK, BK, [['Cserpatak', 32]], { bw: 3 }), 'Hungary: white with a black edge.'),
    I('hu', TW('rect', DG, WH, null, [['Csomád', 32]]), 'Hungary: green boards.', 2),
    I('is', TW('rect', YL, BK, BK, [['Mosfellsbær', 20]], { sil: 'church', bw: 3 }), 'Iceland: yellow boards with a skyline.'),
    I('ie', TW('round', WH, BK, null, [['Fiodh Ard', 24, null, 's', true], ['FETHARD', 28]]), 'Ireland: Irish in italics above English.'),
    I('ie', TW('round', GN, WH, null, [['Dún na nGall', 20, null, 's', true], ['DONEGAL', 26]]), 'Ireland: green bilingual boards.', 2),
    I('ie', TW('rect', WH, BK, null, [['Mallow', 22]], { spd: ['50'], rw: 1 }), 'Ireland: speed limit with the town name over red-white stripes.', 2),
    I('it', TW('rect', WH, BK, BK, [['TARANTO', 34]], { bw: 3 }), 'Italy: white with a black edge (local roads); brown, blue or green in some areas.'),
    I('lv', TW('rect', WH, BK, BK, [['DAUGAVPILS', 28]], { bw: 3 }), 'Latvia: white with a black edge.'),
    I('lv', TW('rect', BL, WH, null, [['VĒRENE', 34]]), 'Latvia: blue boards; ē is Latvian.', 2),
    I('lt', TW('rect', WH, BK, BK, [['KURŠĖNAI', 30]], { bw: 3 }), 'Lithuania: white with a black edge; ė and š.'),
    I('lu', TW('rect', YL, BK, BK, [['HESPERANGE', 24], ['Hesper', 18, null, 's', true]], { bw: 2 }), 'Luxembourg: yellow boards with the Luxembourgish name in italics.'),
    I('lu', TW('rect', BL, WH, null, [['Brisenhaff', 30, null, 's', true]]), 'Luxembourg: blue boards for hamlets.', 2),
    I('lu', TW('rect', WH, GN, GN, [['Echternach', 22]], { sil: 'city', silc: GN, bw: 2 }), 'Luxembourg: white boards with a green skyline.', 2),
    I('mc', TW('rect', WH, BK, RD, [['PRINCIPAUTÉ DE MONACO', 12], ['MONACO', 26], ['MÚNEGU', 14]], { bw: 4 }), 'Monaco: white with a red edge, also in Monégasque.', 2),
    I('me', TW('round', YL, BK, BK, [['Šavnik', 34]], { bw: 3 }), 'Montenegro: yellow boards.'),
    I('me', TW('rect', BL, WH, null, [['Bioče', 34]]), 'Montenegro: blue boards too.', 2),
    I('nl', TW('rect', BL, WH, WH, [['Helmond', 36]], { bw: 4 }), 'Netherlands: blue with a white edge.'),
    I('mk', TW('rect', YL, BK, BK, [['Метовница', 26], ['Metovnica', 22]], { bw: 3 }), 'North Macedonia: yellow boards, Cyrillic and Latin.'),
    I('no', TW('rect', BL, WH, null, [['Kongsberg', 34]]), 'Norway: blue boards; the town speed limit is shown separately.', 2),
    I('pl', TW('rect', GN, WH, WH, [['Piastów', 36]], { bw: 3 }), 'Poland: green with a white edge.'),
    I('pl', TW('rect', WH, BK, BK, [], { sil: 'church', bw: 3 }), 'Poland: white boards with just a skyline.', 2),
    I('pt', TW('rect', WH, BK, BK, [['Cartaxo', 36]], { bw: 2 }), 'Portugal: white with a thin black edge.'),
    I('ro', TW('rect', WH, BK, BK, [['Vălenii de Munte', 22]], { sil: 'city', silc: BK, spd: ['50'], sb: YL, bw: 2 }), 'Romania: white boards; a yellow panel above with skyline and speed limit.'),
    I('ro', TW('rect', WH, BK, BK, [['Reghin', 36]], { bw: 2 }), 'Romania: white with a black edge; ă, î, ș, ț.'),
    I('sm', TW('rect', '#8a9db1', WH, null, [['MULAZZANO', 26], ['(Castello di Serravalle)', 10]]), 'San Marino: grey-blue boards naming the castello.', 3),
    I('rs', TW('rect', YL, BK, BK, [['Београд', 28], ['Beograd', 26]], { bw: 3 }), 'Serbia: yellow boards, Cyrillic above Latin.'),
    I('sk', TW('rect', WH, BK, BK, [['Michalec', 34]], { bw: 4 }), 'Slovakia: white with a black edge, mixed-case.'),
    I('si', TW('rect', YL, BK, BK, [['Šmarje', 26], ['pri Jelšah', 20]], { bw: 4 }), 'Slovenia: yellow with a black edge.'),
    I('si', TW('rect', YL, BK, null, [['Kapla', 38]]), 'Slovenia: yellow boards without an edge for smaller places.', 2),
    I('es', TW('rect', WH, BK, RD, [['ARAÑUEL', 34]], { bw: 5 }), 'Spain: white with a red edge, capital letters.'),
    I('es', TW('rect', GN, WH, null, [['COMUNIDAD DE', 14], ['ARAGÓN', 22], ['PROVINCIA DE HUESCA', 11]]), 'Spain: green region and province boards.', 3),
    I('se', TW('rect', WH, BK, BK, [['UPPLANDS VÄSBY', 18]], { sil: 'city', silc: '#666', bw: 3 }), 'Sweden: white boards with a grey skyline.'),
    I('se', TW('rect', BL, WH, null, [['NYKÖPING', 30]]), 'Sweden: blue boards with white capitals.', 2),
    I('ch', TW('rect', BL, WH, null, [['Biel', 24], ['Bienne', 24], ['BE', 14]]), 'Switzerland: blue boards with the canton code below, sometimes bilingual.'),
    I('ch', TW('rect', WH, BK, BK, [['Maur', 38]], { bw: 2 }), 'Switzerland: white boards on secondary roads.', 2),
    I('tr', TW('rect', BL, WH, WH, [['ÖMERANLI', 30]], { bw: 3 }), 'Turkey: blue with a white edge.'),
    I('ua', TW('rect', WH, BK, BK, [['ОДЕСА', 38]], { bw: 3 }), 'Ukraine: white with a black edge; Ukrainian spelling (Одеса, not Одесса).'),
    I('ua', TW('rect', BL, WH, null, [['РУДНЯ', 38]]), 'Ukraine: blue boards.', 2),
    I('gt', TW('rect', WH, BK, null, [['POBLADO PROXIMO', 22]]), 'Guatemala: "Poblado próximo" (village ahead) boards.', 3),
    I('mx', TW('rect', GN, WH, WH, [['MEXPAN', 34]], { bw: 2 }), 'Mexico: green boards with a white edge.', 2),
    I('pm', TW('rect', WH, BK, RD, [['DREUX', 34]], { bw: 5 }), 'Saint Pierre and Miquelon: French-style boards.', 2),
    I('au', TW('rect', BL, WH, null, [['Welcome to', 14], ['BANANA', 28]], { spd: ['60'] }), 'Australia: a speed limit sign standing on top of the town name.', 2),
    I('nz', TW('rect', BL, WH, null, [['Arapuni', 34]]), 'New Zealand: blue boards with mixed-case names, many Māori.'),
    I('nz', TW('rect', GN, WH, null, [['Haruru', 34]]), 'New Zealand: green boards too.', 2),
    I('nz', TW('rect', BL, WH, null, [['Tuakau', 26]], { spd: ['70'] }), 'New Zealand: speed limit on top of the town name.', 2),
    I('ar', TW('rect', GN, WH, WH, [['LA ESPERANZA', 26]], { bw: 2 }), 'Argentina: green boards; also "ZONA URBANA".'),
    I('bo', TW('rect', GN, WH, WH, [['VALLEGRANDE', 26]], { bw: 2 }), 'Bolivia: green boards.', 2),
    I('cl', TW('rect', GN, WH, WH, [['QUISTAGAMA', 28]], { bw: 3 }), 'Chile: green boards with a white edge.', 2),
    I('co', TW('tall', GN, WH, WH, [['Bienvenidos', 14], ['a', 12], ['El Carmen', 18], ['de Bolívar', 18]], { bw: 2, h: 112 }), 'Colombia: "Bienvenidos a" (welcome to) boards.', 2),
    I('ec', TW('rect', GN, WH, WH, [['QUININDE', 30]], { bw: 2 }), 'Ecuador: green boards.', 2),
    I('pe', TW('rect', GN, WH, WH, [['CARAL', 38]], { bw: 2 }), 'Peru: green boards.', 2),
    I('uy', TW('rect', BL, WH, WH, [['Lascano', 34]], { bw: 2 }), 'Uruguay: blue boards with a white edge.', 2),
  ];
  FM_CLUE_SET({
    id: 'townsigns', name: 'Town signs', section: 'Signs', icon: '🏘️',
    desc: 'Town entry and exit boards: colour, edge, skyline and slash.',
    guessQ: 'Which country has this town sign?', spotQ: 'Which town sign is from {c}?',
    items: townItems,
  });

  // =====================================================================================
  // 3. Direction signs   a = { sh, pn:[[bg, fg, rows]], dg, chev, bd }   row = [arrow, text, dist, tag]
  // =====================================================================================
  A.add('sd-dir', a => {
    const P = a.pn || [], nRows = P.reduce((n, p) => n + Math.max(1, p[2].length), 0);
    const chevH = a.chev ? 22 : 0, W = 184, x0 = 8;
    const rowH = a.dg ? 0 : Math.min(30, (128 - chevH) / nRows);
    const H = a.dg ? 118 - chevH : rowH * nRows + 10;
    const y0 = Math.max(4, (146 - H - chevH) / 2), id = A.uid(), sh = a.sh || 'rect';
    const kind = sh === 'ptrR' ? 'arrowR' : sh === 'ptrL' ? 'arrowL' : 'round';
    const outer = shp(kind, x0, y0, W, H);
    let s = `<clipPath id="${id}"><path d="${outer}"/></clipPath>`;
    if (!a.chev && y0 + H < 140) s += postV(70, y0 + H - 2, 148, 6) + postV(130, y0 + H - 2, 148, 6);
    let body = '', y = y0;
    const pad = sh === 'ptrL' ? 20 : 0, padR = sh === 'ptrR' ? 20 : 0;
    if (a.dg) {
      const [bg, fg, rows] = P[0];
      body += `<rect x="${x0}" y="${f1(y0)}" width="${W}" height="${f1(H)}" fill="${cc(bg)}"/>`;
      const jx = 100, jy = y0 + H * 0.58, sw = 7, c = cc(fg);
      body += `<line x1="${jx}" y1="${f1(y0 + H - 6)}" x2="${jx}" y2="${f1(jy)}" stroke="${c}" stroke-width="${sw + 2}"/>`;
      const has = d => rows.some(r => r[0] === d);
      const yArm = a.dg === 'Y' ? -22 : 0;
      if (has('U')) body += `<line x1="${jx}" y1="${f1(jy)}" x2="${jx}" y2="${f1(y0 + 36)}" stroke="${c}" stroke-width="${sw}"/>` + arrow(jx, y0 + 32, 18, 'U', fg);
      if (has('L')) body += `<line x1="${jx}" y1="${f1(jy)}" x2="${jx - 42}" y2="${f1(jy + yArm)}" stroke="${c}" stroke-width="${sw}"/>` + arrow(jx - 44, jy + yArm, 18, a.dg === 'Y' ? 'UL' : 'L', fg);
      if (has('R')) body += `<line x1="${jx}" y1="${f1(jy)}" x2="${jx + 42}" y2="${f1(jy + yArm)}" stroke="${c}" stroke-width="${sw}"/>` + arrow(jx + 44, jy + yArm, 18, a.dg === 'Y' ? 'UR' : 'R', fg);
      if (a.dg === 'ra') body += `<circle cx="${jx}" cy="${f1(jy)}" r="11" fill="${cc(bg)}" stroke="${c}" stroke-width="5"/>`;
      rows.forEach(([d, t, tg]) => {
        if (d === 'U') { body += TX(jx, y0 + 13, t, 14, fg, 160); if (tg) body += tag(jx + 14, y0 + 34, tg)[0]; }
        if (d === 'L') { body += TX(x0 + 7, jy - 22, t, 13, fg, 62, { a: 'start' }); if (tg) body += tag(x0 + 7, jy + 18, tg)[0]; }
        if (d === 'R') { body += TX(x0 + W - 7, jy - 22, t, 13, fg, 62, { a: 'end' }); if (tg) { const w = tag(0, 0, tg)[1]; body += tag(x0 + W - 7 - w, jy + 18, tg)[0]; } }
      });
    } else {
      P.forEach(([bg, fg, rows], pi) => {
        const n = Math.max(1, rows.length), ph = rowH * n + (pi === 0 ? 5 : 0) + (pi === P.length - 1 ? 5 : 0);
        const py = y;
        body += `<rect x="${x0}" y="${f1(py)}" width="${W}" height="${f1(ph + 1)}" fill="${cc(bg)}"/>`;
        if (pi > 0) body += `<line x1="${x0}" y1="${f1(py)}" x2="${x0 + W}" y2="${f1(py)}" stroke="${cc(a.bd || 'W')}" stroke-width="1.5"/>`;
        let ry = py + (pi === 0 ? 5 : 0);
        rows.forEach(([ar, t, dist, tg]) => {
          const cy = ry + rowH / 2, fs = Math.min(19, rowH * 0.6);
          let lx = x0 + 8 + pad, rx = x0 + W - 8 - padR;
          if (ar && ar !== 'R' && ar !== 'UR') { body += arrow(lx + fs * 0.45, cy, fs * 1.05, ar, fg); lx += fs + 4; }
          if (ar === 'R' || ar === 'UR') { body += arrow(rx - fs * 0.45, cy, fs * 1.05, ar, fg); rx -= fs + 4; }
          if (dist) { body += TX(rx, cy, dist, fs * 0.9, fg, 50, { a: 'end' }); rx -= Math.min(50, tw(dist, fs * 0.9)) + 6; }
          if (tg) { const [g, w] = tag(lx, cy, tg, Math.min(12, fs * 0.75)); body += g; lx += w + 5; }
          if (!ar && !tg && !dist && rows.length === 1 && sh === 'rect') body += TX((lx + rx) / 2, cy, t, fs, fg, rx - lx);
          else body += TX(lx, cy, t, fs, fg, Math.max(20, rx - lx), { a: 'start' });
          ry += rowH;
        });
        y = py + ph;
      });
    }
    s += `<path d="${outer}" fill="#888"/><g clip-path="url(#${id})">${body}</g>`;
    s += `<path d="${shp(kind, x0 + 3, y0 + 3, W - 6, H - 6)}" fill="none" stroke="${cc(a.bd || P[0][1])}" stroke-width="1.8"/>`;
    if (a.chev) { const cy0 = y0 + H + 3, cid = A.uid(); let ch = ''; for (let i = 0; i < 10; i++) { const cx = x0 + 6 + i * 19; ch += a.chev === 'R' ? `<polygon points="${pts([[cx, cy0], [cx + 8, cy0], [cx + 16, cy0 + 9], [cx + 8, cy0 + 18], [cx, cy0 + 18], [cx + 8, cy0 + 9]])}" fill="${cc('R')}"/>` : `<polygon points="${pts([[cx + 16, cy0], [cx + 8, cy0], [cx, cy0 + 9], [cx + 8, cy0 + 18], [cx + 16, cy0 + 18], [cx + 8, cy0 + 9]])}" fill="${cc('R')}"/>`; } s += `<clipPath id="${cid}"><rect x="${x0}" y="${f1(cy0)}" width="${W}" height="18"/></clipPath><rect x="${x0}" y="${f1(cy0)}" width="${W}" height="18" fill="#fff" stroke="#0005" stroke-width=".8"/><g clip-path="url(#${cid})">${ch}</g>`; }
    return svg(s, 'Direction sign');
  });
  const D = (sh, pn, o = {}) => ({ t: 'sd-dir', sh, pn, dg: o.dg, chev: o.chev, bd: o.bd });
  const dirItems = [
    I('bw', D('rect', [[GN, WH, [['L', 'Molepolole', '', 'A12|Y|K'], ['L', 'Gaborone', '', 'A12|Y|K']]]], { chev: 'L' }), 'Botswana: green boards with yellow route numbers and a red-white chevron board underneath.'),
    I('ls', D('rect', [[WH, BK, [['U', 'Maseru'], ['L', 'Ha Nyenye'], ['R', 'Butha Buthe']]]], { chev: 'L' }), 'Lesotho: white boards with black text above chevrons; green ones too.'),
    I('sz', D('rect', [[BL, WH, [['', 'Ngwenya', '', 'MR3|W|K'], ['UR', 'Industrial Site', '1km']]]]), 'Eswatini: blue boards with "MR" route numbers in white boxes.', 2),
    I('gh', D('rect', [[BL, WH, [['U', 'Cape Coast'], ['L', 'Winneba'], ['R', 'Swedru']]]], { dg: 'ra' }), 'Ghana: blue or green diagram boards.', 2),
    I('ke', D('rect', [[GN, WH, [['UR', 'Marsabit', '277 km', 'A2|W|K'], ['UR', 'Moyale', '526 km']]]]), 'Kenya: green boards with route numbers like A2 and distances in km.'),
    I('ke', D('rect', [[WH, BK, [['L', 'KAPLONG', '', 'B7|GN|W'], ['L', 'NGORENGORE', '', 'B1|GN|W'], ['L', 'MAASAI MARA', '', 'B1|GN|W']]]]), 'Kenya: white boards with black capitals and green route tags.', 2),
    I('mg', D('ptrL', [[WH, BK, [['', 'PORT MORONDAVA']]]]), 'Madagascar: white pointer boards with black text.', 3),
    I('na', D('rect', [[GN, WH, [['R', 'Tsumeb', '', 'B1|Y|K'], ['L', 'Oshivelo', '', 'B1|Y|K']]]], { chev: 'R' }), 'Namibia: green boards with yellow B routes and chevron boards below.'),
    I('na', D('rect', [[BL, WH, [['U', 'D1474'], ['U', 'D1545'], ['UR', 'Brakwater North', '1 km']]]]), 'Namibia: blue boards for district (D) roads.', 2),
    I('ng', D('rect', [[GN, WH, [['U', 'ABUJA', '139 KM'], ['U', 'AUCHI', '133 KM'], ['U', 'BENIN', '268 KM']]]]), 'Nigeria: green boards with distances in KM.', 2),
    I('rw', D('rect', [[GN, WH, [['U', 'Kigali'], ['L', 'Airport'], ['R', 'Centre']]]], { dg: 'ra' }), 'Rwanda: green roundabout diagrams.', 2),
    I('sn', D('rect', [[BL, WH, [['U', 'DAKAR', 'centre']]]]), 'Senegal: blue boards, French place words.', 3),
    I('sn', D('rect', [[YL, BK, [['R', 'Déviation', '200 m']]]]), 'Senegal: yellow "Déviation" (diversion) boards.', 3),
    I('za', D('rect', [[GN, WH, [['U', 'Henley on Klip'], ['L', 'Uitvlug']]]]), 'South Africa: green boards with English and Afrikaans names.'),
    I('za', D('rect', [[BL, WH, [['UR', 'Settlers', '', 'R576|W|K'], ['UR', 'Codrington']]]]), 'South Africa: blue boards on R routes.', 2),
    I('za', D('rect', [[WH, BK, [['', 'STEENBERG ROAD']]], [GN, WH, [['UR', 'Noordhoek', '', 'M42|W|K'], ['L', 'Muizenberg', '', 'M42|W|K']]]], { chev: 'L' }), 'South Africa (Cape Town): a white road-name header on top of a green board.', 2),
    I('tn', D('ptrR', [[WH, BK, [['', 'تونس TUNIS']]]]), 'Tunisia: white pointers in Arabic and French.'),
    I('tn', D('rect', [[BL, WH, [['UR', 'EL JEM'], ['L', 'SOUSSE'], ['U', 'TUNIS']]]]), 'Tunisia: blue motorway boards.', 2),
    I('ug', D('rect', [[GN, WH, [['U', 'Kampala'], ['L', 'Entebbe']]]], { dg: 'T' }), 'Uganda: green diagram boards.', 2),
    I('bd', D('rect', [[GN, WH, [['UL', 'ঝিনাইদহ JHENAIDAH', '', 'N7|W|K'], ['L', 'সীমান্ত BORDER', '', 'N76|W|K']]]]), 'Bangladesh: green boards in Bengali and English, with N routes.'),
    I('bd', D('rect', [[WH, BK, [['U', 'মিরপুর MIRPUR'], ['L', 'সংসদ ভবন ASSEMBLY']]]]), 'Bangladesh: white boards with black text.', 2),
    I('bt', D('rect', [[MR, YL, [['U', 'THIMPHU'], ['L', 'PARO']]]]), 'Bhutan: maroon boards with yellow text.', 2),
    I('kh', D('rect', [[GN, WH, [['U', 'ភ្នំពេញ'], ['L', 'KEP'], ['R', 'TAKEO']]]], { dg: 'ra' }), 'Cambodia: green diagrams in Khmer and English.', 2),
    I('cx', D('ptrR', [[BR, WH, [['', 'National Park']]]]), 'Christmas Island: brown pointer boards.', 3),
    I('in', D('rect', [[GN, WH, [['U', 'ಮಂಗಳೂರು Mangalore', '51']]]]), 'India: green boards with a regional script (here Kannada) and English.'),
    I('id', D('rect', [[GN, WH, [['UL', 'Sanur', '', '4|BL|W'], ['U', 'Ngurah Rai', '', '4|BL|W'], ['R', 'Denpasar Kota']]]]), 'Indonesia: green boards with route numbers in small blue boxes.'),
    I('id', D('rect', [[BL, WH, [['U', 'Pondok Kelapa'], ['U', 'Bintara'], ['U', 'Tanjung Priok']]]]), 'Indonesia: blue boards in cities (Jakarta).', 2),
    I('il', D('rect', [[BL, WH, [['U', 'תל אביב تل أبيب Tel Aviv', '', '1|W|K']]]]), 'Israel: blue boards in Hebrew, Arabic and English.'),
    I('il', D('rect', [[GN, WH, [['R', "בית שאן Bet She'an", '', '71|RD|W']]]]), 'Israel: green boards with route numbers.', 2),
    I('il', D('ptrR', [[WH, BK, [['', 'באר שבע'], ['', "Be'er Sheva"]]]]), 'Israel: white pointer boards.', 2),
    I('jp', D('rect', [[BL, WH, [['U', '渋谷 Shibuya'], ['L', '池袋 Ikebukuro'], ['R', '新宿 Shinjuku']]]], { dg: 'X' }), 'Japan: blue diagram boards with kanji and romaji.'),
    I('jp', D('rect', [[GN, WH, [['U', '大垣 Ogaki'], ['L', '名古屋 Nagoya']]]], { dg: 'T' }), 'Japan: green boards on expressways.', 2),
    I('jo', D('rect', [[GN, WH, [['U', 'عمان Amman'], ['L', 'الزرقاء Zarqa']]]]), 'Jordan: green boards in Arabic and English.', 2),
    I('jo', D('rect', [[BL, WH, [['U', 'عمان Amman'], ['L', 'العقبة Aqaba']]]]), 'Jordan: blue boards too.', 2),
    I('kz', D('rect', [[BL, WH, [['U', 'ЖЕҢІС', '2'], ['U', 'ЖӘЙРЕМ', '18'], ['U', 'ҚАРАЖАЛ', '81']]]]), 'Kazakhstan: blue boards with Kazakh letters (Ң, Ә, Қ).'),
    I('kg', D('rect', [[BL, WH, [['U', 'ТОРУГАРТ TORUGART'], ['R', 'КАНТ KANT']]]]), 'Kyrgyzstan: blue boards in Cyrillic and Latin.', 2),
    I('la', D('rect', [[BL, WH, [['U', 'ວຽງຈັນ Vientiane'], ['L', 'ທ່າງອນ Thangon']]]]), 'Laos: blue boards in Lao and English.', 2),
    I('mo', D('ptrL', [[WH, BK, [['', '西灣 SAI VAN']]]]), 'Macao: white pointers in Chinese and Portuguese.', 2),
    I('my', D('rect', [[GN, WH, [['', 'EXIT 244'], ['L', 'Ayer Hitam'], ['R', 'Batu Pahat']]]]), 'Malaysia: green expressway boards with "EXIT" numbers.'),
    I('my', D('rect', [[BL, WH, [['U', 'Ipoh', '', 'FT1|YL|K'], ['L', 'Lumut'], ['R', 'Teluk Intan']]]]), 'Malaysia: blue boards with yellow federal route numbers.'),
    I('mn', D('rect', [[GN, WH, [['U', 'ЭРДЭНЭТ', '', '4|W|K'], ['L', 'ХОТОЛ', '', '11|BL|W']]]]), 'Mongolia: green boards in Cyrillic.', 2),
    I('np', D('rect', [[GN, WH, [['U', 'धरान DHARAN', '156 km']]]]), 'Nepal: green boards in Devanagari and English.', 2),
    I('ph', D('rect', [[GN, WH, [['U', 'Monumento'], ['L', 'Manila'], ['R', 'Pateros']]]]), 'Philippines: green boards with white text.'),
    I('ru', D('rect', [[BL, WH, [['U', 'ЕКАТЕРИНБУРГ'], ['R', 'ТЮМЕНЬ']]]], { dg: 'Y' }), 'Russia: blue diagrams on ordinary roads.'),
    I('ru', D('rect', [[GN, WH, [['U', 'МОСКВА', '', 'M2|RD|W'], ['U', 'MOSKVA', '', 'E105|GN|W']]]]), 'Russia: green boards on motorways.', 2),
    I('sg', D('rect', [[GN, WH, [['U', 'Jln Bahar'], ['L', 'Pioneer Rd North', '', 'Tuas|BL|W']]]]), 'Singapore: green boards with "Jln" and blue expressway boxes.', 2),
    I('kr', D('rect', [[GN, WH, [['U', '수지 Suji', '', '43|BL|W'], ['L', '용인 Yongin', '', '45|BL|W']]]]), 'South Korea: green boards in Korean and English with blue route shields.'),
    I('lk', D('rect', [[GN, WH, [['U', 'JAFFNA', '119 km'], ['L', 'VAVUNIYA', '24 km']]]]), 'Sri Lanka: green boards with three scripts.', 2),
    I('tw', D('rect', [[GN, WH, [['U', '宜蘭 Yilan', '', '7|W|K'], ['L', '礁溪 Jiaoxi']]]]), 'Taiwan: green boards with Chinese and pinyin.'),
    I('tw', D('rect', [[BR, WH, [['U', '太平山 Taipingshan']]]]), 'Taiwan: brown boards for scenic places.', 3),
    I('th', D('rect', [[BL, WH, [['U', 'นครสวรรค์ Nakhon Sawan'], ['R', 'อุทัยธานี Uthai Thani']]]]), 'Thailand: blue boards with Thai above English.'),
    I('th', D('rect', [[GN, WH, [['U', 'นครสวรรค์'], ['U', 'Nakhon Sawan']]]]), 'Thailand: green boards on highways.', 2),
    I('ae', D('rect', [[BL, WH, [['U', 'دبي Dubai'], ['R', 'الشارقة Sharjah']]]]), 'UAE: blue boards in Arabic and English.', 2),
    I('vn', D('rect', [[BL, WH, [['UL', 'ĐỨC HÒA', '', 'ĐT.830|YL|K'], ['UR', 'TP.HCM', '500 m']]]]), 'Vietnam: blue boards with yellow route numbers (ĐT, QL).'),
    I('vn', D('rect', [[GN, WH, [['U', 'TP.HCM', '', 'CT.01|YL|K'], ['R', 'TÂN SƠN NHẤT']]]]), 'Vietnam: green boards on expressways.', 2),
    I('al', D('rect', [[BL, WH, [['U', 'SHKODËR'], ['L', 'LEZHË']]]]), 'Albania: blue boards; ë is Albanian.'),
    I('al', D('rect', [[GN, WH, [['U', 'TIRANË'], ['R', 'MILOT']]]]), 'Albania: green boards on main roads.', 2),
    I('at', D('rect', [[BL, WH, [['U', 'St. Pölten', '', 'A22|W|BL'], ['U', 'Korneuburg']]]]), 'Austria: blue boards on motorways and main roads.'),
    I('at', D('ptrL', [[BL, WH, [['', 'Wald', '6 km'], ['', 'Pyhra', '2 km']]]]), 'Austria: blue pointer boards with distances.'),
    I('at', D('rect', [[GN, WH, [['U', 'Felbertauern', '68 km'], ['U', 'Großglockner', '65 km']]]]), 'Austria: green boards for alpine pass roads.', 3),
    I('at de', D('ptrR', [[YL, BK, [['', 'Umleitung']]]]), 'Austria and Germany: yellow "Umleitung" (diversion) pointers.', 2),
    I('be', D('rect', [[BL, WH, [['UL', 'Charleroi', '', 'N5|W|K'], ['L', 'Namur'], ['U', 'Bruxelles']]]]), 'Belgium: blue boards on main roads; place names in French or Dutch by region.'),
    I('be', D('ptrR', [[GN, WH, [['', 'Charleroi']]]]), 'Belgium: green pointers lead to motorways.', 2),
    I('be', D('ptrR', [[WH, BK, [['', 'Ring']]]]), 'Belgium: white pointers for local destinations.', 2),
    I('bg', D('rect', [[GN, WH, [['U', 'СОФИЯ'], ['U', 'SOFIA']]]]), 'Bulgaria: green motorway boards, Cyrillic above Latin.'),
    I('bg', D('rect', [[BL, WH, [['UR', 'ИСТАНБУЛ'], ['UR', 'ISTANBUL']]]]), 'Bulgaria: blue boards on main roads.', 2),
    I('hr', D('rect', [[BL, WH, [['U', 'Koprivnica'], ['U', 'Bjelovar', '', '28|W|K']]]]), 'Croatia: blue boards on state roads.'),
    I('hr', D('rect', [[YL, BK, [['U', 'Dubrava'], ['UR', 'Vrbovec istok']]]]), 'Croatia: yellow boards for local roads.'),
    I('hr', D('rect', [[GN, WH, [['U', 'Split'], ['U', 'Senj', '', 'A1|GN|W']]]]), 'Croatia: green boards on motorways.', 2),
    I('cy', D('rect', [[BL, WH, [['UL', 'ΠΙΣΣΟΥΡΙ Pissouri', '16 km'], ['UL', 'ΛΕΜΕΣΟΣ Lemesos', '50 km', 'B6|W|K']]]]), 'Cyprus: blue boards in Greek and English (they drive on the left).'),
    I('cy', D('rect', [[GN, WH, [['U', 'ΠΑΦΟΣ Pafos', '', 'A6|W|K']]]]), 'Cyprus: green boards on motorways.', 2),
    I('cz', D('rect', [[BL, WH, [['', 'KOLÍN', '20', '38|W|K'], ['', 'K. HORA', '8']]]]), 'Czechia: blue boards with white route numbers.'),
    I('cz', D('rect', [[GN, WH, [['U', 'PLZEŇ'], ['U', 'PRAHA']]]]), 'Czechia: green boards for motorways.', 2),
    I('cz', D('ptrR', [[WH, BK, [['', 'BRANÍK'], ['', 'BARRANDOV']]]]), 'Czechia: white pointers for local places.', 2),
    I('dk', D('rect', [[BL, WH, [['U', 'Odense SØ', '', '50|YL|K']]], [YL, BK, [['R', 'Byggeplads Nyt OUH']]]]), 'Denmark: blue boards with yellow route numbers.'),
    I('dk', D('ptrR', [[WH, RD, [['', 'Skanderborg', '6', '170|W|RD']]]]), 'Denmark: white pointers with red text for primary routes.'),
    I('dk', D('ptrR', [[GN, WH, [['', 'Aarhus', '12', 'E45|GN|W']]]]), 'Denmark: green pointers for motorways.', 2),
    I('ee', D('rect', [[BL, WH, [['UL', 'TALLINN', '67'], ['UR', 'HAAPSALU', '32']]]]), 'Estonia: blue boards with capital letters.'),
    I('ee', D('ptrL', [[WH, BK, [['', 'MUSTAMÄE'], ['', 'PÄRNU', '', 'E67|GN|W']]]]), 'Estonia: white pointers.', 2),
    I('fo', D('rect', [[YL, BK, [['U', 'Sørvágur'], ['L', 'Vestmanna']]]], { dg: 'ra' }), 'Faroe Islands: yellow diagram boards.'),
    I('fi', D('rect', [[GN, WH, [['U', 'HELSINKI', '', 'E18|GN|W'], ['U', 'TURKU', '', '1|RD|W']]]]), 'Finland: green boards on motorways, red route numbers.'),
    I('fi', D('rect', [[BL, WH, [['R', 'MIKKELI', '', '5|RD|W']]]]), 'Finland: blue boards on main roads.'),
    I('fi', D('rect', [[WH, BK, [['U', 'ESPOON KESKUS'], ['U', 'ESBO CENTRUM']]]]), 'Finland: white boards in Finnish and Swedish.', 2),
    I('fr', D('rect', [[BL, WH, [['U', 'Bordeaux'], ['L', 'La Réole'], ['R', 'Libourne']]]], { dg: 'ra' }), 'France: blue boards for motorway access.'),
    I('fr', D('ptrR', [[WH, BK, [['', "L'OIE"], ['', 'MONTAIGU']]]]), 'France: white pointers with black capitals.'),
    I('fr', D('ptrR', [[GN, WH, [['', 'BEAUVAIS', '52']]]]), 'France: green pointers for main routes.'),
    I('ge', D('rect', [[BL, WH, [['UR', 'ფოთი POTI'], ['UR', 'ბათუმი BATUMI']]]]), 'Georgia: blue boards in Georgian script and Latin.'),
    I('ge', D('rect', [[WH, BK, [['U', 'რუსთაველი RUSTAVELI'], ['R', 'ჭანტურია CHANTURIA']]]]), 'Georgia: white city boards.', 2),
    I('de', D('rect', [[YL, BK, [['U', 'Hannover', '145 km'], ['U', 'Düsseldorf', '123 km'], ['L', 'Recklinghausen', '36 km']]]]), 'Germany: yellow boards on ordinary roads.'),
    I('de', D('rect', [[BL, WH, [['U', 'Montabaur'], ['R', 'Wallmerod']]]], { dg: 'T' }), 'Germany: blue boards on Autobahns.'),
    I('gi', D('rect', [[WH, BK, [['U', 'East Side'], ['U', 'Airport'], ['U', 'Spain']]]]), 'Gibraltar: British-style white boards.', 2),
    I('gr', D('rect', [[BL, WH, [['UR', 'Καλαμάκι'], ['UR', 'Kalamaki', '3']]]]), 'Greece: blue boards, Greek with English below.'),
    I('gr', D('rect', [[GN, WH, [['U', 'Θεσσαλονίκη'], ['U', 'Thessaloniki']]]]), 'Greece: green boards on motorways.'),
    I('hu', D('rect', [[GN, WH, [['L', 'Lajosmizse'], ['R', 'Kunszentmiklós']]]]), 'Hungary: green boards on main roads; long names with sz and ő.'),
    I('hu', D('rect', [[BL, WH, [['U', 'Debrecen', '', 'M3|BL|W'], ['L', 'Hajdúszoboszló']]]]), 'Hungary: blue boards on motorways.', 2),
    I('is', D('rect', [[YL, BK, [['U', 'Reykjavík', '', '1|W|K'], ['R', 'Selfoss', '', '35|W|K'], ['R', 'Þingvellir', '', '36|W|K']]]]), 'Iceland: yellow boards with route numbers in white boxes; þ and ð.'),
    I('ie', D('rect', [[GN, WH, [['U', 'Inis', '', 'N85|GN|YL'], ['U', 'ENNIS']]]]), 'Ireland: green boards on national roads, Irish in italics above English.'),
    I('ie', D('rect', [[BL, WH, [['UR', 'Mainistir Fhear Maí'], ['UR', 'FERMOY', '', 'R639|W|K']]]]), 'Ireland: blue boards on motorways.', 2),
    I('im', D('ptrR', [[WH, BK, [['', 'Ramsey', '', 'A9|W|K']]]]), 'Isle of Man: British-style white pointers.', 2),
    I('it', D('rect', [[GN, WH, [['U', 'NAPOLI', '', 'A1|GN|W'], ['R', 'BARI', '', 'A14|GN|W']]]]), 'Italy: green boards for motorways (autostrada).'),
    I('it', D('rect', [[BL, WH, [['U', 'GORIZIA'], ['L', 'UDINE'], ['R', 'MONFALCONE']]]], { dg: 'X' }), 'Italy: blue boards on other roads.'),
    I('je', D('rect', [[WH, BK, [['U', 'Bouley Bay', '', 'A8|GN|W'], ['R', 'Rozel'], ['L', 'Durrell', '', 'B31|W|K']]]]), 'Jersey: British-style boards with A and B routes.', 2),
    I('lv', D('ptrR', [[BL, WH, [['', 'JAUNJELGAVA', '8']]]]), 'Latvia: blue pointers with capitals.', 2),
    I('li', D('ptrR', [[BL, WH, [['', 'Vaduz'], ['', 'Bendern']]]]), 'Liechtenstein: blue Swiss-style pointers.', 2),
    I('lt', D('ptrL', [[BL, WH, [['', 'BALTOJI VOKĖ', '12'], ['', 'VILNIUS', '34']]]]), 'Lithuania: blue pointers with capitals.', 2),
    I('lu', D('ptrR', [[YL, BK, [['', 'HUPPERDANGE', '2'], ['', 'CLERVAUX', '8']]]]), 'Luxembourg: yellow pointers.'),
    I('lu', D('rect', [[BL, WH, [['U', 'LUXEMBOURG', '', 'A13|BL|W'], ['U', 'SAARBRÜCKEN']]]]), 'Luxembourg: blue motorway boards.', 2),
    I('mt', D('rect', [[BL, WH, [['U', 'Għawdex', '30 km'], ['U', 'Valletta', '4 km']]]]), 'Malta: blue boards; ħ and ġ.', 2),
    I('me', D('rect', [[BL, WH, [['L', 'Trebinje'], ['R', 'Nikšić']]]]), 'Montenegro: blue boards.'),
    I('me', D('ptrR', [[YL, BK, [['', 'Podgorica'], ['', 'Cetinje']]]]), 'Montenegro: yellow pointers.', 2),
    I('nl', D('rect', [[BL, WH, [['U', 'Arnhem', '', 'A12|RD|W'], ['L', 'Driebergen', '', 'N225|YL|K']]]]), 'Netherlands: blue boards with red A and yellow N route boxes.'),
    I('nl', D('ptrR', [[WH, RD, [['', 'Delft-Centrum', '4'], ['', 'Schiedam', '10']]]]), 'Netherlands: white pointers with red text.', 2),
    I('mk', D('rect', [[YL, BK, [['U', 'Берово Berovo', '47'], ['U', 'Виница Vinica', '5']]]]), 'North Macedonia: yellow boards, Cyrillic and Latin.'),
    I('mk', D('rect', [[BL, WH, [['UL', 'Скопје Skopje'], ['U', 'Кочани Kočani']]]]), 'North Macedonia: blue boards too.', 2),
    I('no', D('rect', [[YL, BK, [['U', 'Sørkedalen'], ['L', 'Haslum', '', '168|W|K'], ['R', 'Sentrum', '', '168|W|K']]]]), 'Norway: yellow boards on local roads.'),
    I('no', D('rect', [[BL, WH, [['U', 'Nannestad', '', '120|W|K'], ['U', 'Lillestrøm', '500 m']]]]), 'Norway: blue boards on main roads.'),
    I('pl', D('rect', [[BL, WH, [['UL', 'Wrocław', '', 'A4|RD|W'], ['UR', 'Strzelce Op.']]]]), 'Poland: blue boards on motorways; red route numbers.'),
    I('pl', D('rect', [[GN, WH, [['U', 'Poznań', '', '5|RD|W'], ['L', 'Legnica', '', '12|RD|W']]]]), 'Poland: green boards on main roads.'),
    I('pt', D('rect', [[BL, WH, [['U', 'Setúbal', '8', 'A2|BL|W'], ['U', 'Faro', '257']]]]), 'Portugal: blue boards on motorways.'),
    I('pt', D('rect', [[GN, WH, [['U', 'Évora', '', 'IP2|RD|W'], ['L', 'Estremoz']]]]), 'Portugal: green boards on main routes (IP, IC).', 2),
    I('ro', D('rect', [[GN, WH, [['U', 'Nădlac'], ['U', 'Timișoara']]]]), 'Romania: green motorway boards.'),
    I('ro', D('rect', [[BL, WH, [['UL', 'București', '172'], ['UL', 'Rm. Sărat', '32']]]]), 'Romania: blue boards on national roads.'),
    I('sm', D('rect', [[WH, BK, [['', 'autostrada'], ['U', 'RIMINI - FALCIANO']]]]), 'San Marino: Italian-style white boards.', 3),
    I('rs', D('rect', [[GN, WH, [['U', 'Нови Сад Novi Sad'], ['U', 'Ср. Митровица']]]]), 'Serbia: green motorway boards in Cyrillic and Latin.'),
    I('rs', D('rect', [[WH, BK, [['U', 'Н. Београд'], ['U', 'N. Beograd']]]]), 'Serbia: white city boards.', 2),
    I('sk', D('rect', [[BL, WH, [['UL', 'ŽILINA'], ['UR', 'POPRAD']]]]), 'Slovakia: blue boards with capitals.'),
    I('sk', D('rect', [[GN, WH, [['U', 'GYŐR'], ['U', 'WIEN']]]]), 'Slovakia: green motorway boards.', 2),
    I('si', D('ptrR', [[BL, WH, [['', 'Ljubljana'], ['', 'Trst/Trieste']]]]), 'Slovenia: blue pointers.'),
    I('si', D('rect', [[YL, BK, [['U', 'Sežana'], ['R', 'Lipica']]]]), 'Slovenia: yellow boards for local roads.', 2),
    I('es', D('rect', [[BL, WH, [['UL', 'A Coruña', '', 'A-6|BL|W'], ['UR', 'Las Rozas']]]]), 'Spain: blue boards on motorways; route numbers with a dash.'),
    I('es', D('rect', [[WH, BK, [['U', 'A Coruña', 'A-6|BL|W'], ['L', 'GUADARRAMA']]]], { dg: 'ra' }), 'Spain: white boards on conventional roads.'),
    I('sj', D('ptrR', [[BR, WH, [['', 'Nordpolen', '1308 km']]]]), 'Svalbard: wooden posts with many fingerboards and huge distances.', 3),
    I('se', D('rect', [[BL, WH, [['U', 'FALUN', '', '60|BL|W'], ['R', 'LINDESBERG']]]]), 'Sweden: blue boards on main roads.'),
    I('se', D('ptrR', [[GN, WH, [['', 'GÖTEBORG']]]]), 'Sweden: green pointers to motorways.', 2),
    I('se', D('ptrR', [[WH, BK, [['', 'NORRMALM']]]]), 'Sweden: white pointers for local places.', 2),
    I('ch', D('rect', [[BL, WH, [['UR', 'St. Moritz'], ['UR', 'Julierpass', '3']]]]), 'Switzerland: blue boards on main roads.'),
    I('ch', D('rect', [[GN, WH, [['U', 'Zürich'], ['U', 'Basel']]]]), 'Switzerland: green boards on motorways.'),
    I('ch', D('rect', [[WH, BK, [['L', 'Beatenberg'], ['R', 'Habkern']]]], { dg: 'Y' }), 'Switzerland: white boards on secondary roads.', 2),
    I('tr', D('rect', [[BL, WH, [['UL', 'Kastamonu'], ['UL', 'Samsun'], ['UL', 'Ankara']]]]), 'Turkey: blue boards.'),
    I('tr', D('ptrR', [[WH, BK, [['', 'Yunuseli'], ['', 'Acemler']]]]), 'Turkey: white pointer stacks for villages.', 2),
    I('ua', D('rect', [[BL, WH, [['U', 'ХАРКІВ'], ['U', 'KHARKIV']]]]), 'Ukraine: blue boards, Ukrainian above Latin.'),
    I('ua', D('rect', [[WH, BK, [['L', 'ЦЕНТР'], ['R', 'ПОДІЛ']]]], { dg: 'X' }), 'Ukraine: white city boards.', 2),
    I('gb', D('rect', [[GN, WH, [['UL', 'Exeter', '', 'A303|GN|YL'], ['UR', 'London', '', 'A303|GN|YL']]]]), 'UK: green boards with yellow route numbers on primary roads.'),
    I('gb', D('ptrR', [[WH, BK, [['', 'Stapleford', '2', 'B3083|W|K']]]]), 'UK: white boards on local roads; miles, not km.'),
    I('gb', D('rect', [[BL, WH, [['U', 'The NORTH'], ['U', 'Leeds'], ['U', 'Sheffield']]]]), 'UK: blue boards on motorways.', 2),
    I('ca', D('rect', [[GN, WH, [['U', 'Vancouver'], ['UR', 'Hope', '', '1|W|K']]], [YL, BK, [['', 'EXIT ONLY']]]]), 'Canada: green boards like the USA but in km.'),
    I('ca', D('rect', [[GN, WH, [['UR', 'Québec', '', '440|BL|W'], ['UR', 'CENTRE-VILLE']]]]), 'Canada (Quebec): French-only boards.'),
    I('cr', D('rect', [[GN, WH, [['U', 'ALAJUELA'], ['U', 'HATILLO']]]]), 'Costa Rica: green boards.', 2),
    I('cr', D('rect', [[WH, BK, [['U', 'ALAJUELA'], ['R', 'AEROPUERTO'], ['L', 'SAN JOSE']]]]), 'Costa Rica: white boards in towns.', 2),
    I('cw', D('rect', [[BL, WH, [['U', 'Otrobanda'], ['U', 'Punda'], ['L', 'Willemstad']]]]), 'Curaçao: blue boards with Dutch and Papiamentu names.', 2),
    I('do', D('rect', [[GN, WH, [['U', 'SANTO DOMINGO', '', '1|W|K'], ['UL', 'LA VEGA']]]]), 'Dominican Republic: green boards with route shields.', 2),
    I('gt', D('rect', [[GN, WH, [['U', 'ESCUINTLA', '', 'CA-9|W|K'], ['UR', 'SIQUINALA']]]]), 'Guatemala: green boards with "CA" route shields.'),
    I('gt', D('rect', [[BL, WH, [['R', 'FRONTERA EL SALVADOR'], ['R', 'CIUDAD DE GUATEMALA']]]]), 'Guatemala: blue boards too.', 2),
    I('mx', D('rect', [[GN, WH, [['U', 'COATZACOALCOS', '', '145|W|K'], ['U', 'VERACRUZ', '', '150D|W|K']]]]), 'Mexico: green boards with white route shields; "D" for toll roads.'),
    I('pa', D('rect', [[BL, WH, [['U', 'ALTOS DEL MARIA'], ['U', 'MATA AHOGADO']]]]), 'Panama: blue boards.', 2),
    I('pr', D('rect', [[GN, WH, [['U', 'Cataño', '', '5|W|K'], ['UR', 'Arecibo', '', 'ESTE|W|K']]]]), 'Puerto Rico: US-style green boards in Spanish.', 2),
    I('us', D('rect', [[GN, WH, [['U', 'Annapolis', '', '50|W|K'], ['UR', 'Mitchellville', '', '197|W|K']]], [YL, BK, [['', 'EXIT ONLY']]]]), 'USA: green boards with route shields; yellow EXIT ONLY panels; distances in miles.'),
    I('vi', D('rect', [[GN, WH, [['U', 'ROUTE 104 SOUTH'], ['U', 'SOUTHSIDE ROAD']]]]), 'US Virgin Islands: US-style green boards (they drive on the left).', 2),
    I('au', D('rect', [[GN, WH, [['U', 'Ceduna', '', 'A1|GN|YL'], ['L', 'Thevenard']]]]), 'Australia: green boards with alphanumeric route numbers.'),
    I('nz', D('rect', [[GN, WH, [['U', 'Invercargill', '', '6|RD|W'], ['L', 'Milford Sound', '', '94|RD|W']]]]), 'New Zealand: green boards with red state highway shields.'),
    I('gu', D('rect', [[GN, WH, [['U', 'Hagåtña', '', '1|W|K'], ['L', 'Tamuning']]]]), 'Guam: US-style green boards.', 2),
    I('mp', D('rect', [[GN, WH, [['U', 'Garapan'], ['R', 'Susupe']]]]), 'Northern Mariana Islands: US-style green boards.', 3),
    I('ar', D('rect', [[GN, WH, [['U', 'MAGDALENA', '3'], ['U', 'ATALAYA', '7'], ['U', 'PUNTA INDIO', '42']]]]), 'Argentina: green boards with distances.'),
    I('bo', D('rect', [[GN, WH, [['L', 'TRINIDAD'], ['R', 'SANTA CRUZ']]]]), 'Bolivia: green boards.', 2),
    I('br', D('rect', [[GN, WH, [['UL', 'Caçapava'], ['U', 'S. J. Campos'], ['UR', 'São Paulo']]]]), 'Brazil: green boards; ç and ã.'),
    I('cl', D('rect', [[BL, WH, [['U', 'Copiapó'], ['L', 'La Bandera']]]], { dg: 'T' }), 'Chile: blue boards on some roads.', 2),
    I('cl', D('rect', [[GN, WH, [['U', 'Río Bueno'], ['R', 'Pto. Montt', '', '5|W|K']]]]), 'Chile: green boards with "Pto." and route shields.'),
    I('co', D('rect', [[GN, WH, [['U', 'Valledupar'], ['L', 'Gamarra'], ['R', 'Ocaña']]]], { dg: 'Y' }), 'Colombia: green diagram boards.', 2),
    I('ec', D('rect', [[GN, WH, [['L', 'Guayaquil'], ['R', 'Jipijapa']]]], { dg: 'T' }), 'Ecuador: green boards.', 2),
    I('pe', D('rect', [[GN, WH, [['U', 'HUANCASPATA'], ['R', 'HUACRACHUCO']]]]), 'Peru: green boards with capitals.', 2),
    I('uy', D('rect', [[GN, WH, [['L', 'ESTANZUELA'], ['R', 'RIACHUELO']]]]), 'Uruguay: green boards.', 2),
  ];
  FM_CLUE_SET({
    id: 'dirsigns', name: 'Direction signs', section: 'Signs', icon: '🧭',
    desc: 'Colour schemes, pointer shapes, route boxes and languages on direction signs.',
    guessQ: 'Which country uses this direction sign?', spotQ: 'Which direction sign is from {c}?',
    items: dirItems,
  });

  // =====================================================================================
  // 4. Road number shields   a = { sh, bg, fg, bd, n, top, bot, hb }
  // =====================================================================================
  const leaf = (cx, cy, s, c) => `<polygon transform="translate(${cx},${cy}) scale(${s})" points="0,-20 3,-12 8,-14 6,-4 13,-8 12,-3 18,-1 10,5 12,9 3,8 2,16 -2,16 -3,8 -12,9 -10,5 -18,-1 -12,-3 -13,-8 -6,-4 -8,-14 -3,-12" fill="${cc(c)}"/>`;
  A.add('sd-shield', a => {
    const n = String(a.n), fg = a.fg, bg = cc(a.bg), bd = cc(a.bd || a.fg);
    let s = '', ny = 78, size = Math.min(54, 150 / Math.max(1.6, n.length * 0.62)), maxW = 120, topY = 52;
    switch (a.sh) {
      case 'us': s += `<rect x="45" y="18" width="110" height="114" rx="8" fill="#1e1f22"/><path d="M58,30 Q78,38 100,28 Q122,38 142,30 Q150,60 145,85 Q140,112 100,124 Q60,112 55,85 Q50,60 58,30 Z" fill="${bg}"/>`; ny = a.top ? 86 : 78; maxW = 76; topY = 46; break;
      case 'inter': s += `<path d="M48,22 Q74,32 100,20 Q126,32 152,22 Q160,62 150,92 Q138,122 100,132 Q62,122 50,92 Q40,62 48,22 Z" fill="#fff"/><path d="M53,27 Q76,36 100,25 Q124,36 147,27 L148,48 H52 Z" fill="${cc(a.hb || 'R')}"/><path d="M52,50 H148 Q154,66 146,92 Q135,118 100,127 Q65,118 54,92 Q46,66 52,50 Z" fill="${bg}"/>` + TX(100, 38, 'INTERSTATE', 10, 'W', 80); ny = 90; maxW = 80; topY = 60; break;
      case 'hex': s += `<polygon points="${pts([[30, 75], [55, 32], [145, 32], [170, 75], [145, 118], [55, 118]])}" fill="${bd}"/><polygon points="${pts([[38, 75], [59, 38], [141, 38], [162, 75], [141, 112], [59, 112]])}" fill="${bg}"/>`; ny = 75; maxW = 100; topY = 48; if (a.top) size = Math.min(size, 40); break;
      case 'jtri': s += `<path d="M38,26 H162 Q164,34 158,44 L108,124 Q100,134 92,124 L42,44 Q36,34 38,26 Z" fill="${bd}"/><path d="M45,31 H155 Q156,37 152,43 L105,118 Q100,125 95,118 L48,43 Q44,37 45,31 Z" fill="${bg}"/>`; ny = 72; size = Math.min(size, 40); maxW = 70; topY = 42; break;
      case 'maple': s += `<path d="M50,20 H150 V100 Q150,120 100,134 Q50,120 50,100 Z" fill="${bg}" stroke="#fff" stroke-width="3"/>` + leaf(100, 62, 1.8, 'W'); ny = 112; size = Math.min(size, 26); maxW = 70; break;
      case 'crown': s += `<path d="M52,40 L62,22 L76,34 L88,18 L100,30 L112,18 L124,34 L138,22 L148,40 V92 Q148,118 100,132 Q52,118 52,92 Z" fill="${bg}" stroke="${bd}" stroke-width="3"/>`; ny = 84; maxW = 80; break;
      case 'trap': s += `<polygon points="${pts([[70, 20], [130, 20], [160, 130], [40, 130]])}" fill="${bg}" stroke="${bd}" stroke-width="3"/>`; ny = 88; maxW = 90; break;
      case 'oval': s += `<ellipse cx="100" cy="75" rx="58" ry="54" fill="${bg}" stroke="${bd}" stroke-width="4"/>`; ny = 86; maxW = 90; topY = 44; size = Math.min(size, 44); break;
      case 'circle': s += `<circle cx="100" cy="75" r="56" fill="${bg}" stroke="${bd}" stroke-width="5"/>`; maxW = 90; break;
      case 'plum': { let p = '', q = ''; for (let i = 0; i < 5; i++) { const an = -Math.PI / 2 + i * 2 * Math.PI / 5, cx = f1(100 + 28 * Math.cos(an)), cy = f1(77 + 28 * Math.sin(an)); p += `<circle cx="${cx}" cy="${cy}" r="27" fill="${bd}"/>`; q += `<circle cx="${cx}" cy="${cy}" r="23.5" fill="${bg}"/>`; } s += p + q + `<circle cx="100" cy="77" r="26" fill="${bg}"/>`; ny = 80; maxW = 60; break; }
      case 'shield': s += `<path d="M44,22 H156 V78 Q156,116 100,134 Q44,116 44,78 Z" fill="${bd}"/><path d="M50,28 H150 V78 Q150,111 100,127 Q50,111 50,78 Z" fill="${bg}"/>`; ny = a.top ? 84 : 78; maxW = 84; topY = 44; if (a.top) size = Math.min(size, 46); break;
      case 'qc': s += `<path d="M48,20 H152 V82 Q152,118 100,134 Q48,118 48,82 Z" fill="${bg}" stroke="#fff" stroke-width="3"/><path d="M51,23 H149 V46 H51 Z" fill="${cc(a.hb || 'R')}"/>`; ny = 88; maxW = 84; break;
      case 'nz': s += `<path d="M48,24 Q100,10 152,24 V80 Q152,118 100,134 Q48,118 48,80 Z" fill="#fff"/><path d="M54,30 Q100,17 146,30 V80 Q146,113 100,127 Q54,113 54,80 Z" fill="${bg}"/>`; ny = 78; maxW = 76; break;
      case 'poly': s += `<path d="M58,22 H142 L160,58 V96 Q160,118 100,132 Q40,118 40,96 V58 Z" fill="${bg}" stroke="${bd}" stroke-width="4"/>`; ny = 84; maxW = 90; break;
      default: { const w = Math.min(184, Math.max(86, tw(n, 48) + 34)); s += `<rect x="${f1(100 - w / 2)}" y="38" width="${f1(w)}" height="74" rx="9" fill="${bg}"/><rect x="${f1(100 - w / 2 + 5)}" y="43" width="${f1(w - 10)}" height="64" rx="6" fill="none" stroke="${bd}" stroke-width="3.5"/>`; size = 46; maxW = w - 22; ny = 75; topY = 28; if (a.top) s = s.replace('y="38"', 'y="16"').replace('height="74"', 'height="96"').replace('y="43"', 'y="21"').replace('height="64"', 'height="86"'); }
    }
    if (a.top) s += TX(100, topY, a.top, 13, fg, 80);
    if (a.bot) s += TX(100, a.sh === 'hex' ? 102 : 108, a.bot, 11, fg, 70);
    s += TX(100, ny, n, size, fg, maxW);
    return svg(s, 'Road number');
  });
  const SH = (sh, bg, fg, n, o = {}) => ({ t: 'sd-shield', sh, bg, fg, n, bd: o.bd, top: o.top, bot: o.bot, hb: o.hb });
  const shieldItems = [
    I('us', SH('inter', '#1d4f9c', WH, '29'), 'USA: red and blue Interstate shields.'),
    I('us mp', SH('us', WH, BK, '59'), 'USA: US Routes, a white shield on a black square (also used in the Northern Mariana Islands).'),
    I('ca', SH('maple', '#1e6b3c', WH, '1'), 'Canada: the green Trans-Canada maple leaf.'),
    I('ca', SH('crown', WH, BK, '17'), 'Canada (Ontario): white shields with a crown on top.'),
    I('ca', SH('trap', WH, BK, '522'), 'Canada (Ontario): secondary highways in a white trapezoid.', 2),
    I('ca', SH('oval', WH, BK, '637', { top: 'Alberta' }), 'Canada (Alberta): secondary highways in a white oval.', 2),
    I('ca', SH('qc', '#1d4f9c', WH, '51', { hb: 'R' }), 'Canada (Quebec): autoroute shields, blue with a red top.', 2),
    I('ca', SH('rect', WH, '#1e6b3c', '619', { bd: '#1e6b3c' }), 'Canada (Saskatchewan): white boxes with green numbers.', 3),
    I('ca', SH('rect', '#1e6b3c', WH, '1', { bd: WH, top: 'NWT' }), 'Canada (Northwest Territories): green boxes (the real ones carry a polar bear).', 3),
    I('pr', SH('shield', WH, BK, '14', { bd: BK, top: 'OESTE' }), 'Puerto Rico: white shields, with OESTE/ESTE (west/east).', 2),
    I('pr', SH('shield', '#1d4f9c', WH, '52', { bd: WH }), 'Puerto Rico: blue shields for toll highways.', 2),
    I('cr', SH('us', WH, BK, '21', { top: 'COSTA RICA' }), 'Costa Rica: US-style shields with "COSTA RICA" on top.'),
    I('th ph do', SH('shield', WH, BK, '1', { bd: BK }), 'Plain white shields with a black number: Thailand, the Philippines and the Dominican Republic.'),
    I('mx', SH('shield', WH, BK, '45', { bd: BK, top: 'MEX' }), 'Mexico: white shields with "MEX".', 2),
    I('gu', SH('us', WH, BK, '8', { top: 'GUAM' }), 'Guam: US-style route shields.', 3),
    I('as', SH('shield', '#1e6b3c', WH, '001', { bd: WH }), 'American Samoa: green shields.', 3),
    I('jp', SH('jtri', '#1d4f9c', WH, '20', { bd: WH, top: '国道' }), 'Japan: national routes in a blue inverted triangle.'),
    I('jp', SH('hex', '#1d4f9c', WH, '758', { bd: WH, top: '県道', bot: '福岡' }), 'Japan: prefectural roads in a blue hexagon.', 2),
    I('tw', SH('plum', WH, BK, '1', { bd: BK }), 'Taiwan: national freeways in a plum blossom.'),
    I('tw', SH('shield', '#1d4f9c', WH, '61', { bd: '#b82a2a' }), 'Taiwan: provincial highways, a blue shield with a red edge.'),
    I('th', SH('rect', '#1d4f9c', WH, 'AH123', { bd: WH }), 'Thailand: blue Asian Highway (AH) plates.', 2),
    I('my', SH('hex', YL, BK, 'E12', { bd: BK }), 'Malaysia: expressways in a yellow hexagon.'),
    I('il', SH('rect', WH, TL, '171', { bd: TL }), 'Israel: green-framed boxes.', 3),
    I('za', SH('rect', '#1e6b3c', WH, 'R63', { bd: WH }), 'South Africa: regional "R" routes.', 2),
    I('be', SH('rect', '#1d4f9c', WH, 'N219', { bd: WH }), 'Belgium: blue N route plates.'),
    I('be cz dk fi lv no pl se jp', SH('rect', '#1e8a46', WH, 'E40', { bd: WH }), 'Green E-route plates: used across much of Europe; Japan numbers its expressways the same way.', 3),
    I('ee fi pl ch', SH('rect', RD, WH, '49', { bd: WH }), 'Red boxes with a plain number: main roads in Estonia, Finland and Poland, motorways in Switzerland.'),
    I('fr lv lt', SH('rect', RD, WH, 'A1', { bd: WH }), 'Red boxes with A + number: French motorways, Latvian and Lithuanian main roads.'),
    I('cz fi se ch', SH('rect', '#1d4f9c', WH, '58', { bd: WH }), 'Blue boxes with a plain number: Czechia, Finland (minor roads), Sweden, Switzerland (main roads).', 2),
    I('gb ua za', SH('rect', '#1d4f9c', WH, 'M1', { bd: WH }), 'Blue "M" boxes: UK motorways, Ukrainian international roads, South African metro routes.', 2),
    I('dk lt lu hk', SH('rect', YL, BK, '14', { bd: BK }), 'Yellow boxes with black numbers: Denmark, Lithuania (regional), Luxembourg (CR roads), Hong Kong.'),
    I('fi no il', SH('rect', WH, BK, '116', { bd: BK }), 'White boxes with a black frame: Finland and Norway (regional roads), Israel.', 2),
    I('ca tw hu', SH('rect', '#1e6b3c', WH, '112', { bd: WH }), 'Dark green boxes: Quebec, Taiwan county roads, Hungary.', 2),
    I('fr', SH('rect', YL, BK, 'D 54', { bd: BK }), 'France: yellow boxes for departmental roads.'),
    I('it', SH('rect', '#1d4f9c', WH, 'SP 7', { bd: WH }), 'Italy: blue plates for provincial roads (SP).', 2),
    I('lv', SH('rect', '#2b2f8a', WH, 'P 28', { bd: WH }), 'Latvia: dark blue boxes for regional (P) roads.', 2),
    I('mk', SH('rect', YL, BK, 'R 1307', { bd: BK }), 'North Macedonia: yellow boxes for regional roads.', 2),
    I('nz', SH('nz', RD, WH, '1'), 'New Zealand: red State Highway shields.'),
    I('au', SH('rect', '#1e6b3c', YL, 'B52', { bd: YL }), 'Australia: green boxes with yellow letter-number routes.'),
    I('ar', SH('shield', WH, BK, '7', { bd: BK, top: 'RUTA NAC.' }), 'Argentina: white shields for national routes.'),
    I('co', SH('shield', WH, BK, '62', { bd: BK, top: 'ANTIOQUIA' }), 'Colombia: white shields naming the department.', 2),
    I('br', SH('shield', WH, BK, '116', { bd: BK, top: 'BR' }), 'Brazil: white shields with "BR".', 2),
    I('cl', SH('poly', WH, BK, '5', { bd: BK }), 'Chile: white route markers.', 3),
  ];
  FM_CLUE_SET({
    id: 'routenums', name: 'Road number signs', section: 'Roads & driving', icon: '🛣️',
    desc: 'Route shields and road-number boxes: shapes and colours.',
    guessQ: 'Which country numbers its roads like this?', spotQ: 'Which road number sign is from {c}?',
    items: shieldItems,
  });

  // =====================================================================================
  // 5. Kilometre markers   a = { k, bg, fg, cap, bd, tag, L, pc }
  // =====================================================================================
  A.add('sd-km', a => {
    const L = a.L || [], fg = a.fg || 'K', id = A.uid();
    let s = A.ground;
    const lines = (cx, cy, w, gap = 1.12, k = 1) => { const tH = L.reduce((n, l) => n + l[1] * k * gap, 0); let y = cy - tH / 2, o = ''; L.forEach(([t, z0, c]) => { const z = z0 * k; y += z * gap / 2; if (t) o += TX(cx, y, t, z, c || fg, w); y += z * gap / 2; }); return o; };
    if (a.k === 'borne') {
      const d = 'M62,132 V68 Q62,30 100,30 Q138,30 138,68 V132 Z';
      s += `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${cc(a.bg)}" stroke="#0006" stroke-width="1"/><g clip-path="url(#${id})"><rect x="60" y="20" width="80" height="${a.capH || 30}" fill="${cc(a.cap || a.bg)}"/><rect x="118" y="20" width="22" height="120" fill="#0001"/></g>`;
      if (a.tag) { const [t, c2] = a.tag.split('|'); if (t) s += TX(100, 42, t, 14, c2 || 'W', 60); }
      s += lines(100, 92, 64);
    } else if (a.k === 'stone') {
      s += `<path d="M64,132 L68,40 Q70,34 76,34 H124 Q130,34 132,40 L136,132 Z" fill="${cc(a.bg)}" stroke="#0005" stroke-width="1"/>` + (a.cap ? `<path d="M67,58 L68,40 Q70,34 76,34 H124 Q130,34 132,40 L133,58 Z" fill="${cc(a.cap)}"/>` : '') + lines(100, 88, 60);
    } else if (a.k === 'post') {
      const d = a.round ? 'M82,134 V36 Q82,20 100,20 Q118,20 118,36 V134 Z' : 'M82,134 V30 L118,20 V134 Z';
      s += `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${cc(a.bg)}" stroke="#0006" stroke-width="1"/><g clip-path="url(#${id})">` + (a.cap ? `<rect x="80" y="16" width="40" height="24" fill="${cc(a.cap)}"/>` : '') + (a.bands ? a.bands.map(([y, h, c]) => `<rect x="82" y="${y}" width="36" height="${h}" fill="${cc(c)}"/>`).join('') : '') + `<rect x="110" y="16" width="8" height="120" fill="#0000001a"/></g>`;
      if (a.tag) { const [t, bg, f2] = a.tag.split('|'); s += `<rect x="85" y="46" width="30" height="24" fill="${cc(bg)}"/>` + TX(100, 58, t, 12, f2 || 'K', 27); }
      s += lines(100, a.tag ? 96 : 84, 32, 1.12, 1.45);
    } else if (a.k === 'vert') {
      s += postV(100, 110, 136, 6, a.pc || '#8a9098') + `<rect x="72" y="8" width="56" height="106" rx="4" fill="${cc(a.bg)}" stroke="${cc(a.bd || '#0006')}" stroke-width="${a.bd ? 2.5 : 1}"/>`;
      if (a.tag) { const [t, bg, f2] = a.tag.split('|'); s += `<rect x="76" y="12" width="48" height="20" rx="2" fill="${cc(bg)}"/>` + TX(100, 22, t, 13, f2 || 'W', 44); }
      s += lines(100, a.tag ? 72 : 62, 50, 1.02, 1.35);
    } else { // plate / board on posts
      const W = a.k === 'board' ? 150 : 84, tH = L.reduce((n, l) => n + l[1] * 1.12, 0) + (a.tag ? 22 : 0), H = Math.max(40, tH + 14);
      const y0 = Math.max(8, 72 - H / 2 - 12), x0 = 100 - W / 2;
      s += a.k === 'board' ? postV(x0 + 28, y0 + H, 136, 6, a.pc) + postV(x0 + W - 28, y0 + H, 136, 6, a.pc) : postV(100, y0 + H, 136, 6, a.pc);
      s += `<rect x="${x0}" y="${f1(y0)}" width="${W}" height="${f1(H)}" rx="4" fill="${cc(a.bg)}" stroke="${cc(a.bd || '#0006')}" stroke-width="${a.bd ? 3 : 1}"/>`;
      let cy = y0 + 7;
      if (a.tag) { const w = tag(0, 0, a.tag, 13)[1]; s += tag(100 - w / 2, y0 + 15, a.tag, 13)[0]; cy += 22; }
      s += lines(100, cy + (H - (cy - y0) - 7) / 2, W - 12);
    }
    return svg(s, 'Kilometre marker');
  });
  const KM = (k, bg, fg, L, o = {}) => ({ t: 'sd-km', k, bg, fg, L, cap: o.cap, capH: o.capH, bd: o.bd, tag: o.tag, pc: o.pc, round: o.round, bands: o.bands });
  const kmItems = [
    I('bw ls', KM('post', WH, BK, [['A1', 11], ['37', 13]], { round: 1 }), 'Botswana and Lesotho: white round-topped concrete posts with black writing.'),
    I('gh ng sz', KM('post', WH, BK, [['ACC', 9], ['24', 13]]), 'Ghana, Nigeria and Eswatini: white wedge-topped concrete posts.'),
    I('ke', KM('plate', BK, WH, [['A104', 12], ['122', 16]]), 'Kenya: small black plates on a post.', 2),
    I('mg', KM('borne', WH, BK, [['RN 7', 14], ['143', 18]], { cap: RD }), 'Madagascar: French-style white bornes with a red cap.', 2),
    
    I('sn', KM('borne', WH, BK, [['TOUBA', 11], ['15', 18], ['NGAYE', 11], ['127', 16]], { cap: RD, tag: 'G|W' }), 'Senegal: French-style bornes with a red cap and town distances.'),
    I('sn', KM('board', WH, BK, [['109', 34]], { tag: 'A2|RD|W' }), 'Senegal: motorway markers with a red A2 box.', 2),
    I('za', KM('plate', '#1d4f9c', WH, [['N12-4', 14], ['87.8N', 18]]), 'South Africa: blue plates with route, section and distance.'),
    I('za', KM('post', WH, BK, [['', 8]], { cap: YL }), 'South Africa: small white posts with a yellow top.', 3),
    I('st', KM('stone', STN, BK, [['S.T.', 12], ['14', 18]]), 'São Tomé and Príncipe: old stone markers.', 3),
    I('tn', KM('borne', WH, BK, [['SFAX', 10], ['23', 18]], { cap: RD, tag: 'RN1|W' }), 'Tunisia: white bornes with a red cap on national roads.'),
    I('tn', KM('borne', WH, BK, [['8', 20]], { cap: GN, tag: 'RR|W' }), 'Tunisia: green caps on regional roads.', 2),
    I('ug', KM('post', WH, BK, [['', 6]], { tag: 'MBR|YL|K' }), 'Uganda: white posts with a yellow plate.', 2),
    I('bd', KM('plate', YL, RD, [['ঢাকা', 14], ['২৭', 18]], { bd: RD }), 'Bangladesh: yellow plates with red Bengali text.'),
    I('bt', KM('post', WH, BK, [['T', 10], ['12', 13]], { cap: YL, round: 1 }), 'Bhutan: white posts with a yellow top.', 2),
    I('kh', KM('borne', WH, BK, [['6', 22]], { cap: RD, tag: 'PP|W' }), 'Cambodia: French-style red-capped bornes.'),
    I('la', KM('borne', WH, BK, [['13', 22]], { cap: RD, tag: 'VT|W' }), 'Laos: red-capped bornes too.', 2),
    I('vn', KM('borne', WH, BK, [['T.CHÂU', 10], ['37 Km', 12]], { cap: RD, tag: 'QL|W' }), 'Vietnam: red caps on national roads (QL), with Vietnamese place names.'),
    I('vn', KM('borne', WH, BK, [['CẦU ĐÁI', 10], ['5 Km', 12]], { cap: BL, tag: 'ĐT|W' }), 'Vietnam: blue caps on provincial roads (ĐT).', 2),
    I('hk', KM('plate', '#1e6b3c', WH, [['6.0', 20]], { tag: '8|W|K' }), 'Hong Kong: green distance plates.', 2),
    I('in', KM('borne', WH, BK, [['22', 20]], { cap: YL, tag: 'NH|K' }), 'India: yellow-capped stones on national highways.'),
    I('in', KM('borne', WH, BK, [['8', 20]], { cap: GN, tag: 'SH|W' }), 'India: green caps on state highways.', 2),
    I('in', KM('borne', WH, BK, [['4', 20]], { cap: OR }), 'India: orange caps on rural roads.', 3),
    I('id', KM('post', WH, BK, [['', 6]], { bands: [[40, 18, GN], [58, 18, YL]] }), 'Indonesia: posts painted in colour bands (here green and yellow).', 2),
    I('id', KM('post', YL, BK, [['BTG', 9], ['12', 13]], { cap: RD }), 'Indonesia: yellow posts with a red top.', 2),
    I('id', KM('board', WH, BK, [['KM', 18], ['56', 34]], { tag: '600|GN|W' }), 'Indonesia: toll-road kilometre boards.', 3),
    I('il', KM('plate', WH, BK, [['68', 22]], { bd: BK }), 'Israel: small white plates with black numbers.'),
    I('jp', KM('plate', '#1d4f9c', WH, [['2.2', 22]], { tag: '西海|W|K' }), 'Japan: small blue kilometre plates.'),
    
    
    
    I('kg', KM('post', WH, BK, [['17', 12]], { bands: [[40, 12, RD], [64, 12, RD], [88, 12, RD]] }), 'Kyrgyzstan: red-white striped posts with a number.', 2),
    I('my', KM('post', WH, BK, [['KL', 9], ['106', 12]], { cap: BL }), 'Malaysia: white posts with a blue top.'),
    I('mn', KM('plate', '#2b5d9a', WH, [['326', 20]], { tag: 'A3|GN|W' }), 'Mongolia: small blue plates.', 2),
    I('np', KM('borne', WH, BK, [['भैरहवा', 12], ['26', 18]], { cap: YL }), 'Nepal: yellow-capped stones in Devanagari.', 2),
    I('ph', KM('vert', YL, BK, [['K', 14], ['M', 14], ['1', 16], ['0', 16], ['6', 16]]), 'Philippines: yellow vertical posts reading K M and the number.'),
    I('ph', KM('vert', '#1e6b3c', WH, [['K', 14], ['M', 14], ['1', 16], ['6', 16]]), 'Philippines: green vertical plates too.', 2),
    I('ru kz', KM('plate', '#1d4f9c', WH, [['145', 24]]), 'Russia and Kazakhstan: small blue plates with white numbers.'),
    I('sg', KM('plate', '#1d4f9c', WH, [['21', 26], ['km', 12]], { tag: 'PIE|GN|W' }), 'Singapore: plates with the expressway code.', 3),
    
    I('lk', KM('board', '#1d4f9c', WH, [['56.2', 30]], { tag: 'E01|GN|W' }), 'Sri Lanka: blue expressway kilometre boards.', 2),
    I('lk', KM('stone', WH, BK, [['38', 20]]), 'Sri Lanka: white stones by the roadside.', 2),
    
    I('th', KM('stone', WH, BK, [['55', 20], ['ลำปาง', 12]]), 'Thailand: white stones with Thai place names.'),
    I('th', KM('board', WH, BK, [['กม.20+900', 20]], { bd: BK }), 'Thailand: "กม." plates with + metres.', 2),
    
    I('al', KM('stone', WH, BK, [['VIII', 16], ['24', 20]]), 'Albania: white markers, sometimes with Roman numerals.', 2),
    I('at', KM('plate', WH, BK, [['13.0', 18]], { bd: '#1d4f9c' }), 'Austria: small white plates with a blue edge.', 2),
    I('be', KM('plate', WH, BK, [['2', 20]], { tag: 'N56|RD|W' }), 'Belgium: white plates with a red N-road tag.'),
    
    I('hr', KM('plate', WH, BK, [['14', 20]], { tag: 'D8|BL|W' }), 'Croatia: white plates with a blue road number.', 2),
    
    I('fr re', KM('borne', WH, BK, [['105', 22]], { cap: RD, tag: 'N20|W' }), 'France and Réunion: red-capped bornes on national roads.'),
    I('fr', KM('borne', WH, BK, [['12', 22]], { cap: YL, tag: 'D54|K' }), 'France: yellow caps on departmental roads.'),
    I('de', KM('plate', WH, BK, [['5,8', 22]], { bd: BK }), 'Germany: white plates with a comma decimal.', 2),
    I('de', KM('plate', YL, BK, [['16,0', 22]], { bd: BK }), 'Germany: yellow plates on federal roads.', 2),
    I('gr', KM('board', '#1d4f9c', WH, [['Χμ  Km  23', 26]]), 'Greece: "Χμ" (kilometre) in Greek and Latin.', 2),
    I('ie', KM('vert', '#1e6b3c', WH, [['N6', 14], ['W', 14], ['63.3', 12]]), 'Ireland: green reference plates with the road and direction.'),
    I('ie', KM('plate', WH, BK, [['L65105', 14]]), 'Ireland: white plates for local roads.', 3),
    I('it', KM('plate', WH, '#1d4f9c', [['9', 22]], { bd: '#1d4f9c' }), 'Italy: white plates with a blue number.', 2),
    I('it', KM('plate', WH, BK, [['74', 24]], { tag: 'SS 248|BL|W' }), 'Italy: plates naming the strada statale (SS).', 2),
    I('lt', KM('plate', '#1d4f9c', WH, [['13', 22]], { tag: 'A1|RD|W' }), 'Lithuania: small blue plates.', 3),
    I('lu', KM('borne', WH, BK, [['12', 20]], { cap: YL, tag: 'CR|K' }), 'Luxembourg: yellow-capped bornes on CR roads.', 2),
    I('me', KM('stone', WH, BK, [['125', 18]]), 'Montenegro: white roadside stones.', 3),
    I('nl', KM('plate', '#1e6b3c', WH, [['49,8', 18]], { tag: 'N59|YL|K' }), 'Netherlands: green hectometre markers every 100 m.'),
    I('nl', KM('board', '#1e6b3c', WH, [['Re  23,4', 26]], { tag: 'A4|RD|W' }), 'Netherlands: big motorway markers with "Re" or "Li" (right/left).', 2),
    I('mk', KM('board', '#1e6b3c', WH, [['km 15', 26]], { tag: 'A 10|GN|W' }), 'North Macedonia: green motorway kilometre boards.', 2),
    I('mk', KM('board', YL, BK, [['km 55', 26]], { tag: '1303|YL|K' }), 'North Macedonia: yellow boards on regional roads.', 2),
    I('pl', KM('post', WH, BK, [['5', 13]], { cap: RD }), 'Poland: white posts with a red top.', 2),
    I('pt', KM('plate', WH, BK, [['5', 22]], { tag: 'A4|BL|W' }), 'Portugal: white plates with a blue road tag.'),
    I('ro', KM('board', '#1e6b3c', WH, [['km 497', 26]], { tag: 'A1|GN|W' }), 'Romania: green motorway markers.', 2),
    I('ro', KM('borne', RD, WH, [['BUCUREȘTI', 9], ['90', 16], ['PITEȘTI', 9]], { cap: WH, capH: 22 }), 'Romania: red milestones with town distances.', 2),
    I('sk', KM('plate', YL, BK, [['55.6', 20]]), 'Slovakia: yellow kilometre plates.', 2),
    I('si', KM('board', WH, BK, [['1335', 18], ['km 4,0', 22]], { tag: '420|YL|K', bd: BK }), 'Slovenia: white boards with the road number, section and km.'),
    I('es', KM('vert', WH, BK, [['N-431', 10], ['124', 16]], { tag: 'N|RD|W' }), 'Spain: red-topped markers on national roads.'),
    I('es', KM('vert', WH, BK, [['A-43', 10], ['106', 16]], { tag: 'A|BL|W' }), 'Spain: blue-topped markers on autovías.', 2),
    I('es', KM('vert', WH, BK, [['CV-10', 10], ['3', 16]], { tag: 'CV|OR|K' }), 'Spain: orange, green or yellow tops on regional roads.', 2),
    I('es', KM('vert', '#1d4f9c', WH, [['TF-1', 11], ['47', 16]]), 'Spain (Canary Islands): blue markers.', 3),
    I('ch', KM('plate', WH, BK, [['24.5', 20]]), 'Switzerland: small white plates.', 3),
    I('gb', KM('plate', '#1d4f9c', WH, [['M27', 14], ['B  2.8', 16]]), 'UK: blue driver location signs on motorways.', 2),
    I('ua', KM('plate', '#1d4f9c', WH, [['444', 22]], { tag: 'M15|BL|W' }), 'Ukraine: blue kilometre plates.', 3),
    I('do', KM('vert', '#1e6b3c', WH, [['km', 12], ['18', 18]]), 'Dominican Republic: green vertical plates.', 3),
    I('gt', KM('vert', WH, BK, [['0', 16], ['2', 16], ['5', 16]]), 'Guatemala: white vertical plates.', 2),
    I('mx', KM('vert', WH, BK, [['K', 14], ['1', 16], ['5', 16]]), 'Mexico: small white posts with K and the number.', 2),
    I('mx', KM('plate', WH, BK, [['75+600', 18]]), 'Mexico: km + metres plates.', 3),
    I('pa cr', KM('vert', WH, BK, [['KM', 14], ['18', 18]]), 'Panama and Costa Rica: white vertical "KM" plates.', 2),
    I('us vi', KM('vert', '#1e6b3c', WH, [['MILE', 10], ['0', 22]]), 'USA and US Virgin Islands: green mile markers.'),
    I('jp kr tw ae jo bg au cl ec', KM('plate', '#1e6b3c', WH, [['46', 22]]), 'Small green kilometre plates: Japan, South Korea, Taiwan, the UAE, Jordan, Bulgaria, Australia, Chile and Ecuador.', 3),
    
    
    I('ar', KM('plate', WH, BK, [['87', 24]], { tag: 'RN|BK|W' }), 'Argentina: white plates with RN (ruta nacional).', 2),
    I('bo', KM('post', WH, '#1e6b3c', [['km', 10], ['128', 12]], { cap: '#1e6b3c' }), 'Bolivia: green-and-white posts.', 3),
    I('br', KM('vert', '#1d4f9c', WH, [['km', 12], ['12', 20]], { tag: 'BR|W|BL' }), 'Brazil: blue vertical km plates.'),
    
    I('co', KM('stone', WH, BK, [['104', 18]]), 'Colombia: white concrete markers.', 2),
    
    I('py', KM('plate', WH, BK, [['km', 12], ['113', 24]], { tag: 'PY01|W|K', bd: '#1d4f9c' }), 'Paraguay: PY routes on white plates.', 2),
    I('pe', KM('post', WH, BK, [['PE', 9], ['5S', 9], ['190', 11]], { cap: BK }), 'Peru: white posts with a black top and the PE route.'),
    I('uy ee', KM('post', WH, BK, [['68', 13]], { cap: BK, round: 1 }), 'Uruguay (and Estonia): white posts with a black top.', 2),
  ];
  FM_CLUE_SET({
    id: 'kmposts', name: 'Kilometre markers', section: 'Roads & driving', icon: '📍',
    desc: 'Milestones, kilometre plates and hectometre posts.',
    guessQ: 'Which country uses this road marker?', spotQ: 'Which road marker is from {c}?',
    items: kmItems,
  });

  // =====================================================================================
  // 6. Sign posts   a = { k, c, st, pat, n, back, two }
  // =====================================================================================
  A.add('sd-post', a => {
    const c = cc(a.c), st = cc(a.st || 'K');
    const one = cx => {
      const id = A.uid(), w = a.k === 'square' || a.k === 'conc' ? 20 : a.k === 'u' ? 13 : a.k === 'wood' ? 20 : 16, x = cx - w / 2, y0 = 30, y1 = 136;
      let s = '';
      if (a.k === 'lattice') { s += `<rect x="${cx - 9}" y="${y0}" width="18" height="${y1 - y0}" fill="none" stroke="${c}" stroke-width="3"/>`; for (let y = y0; y < y1 - 8; y += 12) s += `<line x1="${cx - 9}" y1="${y}" x2="${cx + 9}" y2="${y + 12}" stroke="${c}" stroke-width="2"/><line x1="${cx + 9}" y1="${y}" x2="${cx - 9}" y2="${y + 12}" stroke="${c}" stroke-width="1.4"/>`; return s; }
      s += `<clipPath id="${id}"><rect x="${x}" y="${y0}" width="${w}" height="${y1 - y0}"/></clipPath><rect x="${x}" y="${y0}" width="${w}" height="${y1 - y0}" fill="${c}"/>`;
      let p = '';
      const n = a.n || 10, from = a.pat === 'base' ? y1 - (y1 - y0) * 0.42 : y0, seg = (y1 - from) / (a.pat === 'base' ? Math.round(n * 0.6) : n);
      if (a.pat === 'bands' || a.pat === 'base') for (let y = from, i = 0; y < y1 - 0.5; y += seg, i++) if (i % 2 === 0) p += `<rect x="${x}" y="${f1(y)}" width="${w}" height="${f1(seg)}" fill="${st}"/>`;
      if (a.pat === 'spiral') for (let y = y0 - 20; y < y1; y += 16) p += `<polygon points="${pts([[x, y + 10], [x + w, y], [x + w, y + 7], [x, y + 17]])}" fill="${st}"/>`;
      if (a.pat === 'foot') p += `<rect x="${x}" y="${y1 - 22}" width="${w}" height="22" fill="${st}"/>`;
      if (a.k === 'u') for (let y = y0 + 6; y < y1; y += 9) p += `<circle cx="${cx}" cy="${y}" r="1.4" fill="#0006"/>`;
      if (a.k === 'wood') p += `<line x1="${cx - 3}" y1="${y0}" x2="${cx - 2}" y2="${y1}" stroke="#0003"/><line x1="${cx + 3}" y1="${y0}" x2="${cx + 4}" y2="${y1}" stroke="#0002"/>`;
      if (a.k !== 'square' && a.k !== 'conc' && a.k !== 'u') p += `<rect x="${f1(cx - w * 0.15)}" y="${y0}" width="${f1(w * 0.18)}" height="${y1 - y0}" fill="#ffffff45"/><rect x="${f1(cx + w * 0.22)}" y="${y0}" width="${f1(w * 0.28)}" height="${y1 - y0}" fill="#0000001c"/>`;
      else p += `<rect x="${f1(cx + w * 0.1)}" y="${y0}" width="${f1(w * 0.4)}" height="${y1 - y0}" fill="#0000001a"/>`;
      return s + `<g clip-path="url(#${id})">${p}</g><rect x="${x}" y="${y0}" width="${w}" height="${y1 - y0}" fill="none" stroke="#0005" stroke-width=".8"/>`;
    };
    let s = A.ground;
    const backs = { rect: '<rect x="58" y="6" width="84" height="40" rx="3" fill="#a9afb5" stroke="#777d84"/>', circle: '<circle cx="100" cy="30" r="26" fill="#a9afb5" stroke="#777d84"/>', tri: '<polygon points="66,8 134,8 100,52" fill="#a9afb5" stroke="#777d84"/>' };
    s += a.two ? one(78) + one(122) : one(100);
    s += backs[a.back || 'rect'] || '';
    return svg(s, 'Sign post');
  });
  const PO = (k, c, pat, st, o = {}) => ({ t: 'sd-post', k, c, pat, st, n: o.n, back: o.back, two: o.two });
  const GREYS = 'bw eg sz gh ls tn ug cx id jp la ph ru sg kr lk tw th ae al at be bg hr cz dk ee fo fi fr ge de gi hu is it je lv lt lu mt me nl mk no pl ro rs sk si es se ch tr ua gb cr cw do gl gt mx pr pm vi au gu mp ar bo cl ec pe';
  const postItems = [
    I(GREYS, PO('round', '#9aa1a8', 'none'), 'Plain grey round poles are used almost everywhere, so they tell you little on their own.', 3),
    I('bd bt my np om lk tw ae ru kg pe', PO('round', WH, 'bands', BK, { n: 12 }), 'Black-and-white banded sign poles: South Asia, Malaysia, Oman, the UAE, Taiwan, Russia and Kyrgyzstan.'),
    I('sz ke nl', PO('round', '#9aa1a8', 'base', BK, { n: 8 }), 'Grey poles with black-and-white bands only at the bottom: Eswatini, Kenya, some in the Netherlands.', 2),
    I('vn bw', PO('round', WH, 'bands', RD, { n: 12 }), 'Red-and-white banded poles: Vietnam, also some in Botswana.', 2),
    I('bw', PO('round', YL, 'bands', BK, { n: 12 }), 'Yellow-and-black banded poles: Botswana.', 3),
    I('ph cw do au', PO('round', '#e8b21c', 'none'), 'Yellow sign poles: the Philippines, Curaçao, the Dominican Republic and Western Australia.', 2),
    I('is be', PO('round', '#e07a1f', 'none'), 'Orange poles: Iceland and parts of Belgium.', 3),
    I('nl se', PO('round', WH, 'bands', '#2d63b5', { n: 12 }), 'Blue-and-white banded poles: the Netherlands and Sweden.', 2),
    I('pt', PO('round', WH, 'spiral', '#2d63b5'), 'Portugal: blue-white spiral striped poles.', 2),
    I('pt', PO('round', '#2b3f73', 'none'), 'Portugal: dark blue poles in some towns.', 3),
    I('pt sm', PO('round', '#b5322d', 'none'), 'Red poles: some in Portugal and San Marino.', 3),
    I('ad mc', PO('round', '#6f3b2a', 'none'), 'Brown poles: Andorra and Monaco.', 2),
    I('al cz no lk mn', PO('lattice', '#9aa1a8', 'none'), 'Lattice (truss) sign posts: Albania, Czechia, Norway, Sri Lanka and Mongolia.', 2),
    I('pl', PO('round', '#9aa1a8', 'none', null, { two: 1 }), 'Poland: street name plates on two poles or with angled supports.', 3),
    I('th bo uy mn', PO('conc', '#e8e6e0', 'none'), 'White square concrete or painted posts: Thailand, Bolivia, Uruguay and Mongolia.', 2),
    I('us gu mp vi pr as', PO('u', '#9aa1a8', 'none'), 'Narrow U-channel posts with rows of holes: the USA and its territories.', 2),
    I('za na ls bw', PO('u', '#9aa1a8', 'none', null, { two: 1 }), 'Southern Africa: signs on pairs of thin posts.', 3),
    I('ar pe', PO('wood', '#7a5534', 'none'), 'Wooden posts: rural Argentina and Peru.', 3),
    I('im', PO('round', '#9aa1a8', 'foot', RD), 'Isle of Man: red bands at the foot of the pole.', 3),
    I('tw', PO('round', '#9aa1a8', 'base', YL, { n: 6 }), 'Taiwan: yellow-black striped bases.', 3),
  ];
  FM_CLUE_SET({
    id: 'signposts', name: 'Sign posts', section: 'Poles & bollards', icon: '🚏',
    desc: 'The poles that signs stand on: stripes, colours and shapes.',
    guessQ: 'Where would you see this sign post?', spotQ: 'Which sign post is from {c}?',
    items: postItems,
  });

  // =====================================================================================
  // 7. Sign words (text deck): the old "Sign languages" items, the old street-word items, and more.
  // =====================================================================================
  const keyOf = it => Array.isArray(it) ? it[1] : it.v;
  const seen = new Set(OLD_WORDS.map(keyOf));
  const moved = OLD_STREETS.filter(it => !seen.has(keyOf(it)));
  const newWords = [
    { c: 'rw', v: 'KG 630 ST', n: 'Rwanda: Kigali streets are numbered with district letters (KG, KN, KK).' },
    { c: 'om', v: 'Way 3017', n: 'Oman: small streets are numbered "Way" (sikka).' },
    { c: 'gt', v: '9 Avenida, Zona 11', n: 'Guatemala City is split into numbered "zonas".' },
    { c: 'ec', v: 'E2 Iñaquito · N34', n: 'Quito: street names carry a compass code like E2 or N34.' },
    { c: 'hu', v: 'IX. kerület', n: 'Budapest: districts in Roman numerals (kerület) on street plates.' },
    { c: 'se', v: 'kv. Rödkilen', n: 'Sweden: "kv." (kvarter) names the city block under the street name.' },
    { c: 'cz', v: 'Bubeneč - Praha 7', n: 'Prague street plates name the quarter and district.' },
    { c: 'be', v: 'Gemeente', n: 'Belgium (Flanders): "Gemeente" (municipality) on town boards.' },
    { c: 'ar uy', v: 'ZONA URBANA', n: 'Argentina and Uruguay: "Zona urbana" marks where a town begins.' },
    { c: 'co', v: 'Bienvenidos a…', n: 'Colombia: town boards often start with "Bienvenidos a".' },
    { c: 'gt', v: 'POBLADO PRÓXIMO', n: 'Guatemala: "poblado próximo" (village ahead).' },
    { c: 'mn', v: 'сум', n: 'Mongolia: "сум" (sum) = district, on town boards.' },
    { c: 'de at', v: 'Umleitung', n: 'German for diversion: yellow pointers in Germany and Austria.' },
    { c: 'sn fr', v: 'Déviation', n: 'French for diversion.' },
    { c: 'nl', v: 'Re 23,4', n: 'Netherlands: motorway markers say "Re" or "Li" (right or left carriageway).' },
    { c: 'gr cy', v: 'Χμ', n: 'Greek abbreviation for kilometre on markers.' },
    { c: 'th', v: 'กม.20+900', n: 'Thailand: "กม." (km) with + metres on markers.' },
    { c: 'mx', v: 'KM 75+600', n: 'Mexico: kilometre markers with + metres.' },
    { c: 'lu', v: 'Hesper', n: 'Luxembourg: town boards add the Luxembourgish name in italics (Hesperange = Hesper).' },
    { c: 'mc', v: 'Múnegu', n: 'Monaco in Monégasque, on the border boards.' },
  ].filter(o => !seen.has(o.v)).map(o => ({ ...o, tier: 2 }));
  FM_CLUE_SET({
    id: 'signwords', name: 'Sign words', section: 'Writing & language', icon: '🛈', style: 'text',
    desc: 'Street words, bilingual signs and giveaway words on signs.',
    guessQ: 'Which country is this?', spotQ: 'Which of these would you see in {c}?',
    items: [...OLD_WORDS, ...moved, ...newWords],
  });
})();
