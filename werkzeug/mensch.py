# Automat der Conflict-Map, Teil Luftalarm, belegte Geräteverluste, Vertriebene und Hunger. Jede Quelle für sich: Fällt eine aus, bleibt ihr letzter Stand stehen.
import json,os,re,html,csv,io,time,datetime as D,urllib.request
AUS=os.environ.get('DATEN','daten-neu/'); UA={'User-Agent':'Conflict-Map/3.0 (privat, nicht kommerziell; https://github.com/'+os.environ.get('GITHUB_REPOSITORY','')+')'}
def lies(f,d):
    try: return json.load(open(AUS+f,encoding='utf8'))
    except Exception: return d
def leg(f,o): json.dump(o,open(AUS+f,'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
def hol(u,t=120):
    for i in range(2):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=t).read().decode('utf8','replace')
        except Exception:
            if i: raise
            time.sleep(5)
tag=lambda s:(D.date.fromisoformat(s[:10])-D.date(1970,1,1)).days; heute=(D.datetime.now(D.timezone.utc).date()-D.date(1970,1,1)).days; jetzt=int(time.time()*1000)

def alarm():
    # alerts.in.ua, öffentlicher Lagebericht: nur Kopf und Abschnitt 3. Die Seite zerlegt ihn selbst, in der App kommt er direkt von dort.
    t=hol('https://api.alerts.in.ua/v3/alerts/active.md',40); m=re.search(r'## 3\..*?(?=\n## 4\.)',t,flags=re.S)
    if not m: raise ValueError('Aufbau unbekannt')
    leg('alarm.json',{'z':jetzt,'roh':t[:t.find('**ALERT LEVELS**')]+m[0]}); print('Alarm',len(m[0]))

def oryx():
    A=lies('geraet.json',{}); 
    if jetzt-A.get('z',0)<9*36e5: return
    N=r'\(?\s*([\d,.]+)\s*,\s*of which:?\s*(?:destroyed:?\s*([\d,.]+))?[,;]?\s*(?:damaged:?\s*([\d,.]+))?[,;]?\s*(?:abandoned:?\s*([\d,.]+))?[,;]?\s*(?:captured:?\s*([\d,.]+))?'
    z=lambda x:int(re.sub(r'\D','',x)) if x else 0; O={'z':jetzt,'v':A.get('v',[])}
    for k,u,land in (('ru','https://www.oryxspioenkop.com/2022/02/attack-on-europe-documenting-equipment.html','Russia'),('ua','https://www.oryxspioenkop.com/2022/02/attack-on-europe-documenting-ukrainian.html','Ukraine')):
        t=hol(u); H=[re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>','',h))).strip() for h in re.findall(r'<h[1-4][^>]*>(.*?)</h[1-4]>',t,flags=re.S)]; K=[]; S=None
        for h in H:
            m=re.search(N,h,flags=re.I)
            if not m: continue
            w=[z(x) for x in m.groups()]; n=h[:m.start()].strip(' -–(:')
            if n.lower()==land.lower(): S=S or w
            elif n and w[0] and not re.match(r'(?:Total )?Losses of',n,re.I): K.append([n]+w)  # die Zwischensumme aller Panzerfahrzeuge steht zusätzlich da
        print(k,S,len(K),K[:3])
        if not S or len(K)<12 or not .9<sum(x[1] for x in K)/S[0]<1.1: raise ValueError(f'{k}: {S}, {len(K)} Gruppen, Summe {sum(x[1] for x in K)}')
        O[k]={'u':u,'s':S,'k':K}
    if not O['v'] or O['v'][-1][1:]!=[O['ru']['s'][0],O['ua']['s'][0]]: O['v'].append([heute,O['ru']['s'][0],O['ua']['s'][0]])
    O['v']=O['v'][-1500:]; leg('geraet.json',O)

# Regionen mit deutschem Namen und Mittelpunkt laut GeoNames. Schlüssel: Name bei den UN, klein und ohne Zeichen
R={'sd':'northern|Nord|19.3|29.5;khartoum|Khartum|15.8|33;redsea|Rotes Meer|19.97|35.67;ajjazirah,aljazirah,gezira|Gezira|14.6|33.35;gedaref,algedaref|Gedaref|14.05|35.35;whitenile|Weißer Nil|13.5|32.4;bluenile|Blauer Nil|11.15|34.1;westdarfur|West-Darfur|13.42|22.67;westkordofan|West-Kordofan|11.83|28.32;southdarfur|Süd-Darfur|11.5|24.67;southkordofan|Süd-Kordofan|11.27|30.83;kassala|Kassala|15.9|35.65;rivernile|Nil|19|33.2;northdarfur|Nord-Darfur|16|25.5;northkordofan|Nord-Kordofan|14.68|29.93;sennar|Sennar|13|34;eastdarfur|Ost-Darfur|11.17|26.5;centraldarfur|Zentral-Darfur|12.38|23.3;abyeipca,abyei|Abyei|9.6|28.43',
'ye':'taiz|Tais|13.5|44;shabwah|Schabwa|15|47;sanaa|Umland von Sanaa|15.26|44.42;saadah,sadah|Saada|17.06|43.91;raymah|Raima|14.63|43.67;marib|Marib|15.46|45.33;almahwit|al-Mahwit|15.39|43.54;aljawf|al-Dschauf|16.6|45.52;hadramawt|Hadramaut|16|49;dhamar|Dhamar|14.68|44.27;almaharah|al-Mahra|17|51.5;alhodeidah,alhudaydah|Hodeidah|14.92|43.19;albayda|al-Baida|14.34|45.39;aden|Aden|12.83|44.92;abyan|Abyan|13.63|46.13;addali,aldhalee|ad-Dali|13.89|44.76;amran|Amran|16.23|43.91;hajjah|Haddscha|16|43.25;ibb|Ibb|14|44.17;lahj|Lahidsch|13.17|44.58;sanaacity,amanatalasimah|Sanaa (Stadt)|15.45|44.22;socotra|Sokotra|12.5|53.82',
'ht':'southeast,sudest|Süd-Ost|18.3|-72.4;south,sud|Süd|18.3|-73.73;west,ouest|West|18.66|-72.29;northwest,nordouest|Nord-West|19.83|-73;northeast,nordest|Nord-Ost|19.49|-71.86;north,nord|Nord|19.6|-72.3;grandeanse,grandanse|Grand’Anse|18.5|-74.08;centre,center|Zentrum|19|-72;artibonite,lartibonite|Artibonite|19.33|-72.5;nippes|Nippes|18.45|-73.43',
'lb':'mountlebanon|Libanonberg|33.92|35.67;beirut|Beirut|33.88|35.5;north|Nordlibanon|34.33|35.92;south|Südlibanon|33.42|35.33;bekaa|Bekaa|33.67|35.83;elnabatieh,nabatieh,alnabatieh|Nabatija|33.25|35.5;akkar|Akkar|34.53|36.17;baalbekelhermel,baalbekhermel|Baalbek-Hermel|34.21|36.3',
'sy':'tartous|Tartus|34.92|36.02;damascus|Damaskus|33.52|36.28;idleb|Idlib|35.77|36.67;homs|Homs|34.47|38.3;hama|Hama|35.23|37.2;aleppo|Aleppo|36.25|37.62;ruraldamascus|Umland von Damaskus|33.5|37.38;deirezzor|Deir ez-Zor|35.17|40.28;dara|Daraa|32.85|36.22;assweida,assuwayda|Suwaida|32.77|36.85;arraqqa,raqqa|Rakka|36|38.93;quneitra|Kuneitra|33.03|35.78;lattakia|Latakia|35.57|36.03;alhasakeh,alhasakah|Hasaka|36.52|40.9',
'ps':'northgaza|Nordgaza|31.52|34.54;gaza|Gaza-Stadt|31.51|34.46;deiralbalah|Deir al-Balah|31.41|34.37;khanyunis|Chan Yunis|31.35|34.3;rafah|Rafah|31.27|34.26;gazastrip|Gazastreifen|31.42|34.33;westbank|Westjordanland|31.67|35.25',
'ua':'zhytomyrska|Schytomyr|50.63|28.48;zaporizka|Saporischschja|47.84|35.14;zakarpatska|Transkarpatien|48.63|22.29;volynska|Wolyn|51.18|24.87;vinnytska|Winnyzja|49.23|28.47;ternopilska|Ternopil|49.56|25.59;sumska|Sumy|51.08|34.03;rivnenska|Riwne|50.95|26.43;poltavska|Poltawa|49.59|34.54;odeska|Odessa|46.46|30.75;mykolaivska|Mykolajiw|46.97|32;lvivska|Lwiw|49.72|23.92;luhanska|Luhansk|48.98|39.02;kyivska|Oblast Kyjiw|50.24|30.23;kyiv|Kyjiw (Stadt)|50.45|30.53;avtonomnarespublikakrym|Krim|45|34;kirovohradska|Kirowohrad|48.51|32.27;khmelnytska|Chmelnyzkyj|49.42|26.98;khersonska|Cherson|46.64|32.62;kharkivska|Charkiw|49.62|36.5;ivanofrankivska|Iwano-Frankiwsk|48.92|24.71;donetska|Donezk|48.05|37.67;dnipropetrovska|Dnipropetrowsk|48.47|35.03;chernivetska|Tscherniwzi|48.29|25.93;chernihivska|Tschernihiw|51.35|32;cherkaska|Tscherkassy|49.45|32.06'}
nrm=lambda s:re.sub(r'[^a-z]','',s.lower()); ORT={k:{n:x for r in v.split(';') for x in [r.split('|')] for n in x[0].split(',')} for k,v in R.items()}
def ort(k,n):
    x=ORT[k].get(nrm(n)) or ORT[k].get(re.sub(r'(state|governorate|oblast|region)$','',nrm(n))); return x and [x[1],float(x[2]),float(x[3])]
FEHLT=lambda n:'ohne Angabe der Region' if not n.strip() else 'teilweise besetzte Oblaste' if 'ccupied' in n else 'Gebiete mit lückenhafter Stichprobe' if 'ncomplete' in n else 'unbekannt' if n.strip().lower()=='unknown' else n
def tab(res):
    L=list(csv.DictReader(io.StringIO(hol(res['download_url'] if res.get('download_url') else res['url'],240)))); return [x for x in L if not str(x.get('location_code','')).startswith('#')]
eb=lambda x:int(x['admin_level']) if (x.get('admin_level') or '').isdigit() else 2 if x.get('admin2_code') or x.get('provider_admin2_name') else 1 if x.get('admin1_code') or x.get('provider_admin1_name') else 0
za=lambda x:int(float(x or 0)); a1=lambda x:x.get('admin1_name') or x.get('provider_admin1_name') or ''
def hdx():
    A=lies('mensch.json',{}); 
    if jetzt-A.get('z',0)<20*36e5 and A.get('r')==4: return
    O={'z':jetzt,'r':4,'k':A.get('k',{})}
    for iso,k in (('sdn','sd'),('yem','ye'),('hti','ht'),('ukr','ua'),('lbn','lb'),('syr','sy'),('pse','ps')):
        E=O['k'].setdefault(k,{})
        try: P=json.loads(hol('https://data.humdata.org/api/3/action/package_show?id=hdx-hapi-'+iso))['result']['resources']
        except Exception as e: print('!!',k,str(e)[:100]); continue
        for was,re_ in (('v',r'Internally-Displaced'),('h',r'Food Security for')):
            r=next((x for x in P if re.search(re_,x['name'])),None)
            if not r: continue
            try:
                L=tab(r); U='https://data.humdata.org/dataset/hdx-hapi-'+iso
                if was=='v':
                    # Runden der Zählung. Manche erfassen nur eine neue Fluchtbewegung (Jemen: Westküste). Es gilt die Erhebung mit der höchsten Zahl der letzten 13 Monate und von ihr die jüngste Runde, die mindestens 60 von 100 ihrer Regionen abdeckt. Eine neuere Runde einer anderen Erhebung geht vor, wenn sie ähnlich viele Menschen und Regionen erfasst (Ukraine: Umfrage und Registrierung)
                    G={}
                    for x in L: G.setdefault((x.get('operation') or '',x.get('assessment_type') or '',x.get('reporting_round') or '',x['reference_period_start'][:10],x['reference_period_end'][:10]),[]).append(x)
                    M=[]
                    for g,X in G.items():
                        e=max(eb(x) for x in X); Y=[x for x in X if eb(x)==e]; M.append((g[4],sum(za(x['population']) for x in Y),g,Y,len({a1(x) for x in Y if za(x['population'])})))
                    M.sort(key=lambda m:m[0]); J=[m for m in M if m[0]>=(D.date.fromisoformat(M[-1][0])-D.timedelta(400)).isoformat()]; print(k,'Erhebungen',{o:(max(m[1] for m in J if m[2][0]==o),max(m[0] for m in J if m[2][0]==o)) for o in {m[2][0] for m in J}}); OP=max(J,key=lambda m:m[1])[2][0]; JA=J; J=[m for m in J if m[2][0]==OP]; hi=max(m[4] for m in J); hz=max(m[1] for m in J); print(k,'Runden',[(m[2][1],m[2][2],m[0],m[1],m[4]) for m in J[-6:]],'Regionen höchstens',hi)
                    b=[m for m in J if m[4]>=hi*.6][-1]; b=max([b]+[m for m in JA if m[2][0]!=OP and m[1]>=b[1]*.6 and m[4]>=hi*.6],key=lambda m:m[0]); OP=b[2][0]; EIG=sum(1 for m in M if m[2][0]==OP); S={}
                    for x in b[3]: S[a1(x)]=S.get(a1(x),0)+za(x['population'])
                    o=[]; fe=[]
                    for n,v in S.items(): q=ort(k,n); o.append([*(q or [FEHLT(n),0,0]),v]); q or fe.append(n)
                    V=[]
                    for m in M:
                        if m[4]>=hi*.6 and (m[2][0]==OP or EIG<3 and m[1]>=hz*.4): V=[y for y in V if y[0]!=tag(m[0])]+[[tag(m[0]),m[1]]]
                    E['v']={'d':[tag(b[2][3]),tag(b[2][4])],'n':b[1],'o':sorted(o,key=lambda y:-y[3]),'u':U,'q':b[2][1],'l':V[-60:]}; print(k,'Vertriebene',b[1],b[0],'ohne Ort',fe[:8])
                else:
                    # IPC: die Auswertung, deren Zeitraum heute einschließt, sonst die jüngste. Ganzes Land aus der obersten Ebene, Regionen aus Ebene 1 oder als Summe aus Ebene 2
                    heu=D.date.today().isoformat(); G={}
                    for x in L: G.setdefault((x['reference_period_start'][:10],x['reference_period_end'][:10],x['ipc_type']),[]).append(x)
                    H=[g for g in G if g[0]<=heu<=g[1]] or [max(G,key=lambda g:g[1])]; g=max(H,key=lambda g:(g[0],g[2]=='current')); X=G[g]; ph=lambda Y,p:sum(za(x['population_in_phase']) for x in Y if x['ipc_phase']==p); L0=[x for x in X if eb(x)==0]; e1=1 if any(eb(x)==1 for x in X) else 2; Y=[x for x in X if eb(x)==e1]; T=L0 or Y; S={}
                    for x in Y: S.setdefault(a1(x),[]).append(x)
                    o=[]; fe=[]
                    for n,W in S.items(): q=ort(k,n); o.append([*(q or [FEHLT(n),0,0]),ph(W,'3+'),ph(W,'4'),ph(W,'5'),ph(W,'all')]); q or fe.append(n)
                    E['h']={'d':[tag(g[0]),tag(g[1])],'t':g[2],'p3':ph(T,'3+'),'p4':ph(T,'4'),'p5':ph(T,'5'),'alle':ph(T,'all'),'o':sorted(o,key=lambda y:-y[3]),'u':U}; print(k,'Hunger',g,E['h']['p3'],E['h']['p4'],E['h']['p5'],E['h']['alle'],'ohne Ort',fe[:8],'Zeiträume',sorted(G)[-5:])
            except Exception as e: print('!!',k,was,repr(e)[:160])
    if not O['k'].get('sd',{}).get('v'): raise ValueError('nichts gelesen')
    leg('mensch.json',O)

for n,f in (('alarm',alarm),('oryx',oryx),('hdx',hdx)):
    try: f(); print('ok',n)
    except Exception as e: print('!!',n,repr(e)[:200])
