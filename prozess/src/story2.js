/* ================= TAGE 23–29: DER HUB ================= */
const endDay = s => {
  const d = s.day; on(s, 'tag' + d);
  s._next = d >= 24 && !s.f.gift_done && s.n.koeder_tag !== d ? 'n_gift' : d === 26 && !s.f.glas_entschieden && !s.f.glas_corvin_sicher ? 'n_glas' : d >= 29 ? 'f1' : 'n_ruhig';
};
const DONE = (l = 'Den Tag beschließen') => ({ l, set: endDay, to: s => s._next });
const left = s => 30 - s.day;

add({
  hub: {
    t: s => `Tag ${s.day}: Was tust du heute?`, time: s => `Tag ${s.day}, Vormittag · Yartar`,
    text: s => `${s.day === 29 ? 'Der letzte Tag vor dem Prozess. Was du heute nicht schaffst, bleibt ungetan.' : `Noch ${left(s)} Tage bis zum Prozess. Jeder Weg kostet dich einen Tag.`} Deine Gefährten warten im Gekenterten Aal auf deine Entscheidung.

**Was ihr bisher gegen den Drahtzieher in der Hand habt:**
${proofList(s)}`,
    state: s => 'BEWEISE GEGEN DEN DRAHTZIEHER:\n' + proofList(s),
    opts: [
      { l: 'In den Kerker: mit Ysmar Orsolan sprechen', if: s => !s.f.lead_k && !s.f.orsolan_tot, to: 'k1' },
      { l: 'In den Kerker: mit Vesna Krail sprechen', if: s => !s.f.lead_v, to: 'v1' },
      { l: 'In den Kerker: Lady Ashill ein Angebot machen', if: s => !s.f.lead_a && !s.f.ashill_tot, to: 'c1' },
      { l: s => s.f.tipp_rielle ? 'Mit Nibbet zu Rielle Sanddorn am Nordkai (Hand von Yartar)' : 'Nibbet fragen, wer in Yartar die Zhentarim kennt', if: s => !s.f.lead_r, to: 'r1' },
      { l: 'Maelis will dich unter vier Augen sprechen', if: s => s.day >= 24 && !s.f.glas_entschieden && !s.f.glas_corvin && !s.f.glas_gestohlen, to: 'g1' },
      { l: 'Den Unterschlupf der Zhentarim im Lagerhaus Sieben auskundschaften', if: s => s.f.zhent_ort && !s.f.lead_s, to: 's1' },
      { l: 'Im Stundenhaus helfen und trainieren (ein ruhiger Tag)', to: 'ruhe' }
    ]
  },
  ruhe: {
    t: 'Ein ruhiger Tag', time: s => `Tag ${s.day} · Stundenhaus, Kaiviertel`,
    text: `Ihr helft in der Armenküche am Kai. Brannoc schleppt Säcke, Saria schält Zwiebeln, Maelis verbindet Hände. Die Menschen, die vor einer Woche noch grau und müde waren, lachen und streiten wieder. Eine alte Frau, Hanne, drückt dir einen Apfel in die Hand und sagt nichts. Sie lächelt nur.

Am Abend übst du auf dem Dach des Aals deine Formen, bis die Sterne kommen. Atem, Haltung, Stille.`,
    opts: [DONE()]
  },

  /* ---------- A: ORSOLAN ---------- */
  k1: {
    t: 'Der Mann, der die Stunden zählt', time: s => `Tag ${s.day} · Kerker unter der Wasserbaron-Halle`,
    enter: s => on(s, 'lead_k'),
    text: `Wenna Strick sieht den Siegelring, brummt und schließt auf. Die Treppe ist feucht, die Luft riecht nach Fluss und Kerzenwachs.

Ysmar Orsolan sitzt auf einer Pritsche in der hintersten Zelle. Er ist ein sehr alter Mann geworden. Seine Haut ist durchsichtig wie Pergament, seine Hände zittern ohne Pause. Er hat einen Strohhalm in der Hand und klopft damit auf die Steinwand. Tick. Tick. Tick.

„Er zählt“, sagt Wenna Strick. „Tag und Nacht. Sagt kein Wort. Isst kaum.“

Corvin steht neben dir. In seiner Tasche hat er den silbernen Kelch. „Für Liane, unser Morgenstern.“`,
    opts: [
      { l: 'Corvin den Kelch auf den Boden der Zelle stellen lassen, dann sprechen', roll: { k: 'Überzeugen', dc: 14, adv: true, ok: 'k_ok', fail: 'k_no' } },
      { l: 'Allein hineingehen und dich still neben ihn setzen', roll: { k: 'Motiv erkennen', dc: 13, ok: 'k_ok', fail: 'k_no' } },
      { l: 'Ihn direkt fragen: „Wer hat bei dir Jahre gekauft?“', roll: { k: 'Einschüchtern', dc: 16, ok: 'k_ok', fail: 'k_no' } }
    ]
  },
  k_ok: {
    t: 'Die Witwe vom Silberkai', time: s => `Tag ${s.day} · Kerker`,
    enter: s => on(s, 'orsolan_spricht', 'wissen_altern'),
    text: `Das Klopfen hört auf. Orsolan sieht dich an, und seine Augen sind für einen Moment klar.

„Isolde“, sagt er. „Isolde Maraven. Die Witwe vom Silberkai. Sie war meine erste Kundin, nach Liane. Sie hat mir das Geld für den neuen Turm gegeben. Fünfundzwanzig Jahre hat sie gekauft, in zehn Jahren. Mehr als alle anderen.“

Er lacht, leise und brüchig. „Und jetzt holen die Jahre sie ein. Die gekaufte Zeit war nie ihre. Als ihr die Gläser zerbrochen habt, flog sie zurück, und jetzt altert Isolde jeden Tag um ein Jahr. Fünfundzwanzig Tage lang. Bis sie so alt ist, wie sie wirklich ist.“

Er hebt einen zitternden Finger. „Es sei denn, sie findet noch ein Glas. Ein volles.“

Neben dir wird Corvin bleich wie die Wand.

„Sie wird nicht zulassen, dass ich vor Gericht spreche“, flüstert Orsolan. „Sie weiß, dass ich ihren Namen kenne. Passt auf mich auf, Drow. Wie komisch. Ich bitte einen Drow, auf mich aufzupassen.“

Dann klopft er wieder. Tick. Tick. Tick.`,
    opts: [
      { l: 'Corvin draußen fragen, warum er so bleich ist', to: 'k_corvin' },
      DONE()
    ]
  },
  k_corvin: {
    t: 'Corvin weicht aus', time: s => `Tag ${s.day} · Treppe zum Kerker`,
    text: s => `Auf der Treppe bleibt Corvin stehen. Er sieht dich nicht an.

„Es ist nichts“, sagt er. „Mir ist nur kalt. Da unten ist es kalt.“

Er geht schneller als du die Treppe hinauf.${s.f.glas_entschieden ? '' : '\n\nAm Abend sitzt Maelis lange neben dir am Kamin und schweigt. Einmal holt sie Luft, als wollte sie etwas sagen. Dann lässt sie es.'}`,
    opts: [DONE()]
  },
  k_no: {
    t: 'Tick. Tick. Tick.', time: s => `Tag ${s.day} · Kerker`,
    enter: s => on(s, 'wissen_altern_halb'),
    text: `Orsolan klopft weiter. Tick. Tick. Tick. Er sieht euch nicht an.

Nur einmal, als ihr schon an der Tür seid, murmelt er etwas. „Fünfundzwanzig. Fünfundzwanzig Tage. Dann ist sie so alt wie ich.“

Corvin fragt: „Wer?“ Aber Orsolan klopft nur weiter.`,
    opts: [DONE()]
  },

  /* ---------- B: VESNA ---------- */
  v1: {
    t: 'Vesna im Kerker', time: s => `Tag ${s.day} · Kerker unter der Wasserbaron-Halle`,
    enter: s => on(s, 'lead_v'),
    text: `Vesna Krail sitzt in einer Zelle mit einem kleinen Fenster hoch oben. Durch das Gitter fällt ein Streifen Licht. Ihre Finger sind noch immer voller Tinte, obwohl sie hier nichts zu schreiben hat.

Sie steht auf, als sie dich sieht. Die erste Frage ist nicht über sie selbst.

„Tomek. Wie geht es Tomek? Niemand sagt mir etwas.“`,
    de: 'Was erzählt Xaelith Vesna über ihren Bruder?',
    opts: [
      { l: '„Es geht ihm gut. Saria und Asche passen ab heute auf ihn auf. Niemand kommt an ihn heran.“', set: s => on(s, 'tomek_schutz'), to: 'v2' },
      { l: '„Er ist gesund. Seine Haare sind wieder braun. Aber wir müssen über das Messingbuch reden.“', to: 'v2' }
    ]
  },
  v2: {
    t: 'Das Messingbuch', time: s => `Tag ${s.day} · Kerker`,
    text: s => `${s.f.tomek_schutz ? 'Vesna schließt die Augen. Eine Träne läuft über ihre Wange, und sie wischt sie nicht weg. „Danke“, sagt sie. „Schon wieder.“' : 'Vesna atmet auf. „Braun“, wiederholt sie. „Gut.“'}

Du fragst nach dem Messingbuch. Nach den Namen. Nach den verschlüsselten Zeilen.

Vesna setzt sich wieder. „Ich habe die Einträge geschrieben“, sagt sie. „Jeden. Der Meister hat diktiert. Wenn ich die Namen nenne, bin ich die Einzige, die sie beweisen kann. Weißt du, was das heißt? Dass ich die Nächste bin, die man im Fluss findet.“`,
    opts: [
      { l: '„Wenn du aussagst, spreche ich vor Gericht für dich. Du hast am Ende geholfen.“', roll: { k: 'Überzeugen', dc: 14, adv: s => !!s.f.tomek_schutz, ok: 'v_ok', fail: 'v_no' } },
      { l: 'Maelis sprechen lassen: über Schuld, Vergebung und einen neuen Anfang', roll: { who: 'Maelis', k: 'Überzeugen', dc: 13, adv: s => !!s.f.tomek_schutz, ok: 'v_ok', fail: 'v_no' } },
      { l: '„Die Leute, die du schützt, haben deinen Bruder fast getötet.“', roll: { k: 'Motiv erkennen', dc: 13, ok: 'v_ok', fail: 'v_no' } }
    ]
  },
  v_ok: {
    t: 'Die Witwe vom Silberkai', time: s => `Tag ${s.day} · Kerker`,
    enter: s => { on(s, 'vesna_zeugin', 'schluessel'); if (s.f.b_abschrift) on(s, 'b_entschluesselt'); },
    text: s => `Vesna sieht lange auf ihre Tintenfinger. Dann nickt sie.

„Die Schlüssel sind einfach. Der Meister liebte Rätsel, aber keine schweren. Jeder Gast hat einen Beinamen. ‚Der Hafenhund‘ war Tarr. ‚Die Witwe vom Silberkai‘ ist Isolde Maraven. Fünfundzwanzig Jahre, in zehn Raten. Sie hat mit Silber bezahlt, gestempelt mit einem Anker.“

Sie sieht auf. „Und ihre Kähne haben den roten Staub aus Blacksoil geholt. In Weinfässern. Ich habe die Frachtlisten selbst geschrieben.“

„Wirst du das vor Gericht sagen?“

„Ja.“ Ihre Stimme ist ganz ruhig. „Ich habe genug Zeit gestohlen. Ich will nicht auch noch die Wahrheit stehlen.“${s.f.b_abschrift ? '\n\nDu zeigst ihr Rielles Abschrift des Messingbuchs. Vesna fährt mit dem Finger über die Zeilen und tippt auf eine: *Die Witwe vom Silberkai – 25*. „Da. Und da. Und da.“ Corvin schreibt alles mit.' : '\n\nSie erklärt dir den Schlüssel: Jeder Beiname steht am Anfang einer Zeile, die Zahl am Ende sind die Jahre. Mit einer Abschrift des Buches könnte Corvin jede Zeile lesen.'}`,
    opts: [DONE()]
  },
  v_no: {
    t: 'Nicht noch einmal', time: s => `Tag ${s.day} · Kerker`,
    text: `Vesna schüttelt den Kopf. „Nein. Ich habe einmal jemandem vertraut, der mir Gutes versprochen hat. Ihr wisst, wie das ausgegangen ist.“

Sie dreht sich zur Wand. „Geht. Bitte.“

Als du die Treppe hinaufsteigst, hörst du sie leise weinen.`,
    opts: [DONE()]
  },

  /* ---------- C: ASHILL ---------- */
  c1: {
    t: 'Ein Angebot für die Lady', time: s => `Tag ${s.day} · Kerker, Ashills Zelle`,
    enter: s => on(s, 'lead_a'),
    text: s => `Hrolf sitzt auf einem Hocker vor Ashills Zelle und schnitzt an einem Stück Holz. Er nickt dir zu und rückt zur Seite.

In der Zelle sitzt nicht nur Ashill. Neben ihr steht ein dünner Mann mit Tintenfingern und einer Brille auf der Nase: Dobbin Kreel, ihr Notar. Du hast ihm in der Gezeitenuhr-Sache ihren Brief übergeben. Er verbeugt sich vor dir, tiefer als nötig.

„Meister Xaelith. Ich vertrete die Lady vor Gericht. Ich muss Euch ehrlich sagen: Es sieht schlecht für sie aus. Der Brief an Breville, der Schuldschein, die Aussagen aus Blacksoil … Man wird sie für Jahre einsperren. Vielleicht für immer.“

Ashill sieht dich an. ${s.f.ashill_schleier ? '„Ich habe Euch in Blacksoil von der Dame mit dem Schleier erzählt“, sagt sie. „Ihr wisst, was ich weiß.“' : '„Ihr seid nicht hier, um mich zu trösten“, sagt sie. „Was wollt Ihr?“'}`,
    opts: [
      { l: '„Sag als Kronzeugin aus. Nenne den Namen. Dann spreche ich vor Gericht für dich.“', roll: { k: 'Überzeugen', dc: 14, adv: s => (s.n.ashill || 0) >= 2, ok: 'c_ok', fail: 'c_no' } },
      { l: 'Kreel bitten, der Lady den Vorteil einer Kronzeugin zu erklären, dann fragen', roll: { k: 'Überzeugen', dc: 12, ok: 'c_ok', fail: 'c_no' } },
      { l: 'Sie an das Feld in Blacksoil erinnern, das sie verbrennen wollte (Einschüchtern)', roll: { k: 'Einschüchtern', dc: 15, ok: 'c_ok', fail: 'c_no' } }
    ]
  },
  c_ok: {
    t: 'Die Kronzeugin', time: s => `Tag ${s.day} · Kerker`,
    enter: s => on(s, 'ashill_zeugin'),
    text: s => `Ashill steht auf und streicht ihr fleckiges Kleid glatt, als wäre sie auf einem Ball.

„Isolde Maraven“, sagt sie. „Ratsherrin. Reederin. Sie hat mich bei Orsolan eingeführt, als ich nicht mehr wusste, wie ich meine Schulden bezahlen soll. Sie hat gesagt: Der Uhrmacher kauft roten Staub, und in deinem Tal liegt er unter der Erde. Ihre Kähne haben die Fässer abgeholt, jede Woche.“

Kreel schreibt so schnell, dass die Feder kratzt.

„Ich werde das vor Gericht sagen“, sagt Ashill. „Aber nur, wenn ich das Gericht erlebe.“${s.f.zhent ? ' Sie sieht dich an. „Ihr habt an der Furt gezeigt, dass Ihr Euer Wort haltet. Haltet es noch eine Woche.“' : ''}`,
    opts: [DONE()]
  },
  c_no: {
    t: 'Zu viel Angst', time: s => `Tag ${s.day} · Kerker`,
    enter: s => on(s, 'ashill_wartet'),
    text: `Ashill lacht, kurz und hart. „Ihr wollt, dass ich eine Ratsherrin anklage? Mit welchem Beweis? Mit meinem Wort? Dem Wort einer Frau, die Brot vergiften ließ?“

Sie setzt sich wieder. „Bringt mir einen Grund zu glauben, dass sie fällt. Dann rede ich. Vorher nicht.“

Kreel zuckt hilflos mit den Schultern.`,
    opts: [DONE()]
  },

  /* ---------- D: RIELLE ---------- */
  r1: {
    t: 'Am Fischölstand', time: s => `Tag ${s.day}, Mittag · Nordkai`,
    enter: s => on(s, 'lead_r'),
    text: s => `${s.f.tipp_rielle ? '' : 'Nibbet kratzt sich am Kinn. „Wer weiß in Yartar alles, was im Dunkeln passiert? Die Hand. Rielle.“ Er seufzt. „Sie mag mich nicht mehr besonders.“\n\n'}Der Nordkai stinkt nach Fisch und Teer. Am Fischölstand steht Rielle Sanddorn, eine schmale Frau mit kurzem rotem Haar und einem Messer, mit dem sie Fische ausnimmt, schnell und sauber.

Sie sieht Nibbet. Dann sieht sie dich. „Ohne den Drow, hatte ich gesagt. Damals.“ Sie wirft einen Fischkopf in den Eimer. „Wir sind quitt, Gnom. Was willst du?“

Nibbet erklärt es. Die Zhentarim, der Hinterhalt, die Münze mit dem Anker. Rielle hört zu, ohne aufzuhören zu arbeiten.

„Die Schlangen“, sagt sie dann. „Seit einem Monat machen sie sich in meinem Hafen breit. Sie nehmen Schutzgeld von Leuten, die *mir* Schutzgeld zahlen.“ Sie wischt das Messer an der Schürze ab. „Ich weiß, wo sie schlafen. Und ich habe noch etwas, das euch interessieren könnte. Aber umsonst gibt es bei der Hand nichts.“`,
    opts: [
      { l: '„Wir werfen die Zhentarim aus deinem Hafen. Dafür sagst du uns, wo sie sind.“', roll: { k: 'Überzeugen', dc: 12, adv: true, ok: 'r_ok', fail: 'r_no' } },
      { l: 'Nibbet verhandeln lassen', roll: { who: 'Nibbet', k: 'Täuschen', dc: 13, ok: 'r_ok', fail: 'r_no' } },
      { l: 'Ihr 100 Goldmünzen auf den Tisch legen', if: s => s.gold >= 100, set: s => { s.gold -= 100; }, to: 'r_ok' }
    ]
  },
  r_ok: {
    t: 'Lagerhaus Sieben', time: s => `Tag ${s.day}, Mittag · Nordkai`,
    enter: s => { on(s, 'zhent_ort', 'b_abschrift', 'hand_deal'); if (s.f.schluessel) on(s, 'b_entschluesselt'); },
    text: s => `Rielle nickt knapp. „Lagerhaus Sieben, am Silberkai. Ein großes Haus mit einem Anker über dem Tor.“ Sie lächelt dünn. „Rate mal, wem es gehört.“

Dann zieht sie ein zusammengerolltes Bündel Papier aus einem Fass mit gesalzenem Hering. Es riecht furchtbar. „Meine Abschrift von Orsolans Messingbuch. Die Baronin hat das Original. Aber Originale brennen manchmal.“

Sie drückt dir die Papiere in die Hand. „Die Schlangen raus aus meinem Hafen, Drow. Dann reden wir wieder.“${s.f.schluessel ? '\n\nZurück im Aal legt Corvin die Abschrift neben Vesnas Schlüssel. Nach einer Stunde tippt er auf eine Zeile: *Die Witwe vom Silberkai – 25.* „Maraven“, sagt er. „Schwarz auf weiß.“' : ''}`,
    opts: [
      { l: 'Corvin die Abschrift entschlüsseln lassen', if: s => !s.f.b_entschluesselt, roll: { who: 'Corvin', k: 'Nachforschungen', dc: 15, ok: 'r_entschl', fail: 'r_nicht' } },
      DONE()
    ]
  },
  r_entschl: {
    t: 'Die Witwe vom Silberkai', time: s => `Tag ${s.day}, Abend · Gekenterter Aal`,
    enter: s => on(s, 'b_entschluesselt'),
    text: `Corvin sitzt bis tief in die Nacht über den stinkenden Papieren. Kerzenwachs tropft auf den Tisch. Dann lacht er plötzlich laut.

„Beinamen! Jede Zeile beginnt mit einem Beinamen. ‚Der Hafenhund‘, das ist Tarr, das wissen wir. Und hier: *Die Witwe vom Silberkai – 25.* Fünfundzwanzig Jahre.“ Er tippt auf das Papier. „Wer wohnt am Silberkai und ist Witwe? Isolde Maraven.“`,
    opts: [DONE()]
  },
  r_nicht: {
    t: 'Zahlen ohne Sinn', time: s => `Tag ${s.day}, Abend · Gekenterter Aal`,
    text: `Corvin sitzt bis tief in die Nacht über den stinkenden Papieren. Am Ende wirft er die Feder hin.

„Beinamen und Zahlen. Ich brauche den Schlüssel. Jemand, der das Buch geschrieben hat, könnte ihn mir geben.“`,
    opts: [DONE()]
  },
  r_no: {
    t: 'Kein Geschäft', time: s => `Tag ${s.day}, Mittag · Nordkai`,
    enter: s => on(s, 'zhent_ort'),
    text: `Rielle schüttelt den Kopf. „Versprechen von einem Drow. Nein danke.“ Sie dreht sich zu ihren Fischen.

Auf dem Rückweg zupft Nibbet dich am Ärmel. „Ihr Junge am Fass hat mit dem Fischhändler geredet, als wir kamen. ‚Lagerhaus Sieben‘, hat er gesagt, ‚die Schlangen haben wieder nicht gezahlt.‘“ Er grinst. „Manchmal ist es nützlich, klein zu sein. Niemand achtet auf dich.“`,
    opts: [DONE()]
  },

  /* ---------- E: CORVINS GLAS ---------- */
  g1: {
    t: 'Was Maelis weiß', time: s => `Tag ${s.day} · Gekenterter Aal, Zimmer zum Fluss`,
    text: s => `Maelis schließt die Tür hinter dir. Sie setzt sich nicht.

„Ich habe es dir zu lange verschwiegen“, sagt sie. „In der Uhrkammer, als wir die Gläser zerschlagen haben, hat Corvin eines in seinen Mantel gesteckt. Ein volles. Ich habe es gesehen.“ Sie sieht zu Boden. „Ich dachte, er sagt es dir selbst.“${s.f.wissen_altern ? '\n\nDu denkst an Orsolans Worte: *Es sei denn, sie findet noch ein Glas. Ein volles.*' : ''}

Ihr holt Corvin. Er steht in der Tür, sieht Maelis an, dann dich. Dann setzt er sich aufs Bett und zieht das Stundenglas aus dem Mantel. Silbriger Sand, der nach oben rieselt.

„Ich wollte es verstehen“, sagt er. „Vielleicht … für Edda. Ich weiß nicht.“ Er greift in die andere Tasche und legt einen Brief auf den Tisch. „Und das kam gestern. Von einem Diener ohne Wappen.“

> Für das letzte Glas: fünftausend Goldmünzen. Morgen um Mitternacht, an der Treppe unter dem Ankerhaus am Silberkai. Kommt allein.`,
    opts: [
      { l: '„Zerbrich es, Corvin. Die Zeit gehört den Leuten im Kaiviertel.“', to: 'g_brechen' },
      { l: '„Wir benutzen es als Köder. Wer kommt, um es zu kaufen, gehört vor Gericht.“', to: 'g_koeder' },
      { l: '„Es ist deine Entscheidung, Corvin. Du hast Orsolan verschont. Entscheide auch hier.“', to: 'g_corvin' }
    ]
  },
  g_brechen: {
    t: 'Funken über dem Fluss', time: s => `Tag ${s.day}, Abend · Ufer am Kaiviertel`,
    enter: s => on(s, 'glas_entschieden', 'glas_zerbrochen'),
    text: `Corvin hält das Glas lange in der Hand. Dann gehen alle zusammen hinunter zum Ufer.

Er wirft es auf die Steine. Das Glas zerspringt mit einem hellen Klang. Silberne Funken steigen auf, wie Glühwürmchen, und fliegen über die Dächer des Kaiviertels davon.

„Edda hätte es auch so gemacht“, sagt Corvin. Seine Stimme ist rau. Maelis legt ihm die Hand auf die Schulter.

Irgendwo in der Hochstadt, in einem Haus am Silberkai, wird eine Frau in dieser Nacht nicht schlafen.`,
    opts: [DONE()]
  },
  g_corvin: {
    t: 'Corvins Wahl', time: s => `Tag ${s.day}, Abend · Gekenterter Aal`,
    text: `Corvin dreht das Glas in den Händen. Der Sand rieselt nach oben, gegen jede Regel.

„Ich habe Orsolan verschont“, sagt er, „weil ich nicht so werden wollte wie er. Wenn ich dieses Glas behalte, werde ich vielleicht genau das.“

Er sieht dich an. „Aber wenn ich es zerbreche, verlieren wir vielleicht den einzigen Weg, die Person zu fangen, die es haben will.“`,
    opts: [
      { l: 'Corvin zerbricht es', to: 'g_brechen' },
      { l: 'Corvin will es als Köder benutzen', to: 'g_koeder' },
      { l: 'Corvin behält es vorerst und lässt es nicht mehr aus den Augen', set: s => on(s, 'glas_corvin'), to: 'g_behalten' }
    ]
  },
  g_behalten: {
    t: 'Unter dem Kopfkissen', time: s => `Tag ${s.day}, Abend · Gekenterter Aal`,
    text: `Corvin wickelt das Glas in ein Tuch und legt es unter sein Kopfkissen. „Ich schlafe heute nicht“, sagt er.

Maelis sieht dich an. Sie sagt nichts, aber ihr Blick sagt genug.`,
    opts: [DONE()]
  },
  g_koeder: {
    t: 'Der Köder', time: s => `Tag ${s.day}, Abend · Gekenterter Aal`,
    enter: s => { on(s, 'glas_entschieden', 'glas_koeder'); s.n.koeder_tag = s.day; },
    text: `Ihr plant bis spät in den Abend. Corvin geht allein zur Treppe, das Glas im Mantel. Du wartest im Schatten unter der Treppe. Saria liegt mit dem Bogen auf einem Dach, Nibbet versteckt sich hinter Fässern, Brannoc und Bolzen warten an der Gassenecke. Maelis läuft zur Wasserbaron-Halle und holt Feldwebel Brühl mit vier Wachen. Sie verstecken sich in einem Bootsschuppen.

„Wenn jemand das Glas nimmt“, sagt Brühl, „dann sehen das vier Wachen der Stadt. Das zählt vor Gericht.“

Der Brief sagt: *morgen um Mitternacht*. Der Brief kam gestern. Also heute.`,
    opts: [{ l: 'Mitternacht am Silberkai', to: 'g_nacht' }]
  },
  g_nacht: {
    t: 'Die Treppe unter dem Ankerhaus', time: s => `Tag ${s.day}, Mitternacht · Silberkai`,
    text: `Der Silberkai ist das reiche Ufer. Weiße Häuser, Laternen, geschnitzte Türen. Das größte Haus trägt einen goldenen Anker über dem Portal. Darunter führt eine steinerne Treppe hinunter zum Wasser.

Corvin steht auf der untersten Stufe. Du drückst dich in den Schatten unter dem Treppenbogen. Wasser schwappt gegen die Steine.

Ein Boot gleitet heran, ohne Laterne. Drei Männer mit Schwertern steigen aus. Dann eine Frau in einem nachtblauen Umhang, tief verschleiert, auf einen Stock gestützt. Ihr Atem geht schwer.

„Das Glas“, sagt sie. Ihre Stimme ist alt, viel älter als noch vor ein paar Tagen.`,
    opts: [{ l: 'Still bleiben und warten, bis sie das Glas in der Hand hat', roll: { k: 'Heimlichkeit', dc: 14, ok: 'g_zugriff', fail: 'g_entdeckt' } }]
  },
  g_zugriff: {
    t: 'Ein Herzschlag', time: s => `Tag ${s.day}, Mitternacht · Silberkai`,
    text: `Niemand bemerkt dich. Corvin zieht das Glas aus dem Mantel. Die Frau greift danach mit beiden Händen. Ihr Handschuh rutscht, die Haut darunter ist fleckig und dünn.

Sie hebt das Glas. Sie will es zerbrechen, hier, sofort, an ihrer eigenen Brust.

Jetzt.`,
    opts: [{ l: 'Aus dem Schatten springen und ihr das Glas aus der Hand schlagen', roll: { k: 'Akrobatik', dc: 13, ok: 'g_gefasst', fail: 'g_zerbricht' } }]
  },
  g_entdeckt: {
    t: 'Ein Schatten zu viel', time: s => `Tag ${s.day}, Mitternacht · Silberkai`,
    text: `Ein Stein rutscht unter deinem Fuß. Einer der Söldner fährt herum. „Unter der Treppe!“

Die Frau reißt Corvin das Glas aus der Hand. Du springst vor, aber sie ist schneller, als eine alte Frau sein sollte.`,
    opts: [{ l: 'Ihr nach!', roll: { k: 'Akrobatik', dc: 16, ok: 'g_gefasst', fail: 'g_zerbricht' } }]
  },
  g_gefasst: {
    t: 'Mit dem Glas in der Hand', time: s => `Tag ${s.day}, Mitternacht · Silberkai`,
    enter: s => { on(s, 'glas_falle', 'maraven_altert', 'maraven_haft'); s.xp += 150; },
    text: `Deine Handkante trifft ihr Handgelenk. Das Glas fliegt, du fängst es im Fallen, mit der anderen Hand, einen Fingerbreit über den Steinen.

Saria schießt. Ein Söldner schreit und lässt das Schwert fallen. Brannoc und Bolzen kommen aus der Gasse, Brühl und seine Wachen aus dem Bootsschuppen. Die anderen Söldner springen ins Boot und rudern in die Dunkelheit. Einer von ihnen ist groß, mit einer Narbe über dem Auge. Er sieht dich an, bevor er verschwindet.

Die Frau steht auf der Treppe, ohne Stock, ohne Glas. Brühl zieht ihr den Schleier vom Gesicht.

Es ist Isolde Maraven. Ihr Gesicht ist das einer sehr alten Frau, mit tiefen Falten und weißen Haaren. Nur ihre Augen sind noch hart und jung.

„Ihr wisst nicht, mit wem Ihr redet“, zischt sie.

„Doch“, sagt Brühl. „Mit einer Gefangenen der Stadt Yartar.“

Corvin nimmt dir das Glas aus der Hand. Er geht zum Wasser und zerbricht es auf den Stufen. Silberne Funken fliegen über den Fluss zum Kaiviertel.`,
    opts: [DONE('Zurück in den Aal')]
  },
  g_zerbricht: {
    t: 'Fünfundzwanzig Jahre', time: s => `Tag ${s.day}, Mitternacht · Silberkai`,
    enter: s => on(s, 'maraven_jung', 'maraven_altert'),
    text: `Du bist einen Herzschlag zu spät.

Die Frau schlägt das Glas gegen ihre Brust. Es zerspringt. Silbernes Licht hüllt sie ein, und vor deinen Augen strafft sich ihr Rücken, ihre Hände werden glatt, ihr Atem wird leicht.

Sie lacht. Es ist das Lachen einer jungen Frau.

Die Söldner werfen sich zwischen euch. Ein großer Mann mit einer Narbe über dem Auge zieht sie ins Boot. Saria schießt, Brühl brüllt, aber das Boot verschwindet in der Dunkelheit.

Corvin steht auf der Treppe und starrt auf die Scherben. „Das war meine Schuld“, sagt er.

Brühl spuckt ins Wasser. „Ich habe gesehen, was ich gesehen habe. Vier meiner Leute auch. Wer immer sie war: Wir haben es gesehen.“`,
    opts: [DONE('Zurück in den Aal')]
  },

  /* ---------- G: ZHENT-UNTERSCHLUPF ---------- */
  s1: {
    t: 'Lagerhaus Sieben', time: s => `Tag ${s.day}, Nacht · Silberkai`,
    enter: s => on(s, 'lead_s'),
    text: `Lagerhaus Sieben ist ein langer Bau aus Stein am Ende des Silberkais. Über dem Tor hängt ein eiserner Anker. Durch die Ritzen der Fensterläden fällt Licht. Drinnen lachen Männer, Würfel klappern.

Nibbet späht durch ein Astloch. „Fünf, sechs Leute. Waffen an der Wand. Ein Tisch voller Papiere. Und hinten eine Treppe zu einem Büro.“

Saria zeigt auf das Dach. „Oben gibt es eine Luke.“`,
    opts: [
      { l: 'Mit Nibbet über das Dach ins Büro schleichen', roll: { k: 'Heimlichkeit', dc: 14, ok: 's_leise', fail: 's_kampf' } },
      { l: 'Die Tür eintreten und angreifen', to: 's_kampf' },
      { l: 'Brühl holen und das Lagerhaus im Namen der Stadt durchsuchen', to: 's_bruehl' }
    ]
  },
  s_leise: {
    t: 'Papiere im Dunkeln', time: s => `Tag ${s.day}, Nacht · Lagerhaus Sieben, Büro`,
    enter: s => { on(s, 'b_siegel', 'warnung_archiv', 'zhent_geschwaecht'); s.xp += 150; },
    text: `Du gleitest durch die Dachluke wie ein Schatten, Nibbet hinter dir. Unter euch würfeln die Söldner und streiten. Niemand sieht nach oben.

Im Büro liegen Frachtlisten der Maraven-Reederei, Säckchen mit gestempeltem Silber und ein Brief, gefaltet, mit einem Siegel aus blauem Wachs: **ein Anker**.

> Voss. Die Lady aus Blacksoil ist nicht mehr wichtig. Das Archiv in der Wasserbaron-Halle muss brennen, bevor der Prozess beginnt, und mit ihm das Buch. Der Alte darf nicht sprechen. Ihr bekommt das Doppelte. Keine Fehler mehr. – I.

Nibbet pfeift leise durch die Zähne. „Das ist ein Todesurteil. Für sie.“

Ihr nehmt den Brief und verschwindet, so leise, wie ihr gekommen seid. Am nächsten Morgen findet die Stadtwache das Lagerhaus leer. Die Zhentarim wissen jetzt, dass jemand da war.`,
    opts: [DONE()]
  },
  s_bruehl: {
    t: 'Im Namen der Stadt', time: s => `Tag ${s.day}, Nacht · Lagerhaus Sieben`,
    text: `Brühl kommt mit sechs Wachen. Er klopft mit dem Schwertknauf an das Tor. „Stadtwache Yartar! Aufmachen!“

Drinnen wird es still. Dann fliegen die Fensterläden auf, und Armbrustbolzen pfeifen heraus. Ein Wächter fällt.

„So viel zum Namen der Stadt“, knurrt Brannoc und zieht das Schwert.`,
    opts: [{ l: 'Kämpfen', to: 's_kampf2' }]
  },
  s_kampf: {
    t: 'Kampf im Lagerhaus', time: s => `Tag ${s.day}, Nacht · Lagerhaus Sieben`,
    text: `Ein Brett knarrt. Ein Würfelbecher fällt. Sechs Köpfe drehen sich zu euch.

„Der Drow!“, ruft einer. „Voss hat gesagt, wenn der Drow kommt …“ Er zieht das Schwert, statt den Satz zu beenden.`,
    combat: {
      foeInit: 2,
      foes: s => [MERC(1), MERC(2), MERC(3), MERC(4), MERC(5), XBOW(1), XBOW(2), ZMAGE('Zhent-Magierin', 40)].map(f => Object.assign(f, { tx: .4 })),
      win: 's_sieg', lose: 's_lose',
      after: s => { s.xp += 250; }
    }
  },
  s_kampf2: {
    t: 'Sturm auf das Lagerhaus', time: s => `Tag ${s.day}, Nacht · Lagerhaus Sieben`,
    text: `Brühls Wachen rammen das Tor auf. Drinnen warten die Zhentarim.`,
    combat: {
      foeInit: 2,
      allies: s => ['Brannoc', 'Saria', 'Corvin', 'Maelis', 'Nibbet', 'Bolzen', 'Asche', 'Wachen'],
      foes: s => [MERC(1), MERC(2), MERC(3), MERC(4), MERC(5), MERC(6), XBOW(1), XBOW(2), ZMAGE('Zhent-Magierin', 40)].map(f => Object.assign(f, { tx: .4 })),
      win: 's_sieg', lose: 's_lose',
      after: s => { s.xp += 250; on(s, 'bruehl_lager'); }
    }
  },
  s_sieg: {
    t: 'Der Brief mit dem Anker', time: s => `Tag ${s.day}, Nacht · Lagerhaus Sieben`,
    enter: s => on(s, 'b_siegel', 'warnung_archiv', 'zhent_geschwaecht', 'hand_hilft'),
    text: `Der letzte Söldner wirft das Schwert weg und hebt die Hände. Kalder Voss ist nicht hier. „Der Hauptmann ist in der Stadt“, keucht ein Gefangener. „Er sagt nie, wo.“

Im Büro oben findet Nibbet Frachtlisten der Maraven-Reederei, Säckchen mit gestempeltem Silber und einen Brief mit einem Siegel aus blauem Wachs: **ein Anker**.

> Voss. Die Lady aus Blacksoil ist nicht mehr wichtig. Das Archiv in der Wasserbaron-Halle muss brennen, bevor der Prozess beginnt, und mit ihm das Buch. Der Alte darf nicht sprechen. Ihr bekommt das Doppelte. Keine Fehler mehr. – I.

„I. wie Isolde“, sagt Corvin.

Am nächsten Morgen liegt vor der Tür des Aals ein Fisch, sauber ausgenommen, mit einem Zettel: *Gut gemacht. – R.*`,
    opts: [DONE()]
  },
  s_lose: {
    t: 'Rückzug', time: s => `Tag ${s.day}, Nacht · Silberkai`,
    enter: s => on(s, 'zhent_geschwaecht'),
    text: `Du kommst in einer Gasse zu dir, Maelis über dir, Brannoc keucht neben dir. „Wir haben dich rausgezogen“, sagt er. „Sie sind über den Fluss geflohen. Das Lagerhaus brennt.“

Hinter euch lodern Flammen aus den Fenstern von Lagerhaus Sieben. Alle Papiere, alles Silber: Asche.

Aber die Zhentarim sind weniger geworden.`,
    opts: [DONE()]
  },

  /* ================= NÄCHTE ================= */
  n_ruhig: {
    t: 'Die Nacht', time: s => `Tag ${s.day}, Nacht · Gekenterter Aal`,
    text: s => [
      'Die Nacht ist ruhig. Asche liegt vor deiner Tür. Unten im Schankraum singt Brannoc ein Söldnerlied, falsch, aber laut.',
      'Du sitzt am Fenster und siehst zu, wie der Mond über dem Fluss wächst. Irgendwo bellt ein Hund. Die Gezeitenuhr bleibt still.',
      'Es regnet. Nibbet und Saria spielen Karten, und Nibbet gewinnt jedes Mal. Saria behauptet, er schummelt. Er behauptet, Gnome schummeln nie. Beide lachen.',
      'In deiner Trance siehst du das Kloster der Stillen Berge. Bruder Halvard steht im Obstgarten und sagt etwas, das du nicht verstehst. Dann wirst du wach, und es ist Morgen.'
    ][s.day % 4],
    opts: [{ l: 'Der nächste Morgen', to: 'morgen' }]
  },
  n_gift: {
    t: 'Wein um Mitternacht', time: s => `Tag ${s.day}, Mitternacht · Gekenterter Aal`,
    enter: s => on(s, 'gift_done'),
    text: s => `Jemand hämmert an deine Tür. ${s.f.ashill_tot ? 'Es ist ein junger Wachmann aus der Halle, außer Atem.' : 'Es ist Hrolf, außer Atem, die Axt in der Hand.'}

„Im Kerker“, keucht er. „Eine Schwester des Ilmater ist gekommen. Wenna Strick hat sie reingelassen, mit einem Korb voll Brot und Wein für die Gefangenen. Um Mitternacht! Welche Priesterin kommt um Mitternacht?“

Maelis ist schon im Flur, das Haar offen. „Ilmater-Priester tragen keine Waffen“, sagt sie. „Aber sie hatte eine Begleitung, sagst du?“

„Drei Träger. Große Kerle. Und wer weiß, wer noch draußen wartet.“`,
    opts: [
      { l: 'Sofort loslaufen, nur mit Nibbet und Asche', to: 'n_gift_schnell' },
      { l: 'Alle wecken und gemeinsam gehen', to: 'n_gift_spaet' }
    ]
  },
  n_gift_schnell: {
    t: 'Die falsche Schwester', time: s => `Tag ${s.day + 1}, ~00:10 · Kerker unter der Wasserbaron-Halle`,
    text: s => `Du rennst über die nassen Dächer, Nibbet keuchend hinter dir, Asche unten auf der Straße. In sechs Minuten seid ihr an der Halle.

Im Kerker brennt nur eine Fackel. Wenna Strick schläft auf ihrem Stuhl, zu tief, mit offenem Mund. Ein umgekippter Becher liegt neben ihr.

Vor Orsolans Zelle kniet eine Frau im grauen Habit des Ilmater. Sie hält ihm einen Becher durch das Gitter. Orsolan greift mit zitternden Händen danach.

„Trink, alter Mann“, sagt sie sanft. „Es ist gegen die Schmerzen.“

Hinter ihr stehen drei Männer mit Schwertern unter den Mänteln. Sie drehen sich zu dir um.`,
    opts: [{ l: 'Angreifen, bevor er trinkt!', to: 'n_gift_k1' }]
  },
  n_gift_k1: {
    t: 'Kampf im Kerker', time: s => `Tag ${s.day + 1}, ~00:10 · Kerker`,
    text: `Du schlägst Orsolan den Becher aus der Hand. Der Wein spritzt über den Boden und zischt auf den Steinen.

Die Frau im grauen Habit springt zurück und zieht zwei Dolche. Ihre Klingen glänzen feucht.

*Ziel: Besiege Lyss, die Giftmischerin, und ihre Begleiter.*`,
    combat: {
      foeInit: 4,
      allies: s => ['Nibbet', 'Asche'].concat(s.f.ashill_tot ? [] : ['Hrolf']),
      foes: s => [
        { n: 'Lyss, die Giftmischerin', hp: 55, ac: 15, dex: 4, con: 2, tx: .7, flee: .2, at: [{ n: 'Vergifteter Dolch', b: 7, d: '1d4+4', t: 'Stich', x: 2, fx: (s, C) => { const r = YB.rnd(20) + 3; if (r < 14) { const d = YB.roll('2d6'); s.hp = Math.max(0, s.hp - d.t); C.lines.push(`Gift! KON-RW SG 14: ${r} → misslungen, ${d.t} Giftschaden → ${s.hp}/${s.hpMax} TP`); if (s.hp === 0 && C.phase !== 'down') { C.phase = 'down'; C.lines.push('<b class="no">Xaelith geht zu Boden – bewusstlos!</b>'); } } else C.lines.push(`Gift! KON-RW SG 14: ${r} → widerstanden`); } }] },
        Object.assign(MERC(1), { tx: .45 }), Object.assign(MERC(2), { tx: .45 }), Object.assign(MERC(3), { tx: .45 })
      ],
      win: 'n_gift_sieg', lose: 'n_gift_lose',
      after: (s, C) => { s.xp += 200; if (C.foes[0].st.fled) on(s, 'lyss_floh'); }
    }
  },
  n_gift_spaet: {
    t: 'Zu spät?', time: s => `Tag ${s.day + 1}, ~00:25 · Kerker unter der Wasserbaron-Halle`,
    text: `Es dauert, bis alle wach und bewaffnet sind. Brannoc sucht seinen zweiten Stiefel. Dann rennt ihr durch die Gassen.

Im Kerker brennt nur eine Fackel. Wenna Strick schläft auf ihrem Stuhl, mit offenem Mund. Ein umgekippter Becher liegt neben ihr.

Eine Frau im grauen Habit geht gerade die Reihe der Zellen entlang, einen Krug in der Hand. Vor Orsolans Zelle liegt ein leerer Becher. Der alte Mann liegt auf dem Boden und atmet flach und rasselnd.

„Schwester“, sagt Maelis kalt. „Ilmater teilt Schmerz. Er bringt ihn nicht.“

Die Frau lässt den Krug fallen und zieht zwei feuchte Dolche. Fünf Männer kommen aus dem Schatten der Treppe, einer mit einer Armbrust.`,
    combat: {
      foeInit: 4,
      foes: s => [
        { n: 'Lyss, die Giftmischerin', hp: 55, ac: 15, dex: 4, con: 2, tx: .6, flee: .2, at: [{ n: 'Vergifteter Dolch', b: 7, d: '1d4+4', t: 'Stich', x: 2 }] },
        MERC(1), MERC(2), MERC(3), MERC(4), XBOW(1)
      ],
      win: 'n_gift_orsolan', lose: 'n_gift_lose',
      after: (s, C) => { s.xp += 200; if (C.foes[0].st.fled) on(s, 'lyss_floh'); }
    }
  },
  n_gift_orsolan: {
    t: 'Gift', time: s => `Tag ${s.day + 1}, ~00:40 · Kerker`,
    text: s => `${s.f.lyss_floh ? 'Die Giftmischerin ist entkommen, die Treppe hinauf in die Nacht.' : 'Die Giftmischerin liegt gefesselt am Boden.'} Maelis ist schon bei Orsolan. Sie dreht ihn auf die Seite, riecht an dem Becher, flucht leise in einer Sprache, die du nicht kennst.

„Schwarzer Lotus, glaube ich. Er ist alt. Sein Herz ist schwach.“ Sie legt beide Hände auf seine Brust.`,
    opts: [{ l: 'Maelis kämpft um Orsolans Leben', roll: { who: 'Maelis', k: 'Heilkunde', dc: 15, ok: 'n_gift_gerettet', fail: 'n_gift_tot' } }]
  },
  n_gift_gerettet: {
    t: 'Noch nicht', time: s => `Tag ${s.day + 1}, ~01:00 · Kerker`,
    text: `Silbernes Licht fließt aus Maelis' Händen. Orsolan hustet, spuckt, ringt nach Luft. Dann öffnet er die Augen.

„Noch nicht“, flüstert er. „Ich habe … noch etwas zu sagen.“

Wenna Strick wacht auf, sieht die Leichen und die Fesseln und wird bleich. „Bei allen Göttern. Sie hat mir Wein gegeben. Für die Nachtwache.“ Von jetzt an, schwört sie, kommt niemand mehr in den Kerker, der nicht den Siegelring der Baronin trägt.`,
    opts: [{ l: 'Zurück in den Aal. Der Morgen kommt bald.', to: 'morgen_nach_gift' }]
  },
  n_gift_tot: {
    t: 'Die letzte Stunde', time: s => `Tag ${s.day + 1}, ~01:00 · Kerker`,
    enter: s => on(s, 'orsolan_tot'),
    text: `Maelis betet, bis ihr Licht flackert. Orsolan greift nach deiner Hand. Seine Finger sind kalt wie Glas.

„Liane“, flüstert er. „Es ist … vorwärts. Die Zeit läuft vorwärts.“

Dann wird er still.

Corvin steht in der Tür der Zelle. Er sagt lange nichts. Dann: „Er sollte vor Gericht. Nicht so.“

Was Orsolan wusste, nimmt er mit. Vor Gericht wird er nicht mehr sprechen.`,
    opts: [{ l: 'Zurück in den Aal. Der Morgen kommt bald.', to: 'morgen_nach_gift' }]
  },
  n_gift_sieg: {
    t: 'Verschütteter Wein', time: s => `Tag ${s.day + 1}, ~00:30 · Kerker`,
    text: s => `${s.f.lyss_floh ? 'Die Giftmischerin springt über die Treppe davon, schneller als eine Katze. Weg.' : 'Die Giftmischerin liegt gefesselt am Boden und spuckt dir vor die Füße. „Ich sage nichts.“ In ihrem Korb findet Nibbet ein Säckchen Silber. Jede Münze trägt einen Anker.'}

Orsolan sitzt auf seiner Pritsche und sieht auf die zischende Pfütze am Boden. „Sie will mich wirklich tot sehen“, sagt er leise. Es klingt beinahe zufrieden. „Dann bin ich noch wichtig.“

Wenna Strick wacht auf, sieht die Bewusstlosen und wird bleich. „Sie hat mir Wein gegeben. Für die Nachtwache.“ Von jetzt an, schwört sie, kommt niemand mehr in den Kerker, der nicht den Siegelring der Baronin trägt.`,
    opts: [{ l: 'Zurück in den Aal. Der Morgen kommt bald.', to: 'morgen_nach_gift' }]
  },
  n_gift_lose: {
    t: 'Dunkelheit im Kerker', time: s => `Tag ${s.day + 1}, ~01:00 · Kerker`,
    enter: s => on(s, 'orsolan_tot'),
    text: `Als du zu dir kommst, kniet Maelis über dir. Die Fackel ist fast heruntergebrannt.

„Sie sind weg“, sagt sie. „Und Orsolan …“ Sie schüttelt den Kopf.

Der alte Mann liegt in seiner Zelle, den Becher noch in der Hand. Sein Gesicht ist ruhig.

Was Orsolan wusste, nimmt er mit. Vor Gericht wird er nicht mehr sprechen.`,
    opts: [{ l: 'Zurück in den Aal', to: 'morgen_nach_gift' }]
  },
  morgen_nach_gift: {
    t: 'Ein kurzer Schlaf', time: s => `Tag ${s.day + 1}, früher Morgen · Gekenterter Aal`,
    text: `Du gehst für ein paar Stunden in Trance. Es reicht nicht ganz, aber es reicht.`,
    opts: [{ l: 'Der Morgen', to: 'morgen' }]
  },
  n_glas: {
    t: 'Ein Ticken im Flur', time: 'Tag 26, Nacht · Gekenterter Aal',
    enter: s => on(s, 'glas_nacht'),
    text: s => `In der dritten Stunde nach Mitternacht hörst du etwas. Kein Ticken diesmal. Ein Kratzen. Jemand macht sich am Fenster ${s.f.glas_corvin ? 'von Corvins Zimmer' : 'des Nebenzimmers'} zu schaffen.

${s.f.glas_corvin ? 'Corvin wollte nicht schlafen. Aber er ist doch eingeschlafen, den Kopf auf dem Tisch.' : 'Corvin schläft. Unter seinem Kopfkissen liegt etwas, von dem du nichts weißt.'}`,
    opts: [{ l: 'Lauschen, aufspringen, nachsehen', roll: { k: 'Wahrnehmung', dc: 14, ok: 'n_glas_ok', fail: 'n_glas_weg' } }]
  },
  n_glas_ok: {
    t: 'Ein Dieb am Fenster', time: 'Tag 26, Nacht · Gekenterter Aal',
    enter: s => on(s, 'glas_entschieden', 'glas_zerbrochen'),
    text: s => `Du bist in Corvins Zimmer, bevor das Fenster ganz offen ist. Ein dünner Junge hängt am Rahmen, ein Messer zwischen den Zähnen. Als er dich sieht, lässt er los und fällt zwei Stockwerke tief in einen Haufen Netze. Er rennt davon.

Corvin ist wach. Er greift unter sein Kopfkissen und zieht ein Stundenglas hervor. Silbriger Sand, der nach oben rieselt.

${s.f.glas_corvin ? '„Sie wussten, wo es ist“, sagt er.' : '„Ich hätte es dir sagen sollen“, sagt er. „Ich habe es in der Uhrkammer eingesteckt.“'} Er sieht das Glas lange an. „Es bringt nur Unglück.“

Am Morgen gehen alle zusammen zum Ufer. Corvin zerbricht das Glas auf den Steinen. Silberne Funken fliegen über das Kaiviertel.`,
    opts: [{ l: 'Der nächste Morgen', to: 'morgen' }]
  },
  n_glas_weg: {
    t: 'Gestohlen', time: 'Tag 26, Nacht · Gekenterter Aal',
    enter: s => on(s, 'glas_entschieden', 'glas_gestohlen', 'maraven_jung'),
    text: s => `Als du in Corvins Zimmer kommst, steht das Fenster offen und der Vorhang weht. Corvin sitzt im Bett und tastet unter seinem Kopfkissen. Dann wird er ganz still.

„Weg“, sagt er.

${s.f.glas_corvin ? '' : 'Er erzählt dir alles: Er hat in der Uhrkammer ein Stundenglas eingesteckt. Ein volles. '}Unten in der Gasse siehst du nur noch einen Schatten, der um die Ecke verschwindet.

Maelis steht in der Tür. „Irgendwo in der Stadt“, sagt sie leise, „wird heute Nacht jemand fünfundzwanzig Jahre jünger.“`,
    opts: [{ l: 'Der nächste Morgen', to: 'morgen' }]
  }
});
