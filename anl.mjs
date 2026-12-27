import fs from 'node:fs'; const W = ms => new Promise(r => setTimeout(r, ms)), UA = { 'User-Agent': 'Conflict-Map/3.0 (privat, nicht kommerziell)' };
const Q = `charg|en|US|Kharg Island oil terminal
charg|de|DE|Insel Charg Öl
charg|ar|EG|جزيرة خرج النفط
buschehr|en|US|Bushehr reactor Rosatom
buschehr|ru|RU|АЭС Бушер
nicolopez|es|US|refinería de La Habana Ñico López petróleo
merowe|ar|EG|سد مروي مسيرات محولات
bhamo|en|US|Bhamo Arakan KIA airport junta
primorsk|en|US|Russia crude exports western ports Primorsk Novorossiysk December
noworossijsk|en|US|Novorossiysk oil terminal
noworossijsk|ru|RU|Новороссийск нефтетерминал
polohy|uk|UA|Пологи міст ЗСУ
rosdolne|ru|RU|железнодорожный мост Крым Джанкой Северо-Крымский канал
switlodol|uk|UA|залізничний міст Світлодолинське
taneco|ru|RU|ТАНЕКО возобновил
salawat|ru|RU|Газпром нефтехим Салават бензин биржа
nordbruecke|uk|UA|Північний міст Київ відновили`.split('\n').map(z => z.split('|')); const ent = s => String(s || '').replace(/<!\[CDATA\[|\]\]>/g, '').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&');
const A = []; for (const [k, l, g, q] of Q) { try { const r = await fetch(`https://news.google.com/rss/search?q=${encodeURIComponent(q + ' when:60d')}&hl=${l}&gl=${g}&ceid=${g}:${l}`, { headers: UA }), t = await r.text(), I = t.split('<item>').slice(1).map(b => ({ z: Date.parse((/<pubDate>(.*?)</.exec(b) || [])[1]), t: ent((/<title>([\s\S]*?)<\/title>/.exec(b) || [])[1]), u: ent((/<link>(.*?)</.exec(b) || [])[1]) })).sort((a, b) => b.z - a.z); console.log('#', k, l, r.status, I.length); for (const i of I.slice(0, 8)) { A.push([k, l, new Date(i.z).toISOString().slice(0, 10), i.t, i.u]); console.log(new Date(i.z).toISOString().slice(5, 10), i.t.slice(0, 170)); } } catch (e) { console.log('!!', k, e.message); } await W(2600); } fs.writeFileSync('anl-aus.json', JSON.stringify(A));
