// Rechenkern: KMZ lesen, Gebiete einordnen, Flächen messen. Läuft im Browser und in Node.
const Core = (() => {
  const RED = { A52714: 'R', '880E4F': 'N', '9C27B0': 'N', '673AB7': 'N', C2185B: 'N' };
  const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
  const deEnt = s => s.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (m, e) => e[0] === '#'
    ? String.fromCodePoint(/^#x/i.test(e) ? parseInt(e.slice(2), 16) : +e.slice(1)) : ENT[e] ?? m);
  const clean = s => { s = (s || '').trim(); return (s.startsWith('<![CDATA[') ? s.slice(9, -3) : deEnt(s)).replace(/\u00a0/g, ' ').trim(); };
  const tag = (s, t) => { const a = s.indexOf(`<${t}>`); if (a < 0) return ''; const b = s.indexOf(`</${t}>`, a); return s.slice(a + t.length + 2, b); };
  const coords = s => s.trim().split(/\s+/).map(c => { const p = c.split(','); return [+p[0], +p[1]]; }).filter(p => isFinite(p[0]) && isFinite(p[1]));

  // KMZ ist ein ZIP: Zentralverzeichnis lesen und die KML-Datei entpacken
  async function unzip(buf) {
    const d = new DataView(buf), td = new TextDecoder(); let e = buf.byteLength - 22;
    while (e >= 0 && d.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) throw new Error('Das ist keine KMZ-Datei.');
    let p = d.getUint32(e + 16, true), n = d.getUint16(e + 10, true);
    while (n--) {
      const g = o => d.getUint16(p + o, true), name = td.decode(new Uint8Array(buf, p + 46, g(28)));
      if (/\.kml$/i.test(name)) {
        const lo = d.getUint32(p + 42, true), s = lo + 30 + d.getUint16(lo + 26, true) + d.getUint16(lo + 28, true);
        const raw = new Uint8Array(buf, s, d.getUint32(p + 20, true)), t = g(12), dt = g(14);
        const time = Date.UTC(1980 + (dt >> 9), (dt >> 5 & 15) - 1, dt & 31, t >> 11, t >> 5 & 63) + 9 * 36e5; // Google schreibt US-Pazifikzeit
        const txt = g(10) ? await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text() : td.decode(raw);
        return { txt, time };
      }
      p += 46 + g(28) + g(30) + g(32);
    }
    throw new Error('Die KMZ-Datei enthält keine Karte.');
  }

  // R = russisch besetzt, N = jüngere russische Gewinne, Y = ukrainische Vorstöße, B = seit 2022 befreit, P = ukrainische Präsenz, W = unbestätigt
  function classify(name, style) {
    const col = (/poly-(\w{6})/.exec(style) || [])[1] || '';
    if (/^\s*\[|Holding Area/.test(name)) return '';
    if (/Presence/.test(name)) return 'P';
    if (/Kharkiv Counterattack$|Kherson Counterattack|retreat from Kherson|Kyiv Axis/.test(name) && /01579B|FFD600/.test(col)) return 'B';
    return RED[col] || (/FFD600|0288D1|01579B/.test(col) ? 'Y' : /FFFFFF|BDBDBD|757575|000000/.test(col) ? 'W' : '');
  }

  // Im Einheiten-Ordner der Quelle stehen auch Schiffe, Flugplätze, Ölanlagen und Bauwerke. Die Art folgt aus dem Namen.
  const ART = ['Einheit', 'Schiff', 'Flugplatz', 'Ölanlage', 'Brücke', 'Stützpunkt'];
  const art = n => /^\d+(st|nd|rd|th)\b|\b(brigade|regiment|battalion|squadron|division|corps|army|detachment|company|group|platoon|legion|unit|militia|fleet|flotilla|cent(er|re)|command)\b/i.test(n) ? 0
    : /\b(corvette|frigate|cruiser|submarine|minesweeper|ship|ferry|tanker|patrol boat|floating crane|ursa major|port olya|class)\b/i.test(n) ? 1 : /\b(air ?(force )?base|airport|airfield|(helicopter|drone) base)\b/i.test(n) ? 2
    : /\b(refinery|oil|pumping station|petrochemical)\b/i.test(n) ? 3 : /\bbridge\b/i.test(n) ? 4 : /\b(naval base|depot|arsenal|shipyard|plant|factory|station|radar|port|terminal|storage|warehouse|hospital|headquarters|hq)\b/i.test(n) ? 5 : 0;
  // „Holding Area“: zwei Sammelflächen im Schwarzen Meer, auf denen die Quelle Einheiten ohne bekannten Ort ablegt. Umrisse vom 22. 12. 2026, falls sie in einer Fassung fehlen.
  const SAMMEL = [[[29.5719, 43.4553], [29.5874, 42.9449], [30.6776, 42.9721], [30.6508, 43.4746]], [[37.8185, 43.5091], [37.8441, 42.9819], [39.0562, 43.0086], [39.0492, 43.5252]]];
  const imRing = (r, x, y) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > y !== r[j][1] > y && x < (r[j][0] - r[i][0]) * (y - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };
  const KEINORT = /\bnot (?:an? )?(?:actual |exact )?geo/i, ungef = t => KEINORT.test(t) || /record of (?:the |an )?event|\brough\b|\bapproximate (?:coord|loc|pos|area)|\bimpact approx/i.test(t); // so kennzeichnet die Quelle Einträge ohne genauen Ort

  // Zeitangaben im Text der Quelle als [von, bis, Genauigkeit]: Tag (28/08/26 oder 4th June 2025), Monat (August 2025) oder Jahr
  const MON = 'jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec', TG = (y, m, d) => Math.round(Date.UTC(y, m, d) / 864e5), mon = w => MON.split('|').indexOf(w.slice(0, 3).toLowerCase());
  function zeiten(t) {
    const R = []; let s = t.replace(/https?:\/\/\S+/g, ' ').replace(/\b(no (?:further )?[^.\n]{0,60}\bfrom 20\d\d) to 20\d\d/gi, '$1') // „keine Funde von 2022 bis 2026“: zuletzt 2022
      .replace(/(\b(?:nothing|no (?:word|sign|news|trace)|not (?:been )?(?:seen|sighted))\b[^.\n]{0,30})?\bsince (?:\w+ )?20\d\d/gi, (m, nein) => nein ? m : ' '); // „dort seit 2023“ ist kein Datum der Sichtung, „nichts mehr seit 2023“ schon
    const nimm = (re, f) => { s = s.replace(re, (...m) => { const x = f(...m); if (!x) return m[0]; R.push(x); return ' '; }); }, tag = (y, m, d) => m >= 0 && m < 12 && d > 0 && d < 32 ? [TG(y, m, d), TG(y, m, d), 0] : null;
    nimm(/(?<![\d/])(\d{1,2})\/(\d{1,2})\/(?:20)?(\d\d)(?![\d/])/g, (_, d, m, y) => tag(2000 + +y, m - 1, +d));
    nimm(new RegExp('\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+(?:of\\s+)?(' + MON + ')[a-z]*\\.?,?\\s+(20\\d\\d)\\b', 'gi'), (_, d, m, y) => tag(+y, mon(m), +d));
    nimm(new RegExp('\\b(' + MON + ')[a-z]*\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?,?\\s+(20\\d\\d)\\b', 'gi'), (_, m, d, y) => tag(+y, mon(m), +d));
    nimm(new RegExp('\\b(' + MON + ")[a-z]*\\.?,?\\s+(?:'|20)?(2[2-9])\\b(?!\\/|st|nd|rd|th)", 'gi'), (_, m, y) => [TG(2000 + +y, mon(m), 1), TG(2000 + +y, mon(m) + 1, 0), 1]);
    nimm(/\b(202[2-9])\b/g, (_, y) => [TG(+y, 0, 1), TG(+y, 11, 31), 2]);
    return R; }
  // Jüngste Zeitangabe, höchstens bis zum Kartenstand neu; spätere Tage sind Tippfehler
  const juengste = (R, neu) => R.filter(z => z[0] <= neu + 1).map(z => [Math.min(z[1], neu), z[2]]).sort((a, b) => b[0] - a[0] || a[1] - b[1])[0];

  // ---------- Tag des Ereignisses statt Tag der Meldung. Setzt e.d (Ereignis), e.p (Tag der Meldung) und e.v: 'tag' belegt, 'monat' nur Monat belegt, 'bis' nur spätester Tag belegt, 'offen' Rückblick ohne Datum. Ohne Hinweis bleibt alles, wie es ist.
  const KOR = [[/144th Motor Rifle Division[^]*Mykhailov|Mykhailov[^]*144th/i, '', 'https://interfax.com.ua/news/general/1256891.html']]; // von Hand: [Muster, 'JJJJ-MM-TT', 'JJJJ-MM' oder '' für unbekannt, Beleg]
  const MO = '(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sept?(?:ember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\\b\\.?', AB = TG(2022, 1, 24);
  const VW = '\\s+(?:on |in |the |early |late |mid-?|end of |start of |beginning of |night of |evening of |morning of )*$', NEIN = new RegExp('\\b(?:since|after|compared (?:to|with)|captured|occupied|liberated|built)' + VW, 'i'), BIS = new RegExp('\\b(?:before|until|till|prior to|by|published|posted|uploaded|released|shared|seen)' + VW + '|\\bbetween\\b[^.;]{0,45}$', 'i');
  const RUECK = /\barchive|\bnot recent\b|\bold(?:er)? (?:image|footage|video|photo|clip)|\bearlier (?:in the|this) (?:week|month|year|summer|autumn)|\(before \d|\b(?:season|episode) (?:of|\d)|\d(?:st|nd|rd|th) (?:season|episode|phase|stage)\b|\bcompilation\b|\brecap\b|\bmontage\b|\b(?:weeks?|months?|years?) ago\b|\blast (?:month|year|summer|autumn|spring|winter)\b|\bover the (?:past|last) (?:\w+ )?(?:weeks|months|year)|\bin recent (?:weeks|months)\b|\bpreviously un\w+|\bunpublished\b|\bundated\b|\b(?:exact )?date (?:is )?(?:unknown|unclear|not known)/i;
  // Der genannte Tag gehört zu einer Vorgeschichte, nicht zum gezeigten Ereignis: „nachdem … am 5. März erobert worden war“, „der Mann hinter dem Anschlag vom Mai“, „der 7. Oktober“
  const VORG = /\bafter\b[^.;]*\b(?:was|were|had|has|have|reclaimed|retook|captured|recaptured|seized|took|fell|left|crashed)\b[^.;]*$|\b(?:was|were|been) (?:previously |first |reportedly )?(?:captured|recaptured|taken (?:by|over|from)|seized|occupied|liberated|lost|abandoned)\b[^.;]{0,70}$|\b(?:behind|responsible for|committed|(?:who|which|that) carried out|involved in|participated in|took part in|suspected of|commemorat\w+|anniversary of)\b[^.;]{0,80}$|\b(?:who|which|whose predecessor)\b[^.;]{0,60}\b(?:killed|died|eliminated|assassinated)\b[^.;]{0,40}$/i, OKT7 = /^(?:October 7|7 October)(?:th)?(?!,? 202[4-9])(?:,? 2023)?(?:['’]s)? (?:\w+ )?(?:onslaught|attack|massacre|terror|war\b|hostage|invasion|event|assault|kidnap)/i;
  function datiere(e) {
    if (e.p != null) return e; const p = e.d, t = e.t, T = new Set(), M = new Set(), B = new Set(), vor = m => t.slice(Math.max(0, m.index - 50), m.index), satz = m => t.slice(Math.max(0, m.index - 220), m.index), J = new Date(p * 864e5).getUTCFullYear(), setz = (d, v) => { e.p = p; e.v = v; e.d = d; return e; };
    const ende = (y, m) => TG(y, m + 1, 0), k = KOR.find(a => a[0].test(t)); if (k) { if (k[2] && !e.l.includes(k[2])) e.l = [...e.l, k[2]]; const z = k[1].split('-').map(Number); return k[1] ? z[2] ? setz(TG(z[0], z[1] - 1, z[2]), 'tag') : setz(ende(z[0], z[1] - 1), 'monat') : setz(p, 'offen'); }
    let unklar = false; const tag = (m, y, mo, d) => { if (!(d > 0 && d < 32 && mo >= 0 && mo < 12) || NEIN.test(vor(m)) || VORG.test(satz(m)) || OKT7.test(t.slice(m.index, m.index + 60))) return; let x = TG(y || J, mo, d); if (!y && x > p + 1) x = TG(J - 1, mo, d); if (x <= p + 1 && x >= AB && (y || p - x < 200)) (BIS.test(vor(m)) ? B : T).add(Math.min(x, p)); };
    for (const m of t.matchAll(new RegExp('\\b(\\d{1,2})(?:st|nd|rd|th)?(?: of)? ' + MO + ',?(?: (20\\d\\d)\\b)?', 'g'))) tag(m, +m[3] || 0, mon(m[2]), +m[1]);
    for (const m of t.matchAll(new RegExp('\\b' + MO + ' (\\d{1,2})(?:st|nd|rd|th)?\\b(?!:)(?:,? (20\\d\\d)\\b)?', 'g'))) tag(m, +m[3] || 0, mon(m[1]), +m[2]);
    for (const m of t.matchAll(/\b(20\d\d)-(\d\d)-(\d\d)\b/g)) tag(m, +m[1], m[2] - 1, +m[3]);
    for (const m of t.matchAll(/\b(\d{1,2})([./])(\d{1,2})[./](20\d\d|2\d)\b/g)) if (m[2] === '/' && +m[1] < 13 && +m[3] < 13 && m[1] - m[3]) unklar = true; else tag(m, +m[4] % 100 + 2000, m[3] - 1, +m[1]); // 11/02/2026 ist zweideutig
    const L = [...T].sort((a, b) => b - a); if (L.length && L[0] - L.at(-1) <= 3) return L[0] < p ? setz(L[0], 'tag') : e; if (L.length) return e;
    if (/\byesterday\b/i.test(t)) return setz(p - 1, 'tag');
    for (const m of t.matchAll(new RegExp('\\b(?:(in|from|during|of|[Aa]rchive,?) )?(?:early |mid-?|late )?' + MO + '(?: (20\\d\\d))?', 'g'))) { if (!m[1] && !m[3] || NEIN.test(vor(m)) || VORG.test(satz(m)) || /\d(?:st|nd|rd|th)? $/.test(vor(m)) || /^ \d{1,2}(?:st|nd|rd|th)?\b(?!\d)/.test(t.slice(m.index + m[0].length))) continue; const mo = mon(m[2]); let y = +m[3] || J, x = ende(y, mo); if (!m[3] && TG(y, mo, 1) > p) x = ende(--y, mo); if (x >= AB && TG(y, mo, 1) <= p) (BIS.test(vor(m) + (m[1] ? m[1] + ' ' : '')) ? B : M).add(Math.min(x, p)); }
    if (M.size === 1) { const x = [...M][0]; if (x < p) return setz(x, 'monat'); }
    if (!M.size && B.size) { const x = Math.max(...B); if (x < p) return setz(x, 'bis'); }
    const X = (e.l || []).map(l => Array.isArray(l) ? l[0] : l).map(l => /(?:x|twitter)\.com\/[^/]+\/status\/(\d{15,20})/.exec(l)).filter(Boolean).map(m => Math.floor((Number(BigInt(m[1]) >> 22n) + 1288834974657) / 864e5)), a = X.length ? Math.min(...X) : p;
    if (a < p - 2 && p - a < 400) return setz(a, 'bis');
    return unklar || RUECK.test(t) ? setz(p, 'offen') : e;
  }
  function parse(txt, full) {
    const areas = [], lines = [], events = [], units = [];
    for (const f of txt.split('<Folder>').slice(1)) {
      const fn = clean(tag(f, 'name')), imp = /Important/i.test(fn), fr = /^Front/i.test(fn), un = /Unit Positions/i.test(fn), ge = /Geo/i.test(fn);
      if (!imp && !fr && !(full && (un || ge))) continue;
      const ab = units.length, flaechen = [];
      for (const m of f.matchAll(/<Placemark>([\s\S]*?)<\/Placemark>/g)) {
        const p = m[1], name = clean(tag(p, 'name'));
        if (imp && p.includes('<Polygon>')) {
          const c = classify(name, tag(p, 'styleUrl')); if (!c) continue;
          for (const q of p.split('<Polygon>').slice(1)) {
            const rings = [...q.matchAll(/<coordinates>([\s\S]*?)<\/coordinates>/g)].map(x => coords(x[1])).filter(r => r.length > 3);
            if (rings.length) areas.push({ c, name, rings });
          }
        } else if (fr && p.includes('<LineString>')) lines.push(coords(tag(p, 'coordinates')));
        else if (un && p.includes('<Polygon>')) for (const x of p.matchAll(/<coordinates>([\s\S]*?)<\/coordinates>/g)) flaechen.push(coords(x[1]));
        else if (full && p.includes('<Point>')) {
          const [lo, la] = coords(tag(p, 'coordinates'))[0] || []; if (la === undefined) continue;
          const d = clean(tag(p, 'description')).replace(/<img[^>]*>/gi, '').replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '');
          if (ge) {
            const t = /^\[(\d\d)\/(\d\d)\/(\d\d)\]/.exec(name); if (!t) continue;
            const body = d.replace(/^Location:[^\n]*\n?/, '').replace(/^Description:\s*/, '').replace(/\ncode:[\s\S]*$/, '');
            const links = [...new Set(body.match(/https:\/\/[^\s"'<>]+/g) || [])].slice(0, 6);
            events.push([Math.round(Date.UTC(2000 + +t[1], t[2] - 1, +t[3]) / 864e5), /code:\s*UA/.test(d) || (!/code:\s*RU/.test(d) && /\]\s*U/i.test(name)) ? 1 : 0,
              +la.toFixed(5), +lo.toFixed(5), body.replace(/https?:\/\/\S+/g, '').replace(/\s+/g, ' ').trim(), links]);
          } else if (un) {
            const roh = (/(?:^|\n)\s*Last (?:Known )?Location[^\n:]*:([\s\S]*?)(?=\n\s*(?:Older Geolocations|SIDC)|$)/i.exec(d) || [])[1] || '';
            let l = roh.split(/\n+/).map(z => z.replace(/https?:\/\/\S+/g, ' ').replace(/\s+/g, ' ').replace(/^(?:\s|and\b|&|,)+|(?:\s|\band|&|,)+$/gi, '')).filter(Boolean).join(' · '); if (l.length > 200) l = l.slice(0, l.lastIndexOf(' ', 199)) + ' …';
            units.push([/Ukrain/i.test(fn) ? 1 : 0, name, +la.toFixed(4), +lo.toFixed(4), l, [...new Set(roh.match(/https?:\/\/[^\s"'<>]+/g) || [])].slice(0, 3), art(name), [roh, (/\n\s*Older Geolocations 2[^\n:]*:([\s\S]*)$/i.exec(d) || [])[1] || '']]);
          }
        }
      }
      for (const u of units.slice(ab)) if ((flaechen.length ? flaechen : SAMMEL).some(r => imRing(r, u[3], u[2])) || KEINORT.test(u[4])) u[2] = u[3] = null; // ohne Ort: nie auf die Karte
    }
    events.sort((a, b) => b[0] - a[0]);
    // Letzte Sichtung: [Tag, Genauigkeit 0 Tag, 1 Monat, 2 Jahr; +4: nur aus älteren Angaben der Karte]. Ohne Zeitangabe im Text zählt das Datum des verlinkten X-Beitrags.
    const neu = events.length ? events[0][0] : 1e9, ausX = t => [...t.matchAll(/(?:x|twitter)\.com\/[^/\s]+\/status\/(\d{15,20})/g)].map(m => Math.floor((Number(BigInt(m[1]) >> 22n) + 1288834974657) / 864e5)).map(d => [d, d, 0]);
    for (const u of units) { const [a, b] = u.pop(), x = juengste(zeiten(a), neu) || juengste(ausX(a), neu), y = x ? null : juengste(zeiten(b), neu) || juengste(ausX(b), neu); u.push(x ? x[0] : y ? y[0] : 0, x ? x[1] : y ? y[1] + 4 : 0); }
    return { areas, lines, events, units };
  }

  // Koordinaten kompakt als Text (Differenzen, 0,0001° genau)
  const enc = r => { let px = 0, py = 0, s = ''; for (const [x, y] of r) { const a = Math.round(x * 1e4), b = Math.round(y * 1e4); for (let v of [a - px, b - py]) { v = v < 0 ? ~(v << 1) : v << 1; while (v >= 32) { s += String.fromCharCode((32 | v & 31) + 63); v >>= 5; } s += String.fromCharCode(v + 63); } px = a; py = b; } return s; };
  const dec = s => { const r = []; let i = 0, x = 0, y = 0; const nx = () => { let b, sh = 0, v = 0; do { b = s.charCodeAt(i++) - 63; v |= (b & 31) << sh; sh += 5; } while (b >= 32); return v & 1 ? ~(v >> 1) : v >> 1; }; while (i < s.length) { x += nx(); y += nx(); r.push([x / 1e4, y / 1e4]); } return r; };

  // Flächen über waagerechte Schnittlinien (alle 0,0025° ≈ 280 m): Vereinigung, Schnitt und Differenz werden zu Intervallrechnung
  const Y0 = 44.2, DY = 0.0025, NR = 3360, RAD = Math.PI / 180;
  const KM = Float64Array.from({ length: NR }, (_, k) => { const f = (Y0 + (k + .5) * DY) * RAD, e2 = .00669438, w = 1 - e2 * Math.sin(f) ** 2, a = 6378.137; return a * a * (1 - e2) / (w * w) * Math.cos(f) * RAD * RAD * DY; });
  const merge = l => { if (l.length < 2) return l; l.sort((a, b) => a[0] - b[0]); const o = [l[0].slice()]; for (const [a, b] of l) { const z = o[o.length - 1]; if (a <= z[1]) { if (b > z[1]) z[1] = b; } else o.push([a, b]); } return o; };
  function rows(polys) {
    const out = Array.from({ length: NR }, () => []);
    for (const rings of polys) {
      const b = new Map();
      for (const r of rings) for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
        let [x1, y1] = r[j], [x2, y2] = r[i]; if (y1 === y2) continue; if (y1 > y2) [x1, y1, x2, y2] = [x2, y2, x1, y1];
        const a = Math.max(0, Math.ceil((y1 - Y0) / DY - .5)), z = Math.min(NR - 1, Math.ceil((y2 - Y0) / DY - .5) - 1);
        for (let k = a; k <= z; k++) { let v = b.get(k); if (!v) b.set(k, v = []); v.push(x1 + (Y0 + (k + .5) * DY - y1) / (y2 - y1) * (x2 - x1)); }
      }
      for (const [k, v] of b) { v.sort((p, q) => p - q); for (let i = 0; i + 1 < v.length; i += 2) out[k].push([v[i], v[i + 1]]); }
    }
    return out.map(merge);
  }
  const inter = (A, B) => A.map((a, k) => { const b = B[k], o = []; let i = 0, j = 0; while (i < a.length && j < b.length) { const s = Math.max(a[i][0], b[j][0]), e = Math.min(a[i][1], b[j][1]); if (s < e) o.push([s, e]); a[i][1] < b[j][1] ? i++ : j++; } return o; });
  const sub = (A, B) => A.map((a, k) => { const o = []; for (let [s, e] of a) { for (const [p, q] of B[k]) { if (q <= s) continue; if (p >= e) break; if (p > s) o.push([s, p]); s = Math.max(s, q); if (s >= e) break; } if (s < e) o.push([s, e]); } return o; });
  const km2 = A => { let t = 0; A.forEach((a, k) => { for (const [s, e] of a) t += (e - s) * KM[k]; }); return t; };
  // Fläche des Schnitts, auf einen Breitenbereich begrenzt
  const lap = (A, B, a = 0, z = NR - 1) => { let t = 0; for (let k = a; k <= z; k++) { const p = A[k], q = B[k]; let i = 0, j = 0; while (i < p.length && j < q.length) { const s = Math.max(p[i][0], q[j][0]), e = Math.min(p[i][1], q[j][1]); if (s < e) t += (e - s) * KM[k]; p[i][1] < q[j][1] ? i++ : j++; } } return t; };
  const span = A => { let a = 0, z = NR - 1; while (a < NR && !A[a].length) a++; while (z > a && !A[z].length) z--; return [Math.min(a, NR - 1), z]; };

  // ---------- Meldungen einordnen: allein nach Stichwörtern im Originaltext, Ort, Datum und Link
  // Kennung: [Name, Punkte]
  const TH = { opf: ['Zivile Opfer', 6], bru: ['Brücke', 5], oel: ['Öl und Gas', 5], ene: ['Energie', 5], flu: ['Flugplatz, Flugzeuge', 5], haf: ['Schiffe, Häfen', 5], ind: ['Industrie, Rüstung', 5], fro: ['Frontverlauf', 8], bah: ['Bahn', 4], mun: ['Depot, Stützpunkt', 4], lua: ['Luftabwehr, Raketen', 4], ziv: ['Zivile Ziele', 4], fer: ['Angriff im Hinterland', 3], ger: ['Militärgerät', 2], dro: ['Drohnen', 1], son: ['Übriges', 1] };
  const CIV = /civilian|\bfamil(y|ies)\b|\bchild(ren)?\b|apartment|residential|high-rise|\bhouses?\b|hospital|\bschool\b|lyceum|cathedral|church|medical van|ambulance|minibus|\bbus\b|\btrams?\b|trolleybus|pedestrian|\ba person\b|people (have been|were|was)|\b(man|woman) (and|was|were)\b|on the streets|\boffice of\b/i;
  const TOT = /\bkill(ed|s)\b|casualit|casualt|\bdead\b|\bdied\b|injur|wounded|rubble/i, SOL = /soldier|troops|infantry|servicem[ae]n|occupier|position|militar|fighters/i;
  const RX = [['bru', /bridge|overpass|viaduct|\bdam\b|pontoon/i], ['oel', /refiner|\boil\b|pipeline|(?<!rocket |missile )\bfuel\b|\blng\b|gas (plant|processing|terminal|storage|compressor)|tank farm/i], ['ene', /power (plant|station)|substation|energy (infra|facil)|hydroelectric|\b(tpp|chpp?|hpp|npp|znpp)\b/i], ['bah', /\brail|locomotive|\btrains?\b/i],
    ['flu', /air(field|base|port)\b|air base|\b(su|mig|tu|il|ka|mi)-\d{1,3}\w?\b|helicopter|fighter jet|strategic bomber/i], ['haf', /\b(ship|vessel|frigate|corvette|submarine|tanker|ferry|barge|boats?|port|harbou?r)\b|\bnaval\b(?! infantry)|shadow fleet|black sea fleet/i], ['ind', /\b(plant|factory|factories|shipyard|arsenal|manufacturer)\b|production (facility|site)/i],
    ['lua', /\bs-?[34]00\b|\bbuk\b|pantsir|\btor-?m\d|\bradar\b|iskander|\bpatriot\b|himars|iris-?t|nasams|(air.?defen[cs]e|missile) (system|batter|launcher|unit|complex)|\blauncher/i], ['mun', /\bammo\b|ammunition|(?<!\b(?:tram|bus|trolleybus|train|locomotive|railway) )\bdepots?\b|warehouse|command (post|cent)|headquarters|\bhq\b|barracks|training (ground|cent|area)|deployment point|staging area/i],
    ['fro', /(rais|hoist)\w* (a |the |their |its )?(\w+ )?flags?\b|flag.?rais|liberat|(captur|seiz|taking|took|clear|enter|control)\w* (of |over )?(the )?(village|town|city|settlement)|\badvanc|infiltrat|counter.?(attack|offensive)|mechani[sz]ed assault|under .{0,12}control\b/i]];
  const GER = /\btanks?\b|\bifvs?\b|\bapcs?\b|\bbtr|\bbmp|mt-?lb|howitzer|artillery|\bguns?\b|\bmlrs\b|\bgrad\b|\bspg\b|truck|vehicle|hmmwv|mrap|turtle|buggy|\bquad\b|motorc|convoy|\bafv\b|self-propelled/i, DRO = /drone|\buav|\bfpv|geran|shahed|lancet|moln(i)?ya|loiter/i;
  const TAT = /str(ike|uck)|\bhit|attack|destr(oy|uct)|damag|burn|on fire|\bfires\b|\ba fire\b|explo|collaps|sunk|sank|shell|impact|blew up|blown|repair|closed|kill|bomb|crash|shot down|disabled/i, FOLGE = /destr(oy|uct)|damag|burn|on fire|\bfires\b|\ba fire\b|smok|collaps|\bsunk\b|\bsank\b|aftermath|\bresults?\b|closed|rubble|disabled|repair/i, VAGE = /reported(ly)?\b|possibl|\bclaim|alleg|likely|unconfirmed|not sure|cannot sure|pretend/i;
  const klar = t => t.replace(/\bnot (showing|at|near|the)\b[^.,;]*/gi, ''); // „zeigt nicht den Flugplatz“ zählt nicht als Flugplatz
  const thema = t => { t = klar(t); const c = CIV.test(t) && !SOL.test(t); if (c && TOT.test(t)) return 'opf'; for (const [k, r] of RX) if (r.test(t)) return k; return c ? 'ziv' : GER.test(t) ? 'ger' : DRO.test(t) ? 'dro' : 'son'; };
  // Aufnahmen, die die Quelle selbst als älter kennzeichnet, oder mit einer früheren Jahreszahl
  const kern = t => t.toLowerCase().replace(/archived?( footage)?|[[\]():]|\d+:\d+|[\s\d–-]+/g, ' ').replace(/\s+/g, ' ').trim();
  const alt = e => { if (e.v === 'offen') return true; const y = new Date(e.d * 864e5).getUTCFullYear(); return /\barchive|not recent|\bold (image|footage|video|photo)|earlier (in the|this) month|\(before \d/i.test(e.t) || [...e.t.matchAll(/\b(20[12]\d)\b/g)].some(m => +m[1] < y); };
  // Zeitpunkt des verlinkten X-Beitrags: steckt in der Beitragsnummer (Millisekunden seit 4. 11. 2010). Nur wenn er zum Datum der Meldung passt.
  const zeit = e => { let b = null; for (const l of e.l || []) { const m = /^https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/[^/]+\/status\/(\d{15,20})/.exec(l); if (!m) continue; const t = Number(BigInt(m[1]) >> 22n) + 1288834974657; if (Math.abs(Math.floor(t / 864e5) - e.d) <= 1 && (b === null || t > b)) b = t; } return b; };
  const neueste = (E, n = 20) => { const L = E.map((e, i) => [e, i]).sort((a, b) => b[0].d - a[0].d || a[1] - b[1]).slice(0, 400).filter(x => !alt(x[0])).map(([e, i]) => [e, zeit(e) ?? 0, i]); return L.sort((a, b) => b[0].d - a[0].d || b[1] - a[1] || a[2] - b[2]).slice(0, n).map(x => x[0]); }; // neuester Tag zuerst, darin nach Uhrzeit des Beitrags
  // Rangliste: km(e) Abstand zur Frontlinie, anlage(e, thema) erfasste Anlage am Ort, bewegt(e) Front dort in 7 Tagen verschoben
  function rang(E, { km, anlage, bewegt }) {
    const old = new Set(E.filter(alt).map(e => kern(e.t))), L = E.filter(e => !alt(e) && !old.has(kern(e.t))).map(e => {
      const w = [], k = km(e), tat = TAT.test(e.t); let th = thema(e.t); if ((th === 'dro' || th === 'son') && tat && k > 100) th = 'fer';
      const voll = tat || th === 'fro'; let p = voll ? TH[th][1] : Math.min(2, TH[th][1]); w.push([TH[th][0] + (voll ? '' : ', ohne Vorfall'), p]); const add = (t, n) => { p += n; w.push([t, n]); };
      if (th === 'opf' && /\bkill(ed|s)\b|\bdead\b|\bdied\b/i.test(e.t)) add('Tote genannt', 1); else if (th !== 'opf' && FOLGE.test(e.t)) add('Schaden oder Brand genannt', 1);
      if (tat && k > 100) add(`${(Math.round(k / 10) * 10).toLocaleString('de-DE')} km von der Front`, k > 500 ? 2 : 1);
      const a = anlage(e, th); if (a && voll) add('erfasste Anlage', 1); if (bewegt(e)) add('Front hier in 7 Tagen verschoben', th === 'fro' ? 3 : 1); if (VAGE.test(e.t)) add('laut Quelle nicht gesichert', -1);
      return { e, th, p, w, k, a }; }).sort((a, b) => b.p - a.p || b.e.d - a.e.d || b.e.t.length - a.e.t.length);
    const G = []; for (const x of L) { const far = x.k > 50, g = G.find(g => { const r = far && g.k > 50 ? 15 : 5, dy = (g.e.la - x.e.la) * 111.2, dx = (g.e.lo - x.e.lo) * 111.3 * Math.cos(x.e.la * Math.PI / 180); return (far && g.k > 50 || g.th === x.th) && dx * dx + dy * dy <= r * r; }); g ? g.all.push(x.e) : G.push({ ...x, all: [x.e] }); }
    for (const g of G) { const n = g.all.length; if (n > 1) { const b = Math.min(3, n - 1); g.p += b; g.w.push([`${n} Meldungen am Ort`, b]); } g.d1 = Math.min(...g.all.map(e => e.d)); g.d2 = Math.max(...g.all.map(e => e.d)); }
    return G.sort((a, b) => b.p - a.p || b.all.length - a.all.length || b.d2 - a.d2);
  }
  // Truppengattung nach dem Namen der Einheit, Zeichen angelehnt an die NATO-Symbole. Nennt der Name keine, bleibt der Kasten leer.
  const GA = [['sch', 'Schiffe', /\bUSN?S\b|\bUSS\b/], ['spz', 'Spezialkräfte', /special (?:forces|operation|purpose|mission)|spetsnaz|\bSSO\b|\bSOF\b|\bGUR\b|\bHUR\b|\bSBU\b|commando|ranger|\bspn\b|\bomega\b|special unit/i], ['dro', 'Drohnen', /drone|unmanned|\bUAV|\bUAS\b|\bUSF\b|drohne/i], ['flg', 'Flieger', /aviation|bomber|helicopter|fighter|air ?wing|squadron|tactical airbase|flugzeug|fliegerregiment|hubschrauber/i], ['flak', 'Flugabwehr', /air defen[cs]e|anti-?aircraft/i], ['art', 'Artillerie, Raketen', /artiller|rocket|\bMLRS\b|missile|mortar|howitzer|raketenwerfer/i], ['auf', 'Aufklärung', /recon|scout/i], ['llg', 'Luftlandetruppen', /airborne|air assault|\bVDV\b|paratroop|parachute|airmobile/i], ['mar', 'Marineinfanterie', /marine|naval infantry|coastal defen/i], ['pzg', 'mechanisierte Infanterie', /mechani[sz]ed|motor(?:i[sz]ed)? rifle|motori[sz]ed/i], ['pz', 'Panzer', /\btank\b|armou?red/i], ['ing', 'Pioniere', /engineer|sapper|pontoon/i], ['inf', 'Infanterie, Sturmtruppen', /infantry|\brifle|assault|storm|j(?:ae|ä|a)ger\b/i], ['ter', 'Territorialverteidigung', /territorial|\bTRO\b|\bTDF\b/i], ['gar', 'Nationalgarde, Grenzschutz, Polizei', /national guard|\[NG\]|rosgvard|border|police|security/i]];
  const gattung = n => { for (const g of GA) if (g[2].test(n)) return g[0]; return ''; }, gName = k => GA.find(g => g[0] === k)?.[1] || '';
  // Zeichen in einen Kasten mit Mitte x, y malen. Farbe und Strichstärke setzt der Aufrufer.
  const maleGa = (g, k, x, y, w, h) => { const a = w / 2, b = h / 2, X = () => { g.moveTo(x - a, y - b); g.lineTo(x + a, y + b); g.moveTo(x + a, y - b); g.lineTo(x - a, y + b); }, E = () => { g.moveTo(x + a * .62, y); g.ellipse(x, y, a * .62, b * .56, 0, 0, 7); }, t = s => { const c = g.fillStyle; g.fillStyle = g.strokeStyle; g.font = `700 ${Math.round(h * .74)}px Barlow,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y + h * .04); g.textAlign = 'left'; g.fillStyle = c; }; g.beginPath();
    if (k === 'sch') { g.moveTo(x - a * .66, y + b * .08); g.lineTo(x + a * .66, y + b * .08); g.lineTo(x + a * .42, y + b * .6); g.lineTo(x - a * .42, y + b * .6); g.closePath(); g.moveTo(x, y + b * .08); g.lineTo(x, y - b * .62); g.moveTo(x - a * .24, y - b * .28); g.lineTo(x + a * .24, y - b * .28); } else if (k === 'inf') X(); else if (k === 'pz') E(); else if (k === 'pzg') { X(); E(); } else if (k === 'llg') { X(); g.moveTo(x - a * .34, y + b * .86); g.arc(x - a * .17, y + b * .86, a * .17, Math.PI, 0); g.arc(x + a * .17, y + b * .86, a * .17, Math.PI, 0); } else if (k === 'auf') { g.moveTo(x - a, y + b); g.lineTo(x + a, y - b); } else if (k === 'dro') { g.moveTo(x - a * .66, y - b * .3); g.lineTo(x, y + b * .42); g.lineTo(x + a * .66, y - b * .3); } else if (k === 'mar') { g.moveTo(x, y - b * .66); g.lineTo(x, y + b * .6); g.moveTo(x - a * .24, y - b * .3); g.lineTo(x + a * .24, y - b * .3); g.moveTo(x - a * .42, y + b * .1); g.quadraticCurveTo(x, y + b * 1.1, x + a * .42, y + b * .1); } else if (k === 'flak') { g.moveTo(x - a, y + b); g.quadraticCurveTo(x, y - b * .9, x + a, y + b); } else if (k === 'ing') { g.moveTo(x - a * .5, y + b * .45); g.lineTo(x - a * .5, y - b * .35); g.lineTo(x + a * .5, y - b * .35); g.lineTo(x + a * .5, y + b * .45); g.moveTo(x, y - b * .35); g.lineTo(x, y + b * .45); } else if (k === 'flg') { g.moveTo(x, y); g.ellipse(x - a * .32, y, a * .32, b * .36, 0, 0, 7); g.moveTo(x, y); g.ellipse(x + a * .32, y, a * .32, b * .36, 0, Math.PI, Math.PI + 7); }
    g.stroke(); if (k === 'art') { const c = g.fillStyle; g.beginPath(); g.arc(x, y, b * .4, 0, 7); g.fillStyle = g.strokeStyle; g.fill(); g.fillStyle = c; } else if (k === 'spz') t('SF'); else if (k === 'ter') t('T'); else if (k === 'gar') t('NG'); };
  // Neun Monate vor einem Tag: älter heißt graue Einheit
  const neunM = d => { const t = new Date(d * 864e5); return TG(t.getUTCFullYear(), t.getUTCMonth() - 9, t.getUTCDate()); };
  // Automatische Übersetzung: Pakete welt-de-*.js, Schlüssel ist eine Prüfsumme des englischen Textes. Ohne Eintrag bleibt der Text englisch.
  const h53 = s => { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36); };
  let DE = null; const deZu = o => { DE ??= {}; for (const k in o) if (o[k]) DE[k] = o[k]; }, deut = t => (DE && t && DE[h53(t)]) || '', he = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const txt = (t, n = 0) => { if (!t) return 'Ohne Beschreibung'; const d = deut(t), k = s => he(n && s.length > n ? s.slice(0, n - 2) + ' …' : s); return d ? `<span class="ut" lang="de" data-en="${he(t)}">${k(d)}</span>` : k(t); };
  // Weichen die beiden Übersetzungsprogramme voneinander ab, steht die zweite Fassung dabei
  const US = {}, usZu = (t, u) => { if (u) US[h53(t)] = u; else delete US[h53(t)]; };
  const orig = t => { if (!deut(t)) return ''; const u = US[h53(t)]; return '<button class="lk" data-or="1" title="Automatisch übersetzt. Zeigt den Originaltext.">Original</button>' + (u ? `<span class="us"><b>Übersetzung unsicher.</b> Zweite Fassung: „${he(u)}“</span>` : ''); };
  const hinw = () => DE ? 'Texte automatisch übersetzt, unübersetzte im englischen Original.' : 'Texte im englischen Original.';
  return { h53, deZu, usZu, deut, txt, orig, hinw, GA, gattung, gName, maleGa, TH, ART, art, ungef, zeiten, neunM, thema, zeit, datiere, neueste, rang, lap, span, unzip, parse, enc, dec, rows, inter, sub, km2, KM, Y0, DY };
})();
if (typeof module !== 'undefined') module.exports = Core;
