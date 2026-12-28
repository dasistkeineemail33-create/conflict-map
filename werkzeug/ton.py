# Nimmt die Zeilen aus ton.mjs auf: Qwen3-TTS 1.7B (Alibaba, Apache 2.0) über llama.cpp, nach dem Klang einer Aufnahme von Thorsten Müller (Thorsten-Voice, CC0, von ihm für freie Sprachausgabe gespendet).
# Jede Aufnahme wird mit Whisper gegengehört. Weicht das Gehörte vom Text ab, wird neu aufgenommen. Gelingt es dreimal nicht, bleibt die Zeile weg.
import base64,difflib,hashlib,json,os,re,subprocess,sys,time,urllib.parse,urllib.request
TON=os.environ.get('TON','ton/'); HF=os.environ.get('HF_HOME','/tmp/hf'); BIS=time.time()+60*float(os.environ.get('MINUTEN') or 25); PORT=8089; START=time.time()
BAU='b12986'; SHA='bfd3da4c02d8ef0df39c4a136a91c8f407f30076fa204a8ad743d27f64c06863'; MODELL='ggml-org/Qwen3-TTS-12Hz-1.7B-Base-GGUF'
def sag(*a): print(f'[{time.time()-START:6.0f}s]',*a,flush=True)
def hol(u,daten=None,kopf={},frist=120):
    with urllib.request.urlopen(urllib.request.Request(u,data=daten,headers={'User-Agent':'conflict-map',**kopf}),timeout=frist) as r: return r.read()
def laufe(*c,**k): return subprocess.run(c,check=True,capture_output=True,**k)
# ---------- Programm und Dienst
def dienst():
    d=f'{HF}/llama-{BAU}'; 
    if not os.path.exists(d+'/fertig'):
        os.makedirs(d,exist_ok=True); b=hol(f'https://github.com/ggml-org/llama.cpp/releases/download/{BAU}/llama-{BAU}-bin-ubuntu-x64.tar.gz',frist=300)
        if hashlib.sha256(b).hexdigest()!=SHA: raise SystemExit('llama.cpp: Prüfsumme passt nicht')
        open(d+'/a.tgz','wb').write(b); laufe('tar','xzf',d+'/a.tgz','-C',d,'--strip-components=1'); os.remove(d+'/a.tgz'); open(d+'/fertig','w').write('1')
    exe=next(os.path.join(p,'llama-server') for p,_,f in os.walk(d) if 'llama-server' in f); log=open('/tmp/llama.log','w')
    P=subprocess.Popen([exe,'-hf',MODELL,'--host','127.0.0.1','--port',str(PORT),'-t',str(os.cpu_count()),'-c','4096','--parallel','1'],stdout=log,stderr=subprocess.STDOUT,env={**os.environ,'LLAMA_CACHE':f'{HF}/llama-modelle','LD_LIBRARY_PATH':os.path.dirname(exe)})
    for _ in range(600):
        time.sleep(1)
        if P.poll() is not None: break
        try: hol(f'http://127.0.0.1:{PORT}/health',frist=3); sag('Sprachmodell bereit'); return P
        except Exception: pass
    print(open('/tmp/llama.log').read()[-5000:]); raise SystemExit('Sprachmodell startet nicht')
OHNE=set()
def sprich(t,ref,saat):
    b={'input':t,'lang':'de','seed':saat,'speaker_ref_b64':ref['b64'],'speaker_ref_text':ref['text'],'response_format':'wav','n_predict':int(60+len(t)*1.6)}
    for k in OHNE: b.pop(k,None)
    try: return hol(f'http://127.0.0.1:{PORT}/tts',json.dumps(b).encode(),{'Content-Type':'application/json'},frist=400)
    except urllib.error.HTTPError as e:
        m=e.read().decode('utf8','replace')[:600]; sag('Fehler vom Sprachmodell',e.code,m)
        for k in ('speaker_ref_text','n_predict'):
            if k not in OHNE and (k in m or 'ref' in m or 'encoder' in m): OHNE.add(k); sag('ohne',k,'weiter'); return sprich(t,ref,saat)
        raise
