// GeoHints-based clues: bollards (guide posts, snow poles, island beacons) and kerb paint.
// Drawings are our own schematic SVGs; geohints.com photos were used only as reference.
(() => {
  const A = FM_CLUE_ART, col = A.col, svg = A.svg;
  const X = { OY: '#ffa41b', LB: '#5fb4e0', PK: '#e98aa8', BR: '#6b4a2e', DG: '#1f5c3a', TL: '#1f8a99' };
  const cc = c => X[c] || col(c);
  const B = 128;

  // ---------- guide posts ----------
  // a: { s: shape, p: post colour, b: [[y,h,colour,slant]] (fractions of the post height), f: front reflectors, k: back reflectors (omit for one view) }
  // reflectors: [kind, colour, y]
  const SH = {
    flat: { w: 26, T: 22, top: 'slant' }, box: { w: 30, T: 24, top: 'flat' }, thin: { w: 15, T: 20, top: 'slant' },
    round: { w: 26, T: 22, top: 'dome' }, rod: { w: 12, T: 16, top: 'dome' }, cyl: { w: 34, T: 54, top: 'dome' },
    sq: { w: 30, T: 32, top: 'pyr' }, conc: { w: 42, T: 72, top: 'trap' },
    pin: { w: 18, T: 44, top: 'pin' }, cig: { w: 20, T: 66, top: 'dome' }, pt: { w: 28, T: 22, top: 'point' },
    plate: { w: 16, T: 22, top: 'plate' }, metal: { w: 6, T: 16, top: 'flat' }, disc: { w: 7, T: 40, top: 'flat' },
    wood: { w: 11, T: 52, top: 'flat' }, flex: { w: 16, T: 24, top: 'dome' },
  };
  function path(s, cx, mir) {
    const g = SH[s], x0 = cx - g.w / 2, x1 = cx + g.w / 2, T = g.T, sl = mir ? -7 : 7, r = g.w / 2;
    switch (g.top) {
      case 'slant': return `M${x0},${B} L${x0},${T + Math.max(0, sl)} L${x1},${T + Math.max(0, -sl)} L${x1},${B} Z`;
      case 'dome': return `M${x0},${B} L${x0},${T + r} A${r},${r} 0 0 1 ${x1},${T + r} L${x1},${B} Z`;
      case 'point': return `M${x0},${B} L${x0},${T + 14} L${cx},${T} L${x1},${T + 14} L${x1},${B} Z`;
      case 'pyr': return `M${x0},${B} L${x0},${T + 11} L${cx},${T} L${x1},${T + 11} L${x1},${B} Z`;
      case 'trap': return `M${x0},${B} L${x0 + 6},${T} L${x1 - 6},${T} L${x1},${B} Z`;
      case 'pin': return `M${cx - 8},${B} C${cx - 15},${B - 30} ${cx - 13},${B - 52} ${cx - 6},${B - 60} C${cx - 4},${B - 66} ${cx - 8},${B - 74} ${cx - 8},${B - 78} A8,8 0 0 1 ${cx + 8},${B - 78} C${cx + 8},${B - 74} ${cx + 4},${B - 66} ${cx + 6},${B - 60} C${cx + 13},${B - 52} ${cx + 15},${B - 30} ${cx + 8},${B} Z`;
      case 'plate': return `M${x0},${T + 62} L${x0},${T} L${x1},${T} L${x1},${T + 62} Z`;
      default: return `M${x0},${B} L${x0},${T} L${x1},${T} L${x1},${B} Z`;
    }
  }
  function refl(rf, cx, g, H, T) {
    const [k, c0, yf] = rf, c = cc(c0), y = T + yf * H, w = g.w;
    const rect = (rw, rh, fill = c) => `<rect x="${cx - rw / 2}" y="${y - rh / 2}" width="${rw}" height="${rh}" rx="1" fill="${fill}" stroke="#0004" stroke-width=".6"/>`;
    const dot = (dy, rr) => `<circle cx="${cx}" cy="${y + dy}" r="${rr}" fill="${c}" stroke="#0005" stroke-width=".6"/>`;
    switch (k) {
      case 'r': return rect(w * 0.45, H * 0.13);
      case 'r2': return [-H * 0.045, H * 0.045].map(d => `<rect x="${cx - w * 0.22}" y="${y + d - H * 0.03}" width="${w * 0.44}" height="${H * 0.06}" rx="1" fill="${c}"/>`).join('');
      case 'w': return rect(w * 0.76, H * 0.13);
      case 'sq': return rect(w * 0.56, w * 0.56);
      case 'st': return rect(Math.max(3, w * 0.22), H * 0.22);
      case 'd': return dot(0, Math.max(2.4, w * 0.19));
      case 'd2': return dot(-H * 0.045, Math.max(1.8, w * 0.13)) + dot(H * 0.045, Math.max(1.8, w * 0.13));
      case 'd3': return dot(-H * 0.09, Math.max(2.2, w * 0.2)) + dot(0, Math.max(2.2, w * 0.2)) + dot(H * 0.09, Math.max(2.2, w * 0.2));
      case 'fr': return rect(w * 0.72, H * 0.2, '#1e1f22') + rect(w * 0.36, H * 0.12);
      case 'dia': { const s = w * 0.34; return `<polygon points="${cx},${y - s * 1.3} ${cx + s},${y} ${cx},${y + s * 1.3} ${cx - s},${y}" fill="${c}" stroke="#0005" stroke-width=".6"/>`; }
      case 'disc': return `<circle cx="${cx}" cy="${T - 10}" r="13" fill="${c}" stroke="#0007" stroke-width="1.2"/><circle cx="${cx - 4}" cy="${T - 14}" r="3.5" fill="#ffffff77"/>`;
      // steel posts: a plate bolted near the top, wider than the post
      case 'pl': return `<rect x="${cx - 7}" y="${T}" width="14" height="${H * 0.2}" rx="1.5" fill="${c}" stroke="#0007" stroke-width=".8"/>`;
      case 'plt': return `<rect x="${cx - 8}" y="${T}" width="16" height="${H * 0.36}" rx="1.5" fill="${c}" stroke="#0007" stroke-width=".8"/>`;
      case 'pdot': return [0, 1, 2].map(i => `<circle cx="${cx}" cy="${T + 6 + i * 10}" r="4.6" fill="${c}" stroke="#0007" stroke-width=".8"/>`).join('');
      case 'pdw': return `<rect x="${cx - 7}" y="${T}" width="14" height="${H * 0.3}" rx="1.5" fill="#f2f2ee" stroke="#0007" stroke-width=".8"/>` + [0, 1, 2].map(i => `<circle cx="${cx}" cy="${T + 6 + i * 10}" r="3.8" fill="${c}"/>`).join('');
      default: return '';
    }
  }
  function post(a, cx, rf, mir) {
    const g = SH[a.s] || SH.flat, T = g.T, H = a.s === 'plate' ? 62 : B - T, id = A.uid();
    const d = path(a.s, cx, mir), x0 = cx - g.w / 2 - 24, x1 = cx + g.w / 2 + 24;
    const bands = (a.b || []).map(([y, h, c, s = 0]) => { s *= mir ? -1 : 1; const y0 = T + y * H, y1 = T + (y + h) * H; return `<polygon points="${x0},${y0 + s} ${x1},${y0 - s} ${x1},${y1 - s} ${x0},${y1 + s}" fill="${cc(c)}"/>`; }).join('');
    let out = '';
    if (a.s === 'plate') out += `<rect x="${cx - 2}" y="${T + 60}" width="4" height="${B - T - 60}" fill="${col('STEEL')}" stroke="#0007" stroke-width=".6"/>`;
    if (a.s === 'flex') out += `<ellipse cx="${cx}" cy="${B}" rx="15" ry="4" fill="${cc(a.p)}" stroke="#0008" stroke-width="1"/>`;
    out += `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${cc(a.p)}"/><g clip-path="url(#${id})">${bands}<rect x="${cx + g.w * 0.16}" y="0" width="${g.w * 0.34}" height="150" fill="#00000016"/></g><path d="${d}" fill="none" stroke="#0009" stroke-width="1.2"/>`;
    return out + (rf || []).map(x => refl(x, cx, g, H, T)).join('');
  }
  const lab = (x, t) => `<text x="${x}" y="147" text-anchor="middle" font-size="10" fill="#8d9bae" font-family="Arial, sans-serif">${t}</text>`;
  const gnd = (rx = 80) => `<ellipse cx="100" cy="${B + 2}" rx="${rx}" ry="6" fill="#5f7d4633"/>`;
  A.add('bo-post', a => a.k ? svg(gnd() + post(a, 66, a.f) + post(a, 134, a.k, true) + lab(66, 'front') + lab(134, 'back'), 'Roadside post, front and back')
    : svg(gnd(60) + post(a, 100, a.f), 'Roadside post'));

  // ---------- snow poles ----------
  // a: { c: pole colour, st: [colour, n] stripes, sp: 1 = spiral, tip: tip colour, on: colour of the guide post it sits in, top: 'arrow'|'hook'|'disc'|'flag', dc: disc/flag colour, n: 1|3 poles }
  A.add('bo-snow', a => {
    const one = (x, y0, y1, w) => {
      const id = A.uid(), d = `M${x - w / 2},${y1} L${x - w / 2},${y0} L${x + w / 2},${y0} L${x + w / 2},${y1} Z`;
      let st = '';
      if (a.st) { const [c, n] = a.st, h = (y1 - y0) / (n * 2); for (let i = 0; i < n; i++) { const y = y0 + i * 2 * h; st += a.sp ? `<polygon points="${x - 8},${y + h + 5} ${x + 8},${y} ${x + 8},${y + h} ${x - 8},${y + 2 * h + 5}" fill="${cc(c)}"/>` : `<rect x="${x - 8}" y="${y}" width="16" height="${h}" fill="${cc(c)}"/>`; } }
      if (a.tip) st += `<rect x="${x - 8}" y="${y0}" width="16" height="${(y1 - y0) * 0.14}" fill="${cc(a.tip)}"/>`;
      return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${cc(a.c)}"/><g clip-path="url(#${id})">${st}</g><path d="${d}" fill="none" stroke="#0009" stroke-width=".8"/>`;
    };
    const main = (x, y0, y1, w) => {
      let o = '';
      if (a.on) {   // stick pushed into a guide post
        const pid = A.uid(), pd = `M${x - 10},${y1} L${x - 10},${y1 - 46} L${x + 10},${y1 - 52} L${x + 10},${y1} Z`;
        o += one(x, y0, y1 - 44, w) + `<clipPath id="${pid}"><path d="${pd}"/></clipPath><path d="${pd}" fill="${cc(a.on)}"/><g clip-path="url(#${pid})"><rect x="${x - 10}" y="${y1 - 54}" width="20" height="14" fill="#1e1f22"/></g><path d="${pd}" fill="none" stroke="#0009" stroke-width="1"/>`;
      } else o += one(x, y0, y1, w);
      if (a.top === 'arrow') o += `<path d="M${x},${y0} Q${x},${y0 - 8} ${x + 24},${y0 - 8}" fill="none" stroke="${cc(a.c)}" stroke-width="${w}"/><g transform="translate(${x + 26},${y0 - 8})"><rect x="-6" y="0" width="12" height="30" fill="#f2f2ee" stroke="#0008"/><rect x="-6" y="8" width="12" height="8" fill="${col('R')}"/><polygon points="-12,30 12,30 0,46" fill="${col('R')}" stroke="#0008"/></g>`;
      if (a.top === 'hook') o += `<path d="M${x},${y0 + 2} L${x + 14},${y0 - 5}" stroke="${cc(a.c)}" stroke-width="${w}" stroke-linecap="round"/>`;
      if (a.top === 'disc') o += `<circle cx="${x}" cy="${y0 - 7}" r="9" fill="${cc(a.dc || 'O')}" stroke="#0008"/>`;
      if (a.top === 'flag') o += `<rect x="${x - w / 2 - 2}" y="${y0}" width="${w + 4}" height="18" fill="${cc(a.dc || 'W')}" stroke="#0008" stroke-width=".8"/>`;
      return o;
    };
    let s = gnd(70);
    if (a.n === 3) s += main(152, 52, 116, 4) + main(122, 36, 122, 5);
    s += main(a.top === 'arrow' ? 70 : 82, a.top === 'arrow' ? 26 : 12, 132, 7);
    return svg(s, 'Snow pole');
  });

  // ---------- traffic islands, street furniture, barriers ----------
  // a: { k: kind, c: body colour, c2: panel/stripe colour, sym: board symbol }
  const sign = (x, y, rr) => `<circle cx="${x}" cy="${y}" r="${rr}" fill="${col('B')}" stroke="#fff" stroke-width="2"/><path d="M${x + rr * 0.42},${y - rr * 0.42} L${x - rr * 0.36},${y + rr * 0.36} M${x - rr * 0.36},${y + rr * 0.36} L${x - rr * 0.36},${y - rr * 0.06} M${x - rr * 0.36},${y + rr * 0.36} L${x + rr * 0.06},${y + rr * 0.36}" stroke="#fff" stroke-width="${rr * 0.26}" stroke-linecap="round" fill="none"/>`;
  A.add('bo-isle', a => {
    const C = cc(a.c || 'Y'), C2 = cc(a.c2 || 'Y'); let s = gnd(70);
    switch (a.k) {
      case 'paddle': s += `<path d="M70,26 Q70,14 82,14 L118,14 Q130,14 130,26 L130,100 L100,122 L70,100 Z" fill="${C}" stroke="#222" stroke-width="3"/><rect x="93" y="118" width="14" height="14" fill="#222"/>` + sign(100, 44, 21); break;
      case 'narrow': s += `<path d="M84,22 Q84,12 94,12 L106,12 Q116,12 116,22 L116,112 L100,124 L84,112 Z" fill="${C}" stroke="#222" stroke-width="2.5"/><rect x="96" y="120" width="8" height="12" fill="#444"/>` + sign(100, 30, 13); break;
      case 'pill': s += `<rect x="72" y="14" width="56" height="110" rx="26" fill="${C}" stroke="#555" stroke-width="2"/><rect x="80" y="70" width="40" height="46" rx="10" fill="${C2}"/><rect x="84" y="122" width="32" height="10" fill="#444"/>` + sign(100, 42, 20); break;
      case 'box': s += `<path d="M70,30 L76,18 L124,18 L130,30 L134,126 L66,126 Z" fill="${C}" stroke="#555" stroke-width="2"/><rect x="80" y="70" width="40" height="48" fill="${C2}"/><rect x="62" y="124" width="76" height="8" fill="#bbb" stroke="#777"/>` + sign(100, 44, 18); break;
      case 'lolly': s += `<path d="M84,132 L88,104 L112,104 L116,132 Z" fill="${C2}" stroke="#555" stroke-width="1.5"/><path d="M90,104 Q90,84 82,72 L118,72 Q110,84 110,104 Z" fill="${C}" stroke="#555" stroke-width="1.5"/><circle cx="100" cy="46" r="30" fill="${C}" stroke="#555" stroke-width="1.5"/>` + sign(100, 46, 23); break;
      case 'orange': s += `<rect x="78" y="58" width="44" height="66" fill="${C}" stroke="#333" stroke-width="2"/><rect x="72" y="122" width="56" height="10" fill="#222"/><rect x="74" y="12" width="52" height="46" rx="3" fill="#f2f2ee" stroke="#333" stroke-width="2"/>` + sign(100, 35, 18); break;
      case 'arrowbox': s += `<rect x="70" y="14" width="60" height="112" rx="22" fill="${C}" stroke="#666" stroke-width="2"/><rect x="82" y="34" width="36" height="36" fill="#f2f2ee" stroke="#222" stroke-width="2"/><path d="M110,42 L90,62 M90,62 L90,50 M90,62 L102,62" stroke="#222" stroke-width="5" stroke-linecap="round" fill="none"/><rect x="64" y="124" width="72" height="8" fill="#bbb"/>`; break;
      case 'board': {
        const id = A.uid();
        s += `<rect x="97" y="60" width="6" height="74" fill="${col('STEEL')}"/><clipPath id="${id}"><rect x="74" y="12" width="52" height="60"/></clipPath><rect x="74" y="12" width="52" height="60" fill="${C}"/>`;
        if (a.sym === 'chev') s += `<path d="M88,22 L110,42 L88,62" fill="none" stroke="${C2}" stroke-width="11"/>`;
        if (a.sym === 'stripes') s += `<g clip-path="url(#${id})">${[-40, -16, 8, 32, 56].map(o => `<polygon points="${74 + o},72 ${86 + o},72 ${146 + o},12 ${134 + o},12" fill="${C2}"/>`).join('')}</g>`;
        if (a.sym === 'ped') s += `<polygon points="100,18 122,40 100,62 78,40" fill="none" stroke="#222" stroke-width="2.5"/><circle cx="100" cy="28" r="3.5" fill="#222"/><path d="M100,32 L100,45 M100,45 L94,55 M100,45 L106,55 M92,38 L108,38" stroke="#222" stroke-width="3"/>`;
        s += `<rect x="74" y="12" width="52" height="60" fill="none" stroke="#222" stroke-width="2"/>`;
        break;
      }
      case 'dia': s += `<rect x="97" y="40" width="6" height="94" fill="${col('STEEL')}"/><polygon points="100,10 128,38 100,66 72,38" fill="${C}" stroke="#222" stroke-width="2"/>` + [[0, -12], [-12, 0], [0, 0], [12, 0], [0, 12]].map(([dx, dy]) => `<circle cx="${100 + dx}" cy="${38 + dy}" r="3.5" fill="${C2}"/>`).join(''); break;
      case 'block': s += `<path d="M52,128 L56,82 Q60,72 72,72 L128,72 Q140,72 144,82 L148,128 Z" fill="${C}" stroke="#555" stroke-width="2"/>` + (a.c2 ? `<rect x="55" y="86" width="90" height="9" fill="${C2}"/><rect x="54" y="108" width="92" height="9" fill="${C2}"/>` : `<path d="M60,90 Q100,84 140,90" stroke="#0002" stroke-width="5" fill="none"/>`); break;
      case 'fence': s += [40, 100, 160].map(x => `<rect x="${x - 5}" y="40" width="10" height="92" fill="${C}" stroke="#333"/>`).join('') + [52, 72, 92].map(y => `<rect x="20" y="${y}" width="160" height="4" fill="${C2}" stroke="#0005" stroke-width=".5"/>`).join(''); break;
      case 'rock': s += `<path d="M58,130 Q52,96 76,84 Q92,62 118,72 Q146,80 144,130 Z" fill="${C}" stroke="#666" stroke-width="2"/>`; break;
      case 'cairn': for (let row = 0; row < 6; row++) for (let i = 0; i <= 5 - row; i++) s += `<ellipse cx="${100 - (5 - row) * 8 + i * 16}" cy="${124 - row * 15}" rx="9" ry="7" fill="${C}" stroke="#8a6d00" stroke-width="1"/>`; break;
      case 'tree': s += `<path d="M86,132 L90,10 L110,10 L114,132 Z" fill="${col('WOOD')}" stroke="#3e2a18"/><path d="M86,132 L87,96 L113,96 L114,132 Z" fill="${C}"/>`; break;
      case 'orn': s += `<path d="M90,130 L92,40 L108,40 L110,130 Z" fill="${C}" stroke="#000" stroke-width="1"/><circle cx="100" cy="32" r="9" fill="${C}" stroke="#000"/><rect x="84" y="124" width="32" height="8" fill="${C}"/>` + (a.c2 ? `<rect x="91" y="50" width="18" height="7" fill="${C2}"/>` : ''); break;
      default: return '';
    }
    return svg(s, 'Traffic island or street bollard');
  });

  // ---------- kerb paint ----------
  // a: { c1, c2: alternating colours (null = solid), seg: segment length, k: 'chev'|'hatch'|'stone' }
  A.add('bo-kerb', a => {
    const top = '0,84 200,64 200,58 0,77', face = '0,84 200,64 200,84 0,108';
    const c1 = cc(a.c1 || 'CON'), c2 = a.c2 ? cc(a.c2) : null, seg = a.seg || 30;
    let s = `<polygon points="0,26 200,10 200,60 0,78" fill="#cfcabd"/><polygon points="0,108 200,84 200,150 0,150" fill="#6e7176"/>`;
    let f = `<polygon points="${face}" fill="${c1}"/>`, t = `<polygon points="${top}" fill="${c1}"/>`;
    if (a.k === 'stone') { f = `<polygon points="${face}" fill="#9c9a94"/>` + [20, 60, 100, 140, 180].map(x => `<path d="M${x},${84 - x * 0.1} L${x},${108 - x * 0.12}" stroke="#4448" stroke-width="2"/>`).join(''); t = `<polygon points="${top}" fill="#b5b2aa"/>`; }
    else if (a.k === 'chev') f += Array.from({ length: 10 }, (_, i) => { const x = 10 + i * 20, y = 96 - x * 0.11; return `<path d="M${x + 8},${y - 9} L${x},${y} L${x + 8},${y + 9}" stroke="${c2}" stroke-width="5" fill="none"/>`; }).join('');
    else if (a.k === 'hatch') f += Array.from({ length: 14 }, (_, i) => { const x = i * 15; return `<polygon points="${x},${84 - x * 0.1} ${x + 7},${84 - (x + 7) * 0.1} ${x + 13},${108 - (x + 13) * 0.12} ${x + 6},${108 - (x + 6) * 0.12}" fill="${c2}"/>`; }).join('');
    else if (c2) for (let x = seg; x < 200; x += seg * 2) {
      const x2 = Math.min(200, x + seg);
      f += `<polygon points="${x},${84 - x * 0.1} ${x2},${84 - x2 * 0.1} ${x2},${108 - x2 * 0.12} ${x},${108 - x * 0.12}" fill="${c2}"/>`;
      t += `<polygon points="${x},${84 - x * 0.1} ${x2},${84 - x2 * 0.1} ${x2},${77 - x2 * 0.095} ${x},${77 - x * 0.095}" fill="${c2}"/>`;
    }
    s += t + f + `<polygon points="${face}" fill="#0000001c"/><path d="M0,84 L200,64" stroke="#0005" stroke-width="1"/><path d="M0,108 L200,84" stroke="#0006" stroke-width="1"/>`;
    return svg(s, 'Painted kerb');
  });

  // ---------- data helpers (fixed key order so identical looks share one key) ----------
  const P = (c, tier, s, p, b, f, k, n) => ({ c, art: k === undefined ? { t: 'bo-post', s, p, b, f } : { t: 'bo-post', s, p, b, f, k }, n, tier });
  const S = (c, tier, o, n) => ({ c, art: { t: 'bo-snow', c: o.c, st: o.st || null, sp: o.sp || 0, tip: o.tip || null, on: o.on || null, top: o.top || null, dc: o.dc || null, n: o.n || 1 }, n, tier });
  const I = (c, tier, o, n) => ({ c, art: { t: 'bo-isle', k: o.k, c: o.c || null, c2: o.c2 || null, sym: o.sym || null }, n, tier });
  const U = (c, tier, s, p, b, f, n) => ({ c, art: { t: 'bo-post', s, p, b, f }, n, tier });
  const K = (c, tier, c1, c2, seg, k, n) => ({ c, art: { t: 'bo-kerb', c1, c2: c2 || null, seg: seg || 30, k: k || null }, n, tier });
  const top = (h, c = 'K', s = 0) => [0, h, c, s];
  const bd = (y, h, c = 'K', s = 0) => [y, h, c, s];
  const rings = (c, n, from = 0, to = 1) => { const h = (to - from) / (n * 2); return Array.from({ length: n }, (_, i) => [+(from + i * 2 * h).toFixed(3), +h.toFixed(3), c, 0]); };
  const diag = (c, n, s = 10, h0) => { const h = h0 || 1 / (n * 2); return Array.from({ length: n + 1 }, (_, i) => [+(i / n - 0.05).toFixed(3), +h.toFixed(3), c, s]); };
  const r = (k, c, y = 0.12) => [k, c, y];

  // ---------- Bollards (roadside guide posts) ----------
  FM_CLUE_SET({
    id: 'bollards', name: 'Bollards', section: 'Poles & bollards', icon: '▮',
    desc: 'Roadside guide posts, front and back. The back is often what gives the country away.',
    guessQ: 'Which country uses this bollard?', spotQ: 'Which bollard would you see in {c}?',
    items: [
      // --- Europe
      P('de lu', 1, 'flat', 'W', [bd(0.1, 0.2, 'K', 5)], [r('r', 'W', 0.2)], [r('d2', 'W', 0.2)], 'Germany and Luxembourg: a slanted black band with a white bar on the front and two white dots on the back.'),
      P('de', 2, 'flat', 'W', [bd(0.1, 0.2, 'K', 5)], [r('r', 'O', 0.2)], [r('d2', 'O', 0.2)], 'Germany: some states use orange reflectors (a bar in front, two dots behind).'),
      P('de li', 2, 'flat', 'W', [bd(0.1, 0.2, 'K', 5)], [r('r', 'W', 0.2)], [r('d2', 'B', 0.2)], 'Germany and Liechtenstein: blue reflectors, which keep wild animals off the road.'),
      P('ch li', 1, 'round', 'W', [bd(0.07, 0.2)], [r('r', 'W', 0.17)], [r('d2', 'W', 0.17)], 'Switzerland and Liechtenstein: German-style reflectors, but a round-topped post with a level black band.'),
      P('at si', 1, 'flat', 'W', [top(0.1)], [r('st', 'DR', 0.25)], [r('st', 'GR', 0.25)], 'Austria and Slovenia: a black cap on top and a tall dark-red strip below it. Austria\'s often have a little knob on top.'),
      P('it al sm me mt rs xk ru cy cx', 1, 'flat', 'W', [top(0.28)], [r('r', 'R', 0.12)], [r('r', 'W', 0.12)], 'The Italian type: black top with a red rectangle in front and a white one behind. Also Albania, San Marino, Montenegro, Malta, Serbia, Kosovo and Russia.'),
      P('it', 2, 'flat', 'W', [top(0.28)], [r('r', 'R', 0.12)], [r('r', 'B', 0.12)], 'Italy: a blue reflector on the back is an Italian speciality.'),
      P('ad pt sm it al xk kz', 1, 'flat', 'W', [top(0.28)], [r('r', 'O', 0.12)], [r('r', 'W', 0.12)], 'Black top with an orange reflector: standard in Andorra and Portugal; sometimes in Italy, San Marino and the Balkans.'),
      P('pt il sn', 2, 'flat', 'W', [top(0.28)], [r('r', 'W', 0.12)], [r('r', 'W', 0.12)], 'Black top with white reflectors on both sides: Portugal, also Israel and Senegal.'),
      P('hr ba', 1, 'flat', 'W', [bd(0.07, 0.26)], [r('r', 'R', 0.2)], [r('r', 'W', 0.2)], 'Croatia and Bosnia: a white tip above a level black patch holding a red reflector.'),
      P('hr', 2, 'flat', 'W', [bd(0.07, 0.26)], [r('r', 'R', 0.2)], [r('r', 'B', 0.2)], 'Croatia: some posts have a blue reflector on the back.'),
      P('hu mk ru rs kz', 1, 'flat', 'W', [bd(0.06, 0.26, 'K', 6)], [r('r', 'R', 0.19)], [r('r', 'W', 0.19)], 'A steeply slanted black band with a red reflector: Hungary, North Macedonia, Russia, Serbia, Kazakhstan.'),
      P('hu', 2, 'flat', 'W', [bd(0.06, 0.26, 'K', 6)], [r('r', 'B', 0.19)], [r('r', 'B', 0.19)], 'Hungary: blue reflectors appear on some roads.'),
      P('cz sk', 1, 'flat', 'W', [bd(0.04, 0.3)], [r('r2', 'O', 0.19)], [r('r', 'W', 0.19)], 'Czechia and Slovakia: two orange bars stacked in a black band. The two countries share the design.'),
      P('cz sk', 2, 'flat', 'B', [bd(0.05, 0.24)], [r('r', 'B', 0.17)], [r('r', 'B', 0.17)], 'Czechia and Slovakia: all-blue posts mark certain sections of road.'),
      P('sk cz', 2, 'flat', 'R', [bd(0.05, 0.24)], [r('r', 'R', 0.17)], [r('r', 'W', 0.17)], 'Slovakia and Czechia: red posts with a black band.'),
      P('lt', 1, 'flat', 'W', [bd(0.05, 0.24)], [r('r', 'O', 0.17)], [r('fr', 'W', 0.17)], 'Lithuania: one orange reflector in the black band; a white one behind.'),
      P('es ar cl co', 2, 'flat', 'W', [bd(0.09, 0.22, 'K', 5)], [r('r', 'OY', 0.2)], [r('d2', 'W', 0.2)], 'Spain (and Argentina, Chile, Colombia): yellow-orange bar in a slanted black band, two white dots behind.'),
      P('se', 1, 'flat', 'W', [bd(0.22, 0.17)], [r('r', 'W', 0.3)], [r('r', 'W', 0.3)], 'Sweden: the black band sits well below the top of the post.'),
      P('fi no ax', 1, 'thin', 'W', [bd(0.07, 0.22, 'K', 6)], [r('r', 'W', 0.18)], [r('r', 'W', 0.18)], 'Finland, Norway and Åland: thin, often curved posts with a slanted black band and white reflector.'),
      P('ee', 1, 'round', 'W', [bd(0.02, 0.24, 'K', 6)], [r('r', 'W', 0.14)], [r('d2', 'W', 0.14)], 'Estonia: a round baton-like post with a slanted black top.'),
      P('lv', 2, 'thin', 'W', [bd(0.05, 0.2, 'K', 4)], [r('r', 'Y', 0.15)], [r('r', 'W', 0.15)], 'Latvia: thin post with a black band; the reflector colour varies.'),
      P('lv lt', 3, 'conc', 'W', rings('K', 3, 0.1, 1), [], [], 'Latvia and Lithuania: old concrete posts shaped like little lighthouses, banded black and white.'),
      P('gb im au', 1, 'flat', 'W', [top(0.2), bd(0.86, 0.2)], [r('r', 'R', 0.1)], [r('r', 'W', 0.1)], 'UK and Isle of Man: black top and black foot with a red reflector. Rare on UK roads; also a few in Australia.'),
      P('gb', 3, 'flat', 'W', [bd(0.8, 0.25, 'B')], [r('st', 'R', 0.2)], [], 'UK: white post with a blue foot.'),
      P('fr', 2, 'flat', 'W', [bd(0.08, 0.22)], [r('sq', 'W', 0.19)], [r('sq', 'R', 0.19)], 'France: a white square reflector in a black band, seen on some routes.'),
      P('ge kz ru lt qa', 2, 'flat', 'W', [], [r('fr', 'R', 0.14)], [r('fr', 'W', 0.14)], 'A red reflector inside a black frame on a plain white post: Georgia, Kazakhstan, Russia, Lithuania, Qatar.'),
      P('ua', 2, 'flat', 'W', [], [r('w', 'R', 0.15)], [r('fr', 'W', 0.15)], 'Ukraine: a very wide red reflector on a plain white post.'),
      P('dk', 1, 'flat', 'W', [bd(0.02, 0.1, 'R', 6)], [r('r', 'Y', 0.24)], [], 'Denmark: a slanted red stripe at the top and a yellow reflector below it.'),
      P('pl', 1, 'flat', 'W', [top(0.17, 'R')], [], [], 'Poland: a red top on a white post (often with a kilometre number).'),
      P('pl', 2, 'flat', 'W', [bd(0.12, 0.12, 'R')], [], [], 'Poland: a red band a little below the top.'),
      P('is', 1, 'flat', 'Y', [], [r('r', 'W', 0.08)], [r('r', 'W', 0.08)], 'Iceland: bright yellow posts on nearly every rural road.'),
      P('fo', 1, 'wood', 'Y', [top(0.3, 'R')], [], [], 'Faroe Islands: small yellow wooden stakes with red tops.'),
      P('be dk', 1, 'flat', 'W', [], [r('r', 'OY', 0.1)], [], 'Belgium: a plain white post with an orange-yellow reflector and nothing on the back.'),
      P('nl tr au my om cx uy ro lb hu', 1, 'flat', 'W', [], [r('st', 'R', 0.18)], [], 'A narrow red strip on a plain white post, nothing behind: the Netherlands, Turkey, Australia and others.'),
      P('gr cy tr ge', 1, 'flat', 'W', [], [r('r', 'R', 0.12)], [], 'A red rectangle on a plain white post: Greece and Cyprus (Turkey and Georgia too).'),
      P('nl', 2, 'flat', 'K', [], [r('st', 'R', 0.18)], [r('st', 'W', 0.18)], 'Netherlands: dark grey or black posts with a red strip in front and white behind.'),
      P('fr ru', 1, 'pt', 'W', [bd(0.14, 0.12, 'R')], [], [], 'France: a fat round post with a pointed cap and a red band right round it (also seen in Russia).'),
      P('fr', 1, 'pt', 'W', [bd(0.14, 0.12, 'GR')], [], [], 'France: the same pointed post with a grey reflective band.'),
      P('fr', 3, 'round', 'GR', [top(0.3, 'R')], [], [], 'France: a fat grey post with a red cap.'),
      P('mc ec si', 1, 'rod', 'W', [bd(0.1, 0.05, 'R'), bd(0.22, 0.05, 'R')], [], [], 'Thin white post with two thin red rings: Monaco and Ecuador (Ecuador has them everywhere).'),
      P('nl tn sn lb ke ug rw gb bo', 2, 'round', 'W', [bd(0.12, 0.1, 'R')], [], [], 'A round white post with one red band near the top: Netherlands, Tunisia, Senegal, Lebanon, Kenya, Bolivia and others.'),
      // --- Asia
      P('jp', 1, 'disc', 'W', [], [r('disc', 'O', 0)], [r('disc', 'O', 0)], 'Japan: a thin pole with a round orange reflector on top.'),
      P('kr', 1, 'flat', 'W', [bd(0.06, 0.06, 'K', 6), bd(0.18, 0.06, 'K', 6)], [r('dia', 'W', 0.15)], [r('dia', 'Y', 0.15)], 'South Korea: diagonal black stripes and a diamond reflector, white in front and yellow behind.'),
      P('kr', 3, 'rod', 'W', [bd(0.05, 0.05, 'Y'), bd(0.14, 0.05, 'Y')], [], [], 'South Korea: thin white post with yellow bands.'),
      P('tw', 2, 'thin', 'K', diag('Y', 6, 6), [r('d3', 'Y', 0.18)], [r('d3', 'R', 0.18)], 'Taiwan: black-and-yellow striped post with a column of round reflectors, yellow in front and red behind.'),
      P('vn pl', 1, 'sq', 'W', [top(0.14, 'R')], [], [], 'Vietnam: square concrete post with a red pyramid cap (Poland has a few similar ones).'),
      P('kh', 1, 'sq', 'W', [top(0.14, 'R')], [r('r', 'Y', 0.25)], [r('r', 'Y', 0.25)], 'Cambodia: concrete post with a red cap and a yellow reflector.'),
      P('kh kg', 2, 'sq', 'W', rings('R', 3, 0.05, 1), [], [], 'Cambodia and Kyrgyzstan: square concrete post banded red and white.'),
      P('kh', 2, 'flat', 'W', [bd(0.02, 0.2, 'R', 6)], [r('st', 'Y', 0.12)], [], 'Cambodia: a white post with a slanted red top and a yellow strip.'),
      P('th la id kh', 2, 'round', 'W', [bd(0.2, 0.14), bd(0.5, 0.14), bd(0.84, 0.2)], [], [], 'Thailand, Laos, Indonesia, Cambodia: a chunky concrete post in black and white sections.'),
      P('my in je bg', 1, 'rod', 'W', rings('K', 6, 0.1, 1), [r('st', 'R', 0.06)], [], 'Malaysia (also India, Jersey, Bulgaria): a thin zebra-striped post with a red reflector at the top.'),
      P('gh ke in id ph sg my br', 2, 'round', 'Y', rings('K', 3, 0.12, 0.95), [], [], 'Yellow posts with black bands: Ghana, Kenya, India, Indonesia, the Philippines, Singapore, Malaysia, Brazil.'),
      P('bd gh si ie gl au kh', 2, 'round', 'W', rings('R', 4, 0, 1), [], [], 'A round post banded red and white all the way down: Bangladesh above all, also Ghana and others.'),
      P('bd', 3, 'round', 'R', rings('FY', 3, 0.15, 1), [], [], 'Bangladesh: red and fluorescent-green bands.'),
      P('qa', 1, 'rod', 'W', [top(0.25, 'R')], [], [], 'Qatar: a thin white metal pole with a red top.'),
      P('ae', 3, 'rod', 'W', rings('R', 3, 0, 1), [], [], 'UAE: thin metal post striped red and white.'),
      P('om', 3, 'round', 'R', [bd(0.9, 0.2, 'W')], [], [], 'Oman: a red metal post on a white foot.'),
      P('kg la th sn', 2, 'flat', 'W', [bd(0.1, 0.07, 'K', 8)], [], [], 'A single diagonal black stripe on a white post: Kyrgyzstan (also Laos, Thailand, Senegal).'),
      P('th', 3, 'flat', 'W', [], [r('d2', 'Y', 0.12)], [], 'Thailand: white post with two round yellow reflectors.'),
      P('th', 3, 'thin', 'K', diag('W', 4, 7), [], [], 'Thailand: black post with white diagonal stripes.'),
      P('th', 3, 'round', 'W', [bd(0.2, 0.14, 'B'), bd(0.5, 0.14, 'B'), bd(0.84, 0.2, 'B')], [], [], 'Thailand: a blue and white banded concrete post.'),
      P('id', 3, 'sq', 'W', [top(0.3, 'Y'), bd(0.66, 0.4)], [], [], 'Indonesia: square post with a yellow top and black base.'),
      P('id ec', 3, 'flat', 'W', [bd(0.45, 0.6)], [], [], 'White top half and black bottom half: Indonesia and Ecuador.'),
      P('in id', 3, 'round', 'Y', [bd(0.2, 0.12, 'R'), bd(0.7, 0.35)], [], [], 'India and Indonesia: yellow post with a red band and a black foot.'),
      P('in', 3, 'rod', 'W', [bd(0.08, 0.1, 'R'), bd(0.24, 0.1, 'Y'), bd(0.56, 0.1), bd(0.85, 0.2)], [], [], 'India: thin post with red, yellow and black bands.'),
      P('lk', 2, 'conc', 'W', [bd(0.72, 0.3)], [], [], 'Sri Lanka: a short, tapered concrete block with a black base.'),
      P('np', 2, 'sq', 'CON', [bd(0.2, 0.14), bd(0.55, 0.14)], [], [], 'Nepal: grey concrete post with black bands.'),
      P('mn', 2, 'pin', 'W', [bd(0.22, 0.06, 'R'), bd(0.33, 0.06, 'R')], [], [], 'Mongolia: a bowling-pin shaped post with two red stripes.'),
      P('bt bo', 3, 'round', 'W', [bd(0.4, 0.12, 'OY')], [], [], 'A round white post with a yellow band: Bhutan, also Bolivia.'),
      P('bt', 3, 'rod', 'K', rings('R', 3, 0, 0.5), [], [], 'Bhutan: a thin black post with red and white bands on top.'),
      P('cc', 3, 'sq', 'TL', [], [r('r', 'R', 0.1)], [], 'Cocos (Keeling) Islands: teal square post with a red reflector.'),
      P('jo', 3, 'flat', 'W', [], [r('st', 'Y', 0.18)], [r('st', 'R', 0.18)], 'Jordan: yellow strip in front, red strip behind.'),
      P('il', 3, 'flat', 'GR', [], [], [], 'Israel: plain grey plastic posts.'),
      // --- Africa
      P('bw na rw za', 2, 'plate', 'W', diag('R', 4, 9), [], [], 'Southern and East Africa: a narrow plate with red and white diagonal stripes on a thin metal leg.'),
      P('za', 2, 'box', 'W', [], [r('r', 'Y', 0.15)], [r('sq', 'R', 0.15)], 'South Africa: a wide white post, small yellow reflector in front and red square on the back.'),
      P('gh ke ng', 3, 'round', 'W', [bd(0.2, 0.12), bd(0.38, 0.12, 'R')], [], [], 'Ghana, Kenya, Nigeria: a white post with black and red bands.'),
      P('ke', 3, 'round', 'Y', [bd(0.35, 0.2)], [], [], 'Kenya: yellow post with one broad black band.'),
      P('ke', 3, 'round', 'K', [bd(0.35, 0.3, 'W')], [], [], 'Kenya: black post with a white middle.'),
      P('ke ph', 3, 'round', 'Y', [], [], [], 'Plain yellow round posts: Kenya and the Philippines.'),
      P('sn', 3, 'round', 'G', [bd(0.33, 0.34, 'Y'), bd(0.67, 0.4, 'R')], [], [], 'Senegal: posts painted in the green, yellow and red of the flag.'),
      P('tn', 3, 'round', 'W', [], [r('d', 'B', 0.12)], [], 'Tunisia: white post with a round blue reflector.'),
      P('na', 3, 'box', 'W', [top(0.06, 'R')], [r('r', 'Y', 0.15)], [], 'Namibia: white post with a red tip and yellow reflector.'),
      P('bw', 3, 'sq', 'W', [], [r('sq', 'R', 0.15)], [], 'Botswana: square concrete post with a small red square.'),
      // --- Latin America
      P('mx gt', 2, 'cig', 'W', [bd(0.72, 0.3)], [], [], 'Mexico (also Guatemala): a short white cylinder with a black base, like a cigarette.'),
      P('mx', 3, 'cig', 'W', [bd(0.1, 0.08, 'R'), bd(0.72, 0.3)], [], [], 'Mexico: the cigarette post with a red ring.'),
      P('mx', 3, 'cig', 'W', [bd(0.1, 0.08, 'B'), bd(0.72, 0.3)], [], [], 'Mexico: the cigarette post with a blue ring.'),
      P('gt', 3, 'round', 'W', [bd(0.2, 0.08), bd(0.45, 0.08)], [], [], 'Guatemala: white post with two black rings.'),
      P('pe', 2, 'flat', 'W', [top(0.15, 'Y')], [], [], 'Peru: white post with a yellow top.'),
      P('pe', 2, 'flat', 'W', [top(0.12, 'Y'), bd(0.12, 0.06)], [], [], 'Peru: yellow top above a black ring.'),
      P('pe', 3, 'sq', 'W', [top(0.24, 'Y')], [r('sq', 'W', 0.15)], [r('sq', 'R', 0.15)], 'Peru: yellow-framed top, white square in front, red behind.'),
      P('br', 3, 'flat', 'W', [top(0.22)], [r('r', 'O', 0.1)], [r('r', 'R', 0.1)], 'Brazil: black top, orange or white in front, red behind.'),
      P('br', 3, 'thin', 'W', diag('K', 3, 7, 0.08), [], [], 'Brazil: white post with thin black diagonal stripes (also yellow and black).'),
      P('cl ar es de gh', 3, 'round', 'W', diag('R', 5, 8), [], [], 'Barber-pole red and white stripes: Chile, Argentina, Spain, German traffic islands.'),
      P('ar', 3, 'flat', 'W', [bd(0.08, 0.08, 'LB')], [], [], 'Argentina: white post with a light-blue band.'),
      P('uy', 3, 'flat', 'W', [], [], [r('st', 'Y', 0.18)], 'Uruguay: plain white front with a yellow strip behind.'),
      // --- Oceania
      P('au', 3, 'flat', 'W', [], [r('st', 'R', 0.18)], [r('st', 'Y', 0.18)], 'Australia (Victoria): red in front, yellow behind.'),
      P('au', 3, 'flat', 'W', [bd(0.02, 0.1, 'R', 6)], [], [], 'Australia: some posts have a slanted red top.'),
      P('au', 3, 'flat', 'K', [], [r('d', 'R', 0.08)], [r('d', 'W', 0.08)], 'Australia: black posts with a round red reflector.'),
      P('au', 3, 'flat', 'W', [bd(0.58, 0.5, 'DG')], [r('r', 'R', 0.12)], [], 'Australia: a white top on a dark green post.'),
      P('au', 3, 'flat', 'B', [], [r('st', 'W', 0.18)], [], 'Australia: blue posts.'),
      P('au', 3, 'flat', 'PK', [], [], [], 'Australia: the odd pink post.'),
      P('nz', 1, 'flat', 'W', [top(0.3, 'R', 5)], [r('st', 'Y', 0.36)], [], 'New Zealand: a red band over the top of the post.'),
      P('nz', 3, 'flat', 'W', [top(0.14, 'R')], [r('r', 'Y', 0.2)], [], 'New Zealand: red tip and yellow reflector.'),
      P('nz', 3, 'flat', 'W', [bd(0.08, 0.08, 'G')], [], [], 'New Zealand: white post with a green band.'),
      // --- North America: steel posts with a reflector plate
      P('us ca', 2, 'metal', 'GR', [], [r('pl', 'W', 0)], [], 'USA and Canada: a thin steel post with a white reflector plate.'),
      P('us ca', 2, 'metal', 'GR', [], [r('pl', 'Y', 0)], [], 'USA and Canada: a steel post with a yellow plate (left edge of divided roads).'),
      P('us', 2, 'metal', 'K', [], [r('pl', 'Y', 0)], [], 'USA: black steel post with a yellow plate.'),
      P('us', 2, 'metal', 'K', [], [r('pl', 'W', 0)], [], 'USA: black steel post with a white plate (Wyoming, Utah, Nebraska).'),
      P('us ca', 2, 'metal', 'GR', [], [r('pl', 'W', 0)], [r('pl', 'R', 0)], 'USA and Canada: white in front, red on the back to warn wrong-way drivers.'),
      P('us', 2, 'metal', 'G', [], [r('pl', 'W', 0)], [], 'USA: green steel post (New England, Michigan, Colorado).'),
      P('us ca', 2, 'metal', 'GR', [], [r('pl', 'G', 0)], [], 'USA and Canada: green reflectors.'),
      P('us', 2, 'metal', 'GR', [], [r('pl', 'B', 0)], [], 'USA: blue reflectors (Nevada, Utah, Colorado, New Mexico, Nebraska).'),
      P('us', 2, 'metal', 'GR', [], [r('pdot', 'Y', 0)], [], 'USA: three round yellow reflectors in a column.'),
      P('us', 2, 'metal', 'GR', [], [r('pdw', 'O', 0)], [], 'USA: orange dots on a white plate (California and others).'),
      P('us', 2, 'metal', 'K', [], [r('plt', 'Y', 0)], [], 'USA: a tall yellow plate on a dark post.'),
      P('us', 2, 'thin', 'Y', [], [r('st', 'W', 0.1)], [], 'USA: flat yellow fibreglass posts (Indiana, Wisconsin, Pennsylvania, New York).'),
      P('us', 2, 'flex', 'W', [], [r('st', 'Y', 0.12)], [], 'USA: white flexible posts with a yellow reflector.'),
      P('us', 2, 'rod', 'O', [], [r('st', 'W', 0.08)], [], 'USA: orange posts (Nevada, Utah, California).'),
      P('us', 2, 'metal', 'BR', [], [r('pl', 'W', 0)], [], 'USA: brown posts with white plates (Washington).'),
      P('ca', 2, 'rod', 'W', [top(0.16, 'R')], [], [], 'Canada: white post with a red top.'),
      P('ca', 2, 'rod', 'W', [top(0.16, 'G')], [], [], 'Canada (Alberta): white post with a green top.'),
      P('ca', 2, 'rod', 'W', [top(0.16)], [r('st', 'W', 0.07)], [], 'Canada: white post with a black top.'),
      P('ca', 2, 'rod', 'W', [bd(0.05, 0.08, 'B')], [], [], 'Canada (Alberta): white post with a blue band.'),
      P('ca', 2, 'rod', 'Y', [top(0.16, 'R')], [], [], 'Canada: yellow post with a red top.'),
      P('ca', 2, 'rod', 'W', [bd(0.12, 0.1, 'O')], [], [], 'Canada: white post with an orange band.'),
      // --- wooden posts
      P('at de re', 3, 'flat', 'WOOD', [top(0.2, 'W')], [r('st', 'R', 0.12)], [], 'Wooden post with a white top: Austria, Germany, Réunion.'),
      P('be fr nl', 3, 'flat', 'WOOD', [top(0.12, 'R')], [], [], 'Wooden post with a red tip: Belgium, France, Netherlands.'),
    ],
  });

  // ---------- Snow poles ----------
  FM_CLUE_SET({
    id: 'bo-snow', name: 'Snow poles', section: 'Poles & bollards', icon: '❄', desc: 'Tall sticks that show where the road edge is under snow.',
    guessQ: 'Which country uses this snow pole?', spotQ: 'Which snow pole would you see in {c}?',
    items: [
      S('jp ad fo fi es hu gb au tr hr', 2, { c: 'W', st: ['R', 6] }, 'Red and white striped snow poles: very common in Japan; also the Pyrenees, the Nordics and the UK.'),
      S('jp al cz fr it pt ro sm es gr tr', 2, { c: 'Y', st: ['K', 6] }, 'Black and yellow striped poles: southern Europe\'s mountains and Japan.'),
      S('jp', 2, { c: 'Y', st: ['K', 6], sp: 1 }, 'Japan: spiral-striped black and yellow poles.'),
      S('jp', 1, { c: 'W', st: ['R', 3], top: 'arrow' }, 'Japan (Hokkaido): red-and-white arrows hanging over the road edge.'),
      S('at fi dk se no nz au', 2, { c: 'O' }, 'Plain orange or red sticks: Austria, the Nordics, New Zealand, Australia.'),
      S('at si ch de sk', 2, { c: 'O', on: 'W' }, 'An orange stick slotted into a white guide post: the Alps (Austria, Slovenia, Switzerland, Bavaria) and Slovakia.'),
      S('at', 3, { c: 'B', on: 'W' }, 'Austria: blue sticks in the guide posts.'),
      S('at', 3, { c: 'W', st: ['R', 2], top: 'disc', dc: 'O' }, 'Austria: poles topped with an orange disc.'),
      S('is dk fo se cl au ad it', 2, { c: 'Y' }, 'Plain yellow snow poles: Iceland, Scandinavia, Chile.'),
      S('se is fo', 2, { c: 'GR', tip: 'Y', n: 3 }, 'Tall grey poles with yellow tips in long rows: Sweden, Iceland, Faroe Islands.'),
      S('se es cl', 2, { c: 'B', st: ['Y', 6], sp: 1 }, 'Blue and yellow spiral poles, in Sweden\'s flag colours (also Spain and Chile).'),
      S('es', 3, { c: 'G', st: ['O', 6] }, 'Spain: green and orange striped poles.'),
      S('se', 3, { c: 'G' }, 'Sweden: green sticks.'),
      S('no', 2, { c: 'GR', top: 'hook', n: 3 }, 'Norway: tall grey poles with a hooked tip, lined up along the road.'),
      S('ls cl gb no', 3, { c: 'W', st: ['K', 6] }, 'Black and white striped poles: Lesotho, Chile, the UK and Norway.'),
      S('xk rs hr si', 3, { c: 'Y', st: ['R', 5] }, 'Red and yellow poles: Kosovo, Serbia, Croatia, Slovenia.'),
      S('fr gr at', 3, { c: 'K', st: ['O', 5] }, 'Black and orange poles: France, Greece, Austria.'),
      S('at no au', 3, { c: 'WOOD' }, 'Bare wooden poles: Austria, Norway, Australia.'),
      S('us', 3, { c: 'STEEL', top: 'flag', dc: 'W' }, 'USA: steel poles with a white reflector right at the top.'),
      S('ad', 3, { c: 'W', st: ['R', 3], tip: 'Y' }, 'Andorra: red and white poles with yellow tips.'),
    ],
  });

  // ---------- Islands, street bollards, barriers ----------
  FM_CLUE_SET({
    id: 'bo-isle', name: 'Island beacons & street bollards', section: 'Poles & bollards', icon: '⛛', desc: 'Keep-left beacons, flexible posts, street bollards, barriers and painted rocks.',
    guessQ: 'Which country has this?', spotQ: 'Which one would you see in {c}?',
    items: [
      I('gb ie im je', 2, { k: 'paddle', c: 'Y' }, 'UK and Ireland: a yellow shield-shaped beacon with a blue keep-left sign.'),
      I('gb ie im je bm', 2, { k: 'pill', c: 'W', c2: 'Y' }, 'UK and Ireland: a rounded white beacon with a yellow panel under the blue sign.'),
      I('gb im', 2, { k: 'pill', c: 'Y', c2: 'Y' }, 'UK and Isle of Man: an all-yellow rounded beacon.'),
      I('gb ie je bm au', 2, { k: 'box', c: 'W', c2: 'Y' }, 'Box-shaped white bollard with a yellow panel and blue keep-left sign: UK, Ireland, Jersey, Bermuda, Australia.'),
      I('gb ie', 3, { k: 'lolly', c: 'W', c2: 'Y' }, 'UK and Ireland: a round sign on a yellow stem.'),
      I('sk', 3, { k: 'lolly', c: 'Y', c2: 'Y' }, 'Slovakia: a yellow round-topped beacon with a blue sign.'),
      I('gi nl ie', 3, { k: 'narrow', c: 'Y' }, 'Gibraltar, Netherlands, Ireland: narrow yellow keep-left beacons.'),
      I('hk', 3, { k: 'orange', c: 'O' }, 'Hong Kong: an orange box beacon under a keep-left sign.'),
      I('au', 3, { k: 'arrowbox', c: 'W' }, 'Australia: a white rounded island bollard with a black arrow.'),
      I('sg us de', 3, { k: 'board', c: 'Y', c2: 'K', sym: 'chev' }, 'A small yellow chevron board on a short post: Singapore, the USA, Germany.'),
      I('us ca', 3, { k: 'board', c: 'Y', c2: 'K', sym: 'stripes' }, 'USA and Canada: black and yellow striped object markers.'),
      I('ca', 3, { k: 'board', c: 'Y', sym: 'ped' }, 'Canada: in-road pedestrian crossing posts.'),
      I('us', 3, { k: 'dia', c: 'Y', c2: 'K' }, 'USA: a yellow diamond with dots marks the end of a guard rail.'),
      I('lb re by gr', 3, { k: 'orn', c: 'K' }, 'Black cast-iron street bollards: Lebanon, Réunion, Belarus, Greece.'),
      I('gr', 3, { k: 'orn', c: 'K', c2: 'Y' }, 'Greece: a black street bollard with a yellow ring.'),
      I('bt kr', 3, { k: 'block', c: 'CON' }, 'Low concrete roadside blocks: Bhutan and South Korea.'),
      I('wls', 3, { k: 'block', c: 'W', c2: 'B' }, 'Wales: white concrete blocks with blue bands.'),
      I('qa au ie se pl', 3, { k: 'fence', c: 'GR', c2: 'GR' }, 'Low steel post-and-rail fences: Qatar, Australia, Ireland, Sweden, Poland.'),
      I('ca', 3, { k: 'fence', c: 'WOOD', c2: 'WOOD' }, 'Canada: wooden posts and rails along the roadside.'),
      I('re', 3, { k: 'rock', c: 'W' }, 'Réunion: white-painted rocks along the road.'),
      I('bo', 3, { k: 'cairn', c: 'Y' }, 'Bolivia: piles of yellow-painted stones.'),
      I('ch de', 3, { k: 'rock', c: 'CON' }, 'Old stone posts: Switzerland and Germany.'),
      I('de lu', 3, { k: 'tree', c: 'W' }, 'Trees with white-painted trunks: Germany and Luxembourg.'),
      U('ie be cz es fr pl je ad', 2, 'cyl', 'G', rings('W', 2, 0.15, 0.75), [], 'Green street bollards with white bands: Ireland, Belgium, Czechia, Spain, France, Poland, Jersey, Andorra.'),
      U('es', 3, 'cyl', 'B', rings('W', 2, 0.15, 0.75), [], 'Spain: blue bollards with white bands.'),
      U('be fr si au', 3, 'cyl', 'Y', rings('GR', 2, 0.15, 0.75), [], 'Yellow bollards with grey bands: Belgium, France, Slovenia, Australia.'),
      U('li ph sg br', 3, 'cyl', 'Y', rings('K', 3, 0.1, 0.95), [], 'Yellow and black banded street bollards: Liechtenstein and others.'),
      U('se', 3, 'cyl', 'Y', diag('B', 4, 7), [], 'Sweden: a bollard wrapped in blue and yellow spiral stripes.'),
      U('nl gb', 3, 'cyl', 'K', [bd(0.18, 0.05, 'R'), bd(0.3, 0.05, 'R')], [], 'Netherlands and UK: black street bollards with red rings.'),
      U('kr tr nz', 3, 'flex', 'O', rings('W', 2, 0.1, 0.5), [], 'Orange flexible posts with white bands on a round base: South Korea, Turkey, New Zealand.'),
      U('es', 3, 'flex', 'R', rings('W', 2, 0.1, 0.5), [], 'Spain: red flexible posts.'),
      U('es ie ca', 3, 'flex', 'B', rings('W', 3, 0.05, 0.6), [], 'Blue flexible posts with white bands: Spain, Ireland, Canada.'),
      U('nz cr', 3, 'flex', 'Y', [], [], 'Yellow flexible posts: New Zealand, Costa Rica.'),
      U('no ca', 3, 'flex', 'K', [], [['st', 'O', 0.25]], 'Black flexible posts with orange reflectors: Norway, Canada.'),
      U('us ca', 3, 'flex', 'G', rings('W', 2, 0.1, 0.5), [], 'Green flexible posts with white bands, often along bike lanes: USA and Canada.'),
      U('au', 3, 'cyl', 'Y', [], [], 'Australia: yellow steel car-park bollards.'),
    ],
  });

  // ---------- Kerbs ----------
  FM_CLUE_SET({
    id: 'kerbs', name: 'Kerbs', section: 'Roads & driving', icon: '▚', desc: 'Painted kerbs: the colour pair narrows the country down.',
    guessQ: 'Which country paints its kerbs like this?', spotQ: 'Which kerb would you see in {c}?',
    items: [
      K('bw kh in jo lb om ae ro', 1, 'K', 'Y', 26, null, 'Black and yellow kerbs: Middle East, South and Southeast Asia, Botswana.'),
      K('be', 2, 'CON', 'Y', 18, null, 'Belgium: short yellow dashes on a grey kerb (no parking).'),
      K('bw tn kh il la th ro', 1, 'W', 'R', 26, null, 'Red and white kerbs: Israel, Tunisia, Cambodia, Laos, Thailand, Romania, Botswana.'),
      K('bw eg sz na ng rw in id la my qa sg th ae vn mt', 1, 'W', 'K', 30, null, 'Black and white kerbs: much of Africa, the Gulf and Southeast Asia.'),
      K('mt', 2, 'W', 'K', 20, 'chev', 'Malta: black chevrons painted along the kerb.'),
      K('ph', 2, 'W', 'K', 30, 'hatch', 'Philippines: diagonal black and white hatching.'),
      K('la th tr', 2, 'W', 'Y', 26, null, 'Yellow and white kerbs: Laos, Thailand, Turkey.'),
      K('in', 3, 'GR', 'Y', 22, null, 'India: yellow and grey kerbs.'),
      K('id', 3, 'W', 'B', 22, null, 'Indonesia: blue and white kerbs.'),
      K('mk', 3, 'R', 'Y', 30, null, 'North Macedonia: red and yellow kerbs.'),
      K('tw us', 2, 'R', null, 30, null, 'A solid red kerb means no stopping: Taiwan and the USA.'),
      K('pr nl', 2, 'Y', null, 30, null, 'Solid yellow kerb: Puerto Rico and the Netherlands.'),
      K('cx ru hr fo is ie lv li nl si gb ax mx us as ge', 3, 'CON', null, 30, null, 'Plain concrete kerbs: most of Europe, North America and Russia.'),
      K('dk pt es', 2, 'CON', null, 30, 'stone', 'Rough granite kerbstones: Denmark, Portugal, Spain.'),
    ],
  });
})();
