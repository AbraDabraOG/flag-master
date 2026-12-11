// Drawn Clues decks: road lines, licence plates, stop signs, warning signs and chevrons.
// Sources: plonkit.net country guides and Wikipedia (road surface marking, stop sign, warning sign,
// vehicle registration plates). Most countries mix styles; these are the common ones.
FM_CLUE_DECKS.push(...(() => {
  const decks = [];
  const L = (c, centre, edge, n) => ({ c, art: { t: 'lines', centre, edge }, n });
  const YD = { c: 'Y', s: 'dash' }, YS = { c: 'Y', s: 'solid' }, YY = { c: 'Y', s: 'double' }, WD = { c: 'W', s: 'dash' }, WS = { c: 'W', s: 'solid' }, WW = { c: 'W', s: 'double' }, NONE = { s: 'none' }, YE = { c: 'Y', s: 'solid', w: 0.011 };
  decks.push({
    id: 'lines', name: 'Road lines', section: 'Roads & driving', icon: '⫼', desc: 'Centre and edge line colours: yellow centres, yellow edges, dashed edges...',
    guessQ: 'Which country has road lines like this?', spotQ: 'Which road lines would you see in {c}?',
    items: [
      L('no', YD, WS, 'Norway: yellow centre lines (often slightly orange) with white edges. Small roads have no centre line.'),
      L('fi', YD, WS, 'Finland: yellow centre lines with white edges, though yellow is slowly being replaced by white.'),
      L('ca', YD, WS, 'Canada: a single yellow centre line is more common than in the US.'),
      L('ke', YD, WS, 'Kenya: yellow centre lines with solid white edges.'),
      L('th', YD, WS, 'Thailand: yellow centre lines, solid or dashed.'),
      L('kh', YD, WS, 'Cambodia: yellow dashed or solid centre lines; edge lines are fairly rare.'),
      L('vn', YD, WS, 'Vietnam: yellow centre lines with unusually short dashes.'),
      L('us', YY, WS, 'USA: double solid yellow centre lines with white edges.'),
      L('br', YY, WS, 'Brazil: double yellow centre lines.'),
      L('kr', YY, WS, 'South Korea: rural two-lane roads almost always have solid yellow centres.'),
      L('tw', YY, WS, 'Taiwan: double yellow centre. Red edge lines (no parking) are a near-unique clue.'),
      L('mx', YS, WS, 'Mexico: one unbroken yellow centre line is typical.'),
      L('gt', YS, WS, 'Guatemala: like Mexico, but the lines are noticeably thinner.'),
      L('bo', YS, WS, 'Bolivia: yellow centre lines, white edges.'),
      L('ph', YS, WS, 'Philippines: yellow centre lines with an orange tint, often combined with white.'),
      L('ie', WD, YE, 'Ireland: yellow edge lines with a white centre line. Unique in Europe.'),
      L('za', WD, YE, 'South Africa: yellow edge lines. Also triple centre lines (solid, dashed, solid) on some roads.'),
      L('bw', WD, YE, 'Botswana: the southern African pattern of yellow edges.'),
      L('sz', WD, YE, 'Eswatini: yellow edges, like South Africa.'),
      L('ls', WD, YE, 'Lesotho: yellow edges, like South Africa.'),
      L('il', WD, YE, 'Israel: yellow shoulder lines, though it drives on the right.'),
      L('ae', WD, YE, 'UAE: yellow edge lines.'),
      L('jo', WD, YE, 'Jordan: yellow edge lines.'),
      L('za', { c: 'W', s: 'triple' }, YE, 'South Africa: a triple white centre line (solid, dashed, solid) is unique.'),
      L('uy', { c: 'Y', c2: 'W', s: 'triple' }, WS, 'Uruguay: double yellow with white dashes in between.'),
      L('se', WD, WD, 'Sweden: everything is white, and edge lines on smaller roads are dashed.'),
      L('fr', WD, WD, 'France: all white, with long centre dashes and rural edge lines broken at regular intervals.'),
      L('nl', WD, WD, 'Netherlands: all white, often with block-dashed edges.'),
      L('ro', WD, WD, 'Romania: short-dashed edge lines and thick centre lines.'),
      L('ee', WD, WD, 'Estonia: all white; edge lines are sometimes short dashes.'),
      L('dk', WW, WD, 'Denmark: double white centre lines are very common; edge lines made of small white blocks.'),
      L('pl', WW, WS, 'Poland: all white, and double centre lines are very common.'),
      L('gr', WW, WS, 'Greece: faded double white centre lines are common.'),
      L('my', WW, WS, 'Malaysia: double white centre lines are frequent, and unusual in Southeast Asia.'),
      L('cz', NONE, WS, 'Czechia: edge lines with no centre line are common. Italy and Germany do this too.'),
      L('it', NONE, WS, 'Italy: solid white edge lines with no centre line are very common.'),
      L('no', NONE, WD, 'Norway: small roads have no centre line and long-dashed white edges.'),
      ...['de', 'gb', 'is', 'be', 'es', 'pt', 'ch', 'ru', 'tr', 'ar', 'cl', 'au', 'nz', 'jp', 'hk', 'id', 'gh'].map(c => L(c, WD, WS, 'All-white lines, the most common pattern outside the Americas. Look for other clues.')),
    ],
  });

  // ---- licence plates ----
  const P = (c, art, n) => ({ c, art: { ...art, tx: art.t, t: 'plate' }, n });
  const EU = (t, extra = {}) => ({ c: 'B', t, stars: true, ...extra });
  decks.push({
    id: 'plates', name: 'Licence plates', section: 'Plates & cars', icon: '▭', desc: 'Plate colours and bands, even when the numbers are blurred.',
    guessQ: 'Which country is this plate from?', spotQ: 'Which plate would you see in {c}?',
    items: [
      P('nl lu', { bg: 'Y', fg: 'K', t: 'AB-123-C', strip: EU('NL') }, 'Netherlands and Luxembourg: yellow plates front and back, with the EU band.'),
      P('be', { bg: 'W', fg: '#c8102e', t: '1-ABC-234', strip: EU('B') }, 'Belgium: red letters on white, unique in the EU.'),
      P('gb hk bw', { bg: 'Y', fg: 'K', t: 'AB12 CDE' }, 'UK, Hong Kong and Botswana: white plate on the front, yellow on the back.'),
      P('cy', { bg: 'Y', fg: 'K', t: 'ABC 123', strip: EU('CY') }, 'Cyprus: yellow rear plate with the EU band.'),
      P('ke', { bg: 'Y', fg: 'K', t: 'KDA 123A', w: 'square' }, 'Kenya: the rear plate is square and yellow.'),
      P('fr', { bg: 'W', fg: 'K', t: 'AB-123-CD', strip: EU('F'), right: { c: 'B', t: '75' } }, 'France: blue bands at both ends; the right one has a region logo and department number.'),
      P('it', { bg: 'W', fg: 'K', t: 'AB 123 CD', strip: EU('I'), right: { c: 'B', t: 'RM' } }, 'Italy: two equally visible blue bands. The front plate is shorter.'),
      P('pt', { bg: 'W', fg: 'K', t: 'AB-12-CD', strip: EU('P'), right: { c: 'Y', fg: 'K', t: '03' } }, 'Portugal: a yellow band on the right (on plates from 1998 to 2020).'),
      P('de', { bg: 'W', fg: 'K', t: 'M·AB 123', strip: EU('D') }, 'Germany: round seals between the city code and the number.'),
      P('at', { bg: 'W', fg: 'K', t: 'W 12345 A', strip: EU('A'), tb: 'R' }, 'Austria: red-white-red stripes along the top and bottom edges.'),
      P('dk', { bg: 'W', fg: 'K', t: 'AB 12 345', strip: EU('DK'), border: 'R' }, 'Denmark: a thin red border.'),
      P('is', { bg: 'W', fg: '#1f4fa8', t: 'AB 123' }, 'Iceland: blue letters and no band.'),
      P('bo kh ls', { bg: 'W', fg: '#1f4fa8', t: '1234 ABC', w: 'short' }, 'Bolivia, Cambodia and Lesotho: blue characters on white.'),
      P('no', { bg: 'W', fg: 'K', t: 'AB 12345', strip: { c: 'B', t: 'N', flag: 'no' } }, 'Norway: a blue band with the Norwegian flag (not the EU stars).'),
      P('ua', { bg: 'W', fg: 'K', t: 'AA 1234 BB', strip: { c: 'B', t: 'UA', flag: 'ua' } }, 'Ukraine: a blue band with the Ukrainian flag.'),
      P('tr', { bg: 'W', fg: 'K', t: '34 ABC 123', strip: { c: 'B', t: 'TR' } }, 'Turkey: a blue TR band without stars.'),
      P('ru', { bg: 'W', fg: 'K', t: 'A 123 BC', right: { c: 'W', fg: 'K', t: '77', w: 30, flag: 'ru' } }, 'Russia: no left band; a region number and small flag on the right.'),
      P('il', { bg: 'Y', fg: 'K', t: '12-345-67', strip: { c: 'B', t: 'IL', flag: 'il' } }, 'Israel: long yellow plates with a blue IL band.'),
      P('ch', { bg: 'W', fg: 'K', t: 'ZH 123456', w: 'short' }, 'Switzerland: very short white front plate with no band.'),
      P('br', { bg: 'W', fg: 'K', t: 'ABC1D23', strip: { side: 'top', c: 'B', t: 'BRASIL' } }, 'Brazil: the Mercosur design with a blue BRASIL band on top.'),
      P('ar', { bg: 'W', fg: 'K', t: 'AB 123 CD', strip: { side: 'top', c: 'B', t: 'REPUBLICA ARGENTINA' } }, 'Argentina: Mercosur plates since 2016. Older ones are black with white letters.'),
      P('co la', { bg: 'Y', fg: 'K', t: 'ABC 123', w: 'short' }, 'Colombia (and Laos): yellow private plates.'),
      P('my sg tn', { bg: 'K', fg: 'W', t: 'ABC 1234' }, 'Malaysia, Singapore and Tunisia: black plates with white letters.'),
      P('id', { bg: 'K', fg: 'W', t: 'B 1234 XYZ' }, 'Indonesia: black with white, in three groups (newer plates are white).'),
      P('cn', { bg: '#1f4fa8', fg: 'W', t: '京A·12345' }, 'China: blue plates with white characters. Electric cars have green plates.'),
      P('jp', { bg: 'W', fg: '#1d6b3a', t: '品川 500 あ 12-34', w: 'short' }, 'Japan: small white plates with green characters.'),
      P('jp', { bg: 'Y', fg: 'K', t: '品川 580 あ 12-34', w: 'short' }, 'Japan: yellow plates mean a small "kei" car.'),
      P('kr', { bg: 'W', fg: 'K', t: '12가 3456' }, 'South Korea: long white plates with a Hangul character.'),
      P('th', { bg: 'W', fg: 'K', t: 'กข 1234', w: 'short', sub: 'กรุงเทพมหานคร' }, 'Thailand: big white plates in Thai script, with the province underneath.'),
    ],
  });

  // ---- stop signs ----
  const S = (c, w, n, more = {}) => ({ c, art: { t: 'stop', w, ...more }, n });
  decks.push({
    id: 'stop', name: 'Stop signs', section: 'Signs', icon: '⯃', desc: 'Most say STOP. The ones that don\'t are great clues.',
    guessQ: 'Which country has this stop sign?', spotQ: 'Which stop sign would you see in {c}?',
    items: [
      S('us gb de fr es pt it ru id za au lb ca', 'STOP', 'STOP is used across Europe (even in Russia), plus the US, Australia, South Africa and more.'),
      S('tr', 'DUR', 'Turkey: the only European country that doesn\'t say STOP.'),
      S('ca', 'ARRÊT', 'Quebec, Canada.'),
      S('ca', 'STOP|ARRÊT', 'Canada: bilingual signs, mainly New Brunswick.', { fs: 24 }),
      S('mx gt cr pa', 'ALTO', 'ALTO: Mexico and Central America (Guatemala, Costa Rica, Panama).'),
      S('br ar cl co pe ec uy', 'PARE', 'PARE: Brazil and most of South America.'),
      S('jp', '止まれ', 'Japan: an upside-down red triangle.', { shape: 'tri', fs: 20 }),
      S('kr', '정지|STOP', 'South Korea: Korean above English.', { fs: 24 }),
      S('cn tw', '停', 'China and Taiwan: one character, "ting".', { fs: 44 }),
      S('hk', '停|STOP', 'Hong Kong: bilingual.', { fs: 28, fs2: 20 }),
      S('th', 'หยุด', 'Thailand.'),
      S('la', 'ຢຸດ', 'Laos.'),
      S('kh', 'ឈប់', 'Cambodia.'),
      S('my', 'BERHENTI', 'Malaysia (also Brunei).', { fs: 22 }),
      S('mn', 'ЗОГС', 'Mongolia.'),
      S('sa eg', 'قف', 'Arabic "qif": Saudi Arabia, Egypt and others, often with STOP too.', { fs: 44 }),
      S('ae tn jo', 'قف|STOP', 'Arabic and English: UAE, Tunisia, Jordan.', { fs: 28, fs2: 22 }),
      S('ir', 'ایست', 'Iran: Persian "ist".', { fs: 36 }),
      S('et', 'ቁም|STOP', 'Ethiopia: Ge\'ez script and English.', { fs: 26, fs2: 22 }),
      S('am', 'ԿԱՆԳ|STOP', 'Armenia: Armenian and English.', { fs: 24, fs2: 22 }),
    ],
  });

  // ---- warning signs ----
  const W = (c, art, n) => ({ c, art: { t: 'warn', ...art }, n });
  decks.push({
    id: 'warning', name: 'Warning signs', section: 'Signs', icon: '⚠', desc: 'Triangle or diamond? White or yellow inside?',
    guessQ: 'Which country has warning signs like this?', spotQ: 'Which warning sign would you see in {c}?',
    items: [
      W('ie', { shape: 'diamond', bg: 'Y', border: 'K' }, 'Ireland: the only European country with yellow diamond warning signs.'),
      W('us ca br ar uy cl au nz jp th my id', { shape: 'diamond', bg: 'Y', border: 'K' }, 'Yellow diamonds: the Americas, Australia, New Zealand, Japan and much of Southeast Asia.'),
      W('se fi is gr pl kr vn', { shape: 'tri', bg: 'Y', border: 'R' }, 'Yellow inside a red triangle: Sweden, Finland, Iceland, Greece, Poland, South Korea, Vietnam.'),
      W('cn', { shape: 'tri', bg: 'Y', border: 'K' }, 'China: yellow triangles with a black border.'),
      W('de fr gb es it no dk at ch be nl cz sk hu ro bg hr si ee lv lt ru ua tr rs pt lu za', { shape: 'tri', bg: 'W', border: 'R' }, 'White triangle with a red border: most of Europe, and South Africa.'),
    ],
  });

  // ---- chevrons ----
  const V = (c, bg, fg, n) => ({ c, art: { t: 'chevron', bg, fg }, n });
  decks.push({
    id: 'chevrons', name: 'Chevrons', section: 'Signs', icon: '❯', desc: 'The arrow boards on bends come in a surprising number of colours.',
    guessQ: 'Which country uses these chevrons?', spotQ: 'Which chevrons would you see in {c}?',
    items: [
      V('se', 'B', 'Y', 'Sweden: yellow arrows on blue, unique in Europe.'),
      V('no fi is ie pt lu br kh', 'K', 'Y', 'Yellow on black: Norway, Finland, Iceland, Ireland, Portugal, Luxembourg, Brazil, Cambodia.'),
      V('gb it gr ch il', 'K', 'W', 'White on black: UK, Italy, Greece, Switzerland, Israel (Australia too).'),
      V('fr es', 'B', 'W', 'White on blue: France (and some in Spain).'),
      V('de be nl pl cz sk ro bg hr si lv lt tr ar ph jo', 'W', 'R', 'Red on white: Germany, Benelux, much of Central and Eastern Europe, Turkey, and Argentina (unusual in the Americas).'),
      V('at ee ru ua hu', 'R', 'W', 'White on red: Austria, Estonia, Russia, Ukraine, Hungary.'),
      V('us ca uy cl nz tw vn th my id au', 'Y', 'K', 'Black on yellow: North America, Chile, Uruguay, New Zealand and much of East and Southeast Asia.'),
      V('rs', 'W', 'K', 'Serbia: black arrows on white.'),
    ],
  });
  return decks;
})());
