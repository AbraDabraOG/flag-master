// Drawn Clues decks: bollards, utility poles and post boxes (drawings in clue-art.js).
// Sources: community GeoGuessr guides (geometas.com, geotips.net and similar), checked where possible.
// Every country has variants; these show the most common type.
FM_CLUE_DECKS.push(...(() => {
  const top = (c = 'K', h = 0.5, s = 0) => ({ y: -0.3, h, c, s });   // a coloured top section
  const band = (y, h, c = 'K', s = 0) => ({ y, h, c, s });
  const r = (k, c, y = 0.12) => ({ k, c, y });
  const bo = (c, shape, post, bands, front, back, n) => ({ c, art: { t: 'bollard', shape, post, bands, front, back }, n });
  const decks = [];

  decks.push({
    id: 'bollards', name: 'Bollards', section: 'Poles & bollards', icon: '▮', desc: 'The little white posts at the roadside. Most of Europe has its own design.',
    guessQ: 'Which country uses this bollard?', spotQ: 'Which bollard would you see in {c}?',
    items: [
      bo('fr', 'roundpt', 'W', [], [r('ring', 'R', 0.2)], null, 'France: a fat round post with a pointed cap and a reflective ring all the way around (grey in some areas).'),
      bo('de', 'wedge', 'W', [band(0.08, 0.2, 'K', 4)], [r('rect', 'W', 0.18)], [r('dot2', 'W', 0.18)], 'Germany: a slanted black band with a white strip in front and two white dots on the back. Luxembourg is almost identical.'),
      bo('at', 'wedge', 'W', [top('K', 0.5)], [r('rect', 'DR', 0.1)], [r('rect', 'GR', 0.1)], 'Austria: black top with a dull, dark red reflector, often with a little black knob on top.'),
      bo('it al sm', 'wedge', 'W', [top('K', 0.5)], [r('rect', 'R', 0.1)], [r('rect', 'W', 0.1)], 'Italy (also Albania and San Marino): black top, red rectangle in front, white behind.'),
      bo('hr', 'thin', 'W', [band(0.08, 0.22)], [r('rect', 'R', 0.19)], [r('rect', 'W', 0.19)], 'Croatia: thin post with a black patch set below a white top, holding a red reflector.'),
      bo('hu', 'chunky', 'W', [band(0.13, 0.22)], [r('rect', 'R', 0.24)], [r('rect', 'W', 0.24)], 'Hungary: chunky post with the black patch lower down than Croatia\'s.'),
      bo('rs', 'flat', 'W', [top('K', 0.5)], [r('off', 'R', 0.1)], null, 'Serbia: flat post whose red reflector sits off to one side.'),
      bo('cz sk', 'wedge', 'W', [top('K', 0.52)], [r('rect2', 'O', 0.11)], [r('rect', 'W', 0.1)], 'Czechia and Slovakia: two orange reflector bars stacked in the black band. The two can\'t be told apart by bollard.'),
      bo('pl', 'round', 'W', [band(0.1, 0.08, 'R', 3)], [], null, 'Poland: a red stripe wrapped right around the post near the top.'),
      bo('gr', 'wedge', 'W', [top('K', 0.5)], [r('square', 'R', 0.09)], [r('square', 'W', 0.09)], 'Greece: black top with an almost square red reflector.'),
      bo('ua', 'wedge', 'W', [top('K', 0.5)], [r('wide', 'R', 0.1)], null, 'Ukraine: an unusually wide red reflector, and the posts are often battered.'),
      bo('lt', 'wedge', 'W', [top('K', 0.5)], [r('rect', 'O', 0.1)], [r('rect', 'W', 0.1)], 'Lithuania: orange rectangle in front, white rectangle behind.'),
      bo('lv', 'thin', 'W', [band(0.05, 0.2, 'K', 3)], [r('rect', 'W', 0.15)], [r('dot2', 'W', 0.15)], 'Latvia: thin, slightly curved post with an angled black strip; often a number painted below.'),
      bo('ee', 'round', 'W', [band(0.04, 0.22)], [r('rect', 'W', 0.15)], [r('dot2', 'W', 0.15)], 'Estonia: a round, baton-like post.'),
      bo('fi', 'thin', 'W', [band(0.02, 0.32, 'K', 6)], [r('rect', 'W', 0.18)], [r('dot2', 'W', 0.18)], 'Finland: tall post with a long diagonal black strip.'),
      bo('se', 'wedge', 'W', [band(0.28, 0.16)], [r('rect', 'GR', 0.36)], null, 'Sweden: the black block sits about a third of the way down the post.'),
      bo('no', 'thin', 'W', [band(0.06, 0.2, 'K', 6)], [r('rect', 'W', 0.16)], null, 'Norway: thin curved post with a slanted black parallelogram. Bollards are uncommon; snow poles are everywhere.'),
      bo('dk', 'flat', 'W', [band(0.08, 0.08, '#d9661b')], [r('rect', 'Y', 0.25)], null, 'Denmark: white post with a dark orange stripe and a yellow reflector.'),
      bo('is', 'flat', 'Y', [], [r('rect', 'W', 0.12)], null, 'Iceland: bright yellow posts with a white reflector, on almost every rural road.'),
      bo('nl', 'flat', 'W', [], [r('rect', 'R', 0.12)], null, 'Netherlands: a plain white post with one red reflector.'),
      bo('be', 'flat', 'W', [], [r('rect', 'Y', 0.12)], [r('rect', 'W', 0.12)], 'Belgium: white post with a yellow reflector in front.'),
      bo('es', 'wedge', 'W', [band(0.05, 0.2, 'K', 4)], [r('rect', '#ffa41b', 0.15)], [r('dot2', 'W', 0.15)], 'Spain: yellow-orange rectangle in front, two white dots on the back.'),
      bo('cl', 'wedge', 'W', [band(0.05, 0.2, 'K', 4)], [r('rect', 'W', 0.15)], [r('rect', '#ffa41b', 0.15)], 'Chile: like Spain\'s, but reversed: white in front, orange behind.'),
      bo('pt', 'wedge', 'W', [band(0.04, 0.3)], [r('rect', 'W', 0.19)], null, 'Portugal: the black section reaches almost to the top, leaving a thin white cap.'),
      bo('gb', 'round', 'W', [top('K', 0.4), band(0.88, 0.2)], [r('rect', 'R', 0.14)], [r('rect', 'W', 0.14)], 'UK: black top and base with a big red reflector. Rare on roads; the Isle of Man uses the same.'),
      bo('tr', 'flat', 'W', [], [r('wide', 'R', 0.12)], [], 'Turkey: a flat white post with a fat red rectangle, and nothing on the back.'),
      bo('au', 'flat', 'W', [], [r('rect', 'R', 0.12)], [r('rect', 'GR', 0.12)], 'Australia: red reflector on one side, grey on the other.'),
      bo('nz', 'flat', 'W', [top('R', 0.42)], [r('strip', 'Y', 0.28)], null, 'New Zealand: a red band wrapped over the top of the post.'),
      bo('mx', 'cig', 'W', [band(0.7, 0.4)], [], null, 'Mexico: a short white cylinder with a black base, like a cigarette. Peru has similar ones.'),
      bo('ec', 'round', 'W', [band(0.1, 0.07, 'R'), band(0.24, 0.07, 'R')], [], null, 'Ecuador: round white post with two red rings. Bollards are unusually common there.'),
      bo('mn', 'pin', 'W', [band(0.22, 0.06, 'R'), band(0.33, 0.06, 'R')], [], null, 'Mongolia: a bowling-pin shape with two red stripes.'),
      bo('jp', 'disc', 'W', [], [r('disc', '#f4f4f4', 0)], null, 'Japan: a thin pole with a round reflector disc on top.'),
      bo('kr', 'wedge', 'W', [band(0.05, 0.2, 'K', 4)], [r('dot', 'Y', 0.15)], [r('dot', 'GR', 0.15)], 'South Korea: a round yellow reflector.'),
      bo('tw', 'thin', 'W', [band(0.05, 0.3)], [r('dots3', 'W', 0.2)], null, 'Taiwan: a black panel with two or three round reflectors.'),
      bo('th', 'square', 'W', [band(0.12, 0.1), band(0.32, 0.1), band(0.52, 0.1), band(0.72, 0.1)], [], null, 'Thailand: square concrete post with a pointed top, striped black and white.'),
      bo('kh', 'square', 'W', [top('R', 0.45)], [], null, 'Cambodia: stone post with a red top (Thailand\'s are black and white).'),
      bo('bd', 'chimney', 'W', [band(0, 0.2, 'R'), band(0.4, 0.2, 'R'), band(0.8, 0.2, 'R')], [], null, 'Bangladesh: chimney-like concrete posts in red and white sections.'),
      bo('kg', 'flat', 'W', [band(0.06, 0.1, 'K', 8)], [], null, 'Kyrgyzstan: plain white post with one diagonal black stripe.'),
      bo('fo', 'stick', 'Y', [top('R', 0.7)], [], null, 'Faroe Islands: small yellow wooden sticks with red tops.'),
      bo('lk', 'stone', 'W', [band(0.55, 0.5)], [], null, 'Sri Lanka: short, tapered stone with a black base.'),
    ],
  });

  const po = (c, art, n) => ({ c, art: { t: 'pole', ...art }, n });
  decks.push({
    id: 'poles', name: 'Utility poles', section: 'Poles & bollards', icon: '┼', desc: 'Holes, ladders, stripes and odd tops: power poles say a lot.',
    guessQ: 'Which country has poles like this?', spotQ: 'Which pole would you see in {c}?',
    items: [
      po('us ca', { m: 'wood', top: 'crossarm', x: ['cans'] }, 'USA and Canada: tall wooden poles with crossarms and grey barrel transformers. Hard to tell apart.'),
      po('mx', { m: 'concrete', w: 12, sq: true, top: 'cross' }, 'Mexico: octagonal concrete poles with a cross-shaped top.'),
      po('co', { m: 'concrete', stripes: { c: 'K', bg: 'Y', from: 0.55, to: 1 } }, 'Colombia: concrete poles painted with yellow and black bands.'),
      po('ec', { m: 'concrete', ladder: { from: 0.1, to: 0.95, step: 4 } }, 'Ecuador: concrete poles covered in short, step-like indents.'),
      po('pe', { m: 'concrete', top: 'same3', base: { c: 'K', h: 0.18 } }, 'Peru: three arms all pointing the same way, and a painted (often black) base.'),
      po('ar', { m: 'concrete', top: 'alt3' }, 'Argentina: round concrete poles with insulators alternating left and right.'),
      po('uy', { m: 'concrete', top: 'trident' }, 'Uruguay: three insulators pointing straight up, like a trident.'),
      po('br', { m: 'concrete', w: 13, sq: true, ladder: { from: 0.55, to: 0.95, step: 6 }, holes: { n: 4, r: 1.2, from: 0.06, to: 0.3 } }, 'Brazil: rectangular concrete pole with a long ladder-like recess low down and small holes near the top.'),
      po('cl', { m: 'concrete', sq: true, taper: 0.35, ladder: { from: 0.3, to: 0.9, step: 14 }, holes: { n: 3, r: 1, from: 0.04, to: 0.2 } }, 'Chile: tapering square pole with long recesses and tiny pinholes high up.'),
      po('gb', { m: 'wood', x: ['sign-y'] }, 'UK: wooden pole with a yellow "danger of death" sign.'),
      po('ie', { m: 'wood', x: ['sticker-y'] }, 'Ireland: plain wooden pole with a small yellow sticker.'),
      po('fr', { m: 'concrete', ladder: { from: 0.1, to: 0.9, step: 10 }, top: 'bracket' }, 'France: concrete pole with indents (not holes) and metal brackets. Senegal and Madagascar have French-style poles too.'),
      po('fr', { m: 'wood', x: ['tag-b'] }, 'France: wooden poles carry a small blue square tag.'),
      po('be th', { m: 'concrete', sq: true, holes: { n: 14, r: 1.3, from: 0.05, to: 0.95 } }, 'Belgium and Thailand: square concrete poles with a line of small holes up the face.'),
      po('fi', { m: 'wood', frame: 'A' }, 'Finland: wooden poles, often paired as an A-frame.'),
      po('lv', { m: 'wood', top: 'hooks' }, 'Latvia: wooden poles with insulators on curved hooks, alternating sides.'),
      po('lt', { m: 'concrete', sq: true, top: 'grid' }, 'Lithuania: square concrete poles with insulators in a small grid.'),
      po('pl', { m: 'concrete', holes: { n: 10, r: 2.2, from: 0.12, to: 0.86 } }, 'Poland: the column of holes stops well above the ground.'),
      po('hu', { m: 'concrete', holes: { n: 13, r: 2.6, from: 0.1, to: 1.02 } }, 'Hungary: big holes all the way down to the ground, usually no paint.'),
      po('ro', { m: 'concrete', w: 14, holes: { n: 12, r: 3, from: 0.1, to: 1.02 }, base: { c: 'W', h: 0.14 }, mark: { c: 'Y', y: 0.55 } }, 'Romania: thick holey pole with a white-painted base and a yellow mark.'),
      po('cz sk', { m: 'concrete', frame: 'double' }, 'Czechia and Slovakia: round concrete poles, often paired.'),
      po('ua ru', { m: 'concrete', sq: true, base: { c: 'W', h: 0.25 } }, 'Ukraine and Russia: concrete poles with the bottom painted white.'),
      po('bg', { kind: 'eiffel' }, 'Bulgaria: steel lattice poles shaped like a mini Eiffel Tower.'),
      po('tn', { kind: 'lattice' }, 'Tunisia: mostly thin metal lattice poles.'),
      po('tr', { m: 'steel', holes: { n: 6, r: 2.6, shape: 'rect', from: 0.2, to: 0.9 } }, 'Turkey: metal poles with large holes.'),
      po('jp', { m: 'concrete', sleeve: true, x: ['tangle'] }, 'Japan: grey concrete pole with a yellow-and-black striped guard at the bottom, and lots of wires.'),
      po('kr', { m: 'concrete', top: 'spike', stripes: { c: 'K', bg: 'Y', from: 0.55, to: 0.88, diag: true } }, 'South Korea: a sharp spike on top, and diagonal yellow-black stripes that stop above the ground.'),
      po('tw', { m: 'concrete', stripes: { c: 'K', bg: 'Y', from: 0.55, to: 1, diag: true } }, 'Taiwan: diagonal black-yellow stripes that go right down to the ground.'),
      po('vn', { m: 'concrete', x: ['tangle'] }, 'Vietnam: concrete poles with a huge tangle of wires.'),
      po('my', { m: 'concrete', x: ['plate-k'] }, 'Malaysia: round concrete pole with a black plate of white lettering.'),
      po('id', { m: 'concrete', top: 'trident', stripes: { c: 'R', bg: 'W', from: 0.5, to: 1 } }, 'Indonesia: red-and-white stripes like the flag, with three upward insulators.'),
      po('ph', { m: 'wood', top: 'cross' }, 'Philippines: wooden pole with a single cross-shaped crossarm.'),
      po('lk', { m: 'concrete', holes: { n: 5, r: 3, from: 0.55, to: 0.95 } }, 'Sri Lanka: see-through holes only on the lower part of the pole.'),
      po('au', { kind: 'stobie', m: 'concrete', w: 13 }, 'Australia: the Stobie pole, two steel beams with concrete between. Mostly South Australia.'),
      po('nz', { m: 'wood', x: ['band-s'] }, 'New Zealand: a silver metal band around the pole keeps possums from climbing.'),
      po('sz', { m: 'wood', top: 'same3' }, 'Eswatini: simple wooden poles with three insulators on one side.'),
    ],
  });

  const pb = (c, art, n) => ({ c, art: { t: 'postbox', ...art }, n });
  decks.push({
    id: 'postboxes', name: 'Post boxes', section: 'Around town', icon: '✉', desc: 'Post box colours: red, yellow, green, blue or orange?',
    guessQ: 'Where would you find this post box?', spotQ: 'Which post box would you see in {c}?',
    items: [
      pb('gb', { c: 'R', shape: 'pillar', logo: { k: 'crown', c: '#e0b43a' } }, 'UK: red pillar boxes, often with the royal cypher.'),
      pb('ie', { c: 'G', shape: 'pillar' }, 'Ireland: post boxes were painted green after independence in 1922.'),
      pb('us', { c: '#1f3f8f', shape: 'usps', logo: { k: 'text', c: 'W', t: 'MAIL' } }, 'USA: dark blue, round-topped collection boxes.'),
      pb('jp', { c: 'R', shape: 'box', logo: { k: 'T', c: 'W' } }, 'Japan: red post boxes with the 〒 postal mark.'),
      pb('tw', { c: 'G', c2: 'R', shape: 'pair' }, 'Taiwan: boxes come in pairs, green for normal mail and red for express.'),
      pb('cn hk', { c: 'G', shape: 'box' }, 'China and Hong Kong: green post boxes.'),
      pb('ru', { c: '#1f5fbf', shape: 'box' }, 'Russia: blue post boxes.'),
      pb('nl cz', { c: 'O', shape: 'box' }, 'Netherlands (orange since 2006) and Czechia: orange post boxes.'),
      pb('fr de es gr tr ch at br se', { c: 'Y', shape: 'box' }, 'Yellow: France, Germany, Spain, Greece, Turkey, Switzerland, Austria, Brazil, Sweden.'),
      pb('pt it pl hu be dk no ca au in', { c: 'R', shape: 'box' }, 'Red: Portugal, Italy, Poland, Hungary, Belgium, Denmark, Norway, Canada, Australia, India.'),
    ],
  });
  return decks;
})());
