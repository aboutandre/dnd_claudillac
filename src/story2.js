/* ===== Gegner ===== */
const SPY = i => ({ n: 'Spion ' + i, hp: 27, ac: 12, dex: 2, con: 1, tx: .4, flee: .5, at: [{ n: 'Kurzschwert', b: 4, d: '1d6+2', t: 'Stich', x: 2 }] });
const HOUND = i => ({ n: 'Uhrwerkhund ' + i, hp: 33, ac: 15, dex: 2, con: 2, tx: .5, at: [{ n: 'Biss', b: 5, d: '2d6+3', t: 'Stich' }] });
const TOUGH = i => ({ n: 'Schläger ' + i, hp: 32, ac: 12, dex: 1, con: 2, tx: .4, flee: .3, at: [{ n: 'Keule', b: 4, d: '1d6+2', t: 'Wucht', x: 2 }] });

add({
  /* ================= NACHT: DIEBSTAHL ================= */
  n3: {
    t: 'Ticken im Flur', time: 'Tag 16, Nacht · Gekenterter Aal', day: 16,
    enter: s => { s.hp = Math.max(s.hp, s.hp); },
    text: `Mutter Ossa hat euch Aaleintopf hingestellt, ohne ein Wort, aber mit einer extra Scheibe Brot für Asche. Nachtwachen werden eingeteilt: Brannoc zuerst, dann Saria mit Asche, dann du, in Trance am Fenster zum Fluss.

Draußen schlägt die Uhr. Nicht dreizehn Mal, nur einmal, lang und tief, und der Ton hängt lange in der Luft.

Gegen die dritte Stunde nach Mitternacht hörst du etwas. Nicht im Zimmer. Im Flur. Ein leises, gleichmäßiges Ticken, wie eine Taschenuhr. Und darunter, kaum hörbar, Schritte in weichen Stiefeln.

Corvins Zimmer liegt am Ende des Flurs. Corvin trägt den Herzstein.`,
    opts: [{ l: 'Lauschen und dich aus der Trance lösen', roll: { k: 'Wahrnehmung', dc: 15, adv: s => !!(s.f.weiss_stein || s.f.turm_gesehen), ok: 'n3_wach', fail: 'n3_spaet' } }]
  },
  n3_wach: {
    t: 'Schatten gegen Schatten', time: 'Tag 16, ~03:00 · Gekenterter Aal',
    text: `Du bist wach, bevor die Schritte Corvins Tür erreichen. Mit einem Pfiff weckst du Brannoc. Asche hebt den Kopf, Bolzen knurrt.

Du reißt die Tür auf. Im Flur stehen drei Gestalten in dunklen Mänteln, eine hält einen Dietrich an Corvins Schloss. Neben ihnen zwei Hunde aus Messing, ihre Glasaugen glühen grün. Das Ticken wird zu einem Rasseln.

Sie haben nicht mit dir gerechnet.`,
    combat: {
      surprise: true, foeInit: 2,
      foes: s => [SPY(1), SPY(2), SPY(3), HOUND(1), HOUND(2)].concat(s.n.gewarnt >= 3 ? [HOUND(3)] : []),
      win: 'e1_sieg', lose: 'e1_lose',
      after: s => { s.xp += 217; }
    }
  },
  n3_spaet: {
    t: 'Ein Schrei', time: 'Tag 16, ~03:00 · Gekenterter Aal',
    enter: s => on(s, 'n3_spaet'),
    text: `Die Trance hält dich einen Atemzug zu lang. Dann schreit Corvin.

Du stürzt in den Flur. Corvins Tür steht offen, ein Mann im dunklen Mantel springt gerade mit etwas Rotglühendem in der Hand zum Fenster. Zwei weitere Gestalten stellen sich dir in den Weg, dazu zwei Hunde aus Messing mit grün glühenden Augen.

„Der Stein!“, ruft Corvin und hält sich den blutenden Arm.`,
    combat: {
      foeInit: 2,
      foes: s => [SPY(1), SPY(2), HOUND(1), HOUND(2)].concat(s.n.gewarnt >= 3 ? [HOUND(3)] : []),
      win: 'e1_jagd', lose: 'e1_lose',
      after: s => { s.xp += 217; }
    }
  },
  e1_jagd: {
    t: 'Über die Dächer', time: 'Tag 16, ~03:10 · Dächer des Kaiviertels',
    text: `Der letzte Messinghund kippt scheppernd um. Durch das offene Fenster siehst du den Dieb über die nassen Dächer laufen, den glühenden Stein in der Faust.

Du springst hinterher. Dachziegel rutschen unter deinen Füßen weg, unter dir gähnt die Gasse.`,
    opts: [{ l: 'Ihm über die Dächer nachsetzen', roll: { k: 'Akrobatik', dc: 14, ok: 'e1_stein_ok', fail: 'e1_stein_weg' } }]
  },
  e1_stein_ok: {
    t: 'Eingeholt', time: 'Tag 16, ~03:15 · Dächer des Kaiviertels',
    text: `Du läufst über den First, springst über eine Gasse, landest weich wie eine Katze. Am nächsten Schornstein holst du ihn ein. Ein Tritt, und er rollt über die Ziegel. Der Herzstein fällt aus seiner Hand und bleibt in der Dachrinne liegen, rot pulsierend.

Du nimmst den Stein und packst den Mann am Kragen.`,
    opts: [{ l: 'Den Dieb zurück in den Aal schleppen', to: 'e1_sieg' }]
  },
  e1_stein_weg: {
    t: 'Verloren', time: 'Tag 16, ~03:15 · Dächer des Kaiviertels',
    enter: s => on(s, 'stein_weg'),
    text: `Ein Ziegel bricht unter deinem Fuß. Du fängst dich an der Dachrinne, rutschst, landest in einem Haufen leerer Fischkisten. Als du wieder oben bist, ist der Dieb verschwunden. Nur das ferne Ticken eines Messinghundes verrät, in welche Richtung: zum Uhrturm.

Corvin wird bleich, als du ohne den Stein zurückkommst. „Er ist konzentrierte Feueressenz“, sagt er. „Allein genug für das, was er vorhat. Er braucht die Fässer jetzt kaum noch.“`,
    opts: [{ l: 'Zurück in den Aal, zu dem Gefangenen', to: 'e1_sieg' }]
  },
  e1_sieg: {
    t: 'Ein Gefangener', time: 'Tag 16, ~03:30 · Gekenterter Aal',
    enter: s => { on(s, 'spion'); },
    text: s => `Mutter Ossa steht mit einer Laterne und einer Axt in der Tür. Sie sieht die Messingtrümmer, das Blut, den gefesselten Mann auf dem Boden.

„Ärger“, sagt sie zu dir. „Ich habe gesagt: Ärger, und du schwimmst.“ Dann sieht sie den Mann an. „Aber das da ist nicht dein Ärger, Drow. Den kenne ich. Der trinkt bei mir und zahlt mit Silber mit Uhrprägung.“

Sie stellt die Laterne ab und geht. Die Axt nimmt sie mit.

Der Gefangene ist jung, mit grauen Strähnen im Bart. ${s.f.stein_weg ? 'Corvin starrt ihn an, als wolle er ihn mit Blicken anzünden.' : 'Corvin hält den Herzstein fest umklammert.'}`,
    opts: [
      { l: 'Brannoc den Mann einschüchtern lassen', roll: { who: 'Brannoc', k: 'Einschüchtern', dc: 12, ok: 'e1_verhoer', fail: 'e1_verhoer_halb' } },
      { l: 'Ihn ruhig ansehen und fragen, warum er grau ist', roll: { k: 'Motiv erkennen', dc: 12, ok: 'e1_verhoer', fail: 'e1_verhoer_halb' } },
      { l: 'Ihn laufen lassen. Er ist nur ein Werkzeug.', to: 'e1_frei' }
    ]
  },
  e1_verhoer: {
    t: 'Was er weiß', time: 'Tag 16, ~03:45 · Gekenterter Aal',
    enter: s => on(s, 'wissen_ritual'),
    text: `Der Mann bricht schneller ein, als du gedacht hast.

„Die Schreiberin zahlt“, keucht er. „Silber, immer pünktlich. Wir sollten den Stein holen. Der Alte will ihn bis Neumond.“ Er schluckt. „Ich trinke seinen Wein nicht, ich bin keiner von den Reichen. Ich arbeite nur für ihn. Aber jedes Mal, wenn ich im Turm war, bin ich älter rausgekommen. Seht mich an!“

Er zeigt auf seinen grauen Bart. „Ich bin vierundzwanzig.“

„Was passiert bei Neumond?“

„Ich weiß es nicht! Nur, dass die Uhr dann rückwärts läuft. Eine ganze Stunde lang. Die Schreiberin sagt, dann wird alles gut.“`,
    opts: [{ l: 'Ihn der Stadtwache übergeben und bis zum Morgen ruhen', to: 't1' }]
  },
  e1_verhoer_halb: {
    t: 'Schweigen', time: 'Tag 16, ~03:45 · Gekenterter Aal',
    text: `Der Mann presst die Lippen zusammen. Nur einen Satz bekommt ihr aus ihm heraus, als Brannoc die Faust hebt:

„Die Schreiberin zahlt. Mehr sage ich nicht. Der Alte findet mich sonst.“

Ihr übergebt ihn bei Tagesanbruch der Stadtwache. Feldwebel Brühl schreibt alles in sein Buch und schüttelt den Kopf über den Drow, der um drei Uhr nachts Diebe fängt.`,
    opts: [{ l: 'Bis zum Morgen ruhen', to: 't1' }]
  },
  e1_frei: {
    t: 'Eine Warnung', time: 'Tag 16, ~03:45 · Gekenterter Aal',
    enter: s => inc(s, 'gewarnt'),
    text: `Du schneidest die Fesseln durch. Der Mann starrt dich an, ungläubig.

„Sag deinem Meister“, sagst du, „dass er nicht mehr Zeit hat als alle anderen.“

Er stolpert hinaus in den Nebel. Brannoc brummt. „Großzügig. Oder dumm.“

„Vielleicht beides“, sagt Maelis. Aber sie lächelt dabei.`,
    opts: [{ l: 'Bis zum Morgen ruhen', to: 't1' }]
  },
  e1_lose: {
    t: 'Erwachen auf den Dielen', time: 'Tag 17, Morgen · Gekenterter Aal',
    enter: s => { on(s, 'stein_weg'); inc(s, 'gewarnt'); },
    text: `Du wachst auf dem Boden des Flurs auf. Maelis kniet über dir, das Gesicht voller Ruß und Blut, ihre Hände leuchten silbern.

„Bleib liegen“, sagt sie. „Du warst lange fort.“

Die Diebe sind weg. Mit ihnen der Herzstein. Corvin sitzt an der Wand, den Kopf in den Händen. „Er ist konzentrierte Feueressenz“, murmelt er. „Allein genug für das, was er vorhat.“

Mutter Ossa steht in der Tür, eine Axt in der Hand. Sie sagt nichts. Aber sie stellt dir einen Becher heißen Tee hin.`,
    opts: [{ l: 'Aufstehen. Der Tag beginnt.', to: 't1' }]
  },

  /* ================= TAG 17 ================= */
  t1: {
    t: 'Ein Vogel aus Messing', time: 'Tag 17, Morgen · Gekenterter Aal', day: 17, state: 1,
    enter: s => { Object.assign(s, { hp: s.hpMax, focus: s.focusMax, hd: 5, um: 1, ff: 1, dk: 1 }); s.wand = Math.min(3, s.wand + 1); if (s.n.vesna >= 1) on(s, 'vesna_treffen'); },
    text: s => `*Lange Rast: TP, Fokus, Trefferwürfel und Tagesfähigkeiten sind wieder voll. Der Zauberstab gewinnt im Morgengrauen eine Ladung zurück.*

Beim Frühstück landet ein kleiner Vogel aus Messing auf eurem Tisch. Er tickt, öffnet den Schnabel und lässt ein gefaltetes Papier fallen. Dann fliegt er zum Fenster hinaus.

> An die Reisenden aus Blacksoil. ${s.f.stein_weg ? 'Ihr habt nach mir gefragt, habe ich gehört. Ich höre vieles.' : 'Ihr tragt etwas bei euch, das mir gehört, oder mir gehören sollte.'} Lasst uns reden wie zivilisierte Leute. Tee am Nachmittag, zur vierten Stunde, im Haus der Gezeitenuhr. – Y. Orsolan

Das Papier riecht nach Zimt und heißem Metall.${s.f.vesna_treffen ? `

Unter dem Brief liegt ein zweiter, kleiner Zettel, in einer anderen Schrift, hastig: *Heute Nacht, nach dem dreizehnten Schlag, Fischergasse. Ich muss wissen, ob ihr die Wahrheit sagt. – V.*` : ''}

Brannoc kaut. „Eine Falle.“

„Eine Einladung“, sagt Maelis. „Das kann dasselbe sein.“

Durch das Fenster siehst du einen grauen Mann in Ketten, den die Wache abführt. Vom Fluss dringt das Fluchen der Flößer herein. Und irgendwo hinter Nebel und Dächern ist der Mond nur noch eine dünne Sichel.`,
    opts: [
      { l: 'Die Einladung annehmen. Bis zum Nachmittag das Lagerhaus bei Tag auskundschaften.', set: s => on(s, 'lager_plan'), to: 't1_lager' },
      { l: 'Die Einladung annehmen. Bis dahin Coldrakes Warnung besprechen und Pläne schmieden.', to: 't1_plan' },
      { l: 'Die Einladung ausschlagen. Den Tag nutzen, um das Lagerhaus auszukundschaften.', set: s => on(s, 'lager_plan', 'kein_tee'), to: 't1_lager' }
    ]
  },
  t1_lager: {
    t: 'Lagerhaus Fünf bei Tag', time: 'Tag 17, Vormittag · Nordkai',
    text: s => `Saria setzt sich mit einer Angel auf die Kaimauer und zählt. Nibbet sitzt neben ihr und flickt ein Netz, das er nicht flicken kann. Du beobachtest vom Dach gegenüber.

Am Mittag habt ihr ein Bild: Tagsüber zwei Wachen, nachts vier Schläger und Jorek, dazu ein Messinghund, der um das Haus läuft. An der Wasserseite gibt es eine Ladeluke, die nur mit einem Riegel verschlossen ist. Und die Fässer: sechs, mit dem Kirschwein-Zeichen, ganz hinten an der Wand.

„Wasser“, sagt Corvin nachdenklich, als ihr ihm davon erzählt. „Der rote Staub ist Feueressenz. Ein guter Strahl aus deinem Zauberstab, und er wird zu nassem Schlamm.“

Nibbet klopft auf den Sack mit den sechs Gefäßen voll totem Staub aus Blacksoil. „Oder wir tauschen. Rot ist rot. Keiner merkt den Unterschied, bis es zu spät ist.“${s.f.kein_tee ? '' : '\n\nDie Gezeitenuhr schlägt drei. Bald ist es Zeit für den Tee.'}`,
    opts: [
      { l: 'Zum Tee ins Haus der Gezeitenuhr', if: s => !s.f.kein_tee, to: 't2' },
      { l: 'Den Rest des Tages ruhen, nachts zuschlagen', if: s => s.f.kein_tee, to: 't3' }
    ]
  },
  t1_plan: {
    t: 'Kein Wein', time: 'Tag 17, Vormittag · Gekenterter Aal',
    text: `Ihr sitzt zusammen im Zimmer zum Fluss. Du erinnerst dich an Coldrakes Ruf aus dem Kellerfenster in Blacksoil: *Drow! Wenn du zur Uhr gehst, trink nichts, was sie dir einschenken.*

„Stundenwein“, sagt Corvin. „Wenn Kreel recht hat, ist das der Wein, der jung macht.“ Er verzieht das Gesicht. „Und ich weiß jetzt, woher die Jugend kommt.“

Maelis legt ihr Schwert über die Knie. „Wir gehen hin, wir hören zu, wir trinken nichts. Und wir verkaufen nichts.“

Corvin zieht den silbernen Kelch aus seiner Tasche und dreht ihn in den Fingern. *Für Liane, unser Morgenstern.* „Wenn ich ihm das zeige“, sagt er leise, „weiß er, wer wir sind. Und wir sehen, wer *er* ist.“`,
    opts: [{ l: 'Zur vierten Stunde: Tee im Haus der Gezeitenuhr', to: 't2' }]
  },

  /* ================= TEE BEI ORSOLAN ================= */
  t2: {
    t: 'Tee mit dem Uhrmacher', time: 'Tag 17, 16:00 · Haus der Gezeitenuhr, Salon',
    text: s => s.seen.t2 > 1 ? `Orsolan schenkt Tee nach. Eine seiner drei Taschenuhren tickt schneller als die anderen. Er wartet geduldig, als hätte er alle Zeit der Welt.` : `Ein Diener in Grau öffnet die Tür. Der Salon im Erdgeschoss ist warm, voller Bücher, Teppiche und leiser Musik aus einer Spieluhr. Durch die Wände hörst du das Rauschen des Wasserrads und, tiefer, ein riesiges Herz aus Zahnrädern, das schlägt.

**Ysmar Orsolan** erhebt sich aus einem Sessel. Er ist groß, mit Silberbart und gütigen Augen, und er sieht aus wie sechzig. An seiner Weste hängen drei Taschenuhren. Sie laufen alle unterschiedlich schnell.

„Willkommen“, sagt er mit weicher Stimme. „Ein Drow, eine Dienerin Selûnes, ein junger Gelehrter mit Kerzenburg-Händen.“ Er lächelt Corvin an. „Und ein Söldner, der hoffentlich nicht beißt. Bitte, setzt euch.“

Er schenkt Tee ein. Dann stellt er eine Karaffe mit tiefrotem Wein auf den Tisch. Der Wein glimmt, wenn das Licht darauf fällt.

„Man hat mir von einem Drow erzählt, der in Graymoor einen Werwolf gerichtet hat“, sagt er. „Ich bewundere Menschen, die tun, was nötig ist.“ ${s.f.stein_weg ? 'Seine Hand ruht auf einer Tasche an seiner Seite, aus der ein roter Schimmer dringt. Dein Herzstein.' : 'Er sieht Corvins Tasche an. „Zweitausend Goldmünzen für den Stein, den ihr tragt. Und für jeden von euch ein Jahr. Ein ganzes Jahr Jugend, in einem Glas Wein.“'}`,
    opts: [
      { l: 'Den Stundenwein probieren', once: 1, roll: { save: 'WEI', dc: 14, adv: true, ok: 't2_wein_ok', fail: 't2_wein_no' } },
      { l: 'Nach dem Graufieber im Kaiviertel fragen und ihn dabei genau beobachten', once: 1, roll: { k: 'Motiv erkennen', dc: 15, ok: 't2_motiv', fail: 't2_motiv_no' } },
      { l: 'Corvin den silbernen Kelch auf den Tisch stellen lassen', once: 1, to: 't2_kelch' },
      { l: 'Dich umsehen, während Orsolan redet', once: 1, roll: { k: 'Wahrnehmung', dc: 14, ok: 't2_blick', fail: 't2_blick_no' } },
      { l: 'Höflich ablehnen und gehen', to: 't2_ende' }
    ]
  },
  t2_wein_ok: {
    t: 'Ein fremder Atemzug', time: 'Tag 17 · Salon',
    enter: s => on(s, 'wein_erkannt'),
    text: `Der Wein ist warm und süß und schmeckt nach Sommer. Für einen Atemzug fühlst du dich leicht, als wärst du hundert Jahre jünger, ein Kind in den Pilzgärten des Unterreichs.

Dann spürst du es: Die Wärme gehört nicht dir. Sie ist geliehen. Irgendwo da draußen ist ein Mensch eine Stunde älter geworden, damit du dich eine Stunde jünger fühlst. Dein Feenblut wehrt sich, und der Rausch zerfällt wie Asche.

Du stellst das Glas ab. Langsam.

Orsolan beobachtet dich. „Nicht nach Eurem Geschmack?“, fragt er freundlich. Aber in seinen Augen ist etwas Kaltes aufgetaucht.`,
    opts: [{ l: 'Weiter', to: 't2' }]
  },
  t2_wein_no: {
    t: 'Süß wie Sommer', time: 'Tag 17 · Salon',
    enter: s => on(s, 'wein'),
    text: `Der Wein ist warm und süß und schmeckt nach Sommer. Für einen Atemzug fühlst du dich leicht, als wärst du hundert Jahre jünger, ein Kind in den Pilzgärten des Unterreichs. Deine Schultern werden weich, die alte Narbe an deiner Hand juckt nicht mehr.

Du willst mehr. Du stellst das Glas ab, bevor du nachgießt, aber es kostet Kraft.

Orsolan lächelt zufrieden. „Seht Ihr?“, sagt er leise. „Ist es nicht wunderbar, wenn die Zeit für einen arbeitet statt gegen einen?“

Maelis sieht dich besorgt an. Du hast das Gefühl, dass ein dünner Faden zwischen dir und dem Uhrmacher hängt.`,
    opts: [{ l: 'Weiter', to: 't2' }]
  },
  t2_motiv: {
    t: 'Was hinter den Augen liegt', time: 'Tag 17 · Salon',
    enter: s => on(s, 'orsolan_trauer'),
    text: `„Graufieber“, sagt Orsolan und seufzt. „Eine Plage der Armen. Feuchtigkeit, schlechtes Essen. Deshalb bezahle ich die Suppenküche.“

Du siehst ihm zu, während er redet. Er lügt, das ist sicher. Aber nicht aus Gier. Hinter der Güte in seinen Augen liegt etwas anderes: Trauer, so alt und so tief, dass sie Wurzeln geschlagen hat. Seine Finger streichen über eine der Taschenuhren, immer wieder, wie man einem Kind über den Kopf streicht.

„Ihr zählt die Tage“, sagst du.

Er hält inne. „Jeder Uhrmacher zählt, Drow. Drei noch.“ Dann lächelt er wieder. „Bis zum Neumond. Ich liebe dunkle Nächte. Man sieht die Sterne besser.“`,
    opts: [{ l: 'Weiter', to: 't2' }]
  },
  t2_motiv_no: {
    t: 'Ein freundlicher Mann', time: 'Tag 17 · Salon',
    text: `„Graufieber“, sagt Orsolan und seufzt. „Eine Plage der Armen. Feuchtigkeit, schlechtes Essen, die Dünste vom Fluss. Deshalb bezahle ich die Suppenküche. Es ist das Wenigste, was ich tun kann.“

Er klingt aufrichtig. Er sieht aufrichtig aus. Du findest keinen Riss in seiner Freundlichkeit, und gerade das macht dich unruhig.`,
    opts: [{ l: 'Weiter', to: 't2' }]
  },
  t2_kelch: {
    t: 'Für Liane', time: 'Tag 17 · Salon',
    enter: s => { on(s, 'kelch'); inc(s, 'gewarnt'); },
    text: `Corvin stellt den silbernen Kelch auf den Tisch, zwischen die Teetassen.

Orsolan erstarrt. Die Spieluhr läuft weiter, eine kleine helle Melodie. Er streckt die Hand aus, berührt den Rand des Kelchs mit einem Finger, ganz leicht, als könnte er zerbrechen.

„Woher …“ Seine Stimme bricht.

„Aus Eurem Turm“, sagt Corvin. „Über der Brauerei. Dem Turm, der brannte. In der Nacht, in der meine Großmutter Edda Aldbrecht vierzig Jahre alt wurde.“

Orsolan sieht Corvin an, und zum ersten Mal sieht er so alt aus, wie er ist. „Edda“, flüstert er. „Sie hatte deine Augen.“ Dann dreht er den Kelch und liest die Inschrift, die er selbst hat gravieren lassen. *Für Liane, unser Morgenstern.*

„Sie war zwölf“, sagt er. „Sie hat diesen Kelch geliebt. Sie wollte immer Milch mit Honig daraus trinken.“

Dann verhärtet sich sein Gesicht. „Gebt ihn mir.“

Corvin nimmt den Kelch zurück. „Nein.“

„Ihr wisst nicht, was Verlust ist“, sagt Orsolan. Seine Stimme ist wieder weich, aber die drei Uhren an seiner Weste ticken plötzlich alle im gleichen Takt.`,
    opts: [{ l: 'Weiter', to: 't2' }]
  },
  t2_blick: {
    t: 'Ein Glas auf dem Kaminsims', time: 'Tag 17 · Salon',
    text: `Während Orsolan redet, wandern deine Augen durch den Raum. Eine Wendeltreppe aus Messing nach oben, am Fuß ein Gitter mit einem Schloss. Von oben kommt ein metallisches Kratzen und Winseln: die Hunde. Ein schmales Fenster zum Wasserrad.

Und auf dem Kaminsims, zwischen einer Sanduhr und einem Sternglobus, steht ein Glas, so groß wie eine Faust, geformt wie eine Sanduhr. Darin rieselt kein Sand, sondern bernsteinfarbenes Licht. Es leuchtet wie Abendsonne. Du hörst darin, ganz leise, wie jemand atmet.

Orsolan dreht sich zur Karaffe um.`,
    opts: [
      { l: 'Das Glas in den Ärmel gleiten lassen', roll: { k: 'Fingerfertigkeit', dc: 15, ok: 't2_glas', fail: 't2_glas_no' } },
      { l: 'Es stehen lassen. Zu gefährlich.', to: 't2' }
    ]
  },
  t2_blick_no: {
    t: 'Bücher und Rauch', time: 'Tag 17 · Salon',
    text: `Bücher, Teppiche, eine Spieluhr, ein Kamin. Eine Treppe nach oben hinter einem Gitter. Von oben hörst du metallisches Kratzen. Mehr fällt dir nicht auf, und Orsolan bemerkt deine wandernden Augen. „Gefällt Euch mein Haus?“, fragt er.`,
    opts: [{ l: 'Weiter', to: 't2' }]
  },
  t2_glas: {
    t: 'Ein gestohlenes Jahr', time: 'Tag 17 · Salon',
    enter: s => on(s, 'b_glas'),
    text: `Deine Hand bewegt sich, während Orsolan nachschenkt. Das Glas ist warm wie eine Hand. Es verschwindet in deinem Ärmel, und an seinem Platz auf dem Kaminsims steht nur noch die Sanduhr mit gewöhnlichem Sand.

Nibbet, der neben dir sitzt, hebt kaum merklich eine Augenbraue. Respekt.

Durch den Stoff fühlst du das Glas pulsieren. Corvin wird später sagen, was es ist: ein **Stundenglas**. Ein Stück gestohlene Lebenszeit. Ein Beweis, den man anfassen kann.`,
    opts: [{ l: 'Weiter', to: 't2' }]
  },
  t2_glas_no: {
    t: 'Erwischt', time: 'Tag 17 · Salon',
    enter: s => inc(s, 'gewarnt', 2),
    text: `Deine Hand berührt das Glas, und es klirrt leise gegen den Marmor. Orsolan dreht sich um.

Für einen Herzschlag ist es ganz still. Dann lächelt er.

„Das ist nichts für Diebe, Drow“, sagt er sanft. „Das ist ein Jahr von jemandem. Man stiehlt niemandem ein Jahr.“ Er stellt das Glas zurück auf den Sims. „Ich glaube, unser Tee ist zu Ende.“

Der Diener in Grau steht schon an der Tür.`,
    opts: [{ l: 'Gehen', to: 't2_ende' }]
  },
  t2_ende: {
    t: 'Drei Tage', time: 'Tag 17, ~17:00 · Pier der Gezeitenuhr',
    text: s => `Orsolan begleitet euch zur Tür. ${s.f.stein_weg ? '' : '„Zweitausend Goldmünzen“, wiederholt er. „Und ein Jahr. Mein Angebot gilt bis zum Neumond. Danach brauche ich es nicht mehr.“'}

Auf der Schwelle legt er dir die Hand auf den Arm. Seine Finger sind kalt.

„Ihr seid ein Mann des Gleichgewichts, sagt man. Dann versteht Ihr vielleicht: Manchmal muss man der Welt etwas nehmen, um ein Unrecht auszugleichen, das sie einem angetan hat.“

Die Tür schließt sich. Hinter euch tickt die Uhr.

„Er ist kein Ungeheuer“, sagt Maelis leise. „Das macht ihn gefährlicher.“`,
    opts: [{ l: 'Der Abend: Pläne für die Nacht', to: 't3' }]
  },

  /* ================= ABEND TAG 17 ================= */
  t3: {
    t: 'Zwei Wege in der Nacht', time: 'Tag 17, Abend · Gekenterter Aal', state: 1,
    text: s => `Der Mond ist eine Sichel, so dünn wie ein Faden. Bei Sonnenuntergang schlägt die Uhr dreizehn Mal, und diesmal sind die Schläge länger. Im Schankraum hustet jemand und hört nicht mehr auf.

${s.f.vesna_treffen && !s.f.v_done ? 'Vesnas Zettel brennt in deiner Tasche: *nach dem dreizehnten Schlag, Fischergasse.*\n\n' : ''}Im Lagerhaus Fünf warten sechs Fässer roter Staub darauf, zum Turm gebracht zu werden. ${s.f.weiss_lieferung ? 'Am Zehnttag nach Sonnenuntergang, also morgen.' : 'Wann, wisst ihr nicht genau. Bald.'}

Brannoc schärft sein Schwert. „Also. Wohin zuerst?“`,
    opts: [
      { l: 'Zu Vesna in die Fischergasse', if: s => s.f.vesna_treffen && !s.f.v_done, to: 'v1' },
      { l: 'Zum Lagerhaus Fünf', to: 'l1' }
    ]
  },

  /* ================= VESNA ================= */
  v1: {
    t: 'Nach dem dreizehnten Schlag', time: 'Tag 17, ~19:00 · Fischergasse',
    enter: s => on(s, 'v_done'),
    text: s => `Die blaue Tür steht einen Spalt offen. Vesna sitzt auf der Schwelle, die Knie angezogen, die Brosche in der Hand. Drinnen schläft Tomek. Du hörst seinen Atem, flach und langsam, wie bei einem alten Mann.

„Ich habe ihn gefragt“, sagt sie, ohne aufzusehen. „Nach dem Siegel. Nach dem Graufieber. Er hat mir Tee gekocht und gesagt, ich sei müde. Er hat mir übers Haar gestrichen, wie früher.“ Sie lacht, ohne Freude. „Und dann hat er gesagt: *Nach dem Neumond wird Tomek nie wieder krank sein.* Nie wieder. Was heißt das?“

Sie sieht auf. „Ihr habt drei Minuten. Dann gehe ich zu ihm zurück, und ich frage nie wieder.“

*Was du ihr zeigen kannst: ${[s.f.b_tomek && 'Tomeks Zustand', s.f.b_graufieber && 'Corvins Zeitmagie-Spur', s.f.b_zeugen && 'Hannes Bericht', s.f.b_glas && 'das Stundenglas', s.f.wein_erkannt && 'was du im Wein gespürt hast', s.f.kelch && 'Liane und den Kelch', s.f.wissen_ritual && 'das Geständnis des Spions'].filter(Boolean).join(', ') || 'kaum etwas'}.*`,
    opts: [
      { l: 'Ihr alles zeigen und erzählen, was ihr habt', roll: { k: 'Überzeugen', dc: 15, adv: s => proofs(s) + (s.f.kelch ? 1 : 0) + (s.f.wissen_ritual ? 1 : 0) >= 2, bonus: 0, ok: 'v_ok', fail: 'v_no' } },
      { l: 'Maelis sprechen lassen, von Schwester zu Schwester', roll: { who: 'Maelis', k: 'Überzeugen', dc: 15, adv: s => proofs(s) + (s.f.kelch ? 1 : 0) + (s.f.wissen_ritual ? 1 : 0) >= 2, ok: 'v_ok', fail: 'v_no' } },
      { l: 'Ihr nur sagen: „Nimm Tomek und verlass heute Nacht das Kaiviertel.“', to: 'v_flucht' }
    ]
  },
  v_ok: {
    t: 'Die Stunde kehrt heim', time: 'Tag 17, ~19:20 · Fischergasse',
    enter: s => { on(s, 'vesna_verb', 'weiss_lieferung', 'wissen_ritual', 'losung'); },
    text: `Vesna hört zu. Bei jedem Wort wird sie stiller. Als du fertig bist, sieht sie lange auf die Brosche in ihrer Hand. Dann löst sie die Nadel aus dem Stoff und legt die Brosche neben sich auf die Schwelle.

„Er hat Tomek gerettet“, sagt sie. „Und dann hat er ihn langsam aufgegessen.“ Ihre Stimme ist ganz ruhig, und das ist schlimmer als Weinen.

Dann redet sie schnell, wie eine Schreiberin, die eine Liste diktiert:

„Um Mitternacht in der Neumondnacht läuft die Uhr eine Stunde lang rückwärts. Der **Zeitkessel** in der Uhrkammer frisst den roten Staub und nimmt dem ganzen Kaiviertel vierzig Jahre auf einmal. Damit öffnet er ein Fenster in die Nacht, in der der Turm brannte. Er will Liane retten.

Die Losung an der Tür heißt: *Die Stunde kehrt heim.* Sein Messingbuch liegt in der Bibliothek im ersten Stock, im verschlossenen Schreibtisch, mit einer Alarmglyphe darauf. Morgen ist Zehnttag: Orsolans Abend. Dann ist das Haus voller Gäste, und die Fässer werden nach Sonnenuntergang zum Turm gebracht. In der Uhrkammer wacht der **Messingwächter**.“

Sie steht auf. „Ich bringe Tomek heute Nacht zu meiner Tante in die Hochstadt. Und dann helfe ich euch.“`,
    opts: [{ l: s => s.day === 17 ? 'Weiter zum Lagerhaus Fünf' : 'Weiter', to: s => s.day === 17 ? 'l1' : 'd1' }]
  },
  v_no: {
    t: 'Zurück zu ihm', time: 'Tag 17, ~19:20 · Fischergasse',
    enter: s => { on(s, 'vesna_feind'); inc(s, 'gewarnt'); },
    text: `Vesna hört zu, und du siehst, wie sie kämpft. Dann schüttelt sie den Kopf.

„Nein. Ihr wollt mir nur nehmen, was ich noch habe. Er hat Tomek aus dem Fluss geholt. Ihr habt ihn nicht einmal gekannt.“

Sie steht auf, steckt die Brosche wieder an. Ihre Hände zittern dabei. „Ich werde ihm sagen, dass ihr kommt“, sagt sie. „Das bin ich ihm schuldig.“

Sie schließt die Tür. Du hörst, wie der Riegel vorgeschoben wird. Und dann, ganz leise, wie sie drinnen weint.`,
    opts: [{ l: s => s.day === 17 ? 'Weiter zum Lagerhaus Fünf' : 'Weiter', to: s => s.day === 17 ? 'l1' : 'd1' }]
  },
  v_flucht: {
    t: 'Geh', time: 'Tag 17, ~19:10 · Fischergasse',
    enter: s => on(s, 'vesna_weg'),
    text: `Du sagst nichts über Orsolan. Nichts über Uhren, Staub oder Siegel.

„Nimm Tomek“, sagst du nur. „Verlass heute Nacht das Kaiviertel. Geh in die Hochstadt, über den Fluss, irgendwohin. Bleib bis nach dem Neumond fort. Wenn ich mich irre, verlierst du drei Tage. Wenn ich recht habe, verlierst du deinen Bruder nicht.“

Vesna starrt dich an. Dann sieht sie zu Tomek, der drinnen schläft.

„Drei Tage“, sagt sie heiser. Sie nickt.

Eine Stunde später siehst du sie mit einem Bündel und einem schläfrigen Jungen an der Hand über die Marktbrücke gehen. Sie wird nicht gegen euch kämpfen. Aber sie wird euch auch nicht helfen.`,
    opts: [{ l: s => s.day === 17 ? 'Weiter zum Lagerhaus Fünf' : 'Weiter', to: s => s.day === 17 ? 'l1' : 'd1' }]
  },

  /* ================= LAGERHAUS FÜNF ================= */
  l1: {
    t: 'Lagerhaus Fünf', time: 'Tag 17, ~23:00 · Nordkai',
    text: s => `Nebel liegt auf dem Wasser. Vor dem Lagerhaus brennt eine Laterne. Jorek, der Vorarbeiter, sitzt mit vier Schlägern bei einem Würfelspiel im Torbogen. Ein Messinghund läuft tickend um das Gebäude, immer dieselbe Runde.

${s.f.lager_plan ? 'Du kennst die Ladeluke an der Wasserseite, nur mit einem Riegel verschlossen.' : 'An der Wasserseite gibt es vielleicht einen zweiten Eingang. Du weißt es nicht.'}

Hinter dir: Brannoc mit der Hand am Schwert, Saria mit gespanntem Bogen, Nibbet mit dem Sack voller Gefäße mit totem Staub. Asche und Bolzen sind still.`,
    opts: [
      { l: 'Angreifen', to: 'l_kampf' },
      { l: 'Durch die Ladeluke schleichen und die Fässer gegen den toten Staub tauschen', roll: { k: 'Heimlichkeit', dc: 14, adv: s => !!s.f.lager_plan, ok: 'l_tausch', fail: 'l_kampf_alarm' } },
      { l: 'Hineinschleichen und den Staub mit dem Zauberstab fluten', if: s => s.wand > 0, roll: { k: 'Heimlichkeit', dc: 13, adv: s => !!s.f.lager_plan, ok: 'l_flut', fail: 'l_kampf_alarm' } },
      { l: 'Brannoc soll Jorek ein Angebot machen, das er nicht ablehnen kann', roll: { who: 'Brannoc', k: 'Einschüchtern', dc: 15, ok: 'l_jorek', fail: 'l_kampf' } },
      { l: 'Vesna lässt euch als „Zähler“ hinein', if: s => s.f.vesna_verb, to: 'l_vesna' }
    ]
  },
  l_kampf: {
    t: 'Kampf am Kai', time: 'Tag 17, ~23:05 · Lagerhaus Fünf',
    text: `Jorek springt auf, die Würfel fliegen in den Nebel. „Der Drow!“, brüllt er. „Holt ihn euch!“

Die Schläger greifen nach ihren Keulen. Der Messinghund rennt tickend um die Ecke.`,
    combat: {
      foeInit: 1,
      foes: s => [{ n: 'Jorek', hp: 52, ac: 15, dex: 3, con: 2, tx: .6, flee: .25, at: [{ n: 'Säbel', b: 5, d: '1d6+3', t: 'Hieb', x: 2 }, { n: 'Dolch', b: 5, d: '1d4+3', t: 'Stich' }] }, TOUGH(1), TOUGH(2), TOUGH(3), TOUGH(4), HOUND(1)],
      win: 'l_sieg', lose: 'l_lose', after: s => { s.xp += 283; }
    }
  },
  l_kampf_alarm: {
    t: 'Das Ticken wird lauter', time: 'Tag 17, ~23:10 · Lagerhaus Fünf',
    text: `Der Messinghund bleibt stehen. Sein Kopf dreht sich mit einem Klicken in deine Richtung. Dann heult er, ein Geräusch wie eine Dampfpfeife.

„Da hinten!“, ruft Jorek. Die Schläger stürmen um das Lagerhaus.`,
    combat: {
      foeInit: 2, surprised: false,
      foes: s => [{ n: 'Jorek', hp: 52, ac: 15, dex: 3, con: 2, tx: .6, flee: .25, at: [{ n: 'Säbel', b: 5, d: '1d6+3', t: 'Hieb', x: 2 }, { n: 'Dolch', b: 5, d: '1d4+3', t: 'Stich' }] }, TOUGH(1), TOUGH(2), TOUGH(3), TOUGH(4), HOUND(1)],
      win: 'l_sieg', lose: 'l_lose', after: s => { s.xp += 283; }
    }
  },
  l_sieg: {
    t: 'Sechs Fässer', time: 'Tag 17, ~23:30 · Lagerhaus Fünf',
    enter: s => on(s, 'b_liste', 'koeder_idee'),
    text: `Es ist still. Nur der Fluss gluckst gegen die Kaimauer. Die Schläger sind geflohen oder liegen stöhnend auf den Planken.

Im Lagerhaus findet ihr die sechs Fässer. Unter dem Deckel glimmt roter Staub wie Glut. Auf einem Pult liegt ein Lieferbuch: *An H. d. G., über das Hafenamt. Gezeichnet: V. K.* Darunter ein Siegel des Hafenmeisters, das jeden Kahn von der Kontrolle befreit.

Corvin öffnet eines der toten Gefäße aus Blacksoil und hält es neben ein Fass. Rot neben Rot. Er reibt beides zwischen den Fingern und lächelt plötzlich.

„Lebendiger Staub ist Brennstoff. Toter Staub ist Asche. Wenn man einem Kessel, der Feuer frisst, Asche gibt …“ Er macht eine Geste, als würde er eine Kerze ausdrücken. „Er erstickt.“`,
    opts: [
      { l: 'Die Fässer gegen den toten Staub tauschen. Soll er seine Asche bekommen.', to: 'l_getauscht' },
      { l: 'Den Staub mit dem Zauberstab fluten und vernichten', if: s => s.wand > 0, set: s => { s.wand--; }, to: 'l_geflutet' },
      { l: 'Die Fässer in den Fluss rollen', to: 'l_geflutet' }
    ]
  },
  l_tausch: {
    t: 'Rot ist rot', time: 'Tag 17, ~23:20 · Lagerhaus Fünf',
    enter: s => on(s, 'koeder_idee'),
    text: `Der Riegel der Ladeluke gibt nach. Du gleitest hinein, Nibbet hinter dir wie ein zweiter Schatten. Vorne würfeln die Schläger und fluchen.

Hinten an der Wand: sechs Fässer. Unter dem Deckel glimmt roter Staub wie Glut.

Nibbet öffnet den Sack. Ihr arbeitet schnell und lautlos: Deckel auf, lebendigen Staub in leere Säcke, toten Staub hinein, Deckel zu. Corvin hat euch an der Luke erklärt, warum das wichtig ist: „Lebendiger Staub ist Brennstoff. Toter Staub ist Asche. Gib einem Kessel, der Feuer frisst, Asche, und er erstickt.“

Sechs Gefäße reichen nicht für sechs Fässer. Aber oben in jedes Fass kommt eine Schicht toter Staub, und darunter mischt ihr. Wer nicht weiß, wonach er sucht, sieht nur Rot.`,
    opts: [{ l: 'Mit dem echten Staub verschwinden', to: 'l_getauscht' }]
  },
  l_getauscht: {
    t: 'Ein vergifteter Brennstoff', time: 'Tag 17, nach Mitternacht · Nordkai',
    enter: s => { on(s, 'koeder_geliefert'); s.f.koeder_rest = 1; },
    text: `Den lebendigen Staub kippt ihr später in den Dessarin, Sack für Sack. Er zischt und dampft, dann ist er nur noch Schlamm.

Morgen werden die Fässer zum Turm gebracht. Orsolan wird Asche in seinen Kessel füllen und denken, es sei Feuer.

Ein paar Gefäße mit totem Staub habt ihr behalten. „Für den Fall“, sagt Corvin, „dass wir selbst nachhelfen müssen.“`,
    opts: [{ l: 'Zurück in den Aal und ruhen', to: 'd1' }]
  },
  l_flut: {
    t: 'Schlamm statt Glut', time: 'Tag 17, ~23:20 · Lagerhaus Fünf',
    enter: s => { s.wand--; on(s, 'staub_weg', 'koeder_idee'); },
    text: `Du gleitest durch die Ladeluke. Hinten an der Wand: sechs Fässer. Du schlägst die Deckel auf, richtest den Zauberstab hinein und sprichst das Wort.

Ein Wasserstrahl schießt in die Fässer. Der rote Staub zischt, dampft und wird zu dunkelrotem Schlamm. Von vorne ruft Jorek: „Was zischt da?“ Aber da bist du schon wieder draußen.

Corvin nickt anerkennend, als du ihm erzählst, wie der Staub gestorben ist. „Wasser tötet ihn. Und toter Staub …“ Er sieht auf den Sack mit den Gefäßen aus Blacksoil. „Toter Staub ist Asche. Wenn man einem Kessel, der Feuer frisst, Asche gibt, erstickt er.“`,
    opts: [{ l: 'Zurück in den Aal und ruhen', to: 'd1' }]
  },
  l_geflutet: {
    t: 'Schlamm statt Glut', time: 'Tag 17, nach Mitternacht · Nordkai',
    enter: s => on(s, 'staub_weg'),
    text: `Der rote Staub zischt, dampft und wird zu dunkelrotem Schlamm. Was Orsolan aus diesem Lagerhaus bekommt, wird nicht brennen.

„Jetzt hat er nur noch, was schon im Turm ist“, sagt Corvin. „Und vielleicht ist das genug. Oder nicht.“`,
    opts: [{ l: 'Zurück in den Aal und ruhen', to: 'd1' }]
  },
  l_jorek: {
    t: 'Ein Angebot', time: 'Tag 17, ~23:05 · Lagerhaus Fünf',
    enter: s => { s.gold = Math.max(0, s.gold - 50); on(s, 'b_liste'); },
    text: `Brannoc tritt allein in den Laternenschein, wirft einen Beutel auf das Würfelbrett und lässt die Knöchel knacken.

„Fünfzig Gold“, sagt er. „Ihr geht eine Stunde Bier trinken. Oder ihr bleibt, und mein Freund da hinten im Nebel kommt dazu.“

Du trittst aus dem Nebel. Asche knurrt neben dir.

Jorek sieht von Brannoc zu dir, zu dem Wolf, zu dem Beutel. Dann steckt er den Beutel ein. „Eine Stunde“, sagt er. „Und ich habe euch nie gesehen.“ Er wirft dir das Lieferbuch zu. „Das hier auch nicht. Ich bin es leid, dass meine Jungs grau werden.“

*(Du zahlst 50 GM aus deinem Beutel.)*`,
    opts: [{ l: 'Ins Lagerhaus', to: 'l_sieg' }]
  },
  l_vesna: {
    t: 'Die Zählerin', time: 'Tag 17, ~23:00 · Lagerhaus Fünf',
    enter: s => on(s, 'b_liste'),
    text: `Vesna geht voraus, die Mappe unter dem Arm. „Nachzählung“, sagt sie zu Jorek. „Der Meister will sicher sein. Die hier helfen mir tragen.“

Jorek sieht dich an, sieht Vesna an, zuckt die Schultern. Er hat gelernt, keine Fragen zu stellen.

Drinnen gibt Vesna dir das Lieferbuch. „Damit habe ich jede Lieferung unterschrieben“, sagt sie leise. „Es ist auch ein Geständnis. Nimm es.“`,
    opts: [{ l: 'Zu den Fässern', to: 'l_sieg' }]
  },
  l_lose: {
    t: 'Im Wasser', time: 'Tag 18, früher Morgen · Nordkai',
    enter: s => { inc(s, 'gewarnt'); on(s, 'koeder_idee'); },
    text: `Kaltes Wasser. Brannoc zieht dich an der Kapuze aus dem Fluss. Maelis' Hände leuchten silbern auf deiner Brust.

„Sie haben die Fässer weggebracht“, keucht Saria. „Zum Turm. Wir konnten sie nicht aufhalten.“

Corvin sitzt durchnässt auf der Kaimauer und starrt auf den Sack mit den toten Gefäßen, den Nibbet gerettet hat. „Wir haben noch die Asche“, murmelt er. „Toter Staub. Wenn man den in einen Kessel kippt, der Feuer frisst …“ Er sieht dich an. „Er würde ersticken.“`,
    opts: [{ l: 'Zurück in den Aal', to: 'd1' }]
  }
});
