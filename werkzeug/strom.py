# Stromausfall in Kuba: gemessene Höchstlücke des Vortags und Prognose für den Abend, aus den Tagesberichten des Stromversorgers UNE bei Cubadebate
import re,html,datetime as D
ZAHL=r'(\d{1,2}[ .,\u00a0\u202f]?\d{3}|\d{3})'
MW=r'\s*(?:MW\b|megavatios|megawatts|megawatt|megavatio)'
num=lambda s:int(re.sub(r'\D','',s))
def lies(datum,titel,text):
    tag=D.date.fromisoformat(datum[:10]); s=re.sub(r'\s+',' ',html.unescape(titel+' . '+text)).replace('\u00a0',' ')
    mess=prog=None
    for m in re.finditer(r'(?:(?:m[áa]xima|mayor) (?:afectaci[óo]n|potencia afectada)|momento (?:de mayor afectaci[óo]n|m[áa]s cr[íi]tico))([^;]{0,190}?)'+ZAHL+MW,s,re.I):
        z=m.group(1)
        if re.search(r'\d+ ?MW|fotovolt|potencia entregada|pronostic|prev[ée]|estima|espera|este (?:lunes|martes|mi|jueves|viernes|s[áa]bado|domingo)|hoy',z,re.I): continue
        w=num(m.group(2))
        if 100<=w<=3600: mess=w; break
    for r in (r'(?:pronostica|estima|prev[ée]|espera)\w*[^.;]{0,140}?(?:afectaci[óo]n|d[ée]ficit)[^.;\d]{0,40}?'+ZAHL+MW, ZAHL+MW+r' de (?:afectaci|d[ée]ficit)', r'afectaci[óo]n (?:pronosticada|de)[ :]*'+ZAHL+MW):
        L=[num(m.group(1)) for m in re.finditer(r,s,re.I)]; L=[w for w in L if 100<=w<=3600]
        if L: prog=max(L[:3]); break
    return tag-D.timedelta(1),mess,tag,prog
