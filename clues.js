// Clues: GeoGuessr-style giveaways as quiz decks.
// Item: [countries, clue, note] or { c, v, art, n }. Countries are ISO codes (space separated) that
// match flags in data.js. Several items with the same clue count as one clue with all their countries.
// Drawn decks (road lines, plates, bollards, poles, signs) are added by clue-art.js / clues-drawn.js.
var FM_CLUE_SECTIONS = ['Roads & driving', 'Signs', 'Plates & cars', 'Poles & bollards', 'Writing & language', 'Codes & money', 'Around town', 'Landscape'];
var FM_CLUE_DECKS = (() => {
  const D = FLAG_DATA;
  const places = [...D.countries, ...D.territories].filter(f => !['aq', 'eh', 'io'].includes(f.code));
  const decks = [];

  // ---- driving side ----
  const LEFT = 'gb ie mt cy im je gg in pk bd lk np bt th my sg id tl bn mv jp hk mo za ls sz bw na zw zm mw mz tz ke ug mu sc jm bs bb tt ag dm gd kn lc vc gy sr vg ky tc ai ms bm fk au nz fj pg sb ki ws to tv nr ck nu tk nf cx cc pn sh'.split(' ');
  const SIDE_NOTE = {
    se: 'Sweden switched from left to right overnight in 1967 (Dagen H).', ws: 'Samoa switched from right to left in 2009, to use cheap cars from Australia and New Zealand.',
    mm: 'Myanmar drives on the right, but most of its cars are right-hand-drive imports from Japan.', rw: 'Rwanda drives on the right, though its neighbours Uganda and Tanzania drive on the left.',
    bi: 'Burundi drives on the right, though neighbouring Tanzania drives on the left.', gy: 'Guyana and Suriname are the only left-driving countries in South America.', sr: 'Suriname and Guyana are the only left-driving countries in South America.',
    th: 'Thailand drives on the left, unlike all its neighbours.', id: 'Indonesia drives on the left. So do Malaysia, Singapore, Brunei and Timor-Leste.', jp: 'Japan drives on the left.', mo: 'Macau and Hong Kong drive on the left; mainland China drives on the right.', hk: 'Hong Kong and Macau drive on the left; mainland China drives on the right.',
    cn: 'Mainland China drives on the right; Hong Kong and Macau drive on the left.', gi: 'Gibraltar drives on the right, like Spain, even though it is British.', vu: 'Vanuatu drives on the right, a leftover of French rule.', ie: 'Ireland drives on the left, like the UK.', mt: 'Malta drives on the left: a leftover of British rule.', cy: 'Cyprus drives on the left: a leftover of British rule.',
  };
  decks.push({
    id: 'drive', name: 'Driving side', section: 'Roads & driving', icon: '⇆', style: 'side', modes: ['spot'], fixedOrder: true, groupCards: false,
    desc: 'Left or right? About 75 places drive on the left.', modeNames: { spot: 'Which side?' }, modeDesc: { spot: 'See a country, pick the side of the road it drives on.' },
    spotQ: 'Which side of the road does {c} drive on?',
    items: places.map(f => [f.code, LEFT.includes(f.code) ? 'Left' : 'Right', SIDE_NOTE[f.code]]),
  });

  // ---- scripts ----
  const ARABIC = 'eg sa ae jo lb sy iq kw qa bh om ye ly tn dz ma sd mr ps';
  decks.push({
    id: 'scripts', name: 'Scripts', section: 'Writing & language', icon: 'あ', style: 'sign',
    desc: 'Which country writes like this? Mostly the word for "road" or "street".',
    guessQ: 'Which country uses this script?', spotQ: 'Which of these would you see in {c}?',
    items: [
      ['ge', 'ქუჩა', 'Georgian: round, curly letters with no capitals. Unique to Georgia. (kucha = street)'],
      ['am', 'փողոց', 'Armenian: looks a bit like Latin "n", "u" and "h" shapes. Unique to Armenia. (poghots = street)'],
      ['gr cy', 'Οδός', 'Greek: Greece and Cyprus. (odos = street)'],
      ['il', 'רחוב', 'Hebrew: square letters, read right to left, no joined-up writing. (rehov = street)'],
      [ARABIC, 'شارع', 'Arabic: joined-up, right to left. Used from Morocco to Oman, so look for other clues. (shari\' = street)'],
      ['ir', 'خیابان', 'Persian: Arabic-looking, but with extra letters like پ چ ژ گ. (khiyaban = avenue)'],
      ['pk', 'سڑک', 'Urdu: Arabic-based, with letters like ڑ and ٹ (small ط on top). (sarak = road)'],
      ['in np', 'सड़क', 'Devanagari: the line along the top. Hindi in India, Nepali in Nepal. (sadak = road)'],
      ['bd in', 'সড়ক', 'Bengali: top line like Devanagari, but with triangular shapes. Bangladesh and West Bengal. (sorok = road)'],
      ['in', 'ਸੜਕ', 'Gurmukhi (Punjabi): Punjab, India. (sarak = road)'],
      ['in', 'રસ્તો', 'Gujarati: like Devanagari without the top line. Gujarat, India. (rasto = road)'],
      ['in', 'ರಸ್ತೆ', 'Kannada: rounded letters with little hooks on top. Karnataka, India. (raste = road)'],
      ['in', 'రహదారి', 'Telugu: rounded letters with check-mark tops. Andhra Pradesh and Telangana. (rahadari = highway)'],
      ['in', 'റോഡ്', 'Malayalam: very round, loopy letters. Kerala, India. (road)'],
      ['lk in sg', 'சாலை', 'Tamil: Tamil Nadu (India), northern and eastern Sri Lanka, and Singapore. (salai = road)'],
      ['lk', 'මාර්ගය', 'Sinhala: very round letters, like bubbles. Only Sri Lanka. (margaya = road)'],
      ['th', 'ถนน', 'Thai: small loops at the start of letters. (thanon = road)'],
      ['la', 'ຖະໜົນ', 'Lao: like Thai, but rounder and with fewer loops. (thanon = road)'],
      ['kh', 'ផ្លូវ', 'Khmer: wide letters with "hats" and letters stacked below. Cambodia. (phlov = road)'],
      ['mm', 'လမ်း', 'Burmese: almost entirely circles. Myanmar. (lan = road)'],
      ['bt', 'ལམ་', 'Tibetan script (Dzongkha): Bhutan. Hangs from a top line, with dots between syllables. (lam = road)'],
      ['mv', 'މަގު', 'Thaana: Maldives. Right to left, with vowel marks above and below. (magu = street)'],
      ['et er', 'መንገድ', 'Ge\'ez (Amharic, Tigrinya): Ethiopia and Eritrea. (menged = road)'],
      ['ma', 'ⵜⴰⴳⵍⴷⵉⵜ ⵏ ⵍⵎⵖⵔⵉⴱ', 'Tifinagh (Berber): geometric circles and lines, shown on Moroccan government signs.'],
      ['kr', '도로', 'Korean Hangul: blocks of circles and lines. (doro = road)'],
      ['jp', '止まれ', 'Japanese: Chinese characters mixed with simple kana like まれ. (tomare = stop)'],
      ['cn sg', '长安街', 'Simplified Chinese: mainland China (also Singapore). Fewer strokes than traditional.'],
      ['tw hk mo', '臺北車站', 'Traditional Chinese: Taiwan, Hong Kong and Macau. Denser characters (車, not 车).'],
      ['mn', 'Энхтайваны өргөн чөлөө', 'Mongolian Cyrillic: look for ө and ү. (Peace Avenue, Ulaanbaatar)'],
      ['ca', 'ᐃᖃᓗᐃᑦ', 'Inuktitut syllabics: triangles facing different ways. Nunavut, Canada. (Iqaluit)'],
    ],
  });

  // ---- special letters ----
  const SPANISH = 'es mx ar co pe ve cl ec gt cu bo do hn py sv ni cr pa uy gq pr';
  decks.push({
    id: 'letters', name: 'Special letters', section: 'Writing & language', icon: 'ő', style: 'letters',
    desc: 'Accents and extra letters that narrow a sign down to a language.',
    guessQ: 'Which country writes these letters?', spotQ: 'Which letters would you see in {c}?',
    items: [
      ['hu', 'ő ű', 'Hungarian: the double acute accent (ő, ű) is only Hungarian.'],
      ['pl', 'ł ż ś ą ę', 'Polish: ł and the dotted ż are the giveaways.'],
      ['cz', 'ř ů ě', 'Czech: ř and ů exist only in Czech.'],
      ['sk', 'ľ ĺ ŕ ô ä', 'Slovak: ľ, ĺ, ŕ and ô are Slovak only.'],
      ['ro md', 'ș ț ă î â', 'Romanian: ș and ț with a comma below. Romania and Moldova.'],
      ['tr az', 'ı ğ ş', 'Turkish: the dotless ı and the soft ğ. Azerbaijani has them too, plus ə.'],
      ['az', 'ə', 'Azerbaijani: the upside-down e (ə). Turkish never uses it.'],
      ['is', 'þ ð æ', 'Icelandic: þ (thorn) is used only in Icelandic today.'],
      ['fo', 'ð ø á', 'Faroese: ð like Icelandic, ø like Danish, but no þ.'],
      ['dk no', 'æ ø å', 'Danish and Norwegian. Swedish writes ä and ö instead of æ and ø.'],
      ['se', 'å ä ö', 'Swedish: å, ä and ö. (Finland has Swedish signs too.)'],
      ['fi', 'ää yy kk ö', 'Finnish: lots of doubled letters and ä/ö, but hardly any å.'],
      ['ee', 'õ ä ö ü', 'Estonian: õ is the giveaway in Europe.'],
      ['de at', 'ß ä ö ü', 'German with ß: Germany or Austria. Switzerland and Liechtenstein write "ss" instead.'],
      ['lv', 'ā ē ī ū ģ ķ ļ ņ', 'Latvian: bars over long vowels and commas under ķ, ļ, ņ.'],
      ['lt', 'ą ę ė į ų ū', 'Lithuanian: ė and į are Lithuanian only.'],
      [SPANISH, 'ñ ¿ ¡', 'Spanish: Spain and most of Latin America.'],
      ['pt br ao mz cv gw st tl', 'ã õ ç', 'Portuguese: ã and õ. Portugal, Brazil, and former Portuguese colonies.'],
      ['fr be ch lu mc ca sn ci ml bf ne tg bj cm ga cg cd mg ht', 'œ è ê ç', 'French: œ and the circumflex ê.'],
      ['es ad', 'l·l', 'Catalan: the "flying dot" in l·l. Catalonia, Valencia, the Balearics, and Andorra.'],
      ['al xk', 'ë ç', 'Albanian: ë is everywhere ("Rruga" = street). Albania and Kosovo.'],
      ['hr ba rs me', 'č ć đ š ž', 'Croatian, Bosnian, Serbian and Montenegrin in Latin letters. Slovene has č š ž but no ć or đ.'],
      ['vn', 'ư ơ đ ế ộ', 'Vietnamese: stacked accents, like ế and ộ.'],
      ['mt', 'ħ ġ ż ċ', 'Maltese: ħ (h with a bar) is unique.'],
      ['gb', 'ŵ ŷ', 'Welsh: ŵ and ŷ, plus lots of "dd", "ll" and "ff". Wales, UK.'],
      ['tm', 'ň ý ž ä', 'Turkmen: ň and ý.'],
      ['uz', 'oʻ gʻ sh ch', 'Uzbek Latin: the turned-comma letters oʻ and gʻ.'],
      ['py', 'ñ ẽ ỹ g̃', 'Guarani: the nasal tilde on e, y and even g. Paraguay.'],
      ['nl be sr', 'IJ', 'Dutch: "ij" counts as one letter and is capitalised together (IJmuiden).'],
      ['ru', 'ы э ъ', 'Russian Cyrillic: ы and э. Ukrainian has neither.'],
      ['ua', 'і ї є ґ', 'Ukrainian: ї and є are only Ukrainian.'],
      ['by', 'ў і', 'Belarusian: ў (short u) is unique.'],
      ['bg', 'ъ щ', 'Bulgarian: ъ is a full vowel, often in the middle of words. No ы or э.'],
      ['rs ba me', 'ђ ћ џ љ њ ј', 'Serbian Cyrillic: Serbia, Montenegro, and the Republika Srpska part of Bosnia.'],
      ['mk', 'ѓ ќ ѕ љ њ ј', 'Macedonian: ѓ and ќ are unique.'],
      ['kz', 'ә ғ қ ң ө ұ ү һ і', 'Kazakh: ұ and ғ are the giveaways.'],
      ['kg', 'ң ө ү', 'Kyrgyz: just three extra letters on top of Russian.'],
      ['tj', 'ғ ӣ қ ӯ ҳ ҷ', 'Tajik: ӣ, ӯ and ҷ.'],
    ],
  });

  // ---- street words ----
  decks.push({
    id: 'streets', name: 'Street names', section: 'Writing & language', icon: '⛿', style: 'street',
    desc: 'Street name signs: "utca", "iela", "gatvė"... which country?',
    guessQ: 'Where is this street?', spotQ: 'Which street sign would you see in {c}?',
    items: [
      ['hu', 'Kossuth Lajos utca', '"utca" = street, "út" = road or avenue (Hungarian).'],
      ['pl', 'ulica Długa', '"ulica" (ul.) = street. Polish letters like ł give it away.'],
      ['cz', 'náměstí Míru', '"náměstí" = square, "ulice" = street. ě and ř are Czech.'],
      ['sk', 'Hlavná ulica', '"ulica" = street, with Slovak spelling.'],
      ['hr', 'Ulica kralja Tomislava', '"Ulica" = street (Croatian; Bosnia and Serbia use the same word).'],
      ['si', 'Prešernova cesta', '"cesta" = road, "ulica" = street (Slovene).'],
      ['lv', 'Brīvības iela', '"iela" = street (Latvian).'],
      ['lt', 'Gedimino prospektas', '"prospektas" = avenue, "gatvė" = street (Lithuanian).'],
      ['ee', 'Pärnu maantee', '"maantee" = highway, "tänav" = street (Estonian).'],
      ['fi', 'Mannerheimintie · Mannerheimvägen', 'Finnish "-tie" (road) / "-katu" (street), often with the Swedish name too.'],
      ['se', 'Drottninggatan', '"-gatan" = the street, "-vägen" = the road (Swedish).'],
      ['no', 'Karl Johans gate', '"gate" = street, "vei/veg" = road (Norwegian).'],
      ['dk', 'Vesterbrogade', '"-gade" = street, "-vej" = road (Danish).'],
      ['is', 'Laugavegur', '"-vegur" = road, "-gata" = street (Icelandic).'],
      ['fo', 'Niels Finsens gøta', '"gøta" = street (Faroese).'],
      ['gl', 'Aqqusinersuaq', 'Greenlandic: very long words full of q. Aqqusinersuaq = main road, Nuuk.'],
      ['de at', 'Hauptstraße', '"Straße" with ß: Germany or Austria.'],
      ['ch li', 'Bahnhofstrasse', '"strasse" with ss: Switzerland or Liechtenstein never use ß.'],
      ['nl be', 'Kerkstraat', '"straat" = street (Dutch): the Netherlands, or Flanders in Belgium.'],
      ['be', 'Chaussée de Waterloo · Waterloosesteenweg', 'French and Dutch on one sign: Brussels.'],
      ['fr be ch lu mc', 'Rue de la République', '"Rue" = street (French).'],
      ['lu', 'Groussgaass', 'Luxembourgish: "Gaass" = lane, "Strooss" = street. Often shown with the French name.'],
      ['it sm ch', 'Via Roma', '"Via" = street, "Viale" = avenue, "Corso" = main street (Italian).'],
      ['es ad', 'Carrer Major', 'Catalan "Carrer" = street: Catalonia, Valencia, the Balearics, or Andorra.'],
      ['es', 'Kale Nagusia', 'Basque: "Kale Nagusia" = Main Street. Basque Country and Navarre, Spain.'],
      ['es', 'Rúa do Franco', 'Galician "Rúa" (with an accent) = street. Galicia, Spain.'],
      ['pt br', 'Rua Augusta', '"Rua" = street (Portuguese).'],
      [SPANISH, 'Calle Mayor', '"Calle" = street (Spanish).'],
      ['co', 'Carrera 7 # 32-16', 'Colombia: addresses use numbered "Calle" and "Carrera" with a # sign.'],
      ['ro md', 'Strada Mihai Eminescu', '"Strada" (str.) = street, "Bulevardul" = boulevard (Romanian).'],
      ['al xk', 'Rruga e Durrësit', '"Rruga" = street (Albanian).'],
      ['mt', 'Triq il-Kbira', '"Triq" = street (Maltese).'],
      ['tr', 'Atatürk Caddesi', '"Caddesi" = avenue, "Sokak" = street (Turkish).'],
      ['az', 'Nizami küçəsi', '"küçəsi" = street, with the Azerbaijani ə.'],
      ['uz', 'Amir Temur shoh koʻchasi', '"koʻchasi" = street (Uzbek).'],
      ['id my bn', 'Jalan Sudirman', '"Jalan" (Jl. / Jln.) = street: Indonesia, Malaysia and Brunei.'],
      ['th', 'Thanon Sukhumvit · Soi 11', '"Thanon" = road, "Soi" = side street (Thailand).'],
      ['vn', 'Đường Lê Lợi', '"Đường" = street; Hanoi uses "Phố" (Vietnamese).'],
      ['ie', 'Sráid an Mhuilinn', '"Sráid" = street (Irish). Street signs in Ireland are bilingual.'],
      ['gb', 'Heol y Frenhines', 'Welsh "Heol" or "Ffordd" = road. Wales has bilingual signs.'],
      ['tz ke', 'Barabara ya Uhuru', '"Barabara" = road (Swahili): East Africa, mostly Tanzania.'],
      ['za na', 'Voortrekkerweg', 'Afrikaans "-weg" (road) and "-straat" (street): South Africa and Namibia.'],
      ['sr', 'Domineestraat', 'Dutch street names in South America: Suriname.'],
      ['ad es', 'Avinguda Meritxell', 'Catalan "Avinguda" = avenue. Andorra (or Catalonia).'],
    ],
  });

  // ---- internet domains ----
  const DOMAIN_NOTE = { gb: 'The UK uses .uk, not .gb.', tv: 'Tuvalu earns a big share of its income renting out .tv.', me: 'Montenegro\'s .me is popular for personal sites.', ai: 'Anguilla\'s .ai is popular with AI companies.', io: '', co: 'Colombia\'s .co is often used as a short ".com".', ly: 'Libya\'s .ly was used for link shorteners like bit.ly.', fm: 'Micronesia\'s .fm is popular with radio stations.', ch: 'Switzerland is .ch, from Confoederatio Helvetica.', de: 'Germany is .de, from Deutschland.', es: 'Spain is .es, from España.', za: 'South Africa is .za, from Zuid-Afrika.', ee: 'Estonia is .ee, from Eesti.', hr: 'Croatia is .hr, from Hrvatska.', al: 'Albania is .al.', at: 'Austria is .at.', is: 'Iceland is .is, from Ísland.', ge: 'Georgia is .ge.', kh: 'Cambodia is .kh, from Khmer.', lk: 'Sri Lanka is .lk, from Lanka.', li: 'Liechtenstein is .li.', ma: 'Morocco is .ma, from Maroc.', mx: 'Mexico is .mx.', np: 'Nepal is .np.' };
  decks.push({
    id: 'domains', name: 'Internet domains', section: 'Codes & money', icon: '.de', style: 'code',
    desc: 'Website endings on shop signs and ads give the country away: .de, .ch, .hr...',
    guessQ: 'Whose internet domain is this?', spotQ: 'Which domain belongs to {c}?', groupCards: false,
    items: places.map(f => [f.code, f.code === 'gb' ? '.uk' : '.' + f.code, DOMAIN_NOTE[f.code]]),
  });

  // ---- phone codes ----
  const PHONE = {
    dz: 213, ao: 244, bj: 229, bw: 267, bf: 226, bi: 257, cm: 237, cv: 238, cf: 236, td: 235, km: 269, cg: 242, cd: 243, ci: 225, dj: 253, eg: 20, gq: 240, er: 291, sz: 268, et: 251, ga: 241, gm: 220, gh: 233, gn: 224, gw: 245, ke: 254, ls: 266, lr: 231, ly: 218, mg: 261, mw: 265, ml: 223, mr: 222, mu: 230, ma: 212, mz: 258, na: 264, ne: 227, ng: 234, rw: 250, st: 239, sn: 221, sc: 248, sl: 232, so: 252, za: 27, ss: 211, sd: 249, tz: 255, tg: 228, tn: 216, ug: 256, zm: 260, zw: 263,
    af: 93, am: 374, az: 994, bh: 973, bd: 880, bt: 975, bn: 673, kh: 855, cn: 86, ge: 995, in: 91, id: 62, ir: 98, iq: 964, il: 972, jp: 81, jo: 962, kw: 965, kg: 996, la: 856, lb: 961, my: 60, mv: 960, mn: 976, mm: 95, np: 977, kp: 850, om: 968, pk: 92, ps: 970, ph: 63, qa: 974, sa: 966, sg: 65, kr: 82, lk: 94, sy: 963, tw: 886, tj: 992, th: 66, tl: 670, tr: 90, tm: 993, ae: 971, uz: 998, vn: 84, ye: 967, hk: 852, mo: 853,
    al: 355, ad: 376, at: 43, by: 375, be: 32, ba: 387, bg: 359, hr: 385, cy: 357, cz: 420, dk: 45, ee: 372, fi: 358, fr: 33, de: 49, gr: 30, hu: 36, is: 354, ie: 353, it: 39, xk: 383, lv: 371, li: 423, lt: 370, lu: 352, mt: 356, md: 373, mc: 377, me: 382, nl: 31, mk: 389, no: 47, pl: 48, pt: 351, ro: 40, sm: 378, rs: 381, sk: 421, si: 386, es: 34, se: 46, ch: 41, ua: 380, gb: 44, gl: 299, fo: 298, gi: 350,
    bz: 501, cr: 506, cu: 53, sv: 503, gt: 502, ht: 509, hn: 504, mx: 52, ni: 505, pa: 507, ar: 54, bo: 591, br: 55, cl: 56, co: 57, ec: 593, gy: 592, py: 595, pe: 51, sr: 597, uy: 598, ve: 58, aw: 297, cw: 599,
    au: 61, fj: 679, ki: 686, mh: 692, fm: 691, nr: 674, nz: 64, pw: 680, pg: 675, ws: 685, sb: 677, to: 676, tv: 688, vu: 678, nc: 687, pf: 689, ck: 682, nu: 683,
    ag: '1 268', bs: '1 242', bb: '1 246', dm: '1 767', do: '1 809', gd: '1 473', jm: '1 876', kn: '1 869', lc: '1 758', vc: '1 784', tt: '1 868', pr: '1 787', bm: '1 441', ky: '1 345',
  };
  const items = [['us ca', '+1', 'The US and Canada share +1. Caribbean islands also start with +1, followed by an area code.'], ['ru kz', '+7', 'Russia and Kazakhstan share +7, left over from the Soviet Union.']];
  places.forEach(f => { if (PHONE[f.code]) items.push([f.code, '+' + PHONE[f.code]]); });
  decks.push({
    id: 'phones', name: 'Phone codes', section: 'Codes & money', icon: '☎', style: 'code',
    desc: 'Country calling codes from shop signs and billboards: +48, +36, +380...',
    guessQ: 'Whose calling code is this?', spotQ: 'Which calling code belongs to {c}?', items,
  });

  // ---- currencies ----
  const EURO = 'at be hr cy ee fi fr de gr ie it lv lt lu mt nl pt sk si es ad mc sm va me xk';
  decks.push({
    id: 'money', name: 'Currencies', section: 'Codes & money', icon: '¤', style: 'sign',
    desc: 'Prices on signs and petrol stations: forint, złoty, lari, baht...',
    guessQ: 'Where would you pay with this?', spotQ: 'What currency does {c} use?',
    items: [
      [EURO, 'Euro (€)', 'The euro: 20 EU countries, plus Andorra, Monaco, San Marino, the Vatican, Montenegro and Kosovo.'],
      ['us ec sv pa tl fm mh pw pr', 'US dollar ($)', 'The US dollar is also used in Ecuador, El Salvador, Panama, Timor-Leste, Micronesia, the Marshall Islands and Palau.'],
      ['hu', 'Forint (Ft)', 'Hungary. Prices run into the hundreds and thousands.'], ['pl', 'Złoty (zł)', 'Poland.'], ['cz', 'Koruna (Kč)', 'Czech Republic. Slovakia uses the euro.'],
      ['ro md', 'Leu (lei)', 'Romania and Moldova both use a "leu" (plural lei).'], ['bg', 'Lev (лв)', 'Bulgaria.'], ['se', 'Krona (kr)', 'Sweden. Iceland\'s króna is a different currency.'], ['is', 'Króna (kr)', 'Iceland.'],
      ['dk no fo gl', 'Krone (kr)', 'Danish krone: Denmark, the Faroes and Greenland. Norway has its own krone.'], ['ch li', 'Swiss franc (CHF)', 'Switzerland and Liechtenstein.'], ['gb gi im je gg fk', 'Pound sterling (£)', 'The UK and its islands and territories.'],
      ['al', 'Lek', 'Albania.'], ['mk', 'Denar', 'North Macedonia.'], ['rs', 'Dinar (дин.)', 'Serbia. Several Arab countries have a dinar too.'], ['ba', 'Convertible mark (KM)', 'Bosnia and Herzegovina.'],
      ['ua', 'Hryvnia (₴)', 'Ukraine.'], ['ru by', 'Ruble (₽)', 'Russia and Belarus each have a ruble.'], ['ge', 'Lari (₾)', 'Georgia.'], ['am', 'Dram (֏)', 'Armenia.'], ['az tm', 'Manat', 'Azerbaijan and Turkmenistan both call their currency the manat.'],
      ['kz', 'Tenge (₸)', 'Kazakhstan.'], ['kg', 'Som', 'Kyrgyzstan.'], ['uz', 'Soʻm (sum)', 'Uzbekistan.'], ['tj', 'Somoni', 'Tajikistan.'], ['tr', 'Lira (₺)', 'Turkey.'], ['il ps', 'Shekel (₪)', 'Israel, also used in the Palestinian territories.'],
      ['ae ma', 'Dirham', 'The UAE and Morocco both use a dirham.'], ['sa qa', 'Riyal', 'Saudi Arabia and Qatar (riyal).'], ['ir om ye', 'Rial', 'Iran, Oman and Yemen (rial).'], ['eg lb sy sd ss', 'Pound (£)', 'Egypt, Lebanon, Syria and both Sudans call theirs a pound.'],
      ['in pk np lk mu sc', 'Rupee', 'India, Pakistan, Nepal, Sri Lanka, Mauritius and Seychelles all use a rupee.'], ['bd', 'Taka (৳)', 'Bangladesh.'], ['bt', 'Ngultrum', 'Bhutan.'], ['mv', 'Rufiyaa', 'Maldives.'], ['af', 'Afghani', 'Afghanistan.'],
      ['th', 'Baht (฿)', 'Thailand.'], ['la', 'Kip (₭)', 'Laos.'], ['kh', 'Riel', 'Cambodia (US dollars are used everywhere too).'], ['vn', 'Đồng (₫)', 'Vietnam.'], ['mm', 'Kyat', 'Myanmar.'], ['my', 'Ringgit (RM)', 'Malaysia.'], ['id', 'Rupiah (Rp)', 'Indonesia. Prices have lots of zeros.'],
      ['ph', 'Philippine peso (₱)', 'Philippines.'], ['jp', 'Yen (¥)', 'Japan.'], ['cn', 'Yuan / renminbi (¥)', 'China.'], ['kr kp', 'Won (₩)', 'South Korea (and North Korea).'], ['mn', 'Tögrög (₮)', 'Mongolia.'], ['hk', 'Hong Kong dollar', 'Hong Kong.'], ['mo', 'Pataca', 'Macau.'], ['tw', 'New Taiwan dollar', 'Taiwan.'], ['sg', 'Singapore dollar', 'Singapore.'],
      ['br', 'Real (R$)', 'Brazil.'], ['ar cl co mx uy cu do', 'Peso ($)', 'Argentina, Chile, Colombia, Mexico, Uruguay, Cuba and the Dominican Republic use pesos.'], ['pe', 'Sol (S/)', 'Peru.'], ['bo', 'Boliviano (Bs)', 'Bolivia.'], ['py', 'Guaraní (₲)', 'Paraguay.'], ['ve', 'Bolívar', 'Venezuela.'],
      ['cr', 'Colón (₡)', 'Costa Rica.'], ['ni', 'Córdoba', 'Nicaragua.'], ['hn', 'Lempira', 'Honduras.'], ['gt', 'Quetzal', 'Guatemala.'], ['ht', 'Gourde', 'Haiti.'],
      ['za', 'Rand (R)', 'South Africa. Lesotho, Eswatini and Namibia peg their own money to it.'], ['bw', 'Pula', 'Botswana.'], ['mw zm', 'Kwacha', 'Malawi and Zambia both use a kwacha.'], ['ng', 'Naira (₦)', 'Nigeria.'], ['gh', 'Cedi (₵)', 'Ghana.'], ['et', 'Birr', 'Ethiopia.'], ['er', 'Nakfa', 'Eritrea.'],
      ['ke ug tz so', 'Shilling', 'Kenya, Uganda, Tanzania and Somalia use shillings.'], ['gm', 'Dalasi', 'The Gambia.'], ['sl', 'Leone', 'Sierra Leone.'], ['mg', 'Ariary', 'Madagascar.'], ['mz', 'Metical', 'Mozambique.'], ['ao', 'Kwanza', 'Angola.'], ['st', 'Dobra', 'São Tomé and Príncipe.'],
      ['ls', 'Loti', 'Lesotho.'], ['sz', 'Lilangeni', 'Eswatini.'], ['mr', 'Ouguiya', 'Mauritania.'], ['dz tn ly iq jo kw bh', 'Dinar', 'Algeria, Tunisia, Libya, Iraq, Jordan, Kuwait and Bahrain use dinars.'],
      ['sn ci ml bf ne tg bj gw cm cf td cg gq ga', 'CFA franc', 'Two CFA francs, one West African and one Central African, used by 14 countries.'], ['nc pf wf', 'CFP franc', 'French Pacific territories: New Caledonia, French Polynesia, Wallis and Futuna.'],
      ['ws', 'Tala', 'Samoa.'], ['to', 'Paʻanga', 'Tonga.'], ['vu', 'Vatu', 'Vanuatu.'], ['pg', 'Kina', 'Papua New Guinea.'], ['au ki nr tv', 'Australian dollar', 'Australia, plus Kiribati, Nauru and Tuvalu.'], ['nz ck nu tk pn', 'New Zealand dollar', 'New Zealand and the Cook Islands, Niue, Tokelau and Pitcairn.'],
    ],
  });
  return decks;
})();

