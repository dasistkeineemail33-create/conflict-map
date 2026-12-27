import fs from 'node:fs'; const W = ms => new Promise(r => setTimeout(r, ms)), UA = { 'User-Agent': 'Conflict-Map/3.0 (privat, nicht kommerziell)' };
const Q = `wolgograd|ru|RU|Волгоградский НПЗ
wolgograd|en|US|Volgograd refinery
taneco|ru|RU|Нижнекамск НПЗ ТАНЕКО
taneco|en|US|Nizhnekamsk TANECO refinery
salawat|ru|RU|Салават НПЗ Газпром нефтехим
ilski|ru|RU|Ильский НПЗ
ilski|en|US|Ilsky refinery
ustluga|ru|RU|порт Усть-Луга отгрузка
ustluga|en|US|Ust-Luga port loadings
primorsk|en|US|Primorsk port oil loadings Baltic
primorsk|ru|RU|порт Приморск нефть отгрузка
noworossijsk|en|US|Novorossiysk Sheskharis oil loadings
noworossijsk|ru|RU|Новороссийск Шесхарис отгрузка нефть
rostowbruecke|ru|RU|Ростов железнодорожный мост через Дон дрон
rosdolne|uk|UA|залізничний міст Північно-Кримський канал Роздольне
polohy|uk|UA|міст Пологи удар
nordbruecke|uk|UA|Північний міст Київ рух
merowe|ar|EG|سد مروي كهرباء
merowe|en|US|Merowe dam power Sudan
nyala|ar|EG|مطار نيالا
nyala|en|US|Nyala airport
hodeidah|ar|EG|ميناء الحديدة
hodeidah|en|US|Hodeidah port ships unloading
rasisa|ar|EG|ميناء رأس عيسى
charg|en|US|Kharg Island oil exports
charg|fa|IR|جزیره خارک صادرات نفت
bandarabbas|en|US|Bandar Abbas Shahid Rajaee port
bandarabbas|fa|IR|بندر شهید رجایی
buschehr|en|US|Bushehr nuclear power plant
buschehr|fa|IR|نیروگاه اتمی بوشهر
bhamo|en|US|Bhamo airport
bhamo|my|MM|ဗန်းမော် လေဆိပ်
guiteras|es|US|termoeléctrica Guiteras SEN
cienfuegos|es|US|termoeléctrica Cienfuegos Céspedes
nicolopez|es|US|refinería Ñico López
havanna|es|US|aeropuerto José Martí La Habana vuelos combustible`.split('\n').map(z => z.split('|')); const ent = s => String(s || '').replace(/<!\[CDATA\[|\]\]>/g, '').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&');
const A = []; for (const [k, l, g, q] of Q) { try { const r = await fetch(`https://news.google.com/rss/search?q=${encodeURIComponent(q + ' when:45d')}&hl=${l}&gl=${g}&ceid=${g}:${l}`, { headers: UA }), t = await r.text(), I = t.split('<item>').slice(1).map(b => ({ z: Date.parse((/<pubDate>(.*?)</.exec(b) || [])[1]), t: ent((/<title>([\s\S]*?)<\/title>/.exec(b) || [])[1]), u: ent((/<link>(.*?)</.exec(b) || [])[1]) })).sort((a, b) => b.z - a.z); console.log('#', k, l, r.status, I.length); for (const i of I.slice(0, 9)) { A.push([k, l, new Date(i.z).toISOString().slice(0, 10), i.t, i.u]); console.log(new Date(i.z).toISOString().slice(5, 10), i.t.slice(0, 170)); } } catch (e) { console.log('!!', k, e.message); } await W(1300); } fs.writeFileSync('anl-aus.json', JSON.stringify(A));
