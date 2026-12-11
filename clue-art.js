// Simplified drawings for the Clues decks, as inline SVG strings.
// Every drawing uses a 200x150 box so options line up in a grid. They are schematic: just enough
// of the colours and shapes that matter, not photos.
var FM_CLUE_ART = (() => {
  let uid = 0;
  const C = { W: '#f2f2ee', K: '#1e1f22', R: '#d42a32', DR: '#8e1d23', O: '#ff8b1f', Y: '#ffd21f', G: '#2f7d3a', B: '#1f5fbf', GR: '#9aa1a8', WOOD: '#7a5534', CON: '#bdbab2', STEEL: '#7d8790' };
  const col = c => C[c] || c;
  const svg = (body, label) => `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img"${label ? ` aria-label="${label}"` : ''}>${body}</svg>`;
  const ground = '<ellipse cx="100" cy="134" rx="88" ry="7" fill="#5f7d4633"/>';

  // ---------- bollards (roadside guide posts) ----------
  // a: { shape, post, bands:[{y,h,c,s}], front:[{k,c,y}], back:[...] }  y/h are fractions of the post height
  const B = 130;
  const SHAPES = {
    wedge: { w: 20, T: 22 }, chunky: { w: 27, T: 28 }, flat: { w: 18, T: 24 }, thin: { w: 11, T: 20 }, round: { w: 20, T: 22 },
    roundpt: { w: 22, T: 16 }, square: { w: 20, T: 36 }, cig: { w: 14, T: 84 }, pin: { w: 18, T: 44 }, stick: { w: 6, T: 76 },
    chimney: { w: 24, T: 52 }, disc: { w: 5, T: 44 }, stone: { w: 30, T: 92 },
  };
  function postPath(shape, cx, mirror) {
    const g = SHAPES[shape], x0 = cx - g.w / 2, x1 = cx + g.w / 2, T = g.T;
    const sl = mirror ? -7 : 7;
    switch (shape) {
      case 'wedge': case 'chunky': return `M${x0},${B} L${x0},${T + Math.max(0, sl)} L${x1},${T + Math.max(0, -sl)} L${x1},${B} Z`;
      case 'round': case 'cig': case 'thin': { const r = g.w / 2; return `M${x0},${B} L${x0},${T + r} A${r},${r} 0 0 1 ${x1},${T + r} L${x1},${B} Z`; }
      case 'roundpt': return `M${x0},${B} L${x0},${T + 16} L${cx},${T} L${x1},${T + 16} L${x1},${B} Z`;
      case 'square': return `M${x0},${B} L${x0},${T + 10} L${cx},${T} L${x1},${T + 10} L${x1},${B} Z`;
      case 'stone': return `M${x0},${B} L${x0 + 5},${T} L${x1 - 5},${T} L${x1},${B} Z`;
      case 'pin': return `M${cx - 8},${B} C${cx - 15},${B - 30} ${cx - 13},${B - 52} ${cx - 6},${B - 60} C${cx - 4},${B - 66} ${cx - 8},${B - 74} ${cx - 8},${B - 78} A8,8 0 0 1 ${cx + 8},${B - 78} C${cx + 8},${B - 74} ${cx + 4},${B - 66} ${cx + 6},${B - 60} C${cx + 13},${B - 52} ${cx + 15},${B - 30} ${cx + 8},${B} Z`;
      default: return `M${x0},${B} L${x0},${T} L${x1},${T} L${x1},${B} Z`;
    }
  }
  function reflector(r, cx, g, H, T) {
    const y = T + r.y * H, w = g.w, c = col(r.c);
    const rect = (rw, rh, dx = 0) => `<rect x="${cx - rw / 2 + dx}" y="${y - rh / 2}" width="${rw}" height="${rh}" rx="1" fill="${c}"/>`;
    const dot = (dy, rr = Math.max(2.2, w * 0.17), dx = 0) => `<circle cx="${cx + dx}" cy="${y + dy}" r="${rr}" fill="${c}"/>`;
    switch (r.k) {
      case 'rect': return rect(w * 0.42, H * 0.13);
      case 'rect2': return [y - H * 0.09, y + H * 0.02].map(yy => `<rect x="${cx - w * 0.21}" y="${yy}" width="${w * 0.42}" height="${H * 0.07}" rx="1" fill="${c}"/>`).join('');
      case 'wide': return rect(w * 0.72, H * 0.1);
      case 'square': return rect(w * 0.56, w * 0.56);
      case 'strip': return rect(Math.max(2.5, w * 0.2), H * 0.2);
      case 'off': return rect(w * 0.3, H * 0.16, w * 0.22);
      case 'dot': return dot(0);
      case 'dot2': return dot(-H * 0.045, Math.max(1.8, w * 0.12)) + dot(H * 0.045, Math.max(1.8, w * 0.12));
      case 'dots3': return dot(-H * 0.07, w * 0.14) + dot(0, w * 0.14) + dot(H * 0.07, w * 0.14);
      case 'ring': return `<rect x="${cx - w / 2}" y="${y - H * 0.05}" width="${w}" height="${H * 0.1}" fill="${c}"/><rect x="${cx - w / 2 + 2}" y="${y - H * 0.05}" width="${w * 0.25}" height="${H * 0.1}" fill="#ffffff55"/>`;
      case 'disc': return `<circle cx="${cx}" cy="${T - 9}" r="12" fill="${c}" stroke="#0007" stroke-width="1.2"/><circle cx="${cx - 3}" cy="${T - 12}" r="3.5" fill="#ffffff66"/>`;
      default: return '';
    }
  }
  function onePost(a, cx, refl, mirror) {
    const g = SHAPES[a.shape] || SHAPES.flat, T = g.T, H = B - T, id = 'bc' + (++uid);
    const d = postPath(a.shape, cx, mirror), x0 = cx - g.w / 2 - 20, x1 = cx + g.w / 2 + 20;
    const bands = (a.bands || []).map(b => { const s = (b.s || 0) * (mirror ? -1 : 1), y0 = T + b.y * H, y1 = T + (b.y + b.h) * H; return `<polygon points="${x0},${y0 + s} ${x1},${y0 - s} ${x1},${y1 - s} ${x0},${y1 + s}" fill="${col(b.c)}"/>`; }).join('');
    const body = `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${col(a.post)}"/><g clip-path="url(#${id})">${bands}<rect x="${cx + g.w * 0.18}" y="0" width="${g.w * 0.32}" height="150" fill="#00000014"/></g><path d="${d}" fill="none" stroke="#0009" stroke-width="1.2"/>`;
    return body + (refl || []).map(r => reflector(r, cx, g, H, T)).join('');
  }
  function bollard(a) {
    const lab = (x, t) => `<text x="${x}" y="147" text-anchor="middle" font-size="10" fill="#8d9bae" font-family="system-ui,sans-serif">${t}</text>`;
    if (a.back) return svg(ground.replace('rx="88"', 'rx="80"') + onePost(a, 70, a.front) + onePost(a, 130, a.back, true) + lab(70, 'front') + lab(130, 'back'), 'Bollard');
    return svg(ground + onePost(a, 100, a.front), 'Bollard');
  }

  // ---------- utility poles ----------
  // a: { m:'wood'|'concrete'|'steel', w, sq, taper, holes:{n,r,from,to,shape}, ladder:{from,to}, base:{c,h}, stripes:{c,from,to,diag},
  //      top:'crossarm'|'cross'|'trident'|'same3'|'alt3'|'spike'|'hooks'|'grid'|'bracket', x:[extras], frame:'A'|'double', kind:'stobie'|'lattice'|'eiffel' }
  const PT = 16, PB = 140;
  function pole(a) {
    const cx = 100, m = a.m || 'concrete', w = a.w || (m === 'wood' ? 9 : 11), tw = a.taper ? w * (1 - a.taper) : w;
    const fill = col(a.c || (m === 'wood' ? 'WOOD' : m === 'steel' ? 'STEEL' : 'CON'));
    const H = PB - PT, yAt = f => PT + f * H;
    const id = 'pc' + (++uid);
    let out = '<rect x="0" y="0" width="200" height="150" fill="none"/>';
    const bodyPath = x => `M${x - w / 2},${PB} L${x - tw / 2},${PT} L${x + tw / 2},${PT} L${x + w / 2},${PB} Z`;
    // wires behind the pole
    const wireY = [PT + 6, PT + 6, PT + 6];
    const wires = (pts) => pts.map(([x, y]) => `<path d="M0,${y + 10} Q${x / 2},${y + 16} ${x},${y} Q${(x + 200) / 2},${y + 16} 200,${y + 10}" fill="none" stroke="#7a838d" stroke-width="1.2" opacity=".9"/>`).join('');
    let anchors = [];
    if (a.kind === 'eiffel' || a.kind === 'lattice') {
      const bw = a.kind === 'eiffel' ? 30 : 16;
      const lines = [];
      for (let i = 0; i <= 10; i++) { const f = i / 10, y = yAt(f), half = (2 + (bw / 2 - 2) * (a.kind === 'eiffel' ? f * f : f)); lines.push([y, half]); }
      let p = `<path d="M${cx - 2},${PT} ${lines.map(([y, hw]) => `L${cx - hw},${y}`).join(' ')} M${cx + 2},${PT} ${lines.map(([y, hw]) => `L${cx + hw},${y}`).join(' ')}" fill="none" stroke="${col('STEEL')}" stroke-width="2"/>`;
      for (let i = 0; i < 10; i++) { const [y1, h1] = lines[i], [y2, h2] = lines[i + 1]; p += `<path d="M${cx - h1},${y1} L${cx + h2},${y2} M${cx + h1},${y1} L${cx - h2},${y2}" stroke="${col('STEEL')}" stroke-width="1"/>`; }
      out += `<rect x="${cx - 26}" y="${PT + 4}" width="52" height="3" fill="${col('STEEL')}"/>`;
      anchors = [[cx - 24, PT + 4], [cx, PT], [cx + 24, PT + 4]];
      return svg(ground + wires(anchors) + out + p, 'Utility pole');
    }
    const poles = a.frame === 'A' ? [[cx - 12, -1], [cx + 12, 1]] : a.frame === 'double' ? [[cx - 9, 0], [cx + 9, 0]] : [[cx, 0]];
    let bodies = '';
    poles.forEach(([x, lean]) => {
      const d = a.frame === 'A' ? `M${x - w / 2 + lean * 10},${PB} L${cx - tw / 2 + lean * 2},${PT + 4} L${cx + tw / 2 + lean * 2},${PT + 4} L${x + w / 2 + lean * 10},${PB} Z` : bodyPath(x);
      const cid = id + x;
      let deco = '';
      if (a.kind === 'stobie') deco += `<rect x="${x - w / 2}" y="0" width="${w * 0.22}" height="150" fill="${col('STEEL')}"/><rect x="${x + w / 2 - w * 0.22}" y="0" width="${w * 0.22}" height="150" fill="${col('STEEL')}"/>`;
      if (a.sq) deco += `<rect x="${x}" y="0" width="${w}" height="150" fill="#00000018"/>`;
      if (a.base) deco += `<rect x="0" y="${yAt(1 - a.base.h)}" width="200" height="150" fill="${col(a.base.c)}"/>`;
      if (a.stripes) {
        const s = a.stripes, y0 = yAt(s.from ?? 0.6), y1 = yAt(s.to ?? 1), step = 7;
        for (let y = y0, i = 0; y < y1; y += step, i++) deco += i % 2 ? '' : s.diag ? `<polygon points="${x - 20},${y + 8} ${x + 20},${y - 2} ${x + 20},${y + step - 2} ${x - 20},${y + step + 8}" fill="${col(s.c || 'K')}"/>` : `<rect x="0" y="${y}" width="200" height="${step}" fill="${col(s.c || 'K')}"/>`;
        if (s.bg) deco = `<rect x="0" y="${y0}" width="200" height="${y1 - y0}" fill="${col(s.bg)}"/>` + deco;
      }
      if (a.mark) deco += `<rect x="0" y="${yAt(a.mark.y)}" width="200" height="${H * 0.05}" fill="${col(a.mark.c)}"/>`;
      if (a.holes) {
        const hs = a.holes, n = hs.n || 10, f0 = hs.from ?? 0.1, f1 = hs.to ?? 0.95;
        for (let i = 0; i < n; i++) {
          const y = yAt(f0 + (f1 - f0) * (i + 0.5) / n), r = hs.r || 2;
          deco += hs.shape === 'rect' ? `<rect x="${x - r}" y="${y - r * 1.6}" width="${r * 2}" height="${r * 3.2}" rx="1" fill="#2b2b2b"/>` : `<circle cx="${x}" cy="${y}" r="${r}" fill="#2b2b2b"/>`;
        }
      }
      if (a.ladder) {
        const ld = a.ladder, y0 = yAt(ld.from), y1 = yAt(ld.to);
        deco += `<rect x="${x - w * 0.28}" y="${y0}" width="${w * 0.56}" height="${y1 - y0}" fill="#00000030"/>`;
        for (let y = y0 + 4; y < y1 - 2; y += ld.step || 6) deco += `<rect x="${x - w * 0.28}" y="${y}" width="${w * 0.56}" height="1.6" fill="${fill}"/>`;
      }
      if (a.sleeve) { const y0 = yAt(0.8); for (let y = y0, i = 0; y < PB; y += 5, i++) deco += `<polygon points="${x - 20},${y + 6} ${x + 20},${y} ${x + 20},${y + 5} ${x - 20},${y + 11}" fill="${i % 2 ? col('K') : col('Y')}"/>`; }
      bodies += `<clipPath id="${cid}"><path d="${d}"/></clipPath><path d="${d}" fill="${fill}"/><g clip-path="url(#${cid})">${deco}<rect x="${x + w * 0.15}" y="0" width="${w * 0.3}" height="150" fill="#00000012"/></g><path d="${d}" fill="none" stroke="#0008" stroke-width="1"/>`;
    });
    // tops: crossarms and insulators
    const ins = (x, y, up = true) => `<rect x="${x - 1.8}" y="${up ? y - 6 : y}" width="3.6" height="6" rx="1.5" fill="#d9d4c3" stroke="#0006" stroke-width=".6"/>`;
    let top = '';
    const armY = PT + 8;
    switch (a.top) {
      case 'crossarm': top += `<rect x="${cx - 34}" y="${armY}" width="68" height="4" fill="${col('WOOD')}" stroke="#0007" stroke-width=".6"/>` + ins(cx - 30, armY) + ins(cx - 12, armY) + ins(cx + 12, armY) + ins(cx + 30, armY); anchors = [[cx - 30, armY - 6], [cx - 12, armY - 6], [cx + 12, armY - 6], [cx + 30, armY - 6]]; break;
      case 'cross': top += `<rect x="${cx - 26}" y="${armY + 4}" width="52" height="4" fill="${a.m === 'wood' ? col('WOOD') : col('CON')}" stroke="#0007" stroke-width=".6"/>` + ins(cx - 22, armY + 4) + ins(cx, PT) + ins(cx + 22, armY + 4); anchors = [[cx - 22, armY - 2], [cx, PT - 6], [cx + 22, armY - 2]]; break;
      case 'bracket': top += `<path d="M${cx},${armY + 10} L${cx - 22},${armY} M${cx},${armY + 10} L${cx + 22},${armY}" stroke="${col('STEEL')}" stroke-width="2.5"/>` + ins(cx - 22, armY) + ins(cx + 22, armY) + ins(cx, PT); anchors = [[cx - 22, armY - 6], [cx, PT - 6], [cx + 22, armY - 6]]; break;
      case 'trident': top += `<rect x="${cx - 16}" y="${PT + 6}" width="32" height="3" fill="${col('STEEL')}"/>` + ins(cx - 14, PT + 6) + ins(cx, PT + 6) + ins(cx + 14, PT + 6); anchors = [[cx - 14, PT], [cx, PT], [cx + 14, PT]]; break;
      case 'same3': [0, 1, 2].forEach(i => { const y = PT + 6 + i * 12; top += `<rect x="${cx}" y="${y}" width="22" height="3" fill="${col('STEEL')}"/>` + ins(cx + 20, y); anchors.push([cx + 20, y - 6]); }); break;
      case 'alt3': [0, 1, 2].forEach(i => { const y = PT + 6 + i * 12, s = i % 2 ? -1 : 1; top += `<rect x="${s > 0 ? cx : cx - 16}" y="${y}" width="16" height="3" fill="${col('STEEL')}"/>` + ins(cx + s * 14, y); anchors.push([cx + s * 14, y - 6]); }); break;
      case 'hooks': [0, 1, 2, 3].forEach(i => { const y = PT + 8 + i * 11, s = i % 2 ? -1 : 1; top += `<path d="M${cx + s * 4},${y + 4} q${s * 8},0 ${s * 8},-6" fill="none" stroke="${col('STEEL')}" stroke-width="2"/>` + ins(cx + s * 12, y - 2); anchors.push([cx + s * 12, y - 8]); }); break;
      case 'grid': [0, 1].forEach(r => [-1, 1].forEach(s => { const y = PT + 10 + r * 12; top += `<rect x="${s > 0 ? cx : cx - 20}" y="${y}" width="20" height="3" fill="${col('STEEL')}"/>` + ins(cx + s * 10, y) + ins(cx + s * 18, y); anchors.push([cx + s * 18, y - 6]); })); break;
      case 'spike': top += `<polygon points="${cx - 2},${PT} ${cx},${PT - 14} ${cx + 2},${PT}" fill="${col('STEEL')}"/><rect x="${cx - 28}" y="${armY + 6}" width="56" height="4" fill="${col('STEEL')}"/>` + ins(cx - 24, armY + 6) + ins(cx + 24, armY + 6); anchors = [[cx - 24, armY], [cx + 24, armY]]; break;
      case 'lamp': top += `<path d="M${cx},${PT + 4} q0,-8 26,-8" fill="none" stroke="${col('STEEL')}" stroke-width="3"/><rect x="${cx + 22}" y="${PT - 6}" width="14" height="5" rx="2" fill="#3a3f45"/>`; break;
      default: top += ins(cx - 6, PT + 10) + ins(cx + 6, PT + 10); anchors = [[cx - 6, PT + 4], [cx + 6, PT + 4]];
    }
    // extras
    let ex = '';
    (a.x || []).forEach(k => {
      if (k === 'cans') ex += `<rect x="${cx + 6}" y="${PT + 26}" width="14" height="20" rx="3" fill="#8d959c" stroke="#0007"/><rect x="${cx - 20}" y="${PT + 30}" width="14" height="20" rx="3" fill="#8d959c" stroke="#0007"/>`;
      if (k === 'sign-y') ex += `<polygon points="${cx - 9},${PT + 82} ${cx + 9},${PT + 82} ${cx},${PT + 66}" fill="${col('Y')}" stroke="#000" stroke-width="1.2"/><path d="M${cx},${PT + 70} l-2,6 h3 l-2,5" stroke="#000" fill="none" stroke-width="1.2"/>`;
      if (k === 'sticker-y') ex += `<rect x="${cx - 4}" y="${PT + 74}" width="8" height="8" fill="${col('Y')}" stroke="#0007"/>`;
      if (k === 'tag-b') ex += `<rect x="${cx - 4}" y="${PT + 74}" width="8" height="8" fill="${col('B')}" stroke="#0007"/>`;
      if (k === 'plate-k') ex += `<rect x="${cx - 9}" y="${PT + 66}" width="18" height="11" fill="#111" stroke="#0007"/><path d="M${cx - 6},${PT + 70} h12 M${cx - 6},${PT + 73} h9" stroke="#fff" stroke-width="1.2"/>`;
      if (k === 'band-s') ex += `<rect x="${cx - (a.w || 9) / 2 - 1}" y="${PT + 92}" width="${(a.w || 9) + 2}" height="10" fill="#d5d9dd" stroke="#0006"/>`;
      if (k === 'flagstripe') ex += '';
      if (k === 'tangle') for (let i = 0; i < 9; i++) ex += `<path d="M0,${PT + 22 + i * 3} Q${cx},${PT + 46 + (i % 3) * 7} 200,${PT + 20 + i * 4}" fill="none" stroke="#202225" stroke-width="1.1" opacity=".8"/>`;
    });
    return svg(ground + wires(anchors) + bodies + top + ex, 'Utility pole');
  }

  // ---------- post boxes ----------
  // a: { c, shape:'pillar'|'box'|'usps'|'pair', logo:{k:'horn'|'T'|'bird'|'text', c, t}, c2 }
  function postbox(a) {
    const c = col(a.c), lc = col(a.logo?.c || 'K');
    const logo = (x, y, s = 1) => {
      const L = a.logo || {};
      if (L.k === 'horn') return `<path d="M${x - 9 * s},${y} q${9 * s},-${8 * s} ${18 * s},0 m-${18 * s},0 q${9 * s},${5 * s} ${18 * s},0" fill="none" stroke="${lc}" stroke-width="${2.2 * s}"/><circle cx="${x + 10 * s}" cy="${y}" r="${3 * s}" fill="${lc}"/>`;
      if (L.k === 'T') return `<text x="${x}" y="${y + 6 * s}" text-anchor="middle" font-size="${18 * s}" font-weight="700" fill="${lc}" font-family="system-ui,sans-serif">〒</text>`;
      if (L.k === 'bird') return `<path d="M${x - 9 * s},${y + 3 * s} q${6 * s},-${10 * s} ${18 * s},-${6 * s} q-${6 * s},${2 * s} -${8 * s},${8 * s} z" fill="${lc}"/>`;
      if (L.k === 'text') return `<text x="${x}" y="${y + 4 * s}" text-anchor="middle" font-size="${10 * s}" font-weight="700" fill="${lc}" font-family="system-ui,sans-serif">${L.t}</text>`;
      if (L.k === 'crown') return `<path d="M${x - 7 * s},${y + 4 * s} l${2 * s},-${8 * s} l${3 * s},${4 * s} l${2 * s},-${6 * s} l${2 * s},${6 * s} l${3 * s},-${4 * s} l${2 * s},${8 * s} z" fill="${lc}"/>`;
      return '';
    };
    const slot = (x, y, w = 22) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="3.5" rx="1.5" fill="#111"/>`;
    let body = '';
    if (a.shape === 'pillar') body = `<rect x="78" y="44" width="44" height="88" fill="${c}" stroke="#0008"/><path d="M76,46 Q100,18 124,46 Z" fill="${c}" stroke="#0008"/><rect x="74" y="42" width="52" height="6" rx="2" fill="${c}" stroke="#0008"/><rect x="74" y="126" width="52" height="7" fill="#2a2a2a"/>` + slot(100, 58) + logo(100, 86) + `<rect x="105" y="48" width="8" height="78" fill="#00000018"/>`;
    else if (a.shape === 'usps') body = `<path d="M70,128 L70,60 Q70,36 100,36 Q130,36 130,60 L130,128 Z" fill="${c}" stroke="#0008"/><rect x="66" y="126" width="8" height="8" fill="#222"/><rect x="126" y="126" width="8" height="8" fill="#222"/><rect x="80" y="50" width="40" height="10" rx="3" fill="#00000040"/>` + logo(100, 88);
    else if (a.shape === 'pair') { const c2 = col(a.c2); body = `<rect x="56" y="56" width="40" height="66" rx="4" fill="${c}" stroke="#0008"/><rect x="104" y="56" width="40" height="66" rx="4" fill="${c2}" stroke="#0008"/><rect x="56" y="122" width="88" height="10" fill="#555"/>` + slot(76, 72, 18) + slot(124, 72, 18); }
    else body = `<rect x="97" y="96" width="6" height="38" fill="#555"/><rect x="72" y="44" width="56" height="56" rx="6" fill="${c}" stroke="#0008"/>` + slot(100, 56) + logo(100, 80) + `<rect x="114" y="48" width="8" height="48" fill="#00000018"/>`;
    return svg(ground + body, 'Post box');
  }

  // ---------- road lines ----------
  // a: { centre:{c, s:'dash'|'solid'|'double'|'dash-solid'|'none'}, edge:{c, s:'solid'|'dash'|'none'}, bg }
  function lines(a) {
    const road = '#4a4d52', vx = 100, vy = 8;
    // perspective: road from bottom (x 10..190) to vanishing point
    const at = (f, t) => { const xb = 10 + 180 * f; return [vx + (xb - vx) * t, vy + (146 - vy) * t]; };
    const quad = (f0, f1, t0, t1, fill) => { const p = [at(f0, t0), at(f1, t0), at(f1, t1), at(f0, t1)]; return `<polygon points="${p.map(q => q.join(',')).join(' ')}" fill="${fill}"/>`; };
    const line = (f, wf, spec, dash) => {
      if (!spec || spec.s === 'none') return '';
      const c = col(spec.c);
      if (!dash) return quad(f - wf, f + wf, 0.08, 1, c);
      let s = '';
      // dashes spaced evenly in ground distance: t ~ 1/(z), z from 1..12
      for (let z = 1.25; z < 14; z += 1.5) { const t0 = Math.min(1, 1 / z), t1 = 1 / (z + 0.75); if (t1 < 0.08) break; s += quad(f - wf, f + wf, t1, t0, c); }
      return s;
    };
    const ce = a.centre || {}, ed = a.edge || {};
    let marks = '';
    if (ce.s === 'double') marks += line(0.49, 0.007, ce) + line(0.51, 0.007, ce);
    else if (ce.s === 'dash-solid') marks += line(0.49, 0.007, ce, true) + line(0.51, 0.007, ce);
    else if (ce.s === 'triple') marks += line(0.478, 0.006, ce) + line(0.5, 0.006, { c: ce.c2 || ce.c }, true) + line(0.522, 0.006, ce);
    else marks += line(0.5, 0.008, ce, ce.s === 'dash');
    const ew = ed.w || 0.008, ei = ed.inset ?? 0.07;
    marks += line(ei, ew, ed, ed.s === 'dash') + line(1 - ei, ew, ed, ed.s === 'dash');
    const verge = a.bg || '#6f8f55';
    const sky = '#9fc3e0';
    return svg(`<rect width="200" height="150" fill="${verge}"/><rect width="200" height="${vy + 10}" fill="${sky}"/><polygon points="${at(0, 1).join(',')} ${at(1, 1).join(',')} ${vx},${vy} " fill="${road}"/>${marks}`, 'Road lines');
  }

  // ---------- licence plates ----------
  // a: { bg, fg, t, strip:{c, fg, t, side:'left'|'right'|'both'|'top'}, right:{c}, w:'long'|'short'|'square', border, frame, flag }
  function miniFlag(k, x, y) {
    const r = (yy, h, c) => `<rect x="${x}" y="${y + yy}" width="12" height="${h}" fill="${c}"/>`;
    if (k === 'ru') return r(0, 3, '#fff') + r(3, 3, '#1c3f94') + r(6, 3, '#d52b1e');
    if (k === 'ua') return r(0, 4.5, '#0057b7') + r(4.5, 4.5, '#ffd700');
    if (k === 'il') return r(0, 9, '#fff') + r(1, 1.2, '#0038b8') + r(6.8, 1.2, '#0038b8');
    if (k === 'no') return r(0, 9, '#ba0c2f') + `<rect x="${x + 3}" y="${y}" width="3" height="9" fill="#fff"/><rect x="${x}" y="${y + 3}" width="12" height="3" fill="#fff"/><rect x="${x + 3.8}" y="${y}" width="1.4" height="9" fill="#00205b"/><rect x="${x}" y="${y + 3.8}" width="12" height="1.4" fill="#00205b"/>`;
    return '';
  }
  function plate(a) {
    const long = a.w !== 'short' && a.w !== 'square';
    const W = long ? 184 : a.w === 'square' ? 120 : 140, Hh = a.w === 'square' ? 80 : long ? 44 : 60;
    const x = 100 - W / 2, y = 75 - Hh / 2;
    let s = `<rect x="${x}" y="${y}" width="${W}" height="${Hh}" rx="5" fill="${col(a.bg)}" stroke="${a.border ? col(a.border) : '#0009'}" stroke-width="${a.border ? 2.5 : 1.2}"/>`;
    let tx = x, tw = W;
    const band = (side, b) => {
      const bw = b.w || 18;
      if (side === 'top') { s += `<rect x="${x}" y="${y}" width="${W}" height="${Hh * 0.24}" rx="4" fill="${col(b.c)}"/><rect x="${x}" y="${y + Hh * 0.12}" width="${W}" height="${Hh * 0.12}" fill="${col(b.c)}"/>` + (b.t ? `<text x="${x + 8}" y="${y + Hh * 0.18}" font-size="${Hh * 0.15}" fill="${col(b.fg || 'W')}" font-family="system-ui,sans-serif" font-weight="700">${b.t}</text>` : ''); return; }
      const bx = side === 'left' ? x : x + W - bw;
      s += `<rect x="${bx}" y="${y}" width="${bw}" height="${Hh}" rx="4" fill="${col(b.c)}"/><rect x="${side === 'left' ? bx + bw - 5 : bx}" y="${y}" width="5" height="${Hh}" fill="${col(b.c)}"/>`;
      if (b.stars) for (let i = 0; i < 12; i++) { const an = i * Math.PI / 6; s += `<circle cx="${bx + bw / 2 + 5 * Math.cos(an)}" cy="${y + Hh * 0.32 + 5 * Math.sin(an)}" r=".9" fill="#ffd21f"/>`; }
      if (b.flag) s += miniFlag(b.flag, bx + (bw - 12) / 2, y + 5);
      if (b.t) s += `<text x="${bx + bw / 2}" y="${y + Hh - 7}" text-anchor="middle" font-size="${Math.min(11, Hh * 0.24)}" fill="${col(b.fg || 'W')}" font-family="system-ui,sans-serif" font-weight="700">${b.t}</text>`;
      if (side === 'left') { tx += bw; tw -= bw; } else tw -= bw;
    };
    if (a.tb) s += `<rect x="${x + 2}" y="${y + 2}" width="${W - 4}" height="4" fill="${col(a.tb)}"/><rect x="${x + 2}" y="${y + Hh - 6}" width="${W - 4}" height="4" fill="${col(a.tb)}"/>`;
    if (a.strip) band(a.strip.side || 'left', a.strip);
    if (a.right) band('right', a.right);
    const top = a.strip?.side === 'top' ? Hh * 0.12 : 0;
    const pfs = Hh * (a.strip?.side === 'top' ? 0.48 : 0.56), ptx = a.tx || 'AB 123', fit = [...ptx].reduce((n, ch) => n + (/[　-鿿가-힯]/.test(ch) ? 1 : 0.6), 0) * pfs > tw - 12 ? ` textLength="${tw - 12}" lengthAdjust="spacingAndGlyphs"` : '';
    s += `<text x="${tx + tw / 2}" y="${y + Hh / 2 + top + Hh * 0.2}" text-anchor="middle"${fit} font-size="${pfs}" fill="${col(a.fg)}" font-family="'Bahnschrift','DIN Alternate','Arial Narrow',system-ui,sans-serif" font-weight="600" letter-spacing="1">${a.tx || 'AB 123'}</text>`;
    if (a.sub) s += `<text x="${tx + tw / 2}" y="${y + Hh - 3}" text-anchor="middle" font-size="7" fill="${col(a.fg)}" font-family="system-ui,sans-serif">${a.sub}</text>`;
    return svg(s, 'Licence plate');
  }

  // ---------- signs ----------
  // stop: { shape:'oct'|'tri', t, fg, bg, fs }
  function stop(a) {
    const bg = col(a.bg || 'R'), fg = col(a.fg || 'W');
    let s;
    if (a.shape === 'tri') s = `<polygon points="40,22 160,22 100,130" fill="${bg}" stroke="#fff" stroke-width="5"/><polygon points="40,22 160,22 100,130" fill="none" stroke="#0006" stroke-width="1"/>`;
    else { const p = []; for (let i = 0; i < 8; i++) { const an = Math.PI / 8 + i * Math.PI / 4; p.push([100 + 62 * Math.cos(an), 75 + 62 * Math.sin(an)]); } s = `<polygon points="${p.map(q => q.join(',')).join(' ')}" fill="${bg}" stroke="#fff" stroke-width="4"/>`; }
    const lines = String(a.w).split('|');
    const fs = a.fs || (lines.length > 1 ? 22 : 30), y0 = (a.shape === 'tri' ? 62 : 75) - (lines.length - 1) * fs * 0.55 + fs * 0.35;
    s += lines.map((t, i) => `<text x="100" y="${y0 + i * fs * 1.1}" text-anchor="middle" font-size="${i && a.fs2 ? a.fs2 : fs}" font-weight="700" fill="${fg}" font-family="'Bahnschrift','Arial Narrow',system-ui,sans-serif">${t}</text>`).join('');
    return svg(s, 'Stop sign');
  }
  // warning: { shape:'tri'|'diamond', bg, border, sym }
  function warn(a) {
    const bg = col(a.bg || 'W'), bd = col(a.border || 'R');
    const sym = `<path d="M92,96 q8,-24 0,-40 M108,96 q-8,-24 0,-40" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round"/>`; // winding road
    let s;
    if (a.shape === 'diamond') s = `<polygon points="100,10 165,75 100,140 35,75" fill="${bg}" stroke="${bd}" stroke-width="5"/>` + `<path d="M96,108 q14,-20 0,-34 q-12,-14 4,-30" fill="none" stroke="#111" stroke-width="6" stroke-linecap="round"/><polygon points="94,42 108,36 106,50" fill="#111"/>`;
    else s = `<polygon points="100,16 166,130 34,130" fill="${bg}" stroke="${bd}" stroke-width="10" stroke-linejoin="round"/>` + `<path d="M96,118 q14,-18 0,-30 q-12,-12 4,-26" fill="none" stroke="#111" stroke-width="6" stroke-linecap="round"/><polygon points="94,56 108,50 106,64" fill="#111"/>`;
    return svg(s, 'Warning sign');
  }
  // chevron board: { bg, fg }
  function chevron(a) {
    const bg = col(a.bg), fg = col(a.fg);
    let s = `<rect x="22" y="36" width="156" height="64" fill="${bg}" stroke="#0008"/><rect x="96" y="100" width="8" height="40" fill="#777"/>`;
    for (let i = 0; i < 3; i++) { const x = 42 + i * 44; s += `<polygon points="${x},44 ${x + 18},44 ${x + 40},68 ${x + 18},92 ${x},92 ${x + 22},68" fill="${fg}"/>`; }
    return svg(s, 'Chevron sign');
  }
  // pedestrian crossing sign: { shape:'square'|'diamond'|'tri', bg, inner, fig, border }
  function ped(a) {
    const fig = (x, y, s, c) => `<g fill="${col(c)}" transform="translate(${x},${y}) scale(${s})"><circle cx="2" cy="-22" r="5"/><path d="M-3,-15 L6,-15 L9,2 L16,20 L10,22 L3,6 L-2,22 L-9,20 L-3,2 L-6,-6 L-12,0 L-15,-3 Z"/></g>`;
    const zebra = (y, c) => [0, 1, 2, 3, 4].map(i => `<rect x="${64 + i * 15}" y="${y}" width="9" height="6" fill="${col(c)}"/>`).join('');
    let s;
    if (a.shape === 'diamond') s = `<polygon points="100,10 165,75 100,140 35,75" fill="${col(a.bg || 'Y')}" stroke="#111" stroke-width="3"/>` + fig(100, 82, 1.6, a.fig || 'K');
    else if (a.shape === 'tri') s = `<polygon points="100,16 166,130 34,130" fill="${col(a.bg || 'W')}" stroke="${col(a.border || 'R')}" stroke-width="10" stroke-linejoin="round"/>` + fig(100, 104, 1.3, a.fig || 'K') + zebra(116, a.fig || 'K');
    else s = `<rect x="30" y="8" width="140" height="134" rx="8" fill="${col(a.bg || 'B')}" stroke="#fff" stroke-width="3"/><polygon points="100,22 158,126 42,126" fill="${col(a.inner || 'W')}"/>` + fig(100, 102, 1.4, a.fig || 'K') + zebra(116, a.fig || 'K');
    return svg(s, 'Pedestrian crossing sign');
  }

  const R = { bollard, pole, postbox, lines, plate, stop, warn, chevron, ped };
  // gh-*.js files register more drawing types with add(type, fn); fn(a) returns an <svg> string (use svg()).
  return { render: a => (R[a.t] ? R[a.t](a) : ''), C, col, svg, ground, uid: () => 'g' + (++uid), add: (t, fn) => { R[t] = fn; }, has: t => !!R[t] };
})();
