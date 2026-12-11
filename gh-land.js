// GeoHints-based clues: land. Drawings are our own schematic SVGs; geohints.com photos were used only as reference.
// Decks: landscape (sceneries, takes over the old text deck), la-plants (trees & plants), la-arch (houses), la-rifts (camera rifts).
(() => {
  const A = FM_CLUE_ART, col = A.col, svg = A.svg;
  if (!FM_CLUE_SECTIONS.includes('Google coverage')) FM_CLUE_SECTIONS.push('Google coverage');
  const tr = (x, y, s, body) => `<g transform="translate(${x},${y}) scale(${s})">${body}</g>`;
  const shade = (hex, f) => { hex = col(hex); if (!/^#[0-9a-f]{6}$/i.test(hex)) return hex; const n = parseInt(hex.slice(1), 16), c = v => Math.max(0, Math.min(255, Math.round(v * f))); return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(v => c(v).toString(16).padStart(2, '0')).join(''); };

  // =====================================================================================
  // PLANTS: each shape is drawn with its base at (0,0), about 100 units tall, |x| <= 60.
  // =====================================================================================
  const TK = '#6b4a2f', LG = '#3f7a35';
  const blob = (pts, c, r) => pts.map(([x, y, rr]) => `<circle cx="${x}" cy="${y}" r="${rr || r}" fill="${c}"/>`).join('');
  const frond = (x, y, a, L, c, w = 2.6, droop = 0.35) => { const r = a * Math.PI / 180, ex = x + Math.cos(r) * L, ey = y - Math.sin(r) * L, mx = x + Math.cos(r) * L * 0.55, my = y - Math.sin(r) * L * 0.55 - L * 0.12; return `<path d="M${x},${y} Q${mx.toFixed(1)},${my.toFixed(1)} ${ex.toFixed(1)},${(ey + L * droop).toFixed(1)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`; };
  const fan = (x, y, r, c, n = 14, from = -10, to = 190) => { let s = ''; for (let i = 0; i < n; i++) { const a = (from + (to - from) * i / (n - 1)) * Math.PI / 180; s += `<path d="M${x},${y} L${(x + Math.cos(a) * r).toFixed(1)},${(y - Math.sin(a) * r).toFixed(1)}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`; } return s + `<circle cx="${x}" cy="${y}" r="${(r * 0.35).toFixed(1)}" fill="${c}"/>`; };
  const column = (x, w, h, c, rib = 1) => `<path d="M${x - w / 2},0 L${x - w / 2},${-h + w / 2} A${w / 2},${w / 2} 0 0 1 ${x + w / 2},${-h + w / 2} L${x + w / 2},0 Z" fill="${c}"/>` + (rib ? `<path d="M${x},-2 V${-h + 3}" stroke="#ffffff30" stroke-width="${Math.max(1, w / 6)}"/>` : '');
  const arm = (x, y, dx, up, w, c) => `<path d="M${x},${y} H${x + dx} V${y - up}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const trunk = (h, w, c = TK) => `<path d="M${-w / 2},0 L${-w / 4},${-h} L${w / 4},${-h} L${w / 2},0Z" fill="${c}"/>`;
  const P = {
    acacia: () => `<path d="M-2,0 C-2,-20 -2,-34 -14,-50 M-1,-26 C2,-38 8,-46 14,-52" stroke="#5a4330" stroke-width="4" fill="none"/><ellipse cx="0" cy="-54" rx="40" ry="8" fill="#6a8a36"/><ellipse cx="-6" cy="-59" rx="26" ry="6" fill="#7d9c42"/>`,
    bush: c => `<ellipse cx="0" cy="-11" rx="22" ry="13" fill="${c || '#5f8a3c'}"/><ellipse cx="-8" cy="-16" rx="12" ry="9" fill="${shade(c || '#5f8a3c', 1.15)}"/>`,
    scrub: c => blob([[-16, -5, 7], [-3, -7, 9], [12, -5, 7], [24, -4, 5], [-28, -3, 5]], c || '#8f8f5a'),
    decid: c => trunk(40, 7) + blob([[0, -58, 24], [-18, -46, 16], [18, -46, 16], [-8, -72, 14], [10, -70, 14]], c || LG),
    round: c => trunk(30, 6) + blob([[0, -50, 26], [-16, -40, 14], [16, -40, 14]], c || LG),
    autumn: () => trunk(40, 7) + blob([[0, -58, 24], [-18, -46, 16]], '#d9862a') + blob([[18, -46, 16], [-8, -72, 13]], '#c0392b') + blob([[10, -70, 13]], '#e7b52e'),
    pine: c => `<path d="M-2,0 L-1.5,-86 L1.5,-86 L2,0Z" fill="#6d5137"/>` + blob([[-10, -90, 10], [6, -96, 11], [14, -86, 8], [-2, -104, 8], [-16, -82, 6]], c || '#3e6b34'),
    spruce: c => `<path d="M-1.5,0 V-14" stroke="${TK}" stroke-width="3"/><path d="M0,-108 L9,-82 L5,-82 L14,-58 L8,-58 L18,-32 L10,-32 L20,-12 L-20,-12 L-10,-32 L-18,-32 L-8,-58 L-14,-58 L-5,-82 L-9,-82Z" fill="${c || '#24502f'}"/>`,
    fir: c => `<path d="M-2,0 V-10" stroke="${TK}" stroke-width="4"/><path d="M0,-100 L24,-10 L-24,-10Z" fill="${c || '#2f5e36'}"/>`,
    cypress: c => `<path d="M-2,0 V-8" stroke="${TK}" stroke-width="3"/><path d="M0,-104 C10,-80 12,-30 6,-6 L-6,-6 C-12,-30 -10,-80 0,-104Z" fill="${c || '#264b2c'}"/>`,
    poplar: c => `<path d="M-2,0 V-12" stroke="${TK}" stroke-width="3"/><ellipse cx="0" cy="-58" rx="11" ry="50" fill="${c || '#6e9a3e'}"/>`,
    birch: () => `<path d="M-3,0 L-2,-62 L2,-62 L3,0Z" fill="#f1f1ec" stroke="#888" stroke-width=".6"/><path d="M-3,-12h3M0,-26h3M-3,-40h3M0,-52h3" stroke="#222" stroke-width="2"/>` + blob([[0, -72, 16], [-14, -62, 11], [14, -62, 11], [0, -88, 10]], '#8fbf4f'),
    olive: () => `<path d="M-3,0 C-6,-12 2,-18 -2,-28 M1,-14 C6,-20 4,-24 8,-30" stroke="#6e6355" stroke-width="5" fill="none"/>` + blob([[0, -38, 17], [-16, -32, 11], [15, -32, 11], [-5, -48, 11]], '#8a9a6a'),
    euc: () => `<path d="M-3,0 L-1,-50 L-14,-80 M-1,-50 L10,-88 M0,-62 L16,-70" stroke="#e6e0d2" stroke-width="5" fill="none" stroke-linecap="round"/>` + blob([[-16, -84, 11], [10, -92, 12], [18, -72, 9], [-4, -100, 8]], '#7c9a6e'),
    palm: () => `<path d="M-3,0 C-2,-40 6,-70 14,-92" stroke="#8a7354" stroke-width="6" fill="none"/>` + [150, 120, 95, 60, 30, 10, 175].map((a, i) => frond(14, -92, a, 36, i % 2 ? '#3f8a3a' : '#4f9a40', 4, 0.5)).join(''),
    fanpalm: c => `<path d="M-3,0 L-2,-74 L2,-74 L3,0Z" fill="#8f7d62"/>` + fan(0, -80, 24, c || '#4f8a3f', 16),
    datepalm: () => `<path d="M-4,0 L-3,-76 L3,-76 L4,0Z" fill="#8a6f50"/><path d="M-4,-10h8M-4,-22h8M-4,-34h8M-4,-46h8M-4,-58h8M-4,-70h8" stroke="#6a5038" stroke-width="2"/>` + [170, 145, 120, 95, 75, 55, 30, 10].map(a => frond(0, -78, a, 34, '#6f8f45', 3.5, 0.25)).join('') + blob([[-6, -70, 3.5], [6, -70, 3.5]], '#b06a2a'),
    saguaro: c => { c = c || '#4f8a4a'; return column(0, 16, 100, c) + arm(-8, -40, -14, 26, 11, c) + arm(8, -54, 14, 22, 11, c); },
    cardon: c => { c = c || '#5f8a52'; return column(0, 14, 96, c) + column(-16, 12, 78, c) + column(16, 12, 84, c) + column(-30, 10, 56, c) + column(29, 10, 62, c); },
    columnar: c => column(0, 13, 98, c || '#6f9a5a'),
    baobab: () => `<path d="M-15,0 C-18,-30 -12,-60 -7,-80 L7,-80 C12,-60 18,-30 15,0Z" fill="#9c8670"/><path d="M-6,-78 L-20,-96 M0,-80 L-4,-104 M5,-78 L18,-98 M2,-80 L10,-104" stroke="#8a7560" stroke-width="4" stroke-linecap="round"/>` + blob([[-20, -98, 6], [-4, -106, 6], [18, -100, 6], [10, -106, 5]], '#6f8a3e'),
    araucaria: () => `<path d="M-2.5,0 L-2,-64 L2,-64 L2.5,0Z" fill="#6b5240"/><path d="M0,-50 C-10,-58 -26,-62 -34,-76 M0,-56 C10,-64 24,-66 34,-78 M0,-62 C-6,-70 -12,-74 -16,-84 M0,-62 C6,-70 12,-76 16,-86" stroke="#5a4535" stroke-width="2.4" fill="none"/>` + [[-34, -80], [-16, -88], [0, -90], [16, -90], [34, -82]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="14" ry="5" fill="#2f5a2a"/>`).join(''),
    monkey: () => `<path d="M-3,0 L-2,-70 L2,-70 L3,0Z" fill="#7a6a5a"/>` + [-40, -20, 0, 20, 40].map((dx, i) => `<path d="M0,${-60 - i % 2 * 6} C${dx * 0.4},-84 ${dx},-80 ${dx * 1.05},${-66 - Math.abs(dx) * 0.1}" stroke="#2b4a2a" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('') + `<ellipse cx="0" cy="-84" rx="22" ry="10" fill="#2b4a2a"/>`,
    sage: () => blob([[-22, -5, 6], [-9, -6, 7], [5, -5, 6], [18, -6, 7], [30, -4, 5]], '#9aa58a'),
    grass: c => [...Array(9)].map((_, i) => `<path d="M${-24 + i * 6},0 L${-26 + i * 6 + (i % 3)},${-12 - (i % 4) * 3}" stroke="${c || '#9aa04a'}" stroke-width="2"/>`).join(''),
    heath: () => blob([[-30, -6, 8], [-14, -8, 10], [2, -6, 8], [18, -9, 11], [34, -5, 7]], '#7d8a5e') + blob([[-10, -14, 4], [16, -16, 4]], '#a7a37a'),
    jungle: () => blob([[-30, -30, 22], [-8, -44, 26], [18, -36, 24], [36, -24, 18], [0, -20, 22]], '#2f6a2a') + blob([[-14, -52, 12], [12, -56, 12]], '#46883a'),
    reeds: () => [...Array(12)].map((_, i) => `<path d="M${-33 + i * 6},0 L${-34 + i * 6},${-14 - (i % 3) * 4}" stroke="#b7ad62" stroke-width="2.4"/>`).join(''),
    gorse: () => blob([[-22, -10, 13], [0, -14, 16], [22, -10, 13]], '#3d5a2a') + blob([[-26, -16, 3], [-18, -8, 3], [-6, -22, 3], [4, -12, 3], [10, -24, 3], [20, -16, 3], [28, -8, 3], [-12, -14, 3], [0, -4, 3]], '#f2cc1f'),
    joshua: () => `<path d="M0,0 V-40 M0,-36 C-8,-44 -18,-44 -20,-60 M0,-40 C6,-50 16,-50 18,-66 M-12,-44 C-14,-52 -10,-58 -6,-64 M18,-58 C26,-62 28,-70 30,-74" stroke="#7a6a52" stroke-width="5" fill="none" stroke-linecap="round"/>` + [[-20, -62], [18, -68], [-6, -66], [30, -76]].map(([x, y]) => fan(x, y, 7, '#6a8a4a', 9, 10, 170)).join(''),
    yuccatree: () => `<path d="M-4,0 L-3,-60 L3,-60 L4,0Z" fill="#8a7a62"/><path d="M0,-52 C-12,-58 -22,-62 -26,-76 M0,-56 C10,-62 22,-64 26,-80" stroke="#8a7a62" stroke-width="5" fill="none"/>` + [[-26, -80], [26, -84], [0, -68]].map(([x, y]) => `<path d="M${x - 9},${y + 8} Q${x},${y + 18} ${x + 9},${y + 8}Z" fill="#9a8a6a"/>` + fan(x, y, 13, '#5f8a4a', 13, -20, 200)).join(''),
    agave: c => { c = c || '#7fa3a0'; return [-70, -40, -15, 15, 40, 70, -90, 90].map(a => { const r = (90 - a) * Math.PI / 180, sg = a < 0 ? -1 : 1; return `<path d="M${-4 * sg},0 L${(Math.cos(r) * 34).toFixed(1)},${(-Math.sin(r) * 34).toFixed(1)} L${4 * sg},0Z" fill="${c}" stroke="${shade(c, 0.75)}" stroke-width=".8"/>`; }).join(''); },
  };
  const plantSvg = (name, x, y, s, c) => P[name] ? tr(x, y, s, P[name](c)) : '';

  // =====================================================================================
  // SCENERY: a road in a landscape.
  // a: { sky, far, fc, land, band, road, cl, ed, verge, veg, vc, x }
  // =====================================================================================
  const H = 74;
  const SKY = { b: ['#6ea6df', '#cfe3f4'], c: ['#79a9da', '#d7e6f2'], h: ['#cdd8e2', '#eef1f2'], g: ['#a9b2bb', '#dde1e4'] };
  const ROADC = { asph: '#707479', dirt: '#b39a72', red: '#b0623a', sand: '#d7c49a', narrow: '#6c7075', gravel: '#a5a097' };
  function farLayer(f, fc) {
    const c = col(fc || '#8aa2b8');
    switch (f) {
      case 'hills': return `<path d="M0,${H} L0,${H - 14} Q30,${H - 26} 62,${H - 12} Q95,${H - 2} 128,${H - 18} Q160,${H - 32} 200,${H - 12} L200,${H}Z" fill="${c}"/>`;
      case 'mtn': return `<path d="M0,${H} L0,${H - 22} L24,${H - 42} L44,${H - 26} L70,${H - 54} L96,${H - 24} L122,${H - 46} L150,${H - 20} L176,${H - 50} L200,${H - 30} L200,${H}Z" fill="${c}"/>`;
      case 'snow': return `<path d="M0,${H} L0,${H - 20} L30,${H - 50} L52,${H - 30} L84,${H - 62} L112,${H - 28} L140,${H - 56} L172,${H - 24} L200,${H - 40} L200,${H}Z" fill="${c}"/><path d="M22,${H - 42} L30,${H - 50} L38,${H - 42} L33,${H - 44}Z M74,${H - 50} L84,${H - 62} L95,${H - 48} L86,${H - 52}Z M130,${H - 46} L140,${H - 56} L150,${H - 44} L141,${H - 48}Z" fill="#f4f6f8"/>`;
      case 'steep': return `<path d="M0,${H + 6} L0,${H - 60} Q40,${H - 52} 78,${H - 4} L90,${H}Z M200,${H + 6} L200,${H - 64} Q160,${H - 54} 122,${H - 6} L110,${H}Z" fill="${c}"/>`;
      case 'mesa': return `<path d="M0,${H} L0,${H - 10} L18,${H - 10} L26,${H - 30} L62,${H - 30} L70,${H - 10} L120,${H - 8} L128,${H - 24} L146,${H - 24} L152,${H - 8} L200,${H - 8} L200,${H}Z" fill="${c}"/><path d="M26,${H - 24}H62M128,${H - 18}H146" stroke="#00000022" stroke-width="3"/>`;
      case 'sea': return `<rect x="0" y="${H - 10}" width="200" height="10" fill="${c}"/><path d="M130,${H - 10} L145,${H - 24} L175,${H - 30} L200,${H - 22} L200,${H - 10}Z" fill="#7a8a6a"/>`;
      case 'fjord': return `<path d="M0,${H} L0,${H - 62} Q30,${H - 58} 70,${H - 8} L80,${H}Z M200,${H} L200,${H - 66} Q166,${H - 60} 128,${H - 8} L120,${H}Z" fill="${c}"/><rect x="62" y="${H - 6}" width="76" height="6" fill="#4f7fa8"/>`;
      case 'dune': return `<path d="M0,${H} L0,${H - 8} Q40,${H - 22} 80,${H - 6} Q120,${H - 20} 160,${H - 8} Q180,${H - 14} 200,${H - 6} L200,${H}Z" fill="${c}"/>`;
      case 'volc': return `<path d="M0,${H} L0,${H - 10} L60,${H - 14} L92,${H - 52} L104,${H - 52} L140,${H - 14} L200,${H - 10} L200,${H}Z" fill="${c}"/>`;
      case 'terr': return `<path d="M0,${H} L0,${H - 50} Q60,${H - 54} 100,${H - 12} Q140,${H - 54} 200,${H - 50} L200,${H}Z" fill="${c}"/>` + [10, 20, 30, 40].map(d => `<path d="M0,${H - 50 + d} Q${50 + d / 2},${H - 50 + d * 0.9} ${92 + d / 6},${H - 10} M200,${H - 50 + d} Q${150 - d / 2},${H - 50 + d * 0.9} ${108 - d / 6},${H - 10}" stroke="#ffffff55" stroke-width="1.6" fill="none"/>`).join('');
      case 'canyon': return `<path d="M0,${H + 4} L0,${H - 46} L20,${H - 50} L40,${H - 30} L84,${H - 6} L90,${H}Z M200,${H + 4} L200,${H - 40} L170,${H - 44} L150,${H - 22} L114,${H - 6} L110,${H}Z" fill="${c}"/><path d="M0,${H - 30} L46,${H - 22} M200,${H - 24} L156,${H - 16}" stroke="#00000022" stroke-width="3"/>`;
      default: return '';
    }
  }
  function treeRow(name, c, n, y, s, x0, x1) { let o = ''; for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * i / Math.max(1, n - 1); o += plantSvg(name, x, y, s, c); } return o; }
  const PFC = ['#2f6fd0', '#f4f4f0', '#d63a2f', '#2f9a4a', '#f2c81f'];
  function sceneX(x, a) {
    const land = col(a.land);
    switch (x) {
      case 'ger': return `<g transform="translate(150,${H + 16})"><path d="M-16,0 L-16,-9 Q0,-18 16,-9 L16,0Z" fill="#f3f1ea" stroke="#999" stroke-width=".6"/><rect x="-3" y="-7" width="6" height="7" fill="#d2632a"/></g><g transform="translate(58,${H + 9}) scale(.6)"><path d="M-16,0 L-16,-9 Q0,-18 16,-9 L16,0Z" fill="#f3f1ea" stroke="#999"/></g>`;
      case 'rond': return [[150, H + 18, 1], [60, H + 10, 0.6]].map(([x, y, s]) => tr(x, y, s, `<rect x="-13" y="-12" width="26" height="12" fill="#8f8473"/><path d="M-16,-11 L0,-28 L16,-11Z" fill="#c2a865"/><rect x="-3" y="-8" width="6" height="8" fill="#3a3430"/>`)).join('');
      case 'prayer': return `<path d="M0,22 Q46,46 96,30" stroke="#555" stroke-width=".8" fill="none"/>` + [...Array(15)].map((_, i) => { const t = (i + 0.5) / 15, x = t * 96, y = 22 + 16 * Math.sin(t * Math.PI) - t * 0; return `<rect x="${(x - 2.5).toFixed(1)}" y="${y.toFixed(1)}" width="5" height="7" fill="${PFC[i % 5]}"/>`; }).join('');
      case 'wall': return `<path d="M0,112 L82,${H + 2} M200,112 L118,${H + 2}" stroke="#8d8d86" stroke-width="5" stroke-dasharray="4 1.5"/>`;
      case 'hedge': return `<path d="M0,${H - 22} L88,${H - 4} L92,${H + 2} L0,150Z M200,${H - 22} L112,${H - 4} L108,${H + 2} L200,150Z" fill="#3d6a2e"/><path d="M0,${H - 22} L88,${H - 4} M200,${H - 22} L112,${H - 4}" stroke="#4f8038" stroke-width="5"/>`;
      case 'canal': return `<path d="M120,${H} L124,${H} L200,128 L200,140Z" fill="#5f8fb4"/>`;
      case 'rice': return `<path d="M0,${H + 8} L80,${H + 2} L40,150 L0,150Z M200,${H + 8} L120,${H + 2} L160,150 L200,150Z" fill="#8ab8a6" opacity=".9"/>` + [0.25, 0.5, 0.75].map(t => `<path d="M0,${H + 8 + t * 60} L${80 - t * 40},${H + 2 + t * 60} M200,${H + 8 + t * 60} L${120 + t * 40},${H + 2 + t * 60}" stroke="#6a9a4a" stroke-width="2"/>`).join('');
      case 'agave': return [[16, 146, .55], [36, 128, .45], [54, 112, .36], [68, 100, .28], [78, 91, .22], [184, 146, .55], [164, 128, .45], [146, 112, .36], [132, 100, .28], [122, 91, .22], [6, 118, .4], [194, 118, .4], [26, 104, .32], [174, 104, .32]].map(([x, y, s]) => plantSvg('agave', x, y, s, '#6f9aa6')).join('');
      case 'termite': return [[26, 124, 1], [176, 116, 0.8], [62, 96, 0.45], [142, 94, 0.4]].map(([x, y, s]) => tr(x, y, s, `<path d="M-11,0 C-9,-18 -7,-34 -2,-46 L3,-46 C7,-34 10,-18 12,0Z" fill="#8a3a1a"/>`)).join('');
      case 'houses': return [[40, H + 6, 1], [158, H + 8, 1.1], [70, H + 3, 0.6]].map(([x, y, s]) => tr(x, y, s, `<rect x="-10" y="-10" width="20" height="10" fill="#efe9dc"/><path d="M-12,-10 L0,-18 L12,-10Z" fill="#b8492e"/>`)).join('');
      case 'redhouse': return [[42, H + 8, 1], [160, H + 10, 1.1]].map(([x, y, s]) => tr(x, y, s, `<rect x="-11" y="-11" width="22" height="11" fill="#9b2a24"/><path d="M-12,-11 L0,-19 L12,-11Z" fill="#333"/><rect x="-7" y="-8" width="4" height="4" fill="#fff"/><rect x="3" y="-8" width="4" height="4" fill="#fff"/>`)).join('');
      case 'silo': return `<rect x="150" y="${H - 28}" width="10" height="28" fill="#c9ccd0"/><path d="M150,${H - 28} Q155,${H - 34} 160,${H - 28}" fill="#c9ccd0"/><rect x="161" y="${H - 18}" width="14" height="18" fill="#b0423a"/><path d="M160,${H - 18} L168,${H - 24} L176,${H - 18}Z" fill="#555"/>`;
      case 'cattle': return [[150, H + 14], [166, H + 18], [48, H + 12]].map(([x, y]) => `<rect x="${x - 5}" y="${y - 4}" width="10" height="4" rx="1.5" fill="#3a2a22"/><path d="M${x - 4},${y} v3 M${x + 4},${y} v3" stroke="#3a2a22" stroke-width="1.4"/><circle cx="${x + 6}" cy="${y - 4}" r="1.8" fill="#3a2a22"/>`).join('');
      case 'moss': return [...Array(16)].map((_, i) => { const t = (i % 8) / 8, side = i < 8 ? -1 : 1, x = 100 + side * (16 + t * 90), y = H + 8 + t * 60; return `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(5 + t * 14).toFixed(0)}" ry="${(2 + t * 6).toFixed(0)}" fill="#9db25a"/>`; }).join('');
      case 'lavaka': return `<path d="M30,${H - 6} L36,${H - 22} L44,${H - 4}Z M150,${H - 8} L156,${H - 26} L166,${H - 6}Z" fill="#c0502a"/>`;
      case 'marsh': return `<path d="M0,${H + 6} L80,${H + 2} L60,${H + 20} L0,${H + 30}Z M200,${H + 8} L122,${H + 2} L150,${H + 24} L200,${H + 34}Z" fill="#7aa0b8"/>` + treeRow('reeds', null, 4, 140, 0.6, 10, 50) + treeRow('reeds', null, 4, 140, 0.6, 150, 190);
      case 'fields': return `<path d="M0,${H + 4} L96,${H} L60,150 L0,150Z" fill="${shade(land, 1.15)}"/><path d="M200,${H + 6} L104,${H} L140,150 L200,150Z" fill="#c9b85a"/>` + [0.3, 0.6].map(t => `<path d="M0,${H + 4 + t * 70} L${96 - t * 36},${H + t * 76}" stroke="#ffffff33" stroke-width="2"/>`).join('');
      case 'vines': return [0, 1, 2, 3, 4].map(i => `<path d="M${-10 + i * 18},150 L${90 - i * 2},${H + 2} M${210 - i * 18},150 L${110 + i * 2},${H + 2}" stroke="#4f7a2e" stroke-width="${4 - i * 0.5}"/>`).join('');
      case 'kiln': return `<rect x="160" y="${H - 34}" width="6" height="34" fill="#9a4a30"/><path d="M163,${H - 36} q6,-6 14,-4" stroke="#999" stroke-width="3" fill="none" opacity=".6"/>`;
      case 'guard': return `<path d="M200,120 L106,${H + 2}" stroke="#c9ccd0" stroke-width="3"/>`;
      case 'town': return `<rect x="0" y="${H - 34}" width="62" height="42" fill="#d8cdb8"/><rect x="138" y="${H - 40}" width="62" height="48" fill="#cfc4b0"/>` + [6, 20, 34, 48, 144, 158, 172, 186].map(x => `<rect x="${x}" y="${H - 26}" width="7" height="8" fill="#5a6670"/><rect x="${x}" y="${H - 12}" width="7" height="8" fill="#5a6670"/>`).join('');
      default: return '';
    }
  }
  const DASH = [[0.04, 0.07], [0.11, 0.16], [0.22, 0.31], [0.40, 0.55], [0.68, 0.92]];
  function roadLines(a) {
    const yAt = t => H + (150 - H) * t;
    let o = '';
    const quad = (t0, t1, w, c) => { const w0 = 0.25 + w * t0, w1 = 0.25 + w * t1; return `<polygon points="${(100 - w0).toFixed(2)},${yAt(t0).toFixed(1)} ${(100 + w0).toFixed(2)},${yAt(t0).toFixed(1)} ${(100 + w1).toFixed(2)},${yAt(t1).toFixed(1)} ${(100 - w1).toFixed(2)},${yAt(t1).toFixed(1)}" fill="${c}"/>`; };
    const W = '#f4f4ef', Y = '#f2c41f';
    if (a.cl === 'wd' || a.cl === 'yd') DASH.forEach(([t0, t1]) => { o += quad(t0, t1, 1.6, a.cl === 'yd' ? Y : W); });
    if (a.cl === 'ws') o += quad(0, 1, 1.6, W);
    if (a.cl === 'yy') o += `<polygon points="99.6,${H} 99.9,${H} 97.8,150 95.4,150" fill="${Y}"/><polygon points="100.1,${H} 100.4,${H} 104.6,150 102.2,150" fill="${Y}"/>`;
    if (a.ed && a.ed !== 'n') { const c = a.ed === 'y' ? Y : W; o += `<polygon points="97.4,${H} 97.8,${H} 34,150 30,150" fill="${c}"/><polygon points="102.2,${H} 102.6,${H} 170,150 166,150" fill="${c}"/>`; }
    return o;
  }
  const BACK = ['fields', 'rice', 'marsh', 'moss', 'lavaka', 'vines', 'canal'], OVER = ['hedge'], FRONT = ['agave', 'termite', 'prayer'];
  A.add('la-scene', a => {
    const id = A.uid(), sk = SKY[a.sky] || SKY.b, land = col(a.land || '#8aa45a');
    let s = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sk[0]}"/><stop offset="1" stop-color="${sk[1]}"/></linearGradient></defs><rect width="200" height="${H + 2}" fill="url(#${id})"/>`;
    if (a.sky === 'c') s += '<g fill="#fff" opacity=".9"><ellipse cx="40" cy="20" rx="20" ry="6"/><ellipse cx="52" cy="16" rx="12" ry="6"/><ellipse cx="150" cy="30" rx="24" ry="6"/><ellipse cx="160" cy="25" rx="12" ry="6"/></g>';
    s += farLayer(a.far, a.fc);
    s += `<rect y="${H}" width="200" height="${150 - H}" fill="${land}"/>`;
    const xs = (a.x || '').split(' ').filter(Boolean);
    xs.filter(x => BACK.includes(x)).forEach(x => { s += sceneX(x, a); });
    if (a.band) { const [kind, c] = a.band.split(':'); s += kind === 'forest' ? `<path d="M0,${H + 2} L0,${H - 10} Q50,${H - 16} 92,${H - 4} L92,${H + 1}Z M200,${H + 2} L200,${H - 10} Q150,${H - 16} 108,${H - 4} L108,${H + 1}Z" fill="${col(c || '#2f5a2e')}"/>` : treeRow(kind, c, 6, H + 2, 0.16, 4, 84) + treeRow(kind, c, 6, H + 2, 0.16, 116, 196); }
    xs.filter(x => !BACK.includes(x) && !OVER.includes(x) && !FRONT.includes(x)).forEach(x => { s += sceneX(x, a); });
    if (a.road !== 'none') {
      const rc = ROADC[a.road] || ROADC.asph, nar = ['narrow', 'dirt', 'red', 'sand', 'gravel'].includes(a.road);
      if (a.verge) s += `<polygon points="94,${H} 106,${H} ${nar ? 160 : 196},150 ${nar ? 40 : 4},150" fill="${col(a.verge)}"/>`;
      s += nar ? `<polygon points="98,${H} 102,${H} 146,150 54,150" fill="${rc}"/>` : `<polygon points="97,${H} 103,${H} 172,150 28,150" fill="${rc}"/>`;
      if (!nar) s += roadLines(a);
    }
    xs.filter(x => OVER.includes(x)).forEach(x => { s += sceneX(x, a); });
    if (a.veg) {
      const vs = a.veg.split(' '), v = i => vs[i % vs.length];
      const spots = [[14, 148, 1.05], [186, 150, 1.0], [50, 108, 0.55], [152, 110, 0.6], [72, 90, 0.3], [128, 91, 0.32], [34, 118, 0.7], [168, 122, 0.75]];
      spots.forEach(([x, y, sc], i) => { s += plantSvg(v(i), x, y, sc, a.vc); });
    }
    xs.filter(x => FRONT.includes(x)).forEach(x => { s += sceneX(x, a); });
    return svg(s, 'Landscape');
  });
  const SC = (sky, far, fc, land, band, road, cl, ed, verge, veg, vc, x) => ({ t: 'la-scene', sky, far: far || null, fc: fc || null, land, band: band || null, road, cl: cl || 'n', ed: ed || 'n', verge: verge || null, veg: veg || null, vc: vc || null, x: x || null });

  const sceneItems = [
    // ---- Africa ----
    { c: 'bw za sz ls na', art: SC('b', 'flat', null, '#c9ad7a', null, 'asph', 'wd', 'y', '#c69a6a', 'acacia bush scrub'), n: 'Southern Africa: dry, flat bushveld with flat-topped acacias, and yellow edge lines on the tarmac.', tier: 1 },
    { c: 'gh ng ug ke', art: SC('h', 'flat', null, '#7f9a4a', 'round:#3f6a32', 'asph', 'n', 'n', '#b0623a', 'grass bush round', '#4f7a3a'), n: 'Tropical West and East Africa: bright red laterite soil along the verges and lush green bush; often no road lines.', tier: 1 },
    { c: 'sn', art: SC('h', 'flat', null, '#d6c294', null, 'asph', 'wd', 'w', '#d9c69a', 'baobab scrub acacia'), n: 'Senegal: flat, sandy Sahel with scattered baobabs and pale sand verges.', tier: 2 },
    { c: 'mg', art: SC('c', 'hills', '#9a6a4a', '#8a9a5a', null, 'asph', 'n', 'n', '#b0562a', 'grass', null, 'lavaka rice'), n: 'Madagascar: red, eroded hills (lavaka gullies) above rice paddies; narrow roads without markings.', tier: 1 },
    { c: 'mg', art: SC('b', 'flat', null, '#b8a774', null, 'red', 'n', 'n', null, 'baobab'), n: 'Madagascar: the famous avenue of huge baobabs along a red dirt road near Morondava.', tier: 2 },
    { c: 'ls', art: SC('b', 'mtn', '#a08a6a', '#a4955f', null, 'asph', 'wd', 'y', '#a08a6a', 'grass', null, 'rond'), n: 'Lesotho: high, treeless brown mountains with round stone huts (rondavels) with thatched roofs.', tier: 1 },
    { c: 'tn', art: SC('b', 'flat', null, '#cdb98a', null, 'asph', 'wd', 'w', '#d8c79f', 'olive'), n: 'Tunisia: flat, pale land with endless rows of olive trees.', tier: 1 },
    // ---- Asia ----
    { c: 'ae jo', art: SC('h', 'dune', '#dcc08c', '#d9c08f', null, 'asph', 'wd', 'y', '#dfc896'), n: 'Arabian desert: pale sand dunes and wide, empty highways (UAE, southern Jordan).', tier: 1 },
    { c: 'jo il', art: SC('b', 'hills', '#c6ad83', '#cbb489', null, 'asph', 'wd', 'y', '#c4ab7e', 'scrub'), n: 'Levant: bare, beige limestone hills with almost no vegetation (Jordan, southern Israel).', tier: 1 },
    { c: 'bt', art: SC('c', 'steep', '#3f6a3a', '#5a7f42', null, 'narrow', 'n', 'n', '#8a8a80', 'pine', null, 'prayer'), n: 'Bhutan: narrow roads clinging to steep forested Himalayan slopes, with strings of prayer flags.', tier: 1 },
    { c: 'id my ph lk la', art: SC('h', 'hills', '#3f7a3a', '#4f8a3a', null, 'asph', 'wd', 'w', '#a8673f', 'jungle palm'), n: 'Tropical Southeast Asia: very dense jungle, coconut palms and red-brown soil.', tier: 1 },
    { c: 'kh th bd la', art: SC('h', 'flat', null, '#8db86a', 'palm', 'asph', 'wd', 'w', '#b88a5a', 'palm bush', null, 'rice'), n: 'Flat lowland Asia: green rice paddies with sugar palms and coconut palms (Cambodia, Thailand, Bangladesh, Laos).', tier: 1 },
    { c: 'in bd', art: SC('h', 'flat', null, '#a99c6a', 'round:#5a7a3a', 'asph', 'n', 'n', '#b9a27a', 'round bush', '#5a7a3a', 'kiln'), n: 'Indo-Gangetic plain: flat, dusty land with big shady trees and brick-kiln chimneys.', tier: 2 },
    { c: 'jp', art: SC('b', 'steep', '#3d6e3a', '#5d8a46', null, 'asph', 'ws', 'w', '#9aa09a', 'cypress fir', '#2f5a30', 'guard'), n: 'Japan: steep hills of dark cedar plantation, concrete retaining walls and crisp white lines.', tier: 1 },
    { c: 'kr tw', art: SC('b', 'steep', '#4a7a3e', '#6a9a4e', null, 'asph', 'yy', 'w', '#9aa09a', 'round fir', null, 'guard'), n: 'Korea and Taiwan: forested hills like Japan, but the centre line is yellow.', tier: 1 },
    { c: 'kg', art: SC('b', 'snow', '#8a8070', '#b8a678', null, 'asph', 'wd', 'n', '#b0a080', 'grass'), n: 'Kyrgyzstan: dry valleys under big, snow-capped Tian Shan peaks.', tier: 1 },
    { c: 'mn', art: SC('c', 'hills', '#8aa06a', '#9fb070', null, 'dirt', 'n', 'n', null, 'grass', null, 'ger'), n: 'Mongolia: endless, treeless green steppe with white round gers.', tier: 1 },
    { c: 'ru ua', art: SC('g', 'flat', null, '#8a9a5a', 'birch', 'asph', 'wd', 'w', '#8a8a6a', 'birch grass'), n: 'Russia and Ukraine: flat land, birch groves and wide grey roads.', tier: 1 },
    { c: 'sg', art: SC('b', 'flat', null, '#6aa04a', null, 'asph', 'wd', 'w', '#6aa04a', 'round palm', '#3f7a35', 'town'), n: 'Singapore: tidy, manicured tropical greenery between modern buildings.', tier: 2 },
    { c: 'ph', art: SC('c', 'terr', '#6aa04a', '#6aa04a', null, 'narrow', 'n', 'n', null, 'palm'), n: 'Philippines: rice terraces carved into steep mountainsides (Banaue, northern Luzon).', tier: 2 },
    // ---- Europe ----
    { c: 'at ch si ad li', art: SC('c', 'snow', '#6f8aa0', '#79a24f', 'fir', 'asph', 'wd', 'w', '#79a24f', 'fir decid', null, 'houses'), n: 'Alps: green meadows, dark fir forests and snowy peaks (Austria, Switzerland, Slovenia, Andorra).', tier: 1 },
    { c: 'de cz sk pl hu be lu dk fr', art: SC('c', 'hills', '#7a9a5a', '#7fa04e', 'forest', 'asph', 'wd', 'w', '#7fa04e', 'decid', null, 'fields houses'), n: 'Central Europe: rolling farmland, patches of forest and villages with red roofs.', tier: 1 },
    { c: 'se fi ee lv lt no', art: SC('g', 'flat', null, '#6f8a4a', 'spruce', 'asph', 'wd', 'w', '#8a8a6a', 'spruce birch pine'), n: 'Nordic and Baltic: flat land and endless spruce, pine and birch forest.', tier: 1 },
    { c: 'se no fi', art: SC('c', 'hills', '#4f6f4a', '#7a9a50', 'spruce', 'asph', 'wd', 'y', '#7a9a50', 'spruce birch', null, 'redhouse'), n: 'Scandinavia: red wooden houses at the forest edge; Norway and Finland use yellow lines.', tier: 2 },
    { c: 'no', art: SC('c', 'fjord', '#4f6a52', '#6f9a4a', null, 'asph', 'n', 'n', '#6f9a4a', 'birch', null, 'redhouse'), n: 'Norway: steep fjords with red and white wooden houses by the water.', tier: 1 },
    { c: 'fo', art: SC('g', 'steep', '#5f8a4a', '#78a04e', null, 'asph', 'wd', 'w', '#78a04e', 'grass'), n: 'Faroe Islands: jagged, completely treeless green slopes and the sea.', tier: 1 },
    { c: 'is', art: SC('g', 'mtn', '#6a6f70', '#55554e', null, 'asph', 'yd', 'n', '#5a5a55', null, null, 'moss'), n: 'Iceland: lumpy, moss-covered lava fields, no trees, and empty roads.', tier: 1 },
    { c: 'gl', art: SC('c', 'sea', '#5f7fa6', '#8a8a78', null, 'gravel', 'n', 'n', null, 'grass'), n: 'Greenland: barren grey rock, tundra grass and icy sea; short gravel roads around towns.', tier: 1 },
    { c: 'gb ie im je', art: SC('g', 'hills', '#7a9a5a', '#6f9a46', null, 'narrow', 'n', 'n', null, null, null, 'hedge'), n: 'British Isles: narrow lanes sunk between tall green hedgerows.', tier: 1 },
    { c: 'ie gb', art: SC('g', 'hills', '#86a066', '#6fa04a', null, 'asph', 'wd', 'y', '#6fa04a', 'grass', null, 'wall'), n: 'Ireland and western Britain: very green fields split by dry-stone walls (Ireland also has yellow edge lines).', tier: 1 },
    { c: 'im gb', art: SC('g', 'hills', '#8a7a5a', '#8a8052', null, 'asph', 'ws', 'w', '#8a8052', 'heath'), n: 'Upland moors: brown heather and gorse, no trees (Isle of Man, Scotland, northern England).', tier: 2 },
    { c: 'nl', art: SC('g', 'flat', null, '#6fa04a', 'poplar', 'asph', 'n', 'n', '#6fa04a', 'poplar', null, 'canal'), n: 'Netherlands: dead-flat land cut by canals and ditches, with rows of trees.', tier: 1 },
    { c: 'gr hr me al mt gi mc', art: SC('b', 'sea', '#5f8fbf', '#b0a070', null, 'asph', 'wd', 'w', '#c8b890', 'olive cypress scrub'), n: 'Mediterranean coast: rocky limestone, olive and cypress trees, scrub and the blue sea.', tier: 1 },
    { c: 'es pt it', art: SC('b', 'hills', '#b49a6a', '#c9b078', null, 'asph', 'wd', 'w', '#c9b078', 'olive scrub'), n: 'Iberia and Italy inland: dry yellow grass in summer, olive and cork oak on rolling hills.', tier: 1 },
    { c: 'rs mk bg ro sm', art: SC('c', 'hills', '#6a8a50', '#89a35a', 'forest:#4a6a3a', 'asph', 'wd', 'w', '#89a35a', 'decid round', null, 'houses'), n: 'Balkans: green, wooded rolling hills and villages with orange-red roofs.', tier: 1 },
    { c: 'tr', art: SC('b', 'hills', '#b0996a', '#bca878', null, 'asph', 'wd', 'w', '#c2ad80', 'poplar scrub'), n: 'Turkey: dry, open Anatolian steppe with poplars along the valleys.', tier: 1 },
    // ---- Americas ----
    { c: 'us mx', art: SC('b', 'mesa', '#b7764a', '#cdb489', null, 'asph', 'yy', 'w', '#cdb489', 'sage scrub'), n: 'American Southwest: red mesas, sagebrush and creosote (Arizona, Utah, Nevada, New Mexico and northern Mexico).', tier: 1 },
    { c: 'us mx', art: SC('b', 'mtn', '#8a8a7a', '#c4b088', null, 'asph', 'yy', 'w', '#c4b088', 'saguaro sage'), n: 'Sonoran Desert: tall saguaro cactuses with upturned arms (Arizona and Sonora).', tier: 1 },
    { c: 'us', art: SC('c', 'flat', null, '#b9b05a', null, 'asph', 'yd', 'w', '#8aa04a', 'grass', null, 'fields silo'), n: 'Great Plains: dead-flat corn and wheat fields to the horizon and grain elevators.', tier: 1 },
    { c: 'us', art: SC('b', 'hills', '#6a7a4a', '#6f8a40', 'autumn', 'asph', 'yy', 'w', '#6f8a40', 'autumn decid'), n: 'Northeast US: dense deciduous woods with bright autumn colours (New England, Great Lakes).', tier: 1 },
    { c: 'us', art: SC('h', 'flat', null, '#7a9a4a', 'pine', 'asph', 'yy', 'w', '#7a9a4a', 'pine'), n: 'Southeast US: tall, thin loblolly pines in endless plantations.', tier: 1 },
    { c: 'us', art: SC('h', 'flat', null, '#a6a65a', null, 'asph', 'yy', 'w', '#a6a65a', 'grass', null, 'marsh'), n: 'Gulf and Atlantic coast US: flat salt marsh and water (Louisiana, the Carolinas, Florida).', tier: 2 },
    { c: 'us ca', art: SC('c', 'snow', '#5a6f80', '#5f7a4a', 'fir', 'asph', 'yd', 'w', '#5f7a4a', 'fir spruce'), n: 'Pacific Northwest and Rockies: tall conifers under snowy mountains (Washington, Oregon, Idaho, BC).', tier: 1 },
    { c: 'us', art: SC('b', 'canyon', '#9a7a5a', '#b29f7a', null, 'asph', 'yy', 'w', '#b29f7a', 'sage'), n: 'Interior West: bare brown canyon walls and sagebrush (Colorado, Idaho, eastern Washington).', tier: 2 },
    { c: 'ca', art: SC('g', 'flat', null, '#5f7a46', 'spruce', 'asph', 'yd', 'w', '#8a8a6a', 'spruce birch'), n: 'Canada: boreal spruce forest; like the Nordics but with a yellow centre line.', tier: 1 },
    { c: 'cw', art: SC('b', 'flat', null, '#b8a982', null, 'asph', 'wd', 'w', '#c7b58a', 'cardon scrub'), n: 'Curaçao: dry, flat island with cactus scrub.', tier: 1 },
    { c: 'do pr', art: SC('c', 'hills', '#3f7a3a', '#5a9a42', null, 'asph', 'yy', 'w', '#5a9a42', 'palm jungle'), n: 'Greater Antilles: lush green hills and coconut palms (Dominican Republic, Puerto Rico).', tier: 1 },
    { c: 'gt mx', art: SC('h', 'volc', '#6a7a6a', '#7a8a4a', null, 'asph', 'yd', 'w', '#9a7a5a', 'pine round', '#4a6a3a'), n: 'Central American highlands: volcanoes, pine-oak forest and cornfields (Guatemala, southern Mexico).', tier: 1 },
    { c: 'mx', art: SC('b', 'hills', '#8a8a6a', '#a8925a', null, 'dirt', 'n', 'n', null, 'grass', null, 'agave'), n: 'Jalisco, Mexico: neat rows of blue agave, grown for tequila.', tier: 2 },
    // ---- Oceania ----
    { c: 'au', art: SC('b', 'flat', null, '#b9773e', null, 'asph', 'n', 'w', '#c4542a', 'euc scrub', null, 'termite'), n: 'Australian outback: rust-red soil, gum trees, spinifex and termite mounds.', tier: 1 },
    { c: 'au', art: SC('b', 'hills', '#8a9a6a', '#b4a46a', null, 'asph', 'wd', 'w', '#b4a46a', 'euc'), n: 'Rural Australia: dry, pale paddocks dotted with grey-green eucalyptus.', tier: 1 },
    { c: 'nz', art: SC('c', 'hills', '#5f8a4a', '#6fa04a', null, 'asph', 'wd', 'y', '#6fa04a', 'gorse fir', null, 'cattle'), n: 'New Zealand: steep, very green sheep pasture, gorse and pine shelter belts; yellow no-passing lines.', tier: 1 },
    { c: 'as gu mp', art: SC('c', 'steep', '#3f7a3a', '#5a9a42', null, 'asph', 'yy', 'w', '#5a9a42', 'palm jungle'), n: 'US Pacific islands: jungle-covered volcanic slopes, coconut palms and US-style yellow lines.', tier: 1 },
    // ---- South America ----
    { c: 'ar uy', art: SC('c', 'flat', null, '#8aa04e', 'euc', 'asph', 'yy', 'w', '#8aa04e', 'grass', null, 'cattle'), n: 'Pampas: endless flat grassland with cattle and eucalyptus windbreaks (Argentina, Uruguay).', tier: 1 },
    { c: 'ar cl', art: SC('g', 'flat', null, '#b0a070', null, 'asph', 'yy', 'w', '#b0a070', 'scrub'), n: 'Patagonia: flat, windswept, yellow-brown steppe with low scrub.', tier: 1 },
    { c: 'cl ar', art: SC('b', 'snow', '#7a7f88', '#8a9a5a', 'poplar', 'asph', 'wd', 'w', '#8a9a5a', 'poplar', null, 'vines'), n: 'Central Chile and Mendoza: vineyards and poplar rows under the Andes.', tier: 1 },
    { c: 'bo pe', art: SC('b', 'mtn', '#8a7a6a', '#a89a6a', null, 'asph', 'wd', 'w', '#a89a6a', 'grass'), n: 'Altiplano: high, cold, treeless plateau with bunch grass (Bolivia, southern Peru).', tier: 1 },
    { c: 'pe cl', art: SC('h', 'dune', '#d8c49a', '#d8c49a', null, 'asph', 'yd', 'w', '#d8c49a'), n: 'Pacific coastal desert: bare sand and haze (Peru, northern Chile).', tier: 1 },
    { c: 'co ec', art: SC('c', 'steep', '#3f7a3a', '#5a9a42', null, 'asph', 'yy', 'w', '#5a9a42', 'round jungle'), n: 'Northern Andes: steep, lush green mountainsides (Colombia, Ecuador).', tier: 1 },
    { c: 'br', art: SC('c', 'hills', '#6a8a4a', '#7a9a4a', null, 'red', 'n', 'n', null, 'grass round'), n: 'Brazil: rolling green hills and deep red-orange soil.', tier: 1 },
    { c: 'br', art: SC('c', 'hills', '#6a8a4a', '#8aa04e', null, 'red', 'n', 'n', null, 'araucaria grass'), n: 'Southern Brazil: candelabra-shaped Paraná pines over red soil.', tier: 1 },
  ];
  FM_CLUE_SET({
    id: 'landscape', name: 'Landscapes', section: 'Landscape', icon: '⛰',
    desc: 'The overall scenery: terrain, soil, vegetation and road markings.',
    guessQ: 'Where would you see this landscape?', spotQ: 'Which landscape would you see in {c}?',
    items: sceneItems,
  });

  // =====================================================================================
  // PLANTS DECK: one plant, large, on a ground strip.   a: { p: plant, g: ground }
  // =====================================================================================
  const GND = { dry: ['#d8c79a', '#c9b382'], green: ['#8ab05a', '#6f9a46'], red: ['#c46a3a', '#a8552e'], swamp: ['#7aa0a8', '#5f8a6a'], sand: ['#e2d2a6', '#cdb98a'], rock: ['#a8a296', '#8f897d'], forest: ['#5f7f42', '#4a6a36'] };
  const SPEC = {
    mopane: () => plantSvg('bush', 50, 130, 1.4, '#8a9a3a') + plantSvg('bush', 150, 130, 1.5, '#9aa83a') + `<path d="M100,130 V70" stroke="#5a4330" stroke-width="4"/>` + blob([[100, 70, 22], [84, 82, 14], [116, 82, 14]], '#a0a83f') + [[92, 66], [108, 74], [100, 56], [84, 78], [118, 84]].map(([x, y]) => `<path d="M${x},${y} q-5,-4 0,-8 q5,4 0,8 q5,-4 10,0 q-5,4 -10,0" fill="#c4c050" stroke="#7a7a2a" stroke-width=".6"/>`).join(''),
    baobab: () => plantSvg('baobab', 100, 132, 1.15),
    makalani: () => `<path d="M98,132 C96,110 104,96 100,80 C96,70 98,60 100,44" stroke="#9a8a72" stroke-width="5" fill="none"/>` + fan(100, 40, 22, '#6f8a5a', 14),
    cedar: () => [70, 100, 130].map((x, i) => `<path d="M${x - 2},132 V118" stroke="#7a4a32" stroke-width="5"/><path d="M${x},${22 + i % 2 * 10} C${x + 14},60 ${x + 18},100 ${x + 16},120 L${x - 16},120 C${x - 18},100 ${x - 14},60 ${x},${22 + i % 2 * 10}Z" fill="${i === 1 ? '#2c5a32' : '#3a6a3a'}"/>`).join(''),
    butterbur: () => [[50, 122, 30], [100, 118, 36], [150, 124, 28], [76, 108, 22], [126, 106, 24]].map(([x, y, r]) => `<path d="M${x},${y + r * 0.2} V132" stroke="#7aa04a" stroke-width="3"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.5}" fill="#6fa64a" stroke="#4a7a34" stroke-width="1.2"/><path d="M${x},${y} L${x - r * 0.7},${y - r * 0.2} M${x},${y} L${x + r * 0.7},${y - r * 0.2} M${x},${y} V${y - r * 0.45}" stroke="#4a7a34" stroke-width="1"/>`).join(''),
    cherry: () => `<path d="M96,132 L98,80 L70,58 M98,84 L128,56 M98,80 L100,48" stroke="#5a3a2a" stroke-width="6" fill="none" stroke-linecap="round"/>` + blob([[100, 52, 26], [70, 60, 22], [130, 58, 22], [84, 40, 18], [118, 40, 18], [56, 72, 12], [146, 72, 12]], '#f2b8c8') + blob([[90, 50, 6], [114, 46, 6], [70, 64, 5], [132, 62, 5]], '#e48aa6'),
    thistle: () => [[70, 60], [100, 44], [130, 62], [86, 76], [116, 80]].map(([x, y]) => `<path d="M${x},${y} Q${x + 4},${(y + 132) / 2} 100,132" stroke="#8aa08a" stroke-width="2.4" fill="none"/><circle cx="${x}" cy="${y}" r="11" fill="#6f8fd0"/><circle cx="${x}" cy="${y}" r="11" fill="none" stroke="#4a6ab0" stroke-width="2" stroke-dasharray="2 2"/>`).join('') + `<path d="M74,132 L86,116 L92,132 M108,132 L116,114 L126,132" fill="#9ab09a"/>`,
    oilpalm: () => [50, 150].map(x => `<path d="M${x - 5},132 L${x - 5},104 L${x + 5},104 L${x + 5},132Z" fill="#7a6a4a"/>` + [175, 150, 125, 100, 80, 55, 30, 5].map(a => frond(x, 102, a, 40, '#2f7a32', 3.4, 0.55)).join('')).join('') + `<path d="M95,132 L95,96 L105,96 L105,132Z" fill="#7a6a4a"/>` + [175, 150, 125, 100, 80, 55, 30, 5].map(a => frond(100, 94, a, 46, '#3a8a3a', 4, 0.55)).join(''),
    rubber: () => [30, 62, 94, 126, 158, 186].map((x, i) => `<path d="M${x - 3},132 L${x - 1},${40 + i % 2 * 6} L${x + 1},${40 + i % 2 * 6} L${x + 3},132Z" fill="#9a958a"/><path d="M${x - 3},108 l6,-4" stroke="#f4f4ee" stroke-width="2"/>`).join('') + blob([[30, 34, 16], [62, 28, 18], [94, 34, 16], [126, 28, 18], [158, 34, 16], [186, 30, 14]], '#4f8a3a'),
    meranti: () => plantSvg('jungle', 50, 132, 0.9) + plantSvg('jungle', 150, 132, 0.9) + `<path d="M96,132 L98,40 L102,40 L104,132Z" fill="#c9c2b4"/>` + blob([[100, 30, 18], [84, 38, 14], [116, 38, 14], [92, 20, 12], [110, 22, 12]], '#8aa860'),
    mesquite: () => `<path d="M100,132 L94,96 M100,132 L108,92 M100,132 L84,110 M100,132 L120,108" stroke="#6a5a42" stroke-width="3"/>` + blob([[90, 92, 18], [112, 88, 18], [80, 106, 12], [124, 104, 12], [100, 80, 14]], '#8a9a52'),
    datepalm: () => plantSvg('datepalm', 60, 132, 1.1) + plantSvg('datepalm', 140, 132, 1.25),
    gorse: () => tr(100, 132, 2.2, P.gorse()),
    hydrangea: () => `<rect x="10" y="92" width="180" height="40" rx="12" fill="#4f7a3a"/>` + [20, 44, 68, 92, 116, 140, 164, 186, 32, 56, 80, 104, 128, 152, 176].map((x, i) => `<circle cx="${x}" cy="${i < 8 ? 96 : 112}" r="11" fill="${i % 3 ? '#9ab4e6' : '#b9c4f0'}"/>`).join(''),
    fanpalm: () => plantSvg('fanpalm', 100, 132, 1.25, '#4a8a3f'),
    fireweed: () => [40, 62, 84, 106, 128, 150, 170].map((x, i) => `<path d="M${x},132 V${60 + i % 3 * 10}" stroke="#5a8a3a" stroke-width="2.4"/><path d="M${x},${60 + i % 3 * 10} l0,-24" stroke="#d63a9a" stroke-width="9" stroke-linecap="round"/>`).join(''),
    blackspruce: () => [70, 100, 130].map((x, i) => `<path d="M${x},132 V${30 + i * 6}" stroke="#4a3a2a" stroke-width="2"/>` + [0, 1, 2, 3, 4, 5, 6].map(k => `<path d="M${x - 7 + k * 0.6},${120 - k * 13} L${x + 7 - k * 0.6},${120 - k * 13}" stroke="#2a4030" stroke-width="5" stroke-linecap="round"/>`).join('') + `<ellipse cx="${x}" cy="${36 + i * 6}" rx="7" ry="9" fill="#2a4030"/>`).join(''),
    swordfern: () => [-70, -50, -30, -12, 12, 30, 50, 70].map(a => { const r = (90 - a) * Math.PI / 180, ex = 100 + Math.cos(r) * 64, ey = 132 - Math.sin(r) * 64; return `<path d="M100,132 Q${(100 + Math.cos(r) * 40).toFixed(0)},${(132 - Math.sin(r) * 56).toFixed(0)} ${ex.toFixed(0)},${(ey + 16).toFixed(0)}" stroke="#2f6a2f" stroke-width="7" fill="none" stroke-dasharray="2 1.2"/>`; }).join(''),
    ocote: () => [70, 132].map((x, i) => `<path d="M${x},132 L${x},${50 + i * 8}" stroke="#6a4a32" stroke-width="5"/>` + blob([[x - 14, 58 + i * 8, 14], [x + 12, 50 + i * 8, 16], [x, 38 + i * 8, 12], [x + 4, 66 + i * 8, 12]], i ? '#c99a3a' : '#a88a3a')).join(''),
    agavebig: () => `<path d="M100,110 V18" stroke="#8a7a52" stroke-width="4"/>` + [30, 44, 58].map(y => `<path d="M100,${y} l-12,-4 M100,${y} l12,-4" stroke="#8a7a52" stroke-width="3"/><circle cx="88" cy="${y - 5}" r="4" fill="#d6b83a"/><circle cx="112" cy="${y - 5}" r="4" fill="#d6b83a"/>`).join('') + tr(100, 132, 1.7, P.agave('#7aa098')),
    cardon: () => tr(100, 132, 1.15, P.cardon()),
    yuccatree: () => tr(100, 132, 1.25, P.yuccatree()),
    boojum: () => `<path d="M90,132 C92,100 98,50 104,12 C106,50 112,100 114,132Z" fill="#b8b07a"/>` + [20, 36, 52, 68, 84, 100, 116].map((y, i) => `<path d="M${(102 + (i % 2 ? 6 : -6) * (1 + i * 0.12)).toFixed(1)},${y} l${i % 2 ? 6 : -6},-4" stroke="#8a8a52" stroke-width="2"/>`).join(''),
    saguaro: () => tr(100, 132, 1.15, P.saguaro()),
    cholla: () => [[100, 70], [80, 84], [120, 82], [92, 56], [110, 58], [70, 100], [132, 100]].map(([x, y]) => `<path d="M100,132 L${x},${y}" stroke="#8a7a5a" stroke-width="4"/><ellipse cx="${x}" cy="${y}" rx="9" ry="13" fill="#c9c27a" stroke="#a89a52" stroke-dasharray="1.5 1.5"/>`).join(''),
    joshua: () => tr(100, 132, 1.3, P.joshua()),
    sequoia: () => `<path d="M80,132 C84,100 88,60 92,14 L108,14 C112,60 116,100 120,132Z" fill="#a24a2a"/><path d="M92,132 V20 M100,132 V16 M108,132 V20" stroke="#7a3a22" stroke-width="2"/>` + blob([[80, 22, 14], [120, 20, 14], [70, 44, 10], [130, 42, 10]], '#3a5a32'),
    spanishmoss: () => `<path d="M100,132 L98,80 L56,60 M98,86 L150,58 M98,80 L96,50" stroke="#5a4a3a" stroke-width="7" fill="none" stroke-linecap="round"/>` + blob([[100, 48, 24], [60, 56, 20], [146, 54, 20]], '#4f6a3a') + [56, 64, 72, 120, 132, 144, 150, 84, 106].map((x, i) => `<path d="M${x},${62 + i % 3 * 4} q3,16 -1,${30 + i % 4 * 6}" stroke="#b9bcae" stroke-width="5" fill="none" stroke-linecap="round"/>`).join(''),
    wisteria: () => blob([[60, 70, 30], [130, 64, 34], [96, 52, 26]], '#5f8a42') + [50, 62, 74, 86, 98, 110, 122, 134, 146, 158].map((x, i) => `<path d="M${x},${78 + i % 2 * 6} v${24 + i % 3 * 8}" stroke="#a88ad6" stroke-width="7" stroke-linecap="round"/>`).join(''),
    sumac: () => [70, 100, 130].map((x, i) => `<path d="M${x},132 L${x + (i - 1) * 6},70" stroke="#7a5a42" stroke-width="3"/>` + [-1, 1].flatMap(sd => [0, 1, 2].map(k => `<path d="M${x + (i - 1) * 6},${76 + k * 10} l${sd * 26},${-6 + k * 2}" stroke="#4f8a3a" stroke-width="5" stroke-dasharray="3 1.5"/>`)).join('') + `<path d="M${x + (i - 1) * 6},70 l-4,-16 l8,0Z" fill="#b8282e"/>`).join(''),
    hemlock: () => `<path d="M100,132 V20" stroke="#5a4030" stroke-width="5"/>` + [0, 1, 2, 3, 4, 5].map(k => `<path d="M100,${30 + k * 16} Q${80 - k * 6},${34 + k * 16} ${70 - k * 6},${46 + k * 16} M100,${30 + k * 16} Q${120 + k * 6},${34 + k * 16} ${130 + k * 6},${46 + k * 16}" stroke="#2f5a3a" stroke-width="9" fill="none" stroke-linecap="round"/>`).join('') + `<path d="M100,14 q6,6 2,14" stroke="#2f5a3a" stroke-width="5" fill="none"/>`,
    loblolly: () => [70, 104, 138].map((x, i) => tr(x, 132, 1.15 - i % 2 * 0.1, P.pine())).join(''),
    cottonwood: () => `<path d="M92,132 L96,80 L66,52 M96,84 L132,48 M97,80 L100,40" stroke="#7a6a58" stroke-width="10" fill="none" stroke-linecap="round"/>` + blob([[100, 40, 30], [64, 52, 26], [136, 48, 28], [80, 28, 20], [120, 26, 20]], '#5f8f3f'),
    aspen: () => [56, 84, 112, 140].map((x, i) => `<path d="M${x - 3},132 L${x - 2},${44 + i % 2 * 8} L${x + 2},${44 + i % 2 * 8} L${x + 3},132Z" fill="#eeeee6" stroke="#999" stroke-width=".6"/><path d="M${x - 3},${110 - i * 4}h4M${x},${90 - i * 2}h3" stroke="#333" stroke-width="2"/>` + blob([[x, 40 + i % 2 * 8, 14], [x - 8, 52 + i % 2 * 8, 10], [x + 8, 52 + i % 2 * 8, 10]], i % 2 ? '#e7c22e' : '#f0d23a')).join(''),
    whitepine: () => `<path d="M100,132 V18" stroke="#5a4535" stroke-width="5"/>` + [[30, -1, 34], [44, 1, 36], [60, -1, 40], [78, 1, 38], [96, -1, 36]].map(([y, sd, L]) => `<path d="M100,${y} L${100 + sd * L},${y + 4}" stroke="#4a6a3a" stroke-width="2"/><ellipse cx="${100 + sd * L * 0.8}" cy="${y + 1}" rx="${L * 0.45}" ry="6" fill="#4f7a3f"/><ellipse cx="${100 - sd * L * 0.3}" cy="${y + 4}" rx="${L * 0.3}" ry="5" fill="#4f7a3f"/>`).join('') + `<ellipse cx="100" cy="18" rx="10" ry="6" fill="#4f7a3f"/>`,
    redbud: () => `<path d="M100,132 L98,84 L68,60 M98,88 L132,60 M98,84 L102,48" stroke="#4a3a32" stroke-width="5" fill="none" stroke-linecap="round"/>` + [...Array(28)].map((_, i) => { const a = i * 2.4, r = 8 + (i * 7) % 36; return `<circle cx="${(100 + Math.cos(a) * r * 1.3).toFixed(0)}" cy="${(64 + Math.sin(a) * r * 0.75).toFixed(0)}" r="4" fill="${i % 2 ? '#c84a9a' : '#d870b0'}"/>`; }).join(''),
    lodgepole: () => [44, 70, 96, 122, 148, 172].map((x, i) => `<path d="M${x},132 V${30 + i % 3 * 8}" stroke="#7a5a3a" stroke-width="3.5"/><path d="M${x},${26 + i % 3 * 8} L${x + 9},${64 + i % 3 * 8} L${x - 9},${64 + i % 3 * 8}Z" fill="#3a6a3a"/>`).join(''),
    magnolia: () => `<path d="M100,132 V110" stroke="#5a4535" stroke-width="7"/><path d="M100,14 C130,40 146,80 140,112 L60,112 C54,80 70,40 100,14Z" fill="#244a2a"/>` + [[86, 50], [112, 62], [80, 84], [120, 92], [100, 76], [94, 100]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#f6f4ea"/>`).join(''),
    birch: () => [70, 100, 130].map((x, i) => tr(x, 132, 1.25 - i % 2 * 0.15, P.birch())).join(''),
    mimosa: () => `<path d="M100,132 L98,86 L66,66 M98,90 L134,64" stroke="#6a5a4a" stroke-width="5" fill="none"/><ellipse cx="100" cy="64" rx="64" ry="24" fill="#6a9a4a"/>` + [[60, 52], [80, 44], [100, 50], [120, 42], [140, 52], [70, 66], [110, 66], [130, 62], [90, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#f2a0c0"/><circle cx="${x}" cy="${y}" r="3" fill="#fff0f4"/>`).join(''),
    pricklypear: () => [[100, 112, 16, 20], [80, 92, 12, 15], [118, 88, 12, 15], [70, 116, 12, 14], [132, 114, 12, 14], [100, 76, 10, 13]].map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#5f9a4a" stroke="#3f7a3a"/>`).join('') + blob([[80, 78, 3], [118, 74, 3], [100, 64, 3]], '#f2d23a'),
    euc: () => tr(100, 132, 1.25, P.euc()),
    heath: () => tr(100, 132, 2.2, P.heath()),
    kauri: () => `<path d="M88,132 L92,52 L108,52 L112,132Z" fill="#9a958a"/><path d="M96,52 L72,34 M104,52 L130,32 M100,52 V24" stroke="#8a857a" stroke-width="6" stroke-linecap="round"/>` + blob([[70, 30, 16], [130, 28, 16], [100, 20, 18], [86, 38, 12], [116, 38, 12]], '#4a6a3a'),
    parana: () => tr(100, 132, 1.25, P.araucaria()),
    echinopsis: () => [[100, 112], [62, 82], [140, 90], [36, 70], [168, 74]].map(([x, h], i) => tr(x, 132, 1, column(0, 18 - i * 2, h, '#7a9a6a'))).join(''),
    poplar: () => [30, 62, 94, 126, 158, 186].map((x, i) => tr(x, 132, 1.15, P.poplar(i % 2 ? '#c9a83a' : '#b8a43a'))).join(''),
    cecropia: () => `<path d="M98,132 L99,52 M99,60 L76,40 M99,58 L124,38 M99,52 L100,30" stroke="#e8e4dc" stroke-width="5" fill="none" stroke-linecap="round"/>` + [[76, 38], [124, 36], [100, 26]].map(([x, y]) => fan(x, y, 14, '#8aa860', 9, 160, 380)).join(''),
    xiquexique: () => [[-60, 18], [-30, 34], [0, 26], [30, 40], [60, 20]].map(([dx, h]) => `<path d="M100,128 Q${100 + dx * 0.5},${128 - h / 2} ${100 + dx},${128 - h}" stroke="#7aa08a" stroke-width="12" fill="none" stroke-linecap="round"/>`).join(''),
    wintersbark: () => `<path d="M100,132 V66" stroke="#7a6a5a" stroke-width="6"/>` + blob([[100, 56, 24], [80, 70, 16], [120, 70, 16], [100, 36, 14]], '#9ab84a') + blob([[90, 50, 3], [110, 60, 3], [100, 40, 3]], '#f4f4ea'),
    gunnera: () => [[60, 100, 34], [128, 90, 40], [96, 116, 26]].map(([x, y, r]) => `<path d="M${x},${y} V132" stroke="#8a4a3a" stroke-width="4"/><path d="M${x - r},${y} Q${x - r * 0.5},${y - r * 0.7} ${x},${y - r * 0.3} Q${x + r * 0.5},${y - r * 0.8} ${x + r},${y} Q${x},${y + r * 0.3} ${x - r},${y}Z" fill="#3f7a2f" stroke="#2a5a22"/>`).join(''),
    nothofagus: () => `<path d="M100,132 L98,60 M98,90 L70,70 M99,80 L130,62" stroke="#5a4a3a" stroke-width="6" fill="none"/>` + blob([[62, 70, 20], [86, 58, 22], [116, 56, 24], [140, 68, 20], [100, 38, 22], [76, 42, 16], [124, 40, 16]], '#33552e') + blob([[90, 50, 8], [118, 46, 8], [70, 62, 6]], '#4a7040'),
    monkey: () => tr(100, 132, 1.25, P.monkey()),
    waxpalm: () => plantSvg('round', 40, 132, 0.8) + plantSvg('round', 165, 132, 0.7) + `<path d="M98,132 L99,22 L101,22 L102,132Z" fill="#e6e2d8"/>` + [170, 140, 110, 80, 50, 15].map(a => frond(100, 20, a, 26, '#3f7a3a', 3, 0.5)).join(''),
    ceiba: () => `<path d="M80,132 L90,96 L92,56 L108,56 L110,96 L120,132Z" fill="#a6a59a"/><path d="M80,132 L72,132 L90,110 M120,132 L130,132 L110,110" fill="#a6a59a" stroke="#a6a59a" stroke-width="4"/><ellipse cx="100" cy="44" rx="80" ry="18" fill="#4a7a3a"/><path d="M96,56 L50,44 M104,56 L152,44" stroke="#8a897e" stroke-width="5"/>`,
    papaya: () => [72, 132].map((x, i) => { const y = 46 + i * 10; return `<path d="M${x - 3},132 L${x - 2},${y} L${x + 2},${y} L${x + 3},132Z" fill="#a6a08a"/>` + [160, 130, 100, 70, 40, 15].map(a => `<path d="M${x},${y} L${(x + Math.cos(a * Math.PI / 180) * 24).toFixed(0)},${(y - Math.sin(a * Math.PI / 180) * 16 + 6).toFixed(0)}" stroke="#4f8a3a" stroke-width="2"/>`).join('') + [20, 90, 160].map(a => `<ellipse cx="${(x + Math.cos(a * Math.PI / 180) * 22).toFixed(0)}" cy="${(y - Math.sin(a * Math.PI / 180) * 14 - 2).toFixed(0)}" rx="10" ry="6" fill="#4f8a3a"/>`).join('') + blob([[x - 4, y + 8, 4.5], [x + 4, y + 10, 4.5], [x, y + 14, 4.5]], '#8ab03a'); }).join(''),
    banana: () => [50, 100, 150].map((x, i) => `<path d="M${x - 4},132 L${x - 3},${84 + i % 2 * 6} L${x + 3},${84 + i % 2 * 6} L${x + 4},132Z" fill="#7a9a4a"/>` + [-1, 1].map(sd => `<path d="M${x},${86 + i % 2 * 6} Q${x + sd * 20},50 ${x + sd * 40},${70 + i % 2 * 6} Q${x + sd * 20},72 ${x},${92 + i % 2 * 6}Z" fill="#5f9a3a" stroke="#3f7a2a"/>`).join('') + `<path d="M${x},${86 + i % 2 * 6} Q${x + 4},40 ${x + 10},34 Q${x + 2},60 ${x},${86 + i % 2 * 6}Z" fill="#6aa840"/>`).join(''),
    jasminocereus: () => `<path d="M96,132 L96,92 L104,92 L104,132Z" fill="#8a7a62"/>` + [[-30, 70], [-14, 50], [0, 40], [16, 52], [30, 66]].map(([dx, top]) => `<path d="M100,94 Q${100 + dx * 0.3},84 ${100 + dx},80 V${top}" stroke="#5f8a52" stroke-width="10" fill="none" stroke-linecap="round"/>`).join(''),
    opuntiatree: () => `<path d="M94,132 L96,80 L104,80 L106,132Z" fill="#8a7a62"/>` + [[100, 68, 14, 16], [80, 74, 12, 14], [120, 72, 12, 14], [90, 54, 11, 13], [112, 52, 11, 13], [70, 58, 10, 12], [130, 58, 10, 12], [100, 40, 10, 12]].map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#6a9a5a" stroke="#4a7a3a"/>`).join(''),
    torch: () => [[-36, 60], [-20, 84], [-6, 96], [8, 90], [22, 78], [36, 58]].map(([dx, h]) => tr(100 + dx, 132, 1, column(0, 11, h, '#8aa07a'))).join(''),
    moriche: () => `<path d="M97,132 L98,40 L102,40 L103,132Z" fill="#8a7a6a"/>` + fan(100, 34, 28, '#3f7a3a', 16),
    cinchona: () => `<path d="M100,132 L99,70 M99,90 L76,70 M99,84 L124,66" stroke="#6a4a3a" stroke-width="5" fill="none"/>` + blob([[100, 58, 22], [76, 68, 16], [124, 64, 16], [90, 44, 14], [112, 46, 14]], '#5f7a3a') + blob([[86, 56, 5], [112, 54, 5], [100, 66, 5], [76, 70, 4], [124, 62, 4]], '#b8423a'),
  };
  A.add('la-plant', a => {
    const g = GND[a.g] || GND.green, f = SPEC[a.p];
    return svg(`<path d="M0,128 Q100,120 200,128 L200,150 L0,150Z" fill="${g[0]}"/><path d="M0,136 Q100,130 200,136 L200,150 L0,150Z" fill="${g[1]}"/>` + (f ? f() : ''), 'Plant');
  });
  const PL = (p, g) => ({ t: 'la-plant', p, g });
  FM_CLUE_SET({
    id: 'la-plants', name: 'Trees & plants', section: 'Landscape', icon: '🌴',
    desc: 'Distinctive trees, cactuses and plants that point to a country or region.',
    guessQ: 'Where does this plant grow by the roadside?', spotQ: 'Which plant would you see in {c}?',
    items: [
      { c: 'bw', art: PL('mopane', 'dry'), n: 'Mopane: scrubby trees with butterfly-shaped leaves covering northern Botswana (also Zimbabwe, Namibia).', tier: 2 },
      { c: 'mg', art: PL('baobab', 'red'), n: 'Grandidier\'s baobab: huge smooth trunks with a tiny crown, western Madagascar.', tier: 1 },
      { c: 'na', art: PL('makalani', 'dry'), n: 'Makalani palm: a slim fan palm with a bulging trunk, northern Namibia.', tier: 2 },
      { c: 'jp pt', art: PL('cedar', 'forest'), n: 'Japanese cedar (sugi): dense, narrow dark plantations in Japan; also planted on the Azores.', tier: 1 },
      { c: 'jp ru', art: PL('butterbur', 'green'), n: 'Giant butterbur: huge round leaves along the roadside in Hokkaido and the Russian Far East.', tier: 2 },
      { c: 'jp', art: PL('cherry', 'green'), n: 'Japanese cherry in pink spring bloom.', tier: 2 },
      { c: 'lb', art: PL('thistle', 'dry'), n: 'Globe thistle: spiky blue balls on dry Lebanese hillsides.', tier: 3 },
      { c: 'my id', art: PL('oilpalm', 'red'), n: 'Oil palm plantations: short, shaggy palms in endless rows, everywhere in Malaysia (and Indonesia).', tier: 1 },
      { c: 'my', art: PL('rubber', 'forest'), n: 'Pará rubber trees: thin grey trunks in neat plantation rows, often with tapping cuts.', tier: 2 },
      { c: 'my', art: PL('meranti', 'forest'), n: 'Yellow meranti: giant rainforest trees towering over the jungle canopy.', tier: 3 },
      { c: 'om', art: PL('mesquite', 'sand'), n: 'Mesquite (Neltuma juliflora): wispy, invasive desert shrub in Oman.', tier: 2 },
      { c: 'om', art: PL('datepalm', 'sand'), n: 'Date palms: rough-trunked palms in oasis groves.', tier: 1 },
      { c: 'im', art: PL('gorse', 'green'), n: 'Gorse: spiny bushes with bright yellow flowers, very common on the Isle of Man.', tier: 1 },
      { c: 'pt', art: PL('hydrangea', 'green'), n: 'Hydrangeas: blue flower hedges lining roads on the Azores (blue because the soil is acidic).', tier: 1 },
      { c: 'bm us', art: PL('fanpalm', 'green'), n: 'Sabal fan palms: the Bermuda palmetto, and the cabbage palm of Florida and the US southeast.', tier: 2 },
      { c: 'ca', art: PL('fireweed', 'green'), n: 'Fireweed: tall magenta flower spikes along northern roads in summer.', tier: 2 },
      { c: 'ca us', art: PL('blackspruce', 'swamp'), n: 'Black spruce: skinny, scraggly spruces with a club top in boreal bogs (Canada, Alaska).', tier: 1 },
      { c: 'ca us', art: PL('swordfern', 'forest'), n: 'Western sword fern: big fern clumps in Pacific coast forests, from Alaska to California and BC.', tier: 2 },
      { c: 'gt mx', art: PL('ocote', 'dry'), n: 'Ocote pine: open, orange-tinged pines of the Central American highlands.', tier: 2 },
      { c: 'mx', art: PL('agavebig', 'dry'), n: 'Century plant: a big agave rosette with a tall flower stalk.', tier: 2 },
      { c: 'mx', art: PL('cardon', 'sand'), n: 'Mexican giant cardón: massive, many-armed cactus of Baja California and Sonora.', tier: 2 },
      { c: 'mx us', art: PL('yuccatree', 'dry'), n: 'Tree yucca (Yucca filifera): common between Monterrey and Mexico City, rare in the US southwest.', tier: 2 },
      { c: 'mx', art: PL('boojum', 'sand'), n: 'Boojum (cirio): an upside-down carrot of a tree, only in Baja California.', tier: 3 },
      { c: 'us', art: PL('saguaro', 'dry'), n: 'Saguaro: tall cactus with upturned arms, Sonoran Desert in Arizona.', tier: 1 },
      { c: 'us', art: PL('cholla', 'dry'), n: 'Cholla: shrubby cactus with segmented joints, US southwest deserts.', tier: 2 },
      { c: 'us', art: PL('joshua', 'dry'), n: 'Joshua tree: twisted branches with spiky tufts, Mojave Desert.', tier: 1 },
      { c: 'us', art: PL('sequoia', 'forest'), n: 'Giant sequoia: enormous red trunks, Sierra Nevada in California.', tier: 3 },
      { c: 'us', art: PL('spanishmoss', 'green'), n: 'Spanish moss hanging from oaks: coastal US from east Texas to Virginia.', tier: 1 },
      { c: 'us', art: PL('wisteria', 'green'), n: 'Wisteria: hanging purple flowers in spring, mostly the US southeast.', tier: 3 },
      { c: 'us', art: PL('sumac', 'green'), n: 'Sumac: ladder-like leaves and red cone-shaped fruit clusters along US roadsides.', tier: 2 },
      { c: 'us', art: PL('hemlock', 'forest'), n: 'Eastern hemlock: a drooping, feathery conifer of the US northeast and Appalachians.', tier: 2 },
      { c: 'us', art: PL('loblolly', 'green'), n: 'Loblolly pine: tall bare trunks with a crown on top, the US southeast\'s plantation pine.', tier: 1 },
      { c: 'us', art: PL('cottonwood', 'green'), n: 'Eastern cottonwood: big, broad trees along rivers of the US plains.', tier: 2 },
      { c: 'us', art: PL('aspen', 'forest'), n: 'Quaking aspen: white trunks turning golden yellow in autumn, Rocky Mountains.', tier: 2 },
      { c: 'us', art: PL('whitepine', 'green'), n: 'Eastern white pine: flat, layered branches, US northeast and Great Lakes.', tier: 2 },
      { c: 'us', art: PL('redbud', 'forest'), n: 'Eastern redbud: bare branches covered in magenta-pink spring flowers.', tier: 3 },
      { c: 'us', art: PL('lodgepole', 'forest'), n: 'Lodgepole pine: very straight, thin pines in dense stands of the Rockies.', tier: 2 },
      { c: 'us', art: PL('magnolia', 'green'), n: 'Southern magnolia: dense, glossy dark-green cone with big white flowers.', tier: 3 },
      { c: 'us', art: PL('birch', 'forest'), n: 'Paper birch: white peeling trunks, US north and Canada.', tier: 2 },
      { c: 'us', art: PL('mimosa', 'green'), n: 'Mimosa (silk tree): pink powder-puff flowers and fern-like leaves, US southeast.', tier: 3 },
      { c: 'us', art: PL('pricklypear', 'sand'), n: 'Eastern prickly pear: low pad cactus on the US east coast, Florida to Massachusetts.', tier: 3 },
      { c: 'au', art: PL('euc', 'dry'), n: 'Eucalyptus (gum tree): pale smooth trunks and sparse grey-green leaves.', tier: 1 },
      { c: 'au', art: PL('heath', 'sand'), n: 'Low coastal heath: dense grey-green shrubland with no trees.', tier: 2 },
      { c: 'nz', art: PL('kauri', 'forest'), n: 'Kauri: massive straight grey trunks, northern New Zealand.', tier: 3 },
      { c: 'br ar cl', art: PL('parana', 'red'), n: 'Paraná pine: candelabra branches with flat tufts, southern Brazil and Misiones.', tier: 1 },
      { c: 'ar bo', art: PL('echinopsis', 'rock'), n: 'Cardón (Echinopsis atacamensis): tall columnar cactuses on Andean slopes.', tier: 2 },
      { c: 'ar', art: PL('poplar', 'dry'), n: 'Lombardy poplars in rows as windbreaks, common in western Argentina.', tier: 2 },
      { c: 'br co ec', art: PL('cecropia', 'green'), n: 'Trumpet tree (Cecropia): pale trunk with candelabra branches and big hand-shaped leaves.', tier: 2 },
      { c: 'br', art: PL('xiquexique', 'sand'), n: 'Xique-xique: low, sprawling cactus of the dry Brazilian northeast.', tier: 2 },
      { c: 'cl', art: PL('wintersbark', 'green'), n: 'Winter\'s bark (canelo): light-green tree with white flowers, southern Chile.', tier: 3 },
      { c: 'cl', art: PL('gunnera', 'green'), n: 'Giant rhubarb (nalca): enormous leaves on roadsides in southern Chile.', tier: 2 },
      { c: 'cl', art: PL('nothofagus', 'forest'), n: 'Southern beech: layered, flat-branched forests of southern Chile and Patagonia.', tier: 2 },
      { c: 'cl', art: PL('monkey', 'rock'), n: 'Monkey puzzle tree: dome-topped araucaria with rope-like branches, Chilean Andes.', tier: 2 },
      { c: 'co', art: PL('waxpalm', 'green'), n: 'Quindío wax palm: extremely tall, thin palms in the Colombian coffee region.', tier: 2 },
      { c: 'co', art: PL('ceiba', 'green'), n: 'Ceiba: huge buttressed trunk and a wide, flat crown.', tier: 3 },
      { c: 'ec pe', art: PL('papaya', 'red'), n: 'Papaya: a single stem with fruit hanging under a tuft of leaves.', tier: 2 },
      { c: 'ec', art: PL('banana', 'green'), n: 'Banana plantations, everywhere in coastal Ecuador.', tier: 1 },
      { c: 'ec', art: PL('jasminocereus', 'rock'), n: 'Candelabra cactus: tree cactus of the Galápagos.', tier: 3 },
      { c: 'ec', art: PL('opuntiatree', 'rock'), n: 'Tree prickly pear (Opuntia megasperma): Galápagos.', tier: 3 },
      { c: 'pe', art: PL('torch', 'sand'), n: 'Peruvian torch cactus: clumps of columnar cactuses in Andean valleys.', tier: 2 },
      { c: 'pe', art: PL('moriche', 'swamp'), n: 'Moriche palm: tall fan palms in the swamps of the Peruvian Amazon.', tier: 3 },
      { c: 'pe', art: PL('cinchona', 'forest'), n: 'Cinchona (quinine tree): reddish leaves, Andean cloud forest; Peru\'s national tree.', tier: 3 },
    ],
  });

  // =====================================================================================
  // ARCHITECTURE: one house, front view.   a: { k: kind, f: floors, w: wall, r: roof, m: material, p: pitch, x: extras }
  // =====================================================================================
  const GY = 132; let FH = 22;
  function matOverlay(m, w, x0, y0, x1, y1) {
    const dk = shade(w, 0.78), W = x1 - x0, Hh = y1 - y0; let o = '';
    switch (m) {
      case 'brick': for (let y = y0 + 4; y < y1; y += 4) o += `<path d="M${x0},${y}H${x1}" stroke="${dk}" stroke-width=".8"/>`; for (let y = y0, r = 0; y < y1; y += 4, r++) for (let x = x0 + (r % 2 ? 4 : 0); x < x1; x += 8) o += `<path d="M${x},${y}V${y + 4}" stroke="${dk}" stroke-width=".6"/>`; return o;
      case 'wood': for (let y = y0 + 4; y < y1; y += 4) o += `<path d="M${x0},${y}H${x1}" stroke="${dk}" stroke-width="1"/>`; return o;
      case 'vwood': for (let x = x0 + 5; x < x1; x += 5) o += `<path d="M${x},${y0}V${y1}" stroke="${dk}" stroke-width="1"/>`; return o;
      case 'log': for (let y = y0 + 5; y < y1; y += 5) o += `<path d="M${x0 - 3},${y}H${x1 + 3}" stroke="${dk}" stroke-width="2.2" stroke-linecap="round"/>`; return o;
      case 'stone': for (let y = y0 + 3, r = 0; y < y1 - 2; y += 7, r++) for (let x = x0 + 2 + (r % 2) * 5; x < x1 - 4; x += 11) o += `<rect x="${x}" y="${y}" width="9" height="5" rx="2" fill="${dk}" opacity=".55"/>`; return o;
      case 'shingle': for (let y = y0 + 3, r = 0; y < y1; y += 4, r++) for (let x = x0 + (r % 2) * 2.5; x < x1; x += 5) o += `<path d="M${x},${y} a2.5,2.5 0 0 0 5,0" fill="none" stroke="${dk}" stroke-width=".8"/>`; return o;
      case 'sq': for (let y = y0 + 4; y < y1; y += 5) o += `<path d="M${x0},${y}H${x1}" stroke="${dk}" stroke-width=".8"/>`; for (let x = x0 + 5; x < x1; x += 5) o += `<path d="M${x},${y0}V${y1}" stroke="${dk}" stroke-width=".6"/>`; return o;
      case 'timber': o += `<path d="M${x0},${y0 + 1}H${x1}M${x0},${(y0 + y1) / 2}H${x1}M${x0},${y1 - 1}H${x1}" stroke="#4a3022" stroke-width="2.4"/>`; for (let x = x0 + 2; x < x1; x += 14) o += `<path d="M${x},${y0}V${y1}M${x},${y0} L${x + 14},${(y0 + y1) / 2}" stroke="#4a3022" stroke-width="2"/>`; return o;
      case 'block': o = matOverlay('brick', w, x0, y0, x1, y1); for (let i = 0; i <= 3; i++) o += `<rect x="${x0 + W * i / 3 - 2}" y="${y0}" width="4" height="${Hh}" fill="#b9b6ae"/>`; for (let y = y1; y >= y0; y -= FH) o += `<rect x="${x0}" y="${y - 2}" width="${W}" height="4" fill="#b9b6ae"/>`; return o;
      default: return '';
    }
  }
  function windows(x0, x1, floors, n, opt) {
    let o = ''; const W = x1 - x0, ww = opt.big ? 16 : 9, wh = opt.big ? 13 : 11, fc = opt.win || '#f4f4f0';
    for (let f = opt.skip0 ? 1 : 0; f < floors; f++) {
      const yb = GY - f * FH, y = yb - FH + 5;
      for (let i = 0; i < n; i++) {
        const cx = x0 + W * (i + 0.5) / n;
        if (f === 0 && opt.door && i === Math.floor(n / 2)) { o += `<rect x="${cx - 5}" y="${yb - 16}" width="10" height="16" fill="${opt.doorc || '#6a4a32'}"/>`; continue; }
        if (opt.arch) o += `<path d="M${cx - ww / 2},${y + wh} V${y + 4} A${ww / 2},${ww / 2} 0 0 1 ${cx + ww / 2},${y + 4} V${y + wh}Z" fill="#3d4b5a" stroke="${fc}" stroke-width="1.4"/>`;
        else o += `<rect x="${cx - ww / 2}" y="${y}" width="${ww}" height="${wh}" fill="#3d4b5a" stroke="${fc}" stroke-width="1.4"/>`;
        if (opt.shut) o += `<rect x="${cx - ww / 2 - 5}" y="${y}" width="4.5" height="${wh}" fill="${opt.shut}"/><rect x="${cx + ww / 2 + 0.5}" y="${y}" width="4.5" height="${wh}" fill="${opt.shut}"/>`;
      }
    }
    return o;
  }
  A.add('la-house', a => {
    const xs = (a.x || '').split(' ').filter(Boolean), has = k => xs.find(x => x === k || x.startsWith(k + ':')), val = k => { const v = has(k); return v && v.includes(':') ? v.split(':')[1] : null; };
    const w = col(a.w || '#efe9dc'), r = col(a.r || '#b8492e'), f = a.f || 1, id = A.uid();
    FH = f === 1 ? 36 : f === 2 ? 28 : f === 3 ? 25 : 20;
    let s = `<rect x="0" y="${GY}" width="200" height="${150 - GY}" fill="#9aa88a"/>`;
    const pitch = { low: 12, mid: 22, steep: 36 }[a.p] || 18;
    let x0 = 52, x1 = 148;
    const wopt = { door: true, shut: val('shut'), win: val('win'), arch: !!has('arch'), big: !!has('bigwin') };
    const wall = (x0, x1, yT) => `<clipPath id="${id}"><rect x="${x0}" y="${yT}" width="${x1 - x0}" height="${GY - yT}"/></clipPath><rect x="${x0}" y="${yT}" width="${x1 - x0}" height="${GY - yT}" fill="${w}"/><g clip-path="url(#${id})">${matOverlay(a.m, w, x0, yT, x1, GY)}</g>`;
    const tin = pts => has('tin') ? `<clipPath id="${id}r"><polygon points="${pts}"/></clipPath><g clip-path="url(#${id}r)"><path d="${[...Array(36)].map((_, i) => `M${12 + i * 5},0V150`).join('')}" stroke="${shade(r, 0.8)}" stroke-width="1"/></g>` : '';
    const topY = GY - f * FH;
    switch (a.k) {
      case 'cone': {
        s += `<clipPath id="${id}"><path d="M64,${GY} L64,${GY - 34} Q100,${GY - 40} 136,${GY - 34} L136,${GY}Z"/></clipPath><path d="M64,${GY} L64,${GY - 34} Q100,${GY - 40} 136,${GY - 34} L136,${GY} Q100,${GY + 4} 64,${GY}Z" fill="${w}"/><g clip-path="url(#${id})">${matOverlay(a.m, w, 64, GY - 40, 136, GY)}</g>`;
        s += `<path d="M54,${GY - 30} L100,${GY - 92} L146,${GY - 30} Q100,${GY - 22} 54,${GY - 30}Z" fill="${r}"/>` + [...Array(9)].map((_, i) => `<path d="M100,${GY - 90} L${58 + i * 10.5},${GY - 30}" stroke="${shade(r, 0.8)}" stroke-width="1.2"/>`).join('') + `<rect x="92" y="${GY - 24}" width="16" height="24" fill="#3a3028"/>`;
        return svg(s, 'Rondavel');
      }
      case 'ger':
        s += `<path d="M44,${GY} L44,${GY - 34} L100,${GY - 58} L156,${GY - 34} L156,${GY}Z" fill="#f4f2ec" stroke="#aaa"/><path d="M44,${GY - 34} L100,${GY - 58} L156,${GY - 34}" stroke="#c9c4b8" stroke-width="4" fill="none"/><path d="M44,${GY - 22}H156M44,${GY - 10}H156" stroke="#8a6a4a" stroke-width="1.6"/><rect x="90" y="${GY - 28}" width="20" height="28" fill="#d2632a"/><path d="M94,${GY - 28} v28 M106,${GY - 28} v28" stroke="#f2c81f" stroke-width="1.4"/><rect x="96" y="${GY - 64}" width="8" height="8" fill="#999"/>`;
        return svg(s, 'Ger');
      case 'fale':
        s += `<rect x="30" y="${GY - 10}" width="140" height="10" fill="#2f8fd8"/><path d="M26,${GY - 50} Q100,${GY - 94} 174,${GY - 50}Z" fill="${r}"/>` + [36, 52, 68, 84, 100, 116, 132, 148, 164].map(x => `<rect x="${x - 2.5}" y="${GY - 50}" width="5" height="40" fill="#f4f4f0"/>`).join('') + `<path d="M30,${GY - 26}H170" stroke="${w}" stroke-width="3"/>`;
        return svg(s, 'Fale');
      case 'hay':
        s += [44, 84, 124, 160].map(x => `<rect x="${x - 3}" y="${GY - 80}" width="6" height="80" fill="${w}"/>`).join('') + [...Array(9)].map((_, i) => `<path d="M40,${GY - 72 + i * 8}H164" stroke="#9a7a52" stroke-width="2.4"/>`).join('') + `<path d="M30,${GY - 78} L100,${GY - 96} L174,${GY - 78}Z" fill="${r}"/>`;
        return svg(s, 'Hayrack');
      case 'stilt': case 'qld': {
        const yT = a.k === 'stilt' ? GY - 72 : GY - 64, yB = a.k === 'stilt' ? GY - 36 : GY - 26;
        s += [62, 86, 114, 138].map(x => `<rect x="${x - 2.5}" y="${yB}" width="5" height="${GY - yB}" fill="${a.k === 'stilt' ? '#5a4a3a' : '#f4f4f0'}"/>`).join('');
        s += `<clipPath id="${id}"><rect x="56" y="${yT}" width="88" height="${yB - yT}"/></clipPath><rect x="56" y="${yT}" width="88" height="${yB - yT}" fill="${w}"/><g clip-path="url(#${id})">${matOverlay(a.m, w, 56, yT, 144, yB)}</g>`;
        s += `<rect x="70" y="${yT + 8}" width="12" height="14" fill="#3d4b5a"/><rect x="118" y="${yT + 8}" width="12" height="14" fill="#3d4b5a"/><rect x="94" y="${yT + 8}" width="12" height="${yB - yT - 8}" fill="#6a4a32"/>`;
        s += `<path d="M106,${yB} L126,${GY}" stroke="#5a4a3a" stroke-width="5"/>`;
        const rp = `46,${yT + 2} 100,${yT - 30} 154,${yT + 2}`; s += `<polygon points="${rp}" fill="${r}"/>` + tin(rp);
        if (has('ver')) s += `<rect x="50" y="${yT + 2}" width="100" height="3" fill="#f4f4f0"/>` + [56, 76, 124, 144].map(x => `<rect x="${x - 1}" y="${yT + 4}" width="2" height="${yB - yT - 4}" fill="#f4f4f0"/>`).join('');
        return svg(s, 'House on stilts');
      }
      case 'row': case 'dutch': {
        const units = 3, uw = 32, X0 = 100 - units * uw / 2;
        for (let i = 0; i < units; i++) {
          const ux0 = X0 + i * uw, ux1 = ux0 + uw, yT = a.k === 'dutch' ? GY - 4 * FH + (i % 2) * 8 : topY, uc = a.k === 'dutch' ? shade(w, 1 + (i - 1) * 0.12) : w;
          s += `<rect x="${ux0}" y="${yT}" width="${uw}" height="${GY - yT}" fill="${uc}" stroke="${shade(w, 0.7)}" stroke-width=".8"/>` + matOverlay(a.m, uc, ux0 + 1, yT + 1, ux1 - 1, GY);
          const fl = a.k === 'dutch' ? 4 : f;
          for (let k = 0; k < fl; k++) {
            const yb = GY - k * FH;
            if (k === 0) { s += `<rect x="${ux0 + 4}" y="${yb - 16}" width="8" height="16" fill="#3a3a3a"/>`; s += has('bay') ? `<path d="M${ux0 + 15},${yb - 2} L${ux0 + 15},${yb - 18} L${ux0 + 30},${yb - 18} L${ux0 + 30},${yb - 2}Z" fill="#f4f4f0"/><rect x="${ux0 + 17}" y="${yb - 16}" width="11" height="10" fill="#3d4b5a"/>` : `<rect x="${ux0 + 16}" y="${yb - 17}" width="${wopt.big ? 14 : 10}" height="${wopt.big ? 14 : 11}" fill="#3d4b5a" stroke="#f4f4f0" stroke-width="1.2"/>`; }
            else s += `<rect x="${ux0 + 6}" y="${yb - 17}" width="${wopt.big ? 20 : 9}" height="12" fill="#3d4b5a" stroke="#f4f4f0" stroke-width="1.2"/>` + (wopt.big ? '' : `<rect x="${ux0 + 18}" y="${yb - 17}" width="9" height="12" fill="#3d4b5a" stroke="#f4f4f0" stroke-width="1.2"/>`);
            if (has('lace') && k === 1) s += `<rect x="${ux0}" y="${yb - 2}" width="${uw}" height="3" fill="#2c2c2c"/><path d="M${ux0},${yb + 1} ${[...Array(8)].map(() => 'l2,5 l2,-5').join(' ')}" stroke="#2c2c2c" stroke-width="1" fill="none"/><path d="M${ux0},${yb - 2} v-8 h${uw} v8" stroke="#2c2c2c" stroke-width="1" fill="none"/><path d="M${ux0},${yb - 6} ${[...Array(8)].map(() => 'l2,-3 l2,3').join(' ')}" stroke="#2c2c2c" stroke-width="1" fill="none"/>`;
          }
          if (a.k === 'dutch') s += `<path d="M${ux0},${yT} L${ux0 + 6},${yT - 6} L${ux0 + 6},${yT - 12} L${ux0 + 12},${yT - 12} L${ux0 + 12},${yT - 18} L${ux1 - 12},${yT - 18} L${ux1 - 12},${yT - 12} L${ux1 - 6},${yT - 12} L${ux1 - 6},${yT - 6} L${ux1},${yT}Z" fill="${uc}"/><circle cx="${(ux0 + ux1) / 2}" cy="${yT - 8}" r="2.5" fill="#f4f4f0"/>`;
        }
        if (a.k === 'row') { const rp = `${X0 - 4},${topY} ${X0 + 4},${topY - pitch} ${X0 + units * uw - 4},${topY - pitch} ${X0 + units * uw + 4},${topY}`; s += `<polygon points="${rp}" fill="${r}"/>` + [1, 2].map(i => `<rect x="${X0 + i * uw - 3}" y="${topY - pitch - 6}" width="6" height="8" fill="${shade(w, 0.85)}"/>`).join(''); }
        if (has('gate')) { const g = val('gate'); s += `<rect x="40" y="${GY - 14}" width="120" height="14" fill="none" stroke="${g}" stroke-width="2"/>` + [...Array(12)].map((_, i) => `<path d="M${44 + i * 10},${GY - 14}V${GY}" stroke="${g}" stroke-width="1.6"/>`).join(''); }
        return svg(s, 'Terraced houses');
      }
      case 'bt': {
        x0 = 44; x1 = 156; const yT = GY - 3 * FH;
        s += wall(x0, x1, yT) + `<rect x="${x0}" y="${yT}" width="${x1 - x0}" height="10" fill="#7d3b22"/>`;
        for (let fl = 0; fl < 2; fl++) [70, 100, 130].forEach(cx => { const y = GY - 18 - fl * 22; s += `<rect x="${cx - 10}" y="${y - 4}" width="20" height="18" fill="#a2482a"/><path d="M${cx - 7},${y + 12} V${y + 2} Q${cx - 4},${y - 2} ${cx},${y + 2} Q${cx + 4},${y - 2} ${cx + 7},${y + 2} V${y + 12}Z" fill="#3d4b5a"/><rect x="${cx - 11}" y="${y - 6}" width="22" height="3" fill="#2f7a4a"/>`; });
        s += `<path d="M${x0 - 14},${yT - 14} L${x1 + 14},${yT - 14} L${x1 + 4},${yT - 30} L${x0 - 4},${yT - 30}Z" fill="${r}"/><rect x="${x0 + 2}" y="${yT - 14}" width="${x1 - x0 - 4}" height="14" fill="#2a2a2a"/>` + [...Array(9)].map((_, i) => `<rect x="${x0 + 6 + i * 12}" y="${yT - 13}" width="3" height="13" fill="#d8b04a"/>`).join('');
        return svg(s, 'Bhutanese house');
      }
      case 'orn': {
        x0 = 52; x1 = 148; const yT = GY - 40;
        s += wall(x0, x1, yT) + `<path d="M${x0 - 8},${yT} L100,${yT - 62} L${x1 + 8},${yT}Z" fill="${r}"/><path d="M${x0 + 6},${yT} L100,${yT - 46} L${x1 - 6},${yT}Z" fill="${w}"/><path d="M86,${yT} L86,${yT - 14} Q100,${yT - 38} 114,${yT - 14} L114,${yT}Z" fill="#b8423a" stroke="${r}" stroke-width="3"/><path d="M100,${yT - 62} V${yT - 76}" stroke="#555" stroke-width="2"/>` + [x0 - 4, x1 + 4].map(x => `<rect x="${x - 5}" y="${yT - 14}" width="10" height="${GY - yT + 14}" fill="${r}"/><circle cx="${x}" cy="${yT - 18}" r="5" fill="${r}"/>`).join('') + `<rect x="${x0}" y="${GY - 22}" width="${x1 - x0}" height="3" fill="${r}"/>`;
        return svg(s, 'Ornamented gable');
      }
      case 'step': {
        x0 = 50; x1 = 150; const yT = GY - 34;
        s += wall(x0, x1, yT) + windows(x0, x1, 1, 3, { door: true, doorc: '#a0603a' });
        s += `<path d="M${x0 - 6},${yT} L100,${yT - 40} L${x1 + 6},${yT}Z" fill="#f7f7f2" stroke="#c9c9c2"/>` + [8, 16, 24, 32].map(d => `<path d="M${x0 - 6 + d * 1.33},${yT - d} H${x1 + 6 - d * 1.33}" stroke="#c9c9c2" stroke-width="1.4"/>`).join('') + `<rect x="${x1 - 18}" y="${yT - 30}" width="8" height="20" fill="#f7f7f2" stroke="#c9c9c2"/>`;
        return svg(s, 'Bermudian house');
      }
      case 'shop': {
        x0 = 40; x1 = 160; const yT = GY - f * FH;
        s += wall(x0, x1, yT) + windows(x0, x1, f, 4, { win: '#dcdcd4', skip0: true });
        s += `<rect x="${x0}" y="${GY - FH}" width="${x1 - x0}" height="${FH}" fill="#5a5a5a"/>` + [x0, x0 + 38, x0 + 78, x1 - 6].map(x => `<rect x="${x}" y="${GY - FH}" width="6" height="${FH}" fill="${w}"/>`).join('') + `<rect x="${x0 - 4}" y="${GY - FH - 4}" width="${x1 - x0 + 8}" height="5" fill="#c9c4b4"/><rect x="${x0 + 50}" y="${yT - 10}" width="50" height="10" fill="#8f9aa3"/><rect x="${x0 + 12}" y="${GY - FH - 12}" width="40" height="8" fill="#d63a2f"/>`;
        return svg(s, 'Shophouses');
      }
      case 'turret': {
        x0 = 60; x1 = 140; const yT = GY - 3 * FH;
        s += wall(x0, x1, yT) + windows(x0, x1, 3, 3, { door: true, arch: true });
        s += `<path d="M${x0 - 6},${yT} L100,${yT - 26} L${x1 + 6},${yT}Z" fill="${r}"/><rect x="${x1 - 10}" y="${yT - 18}" width="22" height="${GY - yT + 18}" fill="${shade(w, 0.92)}"/><path d="M${x1 - 14},${yT - 18} L${x1 + 1},${yT - 52} L${x1 + 16},${yT - 18}Z" fill="${r}"/><path d="M${x0},${yT + 4}H${x1}M${x0},${GY - FH}H${x1}" stroke="${shade(w, 0.7)}" stroke-width="2"/>`;
        return svg(s, 'Ornate house');
      }
      case 'semi': {
        x0 = 40; x1 = 160; const yT = topY;
        s += wall(x0, x1, yT) + `<path d="M100,${yT}V${GY}" stroke="${shade(w, 0.7)}" stroke-width="1.4"/>`;
        [70, 130].forEach(cx => { s += `<rect x="${cx - 24}" y="${GY - 18}" width="14" height="12" fill="#3d4b5a" stroke="#f4f4f0" stroke-width="1.4"/><rect x="${cx + 6}" y="${GY - 18}" width="9" height="18" fill="#efefe8"/><rect x="${cx - 24}" y="${GY - 40}" width="14" height="12" fill="#3d4b5a" stroke="#f4f4f0" stroke-width="1.4"/><rect x="${cx + 4}" y="${GY - 40}" width="12" height="12" fill="#3d4b5a" stroke="#f4f4f0" stroke-width="1.4"/>`; });
        s += `<polygon points="${x0 - 6},${yT} ${x0 + 22},${yT - pitch} ${x1 - 22},${yT - pitch} ${x1 + 6},${yT}" fill="${r}"/><rect x="96" y="${yT - pitch - 8}" width="8" height="10" fill="${shade(w, 0.9)}"/>`;
        return svg(s, 'Semi-detached houses');
      }
      default: break;
    }
    // generic box house: side / hip / gable / pyr / flat / apt / mans
    if (a.k === 'apt' || a.k === 'mans' || f >= 4) { x0 = 46; x1 = 154; }
    if (a.k === 'gable' || a.k === 'pyr') { x0 = 60; x1 = 140; }
    const yT = topY, flatish = a.k === 'apt' || a.k === 'mans' || a.k === 'flat';
    s += wall(x0, x1, yT);
    if (has('trim')) s += `<rect x="${x0}" y="${yT}" width="4" height="${GY - yT}" fill="#f4f4f0"/><rect x="${x1 - 4}" y="${yT}" width="4" height="${GY - yT}" fill="#f4f4f0"/>`;
    if (has('base')) s += `<rect x="${x0}" y="${GY - 10}" width="${x1 - x0}" height="10" fill="${val('base')}"/>`;
    if (has('corn')) for (let k = 1; k < f; k++) s += `<rect x="${x0 - 2}" y="${GY - k * FH - 2}" width="${x1 - x0 + 4}" height="3" fill="${shade(w, 0.8)}"/>`;
    s += windows(x0, x1, f, a.k === 'gable' || a.k === 'pyr' ? (f > 1 ? 2 : 3) : (f >= 4 ? 4 : 3), wopt);
    if (has('gal')) { const g = val('gal'); for (let k = 1; k < f; k++) { const yb = GY - k * FH; s += `<rect x="${x0 + 30}" y="${yb - 20}" width="${x1 - x0 - 60}" height="18" fill="${g}"/><rect x="${x0 + 34}" y="${yb - 17}" width="${x1 - x0 - 68}" height="9" fill="#3d4b5a"/><path d="M${x0 + 30},${yb - 8}H${x1 - 30}" stroke="${shade(g, 0.7)}" stroke-width="1.5"/>`; } }
    if (has('bal')) for (let k = 1; k < f; k++) {
      const yb = GY - k * FH, bc = flatish ? (a.k === 'mans' ? '#2c2c2c' : '#d8d8d0') : '#7a5034', ex = a.k === 'gable' ? 10 : 2;
      s += `<rect x="${x0 - ex}" y="${yb - 2}" width="${x1 - x0 + 2 * ex}" height="2.5" fill="${bc}"/><path d="M${x0 - ex},${yb - 9}H${x1 + ex}" stroke="${bc}" stroke-width="2"/>` + [...Array(Math.round((x1 - x0 + 2 * ex) / 6) + 1)].map((_, j) => `<path d="M${x0 - ex + j * 6},${yb - 9}V${yb}" stroke="${bc}" stroke-width="1.4"/>`).join('') + (has('flowers') ? `<path d="M${x0 - ex},${yb - 10}H${x1 + ex}" stroke="#d6302a" stroke-width="3.5" stroke-dasharray="3 2"/>` : '');
    }
    if (has('flowers') && !has('bal')) for (let k = 1; k < f; k++) s += `<path d="M${x0 + 4},${GY - k * FH - 5}H${x1 - 4}" stroke="#d6302a" stroke-width="3" stroke-dasharray="11 9"/>`;
    if (has('gar')) s += `<rect x="${x1 + 2}" y="${GY - 26}" width="40" height="26" fill="${w}"/><rect x="${x1 + 6}" y="${GY - 20}" width="32" height="20" fill="#e8e8e2" stroke="#aaa"/>` + [4, 8, 12, 16].map(d => `<path d="M${x1 + 6},${GY - 20 + d}h32" stroke="#bbb" stroke-width=".8"/>`).join('') + `<path d="M${x1 - 2},${GY - 26} L${x1 + 22},${GY - 36} L${x1 + 46},${GY - 26}Z" fill="${r}"/>`;
    const ov = has('over') ? 14 : 5;
    if (a.k === 'side') {
      const rp = `${x0 - ov},${yT} ${x0 + 2},${yT - pitch} ${x1 - 2},${yT - pitch} ${x1 + ov},${yT}`; s += `<polygon points="${rp}" fill="${r}"/>` + tin(rp);
      if (has('turf')) s += `<polygon points="${x0 - ov},${yT} ${x0 + 2},${yT - pitch - 4} ${x1 - 2},${yT - pitch - 4} ${x1 + ov},${yT}" fill="#5f8a3a"/><path d="M${x0 + 2},${yT - pitch - 4} ${[...Array(18)].map(() => 'l5,-3 l0,3').join(' ')}" stroke="#4a7a2e" fill="none" stroke-width="1.4"/>`;
    } else if (a.k === 'hip') {
      const rp = `${x0 - ov},${yT} ${x0 + (x1 - x0) * 0.3},${yT - pitch} ${x1 - (x1 - x0) * 0.3},${yT - pitch} ${x1 + ov},${yT}`; s += `<polygon points="${rp}" fill="${r}"/>` + tin(rp) + `<path d="M${x0 - ov},${yT} L${x0 + (x1 - x0) * 0.3},${yT - pitch} M${x1 + ov},${yT} L${x1 - (x1 - x0) * 0.3},${yT - pitch}" stroke="${shade(r, 0.75)}" stroke-width="1.2"/>`;
    } else if (a.k === 'pyr') {
      s += `<polygon points="${x0 - ov},${yT} 100,${yT - pitch * 1.4} ${x1 + ov},${yT}" fill="${r}"/><path d="M100,${yT - pitch * 1.4} V${yT}" stroke="${shade(r, 0.75)}" stroke-width="1.2"/>`;
    } else if (a.k === 'gable') {
      const ph = pitch * 1.5;
      s += `<polygon points="${x0},${yT} 100,${yT - ph} ${x1},${yT}" fill="${w}"/>`;
      if (['timber', 'vwood', 'log', 'shingle', 'brick', 'wood'].includes(a.m)) s += `<clipPath id="${id}g"><polygon points="${x0},${yT} 100,${yT - ph} ${x1},${yT}"/></clipPath><g clip-path="url(#${id}g)">${matOverlay(a.m, w, x0, yT - ph, x1, yT)}</g>`;
      s += `<rect x="94" y="${yT - ph * 0.55}" width="12" height="10" fill="#3d4b5a" stroke="#f4f4f0" stroke-width="1.2"/>`;
      s += `<path d="M${x0 - ov},${yT + ov * 0.4} L100,${yT - ph} L${x1 + ov},${yT + ov * 0.4}" stroke="${r}" stroke-width="9" fill="none"/>`;
    } else if (a.k === 'mans') {
      s += `<polygon points="${x0 - 2},${yT} ${x0 + 8},${yT - 24} ${x1 - 8},${yT - 24} ${x1 + 2},${yT}" fill="${r}"/>` + [x0 + 22, 100, x1 - 22].map(cx => `<rect x="${cx - 6}" y="${yT - 20}" width="12" height="14" fill="${w}"/><rect x="${cx - 4}" y="${yT - 17}" width="8" height="10" fill="#3d4b5a"/>`).join('') + `<rect x="${x0 - 3}" y="${yT - 2}" width="${x1 - x0 + 6}" height="3" fill="${shade(w, 0.8)}"/>`;
    } else {
      s += `<rect x="${x0 - 3}" y="${yT - 4}" width="${x1 - x0 + 6}" height="5" fill="${shade(w, 0.85)}"/>`;
      if (has('orn')) s += `<rect x="${x0 - 3}" y="${yT - 12}" width="${x1 - x0 + 6}" height="8" fill="${shade(w, 0.93)}"/><path d="M${x0 + 20},${yT - 12} L100,${yT - 24} L${x1 - 20},${yT - 12}Z" fill="${shade(w, 0.93)}"/>`;
    }
    if (has('dorm')) s += `<rect x="92" y="${yT - pitch + 2}" width="16" height="${pitch - 4}" fill="${w}"/><rect x="95" y="${yT - pitch + 5}" width="10" height="${pitch - 9}" fill="#3d4b5a"/><path d="M89,${yT - pitch + 4} L100,${yT - pitch - 6} L111,${yT - pitch + 4}" stroke="${r}" stroke-width="3" fill="none"/>`;
    if (has('chim')) s += `<rect x="${x0 + 2}" y="${yT - pitch - 10}" width="9" height="16" fill="${shade(w, 0.85)}"/><rect x="${x1 - 11}" y="${yT - pitch - 10}" width="9" height="16" fill="${shade(w, 0.85)}"/>`;
    if (has('ver')) s += `<rect x="${x0 - 6}" y="${GY - 24}" width="${x1 - x0 + 12}" height="4" fill="${shade(r, 1.1)}"/>` + [x0 - 4, x0 + 30, x1 - 30, x1 + 2].map(x => `<rect x="${x}" y="${GY - 20}" width="2.5" height="20" fill="#f4f4f0"/>`).join('');
    if (has('steps')) s += `<path d="M${x0 - 14},${GY} L${x0 - 6},${GY - 10} L${x1 + 8},${GY - 8} L${x1 + 16},${GY}Z" fill="#7a7a72"/>`;
    if (has('wall')) { const c = val('wall'); s += `<rect x="10" y="${GY - 14}" width="180" height="14" fill="${c}"/><rect x="10" y="${GY - 16}" width="180" height="3" fill="${shade(c, 0.85)}"/><rect x="84" y="${GY - 14}" width="32" height="14" fill="#7a5a3a"/>`; }
    if (has('gate')) { const g = val('gate'); s += `<rect x="14" y="${GY - 18}" width="172" height="18" fill="#e3dccb"/><rect x="72" y="${GY - 20}" width="56" height="20" fill="${g}"/>` + [80, 88, 96, 104, 112, 120].map(x => `<path d="M${x},${GY - 18}V${GY - 2}" stroke="${shade(g, 0.75)}" stroke-width="1.4"/>`).join(''); }
    return svg(s, 'House');
  });
  const HO = (k, f, w, r, m, p, x) => ({ t: 'la-house', k, f, w, r: r || null, m: m || 'plain', p: p || null, x: x || null });
  FM_CLUE_SET({
    id: 'la-arch', name: 'Houses & architecture', section: 'Around town', icon: '🏠',
    desc: 'Typical house shapes, roofs and building materials.',
    guessQ: 'Where are houses typically built like this?', spotQ: 'Which house style is typical of {c}?',
    items: [
      { c: 'bw', art: HO('hip', 1, '#e9d9bf', '#c4622d', 'plain', 'low', 'wall:#d9c3a0'), n: 'Botswana: low houses with orange-tile hip roofs behind plastered compound walls.', tier: 2 },
      { c: 'ls', art: HO('cone', 1, '#9a8f7d', '#b49a62', 'stone'), n: 'Lesotho: round stone rondavels with conical thatched roofs.', tier: 1 },
      { c: 'ls', art: HO('side', 1, '#a89c88', '#a7adb3', 'stone', 'low', 'tin'), n: 'Lesotho: small square stone houses with corrugated metal roofs.', tier: 1 },
      { c: 'tn', art: HO('flat', 2, '#f6f4ee', null, 'plain', null, 'arch win:#2f6fc4'), n: 'Tunisia: whitewashed cubes with blue windows and arches.', tier: 1 },
      { c: 'tn', art: HO('apt', 4, '#f2efe6', null, 'plain', null, 'bal shut:#2f6fc4'), n: 'Tunisia: white apartment blocks with blue shutters.', tier: 1 },
      { c: 'bt', art: HO('bt', 3, '#f3eee2', '#7d3b22'), n: 'Bhutan: white walls, ornately painted wooden windows and a wide roof over an open attic. All buildings must follow this style.', tier: 1 },
      { c: 'kh', art: HO('stilt', 1, '#6fa3b0', '#c25a35', 'wood'), n: 'Cambodia: wooden houses raised on stilts, with the open space underneath used for living.', tier: 1 },
      { c: 'jp', art: HO('side', 2, '#c9c7c0', '#3e4247', 'plain', 'low'), n: 'Japan: compact two-storey houses with grey or beige panel siding and dark roofs.', tier: 1 },
      { c: 'kg', art: HO('side', 1, '#e9e4d4', '#8fbfae', 'plain', 'low', 'gate:#5c9ed6'), n: 'Kyrgyzstan: houses hidden behind solid walls with painted (often blue) metal gates.', tier: 1 },
      { c: 'lb', art: HO('apt', 5, '#d9c9a6', null, 'plain', null, 'bal flowers'), n: 'Lebanon: beige concrete apartment blocks with deep balconies full of plants.', tier: 2 },
      { c: 'my', art: HO('row', 2, '#ece6d6', '#b9553a', 'plain', 'mid', 'gate:#333333'), n: 'Malaysia: two-storey terraced "link houses" with gated car porches.', tier: 1 },
      { c: 'mn', art: HO('side', 1, '#e8e4d8', '#3f6fb5', 'wood', 'mid'), n: 'Mongolia: small wooden houses with brightly coloured metal roofs.', tier: 1 },
      { c: 'mn', art: HO('ger', 1, '#f4f2ec'), n: 'Mongolia: the round white ger (yurt), even in city outskirts.', tier: 1 },
      { c: 'sg', art: HO('flat', 3, '#f1f1ef', null, 'plain', null, 'bal'), n: 'Singapore: sleek modern three-storey landed houses.', tier: 2 },
      { c: 'kr', art: HO('flat', 3, '#8e3b2a', null, 'brick', null, 'bal'), n: 'South Korea: dark red-brick multi-family "villas" with flat roofs.', tier: 1 },
      { c: 'tw', art: HO('shop', 4, '#e7dfcf'), n: 'Taiwan: concrete shophouses with a covered arcade at street level and metal add-ons on the roof.', tier: 1 },
      { c: 'vn', art: HO('orn', 1, '#c85a4a', '#5a9a64'), n: 'Northern Vietnam: ornate gables and pillar finials on houses and shrines.', tier: 3 },
      { c: 'ad', art: HO('side', 4, '#8f8577', '#4a4d52', 'stone', 'mid', 'bal'), n: 'Andorra: grey stone buildings with dark slate roofs and wooden balconies.', tier: 1 },
      { c: 'at si ch', art: HO('gable', 2, '#f3f1ea', '#4b4744', 'plain', 'low', 'bal over'), n: 'Alps: white houses with wide-overhanging, low-pitched gables and long wooden balconies.', tier: 1 },
      { c: 'at', art: HO('apt', 5, '#e8e2d4', null, 'plain', null, 'corn orn'), n: 'Vienna: ornate cream-coloured historic apartment blocks.', tier: 2 },
      { c: 'at', art: HO('gable', 3, '#8a5a3a', '#4b4744', 'shingle', 'low', 'over flowers'), n: 'Vorarlberg, Austria: walls covered in small round wooden shingles (rarely in west Tyrol).', tier: 2 },
      { c: 'at', art: HO('flat', 3, '#9a7a5a', null, 'sq'), n: 'Western Austria: square wooden shingles, often on modern houses.', tier: 3 },
      { c: 'be', art: HO('row', 2, '#9b4a35', '#4a4a4a', 'brick', 'mid'), n: 'Belgium: rows of narrow red-brick terraced houses.', tier: 1 },
      { c: 'bg', art: HO('hip', 2, '#c96f4a', '#c2562f', 'brick', 'low'), n: 'Bulgaria: exposed red-brick houses with orange tile hip roofs, often unfinished.', tier: 1 },
      { c: 'dk', art: HO('side', 1, '#b5553b', '#c4572e', 'brick', 'mid', 'dorm trim'), n: 'Denmark: red or yellow brick bungalows with tiled roofs and white trims.', tier: 1 },
      { c: 'fo', art: HO('side', 1, '#9b2f2a', '#4f7a3a', 'vwood', 'mid', 'turf'), n: 'Faroe Islands: wooden houses with grass (turf) roofs.', tier: 1 },
      { c: 'fo', art: HO('gable', 2, '#3f4a55', '#1e1f22', 'vwood', 'mid', 'trim'), n: 'Faroe Islands: black-tarred or dark wooden houses with white trims.', tier: 2 },
      { c: 'fi', art: HO('side', 1, '#e8cf6a', '#b33a2e', 'vwood', 'low', 'trim tin'), n: 'Finland: yellow (or red) wooden houses with red metal roofs.', tier: 1 },
      { c: 'fr', art: HO('mans', 5, '#e6dccb', '#5a6470', 'stone', null, 'bal'), n: 'France: cream Haussmann blocks with grey zinc mansard roofs and iron balconies.', tier: 1 },
      { c: 'fr', art: HO('side', 2, '#f2f0ea', '#3d4550', 'plain', 'steep', 'chim dorm'), n: 'Northwest France: white houses, steep slate roofs and chimneys on both gable ends.', tier: 1 },
      { c: 'fr', art: HO('side', 3, '#c9b99a', '#a1553a', 'stone', 'low', 'shut:#e8e4da'), n: 'Southern France: stone houses with low-pitched terracotta roofs and shutters.', tier: 1 },
      { c: 'fr de', art: HO('gable', 3, '#efe6d2', '#7a3b2c', 'timber', 'steep'), n: 'Half-timbered houses (Alsace, Normandy, Germany).', tier: 2 },
      { c: 'hu', art: HO('pyr', 1, '#e6dcc4', '#a05a3a', 'plain', 'mid'), n: 'Hungary: the square "Kádár cube" with a pyramid roof.', tier: 1 },
      { c: 'si hr', art: HO('pyr', 2, '#f1efe9', '#8b4a33', 'plain', 'low', 'chim'), n: 'Slovenia and Croatia: square two-storey villas with low pyramid roofs.', tier: 2 },
      { c: 'mt', art: HO('flat', 3, '#e2c98e', null, 'stone', null, 'gal:#2f6b3f'), n: 'Malta: honey-coloured limestone with enclosed wooden balconies (gallarija).', tier: 1 },
      { c: 'mc', art: HO('apt', 5, '#f0d6a0', null, 'plain', null, 'bal shut:#4f8a4a'), n: 'Monaco and the Riviera: pastel apartment blocks with green shutters.', tier: 1 },
      { c: 'nl', art: HO('dutch', 4, '#6a4038', '#333333', 'brick'), n: 'Netherlands: tall, narrow canal houses with stepped and bell gables.', tier: 1 },
      { c: 'nl', art: HO('row', 2, '#9a5a43', '#4a4a4a', 'brick', 'low', 'bigwin'), n: 'Netherlands: brick terraced houses with huge, uncurtained windows.', tier: 1 },
      { c: 'pl sk', art: HO('side', 2, '#efe8d8', '#9b3a2e', 'plain', 'steep'), n: 'Poland and Slovakia: rendered houses with steep red tile roofs.', tier: 2 },
      { c: 'pl', art: HO('gable', 2, '#a6503a', '#7b2f2a', 'brick', 'steep'), n: 'Poland: red-brick houses with steep gables.', tier: 2 },
      { c: 'pl', art: HO('gable', 2, '#8a6a45', '#3d3b38', 'log', 'steep', 'over'), n: 'Zakopane, Poland: dark log houses with very steep roofs (Tatra mountains).', tier: 2 },
      { c: 'ro', art: HO('turret', 3, '#e9dcc4', '#5a4a4a'), n: 'Romania: ornate eclectic villas with turrets, mainly around Roșiorii de Vede.', tier: 3 },
      { c: 'si', art: HO('hay', 1, '#7a5a3a', '#8a4a32'), n: 'Slovenia: the kozolec, a free-standing wooden hayrack with a roof.', tier: 1 },
      { c: 'se no fi', art: HO('side', 2, '#9b2a24', '#3a3a3a', 'vwood', 'steep', 'trim'), n: 'Sweden: Falu-red wooden houses with white corners (also Norway and Finland).', tier: 1 },
      { c: 'ch', art: HO('gable', 3, '#8a5a36', '#4a4440', 'log', 'low', 'bal over flowers'), n: 'Switzerland: dark wooden chalets with balconies full of red flowers.', tier: 1 },
      { c: 'gb', art: HO('semi', 2, '#a5523b', '#5a4a45', 'brick'), n: 'UK: red-brick semi-detached houses with a shared chimney.', tier: 1 },
      { c: 'gb', art: HO('row', 2, '#a5523b', '#5a5050', 'brick', 'mid', 'bay'), n: 'UK: terraced houses with white bay windows.', tier: 1 },
      { c: 'gb ie', art: HO('gable', 2, '#f2f2ef', '#4a4f57', 'plain', 'mid'), n: 'UK and Ireland: white-rendered houses with slate roofs.', tier: 2 },
      { c: 'bm', art: HO('step', 1, '#f0e9c8', '#f7f7f2'), n: 'Bermuda: stepped white limestone roofs that collect rainwater.', tier: 1 },
      { c: 'ca us', art: HO('gable', 2, '#d8d2c4', '#5a5a5a', 'wood', 'mid', 'gar'), n: 'North America: suburban houses with vinyl siding and a big garage door.', tier: 1 },
      { c: 'ca', art: HO('side', 2, '#9fb8c8', '#2f3236', 'wood', 'steep', 'dorm'), n: 'Eastern Canada: clapboard houses with steep dark roofs and dormers.', tier: 2 },
      { c: 'gl', art: HO('gable', 2, '#c62f2a', '#2c2c2c', 'vwood', 'steep', 'trim steps'), n: 'Greenland: brightly painted wooden houses on rocks.', tier: 1 },
      { c: 'gt', art: HO('flat', 1, '#f0cf5a', null, 'plain', null, 'base:#b8242a'), n: 'Guatemala: single-storey houses in bright colours with a contrasting base stripe.', tier: 1 },
      { c: 'us', art: HO('hip', 1, '#d9c3a3', '#9a6a4f', 'plain', 'low', 'gar'), n: 'US southwest: stucco ranch houses with tile roofs and desert gardens.', tier: 1 },
      { c: 'us', art: HO('side', 1, '#f0f0ec', '#9a9a9a', 'wood', 'mid', 'gar'), n: 'US: one-storey ranch houses with siding and an attached garage.', tier: 1 },
      { c: 'us ca', art: HO('side', 2, '#e6e9ec', '#55595e', 'wood', 'mid', 'shut:#2f3a4a'), n: 'North America: two-storey colonial houses with siding and decorative shutters.', tier: 1 },
      { c: 'as', art: HO('hip', 1, '#4f8fc8', '#5a3d2e', 'plain', 'low'), n: 'American Samoa: brightly painted single-storey houses.', tier: 2 },
      { c: 'as', art: HO('fale', 1, '#f4f4f0', '#7ab8e8'), n: 'Samoa: the fale, an open-sided oval house with a domed roof.', tier: 1 },
      { c: 'au', art: HO('row', 2, '#e4d6b8', '#6a6a6a', 'plain', 'low', 'lace'), n: 'Sydney and Melbourne: Victorian terraces with cast-iron lace balconies.', tier: 1 },
      { c: 'au nz', art: HO('side', 1, '#e8e2d4', '#8fa1ad', 'wood', 'mid', 'ver tin'), n: 'Australia and New Zealand: weatherboard cottages with corrugated-iron roofs and verandas.', tier: 1 },
      { c: 'au', art: HO('qld', 1, '#f2f2ee', '#9aa6ae', 'wood', 'mid', 'ver tin'), n: 'Queensland: white timber "Queenslanders" raised on stumps.', tier: 1 },
      { c: 'au', art: HO('hip', 1, '#9a5a43', '#7a7a7a', 'brick', 'low'), n: 'Australia: low brick bungalows with hip roofs.', tier: 1 },
      { c: 'bo pe', art: HO('flat', 3, '#c98a6a', null, 'block'), n: 'Bolivia and Peru: unfinished red-brick buildings in a grey concrete frame.', tier: 1 },
    ],
  });

  // =====================================================================================
  // RIFTS: panorama glitches and things on the lens.   a: { k: kind, c: colour }
  // =====================================================================================
  A.add('la-rift', a => {
    const id = A.uid(), c = col(a.c || '#d64ad0');
    let s = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7aa8d8"/><stop offset="1" stop-color="#d4e4f0"/></linearGradient><filter id="${id}b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter></defs>`;
    s += `<rect width="200" height="100" fill="url(#${id})"/><rect y="100" width="200" height="50" fill="#8aa45a"/><path d="M0,100 Q40,90 80,98 T160,94 T200,98 V102 H0Z" fill="#5a7a3a"/><polygon points="96,100 104,100 150,150 50,150" fill="#74787d"/>`;
    switch (a.k) {
      case 'sky': s += `<path d="M20,70 Q70,30 120,36 T190,20" stroke="#5a6f85" stroke-width="2" fill="none"/><path d="M20,72 Q70,32 120,38 T190,22" stroke="#eef4fa" stroke-width="2" fill="none"/>`; break;
      case 'seam': s += `<rect x="120" y="0" width="34" height="150" fill="url(#${id})"/><rect x="120" y="84" width="34" height="66" fill="#8aa45a"/><polygon points="120,84 124,84 154,150 120,150" fill="#74787d"/><path d="M120,0 V150 M154,0 V150" stroke="#00000066" stroke-width="1.5"/>`; break;
      case 'leaf': s += `<g filter="url(#${id}b)"><path d="M40,140 Q50,50 150,40 Q150,120 40,140Z" fill="#5f9a3a"/></g><path d="M48,132 Q90,90 142,46" stroke="#8ac05a" stroke-width="3" fill="none" opacity=".6"/>`; break;
      case 'blob': s += `<g filter="url(#${id}b)"><ellipse cx="110" cy="46" rx="16" ry="12" fill="#2a2a30"/></g>`; break;
      case 'bug': s += `<g filter="url(#${id}b)"><path d="M70,60 L110,40 L120,80 L90,96Z" fill="#c9782a"/><path d="M110,40 L150,30 L140,70 L120,80Z" fill="#9a5a22"/></g>`; break;
      case 'twig': s += `<path d="M30,140 L120,60 L150,40 M90,90 L70,70 M120,60 L140,80" stroke="#8a6a4a" stroke-width="5" fill="none" stroke-linecap="round" filter="url(#${id}b)"/>`; break;
      case 'hair': s += `<path d="M60,40 Q80,60 100,46 T140,30 Q150,26 160,40" stroke="#3a3a3a" stroke-width="2.4" fill="none"/>`; break;
      case 'black': s += `<path d="M90,150 L86,30 Q100,10 114,30 L110,150Z" fill="#0c0c0e"/>`; break;
      case 'smear': s += `<g filter="url(#${id}b)"><rect x="78" y="20" width="50" height="120" fill="${c}"/></g>`; break;
      case 'tint': s += `<rect x="40" y="0" width="120" height="150" fill="${c}" opacity=".5" filter="url(#${id}b)"/>`; break;
      case 'rainbow': s += ['#e02a2a', '#2ac02a', '#7a2ae0', '#2ac0c0', '#e02ad0', '#e0c02a'].map((cc, i) => `<rect x="76" y="${10 + i * 22}" width="48" height="22" fill="${cc}"/>`).join(''); break;
      case 'drops': s += [[30, 30], [60, 60], [100, 24], [140, 50], [170, 90], [50, 110], [120, 120], [90, 80], [160, 20], [20, 80]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="7" fill="#ffffff55" stroke="#ffffffbb" stroke-width="1.4"/>`).join(''); break;
      case 'sun': s += `<circle cx="100" cy="40" r="34" fill="#fffbe0" opacity=".55"/><circle cx="100" cy="40" r="16" fill="#fff"/><circle cx="100" cy="40" r="44" fill="none" stroke="#ffffff99" stroke-width="3"/>`; break;
      case 'fog': s += `<rect x="30" y="10" width="140" height="130" fill="#e4e4e0" opacity=".85" filter="url(#${id}b)"/>`; break;
      default: break;
    }
    return svg(s, 'Camera rift');
  });
  const RF = (k, c) => ({ t: 'la-rift', k, c: c || null });
  FM_CLUE_SET({
    id: 'la-rifts', name: 'Camera rifts', section: 'Google coverage', icon: '🌀',
    modes: ['guess', 'type'],   // US/Australia appear in most kinds, so spot mode would have no wrong options
    desc: 'Stitching rifts, glitches and things stuck on the lens, each photographed at a specific spot.',
    guessQ: 'Where was a rift like this photographed?', spotQ: 'Which camera rift was photographed in {c}?',
    items: [
      { c: 'bw sz ls mg sn id kg my mn tw ae vn al fo fr it lv me nl gl mx us au vu ar br cl ec uy', art: RF('sky'), n: 'Thin lines across the sky where the panorama was stitched: typical of Gen 3 coverage.', tier: 2 },
      { c: 'ng bd in id jp my tw ae cz fr es se gb do mx us as au ar br', art: RF('seam'), n: 'A vertical seam where two camera images of the panorama don\'t line up.', tier: 2 },
      { c: 'gh ng bd id my ph tw vn fr hu lu rs', art: RF('leaf'), n: 'A leaf stuck on (or brushing past) the lens, mostly in tropical places.', tier: 2 },
      { c: 'id vn bg dk ee ie mk ro sk us au ar br cl in', art: RF('blob'), n: 'A dark blurry blob: dirt, a bird or an insect on the lens.', tier: 2 },
      { c: 'io il tw si es ar br', art: RF('bug'), n: 'A large orange-brown insect or moth right in front of the camera.', tier: 3 },
      { c: 'sn id my ge it ro mx au', art: RF('twig'), n: 'A twig or grass stalk poking into the picture.', tier: 3 },
      { c: 'ls bd my as au cl', art: RF('hair'), n: 'A thin dark fibre or hair curling across the sky.', tier: 3 },
      { c: 'za id si us', art: RF('black'), n: 'A solid black shape where a camera image failed.', tier: 3 },
      { c: 'us gb', art: RF('smear', '#e05ae0'), n: 'A bright pink-magenta smear (seen in the US and UK).', tier: 3 },
      { c: 'id', art: RF('smear', '#a0402a'), n: 'A red-brown smeared block (Indonesia).', tier: 3 },
      { c: 'bd id jp ph ee fr es us bo', art: RF('tint', '#a050d0'), n: 'A purple-tinted patch of the image.', tier: 3 },
      { c: 'be fi fr ie it je nl es gb au', art: RF('tint', '#20c040'), n: 'A green-tinted road or patch, often on old European coverage.', tier: 3 },
      { c: 'fr ie it gb us au', art: RF('rainbow'), n: 'Stacked bars of rainbow colours: a corrupted camera frame.', tier: 3 },
      { c: 'jp gr us', art: RF('drops'), n: 'Raindrops or specks on the lens.', tier: 3 },
      { c: 'bw il fr au pe', art: RF('sun'), n: 'A big sun halo or glare blob.', tier: 3 },
      { c: 'bw na tw ae it ua us au', art: RF('fog'), n: 'A milky, foggy smudge over part of the image.', tier: 3 },
    ],
  });
})();
