const rest = s => { Object.assign(s, { hp: s.hpMax, focus: s.focusMax, hd: 5, um: 1, ff: 1, dk: 1 }); s.wand = Math.min(3, s.wand + 1); };
const nestraScore = s => (s.f.b_buch ? (s.f.buch_kopie ? 1 : 2) : 0) + ['b_glas', 'b_liste', 'vesna_verb', 'b_graufieber'].filter(k => s.f[k]).length;
const kOff = C => C.special.kessel || C.special.choked;

add({
  /* ================= TAG 18 ================= */
  d1: {
    t: 'Zehnttag', time: 'Tag 18, Morgen · Gekenterter Aal', day: 18, state: 1,
    enter: s => rest(s),
    text: s => `*Lange Rast: TP, Fokus, Trefferwürfel und Tagesfähigkeiten sind wieder voll. Der Zauberstab gewinnt eine Ladung zurück.*

Zehnttag. Heute Abend gibt Orsolan seinen Abend für die feinen Gäste der Stadt. ${s.f.staub_weg ? 'Die Fässer aus dem Lagerhaus sind nur noch Schlamm.' : s.f.koeder_geliefert ? 'Die Fässer mit dem vergifteten Staub werden heute nach Sonnenuntergang zum Turm gebracht.' : 'Die Fässer aus dem Lagerhaus sind auf dem Weg zum Turm.'} Morgen Nacht ist Neumond.

Mutter Ossa bringt Brot und Tee. „Heute Nacht hat die Uhr zweimal geschlagen“, sagt sie. „Die Witwe Marten von nebenan ist nicht mehr aufgewacht.“ Sie sieht dich an. „Was immer ihr vorhabt, Drow: Beeilt euch.“`,
    de: 'Ossa sagt: „Beeilt euch.“ Was antwortet Xaelith ihr?',
    opts: [
      { l: 'Vesna im Hafenamt aufsuchen', if: s => !s.f.vesna_verb && !s.f.vesna_feind && !s.f.vesna_weg, once: 1, to: 'v2' },
      { l: 'Mit dem, was ihr habt, zur Wasserbaronin gehen', once: 1, to: 'nestra2' },
      { l: 'Den Einbruch für heute Abend planen', to: 'd2' }
    ]
  },
  v2: {
    t: 'Das Hafenamt', time: 'Tag 18, Vormittag · Hafenamt',
    text: s => `Das Hafenamt ist ein Haus voller Schreibpulte, Siegel und Staub. Hinter einem Pult am Fenster sitzt Vesna und schreibt, ohne aufzusehen.

Vor ihr steht Gellan Tarr, der Hafenmeister, und lächelt. „Fräulein Krail ist beschäftigt“, sagt er. „Und Drow haben in diesem Haus nichts zu suchen. Ich rufe die Wache, wenn Ihr nicht geht.“

Vesna hat dich gesehen. Ihre Feder ist stehen geblieben.`,
    opts: [
      { l: 'Tarr erzählen, ein Schiff mit Tarrs Namen im Laderaum liege am Südkai fest', roll: { k: 'Täuschen', dc: 13, ok: 'v2_talk', fail: 'v2_raus' } },
      { l: 'Nibbet soll Vesna draußen abfangen, wenn sie Mittag macht', roll: { who: 'Nibbet', k: 'Heimlichkeit', dc: 12, ok: 'v2_talk', fail: 'v2_raus' } },
      { l: 'Gehen. Vesna muss selbst entscheiden.', to: 'd1' }
    ]
  },
  v2_talk: {
    t: 'Zwischen Akten', time: 'Tag 18, Mittag · Hafenamt',
    text: s => `Ein paar Minuten habt ihr. Vesna sieht dich an, die Hände flach auf dem Pult, als müsste sie sich festhalten.

„Tomek hat heute fünfzehn Stunden geschlafen“, sagt sie. „Der Meister sagt, nach dem Neumond wird er nie wieder krank sein. *Nie wieder.* Was heißt das? Sagt es mir.“

*Was du ihr zeigen kannst: ${[s.f.b_tomek && 'Tomeks Zustand', s.f.b_graufieber && 'Corvins Zeitmagie-Spur', s.f.b_zeugen && 'Hannes Bericht', s.f.b_glas && 'das Stundenglas', s.f.wein_erkannt && 'was du im Wein gespürt hast', s.f.kelch && 'Liane und den Kelch', s.f.wissen_ritual && 'das Geständnis des Spions', s.f.b_liste && 'das Lieferbuch mit ihrer Unterschrift'].filter(Boolean).join(', ') || 'kaum etwas'}.*`,
    opts: [
      { l: 'Ihr alles zeigen und erzählen, was ihr habt', roll: { k: 'Überzeugen', dc: 15, adv: s => proofs(s) + (s.f.kelch ? 1 : 0) + (s.f.wissen_ritual ? 1 : 0) >= 2, ok: 'v_ok', fail: 'v_no' } },
      { l: 'Maelis sprechen lassen', roll: { who: 'Maelis', k: 'Überzeugen', dc: 15, adv: s => proofs(s) + (s.f.kelch ? 1 : 0) + (s.f.wissen_ritual ? 1 : 0) >= 2, ok: 'v_ok', fail: 'v_no' } },
      { l: '„Nimm Tomek und verlass das Kaiviertel. Heute noch.“', to: 'v_flucht' }
    ]
  },
  v2_raus: {
    t: 'Die Wache', time: 'Tag 18, Mittag · Hafenamt',
    enter: s => inc(s, 'gewarnt'),
    text: `Gellan Tarr glaubt dir kein Wort. Er klatscht in die Hände, und zwei Hafenwachen kommen mit gesenkten Speeren herein. „Hinaus, Drow.“

Draußen sieht Maelis dich an. „Er wird es Orsolan erzählen.“

„Soll er“, sagt Brannoc. „Dann weiß er wenigstens, dass wir noch da sind.“`,
    opts: [{ l: 'Zurück', to: 'd1' }]
  },
  nestra2: {
    t: 'Beweise', time: 'Tag 18, Vormittag · Wasserbaron-Halle',
    enter: s => { if (nestraScore(s) >= 3) on(s, 'soldaten'); },
    text: s => nestraScore(s) >= 3 ? `Nestra Ruthiol breitet alles vor sich aus, was ihr mitgebracht habt. Sie liest. Sie fragt. Sie liest noch einmal.

Dann steht sie auf und geht ans Fenster, zum fernen Uhrturm.

„Das genügt“, sagt sie. „Ich schreibe Euch einen Befehl. Sechs Mann der Stadtwache, unter Feldwebel Brühl, morgen Nacht zu Eurer Verfügung. Wenn ich mich in Euch täusche, Drow, bin ich meinen Sitz los. Und Ihr Euren Kopf.“

Sie siegelt das Schreiben mit Wachs und reicht es dir. „Bringt ihn mir lebend, wenn Ihr könnt.“` : `Nestra Ruthiol hört zu und sieht sich an, was ihr habt.

„Es wird mehr“, sagt sie. „Aber es ist noch nicht genug. Orsolan hat Freunde in meinem Rat. Wenn ich einen Befehl gegen ihn schreibe und er vor Gericht lacht, bin ich meinen Sitz los, und er wird vorsichtiger.“

Sie beugt sich vor. „Bringt mir sein Buch. Oder eines seiner Gläser. Oder die Schreiberin. Morgen früh höre ich Euch wieder an.“`,
    opts: [{ l: 'Zurück', to: 'd1' }]
  },

  /* ================= ORSOLANS ABEND ================= */
  d2: {
    t: 'Orsolans Abend', time: 'Tag 18, ~20:00 · Pier der Gezeitenuhr',
    text: s => `Kutschen halten vor dem Pier. Damen in Seide, Herren mit Goldketten steigen aus, und alle sehen ein wenig zu jung aus für ihre Hände. Aus dem Salon dringen Musik und Lachen. Durch die Fenster siehst du rote Gläser im Kerzenlicht.

${s.f.koeder_geliefert ? 'Ein Karren mit sechs Fässern wird gerade an der Seitentür abgeladen. Deine Fässer.' : ''}

Zwei Messinghunde laufen auf dem Pier Streife. Unter dem Pier rauscht der Fluss durch den Radkanal. Die Bibliothek im ersten Stock ist dunkel.

${s.f.losung ? 'Du kennst die Losung: *Die Stunde kehrt heim.*' : ''}`,
    opts: [
      { l: 'Durch den Radkanal unter dem Pier', if: s => s.f.plaene, roll: { k: 'Athletik', dc: 13, ok: 'b1', fail: 'b_kanal' } },
      { l: 'Mit der Losung als Gäste durch die Seitentür', if: s => s.f.losung, to: 'b1_gast' },
      { l: 'Nibbet soll das Schloss der Seitentür knacken', roll: { who: 'Nibbet', k: 'Diebeswerkzeug', dc: 15, ok: 'b1', fail: 'b_alarm' } },
      { l: 'Brannoc und Maelis lenken ab, du kletterst die Fassade hoch', roll: { k: 'Akrobatik', dc: 14, ok: 'b1', fail: 'b_alarm' } }
    ]
  },
  b_kanal: {
    t: 'Gegen die Strömung', time: 'Tag 18, ~20:30 · Radkanal',
    enter: s => { const r = YB.roll('2d6'); s.hp = Math.max(1, s.hp - r.t); s._kanal = r; inc(s, 'gewarnt'); },
    text: s => `Das Wasser ist eiskalt. Die Strömung reißt dich gegen das Wasserrad, eine Schaufel trifft dich in die Seite. *(2W6 [${(s._kanal || { d: [] }).d.join(', ')}] = ${(s._kanal || {}).t} Wuchtschaden, du hast noch ${s.hp} TP.)*

Du ziehst dich keuchend in die Grube unter den Zahnrädern. Irgendwo über dir hat ein Messinghund das Platschen gehört und bellt metallisch. Dann wird es wieder still. Saria und Nibbet folgen dir an deinem Seil.

Eine eiserne Leiter führt nach oben.`,
    opts: [{ l: 'Die Leiter hinauf zur Bibliothek', to: 'b1' }]
  },
  b1_gast: {
    t: 'Die Stunde kehrt heim', time: 'Tag 18, ~20:30 · Seitentür',
    enter: s => on(s, 'gast'),
    text: `Ein Diener in Grau öffnet die Seitentür einen Spalt. „Die Stunde kehrt heim“, sagst du. Er sieht dich an, deine Haut, deine Augen. Dann tritt er zur Seite. Wer die Losung kennt, gehört zum Haus.

Im Salon lachen die Gäste. Ein Herr mit Goldkette sieht dich und lässt beinahe sein Glas fallen. Niemand hält dich auf. Die Messingtreppe nach oben ist offen, das Gitter heute Abend nicht verschlossen.`,
    opts: [{ l: 'Hinauf in die Bibliothek', to: 'b1' }]
  },
  b1: {
    t: 'Die Bibliothek', time: 'Tag 18, ~20:45 · Erster Stock',
    text: s => s.seen.b1 > 1 ? `Du stehst wieder zwischen den Regalen. Von unten dringt Musik herauf. Die Zeit läuft.` : `Die Bibliothek riecht nach Leder, Staub und Lampenöl. Regale bis zur Decke, eine Leiter auf Schienen, Sternkarten an den Wänden. Durch den Boden hörst du gedämpft die Musik aus dem Salon. Über dir, durch die Decke, das langsame Schlagen der Zahnräder.

Am Fenster steht ein schwerer Schreibtisch aus dunklem Holz. Auf seinem Deckel glimmt eine feine Glyphe aus silbernem Licht. Das Schloss ist aus Messing und hat die Form eines Zifferblatts.

Auf einem Lesepult daneben liegen lose Blätter voller Formeln und Zeichnungen, mit Orsolans enger Handschrift.

Eine Wendeltreppe führt weiter nach oben, zur Werkstatt und zur Uhrkammer.`,
    opts: [
      { l: 'Corvin die Notizen auf dem Lesepult lesen lassen', once: 1, roll: { who: 'Corvin', k: 'Nachforschungen', dc: 13, ok: 'b_notizen', fail: 'b_notizen_no' } },
      { l: 'Corvin entschärft die Glyphe, dann knackt Nibbet das Schloss', if: s => !s.f.b_buch, roll: { who: 'Corvin', k: 'Arkane Kunde', dc: 14, adv: s => !!s.f.gast, ok: 'b_schloss', fail: 'b_alarm' } },
      { l: 'Den Schreibtisch mit Gewalt aufbrechen', if: s => !s.f.b_buch, set: s => on(s, 'b_buch'), to: 'b_alarm' },
      { l: 'Leise hinauf zur Uhrkammer schleichen', once: 1, roll: { k: 'Heimlichkeit', dc: 15, adv: s => !!s.f.gast, ok: 'b_hoch', fail: 'b_alarm' } },
      { l: 'Mit dem Messingbuch verschwinden', if: s => s.f.b_buch, to: 'd3' }
    ]
  },
  b_notizen: {
    t: 'Das Rückfenster', time: 'Tag 18 · Bibliothek',
    enter: s => on(s, 'paradox', 'koeder_idee', 'wissen_ritual'),
    text: `Corvin blättert, und mit jedem Blatt wird er stiller.

„Der Zeitkessel“, flüstert er. „Er verbrennt Feueressenz, um die Uhr rückwärts zu treiben. Bei Neumond, eine Stunde lang. Vierzig Jahre aus dem ganzen Kaiviertel. Damit öffnet er ein *Rückfenster*. In die Nacht, als der Turm brannte.“

Er zeigt auf eine Randnotiz, mehrfach unterstrichen: *Asche erstickt den Kessel. Niemals toten Staub einfüllen.*

Dann wird er blass. Er legt ein letztes Blatt hin, eine Rechnung, immer wieder durchgestrichen und neu begonnen. „Er hat es selbst ausgerechnet. Wenn er durch das Fenster geht, kann er nicht mehr zurück. Und Liane …“ Corvin schluckt. „Die Krankheit, an der sie starb, war vor dem Brand. Er kann sie nicht retten. Er kann nur dabei sein, wenn sie wieder stirbt. Er weiß es. Er hat die Zahlen nur nicht glauben wollen.“`,
    opts: [{ l: 'Weiter', to: 'b1' }]
  },
  b_notizen_no: {
    t: 'Formeln', time: 'Tag 18 · Bibliothek',
    enter: s => on(s, 'koeder_idee'),
    text: `Corvin blättert hastig. Formeln, Mondphasen, Zeichnungen eines Kessels. „Zu viel“, murmelt er. „Ich bräuchte eine Nacht dafür.“

Nur eine Randnotiz springt ihm ins Auge, mehrfach unterstrichen: *Asche erstickt den Kessel. Niemals toten Staub einfüllen.*

Er sieht dich an. „Toter Staub. Wie in unseren Gefäßen.“`,
    opts: [{ l: 'Weiter', to: 'b1' }]
  },
  b_schloss: {
    t: 'Die Glyphe erlischt', time: 'Tag 18 · Bibliothek',
    text: `Corvin hält die Hände über die Glyphe und murmelt. Die silbernen Linien flackern, verblassen und gehen aus wie eine Kerze im Wind.

Nibbet kniet schon vor dem Zifferblattschloss, zwei Dietriche zwischen den Zähnen. „Hübsch“, murmelt er. „Zwölf Stifte. Ein Uhrmacher eben.“`,
    opts: [{ l: 'Nibbet arbeiten lassen', roll: { who: 'Nibbet', k: 'Diebeswerkzeug', dc: 15, ok: 'b_buch_ok', fail: 'b_alarm' }, set: s => on(s, 'b_buch') }]
  },
  b_buch_ok: {
    t: 'Das Messingbuch', time: 'Tag 18 · Bibliothek',
    enter: s => on(s, 'b_buch'),
    text: `Mit einem leisen Klicken springt die Schublade auf. Darin liegt ein Buch mit Deckeln aus Messing, schwer wie ein Ziegelstein.

Du schlägst es auf. Namen, Daten, Zahlen. *Gellan Tarr, Hafenmeister: 6 Jahre. Gegenleistung: Kähne ohne Kontrolle.* *Lady M. Ashill: 2 Jahre. Schulden übernommen. Gegenleistung: roter Staub.* Ratsherren, Händler, eine Priesterin. Hinter jedem Namen eine Zahl in Jahren und eine Gegenleistung.

Ganz hinten, auf einer eigenen Seite: *Ernte Kaiviertel, nach Gassen.* Fischergasse: 31 Jahre. Am Pier: 58 Jahre. Darunter, mit zitternder Hand: *Bei Neumond: 40 Jahre je Seele. Dann ist es genug.*

Nibbet pfeift leise durch die Zähne. „Die Hand wird sich die Finger danach lecken.“`,
    opts: [{ l: 'Weiter', to: 'b1' }]
  },
  b_hoch: {
    t: 'Die Uhrkammer', time: 'Tag 18 · Oberster Stock',
    enter: s => on(s, 'koeder_idee', 'kammer_gesehen'),
    text: `Du gleitest die Wendeltreppe hinauf, vorbei an der Werkstatt, wo in Käfigen Messinghunde ticken und schlafen. Ganz oben öffnet sich die Uhrkammer.

Zahnräder, so groß wie Mühlsteine, drehen sich langsam. Ein Pendel, lang wie ein Mast, schwingt durch die Dunkelheit. In der Mitte steht ein Kessel aus Messing, bauchig wie eine Glocke, voll mit silbrigem Wasser, das ohne Feuer kocht. Rohre führen von ihm in die Zahnräder.

An den Wänden: Regale. Darauf stehen Gläser, geformt wie Sanduhren, Dutzende, vielleicht vierzig. In jedem rieselt bernsteinfarbenes Licht. Im Halbdunkel klingt es, als würden viele Menschen gleichzeitig atmen.

Neben dem Kessel steht eine Gestalt aus Messing, drei Meter groß, regungslos. Ein Wächter. Seine Augen sind dunkel. Noch.`,
    opts: [
      { l: 'Ein Stundenglas vom Regal nehmen', if: s => !s.f.b_glas, roll: { k: 'Fingerfertigkeit', dc: 12, ok: 'b_hoch_glas', fail: 'b_alarm' } },
      { l: 'Leise zurück in die Bibliothek', to: 'b1' }
    ]
  },
  b_hoch_glas: {
    t: 'Ein Jahr in der Hand', time: 'Tag 18 · Uhrkammer',
    enter: s => on(s, 'b_glas'),
    text: `Du nimmst ein Glas vom Regal. Es ist warm wie eine Hand, und das Licht darin rieselt schneller, als hätte es Angst. Der Wächter regt sich nicht.

Später wird Corvin sagen: ein **Stundenglas**. Ein Stück gestohlener Lebenszeit. Ein Beweis, den man anfassen kann.`,
    opts: [{ l: 'Zurück in die Bibliothek', to: 'b1' }]
  },
  b_alarm: {
    t: 'Alarm', time: 'Tag 18 · Haus der Gezeitenuhr',
    text: `Ein schriller Ton, wie eine Dampfpfeife, geht durch das ganze Haus. Unten im Salon verstummt die Musik.

Die Wendeltreppe herunter kommen Messinghunde, tickend und mit grün glühenden Augen.`,
    combat: {
      foeInit: 2,
      foes: s => [HOUND(1), HOUND(2)].concat(s.n.gewarnt >= 2 ? [SPY(1)] : []).concat(s.n.gewarnt >= 4 ? [HOUND(3)] : []),
      win: 'b_flucht', lose: 'b_lose', after: s => { s.xp += 150; }
    }
  },
  b_flucht: {
    t: 'Durch das Fenster', time: 'Tag 18, ~21:30 · Pier',
    enter: s => inc(s, 'gewarnt'),
    text: s => `Der letzte Hund bricht zusammen. Von unten hörst du schwere Schritte auf der Treppe und eine weiche Stimme, die ruft: „Ruhe, meine Gäste, nur ein Kurzschluss im Uhrwerk!“

${s.f.b_buch ? 'Nibbet hat das Messingbuch unter dem Arm.' : 'Für das Buch ist keine Zeit mehr.'} Ihr springt aus dem Fenster der Bibliothek in den Fluss und lasst euch vom Wasser bis zum Nordkai treiben.`,
    opts: [{ l: 'Zurück in den Aal', to: 'd3' }]
  },
  b_lose: {
    t: 'Kaltes Wasser', time: 'Tag 18, Nacht · Nordkai',
    enter: s => inc(s, 'gewarnt', 2),
    text: s => `Du kommst am Kai zu dir, auf nassen Planken. Saria hat dich aus dem Fluss gezogen. Maelis' Hände leuchten silbern auf deiner Brust.

„Wir sind durchs Fenster“, sagt Nibbet. ${s.f.b_buch ? 'Er klopft auf seine Weste. „Mit dem Buch.“' : '„Ohne das Buch. Tut mir leid.“'}`,
    opts: [{ l: 'Zurück in den Aal', to: 'd3' }]
  },
  d3: {
    t: 'Was mit dem Buch geschieht', time: 'Tag 18, Nacht · Gekenterter Aal',
    text: s => s.f.b_buch ? `Das Messingbuch liegt auf dem Tisch in eurem Zimmer. Niemand rührt es an.

„Rielle hat uns die Pläne gegeben“, sagt Nibbet. „Ich habe ihr das Buch versprochen. Ich halte meine Versprechen.“

„Die Baronin braucht es als Beweis“, sagt Maelis. „Ohne das Buch kein Befehl, keine Wachen.“

„Und mit dem Buch kann die Hand halb Yartar erpressen“, sagt Brannoc.

Corvin hat schon Papier und Feder herausgeholt. „Ich könnte eine Abschrift machen. Bis zum Morgen. Aber nur einer bekommt das Original.“` : `Ihr habt das Messingbuch nicht. Rielle wird enttäuscht sein.

Corvin starrt ins Kerzenlicht. „Dann müssen die anderen Beweise reichen.“`,
    opts: [
      { l: 'Das Original an Rielle, die Abschrift an die Baronin', if: s => s.f.b_buch && s.f.hand, set: s => on(s, 'hand_hilft', 'buch_kopie'), to: 'd3_rielle' },
      { l: 'Das Original an die Baronin, Nibbet soll Rielle die Abschrift schmackhaft machen', if: s => s.f.b_buch && s.f.hand, roll: { who: 'Nibbet', k: 'Täuschen', dc: 14, ok: 'd3_kopie_ok', fail: 'd3_kopie_no' } },
      { l: 'Rielle bekommt nichts. Das Buch geht an die Baronin.', if: s => s.f.b_buch && s.f.hand, set: s => on(s, 'hand_feind'), to: 'd3_bruch' },
      { l: 'Schlafen. Morgen ist Neumond.', if: s => !s.f.b_buch || !s.f.hand, to: 'x1' }
    ]
  },
  d3_rielle: {
    t: 'Ein gehaltenes Wort', time: 'Tag 18, Nacht · Nordkai',
    text: `Kurz vor Morgengrauen legt Nibbet das Messingbuch auf Rielles Fischölstand. Sie streicht über den Deckel wie über eine Katze.

„Die Hand vergisst nicht“, sagt sie. „Weder Schulden noch Gefälligkeiten.“ Sie sieht dich an, über Nibbets Kopf hinweg. „Morgen Nacht, wenn die Uhr anfängt, sind meine Leute in den Gassen am Pier. Wir holen die Alten und die Kinder heraus.“

Corvins Abschrift ist sauber und vollständig. Ob sie für die Baronin genügt, wird sich zeigen.`,
    opts: [{ l: 'Schlafen. Morgen ist Neumond.', to: 'x1' }]
  },
  d3_kopie_ok: {
    t: 'Nibbets Zunge', time: 'Tag 18, Nacht · Nordkai',
    enter: s => on(s, 'hand_hilft'),
    text: `„Das Original geht ans Gericht“, sagt Nibbet zu Rielle. „Dann sind alle Namen darin öffentlich, und jeder, der darin steht, wird *dich* fürchten, weil du die Abschrift hast und weißt, wer noch nicht verhaftet wurde.“

Rielle denkt lange nach. Dann lacht sie. „Kleiner Mann, du bist zu klug für einen Gnom.“ Sie nimmt die Abschrift. „Morgen Nacht sind meine Leute in den Gassen am Pier. Wir holen die Alten und die Kinder heraus.“`,
    opts: [{ l: 'Schlafen. Morgen ist Neumond.', to: 'x1' }]
  },
  d3_kopie_no: {
    t: 'Kalte Augen', time: 'Tag 18, Nacht · Nordkai',
    enter: s => on(s, 'hand_kalt'),
    text: `Rielle nimmt die Abschrift und blättert. Dann sieht sie Nibbet an.

„Eine Abschrift ist ein Blatt Papier“, sagt sie. „Ein Original ist eine Waffe. Du hast mir eine Waffe versprochen und bringst mir Papier.“ Sie steckt die Abschrift trotzdem ein. „Wir sind quitt, Gnom. Mehr nicht.“

Nibbet ist den ganzen Weg zurück still.`,
    opts: [{ l: 'Schlafen. Morgen ist Neumond.', to: 'x1' }]
  },
  d3_bruch: {
    t: 'Ein gebrochenes Wort', time: 'Tag 18, Nacht · Gekenterter Aal',
    text: `Nibbet sieht dich lange an. „Ich habe ihr mein Wort gegeben“, sagt er. „Nicht du. Ich.“

Er dreht sich zur Wand und sagt den Rest der Nacht nichts mehr.

Am Morgen ist an der Hintertür des Aals ein neues Kreidezeichen: eine Hand mit vier Fingern, durchgestrichen.`,
    opts: [{ l: 'Morgen ist Neumond', to: 'x1' }]
  },

  /* ================= TAG 19 ================= */
  x1: {
    t: 'Der letzte Tag', time: 'Tag 19, Morgen · Wasserbaron-Halle', day: 19, state: 1,
    enter: s => { rest(s); const sc = nestraScore(s); if (s.f.b_buch && !s.f.buch_kopie) on(s, 'tarr_weg'); if (sc >= 3) on(s, 'soldaten'); },
    text: s => `*Lange Rast: TP, Fokus, Trefferwürfel und Tagesfähigkeiten sind wieder voll.*

Heute Nacht ist Neumond. Am Himmel ist kein Mond mehr zu sehen, nur ein grauer Morgen über dem Fluss.

${s.f.soldaten ? `Nestra Ruthiol liest, was ihr bringt. ${s.f.b_buch && !s.f.buch_kopie ? 'Beim Messingbuch wird sie bleich. „Gellan Tarr“, sagt sie. „Und drei meiner Ratsherren.“ Sie schickt sofort Wachen zum Hafenamt.' : ''} Dann schreibt sie.

„Sechs Mann der Stadtwache unter Feldwebel Brühl, heute Nacht zu Eurer Verfügung“, sagt sie und siegelt. „Wenn ich mich in Euch täusche, Drow, bin ich meinen Sitz los. Bringt ihn mir lebend, wenn Ihr könnt.“` : `Nestra Ruthiol hört euch an. ${nestraScore(s) >= 1 ? 'Sie zögert lange.' : 'Sie schüttelt den Kopf.'}`}`,
    opts: [
      { l: 'Maelis soll die Baronin um Wachen bitten', if: s => !s.f.soldaten && nestraScore(s) >= 1, roll: { who: 'Maelis', k: 'Überzeugen', dc: 15, adv: s => nestraScore(s) >= 2, ok: 'x1_ja', fail: 'x1_nein' } },
      { l: 'Ohne Wachen weitermachen', if: s => !s.f.soldaten, to: 'x1_nein' },
      { l: 'Zum Aal: Vorbereitung für die Nacht', if: s => s.f.soldaten, to: 'x2' }
    ]
  },
  x1_ja: {
    t: 'Ein Befehl', time: 'Tag 19 · Wasserbaron-Halle',
    enter: s => on(s, 'soldaten'),
    text: `Maelis spricht von Tomek, von Hanne, von der Witwe Marten, die nicht mehr aufgewacht ist. Die Baronin sieht lange aus dem Fenster.

„Gut“, sagt sie. „Sechs Mann unter Feldwebel Brühl. Wenn ich mich in Euch täusche, bin ich meinen Sitz los. Bringt ihn mir lebend, wenn Ihr könnt.“`,
    opts: [{ l: 'Zum Aal: Vorbereitung für die Nacht', to: 'x2' }]
  },
  x1_nein: {
    t: 'Allein', time: 'Tag 19 · Wasserbaron-Halle',
    text: `„Ich kann Euch keine Wachen geben“, sagt die Baronin. „Nicht gegen Orsolan, nicht mit dem, was Ihr habt.“ Sie senkt die Stimme. „Aber ich werde heute Nacht nicht schlafen. Wenn Ihr recht habt und lebt, kommt zu mir.“

Draußen spuckt Brannoc auf das Pflaster. „Dann eben wir.“`,
    opts: [{ l: 'Zum Aal: Vorbereitung für die Nacht', to: 'x2' }]
  },
  x2: {
    t: 'Die Nacht vor der Stunde', time: 'Tag 19, Abend · Gekenterter Aal', state: 1,
    text: s => `Ihr sitzt ein letztes Mal zusammen im Zimmer zum Fluss. Mutter Ossa hat ungefragt eine Kanne Tee und einen ganzen Laib Brot hingestellt.

Brannoc ölt sein Kettenhemd. Saria zählt Pfeile. Nibbet ${s.f.hand_feind ? 'sitzt allein am Fenster.' : 'bricht das Brot und verteilt es, ein Stück für jeden, auch für Asche und Bolzen.'} Maelis betet leise zu einem Mond, den heute niemand sehen kann.

Corvin hält den silbernen Kelch in den Händen. ${s.f.koeder_idee ? '„Wir haben noch tote Asche aus Blacksoil“, sagt er. „Wenn wir sie in den Kessel schütten, erstickt er. Dann läuft die Uhr nicht weiter rückwärts.“' : '„Der Kessel ist das Herz der Uhr“, sagt er. „Wenn wir ihn zerstören, ist es vorbei.“'} Er sieht dich an. „Und wenn wir mit ihm reden müssen … Liane ist das Einzige, was er noch hört.“

${s.f.hand_hilft || s.f.hand_respekt ? 'Ein Junge mit einem Fischkorb bringt eine Botschaft: *Die Hand ist bereit. Rielle.*' : ''}

Die Gezeitenuhr schlägt dreizehn Mal. Die Schläge sind so lang, dass zwischen ihnen niemand atmet.`,
    de: 'Was sagt Xaelith in dieser Nacht zu seinen Gefährten? (zwei bis vier Sätze)',
    opts: [
      { l: 'Mit den Wachen durch das Haupttor', if: s => s.f.soldaten, to: 'z1_tor' },
      { l: 'Durch den Radkanal unter dem Pier', if: s => s.f.plaene, roll: { k: 'Athletik', dc: 13, adv: true, ok: 'z1_kanal', fail: 'z1_kanal_no' } },
      { l: 'Vesna öffnet euch die Seitentür', if: s => s.f.vesna_verb, to: 'z1_vesna' },
      { l: 'Offen an die Tür klopfen und hineingehen', if: s => !s.f.soldaten, to: 'z1_tor' }
    ]
  },
  z1_tor: {
    t: 'Das Haupttor', time: 'Tag 19, ~23:40 · Haus der Gezeitenuhr',
    text: s => s.f.soldaten ? `Feldwebel Oskar Brühl und sechs Wachen marschieren mit Fackeln über den Pier. Brühl hält das gesiegelte Schreiben der Baronin hoch wie ein Schild. „Im Namen der Wasserbarone von Yartar! Aufmachen!“

Er sieht dich von der Seite an. „Kapuze auf, Drow“, murmelt er. Dann, leiser: „Nein. Lass sie unten. Heute sollen sie sehen, wer kommt.“

Der Diener in Grau öffnet nicht. Brannoc tritt die Tür ein.` : `Du klopfst. Dreimal. Die Tür öffnet sich von selbst, lautlos, als hätte jemand gewartet.

Im Salon brennen alle Kerzen. Die Gäste sind fort. Auf dem Tisch stehen vier saubere Teetassen und ein Zettel in Orsolans Handschrift: *Kommt hinauf. Ich habe euch erwartet.*`,
    opts: [{ l: 'Hinauf zur Uhrkammer', to: 'z2' }]
  },
  z1_kanal: {
    t: 'Unter den Zahnrädern', time: 'Tag 19, ~23:40 · Radkanal',
    enter: s => on(s, 'von_unten'),
    text: `Diesmal kennst du die Strömung. Du gleitest unter dem Wasserrad hindurch, ziehst dich in die Grube und spannst das Seil für die anderen. Einer nach dem anderen kommen sie nach, nass und frierend. Bolzen schüttelt sich, Asche nicht.

Über euch dreht sich das Uhrwerk. Es dreht sich anders als gestern. Langsamer. Und rückwärts.

Ihr steigt die eiserne Leiter hinauf, vorbei an Bibliothek und Werkstatt, bis unter die Uhrkammer. Niemand hat euch gesehen.`,
    opts: [{ l: 'In die Uhrkammer', to: 'z2' }]
  },
  z1_kanal_no: {
    t: 'Die Schaufel', time: 'Tag 19, ~23:40 · Radkanal',
    enter: s => { const r = YB.roll('2d6'); s.hp = Math.max(1, s.hp - r.t); s._kanal = r; },
    text: s => `Die Strömung ist stärker als gestern. Eine Schaufel des Wasserrads trifft dich in den Rücken. *(2W6 [${(s._kanal || { d: [] }).d.join(', ')}] = ${(s._kanal || {}).t} Wuchtschaden, du hast noch ${s.hp} TP.)*

Du ziehst dich keuchend in die Grube. Die anderen folgen am Seil. Über euch dreht sich das Uhrwerk langsam rückwärts.`,
    opts: [{ l: 'Die Leiter hinauf in die Uhrkammer', to: 'z2' }]
  },
  z1_vesna: {
    t: 'Die Seitentür', time: 'Tag 19, ~23:40 · Haus der Gezeitenuhr',
    text: `Die Seitentür öffnet sich, bevor du klopfst. Vesna steht da, blass, ohne Brosche, einen Stab aus dunklem Holz in der Hand.

„Tomek ist in Sicherheit“, sagt sie. „Er ist oben. Er weiß, dass ich nicht mehr komme. Er glaubt, ich habe Angst bekommen.“ Sie sieht zur Treppe. „Er hat noch nie gesehen, wie ich kämpfe.“

Sie führt euch die Wendeltreppe hinauf, vorbei an leeren Hundekäfigen.`,
    opts: [{ l: 'In die Uhrkammer', to: 'z2' }]
  },
  z2: {
    t: 'Die Uhrkammer', time: 'Tag 19, Mitternacht · Uhrkammer', day: 19.6,
    text: s => `Die Zahnräder drehen sich rückwärts. Das Pendel schwingt gegen den Takt, und mit jedem Schwung kreischt das Metall. In der Mitte glüht der **Zeitkessel**: Das silbrige Wasser kocht ${s.f.koeder_geliefert ? 'stotternd, mit dunklen Ascheschlieren, als würde es husten' : s.f.stein_weg ? 'rot, und mitten darin pulsiert dein Herzstein wie ein zweites Herz' : 'rot wie Glut'}. Auf den Regalen leuchten die Stundengläser, und jedes Mal, wenn das Pendel schwingt, leuchten sie heller.

Durch die Fenster siehst du die Dächer des Kaiviertels. In den Gassen gehen Lichter an. Jemand schreit.

**Ysmar Orsolan** steht am Kessel, die Hände auf einem Hebel aus Messing. Seine drei Taschenuhren laufen alle rückwärts. Neben ihm erwacht der **Messingwächter**, seine Augen glühen bernsteinfarben. ${!s.f.vesna_verb && !s.f.vesna_weg ? 'Vesna steht an der Treppe zur Uhrkammer, einen Stab in der Hand, und Tränen auf den Wangen. ' : ''}Zwei Messinghunde knurren.

Orsolan dreht sich nicht um.

„Eine Stunde“, sagt er. „Ich brauche nur eine Stunde. Dann ist sie wieder da. Dann war nichts von alldem nötig. Versteht ihr? *Nichts* davon wird je geschehen sein.“`,
    opts: [
      { l: 'Angreifen. Jetzt.', to: 'z_kampf' },
      { l: '„Du wirst sie nicht retten. Du wirst nur dabei sein, wenn sie wieder stirbt.“', roll: { k: 'Überzeugen', dc: 18, adv: s => !!(s.f.kelch || s.f.paradox), ok: 'ende_gnade', fail: 'z2_nein' } }
    ]
  },
  z2_nein: {
    t: 'Zu spät für Worte', time: 'Tag 19, Mitternacht · Uhrkammer',
    text: `Orsolan lacht. Es klingt wie Glas, das bricht.

„Ihr seid jung“, sagt er. „Auch du, Drow, mit deinen hundert Jahren. Ihr habt nie ein Kind begraben.“

Er legt den Hebel um. Die Uhr kreischt. Der Messingwächter setzt sich in Bewegung.`,
    opts: [{ l: 'Kämpfen', to: 'z_kampf' }]
  },

  /* ================= FINALE ================= */
  z_kampf: {
    t: 'Die rückwärts laufende Stunde', time: 'Tag 20, ~00:05 · Uhrkammer', day: 20,
    text: s => `*Die Uhr läuft rückwärts. Jede Runde nimmt sie dem Kaiviertel Jahre. Bei 40 Jahren ist das Ritual vollendet. Halte es auf: Besiege Orsolan, zerstöre den Zeitkessel${s.f.koeder_idee ? ', ersticke ihn mit totem Staub' : ''}, oder bring Orsolan mit Worten zur Vernunft.*${s.f.soldaten ? ' Brühls Wachen kämpfen an deiner Seite.' : ''}${s.f.vesna_verb ? ' Vesna kämpft an deiner Seite.' : ''}`,
    combat: {
      foeInit: 3,
      surprise: false,
      allies: s => ['Brannoc', 'Saria', 'Corvin', 'Maelis', 'Nibbet', 'Bolzen', 'Asche'].concat(s.f.soldaten ? ['Wachen'] : []).concat(s.f.vesna_verb ? ['Vesna'] : []),
      foes: s => {
        const f = [
          { n: 'Ysmar Orsolan', boss: 1, hp: 99, ac: 15, dex: 2, con: 2, tx: .3, at: [{ n: 'Chronoblitz', b: 7, d: '3d8', t: 'Energie', x: 2, magic: 1, adv: (s, C) => !!s.f.wein && C.round === 1 }] },
          { n: 'Messingwächter', hp: 85, ac: 17, dex: 0, con: 4, tx: .35, at: [{ n: 'Hieb', b: 7, d: '2d8+4', t: 'Wucht', x: 2 }, { n: 'Pendelschlag', save: 'GES', dc: 15, d: '3d10', t: 'Wucht', half: 1, recharge: 5 }] },
          Object.assign(HOUND(1), { tx: .3 }), Object.assign(HOUND(2), { tx: .3 })
        ];
        if (s.n.gewarnt >= 3) f.push(HOUND(3));
        if (!s.f.vesna_verb && !s.f.vesna_weg) f.push({ n: 'Vesna Krail', hp: 45, ac: 15, dex: 2, con: 1, tx: .3, flee: .4, at: [{ n: 'Feuerpfeil', b: 5, d: '2d10', t: 'Feuer', magic: 1 }] });
        f.push({ n: 'Zeitkessel', obj: 1, immStun: 1, hp: s.f.koeder_geliefert ? 30 : s.f.stein_weg ? 65 : 50, ac: 15, dex: -5, vul: ['Kälte', 'Wasser'], imm: ['Gift'], at: [], onDown: (s, C, a) => { C.special.kessel = 1; a.cLog('<b>Der Zeitkessel birst!</b> Silbriges Wasser ergießt sich über den Boden, die Zahnräder kreischen und stehen still. Die Stundengläser beginnen zu klirren. Orsolan schreit, als hätte man ihm das Herz herausgerissen.'); } });
        return f;
      },
      lair: (s, C, a) => {
        if (kOff(C)) return;
        const k = a.rnd(3);
        if (k < 3 && a.rnd(2) === 1) { const t = a.alive(C.allies)[a.rnd(a.alive(C.allies).length) - 1]; if (t) { const d = a.roll(k === 1 ? '2d8' : '3d10'); t.cur = Math.max(0, t.cur - d.t); a.cLog(`<i>Uhrkammer (Initiative 20): ${k === 1 ? 'Ein Zeitstrudel erfasst' : 'Das große Pendel trifft'} ${t.n}:</i> ${d.t} Schaden → ${t.cur}/${t.max}${t.cur ? '' : ' – kampfunfähig'}`); } return; }
        if (k === 1) {
          const r = a.atkRoll(a.SAVE.KON, false), ok = r.tot >= 14, d = a.roll('2d8'), dm = ok ? Math.floor(d.t / 2) : d.t;
          a.cLog(`<i>Uhrkammer (Initiative 20): Zeitstrudel!</i> Die Luft um dich flimmert, Jahre reißen an dir. KON-RW SG 14: W20 ${r.txt} ${a.sg(a.SAVE.KON)} = ${r.tot} → ${ok ? 'halber Schaden' : 'misslungen'}, 2W8 [${d.d.join(', ')}] = ${dm} nekrotisch`);
          if (s.hp > 0) a.xHit(dm, 'Nekrotisch', null, false);
        } else if (k === 2) {
          const adv = !!C.dodge, r = a.atkRoll(a.SAVE.GES, adv), ok = r.tot >= 14, d = a.roll('3d10'), dm = ok ? Math.floor(d.t / 2) : d.t;
          a.cLog(`<i>Uhrkammer (Initiative 20): Das große Pendel schwingt durch die Kammer!</i> GES-RW SG 14: W20 ${r.txt}${adv ? ' Vorteil' : ''} ${a.sg(a.SAVE.GES)} = ${r.tot} → ${ok ? 'halber Schaden' : 'voll getroffen'}, 3W10 [${d.d.join(', ')}] = ${dm} Wucht`);
          if (s.hp > 0) a.xHit(dm, 'Wucht', null, false);
          const t = a.alive(C.allies)[a.rnd(a.alive(C.allies).length) - 1]; if (t) { const d2 = a.roll('3d10'); const dd = Math.floor(d2.t / 2); t.cur = Math.max(0, t.cur - dd); a.cLog(`Das Pendel streift auch ${t.n}: ${dd} Schaden → ${t.cur}/${t.max}`); }
        } else {
          C.react = 0; a.cLog('<i>Uhrkammer (Initiative 20): Zeitstille.</i> Für einen Herzschlag steht alles still. Du verlierst deine Reaktion in dieser Runde.');
        }
      },
      legend: (s, C, a) => {
        const o = C.foes[0]; if (!o.cur || kOff(C)) return;
        if (s.hp > 0 && a.rnd(3) === 1) {
          const dis = C.dodge || C.dark > 0, r = a.atkRoll(7, false, dis), hit = r.crit || (!r.fum && r.tot >= s.ac);
          if (!hit) { a.cLog(`<i>Legendäre Aktion – Zeitruck:</i> Orsolan springt einen Herzschlag zurück und feuert einen Chronoblitz auf dich: W20 ${r.txt}${dis ? ' Nachteil' : ''} +7 = ${r.tot} → verfehlt`); return; }
          const d = a.roll('3d8', r.crit ? 2 : 1); a.cLog(`<i>Legendäre Aktion – Zeitruck:</i> Chronoblitz auf dich: W20 ${r.txt}${dis ? ' Nachteil' : ''} +7 = ${r.tot} → Treffer, 3W8 [${d.d.join(', ')}] = ${d.t} Energie`); a.xHit(d.t, 'Energie', o, false);
        } else {
          const t = a.alive(C.allies)[a.rnd(a.alive(C.allies).length) - 1]; if (!t) return; const d = a.roll('3d8'); t.cur = Math.max(0, t.cur - d.t); a.cLog(`<i>Legendäre Aktion – Zeitruck:</i> Chronoblitz auf ${t.n}: ${d.t} Energie → ${t.cur}/${t.max}${t.cur ? '' : ' – kampfunfähig'}`);
        }
      },
      roundEnd: (s, C, a) => {
        if (kOff(C)) return;
        const rate = s.f.stein_weg && !s.f.koeder_geliefert ? 6 : s.f.koeder_geliefert ? 3 : 4;
        C.years = (C.years || 0) + rate;
        const msg = C.years < 12 ? 'In den Gassen am Pier gehen Lichter an. Menschen wachen auf und fühlen sich müde.' : C.years < 24 ? 'Unten am Kai schreit jemand. Haare werden weiß, Hände werden fleckig.' : C.years < 36 ? 'Das Kaiviertel stöhnt. Alte Menschen schlafen ein und wachen nicht mehr auf.' : 'Die Stundengläser glühen wie kleine Sonnen. Fast vollendet.';
        a.cLog(`<div class="timer">Die Uhr läuft rückwärts: <b>${C.years} von 40 Jahren</b> geerntet. ${msg}${s.f.hand_hilft || s.f.hand_respekt ? ' Rielles Leute tragen Kinder und Alte aus den Gassen.' : ''}</div>`);
        if (C.years >= 40) C.forceEnd = 'ende_fail';
      },
      status: (s, C) => `Rückwärts: <b>${C.years || 0}/40 Jahre</b> · Zeitkessel: ${C.special.kessel ? 'zerstört' : C.special.choked ? 'erstickt' : 'arbeitet'}`,
      actions: [
        {
          l: 'Toten Staub in den Zeitkessel schütten (Akrobatik SG 12)', if: (s, C) => s.f.koeder_idee && !kOff(C),
          use: (s, C, a) => {
            const r = a.check({ k: 'Akrobatik', dc: 12 }); a.cLog('<b>Xaelith</b> springt zwischen den Zahnrädern zum Kessel:<br>' + r.html);
            if (r.ok) { C.special.choked = 1; const k = C.foes.find(f => f.obj); k.ac = 10; a.cLog('<b>Du kippst die Asche aus Blacksoil in den Kessel.</b> Das silbrige Wasser hustet, wird grau und schwer. Das Glühen erlischt. Die Zahnräder stocken, das Pendel bleibt hängen. <i>Die Uhr läuft nicht mehr rückwärts.</i> Orsolan brüllt.'); }
            else { const d = a.roll('2d6'); a.cLog(`Ein Zahnrad erwischt dich: 2W6 [${d.d.join(', ')}] = ${d.t} Wucht.`); a.xHit(d.t, 'Wucht', null, false); }
          }
        },
        {
          l: 'Mit Orsolan reden (Überzeugen)', if: (s, C) => C.foes[0].cur > 0 && C.special.talk !== C.round,
          use: (s, C, a) => {
            C.special.talk = C.round; const o = C.foes[0];
            const dc = o.cur <= o.max / 2 || kOff(C) ? 15 : 18;
            const r = a.check({ k: 'Überzeugen', dc, adv: !!(s.f.kelch || s.f.paradox) });
            a.cLog(`<b>Xaelith</b> spricht zu Orsolan${s.f.kelch ? ', Corvin hält den Kelch hoch' : ''}${s.f.paradox ? ', und du sagst ihm, was in seinen eigenen Rechnungen steht' : ''}:<br>` + r.html);
            if (r.ok) C.forceEnd = 'ende_gnade'; else a.cLog('Orsolan schüttelt den Kopf. „Noch nicht. Noch eine Stunde.“');
          }
        }
      ],
      winIf: (s, C) => C.foes[0].cur === 0,
      win: 'ende_sieg', lose: 'ende_fail',
      after: s => { s.xp += 1000; }
    }
  },

  /* ================= ENDEN ================= */
  ende_gnade: {
    t: 'Für Liane', time: 'Tag 20, ~00:15 · Uhrkammer',
    enter: s => on(s, 'ende_gnade'),
    text: s => `Orsolan lässt den Hebel los.

Corvin geht zu ihm, langsam, und legt ihm den silbernen Kelch in die Hände. Orsolan hält ihn, wie man ein schlafendes Kind hält.

„Sie wollte immer Milch mit Honig daraus trinken“, sagt er. Dann sieht er die Stundengläser an, Reihe um Reihe, jedes ein gestohlenes Stück von jemandem. „Ich habe es gewusst“, flüstert er. „Ich habe es immer gewusst.“

Er hebt seinen Stab und schlägt das erste Glas vom Regal. Es zerspringt, und bernsteinfarbenes Licht fliegt wie ein Schwarm Funken durch das Fenster hinaus, über die Dächer. Dann das nächste. Und das nächste.

Mit jedem Glas wird Orsolan älter. Seine Haare werden weiß, seine Haut dünn wie Papier, seine Hände zittern. Als das letzte Glas zerbricht, ist er so alt, wie er wirklich ist: hundertzehn Jahre.

Unten im Kaiviertel wacht Hanne auf und weint, weil ihr Gesicht wieder ihr eigenes ist.

Orsolan sinkt neben dem erkalteten Kessel zu Boden, den Kelch an der Brust. „Edda“, sagt er zu Corvin. „Sag ihr, es tut mir leid.“`,
    opts: [
      { l: 'Bei ihm bleiben, bis es vorbei ist', set: s => on(s, 'orsolan_friedlich'), to: 'epilog' },
      { l: 'Maelis soll ihn heilen. Er soll vor Gericht stehen.', set: s => on(s, 'orsolan_gericht'), to: 'epilog' }
    ]
  },
  ende_sieg: {
    t: 'Der Uhrmacher fällt', time: 'Tag 20, ~00:20 · Uhrkammer',
    text: s => `Orsolan bricht zusammen. Seine drei Taschenuhren bleiben gleichzeitig stehen. Das Pendel schwingt aus, die Zahnräder knirschen und stehen still. Die Uhr läuft nicht mehr.

Er liegt auf dem Rücken und atmet flach. Blut auf seinem Silberbart. Er sieht zu den Stundengläsern hinauf. „Fast“, flüstert er. „Fast.“

Dein Schwert ist über seiner Kehle. Maelis steht hinter dir. Corvin hält den Kelch so fest, dass seine Finger weiß sind.

In Graymoor hast du einen Werwolf vor dem ganzen Dorf gerichtet. Hier liegt ein alter Mann, der seine Tochter nicht loslassen konnte.`,
    opts: [
      { l: 'Ihn töten. Er hat ein ganzes Viertel bestohlen.', set: s => on(s, 'orsolan_tot'), to: 'ende_glaeser' },
      { l: 'Ihn fesseln und der Baronin übergeben', set: s => on(s, 'orsolan_gericht'), to: 'ende_glaeser' },
      { l: 'Corvin entscheiden lassen. Es ist seine Großmutter.', set: s => on(s, 'corvin_entscheidet'), to: 'ende_corvin' }
    ]
  },
  ende_corvin: {
    t: 'Corvins Wahl', time: 'Tag 20, ~00:25 · Uhrkammer',
    enter: s => on(s, 'orsolan_gericht'),
    text: `Corvin kniet sich neben Orsolan. Lange sagt er nichts.

„Ich bin hierhergekommen, um dich zu töten“, sagt er schließlich. „Ich habe es mir jede Nacht vorgestellt, seit ich zwölf bin.“

Er legt den Kelch neben Orsolans Hand. „Aber meine Großmutter hat dich geliebt. Sie hat bis zum Schluss gesagt, du warst der beste Lehrer, den sie je hatte.“ Er steht auf. „Du gehst vor Gericht. Und du wirst jeden Tag daran denken, was du getan hast. Das ist mehr, als ein Messer dir geben könnte.“

Er wischt sich über die Augen und sieht dich an. „Danke, Xaelith. Dass du mich hast wählen lassen.“`,
    opts: [{ l: 'Die Stundengläser', to: 'ende_glaeser' }]
  },
  ende_glaeser: {
    t: 'Vierzig Gläser', time: 'Tag 20, ~00:30 · Uhrkammer',
    text: s => `${s.f.orsolan_tot ? 'Es ist schnell vorbei. Orsolan schließt die Augen, bevor die Klinge ihn berührt. Corvin dreht sich weg. Maelis spricht ein leises Gebet, für wen auch immer.\n\n' : ''}Auf den Regalen leuchten die Stundengläser. Vierzig, vielleicht mehr. In jedem rieselt ein Stück Leben: Hannes Jahre, Tomeks Jahre, die des alten Piet, der nie wieder aufwachen wird.

„Wenn wir sie zerbrechen“, sagt Corvin leise, „kehrt die Zeit zu denen zurück, denen sie gehört.“`,
    opts: [
      { l: 'Alle Stundengläser zerschlagen', to: 'ende_glaeser2' },
      { l: 'Corvin bitten, eines für seine Studien zu behalten', set: s => on(s, 'glas_behalten'), to: 'ende_glaeser2' }
    ]
  },
  ende_glaeser2: {
    t: 'Funken über den Dächern', time: 'Tag 20, ~00:40 · Uhrkammer',
    text: s => `Brannoc schlägt mit dem Schwertknauf, Saria mit dem Bogen, Nibbet mit einem Stuhlbein. Du schlägst mit der bloßen Hand. Glas um Glas zerspringt, und bernsteinfarbenes Licht fliegt wie ein Schwarm Funken durch die Fenster hinaus, über die Dächer, in die Gassen.

Unten im Kaiviertel gehen Fenster auf. Jemand lacht, jemand weint. Eine Frau ruft immer wieder einen Namen.${s.f.glas_behalten ? '\n\nEin einziges Glas steckt Corvin in seine Tasche. Das Licht darin pulsiert leise, wie ein Herzschlag. Maelis sieht es und sagt nichts. Noch nicht.' : ''}`,
    opts: [{ l: 'Der Morgen danach', to: 'epilog' }]
  },
  ende_fail: {
    t: 'Die Stunde kehrt heim', time: 'Tag 20, ~01:00 · Uhrkammer',
    enter: s => on(s, 'ende_fail'),
    text: s => `Die Uhr schlägt. Nicht dreizehn Mal. Vierzig Mal.

Die Stundengläser glühen auf wie Sonnen und zerspringen alle gleichzeitig, aber ihr Licht fliegt nicht hinaus. Es strömt in den Kessel und von dort in einen Riss mitten in der Luft, ein Fenster, hinter dem du Flammen siehst und einen Turm über einer Brauerei, und ein kleines Mädchen in einem weißen Nachthemd.

Orsolan geht hindurch. Er sieht sich nicht um.

Das Fenster schließt sich. Die Uhr steht still, für immer. Orsolan ist fort, und niemand wird je erfahren, was er auf der anderen Seite gefunden hat.

Unten im Kaiviertel ist es still. Zu still. ${s.f.hand_hilft || s.f.hand_respekt ? 'Rielles Leute haben viele herausgeholt, Kinder und Alte zuerst. Aber nicht alle.' : 'Niemand hat die Gassen geräumt.'} Hanne wird diesen Morgen nicht erleben. ${s.f.vesna_verb || s.f.vesna_weg ? 'Tomek schläft in der Hochstadt, weit weg vom Pier, und wacht auf.' : 'Vesna sucht im Morgengrauen in der Fischergasse nach ihrem Bruder.'}

Maelis kniet am Fenster und betet zu einem Mond, den niemand sehen kann.`,
    opts: [{ l: 'Der Morgen danach', to: 'epilog' }]
  },

  /* ================= EPILOG ================= */
  epilog: {
    t: 'Der Morgen danach', time: 'Tag 20, Morgen · Yartar', day: 20,
    enter: s => {
      s.xp += s.f.ende_fail ? 1000 : 2500;
      let g = 0; if (s.f.belohnung_offen) g += 50; if (!s.f.ende_fail) g += 50 + 65; s.gold += g; s._gold = g;
    },
    text: s => `Die Sonne geht über dem Zusammenfluss auf. Die Gezeitenuhr schlägt nicht mehr.

${s.f.ende_fail ? `Yartar trauert. Die Baronin lässt das Kaiviertel absperren und Heiler aus der ganzen Stadt holen. Niemand gibt euch die Schuld. Niemand dankt euch. Ihr wart da, und es war nicht genug.` : `Im Kaiviertel stehen die Menschen auf der Straße und fassen sich gegenseitig ins Gesicht, ins Haar. Hannes Schläfen sind braun. Ein Junge, der gestern noch im Stehen schlief, rennt lachend über den Kai. ${s.f.vesna_verb ? 'Vesna steht in der Fischergasse und hält Tomek so fest, dass er sich beschwert.' : s.f.vesna_feind ? 'Vesna Krail wird von der Wache abgeführt. Sie wehrt sich nicht. Als sie an dir vorbeigeht, sieht sie dich an und flüstert: „Danke.“' : 'Vesna und Tomek kommen am Mittag aus der Hochstadt zurück. Tomeks Haar ist braun.'}`}

Nestra Ruthiol empfängt euch in der Wasserbaron-Halle. ${s.f.orsolan_gericht ? 'Ysmar Orsolan, ein zittriger alter Mann, sitzt in einer Zelle und spricht mit niemandem außer mit einem silbernen Kelch.' : s.f.orsolan_friedlich ? 'Ysmar Orsolan ist in der Nacht in der Uhrkammer gestorben, den Kelch an der Brust.' : s.f.orsolan_tot ? 'Der Tod des Uhrmachers wird in der Stadt geflüstert. Manche nennen es Gerechtigkeit, manche Mord. Über den Drow, der ihn tötete, wird man noch lange reden.' : 'Von Orsolan gibt es kein Grab, nur eine stehende Uhr.'} ${s.f.tarr_weg ? 'Gellan Tarr ist verhaftet, drei Ratsherren sind zurückgetreten.' : ''}

„Lady Ashill, Breville und Coldrake stehen in zehn Tagen vor Gericht“, sagt die Baronin. „Und Ihr, Drow, seid in Yartar willkommen. Das hätte ich vor vier Tagen nicht gedacht.“

${s.f.hand_feind ? 'An der Hintertür des Aals ist eine durchgestrichene Hand mit Kreide gemalt. Die Hand von Yartar vergisst nicht.' : s.f.hand_hilft || s.f.hand_respekt ? 'Rielle Sanddorn schickt dir eine Flasche Fischöl und einen Zettel: *Die Hand vergisst nicht. In diesem Fall: zu deinen Gunsten.*' : ''}

Mutter Ossa stellt dir einen Becher hin. „Kein Ärger“, sagt sie. „Diesmal schwimmt keiner.“ Es ist das erste Mal, dass du sie lächeln siehst.

**Belohnung:** ${s.f.ende_fail ? '1000' : '2500'} EP für die Geschichte (dazu die EP aus den Kämpfen), ${s._gold || 0} GM (Belohnung der Wasserbarone, Anteil an Orsolans Gold). EP jetzt: ${s.xp}.

Im Schreibtisch der Bibliothek liegt Orsolans **Taschenuhr der verlorenen Minute**: Einmal pro langer Rast kann ihr Träger als Reaktion einen eigenen fehlgeschlagenen W20-Wurf (Angriff, Probe, Rettungswurf) oder den eines Verbündeten in 9 Metern neu würfeln lassen.`,
    opts: [
      { l: 'Die Taschenuhr selbst nehmen', set: s => { s.uhr = 1; on(s, 'uhr_x'); }, to: 'schluss' },
      { l: 'Corvin die Taschenuhr geben. Er hat mehr verloren.', set: s => on(s, 'uhr_corvin'), to: 'schluss' }
    ]
  },
  schluss: {
    t: 'Ende von „Die Gezeitenuhr“', time: 'Tag 20 · Yartar', end: true, state: 1,
    text: s => `${s.f.uhr_corvin ? 'Corvin dreht die Taschenuhr in den Fingern. Sie läuft vorwärts. „Ich werde sie jeden Tag aufziehen“, sagt er. „Damit ich nicht vergesse, in welche Richtung die Zeit gehört.“' : 'Die Taschenuhr tickt in deiner Hand. Sie läuft vorwärts, ruhig und gleichmäßig. Wie dein Atem am Morgen, vor Sonnenaufgang.'}

Am Abend sitzt ihr im Gekenterten Aal. Brannoc bestellt Aaleintopf für alle. Nibbet bricht das Brot. Saria lacht über etwas, das Bolzen getan hat. Maelis sieht aus dem Fenster, wo der erste dünne Faden des neuen Mondes über dem Fluss steht.

Corvin hebt seinen Becher. „Auf Edda“, sagt er. „Und auf Liane.“

**Das Abenteuer ist zu Ende.** Geh auf „Protokoll“ und tippe auf „Markdown kopieren“. Füge den Text in deinen Yartar-Thread bei Claude ein. Dann werden Charakterbogen, Chronik und deine Deutsch-Übungen übernommen und korrigiert.`
  }
});