// Later files (gh-*.js) replace a deck by id, read one, or drop one.
function FM_CLUE_GET(id) { return FM_CLUE_DECKS.find(d => d.id === id); }
function FM_CLUE_SET(deck) { const i = FM_CLUE_DECKS.findIndex(d => d.id === deck.id); if (i >= 0) FM_CLUE_DECKS[i] = deck; else FM_CLUE_DECKS.push(deck); return deck; }
function FM_CLUE_DROP(id) { const i = FM_CLUE_DECKS.findIndex(d => d.id === id); if (i >= 0) FM_CLUE_DECKS.splice(i, 1); }

// Places GeoGuessr covers that have no flag entry of their own: shown with the parent country's flag.
var FM_CLUE_PLACES = {
  re: { name: 'Réunion', flag: 'fr', region: 'Africa' }, yt: { name: 'Mayotte', flag: 'fr', region: 'Africa' },
  mq: { name: 'Martinique', flag: 'fr', region: 'North America' }, gp: { name: 'Guadeloupe', flag: 'fr', region: 'North America' },
  gf: { name: 'French Guiana', flag: 'fr', region: 'South America' }, pm: { name: 'Saint Pierre and Miquelon', flag: 'fr', region: 'North America' },
  bl: { name: 'Saint Barthélemy', flag: 'fr', region: 'North America' }, mf: { name: 'Saint Martin', flag: 'fr', region: 'North America' },
  sj: { name: 'Svalbard', flag: 'no', region: 'Europe' }, bq: { name: 'Caribbean Netherlands', flag: 'nl', region: 'North America', aliases: ['Bonaire'] },
  um: { name: 'U.S. Minor Outlying Islands', flag: 'us', region: 'Oceania', aliases: ['Midway'] },
};
