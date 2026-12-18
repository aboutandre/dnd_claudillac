const STORY = {};
const add = o => Object.assign(STORY, o);
const inc = (s, k, v = 1) => { s.n[k] = (s.n[k] || 0) + v; };
const on = (s, ...k) => k.forEach(x => s.f[x] = 1);
/* Lange Rast + Morgengrauen (Zauberstab lädt 1W3 nach) */
const rest = s => { Object.assign(s, { hp: s.hpMax, tmp: 0, focus: s.focusMax, hd: 5, um: 1, ff: 1, dk: 1, uhr: 1 }); s.wand = Math.min(3, s.wand + YB.rnd(3)); };
/* Beweise gegen Maraven */
const PROOF = ['ashill_zeugin', 'vesna_zeugin', 'orsolan_spricht', 'b_siegel', 'b_entschluesselt', 'buch_gerettet', 'maraven_altert'];
const proofs = s => PROOF.filter(k => s.f[k] && !(k === 'orsolan_spricht' && s.f.orsolan_tot) && !(k === 'ashill_zeugin' && s.f.ashill_tot)).length + (s.f.glas_falle ? 3 : 0);
const proofList = s => {
  const t = { ashill_zeugin: 'Lady Ashill sagt als Kronzeugin aus', vesna_zeugin: 'Vesna sagt aus, was sie ins Messingbuch geschrieben hat', orsolan_spricht: 'Orsolan nennt Isoldes Namen', b_siegel: 'Brief mit dem Ankersiegel an die Zhentarim', b_entschluesselt: 'Entschlüsselte Zeile im Messingbuch: „Die Witwe vom Silberkai – 25 Jahre“', buch_gerettet: 'Das Original des Messingbuchs ist gerettet', maraven_altert: 'Ihr habt mit eigenen Augen gesehen, was die gestohlene Zeit aus Maraven macht', glas_falle: 'Maraven wurde mit dem Stundenglas in der Hand gefasst' };
  return Object.keys(t).filter(k => s.f[k]).map(k => '• ' + t[k]).join('\n') || '• (noch nichts Handfestes)';
};
/* Gegner */
const MERC = i => ({ n: 'Söldner ' + i, hp: 26, ac: 13, dex: 1, con: 2, tx: .3, at: [{ n: 'Kurzschwert', b: 4, d: '1d6+2', t: 'Stich', x: 2 }] });
const XBOW = i => ({ n: 'Armbrustschütze ' + i, xb: 1, hp: 16, ac: 13, dex: 2, con: 1, tx: .3, flee: .3, at: [{ n: 'Leichte Armbrust', b: 4, d: '1d8+2', t: 'Stich' }] });
const ZMAGE = (n, hp) => ({ n, hp: hp || 33, ac: 12, dex: 2, con: 1, tx: .4, at: [{ n: 'Feuerpfeil', b: 5, d: '2d10', t: 'Feuer', magic: 1 }, { n: 'Brennende Hände', save: 'GES', dc: 13, d: '3d6', t: 'Feuer', half: 1, recharge: 5 }] });

