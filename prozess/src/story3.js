/* ================= TAG 28: DIE ANHÖRUNG ================= */
const marDesc = s => s.f.glas_falle ? 'Isolde Maraven sitzt zwischen zwei Wachen, ohne Schleier. Ihr Gesicht ist das einer sehr alten Frau, ihre Hände zittern. Nur ihre Augen sind hart und kalt.' :
  s.f.maraven_jung ? 'Isolde Maraven sitzt neben ihm, ohne Schleier und ohne Handschuhe. Sie sieht aus wie eine Frau von fünfzig Jahren, schön und gesund. Sie lächelt dich an.' :
  s.f.glas_zerbrochen ? 'Isolde Maraven sitzt neben ihm, tief verschleiert, auf einen Stock gestützt. Sie atmet schwer. Wenn sie sich bewegt, hörst du ihre Knochen knacken.' :
  'Isolde Maraven sitzt neben ihm, verschleiert, in grauen Handschuhen. Sie sitzt sehr still.';

add({
  h1: {
    t: 'Die Anhörung', time: 'Tag 28, ~10:00 · Wasserbaron-Halle, Ratssaal', day: 28,
    text: s => `Der Ratssaal ist voll. Auf den Bänken sitzen Ratsleute, Händler aus der Hochstadt, und hinten, an der Tür, Leute aus dem Kaiviertel. Du erkennst Hanne, Jory den Flößer, Mutter Ossa mit verschränkten Armen.

Meister Pellam Rusk steht in der Mitte des Saals. ${marDesc(s)}

„Euer Gnaden, ehrenwerter Rat“, beginnt Rusk. „Ich frage nur eines: Kann ein Drow vor einem Gericht von Yartar Zeuge sein? Drow verehren die Spinnenkönigin. Sie leben von Lüge und Verrat. Das ist keine Meinung, das steht in jedem Buch.“

Er zieht ein Papier aus dem Ärmel. „Und dieser Drow im Besonderen: In einem Dorf namens Graymoor hat er einen gefesselten Mann getötet. Vor allen Leuten. Ohne Gericht. Einen Priester.“

Gemurmel im Saal. Jemand ruft: „Mörder!“

Die Baronin sieht dich an. „Xaelith Vel'Korran. Wollt Ihr etwas dazu sagen? Oder jemanden rufen, der für Euch spricht?“`,
    opts: [
      { l: 'Feldwebel Brühl rufen. Er war an der Weidenfurt dabei.', set: s => on(s, 'zeuge_bruehl'), to: 'h2' },
      { l: 'Mutter Ossa rufen. Eine Zwergin, die Drow nicht mag.', set: s => on(s, 'zeuge_ossa'), to: 'h2' },
      { l: 'Selbst sprechen. Über Graymoor, ehrlich.', to: 'h2' }
    ]
  },
  h2: {
    t: s => s.f.zeuge_bruehl ? 'Brühl spricht' : s.f.zeuge_ossa ? 'Mutter Ossa spricht' : 'Die Wahrheit über Graymoor', time: 'Tag 28, ~10:20 · Ratssaal',
    text: s => s.f.zeuge_bruehl ? `Oskar Brühl stellt sich hin, den Helm unter dem Arm, rot im Gesicht.

„Ich hab den Drow am Südtor eingeschrieben“, sagt er. „Ich hab ihm nicht getraut. Ich trau keinem, der durch mein Tor kommt. Aber an der Weidenfurt hat er sich vor den Wagen einer Frau gestellt, die er nicht mal mag, weil er es ihr versprochen hatte. Ich hab in meinem Leben viele Männer gesehen, die ihr Wort brechen. Er gehört nicht dazu.“

Er setzt sich wieder. Seine Ohren sind rot. Jetzt liegt es an dir.` : s.f.zeuge_ossa ? `Mutter Ossa stapft nach vorne, klein und breit wie ein Fass. Sie sieht Rusk an, als wäre er ein Fleck auf ihrem Tresen.

„Mein Großvater hat gegen Drow gekämpft“, sagt sie. „Im Unterreich. Er hat mir als Kind gesagt: Trau keinem Drow. Und ich hab keinem getraut.“ Sie zeigt mit dem Daumen auf dich. „Der hier hat bei mir gegessen, geschlafen und bezahlt. Er hat das Graufieber aus meinem Viertel geholt. Drei Stammgäste hab ich dieses Jahr begraben. Seit er da ist, keinen mehr.“ Sie schnaubt. „Mein Großvater kann mich mal.“

Gelächter im hinteren Teil des Saals. Jetzt liegt es an dir.` : `Alle Augen sind auf dich gerichtet. Du stehst auf.`,
    de: 'Was sagt Xaelith dem Rat über Graymoor und den Tod von Pater Daragor? (zwei oder drei Sätze)',
    opts: [
      { l: 'Ruhig erzählen: Daragor war ein Werwolf, er hat Menschen getötet, und du hast die Last getragen, damit das Dorf es nicht muss', roll: { k: 'Überzeugen', dc: 14, adv: s => !!(s.f.zeuge_bruehl || s.f.zeuge_ossa), ok: 'h2_ok', fail: 'h2_no' } },
      { l: 'Von Bruder Halvard und dem Kloster der Stillen Berge erzählen: woher du kommst und warum du gegangen bist', roll: { k: 'Überzeugen', dc: 15, adv: true, ok: 'h2_ok', fail: 'h2_no' } },
      { l: 'Rusk direkt ansehen und fragen, wer seine Rechnung bezahlt', roll: { k: 'Einschüchtern', dc: 15, adv: s => !!s.f.b_siegel, ok: 'h2_ok', fail: 'h2_no' } }
    ]
  },
  h2_ok: {
    t: 'Der Rat stimmt ab', time: 'Tag 28, ~11:00 · Ratssaal',
    enter: s => on(s, 'x_glaubwuerdig'),
    text: `Als du fertig bist, ist es still im Saal. Ganz hinten fängt jemand an zu klatschen. Es ist Jory, der Flößer. Dann Hanne. Dann das halbe Kaiviertel.

Die Baronin lässt abstimmen. Neun Hände für dich, drei dagegen.

„Xaelith Vel'Korran wird als Zeuge gehört“, sagt die Baronin. „Ohne Vorbehalt.“

Rusk verbeugt sich, glatt wie immer. Aber seine Finger knüllen das Papier in seiner Hand zusammen.`,
    opts: [{ l: 'Weiter', to: 'h3' }]
  },
  h2_no: {
    t: 'Mit Vorbehalt', time: 'Tag 28, ~11:00 · Ratssaal',
    text: `Du sprichst, aber die Worte kommen nicht so an, wie du willst. Rusk unterbricht dich zweimal, höflich und tödlich. Im Saal wird gemurmelt.

Die Baronin lässt abstimmen. Sieben Hände für dich, fünf dagegen.

„Xaelith Vel'Korran wird als Zeuge gehört“, sagt die Baronin. Rusk hebt einen Finger. „Mit Vorbehalt, Euer Gnaden. Das Gericht möge sein Wort mit Vorsicht wiegen.“

Die Baronin seufzt. „Mit Vorbehalt.“`,
    opts: [{ l: 'Weiter', to: 'h3' }]
  },
  h3: {
    t: 'Nach der Anhörung', time: 'Tag 28, ~11:30 · Ratssaal',
    text: s => `Die Leute strömen aus dem Saal. ${s.f.glas_falle ? 'Maraven wird von zwei Wachen hinausgeführt. Sie sieht dich nicht an.' : s.f.maraven_jung ? 'Maraven geht an dir vorbei, leicht und aufrecht. „Ein schöner Vortrag“, sagt sie leise. „Schade, dass Worte so schnell verbrennen.“' : 'Maraven steht langsam auf. Rusk reicht ihr den Arm.'}`,
    opts: [
      { l: 'Maraven genau ansehen, als sie an dir vorbeigeht', if: s => !s.f.glas_falle && !s.f.maraven_jung && !s.f.maraven_altert, roll: { k: 'Wahrnehmung', dc: s => s.f.glas_zerbrochen ? 8 : 13, adv: s => !!(s.f.maraven_hint || s.f.wissen_altern), ok: 'h3_alt', fail: 'h3_nichts' } },
      DONE()
    ]
  },
  h3_alt: {
    t: 'Sie altert', time: 'Tag 28, ~11:30 · Ratssaal',
    enter: s => on(s, 'maraven_altert'),
    text: s => `Als Maraven an dir vorbeigeht, stolpert sie an der Schwelle. Rusk fängt sie auf, aber der Schleier verrutscht.

Für einen Augenblick siehst du ihr Gesicht. Falten, tief wie Ackerfurchen. Weißes Haar. Fleckige Haut. Eine Greisin. ${s.f.maraven_hint ? 'Vor fünf Tagen war nur der Haaransatz weiß.' : ''}

Nicht nur du hast es gesehen. Die Baronin steht in der Tür. Ihre Augen werden schmal.

Maraven zieht den Schleier zurecht und geht schneller.`,
    opts: [DONE()]
  },
  h3_nichts: {
    t: 'Ein Schleier', time: 'Tag 28, ~11:30 · Ratssaal',
    text: `Maraven geht an dir vorbei, Rusk an ihrer Seite. Der Schleier verrät nichts. Nur ihr Atem geht schwer, wie nach einer langen Treppe.`,
    opts: [DONE()]
  },

  /* ================= NACHT 29: DAS ARCHIV BRENNT ================= */
  f1: {
    t: s => s.f.warnung_archiv ? 'Die Falle im Archiv' : 'Feuer in der Halle', time: 'Tag 29, Mitternacht · Wasserbaron-Halle', day: 29,
    text: s => s.f.warnung_archiv ? `Ihr wisst, was kommt. Der Brief mit dem Anker hat es verraten: *Das Archiv muss brennen, bevor der Prozess beginnt.*

Die Baronin hat das Messingbuch nicht weggebracht. „Wenn sie kommen, sollen sie es finden“, hat sie gesagt. „Und euch.“

Ihr wartet im Dunkeln zwischen den Regalen des Archivs. Brühl und seine Wachen stehen im Gang. Es riecht nach altem Papier und Lampenöl.

Um Mitternacht klirrt ein Fenster. Gestalten klettern herein, Fackeln in den Händen. Vorne ein großer Mann mit einer Narbe über dem Auge und einem Langschwert: **Kalder Voss**.

„Verbrennt alles“, sagt er. Dann sieht er deine Augen im Dunkeln leuchten.

*Ziel: Besiege Kalder Voss. Lass das Archiv nicht abbrennen: Bei 6 Feuer verbrennt das Messingbuch, wenn du es nicht vorher rettest. Dein Zauberstab des Wasserstrahls löscht Flammen.*` : `Glocken. Mitten in der Nacht läuten die Glocken der Wasserbaron-Halle Sturm.

Du bist als Erster auf der Straße. Über der Halle steht eine rote Glut am Himmel. Aus den Fenstern des Archivs schlagen Flammen.

Ihr rennt durch das offene Tor. Im Gang liegen zwei bewusstlose Wachen. Im Archiv werfen Männer Fackeln in die Regale, und mitten darin steht ein großer Mann mit einer Narbe über dem Auge und einem Langschwert: **Kalder Voss**.

„Der Drow“, sagt er, fast erfreut. „Endlich.“

*Ziel: Besiege Kalder Voss. Lass das Archiv nicht abbrennen: Bei 6 Feuer verbrennt das Messingbuch, wenn du es nicht vorher rettest. Dein Zauberstab des Wasserstrahls löscht Flammen.*`,
    combat: {
      foeInit: 3,
      surprise: false,
      allies: s => ['Brannoc', 'Saria', 'Corvin', 'Maelis', 'Nibbet', 'Bolzen', 'Asche'].concat(s.f.warnung_archiv ? ['Wachen'] : []),
      foes: s => [
        { n: 'Kalder Voss', boss: 1, hp: 90, ac: 17, dex: 3, con: 3, tx: .6, at: [{ n: 'Langschwert', b: 7, d: '1d8+4', t: 'Hieb', x: 2 }, { n: 'Schildstoß', save: 'STR', dc: 14, d: '2d6', t: 'Wucht', recharge: 5 }] },
        ZMAGE('Zhent-Kriegsmagier', 40),
        MERC(1), MERC(2), MERC(3)
      ].concat(s.f.zhent_geschwaecht ? [] : [MERC(4), XBOW(1)]),
      lair: (s, C, a) => {
        if (C.special.feuer === undefined) { C.special.feuer = s.f.warnung_archiv ? 0 : 2; return; }
        if (C.special.buch || C.special.verbrannt) { if (C.special.feuer < 6) C.special.feuer++; } else C.special.feuer++;
        if (C.special.feuer >= 6 && !C.special.buch && !C.special.verbrannt) { C.special.verbrannt = 1; a.cLog('<b class="no">Das Regal mit dem Messingbuch stürzt in die Flammen. Orsolans Buch ist verbrannt.</b>'); }
        a.cLog(`<div class="timer">Feuer im Archiv: <b>${C.special.feuer} von 6</b>. ${C.special.feuer >= 4 ? 'Rauch brennt in den Augen, die Hitze ist kaum auszuhalten.' : C.special.feuer >= 2 ? 'Flammen kriechen die Regale hinauf.' : 'Noch glimmt nur das Papier am Boden.'}</div>`);
        if (C.special.feuer >= 4 && s.hp > 0) { const d = a.roll('1d6'); a.cLog(`Die Hitze trifft dich: 1W6 [${d.d[0]}] Feuer.`); a.xHit(d.t, 'Feuer', null, false); }
      },
      status: (s, C) => `Feuer: <b>${C.special.feuer ?? (s.f.warnung_archiv ? 0 : 2)}/6</b> · Messingbuch: ${C.special.buch ? 'gerettet' : C.special.verbrannt ? 'verbrannt' : 'im Regal'}`,
      actions: [
        { l: 'Zauberstab auf die Flammen richten: Feuer −3 (1 Ladung)', if: (s, C) => s.wand > 0 && (C.special.feuer || 0) > 0, use: (s, C, a) => { s.wand--; C.special.feuer = Math.max(0, C.special.feuer - 3); a.cLog(`<b>Xaelith</b> richtet den Zauberstab auf die Regale. Ein Wasserstrahl zischt in die Flammen, Dampf füllt den Raum. Feuer jetzt ${C.special.feuer}/6 (noch ${s.wand} Ladungen).`); } },
        { l: 'Das Messingbuch aus dem brennenden Regal holen (Akrobatik SG 13)', if: (s, C) => !C.special.buch && !C.special.verbrannt, use: (s, C, a) => { const r = a.check({ k: 'Akrobatik', dc: 13 }); a.cLog('<b>Xaelith</b> springt zwischen die Regale:<br>' + r.html); if (r.ok) { C.special.buch = 1; a.cLog('Du reißt das Messingbuch aus dem Regal und drückst es an die Brust. Das Messing ist heiß, aber das Buch ist heil.'); } else { const d = a.roll('2d6'); a.cLog(`Ein brennendes Brett fällt auf dich: 2W6 [${d.d.join(', ')}] = ${d.t} Feuer.`); a.xHit(d.t, 'Feuer', null, false); } } }
      ],
      winIf: (s, C) => C.foes[0].cur === 0,
      win: 'f_sieg', lose: 'f_lose',
      after: (s, C) => { s.xp += 500; if (C.special.verbrannt) on(s, 'buch_verbrannt'); else on(s, 'buch_gerettet'); }
    }
  },
  f_sieg: {
    t: 'Asche und Messing', time: 'Tag 30, ~01:00 · Wasserbaron-Halle', day: 29,
    enter: s => on(s, 'voss_gefangen', 'b_siegel'),
    text: s => `Kalder Voss geht in die Knie. Sein Schwert klirrt auf den Steinboden. Als die anderen Söldner das sehen, werfen sie die Waffen weg.

Die Wachen bilden eine Kette mit Eimern vom Brunnen, Corvin murmelt Zauber, und Stück für Stück wird das Feuer kleiner. ${s.f.buch_verbrannt ? 'Aber das Regal mit dem Messingbuch ist nur noch Glut. Das Original ist verloren.' : 'Das Messingbuch liegt auf dem Tisch der Baronin, ein wenig angesengt, aber heil.'}

Voss sitzt gefesselt an der Wand und spuckt Blut. „Zhentarim reden nicht“, sagt er.

„Musst du nicht“, sagt Nibbet und hält einen Brief hoch, den er aus Voss' Mantel gezogen hat. Blaues Wachs, ein Anker. Die letzte Anweisung: *Heute Nacht. Alles muss brennen. – I.*

Die Baronin kommt im Nachthemd und mit einem Schwert in der Hand. Sie sieht den Brief, das Buch und dich. „Schlaft ein paar Stunden“, sagt sie. „Wir sehen uns vor Gericht.“`,
    opts: [{ l: 'Ein paar Stunden Ruhe', to: 'morgen' }]
  },
  f_lose: {
    t: 'Rauch', time: 'Tag 30, ~01:00 · Wasserbaron-Halle', day: 29,
    text: s => `Du kommst auf der Straße zu dir, hustend, mit Ruß im Gesicht. Maelis hat dich herausgezogen. Brannoc liegt neben dir und flucht.

Kalder Voss ist entkommen, mit den Söldnern, die noch laufen konnten. Die Wachen haben das Feuer am Ende gelöscht. ${s.f.buch_verbrannt ? 'Aber vom Archiv ist nur Asche übrig. Das Messingbuch ist verbrannt.' : 'Das Messingbuch hast du gerettet. Es liegt angesengt, aber heil, auf dem Tisch der Baronin.'}

In ein paar Stunden beginnt der Prozess.`,
    opts: [{ l: 'Ein paar Stunden Ruhe', to: 'morgen' }]
  },

  /* ================= TAG 30: DER PROZESS ================= */
  p1: {
    t: 'Das Gericht von Yartar', time: 'Tag 30, ~09:00 · Wasserbaron-Halle, Gerichtssaal', day: 30,
    text: s => `Der große Saal der Wasserbaron-Halle ist voll bis auf die Fensterbänke. Hinten stehen die Leute aus dem Kaiviertel. Vorne sitzen die Ratsleute in ihren Pelzen. Und auf einer Bank an der Seite, staubig von der Reise, sitzen Perrin Goodbarrel und die Rote Kettel aus Blacksoil. Perrin winkt dir.${s.f.buch_verbrannt ? ' Durch die Fenster riecht man noch den Rauch der Nacht.' : ''}

Die Baronin sitzt auf einem erhöhten Stuhl, rechts und links von ihr zwei alte Richter. Die Angeklagten sitzen auf einer langen Bank hinter einem Gitter: Breville, Coldrake, ${s.f.ashill_tot ? '' : 'Lady Ashill, '}Gellan Tarr, Vesna Krail${s.f.orsolan_tot ? '' : ' und, in einem Stuhl mit Rädern, Ysmar Orsolan'}${s.f.glas_falle ? '. Und am Ende der Bank, verschleiert und gebeugt: Isolde Maraven' : ''}.

${s.f.glas_falle ? 'Meister Rusk steht neben Maraven als ihr Verteidiger.' : 'Isolde Maraven sitzt auf der Ratsbank, ganz vorne. Meister Rusk sitzt neben ihr.'} Dobbin Kreel steht vor der Bank der Angeklagten und schiebt seine Brille hoch.

Die Baronin schlägt mit einem Hammer auf den Tisch. „Das Gericht von Yartar ist eröffnet.“`,
    opts: [{ l: 'Der Prozess beginnt', to: 'p2' }]
  },
  p2: {
    t: 'Breville und Coldrake', time: 'Tag 30, ~09:30 · Gerichtssaal',
    text: `Zuerst geht es um Blacksoil. Perrin erzählt vom vergifteten Festbrot, Kettel vom Weckruf am Glutspalt. Dann rufen sie dich.

Du erzählst, was du gesehen hast: das Brot, die Saat, die Flammen in der Caldera, die Herzhalle.

Breville lacht, als du fertig bist. „Das Feuer vergisst nicht!“, schreit sie. „Das Herz schläft nur!“ Die Wachen drücken sie auf die Bank zurück.

Coldrake steht auf, ohne dass ihn jemand fragt. „Es ist alles wahr“, sagt er leise. „Ich habe es für Gold getan.“

Die Baronin sieht dich an. „Hat der Zeuge noch etwas über die Angeklagten zu sagen?“`,
    de: 'Was sagt Xaelith dem Gericht über Coldrake?',
    opts: [
      { l: '„Coldrake hat mich vor Orsolans Tee gewarnt. Ohne ihn wäre ich vielleicht nicht hier. Er bereut.“', set: s => on(s, 'coldrake_gnade'), to: 'p3' },
      { l: '„Nein. Ich habe gesagt, was ich gesehen habe.“', to: 'p3' }
    ]
  },
  p3: {
    t: s => s.f.ashill_tot ? 'Ein leerer Platz' : 'Lady Ashill', time: 'Tag 30, ~10:30 · Gerichtssaal',
    text: s => s.f.ashill_tot ? `Auf der Bank der Angeklagten ist ein Platz frei. Dobbin Kreel steht auf und liest einen Brief vor, den Lady Ashill in Blacksoil geschrieben hat. Darin steht viel über ihre Schulden und wenig über andere. ${s.f.ashill_schleier ? 'Nur ein Satz lässt den Saal aufhorchen: *Eine Dame mit Schleier hat mich zu Orsolan gebracht.* Einen Namen nennt sie nicht.' : ''}

Die Baronin nickt langsam. „Die Angeklagte ist tot. Das Gericht wird über sie nicht urteilen.“` :
      (s.f.ashill_zeugin || (s.f.ashill_wartet && proofs(s) >= 3)) ? `Lady Ashill steht auf. Sie hat sich die Haare gemacht und ein sauberes Kleid angezogen, das Kreel ihr besorgt hat.${s.f.ashill_zeugin ? '' : ' Sie sieht dich an, dann Maraven, dann wieder dich. Du hast ihr gebracht, was sie verlangt hat: einen Grund zu glauben, dass die andere fällt.'}

„Ich gestehe“, sagt sie. „Ich wollte das Tal von Blacksoil billig kaufen. Ich habe Breville und Coldrake bezahlt. Und ich habe den roten Staub an Orsolan geliefert.“ Sie dreht sich zur Ratsbank. „Aber eingeführt bei Orsolan hat mich eine andere. Und ihre Kähne haben die Fässer geholt. **Isolde Maraven.**“

Der Saal explodiert. Rusk springt auf. Die Baronin schlägt dreimal mit dem Hammer, bis es still ist.` : `Lady Ashill sitzt starr auf der Bank. Als Kreel sie fragt, ob sie etwas sagen will, schüttelt sie den Kopf. Ihre Augen gehen einmal kurz zur Ratsbank. Dann sieht sie auf ihre Hände.`,
    enter: s => { if (!s.f.ashill_tot && s.f.ashill_wartet && proofs(s) >= 3) on(s, 'ashill_zeugin'); },
    opts: [
      { l: 'Vor Gericht für Ashill sprechen: „Ich habe ihr Schutz versprochen. Sie hat Wort gehalten, wie ich.“', if: s => !s.f.ashill_tot && s.f.ashill_zeugin, set: s => on(s, 'ashill_milde'), to: 'p4' },
      { l: 'Ashill hier im Saal bitten, die Wahrheit zu sagen', if: s => !s.f.ashill_tot && !s.f.ashill_zeugin, roll: { k: 'Überzeugen', dc: 15, adv: s => (s.n.ashill || 0) >= 2, ok: 'p3_doch', fail: 'p4' } },
      { l: 'Schweigen', if: s => !s.f.ashill_tot, to: 'p4' },
      { l: 'Weiter', if: s => !!s.f.ashill_tot, to: 'p4' }
    ]
  },
  p3_doch: {
    t: 'Die Wahrheit', time: 'Tag 30, ~10:45 · Gerichtssaal',
    enter: s => on(s, 'ashill_zeugin', 'ashill_milde'),
    text: `Du gehst zum Gitter. Du sagst nur ein paar Worte, leise, nur für sie. Über die Furt. Über ein Versprechen.

Ashill schließt die Augen. Dann steht sie auf.

„Ich gestehe“, sagt sie. „Und ich nenne einen Namen. Isolde Maraven hat mich zu Orsolan gebracht. Ihre Kähne haben den Staub geholt.“

Der Saal explodiert. Rusk springt auf. Die Baronin schlägt dreimal mit dem Hammer, bis es still ist.`,
    opts: [{ l: 'Weiter', to: 'p4' }]
  },
  p4: {
    t: 'Vesna Krail', time: 'Tag 30, ~11:30 · Gerichtssaal',
    text: s => `Gellan Tarr ist schnell erledigt. Das Messingbuch${s.f.buch_verbrannt ? ', oder Rielles Abschrift davon,' : ''} zeigt, dass er Hafenzoll unterschlagen und Orsolans Fässer durchgewunken hat. Er schwitzt und sagt nichts.

Dann steht Vesna auf. Sie ist blass, aber ruhig. Hinten im Saal steht Tomek${s.f.tomek_schutz ? ' zwischen Saria und Asche' : ''}, mit braunem Haar, und hält sich die Hände vor den Mund.

${s.f.vesna_zeugin ? `„Ich habe das Messingbuch geschrieben“, sagt Vesna. „Jede Zeile. Ich nenne den Schlüssel.“ Und sie liest vor: *Der Hafenhund – Gellan Tarr. Die Witwe vom Silberkai – Isolde Maraven, fünfundzwanzig Jahre.* Sie zählt die Frachtlisten der Maraven-Reederei auf, Kahn für Kahn, Fass für Fass.

Rusk ruft: „Die Aussage einer Verbrecherin!“ Vesna sieht ihn an. „Ja. Deshalb weiß ich es.“` : '„Ich habe für Meister Orsolan gearbeitet“, sagt sie. „Ich habe geglaubt, dass er Gutes tut. Ich habe mich geirrt.“ Mehr sagt sie nicht. Sie sieht nicht zur Ratsbank.'}

Die Baronin wendet sich an dich. „Der Zeuge kennt die Angeklagte. Was sagt er?“`,
    opts: [
      { l: '„Sie hat sich geirrt, aber am Ende hat sie geholfen. Lasst sie für die Leute im Kaiviertel arbeiten, nicht im Kerker verrotten.“', set: s => on(s, 'vesna_milde'), to: 'p5' },
      { l: '„Ich überlasse es dem Gericht.“', to: 'p5' },
      { l: '„Sie wusste, was sie tat. Sie hat ihren eigenen Bruder fast sterben lassen.“', set: s => on(s, 'vesna_hart'), to: 'p5' }
    ]
  },
  p5: {
    t: s => s.f.orsolan_tot ? 'Ein Name, den niemand sagt' : 'Der Uhrmacher', time: 'Tag 30, ~12:30 · Gerichtssaal',
    text: s => s.f.orsolan_tot ? `Ysmar Orsolan ist tot. Die Baronin liest seinen Namen vor, und die Liste seiner Taten. Es dauert lange.

Corvin steht neben dir und hält den silbernen Kelch in der Hand. Als die Baronin fertig ist, stellt er ihn auf den Tisch des Gerichts. „Für Liane“, sagt er. „Sie hat nichts davon gewollt.“` :
      `Zwei Wachen schieben Orsolans Stuhl nach vorne. Er ist so leicht, dass sie ihn auch tragen könnten. Er hält einen Strohhalm in den Fingern.

${s.f.orsolan_spricht ? `Die Baronin fragt ihn, ob er etwas zu sagen hat. Lange passiert nichts. Dann hebt er den Kopf.

„Ich habe Zeit gestohlen“, sagt er, laut und klar. „Von Fischern, Kindern, Alten. Für mich. Für meine Tochter, die tot ist. Und für die Reichen dieser Stadt, die nicht alt werden wollten.“ Er dreht den Kopf zur Ratsbank. „Isolde. Fünfundzwanzig Jahre. Erinnerst du dich? Du warst die Erste. Du hast mir den Turm bezahlt.“

Er lächelt. „Wie fühlt es sich an, wenn die Jahre zurückkommen?“` : 'Die Baronin fragt ihn, ob er etwas zu sagen hat. Er klopft mit dem Strohhalm auf die Armlehne. Tick. Tick. Tick. Er sagt nichts.'}

Corvin tritt vor. „Euer Gnaden. Ich habe ihn verschont, weil er vor Gericht gehört. Jetzt ist er hier. Er hat nicht mehr viel Zeit. Ich bitte darum, dass er seine letzten Tage im Tempel der Selûne verbringt, unter Bewachung. Nicht im Kerker.“

Die Baronin sieht dich an.`,
    opts: [
      { l: 'Corvin unterstützen', if: s => !s.f.orsolan_tot, set: s => on(s, 'orsolan_tempel'), to: 'p6' },
      { l: 'Schweigen und es dem Gericht überlassen', if: s => !s.f.orsolan_tot, to: 'p6' },
      { l: 'Weiter', if: s => !!s.f.orsolan_tot, to: 'p6' }
    ]
  },
  p6: {
    t: 'Die Witwe vom Silberkai', time: 'Tag 30, ~13:30 · Gerichtssaal',
    text: s => `Es ist still im Saal. Alle wissen, worum es jetzt geht.

${s.f.glas_falle ? 'Isolde Maraven steht als Angeklagte vor dem Gericht. Vier Wachen haben gesehen, wie sie in der Nacht am Silberkai nach dem Stundenglas gegriffen hat.' : 'Isolde Maraven sitzt auf der Ratsbank. Noch ist sie keine Angeklagte. Wenn das Gericht sie heute nicht anklagt, verlässt sie den Saal als freie Frau.'}

Die Baronin sieht dich an. „Xaelith Vel'Korran. Ihr habt zehn Tage lang gesucht. Was habt Ihr gefunden?“

**Deine Beweise:**
${proofList(s)}

${s.f.x_glaubwuerdig ? 'Der Rat hat dich ohne Vorbehalt als Zeugen angenommen.' : 'Der Rat hat dich nur mit Vorbehalt als Zeugen angenommen.'}`,
    de: 'Was sagt Xaelith, als er Isolde Maraven vor dem Gericht anklagt? (zwei oder drei Sätze)',
    opts: [
      { l: 'Maraven anklagen und deine Beweise vorlegen', if: s => !s.f.glas_falle && proofs(s) < 6, roll: { k: 'Überzeugen', dc: s => Math.max(8, 20 - 2 * proofs(s)), adv: s => !!s.f.x_glaubwuerdig, ok: 'p7_schuldig', fail: s => proofs(s) >= 3 ? 'p7_flucht' : 'p7_frei' } },
      { l: 'Die Beweise sprechen lassen', if: s => s.f.glas_falle || proofs(s) >= 6, to: 'p7_schuldig' },
      { l: 'Maelis bitten: „Lasst die Ratsherrin den Schleier heben.“', if: s => !s.f.glas_falle && !s.f.maraven_jung && proofs(s) < 6 && !s.f.schleier_versucht, set: s => on(s, 'schleier_versucht'), roll: { who: 'Maelis', k: 'Überzeugen', dc: 12, ok: 'p6_schleier', fail: 'p6' } }
    ]
  },
  p6_schleier: {
    t: 'Der Schleier', time: 'Tag 30, ~13:45 · Gerichtssaal',
    enter: s => on(s, 'maraven_altert', 'schleier_gefallen'),
    text: `Maelis steht auf. „Euer Gnaden. Die Ratsherrin trägt seit zehn Tagen einen Schleier. Ich bin Heilerin. Ich bitte das Gericht, sie anzusehen.“

Rusk protestiert. Die Baronin hebt die Hand. „Ratsherrin. Bitte.“

Lange passiert nichts. Dann hebt Isolde Maraven mit zitternden Händen den Schleier.

Ein Raunen geht durch den Saal. Vor zehn Tagen war sie eine Frau von fünfzig Jahren. Jetzt sitzt dort eine Greisin, weiß und gebeugt, mit Augen, die vor Wut brennen.

„Gekaufte Jahre“, sagt Maelis leise. „Gestohlen aus dem Kaiviertel. Und jetzt fliegen sie zurück.“`,
    opts: [{ l: 'Jetzt anklagen', roll: { k: 'Überzeugen', dc: s => Math.max(8, 20 - 2 * proofs(s)), adv: s => !!s.f.x_glaubwuerdig, ok: 'p7_schuldig', fail: s => proofs(s) >= 3 ? 'p7_flucht' : 'p7_frei' } }]
  },
  p7_schuldig: {
    t: 'Schuldig', time: 'Tag 30, ~14:00 · Gerichtssaal',
    enter: s => on(s, 'maraven_verurteilt'),
    text: s => `Als du fertig bist, sagt niemand etwas. Dann steht ganz hinten Hanne auf, die alte Frau aus dem Kaiviertel. Dann Jory. Dann alle.

Rusk sammelt seine Papiere ein, Blatt für Blatt. Er sieht Maraven nicht mehr an.

Die Baronin berät sich mit den Richtern. Es dauert nicht lange.

„Isolde Maraven“, sagt sie. „Das Gericht von Yartar befindet Euch für schuldig: des Kaufs gestohlener Lebenszeit, des Schmuggels, der Anstiftung zum Mord an Zeugen und des Mordversuchs an einer Gefangenen der Stadt. Euer Sitz im Rat ist verloren. Eure Reederei geht an die Stadt, und aus ihrem Vermögen werden die Familien im Kaiviertel und in Blacksoil entschädigt. Ihr verbringt den Rest Eures Lebens im Wasserturm.“

${s.f.maraven_jung ? 'Maraven steht aufrecht da, jung und schön, und sagt kein Wort. Die gestohlene Zeit ist in ihr, und sie wird sie im Wasserturm verbringen.' : 'Maraven lacht leise, ein trockenes, altes Lachen. „Den Rest meines Lebens“, sagt sie. „Das ist nicht mehr lang.“'}`,
    opts: [{ l: 'Die übrigen Urteile', to: 'p8' }]
  },
  p7_flucht: {
    t: 'Nicht genug', time: 'Tag 30, ~14:00 · Gerichtssaal',
    enter: s => on(s, 'maraven_flieht'),
    text: s => `Rusk zerpflückt deine Worte, eines nach dem anderen. Ein Drow. Eine Verbrecherin. Ein alter Mann, der Stimmen hört. Ein Stempel, den drei andere Reedereien auch benutzen.

Die Baronin berät sich lange mit den Richtern. Dann sagt sie: „Die Beweise reichen für eine Anklage. Nicht für ein Urteil heute. Ratsherrin Maraven bleibt bis zu einem neuen Prozess unter Hausarrest in ihrem Haus am Silberkai.“

Maraven verneigt sich, langsam und steif.

Am nächsten Morgen steht das Tor des Ankerhauses offen. Die Wachen davor schlafen, betäubt. Ein Kahn der Maraven-Reederei fehlt am Kai. Er ist in der Nacht den Dessarin hinunter verschwunden.

${s.f.voss_gefangen ? '' : 'Kalder Voss hat man auch nicht wieder gesehen.'} Die Baronin lässt sie suchen. Aber der Fluss ist lang.`,
    opts: [{ l: 'Die übrigen Urteile', to: 'p8' }]
  },
  p7_frei: {
    t: 'Freispruch', time: 'Tag 30, ~14:00 · Gerichtssaal',
    enter: s => on(s, 'maraven_frei'),
    text: `Rusk zerpflückt deine Worte, eines nach dem anderen. Ein Drow. Ein Gerücht. Ein Stempel, den drei andere Reedereien auch benutzen. Ein Mord in Graymoor.

Die Baronin berät sich mit den Richtern. Als sie wieder aufsieht, ist ihr Gesicht müde.

„Gegen Ratsherrin Maraven wird keine Anklage erhoben.“

Maraven steht auf. Sie geht an dir vorbei, langsam, auf ihren Stock gestützt. „Ein schöner Versuch, Drow“, flüstert sie. „Aber Yartar gehört nicht dir.“

Hinten im Saal spuckt Mutter Ossa auf den Boden.`,
    opts: [{ l: 'Die übrigen Urteile', to: 'p8' }]
  },
  p8: {
    t: 'Die Urteile', time: 'Tag 30, ~15:00 · Gerichtssaal',
    text: s => `Die Baronin verliest die Urteile.

**Breville**: lebenslange Haft im Wasserturm von Yartar. Sie lacht, als man sie hinausführt.

**Coldrake**: ${s.f.coldrake_gnade ? 'fünf Jahre Arbeit beim Wiederaufbau von Blacksoil, unter Aufsicht von Perrin Goodbarrel. Coldrake weint. Perrin nickt dir zu.' : 'zehn Jahre Kerker.'}

${s.f.ashill_tot ? '' : `**Lady Merivel Ashill**: ${s.f.ashill_milde ? 'Ihr Land im Tal geht an die Bauern von Blacksoil. Sie selbst wird für zehn Jahre aus dem Dessarintal verbannt. Als Kronzeugin bleibt ihr der Kerker erspart. Im Hinausgehen bleibt sie vor dir stehen. „Ihr habt Wort gehalten“, sagt sie. „Bis zum Ende.“' : 'zwölf Jahre Kerker. Ihr Land im Tal geht an die Bauern von Blacksoil.'}\n\n`}**Gellan Tarr**: Verlust aller Ämter und acht Jahre Kerker.

**Vesna Krail**: ${s.f.vesna_milde ? 'drei Jahre Dienst im Stundenhaus am Kai, unter Aufsicht des Selûne-Tempels. Sie darf bei Tomek wohnen. Vesna hält sich am Gitter fest, als hätte sie Angst, sonst umzufallen.' : s.f.vesna_hart ? 'zehn Jahre Kerker. Tomek weint hinten im Saal. Saria legt ihm den Arm um die Schulter.' : `${s.f.vesna_zeugin ? 'drei Jahre Kerker, wegen ihrer Aussage nicht mehr.' : 'fünf Jahre Kerker.'} Tomek darf sie jede Woche besuchen.`}

${s.f.orsolan_tot ? '' : `**Ysmar Orsolan**: ${s.f.orsolan_tempel ? 'Er verbringt seine letzten Tage im Tempel der Selûne, unter Bewachung. Corvin schiebt seinen Stuhl selbst hinaus. An der Tür dreht Orsolan sich noch einmal um und sieht dich an. „Vorwärts“, sagt er.' : 'Er bleibt im Kerker bis zu seinem Tod. Es wird nicht lange dauern, sagt Maelis.'}`}

${s.f.voss_gefangen ? '**Kalder Voss** und seine Söldner werden aus Yartar verbannt und den Zhentarim in Kastell Zhentil als Gefangene angeboten. Niemand glaubt, dass sie jemand abholt.' : ''}

Die Baronin schlägt ein letztes Mal mit dem Hammer. „Das Gericht von Yartar ist geschlossen.“`,
    opts: [{ l: 'Der Abend danach', to: 'epilog' }]
  },

  /* ================= EPILOG ================= */
  epilog: {
    t: 'Der Abend danach', time: 'Tag 30, Abend · Gekenterter Aal', day: 30,
    enter: s => {
      const story = s.f.maraven_verurteilt ? 1600 : s.f.maraven_flieht ? 1300 : 1000;
      s.xp += story; s._story = story; s.gold += 100;
    },
    text: s => `Am Abend ist der Gekenterte Aal so voll wie noch nie. Leute aus dem Kaiviertel, aus Blacksoil, sogar zwei Wachen von Brühl. Mutter Ossa schenkt aus und murrt, dass niemand bezahlt. Dann bezahlt sie selbst eine Runde.

${s.f.maraven_verurteilt ? 'Perrin hebt seinen Becher. „Auf Blacksoil! Und auf den Drow, der zweimal für uns gekämpft hat.“ Kettel stößt mit dir an, so fest, dass Bier überschwappt.' : s.f.maraven_flieht ? 'Perrin hebt seinen Becher. „Auf Blacksoil!“ Aber an den Tischen wird geflüstert: Irgendwo auf dem Dessarin fährt ein Kahn mit einer alten Frau nach Süden. Oder nach Westen. Niemand weiß es.' : 'Die Stimmung ist gedämpft. Ashill, Breville, Coldrake und Tarr sind verurteilt, das ist viel. Aber am Silberkai brennt Licht im Ankerhaus, und jeder weiß, wer dort wohnt.'}

${s.f.hand_hilft || s.f.hand_deal ? 'Ein Junge bringt dir einen Fisch, sauber ausgenommen, in Papier gewickelt. Auf dem Papier steht: *Die Hand vergisst nicht. – R.*' : ''}

Die Baronin schickt einen Boten mit einem Beutel: **100 Goldmünzen** für jeden von euch, „für den Schutz der Zeugen und des Archivs“.

**Belohnung:** ${s._story || 0} EP für die Geschichte, dazu die EP aus den Kämpfen. EP jetzt: **${s.xp}**. ${s.xp >= 14000 ? '**Du hast Stufe 6 erreicht!** Den Aufstieg machen wir gemeinsam im Chat.' : `Bis Stufe 6 fehlen noch ${14000 - s.xp} EP.`}

Später, als die meisten gegangen sind, setzt sich Corvin neben dich. Er stellt den silbernen Kelch auf den Tisch und füllt ihn mit Wasser.

„Edda wäre zufrieden“, sagt er. „Glaube ich.“ Er schweigt eine Weile. „Was machen wir jetzt?“`,
    opts: [
      { l: '„Wir ruhen uns aus. Dann sehen wir weiter.“', to: 'schluss' },
      { l: '„Es gibt ein Land im Nebel, aus dem man Hilferufe hört. Ich glaube, jetzt sind wir genug.“', set: s => on(s, 'strahd_hinweis'), to: 'schluss' }
    ]
  },
  schluss: {
    t: 'Ende von „Der Prozess in Yartar“', time: 'Tag 30 · Yartar', end: true,
    text: s => `${s.f.strahd_hinweis ? 'Corvin sieht dich lange an. Dann nickt er. Maelis, die am Nebentisch sitzt, hat es gehört. Sie sagt nichts, aber sie greift nach ihrem silbernen Halbmond.' : 'Corvin nickt und trinkt. Draußen über dem Fluss steht ein halber Mond, hell und klar.'}

Du gehst auf das Dach des Aals. Unten fließen Dessarin und Surbrin zusammen, dunkel und ruhig. Die Gezeitenuhr steht still. Die Taschenuhr in deiner Tasche tickt vorwärts.

Atem. Haltung. Stille.

**Das Abenteuer ist zu Ende.** Geh auf „Protokoll“ und tippe auf „Markdown kopieren“. Füge den Text in deinen Thread bei Claude ein. Dann werden Charakterbogen, Chronik und deine Deutsch-Übungen übernommen und korrigiert.`,
    state: s => `PROZESS: Maraven ${s.f.maraven_verurteilt ? 'verurteilt' : s.f.maraven_flieht ? 'geflohen' : 'frei'} · Ashill ${s.f.ashill_tot ? 'tot (Weidenfurt)' : s.f.ashill_milde ? 'verbannt (Kronzeugin)' : 'Kerker'} · Vesna ${s.f.vesna_milde ? 'Dienst im Stundenhaus' : s.f.vesna_hart ? '10 Jahre' : 'Kerker'} · Orsolan ${s.f.orsolan_tot ? 'tot (Gift)' : s.f.orsolan_tempel ? 'Selûne-Tempel' : 'Kerker'} · Voss ${s.f.voss_gefangen ? 'gefangen' : 'entkommen'} · Messingbuch ${s.f.buch_verbrannt ? 'verbrannt' : 'gerettet'} · Corvins Glas ${s.f.glas_gestohlen ? 'gestohlen (Maraven jung)' : s.f.glas_zerbrochen || s.f.glas_falle ? 'zerbrochen' : s.f.maraven_jung ? 'von Maraven benutzt' : 'bei Corvin?'}`
  }
});
