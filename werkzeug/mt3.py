# Dritte Übersetzung als Schiedsrichter: Hy-MT2-7B (Tencent, Apache 2.0, 33 Sprachen) über llama.cpp. Eingabe: Liste aus „lage.mjs zweifel“, das Wichtigste zuerst. Es zählt nur, was die Prüfung in lage.mjs danach besteht.
# python3 mt3.py <eingabe> <ausgabe>   Eingabe: [[Schlüssel, Sprache, Text], …]  Ausgabe: {Schlüssel: Text}
import hashlib,json,os,re,subprocess,sys,time,urllib.request,concurrent.futures as cf
EIN,AUS=sys.argv[1:3]; HF=os.environ.get('HF_LLM','/tmp/llm'); START=time.time(); BIS=START+60*float(os.environ.get('MINUTEN') or 22); PORT=8091; N=3
BAU='b12986'; SHA='bfd3da4c02d8ef0df39c4a136a91c8f407f30076fa204a8ad743d27f64c06863'; MODELL=os.environ.get('MODELL3','tencent/Hy-MT2-7B-GGUF:Q4_K_M')
def sag(*a): print(f'[{time.time()-START:6.0f}s]',*a,flush=True)
def hol(u,d=None,frist=120):
    with urllib.request.urlopen(urllib.request.Request(u,data=d,headers={'User-Agent':'conflict-map','Content-Type':'application/json'}),timeout=frist) as r: return r.read()
E=json.load(open(EIN,encoding='utf8')) if os.path.exists(EIN) else []; E=E[int(os.environ.get('TEIL') or 0)::int(os.environ.get('TEILE') or 1)]; A={} # auf mehrere Rechner verteilt
def leg(): json.dump(A,open(AUS,'w',encoding='utf8'),ensure_ascii=False)
leg()
if not E: print('nichts zu klären'); sys.exit()
def dienst():
    d=f'{os.environ.get("HF_HOME","/tmp/hf")}/llama-{BAU}'; os.makedirs(d,exist_ok=True); os.makedirs(HF+'/modelle',exist_ok=True)
    if not os.path.exists(d+'/fertig'):
        b=hol(f'https://github.com/ggml-org/llama.cpp/releases/download/{BAU}/llama-{BAU}-bin-ubuntu-x64.tar.gz',frist=300)
        if hashlib.sha256(b).hexdigest()!=SHA: raise RuntimeError('llama.cpp: Prüfsumme passt nicht')
        open(d+'/a.tgz','wb').write(b); subprocess.run(['tar','xzf',d+'/a.tgz','-C',d,'--strip-components=1'],check=True); os.remove(d+'/a.tgz'); open(d+'/fertig','w').write('1')
    exe=next(os.path.join(p,'llama-server') for p,_,f in os.walk(d) if 'llama-server' in f); log=open('/tmp/llm.log','w')
    P=subprocess.Popen([exe,'-hf',MODELL,'--host','127.0.0.1','--port',str(PORT),'-t',str(os.cpu_count()),'-c',str(1536*N),'--parallel',str(N),'--jinja','--no-webui'],stdout=log,stderr=subprocess.STDOUT,env={**os.environ,'LLAMA_CACHE':f'{HF}/modelle','LD_LIBRARY_PATH':os.path.dirname(exe)})
    for _ in range(900):
        time.sleep(1)
        if P.poll() is not None: break
        try: hol(f'http://127.0.0.1:{PORT}/health',frist=3); sag('Modell bereit'); return P
        except Exception: pass
    print(open('/tmp/llm.log').read()[-4000:]); raise RuntimeError('Modell startet nicht')
def eins(t):
    k,l,x=t[:3]
    if time.time()>BIS: return k,None
    b={'messages':[{'role':'user','content':'Translate the following segment into German, without additional explanation.\n\n'+x}],'temperature':0,'top_k':1,'repeat_penalty':1.05,'max_tokens':190,'cache_prompt':True}
    try: s=json.loads(hol(f'http://127.0.0.1:{PORT}/v1/chat/completions',json.dumps(b).encode(),frist=240))['choices'][0]['message']['content']
    except Exception as e: return k,None
    s=re.sub(r'<[^>]{1,20}>','',s).strip().split('\n')[0].strip(); s=re.sub(r'^(?:Übersetzung|Translation|German)\s*:\s*','',s,flags=re.I); return k,s
try:
    P=dienst(); fertig=0
    with cf.ThreadPoolExecutor(N) as X:
        for k,s in X.map(eins,E):
            if s: A[k]=s; fertig+=1
            if fertig and fertig%60==0: leg()
    leg(); sag('geklärt',fertig,'von',len(E))
    for k,l,x in [t[:3] for t in E[:6]]: print('   ',l,x[:90],'→',(A.get(k) or '')[:140])
    P.terminate()
except Exception as e: leg(); print('Drittes Modell ausgefallen:',str(e)[:300])
