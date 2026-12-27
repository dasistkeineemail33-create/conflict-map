// Test 2: Einzelheiten der brauchbaren Quellen
import fs from 'node:fs'; import { execSync } from 'node:child_process';
const UA = { 'User-Agent': 'Mozilla/5.0 (compatible; Conflict-Map/3.0; private, nicht kommerziell; https://github.com/' + (process.env.GITHUB_REPOSITORY || '') + ')', 'Accept-Language': 'en,de;q=0.8' }, W = ms => new Promise(r => setTimeout(r, ms));
const hol = async (u, o = {}) => { try { const r = await fetch(u, { headers: { ...UA, ...o.h }, method: o.m || 'GET', body: o.b, redirect: 'follow', signal: AbortSignal.timeout(90000) }), b = Buffer.from(await r.arrayBuffer()); return { s: r.status, ct: r.headers.get('content-type') || '', b, t: b.toString('utf8') }; } catch (e) { return { s: 0, ct: String(e.cause?.code || e.message).slice(0, 80), b: Buffer.alloc(0), t: '' }; } }, js = r => { try { return JSON.parse(r.t); } catch { return null; } }, sp = (n, x) => fs.writeFileSync('aus/' + n, typeof x === 'string' || Buffer.isBuffer(x) ? x : JSON.stringify(x));
const teil = async (n, f) => { const t = Date.now(); try { await f(); } catch (e) { console.log('!!', n, e.message); } console.log('##', n, 'fertig', ((Date.now() - t) / 1000).toFixed(0) + ' s'); };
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

await teil('hdx', async () => { for (const n of ['binuh-scstats', 'binuh-framework', 'haiti-displacement-idps-baseline-assessment-iom-dtm']) { const r = js(await hol('https://data.humdata.org/api/3/action/package_show?id=' + n)); for (const x of r.result.resources.slice(0, 3)) { const c = await hol(x.url); if (c.b.length < 6e6) sp('hdx-' + n + '-' + x.name.replace(/[^\w.-]+/g, '_').slice(0, 60), c.b); console.log('HDX', n, x.name, x.url, c.s, c.b.length); } }
  for (const q of ['fq=organization:ocha-opt', 'q=gaza&fq=organization:ocha-opt', 'q=gaza+militarized', 'q=gaza+access+restrictions', 'q=gaza+%22orange+line%22', 'q=lebanon+israeli', 'q=myanmar+control', 'q=yemen+control', 'q=sudan+control', 'q=acled&fq=organization:acled', 'q=haiti+quartier', 'q=port-au-prince']) { const r = js(await hol(`https://data.humdata.org/api/3/action/package_search?${q}&rows=30&sort=metadata_modified+desc`)); for (const p of (r?.result?.results || []).slice(0, 14)) console.log('HQ', q, '|', p.name, '|', p.title.slice(0, 90), '|', (p.last_modified || '').slice(0, 10), '|', p.organization?.name, '|', [...new Set(p.resources.map(x => x.format))].join(',')); } });
await teil('arcgis2', async () => { const S5 = 'https://services5.arcgis.com/SaBe5HMtmnbqSWlu/arcgis/rest/services/'; for (const n of ['Control_of_Terrain_in_Sudan__December_2026_WFL1']) { const r = await hol(S5 + n + '/FeatureServer?f=json'); console.log('SDISW', r.s, r.t.slice(0, 600)); }
  for (const [n, u] of [['unicef-orange', 'https://services3.arcgis.com/7J7WB6yJX0pYke9q/arcgis/rest/services/UNICEF_Gaza_Strip_Sites_Within_and_Near_Orange_Line/FeatureServer'], ['unicef-lager', 'https://services3.arcgis.com/7J7WB6yJX0pYke9q/arcgis/rest/services/UNICEF_Gaza_Warehouse_Map_2026_WFL1/FeatureServer']]) { const r = js(await hol(u + '?f=json')); console.log('AG2', n, JSON.stringify((r?.layers || []).map(l => [l.id, l.name, l.geometryType])), (r?.copyrightText || '').slice(0, 200), (r?.description || '').slice(0, 200)); for (const l of r?.layers || []) { const q = await hol(`${u}/${l.id}/query?where=1%3D1&outFields=*&outSR=4326&geometryPrecision=5&f=geojson`), g = js(q), d = js(await hol(`${u}/${l.id}?f=json`)); if (g?.features) { sp(`ag2-${n}-${l.id}.json`, g); console.log('   ', l.id, l.name, g.features.length, q.b.length, d?.editingInfo?.lastEditDate ? new Date(d.editingInfo.lastEditDate).toISOString().slice(0, 10) : '-', JSON.stringify(g.features[0]?.properties || {}).slice(0, 300)); } } }
  for (const q of ['gaza orange line', 'gaza yellow line', 'gaza militarized zone', 'gaza IDF control', 'Gaza Strip restricted area', 'southern Lebanon security zone', 'Lebanon IDF', 'Syria Israel buffer zone', 'Port-au-Prince quartiers', 'Haiti insecurity', 'Yemen front line', 'Yemen areas of control', 'Myanmar township control', 'Myanmar armed groups', 'Sudan areas of control']) { const r = js(await hol('https://www.arcgis.com/sharing/rest/search?q=' + encodeURIComponent(q + ' AND type:"Feature Service" AND modified:[1767225600000 TO 1999999999999]') + '&num=30&sortField=modified&sortOrder=desc&f=json')); for (const p of (r?.results || []).slice(0, 12)) console.log('SU', q, '|', p.title.slice(0, 80), '|', p.owner, '|', new Date(p.modified).toISOString().slice(0, 10), '|', p.url); } });
