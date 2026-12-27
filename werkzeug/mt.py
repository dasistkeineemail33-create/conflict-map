# Übersetzt nach Deutsch, mit zwei unabhängigen Sprachmodellen zum gegenseitigen Prüfen: MADLAD-400-3B (Apache 2.0) und NLLB-200 (CC BY-NC 4.0, nicht kommerziell)
# python3 mt.py <ausgabe> <eingabe> [<eingabe> …]   Eingabe: [[Schlüssel, Sprache, Text], …]  Ausgabe: {Schlüssel: {a: MADLAD, b: NLLB}}
import json,sys,time,os,glob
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
def lauf(tr,toks,ziel=None,strahl=2):
    r=tr.translate_batch(toks,target_prefix=[[ziel]]*len(toks) if ziel else None,beam_size=strahl,max_batch_size=1536,batch_type='tokens',max_decoding_length=220,repetition_penalty=1.1,no_repeat_ngram_size=5)
    return [x.hypotheses[0] for x in r]
t=time.time(); d,n=modell(['SoybeanMilk/madlad400-3b-mt-ct2-int8_float16','Nextcloud-AI/madlad400-3b-mt-ct2-int8','Heng666/madlad400-3b-mt-ct2-int8']); sp=spm.SentencePieceProcessor(); sp.load(glob.glob(d+'/*.model')[0]); tr=lade(d); print(n,'bereit nach',round(time.time()-t),'s'); t=time.time()
for (k,l,x),h in zip(T,lauf(tr,[sp.encode('<2de> '+x.replace('\n',' '),out_type=str) for _,l,x in T])): A[k]={'a':sp.decode(h).strip()}
print(len(T),'Texte in',round(time.time()-t),'s'); del tr
t=time.time()
try:
    d,n=modell(['JustFrederik/nllb-200-distilled-1.3B-ct2-int8','OpenNMT/nllb-200-distilled-1.3B-ct2-int8','OpenNMT/nllb-200-3.3B-ct2-int8','entai2965/nllb-200-distilled-1.3B-ctranslate2','JustFrederik/nllb-200-distilled-1.3B-ct2','Derur/all-portable-ai-in-one-url'][:5]); sm=glob.glob(d+'/*.model')
    sq=spm.SentencePieceProcessor(); sq.load(sm[0] if sm else snapshot_download('facebook/nllb-200-distilled-600M',allow_patterns=['sentencepiece.bpe.model'])+'/sentencepiece.bpe.model'); tr=lade(d); print(n,'bereit nach',round(time.time()-t),'s'); t=time.time()
    for (k,l,x),h in zip(T,lauf(tr,[[L[l]]+sq.encode(x.replace('\n',' '),out_type=str)+['</s>'] for _,l,x in T],'deu_Latn')): A[k]['b']=sq.decode([w for w in h if w!='deu_Latn']).strip()
    print(len(T),'Texte in',round(time.time()-t),'s')
except (SystemExit,Exception) as e: print('Zweites Modell ausgefallen:',str(e)[:200])
json.dump(A,open(aus,'w',encoding='utf8'),ensure_ascii=False)