/* ================= PROLOG ================= */
add({
  prolog: {
    t: 'Was bisher geschah', time: 'Tag 20, Abend · Yartar', day: 20,
    text: `Willkommen in **Der Prozess in Yartar**, einem Spielbuch-Abenteuer. Du spielst Xaelith Vel'Korran, Drow-Mönch der fünften Stufe, mit deinen Gefährten Maelis, Brannoc und Bolzen, Corvin, Saria, Nibbet und dem Wolf Asche.

**So funktioniert es:** Am Ende jeder Szene wählst du eine Möglichkeit. Proben und Kämpfe würfelt die App mit echten Zufallszahlen. Misslingt eine Probe, kannst du deine **Heroische Inspiration** oder die **Taschenuhr der verlorenen Minute** (einmal pro langer Rast, auch für einen Gefährten) einsetzen. Unter „Bogen“ verwaltest du TP, Fokus und Tränke, unter „Protokoll“ exportierst du alles für Claude. Der Spielstand wird automatisch gespeichert.

**Bisher:** In der Neumondnacht hast du mit deinen Gefährten die Gezeitenuhr angehalten. Ysmar Orsolan, der Uhrmacher, sitzt als zittriger alter Mann in einer Zelle unter der Wasserbaron-Halle. Corvin hat ihn verschont: „Du gehst vor Gericht.“ Die gestohlene Zeit ist ins Kaiviertel zurückgeflogen, das Graufieber ist geheilt. Vesna Krail und Hafenmeister Gellan Tarr sind verhaftet.

Die Wasserbaronin Nestra Ruthiol hat den großen Prozess angesetzt: **in zehn Tagen**, am Tag 30. Angeklagt sind Lady Merivel Ashill, Breville und Coldrake aus dem Blacksoil-Tal, dazu Orsolan, Tarr und Vesna. Ashill, Breville und Coldrake sitzen noch in Blacksoil. Du hast Lady Ashill versprochen, sie bis zum Prozess zu schützen.

Und es gibt etwas, das du nicht weißt, aber Maelis weiß: Corvin hat **ein Stundenglas** behalten. Eines voller gestohlener Zeit.

Der Mond ist ein dünner Faden über dem Fluss. Er wird wachsen, Nacht für Nacht, bis zum Tag des Prozesses.`,
    opts: [{ l: 'Der Abend im Gekenterten Aal', to: 'a1' }]
  },

  /* ================= TAG 20 ABEND ================= */
  a1: {
    t: 'Ein Bote der Baronin', time: 'Tag 20, ~20:00 · Gekenterter Aal', day: 20,
    text: `Ihr habt geschlafen, bis die Sonne hoch stand, und gegessen, bis Brannoc stöhnte. Jetzt sitzt ihr am Kamin im Gekenterten Aal. Mutter Ossa stellt ungefragt einen zweiten Krug Bier auf den Tisch. Draußen hört man Musik aus dem Kaiviertel. Zum ersten Mal seit Jahren feiern die Leute dort.

Die Tür geht auf. Feldwebel Oskar Brühl stapft herein, den Helm unter dem Arm, Regen auf den Schultern. Er sieht sich um, findet dich und kommt direkt an euren Tisch.

„Drow“, sagt er. Dann räuspert er sich. „Xaelith. Die Baronin schickt mich. Morgen früh reiten vier meiner Leute nach Blacksoil, um die Gefangenen zu holen. Lady Ashill, diese Breville und den Steuereintreiber.“ Er dreht den Helm in den Händen. „Die Baronin sagt, Ihr habt der Lady Schutz versprochen. Sie fragt, ob Ihr mitreitet.“

Er senkt die Stimme. „Und ich sag Euch was, das nicht von der Baronin kommt. Seit gestern stellen Fremde Fragen am Hafen. Wann der Prozess ist. Wo die Gefangenen sitzen. Leute mit Schwertern, die nicht nach Yartar gehören.“`,
    de: 'Was antwortet Xaelith dem Feldwebel? (ein oder zwei Sätze)',
    opts: [
      { l: '„Ich reite mit. Ich habe es ihr versprochen.“ – Alle kommen mit', set: s => on(s, 'alle_reiten'), to: 'a2' },
      { l: 'Mitreiten, aber Nibbet bleibt in Yartar und hört sich am Hafen um', set: s => on(s, 'nibbet_stadt'), to: 'a1_nibbet' },
      { l: 'Brühl fragen, was das für Fremde sind', once: 1, to: 'a1_fremde' }
    ]
  },
  a1_fremde: {
    t: 'Fremde mit Schwertern', time: 'Tag 20, ~20:10 · Gekenterter Aal',
    text: `Brühl zuckt mit den Schultern. „Söldner. Gute Stiefel, gute Klingen, schlechte Manieren. Einer hatte einen Ring mit einer schwarzen Schlange. Mit Flügeln.“

Corvin stellt seinen Becher ab. „Eine geflügelte Schlange“, sagt er leise. „Das Zeichen der Zhentarim. Das Schwarze Netzwerk. Händler, Söldner, Schmuggler. Wer genug zahlt, bekommt sie.“

„Und wer zahlt hier?“, fragt Saria.

Niemand antwortet. Brannoc kratzt Bolzen hinter dem Ohr. „Jemand, der nicht will, dass die Lady in zehn Tagen redet“, brummt er.`,
    opts: [
      { l: '„Ich reite mit. Ich habe es ihr versprochen.“ – Alle kommen mit', set: s => on(s, 'alle_reiten', 'zhent_bekannt'), to: 'a2' },
      { l: 'Mitreiten, aber Nibbet bleibt in Yartar und hört sich am Hafen um', set: s => on(s, 'nibbet_stadt', 'zhent_bekannt'), to: 'a1_nibbet' }
    ]
  },
  a1_nibbet: {
    t: 'Ohren am Hafen', time: 'Tag 20, ~20:20 · Gekenterter Aal',
    text: `Nibbet nickt, bevor du die Frage zu Ende gestellt hast. „Gut. Ich mag Pferde sowieso nicht. Sie mögen mich auch nicht.“

Er bricht ein Stück Brot ab und schiebt dir die Hälfte hin, wie immer. „Ich höre mich um. Wer fragt, wer zahlt, wer schläft wo. In drei Tagen weiß ich mehr über diese Schlangen als sie selbst.“

Brühl sieht den Tiefengnom zweifelnd an, sagt aber nichts.`,
    opts: [{ l: 'Schlafen gehen. Morgen geht es nach Blacksoil.', to: 'a2' }]
  },

  /* ================= TAG 21: BLACKSOIL ================= */
  a2: {
    t: 'Zurück in Blacksoil', time: 'Tag 21, ~18:30 · Blacksoil', day: 21,
    enter: s => rest(s),
    text: s => `Ihr reitet den ganzen Tag am Dessarin entlang nach Süden, mit Brühl und vier Reitern der Stadtwache. Der Fluss ist grau und breit, die Weiden am Ufer werfen schon gelbe Blätter ab.${s.f.nibbet_stadt ? ' Ohne Nibbet ist es stiller in der Gruppe. Saria sagt, sie vermisst sein Murren.' : ''}

Bei Sonnenuntergang seht ihr die Dächer von Blacksoil. Die Felder sind schwarz und fruchtbar, auf dem Dorfplatz stehen neue Balken: Sie bauen wieder auf. Kinder rennen euch entgegen. Ein kleines Mädchen ruft: „Der Drow ist wieder da!“ und rennt dann doch schnell zu seiner Mutter zurück.

Perrin Goodbarrel kommt aus der Aschespur, wischt sich die Hände an der Schürze ab und schüttelt dir lange die Hand. Hinter ihm steht die Rote Kettel, die Arme verschränkt, aber mit einem Lächeln.

„Ihr habt es geschafft“, sagt Perrin. „Die Nachricht aus Yartar kam gestern. Der Uhrmacher ist gefallen.“

Hrolf tritt aus der Tür, groß und bärtig, die Axt am Gürtel. „Die Lady ist oben“, sagt er. „Sie hat nicht gut geschlafen, seit der Bote kam. Sie fragt jeden Tag nach dir.“`,
    opts: [
      { l: 'Sofort zu Lady Ashill gehen', to: 'a3' },
      { l: 'Erst mit Allie Marsk an der Theke reden', to: 'a4' },
      { l: 'Nach Breville und Coldrake sehen', to: 'a5' }
    ]
  },
  a3: {
    t: 'Die Lady in der Kammer', time: 'Tag 21, ~19:00 · Aschespur, Obergeschoss',
    text: `Lady Merivel Ashill sitzt am Fenster ihrer Kammer. Sie trägt noch das Reisekleid vom Reiherhof, inzwischen fleckig und geflickt. Ihr Haar ist streng gekämmt. Als du eintrittst, steht sie auf.

„Ihr seid gekommen“, sagt sie. Sie versucht, kühl zu klingen. Es gelingt ihr nicht ganz.

„Ich habe gehört, was in Yartar geschehen ist. Orsolan ist gefangen.“ Sie geht zwei Schritte, bleibt stehen. „Wisst Ihr, was das bedeutet? Er wird reden. Und dann werden andere Namen fallen. Namen von Leuten, die mehr Macht haben als ich.“

Sie sieht dich direkt an. „Jemand will mich tot sehen, bevor ich in Yartar ankomme. Ich spüre es. Ihr habt mir Schutz versprochen. Gilt das noch?“`,
    de: 'Was sagt Xaelith zu Ashill über sein Versprechen?',
    opts: [
      { l: '„Es gilt. Bis zum Prozess weiche ich nicht von deiner Seite.“', set: s => inc(s, 'ashill', 2), to: 'a3b' },
      { l: '„Es gilt. Aber dafür will ich die Wahrheit. Wer sind diese anderen?“', roll: { k: 'Motiv erkennen', dc: 13, ok: 'a3_wahr', fail: 'a3b', okSet: s => inc(s, 'ashill') } },
      { l: '„Ich halte mein Wort. Ob du es verdienst, sehen wir in Yartar.“', to: 'a3b' }
    ]
  },
  a3_wahr: {
    t: 'Eine Dame mit Schleier', time: 'Tag 21, ~19:15 · Aschespur, Obergeschoss',
    enter: s => on(s, 'ashill_schleier'),
    text: `Du siehst, wie sie mit sich ringt. Ihre Hände zittern. Sie hat Angst, aber nicht vor dir.

„Ich war bei Orsolans Abenden“, sagt sie schließlich. „Dreimal. Wein, Musik, schöne Leute aus der Hochstadt. Man trank den Stundenwein und fühlte sich zwanzig Jahre jünger.“ Sie lacht bitter. „Ich hatte Schulden. Eine Dame hat mich eingeführt. Sie hat gesagt, der Uhrmacher hilft Leuten wie uns.“

„Wer?“

„Ich weiß ihren Namen nicht. Sie trug immer einen Schleier, und Handschuhe, auch beim Essen. Aber die anderen Gäste haben sich vor ihr verneigt.“ Ashill schließt die Augen. „In Yartar sage ich mehr. Vor Gericht. Wenn ich bis dahin noch lebe.“`,
    opts: [{ l: 'Weiter', to: 'a3b' }]
  },
  a3b: {
    t: 'Die Nacht in Blacksoil', time: 'Tag 21, ~21:00 · Aschespur',
    text: s => `${s.n.ashill >= 2 ? 'Ashill nickt langsam. Zum ersten Mal sieht sie nicht aus wie eine Lady, sondern wie eine müde Frau, die jemandem glaubt. „Danke“, sagt sie leise.' : 'Ashill nickt knapp und dreht sich wieder zum Fenster.'}

Unten in der Schankstube hat Perrin für alle gedeckt: Rübeneintopf, frisches Brot aus Blacksoils neuem Ofen, Apfelmost. Hrolf erzählt, dass Breville seit Tagen kein Wort gesagt hat und Coldrake jeden Abend betet.

Später lehnt Saria sich zu dir. „Morgen nehmen wir die Flussstraße zurück. Über die Weidenfurt. Es ist der schnellste Weg, und das weiß jeder, der eine Karte lesen kann.“`,
    opts: [
      { l: 'Mit Allie Marsk an der Theke reden', if: s => !s.f.allie, to: 'a4' },
      { l: 'Nach Breville und Coldrake sehen', if: s => !s.f.gefangene, to: 'a5' },
      { l: 'In Trance gehen. Morgen früh brecht ihr auf.', to: 'a6' }
    ]
  },
  a4: {
    t: 'Allie weiß Bescheid', time: 'Tag 21 · Aschespur, Theke',
    enter: s => on(s, 'allie', 'warnung_furt'),
    text: s => `Allie Marsk poliert einen Becher, der längst sauber ist, und schenkt dir ein Bier ein, ohne zu fragen. „Geht aufs Haus. Wie immer. Bis an dein Lebensende, Drow, und bei euch Elfen ist das teuer für mich.“

Dann beugt sie sich vor. „Vor drei Tagen war ein Mann hier. Freundlich, gutes Silber. Hat gefragt, wann die Gefangenen nach Yartar gebracht werden und welchen Weg die Wache nimmt. Ich hab gesagt, ich weiß es nicht.“ Sie tippt auf ihren Finger. „Er hatte einen Ring. Schwarze Schlange mit Flügeln.“

„Und dann?“

„Ist er nach Norden geritten. Richtung Weidenfurt.“${s.f.zhent_bekannt ? '\n\nCorvin, der neben dir steht, nickt grimmig. „Zhentarim.“' : ''}`,
    opts: [
      { l: 'Zu Lady Ashill gehen', if: s => !s.seen.a3, to: 'a3' },
      { l: 'Nach Breville und Coldrake sehen', if: s => !s.f.gefangene, to: 'a5' },
      { l: 'In Trance gehen. Morgen früh brecht ihr auf.', to: 'a6' }
    ]
  },
  a5: {
    t: 'Zwei Gefangene', time: 'Tag 21 · Aschespur, Keller',
    enter: s => on(s, 'gefangene'),
    text: `Im Keller der Aschespur sitzen Breville und Coldrake in zwei Verschlägen, getrennt durch eine Bretterwand.

Breville, die Feuerpriesterin, hebt nicht einmal den Kopf. Ihre Hände sind gefesselt, die Narben vom Glutspalt glänzen im Fackellicht. „Das Herz schläft nur“, flüstert sie. „Feuer vergisst nicht.“ Mehr sagt sie nicht.

Coldrake dagegen steht sofort auf. Er ist dünner geworden. „Der Uhrmacher“, sagt er. „Ich habe gehört … Habt Ihr den Tee getrunken?“

„Nein.“

Er atmet aus, als wäre ihm ein Stein vom Herzen gefallen. „Gut. Gut.“ Er setzt sich wieder. „Ich werde vor Gericht alles sagen, was ich weiß. Ich habe Brot vergiftet, für Gold. Ich will nicht, dass jemand denkt, ich hätte es nicht gewusst.“`,
    opts: [
      { l: 'Zu Lady Ashill gehen', if: s => !s.seen.a3, to: 'a3' },
      { l: 'Mit Allie Marsk an der Theke reden', if: s => !s.f.allie, to: 'a4' },
      { l: 'In Trance gehen. Morgen früh brecht ihr auf.', to: 'a6' }
    ]
  },

  /* ================= TAG 22: DIE WEIDENFURT ================= */
  a6: {
    t: 'Die Flussstraße', time: 'Tag 22, ~07:00 · Flussstraße nach Norden', day: 22,
    enter: s => rest(s),
    text: s => `Im Morgennebel verlasst ihr Blacksoil. Ashill sitzt in einem geschlossenen Wagen, Hrolf lenkt. Breville und Coldrake sitzen gefesselt auf einem offenen Karren hinter ihr, bewacht von zwei Reitern der Wache. Brühl reitet vorne, ihr verteilt euch um die Wagen.

Gegen Mittag seht ihr die Weidenfurt. Der Dessarin wird hier breit und flach, die Straße führt durch das Wasser. Am anderen Ufer stehen dichte Weiden und eine verfallene Zollhütte. Ein schöner Platz für eine Rast. Und ein schöner Platz für einen Hinterhalt.${s.f.warnung_furt ? '\n\nDu denkst an Allies Worte: *Richtung Weidenfurt.*' : ''}`,
    opts: [
      { l: 'Saria vorausschicken, um das andere Ufer zu erkunden', roll: { who: 'Saria', k: 'Überlebenskunst', dc: 14, ok: 'a7_gesehen', fail: 'a7_falle' } },
      { l: 'Selbst vorausgehen, im Schatten der Weiden', roll: { k: 'Wahrnehmung', dc: 14, adv: s => !!s.f.warnung_furt, ok: 'a7_gesehen', fail: 'a7_falle' } },
      { l: 'Einfach weiterfahren, aber alle in Bereitschaft', to: 'a7_falle' }
    ]
  },
  a7_gesehen: {
    t: 'Augen in den Weiden', time: 'Tag 22, ~12:00 · Weidenfurt',
    enter: s => on(s, 'furt_gesehen'),
    text: `Zwischen den Weiden am anderen Ufer glänzt etwas. Stahl. Dann siehst du mehr: zwei Armbrustschützen im Dach der Zollhütte, vier Söldner hinter den Bäumen, eine Frau mit einem Säbel, die leise Befehle gibt. Und ein Mann in einem dunkelroten Mantel, dessen Finger schon glühen.

Sie warten darauf, dass die Wagen mitten im Fluss stecken.

Du gibst den anderen ein Zeichen. Brühl flucht leise. „Sieben, acht Leute. Und ein Magier.“`,
    opts: [
      { l: 'Angreifen, bevor sie bereit sind', to: 'a8_angriff' },
      { l: 'Ashills Wagen zurückhalten und den Hinterhalt von der Seite aufrollen', to: 'a8_angriff' }
    ]
  },
  a7_falle: {
    t: 'Mitten im Fluss', time: 'Tag 22, ~12:00 · Weidenfurt',
    text: `Die Wagen rollen in die Furt. Das Wasser reicht den Pferden bis zu den Knien. Hrolf treibt sie an, die Räder knirschen über die Steine.

Dann hörst du ein Klacken. Und noch eins.

Ein Armbrustbolzen schlägt in die Wand von Ashills Wagen, nur eine Handbreit neben dem Fenster. Drinnen schreit die Lady. Aus den Weiden am anderen Ufer brechen Söldner hervor, eine Frau mit einem Säbel vorneweg. In einem dunkelroten Mantel hebt ein Magier die Hände, und Feuer flackert zwischen seinen Fingern.

„Die Lady!“, brüllt die Söldnerhauptfrau. „Nur die Lady!“`,
    opts: [{ l: 'Kämpfen!', to: 'a8_falle' }]
  }
});

