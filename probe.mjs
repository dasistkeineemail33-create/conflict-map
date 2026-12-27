// Test 2: Einzelheiten der brauchbaren Quellen
import fs from 'node:fs'; import { execSync } from 'node:child_process';
const UA = { 'User-Agent': 'Mozilla/5.0 (compatible; Conflict-Map/3.0; private, nicht kommerziell; https://github.com/' + (process.env.GITHUB_REPOSITORY || '') + ')', 'Accept-Language': 'en,de;q=0.8' }, W = ms => new Promise(r => setTimeout(r, ms));
const hol = async (u, o = {}) => { try { const r = await fetch(u, { headers: { ...UA, ...o.h }, method: o.m || 'GET', body: o.b, redirect: 'follow', signal: AbortSignal.timeout(90000) }), b = Buffer.from(await r.arrayBuffer()); return { s: r.status, ct: r.headers.get('content-type') || '', b, t: b.toString('utf8') }; } catch (e) { return { s: 0, ct: String(e.cause?.code || e.message).slice(0, 80), b: Buffer.alloc(0), t: '' }; } }, js = r => { try { return JSON.parse(r.t); } catch { return null; } }, sp = (n, x) => fs.writeFileSync('aus/' + n, typeof x === 'string' || Buffer.isBuffer(x) ? x : JSON.stringify(x));
const teil = async (n, f) => { const t = Date.now(); try { await f(); } catch (e) { console.log('!!', n, e.message); } console.log('##', n, 'fertig', ((Date.now() - t) / 1000).toFixed(0) + ' s'); };
await teil('isw', async () => { const B = 'https://services5.arcgis.com/SaBe5HMtmnbqSWlu/arcgis/rest/services', N = js(await hol(B + '?f=json')).services.map(s => s.name), R = [], Q = [...N]; await Promise.all([1, 2, 3, 4, 5, 6].map(async () => { while (Q.length) { const n = Q.shift(), r = js(await hol(`${B}/${n}/FeatureServer?f=json`)); if (!r) continue; for (const l of r.layers || []) { const d = js(await hol(`${B}/${n}/FeatureServer/${l.id}?f=json`)); if (d) R.push([n, l.id, l.name, l.geometryType, d.editingInfo?.dataLastEditDate || d.editingInfo?.lastEditDate || 0, (d.fields || []).map(f => f.name).slice(0, 14).join(','), (r.copyrightText || '').slice(0, 120)]); } } })); R.sort((a, b) => b[4] - a[4]); sp('isw-ebenen.json', R); for (const r of R.slice(0, 90)) console.log('ISW', r[4] ? new Date(r[4]).toISOString().slice(0, 16) : '-', r[0], r[1], r[2], (r[3] || '').replace('esriGeometry', '')); });
await teil('arcgis', async () => { for (const [n, u] of [['sudan-isw', 'https://services5.arcgis.com/SaBe5HMtmnbqSWlu/arcgis/rest/services/Control_of_Terrain_in_Sudan__December_2026_WFL1/FeatureServer'], ['yemen-inss', 'https://services-eu1.arcgis.com/cOhMqNf3ihcdtO7J/arcgis/rest/services/Yemen_Controlled_Areas_2026/FeatureServer'], ['yemen-gwu', 'https://services9.arcgis.com/3Uashgo1dIULEkdu/arcgis/rest/services/Yemeni_Civil_War_11_27_2026/FeatureServer'], ['sudan-gwu', 'https://services9.arcgis.com/3Uashgo1dIULEkdu/arcgis/rest/services/Sudanese_Civil_War_11_27_2026/FeatureServer'], ['haiti-fiu', 'https://services2.arcgis.com/FtJyXM7nBotS8g5t/arcgis/rest/services/Haiti_Gang_Violence_And_Territory_Map_WFL1/FeatureServer']]) { const r = js(await hol(u + '?f=json')); console.log('AG', n, r?.layers?.map(l => l.id + ':' + l.name).join(' | ').slice(0, 400), '| Urheber', (r?.copyrightText || '').slice(0, 100)); for (const l of (r?.layers || []).slice(0, 14)) { const q = await hol(`${u}/${l.id}/query?where=1%3D1&outFields=*&outSR=4326&geometryPrecision=4&f=geojson`), g = js(q); if (g?.features) { sp(`ag-${n}-${l.id}.json`, g); console.log('   ', l.id, l.name, g.features.length, q.b.length, JSON.stringify(g.features[0]?.properties || {}).slice(0, 260)); } } } for (const q of ['Viv Ansanm', 'Port-au-Prince gang', 'Haiti gangs territoire', 'Haiti gang control 2026', 'Myanmar conflict control 2026', 'Arakan Army territory', 'Myanmar civil war map', 'Yemen Houthi control December 2026', 'Yemen frontline', 'southern Lebanon Israeli control', 'Gaza Israeli control 2026', 'Cuba military bases']) { const r = js(await hol('https://www.arcgis.com/sharing/rest/search?q=' + encodeURIComponent(q + ' (type:"Feature Service" OR type:"Web Map")') + '&num=30&sortField=modified&sortOrder=desc&f=json')); for (const p of (r?.results || []).slice(0, 8)) console.log('SU', q, '|', p.title.slice(0, 70), '|', p.owner, '|', new Date(p.modified).toISOString().slice(0, 10), '|', p.type, '|', p.id); } });
await teil('geoconfirmed', async () => { for (const m of ['Cuba', 'Haiti', 'Sudan', 'Lebanon', 'Ukraine', 'DRC', 'Iraq', 'Venezuela', 'Caribbean', 'World']) { const r = await hol(`https://geoconfirmed.org/api/Map/export/${m}/csv?start=2026-12-20&end=2026-12-27`); console.log('GC', m, r.s, r.b.length, r.t.slice(0, 80).replace(/\n/g, ' ')); await W(1200); } });
await teil('warnungen', async () => { for (const u of ['https://msi.nga.mil/api/publications/broadcast-warn?navArea=4&status=active&output=json', 'https://msi.nga.mil/api/publications/broadcast-warn?output=json&status=active']) { const r = await hol(u); console.log('NGA', r.s, r.b.length); if (r.s === 200) sp('nga.json', r.b); } for (const a of ['MUFH', 'MUHA', 'KZMA', 'MTPP', 'OYSC', 'OIIX']) { const r = await hol('https://notams.aim.faa.gov/notamSearch/search', { m: 'POST', h: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' }, b: new URLSearchParams({ searchType: '0', designatorsForLocation: a, offset: '0', notamsOnly: 'false' }).toString() }); sp('notam-' + a, r.b); console.log('NOTAM', a, r.s, r.ct.slice(0, 30), r.b.length, r.t.slice(0, 160)); await W(1500); } });
await teil('strom', async () => { const S = {}; for (let p = 1; p < 60; p++) { const r = await hol(`http://www.cubadebate.cu/etiqueta/union-electrica/page/${p}/`); if (r.s !== 200) { console.log('Seite', p, r.s); break; } let n = 0; for (const m of r.t.matchAll(/noticias\/(20\d\d)\/(\d\d)\/(\d\d)\/([a-z0-9-]+)\//g)) { const k = m.slice(1, 4).join('-') + ' ' + m[4]; if (!S[k]) { S[k] = 1; n++; } } if (!n && p > 3) break; await W(700); } const K = Object.keys(S).sort(); sp('strom.txt', K.join('\n')); console.log('Strom', K.length, K[0], K.at(-1)); });
await teil('ucdp', async () => { const f = async u => (await hol(u)).t, Z = t => { const R = []; let z = [], c = '', q = false; for (let i = 0; i < t.length; i++) { const x = t[i]; if (q) { if (x === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += x; } else if (x === '"') q = true; else if (x === ',') { z.push(c); c = ''; } else if (x === '\n') { z.push(c.replace(/\r$/, '')); R.push(z); z = []; c = ''; } else c += x; } return R; }, out = []; const nimm = t => { const R = Z(t), h = R[0], i = n => h.indexOf(n); let n = 0; for (const z of R.slice(1)) if (z[i('country')] === 'Ukraine' || /Russia/.test(z[i('country')]) && /Ukraine/.test(z[i('dyad_name')])) { out.push([z[i('id')], z[i('date_start')].slice(0, 10), z[i('date_end')].slice(0, 10), z[i('latitude')], z[i('longitude')], z[i('where_prec')], z[i('side_a')], z[i('side_b')], z[i('deaths_a')], z[i('deaths_b')], z[i('deaths_civilians')], z[i('deaths_unknown')], z[i('best')], z[i('low')], z[i('high')], z[i('type_of_violence')], z[i('country')]]); n++; } return n; }; for (const u of ['GEDEvent_v26_01_26_09.csv', 'GEDEvent_v26_0_10.csv', 'GEDEvent_v26_0_11.csv']) console.log('UCDP', u, nimm(await f('https://ucdp.uu.se/downloads/candidateged/' + u))); const g = await hol('https://ucdp.uu.se/downloads/ged/ged261-csv.zip'); fs.writeFileSync('/tmp/g.zip', g.b); execSync('cd /tmp && unzip -oq g.zip -d g'); for (const n of fs.readdirSync('/tmp/g')) if (/\.csv$/i.test(n)) console.log('UCDP', n, nimm(fs.readFileSync('/tmp/g/' + n, 'utf8'))); sp('ucdp-ua.json', out); console.log('UCDP gesamt', out.length); });
await teil('hdx', async () => { for (const n of ['binuh-scstats', 'binuh-framework']) { const r = js(await hol('https://data.humdata.org/api/3/action/package_show?id=' + n)); for (const x of r.result.resources) { const c = await hol(x.url); sp(n + '.csv', c.b); console.log('HDX', n, x.url, c.s, c.b.length, c.t.slice(0, 500)); } } });
await teil('commons', async () => { for (const q of ['Yemen civil war map svg', 'Yemen war detailed map', 'Myanmar civil war map svg', 'Myanmar control map 2026', 'Gaza Strip control map 2026', 'Gaza yellow line map', 'Lebanon war 2026 map svg', 'Haiti gang territory map', 'Port-au-Prince gang map', 'Sudan war map svg', 'Cuba crisis 2026 map', 'Russo-Ukrainian War map svg']) { const r = js(await hol('https://commons.wikimedia.org/w/api.php?format=json&formatversion=2&action=query&generator=search&gsrnamespace=6&gsrlimit=25&gsrsearch=' + encodeURIComponent(q) + '&prop=imageinfo&iiprop=timestamp|size|mime|extmetadata&iiextmetadatafilter=LicenseShortName')); for (const p of (r?.query?.pages || []).filter(p => p.imageinfo?.[0]?.timestamp > '2026-09').sort((a, b) => b.imageinfo[0].timestamp.localeCompare(a.imageinfo[0].timestamp)).slice(0, 9)) console.log('CM', q, '|', p.title, '|', p.imageinfo[0].timestamp.slice(0, 10), '|', p.imageinfo[0].size, '|', p.imageinfo[0].extmetadata?.LicenseShortName?.value); await W(1500); } });
await teil('osm', async () => { const r = await hol('https://overpass-api.de/api/interpreter', { m: 'POST', h: { 'Content-Type': 'application/x-www-form-urlencoded' }, b: 'data=' + encodeURIComponent('[out:json][timeout:80];(relation["boundary"="administrative"]["admin_level"~"^(8|9|10|11)$"](18.35,-72.65,18.75,-72.05);way["place"~"neighbourhood|suburb|quarter"](18.35,-72.65,18.75,-72.05);relation["place"~"neighbourhood|suburb|quarter"](18.35,-72.65,18.75,-72.05);node["place"~"neighbourhood|suburb|quarter|village|hamlet|locality"](18.35,-72.65,18.75,-72.05););out geom;') }); sp('osm-pap.json', r.b); const j = js(r); console.log('OSM', r.s, r.b.length, j?.elements?.length, JSON.stringify((j?.elements || []).reduce((a, e) => { const k = e.type + '/' + (e.tags?.admin_level || e.tags?.place); a[k] = (a[k] || 0) + 1; return a; }, {}))); });
await teil('feeds2', async () => { for (const z of `ye alayyam https://www.alayyam.info/rss
ye almahriah https://almahriah.net/rss
ye south24 https://south24.net/news/rss.php
ye almawqea https://almawqeapost.net/rss
ye ypagency https://ypagency.net/feed
ye 26sep https://www.26sep.net/index.php/feed
ye almasirah https://www.almasirah.net.ye/rss
ye cratersky https://cratersky.net/rss
ye yementoday https://yemen-today.net/feed
ye adenalghad https://adenalghad.net/rss
ye yemenakhbar https://yemen-akhbar.com/feed
ye debriefer https://debriefer.net/rss
ye scemes https://yemeneco.org/feed
ye barran https://barran.press/rss
ye khabaragency https://khabaragency.net/rss.php
ye aden-tm https://aden-tm.net/feed
ye sahaafa https://sahaafa.net/rss
me lebanon24 https://www.lebanon24.com/rss
me elnashra https://www.elnashra.com/rss
me maan https://www.maannews.net/rss
me palinfo https://palinfo.com/feed
me shehab https://shehabnews.com/rss
me alaraby https://www.alaraby.co.uk/rss
me lbc https://www.lbcgroup.tv/Rss/News/ar/8/lebanon-news-rss
me rudaw https://www.rudaw.net/arabic/rss
me iranintl-fa https://www.iranintl.com/fa/feed
me tasnim2 https://www.tasnimnews.com/fa/rss/feed/0/7/0
me fars https://farsnews.ir/rss
me radiofarda https://www.radiofarda.com/api/
me mako https://rcs.mako.co.il/rss/31750a2610f26110VgnVCM1000005201000aRCRD.xml
me maariv https://www.maariv.co.il/Rss/RssFeedsMivzakiChadashot
me israelhayom https://www.israelhayom.co.il/rss.xml
sd alnilin https://www.alnilin.com/feed
sd sudanakhbar https://www.sudanakhbar.com/feed
sd atar https://atarnetwork.com/feed/
sd almashhad https://almashhadalsudani.com/feed
mm kachinnews https://kachinnews.com/feed/
mm karennews https://karennews.org/feed/
mm rfa-my https://www.rfa.org/burmese/rss2.xml
mm bbc-my https://feeds.bbci.co.uk/burmese/rss.xml
mm voa-my https://burmese.voanews.com/api/
mm popularnews https://ludunwayoo.com/feed/
mm khonumthung https://khonumthung.org/feed/
mm monnews https://monnews.org/feed/
mm dmg https://www.dmediag.com/feed
cu cubanos https://cubanosporelmundo.com/feed/
cu directorio https://eltoque.com/feed
cu trabajadores https://www.trabajadores.cu/feed/
cu acn http://www.acn.cu/feed
cu periodicocubano https://www.periodicocubano.com/feed/
ht ayibopost2 https://ayibopost.com/rss/
ht rtvc https://radiotelevisioncaraibes.com/rss.xml
ht metropole https://metropole.ht/feed/
ht tripfoumi https://www.tripfoumi.com/blog/feed/
ht rfi-ht https://www.rfi.fr/ht/rss
ua suspilne2 https://suspilne.media/rss
ua hromadske https://hromadske.ua/feed
ua rbc https://www.rbc.ua/static/rss/all.ukr.rss.xml
ua zona2 https://zona.media/rss
ua mediazonaby https://mediazona.online/rss`.split('\n')) { const [k, n, u] = z.split(' '), r = await hol(u), it = (r.t.match(/<(?:item|entry)[ >]/g) || []).length, d = [...r.t.matchAll(/<(?:pubDate|published|updated|dc:date)>([^<]+)</g)].map(m => Date.parse(m[1])).filter(Boolean); if (it) sp('feed-' + k + '-' + n + '.xml', r.b); console.log('F', k, n, r.s, r.ct.slice(0, 26), 'n', it, d.length ? new Date(Math.max(...d)).toISOString().slice(0, 16) : '-'); } });
await teil('telegram', async () => { for (const c of ['GeneralStaffZSU', 'kpszsu', 'mod_russia', 'DeepStateUA', 'rybar', 'idfofficial', 'gazaalannet', 'englishalmasirah', 'army21ye', 'sudanarmedforces', 'EmpresaElectricaDeLaHabana', 'UNECuba', 'dvbburmese', 'rsfsudan']) { const r = await hol('https://t.me/s/' + c), n = (r.t.match(/tgme_widget_message_text/g) || []).length, d = [...r.t.matchAll(/datetime="([^"]+)"/g)].map(m => m[1]).sort().at(-1); console.log('TG', c, r.s, 'Beiträge', n, d || '-', JSON.stringify((/<meta property="og:title" content="([^"]*)"/.exec(r.t) || [])[1] || '')); if (n) sp('tg-' + c + '.html', r.b); await W(500); } });
