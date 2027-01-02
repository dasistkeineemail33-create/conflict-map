// Nachrichtenquellen des Automaten: [Karte, Kürzel, Sprache, Adresse, Name, Lager]. Lager = Medium einer Kriegspartei oder eines beteiligten Staates.
export const FEEDS = `ua|pravda|uk|https://www.pravda.com.ua/rss/view_news/|Ukrajinska Prawda|
ua|ukrinform|uk|https://www.ukrinform.ua/rss/block-lastnews|Ukrinform|ukrainische Staatsagentur
ua|unian|uk|https://rss.unian.net/site/news_ukr.rss|UNIAN|
ua|militarnyi|uk|https://militarnyi.com/uk/feed/|Militarnyi|
ua|armyinform|uk|https://armyinform.com.ua/feed/|ArmyInform|ukrainisches Verteidigungsministerium
ua|zn|uk|https://zn.ua/ukr/rss/full.rss|Dserkalo Tyschnja|
ua|rbc|uk|https://www.rbc.ua/static/rss/all.ukr.rss.xml|RBC-Ukraine|
ua|meduza|ru|https://meduza.io/rss/all|Meduza|
ua|novayaeu|ru|https://novayagazeta.eu/feed/rss|Nowaja Gaseta Europa|
ua|zona|ru|https://zona.media/rss|Mediazona|
ua|tass|ru|https://tass.ru/rss/v2.xml|TASS|russische Staatsagentur
ua|kommersant|ru|https://www.kommersant.ru/RSS/news.xml|Kommersant|
ua|genstab|uk|https://t.me/s/GeneralStaffZSU|Generalstab der Ukraine|ukrainische Armee
ua|luftwaffe|uk|https://t.me/s/kpszsu|Luftwaffe der Ukraine|ukrainische Armee
ua|deepstate|uk|https://t.me/s/DeepStateUA|DeepState|
ua|rumod|ru|https://t.me/s/mod_russia|Russisches Verteidigungsministerium|russische Armee
sd|dabanga|ar|https://www.dabangasudan.org/ar/feed|Radio Dabanga|
sd|dabangaen|en|https://www.dabangasudan.org/en/feed|Radio Dabanga|
sd|sudantribune|ar|https://sudantribune.net/feed/|Sudan Tribune|
sd|ayin|en|https://3ayin.com/en/feed/|Ayin|
sd|ayinar|ar|https://3ayin.com/feed/|Ayin|
sd|alnilin|ar|https://www.alnilin.com/feed|Al-Nilin|
sd|rsf|ar|https://t.me/s/rsfsudan|RSF|RSF-Miliz
ye|yemenmonitor|ar|https://www.yemenmonitor.com/feed|Yemen Monitor|
ye|adentm|ar|https://aden-tm.net/feed|Aden Time|
ye|cratersky|ar|https://cratersky.net/rss|Crater Sky|
ye|khabar|ar|https://khabaragency.net/rss.php|Khabar|
ye|ypa|ar|https://ypagency.net/feed|Yemen Press Agency|Huthi-nahe Agentur
ye|saree|ar|https://t.me/s/army21ye|Sprecher der Huthi-Truppen|Huthi
mm|dvb|my|https://burmese.dvb.no/feed|DVB|
mm|dvben|en|https://english.dvb.no/feed/|DVB|
mm|irrawaddymy|my|https://burma.irrawaddy.com/feed|The Irrawaddy|
mm|irrawaddy|en|https://www.irrawaddy.com/feed|The Irrawaddy|
mm|myanmarnow|my|https://myanmar-now.org/mm/feed/|Myanmar Now|
mm|myanmarnowen|en|https://myanmar-now.org/en/feed/|Myanmar Now|
mm|shan|my|https://shannews.org/feed|Shan News|
mm|rfa|my|https://www.rfa.org/burmese/rss2.xml|Radio Free Asia|
mm|bbcmy|my|https://feeds.bbci.co.uk/burmese/rss.xml|BBC Birma|
mm|kachin|en|https://kachinnews.com/feed/|Kachin News Group|
mm|karen|en|https://karennews.org/feed/|Karen News|
mm|monnews|my|https://monnews.org/feed/|Mon News Agency|
mm|moemakaen|en|https://moemaka.net/eng/feed|MoeMaKa|
mm|gnlm|en|https://www.gnlm.com.mm/feed/|Global New Light of Myanmar|Staatszeitung der Militärregierung
mm|kicnews|my|https://kicnews.org/feed/|KIC|
mm|shanen|en|https://english.shannews.org/feed|Shan News|
me|ynet|he|https://www.ynet.co.il/Integration/StoryRss1854.xml|Ynet|
me|walla|he|https://rss.walla.co.il/feed/22|Walla|
me|haaretz|he|https://www.haaretz.co.il/srv/rss---feedly|Haaretz|
me|maariv|he|https://www.maariv.co.il/Rss/RssFeedsMivzakiChadashot|Maariv|
me|aljazeera|ar|https://www.aljazeera.net/aljazeerarss/a7c186be-1baa-4bd4-9d80-a84db769f779/73d0e1b4-532f-45ef-b135-bfdff8b8cab9|Al Jazeera|
me|alaraby|ar|https://www.alaraby.co.uk/rss|Al-Araby Al-Jadeed|
me|shafaq|ar|https://shafaq.com/rss/ar|Shafaq|
me|enab|ar|https://www.enabbaladi.net/feed/|Enab Baladi|
me|sana|ar|https://sana.sy/feed/|SANA|syrische Staatsagentur
me|almanar|ar|https://www.almanar.com.lb/rss|Al-Manar|Hisbollah-Sender
me|shehab|ar|https://shehabnews.com/rss|Shehab|Hamas-nahe Agentur
me|irna|fa|https://www.irna.ir/rss|IRNA|iranische Staatsagentur
me|isna|fa|https://www.isna.ir/rss|ISNA|iranische Agentur
me|iranintl|fa|https://www.iranintl.com/fa/feed|Iran International|
me|farda|fa|https://www.radiofarda.com/api/|Radio Farda|US-finanziert
me|idf|en|https://t.me/s/idfofficial|Israelische Armee|israelische Armee
mo|mehr|fa|https://www.mehrnews.com/rss|Mehr|halbstaatliche iranische Agentur
mo|tasnim|fa|https://t.me/s/Tasnimnews|Tasnim|Agentur nahe den Revolutionsgarden
mo|fars|fa|https://t.me/s/farsna|Fars|Agentur nahe den Revolutionsgarden
mo|bbcfa|fa|https://feeds.bbci.co.uk/persian/rss.xml|BBC Persisch|
mo|dwfa|fa|https://rss.dw.com/xml/rss-per-all|Deutsche Welle|
mo|aawsat|ar|https://aawsat.com/feed|Asharq al-Awsat|saudisches Blatt
mo|shafaqen|en|https://shafaq.com/rss/en|Shafaq|
mo|aljazeeraen|en|https://www.aljazeera.com/xml/rss/all.xml|Al Jazeera|
mo|arabnews|en|https://www.arabnews.com/rss.xml|Arab News|saudisches Blatt
mo|toi|en|https://www.timesofisrael.com/feed/|Times of Israel|
mo|presstv|en|https://www.presstv.ir/rss.xml|Press TV|iranischer Staatssender
mo|usni|en|https://news.usni.org/feed|USNI News|
mo|twz|en|https://www.twz.com/feed|The War Zone|
mo|gcaptain|en|https://gcaptain.com/feed/|gCaptain|
cu|cubadebate|es|http://www.cubadebate.cu/feed/|Cubadebate|kubanisches Staatsmedium
cu|prensalatina|es|https://www.prensa-latina.cu/feed/|Prensa Latina|kubanische Staatsagentur
cu|14ymedio|es|https://www.14ymedio.com/rss/|14ymedio|
cu|ddc|es|https://diariodecuba.com/rss.xml|Diario de Cuba|
cu|cibercuba|es|https://www.cibercuba.com/rss.xml|CiberCuba|
cu|oncuba|es|https://oncubanews.com/feed/|OnCuba|
cu|periodico|es|https://www.periodicocubano.com/feed/|Periódico Cubano|
cu|marti|es|https://www.martinoticias.com/api/|Martí Noticias|US-finanziert
cu|trabajadores|es|https://www.trabajadores.cu/feed/|Trabajadores|kubanisches Staatsmedium
cu|eltoque|es|https://eltoque.com/feed|elTOQUE|
cu|cpm|es|https://cubanosporelmundo.com/feed/|Cubanos por el Mundo|
cu|cn360|es|https://www.cubanoticias360.com/feed/|Cuba Noticias 360|
cu|directorio|es|https://www.directoriocubano.info/feed/|Directorio Cubano|
cu|bbcmundo|es|https://feeds.bbci.co.uk/mundo/rss.xml|BBC Mundo|
cu|dwes|es|https://rss.dw.com/xml/rss-sp-all|Deutsche Welle|
cu|usni|en|https://news.usni.org/feed|USNI News|
cu|twz|en|https://www.twz.com/feed|The War Zone|
cu|aviationist|en|https://theaviationist.com/feed/|The Aviationist|
cu|havanatimes|en|https://havanatimes.org/feed/|Havana Times|
ht|nouvelliste|fr|https://www.lenouvelliste.com/rss|Le Nouvelliste|
ht|rezonodwes|fr|https://rezonodwes.com/?feed=rss2|Rezo Nòdwès|
ht|haitiantimes|en|https://haitiantimes.com/feed/|The Haitian Times|
ht|vantbef|fr|https://vantbefinfo.com/feed/|Vant Bèf Info|
ht|juno7|fr|https://www.juno7.ht/feed/|Juno7|`.split('\n').map(z => { const [k, id, l, u, n, p] = z.split('|'); return { k, id, l, u, n, p }; });
// Schlagzeilen aus Google News je Karte, in der Landessprache
export const GNEWS = [['ua', 'uk', 'UA', 'ракетний удар OR дрони OR фронт'], ['sd', 'ar', 'EG', 'السودان (الدعم السريع OR الجيش OR غارة OR مسيرة)'], ['ye', 'ar', 'EG', 'اليمن (الحوثي OR غارة OR جبهة OR تعز OR مأرب)'], ['me', 'ar', 'EG', '(غزة OR لبنان OR سوريا) (غارة OR قصف OR توغل)'], ['mm', 'my', 'MM', 'တိုက်ပွဲ OR လေကြောင်း OR စစ်တပ် OR စစ်ကောင်စီ'], ['cu', 'es', 'US', 'Cuba (Guantánamo OR militar OR ataque OR portaaviones OR bloqueo)'], ['ht', 'fr', 'FR', 'Haïti (gangs OR police OR attaque OR "Viv Ansanm" OR soldats)'],
  ['cu', 'es', 'MX', '"La Habana" (explosiones OR bombardeo OR ataque OR astillero OR heridos)'], ['cu', 'en', 'US', 'Cuba (strike OR military OR Guantanamo OR Navy OR blockade)'], ['mm', 'en', 'US', 'Myanmar (junta OR airstrike OR "Arakan Army" OR resistance OR troops)'], ['mm', 'en', 'US', '(site:eng.mizzima.com OR site:bnionline.net OR site:dmediag.com OR site:kachinnews.com OR site:frontiermyanmar.net OR site:narinjara.com) (junta OR military OR army OR attack OR villagers OR troops)'], ['mm', 'my', 'US', '(site:mizzimaburmese.com OR site:burmese.dmediag.com OR site:yktnews.com OR site:burmese.narinjara.com OR site:burmese.voanews.com)'], ['mo', 'ar', 'EG', '(إيران OR هرمز OR الكويت OR البحرين OR قطر OR الرياض) (صاروخ OR مسيّرة OR غارة OR هجوم)'], ['mo', 'ar', 'EG', 'العراق (غارة OR مسيّرة OR الحشد OR "السفارة الأميركية")'], ['mo', 'he', 'IL', 'איראן (תקיפה OR טילים OR כטב"מ OR גרעין)'], ['mo', 'en', 'US', 'Iran (strike OR missile OR drone OR IRGC OR nuclear OR killed)'], ['mo', 'en', 'US', '(Hormuz OR tanker OR "Gulf of Oman") (attack OR missile OR mine OR UKMTO OR IRGC)'], ['mo', 'en', 'US', '(Kuwait OR Bahrain OR Qatar OR UAE OR Riyadh OR Baghdad) (Iranian OR missile OR drone) (attack OR strike OR intercepted)'], ['ht', 'en', 'US', 'Haiti (gangs OR police OR "Gang Suppression Force" OR attack)'], ['sd', 'en', 'US', 'Sudan (RSF OR army OR drone OR Darfur OR Kordofan OR Gedaref)'], ['ye', 'en', 'US', 'Yemen (Houthi OR airstrike OR Taiz OR Marib OR Hodeidah)']];