const FURT = surprised => ({
  foeInit: 2, surprised, surprise: !surprised,
  allies: s => ['Brannoc', 'Saria', 'Corvin', 'Maelis'].concat(s.f.nibbet_stadt ? [] : ['Nibbet']).concat(['Bolzen', 'Asche', 'Hrolf']),
  foes: s => [
    { n: 'Hauptfrau Brisk', hp: 58, ac: 16, dex: 2, con: 3, tx: .5, flee: .25, at: [{ n: 'Säbel', b: 5, d: '1d8+3', t: 'Hieb', x: 2 }] },
    MERC(1), MERC(2), MERC(3), MERC(4), XBOW(1), XBOW(2), ZMAGE('Magier im roten Mantel')
  ],
  lair: (s, C, a) => { if (C.special.ashill === undefined) C.special.ashill = 13; },
  roundEnd: (s, C, a) => {
    if (!(C.special.ashill > 0)) return;
    const xb = a.alive(C.foes).filter(f => f.xb);
    if (!xb.length) return;
    if (C.dark > 0) { a.cLog('<i>Die Armbrustschützen sehen den Wagen in deiner Dunkelheit nicht.</i>'); return; }
    xb.forEach(f => {
      if (a.rnd(3) === 3 || !(C.special.ashill > 0)) return;
      if (C.special.cover) { a.cLog(`<i>${a.esc(f.n)} schießt auf Ashills Wagen. Du stehst vor dem Fenster und schlägst den Bolzen aus der Luft.</i>`); return; }
      const r = a.atkRoll(4); if (r.tot < 12 && !r.crit) { a.cLog(`<i>${a.esc(f.n)} schießt auf Ashills Wagen: W20 ${r.txt} +4 = ${r.tot} → der Bolzen bleibt im Holz stecken.</i>`); return; }
      const d = a.roll('1d8+2'); C.special.ashill = Math.max(0, C.special.ashill - d.t);
      a.cLog(`<i>${a.esc(f.n)} schießt auf Ashills Wagen: W20 ${r.txt} +4 = ${r.tot} → <b>Ashill ist getroffen</b>, ${d.t} Schaden (Ashill ${C.special.ashill}/13).</i>`);
      if (C.special.ashill === 0) { s.f.ashill_tot = 1; a.cLog('<b class="no">Lady Ashill sackt im Wagen zusammen. Sie rührt sich nicht mehr.</b>'); }
    });
  },
  status: (s, C) => `Lady Ashill: <b>${C.special.ashill ?? 13}/13 TP</b>${C.special.cover ? ' · du deckst den Wagen' : ''}`,
  actions: [
    { l: 'Zu Ashills Wagen eilen und sie decken (Bewegung, kostet keine Aktion)', free: 1, if: (s, C) => !C.special.cover && (C.special.ashill ?? 13) > 0, use: (s, C, a) => { C.special.cover = 1; a.cLog('<b>Xaelith</b> springt zu Ashills Wagen und stellt sich vor das Fenster. Bolzen auf den Wagen fängst du ab.'); } }
  ],
  win: 'a9', lose: 'a9_lose',
  after: s => { s.xp += 300; }
});
add({
  a8_angriff: {
    t: 'Gegenangriff an der Weidenfurt', time: 'Tag 22, ~12:05 · Weidenfurt',
    text: `Ihr wartet nicht, bis die Falle zuschnappt. Saria legt einen Pfeil auf, Brannoc zieht das Schwert, Bolzen und Asche ducken sich ins Ufergras. Ashills Wagen bleibt am diesseitigen Ufer, Hrolf mit der Axt daneben.

Du gehst durchs flache Wasser, schnell und lautlos. Dann bricht der Kampf los.

*Ziel des Kampfes: Besiegt die Söldner. Die Armbrustschützen wollen Lady Ashill im Wagen treffen. Du kannst sie decken oder mit Dunkelheit blenden.*`,
    combat: FURT(false)
  },
  a8_falle: {
    t: 'Hinterhalt an der Weidenfurt', time: 'Tag 22, ~12:00 · Weidenfurt',
    text: `Wasser spritzt auf, Pferde wiehern, Brühl brüllt Befehle. Die Söldner stürmen durch die Furt auf die Wagen zu.

*Ziel des Kampfes: Besiegt die Söldner. Die Armbrustschützen wollen Lady Ashill im Wagen treffen. Du kannst sie decken oder mit Dunkelheit blenden.*`,
    combat: FURT(true)
  },
  a9_lose: {
    t: 'Wasser und Dunkelheit', time: 'Tag 22, Nachmittag · Weidenfurt',
    enter: s => { on(s, 'furt_verloren'); s.hp = Math.max(s.hp, 1); },
    text: s => `Du kommst am Ufer zu dir. Maelis kniet über dir, ihre Hände leuchten silbern. Dein Atem brennt.

„Bleib liegen“, sagt sie. „Sie sind weg.“

Brannoc und Brühl haben die Söldner am Ende vertrieben. Zwei Wachen sind verletzt. ${s.f.ashill_tot ? 'Und Lady Ashill liegt still in ihrem Wagen.' : 'Lady Ashill sitzt zitternd im Wagen, eine Schramme an der Stirn, aber sie lebt.'} Einen der Söldner hat Saria am Bein erwischt. Er liegt gefesselt im Gras.`,
    opts: [{ l: 'Den gefangenen Söldner befragen', to: 'a10' }]
  },
  a9: {
    t: 'Nach dem Kampf', time: 'Tag 22, ~12:30 · Weidenfurt',
    text: s => `Der Fluss trägt einen roten Mantel davon. Die Söldner, die noch laufen können, fliehen in die Weiden. Brühl verbindet sich fluchend den Arm.

${s.f.ashill_tot ? 'Du reißt die Tür von Ashills Wagen auf. Lady Merivel Ashill liegt auf der Bank, ein Bolzen in der Brust. Ihre Augen sind offen. Maelis kniet sich neben sie, betet, legt die Hände auf. Dann schüttelt sie den Kopf.\n\nDu hattest es ihr versprochen.' : 'Ashill sitzt im Wagen, kreidebleich, die Hände um die Knie geschlungen. Neben ihrem Kopf stecken zwei Bolzen im Holz. „Ihr habt Wort gehalten“, flüstert sie. „Ihr habt wirklich Wort gehalten.“'}

Saria zerrt einen verletzten Söldner aus dem Ufergras, einen jungen Mann mit Sommersprossen und einer Schlangentätowierung am Handgelenk. Er hält sich das Bein und starrt dich an. Einen Drow hat er nicht erwartet.`,
    enter: s => { if (!s.f.ashill_tot) inc(s, 'ashill', 2); },
    opts: [{ l: 'Den gefangenen Söldner befragen', to: 'a10' }]
  },
  a10: {
    t: 'Der Junge mit der Schlange', time: 'Tag 22, ~12:45 · Weidenfurt',
    text: `Der Söldner heißt Pim, sagt er. Er ist vielleicht zwanzig. Er zittert.

„Ich sag nichts“, sagt er. „Die bringen mich um.“`,
    de: 'Wie bringt Xaelith den Söldner zum Reden? Beschreibe es in einem oder zwei Sätzen.',
    opts: [
      { l: 'Ruhig neben ihm in die Hocke gehen: „Hier bringt dich niemand um. Rede.“', roll: { k: 'Überzeugen', dc: 13, ok: 'a10_ok', fail: 'a10_no' } },
      { l: 'Brannoc ihn einschüchtern lassen', roll: { who: 'Brannoc', k: 'Einschüchtern', dc: 12, ok: 'a10_ok', fail: 'a10_no' } },
      { l: 'Ihm wortlos in die Augen sehen, bis er bricht (Einschüchtern)', roll: { k: 'Einschüchtern', dc: 11, adv: true, ok: 'a10_ok', fail: 'a10_no' } }
    ]
  },
  a10_ok: {
    t: 'Silber mit einem Anker', time: 'Tag 22, ~13:00 · Weidenfurt',
    enter: s => on(s, 'zhent', 'anker', 'voss'),
    text: `Pim schluckt. Dann sprudelt es aus ihm heraus.

„Wir sind vom Schwarzen Netzwerk. Zhentarim. Unser Hauptmann in Yartar heißt Kalder Voss. Er hat gesagt: Die Lady darf Yartar nicht erreichen. Die anderen sind egal.“

„Wer bezahlt Voss?“

„Weiß ich nicht! Ehrlich. Jemand aus der Hochstadt. Jemand Reiches.“ Er greift in seine Tasche und zieht eine Silbermünze heraus. Sie ist frisch geprägt, und auf der Rückseite ist ein kleiner Anker eingeschlagen. „Damit haben sie uns bezahlt. Alle Münzen hatten den Anker. Voss hat gelacht und gesagt, die Dame ist zu geizig für anständiges Gold.“

Corvin nimmt die Münze und dreht sie im Licht. „Ein Ankerstempel. Das ist ein Zeichen von einer Reederei. Davon gibt es in Yartar vielleicht drei oder vier.“`,
    opts: [{ l: 'Pim an Brühl übergeben und weiter nach Yartar', to: 'a11' }]
  },
  a10_no: {
    t: 'Schweigen', time: 'Tag 22, ~13:00 · Weidenfurt',
    enter: s => on(s, 'zhent', 'anker'),
    text: `Pim presst die Lippen zusammen und schüttelt den Kopf. Er hat mehr Angst vor seinen eigenen Leuten als vor dir.

Aber als Brühl ihn fesselt, fällt eine Silbermünze aus seiner Tasche. Saria hebt sie auf. Sie ist frisch geprägt, und auf der Rückseite ist ein kleiner Anker eingeschlagen.

Corvin dreht sie im Licht. „Ein Ankerstempel. Das ist das Zeichen einer Reederei. Davon gibt es in Yartar vielleicht drei oder vier.“`,
    opts: [{ l: 'Pim an Brühl übergeben und weiter nach Yartar', to: 'a11' }]
  },
  a11: {
    t: 'Ankunft in Yartar', time: 'Tag 22, ~19:00 · Wasserbaron-Halle',
    text: s => `Bei Sonnenuntergang erreicht ihr Yartar. Die Gezeitenuhr auf der Mole steht still, ihr Zifferblatt ist dunkel. Niemand hat sie wieder aufgezogen.

Die Gefangenen werden in die Zellen unter der Wasserbaron-Halle gebracht. Die Kerkermeisterin, eine breite Frau namens Wenna Strick mit einem Schlüsselbund so groß wie ein Teller, nimmt sie in Empfang. ${s.f.ashill_tot ? 'Lady Ashills Leichnam wird in den Tempel gebracht.' : 'Hrolf besteht darauf, vor Ashills Zelle zu schlafen. Wenna Strick zuckt mit den Schultern und gibt ihm eine Decke.'}

${s.f.nibbet_stadt ? 'Im Gekenterten Aal wartet Nibbet schon auf euch, mit vollem Mund und vielen Neuigkeiten. „Die Zhentarim wohnen irgendwo am Silberkai“, sagt er. „Ich weiß noch nicht, wo genau. Aber ich weiß, wer sie kennt: Rielle.“' : 'Im Gekenterten Aal stellt Mutter Ossa euch wortlos Eintopf hin.'}

Der Prozess ist in acht Tagen.`,
    enter: s => { if (s.f.nibbet_stadt) on(s, 'tipp_rielle'); },
    opts: [{ l: 'Schlafen. Am Morgen ruft die Baronin.', to: 'morgen' }]
  },
  morgen: {
    t: s => s.day === 30 ? 'Der Tag des Prozesses' : 'Ein neuer Morgen',
    enterAlways: s => { s.day = (s.day || 22) + 1; rest(s); S_time(s); },
    text: s => s.day === 23 ? `Am Morgen von Tag 23 schickt die Baronin nach euch. In der Wasserbaron-Halle tagt der Stadtrat, und es geht um euch.` :
      s.day === 28 ? `Tag 28. Heute ist die Anhörung vor dem Stadtrat. Rusk hat sie beantragt, und die Baronin konnte sie nicht verweigern: Es geht darum, ob ein Drow vor Gericht als Zeuge sprechen darf.` :
      s.day === 30 ? `Tag 30. Die Glocken von Yartar läuten. Heute ist der Prozess.` :
      `Tag ${s.day}. Der Mond über dem Fluss ist ein wenig dicker als gestern. ${30 - s.day} Tage bis zum Prozess.${s.day === 29 ? ' Morgen ist es so weit.' : ''}`,
    opts: [
      { l: 'In den Ratssaal', if: s => s.day === 23, to: 'y1' },
      { l: 'Zur Anhörung', if: s => s.day === 28, to: 'h1' },
      { l: 'Zum Gericht', if: s => s.day === 30, to: 'p1' },
      { l: 'Den Tag planen', if: s => ![23, 28, 30].includes(s.day), to: 'hub' }
    ]
  },

  /* ================= TAG 23: DER RAT ================= */
  y1: {
    t: 'Die Ratsherrin mit dem Schleier', time: 'Tag 23, ~09:00 · Wasserbaron-Halle, Ratssaal', day: 23,
    text: s => `Der Ratssaal ist hoch und kalt. Durch bunte Fenster fällt Licht auf einen langen Tisch, an dem zwölf Ratsleute sitzen. Am Kopfende sitzt Nestra Ruthiol, die Wasserbaronin, mit tiefen Schatten unter den Augen.

Ein Mann in einem schwarzen Anwaltsrock spricht gerade. Er ist schlank, mit glatt gekämmtem Haar und einer Stimme wie geöltes Holz. „… und deshalb beantragt Ratsherrin Maraven, den Prozess zu verschieben, bis die Vorwürfe geprüft sind. Wir sprechen hier über die Aussage eines *Drow*, Euer Gnaden. Jedes Kind in Yartar weiß, was Drow sind.“

Als du eintrittst, drehen sich alle Köpfe. Jemand flüstert. Ein alter Ratsherr macht ein Schutzzeichen.

Neben dem Anwalt sitzt eine Frau in einem nachtblauen Kleid. Ihr Gesicht ist hinter einem dünnen Schleier verborgen, ihre Hände stecken in grauen Handschuhen. An ihrem Kragen glänzt eine silberne Brosche: **ein kleiner Anker**.

„Ratsherrin Isolde Maraven“, sagt Corvin leise neben dir. „Die größte Reederin am Dessarin. Ihr gehört die Hälfte der Kähne auf dem Fluss.“

Die Baronin hebt die Hand. „Der Antrag ist abgelehnt, Meister Rusk. Der Prozess findet am Tag 30 statt.“

Rusk verbeugt sich glatt. „Dann beantragen wir eine Anhörung über die Zeugen. Am Tag 28. Das ist unser Recht.“

Die Baronin presst die Lippen zusammen. „Gewährt.“`,
    opts: [
      { l: 'Maraven genau beobachten', roll: { k: 'Wahrnehmung', dc: 13, ok: 'y1_blick', fail: 'y2' } },
      { l: 'Laut sagen: „Ich werde da sein.“', set: s => inc(s, 'mut'), to: 'y2' },
      { l: 'Schweigen und nach der Sitzung zur Baronin gehen', to: 'y2' }
    ]
  },
  y1_blick: {
    t: 'Unter dem Schleier', time: 'Tag 23, ~09:20 · Ratssaal',
    enter: s => on(s, 'maraven_hint'),
    text: `Du siehst genauer hin. Maraven sitzt sehr gerade, wie eine junge Frau. Aber als sie nach ihrem Wasserglas greift, rutscht der Handschuh ein wenig. Die Haut darunter ist dünn wie Papier, mit braunen Flecken. Die Hand einer sehr alten Frau.

Und unter dem Schleier, am Haaransatz, ist ihr dunkles Haar an den Wurzeln weiß. Eine Fingerbreite weiß. Als wäre es in wenigen Tagen gewachsen.

Sie bemerkt deinen Blick. Für einen Moment siehst du ihre Augen durch den Schleier. Dann zieht sie den Handschuh zurecht und dreht sich weg.`,
    opts: [{ l: 'Nach der Sitzung zur Baronin', to: 'y2' }]
  },
  y2: {
    t: 'Die Baronin unter vier Augen', time: 'Tag 23, ~10:00 · Wasserbaron-Halle, Arbeitszimmer',
    text: s => `Nestra Ruthiol schließt die Tür hinter euch und lässt sich in ihren Stuhl fallen.

„Rusk ist der beste Anwalt der Stadt, und Maraven bezahlt ihn“, sagt sie. „Sie sagt, sie will nur ‚Gerechtigkeit für Yartar‘. Aber sie hat seit drei Tagen jeden Ratsherrn besucht.“ Sie reibt sich die Augen. ${s.f.zhent ? '\n\nDu legst die Münze mit dem Anker auf ihren Tisch und erzählst von der Weidenfurt. Die Baronin wird still. „Maravens Reederei stempelt ihr Silber mit einem Anker“, sagt sie langsam. „Aber das tun drei andere Häuser auch. Ein Anker ist kein Beweis. Nicht gegen eine Ratsherrin.“' : ''}

„Hört mir zu. Ich habe das Messingbuch, Orsolans Liste der Gäste und der gekauften Jahre. Aber die meisten Namen sind verschlüsselt. Tarr konnten wir überführen, weil er dumm war. Die anderen sind klüger.“ Sie sieht dich an. „Ihr habt acht Tage. Findet heraus, wer hinter den Zhentarim steckt. Und sorgt dafür, dass meine Zeugen den Prozess erleben.“

Sie gibt dir einen Ring mit dem Siegel der Wasserbarone. „Damit lässt euch Wenna Strick in den Kerker. Zu jedem Gefangenen.“`,
    enter: s => on(s, 'siegelring'),
    opts: [{ l: 'Den Tag planen', to: 'hub' }]
  }
});
/* Hilfsfunktion: Zeit für die Kopfzeile */
function S_time(s) { s.time = `Tag ${s.day}, Morgen · Yartar`; }
