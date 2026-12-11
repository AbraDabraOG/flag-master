// GeoHints-based clues: poles (utility poles, pole markings, traffic lights, road lines, snow coverage).
// Drawings are our own schematic SVGs; geohints.com photos were used only as reference.
(() => {
  const A = FM_CLUE_ART, col = A.col, svg = A.svg;
  const X = { DW: '#4a3828', LW: '#a07a52', DG: '#1f4a34', GG: '#5d6e62', CR: '#ddd3bb', SI: '#b4b9bd', BL: '#2a5db0', OR: '#f08a1c', PU: '#7a2a2a', TQ: '#1aa6a0' };
  const cc = c => X[c] || col(c);
  // canonical art objects: keys sorted (recursively) so equal drawings always give equal keys
  const canon = o => Array.isArray(o) ? o.map(canon) : o && typeof o === 'object' ? Object.keys(o).sort().reduce((r, k) => (r[k] = canon(o[k]), r), {}) : o;
  const f1 = n => Math.round(n * 10) / 10;

  // =====================================================================================
  // UTILITY POLE (whole pole):  po-pole
  // a: { m: material, c: colour, w, tp: taper, lean, fr: frame, top, ic: insulator colour,
  //      holes:{n,r,f0,f1,sh:'o'|'sq'|'rect'|'slot'}, ind:{n,f0,f1}, rungs:{n,f0,f1,c}, base:{c,h}, bands:[[f0,f1,c]], x:[extras] }
  //      fractions: 0 = top of pole, 1 = ground
  // =====================================================================================
  const PT = 20, PB = 136;
  const MAT = { wood: ['#7d5a3a', 13, .3], con: ['#cbc8c0', 14, .32], sq: ['#c3c0b7', 15, .14], oct: ['#cdcac2', 16, .22], h: ['#c6c3bb', 17, .3], steel: ['#8d979e', 12, .3], dark: ['#3d3d40', 13, .25], white: ['#eeede8', 14, .3], stobie: ['#c9c5bb', 17, .3] };
  const insul = (x, y, ic) => { const c = cc(ic || '#ece6d2'); return `<g stroke="#0008" stroke-width=".7"><rect x="${f1(x - 1.3)}" y="${f1(y - 4)}" width="2.6" height="4" fill="#666"/><ellipse cx="${f1(x)}" cy="${f1(y - 5)}" rx="5" ry="2" fill="${c}"/><ellipse cx="${f1(x)}" cy="${f1(y - 8.6)}" rx="4.2" ry="1.8" fill="${c}"/><rect x="${f1(x - 2.2)}" y="${f1(y - 12.5)}" width="4.4" height="4" rx="1.8" fill="${c}"/></g>`; };
  const hang = (x, y, ic) => { const c = cc(ic || '#ece6d2'); let s = `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 16}" stroke="#555" stroke-width="1.2"/>`; for (let i = 0; i < 4; i++) s += `<ellipse cx="${x}" cy="${y + 3 + i * 3.8}" rx="4.6" ry="1.7" fill="${c}" stroke="#0007" stroke-width=".5"/>`; return s; };
  const bar = (x0, x1, y, c = '#6f7a82', h = 4) => `<rect x="${f1(Math.min(x0, x1))}" y="${f1(y)}" width="${f1(Math.abs(x1 - x0))}" height="${h}" fill="${cc(c)}" stroke="#0008" stroke-width=".6"/>`;
  const rod = (x0, y0, x1, y1, c = '#6f7a82', w = 2.4) => `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="${cc(c)}" stroke-width="${w}" stroke-linecap="round"/>`;
  const wires = an => an.map(([x, y]) => `<path d="M0,${f1(y + 12)} Q${f1(x / 2)},${f1(y + 18)} ${f1(x)},${f1(y)} Q${f1((x + 200) / 2)},${f1(y + 18)} 200,${f1(y + 12)}" fill="none" stroke="#5d656e" stroke-width="1.1" opacity=".85"/>`).join('');

  // top hardware at (x, y) = top centre of the pole; returns [svg, wire anchors]
  function topGear(k, x, y, ic, wood) {
    const arm = wood ? '#6b4b2e' : '#6f7a82';
    const I = (xx, yy) => insul(xx, yy, ic);
    let s = '', an = [];
    switch (k) {
      case 'pin': s = I(x, y); an = [[x, y - 9]]; break;
      case 'T3': s = bar(x - 30, x + 30, y + 7, arm) + I(x - 26, y + 7) + I(x, y) + I(x + 26, y + 7); an = [[x - 26, y - 2], [x, y - 9], [x + 26, y - 2]]; break;
      case 'T4': s = bar(x - 36, x + 36, y + 7, arm, 4) + rod(x - 20, y + 11, x - 3, y + 22, arm, 1.6) + rod(x + 20, y + 11, x + 3, y + 22, arm, 1.6) + [-32, -14, 14, 32].map(d => I(x + d, y + 7)).join(''); an = [-32, -14, 14, 32].map(d => [x + d, y - 2]); break;
      case 'TT': s = bar(x - 28, x + 28, y + 6, arm) + bar(x - 22, x + 22, y + 20, arm) + [-24, 24].map(d => I(x + d, y + 6)).join('') + [-18, 18].map(d => I(x + d, y + 20)).join('') + I(x, y); an = [[x - 24, y - 3], [x + 24, y - 3], [x - 18, y + 11], [x + 18, y + 11], [x, y - 9]]; break;
      case 'V': s = rod(x, y + 16, x - 22, y + 2, arm, 3) + rod(x, y + 16, x + 22, y + 2, arm, 3) + I(x - 22, y + 2) + I(x + 22, y + 2) + I(x, y); an = [[x - 22, y - 7], [x + 22, y - 7], [x, y - 9]]; break;
      case 'tri': s = bar(x - 15, x + 15, y + 2, '#6f7a82') + I(x - 13, y + 2) + I(x, y + 2) + I(x + 13, y + 2); an = [[x - 13, y - 7], [x, y - 7], [x + 13, y - 7]]; break;
      case 'same': [0, 1, 2].forEach(i => { const yy = y + 4 + i * 11; s += bar(x, x + 22, yy) + I(x + 19, yy); an.push([x + 19, yy - 9]); }); break;
      case 'alt': [0, 1, 2].forEach(i => { const yy = y + 4 + i * 11, d = i % 2 ? -1 : 1; s += bar(x, x + d * 18, yy) + I(x + d * 15, yy); an.push([x + d * 15, yy - 9]); }); break;
      case 'hooks': [0, 1, 2, 3].forEach(i => { const yy = y + 6 + i * 10, d = i % 2 ? -1 : 1; s += `<path d="M${x + d * 5},${yy + 4} q${d * 9},0 ${d * 9},-6" fill="none" stroke="#6f7a82" stroke-width="2.2"/>` + I(x + d * 14, yy - 2); an.push([x + d * 14, yy - 11]); }); break;
      case 'grid': [0, 1].forEach(r => [-1, 1].forEach(d => { const yy = y + 8 + r * 12; s += bar(x, x + d * 22, yy) + I(x + d * 10, yy) + I(x + d * 19, yy); an.push([x + d * 19, yy - 9]); })); break;
      case 'spike': s = `<polygon points="${x - 2.5},${y} ${x},${y - 14} ${x + 2.5},${y}" fill="#6f7a82"/>` + bar(x - 30, x + 30, y + 12) + I(x - 26, y + 12) + I(x + 26, y + 12); an = [[x - 26, y + 3], [x + 26, y + 3]]; break;
      case 'hang': s = bar(x - 36, x + 36, y + 4, '#6f7a82', 4) + [-32, 0, 32].map(d => hang(x + d, y + 8, ic)).join(''); an = [-32, 0, 32].map(d => [x + d, y + 21]); break;
      case 'box': s = `<rect x="${x - 22}" y="${y + 2}" width="44" height="16" fill="none" stroke="#6f7a82" stroke-width="2.6"/>` + I(x - 22, y + 2) + I(x + 22, y + 2) + I(x, y); an = [[x - 22, y - 7], [x + 22, y - 7], [x, y - 9]]; break;
      case 'star': s = rod(x - 22, y + 2, x + 22, y + 26) + rod(x + 22, y + 2, x - 22, y + 26) + [[-22, 2], [22, 2], [-22, 26], [22, 26]].map(([dx, dy]) => I(x + dx, y + dy)).join(''); an = [[x - 22, y - 7], [x + 22, y - 7], [x - 22, y + 17], [x + 22, y + 17]]; break;
      case 'cross': s = bar(x - 26, x + 26, y + 10, wood ? arm : '#bdbab2', 4) + I(x - 22, y + 10) + I(x, y) + I(x + 22, y + 10); an = [[x - 22, y + 1], [x, y - 9], [x + 22, y + 1]]; break;
      case 'lamp': s = `<path d="M${x},${y + 8} q2,-12 30,-12" fill="none" stroke="#6f7a82" stroke-width="3"/><path d="M${x + 24},${y - 6} h16 l-3,5 h-10 z" fill="#3a3f45"/>`; break;
      default: s = ''; an = [[x, y]];
    }
    return [s, an];
  }

  function bodyOf(a, xb, xt, yT, w, tw, fill, id) {
    const H = PB - yT, yAt = f => yT + f * H, xAt = y => xb + (xt - xb) * (PB - y) / H, hwAt = y => (w + (tw - w) * (PB - y) / H) / 2;
    const d = `M${f1(xb - w / 2)},${PB} L${f1(xt - tw / 2)},${yT} L${f1(xt + tw / 2)},${yT} L${f1(xb + w / 2)},${PB} Z`;
    const band = (y0, y1, c) => `<rect x="0" y="${f1(y0)}" width="200" height="${f1(y1 - y0)}" fill="${cc(c)}"/>`;
    const face = (dx0, dx1, c) => `<polygon points="${f1(xb + dx0)},${PB} ${f1(xt + dx0 * tw / w)},${yT} ${f1(xt + dx1 * tw / w)},${yT} ${f1(xb + dx1)},${PB}" fill="${c}"/>`;
    let deco = '', out = '';
    const m = a.m || 'con';
    if (m === 'wood' || m === 'dark') deco += face(-w * .2, -w * .14, '#00000022') + face(w * .1, w * .14, '#00000018');
    if (m === 'sq') deco += face(w * .05, w, '#00000024');
    if (m === 'oct') deco += face(-w, -w * .28, '#00000020') + face(w * .28, w, '#0000002c');
    if (m === 'h') deco += face(-w * .22, w * .22, '#00000030');
    if (m === 'stobie') { deco += face(-w / 2, -w * .24, '#6c767e') + face(w * .24, w / 2, '#5d666d'); for (let i = 1; i < 12; i++) deco += `<circle cx="${f1(xb + (xt - xb) * i / 12)}" cy="${f1(PB - H * i / 12)}" r="1.1" fill="#555"/>`; }
    if (m === 'steel') [.35, .7].forEach(f => { deco += band(yAt(f), yAt(f) + 2.2, '#00000040'); });
    if (a.base) deco += band(yAt(1 - a.base.h), PB, a.base.c);
    (a.bands || []).forEach(([b0, b1, c]) => { deco += band(yAt(b0), yAt(b1), c); });
    if (a.ind) { const g = a.ind; for (let i = 0; i < g.n; i++) { const y = yAt(g.f0 + (g.f1 - g.f0) * (i + .5) / g.n), hw = hwAt(y); deco += `<rect x="${f1(xAt(y) - hw * .62)}" y="${f1(y - 2.6)}" width="${f1(hw * 1.24)}" height="5.2" fill="#00000045"/>`; } }
    if (a.holes) {
      const g = a.holes, r = g.r || 2.2;
      for (let i = 0; i < g.n; i++) {
        const y = yAt(g.f0 + (g.f1 - g.f0) * (i + .5) / g.n), x = xAt(y), hole = 'fill="#dfe9f0" stroke="#3a3a3a" stroke-width=".9"';
        deco += g.sh === 'rect' ? `<rect x="${f1(x - r * .8)}" y="${f1(y - r * 1.9)}" width="${f1(r * 1.6)}" height="${f1(r * 3.8)}" rx=".8" ${hole}/>`
          : g.sh === 'slot' ? `<rect x="${f1(x - r * 1.8)}" y="${f1(y - r * .6)}" width="${f1(r * 3.6)}" height="${f1(r * 1.2)}" rx=".6" ${hole}/>`
          : g.sh === 'sq' ? `<rect x="${f1(x - r)}" y="${f1(y - r)}" width="${f1(r * 2)}" height="${f1(r * 2)}" ${hole}/>`
          : `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" ${hole}/>`;
      }
    }
    if (a.rungs) { const g = a.rungs; for (let i = 0; i < g.n; i++) { const y = yAt(g.f0 + (g.f1 - g.f0) * i / (g.n - 1)), x = xAt(y), hw = hwAt(y), s = i % 2 ? -1 : 1; out += `<rect x="${f1(s > 0 ? x + hw - 1 : x - hw - 6)}" y="${f1(y - 1.2)}" width="7" height="2.4" fill="${cc(g.c || '#5a6066')}" stroke="#0007" stroke-width=".5"/>`; } }
    deco += face(-w * .45, -w * .2, '#ffffff22');
    return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${fill}"/><g clip-path="url(#${id})">${deco}</g><path d="${d}" fill="none" stroke="#0009" stroke-width="1"/>` + out;
  }

  function lattice(a) {
    const eiffel = a.m === 'eiffel', cx = 100, T = PT + 6, n = 9, base = eiffel ? 20 : 9;
    const pts = []; for (let i = 0; i <= n; i++) { const f = i / n, y = T + f * (PB - T), hw = 2 + (base - 2) * (eiffel ? f * f : f); pts.push([y, hw]); }
    let p = `<path d="M${cx - 2},${T} ${pts.map(([y, hw]) => `L${f1(cx - hw)},${f1(y)}`).join(' ')} M${cx + 2},${T} ${pts.map(([y, hw]) => `L${f1(cx + hw)},${f1(y)}`).join(' ')}" fill="none" stroke="#6f7a82" stroke-width="2.4"/>`;
    for (let i = 0; i < n; i++) { const [y1, h1] = pts[i], [y2, h2] = pts[i + 1]; p += `<path d="M${f1(cx - h1)},${f1(y1)} L${f1(cx + h2)},${f1(y2)} M${f1(cx + h1)},${f1(y1)} L${f1(cx - h2)},${f1(y2)}" stroke="#6f7a82" stroke-width="1.1"/>`; }
    const [tg, an] = topGear(a.top || 'T3', cx, T, a.ic);
    return svg(A.ground + wires(an) + p + tg, 'Lattice pole');
  }

  A.add('po-pole', a => {
    if (a.m === 'lat' || a.m === 'eiffel') return lattice(a);
    const [fill0, w0, tp0] = MAT[a.m] || MAT.con, fill = a.c ? cc(a.c) : fill0, w = a.w || w0, tw = w * (1 - (a.tp ?? tp0)), wood = a.m === 'wood' || a.m === 'dark';
    const lean = a.lean || 0, T = PT;
    let poles = [[100, 100 + lean]];
    if (a.fr === 'A') poles = [[80, 97], [120, 103]];
    if (a.fr === 'H' || a.fr === 'X') poles = [[78, 78], [122, 122]];
    if (a.fr === 'H3') poles = [[70, 70], [100, 100], [130, 130]];
    if (a.fr === 'twin') poles = [[91, 91], [109, 109]];
    let back = '', bodies = '', top = '', ex = '', an = [];
    if (a.fr === 'strut') back += bodyOf({ m: a.m }, 140, 104, PT + 50, w * .85, w * .7, fill, A.uid());
    poles.forEach(([xb, xt]) => { bodies += bodyOf(a, xb, xt, T, w, tw, fill, A.uid()); });
    if (a.fr === 'stub') { const sx = 100 + w * .55; bodies += bodyOf({ m: 'con' }, sx, sx, PB - 34, w * .95, w * .9, MAT.con[0], A.uid()) + [PB - 28, PB - 14].map(y => `<rect x="${f1(sx - w * .55 - w / 2)}" y="${y}" width="${f1(w * 1.5)}" height="3" rx="1" fill="#555"/>`).join(''); }
    if (a.fr === 'H' || a.fr === 'X' || a.fr === 'H3') {
      const x0 = poles[0][0] - 10, x1 = poles[poles.length - 1][0] + 10, by = T + 8;
      bodies += bar(x0, x1, by, wood ? '#5b3f26' : '#6f7a82', 4);
      if (a.fr === 'X') bodies += rod(78, T + 30, 122, PB - 20, '#6f7a82', 2.4) + rod(122, T + 30, 78, PB - 20, '#6f7a82', 2.4) + bar(78, 122, T + 28, '#6f7a82', 3);
      const xs = a.fr === 'H3' ? [70, 100, 130] : [x0 + 6, 100, x1 - 6];
      top = xs.map(x => insul(x, by, a.ic)).join(''); an = xs.map(x => [x, by - 9]);
    } else {
      const [tg, a2] = topGear(a.top, a.fr === 'A' ? 100 : 100 + lean, T, a.ic, wood); top = tg; an = a2;
    }
    (a.x || []).forEach(k => {
      const yAt = f => T + f * (PB - T);
      if (k === 'can') ex += `<rect x="${100 + w / 2 + 1}" y="${f1(yAt(.24))}" width="15" height="22" rx="3" fill="#8d959c" stroke="#0008"/><rect x="${100 + w / 2 + 4}" y="${f1(yAt(.24) - 4)}" width="3" height="4" fill="#ddd"/><rect x="${100 + w / 2 + 10}" y="${f1(yAt(.24) - 4)}" width="3" height="4" fill="#ddd"/>`;
      if (k === 'tbox') ex += `<rect x="76" y="${f1(yAt(.42))}" width="48" height="5" fill="#555"/><rect x="84" y="${f1(yAt(.42) - 22)}" width="32" height="22" rx="2" fill="#8d959c" stroke="#0008"/>` + [90, 100, 110].map(x => `<rect x="${x - 1.5}" y="${f1(yAt(.42) - 28)}" width="3" height="6" fill="#ddd" stroke="#0006" stroke-width=".5"/>`).join('');
      if (k === 'lamp') ex += `<path d="M${100 - w / 2},${f1(yAt(.2))} q-6,-14 -32,-12" fill="none" stroke="#6f7a82" stroke-width="2.6"/><path d="M${100 - w / 2 - 42},${f1(yAt(.2) - 15)} h16 l-2,5 h-12 z" fill="#3a3f45"/>`;
      if (k === 'tangle') for (let i = 0; i < 10; i++) ex += `<path d="M0,${PT + 22 + i * 3.4} Q100,${PT + 44 + (i % 4) * 6} 200,${PT + 18 + i * 4}" fill="none" stroke="#1e2023" stroke-width="1.1" opacity=".8"/>`;
      if (k === 'box') ex += `<rect x="${100 - w / 2 - 14}" y="${f1(yAt(.36))}" width="14" height="18" rx="1.5" fill="#9aa2a8" stroke="#0008"/>`;
    });
    return svg(A.ground + wires(an) + back + bodies + top + ex, 'Utility pole');
  });

  // =====================================================================================
  // POLE CLOSE-UP (the bottom couple of metres):  po-base
  // a: { m, c, b:[[f0,f1,c]] bands, d:{c1,c2,f0,f1,r: reflector dots}, k:[[kind, y, value]] marks }   fractions 0 = top of view, 1 = ground
  // =====================================================================================
  A.add('po-base', a => {
    const id = A.uid(), G = 124, cx = 100, w = a.m === 'wood' ? 40 : a.m === 'steel' ? 34 : 44, tw = w * .93;
    const fill = cc(a.c || (a.m === 'wood' ? '#7d5a3a' : a.m === 'steel' ? '#8d979e' : a.m === 'dark' ? '#3d3d40' : '#cbc8c0'));
    const yAt = f => f * G, d = `M${cx - w / 2},${G} L${f1(cx - tw / 2)},0 L${f1(cx + tw / 2)},0 L${cx + w / 2},${G} Z`;
    const band = (y0, y1, c) => `<rect x="0" y="${f1(y0)}" width="200" height="${f1(y1 - y0)}" fill="${cc(c)}"/>`;
    let deco = '', out = '';
    if (a.m === 'wood') deco += [-.25, -.05, .2].map(dx => `<path d="M${f1(cx + dx * w)},0 L${f1(cx + dx * w * 1.04)},${G}" stroke="#00000026" stroke-width="1.4"/>`).join('');
    if (a.m === 'sq') deco += `<rect x="${cx + 2}" y="0" width="60" height="${G}" fill="#00000022"/>`;
    (a.b || []).forEach(([b0, b1, c]) => { deco += band(yAt(b0), yAt(b1), c); });
    if (a.d) {
      const g = a.d, y0 = yAt(g.f0), y1 = yAt(g.f1);
      let st = band(y0, y1, g.c2);
      for (let y = y0 - 30, i = 0; y < y1 + 30; y += 11, i++) if (!(i % 2)) st += `<polygon points="0,${f1(y + 30)} 200,${f1(y - 30)} 200,${f1(y - 19)} 0,${f1(y + 41)}" fill="${cc(g.c1)}"/>`;
      const sid = A.uid();
      deco += `<clipPath id="${sid}"><rect x="0" y="${f1(y0)}" width="200" height="${f1(y1 - y0)}"/></clipPath><g clip-path="url(#${sid})">${st}</g>`;
      if (g.r) [.3, .55, .8].forEach(f => { const y = y0 + (y1 - y0) * f; deco += `<circle cx="${cx}" cy="${f1(y)}" r="6" fill="#fff" stroke="#0005"/>`; });
    }
    deco += `<rect x="${cx - w / 2}" y="0" width="${f1(w * .22)}" height="${G}" fill="#ffffff22"/><rect x="${f1(cx + w * .28)}" y="0" width="${f1(w * .22)}" height="${G}" fill="#00000018"/>`;
    (a.k || []).forEach(([k, f, v]) => {
      const y = yAt(f);
      if (k === 'sign-y') out += `<polygon points="${cx - 16},${f1(y + 14)} ${cx + 16},${f1(y + 14)} ${cx},${f1(y - 14)}" fill="${col('Y')}" stroke="#111" stroke-width="2"/><path d="M${cx + 1},${f1(y - 6)} l-4,9 h5 l-3,7" stroke="#111" fill="none" stroke-width="2"/>`;
      if (k === 'tag') out += `<rect x="${cx - 7}" y="${f1(y - 7)}" width="14" height="14" fill="${cc(v)}" stroke="#0007"/>`;
      if (k === 'sticker') out += `<rect x="${cx - 8}" y="${f1(y - 5)}" width="16" height="10" rx="1" fill="${cc(v)}" stroke="#0007"/>`;
      if (k === 'plate') out += `<rect x="${cx - 17}" y="${f1(y - 11)}" width="34" height="22" rx="1.5" fill="#141414" stroke="#0008"/><path d="M${cx - 12},${f1(y - 4)} h24 M${cx - 12},${f1(y + 3)} h16" stroke="#fff" stroke-width="2.2"/>`;
      if (k === 'band-s') out += `<rect x="${f1(cx - w / 2 - 1)}" y="${f1(y - 12)}" width="${w + 2}" height="24" fill="#d6dade" stroke="#0006"/><rect x="${f1(cx - w / 2 - 1)}" y="${f1(y - 12)}" width="${f1(w * .3)}" height="24" fill="#ffffff55"/>`;
      if (k === 'lett') v.split(' ').forEach((t, i) => { const yy = y + i * 22, wd = 8 + t.length * 8; out += `<rect x="${f1(cx - wd / 2)}" y="${f1(yy - 9)}" width="${wd}" height="18" fill="#fff" stroke="#0007"/><text x="${cx}" y="${f1(yy + 5)}" text-anchor="middle" font-size="14" font-weight="700" font-family="Arial, sans-serif" fill="${col('R')}">${t}</text>`; });
      if (k === 'strips') [0, 1, 2].forEach(i => { out += `<rect x="${cx - w / 2 + 2}" y="${f1(y + i * 9)}" width="${w - 4}" height="5" fill="${cc(v)}" stroke="#0005" stroke-width=".6"/>`; });
    });
    const ground = `<rect x="0" y="${G}" width="200" height="${150 - G}" fill="#8f8f8a"/><rect x="0" y="${G}" width="200" height="3" fill="#6e6e69"/>`;
    return svg(`<rect width="200" height="${G}" fill="#dde6ea"/>` + ground + `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${fill}"/><g clip-path="url(#${id})">${deco}</g><path d="${d}" fill="none" stroke="#0009" stroke-width="1.2"/>` + out, 'Pole close-up');
  });

  // =====================================================================================
  // TRAFFIC LIGHT:  po-light
  // a: { h: housing colour, bp: backplate colour, bc: border colour, sh: 'rect'|'round'|'oval', o: 'v'|'h', vis: visors,
  //      on: lit lamp 'r'|'y'|'g'|'ga' (green arrow), led, x:[extras] }
  // =====================================================================================
  A.add('po-light', a => {
    const hz = a.o === 'h', R = 10.5, gap = 27, n = 3, L = (n - 1) * gap + R * 2 + 12, W = R * 2 + 12, ex = a.x || [];
    const cx = 100, cy = hz ? 62 : ex.includes('cd') || ex.includes('solar') ? 84 : 72;
    const hw = hz ? L : W, hh = hz ? W : L, x0 = cx - hw / 2, y0 = cy - hh / 2;
    const lamp = i => hz ? [x0 + 6 + R + i * gap, cy] : [cx, y0 + 6 + R + i * gap];
    let s = '';
    s += hz ? `<rect x="${cx - 3}" y="0" width="6" height="${y0}" fill="#6f777e"/>` : `<rect x="${cx - 4}" y="${y0 + hh - 4}" width="8" height="${150 - (y0 + hh - 4)}" fill="#6f777e"/>`;
    if (a.bp) {
      const m = 11, bw = hw + m * 2, bh = hh + m * 2, rx = a.sh === 'oval' ? Math.min(bw, bh) / 2 : a.sh === 'round' ? 10 : 2;
      s += `<rect x="${x0 - m}" y="${y0 - m}" width="${bw}" height="${bh}" rx="${rx}" fill="${cc(a.bp)}" stroke="${a.bc ? cc(a.bc) : '#0009'}" stroke-width="${a.bc ? 4.5 : 1}"/>`;
    }
    const hrx = ex.includes('pill') ? W / 2 : 5;
    s += `<rect x="${x0}" y="${y0}" width="${hw}" height="${hh}" rx="${hrx}" fill="${cc(a.h || 'K')}" stroke="#0009" stroke-width="1"/>`;
    const on = a.on || 'r', lit = { r: '#ff3b30', y: '#ffb31a', g: '#22d67a' }, dim = { r: '#5a2622', y: '#5a4a22', g: '#1f4a35' };
    ['r', 'y', 'g'].forEach((k, i) => {
      const [x, y] = lamp(i), isOn = on === k || (on === 'ga' && k === 'g');
      s += `<circle cx="${x}" cy="${y}" r="${R}" fill="${isOn && on !== 'ga' ? lit[k] : '#1a1a1a'}" stroke="#000" stroke-width="1"/>`;
      if (!isOn) s += `<circle cx="${x}" cy="${y}" r="${R - 1.5}" fill="${dim[k]}"/>`;
      if (isOn && on === 'ga') s += `<path d="M${x + 6},${y} h-11 m4,-5 l-5,5 l5,5" fill="none" stroke="${lit.g}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
      if (a.led && isOn) for (let dx = -6; dx <= 6; dx += 4) for (let dy = -6; dy <= 6; dy += 4) if (dx * dx + dy * dy < 56) s += `<circle cx="${x + dx}" cy="${y + dy}" r="1.1" fill="#ffffff88"/>`;
      if (isOn && on !== 'ga') s += `<circle cx="${x - 3}" cy="${y - 3}" r="3" fill="#ffffff66"/>`;
      if (a.vis) s += hz ? `<path d="M${x - R - 1},${y - 2} A${R + 1},${R + 1} 0 0 1 ${x + R + 1},${y - 2} L${x + R + 1},${y - 6} A${R + 2},${R + 3} 0 0 0 ${x - R - 1},${y - 6} Z" fill="#111"/>` : `<path d="M${x - R - 1},${y} A${R + 1},${R + 1} 0 0 1 ${x + R + 1},${y} l4,-4 A${R + 4},${R + 4} 0 0 0 ${x - R - 5},${y - 4} Z" fill="${cc(a.h || 'K')}" stroke="#0008" stroke-width=".6"/>`;
    });
    ex.forEach(k => {
      if (k === 'cd') { const yb = y0 - (a.bp ? 15 : 3); s += `<rect x="${cx - 17}" y="${yb - 24}" width="34" height="24" rx="2" fill="#111" stroke="#0009"/><text x="${cx}" y="${yb - 5}" text-anchor="middle" font-size="18" font-weight="700" font-family="Arial, sans-serif" fill="#ff4a3a">25</text>`; }
      if (k === 'cdm') { const [x, y] = lamp(1); s += `<circle cx="${x}" cy="${y}" r="${R}" fill="#111"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="13" font-weight="700" font-family="Arial, sans-serif" fill="#ffb31a">15</text>`; }
      if (k === 'side') { const sx = x0 + hw + (a.bp ? 14 : 3), sy = y0 + hh - W; s += `<rect x="${sx}" y="${sy}" width="${W}" height="${W}" rx="4" fill="${cc(a.h || 'K')}" stroke="${a.bc ? cc(a.bc) : '#0009'}" stroke-width="${a.bc ? 3 : 1}"/><circle cx="${sx + W / 2}" cy="${sy + W / 2}" r="${R}" fill="#1a1a1a"/><path d="M${sx + W / 2 + 6},${sy + W / 2} h-11 m4,-5 l-5,5 l5,5" fill="none" stroke="#2e7d55" stroke-width="3"/>`; }
      if (k === 'abox') { const by = y0 + hh + 4; s += `<rect x="${x0}" y="${by}" width="${W}" height="${W}" rx="3" fill="${cc(a.h || 'K')}" stroke="#0009"/><circle cx="${x0 + W / 2}" cy="${by + W / 2}" r="${R}" fill="#1a1a1a"/><path d="M${x0 + W / 2 + 6},${by + W / 2} h-11 m4,-5 l-5,5 l5,5" fill="none" stroke="#22d67a" stroke-width="3"/>`; }
      if (k === 'num') s += `<text x="${cx}" y="${y0 + hh + 9}" text-anchor="middle" font-size="9" font-weight="700" font-family="Arial, sans-serif" fill="#fff">06.2</text>`;
      if (k === 'numtop') s += `<text x="${cx}" y="${y0 - 2}" text-anchor="middle" font-size="9" font-weight="700" font-family="Arial, sans-serif" fill="#fff">10</text>`;
      if (k === 'jsign') s += `<rect x="${cx - 44}" y="${y0 + hh + 8}" width="88" height="20" fill="${col('B')}" stroke="#fff" stroke-width="1.5"/><text x="${cx}" y="${y0 + hh + 23}" text-anchor="middle" font-size="12" font-family="Arial, sans-serif" fill="#fff" textLength="78" lengthAdjust="spacingAndGlyphs">押ボタン式信号</text>`;
      if (k === 'solar') s += `<polygon points="${cx - 30},${y0 - 30} ${cx + 30},${y0 - 30} ${cx + 22},${y0 - 14} ${cx - 38},${y0 - 14}" fill="#2a3f66" stroke="#ccc" stroke-width="1.2"/><path d="M${cx - 15},${y0 - 30} l-8,16 M${cx},${y0 - 30} l-8,16 M${cx + 15},${y0 - 30} l-8,16" stroke="#ccc"/><rect x="${cx - 2}" y="${y0 - 14}" width="4" height="14" fill="#6f777e"/>`;
      if (k === 'peds') s += `<polygon points="${cx},${y0 + hh + 4} ${cx + 22},${y0 + hh + 26} ${cx},${y0 + hh + 48} ${cx - 22},${y0 + hh + 26}" fill="#d7e21a" stroke="#111" stroke-width="2"/><path d="M${cx - 6},${y0 + hh + 36} l6,-16 l6,16" stroke="#111" stroke-width="3" fill="none"/>`;
      if (k === 'big') { const [x, y] = lamp(0); s += `<circle cx="${x}" cy="${y - 2}" r="${R + 3}" fill="${lit.r}" stroke="#000"/><circle cx="${x - 4}" cy="${y - 6}" r="3.5" fill="#ffffff66"/>`; }
      if (k === 'ampel') { const [x, y] = lamp(2); s += `<circle cx="${x}" cy="${y}" r="${R}" fill="#111"/><g fill="#22d67a"><rect x="${x - 4.5}" y="${y - 9}" width="9" height="1.6"/><rect x="${x - 2.5}" y="${y - 11}" width="5" height="2.4"/><circle cx="${x}" cy="${y - 5}" r="2"/><path d="M${x - 2.5},${y - 2.5} h5 l3,5 h-2 l-1.4,-2 v5 l2.4,4 h-2.4 l-1.6,-3 l-1.6,3 h-2.4 l2.4,-4 v-5 l-1.4,2 h-2 z"/></g>`; }
    });
    return svg(s, 'Traffic light');
  });

  // =====================================================================================
  // ROAD LINES:  po-road   a: { e: edge colours e.g. 'Y' or 'WR', m: centre colours e.g. 'W', 'WY', 'BWR', ms: centre style, es: edge style }
  // =====================================================================================
  const LC = { W: '#f4f4f0', Y: '#ffcf1f', R: '#d8282e', B: '#2368d8', O: '#ff8a1c', G: '#27a04a' };
  A.add('po-road', a => {
    const vx = 100, vy = 22, road = '#55585d';
    const at = (f, t) => [vx + (10 + 180 * f - vx) * t, vy + (150 - vy) * t];
    const quad = (fa, fb, t0, t1, fill) => `<polygon points="${[at(fa, t0), at(fb, t0), at(fb, t1), at(fa, t1)].map(q => q.map(f1).join(',')).join(' ')}" fill="${fill}"/>`;
    const line = (f, c, st, wd = .011) => {
      if (st === 'dash') { let s = ''; for (let z = 1.1; z < 16; z += 1.6) { const t0 = Math.min(1, 1 / z), t1 = 1 / (z + .8); if (t1 < .06) break; s += quad(f - wd, f + wd, t1, t0, c); } return s; }
      return quad(f - wd, f + wd, .06, 1, c);
    };
    let marks = '';
    const ms = a.ms || 'dash', m = a.m || '';
    if (m) {
      if (ms === 'double') marks += line(.485, LC[m], 'solid') + line(.515, LC[m], 'solid');
      else if (ms === 'triple') marks += line(.47, LC[m], 'solid') + line(.5, LC[a.m2 || m], 'dash') + line(.53, LC[m], 'solid');
      else marks += [...m].map((c, i) => line(.5 + (i - (m.length - 1) / 2) * .034, LC[c], m.length > 1 && i === 0 ? 'solid' : ms)).join('');
    }
    if (a.e) { const es = a.es || 'solid'; [.06, .94].forEach((f, side) => { [...a.e].forEach((c, i) => { marks += line(side ? f + i * .03 : f - i * .03, LC[c], i ? 'solid' : es); }); }); }
    const sky = '<rect width="200" height="30" fill="#a9cbe6"/>', verge = '<rect y="26" width="200" height="124" fill="#7c9a5c"/>';
    return svg(sky + verge + `<polygon points="${at(-.03, 1).map(f1).join(',')} ${at(1.03, 1).map(f1).join(',')} ${at(1.03, .06).map(f1).join(',')} ${at(-.03, .06).map(f1).join(',')}" fill="${road}"/>` + marks, 'Road lines');
  });

  // =====================================================================================
  // SNOW SCENES:  po-snow   a: { k: 'road'|'indoor'|'peak'|'island' }
  // =====================================================================================
  A.add('po-snow', a => {
    let s = '';
    const tree = (x, y, h) => `<rect x="${x - 1.5}" y="${y - 4}" width="3" height="5" fill="#4a3426"/><polygon points="${x},${f1(y - h)} ${f1(x + h * .34)},${y - 3} ${f1(x - h * .34)},${y - 3}" fill="#2d4a38"/><path d="M${f1(x - h * .12)},${f1(y - h * .66)} l${f1(h * .12)},-4 l${f1(h * .12)},4 M${f1(x - h * .22)},${f1(y - h * .36)} l${f1(h * .1)},-3 l${f1(h * .1)},3 M${f1(x + h * .04)},${f1(y - h * .3)} l${f1(h * .1)},-3 l${f1(h * .1)},3" stroke="#f4f7fa" stroke-width="2.4" fill="none"/>`;
    if (a.k === 'road') s = `<rect width="200" height="150" fill="#cdd8e2"/><polygon points="0,70 50,40 90,62 140,30 200,60 200,150 0,150" fill="#eef2f6"/><polygon points="80,150 120,150 104,66 96,66" fill="#8b9096"/><path d="M96,66 L82,150 M104,66 L118,150" stroke="#fff" stroke-width="5"/>` + [[30, 110, 40], [52, 96, 30], [160, 112, 44], [140, 92, 28], [180, 96, 32]].map(t => tree(...t)).join('');
    if (a.k === 'indoor') s = `<rect width="200" height="150" fill="#3b4250"/><path d="M0,30 Q100,-10 200,30 L200,40 Q100,0 0,40 Z" fill="#5b6576"/>` + [30, 70, 110, 150, 190].map(x => `<circle cx="${x}" cy="${f1(26 - Math.abs(100 - x) * .12)}" r="3" fill="#fffbe0"/>`).join('') + `<polygon points="0,150 0,95 200,55 200,150" fill="#f2f5f8"/><path d="M40,140 L150,72" stroke="#6b7480" stroke-width="2"/><g fill="#e05a3a"><circle cx="70" cy="118" r="3"/><circle cx="110" cy="96" r="3"/></g><rect x="0" y="146" width="200" height="4" fill="#2a2f38"/>`;
    if (a.k === 'peak') s = `<rect width="200" height="150" fill="#9ec7ea"/><polygon points="20,120 100,22 180,120" fill="#7a6b5a"/><polygon points="78,49 100,22 122,49 112,44 104,52 94,44 86,52" fill="#fff"/><rect y="110" width="200" height="40" fill="#5b8f3c"/>` + [[30, 132], [170, 136]].map(([x, y]) => `<path d="M${x},${y} q2,-24 0,-34" stroke="#6b4a2e" stroke-width="3" fill="none"/><path d="M${x},${y - 34} q-14,-2 -18,8 M${x},${y - 34} q14,-2 18,8 M${x},${y - 34} q-8,-10 -16,-8 M${x},${y - 34} q8,-10 16,-8" stroke="#2e7d32" stroke-width="3.5" fill="none"/>`).join('');
    if (a.k === 'island') s = `<rect width="200" height="150" fill="#b9c6d0"/><polygon points="0,90 40,40 80,70 120,30 170,66 200,52 200,110 0,110" fill="#f3f6f8"/><polygon points="40,40 52,56 30,54" fill="#8a96a0"/><rect y="104" width="200" height="46" fill="#4f6d80"/><path d="M0,112 h200" stroke="#dfe8ee" stroke-width="2"/>` + [[70, 100], [80, 101], [90, 99]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3" ry="6" fill="#222"/><ellipse cx="${x}" cy="${y + 1}" rx="1.8" ry="4" fill="#fff"/>`).join('');
    return svg(s, 'Snow coverage');
  });

  // =====================================================================================
  // DECK 1: Utility poles (structure: material, holes, frames, tops)
  // =====================================================================================
  const pole = o => canon({ t: 'po-pole', ...o });
  const it = (c, art, n, tier = 1) => ({ c, art, n, tier });
  const WOOD_PIN = pole({ m: 'wood', top: 'pin' }), WOOD_T3 = pole({ m: 'wood', top: 'T3' }), WOOD_H = pole({ m: 'wood', fr: 'H' });
  const CON_T3 = pole({ m: 'con', top: 'T3' }), CON_TT = pole({ m: 'con', top: 'TT' }), STEEL_T3 = pole({ m: 'steel', top: 'T3' });
  const LAT = pole({ m: 'lat', top: 'T3' }), US = pole({ m: 'wood', top: 'T4', x: ['can'] }), LAMP = pole({ m: 'con', top: 'T3', x: ['lamp'] });
  const FR = pole({ m: 'sq', ind: { n: 9, f0: .12, f1: .92 }, top: 'V' }), STRUT = pole({ m: 'con', fr: 'strut', top: 'T3' }), STUB = pole({ m: 'wood', fr: 'stub', top: 'pin' });
  const TWIN = pole({ m: 'con', fr: 'twin', top: 'T3' }), WOOD_A = pole({ m: 'wood', fr: 'A', top: 'T3' }), WOOD_STRUT = pole({ m: 'wood', fr: 'strut', top: 'T3' });
  const PL = pole({ m: 'con', holes: { n: 10, r: 2.6, f0: .1, f1: .82 }, top: 'T3' }), CON_V = pole({ m: 'con', top: 'V' }), TANGLE = pole({ m: 'con', top: 'TT', x: ['tangle'] });
  const SQ_HOLES = pole({ m: 'sq', holes: { n: 15, r: 1.6, f0: .04, f1: .96 }, top: 'T3' }), HANG = pole({ m: 'con', top: 'hang' });

  const poleItems = [
    // ---- Africa ----
    it('bw', WOOD_T3, 'Botswana: wooden poles with one steel crossarm and three insulators, very plain.'),
    it('za', WOOD_T3, 'South Africa: treated wooden poles with a single crossarm are the standard (Western Cape included).'),
    it('rw', WOOD_T3, 'Rwanda: tall wooden poles with a steel crossarm, much like southern Africa.', 2),
    it('za', pole({ m: 'steel', top: 'TT' }), 'South Africa: galvanised steel poles with two crossarms appear along bigger roads.', 3),
    it('sz', pole({ m: 'wood', top: 'same' }), 'Eswatini: simple wooden poles with the insulators all on one side.'),
    it('ls', pole({ m: 'wood', top: 'pin', lean: 7 }), 'Lesotho: thin wooden poles, often leaning, with hardly any fittings.'),
    it('gh', CON_T3, 'Ghana: round concrete poles with a crossarm are the norm.'),
    it('gh', WOOD_PIN, 'Ghana: plain wooden poles on smaller rural lines.', 2),
    it('ke ug', pole({ m: 'wood', top: 'TT' }), 'Kenya and Uganda: wooden poles carrying two stacked crossarms.'),
    it('ml', STEEL_T3, 'Mali: thin grey metal poles with a crossarm on top.'),
    it('ml', WOOD_PIN, 'Mali: rough wooden poles in villages.', 2),
    it('ng', LAMP, 'Nigeria: concrete poles with a crossarm and a street lamp bolted on.'),
    it('gh sn', LAMP, 'Ghana and Senegal: street lamps hung on concrete power poles are common in towns.', 2),
    it('sn', FR, 'Senegal: French-style rectangular concrete poles with ladder-like recesses.'),
    it('mg', FR, 'Madagascar: French-style concrete poles too.', 2),
    it('st', CON_T3, 'São Tomé and Príncipe: concrete poles with a simple T crossarm.'),
    it('st', CON_V, 'São Tomé and Príncipe: some poles carry a V-shaped bracket.', 2),
    it('tn', LAT, 'Tunisia: thin steel lattice poles are typical.'),
    // ---- Asia ----
    it('bd', pole({ m: 'sq', top: 'TT', x: ['tangle'] }), 'Bangladesh: slim square concrete poles with stacked crossarms and lots of cables.'),
    it('bt', STEEL_T3, 'Bhutan: galvanised steel tube poles with crossarms.'),
    it('bt', CON_T3, 'Bhutan: concrete poles appear too.', 2),
    it('kh', CON_TT, 'Cambodia: tall round concrete poles with two or more crossarms.'),
    it('cn', CON_TT, 'China: concrete poles with stacked crossarms.'),
    it('sg cx', pole({ m: 'steel', top: 'lamp' }), 'Singapore and Christmas Island: power lines are mostly buried, so the poles you see are lamp posts.', 3),
    it('hk', WOOD_H, 'Hong Kong: rural lines run on pairs of wooden poles joined at the top.', 2),
    it('in', pole({ m: 'sq', top: 'V' }), 'India: rectangular concrete poles topped with a V-shaped bracket.'),
    it('in', LAT, 'India: thin steel lattice poles are also common.', 2),
    it('id', STEEL_T3, 'Indonesia: grey steel tube poles with a crossarm (Bali included).'),
    it('jp', pole({ m: 'con', top: 'TT', x: ['tangle', 'can'] }), 'Japan: smooth grey concrete poles loaded with wires, crossarms and transformer cans.'),
    it('jo lb la', LAT, 'Jordan, Lebanon and Laos: steel lattice poles are a common sight.'),
    it('kz', pole({ m: 'con', fr: 'X', top: 'T3' }), 'Kazakhstan: two concrete poles braced with an X, a classic in the steppe.'),
    it('kz ru', STRUT, 'Kazakhstan and Russia: concrete poles propped up by a leaning strut.'),
    it('kz', CON_TT, 'Kazakhstan: tall concrete poles with two crossarms.', 2),
    it('kg', CON_T3, 'Kyrgyzstan: plain round concrete poles with a crossarm.'),
    it('my', CON_T3, 'Malaysia: round concrete poles with a crossarm (look for the black plate too).', 2),
    it('om', pole({ m: 'wood', c: 'DW', fr: 'H' }), 'Oman: dark wooden H-frames, two poles joined by a beam.'),
    it('om', pole({ m: 'wood', c: 'DW', fr: 'H3' }), 'Oman: three dark wooden poles in a row under one beam.'),
    it('om', pole({ m: 'dark', top: 'T3' }), 'Oman: single dark wooden poles are also used.', 2),
    it('ph vn', TANGLE, 'Philippines and Vietnam: concrete poles with a big tangle of cables.'),
    it('ru', STUB, 'Russia: an old wooden pole bolted onto a short concrete stub.'),
    it('kr', pole({ m: 'con', top: 'spike' }), 'South Korea: a sharp spike on the very top of the pole.'),
    it('lk', pole({ m: 'con', holes: { n: 5, r: 3, f0: .55, f1: .95 }, top: 'T3' }), 'Sri Lanka: see-through holes only on the lower part of the pole.'),
    it('tw', pole({ m: 'con', top: 'TT', x: ['can'] }), 'Taiwan: concrete poles with crossarms and transformer cans (check the base for stripes).', 2),
    it('th be', SQ_HOLES, 'Thailand and Belgium: square concrete poles with a line of small holes all the way up.'),
    it('th', CON_TT, 'Thailand: tall concrete poles with several crossarms.', 2),
    // ---- Europe ----
    it('al', CON_T3, 'Albania: concrete poles with a crossarm.'),
    it('al', CON_V, 'Albania: some poles have a V-shaped top.', 2),
    it('at', HANG, 'Austria: concrete poles with a long crossarm and hanging insulator strings.'),
    it('at', pole({ m: 'con', fr: 'H', x: ['tbox'] }), 'Austria (northern Tyrol): a concrete frame with a transformer on a platform.', 2),
    it('at', STRUT, 'Austria: concrete poles with a strut.', 2),
    it('at', WOOD_PIN, 'Austria: plain wooden poles in villages.', 2),
    it('be', pole({ m: 'steel', top: 'V' }), 'Belgium: metal poles with a V-shaped top.', 2),
    it('ba rs', CON_T3, 'Bosnia and Serbia: round concrete poles with a crossarm.'),
    it('bg', pole({ m: 'eiffel', top: 'T3' }), 'Bulgaria: steel lattice poles splayed at the bottom like a mini Eiffel Tower.'),
    it('bg', CON_T3, 'Bulgaria: concrete poles are common too.', 2),
    it('cy gr', WOOD_T3, 'Cyprus and Greece: wooden poles with a steel T crossarm.'),
    it('gr', CON_T3, 'Greece: some concrete poles.', 3),
    it('cz sk', TWIN, 'Czechia and Slovakia: round concrete poles, often standing in pairs.'),
    it('cz', LAT, 'Czechia: lattice poles on some lines.', 3),
    it('ee lv', WOOD_A, 'Estonia and Latvia: two wooden poles leaning together in an A-frame.'),
    it('ee lv', WOOD_STRUT, 'Estonia and Latvia: wooden poles with a supporting strut.'),
    it('ee fo', WOOD_PIN, 'Estonia and the Faroe Islands: simple wooden poles.', 2),
    it('fr', FR, 'France: rectangular concrete poles with ladder-like recesses (not holes).'),
    it('fr', WOOD_PIN, 'France: wooden poles (look for the small blue tag).', 2),
    it('ge', pole({ m: 'sq', top: 'T3' }), 'Georgia: square concrete poles.'),
    it('de nl', WOOD_PIN, 'Germany and the Netherlands: overhead lines are rare; when you see any, they are on thin wooden poles.', 3),
    it('hu', pole({ m: 'con', holes: { n: 13, r: 2.8, f0: .08, f1: 1.02 }, top: 'T3' }), 'Hungary: big holes all the way down to the ground.'),
    it('hu pl', STUB, 'Hungary and Poland: wooden poles strapped to a concrete stub.', 2),
    it('is li se', WOOD_H, 'Iceland, Liechtenstein and Sweden: wooden H-frames for bigger lines.'),
    it('ie', WOOD_T3, 'Ireland: wooden poles with a crossarm.'),
    it('ie', WOOD_H, 'Ireland: wooden H-frames, mainly in the south.', 2),
    it('ie', pole({ m: 'wood', fr: 'A', x: ['can'] }), 'Ireland: an A-frame of two wooden poles holding a transformer.', 2),
    it('it', pole({ m: 'con', holes: { n: 7, r: 2.4, sh: 'rect', f0: .1, f1: .8 }, top: 'box' }), 'Italy: concrete poles with rectangular openings and a box-shaped top frame.'),
    it('it', TWIN, 'Italy: pairs of concrete poles also appear.', 2),
    it('xk', pole({ m: 'white', top: 'T3' }), 'Kosovo: white-painted poles.', 2),
    it('lv', pole({ m: 'wood', top: 'hooks' }), 'Latvia: insulators on curved hooks, alternating sides.'),
    it('lt', pole({ m: 'sq', top: 'grid' }), 'Lithuania: square concrete poles with insulators in a small grid.'),
    it('lt', STRUT, 'Lithuania: concrete poles with a strut.', 2),
    it('lu', pole({ m: 'h', top: 'hang' }), 'Luxembourg: grey H-section poles with a long crossarm and hanging insulators.'),
    it('mt', CON_T3, 'Malta: the few overhead lines use concrete poles.', 3),
    it('me', LAMP, 'Montenegro: concrete poles doubling as lamp posts.', 2),
    it('mk', PL, 'North Macedonia: concrete poles with a column of holes.'),
    it('no', pole({ m: 'wood', fr: 'H', x: ['tbox'] }), 'Norway: wooden H-frame with a transformer on a platform.'),
    it('no', WOOD_PIN, 'Norway: plain wooden poles.'),
    it('pl', PL, 'Poland: the column of holes stops well above the ground.'),
    it('pt', pole({ m: 'sq', holes: { n: 8, r: 2.6, sh: 'sq', f0: .15, f1: .85 }, top: 'T3' }), 'Portugal: concrete poles with square holes.'),
    it('ro', pole({ m: 'con', w: 17, holes: { n: 12, r: 3, f0: .1, f1: 1.02 }, base: { c: 'W', h: .14 }, bands: [[.55, .6, 'Y']] }), 'Romania: thick holey pole with a white-painted base and a yellow mark.'),
    it('ro', pole({ m: 'con', top: 'star' }), 'Romania: crossed arms holding four insulators, like a star.', 2),
    it('ro', pole({ m: 'dark', top: 'TT' }), 'Romania: dark wooden poles with stacked crossarms.', 3),
    it('sm', pole({ m: 'con', top: 'T3', x: ['box'] }), 'San Marino: concrete poles with a grey box attached.', 2),
    it('sm at', LAT, 'San Marino and Austria: lattice poles appear on some lines.', 3),
    it('si', pole({ m: 'con', fr: 'H' }), 'Slovenia: two concrete poles joined into an H-frame.'),
    it('si', pole({ m: 'con', top: 'T3', x: ['can'] }), 'Slovenia: concrete poles with a transformer.', 2),
    it('si', WOOD_PIN, 'Slovenia: wooden poles.', 2),
    it('es', CON_V, 'Spain: concrete poles with a V-shaped bracket.'),
    it('es', STEEL_T3, 'Spain: metal poles.', 2),
    it('se', WOOD_PIN, 'Sweden: plain wooden poles.'),
    it('ch', WOOD_PIN, 'Switzerland: wooden poles are the most common.'),
    it('ch', CON_V, 'Switzerland: thick concrete poles with a V-shaped top.', 2),
    it('tr', pole({ m: 'steel', holes: { n: 6, r: 2.8, sh: 'rect', f0: .2, f1: .9 }, top: 'T3' }), 'Turkey: metal poles with large holes.'),
    it('tr', pole({ m: 'steel', rungs: { n: 10, f0: .15, f1: .75, c: 'R' }, top: 'T3' }), 'Turkey: metal poles with red climbing rungs.', 2),
    it('tr', pole({ m: 'white', top: 'V' }), 'Turkey: white poles with a V-shaped top.', 2),
    it('ua', STUB, 'Ukraine: wooden poles on concrete stubs.', 2),
    // ---- North America ----
    it('us ca', US, 'USA and Canada: tall wooden poles with long crossarms and grey barrel transformers.'),
    it('cr do gt pa', CON_T3, 'Costa Rica, Dominican Republic, Guatemala and Panama: concrete poles with a crossarm.'),
    it('cw', WOOD_PIN, 'Curaçao: wooden poles.', 2),
    it('gl', pole({ m: 'steel', top: 'lamp' }), 'Greenland: almost no overhead lines, just lamp posts.', 3),
    it('mx', pole({ m: 'oct', top: 'cross' }), 'Mexico: octagonal concrete poles with a cross-shaped top.'),
    it('mx', US, 'Mexico: US-style wooden poles in the north.', 2),
    it('pm', CON_T3, 'Saint Pierre and Miquelon: concrete poles.', 3),
    it('pr', pole({ m: 'sq', top: 'T4' }), 'Puerto Rico: square concrete poles with a long crossarm.'),
    // ---- Oceania ----
    it('au', pole({ m: 'stobie', top: 'T3' }), 'Australia: the Stobie pole, two steel beams filled with concrete (mainly South Australia).'),
    it('au', WOOD_T3, 'Australia: wooden poles with a crossarm (check for tags).'),
    it('gu', pole({ m: 'con', top: 'T4', x: ['can'] }), 'Guam: typhoon-proof concrete poles with US-style hardware.'),
    it('nz', CON_T3, 'New Zealand: concrete poles with a crossarm (look for a possum band on wooden ones).'),
    it('pn', WOOD_PIN, 'Pitcairn Islands: a few wooden poles.', 3),
    // ---- South America ----
    it('ar bo', pole({ m: 'con', top: 'alt' }), 'Argentina and Bolivia: insulators on short arms alternating left and right.'),
    it('ar', TWIN, 'Argentina: pairs of concrete poles.', 2),
    it('ar', pole({ m: 'dark', top: 'T3' }), 'Argentina: dark wooden poles.', 3),
    it('bo py co ec', CON_T3, 'Bolivia, Paraguay, Colombia and Ecuador: round concrete poles with a crossarm.', 2),
    it('br', pole({ m: 'h', holes: { n: 6, r: 1.6, f0: .04, f1: .32 }, top: 'T3' }), 'Brazil: H-section concrete poles with a recessed face and small holes near the top.'),
    it('cl', pole({ m: 'sq', tp: .4, ind: { n: 5, f0: .3, f1: .9 }, holes: { n: 3, r: 1.2, f0: .04, f1: .2 }, top: 'T3' }), 'Chile: tapering square pole with long recesses and tiny pinholes high up.'),
    it('ec', pole({ m: 'con', ind: { n: 14, f0: .1, f1: .95 }, top: 'T3' }), 'Ecuador: concrete poles covered in short step-like indents.'),
    it('pe', pole({ m: 'con', top: 'same', base: { c: 'K', h: .16 } }), 'Peru: insulators all on one side, and a dark painted base.'),
    it('uy', pole({ m: 'con', top: 'tri' }), 'Uruguay: three insulators pointing straight up, like a trident.'),
  ];
  FM_CLUE_SET({
    id: 'poles', name: 'Utility poles', section: 'Poles & bollards', icon: '┼',
    desc: 'Pole material, holes, frames and the hardware on top: power poles say a lot.',
    guessQ: 'Which country has poles like this?', spotQ: 'Which pole would you see in {c}?',
    items: poleItems,
  });

  // =====================================================================================
  // DECK 2: Pole markings (close-ups of paint, sleeves, tags and plates)
  // =====================================================================================
  const base = o => canon({ t: 'po-base', ...o });
  const YK_FULL = base({ m: 'con', d: { c1: 'K', c2: 'Y', f0: .3, f1: 1 } });
  const markItems = [
    it('jp tw', YK_FULL, 'Japan and Taiwan: a yellow-and-black diagonal striped sleeve going right down to the ground.'),
    it('th', YK_FULL, 'Thailand: yellow and black diagonal stripes at the bottom of some poles.', 2),
    it('jp', base({ m: 'con', d: { c1: 'K', c2: 'Y', f0: .2, f1: 1, r: 1 } }), 'Japan: yellow-black sleeve with round white reflectors on it.', 2),
    it('kr', base({ m: 'con', d: { c1: 'K', c2: 'Y', f0: .15, f1: .7 } }), 'South Korea: the yellow-black stripes stop well above the ground.'),
    it('tw', base({ m: 'con', d: { c1: 'W', c2: 'Y', f0: .2, f1: 1 } }), 'Taiwan: yellow-and-white diagonal stripes.', 2),
    it('th', base({ m: 'dark', b: [[.3, .48, 'OR'], [.48, .56, 'W'], [.56, .74, 'OR']] }), 'Thailand: dark poles with orange and white reflective bands.', 2),
    it('in il', base({ m: 'con', b: [[.15, .3, 'K'], [.3, .45, 'W'], [.45, .6, 'K'], [.6, .75, 'W'], [.75, .9, 'K'], [.9, 1, 'W']] }), 'India and Israel: black-and-white painted bands on roadside poles.'),
    it('id', base({ m: 'con', b: [[.3, .45, 'R'], [.45, .6, 'W'], [.6, .75, 'R'], [.75, .9, 'W']] }), 'Indonesia: poles painted red and white like the flag.', 2),
    it('ph', base({ m: 'con', b: [[.25, .4, 'BL'], [.4, .55, 'R'], [.55, .7, 'Y'], [.7, .85, 'W']] }), 'Philippines: poles painted in bright bands of blue, red, yellow and white.'),
    it('ph', base({ m: 'con', b: [[.3, .45, 'Y'], [.45, .6, 'K'], [.6, .75, 'Y'], [.75, .9, 'K']] }), 'Philippines: yellow and black bands also appear.', 2),
    it('co', base({ m: 'con', b: [[.4, .6, 'Y'], [.6, .72, 'BL'], [.72, .84, 'R']] }), 'Colombia: bases painted in the flag colours, yellow, blue and red.'),
    it('co', base({ m: 'con', b: [[.45, .55, 'BL'], [.55, .62, 'OR']] }), 'Colombia: a blue band with orange on grey concrete.', 2),
    it('do', base({ m: 'con', b: [[.35, .5, 'BL'], [.5, 1, 'Y']] }), 'Dominican Republic: poles painted yellow with a blue band.', 2),
    it('gt', base({ m: 'con', c: 'G' }), 'Guatemala: poles painted solid green (party colours).', 2),
    it('gt', base({ m: 'con', c: 'R' }), 'Guatemala: some poles are painted solid red.', 3),
    it('pr', base({ m: 'sq', b: [[0, .4, 'OR'], [.4, .7, 'W'], [.7, 1, 'BL']] }), 'Puerto Rico: square poles painted in blocks of colour near the base.', 2),
    it('pr', base({ m: 'sq', c: 'PU', b: [[.7, 1, 'CR']] }), 'Puerto Rico: dark red poles with a beige base.', 3),
    it('pe uy', base({ m: 'con', b: [[.55, 1, 'DG']] }), 'Peru and Uruguay: the lower part of the pole is painted dark.', 2),
    it('ua ru', base({ m: 'sq', b: [[.45, 1, 'W']] }), 'Ukraine and Russia: concrete poles with the bottom painted white.'),
    it('my', base({ m: 'con', k: [['plate', .4]] }), 'Malaysia: a black plate with white lettering on the pole.'),
    it('gb', base({ m: 'wood', k: [['sign-y', .35]] }), 'UK: wooden pole with a yellow "danger of death" sign.'),
    it('ie', base({ m: 'wood', k: [['sticker', .4, 'Y']] }), 'Ireland: plain wooden pole with a small yellow sticker.', 2),
    it('fr', base({ m: 'wood', k: [['tag', .4, 'BL']] }), 'France: wooden poles carry a small blue square tag.'),
    it('nz', base({ m: 'wood', k: [['band-s', .45]] }), 'New Zealand: a shiny metal band stops possums climbing the pole.', 2),
    it('au', base({ m: 'wood', k: [['lett', .25, 'H SV']] }), 'Australia: white tags with red letters (H, SV, HR) point to hydrants and valves nearby.'),
    it('us', base({ m: 'wood', k: [['strips', .45, 'Y']] }), 'United States (mostly California): yellow reflective strips on the pole.', 2),
  ];
  FM_CLUE_SET({
    id: 'po-marks', name: 'Pole markings', section: 'Poles & bollards', icon: '🦓',
    desc: 'Up close: painted bands, striped sleeves, tags and plates on the bottom of the pole.',
    guessQ: 'Which country marks its poles like this?', spotQ: 'Which pole marking would you see in {c}?',
    items: markItems,
  });

  // =====================================================================================
  // DECK 3: Traffic lights
  // =====================================================================================
  const tl = o => canon({ t: 'po-light', ...o });
  const BLACK = tl({ h: 'K', vis: 1 }), WRECT = tl({ h: 'K', bp: 'K', bc: 'W', sh: 'rect' }), WROUND = tl({ h: 'K', bp: 'K', bc: 'W', sh: 'round' }), WOVAL = tl({ h: 'K', bp: 'K', bc: 'W', sh: 'oval' });
  const YBORD = tl({ h: 'K', bp: 'K', bc: 'Y', sh: 'rect' }), YH = tl({ h: 'Y' }), YHZ = tl({ h: 'Y', o: 'h' }), GHZ = tl({ h: 'GR', o: 'h' }), KHZ = tl({ h: 'K', o: 'h' });
  const DGH = tl({ h: 'DG' }), GGH = tl({ h: 'GG' }), CRH = tl({ h: 'CR' }), SIH = tl({ h: 'SI' }), CD = tl({ h: 'K', x: ['cd'], led: 1 });
  const lightItems = [
    // Africa
    it('za ls sz na', WOVAL, 'Southern Africa: black backplate with a white border and fully rounded ends.'),
    it('bw', tl({ h: 'K', bp: 'K', bc: 'W', sh: 'oval', x: ['side'] }), 'Botswana: South African style with an extra arrow module beside it.'),
    it('ng', tl({ h: 'K', bp: 'K', bc: 'W', sh: 'rect', x: ['cd'] }), 'Nigeria: white-bordered backplate with a countdown timer on top.'),
    it('eg', tl({ h: '#9c9384', vis: 1 }), 'Egypt: beige-grey housings with visors and no backplate.'),
    it('gh ke sn la lb mo ph sg vn bd in', BLACK, 'Plain black housings with visors and no backplate: common across Africa and Asia.', 2),
    it('rw', tl({ h: 'GR', on: 'ga', x: ['cdm'] }), 'Rwanda: grey LED signals with a countdown in the middle and arrow lamps.'),
    it('ug', tl({ h: 'GR', o: 'h', x: ['abox'] }), 'Uganda: horizontal grey lights with a separate green arrow box underneath.'),
    // Asia
    it('kh np mn tw', GHZ, 'Horizontal grey lights: Cambodia, Nepal, Mongolia and Taiwan.'),
    it('kr th', KHZ, 'South Korea and Thailand: horizontal black lights.'),
    it('cx', tl({ h: 'K', bp: 'K', bc: 'W', sh: 'rect', x: ['side'] }), 'Christmas Island: Australian-style white-bordered lights with a second column.', 2),
    it('hk', tl({ h: 'K', bp: 'K', bc: 'W', sh: 'round', on: 'ga' }), 'Hong Kong: white-bordered rounded backplate with arrow lamps.'),
    it('hk jo ad', tl({ h: 'K', vis: 1, on: 'ga' }), 'Black housing with a green arrow lamp: Hong Kong, Jordan, Andorra.', 2),
    it('id', SIH, 'Indonesia: light grey housings.', 2),
    it('il jo qa lk ie im gb', WRECT, 'Black with a white-bordered rectangular backplate: Israel, Jordan, Qatar, Sri Lanka, Ireland, Isle of Man, UK.'),
    it('jp', tl({ h: 'SI', o: 'h', x: ['jsign'] }), 'Japan: flat horizontal silver lights, often with a blue sign for push-button signals.'),
    it('jp', tl({ h: 'SI', vis: 1, x: ['pill'] }), 'Japan: vertical rounded lights in snowy regions.', 2),
    it('kz', tl({ h: 'K', bp: 'Y' }), 'Kazakhstan: a bright yellow backplate.'),
    it('kz cr', CD, 'Kazakhstan and Costa Rica: a red countdown display above the lights.'),
    it('kz', tl({ h: 'K', o: 'h', bp: 'K', bc: 'W', sh: 'rect' }), 'Kazakhstan: horizontal lights with a white-bordered backplate.', 2),
    it('kg', tl({ h: 'GR', x: ['cdm'] }), 'Kyrgyzstan: a countdown in place of the amber light.'),
    it('my al ae us', DGH, 'Dark green housings: Malaysia, Albania, UAE and parts of the USA.'),
    it('om ru es', CRH, 'Cream or off-white housings: Oman, Russia and Spain.'),
    it('tw', tl({ h: 'K', led: 1, on: 'g' }), 'Taiwan: vertical lights with dotted LED lamps.', 2),
    it('th ae', WROUND, 'Thailand and UAE: a rounded white border also appears.', 2),
    // Europe
    it('at li lt fi au nz cl', WROUND, 'White-bordered backplate with rounded corners: Austria, Liechtenstein, Lithuania, Finland, Australia, NZ, Chile.'),
    it('at by cz dk ee fr hr hu is lv mc me no ro si sk se ua br co ec gu pa pr ar', BLACK, 'Plain black lights without a backplate: very common in Europe and the Americas.'),
    it('be gr it ba', GGH, 'Grey-green housings: Belgium, Greece, Italy, Bosnia.'),
    it('bg ca vi', YBORD, 'Black backplate with a yellow border: Bulgaria, Canada, US Virgin Islands.'),
    it('pl mk rs ge pt tr gi mt je bo', SIH, 'Silver-grey housings: Poland, North Macedonia, Serbia, Georgia, Portugal, Turkey and others.'),
    it('de', tl({ h: 'K', vis: 1, x: ['ampel'] }), 'Germany: the East German "Ampelmännchen" with a hat on pedestrian lights.', 2),
    it('nl', tl({ h: 'GR', bp: 'K', bc: 'W', sh: 'oval', x: ['num'] }), 'Netherlands: oval backplate with a white border and a signal number underneath.'),
    it('cw', tl({ h: 'K', bp: 'K', bc: 'W', sh: 'oval', x: ['numtop'] }), 'Curaçao: Dutch-style oval backplate with a number on top.'),
    it('ch', tl({ h: 'K', bp: 'K', bc: 'W', sh: 'rect', on: 'ga' }), 'Switzerland: white-bordered lights with arrow lamps.', 2),
    // Americas
    it('ca us mp pe ec py uy ar', YH, 'Yellow housings: very common in North and South America.'),
    it('ca', tl({ h: 'Y', bp: 'K', x: ['big'] }), 'Canada: yellow housings with a black backplate and a bigger red lamp.'),
    it('ca pe bo', YHZ, 'Horizontal yellow lights: Canada, Peru, Bolivia.', 2),
    it('py', tl({ h: 'Y', bp: 'K', bc: 'W', sh: 'rect' }), 'Paraguay: yellow housing on a black, white-bordered backplate.'),
    it('bm', tl({ h: 'DG', x: ['solar'] }), 'Bermuda: green signals with a solar panel on top.', 2),
    it('us', GHZ, 'United States: horizontal lights in Texas and the south.', 2),
    it('au', tl({ h: 'K', o: 'h', x: ['peds'] }), 'Australia: flashing lights under a yellow pedestrian sign.', 3),
  ];
  FM_CLUE_SET({
    id: 'po-lights', name: 'Traffic lights', section: 'Roads & driving', icon: '🚦',
    desc: 'Housing colour, backplates, borders, countdowns and arrangement.',
    guessQ: 'Which country uses traffic lights like this?', spotQ: 'Which traffic light would you see in {c}?',
    items: lightItems,
  });

  // =====================================================================================
  // DECK 4: Road lines (takes over 'lines')
  // =====================================================================================
  const rd = (e, m, o = {}) => canon({ t: 'po-road', e, m, ...o });
  const YW = rd('Y', 'W'), WW = rd('W', 'W'), WY = rd('W', 'Y'), YY = rd('Y', 'Y'), WWY = rd('W', 'WY');
  const lineItems = [
    ...'au bw cl sz fr gi hu in ie im il je jo kz ls lt my mx me na np nz ng om ps pt ru sg za es lk ch tr ae gb'.split(' ').map(c => it(c, YW, 'Yellow edge lines with a white centre line.', /^(za|bw|ls|sz|na|ie|il|jo|ae|ng|in|lk|np|ps|je|im|gi|gb|nz|au|om|my|sg)$/.test(c) ? 1 : 2)),
    ...'al ad ar au at bd be bt bo ba br bg cl cx hr cw cy cz dk eg ee fo fi fr ge de gh gi gr gl hu is in id im it jp kz ke xk kg la lv li lt lu mg my mt mx mc mn me nl nz mk pe ph pl pt qa ro ru rw re sm sn rs sg sk si kr es lk se ch st tn tr ug ua gb uy vn'.split(' ').map(c => it(c, WW, 'All-white lines: the most common pattern outside the Americas.', /^(gb|ie|lk|kr|ph|ar|br|tr|uy|cl|mx|nz|au|in|id|my|sg|gi|im)$/.test(c) ? 2 : 1)),
    ...'al as ar at bo br kh ca cl co cr do ec fi gr gu gt id jp ke lb mx nz mp no pa py pe ph pr qa ru rw kr es tw th tn tr ug us vn'.split(' ').map(c => it(c, WY, 'White edges with a yellow centre line.', /^(al|at|fi|gr|id|jp|ke|nz|qa|ru|rw|es|tn|tr|ug|vn|ar|cl|br|ph|mx)$/.test(c) ? 2 : 1)),
    ...'au br cl in id nz mk om ro kr tw tr ae'.split(' ').map(c => it(c, YY, 'Yellow edges and a yellow centre line.', 2)),
    ...'ar fi fr jp nz ph tr uy vn'.split(' ').map(c => it(c, WWY, 'A white and a yellow line side by side in the middle.', c === 'uy' ? 1 : 2)),
    it('sz', rd('Y', 'WY'), 'Eswatini: yellow edges with a white and a yellow centre line together.', 2),
    it('nl', rd('W', 'WG'), 'Netherlands: a white and a green line in the middle.', 3),
    it('na za gb', rd('R', 'W'), 'Red edge lines with a white centre: Namibia, South Africa, UK.', 2),
    it('tw', rd('R', 'Y'), 'Taiwan: red edge lines (no parking) with a yellow centre.'),
    it('ph', rd('B', 'O'), 'Philippines: blue edges and an orange centre line.', 3),
    it('es', rd('B', 'W'), 'Spain: blue edge lines mark paid parking zones.', 2),
    it('br ph tw', rd('B', 'B'), 'Blue lines everywhere: Brazil, Philippines and Taiwan.', 3),
    it('br', rd('R', 'R'), 'Brazil: red lines, used for cycle lanes.', 3),
    it('hr', rd('WR', 'W'), 'Croatia: a red line next to the white edge line.', 3),
    it('us', rd('W', 'BWR'), 'United States: a blue, white and red centre line, a rare patriotic paint job.', 3),
    it('us', rd('WR', 'Y'), 'United States: red kerb lines beside a yellow centre.', 3),
    // line styles (dashes and doubles)
    it('us br kr tw', rd('W', 'Y', { ms: 'double' }), 'Double solid yellow centre lines: USA, Brazil, South Korea, Taiwan.'),
    it('za', rd('Y', 'W', { ms: 'triple' }), 'South Africa: a triple white centre line (solid, dashed, solid).', 2),
    it('uy', rd('W', 'Y', { ms: 'triple', m2: 'W' }), 'Uruguay: two yellow lines with white dashes in between.', 2),
    it('se fr nl ro ee', rd('W', 'W', { es: 'dash' }), 'Dashed white edge lines: Sweden, France, Netherlands, Romania, Estonia.'),
    it('dk pl gr my', rd('W', 'W', { ms: 'double' }), 'Double white centre lines: Denmark, Poland, Greece, Malaysia.'),
    it('cz it de', rd('W', ''), 'Solid white edge lines with no centre line: Czechia, Italy, Germany.'),
    it('no', rd('W', '', { es: 'dash' }), 'Norway: small roads have no centre line and dashed white edges.'),
    it('mx gt bo', rd('W', 'Y', { ms: 'solid' }), 'A single unbroken yellow centre line: Mexico, Guatemala, Bolivia.'),
  ];
  FM_CLUE_SET({
    id: 'lines', name: 'Road lines', section: 'Roads & driving', icon: '⫼',
    desc: 'Edge and centre line colours: yellow edges, yellow centres, red or blue lines.',
    guessQ: 'Which country has road lines like this?', spotQ: 'Which road lines would you see in {c}?',
    items: lineItems,
  });

  // =====================================================================================
  // DECK 5: Snow coverage
  // =====================================================================================
  const snow = k => canon({ t: 'po-snow', k });
  const snowItems = [
    it('bg', snow('road'), 'Bulgaria: by far the country where you most often find snow on Street View.'),
    ...'ad ar au at be bo ba ca cl co hr cy cz dk ec ee fo fi fr ge de gr gl hu is in ie it jp kz xk kg lv lb lt lu mx mn np nl nz mk no pe pl pt ro sm rs sk si za kr es se ch tw tz tr ua gb us'.split(' ').map(c => it(c, snow('road'), 'Snowy roads or ski slopes show up in this country\'s coverage.', 2)),
    it('tz ec co pe bo', snow('peak'), 'Snow near the equator: only on high mountains such as Kilimanjaro and the Andes.', 3),
    it('ae', snow('indoor'), 'United Arab Emirates: the only snow is indoors, at the ski hall.', 3),
  ];
  FM_CLUE_SET({
    id: 'po-snow', name: 'Snow coverage', section: 'Landscape', icon: '❄', modes: ['guess', 'type'],
    desc: 'Where can you see snow on Street View? Bulgaria above all.',
    guessQ: 'Which of these countries has snow coverage like this?', spotQ: 'Which snow scene is from {c}?',
    items: snowItems,
  });
})();