// Kriegsbezug: Wortteile je Sprache. Mindestens eines muss vorkommen, keines aus NEIN.
export const JA = {
  uk: /атак|удар|обстріл|загин|поранен|дрон|бпла|шахед|ракет|наступ|фронт|штурм|вибух|\bппо\b|окуп|звільнен|деокуп|зіткнен|бойов|\bбо[їя]х?\b|прилі?т|збит|збил|підрив|евакуац|блекаут|знеструм|полон|генштаб|армі|військ/i,
  ru: /атак|удар|обстрел|погиб|ранен|дрон|бпла|беспилотник|ракет|наступл|фронт|штурм|взрыв|\bпво\b|освобо[жд]|\bбо[ияё][вх]?\b|сбит|сбил|всу\b|минобороны|эвакуац|воен|арми|войск|нпз|порт .*атак/i,
  ar: /قصف|غار[ةا]|هجوم|هجمات|قتل|قتيل|مقتل|شهيد|شهداء|استشهاد|جرح|اصاب|إصاب|اشتباك|معار[ك]|مسيّ?ر[ةا]|صاروخ|صواريخ|توغل|سيطر|انفجار|استهداف|نزوح|حصار|جبه[ةا]|مليشيا|ميليشيا|الجيش|هدنة|وقف إطلاق|عبوة|قوات|الحوثي|الدعم السريع|الاحتلال|كمين|اغتيال|طيران/,
  he: /תקיפ|תקף|תקפ|הותקפ|נהרג|נפצע|פצוע|הרוג|רקט|טיל|כטב|רחפן|צה"ל|צה״ל|חיסול|חוסל|פיגוע|אזעק|ירי\b|לוחמ|לוחם|מחבל|חמאס|חיזבאללה|חות'|פלוגה|גולני|הפסקת האש|חטיב/,
  fa: /حمله|حملات|موشک|پهپاد|کشته|شهید|شهادت|زخمی|انفجار|جنگ|ارتش|سپاه|بمباران|پدافند|تنگه|نظامی|آتش‌?بس|اسرائیل|صهیونیست|حوثی|انصارالله|حزب‌?الله|حماس/,
  my: /တိုက်ပွဲ|လေကြောင်း|လေယာဉ်|ထိုးစစ်|စစ်ကြောင်း|စစ်ဆင်ရေး|ကျဆုံး|သေဆုံ|သတ်ဖြတ်|ပစ်ခတ်|ပစ်သတ်|ပေါက်ကွဲ|ဖမ်းဆီး|စခန်း|စစ်သား|စစ်မှုထမ်း|အပစ်|ငြိမ်းချမ်းရေး|ထွက်ပြေး|စစ်အုပ်စု|စစ်ကော်မရှင်|အကြမ်းဖက်|တော်လှန်ရေး|တပ်ရင်း|တပ်စွဲ|စစ်သင်္ဘော|\bKNDF\b|\bKNU\b|\bNUG\b|\bCNF\b|\bSAC\b|ဗုံး|သေဆုံး|ဒဏ်ရာ|စစ်တပ်|စစ်ကောင်စီ|သိမ်း|တိုက်ခိုက်|လက်နက်ကြီး|မိုင်း|ဒရုန်း|တပ်ဖွဲ့|ရက္ခိုင့်တပ်တော်|\bAA\b|\bKIA\b|\bPDF\b|\bTNLA\b|\bMNDAA\b|\bKNLA\b|စစ်ဘေး|စစ်ရှောင်/,
  es: /\bmilitar|ataque|invasi[óo]n|portaaviones|buque|destructor|aviones?\b|\bdrone?s?\b|marines|guant[áa]namo|bloqueo|sancion|apag[óo]n|d[ée]ficit|\bMW\b|petrolero|tanquero|combustible|soldad|tropas|defensa|guerra|amenaza|pent[áa]gono|comando sur|misil|protesta|detenid|fuerzas armadas|\bFAR\b|Rubio|Trump|Hegseth/i,
  fr: /\bgangs?\b|bandits?|viv ansanm|\bpnh\b|\bpolic|attaque|assaut|tu[ée]e?s?\b|mort|bless|kidnapp|enl[èe]vement|drones?\b|\bgsf\b|\bfrg\b|force de r[ée]pression|d[ée]plac[ée]s|incendi|soldats?|militaires?|op[ée]ration|affrontement|\bballes?\b|massacre|arm[ée]s?\b|fusillade|insécurité|salvador/i,
  en: /attack|air ?strike|\bstrikes?\b|\bkill|\bdead\b|shell|clash|captur|seiz|\bdrone|missile|troops|soldier|militia|junta|\bgangs?\b|police|\bRSF\b|\barmy\b|offensive|ceasefire|displac|siege|bomb|ambush|wounded|injur|artiller|frontline|massacre|ballistic|terrorist|IDF|Hezbollah|Hamas|kidnap|airport/i };
