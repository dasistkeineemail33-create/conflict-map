// Einmaliger Test: Welche Quellen lassen sich vom Automaten aus abrufen? Je Adresse eine Anfrage.
import fs from 'node:fs';
const UA = { 'User-Agent': 'Mozilla/5.0 (compatible; Conflict-Map/3.0; private, nicht kommerziell; https://github.com/' + (process.env.GITHUB_REPOSITORY || '') + ')', 'Accept-Language': 'en,de;q=0.8' };
const L = `
deepstate-last https://deepstatemap.live/api/history/last
deepstate-liste https://deepstatemap.live/api/history/
isw-dienste https://services5.arcgis.com/SaBe5HMtmnbqSWlu/arcgis/rest/services?f=json
geoconfirmed-karten https://geoconfirmed.org/api/Map
nga-IV https://msi.nga.mil/api/publications/broadcast-warn?navArea=4&status=active&output=json
nga-A https://msi.nga.mil/api/publications/broadcast-warn?navArea=A&status=active&output=json
nga-P https://msi.nga.mil/api/publications/broadcast-warn?navArea=P&status=active&output=json
nga-C https://msi.nga.mil/api/publications/broadcast-warn?navArea=C&status=active&output=json
faa-tfr https://tfr.faa.gov/tfrapi/getTfrList
faa-tfr2 https://tfr.faa.gov/tfrapi/exportTfrList
adsb-lol https://api.adsb.lol/v2/mil
adsb-fi https://opendata.adsb.fi/api/v2/mil
airplanes-live https://api.airplanes.live/v2/mil
cubadebate-etiqueta http://www.cubadebate.cu/etiqueta/une/
cubadebate-tag2 http://www.cubadebate.cu/etiqueta/union-electrica/
cubadebate-feed http://www.cubadebate.cu/feed/
une https://www.unionelectrica.cu/
kaggle https://www.kaggle.com/api/v1/datasets/download/piterfm/massive-missile-attacks-on-ukraine
ucdp https://ucdp.uu.se/downloads/
hdx-haiti https://data.humdata.org/api/3/action/package_search?q=haiti+gang&rows=20
hdx-haiti2 https://data.humdata.org/api/3/action/package_search?q=title:haiti+AND+(quartier+OR+neighborhood+OR+control)&rows=20
hdx-gaza https://data.humdata.org/api/3/action/package_search?q=gaza+yellow+line&rows=20
binuh https://binuh.unmissions.org/en/reports
wayback https://archive.org/wayback/available?url=x.com/GeoConfirmed
hf https://huggingface.co/api/models?search=madlad400-3b&limit=40
hf-opus https://huggingface.co/api/models?search=opus-mt-tc-big-en-de&limit=20
gdelt https://api.gdeltproject.org/api/v2/doc/doc?query=cuba%20sourcelang:spanish&mode=artlist&maxrecords=10&format=json&timespan=1d
reliefweb https://api.reliefweb.int/v2/reports?appname=conflict-map&limit=2
overpass https://overpass-api.de/api/status
gnews https://news.google.com/rss/search?q=Cuba+when:1d&hl=es-419&gl=MX&ceid=MX:es-419
mediazona https://200.zona.media/
arcgis-suche-haiti https://www.arcgis.com/sharing/rest/search?q=haiti%20gang%20type:%22Feature%20Service%22&num=50&f=json
arcgis-suche-gaza https://www.arcgis.com/sharing/rest/search?q=gaza%20%22yellow%20line%22%20type:%22Feature%20Service%22&num=50&f=json
arcgis-suche-yemen https://www.arcgis.com/sharing/rest/search?q=yemen%20control%20houthi%20type:%22Feature%20Service%22&num=50&f=json
arcgis-suche-myanmar https://www.arcgis.com/sharing/rest/search?q=myanmar%20control%20type:%22Feature%20Service%22&num=50&f=json
arcgis-suche-sudan https://www.arcgis.com/sharing/rest/search?q=sudan%20control%20RSF%20type:%22Feature%20Service%22&num=50&f=json
`.trim().split('\n').map(z => z.split(' '));
const FE = `
ua ukrinform-uk https://www.ukrinform.ua/rss/block-lastnews
ua pravda https://www.pravda.com.ua/rss/view_news/
ua suspilne https://suspilne.media/rss/all.rss
ua unian https://rss.unian.net/site/news_ukr.rss
ua militarnyi https://militarnyi.com/uk/feed/
ua armyinform https://armyinform.com.ua/feed/
ua zn https://zn.ua/ukr/rss/full.rss
ua meduza https://meduza.io/rss/all
ua astra https://t.me/s/astrapress
ua tass https://tass.ru/rss/v2.xml
ua kommersant https://www.kommersant.ru/RSS/news.xml
ua novayaeu https://novayagazeta.eu/feed/rss
ua zona https://zona.media/rss
sd dabanga-ar https://www.dabangasudan.org/ar/feed
sd dabanga-en https://www.dabangasudan.org/en/feed
sd sudantribune-ar https://sudantribune.net/feed/
sd sudantribune-en https://sudantribune.com/feed/
sd ayin https://3ayin.com/en/feed/
sd ayin-ar https://3ayin.com/feed/
sd alrakoba https://www.alrakoba.net/feed/
sd altaghyeer https://www.altaghyeer.info/ar/feed/
ye almasdar https://almasdaronline.com/rss
ye almasdar2 https://almasdaronline.com/feed
ye adenghad https://adengad.net/rss
ye newsyemen https://www.newsyemen.net/rss
ye saba https://www.saba.ye/ar/rss
ye sabanew https://www.sabanew.net/rss/ar
ye yemenmonitor https://www.yemenmonitor.com/feed
ye belqees https://belqees.net/feed
ye marebpress https://marebpress.net/rss.php
mm irrawaddy-my https://burma.irrawaddy.com/feed
mm irrawaddy https://www.irrawaddy.com/feed
mm mizzima-my https://bur.mizzima.com/feed
mm mizzima https://eng.mizzima.com/feed
mm dvb https://burmese.dvb.no/feed
mm dvb-en https://english.dvb.no/feed/
mm khitthit https://yktnews.com/feed/
mm myanmarnow https://myanmar-now.org/mm/feed/
mm myanmarnow-en https://myanmar-now.org/en/feed/
mm bni https://www.bnionline.net/en/rss.xml
mm shan https://shannews.org/feed
mm narinjara https://www.narinjara.com/feed
me ynet-he https://www.ynet.co.il/Integration/StoryRss2.xml
me ynet-flash https://www.ynet.co.il/Integration/StoryRss1854.xml
me walla https://rss.walla.co.il/feed/22
me haaretz https://www.haaretz.co.il/srv/rss---feedly
me toi https://www.timesofisrael.com/feed/
me aljazeera-ar https://www.aljazeera.net/aljazeerarss/a7c186be-1baa-4bd4-9d80-a84db769f779/73d0e1b4-532f-45ef-b135-bfdff8b8cab9
me wafa https://www.wafa.ps/rss.aspx
me nna https://www.nna-leb.gov.lb/ar/rss
me almanar https://www.almanar.com.lb/rss
me alakhbar https://www.al-akhbar.com/rss
me tasnim https://www.tasnimnews.com/fa/rss/feed/0/8/0
me irna https://www.irna.ir/rss
me isna https://www.isna.ir/rss
me iranintl https://www.iranintl.com/rss
me mehr https://www.mehrnews.com/rss
me shafaq https://shafaq.com/rss/ar
me enabbaladi https://www.enabbaladi.net/feed/
me sana https://sana.sy/feed/
cu granma https://www.granma.cu/feed
cu cubadebate http://www.cubadebate.cu/feed/
cu 14ymedio https://www.14ymedio.com/rss/
cu ddc https://diariodecuba.com/rss.xml
cu cibercuba https://www.cibercuba.com/rss.xml
cu cubanet https://www.cubanet.org/feed/
cu prensalatina https://www.prensa-latina.cu/feed/
cu oncuba https://oncubanews.com/feed/
cu juventud https://www.juventudrebelde.cu/get/rss/grupo/generales
ht nouvelliste https://lenouvelliste.com/feed
ht nouvelliste2 https://www.lenouvelliste.com/rss
ht ayibopost https://ayibopost.com/feed/
ht haitilibre https://www.haitilibre.com/rss-flash-fr.xml
ht icihaiti https://www.icihaiti.com/rss-flash-fr.xml
ht gazettehaiti https://www.gazettehaiti.com/rss.xml
ht alterpresse https://www.alterpresse.org/spip.php?page=backend
ht rezonodwes https://rezonodwes.com/?feed=rss2
ht haitiantimes https://haitiantimes.com/feed/
ht vantbef https://vantbefinfo.com/feed/
ht juno7 https://www.juno7.ht/feed/
ht loophaiti https://haiti.loopnews.com/rss.xml
`.trim().split('\n').map(z => z.split(' '));
const hol = async u => { const t0 = Date.now(); try { const r = await fetch(u, { headers: UA, redirect: 'follow', signal: AbortSignal.timeout(45000) }), b = Buffer.from(await r.arrayBuffer()); return { s: r.status, ct: r.headers.get('content-type') || '', cors: r.headers.get('access-control-allow-origin') || '', b, ms: Date.now() - t0 }; } catch (e) { return { s: 0, ct: String(e.cause?.code || e.message).slice(0, 80), b: Buffer.alloc(0), ms: Date.now() - t0 }; } };
fs.mkdirSync('aus', { recursive: true });
for (const [n, u] of L) { const r = await hol(u); fs.writeFileSync('aus/' + n, r.b); console.log(n, r.s, r.ct.slice(0, 40), r.b.length, 'CORS:' + (r.cors || '-'), r.ms + 'ms', JSON.stringify(r.b.subarray(0, 140).toString('utf8'))); await new Promise(f => setTimeout(f, 400)); }
console.log('--- FEEDS'); await Promise.all([0, 1, 2, 3, 4, 5].map(async i => { for (let j = i; j < FE.length; j += 6) { const [k, n, u] = FE[j], r = await hol(u), t = r.b.toString('utf8'), it = (t.match(/<(?:item|entry)[ >]/g) || []).length, d = [...t.matchAll(/<(?:pubDate|published|updated|dc:date)>([^<]+)</g)].map(m => Date.parse(m[1])).filter(Boolean); if (it) fs.writeFileSync('aus/feed-' + k + '-' + n + '.xml', r.b); console.log('F', k, n, r.s, r.ct.slice(0, 30), r.b.length, 'Einträge', it, 'neuester', d.length ? new Date(Math.max(...d)).toISOString().slice(0, 16) : '-'); } }));
