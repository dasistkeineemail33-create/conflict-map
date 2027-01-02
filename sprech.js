// Conflict-Map: Sprecher, gemeinsamer Teil für App und Automatik. Wählt die Meldungen der letzten drei Tage aus und schreibt sie so um, dass eine Stimme sie richtig liest.
// Der Wortlaut bleibt: Es werden nur Zahlen, Daten, Einheiten und Abkürzungen ausgeschrieben und die Quelle genannt.
((w, f) => { const o = f(); if (typeof module === 'object' && module.exports) module.exports = o; else w.Sprech = o; })(typeof window === 'object' ? window : globalThis, () => {
  const K = ['ua', 'mo', 'me', 'sd', 'ye', 'mm', 'cu', 'ht'], AUS = { ua: 'aus der Ukraine', mo: 'aus dem Mittleren Osten', me: 'aus dem Nahen Osten', sd: 'aus dem Sudan', ye: 'aus dem Jemen', mm: 'aus Myanmar', cu: 'aus Kuba', ht: 'aus Haiti' };
  const h53 = s => { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36); };

  // ---------- Zahlen in Worten
  const E1 = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'], Z1 = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
  function wort(n, innen) {
    if (n < 20) return E1[n];
    if (n < 100) { const e = n % 10; return (e ? (e === 1 ? 'ein' : E1[e]) + 'und' : '') + Z1[Math.floor(n / 10)]; }
    if (n < 1000) { const h = Math.floor(n / 100), r = n % 100; return (h === 1 ? innen ? 'ein' : '' : E1[h]) + 'hundert' + (r ? wort(r, 1) : ''); }
    if (n < 1e6) { const t = Math.floor(n / 1000), r = n % 1000; return (t === 1 ? innen ? 'ein' : '' : wort(t, innen).replace(/eins$/, 'ein')) + 'tausend' + (r ? wort(r, 1) : ''); }
    const m = Math.floor(n / 1e6), r = n % 1e6; return (m === 1 ? 'eine Million' : wort(m) + ' Millionen') + (r ? ' ' + wort(r) : '');
  }
  const ord = (n, e = '') => { const r = n % 100, k = { 1: 'erst', 3: 'dritt', 7: 'siebt', 8: 'acht' }; if (r && r < 20) return (n > r ? wort(n - r) : '') + (k[r] || E1[r] + 't') + 'e' + e; return wort(n) + 'ste' + e; };

  // ---------- Abkürzungen und Zeichen
  const MON = 'Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember';
  const ABK = [[/\bkm²/g, 'Quadratkilometer'], [/\bkm\/h\b/g, 'Kilometer pro Stunde'], [/\bkm\b/g, 'Kilometer'], [/(?<=\d ?)m\b(?!²)/g, ' Meter'], [/(?<=\d ?)kg\b/g, ' Kilogramm'], [/(?<=\d ?)t\b/g, ' Tonnen'], [/\bMW\b/g, 'Megawatt'], [/\bGW\b/g, 'Gigawatt'], [/\bkV\b/g, 'Kilovolt'], [/\s?%/g, ' Prozent'], [/\s?°\s?C?\b/g, ' Grad'], [/\s?€/g, ' Euro'], [/(?:US)?\$\s?(\d[\d.,]*(?:\s(?:Millionen|Milliarden))?)/g, '$1 Dollar'], [/(\d)\s?\$/g, '$1 Dollar'], [/\bMio\b\.?/g, 'Millionen'], [/\bMrd\b\.?/g, 'Milliarden'], [/\bca\./g, 'circa'], [/\bz\.\s?B\./g, 'zum Beispiel'], [/\bu\.\s?a\./g, 'unter anderem'], [/\bd\.\s?h\./g, 'das heißt'], [/\bbzw\./g, 'beziehungsweise'], [/\busw\./g, 'und so weiter'], [/\bNr\.\s?/g, 'Nummer '], [/\bDr\.\s?/g, 'Doktor '], [/\bProf\.\s?/g, 'Professor '], [/\bGen\.\s?(?=\p{Lu})/gu, 'General '], [/\bSt\.\s?(?=\p{Lu})/gu, 'Sankt '], [/\bvs\b\.?/g, 'gegen'], [/\bmind\./g, 'mindestens'], [/\bsog\./g, 'sogenannte'], [/\bJh\./g, 'Jahrhundert'], [/\bMin\.(?=\s|$)/g, 'Minuten'], [/\bStd\.(?=\s|$)/g, 'Stunden'], [/\bLKWs?\b|\bLkws?\b/g, 'Lastwagen'], [/\bPKWs?\b|\bPkws?\b/g, 'Autos'], [/\bUN\b/g, 'UNO'], [/\bund\/oder\b/g, 'und oder'], [/&/g, ' und ']];
  const WEIB = /^(?:Person|Frau|Million|Milliarde|Woche|Stunde|Minute|Rakete|Drohne|Bombe|Mine|Granate|Schule|Familie|Leiche|Brücke|Zivilistin|\p{L}+(?:ung|heit|keit|schaft|ion|tät|erin|rakete|drohne|bombe|brücke))$/u;
  function laut(s) {
    s = ' ' + String(s ?? '') + ' ';
    s = s.replace(/https?:\/\/\S+/g, ' ').replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200b-\u200f\u2060]/gu, ' ').replace(/#(?=\p{L})/gu, '').replace(/\((?:mit )?(?:Videos?|Fotos?|Bilder|Audio|Karte)\)/gi, ' ').replace(/\[[^\]]{0,80}\]/g, ' ').replace(/[„“”"«»‹›]/g, '').replace(/[’‘`´]/g, "'");
    s = s.replace(/(?<![\d.,])\d{1,3}(?:[.\u00a0\u202f\u2009 ]\d{3})+(?!\d)/g, m => m.replace(/\D/g, ''));                                    // 8.964 → 8964
    s = s.replace(/\b(\d{1,2})[:.](\d{2})(?=\s?Uhr\b)/g, (m, a, b) => +a + ' UHR ' + (+b || '')).replace(/UHR\s*(\d*)\s?Uhr/g, (m, b) => 'Uhr' + (b ? ' ' + b : '')); // 08:25 Uhr → 8 Uhr 25
    s = s.replace(/\(?\b\d{1,2}:\d{2}(?::\d{2})?\b\)?/g, ' ');                                                                                // Laufzeiten von Videos
    s = s.replace(/(?<=\d)[.](?=\d{1,2}\s?(?:Mio|Mrd|Million|Milliard|%|Prozent|km|Meter|Kilometer))/g, ',');
    s = s.replace(/(?<!\p{L})den UN(?![\p{L}-])/gu, 'der UN').replace(/(?<=(?:[Ss]traße|[Rr]oute|[Bb]lock|[Rr]eaktor|[Pp]hase|[Zz]one|[Aa]utobahn) )1(?=\s\p{Ll}|\s*[.,;:!?]?\s*$)/gu, 'eins'); // „bei den UN“ wird „bei der UNO“, „Nationalstraße 1 ist“ bleibt eine Nummer
    for (const [a, b] of ABK) s = s.replace(a, b);
    // Tage: „am 24. und 25. Dezember“, „28. Dezember“
    const fall = v => /^(?:am|vom|zum|im|dem|den|des|seit|ab|bis|nach|vor|beim|und|oder|ersten)$/i.test(v) ? 'n' : /^(?:der|die|das)$/i.test(v) ? '' : 'r';
    const TAG = new RegExp(`(?<![\\p{L}\\d])(\\p{L}*)(\\s*)(\\d{1,2})\\.\\s?(?=(?:(?:und|oder|bis|–|-)\\s?\\d{1,2}\\.\\s?)?(?:${MON})\\b)`, 'gu'); s = s.replace(TAG, (m, v, l, n) => v + (l || ' ') + ord(+n, fall(v)) + ' ').replace(TAG, (m, v, l, n) => v + (l || ' ') + ord(+n, fall(v)) + ' ');
    // Ordnungszahlen nach Artikel oder Beiwort: „die 118. Brigade“
    s = s.replace(/(?<!\p{L})(die|das|diese[rs]?|jede[rs]?|seine|ihre|der|den|dem|des|am|zum|vom|im|beim|einer|einem|einen|seiner|seinem|seinen|ihrer|ihrem|ihren|\p{L}+e)\s(\d{1,3})\.\s(?=\p{L})(?!(?:Die|Der|Das|Ein|Eine|Es|Er|Sie|In|Im|Am|Bei|Nach|Laut|Mehr|Auch|Seit)\s)/giu, (m, v, n) => /^(?:die|das|diese|jede|seine|ihre)$/i.test(v) || /e$/i.test(v) ? `${v} ${ord(+n)} ` : `${v} ${ord(+n, 'n')} `);
    s = s.replace(/(\d+)-(?=(?:jährig|stündig|tägig|köpfig|monatig|wöchig|stöckig|minütig|malig|fach|mal)\p{L}*)/gu, (m, n) => wort(+n, 1).replace(/eins$/, 'ein')); // 34-jährige
    s = s.replace(/(?<=(?:^|\s)\d+(?:,\d+)?)\s?[–-]\s?(?=\d+(?:,\d+)?(?:\s|[.,;:!?)]|$))/g, ' bis ');                                          // 90–100
    s = s.replace(/(?<=\p{L})-(?=\d)/gu, ' ').replace(/(?<=\d)-(?=\p{L})/gu, ' ').replace(/(?<=\d)(?=\p{L})/gu, ' ').replace(/(?<=\p{Lu})(?=\d)/gu, ' ').replace(/(?<=\d)\/(?=\d)/g, ' '); // F-35, T-72B3
    s = s.replace(/\b(\d+),(\d{1,3})\b/g, (m, a, b) => `${wort(+a)} Komma ${[...b].map(x => E1[+x]).join(' ')}`);                              // 1,4
    s = s.replace(new RegExp(`(?<=(?:Jahr|Jahre|Jahres|seit|von|bis|und|Ende|Anfang|Mitte|Herbst|Sommer|Winter|Frühjahr|${MON})\\s)1[1-9]\\d\\d(?!\\d)`, 'g'), m => wort(+m.slice(0, 2)) + 'hundert' + (+m.slice(2) ? wort(+m.slice(2), 1) : ''));
    s = s.replace(/(?<![\d\p{L}])1\s(?=(\p{L}+))/gu, (m, w) => /^\p{Ll}/u.test(w) ? 'einer ' : WEIB.test(w) ? 'eine ' : w === 'Uhr' ? 'ein ' : 'ein ');
    s = s.replace(/\d+/g, m => m.length > 9 ? ' ' : /^0\d/.test(m) ? [...m].map(x => E1[+x]).join(' ') : wort(+m));
    s = s.replace(/\s[–—-]+(?=\s)/g, ',').replace(/[–—]/g, ', ').replace(/…|\.{2,}/g, '.').replace(/;/g, ',').replace(/\s*\(([^)]{1,200})\)/g, (m, a) => /^[A-ZÄÖÜ]{2,7}$/.test(a.trim()) ? '' : `, ${a.trim()},`).replace(/[()[\]{}*_=<>|~^\\]/g, ' ').replace(/(?<=\p{L})\s?\/\s?(?=\p{L})/gu, ' und ').replace(/\//g, ' ').replace(/\+(?=\s?\p{L})/gu, ' plus ');
    s = s.replace(/\s+/g, ' ').replace(/\s+([,.!?:])/g, '$1').replace(/[,:]+(?=[,.!?:])/g, '').replace(/([.!?])[.,:]+/g, '$1').trim().replace(/^[,.:\s-]+/, '').replace(/[,:\s-]+$/, '');
    if (!s) return ''; if (!/[.!?]$/.test(s)) s += '.'; return (s[0].toUpperCase() + s.slice(1)).replace(/(?<=[.!?]\s)\p{Ll}/gu, m => m.toUpperCase());
  }
  // Überschriften aus dem Netz: Rubriken und Medienname am Ende weg, „… – Selenskyj“ heißt „laut Selenskyj“, Kampfbegriffe für Israel beim Namen genannt
  const RUB = /^(?:Außenpolitik|Innenpolitik|Politik|Welt|International|Nachrichten|Aktuelles|Naher Osten|Ägypten|Sudan|Jemen|Haiti|Krieg im Sudan|Sicherheit|Wirtschaft|Weihnachten \d{4}|AIP|APAnews|ASHARQ AL-AWSAT English)$/i;
  function sauber(t, orig, sp, q) { const N = q.map(x => String(x[1]).toLowerCase().replace(/^[\s–-]+/, '')); t = t.replace(/^(Haiti|iciHaiti|Haïti)\s[-–]\s(?:FLASH|EIL(?:MELDUNG)?)\s?:\s?/i, '').replace(/^(?:FLASH|EIL(?:MELDUNG)?|AIP|VIDEO)\s?[:/]\s?/i, '').replace(/^(?:ici)?Ha[iï]ti\s[-–]\s(?=[^:]{3,30}:)/i, 'Haiti, '); for (let i = 0; i < 4; i++) { const m = /\s[-–|]\s((?:(?!\s[-–|]\s).){2,40}?)\s?[-–]?$/.exec(t); if (!m || m.index < 34) break; if (RUB.test(m[1]) || N.some(n => n === m[1].toLowerCase())) t = t.slice(0, m.index); else { if (/^(?:uk|ru)$/.test(sp) && /^\p{Lu}[\p{L}-]+(?:\s\p{Lu}[\p{L}-]+){0,2}$/u.test(m[1])) t = t.slice(0, m.index) + ', laut ' + m[1]; break; } }
    t = t.replace(/[\s–-]+$/, '').replace(/([^.])\.\.(?=\s)/g, '$1:'); if (/الاحتلال|العدو/.test(orig) && !/Schiff|Tanker|Boot|Crew|Kapitän/.test(t)) t = t.replace(/\bdes zionistischen Feinde?s\b/gi, 'Israels').replace(/\b(?:(?:der|den|dem|die) )?zionistische[nr]? Feind(?:e[ns]?)?\b/gi, 'Israel').replace(/\b(Die|die) Besatzung(?:smacht|sarmee)?\b/g, '$1 israelische Armee').replace(/\bder Besatzung(?:smacht|sarmee)?\b/g, 'der israelischen Armee').replace(/\bBesatzungs(?:truppen|kräfte|soldaten)\b/g, m => 'israelische ' + ({ t: 'Truppen', k: 'Kräfte', s: 'Soldaten' })[m[10]]); return t; }

  // ---------- Bewertung: dieselben Regeln wie „Tag für Tag“
  const TOT = /(\d[\d.]*|ein(?:e[nr]?)?|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|dutzende|hunderte)\s+(?:[\p{L}-]+\s+){0,3}?(?:tote[nr]?\b|getötet|todesopfer|menschen (?:getötet|starben)|starben|gefallen)|(\d+)\s+tot\b|(?:tötet|töteten|tote:?|todesopfer:?)\s+(\d[\d.]*|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn)/iu, ZW = { zwei: 2, drei: 3, vier: 4, fünf: 5, sechs: 6, sieben: 7, acht: 8, neun: 9, zehn: 10, elf: 11, zwölf: 12, dutzende: 24, hunderte: 200 };
  const SUM = /seit (?:beginn|kriegsbeginn|dem|februar|20)|insgesamt|gesamtzahl/i;
  const totDe = t => { const m = TOT.exec(t); if (!m) return 0; const w = (m[1] || m[2] || m[3]).toLowerCase(), n = ZW[w] ?? (/^ein/.test(w) ? 1 : +w.replace(/\./g, '')); return n < 5000 && !SUM.test(t) ? n : 0; };
  const thDe = (t, z) => /raffinerie|öllager|öldepot|tanklager|ölterminal/i.test(t) ? 'oel' : /kraftwerk|umspannwerk|strom(?:netz|versorgung|ausfall)|ohne strom|energie(?:anlage|versorgung)/i.test(t) ? 'ene' : z >= 5 ? 'opf' : /flughafen|flugplatz|luftwaffenbasis|militärflug/i.test(t) ? 'flu' : /hafen\b|schiff|tanker|flugzeugträger|zerstörer|kreuzer|meerenge|straße von hormus/i.test(t) ? 'see' : /erober|einge?nommen|rückt|vormarsch|front\b|offensive|kontrolle|befrei|zusammenstöße|gefechte|stellungen/i.test(t) ? 'fro' : z ? 'opf' : /angriff|beschuss|bombard|rakete|drohne|explosion|getroffen|schlag|abgeschossen|mine\b/i.test(t) ? 'fer' : /waffenruhe|verhandl|gespräch|abkommen|treffen|präsident|minister|sanktion|vermitt|erklärt|fordert|UN\b/i.test(t) ? 'dip' : /vertrieben|flücht|hilfe|hunger|evaku/i.test(t) ? 'hum' : 'son';
  // Fragen, Erklärstücke, Hinweise auf Bilder: keine Meldung zum Vorlesen
  const KEINE = /^(?:Wer|Wie|Warum|Weshalb|Was|Wann|Wo|Woher|Welche[rsnm]?|Kann|Wird|Könnte|Videos?|Fotos?|Bilder|Karte|Nachrichten|Liveblog)\b|\?|\blive\b|was (?:ist|wir|man) .{0,90}(?:bekannt|wissen|weiß)|bekannt ist|Alles, was|Meinung:|Analyse:|Kommentar:|Podcast|\b(?:dankt|gratuliert|wünscht|Geschenke|Weihnachtsgr)/i;
  function punkte(t, n, z, lager) { const th = thDe(t, z); return Math.min(8, Math.round(2 * Math.log2(n + 1)) - 1) + ({ opf: 5, fro: 5, fer: 3, oel: 3, ene: 3, see: 3, flu: 3, dip: 2 }[th] || 1) + (z >= 50 ? 6 : z >= 20 ? 5 : z >= 10 ? 4 : z >= 5 ? 3 : z ? 2 : 0) - (lager ? 2 : 0) - (SUM.test(t) || /\d[.\s]?\d{3}\s+(?:Tote|Menschen getötet|Todesopfer)/i.test(t) ? 7 : 0); }
  const wl = t => new Set(t.toLowerCase().match(/\p{L}{5,}/gu)?.map(w => w.slice(0, 6)) || []), gleich = (a, b) => { const A = wl(a), B = wl(b); let n = 0; for (const x of A) if (B.has(x)) n++; return n / Math.max(1, Math.min(A.size, B.size)); }, gemein = (a, b) => { const B = wl(b); return [...wl(a)].filter(x => B.has(x)).length; };

  // ---------- Quellenangabe
  const LAND = { uk: 'ukrainisches', ru: 'russisches', ar: 'arabisches', he: 'israelisches', fa: 'persisches', my: 'birmanisches', es: 'spanischsprachiges', fr: 'französischsprachiges', ht: 'haitianisches', en: 'englischsprachiges' };
  const nam = s => { if (s === 'Britische Regierung') return 'die britische Regierung'; s = String(s || '').replace(/\s*\((?:[^)]*)\)/g, '').replace(/^.*,\s*nach\s+/, '').replace(/,.*$/, '').replace(/^https?:\/\//, '').replace(/^www\.|\/.*$/g, '').replace(/^[\s–-]+/, '').trim(); if (/[^\u0000-\u024f\u1e00-\u1eff\u2010-\u201f]/.test(s)) return ''; s = s.replace(/\.(?:com|net|org|info|news|ua|ru|sa|ae|jo|sy|ye|ps|eg|ir|il|qa|kw|fr|es|mx|cu|ht|tv|co|ie|uk|in|media)(?:\.\w\w)?$/i, '').replace(/[-_.]/g, ' ').trim(); return s.length > 1 ? s : ''; };
  function quelle(e) { const N0 = [...new Set(e.q.map(x => nam(x[1])).filter(Boolean))], N1 = N0.filter(n => !/^(?:WarHistory|Wikipedia|Telegram)$/.test(n)), N = N1.length ? N1 : N0, lager = e.q.length && e.q.every(x => x[2]) ? e.q[0][2] : '';
    if (e.b) return `Beleg: ${e.b}.`; if (lager) return N.length ? `Das meldet nur ${N[0]}, ${lager}.` : `Das meldet nur ein ${lager}.`; if (e.n > 1 && !e.hand) return `Das melden ${wort(e.n)} Quellen.`;
    if (!N.length) return e.sp && LAND[e.sp] ? `Das meldet ein ${LAND[e.sp]} Medium.` : ''; return e.hand && N.length > 1 ? `Das melden ${N[0]} und ${N[1]}.` : `Das meldet ${N[0]}.`; }

  // ---------- Auswahl. D: { hand: [[Tag, Uhrzeit, Überschrift, Text, Ort, Breite, Länge, Gewicht, Tote, Quellen, Beleg]], auto: Zeilen aus neu-<k>.json und tage-<k>.json }
  const zeit = z => { const m = /^(\d\d?):(\d\d)$/.exec(z || ''); return m ? +m[1] * 60 + +m[2] : null; };
  function meldungen(k, D) { const L = [];
    for (const [d, uz, h, t, ort, la, lo, w, z, q, b] of D.hand || []) L.push({ k, d, uz, h, t, ort, la, lo, q, n: q.length, hand: 1, b, z: z || 0, p: 100 + (w || 0), o: d * 1440 + (zeit(uz) ?? 0) });
    const da = new Set(); for (const [d, la, lo, fl, ort, de, orig, sp, q0, z, neu, un, n0] of D.auto || []) { if (da.has(orig) || un || !de || de.length < 28 || de.length > 280 || KEINE.test(de)) continue; da.add(orig); const q = q0.filter(x => /^https?:/.test(x[0])), n = Math.max(q.length, n0 || 0), tot = totDe(de); if (!q.length || n < 2 && q.every(x => /^https:\/\/news\.google\./.test(x[0]))) continue; // nur ein Medium und nur über Google News gefunden: Datum unsicher, nicht vorlesen
      L.push({ k, d, uz: '', h: '', t: sauber(de, orig, sp, q), ort: ort || '', la, lo, q, n, sp, z: tot, p: punkte(de, n, tot, q.every(x => x[2])), ms: z, o: z / 6e4 }); }
    return L; }
  // o: { heute: Tag seit 1970, je: Meldungen je Tag, alle: nach Uhrzeit statt nach Gewicht }
  function auswahl(k, D, o) { const L = meldungen(k, D).filter(e => e.d <= o.heute), bis = L.length ? Math.max(...L.map(e => e.d)) : o.heute, ab = (bis < o.heute - 2 ? bis : o.heute) - 2, S = L.filter(e => e.d >= ab).sort((a, b) => b.p - a.p || b.o - a.o), A = [], n = {};
    for (const e of S) { if ((n[e.d] || 0) >= o.je || !e.hand && !o.alle && e.p < 3) continue; if (A.some(x => gleich(x.h + ' ' + x.t, e.h + ' ' + e.t) > (x.hand && e.hand ? .7 : .42) || !(x.hand && e.hand) && x.ort && x.ort === e.ort && (x.z && x.z === e.z || x.d === e.d && gemein(x.t, e.t) > 1))) continue; n[e.d] = (n[e.d] || 0) + 1; A.push(e); }
    return A.sort((a, b) => b.d - a.d || (o.alle ? b.o - a.o : b.p - a.p || b.o - a.o)); }

  // ---------- Was gesprochen wird. Jede Zeile hat eine eigene Kennung, damit fertige Aufnahmen wiederverwendet werden
  const WT = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'], ML = MON.split('|'), tagWort = d => { const t = new Date(d * 864e5); return `${WT[t.getUTCDay()]}, ${ord(t.getUTCDate(), 'r')} ${ML[t.getUTCMonth()]}`; };
  const AUF = 'Die Meldungen der letzten drei Tage.', ZU = 'Das waren die Meldungen der letzten drei Tage.', zl = t => ({ t, id: h53(t) });
  const zeilen = e => { const u = e.uz ? /^(\d\d?):(\d\d)$/.exec(e.uz) : null, a = laut((u ? `${+u[1]} Uhr${+u[2] ? ' ' + +u[2] : ''}: ` : '') + (e.h ? e.h + '. ' : '') + e.t), q = laut(quelle(e)); return [zl(a), ...(q ? [zl(q)] : [])]; };
  const kopf = (k, d, neu) => zl((neu ? `Nachrichten ${AUS[k]}. ` : '') + tagWort(d) + '.');
  return { K, AUS, sauber, h53, wort, ord, laut, totDe, thDe, gleich, quelle, meldungen, auswahl, zeilen, kopf, zl, AUF, ZU, tagWort };
});
