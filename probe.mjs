// Test 2: Einzelheiten der brauchbaren Quellen
import fs from 'node:fs'; import { execSync } from 'node:child_process';
const UA = { 'User-Agent': 'Conflict-Map/3.0 (privat, nicht kommerziell; https://github.com/' + (process.env.GITHUB_REPOSITORY || '') + ')', 'Accept-Language': 'en,de;q=0.8' }, W = ms => new Promise(r => setTimeout(r, ms));
const hol = async (u, o = {}) => { try { const r = await fetch(u, { headers: { ...UA, ...o.h }, method: o.m || 'GET', body: o.b, redirect: 'follow', signal: AbortSignal.timeout(90000) }), b = Buffer.from(await r.arrayBuffer()); return { s: r.status, ct: r.headers.get('content-type') || '', b, t: b.toString('utf8') }; } catch (e) { return { s: 0, ct: String(e.cause?.code || e.message).slice(0, 80), b: Buffer.alloc(0), t: '' }; } }, js = r => { try { return JSON.parse(r.t); } catch { return null; } }, sp = (n, x) => fs.writeFileSync('aus/' + n, typeof x === 'string' || Buffer.isBuffer(x) ? x : JSON.stringify(x));
const teil = async (n, f) => { const t = Date.now(); try { await f(); } catch (e) { console.log('!!', n, e.message); } console.log('##', n, 'fertig', ((Date.now() - t) / 1000).toFixed(0) + ' s'); };


await teil('kml', async () => { const M = '1-VobjkT49aggedgdz1soIMJlMbxHqJE'; for (const [n, u] of [['kml', `https://www.google.com/maps/d/kml?mid=${M}&forcekml=1`], ['kmz', `https://www.google.com/maps/d/kml?mid=${M}`], ['seite', `https://www.google.com/maps/d/viewer?mid=${M}`]]) { const r = await hol(u); sp('haiti-' + n, r.b); console.log('KML', n, r.s, r.ct, r.b.length, r.t.slice(0, 300).replace(/\s+/g, ' ')); } });
await teil('adsb', async () => { const r = await hol('https://api.github.com/repos/adsblol/globe_history_2026/releases?per_page=6', { h: { Accept: 'application/vnd.github+json' } }), d = js(r); console.log('AD', r.s, r.t.slice(0, 160)); for (const x of Array.isArray(d) ? d : []) console.log('AD', x.tag_name, x.assets.map(a => a.name + ' ' + (a.size / 1e6).toFixed(0) + ' MB').join(' | ')); });
await teil('wiki', async () => { for (const t of ['Salvadoran military intervention in Haiti', 'Casualties of the Russo-Ukrainian war (2022–present)', '2026 Cuban crisis', '2024–2026 Cuba blackouts', '2024–2025 Cuba blackouts']) { const r = js(await hol('https://en.wikipedia.org/w/api.php?format=json&formatversion=2&redirects=1&action=query&prop=revisions&rvprop=content|timestamp&rvslots=main&titles=' + encodeURIComponent(t))); const c = r?.query?.pages?.[0]?.revisions?.[0]; if (c) sp('wp-' + t.replace(/[^\w]+/g, '_') + '.txt', c.timestamp + '\n' + c.slots.main.content); console.log('WP', t, c?.timestamp, c?.slots?.main?.content?.length); await W(800); } });
await teil('mt', async () => { fs.writeFileSync('/tmp/mt.py', `
import time,json,re,glob,html,sys,subprocess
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
`); execSync('python3 -m pip install -q --break-system-packages ctranslate2 sentencepiece huggingface_hub', { stdio: 'inherit' }); console.log(execSync('python3 /tmp/mt.py', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'], maxBuffer: 1e8 })); });
