// Eine Schreibweise je Ort in allen deutschen Texten. Links stehen Formen, die Übersetzer und Quellen verwenden, rechts die Form der Karte.
// Nur eindeutige Formen: Was auch ein anderes Wort sein kann, steht hier nicht.
const L = `Kyjiw=Kiew|Kyiv|Kiev|Kyiw
Charkiw=Kharkiv|Charkow|Kharkov|Charkiv
Isjum=Issum|Izium|Izyum|Isium|Isyum|Izjum|Izum|Isum
Odessa=Odesa
Lwiw=Lviv|Lemberg|Lwow
Dnipro=Dnjepropetrowsk|Dnepr
Saporischschja=Saporoschje|Zaporizhzhia|Zaporizhia|Saporischja|Saporischija|Saporoschschje|Zaporischja
Cherson=Kherson
Mykolajiw=Mykolaiv|Nikolajew|Mykolajew|Mykolaiw|Nikolaev
Tschernihiw=Chernihiv|Tschernigow|Tschernihiv
Tschernobyl=Chernobyl
Krywyj Rih=Kryvyi Rih|Krywyi Rih|Krivoy Rog|Kriwoi Rog|Kryvyj Rih
Slowjansk=Sloviansk|Slawjansk|Slowiansk
Pokrowsk=Pokrovsk
Kramatorsk=Kramatorks
Kostjantyniwka=Kostiantynivka|Konstantinowka|Kostjantyniwska
Myrnohrad=Mirnograd|Myrnograd
Huljajpole=Hulyaipole|Huliaipole|Guljaipole|Gulyaipole|Huljaipole
Kupjansk=Kupiansk|Kupyansk
Lyman=Liman(?= in der DNR)
Schytomyr=Zhytomyr|Schitomir
Winnyzja=Vinnytsia|Winniza|Vinnytsya|Winnizja
Poltawa=Poltava
Krementschuk=Kremenchuk
Belgorod=Bjelgorod
Woronesch=Voronezh
Brjansk=Bryansk
Rostow am Don=Rostov-on-Don|Rostow-am-Don|Rostow-on-Don
Sewastopol=Sevastopol
Mokka=(?:[Aa]l[- ])?M[ao]kha[zs]?|(?:[Aa]l[- ])?Muk?cha|(?:[Aa]l[- ])?Mokka|Mokha|Al-Mokha|al-Mokha|Mocha
Tais=Taiz|Taizz|Ta['’ʿ]iz+|Taïz|Ta['’]?ez
Sanaa=San['’ʿʽ]a+|San['’]?a['’ʿʽ]a?
Marib=Ma['’ʿ]rib|Maarib|Mareb
Hodeidah=Hodeida|Hudaydah|Hudaida|Al-Hudaydah|al-Hudaida|Hodaida|Hudeida|Hodeïda
Lahidsch=Lahij|Lahj|Lahej|Lahdsch
Hadramaut=Hadhramaut|Hadramawt|Hadramout|Hadhramout|Hadramauth
Schabwa=Shabwah|Shabwa|Schabwah
Saada=Sa['’ʿ]dah?|Saadah|Sada['’]a
Haddscha=Hajjah
Dschasan=Jazan|Jizan|Jisan|Dschisan
Dschidda=Jeddah|Jidda|Dscheddah
Nadschran=Najran
Lgow=Ljgow(?:skij)?|Lgowskij|L[’'ʹ]?govskiy|L[’'ʹ]gov|Lgov
Riad=Riyadh|Riyad|Rijad
Khartum=Khartoum|Chartum
al-Faschir=(?:[AE]l[- ])?(?:Fasher|Fashir|Fascher|Faschir)
el-Obeid=(?:[AE]l[- ])?(?:Obeid|Obaid|Ubayyid|Ubaid)
Gedaref=(?:[AE]l[- ])?(?:Gadarif|Gedaref|Qadarif|Gadaref|Kedarif)
Omdurman=Umm Durman
Gezira=(?:Al-)?Jazirah(?= Sta)|Dschasira(?=-Staat)
Chan Yunis=Khan Y[ou]+nis|Khan Y[ou]+nes|Chan Junis|Khan Junis|Chan Younis|Khan Yūnis
ar-Rahida=(?:[Aa][lr][- ])?Rah[ie]?dah?
al-Hauban=(?:[Aa]l[- ])?(?:Houban|Hoban|Huban|Hawban)
Warsan=Warzan|Worzan|Warazan
Karisch=Karsch|Kirsh|Karish|Karsh
Haifan=Hayfan|Heifan
Gallabat=(?:[Aa]l[- ])?(?:Qalabat|Galabat|Kallabat|Kalabat|Qallabat|Qal’abat)
Tubas=Tubās|Toubas
Beit Lahia=Bayt Lahi?ya|Beit Lahi[yj]ah?|Bait Lahi[yj]?a|Beit Lahja
Dschabalia=Jabal[yi]+ah?|Jabaliya|Dschabalija|Dschabalya|Jabalia
Nuseirat=Nus[ae]+irat|Nusayrat|Al-Nuseirat|al-Nusairat
Deir al-Balah=Dayr al[- ]Balah|Deir [ea]l[- ]Balah?|Dair al-Balah
Dahije=Dahi[yj]?eh|Dahi[yj]eh|Dahiya|Dahi[yj]a
Nabatäa=Nabat[iy]+[ey]*h?|Nabatija|An-Nabatija|Nabatia
Tyros=Tyre(?=[ ,.])
Dschenin=Jenin|Dschanin
Tulkarm=Tulkarem|Tul Karem
Kuneitra=Quneitra|Qunaitra|Quneitera|Qunaytirah|Kunaitra
Daraa=Dera['’ʿ]?a|Dar['’ʿ]a+|Deraa
Suweida=Suwayda|Sweida|Suwaida|as-Suwaida
Aleppo=Halab
Rangun=Yangon
Naypyidaw=Nay Pyi Taw|Naypyitaw|Naypyidaw
Sittwe=Sittway
Rakhine=Rakhaing|Arakan-Staat
Havanna=La Habana|Havana(?! Times)
Guantánamo=Guantanamo
Port-au-Prince=Port au Prince`.split('\n').map(z => { const i = z.indexOf('='), n = z.slice(0, i), f = z.slice(i + 1); return [n, new RegExp('(?<![\\p{L}\\p{N}’\'-])(?:' + f + ')(?=(?:s|er|ern|ers)?(?![\\p{L}\\p{N}]))', 'gu')]; });
export const namen = s => { if (!s) return s; for (const [n, r] of L) s = s.replace(r, n); return s.replace(/Kyjiwer(?=\p{L})/gu, 'Kyjiwer ').replace(/(?<!\p{L})(Tais|Tyros)s(?!\p{L})/gu, '$1’').replace(/(?<!\p{L})Umani(?!\p{L})/gu, 'Uman').replace(/(?<!\p{L})(?:(in|aus|von|mit|bei|nach|zu|gegen|für) )?C[ôo]te d[’'‘]Ivoire(?=(\s+\p{Ll})?)/gu, (_, v, w) => v ? v + ({ nach: ' die', gegen: ' die', für: ' die' }[v] ? (v === 'nach' ? '' : ' die') : ' der') + ' Elfenbeinküste' : (w ? 'Die ' : '') + 'Elfenbeinküste').replace(/(?<=\p{L} )Die Elfenbeinküste/gu, 'die Elfenbeinküste').replace(/(?<!\p{L})nach Elfenbeinküste/gu, 'in die Elfenbeinküste').replace(/(Streitkräfte|Armee|Regierung|Präsidenten?|Soldaten|Truppen) von der Elfenbeinküste/gu, '$1 der Elfenbeinküste').replace(/^(\p{Lu}[\p{L} -]{2,24}) \| (?=\p{L})/u, '$1: ').replace(/(?<=[Zz]ahl der )(Tote|Verletzte|Vermisste|Verwundete|Vertriebene)(?!\p{L})/gu, '$1n').replace(/(?<!\p{L})[Ii]srael(?:s|f|l)?i?[sf]?isch(?=(?:e[rnms]?)?(?!\p{L}))/gu, m => m[0] === 'I' ? 'Israelisch' : 'israelisch').replace(/(?<!^)(?<![.:!?–„“|] ?)(?<!\p{L})Israelisch(?=e[rnms]?(?!\p{L}))/gu, 'israelisch'); };
export const NAMEN = L;
