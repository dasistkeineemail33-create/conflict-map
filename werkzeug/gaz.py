# Ortsverzeichnis aus GeoNames (CC BY 4.0), einmal im Monat neu
import urllib.request,zipfile,io,json,gzip,sys
H={'User-Agent':'Conflict-Map/3.0 (privat, nicht kommerziell)'}; out={}
for cc in 'UA RU SD YE MM IL PS LB SY IR IQ JO SA KW BH QA AE OM CU HT ET'.split():
    b=urllib.request.urlopen(urllib.request.Request('https://download.geonames.org/export/dump/'+cc+'.zip',headers=H),timeout=300).read(); z=zipfile.ZipFile(io.BytesIO(b)); L=[]
    for l in io.TextIOWrapper(z.open(cc+'.txt'),'utf8'):
        f=l.rstrip('\n').split('\t')
        if f[6] not in ('P','A') or f[7] in ('PPLQ','PPLH','PPLW'): continue
        if f[6]=='A' and f[7] not in ('ADM1','ADM2') and not (cc=='MM' and f[7]=='ADM3'): continue
        pop=int(f[14] or 0); la,lo=float(f[4]),float(f[5])
        if cc=='RU' and not (f[7]=='ADM1' or pop>=100000 or (lo<41.5 and la<54.5 and pop>=1500)): continue
        if cc=='ET' and not (lo<37.8 and 8.2<la<15): continue  # nur das Grenzgebiet zum Sudan
        L.append([f[1],round(la,4),round(lo,4),pop,f[7],f[10],[a for a in f[3].split(',') if a and len(a)<40]])
    out[cc]=L
gzip.open(sys.argv[1],'wt',encoding='utf8').write(json.dumps(out,ensure_ascii=False)); print({k:len(v) for k,v in out.items()})
