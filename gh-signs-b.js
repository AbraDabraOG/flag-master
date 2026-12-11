// GeoHints-based clues: signs-b (pedestrian crossing, animal warning and railway crossing signs).
// Drawings are our own schematic SVGs; geohints.com photos were used only as reference. Notes are our own words.
(() => {
  const A = FM_CLUE_ART, col = A.col, svg = A.svg;
  const FONT = 'font-family="Arial, sans-serif" font-weight="bold"';
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const wide = ch => /[฀-໿ᄀ-ᇿ　-鿿가-힯ঀ-৿]/.test(ch) ? 1.0 : /[A-Z0-9ÀÂÉÊÍÎÓÔÚÜÖİ]/.test(ch) ? 0.7 : /[ .,'/:!]/.test(ch) ? 0.32 : 0.56;
  // centred text: cy = visual centre, w = max width
  const T = (x, cy, s, size, fill, w, extra = '') => {
    const est = [...String(s)].reduce((n, ch) => n + wide(ch), 0) * size;
    const fit = w && est > w ? ` textLength="${w.toFixed(1)}" lengthAdjust="spacingAndGlyphs"` : '';
    return `<text x="${x}" y="${(cy + size * 0.36).toFixed(1)}" text-anchor="middle" font-size="${size}" fill="${fill}" ${FONT}${fit}${extra}>${esc(s)}</text>`;
  };
  const g = (x, y, k, body) => `<g transform="translate(${x},${y}) scale(${k})">${body}</g>`;
  const post = (x, y0, y1 = 150) => `<rect x="${x - 3.5}" y="${y0}" width="7" height="${y1 - y0}" fill="#8a9098"/>`;

  // ---------- primitive helpers for pictograms (local box about -50..50) ----------
  const mk = c => ({
    E: (x, y, rx, ry, r = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"${r ? ` transform="rotate(${r} ${x} ${y})"` : ''} fill="${c}"/>`,
    C: (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,
    L: (p, w) => `<polyline points="${p}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
    P: p => `<polygon points="${p}" fill="${c}" stroke="${c}" stroke-width="1.5" stroke-linejoin="round"/>`,
    R: (x, y, w, h, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}"/>`,
  });

  // ---------- sign frames: draw the frame and place sym(fg) inside ----------
  function frame(o, sym, symK = 1, dy = 0) {
    const bg = col(o.bg || 'W'), bd = col(o.bd || 'R'), fg = col(o.fg || 'K');
    switch (o.f) {
      case 'tri':
        return `<polygon points="100,10 174,138 26,138" fill="${bd}" stroke="${bd}" stroke-width="6" stroke-linejoin="round"/><polygon points="100,36 151,127 49,127" fill="${bg}"/>` + g(100, 96 + dy, 0.62 * symK, sym(fg));
      case 'dia': {
        const e = o.bd ? bd : '#111';
        return `<polygon points="100,4 171,75 100,146 29,75" fill="${bg}" stroke="${e}" stroke-width="2.5" stroke-linejoin="round"/><polygon points="100,11 164,75 100,139 36,75" fill="none" stroke="${e}" stroke-width="3.5" stroke-linejoin="round"/>` + g(100, 77 + dy, 0.76 * symK, sym(fg));
      }
      case 'sq':
        return `<rect x="30" y="8" width="140" height="134" rx="10" fill="${bg}"${o.bd ? ` stroke="${bd}" stroke-width="9"` : ''}/><rect x="35" y="13" width="130" height="124" rx="7" fill="none" stroke="#fff" stroke-width="2.5"/><polygon points="100,21 160,129 40,129" fill="${col(o.in || 'W')}"/>` + g(100, 95, 0.64 * symK, sym(fg));
      case 'pent':
        return `<polygon points="100,6 166,50 166,142 34,142 34,50" fill="${bg}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>` + g(100, o.txt ? 78 : 88, (o.txt ? 0.6 : 0.72) * symK, sym(fg)) + (o.txt ? T(100, 126, o.txt, 22, '#fff', 100) : '');
      case 'circ':
        return `<circle cx="100" cy="75" r="67" fill="${bg}"${o.bd ? ` stroke="${bd}" stroke-width="11"` : ' stroke="#111" stroke-width="2"'}/>` + g(100, 78, (o.bd ? 0.72 : 0.86) * symK, sym(fg));
      case 'rect': // portrait plate
        return `<rect x="44" y="5" width="112" height="140" rx="7" fill="${bg}" stroke="${o.bd ? bd : '#222'}" stroke-width="${o.bd ? 6 : 2}"/>` + g(100, 72, 0.86 * symK, sym(fg));
      case 'wide': // landscape plate with a small yellow diamond pictogram
        return `<rect x="12" y="14" width="176" height="122" rx="7" fill="${bg}" stroke="#fff" stroke-width="3"/>` + g(100, 75, 0.78, frame({ f: 'dia', bg: '#ffd21f' }, sym));
    }
    return '';
  }
  // optional plate under the sign: { pl:'arrow'|text, pc: plate colour, ptc: text colour }
  function withPlate(o, s) {
    if (!o.pl) return s;
    let p = `<rect x="56" y="112" width="88" height="34" rx="4" fill="${col(o.pc || o.bg || 'Y')}" stroke="#111" stroke-width="2"/>`;
    if (o.pl === 'arrow') p += `<line x1="114" y1="119" x2="92" y2="135" stroke="${col(o.ptc || 'K')}" stroke-width="6" stroke-linecap="round"/><polygon points="84,142 87,124 103,139" fill="${col(o.ptc || 'K')}"/>`;
    else p += T(100, 129, o.pl, 17, col(o.ptc || 'K'), 78);
    return `<g transform="translate(26,0) scale(0.74)">${s}</g>` + post(100, 110, 112) + p;
  }

  // ======================= PEDESTRIANS =======================
  function walker(c, v) {
    const { C, L, P, R } = mk(c);
    if (v === 'legs') // Australian-style pair of walking legs
      return R(-12, -48, 24, 12, 3) + L('-4,-38 -12,-6 -22,20', 15) + L('4,-38 14,-8 26,18', 15) + `<ellipse cx="-18" cy="27" rx="14" ry="6.5" fill="${c}"/><ellipse cx="33" cy="22" rx="14" ry="6.5" fill="${c}" transform="rotate(-18 33 22)"/>`;
    if (v === 'two') return g(-13, 0, 1, walker(c, 'man')) + g(18, 10, 0.72, walker(c, 'man'));
    if (v === 'robe') return C(5, -37, 7.5) + P('-5,-45 15,-45 17,-26') + P('-5,-29 11,-29 17,34 -15,34') + L('2,-22 -11,-8', 6) + L('6,-22 16,-8', 6);
    if (!v) return '';
    let s = C(5, -36, 7.5) + L('3,-25 -1,3', 12) + L('-1,3 -8,19 -17,33', 9) + L('-1,3 10,17 14,35', 9) + L('2,-21 -9,-11 -15,-1', 7) + L('3,-21 12,-9 18,-2', 7);
    if (v === 'woman') s += P('-4,-12 6,-12 17,16 -17,16');
    if (v === 'hat') s += R(-5, -44, 21, 3.5) + R(0, -53, 12, 10, 2);
    return s;
  }
  const zebra = (c, z) => z === 'bars' ? [0, 1, 2, 3, 4].map(i => `<rect x="${-41 + i * 17}" y="40" width="11" height="8" fill="${c}"/>`).join('')
    : z === 'plan' ? [0, 1, 2, 3, 4, 5].map(i => `<rect x="${-34 + i * 12}" y="-40" width="7" height="80" fill="${c}"/>`).join('')
    : z === 'dash' ? [0, 1, 2, 3, 4, 5].map(i => `<rect x="${-40 + i * 14}" y="42" width="8" height="4" fill="${c}"/>`).join('') : '';
  const pedSym = o => c => walker(c, o.fig) + zebra(c, o.z);
  // { t:'sb-ped', f, bg, bd, in, fg, fig, z, txt, pl, pc, ptc }
  A.add('sb-ped', o => {
    let s;
    if (o.f === 'yield') {
      s = `<polygon points="44,6 156,6 100,92" fill="#d42a32" stroke="#d42a32" stroke-width="5" stroke-linejoin="round"/><polygon points="62,17 138,17 100,76" fill="#fff"/>` + (o.txt ? T(100, 32, o.txt, 15, '#111', 46) : '') +
        post(100, 92, 104) + `<rect x="82" y="104" width="36" height="44" rx="3" fill="#d42a32"/>` + g(100, 126, 0.34, walker('#fff', 'man'));
    } else if (o.f === 'beacon') {
      s = `<circle cx="100" cy="30" r="20" fill="${col(o.bg || 'O')}" stroke="#7a4a10" stroke-width="2"/><circle cx="93" cy="23" r="6" fill="#fff8"/>` + [0, 1, 2, 3, 4, 5].map(i => `<rect x="95" y="${50 + i * 16}" width="10" height="16" fill="${i % 2 ? '#fff' : '#111'}" stroke="#111" stroke-width="1"/>`).join('');
    } else s = frame(o, pedSym(o));
    return svg(withPlate(o, s), 'Pedestrian crossing sign');
  });

  // ======================= ANIMALS =======================
  // each animal faces right, fits in about -50..50 x -45..40, ground at y=36
  const ANI = {
    cow: c => { const { E, L, R } = mk(c); return R(-32, -14, 62, 26, 11) + E(36, -4, 8, 11, -25) + L('31,-13 27,-21', 3.5) + L('39,-14 44,-20', 3.5) + L('-24,8 -24,34', 7) + L('-14,8 -14,34', 7) + L('14,8 14,34', 7) + L('23,8 23,34', 7) + L('-31,-8 -37,4 -36,18', 3) + E(4, 13, 7, 4); },
    bison: c => { const { E, L, R } = mk(c); return R(-30, -10, 56, 24, 10) + E(8, -14, 22, 16) + E(32, 4, 10, 12, -15) + E(30, 14, 5, 6) + L('36,-6 40,-12', 3) + L('-22,10 -22,34', 7) + L('-12,10 -12,34', 7) + L('12,10 12,34', 8) + L('22,10 22,34', 8) + L('-29,-4 -36,10', 3); },
    deer: c => { const { E, L } = mk(c); return E(-2, -4, 26, 10, -14) + L('17,-12 29,-28', 8) + E(34, -30, 9, 5, 22) + L('30,-34 26,-46 20,-52', 2.5) + L('26,-45 32,-50', 2.5) + L('34,-34 40,-46 38,-54', 2.5) + L('40,-46 46,-48', 2.5) + L('18,-6 30,2 44,-2', 4.5) + L('16,-2 26,10 40,12', 4.5) + L('-18,2 -32,12 -46,24', 5) + L('-20,0 -36,4 -48,10', 4.5) + L('-24,-10 -30,-16', 4); },
    antelope: c => { const { E, L } = mk(c); return E(-2, -4, 26, 10, -14) + L('17,-12 29,-28', 7) + E(34, -30, 9, 5, 22) + L('30,-34 22,-44 24,-50 18,-56', 3) + L('33,-35 27,-46 30,-52 25,-58', 3) + L('18,-6 30,2 44,-2', 4) + L('16,-2 26,10 40,12', 4) + L('-18,2 -32,12 -46,24', 4.5) + L('-20,0 -36,4 -48,10', 4); },
    moose: c => { const { E, L, P } = mk(c); return E(-6, -4, 28, 13) + E(12, -12, 14, 12) + P('18,-20 28,-22 46,-6 44,4 34,0 24,-8') + E(12, -30, 13, 5, -15) + E(34, -31, 12, 5, 15) + L('-26,4 -28,36', 6) + L('-16,6 -16,36', 6) + L('12,4 14,36', 6) + L('22,2 24,36', 6) + L('34,2 33,10', 4) },
    horse: c => { const { E, L, P } = mk(c); return E(-2, -4, 27, 12) + P('16,-10 26,-32 34,-34 30,-6') + E(37, -27, 11, 6, 32) + P('22,-32 26,-40 29,-33') + L('-22,4 -28,20 -24,34', 5) + L('-14,6 -14,22 -8,34', 5) + L('14,4 20,18 28,24', 5) + L('20,4 22,20 22,34', 5) + L('-28,-8 -38,4 -40,18', 5); },
    rider: c => { const { C, L } = mk(c); return ANI.horse(c) + L('0,-14 2,-38', 9) + C(4, -46, 6.5) + L('0,-14 8,-4 8,6', 5) + L('3,-34 14,-24 22,-26', 4); },
    buggy: c => { const { C, L, R } = mk(c); return g(20, 0, 0.62, ANI.horse(c)) + R(-50, -34, 34, 36, 4) + `<circle cx="-34" cy="22" r="13" fill="none" stroke="${c}" stroke-width="3"/>` + C(-34, 22, 3) + L('-16,-4 12,-4', 3); },
    sheep: c => { const { E, C, L } = mk(c); return C(-20, -6, 12) + C(-6, -12, 13) + C(10, -10, 12) + C(-14, 6, 12) + C(6, 6, 12) + C(18, 0, 10) + E(30, -10, 9, 7, 20) + E(26, -14, 5, 3, -30) + L('-18,12 -18,34', 5) + L('-8,14 -8,34', 5) + L('8,14 8,34', 5) + L('16,12 16,34', 5); },
    ram: c => { const { E, L, R } = mk(c); return R(-30, -12, 56, 24, 11) + E(32, -12, 10, 8, 30) + `<path d="M26,-18 a10,10 0 1 0 -6,14" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>` + L('-22,8 -22,34', 6) + L('-12,8 -12,34', 6) + L('12,8 12,34', 6) + L('20,8 20,34', 6); },
    boar: c => { const { E, L, P } = mk(c); return E(-4, 0, 28, 16) + P('-26,-10 -18,-22 -8,-18 0,-24 10,-18 18,-20 22,-8') + P('18,-12 44,4 40,10 18,12') + P('22,-14 24,-24 30,-14') + L('38,6 34,-2', 2.5) + L('-20,12 -20,32', 7) + L('-10,14 -10,32', 7) + L('10,12 12,32', 7) + L('18,10 20,32', 7) + L('-31,-4 -36,4', 2.5); },
    frog: c => { const { E, C, L } = mk(c); return E(0, 4, 17, 20) + E(0, -16, 13, 10) + C(-8, -24, 5) + C(8, -24, 5) + L('-12,-6 -24,-16 -32,-10', 5) + L('12,-6 24,-16 32,-10', 5) + L('-14,14 -32,6 -36,26 -24,34', 6) + L('14,14 32,6 36,26 24,34', 6); },
    bird: c => { const { E, C, P } = mk(c); return E(0, 2, 20, 7, -8) + P('-6,-2 -30,-36 8,-2') + P('2,2 18,-34 14,4') + C(20, -2, 7) + P('25,-5 36,-1 25,2') + P('-18,2 -36,-4 -34,10'); },
    duck: c => { const { E, C, P } = mk(c); const d = (x, y, k) => g(x, y, k, E(0, 6, 22, 12) + C(18, -10, 9) + P('25,-12 36,-8 25,-5') + P('-20,0 -30,-6 -22,8')); return d(-6, 2, 1) + d(30, 22, 0.42) + d(-38, 26, 0.42); },
    swan: c => { const { E, L, P } = mk(c); return E(-4, 14, 28, 13) + P('-30,10 -42,2 -28,20') + L('16,12 22,-10 14,-24 20,-34', 7) + E(26, -34, 8, 5) + P('32,-36 42,-32 32,-30'); },
    crane: c => { const { E, L, P } = mk(c); return E(-6, -6, 18, 10, -10) + P('-22,-6 -38,6 -18,2') + L('8,-12 16,-36', 3.5) + E(18, -38, 5, 4) + L('21,-39 38,-34', 2.5) + L('-6,2 -8,36', 2.5) + L('-2,2 4,18 0,36', 2.5); },
    peacock: c => { const { E, C, L } = mk(c); let s = ''; for (let i = 0; i < 9; i++) { const a = Math.PI * (1.05 + i * 0.1125), x = (44 * Math.cos(a)).toFixed(1), y = (10 + 44 * Math.sin(a)).toFixed(1); s += L(`0,10 ${x},${y}`, 3) + C(x, y, 5); } return s + E(0, 12, 9, 14) + L('2,0 4,-16', 4) + C(4, -18, 4) + L('-2,24 -4,36', 2.5) + L('2,24 4,36', 2.5); },
    walkbird: c => { const { E, C, L, P } = mk(c); return E(-4, 0, 22, 14, -10) + C(18, -16, 8) + P('24,-18 36,-14 24,-12') + P('-24,-2 -40,-10 -30,6') + L('-6,12 -8,36', 3) + L('2,12 8,24 4,36', 3); },
    ostrich: c => { const { E, L, P } = mk(c); return E(-6, -6, 20, 13) + P('-24,-10 -40,-18 -36,0') + L('10,-12 16,-42', 4.5) + E(19, -44, 6, 3.5) + L('-4,4 0,20 -6,36', 4) + L('2,4 10,20 16,36', 4); },
    guineafowl: c => { const { E, C, L } = mk(c); let s = E(-2, 0, 24, 18) + C(22, -16, 6) + L('14,-10 20,-14', 6) + L('-6,16 -8,34', 3) + L('4,16 6,34', 3); for (const [x, y] of [[-14, -6], [-4, -10], [6, -4], [-10, 6], [2, 6], [12, 4], [-18, 2]]) s += `<circle cx="${x}" cy="${y}" r="2.2" fill="#fff"/>`; return s; },
    camel: c => { const { E, L } = mk(c); return E(0, -4, 26, 11) + E(-4, -15, 14, 11) + L('20,-4 30,-14 34,-28', 7) + E(38, -28, 8, 4) + L('-18,4 -20,36', 5) + L('-10,4 -10,36', 5) + L('12,4 14,36', 5) + L('20,2 22,36', 5) + L('-26,-6 -30,8', 2.5); },
    llama: c => { const { E, L, P } = mk(c); return E(-4, -2, 22, 11) + L('12,-6 20,-34', 8) + E(25, -36, 8, 5) + P('18,-40 18,-48 22,-41') + L('-18,6 -18,36', 4.5) + L('-10,6 -10,36', 4.5) + L('8,6 8,36', 4.5) + L('14,6 14,36', 4.5) + L('-25,-6 -30,-2', 4); },
    elephant: c => { const { E, L } = mk(c); return E(-6, -2, 28, 20) + E(20, -10, 14, 14) + E(12, -8, 9, 14) + L('32,-6 38,8 34,22', 7) + L('-24,10 -24,36', 10) + L('-12,12 -12,36', 10) + L('6,12 6,36', 10) + L('16,10 16,36', 10) + L('-33,-6 -38,6', 2.5); },
    hippo: c => { const { E, C, L } = mk(c); return E(-4, 4, 32, 17) + E(28, 0, 15, 11) + C(22, -12, 3.5) + L('-24,14 -24,34', 9) + L('-12,16 -12,34', 9) + L('10,16 10,34', 9) + L('20,14 20,34', 9); },
    donkey: c => { const { E, L, P } = mk(c); return E(-2, -2, 24, 12) + P('14,-8 22,-26 30,-26 28,-4') + E(34, -22, 11, 6, 40) + P('22,-28 18,-44 26,-30') + P('26,-28 28,-44 30,-28') + L('-18,6 -18,34', 5) + L('-10,6 -10,34', 5) + L('12,6 12,34', 5) + L('18,6 18,34', 5) + L('-26,-6 -30,10', 3); },
    dog: c => { const { E, L, P } = mk(c); return E(-2, -2, 24, 12) + E(24, -16, 11, 8, 10) + P('16,-20 12,-6 20,-10') + P('32,-18 44,-14 44,-8 32,-8') + L('-16,4 -18,32', 5) + L('-8,4 -8,32', 5) + L('10,4 12,32', 5) + L('16,2 18,32', 5) + L('-22,-6 -32,-18', 4); },
    cat: c => { const { E, L, P } = mk(c); return E(-4, 0, 24, 9) + E(24, -8, 10, 9) + P('17,-14 18,-26 25,-17') + P('27,-17 32,-26 32,-13') + L('-16,6 -18,32', 4.5) + L('-8,6 -8,32', 4.5) + L('10,6 12,32', 4.5) + L('16,4 18,32', 4.5) + `<path d="M-26,-2 q-14,-4 -12,-22 q1,-6 6,-6" fill="none" stroke="${c}" stroke-width="4.5" stroke-linecap="round"/>`; },
    bigcat: c => { const { E, L, P } = mk(c); return E(-4, 0, 28, 10) + E(28, -6, 11, 9) + P('20,-12 22,-20 28,-14') + L('-18,6 -22,32', 6) + L('-8,6 -8,32', 6) + L('12,6 14,32', 6) + L('20,4 24,32', 6) + `<path d="M-30,-2 q-14,8 -10,30" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`; },
    lynx: c => { const { E, P } = mk(c); return E(0, 4, 30, 26) + P('-24,-8 -30,-44 -8,-18') + P('24,-8 30,-44 8,-18') + P('-30,-46 -26,-56 -28,-44') + P('30,-46 26,-56 28,-44') + P('-30,14 -44,30 -20,26') + P('30,14 44,30 20,26') + `<circle cx="-11" cy="0" r="4" fill="#fff"/><circle cx="11" cy="0" r="4" fill="#fff"/><polygon points="-5,12 5,12 0,17" fill="#fff"/>`; },
    fox: c => { const { E, L, P } = mk(c); return E(-4, -2, 22, 9) + P('14,-12 22,-20 26,-28 28,-18 44,-8 26,-2') + P('22,-18 18,-30 26,-24') + L('-16,4 -18,32', 4) + L('-8,4 -8,32', 4) + L('10,4 12,32', 4) + L('16,2 18,32', 4) + E(-38, 4, 16, 6, -20); },
    tanuki: c => { const { E, C, L, P } = mk(c); return E(-4, 4, 24, 14) + C(24, -6, 11) + P('16,-14 16,-24 24,-16') + P('26,-16 34,-22 32,-10') + P('32,-6 42,-2 32,2') + L('-18,14 -18,32', 6) + L('-8,16 -8,32', 6) + L('10,14 10,32', 6) + L('16,12 16,32', 6) + E(-32, 8, 13, 8, -20); },
    serow: c => { const { E, L, P } = mk(c); return E(-4, -4, 24, 12) + E(24, -12, 11, 8, 20) + P('20,-18 16,-30 24,-20') + P('24,-18 24,-30 28,-18') + P('28,-4 30,6 24,2') + L('-18,4 -18,34', 5.5) + L('-10,4 -10,34', 5.5) + L('10,4 10,34', 5.5) + L('16,4 16,34', 5.5); },
    ibex: c => { const { E, L } = mk(c); return E(-4, -2, 24, 12) + E(24, -12, 10, 7, 20) + `<path d="M20,-18 q-8,-26 -30,-24" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>` + L('26,-6 26,4', 3) + L('-18,4 -18,34', 5) + L('-10,6 -10,34', 5) + L('10,6 10,34', 5) + L('16,4 16,34', 5); },
    weasel: c => { const { E, L } = mk(c); return E(-6, 4, 28, 7) + E(26, -2, 9, 6) + L('20,-8 22,-12', 4) + L('-32,2 -48,-6', 5) + L('-22,8 -24,22', 4) + L('-12,8 -12,22', 4) + L('8,8 10,22', 4) + L('14,8 16,22', 4); },
    otter: c => { const { E, L, P } = mk(c); return E(-4, 8, 30, 10) + E(28, 2, 10, 8) + P('-30,4 -50,22 -28,14') + L('-20,14 -22,30', 6) + L('-10,16 -10,30', 6) + L('10,16 12,30', 6) + L('18,14 20,30', 6); },
    squirrel: c => { const { E, C, L, P } = mk(c); return E(4, 10, 13, 17, 12) + C(14, -12, 10) + P('10,-20 12,-30 18,-20') + E(-18, -8, 11, 25, -18) + L('16,0 24,4', 4) + L('4,24 16,30', 6); },
    rabbit: c => { const { E, C } = mk(c); return E(-4, 12, 22, 15) + E(18, -4, 11, 9, 20) + E(10, -26, 4.5, 15, -18) + E(18, -26, 4.5, 15, 8) + C(-27, 6, 5) + E(10, 26, 10, 4); },
    bear: c => { const { E, C, L } = mk(c); return E(-4, 0, 30, 17) + E(-8, -10, 18, 12) + E(30, 0, 12, 9) + E(40, 4, 6, 5) + C(26, -10, 4) + L('-24,10 -24,34', 9) + L('-12,12 -12,34', 9) + L('12,12 12,34', 9) + L('22,10 22,34', 9); },
    monkey: c => { const { E, C, L } = mk(c); return E(-2, 0, 20, 10, -12) + C(24, -12, 9) + L('-16,4 -22,18 -18,32', 5) + L('-8,6 -6,32', 5) + L('12,-2 18,14 22,30', 5) + L('6,0 8,18 4,32', 5) + `<path d="M-20,-4 q-18,-6 -14,-24 q4,-10 12,-4" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`; },
    kangaroo: c => { const { E, L, P } = mk(c); return E(0, -6, 14, 24, 35) + E(18, -30, 10, 6, -10) + P('11,-33 10,-46 17,-34') + P('16,-34 19,-47 22,-34') + L('12,-12 24,-6 26,-2', 4) + E(-6, 12, 15, 11, -15) + L('-4,20 6,32 30,33', 7) + L('-14,10 -32,24 -50,32', 8); },
    koala: c => { const { E, C, L } = mk(c); return L('-30,34 34,-28', 6) + E(-2, 10, 17, 21) + C(4, -20, 14) + C(-8, -32, 8) + C(16, -32, 8) + E(10, -14, 4, 6) + L('8,0 24,-14', 7) + L('-6,24 4,18', 7); },
    wombat: c => { const { E, C, L } = mk(c); return E(-4, 8, 32, 20) + E(28, 6, 13, 12) + C(22, -6, 4) + C(30, -6, 4) + L('-22,20 -22,34', 9) + L('-8,22 -8,34', 9) + L('12,22 12,34', 9) + L('22,20 22,34', 9); },
    possum: c => { const { E, C, L, P } = mk(c); return E(-4, 6, 22, 13) + P('14,-4 40,4 16,14') + C(20, -6, 5) + `<path d="M-24,8 q-20,4 -18,22 q2,8 10,4" fill="none" stroke="${c}" stroke-width="4.5" stroke-linecap="round"/>` + L('-14,16 -16,32', 4) + L('10,16 12,32', 4); },
    bandicoot: c => { const { E, L, P } = mk(c); return E(-6, 8, 22, 13) + P('10,0 44,10 12,16') + P('12,0 12,-12 20,-2') + L('-28,8 -46,18', 3.5) + L('-16,18 -20,32', 4) + L('6,18 10,32', 4); },
    anteater: c => { const { E, L, P } = mk(c); return E(-6, 0, 24, 12) + L('14,-2 46,10', 5.5) + P('-26,-6 -46,-24 -42,10') + L('-16,8 -18,32', 6) + L('-8,8 -8,32', 6) + L('8,8 10,32', 6) + L('14,6 16,32', 6); },
    tapir: c => { const { E, L, P } = mk(c); return E(-4, 0, 28, 15) + E(26, -2, 11, 9) + P('34,-4 46,8 42,10 32,4') + L('-20,10 -20,34', 7) + L('-10,12 -10,34', 7) + L('10,12 10,34', 7) + L('18,10 18,34', 7); },
    sloth: c => { const { E, C, L } = mk(c); return L('-34,-36 38,-36', 5) + E(0, -4, 24, 12) + C(26, 2, 9) + L('-18,-8 -24,-34', 4.5) + L('-8,-10 -10,-34', 4.5) + L('12,-10 16,-34', 4.5) + L('20,-8 26,-34', 4.5); },
    crab: c => { const { E, L } = mk(c); return E(0, 8, 24, 14) + L('-16,0 -28,-16', 5) + E(-30, -22, 9, 7, -30) + L('16,0 28,-16', 5) + E(30, -22, 9, 7, 30) + L('-20,10 -36,14 -42,26', 3.5) + L('-18,16 -30,24 -34,34', 3.5) + L('20,10 36,14 42,26', 3.5) + L('18,16 30,24 34,34', 3.5); },
    turtle: c => { const { E, L } = mk(c); return `<path d="M-30,12 a30,26 0 0 1 60,0 z" fill="${c}"/>` + E(36, 6, 9, 7) + L('28,8 32,6', 6) + L('-20,12 -26,24', 7) + L('18,12 24,24', 7) + L('-30,10 -38,14', 4); },
    snake: c => { const { E, L } = mk(c); return L('-44,26 -28,10 -10,26 8,10 26,24 34,4', 8) + E(37, -2, 8, 6, -60); },
    lizard: c => { const { E, L } = mk(c); return E(0, 0, 26, 7) + E(32, -2, 9, 6) + `<path d="M-24,0 q-16,4 -26,18" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>` + L('-14,2 -22,14 -28,12', 4) + L('-12,-2 -20,-14 -26,-12', 4) + L('12,2 20,14 26,14', 4) + L('12,-2 20,-14 26,-14', 4); },
    hedgehog: c => { let p = ''; for (let i = 0; i <= 14; i++) { const a = Math.PI + i * Math.PI / 14, r = i % 2 ? 26 : 36; p += `${(-4 + r * Math.cos(a) * 1.15).toFixed(1)},${(18 + r * Math.sin(a)).toFixed(1)} `; } const { P, L } = mk(c); return P(p) + P('22,6 44,20 22,22') + L('-14,20 -16,32', 5) + L('12,20 14,32', 5); },
    penguin: c => { const { E, C, L, P } = mk(c); return E(0, 4, 13, 28) + C(2, -26, 9) + P('9,-28 20,-24 9,-22') + L('-10,-4 -20,12', 5) + L('10,-4 18,10', 5) + E(-6, 34, 7, 3) + E(8, 34, 7, 3) + `<ellipse cx="3" cy="8" rx="7" ry="20" fill="#fff6"/>`; },
    cassowary: c => { const { E, L, P } = mk(c); return E(-8, -4, 24, 18) + L('8,-12 16,-36', 5) + E(20, -38, 6, 4) + P('16,-42 20,-52 24,-42') + P('-30,-4 -42,6 -26,10') + L('-8,12 -6,24 -12,36', 5) + L('0,12 8,24 12,36', 5); },
    kiwi: c => { const { E, L } = mk(c); return E(-6, 4, 24, 20) + E(14, -6, 9, 8) + L('20,-4 44,16', 3) + L('-6,22 -8,36', 3.5) + L('2,22 6,36', 3.5); },
  };
  // { t:'sb-ani', f, bg, bd, an, fg, pl, pc } ; f:'text'|'diatext' use txt
  A.add('sb-ani', o => {
    let s;
    if (o.f === 'text') {
      const lines = String(o.txt).split('|'), h = 26 + lines.length * 25;
      s = `<rect x="16" y="${75 - h / 2}" width="168" height="${h}" rx="8" fill="${col(o.bg)}" stroke="${col(o.bd || 'K')}" stroke-width="4"/>` + lines.map((t, i) => T(100, 75 + (i - (lines.length - 1) / 2) * 25, t, 21, col(o.fg || 'K'), 146)).join('');
    } else if (o.f === 'diatext') { // yellow diamond with words instead of a picture
      const lines = String(o.txt).split('|');
      s = frame({ f: 'dia', bg: o.bg }, () => '') + lines.map((t, i) => T(100, 75 + (i - (lines.length - 1) / 2) * 21, t, 18, '#111', 80)).join('');
    } else s = frame(o, ANI[o.an] || ANI.cow, o.f === 'tri' ? 1.08 : o.f === 'dia' ? 1.08 : 1, o.f === 'tri' ? 6 : 0);
    return svg(withPlate(o, s), 'Animal warning sign');
  });

  // ======================= RAILWAY =======================
  const RSYM = {
    gate: c => { const { R } = mk(c); return R(-40, -12, 80, 7) + R(-40, 14, 80, 7) + [-36, -20, -4, 12, 28].map(x => R(x, -26, 8, 56, 2)).join(''); },
    steam: c => { const { C, R, P } = mk(c); return R(-36, -6, 50, 22, 4) + R(10, -26, 26, 42, 2) + R(-28, -26, 10, 22) + C(-30, -34, 8) + C(-16, -44, 6) + P('-44,16 -36,4 -36,16') + C(-24, 24, 9) + C(0, 24, 9) + C(24, 24, 9) + `<rect x="15" y="-20" width="16" height="12" fill="#fff"/>`; },
    train: c => { const { R, L } = mk(c); return L('-26,-30 -14,-40 -2,-30', 3) + `<path d="M-44,-28 h66 q22,0 24,30 v14 h-90 z" fill="${c}"/>` + [-38, -22, -6].map(x => `<rect x="${x}" y="-20" width="12" height="12" fill="#fff"/>`).join('') + `<path d="M26,-20 q12,2 14,16 h-14 z" fill="#fff"/>` + R(-48, 22, 96, 5); },
    xbuck: c => { const { L, R } = mk(c); return L('-30,-30 30,22', 9) + L('30,-30 -30,22', 9) + R(-44, 30, 88, 4) + [-36, -18, 0, 18, 36].map(x => R(x - 2, 26, 4, 12)).join(''); },
    plus: c => { const { R } = mk(c); return R(-6, -46, 12, 92) + R(-46, -6, 92, 12) + [-36, -24, 20, 32].map(x => R(x, -16, 4, 32)).join(''); },
    lights: c => { const { C, L, R } = mk(c); return L('-26,-40 26,0', 7) + L('26,-40 -26,0', 7) + R(-3, -20, 6, 60) + R(-26, 6, 52, 6) + C(-26, 20, 9) + C(26, 20, 9) + `<circle cx="-26" cy="20" r="4" fill="#fff"/><circle cx="26" cy="20" r="4" fill="#fff"/>`; },
    slant: c => { const { R } = mk(c); return `<g transform="rotate(-35)">${R(-4, -54, 8, 108)}${R(10, -54, 8, 108)}${[-44, -28, -12, 4, 20, 36].map(y => R(-10, y, 34, 5)).join('')}</g>`; },
    car: c => { const { C, R } = mk(c); return R(-14, -40, 6, 50) + R(-40, -32, 70, 6) + `<path d="M-30,20 l8,-18 h34 l8,18 v12 h-50 z" fill="${c}"/>` + C(-18, 34, 6) + C(14, 34, 6); },
  };
  // crossbuck: { t:'sb-x', a: arm colour, e: edge colour, st:'border'|'ends'|'bands'|'plain'|'outline', n:1|2, ang, tx:[w1,w2], tc, hub, bolt, box, bgsq, e2 }
  const arm = (cx, cy, ang, len, w, fill) => `<rect x="${(cx - len / 2).toFixed(1)}" y="${(cy - w / 2).toFixed(1)}" width="${len.toFixed(1)}" height="${w}" rx="2" fill="${fill}" transform="rotate(${ang} ${cx.toFixed(1)} ${cy.toFixed(1)})"/>`;
  function xArms(cx, cy, ang, len, w, o) {
    const a = col(o.a || 'W'), e = col(o.e || 'R'), st = o.st || 'border', angs = [ang, -ang];
    const each = fn => angs.map(fn).join('');
    let s;
    if (st === 'border') s = each(r => arm(cx, cy, r, len, w, e)) + each(r => arm(cx, cy, r, len - 9, w - 9, a));
    else if (st === 'outline') s = each(r => arm(cx, cy, r, len, w, e)) + each(r => arm(cx, cy, r, len - 6, w - 6, a));
    else if (st === 'ends') s = each(r => arm(cx, cy, r, len, w, e)) + each(r => arm(cx, cy, r, len * 0.46, w, a));
    else if (st === 'bands') {
      s = each(r => arm(cx, cy, r, len, w, e));
      const nb = 7, seg = len / nb;
      for (const r of angs) for (let i = 1; i < nb; i += 2) { const rad = r * Math.PI / 180, off = -len / 2 + seg * (i + 0.5); s += arm(cx + Math.cos(rad) * off, cy + Math.sin(rad) * off, r, seg, o.e2 ? w : w - 5, a); }
    } else s = each(r => arm(cx, cy, r, len, w, a)) + (o.e ? each(r => `<rect x="${cx - len / 2}" y="${cy - w / 2}" width="${len}" height="${w}" rx="2" fill="none" stroke="${e}" stroke-width="2.5" transform="rotate(${r} ${cx} ${cy})"/>`) : '');
    if (o.tx) {
      const tc = col(o.tc || 'K');
      const split = t => { const sp = t.indexOf(' '); if (sp > 0) return [t.slice(0, sp), t.slice(sp + 1)]; const m = Math.ceil(t.length / 2); return [t.slice(0, m), t.slice(m)]; };
      s += o.tx.map((t, i) => split(t).map((h, j) => `<text x="${(cx + (j ? 1 : -1) * len * 0.27).toFixed(1)}" y="${(cy + w * 0.27).toFixed(1)}" text-anchor="middle" font-size="${(w * 0.66).toFixed(1)}" fill="${tc}" ${FONT} textLength="${(len * 0.34 * Math.min(1, h.length / 5)).toFixed(1)}" lengthAdjust="spacingAndGlyphs" transform="rotate(${i ? ang : -ang} ${cx} ${cy})">${esc(h)}</text>`).join('')).join('');
    }
    return s;
  }
  A.add('sb-x', o => {
    const slim = (o.ang || 33) > 45, ang = o.ang || 33, two = o.n === 2;
    let s = '';
    if (o.box) {
      s += post(100, 100) + `<rect x="18" y="${two ? 10 : 24}" width="164" height="${two ? 124 : 96}" rx="6" fill="${col(o.box)}" stroke="#333" stroke-width="3"/>`;
      return svg(s + xArms(100, two ? 52 : 72, 28, 140, 20, o), 'Railway crossing sign');
    }
    const cy = two ? (slim ? 50 : 52) : (slim ? 70 : 64), len = slim ? 128 : 172, w = o.tx ? 30 : (slim ? 22 : 26);
    if (o.bgsq) s += post(100, cy) + `<rect x="18" y="${cy - 60}" width="164" height="120" rx="8" fill="${col(o.bgsq)}" stroke="#fff" stroke-width="3"/>`;
    else s += post(100, cy);
    s += xArms(100, cy, ang, len, w, o);
    if (two) {
      const apex = cy + (slim ? 50 : 38), half = slim ? 46 : 66, x0 = -w * 0.35, ac = col(o.a || 'W'), ec = col(o.e || 'R'), st = o.st || 'border';
      const hr = (r, x, L, W, fill) => `<rect x="${x.toFixed(1)}" y="${(-W / 2).toFixed(1)}" width="${L.toFixed(1)}" height="${W}" fill="${fill}" transform="translate(100 ${apex}) rotate(${r})"/>`;
      const rots = [ang, 180 - ang], both = fn => rots.map(fn).join('');
      s += both(r => hr(r, x0, half - x0, w, st === 'plain' ? ac : ec));
      if (st === 'border') s += both(r => hr(r, x0 + 4.5, half - x0 - 9, w - 9, ac));
      else if (st === 'ends') s += both(r => hr(r, x0, half * 0.45 - x0, w, ac));
      else if (st === 'bands') { const seg = (half - x0) / 4; s += both(r => hr(r, x0 + seg, seg, w - 5, ac) + hr(r, x0 + seg * 3, seg, w - 5, ac)); }
    }
    if (o.hub) s += `<rect x="89" y="${cy - 11}" width="22" height="22" fill="${col(o.hub)}" stroke="#555" stroke-width="2" transform="rotate(45 100 ${cy})"/>`;
    if (o.bolt) s += `<polygon points="106,${cy + 22} 88,${cy + 48} 99,${cy + 48} 92,${cy + 72} 114,${cy + 42} 102,${cy + 42} 110,${cy + 22}" fill="#d42a32" stroke="#fff" stroke-width="2"/>`;
    return svg(s, 'Railway crossing sign');
  });
  // warning sign with a railway pictogram: { t:'sb-rw', f, bg, bd, sym, fg, pl, pc }
  A.add('sb-rw', o => svg(withPlate(o, frame(o, RSYM[o.sym] || RSYM.gate, o.sym === 'plus' || o.sym === 'slant' ? 0.9 : 1)), 'Railway warning sign'));
  // countdown boards: { t:'sb-cd', bg, sc }
  A.add('sb-cd', o => {
    const bg = col(o.bg || 'W'), sc = col(o.sc || 'R');
    let s = '';
    [3, 2, 1].forEach((n, i) => {
      const x = 32 + i * 54, y = 14, w = 28, h = 122, id = A.uid();
      s += `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/></clipPath><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${bg}"/><g clip-path="url(#${id})">`;
      for (let k = 0; k < n; k++) { const yy = y + 48 + k * 24 - (n - 1) * 12; s += `<polygon points="${x - 2},${yy + 12} ${x + w + 2},${yy - 10} ${x + w + 2},${yy + 2} ${x - 2},${yy + 24}" fill="${sc}"/>`; }
      s += `</g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="none" stroke="#333" stroke-width="2"/>`;
    });
    return svg(s, 'Railway countdown markers');
  });
  // round advance sign: { t:'sb-disc', bg, l, r }
  A.add('sb-disc', o => svg(post(100, 130) + `<circle cx="100" cy="68" r="62" fill="${col(o.bg || 'Y')}" stroke="#111" stroke-width="4"/><line x1="60" y1="28" x2="140" y2="108" stroke="#111" stroke-width="10"/><line x1="140" y1="28" x2="60" y2="108" stroke="#111" stroke-width="10"/>` + T(64, 68, o.l, 26, '#111', 34) + T(136, 68, o.r, 26, '#111', 34), 'Railway advance sign'));
  // stacked Stop / Look / Listen discs
  A.add('sb-sll', () => {
    const oct = (cx, cy, r) => { const p = []; for (let i = 0; i < 8; i++) { const an = Math.PI / 8 + i * Math.PI / 4; p.push((cx + r * Math.cos(an)).toFixed(1) + ',' + (cy + r * Math.sin(an)).toFixed(1)); } return p.join(' '); };
    return svg(post(100, 20) + `<polygon points="${oct(100, 25, 23)}" fill="#d42a32" stroke="#fff" stroke-width="2.5"/>` + T(100, 25, 'STOP', 13, '#fff', 34) + `<circle cx="100" cy="74" r="23" fill="#1f5fbf" stroke="#fff" stroke-width="2.5"/>` + T(100, 74, 'LOOK', 13, '#fff', 34) + `<circle cx="100" cy="123" r="23" fill="#d42a32" stroke="#fff" stroke-width="2.5"/>` + T(100, 123, 'LISTEN', 11, '#fff', 36), 'Stop Look Listen signs');
  });
  // plain text sign: { t:'sb-txt', bg, fg, bd, txt:'line|line', shape, fs }
  A.add('sb-txt', o => {
    const lines = String(o.txt).split('|'), n = lines.length, fs = o.fs || (n > 3 ? 18 : 22), h = 22 + n * fs * 1.15;
    let s = o.shape === 'circ' ? `<circle cx="100" cy="75" r="66" fill="${col(o.bg)}" stroke="${col(o.bd || 'K')}" stroke-width="4"/>`
      : `<rect x="16" y="${(75 - h / 2).toFixed(1)}" width="168" height="${h.toFixed(1)}" rx="7" fill="${col(o.bg)}" stroke="${col(o.bd || 'K')}" stroke-width="4"/>`;
    s += lines.map((t, i) => T(100, 75 + (i - (n - 1) / 2) * fs * 1.15, t, fs, col(o.fg || 'K'), o.shape === 'circ' ? 100 : 148)).join('');
    return svg(s, 'Text sign');
  });

  // ---------- art builders (fixed key order) ----------
  const ped = (f, bg, bd, inn, fg, fig, z, x = {}) => ({ t: 'sb-ped', f, bg, bd, in: inn, fg, fig, z, txt: x.txt, pl: x.pl, pc: x.pc, ptc: x.ptc });
  const ani = (f, bg, bd, an, x = {}) => ({ t: 'sb-ani', f, bg, bd, an, fg: x.fg, pl: x.pl, pc: x.pc });
  const rw = (f, bg, bd, sym, x = {}) => ({ t: 'sb-rw', f, bg, bd, sym, fg: x.fg, pl: x.pl, pc: x.pc });
  const X = (a, e, st, n, x = {}) => ({ t: 'sb-x', a, e, st, n, ang: x.ang, tx: x.tx, hub: x.hub, bolt: x.bolt, box: x.box, bgsq: x.bgsq, e2: x.e2 });
  const TX = (bg, fg, bd, txt, x = {}) => ({ t: 'sb-txt', bg, fg, bd, txt, shape: x.shape, fs: x.fs });
  const it = (c, art, n, tier = 1) => ({ c, art: JSON.parse(JSON.stringify(art)), n, tier });

  // ======================= DECK: pedestrian crossings =======================
  const BLUE = '#1f5fbf', Y = '#ffd21f', FL = '#c8f526', AMB = '#f2a31b';
  FM_CLUE_SET({
    id: 'pedestrian', name: 'Pedestrian crossing signs', section: 'Signs', icon: '🚶',
    desc: 'Blue square, red triangle, yellow diamond or something stranger: how countries mark a crossing.',
    guessQ: 'Which country uses this pedestrian crossing sign?', spotQ: 'Which pedestrian crossing sign is from {c}?',
    items: [
      it('gh ke ng rw re sn st kh id il jo kz kg la lb mo mn om ps ru sg lk th vn al ad at by be ba bg hr cy cz dk ee fo fi fr ge de gr hu is it xk lv li lt lu mt mc me nl mk no pl pt ro sm rs sk si es se ch tr ua ax cw gl pm bd ls', ped('sq', BLUE, null, 'W', 'K', 'man', 'bars'),
        'The standard blue square with a white triangle and a walker on zebra stripes: all over Europe and in many countries that follow European rules.'),
      it('bw sz gh ke ls mg na ng rw re sn za st tn ug bd bt hk in il jo kz kg la lb mn np om pk sg tw ae vn al ad be bg hr cy cz ee fo fr ge gi hu it je lv lt lu mt mc nl mk pt ro sm rs sk si es ch tr bm cw gl pm ar bo', ped('tri', 'W', 'R', null, 'K', 'man', 'bars'),
        'Red-bordered triangle with a walker on stripes: "crossing ahead" across Europe, Africa, the Middle East and South Asia, plus Argentina.'),
      it('es gb im gi', ped('tri', 'W', 'R', null, 'K', 'man', null), 'Walker with no stripes underfoot: Spain and the UK use it for "pedestrians in the road". (A UK zebra crossing has no sign at all, only beacons.)', 2),
      it('fi pl gr mk se kr ae', ped('tri', Y, 'R', null, 'K', 'man', 'bars'), 'Yellow-filled red triangle: Finland, Sweden, Poland, Greece and North Macedonia keep yellow warning signs, and so does South Korea.'),
      it('bw sz za', ped('tri', BLUE, 'R', null, 'W', 'man', 'bars'), 'Red triangle with a blue inside and a white walker: southern Africa (Botswana, Eswatini, South Africa).', 2),
      it('qa', ped('tri', 'W', 'R', null, 'K', 'robe', 'bars'), 'Qatar draws its walker in a long robe and headdress.', 2),
      it('qa', ped('sq', BLUE, null, 'W', 'K', 'robe', 'bars'), 'Qatar again: the robed walker on the blue square.', 2),
      it('se', ped('sq', BLUE, null, 'W', 'K', 'woman', 'bars'), 'Sweden also has a version with a walker in a skirt.', 3),
      it('es is', ped('sq', BLUE, null, Y, 'K', 'man', 'bars'), 'Blue square with a yellow or fluorescent triangle: Spain and Iceland.', 2),
      it('ie mn', ped('sq', BLUE, FL, 'W', 'K', 'man', 'bars'), 'Blue square inside a bright yellow-green frame: Ireland and Mongolia.', 3),
      it('ch', ped('sq', BLUE, null, 'W', 'K', 'man', 'bars', { pl: '2x', pc: BLUE, ptc: 'W' }), 'Switzerland adds a "2x" plate when the crossing is split by a refuge island.', 3),
      it('la', ped('sq', BLUE, null, 'W', 'K', 'man', 'bars', { pl: 'ທາງຂ້າມ', pc: BLUE, ptc: 'W' }), 'Laos: the blue square with a plate in Lao script.', 3),
      it('tr', ped('sq', Y, null, 'W', 'K', 'man', 'bars', { pl: 'Öncelik Yayaların', pc: Y }), 'Turkey: a yellow version saying "Öncelik Yayaların" (pedestrians have priority).', 3),
      it('jp', ped('pent', BLUE, null, null, 'W', 'hat', 'bars'), 'Japan: a blue house-shaped sign with a white walker wearing a hat.', 2),
      it('kr', ped('pent', BLUE, null, null, 'W', 'two', null, { txt: '횡단보도' }), 'South Korea: a blue pentagon with two white walkers and the word 횡단보도 (crosswalk).'),
      it('mt', ped('rect', 'W', null, null, 'K', 'man', 'bars'), 'Malta: a plain white rectangle with a black walker on stripes.', 3),
      it('na za ae', ped('yield', null, null, null, null, null, null), 'A yield sign over a small red walker plate (give way to pedestrians): Namibia, South Africa, UAE.', 2),
      it('qa', ped('yield', null, null, null, null, null, null, { txt: 'افسح' }), 'Qatar: the yield triangle carries the Arabic word for "give way" above the walker plate.', 3),
      it('hk sg gi ie im je mt gb nz', ped('beacon', 'O', null, null, null, null, null), 'Belisha beacon: an orange globe on a black-and-white pole marks zebra crossings in the UK and places with British roots.'),
      it('kh in id my lk th cr do gt mx pa pr vi as gu us ca bo br cl ec py pe uy ar', ped('dia', Y, null, null, 'K', 'man', null), 'Yellow diamond with a walker: the Americas, plus Malaysia, Thailand, Indonesia, Cambodia and Sri Lanka.'),
      it('br cl ec bo id my ie th', ped('dia', Y, null, null, 'K', 'man', 'bars'), 'Yellow diamond with the walker on zebra stripes: Brazil, Chile, Ecuador, Malaysia (and Ireland).'),
      it('lk pa id pe', ped('dia', AMB, null, null, 'K', 'man', null), 'Deep orange-amber diamond: Sri Lanka, Panama and parts of Indonesia.', 2),
      it('us pr co mp', ped('dia', FL, null, null, 'K', 'man', null), 'Fluorescent yellow-green diamond: the US (with Puerto Rico and the Northern Marianas) and Colombia.'),
      it('us pr mp', ped('dia', FL, null, null, 'K', 'man', null, { pl: 'arrow', pc: FL }), 'Fluorescent diamond with a down-left arrow plate: "the crossing is right here" in the US system.'),
      it('us mp', ped('dia', FL, null, null, 'K', 'man', null, { pl: 'AHEAD', pc: FL }), 'Fluorescent diamond with an AHEAD plate: US advance warning.', 2),
      it('gu', ped('dia', Y, null, null, 'K', 'man', null, { pl: 'PED XING', pc: Y }), 'Guam: yellow diamond with a PED XING plate.', 3),
      it('us', TX(Y, 'K', 'K', 'PED XING'), '"PED XING" text sign: a very American abbreviation.', 3),
      it('us', TX(FL, 'K', 'K', 'STATE LAW|YIELD TO|PEDESTRIANS', { fs: 18 }), 'In-street "STATE LAW: YIELD TO PEDESTRIANS" sign on the centre line: US.', 2),
      it('pa ca', ped('dia', 'W', null, null, 'K', 'man', null), 'A white diamond with a black walker: Panama and Prince Edward Island.', 3),
      it('my', ped('pent', Y, null, null, 'K', 'two', 'bars'), 'Malaysia: a yellow pentagon with walkers on stripes, near schools.', 3),
      it('ph', ped('circ', FL, null, null, 'K', 'man', null), 'Philippines: a fluorescent yellow-green circle with a black walker.', 2),
      it('ca', ped('rect', 'W', null, null, 'K', 'man', 'dash'), 'Canada: a white square regulatory sign with a walker over a dashed line (BC, the Prairies, Atlantic Canada, the North).'),
      it('ca', ped('rect', 'K', null, null, 'W', 'man', 'dash'), 'Canada: the reversed version, a white walker on black (Manitoba, Nova Scotia, Newfoundland).', 2),
      it('ca', TX('W', 'K', 'K', 'PEDESTRIAN|✕|PIÉTONS'), 'Canada (Alberta, Ontario): white sign with a big X and PEDESTRIAN, bilingual in places.', 3),
      it('ca', ped('rect', 'W', null, null, 'K', 'two', 'dash', { pl: 'arrow', pc: 'W' }), 'Quebec: two walkers over the dashed line with an arrow plate.', 3),
      it('ca', TX('W', 'R', 'R', 'Pedestrian|Crossing'), 'Newfoundland: white board with red "Pedestrian Crossing" lettering.', 3),
      it('ca', ped('dia', FL, null, null, 'K', 'two', null), 'Ontario and Alberta: fluorescent diamond with two walkers (school crossing).', 3),
      it('au cx', ped('circ', Y, null, null, 'K', 'legs', null), 'Australia: a round yellow sign showing just a pair of walking legs (also on Christmas Island).'),
      it('au', ped('circ', FL, 'O', null, 'K', 'legs', null), 'Queensland: the legs sign inside a thick orange ring.', 2),
      it('au', ped('dia', Y, null, null, 'K', 'legs', null), 'Australia: yellow diamond with the walking legs, often with an arrow.', 2),
      it('au', TX(FL, 'K', 'K', 'CROSSING|AHEAD'), 'Australia: fluorescent "CROSSING AHEAD" board.', 3),
      it('au', TX(Y, 'K', 'K', 'WATCH OUT|FOR|PEDESTRIANS'), 'Australia: "WATCH OUT FOR PEDESTRIANS".', 3),
      it('nz', ped('dia', FL, null, null, 'K', null, 'plan'), 'New Zealand: a fluorescent diamond showing zebra stripes seen from above.', 2),
      it('br', ped('wide', BLUE, null, null, 'K', 'man', 'bars', { pl: 'arrow', pc: BLUE, ptc: 'W' }), 'Brazil: a blue board carrying a small yellow diamond walker, with an arrow.', 3),
      it('ec', TX(BLUE, 'W', 'W', 'CRUCE|PEATONAL'), 'Ecuador: blue "CRUCE PEATONAL" sign.', 3),
      it('sg', TX('W', 'K', 'K', 'Raised|Zebra|Crossing'), 'Singapore: a "Raised Zebra Crossing" plate (signs in English).', 3),
      it('pn', TX('W', 'R', 'R', 'GIVE|WAY'), 'Pitcairn: a plain GIVE WAY board at the island\'s crossing.', 3),
    ],
  });

  // ======================= DECK: animal warning signs (takes over "warning") =======================
  const TRI = (an, x) => ani('tri', 'W', 'R', an, x);
  const TRIY = (an, x) => ani('tri', Y, 'R', an, x);
  const DIA = (an, x) => ani('dia', Y, null, an, x);
  const JP = an => ani('dia', AMB, '#3a2a10', an);
  const TXTA = (bg, fg, bd, txt) => ({ t: 'sb-ani', f: 'text', bg, bd, fg, txt });
  const DTX = txt => ({ t: 'sb-ani', f: 'diatext', bg: Y, txt });
  FM_CLUE_SET({
    id: 'warning', name: 'Animal warning signs', section: 'Signs', icon: '🦌',
    desc: 'Which animal, and on what kind of sign: red triangle, yellow diamond or Japanese orange.',
    guessQ: 'Which country has this animal warning sign?', spotQ: 'Which animal warning sign would you see in {c}?',
    items: [
      // red triangles (Europe, Africa, Asia)
      it('bw sn za kz mn om ru at be hr ge de it je li lt me pt ro si es tr gb ad', TRI('cow'), 'Cattle in a red triangle: the most common animal sign in Europe and much of Africa and Asia.'),
      it('at be hr de hu it li lu pt ro rs si es gb mn', TRI('deer'), 'Leaping deer in a red triangle: the standard European wildlife warning.'),
      it('no', TRI('moose'), 'Norway: a moose in a red triangle.'),
      it('se fi', TRIY('moose'), 'Moose on a yellow-filled triangle: Sweden and Finland.'),
      it('se pl hr', TRIY('deer'), 'Deer on a yellow-filled triangle: Sweden, Poland, and old signs in Croatia.', 2),
      it('pl gr', TRIY('cow'), 'Cattle on a yellow triangle: Poland and Greece.', 2),
      it('se ax', TRIY('rider'), 'Horse and rider on yellow: Sweden and Åland.', 2),
      it('se', TRIY('frog'), 'Sweden: a frog on the yellow triangle.', 3),
      it('dk no gb bm', TRI('rider'), 'Horse and rider in a red triangle: Denmark, Norway, the UK and Bermuda.'),
      it('za gb', TRI('horse'), 'A horse with no rider: South Africa and the UK (wild ponies).', 2),
      it('gb', TRI('buggy'), 'UK: horse-drawn vehicle.', 3),
      it('no gb', TRI('sheep'), 'Sheep in a red triangle: Norway and the UK.', 2),
      it('hr tr gb', TRI('boar'), 'Wild boar: Croatia, Turkey and the UK.', 2),
      it('ee de je pt gb', TRI('frog'), 'Frog or toad crossing: Estonia, Germany, Jersey, Portugal and the UK.', 2),
      it('at', ani('tri', 'W', '#2fa58a', 'frog'), 'Austria: temporary toad-migration sign with a green border.', 3),
      it('hr gb', TRI('duck'), 'Ducks or other birds: Croatia and the UK.', 3),
      it('jo om qa ae', TRI('camel'), 'Camel in a red triangle: Jordan, Oman, Qatar and the UAE.'),
      it('bw in', TRI('elephant'), 'Elephant in a red triangle: Botswana and India.'),
      it('za', TRI('hippo'), 'South Africa: hippo crossing.', 3),
      it('za', TRI('antelope'), 'South Africa: antelope (kudu) crossing.', 2),
      it('na', TRI('guineafowl'), 'Namibia: guineafowl.', 3),
      it('na', TRI('ostrich'), 'Namibia: ostrich.', 3),
      it('st', TRI('donkey'), 'São Tomé: a donkey.', 3),
      it('tw', TRI('monkey'), 'Taiwan: monkey crossing (macaques).', 3),
      it('vn', ani('tri', 'W', '#6b7480', 'monkey'), 'Vietnam: monkey crossing on a grey-edged triangle.', 3),
      it('tw', TRI('dog'), 'Taiwan: dog crossing.', 3),
      it('tw mt', TRI('cat'), 'Cat crossing: Taiwan and Malta.', 3),
      it('tw', TRI('crab'), 'Taiwan: crab crossing on coastal roads.', 3),
      it('mt gb', TRI('hedgehog'), 'Hedgehog: Malta and the UK.', 3),
      it('gb', TRI('otter'), 'UK: otter.', 3),
      it('gb', TRI('squirrel'), 'UK: red squirrel.', 3),
      it('gb', TRI('rabbit'), 'UK: rabbit.', 3),
      it('pt', TRI('lynx'), 'Portugal: Iberian lynx.', 3),
      it('sj', TRI('bear'), 'Svalbard: polar bear.', 2),
      it('mn', TRI('ibex'), 'Mongolia: ibex.', 3),
      it('de', ani('rect', 'W', null, 'frog'), 'Germany: a white plate with a big toad (amphibian migration).', 3),
      it('lu', ani('rect', '#3f9e3a', 'W', 'frog', { fg: 'W' }), 'Luxembourg: green "PASST OP!" frog plate.', 3),
      // yellow diamonds (Americas, Oceania, SE Asia, Ireland)
      it('ie us ca au br co ec cl ar lk th', DIA('cow'), 'Cattle on a yellow diamond: the Americas, Australia, Ireland, Sri Lanka, Thailand.'),
      it('ie us ca au br pa', DIA('deer'), 'Leaping deer on a yellow diamond: North America, Australia, Ireland, Brazil.'),
      it('ie', DIA('sheep'), 'Ireland: sheep on a yellow diamond (Ireland is the only European country with diamond warning signs).', 2),
      it('us ca', DIA('bison'), 'Bison or other bovine: US and Canada.', 2),
      it('us ca', DIA('ram'), 'Bighorn sheep: western US and Canada.', 2),
      it('us ca au', DIA('rider'), 'Horse and rider on a diamond: US, Canada, Australia.', 2),
      it('us', DIA('buggy'), 'US: horse and buggy (Amish country).', 2),
      it('us', DIA('horse'), 'US: horse.', 3),
      it('us ca mx', DIA('bear'), 'Bear on a yellow diamond: US, Canada, Mexico.', 2),
      it('us ca au nz', DIA('duck'), 'Ducks or geese crossing: North America, Australia, New Zealand.', 2),
      it('us', DIA('otter'), 'US: otter crossing.', 3),
      it('us', DTX('MOOSE|CROSSING'), 'US: "MOOSE CROSSING" text diamond.', 3),
      it('us', DTX('PANTHER|CROSSING'), 'Florida: "PANTHER CROSSING".', 3),
      it('us', DTX('CROCODILE|CROSSING'), 'Florida: "CROCODILE CROSSING".', 3),
      it('ca', DTX('PLEASE|BRAKE FOR|SNAKES'), 'Canada: "PLEASE BRAKE FOR SNAKES".', 3),
      it('ca', DTX('TURTLE|CROSSING'), 'Canada (Ontario): turtle crossing.', 3),
      it('us au', DIA('snake'), 'Snake on a yellow diamond: US and Australia.', 3),
      it('au', DIA('kangaroo'), 'Kangaroo on a yellow diamond: Australia.'),
      it('au', DIA('koala'), 'Australia: koala.', 2),
      it('au', DIA('wombat'), 'Australia: wombat.', 2),
      it('au co', DIA('possum'), 'Possum: Australia (and an opossum in Colombia).', 3),
      it('au', DIA('bandicoot'), 'Australia: bandicoot.', 3),
      it('au co', DIA('lizard'), 'Lizard: an Australian bobtail, or an iguana in Colombia.', 3),
      it('au', DIA('cassowary'), 'Queensland: cassowary.', 2),
      it('au', DIA('turtle'), 'Australia: turtle.', 3),
      it('au nz', DIA('penguin'), 'Penguin crossing: New Zealand and southern Australia.', 2),
      it('nz', DIA('kiwi'), 'New Zealand: kiwi.', 2),
      it('nz', DIA('walkbird'), 'New Zealand: native ground birds (pūkeko, weka, takahē).', 2),
      it('nz', DIA('bird', { pl: 'SLOW', pc: Y }), 'New Zealand: "SLOW FOR KERERU" (wood pigeon).', 3),
      it('au', DTX('POSSUMS|NEXT 1KM'), 'Australia: "POSSUMS NEXT 1KM".', 3),
      it('au', TXTA('W', '#2c7a3b', '#2c7a3b', 'CARE FOR OUR|WILDLIFE'), 'Australia: green-and-white "CARE FOR OUR WILDLIFE" sign.', 3),
      it('id th', DIA('elephant'), 'Elephant on a yellow diamond: Indonesia (Sumatra) and Thailand.', 2),
      it('th', TXTA(Y, 'K', 'K', 'ระวังช้าง|CAUTION ELEPHANT'), 'Thailand: yellow board "caution, elephant crossing" in Thai and English.', 3),
      it('cx', DIA('crab'), 'Christmas Island: red crab migration.', 2),
      it('cr', DIA('sloth'), 'Costa Rica: sloth.', 3),
      it('bo pe cl', DIA('llama'), 'Llama or guanaco: Bolivia, Peru and northern Chile.', 2),
      it('cl', DIA('cat'), 'Chile: kodkod (small wild cat).', 3),
      it('co', DIA('bigcat'), 'Colombia: jaguar crossing.', 3),
      it('co', DIA('squirrel'), 'Colombia: squirrel.', 3),
      it('co', DIA('anteater'), 'Colombia: anteater.', 3),
      it('ar', DIA('tapir'), 'Argentina: tapir.', 3),
      // Japan: orange-yellow diamonds with a huge variety of animals
      it('jp', JP('boar'), 'Japan: wild boar on an orange-yellow diamond, very common in the west.'),
      it('jp', JP('tanuki'), 'Japan: tanuki (raccoon dog).'),
      it('jp', JP('deer'), 'Japan: sika deer (Hokkaido, Nara and elsewhere).'),
      it('jp', JP('cow'), 'Japan: cattle, mostly Hokkaido and Kyushu.'),
      it('jp', JP('horse'), 'Japan: horses (often Hokkaido).'),
      it('jp', JP('bear'), 'Japan: bear (Hokkaido, Tohoku).'),
      it('jp', JP('monkey'), 'Japan: macaque.'),
      it('jp', JP('fox'), 'Japan: fox, mostly Hokkaido.'),
      it('jp', JP('squirrel'), 'Japan: squirrel.', 2),
      it('jp', JP('rabbit'), 'Japan: rabbit.', 2),
      it('jp', JP('serow'), 'Japan: serow (mountain goat-antelope).', 2),
      it('jp', JP('cat'), 'Japan: cat (including the Iriomote and Tsushima wild cats).', 2),
      it('jp', JP('weasel'), 'Japan: weasel.', 3),
      it('jp', JP('frog'), 'Japan: frog.', 3),
      it('jp', JP('lizard'), 'Japan (Okinawa): newt.', 3),
      it('jp', JP('crab'), 'Japan: crab or hermit crab.', 3),
      it('jp', JP('turtle'), 'Japan (Okinawa): turtle.', 3),
      it('jp', JP('duck'), 'Japan: ducks (spot-billed duck families).', 3),
      it('jp', JP('crane'), 'Japan: crane, stork or egret (red-crowned cranes in Hokkaido).', 2),
      it('jp', JP('swan'), 'Japan: swan.', 3),
      it('jp', JP('peacock'), 'Japan: peacock.', 3),
      it('jp', JP('walkbird'), 'Japan (Okinawa, Amami): Okinawa rail or Amami woodcock.', 3),
    ],
  });

  // ======================= DECK: railway crossings =======================
  const TW = { gate: rw('tri', 'W', 'R', 'gate'), steam: rw('tri', 'W', 'R', 'steam'), train: rw('tri', 'W', 'R', 'train') };
  const TY = { gate: rw('tri', Y, 'R', 'gate'), steam: rw('tri', Y, 'R', 'steam') };
  const DG = sym => rw('dia', Y, null, sym);
  FM_CLUE_SET({
    id: 'railway', name: 'Railway crossing signs', section: 'Signs', icon: '🚂',
    desc: 'Crossbucks, gates, steam trains and countdown boards.',
    guessQ: 'Which country has this railway crossing sign?', spotQ: 'Which railway crossing sign would you see in {c}?',
    items: [
      // crossbucks (saltires)
      it('bw sz ls na za il kz kg mn ru lk dk ee ge im it lv lt nl ro rs es tr ua gb ar cz pt bg al', X('W', 'R', 'border', 1), 'White saltire with a red border: the usual European-style crossbuck for a single track.'),
      it('bw sz na za il kz kg ru dk ee ge lv lt ro rs es tr ua cz', X('W', 'R', 'border', 2), 'The same crossbuck with a lower chevron added: two or more tracks.'),
      it('at ch li hu al', X('W', 'R', 'border', 1, { ang: 58 }), 'A tall, narrow saltire: Austria, Switzerland, Liechtenstein, Hungary, Albania.', 2),
      it('at hu li', X('W', 'R', 'border', 2, { ang: 58 }), 'Tall narrow saltire with the extra lower chevron: Austria, Hungary, Liechtenstein.', 3),
      it('de', X('W', 'R', 'bands', 1, { ang: 58, bolt: 1 }), 'Germany: a narrow red-and-white striped cross; a lightning bolt marks overhead electric lines.', 2),
      it('be pl kh', X('W', 'R', 'bands', 1), 'Red and white blocks along each arm: Belgium, Poland, Cambodia.'),
      it('be pl', X('W', 'R', 'bands', 2), 'Striped crossbuck with the extra chevron: Belgium and Poland.', 2),
      it('gh hr my mk no', X('W', 'R', 'ends', 1), 'White centre with red ends: Ghana, Croatia, Malaysia, North Macedonia, Norway.', 2),
      it('no', X('W', 'R', 'ends', 2), 'Norway: red-ended crossbuck with the lower chevron.', 3),
      it('fi hr gr mk pt', X(Y, 'R', 'border', 1), 'Yellow saltire with a red border: Finland, Greece, North Macedonia and some in Croatia.'),
      it('fi', X(Y, 'R', 'border', 2), 'Finland: the yellow crossbuck doubled for two tracks.', 2),
      it('se', X(Y, 'R', 'border', 1, { hub: '#9aa1a8' }), 'Sweden: yellow arms with red edges around a grey centre plate.'),
      it('sk si rs', X('W', 'R', 'outline', 1, { box: 'W' }), 'A red-outlined cross on a white rectangular board: Slovakia, Slovenia, Serbia.', 2),
      it('cz sk', X(Y, 'R', 'outline', 1, { box: Y }), 'The yellow-board version (temporary or older): Czechia and Slovakia.', 3),
      it('si', X('W', 'R', 'ends', 1, { box: 'W' }), 'Slovenia (old): white board with a red-tipped cross.', 3),
      it('tw jp kr', X(Y, 'K', 'bands', 1, { e2: 1 }), 'Yellow and black striped crossbuck: Taiwan, Japan, South Korea.'),
      it('us', X('W', 'K', 'plain', 1, { ang: 45, tx: ['RAILROAD', 'CROSSING'] }), 'US: white crossbuck reading RAILROAD CROSSING.'),
      it('pa', X('W', 'K', 'plain', 1, { ang: 45, tx: ['RAIL ROAD', 'FERROCARRIL'] }), 'Panama: RAILROAD on one arm, FERROCARRIL on the other.', 3),
      it('ca', X('W', 'R', 'border', 1, { ang: 45 }), 'Canada: white crossbuck with a red border and no words, crossing at a right angle.'),
      it('au nz', X('W', null, 'plain', 1, { ang: 40, tx: ['RAILWAY', 'CROSSING'], bgsq: 'R' }), 'White RAILWAY CROSSING crossbuck on a red board: Australia and New Zealand.'),
      it('au nz', X('W', null, 'plain', 1, { ang: 40, tx: ['RAILWAY', 'CROSSING'] }), 'White RAILWAY CROSSING crossbuck without a backing board: Australia and New Zealand.', 2),
      it('ke ng ug', X('#e6dcc2', 'K', 'plain', 1, { ang: 32, tx: ['RAILWAY', 'CROSSING'] }), 'East and West Africa: old weathered crossbucks reading RAILWAY CROSSING.', 2),
      it('ph', X(Y, 'K', 'plain', 1, { ang: 40, tx: ['RAILROAD', 'CROSSING'] }), 'Philippines: yellow RAILROAD CROSSING crossbuck.', 2),
      it('cl co bo pe', X(Y, 'K', 'plain', 1, { ang: 28, tx: ['FERROCARRIL', 'FERROCARRIL'], e: 'K' }), 'Yellow FERROCARRIL crossbuck with a black edge: Chile, Colombia, Bolivia, Peru.'),
      it('pe', X(Y, 'K', 'plain', 1, { ang: 28, tx: ['FERROCARRIL', 'PARE  CRUCE'], e: 'K' }), 'Peru: "PARE / FERROCARRIL / CRUCE".', 2),
      it('ec', X(AMB, 'K', 'plain', 1, { ang: 35, tx: ['CRUCE', 'FERROCARRIL'] }), 'Ecuador: orange CRUCE / FERROCARRIL crossbuck.', 3),
      it('mx', X('W', 'K', 'plain', 1, { ang: 40, tx: ['CRUCE DE', 'FERROCARRIL'], e: 'K' }), 'Mexico: white crossbuck "CRUCE DE FERROCARRIL".'),
      it('mx uy', X('W', 'K', 'plain', 1, { ang: 40, tx: ['CUIDADO', 'CON EL TREN'], e: 'K' }), 'Mexico and Uruguay: "CUIDADO CON EL TREN" (beware of the train).', 2),
      it('br', X('W', 'K', 'plain', 1, { ang: 40, tx: ['VIA FERREA', 'CRUZAMENTO'], e: 'K' }), 'Brazil: "VIA FÉRREA / CRUZAMENTO".', 2),
      it('br', X(Y, 'K', 'plain', 1, { ang: 30, e: 'K' }), 'Brazil: a plain yellow saltire with black edges, often above a PARE sign.', 2),
      it('tr', X('W', 'R', 'border', 1, { ang: 40, tx: ['DEMİR YOLU', 'GEÇİDİ'] }), 'Turkey (old): "DEMİR YOLU GEÇİDİ" on the arms.', 3),
      it('co', X('W', 'K', 'plain', 1, { ang: 30 }), 'Colombia (old): plain white saltire.', 3),
      // warning triangles
      it('bw ke tn ug in jo kz kg mn ru lk tw al at be bg hr cz dk ee ge im it lv li lt lu me nl mk no pt ro rs sk si es ch tr ua gb', TW.gate, 'Red triangle with a fence or gate: a crossing with barriers ahead.'),
      it('gh na sn il jo kz kg mn ph ru lk tw al at be bg cz ee fr ge hu it xk lv lt lu nl mk no pt ro rs sk si es ch tr ua gb ar', TW.steam, 'Red triangle with a steam locomotive: a crossing without barriers ahead.'),
      it('bw sz na za hr de rs sk dk ge', TW.train, 'A modern train instead of a steam engine: southern Africa, Croatia, Germany, Serbia, Slovakia, Denmark.', 2),
      it('fi se pl gr mk si', TY.gate, 'Barrier symbol on a yellow-filled triangle: Finland, Sweden, Poland, Greece.'),
      it('fi se pl gr kr me si', TY.steam, 'Steam train on a yellow-filled triangle: Finland, Sweden, Poland, Greece, South Korea.'),
      it('bw', rw('tri', BLUE, 'R', 'steam', { fg: 'W' }), 'Botswana (old): blue-filled triangle with a white steam engine.', 3),
      it('bd', rw('tri', 'W', 'R', 'gate', { pl: 'রেলক্রসিং', pc: 'W' }), 'Bangladesh: a small barrier triangle above a Bengali plate.', 2),
      it('my', rw('dia', Y, null, 'gate', { pl: 'PINTU PAGAR', pc: Y }), 'Malaysia: yellow diamond with a gate and a "PINTU PAGAR AUTOMATIK" plate.', 2),
      // yellow diamonds
      it('kh id my th ie br pe uy ec', DG('gate'), 'Barrier symbol on a yellow diamond: Southeast Asia, Ireland, South America.'),
      it('kh id th jp lk au nz uy', DG('steam'), 'Steam engine on a yellow diamond: Cambodia, Indonesia, Thailand, Japan, Sri Lanka, Australia, NZ.'),
      it('ca mx pa ar co cl ec bo uy pe br', DG('xbuck'), 'A crossbuck symbol on a yellow diamond: Latin America and Canada.'),
      it('us nz ec', DG('plus'), 'A cross-shaped track symbol on a yellow diamond: US and New Zealand.'),
      it('au nz', DG('lights'), 'Crossbuck with flashing lights on a diamond: Australia and New Zealand (protected crossing ahead).', 2),
      it('au ec ca', DG('slant'), 'Track crossing the road at an angle: Australia, Ecuador and Canada.', 3),
      it('co cl', DG('car'), 'Car under a lowered barrier: Colombia and Chile.', 3),
      it('jp', DG('train'), 'Japan: diamond with a modern train (older signs show a steam engine).', 2),
      // advance & countdown
      it('bw kh in il kz kg mn ru tw al at bg hr cz dk ee fr de ge hu ie im it xk lt lu me nl mk no pl pt ro rs sk si es ch tr ua', { t: 'sb-cd', bg: 'W', sc: 'R' }, 'Countdown boards with 3, 2, 1 red stripes before the crossing: Europe and former Soviet countries.'),
      it('fi se gr si', { t: 'sb-cd', bg: Y, sc: 'R' }, 'Yellow countdown boards with red stripes: Finland, Sweden, Greece (and very old ones in Slovenia).', 2),
      it('bo', { t: 'sb-cd', bg: 'K', sc: FL }, 'Bolivia: black boards with yellow-green stripes.', 3),
      it('us', { t: 'sb-disc', bg: Y, l: 'R', r: 'R' }, 'US: the round yellow "RXR" advance sign.'),
      it('pa', { t: 'sb-disc', bg: Y, l: 'FC', r: 'RR' }, 'Panama: round sign with FC and RR.', 3),
      it('bo', { t: 'sb-disc', bg: 'W', l: 'FF', r: 'CC' }, 'Bolivia: "FF CC" (ferrocarriles) sign.', 3),
      // words
      it('ph', { t: 'sb-sll' }, 'Philippines: three discs reading STOP, LOOK, LISTEN.', 2),
      it('gb', TX('W', 'K', 'R', 'Stop|Look|Listen|Beware of trains'), 'UK: "Stop Look Listen, Beware of trains" at footpath crossings.', 2),
      it('fr lu', TX('W', 'R', 'R', 'UN TRAIN|PEUT EN CACHER|UN AUTRE'), 'France and Luxembourg: "UN TRAIN PEUT EN CACHER UN AUTRE" (one train may hide another).', 2),
      it('br', TX('K', 'W', 'W', 'PARE|OLHE|ESCUTE'), 'Brazil: "PARE OLHE ESCUTE" (stop, look, listen).', 3),
      it('pe', TX('W', 'K', 'K', 'OJO|PARE|CRUCE TREN'), 'Peru: "OJO / PARE / CRUCE TREN".', 3),
      it('pe', TX('#3d3a33', 'W', 'K', 'F.C.|PELIGRO|PASO A NIVEL', { shape: 'circ', fs: 18 }), 'Peru: round dark "F.C. PELIGRO PASO A NIVEL".', 3),
      it('id', TX(AMB, 'K', 'K', 'AWAS !!!|PERLINTASAN|KERETA API'), 'Indonesia: "AWAS! PERLINTASAN KERETA API" (watch out, railway crossing).', 2),
      it('id', TX(Y, 'K', 'K', 'HATI-HATI|MENDEKATI PERLINTASAN|KERETA API'), 'Indonesia: "HATI-HATI MENDEKATI PERLINTASAN KERETA API".', 3),
      it('th', TX(Y, 'K', 'K', 'ระวัง|รถไฟ'), 'Thailand: yellow board "ระวังรถไฟ" (beware of trains), often with a distance.', 2),
      it('pt', TX(Y, 'R', 'K', 'PARE'), 'Portugal: yellow PARE board at unguarded crossings.', 3),
      it('lk', TX('W', 'R', 'R', 'DANGER|RAILWAY CROSSING'), 'Sri Lanka: trilingual "RAILWAY CROSSING / DANGER" boards.', 3),
      it('na', TX('W', 'R', 'R', 'High Risk|Accident Zone|Ahead'), 'Namibia: "High Risk Accident Zone Ahead" near crossings.', 3),
    ],
  });
})();