export const NEIN = /نمایشگاه|معرض (?:الكتاب|فني|للصور)|новини компаній|магазин|кав'ярн|іграшк|приговор|засуд[иж]|штраф|مدرب|مسنة|ابن عمه|خلاف عائلي|fraude|tormenta|hurac[áa]n|actriz|cantante|influencer|loter[íi]a|футбол|хоке|чемпіонат|матч|серіал|гороскоп|рецепт|курс долара|футболист|чемпионат|гороскоп|الدوري|مباراة|منتخب|كأس|الزمالك|الأهلي|ميسي|رونالدو|سعر الدولار|كورونا|כדורגל|ליגת|מכבי|הפועל תל|אירוויזיון|תאונת דרכים|קורקינט|فوتبال|سپاهان|نویدکیا|باشگاه|لیگ برتر|پرسپولیس|استقلال|سینما|بورس|ဘောလုံး|béisbol|Serie Nacional|telenovela|hor[óo]scopo|receta|f[úu]tbol|football|championnat|match|musique|concert|recipe|box office|premier league|Bitcoin|онлайн$|главное к|дайджест|\bДТП\b|аварі[яїю]|авари[яию] на|תאונ[הת]|حادث سير|حوادث مرور|accidente de tr[áa]nsito|accident de la route/i;
// Länder für die Ortssuche je Karte
export const LAND = { ua: ['UA', 'RU'], sd: ['SD', 'ET'], ye: ['YE', 'SA'], mm: ['MM'], me: ['PS', 'LB', 'IL', 'SY', 'IR', 'IQ', 'JO'], mo: ['IR', 'IQ', 'KW', 'BH', 'QA', 'AE', 'OM', 'SA', 'JO', 'IL'], cu: ['CU'], ht: ['HT'] };
// Naher oder Mittlerer Osten? Die Medien der Region berichten über beides. Nennt die Schlagzeile Iran, Irak oder einen Golfstaat vor Gaza, dem Libanon oder Syrien, gehört sie zur Karte Mittlerer Osten.
const MOW = /איראנ|איראן|(?:كتائب|کتائب) (?:حزب.?الله|سيد)|حزب.?الله (?:ال)?عراق|טהר[אה]?ן|הורמו[זס]|עיראק|בגדאד|ארביל|כווית|בחריין|קטאר|דוחא|סעוד|ריאד|אמירויות|דובאי|אבו דאבי|עומאן|משמרות המהפכה|חמינאי|ח'אמנאי|פורדו|נתנז|איספהאן|סבא["״]א|(?<!\p{L})[وفبلك]?(?:ال)?(?:إيران|ايران|عراق|كويت|بحرين|قطر|سعودي|إمارات|امارات)\p{L}{0,4}(?!\p{L})|طهران|هرمز|بغداد|[أا]ربيل|كربلاء|الأنبار|الدوحة|المنامة|الرياض|الخرج|دبي(?!\p{L})|أبو ?ظبي|سلطنة عُ?مان|مسقط|الحرس الثوري|خامنئي|عراقجي|بزشكيان|قاليباف|الحشد الشعبي|الخليج|الأردن|فوردو|نطنز|أصفهان|ناقل(?:ة|ات) (?:ال)?نفط|ایران|تهران|تنگه|سپاه|خامنه|عراق|بغداد|اربیل|کویت|بحرین|عربستان|ریاض|امارات|دوحه|خلیج|عمان|نطنز|فردو|اصفهان|مشهد|شیراز|تبریز|کرمانشاه|پدافند|هسته‌?ای|نفتکش|\bIran|Tehran|Hormuz|\bIraq|Baghdad|Erbil|Kuwait|Bahrain|Manama|Qatar|Doha|Saudi|Riyadh|Emirat|\bUAE\b|Dubai|Abu Dhabi|\bOman\b|Jordan\b|IRGC|Khamenei|Persian Gulf|\bGulf\b|\btankers?\b|Fordo|Natanz|Isfahan|CENTCOM/iu;
const MEW = /עזה|לבנון|ביירות|חיזבאללה|חמאס|סורי|דמשק|שומרון|ג'נין|שכם|חברון|גדה|(?<!\p{L})[وفبلك]?(?:ال)?(?:غزة|غزّة|لبنان|سوريا|سورية|سوري)\p{L}{0,3}(?!\p{L})|بيروت|(?<!(?:كتائب|کتائب)\s)حزب الله(?!\s+(?:ال)?عراق)|حماس(?!\p{L})|دمشق|الضفة|القدس المحتلة|جنين|نابلس|رفح|خان ?يونس|درعا|القنيطرة|غزه|(?<!(?:كتائب|کتائب)\s)حزب.?الله(?!\s+عراق)|سوریه|بیروت|Gaza|Leban|Beirut|Hezbollah|Hamas|\bSyria|Damasc|West Bank|Rafah|Jenin/iu;
export const wohin = (k, t, v = '', l = '') => { if (k !== 'me' && k !== 'mo') return k; const a = MOW.exec(t), b = MEW.exec(t); if (a && b) return a.index <= b.index && !/(?<!\p{L})(?:وت|و|ت|ي)?(?:دين|دان|ندد|ستنكر)\p{L}{0,3}(?!\p{L})|(?<!\p{L})[أا]دان(?:ت)?(?!\p{L})|condemn|גינ(?:ה|ו|תה)|מגנה/iu.test(t) ? 'mo' : 'me'; if (a) return 'mo'; if (b) return 'me'; if (l === 'fa') return 'mo'; const c = MOW.exec(v), d = MEW.exec(v); return c && (!d || c.index < d.index) ? 'mo' : k === 'mo' && !d ? 'mo' : 'me'; };
// Gehört die Schlagzeile zu diesem Konflikt? Text oder Anriss muss ihn nennen, sonst zählt nur ein erkannter Ort.
export const THEMA = {
  ua: /укра[їи]н|\bзсу\b|\bвсу\b|росі[йя]|росси|\bрф\b|окупант|оккупант|крим|крым|донбас|донеч|луган|курськ|курск|б[єе]лгород|ки[єе]в|київ|генштаб|шахед|\bппо\b|\bпво\b|азов|запор[іо]|херсон|харк|харьк|одес|дніпр|днепр/i,
  sd: /سودان|الدعم السريع|دارفور|كردفان|خرطوم|الفاشر|البرهان|حميدتي|الأبيض|كسلا|القضارف|بورتسودان|الجيش|Sudan|RSF|Darfur|Kordofan|Khartoum|Fasher|SAF\b/i,
  ye: /يمن|حوثي|صنعاء|عدن|مأرب|تعز|حضرموت|الحديدة|شبوة|أبين|الضالع|لحج|صعدة|حجة|البيضاء|الانتقالي|القوات المسلحة|السعودي/i,
  mm: /စစ်ကောင်စီ|စစ်တပ်|စစ်အုပ်စု|စစ်ကော်မရှင်|စစ်ကြောင်း|စစ်သား|စစ်မှုထမ်း|တိုက်ပွဲ|ထိုးစစ်|ရခိုင်|ကချင်|ကရင်|ကယား|ချင်း|ရှမ်း|မွန်|စစ်ကိုင်း|မန္တလေး|မကွေး|ပဲခူး|တနင်္သာရီ|မြန်မာ|ငြိမ်းချမ်းရေး|တော်လှန်ရေး|\bKNDF\b|\bNUG\b|\bCNF\b|\bSAC\b|ရက္ခိုင်|အာရက္ခ|\bAA\b|\bKIA\b|\bPDF\b|\bTNLA\b|\bMNDAA\b|\bKNLA\b|\bKNU\b|စစ်ရှောင်|စစ်ဘေး|လေကြောင်း|Myanmar|junta|Rakhine|Arakan|Karen|Kachin|\bShan\b|\bChin\b|Kayah|Karenni|Sagaing|Mandalay|Magw[ae]y|Bago|Tanintharyi|resistance|regime|Tatmadaw|Min Aung Hlaing|Naypyi|Yangon|\bKNU\b|\bNUG\b/i,
  me: /ישראל|צה"ל|צה״ל|חמאס|חיזבאללה|איראן|עזה|לבנון|סוריה|חות'|שומרון|חברון|ג'נין|מחבל|טיל|כטב|غزة|غزّ|لبنان|سوري|إسرائيل|اسرائيل|الاحتلال|إيران|ايران|العراق|حزب الله|حماس|القدس|الضفة|الخليل|جنين|نابلس|رفح|هرمز|ایران|اسرائیل|صهیونیست|آمریکا|لبنان|غزه|سوریه|عراق|سپاه|پدافند|IDF|Israel|Gaza|Hezbollah|Hamas|Lebanon|Iran|Syria|terror/i,
  mo: MOW,
  cu: /\bcuba|cuban|habana|guant[áa]namo|d[íi]az-canel|\bUNE\b|r[ée]gimen|la isla/i,
  ht: /ha[ïi]ti|port-au-prince|\bPNH\b|viv ansanm|\bgangs?\b|artibonite|\bGSF\b|\bFRG\b|cit[ée] soleil|delmas|carrefour|croix-des-bouquets|p[ée]tion|kenscoff|salvador|bandits/i };
