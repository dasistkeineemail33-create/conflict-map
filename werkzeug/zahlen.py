# Automat der Conflict-Map, Teil Zahlen, Gebiete und Warnungen. Jede Quelle für sich: Fällt eine aus, bleibt ihr letzter Stand mit altem Datum stehen.
import json,os,re,html,csv,io,zipfile,time,datetime as D,urllib.request,urllib.parse,collections,math,sys,hashlib
from strom import lies as strom_lies
AUS=os.environ.get('DATEN','daten-neu/'); os.makedirs(AUS,exist_ok=True); UA={'User-Agent':'Conflict-Map/3.0 (privat, nicht kommerziell; https://github.com/'+os.environ.get('GITHUB_REPOSITORY','')+')'}
def lies(f,d):
    try: return json.load(open(AUS+f,encoding='utf8'))
    except Exception: return d
def leg(f,o): json.dump(o,open(AUS+f,'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
def hol(u,b=False,h=None,t=90):
    for i in range(2):
        try:
            x=urllib.request.urlopen(urllib.request.Request(u,headers={**UA,**(h or {})}),timeout=t).read(); return x if b else x.decode('utf8','replace')
        except Exception as e:
            if i: raise
            time.sleep(4)
tz=lambda s:(D.date.fromisoformat(s[:10])-D.date(1970,1,1)).days; heute=(D.datetime.now(D.timezone.utc).date()-D.date(1970,1,1)).days; jetzt=int(time.time()*1000)
Z=lies('zahlen.json',{}); S=Z.setdefault('stand',{}); F={}
def teil(n,alle=0):
    def w(f):
        if alle and jetzt-S.get(n,0)<alle*36e5 and Z.get(n) is not None and not (n=='strom' and 'une' not in Z) and not (n=='see' and 'iranhaefen' not in Z['see'] and jetzt-S.get('seeVersuch',0)>20*36e5) and not (n=='tote' and 'mo' not in Z['tote']): return
        try: f(); S[n]=jetzt; print('ok',n)
        except Exception as e: F[n]=str(e)[:140]; print('!!',n,F[n])
    return w
def stripped(x): return re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',x))).strip()

@teil('luft',5)
def luft():
    # Angriffe je Tag: Petro Ivaniuk, „Massive Missile Attacks on Ukraine“ (Kaggle, CC BY-NC-SA 4.0), nach den Meldungen der ukrainischen Luftwaffe
    z=zipfile.ZipFile(io.BytesIO(hol('https://www.kaggle.com/api/v1/datasets/download/piterfm/massive-missile-attacks-on-ukraine',True))); rd=lambda n:list(csv.DictReader(io.TextIOWrapper(z.open(n),'utf8'))); R=rd('missile_attacks_daily.csv'); M={r['model']:r for r in rd('missiles_and_uavs.csv')}; T={}
    f=lambda x:float(x) if x not in ('',None) else 0
    land=lambda r:re.match(r'kpszsu|GeneralStaff|CinCAFU|https',r['source'] or '')
    G={r['time_end'][:10] for r in R if land(r)}
    for r in R:
        m=M.get(r['model'],{}); d=(r['time_end'] or r['time_start'])[:10]; uav='UAV' in m.get('category','')+r['model'] or re.search('Shahed|Geran|drone',r['model'],re.I)
        if not d or 'reconn' in m.get('type','') or (d in G and not land(r)): continue
        t=T.setdefault(d,[0,0,0,0]); i=0 if uav else 2; t[i]+=f(r['launched']); t[i+1]+=f(r['destroyed'])
    if len(T)<900: raise ValueError('zu wenige Tage')
    Z['luft']=[[tz(d)]+[round(x) for x in T[d]] for d in sorted(T)]

@teil('strom',3)
def strom():
    A={str(x[0]):x[1:] for x in Z.get('strom',[])}; voll=len(A)<200
    for s in (['afectación MW','déficit MW','UNE pico nocturno'] if voll else ['afectación MW','déficit MW']):
        for p in range(1,14 if voll else 2):
            try: P=json.loads(hol('http://www.cubadebate.cu/wp-json/wp/v2/posts?search='+urllib.parse.quote(s)+f'&per_page=50&page={p}&after={"2025-12-20" if voll else (D.date.today()-D.timedelta(20)).isoformat()}T00:00:00&_fields=date,link,title,content'))
            except Exception:
                if p==1: raise
                break
            for q in P:
                a,m,b,g=strom_lies(q['date'],q['title']['rendered'],re.sub('<[^>]+>',' ',q['content']['rendered']))
                if m: x=A.setdefault(str(tz(a.isoformat())),[0,0,'']); x[0]=x[0] or m; x[2]=x[2] or q['link']
                if g: x=A.setdefault(str(tz(b.isoformat())),[0,0,'']); x[1]=x[1] or g
            if len(P)<50: break
            time.sleep(1)
    Z['strom']=[[int(k)]+A[k] for k in sorted(A,key=int) if int(k)>=20454]
    # Ausgefallene Kraftwerksblöcke laut jüngstem Tagesbericht
    W={'Mariel|M[áa]ximo G[óo]mez':'mariel','Santa Cruz|Guevara':'santacruz','Felton|Lidio':'felton','Nuevitas|10 de Octubre|Diez de Octubre':'nuevitas','Rent[ée]|Antonio Maceo':'rente','Cienfuegos|C[ée]spedes':'cienfuegos','Guiteras|Matanzas':'guiteras'}
    for q in sorted(json.loads(hol('http://www.cubadebate.cu/wp-json/wp/v2/posts?search='+urllib.parse.quote('afectación MW')+'&per_page=12&_fields=date,link,title,content')),key=lambda q:q['date'],reverse=True):
        x=re.sub(r'(?:Unidades )?en aver[íi]as? y (?:en )?mantenimientos?',' ',stripped(q['content']['rendered']),flags=re.I)
        if not re.search(r'aver[íi]a.{0,60}unidad',x) or not re.search('disponibilidad',x): continue
        U={}
        for art,muster in (('aver',r'(?:en )?aver[íi]as?\b[^.]{0,20}((?:[^.]|\.(?=\d))*)'),('wart',r'(?:en )?mantenimientos?\b[^.]{0,20}((?:[^.]|\.(?=\d))*)')):
            for m in re.finditer(muster,x,re.I):
                s=m.group(0); s=re.split(r'mantenimiento' if art=='aver' else r'aver[íi]a',s,flags=re.I)[0] if art=='aver' else s
                if re.search('Guiteras',s): U.setdefault('guiteras',{})['1']=art
                for n,p in re.findall(r'unidad(?:es)?\s+(\d+(?:\s*(?:,|y)\s*\d+)*)\s*(?:\(|de la )\s*(?:CTE )?([^,;.()]{3,40}?)(?=\s+y\s|\s+con\s|[,;.()]|$)',s,re.I):
                    for r,k in W.items():
                        if re.search(r,p,re.I):
                            for z in re.findall(r'\d+',n): U.setdefault(k,{})[z]=art
        if U: Z['une']={'d':tz(q['date']),'u':q['link'],'aus':U}; break

@teil('see',10)
def see():
    # IMF PortWatch: Schiffe je Tag durch Meerengen und in Häfen, aus Funkdaten der Schiffe
    B='https://services9.arcgis.com/weJ1QsnbMYJlCHdG/arcgis/rest/services/'
    alt=Z.get('see',{}); ab='2025-01-01' if len(alt.get('hormus',[]))<300 else (D.date.today()-D.timedelta(45)).isoformat()
    def frag(d,w,fe):
        A=[]
        for o in range(0,40000,1000):
            for i in range(3): # Der Dienst begrenzt die Abfragen je Minute für alle zusammen
                q=json.loads(hol(f'{B}{d}/FeatureServer/0/query?'+urllib.parse.urlencode({'where':w,'outFields':fe,'orderByFields':'date','resultOffset':o,'resultRecordCount':1000,'returnGeometry':'false','f':'json'})))
                if q.get('error',{}).get('code')!=429 or i==2: break
                time.sleep(60-time.time()%60+.4) # Die Zählung beginnt mit jeder Minute neu
            if 'features' not in q: raise ValueError('PortWatch: '+str(q.get('error',q))[:120])
            L=[x['attributes'] for x in q['features']]; A+=L
            if len(L)<1000: return A
        return A
    N={'Strait of Hormuz':'hormus','Bab el-Mandeb Strait':'mandeb','Suez Canal':'suez','Kerch Strait':'kertsch','Windward Passage':'windward','Yucatan Channel':'yucatan'}; X={}
    for x in frag('Daily_Chokepoints_Data',"date >= '"+ab+"' AND portname IN ("+','.join("'"+n+"'" for n in N)+')','date,portname,n_tanker,n_total'): X.setdefault(N[x['portname']],[]).append([tz(x['date']),x['n_total'],x['n_tanker']])
    H={}
    for x in frag('Daily_Ports_Data',"date >= '"+ab+"' AND country IN ('Cuba','Haiti')",'date,country,portcalls,portcalls_tanker'): t=H.setdefault('hafen_'+{'Cuba':'cu','Haiti':'ht'}[x['country']],{}).setdefault(tz(x['date']),[0,0]); t[0]+=x['portcalls'] or 0; t[1]+=x['portcalls_tanker'] or 0
    for k in H: X[k]=[[d]+H[k][d] for d in sorted(H[k])]
    # Häfen am Golf: Summe je Tag, einmal für den Iran und einmal für die arabischen Nachbarn
    S['seeVersuch']=jetzt
    for k,L in {'iranhaefen':['IRN'],'golfhaefen':['SAU','KWT','QAT','BHR','ARE','OMN','IRQ']}.items():
        try:
            ab2='2025-06-01' if len(alt.get(k,[]))<200 else ab; st=json.dumps([{'statisticType':'sum','onStatisticField':'portcalls','outStatisticFieldName':'n'},{'statisticType':'sum','onStatisticField':'portcalls_tanker','outStatisticFieldName':'t'}])
            q=json.loads(hol(f'{B}Daily_Ports_Data/FeatureServer/0/query?'+urllib.parse.urlencode({'where':"date >= '"+ab2+"' AND ISO3 IN ("+','.join("'"+i+"'" for i in L)+")",'groupByFieldsForStatistics':'date','outStatistics':st,'orderByFields':'date','returnGeometry':'false','f':'json'})))
            if 'features' not in q: raise ValueError(str(q.get('error',q))[:120])
            W=[x['attributes'] for x in q['features']]; W=[[tz(x['date']) if isinstance(x['date'],str) else int(x['date']/864e5),round(x.get('n') or x.get('N') or 0),round(x.get('t') or x.get('T') or 0)] for x in W if x.get('date')]
            if len(W)>20: X[k]=sorted(W)
        except Exception as e: F['see-'+k]=str(e)[:120]; print('!! Häfen',k,str(e)[:120])
    for k,L in alt.items(): da={x[0] for x in X.get(k,[])}; X[k]=sorted([x for x in L if x[0] not in da]+X.get(k,[]))
    if len(X.get('hormus',[]))<300: raise ValueError('zu wenige Tage')
    Z['see']=X

@teil('tote',90)
def tote():
    # ACLED über HDX: Tote je Monat aus politischer Gewalt
    from python_calamine import CalamineWorkbook
    X={}
    for k,L in {'ht':['haiti'],'ua':['ukraine'],'sd':['sudan'],'ye':['yemen'],'mm':['myanmar'],'me':['palestine','israel','lebanon','syria'],'mo':['iran','iraq']}.items():
        T=collections.Counter(); E=collections.Counter()
        for n in L:
            r=json.loads(hol(f'https://data.humdata.org/api/3/action/package_show?id={n}-acled-conflict-data'))['result']; u=[x for x in r['resources'] if 'political_violence' in x['name']][0]['url']; it=iter(CalamineWorkbook.from_filelike(io.BytesIO(hol(u,True,t=180))).get_sheet_by_name('Data').to_python()); h=[str(x) for x in next(it)]; y,m,fa,ev=(h.index(q) for q in ('Year','Month','Fatalities','Events'))
            for z in it:
                if z[y] and int(float(z[y]))>=2022: q=(int(float(z[y])),['January','February','March','April','May','June','July','August','September','October','November','December'].index(z[m])+1); T[q]+=int(float(z[fa] or 0)); E[q]+=int(float(z[ev] or 0))
        X[k]=[[tz(f'{a}-{b:02}-01'),T[(a,b)],E[(a,b)]] for a,b in sorted(T)]
    Z['tote']=X

@teil('flug')
def flug():
    A=json.loads(hol('https://api.adsb.lol/v2/mil'))['ac']; B=[a for a in A if 15<a.get('lat',0)<33 and -92<a.get('lon',0)<-64 and a.get('t') not in ('TWR','GND')]
    K=[('tank',r'^(K35|KC|K46|A332|MRTT)'),('trans',r'^(C17|C5|C30J|C130|C40|C2$|C27|A400|C295|CN35|B752|B762|C12)'),('aufk',r'^(P8|P3|E3|E6|E2|E8|R135|RC|U2|Q4|MQ|Q9|GLHK|B350|BE20|SHAD|E11|GL5T|GLEX|E7|E145|WB57)'),('kampf',r'^(F\d|F-|A10|B52|B1$|B2$|EUFI|RFAL|AV8|A4$|HAR)'),('heli',r'^(H\d|S\d\d|UH|CH|MH|EC|AS\d|A139|B06|B412|V22|TIGR)')]
    kat=lambda t:next((k for k,r in K if re.search(r,t or '')),'sonst'); L=lies('flug-tage.json',{}); d=L.setdefault(str(heute),{'n':0,'f':{}}); d['n']+=1
    for a in B: d['f'][a['hex']]=[a.get('t') or '?',(a.get('flight') or '').strip(),kat(a.get('t'))]
    for k in [k for k in L if int(k)<heute-120]: del L[k]
    leg('flug-tage.json',L)
    # Dasselbe für den Golf und seine Nachbarn, nur die Zahl je Tag
    G=[a for a in A if 12<a.get('lat',0)<42 and 32<a.get('lon',0)<66 and a.get('t') not in ('TWR','GND')]; M=lies('flug-golf.json',{}); d=M.setdefault(str(heute),{'n':0,'f':{}}); d['n']+=1
    for a in G: d['f'][a['hex']]=kat(a.get('t'))
    for k in [k for k in M if int(k)<heute-120]: del M[k]
    leg('flug-golf.json',M); Z['flugG']={'z':jetzt,'tage':[[int(k)]+[sum(1 for x in M[k]['f'].values() if x==q) for q in ('tank','trans','aufk','kampf','heli','sonst')]+[M[k]['n']] for k in sorted(M,key=int)]}
    Z['flug']={'z':jetzt,'jetzt':[[a['hex'],a.get('t') or '',(a.get('flight') or '').strip(),round(a['lat'],3),round(a['lon'],3),a.get('track') or 0,a.get('alt_baro') if a.get('alt_baro')!='ground' else 0,kat(a.get('t'))] for a in B],'tage':[[int(k)]+[sum(1 for x in L[k]['f'].values() if x[2]==q) for q in ('tank','trans','aufk','kampf','heli','sonst')]+[L[k]['n']] for k in sorted(L,key=int)]}

@teil('warn',2)
def warn():
    W={}
    try:
        s=hol('https://www.easa.europa.eu/en/domains/air-operations/czibs'); O={'Ukraine':'ua','Russian':'ua','Iran':'mo','Iraq':'mo','Lebanon':'me','Syria':'me','Israel':'me','Jordan':'mo','Saudi':'mo','Persian':'mo','Kuwait':'mo','Bahrain':'mo','Qatar':'mo','Emirates':'mo','Oman':'mo','Yemen':'ye','Sudan':'sd','Myanmar':'mm','Haiti':'ht','Cuba':'cu','Venezuela':'cu'}; DE={'Ukraine':'Ukraine','the Russian Federation':'Russland','Iran':'Iran','Iraq':'Irak','Lebanon':'Libanon','Syria':'Syrien','Israel':'Israel','Jordan':'Jordanien','Kuwait':'Kuwait','Bahrain':'Bahrain','Qatar':'Katar','the United Arab Emirates':'Vereinigte Arabische Emirate','United Arab Emirates':'Vereinigte Arabische Emirate','Oman':'Oman','Saudi Arabia':'Saudi-Arabien','the Persian Gulf and Gulf of Oman':'Persischer Golf und Golf von Oman','Yemen – Sana’a Flight Information Region':'Jemen, Fluginformationsgebiet Sanaa','Sudan':'Sudan','Haiti':'Haiti','Cuba':'Kuba','Myanmar':'Myanmar'}; E=[]; iso=lambda x:'-'.join(reversed(x.strip().split('/')))
        for r in re.findall(r'<tr[^>]*>(.*?)</tr>',s,flags=re.S):
            if 'cz-status-Active' not in r: continue
            d=re.findall(r'(\d\d/\d\d/\d{4})',r); t=stripped(re.search(r'cz-title">(.*?)</div>',r,flags=re.S).group(1)).replace('Airspace of ',''); nr=stripped(re.search(r'czib_number">(.*?)</div>',r,flags=re.S).group(1)); u=re.search(r'href="([^"]+)"',r); k=next((v for a,v in O.items() if a in t),None)
            if k and len(d)>2 and 'Sudan' in t and 'South' in t: k=None
            if k and len(d)>2: E.append([k,DE.get(t,t),nr,tz(iso(d[0])),tz(iso(d[1])),tz(iso(d[2])),'https://www.easa.europa.eu'+u.group(1) if u and u.group(1).startswith('/') else (u.group(1) if u else '')])
        if len(E)>3: W['easa']=E
    except Exception as e: F['easa']=str(e)[:90]
    try:
        L=json.loads(hol('https://tfr.faa.gov/tfrapi/getTfrList')); A=[]
        for x in L:
            if x.get('state') in ('FL','PR','VI') and x.get('type') in ('SECURITY','VIP','SPECIAL') and not re.search('DISNEY|PALM BEACH',x['description'],re.I) or re.search('GUANTANAMO|CUBA|HAITI|CARIBBEAN',x['description'],re.I): A.append(['cu',x['notam_id'],x['description'],x['type'],x['mod_abs_time'],'https://tfr.faa.gov/tfr3/?page=detail_'+x['notam_id'].replace('/','_')])
        W['tfr']=A
    except Exception as e: F['tfr']=str(e)[:90]
    try:
        s=hol('https://www.faa.gov/air_traffic/publications/us_restrictions'); A=[]
        for t,b in re.findall(r'<h2[^>]*>(.*?)</h2>(.*?)(?=<h2)',s,flags=re.S):
            n=stripped(t); k={'Haiti':'ht','Cuba':'cu','Iran':'mo','Iraq':'mo','Syria':'me','Persian Gulf and Gulf of Oman':'mo','Saudi Arabia':'mo','Yemen':'ye','Ukraine':'ua','Russian Federation':'ua','Sudan':'sd'}.get(n)
            if k:
                for u,x in re.findall(r'<a[^>]*href="([^"#]+\.pdf)"[^>]*>(.*?)</a>',b,flags=re.S):
                    if re.search('NOTAM|SFAR|Special Federal',stripped(x)) and 'Background' not in stripped(x): A.append([k,n,stripped(x)[:240],urllib.parse.urljoin('https://www.faa.gov/air_traffic/publications/us_restrictions/',html.unescape(u))])
        if A: W['faa']=A
    except Exception as e: F['faa']=str(e)[:90]
    try:
        L=json.loads(hol('https://msi.nga.mil/api/publications/broadcast-warn?output=json&status=active',t=40)); L=L.get('broadcast-warn',L) if isinstance(L,dict) else L
        KW={'cu':'CUBA|FLORIDA|WINDWARD|YUCATAN|BAHAMA|CARIBBEAN','ht':'HAITI|HISPANIOLA|WINDWARD','mo':'HORMUZ|PERSIAN|OMAN','me':'LEBANON|SYRIA|ISRAEL','ye':'RED SEA|ADEN|BAB EL|YEMEN','ua':'BLACK SEA|AZOV'}; W['nga']=[[k,f"NAVAREA {x.get('navArea')} {x.get('msgNumber')}/{x.get('msgYear')}",(x.get('text') or '')[:600],x.get('issueDate')] for x in L for k,r in KW.items() if re.search(r,(x.get('text') or '')[:260],re.I)][:80]
    except Exception as e: F['nga']=str(e)[:90]
    if not W: raise ValueError('keine Warnquelle erreichbar')
    Z['warn']={**Z.get('warn',{}),**W}

@teil('karte_ht',2)
def karte_ht():
    # Bandengebiete nach Stadtteilen: Karte von @Majakovsk73 (frei nutzbar bei Nennung des Autors)
    s=hol('https://www.google.com/maps/d/kml?mid=1-VobjkT49aggedgdz1soIMJlMbxHqJE&forcekml=1'); G=[]; P=[]
    def fl(r): return abs(sum(r[i][0]*r[i+1][1]-r[i+1][0]*r[i][1] for i in range(len(r)-1))/2)*111.32*110.6*math.cos(math.radians(r[0][1]))
    for p in re.findall(r'<Placemark>(.*?)</Placemark>',s,flags=re.S):
        c=re.search(r'<coordinates>(.*?)</coordinates>',p,flags=re.S)
        if not c: continue
        r=[[round(float(v),5) for v in x.split(',')[:2]] for x in c.group(1).split()]; lo=sum(a for a,_ in r)/len(r); la=sum(b for _,b in r)/len(r)
        if not(17.8<la<20.2 and -74.7<lo<-71.6): continue
        nm=re.sub(r'\s+',' ',html.unescape(re.sub(r'<!\[CDATA\[|\]\]>','',re.search(r'<name>(.*?)</name>',p,flags=re.S).group(1)))).strip(); de=html.unescape((re.search(r'<description>(.*?)</description>',p,flags=re.S) or [0,''])[1]); fa=(re.search(r'poly-([0-9A-F]{6})',p) or [0,''])[1]; m=re.match(r'(\d\d)/(\d\d?)-+\s*(.*)',nm); j=D.date.today().year; tag=0
        if m:
            try: tag=tz(D.date(j,int(m[2]),int(m[1])).isoformat()); tag=tag if tag<=heute else tz(D.date(j-1,int(m[2]),int(m[1])).isoformat())
            except ValueError: pass
        u=(re.search(r'https?://[^\s<"\]]+',de) or [''])[0]
        if '<Polygon' in p: G.append(['sta' if fa in('E65100','F57C00') else 'str' if fa=='FFEA00' else 'gan',nm,tag,round(fl(r),3),r])
        elif len(r)==1: P.append([tag,m[3] if m else nm,la,lo,u])
    if len(G)<12: raise ValueError('nur %d Gebiete'%len(G))
    h=hashlib.md5(json.dumps(sorted(json.dumps(g) for g in G)).encode()).hexdigest()[:10]; A=lies('karte-ht.json',{}); V=A.get('verlauf',[])
    if not V or V[-1][1]!=h: V.append([heute,h]+[round(sum(g[3] for g in G if g[0]==k),1) for k in('gan','sta','str')])
    leg('karte-ht.json',{'z':jetzt,'geaendert':V[-1][0],'G':G,'P':sorted(P,key=lambda x:-x[0]),'verlauf':V[-400:]}); Z['karte_ht']=[len(G),len(P),h]

@teil('zonen',12)
def zonen():
    X=lies('zonen.json',{})
    for n,u,w in (('gaza_koord','https://services3.arcgis.com/7J7WB6yJX0pYke9q/arcgis/rest/services/UNICEF_Gaza_Warehouse_Map_2026_WFL1/FeatureServer/5','Coordination'),('gaza_gelb','https://services3.arcgis.com/7J7WB6yJX0pYke9q/arcgis/rest/services/UNICEF_Gaza_Warehouse_Map_2026_WFL1/FeatureServer/4',''),('lb_cir','https://services-eu1.arcgis.com/06WOSMGHsCnaFyMp/arcgis/rest/services/Lebanon_IDF_Restricted_Zone/FeatureServer/0','')):
        d=json.loads(hol(u+'?f=json')); t=d.get('editingInfo',{}).get('lastEditDate',0)
        if X.get(n,{}).get('t')==t: continue
        g=json.loads(hol(u+'/query?where=1%3D1&outFields=*&outSR=4326&geometryPrecision=5&f=geojson'))['features']; g=[f for f in g if w in str(f['properties'].get('Name',''))][:1]
        if g: X[n]={'t':t,'name':g[0]['properties'].get('Name'),'datum':g[0]['properties'].get('Date'),'g':g[0]['geometry']}
    leg('zonen.json',X); Z['zonen']=sorted(X)

Z['fehler']=F; Z['z']=jetzt; leg('zahlen.json',Z); print('Fehler',F,'Größe',os.path.getsize(AUS+'zahlen.json'))