# ---------- Gegenhören
OHR=None
def hoere(f):
    global OHR
    if OHR is None:
        from faster_whisper import WhisperModel
        OHR=WhisperModel('large-v3-turbo',device='cpu',compute_type='int8',cpu_threads=os.cpu_count()); tk=OHR.hf_tokenizer; OHR.ziffern=[-1]+[i for w,i in tk.get_vocab().items() if any(c.isdigit() for c in w) and not w.startswith('<|')]
    import numpy as np
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','s16le','-ac','1','-ar','16000','-'],check=True,capture_output=True).stdout,np.int16).astype(np.float32)/32768 # selbst einlesen, unabhängig von der Fassung von PyAV
    S,_=OHR.transcribe(x,language='de',beam_size=2,suppress_tokens=OHR.ziffern,condition_on_previous_text=False,without_timestamps=True); return ' '.join(s.text.strip() for s in S)
def norm(s): return re.sub(r'[^a-zäöüß]','',s.lower().replace('ph','f').replace('y','i').replace('c','k'))
def abweichung(a,b):
    a,b=norm(a),norm(b)
    if not a: return 1
    v=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        n=[i]
        for j,y in enumerate(b,1): n.append(min(v[j]+1,n[-1]+1,v[j-1]+(x!=y)))
        v=n
    return v[-1]/len(a)
ZW=re.compile(r'\b\w*(?:null|eins|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|zwanzig|dreißig|ßig|zig|hundert|tausend|million)\w*\b',re.I)
def zahlenfehlen(t,g):
    g1=norm(g); return [z for z in ZW.findall(t) if norm(z) not in g1]
