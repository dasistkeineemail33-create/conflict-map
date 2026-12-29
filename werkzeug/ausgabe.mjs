// Texte der Morgenausgabe. Eigene Datei, damit Aufnahme (ton.mjs) und Folge (folge.mjs) genau dieselben Zeilen verwenden.
const datum = (S, d) => S.kopf('ua', d, true).t.split('. ').slice(1).join('. ');
export const vorspann = (S, d) => S.zl(`Die Lage am Morgen. ${datum(S, d)}`), abspann = S => S.zl('Das war die Lage am Morgen. Die Stimme ist künstlich erzeugt. Alle Quellen stehen in der Beschreibung der Folge.');
