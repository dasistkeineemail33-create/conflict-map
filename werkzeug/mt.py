# Übersetzt nach Deutsch, mit zwei unabhängigen Sprachmodellen zum gegenseitigen Prüfen: MADLAD-400-3B (Apache 2.0) und NLLB-200 (CC BY-NC 4.0, nicht kommerziell)
# python3 mt.py <ausgabe> <eingabe> [<eingabe> …]   Eingabe: [[Schlüssel, Sprache, Text], …]  Ausgabe: {Schlüssel: {a: MADLAD, b: NLLB}}
import json,sys,time,os,glob,re
import ctranslate2,sentencepiece as spm
from huggingface_hub import snapshot_download
aus=sys.argv[1]; T=[t for f in sys.argv[2:] if os.path.exists(f) for t in json.load(open(f,encoding='utf8'))]; A=json.load(open(aus,encoding='utf8')) if os.path.exists(aus) else {}
T=[t for t in {t[0]:t for t in T}.values() if t[0] not in A]
if not T: json.dump(A,open(aus,'w',encoding='utf8')); print('nichts zu übersetzen'); sys.exit()
N=os.cpu_count(); L={'uk':'ukr_Cyrl','ru':'rus_Cyrl','ar':'arb_Arab','he':'heb_Hebr','fa':'pes_Arab','my':'mya_Mymr','es':'spa_Latn','fr':'fra_Latn','ht':'hat_Latn','en':'eng_Latn'}
def modell(namen):
    for n in namen:
        try: return snapshot_download(n,allow_patterns=['*.bin','*.json','*.model','*.txt','*.spm']),n
        except Exception as e: print('Modell fehlt',n,str(e)[:90])
    raise SystemExit('kein Modell')
def lade(d): return ctranslate2.Translator(d,device='cpu',compute_type='int8',inter_threads=1,intra_threads=N)
# Satz für Satz: ganze Absätze verleiten die Modelle zum Weglassen oder zu erfundenen Anhängseln
KURZ=re.compile(r'(?:\b(?:No|Nr|Lt|Col|Gen|Maj|Capt|Sgt|St|Mr|Mrs|Dr|vs|approx|ca|al|Inc|Co|Jr|Sen|Rep|Gov|Sr|Sra|Mme|M|ст|г|ул|им|м|с|обл|р|вул|a\.m|p\.m|e\.g|i\.e|U\.S|U\.N|U\.K)|\b[A-ZА-ЯІЇЄҐ])\.$')
TR={'ar':r'(?<=[.!?؟])\s+','fa':r'(?<=[.!?؟])\s+','he':r'(?<=[.!?])\s+','my':r'(?<=။)\s*'}
def saetze(x,l):
    T=[p.strip() for p in re.split(TR.get(l,r'(?<=[.!?…])["»”)]?\s+(?=["«“(¿¡]?[A-ZА-ЯІЇЄҐÁÉÍÓÚÑÇÀÂÊÎÔÛ])'),x) if p and p.strip()]; A=[]
    for p in T:
        if A and (KURZ.search(A[-1]) or len(A[-1])<16 or len(p)<12): A[-1]+=' '+p
        else: A.append(p)
    return A or [x]
def lauf(tr,toks,ziel=None,strahl=2):
    r=tr.translate_batch(toks,target_prefix=[[ziel]]*len(toks) if ziel else None,beam_size=strahl,max_batch_size=1536,batch_type='tokens',max_decoding_length=200,length_penalty=.2)
    return [x.hypotheses[0] for x in r]
t=time.time(); d,n=modell(['SoybeanMilk/madlad400-3b-mt-ct2-int8_float16','Nextcloud-AI/madlad400-3b-mt-ct2-int8','Heng666/madlad400-3b-mt-ct2-int8']); sp=spm.SentencePieceProcessor(); sp.load(glob.glob(d+'/*.model')[0]); tr=lade(d); print(n,'bereit nach',round(time.time()-t),'s'); t=time.time()
S=[(k,l,p) for k,l,x in T for p in saetze(re.sub(r'\s+',' ',x),l)]
def setze(feld,H):
    for (k,_,_),h in zip(S,H): A.setdefault(k,{}); A[k][feld]=(A[k].get(feld,'')+' '+h.strip()).strip()
setze('a',[sp.decode(h) for h in lauf(tr,[sp.encode('<2de> '+p,out_type=str) for _,_,p in S])])
print(len(T),'Texte,',len(S),'Sätze in',round(time.time()-t),'s'); del tr
t=time.time()
try:
    d,n=modell(['JustFrederik/nllb-200-distilled-1.3B-ct2-int8','OpenNMT/nllb-200-distilled-1.3B-ct2-int8','OpenNMT/nllb-200-3.3B-ct2-int8','entai2965/nllb-200-distilled-1.3B-ctranslate2','JustFrederik/nllb-200-distilled-1.3B-ct2','Derur/all-portable-ai-in-one-url'][:5]); sm=glob.glob(d+'/*.model')
    sq=spm.SentencePieceProcessor(); sq.load(sm[0] if sm else snapshot_download('facebook/nllb-200-distilled-600M',allow_patterns=['sentencepiece.bpe.model'])+'/sentencepiece.bpe.model'); tr=lade(d); print(n,'bereit nach',round(time.time()-t),'s'); t=time.time()
    setze('b',[sq.decode([w for w in h if w!='deu_Latn']) for h in lauf(tr,[[L[l]]+sq.encode(p,out_type=str)+['</s>'] for _,l,p in S],'deu_Latn')])
    print(len(T),'Texte,',len(S),'Sätze in',round(time.time()-t),'s')
except (SystemExit,Exception) as e: print('Zweites Modell ausgefallen:',str(e)[:200])
json.dump(A,open(aus,'w',encoding='utf8'),ensure_ascii=False)