def dauer(f): return float(laufe('ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f).stdout)
FILTER='silenceremove=start_periods=1:start_silence=0.05:start_threshold=-46dB,areverse,silenceremove=start_periods=1:start_silence=0.12:start_threshold=-46dB,areverse,loudnorm=I=-17:TP=-1.5:LRA=9,aresample=24000'
def nimm_auf(t,ref,id,saat0=7,versuche=3):
    best=None
    for v in range(versuche):
        w=f'/tmp/{id}-{v}.wav'; open(w,'wb').write(sprich(t,ref,saat0+v*101)); laufe('ffmpeg','-y','-loglevel','error','-i',w,'-af',FILTER,'-ac','1',w+'.n.wav'); s=dauer(w+'.n.wav'); g=hoere(w+'.n.wav'); a=abweichung(t,g); zf=zahlenfehlen(t,g); tempo=len(t)/max(.1,s); wert=a+.12*len(zf)+(.3 if not 8<tempo<24 else 0)
        if best is None or wert<best[0]: best=(wert,w+'.n.wav',s,g,a,zf,tempo)
        if a<=.08 and not zf and 9<tempo<22: break
    return best
# ---------- Vorlage: eine Aufnahme von 5 bis 12 Sekunden, neutral gelesen; aus sechs Kandidaten gewinnt die, nach der das Modell drei Probesätze am genauesten spricht
PROBE=['Die Meldungen der letzten drei Tage.','Libanesische Sicherheitskreise melden am frühen Morgen drei israelische Luftangriffe auf einen Vorort im Süden Beiruts. Israels Armee bestreitet das.','Der Nationale Verteidigungsrat trifft die nötigen Maßnahmen, die Streitkräfte seien bereit, jeden Angriff abzuwehren.']
def vorlage():
    f=TON+'stimme.json'
    if os.path.exists(f): return json.load(open(f,encoding='utf8'))
    K=[]
    for o in (300,1700,3100,4500,5900,7300,8700,10100,11500):
        u='https://datasets-server.huggingface.co/rows?'+urllib.parse.urlencode({'dataset':'Thorsten-Voice/TV-44kHz-Full','config':'TV-2022.10-Neutral','split':'train','offset':o,'length':100})
        try: Z=json.loads(hol(u))['rows']
        except Exception as e: sag('Vorlage',o,str(e)[:120]); continue
        for z in Z:
            r=z['row']; t=(r.get('text') or '').strip(); s=float(r.get('durationSeconds') or 0); a=r.get('audio'); a=a[0] if isinstance(a,list) else a
            if 5.2<=s<=12 and len(t)>=70 and t.endswith('.') and not re.search(r'[\d"„“»«:;()]',t) and 12<len(t)/s<18 and a and a.get('src'): K.append((abs(len(t)/s-14.8)-min(s,9)*.15,t,s,a['src'],r.get('id')))
    if not K: raise SystemExit('keine Vorlage gefunden')
    K.sort(); sag('Kandidaten',len(K)); E=[]
    for _,t,s,u,i in K[:6]:
        try:
            open('/tmp/v.bin','wb').write(hol(u)); laufe('ffmpeg','-y','-loglevel','error','-i','/tmp/v.bin','-af','loudnorm=I=-20:TP=-2,aresample=24000','-ac','1','/tmp/v.wav'); ref={'text':t,'b64':base64.b64encode(open('/tmp/v.wav','rb').read()).decode(),'id':i,'quelle':'Thorsten-Voice TV-44kHz-Full, TV-2022.10-Neutral (CC0)'}; g0=abweichung(t,hoere('/tmp/v.wav')); W=[nimm_auf(p,ref,f'p{len(E)}-{j}',versuche=1) for j,p in enumerate(PROBE)]; w=sum(x[0] for x in W)/len(W); E.append((w,ref)); sag('Vorlage',i,round(s,1),'s, Abweichung Original',round(g0,3),'Proben',[(round(x[4],3),round(x[6],1)) for x in W],'|',t[:80])
        except Exception as e: sag('Vorlage geht nicht',i,repr(e)[:200])
    if not E: print(open('/tmp/llama.log').read()[-4000:]); raise SystemExit('keine brauchbare Vorlage')
    E.sort(key=lambda x:x[0]); ref=E[0][1]; json.dump(ref,open(f,'w',encoding='utf8'),ensure_ascii=False); sag('gewählt',ref['id']); return ref
if __name__=='__main__':
    L=json.load(open('/tmp/ton-ein.json',encoding='utf8'))
    if not L: print('nichts aufzunehmen'); sys.exit()
    P=dienst()
    try:
        ref=vorlage(); aus={'t':{},'stimme':{'modell':'Qwen3-TTS 1.7B','vorlage':ref['quelle'],'id':ref['id']}}; weg=0; ton=rech=0
        for n,z in enumerate(L):
            if time.time()>BIS: sag('Zeit um,',len(L)-n,'Zeilen folgen beim nächsten Lauf'); break
            t0=time.time()
            try: b=nimm_auf(z['t'],ref,z['id'])
            except Exception as e: sag('nicht aufgenommen',repr(e)[:160],'|',z['t'][:70]); weg+=1; 
            else:
                gut=b[4]<=.2 and len(b[5])<=(0 if len(z['t'])<160 else 1)
                if gut: laufe('ffmpeg','-y','-loglevel','error','-i',b[1],'-ac','1','-ar','24000','-b:a','48k','-map_metadata','-1',f"{TON}{z['id']}.mp3"); aus['t'][z['id']]=round(b[2],1); ton+=b[2]; rech+=time.time()-t0
                else: weg+=1
                if n<14 or not gut or b[4]>.1: sag('ok ' if gut else 'WEG',round(b[4],3),b[5],round(b[6],1),'Z/s |',z['t'][:150],'| gehört:',b[3][:170])
            if weg>12 and weg>n/2: sag('zu viele Fehler, Abbruch'); break
        sag('aufgenommen',len(aus['t']),'weggelassen',weg,'Ton',round(ton),'s, Rechenzeit je Sekunde Ton',round(rech/max(1,ton),2)); json.dump(aus,open('/tmp/ton-aus.json','w'))
    finally: P.terminate()
