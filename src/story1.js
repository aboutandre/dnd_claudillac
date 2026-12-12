const STORY = {};
const add = o => Object.assign(STORY, o);
const inc = (s, k, v = 1) => { s.n[k] = (s.n[k] || 0) + v; };
const on = (s, ...k) => k.forEach(x => s.f[x] = 1);
const proofs = s => ['b_buch', 'b_glas', 'b_liste', 'b_graufieber', 'b_tomek', 'b_zeugen', 'wein_erkannt'].filter(k => s.f[k]).length;
const strong = s => ['b_buch', 'b_glas', 'b_liste', 'vesna_verb', 'b_graufieber'].filter(k => s.f[k]).length;

/* ================= PROLOG ================= */
add({
  prolog: {
    t: 'Was bisher geschah', time: 'Tag 16, kurz vor Sonnenaufgang', day: 16,
    text: `Willkommen in **Yartar – Die Gezeitenuhr**, als Spielbuch. Du spielst Xaelith Vel'Korran, Drow-Mönch der fünften Stufe, mit deinen Gefährten Maelis, Brannoc und Bolzen, Corvin, Saria, Nibbet und dem Wolf Asche.

**So funktioniert es:** Am Ende jeder Szene wählst du eine Möglichkeit. Proben, Rettungswürfe und Angriffe würfelt die App mit echten Zufallszahlen und zeigt dir jeden Würfel, den Bonus und den SG. Kämpfe laufen in Runden: du steuerst Xaelith, die Gefährten handeln automatisch. Unter „Bogen“ verwaltest du TP, Fokus und Tränke, unter „Protokoll“ kannst du alles exportieren. Der Spielstand wird automatisch gespeichert.

**Bisher:** Am Abend von Tag 15 seid ihr in Yartar angekommen. Die Gezeitenuhr am Zusammenfluss von Dessarin und Surbrin schlug dreizehn Mal. Ihr habt einen Weinkarren mit „Kirschwein“ zum Lagerhaus Fünf am Nordkai verfolgt. Vorarbeiter Jorek sagte: „Der Alte will alles bis Neumond im Turm haben. Und es ist immer noch nur die Hälfte.“

Im Gekenterten Aal habt ihr Vesna Krail gefunden, die Schreiberin mit der Brosche „Turm mit Stern“. Ein Kreidezeichen der Hand von Yartar brachte Nibbet ein Treffen: heute Mittag am Fischölstand, Rielle, „ohne den Drow“. Im Kaiviertel grassiert das „Graufieber“: graue Schläfen, Müdigkeit, Menschen altern über Nacht.

Du bist Vesna mit Nibbet bis zu ihrem Haus in der Fischergasse gefolgt. Ihr kleiner Bruder Tomek ist zehn Jahre alt und hat graue Schläfen. Sie sagte: „Morgen gehen wir zu Meister **Orsolan**, er macht dich wieder gesund.“

In der Nacht hat dir Corvin anvertraut: Seine Großmutter Edda war Orsolans Lehrling im Turm mit dem Stern. In der Nacht, als der Turm brannte, alterte sie um vierzig Jahre. Der silberne Kelch trägt die Inschrift „Für Liane, unser Morgenstern“, Orsolans Tochter, die mit zwölf starb. „Die Uhr stiehlt Zeit“, sagt Corvin.

Neumond ist in der Nacht von Tag 19 auf Tag 20. Bis dahin bleiben dir vier Tage.`,
    opts: [{ l: 'In die Fischergasse – die blaue Tür öffnet sich', to: 'f1' }]
  },

  /* ================= TAG 16 MORGEN: VESNA ================= */
  f1: {
    t: 'Die blaue Tür', time: 'Tag 16, ~06:50 · Fischergasse', day: 16,
    text: `Nebel kriecht vom Fluss durch die Fischergasse. Es riecht nach Teer und kaltem Rauch. Maelis steht neben dir, Corvin hält den Kragen hoch. An der Ecke lehnen Saria und Brannoc, Bolzen schnüffelt am Rinnstein, Asche hat sich in einen Hauseingang gelegt.

Die blaue Tür geht auf. Vesna Krail tritt heraus, eine Ledermappe unter dem Arm, die Finger voller Tinte. Hinter ihr am Fenster steht Tomek und gähnt. Im Morgenlicht siehst du es deutlich: Seine Schläfen sind grau wie bei einem alten Mann.

Vesna sieht dich. Sie bleibt stehen. Ihre Hand fährt zur Brosche mit dem Turm und dem Stern.

„Der Drow aus dem Aal“, sagt sie leise. „Ihr seid mir gefolgt.“

Ihre Augen gehen zum Fenster, zu ihrem Bruder, dann wieder zu dir.`,
    de: 'Was sagt Xaelith als Erstes zu Vesna? (ein oder zwei Sätze)',
    opts: [
      { l: 'Ruhig auf sie zugehen und nach Tomek fragen, Maelis an deiner Seite', roll: { k: 'Überzeugen', dc: 14, adv: true, ok: 'f1_ok', fail: 'f1_no' } },
      { l: 'Maelis bitten, sich Tomek am Fenster anzusehen', roll: { who: 'Maelis', k: 'Heilkunde', dc: 12, ok: 'f1_tomek', fail: 'f1_no' } },
      { l: 'Corvin von seiner Großmutter Edda erzählen lassen', to: 'f1_corvin' },
      { l: 'Ihr den Schuldschein mit dem Uhrsiegel zeigen', to: 'f1_schuld' },
      { l: 'Sie ziehen lassen und ihr heimlich zum Lagerhaus folgen', roll: { k: 'Heimlichkeit', dc: 13, ok: 'f1_folgen', fail: 'f1_entdeckt' } }
    ]
  },
  f1_ok: {
    t: 'Eine Minute', time: 'Tag 16, ~07:00 · Fischergasse',
    enter: s => { inc(s, 'vesna'); on(s, 'b_tomek'); },
    text: `Du hebst die leeren Hände. Maelis spricht vom Tempel, von Kranken, die sie gepflegt hat. Vesna atmet aus.

„Tomek ist vor drei Jahren in den Dessarin gefallen“, sagt sie. „Er war schon unter dem Eis. Meister Orsolan hat eine Minute zurückgedreht. Eine einzige Minute, und mein Bruder stand wieder am Ufer. Verstehst du? Ich schulde ihm alles.“

„Und seit wann ist er grau?“, fragt Maelis sanft.

Vesna presst die Lippen zusammen. „Seit dem Frühling. Er schläft vierzehn Stunden am Tag. Der Meister sagt, er kann ihn heilen. Bald.“ Sie sieht zum Uhrturm, dessen Zifferblatt über den Dächern im Nebel glimmt. „Nach dem Neumond.“

Sie geht, aber langsamer als vorher. Einmal sieht sie sich nach dir um.`,
    opts: [{ l: 'Weiter: Ashills Brief an den Notar', to: 'k0' }]
  },
  f1_tomek: {
    t: 'Keine Krankheit', time: 'Tag 16, ~07:00 · Fischergasse',
    enter: s => { inc(s, 'vesna'); on(s, 'b_tomek'); },
    text: `Maelis tritt ans Fenster und lächelt Tomek an. Der Junge lächelt müde zurück. Sie sieht ihm in die Augen, nimmt sein Handgelenk durch das offene Fenster, fühlt den Puls.

Dann dreht sie sich zu Vesna um. Ihre Stimme ist ruhig, aber ernst.

„Das ist kein Fieber. Seine Haut, seine Nägel, das Weiß in seinen Augen … das ist Alter. Als hätte jemand Jahre aus ihm getrunken.“

Vesna wird blass. „Das ist nicht wahr. Der Meister sagt …“ Sie bricht ab. Ihre Finger schließen sich um die Brosche, so fest, dass die Knöchel weiß werden.

„Ich muss zur Arbeit“, sagt sie. Aber ihre Stimme zittert, und sie sieht dreimal zurück zum Fenster, bevor sie um die Ecke biegt.`,
    opts: [{ l: 'Weiter: Ashills Brief an den Notar', to: 'k0' }]
  },
  f1_corvin: {
    t: 'Eddas Geschichte', time: 'Tag 16, ~07:00 · Fischergasse',
    enter: s => { inc(s, 'vesna'); },
    text: `Corvin tritt vor. Er räuspert sich zweimal.

„Meine Großmutter hieß Edda Aldbrecht. Sie war Orsolans Lehrling im Turm mit dem Stern, so wie Ihr. Sie trug dieselbe Brosche.“ Er zeigt auf Vesnas Brust. „In einer einzigen Nacht wurde sie vierzig Jahre älter. Sie starb ein Jahr später, mit dreiundzwanzig, als alte Frau.“

Vesna starrt ihn an. „Das ist eine Geschichte.“

„Es ist *meine* Geschichte.“

„Meister Orsolan rettet Leben!“ Ihre Stimme wird laut. Dann fällt ihr Blick auf Tomek am Fenster, auf die grauen Schläfen. Sie schweigt.

„Ich muss zur Arbeit“, sagt sie schließlich und geht schnell davon. Corvin sieht ihr nach. „Sie glaubt mir nicht“, murmelt er. „Noch nicht.“`,
    opts: [{ l: 'Weiter: Ashills Brief an den Notar', to: 'k0' }]
  },
  f1_schuld: {
    t: 'Das Uhrsiegel', time: 'Tag 16, ~07:00 · Fischergasse',
    enter: s => { inc(s, 'vesna'); inc(s, 'gewarnt'); },
    text: `Du ziehst die rote Brieftasche hervor und hältst ihr den Schuldschein hin: viertausendeinhundertfünfzig Goldmünzen, übertragen an „Y. O.“, darunter das schwarze Siegel mit dem Uhrzifferblatt.

Vesna erkennt es sofort. Du siehst es an ihren Augen.

„Das ist das Siegel des Hauses“, flüstert sie. „Aber … Schulden? Der Meister kauft keine Schulden. Er hilft den Leuten.“

„Lady Ashill hat für diese Schulden ein ganzes Tal anzünden lassen“, sagst du.

Sie macht einen Schritt zurück. „Woher habt ihr das?“ Dann fängt sie sich. „Ich werde ihn fragen. Er wird es mir erklären.“

Sie eilt davon. Maelis seufzt. „Jetzt weiß er bald, was wir in der Tasche haben.“`,
    opts: [{ l: 'Weiter: Ashills Brief an den Notar', to: 'k0' }]
  },
  f1_no: {
    t: 'Haltet euch fern', time: 'Tag 16, ~07:00 · Fischergasse',
    enter: s => { inc(s, 'gewarnt'); },
    text: `Vesna weicht zurück, bis ihr Rücken die blaue Tür berührt.

„Haltet euch von meinem Bruder fern“, sagt sie scharf. „Wenn ihr ihm etwas tut, werde ich …“ Sie spricht nicht weiter. Sie ruft Tomek etwas zu, er schließt das Fenster. Dann geht sie mit schnellen Schritten Richtung Kai, ohne sich umzudrehen.

Maelis legt dir eine Hand auf den Arm. „Wir haben ihr Angst gemacht. Eine ängstliche Frau läuft zu dem, dem sie vertraut.“

Nibbet spuckt in den Rinnstein. „Und dem, dem sie vertraut, gehört die Uhr.“`,
    opts: [{ l: 'Weiter: Ashills Brief an den Notar', to: 'k0' }]
  },
  f1_folgen: {
    t: 'Sechs Fässer', time: 'Tag 16, ~07:15 · Nordkai, Lagerhaus Fünf',
    enter: s => { on(s, 'weiss_stein', 'weiss_lieferung'); },
    text: `Du bleibst im Nebel, ein Schatten zwischen Netzen und Kisten. Vesna merkt nichts.

Am Lagerhaus Fünf öffnet ihr Jorek, der Vorarbeiter. Durch einen Spalt in der Bretterwand siehst du die Fässer mit dem Kirschwein-Brandzeichen. Ein roter Schimmer dringt durch die Fugen.

„Sechs“, sagt Vesna und schreibt. „Er braucht zwölf.“

„Mehr kommt nicht“, knurrt Jorek. „Die Lieferungen aus dem Süden sind tot. Aber der Alte sagt, Leute in der Stadt tragen einen Stein, der mehr wert ist als alle Fässer zusammen. Er spürt ihn, sagt er. Wie Wärme auf der Haut.“

„Dann wird er ihn kaufen“, sagt Vesna müde. „Er kauft alles.“

„Und wenn sie nicht verkaufen?“

Vesna antwortet nicht. „Am Zehnttag nach Sonnenuntergang bringt ihr alles zum Turm“, sagt sie nur.

Ein Messinghund trottet tickend um die Ecke. Du ziehst dich zurück, bevor er die Nase hebt.`,
    opts: [{ l: 'Zurück zu den anderen. Weiter: Ashills Brief an den Notar', to: 'k0' }]
  },
  f1_entdeckt: {
    t: 'Das Ticken', time: 'Tag 16, ~07:15 · Nordkai',
    enter: s => { inc(s, 'gewarnt'); },
    text: `Du folgst Vesna durch den Nebel bis zum Nordkai. Dann tritt dein Fuß auf eine lose Planke. Sie knarrt.

Vor dem Lagerhaus Fünf hebt ein Hund aus Messing den Kopf. Seine Augen sind zwei grüne Glaslinsen. Er tickt lauter, schneller.

Vesna dreht sich um. Für einen Herzschlag sieht sie deine aschgraue Haut im Nebel. Dann läuft sie, die Mappe an die Brust gedrückt, und verschwindet im Lagerhaus.

Du ziehst dich zurück. Der Messinghund folgt dir nicht, aber er bleibt stehen und sieht dir nach, bis der Nebel euch trennt.`,
    opts: [{ l: 'Zurück zu den anderen. Weiter: Ashills Brief an den Notar', to: 'k0' }]
  },

  /* ================= KREEL ================= */
  k0: {
    t: 'Ein Brief in der Satteltasche', time: 'Tag 16, ~07:30 · Kupfergasse',
    text: `Auf dem Weg in die Hochstadt fällt dir der Brief wieder ein, den Hrolf dir in Blacksoil in die Satteltasche gesteckt hat: Lady Ashills Brief an „Meister Dobbin Kreel, Notar, Kupfergasse, Yartar“. Das Siegel zeigt einen Reiher über drei Ähren. Es ist ungebrochen.

Die Kupfergasse liegt fast auf dem Weg zur Wasserbaron-Halle. Ein Messingschild: „D. Kreel – Urkunden, Verträge, Testamente“. Im Fenster brennt schon Licht.

„Es ist ihr Brief“, sagt Maelis. „Sie hat ein Recht auf einen Anwalt.“

Nibbet grinst. „Und wir haben ein Recht auf Neugier.“`,
    opts: [
      { l: 'Den Brief versiegelt beim Notar abgeben', to: 'k1' },
      { l: 'Das Siegel vorsichtig mit einer erhitzten Klinge lösen und den Brief lesen', roll: { k: 'Fingerfertigkeit', dc: 13, ok: 'k_read', fail: 'k_read_fail' } },
      { l: 'Den Brief behalten und direkt zur Wasserbaron-Halle gehen', to: 'w1' }
    ]
  },
  k_read: {
    t: 'Was Ashill schreibt', time: 'Tag 16, ~07:40 · Kupfergasse',
    enter: s => on(s, 'abende', 'brief_gelesen'),
    text: `Das Wachs löst sich sauber. Du faltest das Papier auf.

> Meister Kreel, ich bitte Euch um meine Verteidigung vor der Wasserbaronin. Ich zahle, sobald Reiherhof verkauft ist. Und sorgt dafür, dass mein Name von der Liste für die Abende verschwindet. Ich will nie wieder seinen Wein trinken. – M. A.

„Die Abende“, murmelt Corvin. „Sein Wein.“

Du drückst das Siegel wieder fest. Niemand wird es bemerken.`,
    opts: [
      { l: 'Den Brief jetzt beim Notar abgeben', to: 'k1' },
      { l: 'Den Brief behalten und zur Wasserbaron-Halle gehen', to: 'w1' }
    ]
  },
  k_read_fail: {
    t: 'Gebrochenes Wachs', time: 'Tag 16, ~07:40 · Kupfergasse',
    enter: s => on(s, 'abende', 'brief_gelesen', 'siegel_kaputt'),
    text: `Das Wachs ist spröde. Es bricht mitten durch den Reiher.

Nun kannst du den Brief wenigstens lesen:

> Meister Kreel, ich bitte Euch um meine Verteidigung vor der Wasserbaronin. Ich zahle, sobald Reiherhof verkauft ist. Und sorgt dafür, dass mein Name von der Liste für die Abende verschwindet. Ich will nie wieder seinen Wein trinken. – M. A.

„Die Abende“, murmelt Corvin. „Sein Wein.“

Maelis schüttelt den Kopf über das zerbrochene Siegel.`,
    opts: [
      { l: 'Den Brief trotzdem beim Notar abgeben', to: 'k1' },
      { l: 'Den Brief behalten und zur Wasserbaron-Halle gehen', to: 'w1' }
    ]
  },
  k1: {
    t: 'Meister Kreel', time: 'Tag 16, ~07:45 · Kupfergasse',
    enter: s => { on(s, 'kreel'); if (!s.f.siegel_kaputt) on(s, 'abende'); },
    text: s => s.f.siegel_kaputt ? `Dobbin Kreel ist ein hagerer Mann mit Brille und Tintenfingern. Er nimmt den Brief, sieht das gebrochene Siegel und dann dich.

„Ein gebrochenes Siegel“, sagt er kühl. „Und ein Drow als Bote. Ich werde Lady Ashill vertreten, wie es meine Pflicht ist. Mehr habe ich Euch nicht zu sagen.“

Er schließt die Tür. Durch das Fenster siehst du, wie er den Brief liest und dann lange zum Uhrturm hinüberschaut.` : `Dobbin Kreel ist ein hagerer Mann mit Brille und Tintenfingern. Er dreht den Brief, prüft das unversehrte Siegel und nickt langsam.

„Ihr hättet ihn öffnen können“, sagt er. „Ihr habt es nicht getan. Das spricht für Euch, Drow.“

Er senkt die Stimme. „Lady Ashill ist nicht die einzige meiner Klienten mit Schulden bei einem gewissen Uhrmacher. Wer zu seinen Abenden geladen wird, trinkt Stundenwein. Man sagt, er macht jung. Man sagt nicht, wie hoch die Rechnung ist.“ Er tippt auf das Siegel. „Ich habe nichts gesagt.“`,
    opts: [{ l: 'Zur Wasserbaron-Halle', to: 'w1' }]
  },

  /* ================= WASSERBARONIN ================= */
  w1: {
    t: 'Die Wasserbaron-Halle', time: 'Tag 16, ~08:00 · Hochstadt',
    text: `Die Wasserbaron-Halle ist ein Bau aus grauem Stein mit Säulen, die aussehen wie Schiffsmasten. Bittsteller drängen sich in der Vorhalle: Händler, Flößer, eine Witwe mit drei Kindern. Zwei Wachen mustern dich und legen die Hand an den Griff ihrer Schwerter. Ein Kind zeigt auf dich und flüstert.

Vor euch in der Schlange steht ein Mann in einem teuren Mantel mit dem Abzeichen des Hafenamts. Er ist sechzig, sagt der Schreiber am Pult, aber er sieht aus wie fünfundvierzig: **Gellan Tarr**, der Hafenmeister. Er lächelt dich an, ölig und höflich.

Dank Maelis' Tempelsiegel werdet ihr vor der Mittagsstunde vorgelassen. **Nestra Ruthiol**, die Wasserbaronin, ist um die fünfzig, mit kurzem grauem Haar und müden, scharfen Augen. Vor ihr stapeln sich Akten.

„Ihr kommt aus Blacksoil“, sagt sie. „Man hat mir von einem Feuer erzählt. Sprecht.“`,
    opts: [
      { l: 'Maelis die Beweise vorlegen lassen: Schuldschein, Ashills Brief, die Talkarte', roll: { who: 'Maelis', k: 'Überzeugen', dc: 12, adv: true, ok: 'w1_ok', fail: 'w1_zaeh' } },
      { l: 'Selbst sprechen: „Blacksoil braucht Gerechtigkeit.“', roll: { k: 'Überzeugen', dc: 13, adv: true, ok: 'w1_ok', fail: 'w1_zaeh' } }
    ]
  },
  w1_ok: {
    t: 'Ein Prozess', time: 'Tag 16, ~10:00 · Wasserbaron-Halle',
    enter: s => { on(s, 'prozess'); s.gold += 50; },
    text: `Nestra Ruthiol liest jedes Blatt zweimal. Dann legt sie die Talkarte mit den vier eingekreisten Dörfern vor sich hin.

„Eine Adlige, die ein Tal verbrennen will, um es billig zu kaufen.“ Sie schüttelt den Kopf. „Ich schicke morgen Reiter und Wachen nach Blacksoil. Lady Ashill, Breville und Coldrake werden in zehn Tagen hier vor Gericht stehen.“

Sie zieht eine Schublade auf und zählt Gold ab. „Die Belohnung der Wasserbarone für die Ergreifung von Brandstiftern: fünfzig Goldmünzen für jeden von euch.“

Sie sieht dich an, länger als die anderen. „Ihr seid der erste Drow, der mir Gefangene bringt statt Ärger.“

Dann zeigt sie auf das schwarze Uhrsiegel. „Und das hier? Wer ist ‚Y. O.‘?“

Hinter euch, an der Tür, steht noch immer Gellan Tarr. Er tut, als lese er einen Aushang.`,
    opts: [
      { l: 'Leise, nur für die Baronin: von der Uhr, dem Staub und dem Graufieber berichten', to: 'w1_uhr' },
      { l: 'Nichts von der Uhr sagen. Erst Beweise sammeln.', to: 'w1_end' },
      { l: 'Den Hafenmeister an der Tür genauer beobachten', roll: { k: 'Motiv erkennen', dc: 13, ok: 'w1_tarr', fail: 'w1_end' } }
    ]
  },
  w1_zaeh: {
    t: 'Akten und Geduld', time: 'Tag 16, ~10:00 · Wasserbaron-Halle',
    enter: s => { on(s, 'prozess', 'belohnung_offen'); },
    text: `Nestra Ruthiol hört zu, aber du siehst, wie ihr Blick zwischen dir und den Papieren hin und her geht. Ein Drow, eine Klerikerin und ein Stapel Briefe.

„Ich glaube Euch nicht weniger, weil Ihr ein Drow seid“, sagt sie schließlich. „Aber auch nicht mehr. Ich lasse die Papiere prüfen. Wenn sie echt sind, schicke ich Wachen nach Blacksoil, und es gibt einen Prozess. Die Belohnung zahle ich, wenn das Gericht entschieden hat.“

Sie tippt auf das schwarze Uhrsiegel. „Und wer ist ‚Y. O.‘?“

Hinter euch, an der Tür, steht noch immer Gellan Tarr. Er tut, als lese er einen Aushang.`,
    opts: [
      { l: 'Leise, nur für die Baronin: von der Uhr, dem Staub und dem Graufieber berichten', to: 'w1_uhr' },
      { l: 'Nichts von der Uhr sagen. Erst Beweise sammeln.', to: 'w1_end' },
      { l: 'Den Hafenmeister an der Tür genauer beobachten', roll: { k: 'Motiv erkennen', dc: 13, ok: 'w1_tarr', fail: 'w1_end' } }
    ]
  },
  w1_tarr: {
    t: 'Der Hafenmeister', time: 'Tag 16, ~10:10 · Wasserbaron-Halle',
    enter: s => on(s, 'tarr_verdacht'),
    text: `Gellan Tarr liest den Aushang nicht. Seine Augen bewegen sich nicht. Er hört zu. Und als die Baronin „Y. O.“ sagt, zuckt seine Hand zu seiner Weste, wo eine goldene Taschenuhr an einer Kette hängt.

Du drehst dich um und siehst ihn direkt an. Er lächelt, verbeugt sich knapp und geht.

„Gellan Tarr“, sagt die Baronin. „Er kontrolliert jeden Kahn, der hier anlegt. Warum seht Ihr ihm so nach?“

„Weil er zugehört hat“, sagst du.

Nestra Ruthiol runzelt die Stirn. „Dann sprecht jetzt leise.“`,
    opts: [
      { l: 'Leise von der Uhr, dem Staub und dem Graufieber berichten', to: 'w1_uhr' },
      { l: 'Nichts von der Uhr sagen. Erst Beweise sammeln.', to: 'w1_end' }
    ]
  },
  w1_uhr: {
    t: 'Der beliebteste Mann der Stadt', time: 'Tag 16, ~10:15 · Wasserbaron-Halle',
    enter: s => { on(s, 'nestra_weiss'); if (!s.f.tarr_verdacht) inc(s, 'gewarnt'); },
    text: s => `Du sprichst leise. Von den Fässern im Lagerhaus Fünf, von dem roten Staub, von Tomeks grauen Schläfen. Corvin ergänzt, was er über Orsolan weiß.

Die Baronin hört schweigend zu. Dann lehnt sie sich zurück.

„Ysmar Orsolan hat den Brunnen am Marktplatz gestiftet. Er bezahlt die Suppenküche am Kai. Die Hälfte meines Rates trinkt bei ihm Tee. Und Ihr kommt mit einem Siegel und einer Geschichte über gestohlene Zeit.“

Sie hebt die Hand, bevor du antworten kannst. „Ich sage nicht, dass Ihr lügt. Ich sage: Bringt mir Beweise, die ein Gericht nicht wegwischen kann. Ein Geständnis. Seine Bücher. Etwas, das man anfassen kann. Dann bekommt Ihr von mir ein Schreiben und Wachen.“

Sie sieht zum Fenster, zum fernen Uhrturm. „Und bis dahin: Vorsicht. Wer gegen Orsolan spricht, spricht gegen viele Freunde.“${s.f.tarr_verdacht ? '' : '\n\nAls ihr hinausgeht, steht Gellan Tarr nicht mehr an der Tür. Hat er etwas gehört?'}`,
    opts: [{ l: 'Zum Nordkai: Mittag, Fischölstand', to: 'm1' }]
  },
  w1_end: {
    t: 'Noch nicht', time: 'Tag 16, ~10:15 · Wasserbaron-Halle',
    text: `„Ein Name, den wir noch nicht kennen“, sagt Maelis höflich. „Wir kommen wieder, wenn wir mehr wissen.“

Die Baronin mustert euch, dann nickt sie. „Tut das. Die Tür steht offen, solange Ihr nichts anzündet.“

Draußen schlägt die Gezeitenuhr die elfte Stunde. Zum Mittag sollen Nibbet und Saria am Nordkai sein.`,
    opts: [{ l: 'Zum Nordkai: Mittag, Fischölstand', to: 'm1' }]
  },

  /* ================= RIELLE ================= */
  m1: {
    t: 'Ohne den Drow', time: 'Tag 16, Mittag · Nordkai', day: 16,
    text: `Der Nordkai stinkt nach Fischöl, Teer und nassem Holz. Möwen streiten sich um Abfälle. Zwischen den Ständen steht ein Bretterverschlag mit Tonkrügen: der Fischölstand.

Nibbet zupft an deinem Ärmel. „Die Nachricht war deutlich. *Ohne den Drow.* Die Hand von Yartar vergisst nicht. Vor ein paar Jahren haben Drow-Händler sie übers Ohr gehauen. Sie werden dich nicht mögen.“

Saria zuckt mit den Schultern. „Ich gehe mit. Mich mag jeder.“ Sie grinst.

Hinter dem Stand siehst du eine Frau, vielleicht vierzig, Halbelfin, mit einer Narbe durch die Augenbraue. Sie füllt Öl ab und sieht dabei in alle Richtungen, nur nicht auf ihre Krüge.

Über dem Stand ragt ein Schuppen mit flachem Teerdach auf.`,
    opts: [
      { l: 'Nibbet und Saria allein gehen lassen. Mit Asche in der Nähe warten.', to: 'm1_ohne' },
      { l: 'Lautlos auf das Teerdach des Schuppens steigen und zuhören', roll: { k: 'Heimlichkeit', dc: 14, ok: 'm1_dach', fail: 'm1_ertappt' } },
      { l: 'Offen mitgehen, Kapuze ab, und Nibbet für dich sprechen lassen', roll: { k: 'Überzeugen', dc: 16, adv: true, ok: 'm1_respekt', fail: 'm1_abgelehnt' } }
    ]
  },
  m1_ohne: {
    t: 'Nibbets Handel', time: 'Tag 16, ~12:45 · Nordkai',
    enter: s => on(s, 'hand', 'plaene'),
    text: `Du wartest im Schatten zwischen zwei Lagerhäusern. Asche liegt dir zu Füßen und beobachtet die Möwen.

Nach einer halben Stunde kommen Nibbet und Saria zurück. Nibbet hält eine zusammengerollte Zeichnung unter der Weste.

„Rielle Sanddorn“, sagt er. „Eines ihrer Mädchen ist letzten Monat am Graufieber gestorben. Neunzehn Jahre alt, sah aus wie sechzig. Rielle hasst Orsolan. Aber gegen einen Magier zieht die Hand nicht in den Kampf.“

Er rollt die Zeichnung auf: der Uhrturm, vier Stockwerke. „Erdgeschoss: Salon für seine feinen Gäste. Erster Stock: Bibliothek. Zweiter: Werkstatt mit den Messinghunden. Ganz oben: die Uhrkammer. Und hier unten …“ Er tippt auf das Wasserrad. „… ein Kanal unter dem Pier. Er führt in die Grube unter den Zahnrädern.“

„Und der Preis?“, fragst du.

Nibbet zögert. „Sein Messingbuch. Die Liste seiner Gäste und was sie ihm schulden. Für die Hand ist das Erpressungsgold. Ich habe Ja gesagt.“`,
    opts: [{ l: 'Weiter: Das Stundenhaus am Kai', to: 'n1' }]
  },
  m1_dach: {
    t: 'Auf dem Teerdach', time: 'Tag 16, ~12:30 · Nordkai',
    text: `Du liegst flach auf dem warmen Teer. Unter dir hörst du jedes Wort.

„Graufieber“, sagt Rielle. „Eines meiner Mädchen ist letzten Monat gestorben. Neunzehn, und sah aus wie sechzig. Ich weiß, wer dahintersteckt. Aber die Hand zieht nicht gegen einen Magier in den Krieg.“

„Wir schon“, sagt Saria.

„Mit einem Drow.“ Rielle spuckt aus. „Drow-Händler aus dem Zhentarim haben uns vor vier Jahren eine Schiffsladung gestohlen und drei von uns den Spinnen gegeben. Ich habe keinen Grund, deinem Freund zu trauen, kleiner Mann.“

Nibbet antwortet leise: „Ich habe zwanzig Jahre lang jeden Drow gehasst. Diesen nicht mehr. Er hat mit mir Brot gebrochen.“

Rielle schweigt lange.`,
    opts: [
      { l: 'Vom Dach springen und sie selbst überzeugen, jetzt, wo du ihre Gründe kennst', roll: { k: 'Überzeugen', dc: 13, adv: true, ok: 'm1_respekt', fail: 'm1_ohne' } },
      { l: 'Liegen bleiben und Nibbet den Handel machen lassen', to: 'm1_ohne' }
    ]
  },
  m1_ertappt: {
    t: 'Ein Pfiff', time: 'Tag 16, ~12:30 · Nordkai',
    enter: s => on(s, 'hand', 'plaene', 'hand_kalt'),
    text: `Du bist erst halb auf dem Dach, als unten ein Pfiff ertönt. Ein Junge mit einem Fischkorb hat dich gesehen. Im nächsten Augenblick stehen drei Frauen mit Messern um den Schuppen.

Rielle sieht zu dir hoch. „Ohne den Drow, habe ich gesagt.“

Nibbet redet schnell, mit Händen und Füßen, in Diebessprache und in der Gemeinsprache. Am Ende steckt Rielle ihm eine Rolle Papier zu, aber ihr Blick bleibt kalt.

„Pläne vom Uhrturm. Für sein Messingbuch, die Liste seiner Gäste. Der Gnom hat mein Wort. Du nicht, Drow.“

Später erklärt Nibbet: „Ein Kanal unter dem Pier führt in die Grube unter den Zahnrädern. Erster Stock: Bibliothek. Ganz oben die Uhrkammer. Ihre Leute sterben am Graufieber. Sie hilft uns, aber sie mag dich nicht.“`,
    opts: [{ l: 'Weiter: Das Stundenhaus am Kai', to: 'n1' }]
  },
  m1_abgelehnt: {
    t: 'Messer am Kai', time: 'Tag 16, ~12:30 · Nordkai',
    enter: s => on(s, 'hand', 'plaene', 'hand_kalt'),
    text: `Rielle sieht dich kommen, und ihre Hand verschwindet unter der Schürze. Aus dem Nichts stehen drei Frauen mit Messern neben euch.

Du sprichst. Nibbet spricht. Rielle hört nicht zu. „Drow-Händler haben uns vor vier Jahren eine Schiffsladung gestohlen und drei von uns den Spinnen gegeben“, sagt sie. „Geh.“

Du gehst. Eine halbe Stunde später kommt Nibbet nach, eine Papierrolle unter der Weste.

„Pläne vom Uhrturm“, sagt er. „Gegen sein Messingbuch, die Liste seiner Gäste. Mich mag sie, dich nicht. Aber sie hat eines ihrer Mädchen ans Graufieber verloren. Der Hass auf Orsolan ist größer als der auf dich.“`,
    opts: [{ l: 'Weiter: Das Stundenhaus am Kai', to: 'n1' }]
  },
  m1_respekt: {
    t: 'Brot und Wort', time: 'Tag 16, ~12:45 · Nordkai',
    enter: s => on(s, 'hand', 'plaene', 'hand_respekt'),
    text: `Rielles Messer zeigt auf deine Brust. Du bleibst stehen, die Hände offen.

„Ich bin nicht der Drow, der euch bestohlen hat“, sagst du. „Ich bin der Drow, der euch helfen wird, den Mann aufzuhalten, der eure Mädchen tötet.“

Nibbet legt ein Stück Brot auf den Stand. „*Wer Brot bricht, bricht keinen Stein.* Er hat mit mir geteilt, Rielle.“

Rielle sieht vom Brot zu dir. Lange. Dann bricht sie ein Stück ab und isst es.

„Pläne vom Uhrturm“, sagt sie und legt eine Rolle auf den Stand. „Ein Kanal unter dem Pier führt in die Grube unter den Zahnrädern. Im ersten Stock ist die Bibliothek, ganz oben die Uhrkammer. Mein Preis ist sein Messingbuch, die Liste seiner Gäste.“

Sie zögert. „Und wenn es in der Neumondnacht losgeht, schickt mir ein Zeichen. Dann holen meine Leute die Alten und Kinder aus den Gassen am Turm.“`,
    opts: [{ l: 'Weiter: Das Stundenhaus am Kai', to: 'n1' }]
  },

  /* ================= STUNDENHAUS ================= */
  n1: {
    t: 'Das Stundenhaus', time: 'Tag 16, Nachmittag · Kaiviertel',
    text: s => (s.seen.n1 > 1 ? `Du stehst wieder im Speisesaal des Stundenhauses. Die Schlange vor dem Suppenkessel ist kürzer geworden.` : `Das Stundenhaus ist eine Suppenküche am Kai, sauber und warm. Über der Tür hängt eine Messingtafel: *Gestiftet von Ysmar Orsolan, damit niemand im Kaiviertel hungert.* Daneben ein Gemälde: ein großer Mann mit Silberbart und gütigen Augen.

Die Menschen in der Schlange sind dünn und müde. Und viele sind grau. Eine Frau mit Netznadeln am Gürtel, vielleicht fünfundzwanzig, hat das Gesicht einer Vierzigjährigen. Ein Kind schläft im Stehen an der Schulter seines Vaters. Ein alter Mann hustet und zählt dabei leise die Schläge einer fernen Uhr.

Die Leute machen dir Platz. Nicht aus Höflichkeit.`),
    de: 'Beschreibe in zwei Sätzen, was Xaelith im Stundenhaus sieht und fühlt.',
    opts: [
      { l: 'Corvin Magie entdecken lassen, bei den Grauen', once: 1, roll: { who: 'Corvin', k: 'Arkane Kunde', dc: 15, ok: 'n1_magie', fail: 'n1_magie_no' } },
      { l: 'Mit der grauen Netzflickerin sprechen', once: 1, roll: { k: 'Motiv erkennen', dc: 12, ok: 'n1_hanne', fail: 'n1_hanne_no' } },
      { l: 'Maelis bitten, ein graues Kind zu heilen', once: 1, to: 'n1_heilung' },
      { l: 'Bei Sonnenuntergang zum Pier der Gezeitenuhr gehen', to: 'n2' }
    ]
  },
  n1_magie: {
    t: 'Fäden aus Zeit', time: 'Tag 16, Nachmittag · Stundenhaus',
    enter: s => on(s, 'b_graufieber'),
    text: `Corvin murmelt die Formel und schließt die Augen. Als er sie öffnet, ist er blass.

„Verwandlungsmagie“, flüstert er. „Aber nicht wie bei einem Fluch. Feiner. Wie ein Faden, der aus jedem von ihnen herausgezogen wird.“ Er dreht sich langsam, bis er zum Fenster sieht. Zum Uhrturm. „Alle Fäden laufen dorthin.“

Er setzt sich auf eine Bank. „Chronomantie. Zeitmagie. Das ist kein Fieber, Xaelith. Das ist eine Ernte.“`,
    opts: [{ l: 'Zurück in den Speisesaal', to: 'n1' }]
  },
  n1_magie_no: {
    t: 'Ein Flackern', time: 'Tag 16, Nachmittag · Stundenhaus',
    text: `Corvin murmelt die Formel und konzentriert sich. Er runzelt die Stirn.

„Da ist etwas. Ein Schimmer, ganz schwach. Aber hier sind zu viele Menschen, zu viel Rauch, zu viel …“ Er reibt sich die Schläfen. „Ich bin mir nicht sicher. Vielleicht näher an der Uhr.“`,
    opts: [{ l: 'Zurück in den Speisesaal', to: 'n1' }]
  },
  n1_hanne: {
    t: 'Hanne', time: 'Tag 16, Nachmittag · Stundenhaus',
    enter: s => on(s, 'b_zeugen'),
    text: `Die Netzflickerin heißt Hanne. Sie ist fünfundzwanzig. Sie sagt es zweimal, als müsste sie es sich selbst beweisen.

„Ich wohne am Pier, direkt unter der Uhr“, erzählt sie. „Früher hat sie nur bei Sonnenuntergang dreizehn Mal geschlagen. Jetzt schlägt sie auch nachts, und die Schläge werden länger. Nach solchen Nächten wache ich auf und bin müde, als hätte ich ein Jahr lang nicht geschlafen.“

Du siehst ihr in die Augen. Sie lügt nicht. Sie hat Angst, und sie schämt sich dafür.

„Der alte Piet, der Fährmann, ist letzte Woche im Schlaf gestorben“, sagt sie leise. „Er war zweiundfünfzig. Man hat ihn begraben wie einen Neunzigjährigen.“`,
    opts: [{ l: 'Zurück in den Speisesaal', to: 'n1' }]
  },
  n1_hanne_no: {
    t: 'Misstrauen', time: 'Tag 16, Nachmittag · Stundenhaus',
    text: `Die Netzflickerin sieht deine Haut, deine Augen, und zieht ihr Tuch enger.

„Ich habe nichts gesehen und nichts gehört“, sagt sie schnell. „Der Meister ist gut zu uns. Er gibt uns Suppe.“

Sie dreht dir den Rücken zu. Mehr bekommst du nicht.`,
    opts: [{ l: 'Zurück in den Speisesaal', to: 'n1' }]
  },
  n1_heilung: {
    t: 'Licht, das nicht greift', time: 'Tag 16, Nachmittag · Stundenhaus',
    text: `Maelis kniet sich vor das schlafende Kind und legt ihm die Hand auf die Stirn. Silbernes Licht fließt aus ihren Fingern, das Licht Selûnes. Der Vater sieht mit großen Augen zu.

Das Kind seufzt im Schlaf. Sonst geschieht nichts. Die grauen Strähnen bleiben.

Maelis steht auf. Ihr Gesicht ist hart. „Eine Krankheit kann ich heilen. Verlorene Jahre kann ich nicht zurückgeben.“ Sie sieht dich an. „Die muss man sich von dem holen, der sie genommen hat.“`,
    opts: [{ l: 'Zurück in den Speisesaal', to: 'n1' }]
  },

  /* ================= SONNENUNTERGANG AM PIER ================= */
  n2: {
    t: 'Dreizehn Schläge', time: 'Tag 16, ~18:30 · Pier der Gezeitenuhr',
    text: `Der Uhrturm steht auf einem steinernen Pier, genau dort, wo Dessarin und Surbrin zusammenfließen: vier Stockwerke, vier Zifferblätter, eines für jede Himmelsrichtung. Am Fuß dreht sich ein riesiges Wasserrad, schwarz vom Alter, und unter dem Pier rauscht der Fluss durch einen vergitterten Kanal.

Die Sonne berührt die Dächer. Die Uhr beginnt zu schlagen.

Eins. Zwei. Die Menschen am Kai bleiben stehen. Fünf. Sechs. Eine Frau murmelt ein Gebet. Zehn. Elf. Zwölf.

Dreizehn.

Beim letzten Schlag fühlst du es: ein Ziehen hinter dem Brustbein, als würde dir jemand einen Atemzug aus der Lunge nehmen. Neben dir keucht Corvin. Er greift an seine Tasche, wo der Herzstein steckt. „Er ist heiß“, flüstert er. „Er brennt fast.“

Oben auf dem Zifferblatt zuckt der Minutenzeiger. Einmal. In eure Richtung.`,
    opts: [
      { l: 'Corvin mit dem Herzstein sofort vom Pier wegschicken', to: 'n2_weg' },
      { l: 'Den Turm genau betrachten: Rad, Kanal, Fenster, Wachen', roll: { k: 'Wahrnehmung', dc: 13, ok: 'n2_blick', fail: 'n2_nix' } },
      { l: 'Corvin den Stein wie einen Kompass benutzen lassen', roll: { who: 'Corvin', k: 'Arkane Kunde', dc: 14, ok: 'n2_arkan', fail: 'n2_nix' } }
    ]
  },
  n2_weg: {
    t: 'Rückzug', time: 'Tag 16, ~18:35 · Kaiviertel',
    text: `„Geh“, sagst du. „Jetzt.“ Corvin versteht sofort. Er dreht sich um und verschwindet mit Brannoc in der nächsten Gasse.

Der Minutenzeiger zuckt noch einmal, sucht, und bleibt dann stehen. Dann läuft die Uhr weiter, als wäre nichts gewesen.

Was immer dort oben lauscht, hat für heute nichts gefunden. Hoffst du.`,
    opts: [{ l: 'Zurück in den Gekenterten Aal', to: 'n3' }]
  },
  n2_blick: {
    t: 'Der Turm', time: 'Tag 16, ~18:40 · Pier der Gezeitenuhr',
    enter: s => { on(s, 'turm_gesehen'); inc(s, 'gewarnt'); },
    text: `Du prägst dir alles ein. Das Gitter vor dem Radkanal ist alt, die Stäbe unten verrostet. Zwei Messinghunde gehen auf dem Pier Streife, immer im Uhrzeigersinn, alle zehn Minuten eine Runde. Im ersten Stock brennt Licht hinter Bücherregalen. Ganz oben, hinter dem westlichen Zifferblatt, glimmt ein bernsteinfarbenes Licht, als stünden dort Hunderte von Laternen.

Und an einem Fenster im obersten Stock steht ein großer Mann mit Silberbart und sieht auf den Kai herunter. Auf euch.

Dann tritt er zurück.`,
    opts: [{ l: 'Zurück in den Gekenterten Aal', to: 'n3' }]
  },
  n2_arkan: {
    t: 'Die Richtung der Zeit', time: 'Tag 16, ~18:40 · Pier der Gezeitenuhr',
    enter: s => { on(s, 'b_graufieber'); inc(s, 'gewarnt'); },
    text: `Corvin hält den Herzstein in der Faust, die Knöchel weiß vor Hitze. Er dreht sich langsam.

„Der Stein will zum Turm. Wie Eisen zum Magneten. Ganz oben, da ist etwas, das Feuer frisst.“ Er schluckt. „Und da ist noch etwas. Jeder Schlag hat etwas mitgenommen. Von uns, von allen hier am Kai. Ich habe gespürt, wie es nach oben floss.“

Er sieht dich an, und zum ersten Mal hat er keine kluge Bemerkung. „Er erntet uns, Xaelith. Jeden Abend.“

Der Minutenzeiger zuckt wieder in eure Richtung.`,
    opts: [{ l: 'Zurück in den Gekenterten Aal', to: 'n3' }]
  },
  n2_nix: {
    t: 'Ein Blick zurück', time: 'Tag 16, ~18:40 · Pier der Gezeitenuhr',
    enter: s => inc(s, 'gewarnt'),
    text: `Der Nebel steigt vom Fluss auf und verschluckt den Turm bis zum ersten Stock. Du erkennst das Wasserrad, ein Gitter, zwei Messinghunde auf Streife. Mehr nicht.

Corvin hält den heißen Stein und flucht leise. Der Minutenzeiger zuckt noch zweimal in eure Richtung, als würde er euch zählen.

„Gehen wir“, sagt Maelis. „Ich mag es nicht, wenn eine Uhr mich ansieht.“`,
    opts: [{ l: 'Zurück in den Gekenterten Aal', to: 'n3' }]
  }
});