export const FREMD = { mo: /(?:אוקראינ|أوكراني|اوکراین|Ukrain|Cuba|Haiti|Myanmar|السودان(?!.{0,40}إيران)|Sudan(?!.{0,40}Iran)|كوبا|קובה)(?!.{0,80}(?:Iran|إيران|איראן))|cricket|football|soccer|\bWorld Cup\b|Formula|فوتبال|والیبال|کشتی|دلار|بورس|خودرو|یارانه|بارش|هواشناسی|كرة القدم/i, ua: /(?:^|[^а-яёіїєґ])куб(?:а|е|у|ы|и|і|ой|ою)(?![а-яёіїєґ])|нігер|нигери|судан|газ[аіи]\b|ізраїл|израил|іран|ем[её]н|єм[еі]н|хусит|гаїт|м'янм|мьянм|австрал|болів|болив|сирі[йяї]|сири[ийя]|ливан|ліван/i, sd: /أوكراني|غزة|لبنان|إيران|سوريا|اليمن|كوبا|\bCuba\b|^(?!.*(?:RSF|الدعم السريع|Rapid Support|الخرطوم|Khartoum|Burhan|البرهان)).*(?:South Sudan|جنوب السودان|Soudan du Sud)/, ye: /^(?!.*(?:حوث|يمن|صنعاء|تعز|عدن)).*(?:بيت لاهيا|خان ?يونس|دير البلح|النصيرات|جباليا|رفح|الضفة الغربية|جنين|نابلس|طولكرم|قطاع غزة|حزب الله|لبنان)|أوكراني|السودان|غزة(?!.*حوثي)|أفغانستان|كوبا/, mm: /ယူကရိန်း|ရုရှား|အီရန်|အစ္စရေး|ဂါဇာ|ကွန်ဂို|ဘရာဇီး|ကျူးဘား|ဗင်နီဇွဲလား|Thailand's|Bangladesh's/, me: /^(?!.*(?:איראן|ישראל|סורי|עזה|לבנון|חמאס|חיזבאללה|נתניהו|טהרן|צה["״]ל)).*(?:פוטין|פינלנד|זלנסקי|קייב|מוסקבה|קרמלין|סין |טייוואן)|^(?!.*(?:إيران|ايران|إسرائيل|اسرائيل|الاحتلال|سوري|غزة|لبنان|حماس|حزب الله|نتنياهو|طهران|العراق)).*(?:بوتين|فنلندا|زيلينسكي|كييف|موسكو|الكرملين|تايوان)|^(?!.*(?:ایران|اسرائیل|صهیونیست|لبنان|غزه|سوریه|عراق|سپاه|حماس|حزب.?الله|تهران|نتانیاهو)).*(?:پوتین|فنلاند|زلنسکی|کی.?یف|مسکو|کرملین|چین|تایوان|تراشه)|אוקראינ|רוסי[הת]|דרבי|مخدرات|أوكراني|السودان|باكستان|أفغانستان|اوکراین|ونزوئلا|كوبا|هافانا|קובה|הוואנה|کوبا|هاوانا|\bCuba\b/, cu: /netanyahu|ucrania|gaza|sud[áa]n|nigeria/i, ht: /\bcuba\b|havan[ae]|tchad|nig[ée]ria|mali\b|boko|gaza|ukrain|liban|r[ée]publique d[ée]mocratique|congo/i };

// Kanäle mit vielen Kurzmeldungen: nur Ergebnisse, keine laufenden Alarme
export const NURMIT = { luftwaffe: /збит|подавлен|знешкоджен|влучан/i, genstab: /втрат|зіткнен|уражен|удар по|знищен/i, rumod: /освобо|поражен|уничтож|сбит|удар/i, idf: /struck|strike|eliminat|kill|intercept|operat/i };
// Eigennamen, die Sprachmodelle gern verwechseln: steht der Name im Original, muss er so in der Übersetzung stehen. [Original, Prüfung, richtige Form, bekannte Verwechslung]
export const EIGEN = [[/مجتب[یىي]|מוג['׳]?תבא/, /Modschtaba|Mojtaba|Mudschtaba/i, 'Modschtaba', /(?<!\p{L})Mo(?:gh|g|j|h|sch|dsch|t)\p{L}{3,9}(?=\s+(?:Kh?|Ch)am)/gu], [/(?:ال)?(?:كويت|کویت)|כווית/, /Kuwait/i, 'Kuwait', /(?<!\p{L})(?:Katar|Quwait|Koweit|Kuweit)(?!\p{L})/gu], [/المنهاد/, /Minhad/i, 'al-Minhad', /(?<!\p{L})[Aa]l-?M[ua]nhad\p{L}*/gu], [/(?<!\p{L})[بفوك]?الخرج(?!\p{L})/u, /Chardsch|Kharj/i, 'al-Chardsch', /(?<!\p{L})[Aa]l-?(?:Khur?a?[iy]j|Khara?j|Churaidsch|Karj|Charj)(?!\p{L})/gu], [/الحشد الشعبي|حشد ?(?:ال)?شعب[یي]|אל-?חשד/, /Haschd|Volksmobil|\bPMF\b/i, 'Haschd-Milizen', /(?:„)?Volks(?:miliz(?:en)?|menge|bewegung|mobilisierung|aufgebots?|partei)(?:“)?|Menschenmenge|Volksansammlung(?:en)?/g], [/پزشکیان|بزشكيان|پزشكيان|פזשכיאן/, /Pe[sz]e(?:sch|sh)kian/i, 'Peseschkian', /(?<!\p{L})(?:B[aei]s?[sz]?(?:sh|sch)?[kq](?:i|y|sh|sch)?[iy]?[ae]n|P[aei][sz]?(?:sch|sh|z)?[kq][iy][ae]n|Ärzten?|Ärzte|Mediziner|Arzt)(?!\p{L})/gu], [/باقر[یي] ?[کك]ن[یي]|באקרי[ -]?קאני|באקרי[ -]?קני/, /Bagheri[ -]Kani/i, 'Bagheri Kani', /(?<!\p{L})Ba(?:kh?|gh?|q|ch)[eia]?ri(?:[ -]?K[aeo]?h?n[iy])?(?!\p{L})/gu], [/باقری|باقري|באקרי/, /Bagheri/i, 'Bagheri', /(?<!\p{L})Ba(?:k|kh|q|ch|gh)[eia]?ri(?!\p{L})/gu], [/کامران دانشجو|كامران دانشجو/, /Kamran Dane/i, 'Kamran Daneschdschu', /Kamran (?:der )?(?:Student\p{L}*|Studierende\p{L}*)/gu], [/(?<!\p{L})پاسدار(?!\p{L})/u, /Gardist|Revolutionsgard|Pasdaran/i, 'Revolutionsgardisten', /(?<!\p{L})(?:Wächtern?|Wachleuten?|Wachmänner[n]?|Sicherheitsleuten?)(?!\p{L})/gu], [/الكاظمي[ةن]|کاظمین|کاظمیه|كاظمين/, /Kadhimiya/i, 'Kadhimiya', /(?<!\p{L})(?:[aA]l-?)?[KQ][ah]{1,2}(?:z|s|dh|d)[ie]m(?:iya|ia|iyya|iyah|in|ein|ayn|en|i)(?!\p{L})/gu], [/שאזאנד|שזאנד|שהאנד|شازند/, /S(?:ch|h)a[sz]and/i, 'Schasand', /„?Shah(?:and|zand|sand)“?/gu], [/آرش|أرش|آراش|ארש/, /Ara(?:sch|sh)/i, 'Arasch-2', /(?<!\p{L})(?:Arsch|Arsh|Arch|Arche|Aresh|Arascha?)[- ]?2(?!\d)/gu], [/כלמה|كلمة (?:ل|ال)|(?<!\p{L})كلمة(?!\p{L})/u, /Rede|Ansprache|Wort|spricht|sprach|sagt|Erklärung/i, 'Rede', /(?<!\p{L})Kalameh?(?!\p{L})/gu], [/خالص (?:ال)?(?:عزاء|تعاز)/, /^(?!.*Khalis)/, 'sein', /in Khalis sein/gu], [/سرباز/, /Soldat|Militär/i, 'Soldaten', /(?<!\p{L})Sarbaz(?!\p{L})/gu], [/عراقجي|عراقچی|עראקצ'י|עראגצ'י/, /Ara(?:gh?|q)(?:tsch|ch)i/i, 'Araghtschi', /(?<!\p{L})(?:[aA]l-?)?[AIE]i?ra(?:q|k|gh?)(?:[dt]?s?ch|d?j|d?sch|z|sh)?[iy](?!\p{L})|(?<!\p{L})(?:[aA]l-?)I?raq(?:j|ch|dsch|sch)i(?!\p{L})/gu], [/حرس الثورة/, /Revolutionsgard|IRGC|Pasdaran/i, 'Revolutionsgarden', /(?<!\p{L})(?:Islamische[rn]? )?Revolutions(?:schutz|wache|wachen|wächter)(?!\p{L})/gu], [/سپاه|فرمانده سپاه/, /Revolutionsgard|IRGC|Pasdaran|Korps|Truppe|Armee|Streitkr|Garde|Militär/i, 'Revolutionsgarden', /(?<!\p{L})Sepah(?!\p{L})/gu], [/סבא["״]א/, /IAEA|IAEO|Atomenergie/i, 'IAEA', /(?<!\p{L})S(?:A|ab)?B?A(?!\p{L})/gu], [/פורדו|فوردو|سایت.{0,12}فردو/, /Fordo/i, 'Fordo', /(?<!\p{L})(?:Pardo|Fardo|Ferdo|Furdo|Fordu|Vordo)\p{L}{0,2}(?!\p{L})/gu], [/(?<!\p{L})[بلو]?تعز(?!\p{L})/u, /Tai[sz]|Ta['’ʿ]iz/i, 'Tais', /(?<![\p{L}-])(?:B[ae][iy]t )?(?:Izz|Azz|Eiz|Aiz|Iez|Tazz|Taz|Baez|Baiz|Beiz|Batez|Bataiz|Betaiz|Btaiz|Ta[iy]zz?)(?![\p{L}])/gu], [/حو\s+ثي/, /Huthi/i, 'Huthi', /H[ou]*u[- ]?th?i(?:en|ens|ans?|s)?\b/gi], [/မင်းတပ်/, /Mindat/i, 'Mindat', /Maiduguri|Mintap\w*/g], [/القلابات/, /[GQK]all?abat/i, 'Gallabat', /(?<=über )die (?:Kerne|Umstürze)(?![\p{L}])|(?<![\p{L}-])(?:[Aa]l-)?(?:Qal[’'‘`´ʿ]?(?:at|abat|bata?|ibat)|Q[ua]l[aei]?b[ae]?ta?|Kal[aei]bat|Khalabat|Qalabad)(?![\p{L}])/gu], [/الكرمك/, /Kurm[ou][kg]/i, 'Kurmuk', null], [/الجنينة/, /G[ei]neina|Dschunaina|Junaina/i, 'El-Geneina', null], [/\bFRG\b/, /FRG/, 'FRG', /Bundeswehr|Bundesrepublik(?: Deutschland)?/g], [/איזנקוט|آيزنكوت|أيزنكوت|آیزنکوت/, /eisenkot/i, 'Eisenkot', /Eisen[hk]o\w+/g], [/נתניהו|نتنياهو|نتانیاهو|Нетан[ьі]я[гх]у/, /netan[jy]a[hc]?u/i, 'Netanjahu', /Netan[jy]\w*/g], [/نعيم قاسم|נעים קאסם/, /na[iy]i?m\s+[kq]ass?[ei]m/i, 'Naim Kassem', /N[ae][iy]i?m \w+/g], [/حميدتي/, /hem[ei]d?t?[ti]/i, 'Hemeti', null], [/البرهان/, /burhan/i, 'Burhan', null], [/أحمد الشرع|الشرع(?=\s)/, /schar[a’]?a|shar[a’]?a/i, 'al-Scharaa', null], [/خامنئي|خامنه‌?ای|חמינאי/, /[ck]ham[ei]n[ei]i|chamenei/i, 'Chamenei', null], [/عبد ?الملك الحوثي/, /hu?o?[uw]?thi/i, 'al-Huthi', null], [/Зеленськ|Зеленск/, /selens[kb]|zelens|ukrainische[rnm]? Präsident/i, 'Selenskyj', /(?<!\p{L})(?:Sel[äe]n\w*sk\w*|Selesz\w+|Selänne|Selänski|Selen[sz]\w*|Zelen\w*sk\w*)(?!\p{L})/gu], [/Сирськ|Сырск/, /syrs[ck]/i, 'Syrskyj', null], [/မင်းအောင်လှိုင်/, /min aung hlaing/i, 'Min Aung Hlaing', null], [/\bMaduro\b/, /maduro/i, 'Maduro', null], [/הלוי/, /halev[iy]/i, 'Halevi', null], [/כ"ץ|כ״ץ|كاتس/, /katz/i, 'Katz', null], [/דניאל הגרי/, /hagari/i, 'Daniel Hagari', /Daniel (?:Al-)?\p{Lu}[\p{L}-]+/gu], [/רמטכ["״]?ל/, /stabschef/i, '', null], [/رئيس (?:هيئة )?(?:ال)?[أا]ركان/, /stabschef|generalstab/i, '', null], [/الصحة العالمية/, /weltgesundheitsorganisation|\bWHO\b/i, 'Weltgesundheitsorganisation', /["„“]?(?:Global Health|Globale Gesundheit|Weltgesundheit|World Health)(?!\p{L})["„“]?/gu], [/Новоросс?[іи]йс/, /noworossijsk/i, 'Noworossijsk', /No[vw]oross?i\p{L}*/gu], [/Гуляйп/, /huljajpole/i, 'Huljajpole', /[GH]ul[ajy][ijy]?\p{L}*/gu], [/လွိုင်\u200b?ကော်/, /loikaw/i, 'Loikaw', /L[oa]i[- ]K\p{L}+/gu]];
// Namen von Medien aus Google News: einheitliche Schreibweise, mit Lager
export const MEDIEN = { 'РБК-Украина': ['RBC-Ukraine', 0], 'سانا': ['SANA', 'syrische Staatsagentur'], 'الوكالة العربية السورية للأنباء': ['SANA', 'syrische Staatsagentur'], 'يمن مونيتور': ['Yemen Monitor', 0], 'سودان تربيون': ['Sudan Tribune', 0], 'РБК-Україна': ['RBC-Ukraine', 0], '24 Канал': ['24 Kanal', 0], 'الشرق': ['Asharq', 0], 'العربية': ['Al Arabiya', 0], 'سكاي نيوز عربية': ['Sky News Arabia', 0], 'الجزيرة نت': ['Al Jazeera', 0], 'DW.com': ['Deutsche Welle', 0], 'Al Akhbar': ['Al-Akhbar', 'Hisbollah-nahes Blatt'], 'TRT عربي': ['TRT', 'türkischer Staatssender'], 'عرب 48': ['Arab 48', 0], 'الجزيرة': ['Al Jazeera', 0], 'بي بي سي عربي': ['BBC', 0], 'فرانس 24': ['France 24', 0], 'القدس العربي': ['Al-Quds Al-Arabi', 0], 'صحيفة الشرق الأوسط': ['Asharq Al-Awsat', 0], 'الشرق الأوسط': ['Asharq Al-Awsat', 0], 'RT Arabic': ['RT', 'russischer Staatssender'], 'Sputnik Arabic': ['Sputnik', 'russisches Staatsmedium'], 'Anadolu Ajansı': ['Anadolu', 'türkische Staatsagentur'], 'teleSUR': ['teleSUR', 'venezolanischer Staatssender'], 'Українська правда': ['Ukrajinska Prawda', 0], 'Укрінформ': ['Ukrinform', 'ukrainische Staatsagentur'], 'Суспільне Новини': ['Suspilne', 0], 'Радіо Свобода': ['Radio Swoboda', 'US-finanziert'], 'Granma': ['Granma', 'kubanisches Staatsmedium'], 'Cubadebate': ['Cubadebate', 'kubanisches Staatsmedium'], 'المسيرة نت': ['Al-Masirah', 'Huthi-Sender'], 'سبأ نت': ['Saba', 'jemenitische Regierungsagentur'] }, RAUS = /howl\.link|youtube|facebook|instagram|tiktok|msn\.com|linkedin|New Age BD|newagebd|Manila Standard|asahi\.com|Pratidin|Borderlens|China Labour Bulletin|qoo10|BeritaJejaring|Christian Pure|Tamil Guardian|Britannica|globalpost/i;
// Medien, deren Meldungen bei Google News auch ohne zweite Quelle gelten. Andere brauchen eine zweite Quelle, weil Google dort öfter alte Artikel mit neuem Datum liefert.
export const VERTRAUT = /al ?jazeera|anadolu|reuters|ap news|associated press|\bAFP\b|\bBBC\b|\bCNN\b|france ?24|deutsche welle|\bDW\b|\bRFI\b|mc-doualiya|sky news|al arabiya|asharq|the national\b|arab ?news\b|guardian|new york times|washington post|wall street journal|bloomberg|euronews|\bTRT\b|\bNPR\b|\bPBS\b|cbs news|nbc news|abc news|^ABC$|fox news|usa today|politico|axios|financial times|globe and mail|defense post|usni|the hill|los angeles times|el pa[íi]s|\bEFE\b|infobae|univision|telemundo|semana|clar[íi]n|la naci[óo]n|ntn24|exc[ée]lsior|el financiero|la jornada|el universal|milenio|el informador|sin embargo|diario las am[ée]ricas|nuevo herald|miami herald|diario de cuba|ciber ?cuba|cuba ?net|14ymedio|oncuba|mart[íi] noticias|peri[óo]dico cubano|prensa latina|cubadebate|granma|telesur|20 minutos|onda cero|el peri[óo]dico|el mundo|la vanguardia|europa press|libertad digital|notim[ée]rica|noticias caracol|el tiempo|el espectador|la tercera|el comercio|\bRPP\b|sudan tribune|dabanga|ayin|addis standard|reporter ethiopia|borkena|fana|mada ?masr|ahram|almasryalyoum|shorouknews|youm7|masrawy|akhbarelyom|elwatannews|elbalad\.news|albawabh|middle east eye|new arab|alaraby|al-quds|arabi21|independentarabia|al-ain|al-akhbar|annahar|l'orient|lebanon|petra\.gov|royanews|alghad|alrai|alkhaleej|albayan|emarat|okaz|ajel\.sa|alwatan\.com\.sa|spa\.gov|\bsana\b|wafa|qudsn|palinfo|felesteen|shehab|arab ?48|shafaq|rudaw|tasnim|irna|mehr|fars|presstv|times of israel|haaretz|ynet|jpost|jerusalem post|walla|maariv|yemen monitor|south24|aden|belqees|yemenfuture|yemenshabab|almasdar|sabanew|\bsaba\b|khabar|clash ?report|irrawaddy|mizzima|\bDVB\b|myanmar now|frontier myanmar|\bBNI\b|burma news|radio free asia|\bRFA\b|\bVOA\b|voice of america|the diplomat|nikkei|bangkok post|vant b[èe]f|haiti ?libre|icihaiti|le nouvelliste|haitian times|juno7|rezo n[òo]dw[èe]s|le national|gazette ha[ïi]ti|tv5 ?monde|le monde|lib[ée]ration|figaro|boursorama|diario libre|list[íi]n|agence ivoirienne|koaci|apanews|africanews|ukrinform|unian|rbc|рбк|suspilne|суспільне|pravda|правда|hromadske|kyiv independent|kyiv post|\bliga\b|zn\.ua|espreso|\btsn\b|\bNV\b|24 kanal|radio ?swoboda|svoboda|slovoidilo|fakty|meduza|mediazona|moscow times|\btass\b|interfax|kommersant|novaya|tagesschau|spiegel|\bzdf\b|tagesspiegel|\bFAZ\b|standard/i;
