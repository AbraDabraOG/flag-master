// GeoHints-based clues: google. Drawings are our own schematic SVGs; geohints.com photos were used only as reference.
// Decks: car (the Google car, look-down view), go-follow (follow cars), go-veh (other camera vehicles),
//        go-gens (camera generations), go-cover (official coverage), go-years (oldest imagery year).
(() => {
  const A = FM_CLUE_ART, col = A.col, svg = A.svg;
  if (!FM_CLUE_SECTIONS.includes('Google coverage')) FM_CLUE_SECTIONS.push('Google coverage');

  const ROAD = { asphalt: '#6d7176', dirt: '#a98a62', red: '#b06f4c', sand: '#d8c69c', snow: '#e9eef3', grass: '#6f8f4e' };
  const shade = (hex, f) => { const n = parseInt(hex.slice(1), 16), c = v => Math.max(0, Math.min(255, Math.round(v * f))); return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(v => c(v).toString(16).padStart(2, '0')).join(''); };
  const blurF = (id, sd) => `<filter id="${id}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${sd}"/></filter>`;
  const roadBg = r => {
    let s = `<rect width="200" height="150" fill="${ROAD[r] || ROAD.asphalt}"/>`;
    if (r === 'asphalt' || !r) s += '<path d="M20,0V150" stroke="#eeeeea" stroke-width="3"/><path d="M182,0V150" stroke="#f1d24a" stroke-width="3" stroke-dasharray="20 14"/>';
    else if (r === 'snow') s += '<path d="M38,0V150M162,0V150" stroke="#c7d0da" stroke-width="12" opacity=".7"/>';
    else s += '<path d="M36,0V150M164,0V150" stroke="#00000022" stroke-width="13"/><g fill="#00000018"><circle cx="16" cy="30" r="3"/><circle cx="185" cy="96" r="4"/><circle cx="60" cy="130" r="2.5"/><circle cx="150" cy="12" r="2.5"/></g>';
    return s;
  };

  // ---------- the Google car seen when you look straight down ----------
  // a: { g: '3'|'4'|'bad'|'low'|'small', road, body: colour|null, shape: 'suv'|'sedan'|'pickup'|'ghost', rack, ant, snork, x: extra }
  A.add('go-car', a => {
    const id = A.uid(), body = a.body ? col(a.body) : null, W = a.shape === 'sedan' ? 64 : 74, x0 = 100 - W / 2, x1 = 100 + W / 2;
    let s = `<defs>${blurF(id, a.g === 'bad' || a.g === 'low' ? 9 : 6)}</defs>` + roadBg(a.road);
    const rx0 = body ? x0 - 11 : 54, rx1 = body ? x1 + 11 : 146;
    if (body) {
      s += `<g${a.shape === 'ghost' ? ' opacity=".42"' : ''}><ellipse cx="${x0 - 5}" cy="64" rx="7" ry="4.5" fill="${shade(body, 0.8)}" stroke="#0007"/><ellipse cx="${x1 + 5}" cy="64" rx="7" ry="4.5" fill="${shade(body, 0.8)}" stroke="#0007"/>`;
      s += `<rect x="${x0}" y="12" width="${W}" height="170" rx="20" fill="${body}" stroke="#0008" stroke-width="1.5"/>`;
      s += `<path d="M${x0 + 4},62 Q100,48 ${x1 - 4},62 L${x1 - 6},72 Q100,62 ${x0 + 6},72Z" fill="#26303a" opacity=".85"/>`;
      s += `<path d="M${x0 + 12},20 Q100,13 ${x1 - 12},20" fill="none" stroke="#ffffff55" stroke-width="2"/>`;
      if (a.shape === 'pickup') s += `<rect x="${x0 + 4}" y="114" width="${W - 8}" height="44" rx="3" fill="${shade(body, 0.55)}" stroke="#0009" stroke-width="2"/><rect x="${x0 + 9}" y="119" width="${W - 18}" height="40" fill="#00000040"/><path d="M${x0 + 4},114 H${x1 - 4}" stroke="${body}" stroke-width="4"/>`;
      else s += `<path d="M${x0 + 6},124 Q100,132 ${x1 - 6},124 L${x1 - 5},134 Q100,142 ${x0 + 5},134Z" fill="#26303a" opacity=".7"/>`;
      if (a.x === 'stripes') s += `<rect x="${x0 + 4}" y="16" width="${W / 3 - 3}" height="40" fill="#1f4fb4"/><rect x="${x0 + 1 + W / 3}" y="16" width="${W / 3 - 2}" height="40" fill="#f4f4f0"/><rect x="${x0 + 2 * W / 3}" y="16" width="${W / 3 - 4}" height="40" fill="#d22b30"/>`;
      s += '</g>';
    }
    if (a.x === 'bar') s += `<rect x="${(body ? x0 : 62) - 10}" y="6" width="${(body ? W : 76) + 20}" height="9" rx="3" fill="#141416"/>`;
    if (a.snork) { const sx = body ? x1 - 4 : 132; s += `<rect x="${sx}" y="22" width="8" height="44" rx="3" fill="#18191b"/><rect x="${sx - 2}" y="16" width="12" height="10" rx="3" fill="#18191b"/>`; }
    // roof rack (drawn before the blur so its ends stick out)
    const bar = (y, c) => `<rect x="${rx0}" y="${y}" width="${rx1 - rx0}" height="6" rx="2.5" fill="${c}" stroke="#0007"/>`;
    if (a.rack === 'grey' || a.rack === 'tape' || a.rack === 'gear') s += bar(76, '#a5abb0') + bar(118, '#a5abb0');
    if (a.rack === 'black') s += bar(76, '#1d1e21') + bar(118, '#1d1e21');
    if (a.rack === 'yb') s += bar(76, '#f2c81e') + bar(118, '#f2c81e') + [76, 118].map(y => `<path d="M${rx0 + 3},${y + 3}H${rx1 - 3}" stroke="#151515" stroke-width="6" stroke-dasharray="8 8"/>`).join('');
    if (a.rack === 'tape') s += `<rect x="${rx1 - 16}" y="74" width="14" height="10" rx="2" fill="#0d0d0e"/>`;
    if (a.rack === 'gear') s += '<g fill="#232426" stroke="#000" stroke-width=".8"><rect x="44" y="84" width="22" height="28" rx="6"/><rect x="134" y="82" width="22" height="30" rx="6"/><ellipse cx="58" cy="128" rx="13" ry="8"/></g>';
    if (a.rack === 'frame') s += '<g fill="none" stroke="#9aa0a5" stroke-width="5" stroke-linejoin="round"><rect x="50" y="58" width="100" height="80" rx="4"/><path d="M50,84H150M50,112H150M76,58V138M124,58V138"/></g>';
    if (a.x === 'mirrors') s += '<ellipse cx="50" cy="66" rx="8" ry="5" fill="#3a3d42"/><ellipse cx="150" cy="66" rx="8" ry="5" fill="#3a3d42"/>';
    // camera blur
    const E = body ? 'ellipse cx="100" cy="86" rx="30" ry="32"' : 'ellipse cx="100" cy="98" rx="34" ry="44"';
    const B = { '3': ['#8b8e92', E], '4': ['#7a8fb0', E], bad: ['#cbc4b8', body ? 'ellipse cx="100" cy="88" rx="40" ry="42"' : 'ellipse cx="100" cy="100" rx="46" ry="56"'], low: ['#7c7f83', 'ellipse cx="100" cy="122" rx="84" ry="54"'], small: ['#8e98a8', 'circle cx="100" cy="102" r="38"'] }[a.g] || ['#8b8e92', 'ellipse cx="100" cy="98" rx="34" ry="44"'];
    s += `<g filter="url(#${id})"><${B[1]} fill="${B[0]}"/>${a.g === 'small' ? `<ellipse cx="100" cy="60" rx="11" ry="10" fill="${B[0]}"/>` : ''}</g>`;
    if (a.g === 'bad') s += '<rect width="200" height="150" fill="#fffbe8" opacity=".2"/>';
    const ax = body ? x1 - 8 : 128;
    if (a.ant === 'long') s += `<path d="M${ax},126 L196,150" stroke="#121212" stroke-width="2.4" stroke-linecap="round"/><circle cx="${ax}" cy="126" r="3" fill="#121212"/>`;
    if (a.ant === 'stubby') s += `<path d="M${ax - 2},122 L${ax + 8},133" stroke="#121212" stroke-width="7" stroke-linecap="round"/>`;
    return svg(s, 'Google car seen from above');
  });
  const car = (g, road, body, shape, rack, ant, snork, x) => ({ t: 'go-car', g, road, body: body || null, shape: shape || null, rack: rack || null, ant: ant || null, snork: snork ? 1 : 0, x: x || null });

  // ---------- follow cars and other things behind/ahead of the camera ----------
  // a: { k: kind, c: colour, bar: lightbar colours ('BR', 'B', 'O') | null, st: stripe colour | null, bg }
  const BG = { asphalt: ['#cfe0ee', '#74787d'], dirt: ['#d9e4ea', '#b08d62'], sand: ['#e6eef2', '#d3bf8f'], snow: ['#dbe6ef', '#eef2f6'], track: ['#cfe0ee', '#5e6266'], grass: ['#d6e6ef', '#7a9a52'] };
  const wheel = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#18191b"/>`;
  A.add('go-follow', a => {
    const [sky, gr] = BG[a.bg] || BG.asphalt, c = col(a.c || '#d8d8d4'), k = a.k;
    let s = `<rect width="200" height="150" fill="${sky}"/><rect y="52" width="200" height="98" fill="${a.bg === 'asphalt' || a.bg === 'track' ? '#6f8f4e' : gr}"/><path d="M84,52H116L196,150H4Z" fill="${gr}"/>`;
    if (a.bg === 'track') s += '<path d="M84,52L4,150" stroke="#d22" stroke-width="6" stroke-dasharray="9 9"/><path d="M84,52L4,150" stroke="#fff" stroke-width="6" stroke-dasharray="9 9" stroke-dashoffset="9"/>';
    if (a.bg === 'asphalt') s += '<path d="M100,56V150" stroke="#f4f4ee" stroke-width="2.5" stroke-dasharray="10 9"/>';
    if (k === 'dog') {
      s += `<ellipse cx="100" cy="108" rx="18" ry="22" fill="${shade(c, 0.85)}"/><rect x="88" y="112" width="7" height="24" rx="3" fill="${c}"/><rect x="105" y="112" width="7" height="24" rx="3" fill="${c}"/><circle cx="100" cy="88" r="15" fill="${c}"/><path d="M86,80 L82,96 L92,88Z M114,80 L118,96 L108,88Z" fill="${shade(c, 0.7)}"/><ellipse cx="100" cy="96" rx="7" ry="5" fill="${shade(c, 1.15)}"/><circle cx="100" cy="94" r="2.5" fill="#111"/><circle cx="94" cy="86" r="1.8" fill="#111"/><circle cx="106" cy="86" r="1.8" fill="#111"/>`;
      return svg(s, 'Dog following the camera');
    }
    if (k === 'walker') {
      s += `<circle cx="100" cy="70" r="9" fill="#e0b48c"/><rect x="88" y="80" width="24" height="34" rx="8" fill="${c}"/><rect x="90" y="112" width="8" height="26" rx="3" fill="#2d3a55"/><rect x="102" y="112" width="8" height="26" rx="3" fill="#2d3a55"/><rect x="80" y="84" width="7" height="24" rx="3" fill="${c}"/><rect x="113" y="84" width="7" height="24" rx="3" fill="${c}"/>`;
      return svg(s, 'Person following the camera');
    }
    if (k === 'quad' || k === 'sled') {
      s += k === 'quad'
        ? `${wheel(58, 112, 18, 22)}${wheel(124, 112, 18, 22)}<path d="M62,106 Q100,88 138,106 L136,122 H64Z" fill="${c}" stroke="#0008"/><rect x="84" y="112" width="32" height="10" rx="3" fill="#1e1f22"/><circle cx="90" cy="117" r="3" fill="#fff6c8"/><circle cx="110" cy="117" r="3" fill="#fff6c8"/>`
        : `<path d="M60,138 L70,120 H130 L140,138Z" fill="#1e1f22"/><path d="M64,124 Q100,96 136,124 L132,130 H68Z" fill="${c}" stroke="#0008"/><path d="M78,108 Q100,92 122,108 L120,114 H80Z" fill="#9fb6c8" opacity=".8"/>`;
      s += '<rect x="86" y="70" width="28" height="30" rx="9" fill="#2b2f38"/><circle cx="100" cy="62" r="12" fill="#c93a2e"/><rect x="92" y="58" width="16" height="6" rx="2" fill="#20242c"/><path d="M76,100 H124" stroke="#111" stroke-width="4"/>';
      return svg(s, 'Rider following the camera');
    }
    if (k === 'race') {
      s += `${wheel(52, 104, 20, 26)}${wheel(128, 104, 20, 26)}<rect x="44" y="126" width="112" height="8" rx="2" fill="${shade(c, 0.8)}"/><path d="M90,130 L94,88 H106 L110,130Z" fill="${c}" stroke="#0008"/><rect x="72" y="104" width="56" height="10" rx="4" fill="${c}" stroke="#0008"/><circle cx="100" cy="92" r="8" fill="#f2f2ee" stroke="#0008"/><rect x="70" y="78" width="60" height="6" fill="${shade(c, 0.8)}"/>`;
      return svg(s, 'Race car following the camera');
    }
    const [w, lh, ch] = { pickup: [98, 34, 26], suv: [94, 30, 34], sedan: [96, 26, 24], hatch: [82, 26, 30], van: [86, 30, 46], truck: [112, 40, 56], sport: [106, 22, 18] }[k] || [94, 30, 30];
    const x0 = 100 - w / 2, yb = 132, yl = yb - lh, yc = yl - ch;
    s += `<ellipse cx="100" cy="${yb + 4}" rx="${w / 2 + 6}" ry="6" fill="#0003"/>${wheel(x0 + 4, yb - 8, 14, 14)}${wheel(x0 + w - 18, yb - 8, 14, 14)}`;
    s += `<path d="M${x0 + 8},${yl} L${x0 + 16},${yc} H${x0 + w - 16} L${x0 + w - 8},${yl}Z" fill="${c}" stroke="#0008"/>`;
    s += `<path d="M${x0 + 13},${yl - 3} L${x0 + 19},${yc + 4} H${x0 + w - 19} L${x0 + w - 13},${yl - 3}Z" fill="#2b3644"/>`;
    s += `<rect x="${x0}" y="${yl}" width="${w}" height="${lh}" rx="7" fill="${c}" stroke="#0008"/>`;
    if (a.st) s += `<rect x="${x0 + 1}" y="${yl + lh * 0.42}" width="${w - 2}" height="${Math.max(5, lh * 0.2)}" fill="${col(a.st)}"/>`;
    s += `<rect x="${100 - w * 0.2}" y="${yl + 5}" width="${w * 0.4}" height="${lh * 0.34}" rx="3" fill="#25272b"/>`;
    s += `<ellipse cx="${x0 + 12}" cy="${yl + 9}" rx="8" ry="5" fill="#fff8d8" stroke="#0006"/><ellipse cx="${x0 + w - 12}" cy="${yl + 9}" rx="8" ry="5" fill="#fff8d8" stroke="#0006"/>`;
    s += `<rect x="${x0 + 4}" y="${yb - 9}" width="${w - 8}" height="6" rx="2" fill="${shade(c, 0.7)}"/>`;
    if (k === 'suv') s += `<path d="M${x0 + 18},${yc - 4} H${x0 + w - 18}" stroke="#1d1e21" stroke-width="4"/><path d="M${x0 + 22},${yc - 4} V${yc} M${x0 + w - 22},${yc - 4} V${yc}" stroke="#1d1e21" stroke-width="3"/>`;
    if (k === 'pickup') s += `<g fill="none" stroke="#2a2b2e" stroke-width="3.5"><path d="M${x0 + 10},${yb - 4} V${yl + 2} Q100,${yl - 6} ${x0 + w - 10},${yl + 2} V${yb - 4}"/><path d="M${x0 + 30},${yl} V${yb - 4} M${x0 + w - 30},${yl} V${yb - 4}"/></g>`;
    if (a.bar) { const cs = a.bar.split('').map(ch => ({ B: '#1f5fff', R: '#e0262e', O: '#ff9a1f' })[ch]), bw = 44 / cs.length; s += cs.map((cc, i) => `<rect x="${78 + i * bw}" y="${yc - 7}" width="${bw}" height="7" rx="2" fill="${cc}" stroke="#0006"/>`).join(''); }
    return svg(s, 'Car following the camera');
  });
  const fol = (k, c, bg, bar, st) => ({ t: 'go-follow', k, c: c || null, bar: bar || null, st: st || null, bg: bg || 'asphalt' });

  // ---------- other camera vehicles (first-person views) ----------
  // a: { k, c: main colour, p: extra (flag / post colour, ox hump) }
  const water = '<rect width="200" height="150" fill="#3f7f8e"/><path d="M10,30 q10,-5 20,0 M150,20 q10,-5 20,0 M20,100 q10,-5 20,0 M160,120 q10,-5 20,0 M60,60 q8,-4 16,0" stroke="#d9eef2" stroke-width="2" fill="none" opacity=".6"/>';
  const hull = (c, deck) => `<path d="M42,150 Q50,70 100,22 Q150,70 158,150Z" fill="${c}" stroke="#0008" stroke-width="1.5"/><path d="M56,150 Q62,82 100,40 Q138,82 144,150Z" fill="${deck}"/>`;
  A.add('go-veh', a => {
    const c = col(a.c || '#d8d8d4'); let s;
    switch (a.k) {
      case 'sail': s = water + hull('#7a5534', '#a07a52') + '<path d="M100,24 V150" stroke="#4a3320" stroke-width="3"/><path d="M98,6 L20,128 L98,120Z" fill="#f1ead8" stroke="#0006"/><path d="M150,90 H196 M150,130 H196" stroke="#6d4b2d" stroke-width="4"/><rect x="176" y="78" width="10" height="66" rx="5" fill="#6d4b2d"/>'; break;
      case 'bangka': s = water + '<path d="M2,70 H198 M2,118 H198" stroke="#c9b48a" stroke-width="5"/><rect x="2" y="60" width="8" height="70" rx="4" fill="#c9b48a"/><rect x="190" y="60" width="8" height="70" rx="4" fill="#c9b48a"/>' + `<path d="M74,150 Q78,60 100,14 Q122,60 126,150Z" fill="${c}" stroke="#0008"/><path d="M84,150 Q86,74 100,36 Q114,74 116,150Z" fill="#e9e4d8"/>`; break;
      case 'canopy': s = water + hull('#f2f2ee', '#d0d4d6') + `<path d="M30,26 V150 M170,26 V150" stroke="#cfd3d6" stroke-width="5"/><rect width="200" height="26" fill="${c}"/><path d="M0,26 q12,8 25,0 q12,8 25,0 q12,8 25,0 q12,8 25,0 q12,8 25,0 q12,8 25,0 q12,8 25,0 q12,8 25,0" fill="${c}"/>`; break;
      case 'longtail': s = water + `<path d="M70,150 Q74,60 100,6 Q126,60 130,150Z" fill="#8a5b33" stroke="#0008"/><path d="M80,150 Q82,74 100,30 Q118,74 120,150Z" fill="#a8774a"/><path d="M92,40 L100,6 L108,40" fill="none" stroke="${c}" stroke-width="6"/><path d="M86,60 L100,22 L114,60" fill="none" stroke="#f2c81e" stroke-width="4"/><circle cx="100" cy="10" r="5" fill="#e0262e"/>`; break;
      case 'ferry': s = water + `<path d="M10,150 Q30,60 100,18 Q170,60 190,150Z" fill="#f2f2ee" stroke="#0008"/><path d="M26,150 Q42,74 100,36 Q158,74 174,150Z" fill="${c}"/><path d="M26,150 Q42,74 100,36 Q158,74 174,150" fill="none" stroke="#b8c0c6" stroke-width="3" stroke-dasharray="2 6"/><path d="M100,40 V2" stroke="#e0e0dc" stroke-width="4"/><path d="M84,16 H116" stroke="#e0e0dc" stroke-width="3"/>`; break;
      case 'wood': s = water + hull('#6d4b2d', '#9a6e44') + '<g stroke="#5a3b22" stroke-width="1.5"><path d="M64,140 L100,44 M80,150 L100,44 M120,150 L100,44 M136,140 L100,44"/><path d="M60,120 H140 M66,96 H134 M76,72 H124"/></g>'; break;
      case 'skiff': s = water + hull(c, shade(c, 0.78)) + '<rect x="66" y="96" width="68" height="9" fill="#5e646a"/><rect x="72" y="66" width="56" height="8" fill="#5e646a"/><circle cx="100" cy="132" r="11" fill="#2e3440"/>'; break;
      case 'redhull': s = water + hull('#c62828', '#2d5f9e') + '<rect x="84" y="82" width="32" height="30" rx="3" fill="#e8e8e4" stroke="#0007"/><path d="M100,82 V40" stroke="#ddd" stroke-width="3"/>'; break;
      case 'rib': s = '<rect width="200" height="150" fill="#1f3c4a"/><path d="M30,20 q10,-4 20,0 M150,40 q10,-4 20,0 M40,130 q10,-4 20,0" stroke="#9cc" stroke-width="2" fill="none" opacity=".5"/>' + `<path d="M58,140 V70 Q58,24 100,24 Q142,24 142,70 V140" fill="none" stroke="${c}" stroke-width="22" stroke-linecap="round"/><rect x="70" y="56" width="60" height="90" fill="#2a2d33"/>`; break;
      case 'wake': s = water + '<path d="M100,70 L10,150 M100,70 L190,150" stroke="#f2f6f6" stroke-width="16" opacity=".75"/><path d="M100,70 L60,150 M100,70 L140,150" stroke="#f2f6f6" stroke-width="8" opacity=".6"/>' + `<ellipse cx="100" cy="70" rx="22" ry="44" fill="${c}" stroke="#0008"/><ellipse cx="100" cy="74" rx="12" ry="24" fill="${shade(c, 0.75)}"/>`; break;
      case 'moto': s = roadBg('asphalt') + '<path d="M30,96 Q100,80 170,96" stroke="#1a1a1a" stroke-width="7" fill="none"/><rect x="20" y="90" width="22" height="12" rx="5" fill="#2a2a2a"/><rect x="158" y="90" width="22" height="12" rx="5" fill="#2a2a2a"/><path d="M48,90 L36,56 M152,90 L164,56" stroke="#1a1a1a" stroke-width="3"/><ellipse cx="34" cy="50" rx="10" ry="7" fill="#33373d" stroke="#9aa"/><ellipse cx="166" cy="50" rx="10" ry="7" fill="#33373d" stroke="#9aa"/>' + `<ellipse cx="100" cy="132" rx="34" ry="26" fill="${c}" stroke="#0008"/><ellipse cx="100" cy="100" rx="17" ry="11" fill="#20242a"/><circle cx="100" cy="100" r="7" fill="#e8e8e0"/>`; break;
      case 'quad': s = roadBg('dirt') + `<path d="M8,150 Q14,96 60,92 Q70,120 66,150Z M192,150 Q186,96 140,92 Q130,120 134,150Z" fill="${c}" stroke="#0008"/><path d="M40,92 Q100,76 160,92" stroke="#1a1a1a" stroke-width="6" fill="none"/><rect x="74" y="100" width="52" height="50" rx="8" fill="#2a2c30"/><path d="M70,74 H130 M74,64 H126 M80,64 V80 M120,64 V80" stroke="#3a3c40" stroke-width="4"/>`; break;
      case 'sled': s = roadBg('snow') + '<path d="M40,150 Q44,104 100,96 Q156,104 160,150Z" fill="#2a2c30"/><path d="M58,128 Q100,92 142,128" fill="#9fb6c8" opacity=".75"/><path d="M30,112 Q100,98 170,112" stroke="#1a1a1a" stroke-width="6" fill="none"/>' + (a.p ? `<path d="M168,112 L176,8" stroke="#333" stroke-width="2.5"/><path d="M176,8 L146,18 L174,30Z" fill="${col(a.p)}"/>` : ''); break;
      case 'train': s = '<rect width="200" height="150" fill="#8c8a84"/><path d="M86,0 L20,150 M114,0 L180,150" stroke="#55514b" stroke-width="5"/><g stroke="#6b5a48" stroke-width="5"><path d="M80,14H120M72,34H128M62,58H138M50,86H150"/></g>' + `<path d="M0,150 L14,112 H186 L200,150Z" fill="${c}" stroke="#0008"/>` + (a.p ? `<rect x="22" y="92" width="7" height="44" fill="${col(a.p)}"/><rect x="171" y="92" width="7" height="44" fill="${col(a.p)}"/>` : '') + '<ellipse cx="100" cy="150" rx="34" ry="22" fill="#2e2a28"/>'; break;
      case 'chair': s = '<rect width="200" height="150" fill="#5f8a4a"/><path d="M0,40 L200,10 M0,120 L200,90" stroke="#4d733b" stroke-width="14" opacity=".6"/><circle cx="40" cy="60" r="9" fill="#2f5a2a"/><circle cx="160" cy="110" r="10" fill="#2f5a2a"/><path d="M20,70 H180" stroke="#55595e" stroke-width="7"/><path d="M60,70 V120 H140 V70" fill="none" stroke="#55595e" stroke-width="6"/><path d="M84,150 L90,118 M116,150 L110,118" stroke="#2d3a55" stroke-width="14" stroke-linecap="round"/>'; break;
      case 'gondola': s = '<rect width="200" height="150" fill="#bcd4e6"/><path d="M0,110 L60,70 L110,100 L200,50 V150 H0Z" fill="#6f8f5e"/><path d="M0,128 L200,118" stroke="#3a3a3a" stroke-width="2"/>' + `<rect x="0" y="0" width="200" height="150" fill="none" stroke="${c}" stroke-width="22"/><path d="M100,0 V150 M0,96 H200" stroke="${c}" stroke-width="10"/>`; break;
      case 'horse': s = '<rect width="200" height="60" fill="#cfe0ee"/><path d="M0,60 L60,34 L120,50 L200,30 V60Z" fill="#8a8170"/><rect y="60" width="200" height="90" fill="#a8946f"/><path d="M84,60 L60,150 H140 L116,60Z" fill="#bca783"/>' + `<path d="M70,150 Q76,100 92,74 L108,74 Q124,100 130,150Z" fill="${c}"/><path d="M88,78 L84,58 L94,70Z M112,78 L116,58 L106,70Z" fill="${shade(c, 0.8)}"/><path d="M100,76 Q96,110 100,150" stroke="#1d1713" stroke-width="7" fill="none"/>`; break;
      case 'camel': s = '<rect width="200" height="60" fill="#d9e6ee"/><rect y="60" width="200" height="90" fill="#d6be8a"/>' + `<path d="M84,150 Q86,100 94,58 Q96,40 112,36 L128,40 Q132,48 120,50 L108,52 Q104,96 116,150Z" fill="${c}" stroke="#0006"/>`; break;
      case 'dogsled': s = roadBg('snow') + '<path d="M100,10 V110" stroke="#555" stroke-width="2"/>' + [24, 50, 76].map((y, i) => `<ellipse cx="${88 + (i % 2) * 24}" cy="${y}" rx="8" ry="13" fill="${i % 2 ? '#3a3330' : '#8a7a6a'}"/><ellipse cx="${112 - (i % 2) * 24}" cy="${y + 6}" rx="8" ry="13" fill="${i % 2 ? '#8a7a6a' : '#3a3330'}"/>`).join('') + '<path d="M60,150 L70,110 M140,150 L130,110" stroke="#5a3b22" stroke-width="6"/><path d="M66,118 H134" stroke="#5a3b22" stroke-width="5"/>'; break;
      case 'cart': s = '<rect width="200" height="60" fill="#cfe0ee"/><rect y="60" width="200" height="90" fill="#a98a62"/>' + `<ellipse cx="100" cy="74" rx="30" ry="26" fill="${c}"/>${a.p ? `<ellipse cx="100" cy="50" rx="16" ry="11" fill="${shade(c, 0.85)}"/><path d="M76,56 L64,48 M124,56 L136,48" stroke="#d9d2c4" stroke-width="5" stroke-linecap="round"/>` : ''}<path d="M100,52 V98" stroke="#1d1713" stroke-width="5"/><path d="M40,150 L74,84 M160,150 L126,84" stroke="#6d4b2d" stroke-width="7"/><rect x="0" y="128" width="200" height="22" fill="#7a5534"/>`; break;
      case 'trike': s = roadBg('asphalt') + '<path d="M40,110 Q100,92 160,110" stroke="#1a1a1a" stroke-width="6" fill="none"/><rect x="28" y="104" width="20" height="12" rx="5" fill="#2a2a2a"/><rect x="152" y="104" width="20" height="12" rx="5" fill="#2a2a2a"/>' + `<rect x="64" y="40" width="72" height="54" rx="6" fill="${c}" stroke="#0008"/><path d="M64,58 H136 M64,76 H136 M88,40 V94 M112,40 V94" stroke="#0004"/><rect x="94" y="110" width="12" height="40" fill="#222"/>`; break;
      default: s = water;
    }
    return svg(s, 'Camera vehicle');
  });
  const veh = (k, c, p) => ({ t: 'go-veh', k, c: c || null, p: p || null });

  // ---------- camera generations: a street scene with the tell-tale blur ----------
  const GEN = { g1: 'Gen 1', g2: 'Gen 2', g3: 'Gen 3', g4: 'Gen 4', g4only: 'Gen 4 only', bad: 'Bad Cam', low: 'Low Cam', small: 'Small Cam', t3: 'Trekker', t4: 'Trekker Gen 4', t2: 'Trekker Gen 2', t1: 'Trekker Gen 1', tbad: 'Trekker Bad Cam' };
  A.add('go-gen', a => {
    const g = a.g, id = A.uid(), id2 = A.uid(), vivid = /^(g4|g4only|small|t4)$/.test(g), bad = /bad/.test(g);
    let scene = `<rect width="200" height="70" fill="${vivid ? '#5aa2ec' : bad ? '#f4f2ea' : '#9cc0dc'}"/><rect y="56" width="200" height="94" fill="${vivid ? '#4f9a3a' : '#71905a'}"/>`;
    scene += `<g fill="${vivid ? '#2f7a2e' : '#4d6b40'}"><circle cx="20" cy="52" r="16"/><circle cx="48" cy="48" r="20"/><circle cx="160" cy="50" r="18"/><circle cx="186" cy="54" r="14"/></g><path d="M84,62 H116 L190,150 H10Z" fill="${vivid ? '#5c6068' : '#74777b'}"/><path d="M100,64V150" stroke="#f2f2ea" stroke-width="2.5" stroke-dasharray="9 8"/>`;
    if (bad) scene += '<rect width="200" height="64" fill="#fff" opacity=".55"/><circle cx="150" cy="14" r="22" fill="#fff"/>';
    if (g === 'g1' || g === 't1') scene = `<g filter="url(#${id2})">${scene}</g>` + Array.from({ length: 9 }, (_, i) => `<path d="M${i * 25},0V150" stroke="#0002"/>`).join('') + Array.from({ length: 6 }, (_, i) => `<path d="M0,${i * 25}H200" stroke="#0002"/>`).join('');
    let s = `<defs>${blurF(id, 5)}${blurF(id2, 2.2)}</defs>` + scene;
    const blob = (d, c) => `<g filter="url(#${id})">${d.replace(/FILL/g, c)}</g>`, grey = vivid ? '#7488aa' : '#86898d';
    switch (g) {
      case 'g1': case 'g3': case 'g4': case 'g4only': s += blob('<ellipse cx="100" cy="142" rx="46" ry="24" fill="FILL"/>', grey); break;
      case 'g2': s += blob('<circle cx="100" cy="152" r="40" fill="FILL"/><circle cx="100" cy="-14" r="40" fill="FILL"/>', '#9a9c9a'); break;
      case 'bad': s += blob('<ellipse cx="100" cy="144" rx="74" ry="38" fill="FILL"/>', '#b9b2a6'); break;
      case 'low': s += blob('<ellipse cx="100" cy="158" rx="110" ry="52" fill="FILL"/>', '#7a7d81'); break;
      case 'small': s += blob('<circle cx="100" cy="152" r="40" fill="FILL"/><ellipse cx="100" cy="110" rx="9" ry="8" fill="FILL"/>', grey); break;
      case 't3': case 't4': case 'tbad': s += blob('<ellipse cx="100" cy="146" rx="30" ry="14" fill="FILL"/><circle cx="100" cy="126" r="11" fill="FILL"/>', g === 'tbad' ? '#b9b2a6' : grey); break;
      case 't2': s += blob('<circle cx="100" cy="148" r="24" fill="FILL"/><circle cx="100" cy="-8" r="22" fill="FILL"/>', '#9a9c9a'); break;
      case 't1': s += blob('<circle cx="100" cy="144" r="24" fill="FILL"/><path d="M118,134 L152,144 L118,152Z" fill="FILL"/>', '#86898d'); break;
    }
    s += `<rect x="4" y="4" width="${GEN[g].length * 7.2 + 10}" height="17" rx="4" fill="#000a"/><text x="9" y="16.5" font-size="11.5" font-weight="700" fill="#fff" font-family="Arial, sans-serif">${GEN[g]}</text>`;
    return svg(s, GEN[g]);
  });
  const gen = g => ({ t: 'go-gen', g });

  // ================= decks =================
  FM_CLUE_SET({
    id: 'car', name: 'The Google car', section: 'Plates & cars', icon: '🚙',
    desc: 'Look straight down: car colour, roof racks, antennas, snorkels and the camera blur.',
    guessQ: 'Which country\'s Google car is this?', spotQ: 'Which Google car view is from {c}?',
    items: [
      { c: 'ke', art: car('3', 'dirt', '#b9bdc1', 'suv', 'grey', null, 1), n: 'Kenya: a silver 4x4 with a raised snorkel on the front wing and a roof rack (Gen 3).', tier: 1 },
      { c: 'cl', art: car('3', 'dirt', '#b9bdc1', 'suv', 'grey', null, 1), n: 'Chile also has a little snorkel-and-rack coverage on remote roads.', tier: 3 },
      { c: 'ke mn', art: car('4', 'dirt', '#c9ccd0', 'suv', null, 'long', 1), n: 'Gen 4 with a snorkel and an antenna: newer Kenyan coverage, and a bit of Mongolia.', tier: 2 },
      { c: 'ke', art: car('4', 'dirt', '#c9ccd0', 'suv', null, null, 1), n: 'Kenya (Gen 4, 2022 and later): the newer car keeps the snorkel but drops the rack.', tier: 1 },
      { c: 'au', art: car('3', 'red', '#f2f2ee', 'suv', null, null, 1), n: 'Australia: a white outback car with a snorkel shows up on red dirt tracks.', tier: 3 },
      { c: 'mn', art: car('3', 'dirt', null, null, 'gear', null, 1), n: 'Mongolia: the roof rack is loaded with black bags and camping gear, often with a snorkel too.', tier: 1 },
      { c: 'gh', art: car('3', 'red', null, null, 'tape', null, 0), n: 'Ghana: a strip of black tape is wrapped round one end of the front rack bar.', tier: 1 },
      { c: 'ng', art: car('3', 'red', null, null, 'yb', null, 0), n: 'Nigeria (Gen 3): the rack is painted in yellow and black blocks.', tier: 1 },
      { c: 'mg', art: car('3', 'red', null, null, 'frame', null, 0), n: 'Madagascar: a big metal cage frame sits on the roof.', tier: 2 },
      { c: 'ug', art: car('3', 'red', null, null, null, null, 0, 'bar'), n: 'Uganda: a black bar runs across the front of the car, mostly in the national parks.', tier: 2 },
      { c: 'za re sn bd kg la do us nz bo id gh ke mg mx gt', art: car('3', 'asphalt', null, null, 'grey', null, 0), n: 'Grey roof-rack bars poking out of the Gen 3 blur: mostly Africa, Asia and the Americas, rare in Europe.', tier: 2 },
      { c: 'gh ke bd mn ph gt mx vi au', art: car('3', 'asphalt', null, null, 'grey', 'long', 0), n: 'Rack bars plus a long antenna: Ghana, Kenya, Bangladesh, Mongolia, the Philippines, Guatemala, Mexico, the US Virgin Islands and Australia.', tier: 2 },
      { c: 'fo', art: car('3', 'grass', null, null, 'grey', null, 0, 'mirrors'), n: 'Faroe Islands: plain grey rack bars and the mirrors at the edge of the blur.', tier: 2 },
      { c: 'be ge ca', art: car('small', 'asphalt', null, null, 'grey', null, 0), n: 'Small Cam with roof-rack bars: a handful of Belgian, Georgian and Canadian roads.', tier: 3 },
      { c: 'gh ge', art: car('4', 'asphalt', '#2b2d31', 'suv', 'grey', 'long', 0), n: 'Gen 4 dark car with grey roof rails and an antenna: Ghana and Georgia.', tier: 2 },
      { c: 'rw', art: car('4', 'red', '#2e3135', 'suv', 'black', null, 0), n: 'Rwanda (Gen 4): a dark car with black roof rails on red earth.', tier: 2 },
      { c: 'sn', art: car('4', 'sand', '#d9dbdc', 'pickup', null, null, 0), n: 'Senegal (Gen 4): a silver or white truck cab and bed below the camera.', tier: 1 },
      { c: 'sn', art: car('4', 'asphalt', '#1d1e21', 'suv', null, null, 0), n: 'Senegal also has Gen 4 coverage from a black car.', tier: 2 },
      { c: 'na kz', art: car('4', 'asphalt', '#eeeeea', 'pickup', null, 'long', 0), n: 'White Gen 4 pickup with an antenna: Namibia and Kazakhstan.', tier: 2 },
      { c: 'cr', art: car('4', 'asphalt', '#eeeeea', 'pickup', 'grey', 'long', 0), n: 'Costa Rica (Gen 4): a white pickup with a roof rack and antenna.', tier: 2 },
      { c: 'ng', art: car('bad', 'dirt', '#eeeeea', 'pickup', null, null, 0), n: 'Nigeria (Bad Cam): you can see the white pickup\'s cab and empty bed.', tier: 1 },
      { c: 'ng', art: car('4', 'dirt', '#b3262c', 'sedan', null, null, 0), n: 'Nigeria: some Gen 4 coverage comes from a red car.', tier: 3 },
      { c: 'in np', art: car('bad', 'asphalt', '#efefeb', 'sedan', 'grey', null, 0), n: 'Bad Cam with a white car and roof rails clearly visible: India and Nepal.', tier: 1 },
      { c: 'in', art: car('bad', 'dirt', '#c0303a', 'sedan', null, null, 0), n: 'India: some Bad Cam coverage was shot from a red car.', tier: 3 },
      { c: 'lk', art: car('3', 'asphalt', '#f2f2ee', 'sedan', null, null, 0, 'stripes'), n: 'Sri Lanka (Gen 3): blue, white and red stripes on the bonnet, a bit like a French flag.', tier: 2 },
      { c: 'jp ch li lk', art: car('low', 'asphalt', null, null, null, null, 0), n: 'Low Cam: the camera sits low, so a huge wide blur fills the bottom. Japan and Switzerland mostly; also Liechtenstein and Sri Lanka.', tier: 1 },
      { c: 'jo', art: car('3', 'sand', '#1d1e21', 'sedan', null, null, 0), n: 'Jordan: desert coverage with a black car below. The UAE car is white.', tier: 2 },
      { c: 'ae', art: car('3', 'sand', '#f2f2ee', 'suv', null, null, 0), n: 'United Arab Emirates: a white car almost everywhere. Jordan\'s is black.', tier: 2 },
      { c: 'ua', art: car('3', 'asphalt', '#c8282e', 'sedan', null, 'long', 0), n: 'Ukraine: a red car with a long antenna trailing off the back.', tier: 2 },
      { c: 'vi', art: car('3', 'asphalt', '#c8282e', 'sedan', 'grey', 'long', 0), n: 'US Virgin Islands: a red car with roof-rack bars and an antenna.', tier: 2 },
      { c: 'vi pe', art: car('3', 'asphalt', '#f2f2ee', 'suv', 'grey', null, 0), n: 'A white car with grey rack bars: the US Virgin Islands and Peru.', tier: 3 },
      { c: 'cw mx', art: car('3', 'asphalt', '#1d1e21', 'sedan', 'grey', null, 0), n: 'Black bonnet with rack bars: Curaçao (and some Mexico).', tier: 2 },
      { c: 'rs', art: car('4', 'asphalt', '#1d1e21', 'pickup', null, null, 0), n: 'Serbia (Gen 4): parts of the country were filmed from a black pickup.', tier: 3 },
      { c: 'is no', art: car('4', 'asphalt', '#c8282e', 'suv', null, null, 0), n: 'A red car: Iceland (Gen 4) and some Norway.', tier: 3 },
      { c: 'hu', art: car('4', 'asphalt', '#2a6fd0', 'sedan', null, 'long', 0), n: 'Hungary: a blue Gen 4 car with an antenna.', tier: 3 },
      { c: 'nz', art: car('3', 'asphalt', '#2a6fd0', 'suv', null, null, 0), n: 'New Zealand: a few roads were filmed from a blue car.', tier: 3 },
      { c: 'tr', art: car('4', 'asphalt', '#1d1e21', 'suv', null, 'long', 0), n: 'Turkey: a black Gen 4 car with an antenna.', tier: 3 },
      { c: 'us', art: car('4', 'asphalt', '#1d1e21', 'pickup', 'black', 'long', 0), n: 'United States: a dark pickup with a black rack and antenna (Gen 4).', tier: 2 },
      { c: 'au', art: car('3', 'red', '#f2f2ee', 'suv', 'grey', 'long', 0), n: 'Australia: a white car with roof rack and antenna on outback dirt.', tier: 1 },
      { c: 'ar uy', art: car('3', 'asphalt', '#2a2c30', 'ghost', null, null, 0), n: 'Argentina and Uruguay share the see-through "ghost car".', tier: 1 },
      { c: 'cl', art: car('3', 'asphalt', '#f2f2ee', 'suv', null, null, 0), n: 'Chile: the white back end of the car is often visible behind you.', tier: 1 },
      { c: 'ec', art: car('3', 'asphalt', '#f2f2ee', 'sedan', null, 'stubby', 0), n: 'Ecuador: a white car with a short, thick "stubby" antenna.', tier: 2 },
      { c: 'co', art: car('3', 'asphalt', '#f2f2ee', 'sedan', null, 'stubby', 0), n: 'Colombia sometimes has a short antenna too.', tier: 3 },
      { c: 'al ru il pl ua hr cz si lt lv at ad gi', art: car('3', 'asphalt', null, null, null, 'long', 0), n: 'No car to see, just the Gen 3 blur with a long antenna: common in Eastern Europe, Russia, Israel and Albania (and Australia).', tier: 1 },
      { c: 'au', art: car('3', 'asphalt', null, null, null, 'long', 0), n: 'Australia: most Gen 3 coverage shows the antenna trailing behind.', tier: 1 },
      { c: 'om qa ge kz cr na', art: car('4', 'asphalt', null, null, null, 'long', 0), n: 'Gen 4 blur with a long antenna: common in Oman, Qatar, Georgia and other new countries.', tier: 2 },
    ],
  });

  FM_CLUE_SET({
    id: 'go-follow', name: 'Follow cars', section: 'Plates & cars', icon: '🚓',
    desc: 'Some coverage has an escort, or a curious animal, following the Google car.',
    guessQ: 'Which country has this follow car?', spotQ: 'What follows the Google car in {c}?',
    items: [
      { c: 'ng', art: fol('pickup', '#f2f2ee', 'asphalt', 'BR'), n: 'Nigeria: a white police pickup with a light bar often follows the camera car.', tier: 1 },
      { c: 'ng', art: fol('pickup', '#24262a', 'asphalt', 'BR'), n: 'Nigeria: sometimes the escort is a dark pickup or SUV with lights.', tier: 2 },
      { c: 'ke', art: fol('pickup', '#b9bdc1', 'dirt'), n: 'Kenya: a silver Toyota pickup follows along dirt roads.', tier: 1 },
      { c: 'ke', art: fol('suv', '#2b3550', 'dirt'), n: 'Kenya: a dark blue SUV escort.', tier: 3 },
      { c: 'tn', art: fol('pickup', '#5d6b45', 'asphalt'), n: 'Tunisia: an olive-green pickup follows the car.', tier: 1 },
      { c: 'tn', art: fol('pickup', '#e8e8e4', 'asphalt'), n: 'Tunisia: white or silver escort pickups.', tier: 2 },
      { c: 'tn', art: fol('sedan', '#f2f2ee', 'asphalt', 'B', '#c62828'), n: 'Tunisia: a white police car with a red stripe.', tier: 3 },
      { c: 'bw', art: fol('truck', '#2f6d4a', 'dirt'), n: 'Botswana: a green truck behind the car.', tier: 3 },
      { c: 'za', art: fol('suv', '#f2f2ee', 'asphalt'), n: 'South Africa: a white escort, only north of Mbombela.', tier: 3 },
      { c: 'cc', art: fol('pickup', '#f2f2ee', 'grass', 'O'), n: 'Cocos (Keeling) Islands: a white ute with an orange light bar.', tier: 3 },
      { c: 'il', art: fol('hatch', '#3f8a3a', 'asphalt'), n: 'Israel: a small green hatchback follows the car.', tier: 2 },
      { c: 'ps', art: fol('van', '#f2f2ee', 'asphalt'), n: 'Palestine: a white van follows the car.', tier: 2 },
      { c: 'ps', art: fol('hatch', '#1f4f9f', 'asphalt'), n: 'Palestine: a small blue car.', tier: 3 },
      { c: 'jo', art: fol('suv', '#b9bdc1', 'sand'), n: 'Jordan: a silver SUV follows in the desert.', tier: 2 },
      { c: 'my', art: fol('sedan', '#8a8d92', 'asphalt', 'B'), n: 'Malaysia: a grey car with a blue light.', tier: 3 },
      { c: 'mn', art: fol('hatch', '#c9ccd0', 'dirt'), n: 'Mongolia: a silver car on the steppe.', tier: 3 },
      { c: 'ph', art: fol('pickup', '#1d1e21', 'asphalt'), n: 'Philippines: a black pickup.', tier: 3 },
      { c: 'ru', art: fol('sedan', '#3d5a4a', 'dirt'), n: 'Russia: an old green car on a dirt road.', tier: 3 },
      { c: 'bg', art: fol('suv', '#1d1e21', 'asphalt'), n: 'Bulgaria: a black SUV.', tier: 3 },
      { c: 'dk', art: fol('suv', '#b9bdc1', 'asphalt'), n: 'Denmark: a silver SUV.', tier: 3 },
      { c: 'ie', art: fol('pickup', '#e8e8e4', 'asphalt'), n: 'Ireland: a white pickup sometimes follows the camera too.', tier: 3 },
      { c: 'ie us cr', art: fol('dog', '#3a2a20', 'grass'), n: 'A dark dog trotting after the car: Ireland, the USA and Costa Rica.', tier: 3 },
      { c: 'it us', art: fol('dog', '#e8e4dc', 'dirt'), n: 'A white dog following the camera: Pantelleria (Italy) and Mount Tallac (USA).', tier: 3 },
      { c: 'it', art: fol('hatch', '#5a6a7a', 'snow'), n: 'Italy: a small car following on a snowy road.', tier: 3 },
      { c: 'me', art: fol('sedan', '#f2f2ee', 'asphalt', 'B', '#1f4fb4'), n: 'Montenegro: a white police car with a blue stripe.', tier: 2 },
      { c: 'no ca', art: fol('quad', '#c62828', 'dirt'), n: 'A rider on a quad bike behind the camera: Norway and Canada.', tier: 3 },
      { c: 'es', art: fol('walker', '#c62828', 'dirt'), n: 'Spain: a person jogging after the camera.', tier: 3 },
      { c: 'gb', art: fol('sport', '#b9bdc1', 'track'), n: 'United Kingdom: supercars on a race track.', tier: 3 },
      { c: 'jp', art: fol('sport', '#d22b30', 'track'), n: 'Japan: a red sports car on a race circuit.', tier: 3 },
      { c: 'us', art: fol('race', '#d22b30', 'track'), n: 'United States: race cars and karts on a track.', tier: 3 },
      { c: 'us', art: fol('sport', '#f2f2ee', 'track', null, '#d22b30'), n: 'United States: a white convertible with red stripes.', tier: 3 },
      { c: 'us', art: fol('sled', '#c62828', 'snow'), n: 'United States: snowmobile riders follow on snow trails.', tier: 3 },
      { c: 'cr', art: fol('pickup', '#e3b93a', 'asphalt'), n: 'Costa Rica: a yellow pickup.', tier: 3 },
      { c: 'cr', art: fol('pickup', '#b9bdc1', 'asphalt'), n: 'Costa Rica: a silver pickup.', tier: 3 },
      { c: 'cl', art: fol('suv', '#f2f2ee', 'asphalt', 'BR', '#2a7a3a'), n: 'Chile: a white police SUV with a green stripe.', tier: 2 },
    ],
  });

  FM_CLUE_SET({
    id: 'go-veh', name: 'Other camera vehicles', section: 'Plates & cars', icon: '⛵',
    desc: 'Boats, bikes, snowmobiles, trains, cable cars and animals that carried the camera.',
    guessQ: 'Which country\'s coverage was filmed from this?', spotQ: 'Which camera vehicle was used in {c}?',
    items: [
      { c: 'mg', art: veh('sail'), n: 'Madagascar: wooden outrigger canoes with a big cream sail.', tier: 1 },
      { c: 'ph', art: veh('bangka', '#2a5fb0'), n: 'Philippines: narrow "bangka" boats with long bamboo outriggers on both sides.', tier: 1 },
      { c: 'id', art: veh('bangka', '#2a5fb0'), n: 'Indonesia has outrigger boats too.', tier: 3 },
      { c: 'my mx gt', art: veh('canopy', '#2f6fc0'), n: 'Small boats with a blue canopy roof: Malaysia, Mexico and Guatemala.', tier: 2 },
      { c: 'th kh la', art: veh('longtail', '#2f6fc0'), n: 'Long, narrow wooden longtail boats with ribbons on the bow: Thailand, Cambodia, Laos.', tier: 2 },
      { c: 'jp no ca kr tw es hk gb', art: veh('ferry', '#d6dadd'), n: 'Big white ferries: Japan above all, plus Norway, Canada and others.', tier: 1 },
      { c: 'bd kh hk', art: veh('wood'), n: 'Wooden plank decks: Bangladesh and Cambodia river boats.', tier: 2 },
      { c: 'gl', art: veh('redhull'), n: 'Greenland: red-hulled fishing boats between the icebergs.', tier: 2 },
      { c: 'fk', art: veh('rib', '#c62828'), n: 'Falklands (and South Georgia): a red inflatable boat seen from above.', tier: 3 },
      { c: 'ie au nz', art: veh('wake', '#ececec'), n: 'A white boat seen from above with its V-shaped wake: Ireland, Australia, New Zealand.', tier: 2 },
      { c: 'ro', art: veh('wake', '#3fb0a8'), n: 'Romania (Danube Delta): a teal boat from above.', tier: 3 },
      { c: 'us br cl ar pe ec bo uy co ca sn za tz tn in pk mn bm cr pm vi as io cx cc', art: veh('skiff', '#c3c8cc'), n: 'Small aluminium or fibreglass skiffs: rivers and lakes in the Americas, plus scattered islands and lakes elsewhere.', tier: 3 },
      { c: 'bg hr dk fi fr de gr hu it mt mc nl pl pt rs sk ch tr ax', art: veh('ferry', '#2e6fb5'), n: 'European lake and sea boats: blue decks and white rails.', tier: 3 },
      { c: 'vn id ph th', art: veh('moto', '#c62828'), n: 'Motorbike coverage (Gen 4): Vietnam above all, plus Indonesia, the Philippines and Thailand.', tier: 1 },
      { c: 'bd kh in my tw gr it gl mx nz co pe', art: veh('moto', '#2e6fb5'), n: 'Older Gen 3 motorbike or scooter coverage, mostly narrow lanes.', tier: 3 },
      { c: 'ca gl mx us au ie no', art: veh('quad', '#c62828'), n: 'Quad bike (ATV) trails: Canada, Greenland, Mexico, the USA, Australia, Ireland, Norway.', tier: 2 },
      { c: 'kh id my fo gr cr pm nz bo br uy', art: veh('quad', '#2e6fb5'), n: 'A few ATV trails also exist in these countries.', tier: 3 },
      { c: 'us ca', art: veh('sled', null, '#ff7a1a'), n: 'Snowmobile with a tall orange safety flag (Gen 2): USA and Canada.', tier: 2 },
      { c: 'fr fi no se at ch ad it es cz sk si jp gl us ca au nz ar', art: veh('sled'), n: 'Snowmobile coverage of ski areas: the Alps, Scandinavia, North America and Oceania.', tier: 3 },
      { c: 'ch it in', art: veh('train', '#d22b30'), n: 'A red flatcar on rails: Swiss and Italian mountain lines, and India.', tier: 2 },
      { c: 'pt', art: veh('train', '#7a5a3a', '#2f78d0'), n: 'Portugal: a brown flatcar with blue posts at the edges.', tier: 2 },
      { c: 'kh my tw fr de ca us au ar pe', art: veh('train', '#3a3c40'), n: 'Other railway coverage: tourist lines and heritage railways.', tier: 3 },
      { c: 'ar no pk sk pl nz ca', art: veh('chair'), n: 'Chairlift coverage: Argentina above all.', tier: 3 },
      { c: 'ca jp id my mx us', art: veh('gondola', '#c62828'), n: 'Gondola cabin coverage: Canada, Japan and a few others.', tier: 3 },
      { c: 'ar cl vi', art: veh('horse', '#7a4a2a'), n: 'On horseback: Andean trails in Argentina and Chile.', tier: 2 },
      { c: 'mn ae', art: veh('camel', '#c49a62'), n: 'On a camel: Mongolia and the UAE.', tier: 3 },
      { c: 'ca us jp', art: veh('dogsled'), n: 'A dog sled on snow: Canada, the USA and Japan.', tier: 3 },
      { c: 'ro ca mx', art: veh('cart', '#4a3326'), n: 'Horse-drawn cart or wagon: Romania, Canada, Mexico.', tier: 3 },
      { c: 'mg', art: veh('cart', '#9a8a7a', 1), n: 'Madagascar: some coverage was recorded from a zebu (ox) cart.', tier: 2 },
      { c: 'za in id jp my ph tw th ae hr cz fr ie it no ro es ch ca gl mx us au nz um br', art: veh('trike', '#e8e4d8'), n: 'Odd vehicles (trikes, golf carts, small carts) in parks and on paths.', tier: 3 },
    ],
  });

  const G = {
    g3: 'al as ad ar au at bd be bm bt bo bw br bg kh ca cl cx cc co hr cw cz dk do ec ee sz fo fi fr de gh gi gr gl gu gt hk hu is in id ie il it jp jo ke kg la lv ls lt lu mg my mt mx mn me nl nz ng mk mp no pk ps pe ph pl pt pr ro ru re pm sm sn rs sg sk si za kr es lk sj se ch tw th tn tr ug ua ae gb us vi uy vn ax',
    g4: 'ar au at bd be ba br bg ca cl co cr hr cz dk ec ee fo fi fr ge de gh gr hk hu is id ie il it jp kz ke lv li lt lu my mt mx mc mn na nl nz ng no om pa py pe ph pl pt qa ro ru rw sm sn rs sg sk si za es lk se ch tw th tr ae gb us uy vn',
    g2: 'ad au be br ca cz dk fi fr gr hk hu ie im it jp je lu mo mx mc nl nz no pl pt ro ru sm sg si za kr es se ch tw gb us ax',
    g1: 'au ca fr it jp mx mc nz us',
    bad: 'at bd bg kh hr cy cz dk ec ee fi fr gr in it lv lb lt np ng pl pt ro es lk se st gb us vn',
    small: 'al ar au at be ba br ca cy cz dk fi fr ge gh gr in ie it jp xk me nl mk no pe pl pt pr rs za es se tr gb us uy',
    t3: 'af as aq ar au at bd by be bm bo br io bg kh ca cl cn cx cc co cr hr cw cz dk ec eg ee fk fo fi fr de gh gr gl gu gt hk hu is in id ie im il it jp jo ke kg la lv lb lt lu mg my ml mt mq mx mc mn np nl nz ng mp no pk ps pe ph pn pl pt pr qa ro ru re pm sm sn sg sk si za kr es sj se ch tw tz th tn tr ug ae gb us um vi uy vu ax',
    t4: 'ar au at be br bg ca cl co cr hr cz dk ee fi fr de gh gr hk hu in id ie it jp lv lt lu my mx mn nl nz ng no ph pl pt ro sg sk si kr es se ch tw th tr ae gb us vn',
    t2: 'ad au at be br bg ca cl co hr cz dk fi fr de gr hk in ie il it jp my mx nl nz no ps pe pl pt ro ru sg sk za es sj se ch tw th gb us um',
  };
  FM_CLUE_SET({
    id: 'go-gens', name: 'Camera generations', section: 'Google coverage', icon: '📷',
    desc: 'Gen 1 to Gen 4, Bad Cam, Low Cam, Small Cam and trekkers: which countries have which camera.',
    guessQ: 'Which country has coverage from this camera?', spotQ: 'Which camera type can you find in {c}?',
    items: [
      { c: G.g3, art: gen('g3'), n: 'Gen 3: decent quality, no blur in the sky, a car-shaped blur at the bottom. The most widespread camera.', tier: 1 },
      { c: G.g4, art: gen('g4'), n: 'Gen 4: sharpest and most colourful; the car blur at the bottom often looks bluish.', tier: 1 },
      { c: 'ba cr ge kz li mc na om pa py qa rw', art: gen('g4only'), n: 'Car coverage only from Gen 4 (no Gen 3): the newest countries, such as Bosnia, Costa Rica, Georgia, Kazakhstan, Namibia, Oman, Panama, Paraguay, Qatar and Rwanda.', tier: 1 },
      { c: G.g2, art: gen('g2'), n: 'Gen 2: blurry circles at both the top and the bottom of the image. Old coverage in Europe, East Asia and the Americas.', tier: 1 },
      { c: G.g1, art: gen('g1'), n: 'Gen 1: very low resolution. Only Australia, Canada, France, Italy, Japan, Mexico, Monaco, New Zealand and the USA.', tier: 2 },
      { c: G.bad, art: gen('bad'), n: 'Bad Cam: poor quality, an oversized bottom blur and a sky that blows out to white.', tier: 1 },
      { c: G.small, art: gen('small'), n: 'Small Cam: Gen 4 quality, but a bigger, rounder blur with a small bump at the front. Kosovo has nothing else.', tier: 2 },
      { c: 'jp li lk ch', art: gen('low'), n: 'Low Cam: mounted low for privacy, so the view feels low and the blur is huge and wide. Taiwan often has a wide blur too, but not this low.', tier: 1 },
      { c: G.t3, art: gen('t3'), n: 'Trekker (backpack, Gen 3): a small, roughly human-shaped blur. In some places (Afghanistan, Egypt, Mali, Tanzania...) it is the only official coverage.', tier: 2 },
      { c: G.t4, art: gen('t4'), n: 'Trekker with the Gen 4 camera: small human-shaped blur, vivid colours.', tier: 2 },
      { c: G.t2, art: gen('t2'), n: 'Trekker with the Gen 2 camera: small blurry circles at the top and bottom.', tier: 2 },
      { c: 'cz iq ru es', art: gen('t1'), n: 'Gen 1 trekker on a cart: very low resolution, a round blur with a triangle sticking out. Iraq has nothing else.', tier: 3 },
      { c: 'kh', art: gen('tbad'), n: 'Bad Cam trekker: Cambodia only. Blown-out highlights with a small blur.', tier: 3 },
    ],
  });

  const NONE = 'dz ao bj bf bi cm cv cf td km cg cd ci dj gq er et ga gm gn gw lr ly mw mr mu ma mz ne sc sl so ss sd tg zm zw am az bh bn ir kw mv mm kp sa sy tj tl tm uz ye md va ag bs bb bz cu dm sv gd ht hn jm ni kn lc vc tt gy sr ve fj ki mh fm nr pw pg ws sb to tv gg ky vg tc ai ms aw sx pf nc ck nu tk nf wf sh eh yt gp gf bl mf bq';
  const COMMON = 'ax al as ad ar au at bd be bm bt bo ba bw br bg kh ca cl cx co cr hr cw cy cz dk do ec ee sz fo fi fr ge de gh gi gr gl gu gt hk hu is in id ie im il it jp je jo kz ke xk kg la lv lb ls li lt lu mo my mt mx mc mn me na np nl nz ng mk mp no om ps pa py pe ph pl pt pr qa re ro ru rw pm sm st sn rs sg sk si za kr es lk se ch tw th tn tr ug ua ae gb us vi uy vn';
  FM_CLUE_SET({
    id: 'go-cover', name: 'Official coverage', section: 'Google coverage', icon: '🗺️', style: 'text',
    desc: 'Which countries have official Street View, and how often they turn up in games.',
    guessQ: 'Which country has this kind of Google coverage?', spotQ: 'What official Street View coverage does {c} have?',
    items: [
      { c: COMMON, v: 'Common official coverage: you see it all the time, a safe guess.', n: 'About 120 countries and territories have common official coverage.', tier: 1 },
      { c: NONE, v: 'No official coverage at all: only unofficial photospheres.', n: 'Don\'t guess these unless the map includes unofficial coverage.', tier: 1 },
      { c: 'cn cc mg pk sj', v: 'Uncommon: official coverage exists but is scarce, mostly trekker.', n: 'China, the Cocos Islands, Madagascar, Pakistan and Svalbard: only guess with a good hint.', tier: 2 },
      { c: 'af by io eg fk iq ml mq pn tz um vu aq', v: 'Rare: only a few official spots, almost never in normal maps.', n: 'Afghanistan, Belarus, BIOT, Egypt, the Falklands, Iraq, Mali, Martinique, Pitcairn, Tanzania, the US Minor Outlying Islands, Vanuatu, McMurdo (Antarctica) and South Georgia.', tier: 3 },
    ],
  });

  const Y = {
    2008: 'us', 2009: 'br ca cz fi fr jp mx nl za es gb ax', 2010: 'de it no', 2011: 'au dk ie im je mc sg se ch tw',
    2012: 'at bw hr ee gi hk il ps pl ru sm sk sj ua um', 2013: 'ad be bg cl co sz hu is in lv lt mo my mq nz pe pn pt ro si th',
    2014: 'ar bt kh gr la lu rs tr ae uy vn', 2015: 'as bd bm bo ec gl mn mk ug', 2016: 'al id kg mt me ph pr re lk tn vi',
    2017: 'gh gt jo ls ng pm sn', 2018: 'cw ke kr', 2019: 'by cn', 2020: 'cx cr do eg iq lb mg np qa', 2022: 'rw',
    2023: 'kz pa st', 2024: 'ba cy fo li na om', 2025: 'fk py', 2026: 'ge xk',
  };
  const yItems = Object.entries(Y).map(([y, c]) => ({ c, v: `Oldest dated Street View imagery: ${y}`, n: +y <= 2009 ? 'Among the very first Street View countries.' : +y >= 2022 ? 'One of the newest countries on Street View.' : '', tier: +y <= 2009 || +y >= 2022 ? 1 : 2 }));
  yItems.push({ c: 'af io cc gu ml mp pk tz vu', v: 'Oldest dated Street View imagery: none, every image is undated', n: 'All of this coverage is shown without a capture date.', tier: 3 });
  FM_CLUE_SET({
    id: 'go-years', name: 'First coverage year', section: 'Google coverage', icon: '📅', style: 'text',
    desc: 'The oldest year you can find in each country\'s official Street View.',
    guessQ: 'Which country\'s coverage starts in this year?', spotQ: 'When does {c}\'s official coverage start?',
    items: yItems,
  });
})();