await teil('kubastrom', async () => { for (const u of ['http://www.cubadebate.cu/wp-json/wp/v2/posts?search=afectacion%20MW&per_page=100&_fields=date,link,title', 'http://www.cubadebate.cu/?s=afectacion+MW+pico+nocturno', 'http://www.cubadebate.cu/etiqueta/union-electrica/feed/?paged=2', 'http://www.cubadebate.cu/etiqueta/union-electrica-une/', 'http://www.cubadebate.cu/etiqueta/sistema-electroenergetico-nacional/', 'http://www.cubadebate.cu/etiqueta/ministerio-de-energia-y-minas/', 'https://www.unionelectrica.cu/nota-informativa/', 'https://www.unionelectrica.cu/feed/', 'https://www.unionelectrica.cu/wp-json/wp/v2/posts?per_page=100&_fields=date,link,title', 'https://www.14ymedio.com/buscador/?q=deficit+MW', 'https://oncubanews.com/wp-json/wp/v2/posts?search=deficit%20MW&per_page=100&_fields=date,link,title', 'https://oncubanews.com/?s=deficit+MW&feed=rss2', 'https://www.cibercuba.com/tags/union-electrica', 'https://diariodecuba.com/etiquetas/apagones.html', 'https://www.cubanet.org/wp-json/wp/v2/posts?search=deficit%20MW&per_page=100&_fields=date,link,title', 'https://eltoque.com/wp-json/wp/v2/posts?search=deficit%20MW&per_page=100']) { const r = await hol(u); console.log('KS', r.s, r.ct.slice(0, 30), r.b.length, u, JSON.stringify(r.t.slice(0, 200))); if (r.s === 200) sp('ks-' + u.replace(/^https?:\/\/(www\.)?/, '').replace(/[^\w]+/g, '_').slice(0, 70), r.b); await W(800); } });
await teil('luftsee', async () => { for (const u of ['https://www.easa.europa.eu/en/domains/air-operations/czibs', 'https://www.easa.europa.eu/en/domains/air-operations/czibs/feed', 'https://www.faa.gov/air_traffic/publications/us_restrictions', 'https://www.faa.gov/air_traffic/publications/us_restrictions/haiti', 'https://www.maritime.dot.gov/msci-advisories', 'https://www.maritime.dot.gov/msci', 'https://www.ukmto.org/recent-incidents', 'https://www.ukmto.org/api/incidents', 'https://www.ukmto.org/ukmto-products/warnings/2026', 'https://msi.admiralty.co.uk/RadioNavigationalWarnings', 'https://hydrography.paknavy.gov.pk/navarea-ix-warnings/', 'https://www.navcen.uscg.gov/broadcast-notice-to-mariners', 'https://msi.nga.mil/NavWarnings', 'https://msi.gs.mil/api/publications/broadcast-warn?output=json', 'https://www.icc-ccs.org/index.php/piracy-reporting-centre/live-piracy-map', 'https://www.autorouter.aero/', 'https://notaminfo.com/latest?country=Cuba', 'https://aisweb.decea.mil.br/', 'https://www.notams.faa.gov/dinsQueryWeb/', 'https://aeronav.faa.gov/', 'https://tfr.faa.gov/tfr3/export/json', 'https://www.nhc.noaa.gov/', 'https://api.met.no/weatherapi/metalerts/2.0/current.json', 'https://www.travel.state.gov/_res/rss/TAsTWs.xml', 'https://travel.state.gov/_res/rss/TAsTWs.xml']) { const r = await hol(u); console.log('LS', r.s, r.ct.slice(0, 30), r.b.length, u, JSON.stringify((/<title>([^<]*)/.exec(r.t) || [])[1] || r.t.slice(0, 80))); if (r.s === 200) sp('ls-' + u.replace(/^https?:\/\/(www\.)?/, '').replace(/[^\w]+/g, '_').slice(0, 70), r.b); await W(600); } });
await teil('ucdp', async () => { fs.writeFileSync('/tmp/u.py', `
import csv,json,urllib.request,zipfile,io,os
csv.field_size_limit(10**8); out=[]
def nimm(f):
    n=0
    for z in csv.DictReader(f):
        if z['country']=='Ukraine' or ('Russia' in z['country'] and 'Ukraine' in z['dyad_name']):
            out.append([int(float(z['id'])),z['date_start'][:10],z['date_end'][:10],round(float(z['latitude']),4),round(float(z['longitude']),4),int(z['where_prec']),z['side_a'],z['side_b'],*[int(float(z[k] or 0)) for k in ('deaths_a','deaths_b','deaths_civilians','deaths_unknown','best','low','high')],int(z['type_of_violence']),z['country'],z['adm_1'],z['where_coordinates'][:60],int(z.get('event_clarity') or 0),int(z['date_prec'])]); n+=1
    return n
H={'User-Agent':'Mozilla/5.0 (compatible; Conflict-Map/3.0; privat, nicht kommerziell)'}
def hol(u): return urllib.request.urlopen(urllib.request.Request(u,headers=H),timeout=300).read()
b=hol('https://ucdp.uu.se/downloads/ged/ged261-csv.zip'); z=zipfile.ZipFile(io.BytesIO(b))
for n in z.namelist():
    if n.lower().endswith('.csv'): print('UCDP',n,nimm(io.TextIOWrapper(z.open(n),'utf8')))
for n in ('GEDEvent_v26_01_26_09.csv','GEDEvent_v26_0_10.csv','GEDEvent_v26_0_11.csv'): print('UCDP',n,nimm(io.StringIO(hol('https://ucdp.uu.se/downloads/candidateged/'+n).decode('utf8'))))
json.dump(out,open('aus/ucdp-ua.json','w'),ensure_ascii=False,separators=(',',':')); print('UCDP gesamt',len(out),os.path.getsize('aus/ucdp-ua.json'))
`); console.log(execSync('python3 /tmp/u.py', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] })); });
await teil('mt', async () => { fs.writeFileSync('/tmp/mt.py', `
import time,json,re,glob,html,sys,subprocess
subprocess.run([sys.executable,'-m','pip','install','-q','ctranslate2','sentencepiece','huggingface_hub'],check=True)
from huggingface_hub import snapshot_download
import ctranslate2,sentencepiece as spm,os
t=time.time(); d=snapshot_download('SoybeanMilk/madlad400-3b-mt-ct2-int8_float16'); print('MT geladen',round(time.time()-t),'s',sum(os.path.getsize(os.path.join(d,f)) for f in os.listdir(d))//10**6,'MB',os.listdir(d))
t=time.time(); tr=ctranslate2.Translator(d,device='cpu',compute_type='int8',inter_threads=1,intra_threads=os.cpu_count()); sp=spm.SentencePieceProcessor(); m=[f for f in os.listdir(d) if f.endswith('.model')][0]; sp.load(os.path.join(d,m)); print('MT bereit',round(time.time()-t),'s Kerne',os.cpu_count())
S=[]
for k in ['ua-ukrinform-uk','ua-zona','ua-pravda','me-ynet-flash','me-isna','me-aljazeera-ar','sd-dabanga-ar','ye-yemenmonitor','mm-dvb','mm-irrawaddy-my','cu-14ymedio','cu-cubadebate','ht-rezonodwes','ht-nouvelliste','ht-vantbef']:
    try: x=open('alt/feed-'+k+'.xml',encoding='utf8',errors='replace').read()
    except Exception as e: print('fehlt',k); continue
    T=[html.unescape(re.sub(r'<!\\\\[CDATA\\\\[|\\\\]\\\\]>','',a)).strip() for a in re.findall(r'<item[ >].*?<title>(.*?)</title>',x,flags=re.S)][:5]; S+= [(k,a) for a in T]
t=time.time(); toks=[sp.encode('<2de> '+a,out_type=str) for _,a in S]; r=tr.translate_batch(toks,beam_size=2,max_batch_size=16,max_decoding_length=160,repetition_penalty=1.1); dt=time.time()-t
o=[[k,a,sp.decode(q.hypotheses[0])] for (k,a),q in zip(S,r)]; print('MT',len(S),'Sätze in',round(dt),'s'); json.dump(o,open('aus/mt.json','w'),ensure_ascii=False,indent=0)
`); console.log(execSync('python3 /tmp/mt.py', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'], maxBuffer: 1e8 })); });
