/* Artikel «Altersentwertung nach Bauteilen» (Wissen).

   Text von Fabian, wörtlich übernommen aus «Valanto-Artikel-Altersentwertung-
   zur-Pruefung.docx» (Entwurf vom 2.10.2026). Einzige Änderung: die
   Entwurfszeile ist ersetzt durch «Stand: Dezember 2026». Nur Deutsch – der
   Artikel steht bewusst nicht in den Locales, die FR/EN-Fassung der Seite zeigt
   ihn deutsch mit Hinweis (src/pages/WissenArtikel.jsx).

   Fachangaben (nicht-lineare Ansätze/Barwertrelation, Umgebung ca. 30 Jahre,
   Küchengeräte/Malerarbeiten) bestätigt Jürg vor dem Live-Schalten. Die
   Richtwerte entsprechen der Vorbelegung des Bauteil-Rasters in der App –
   ändern sie sich dort, hier nachziehen.

   Ein Absatz ist ein String; Absätze mit fettem Einstieg sind { term, text }. */

export const PATH = '/wissen/altersentwertung-nach-bauteilen/'

/* Erstveröffentlichung für Article-JSON-LD. Sichtbar ist nur «Dezember 2026». */
export const DATE_PUBLISHED = '2026-12-09'

export const article = {
  title: 'Altersentwertung nach Bauteilen: So wird der Realwert nachvollziehbar',
  stand: 'Stand: Dezember 2026',
  metaDescription:
    'Im Realwert einer Liegenschaft steckt eine Zahl, über die oft gestritten wird: die Altersentwertung. ' +
    'Wer sie nach Bauteilen rechnet, zeigt auf einen Blick, wo das Gebäude Wert verloren hat – und wo eine Renovation ihn zurückgebracht hat.',
  lead:
    'Im Realwert einer Liegenschaft steckt eine Zahl, über die oft gestritten wird: die Altersentwertung. Wer sie pauschal schätzt, kann sie schwer begründen. Wer sie nach Bauteilen rechnet, zeigt auf einen Blick, wo das Gebäude Wert verloren hat – und wo eine Renovation ihn zurückgebracht hat.',
  summary: {
    term: 'Kurz gesagt:',
    text: 'Die Altersentwertung zieht vom Neuwert des Gebäudes ab, was durch Alter und Abnutzung verbraucht ist. Nach Bauteilen gerechnet, erhält jedes Bauteil einen Anteil am Gebäudewert und eine Lebensdauer. Seine Entwertung ist das Alter seit Bau oder letzter Erneuerung geteilt durch die Lebensdauer – linear und höchstens 100 %. Die gewichtete Summe aller Bauteile ergibt die Entwertung des Gebäudes. So wirkt eine Renovation genau dort, wo investiert wurde.',
  },

  realwert: {
    h2: 'Wo die Altersentwertung im Realwert steht',
    paragraphs: [
      'Der Realwert (auch Sachwert) setzt sich aus dem Landwert und dem Zeitwert der Bauten zusammen. Den Zeitwert ermittelt man in zwei Schritten: Zuerst wird der Neuwert bestimmt – was es heute kosten würde, das Gebäude neu zu erstellen, gegliedert nach dem Baukostenplan (BKP). Davon zieht man die Altersentwertung ab.',
      'Dieser Artikel behandelt die Altersentwertung des Gebäudes selbst (BKP 2) – den grössten und am meisten diskutierten Posten. Die Umgebung (BKP 4) mit Garten, Zufahrt und Einfriedung wird separat entwertet, typischerweise mit einer Lebensdauer um 30 Jahre. Besondere Ausstattungen (BKP 9) werden je Position über Alter und Lebensdauer entwertet.',
    ],
  },

  pauschal: {
    h2: 'Methode 1: pauschal über das wirtschaftliche Alter',
    paragraphs: [
      'Die klassische Methode fasst das Gebäude in wenige Gruppen – etwa Rohbau, Ausbau und Installationen – und gibt jeder Gruppe ein Alter und ein Gewicht. Der gewichtete Durchschnitt ergibt das wirtschaftliche Alter des Gebäudes. Geteilt durch die wirtschaftliche Gesamtlebensdauer ergibt sich der Entwertungssatz.',
      'Die Methode ist schnell und für einheitliche, kaum erneuerte Bauten gut geeignet. Ihre Schwäche zeigt sich bei Liegenschaften, die gezielt renoviert wurden: Ob die Fenster oder die Küche ersetzt wurden, verschwindet im Durchschnitt – und lässt sich im Gutachten nur mit Worten begründen.',
    ],
  },

  bauteile: {
    h2: 'Methode 2: Entwertung nach Bauteilen',
    intro:
      'Beim Bauteil-Raster wird das Gebäude in vier Gruppen und darin in einzelne Bauteile gegliedert. Jede Gruppe hat einen Anteil am Gebäudewert, jedes Bauteil einen Anteil an seiner Gruppe und eine typische Lebensdauer. Massgebend ist das technische Alter: die Jahre seit dem Bau oder – wenn das Bauteil erneuert wurde – seit der Erneuerung.',
    formulas: [
      'Entwertung eines Bauteils = technisches Alter ÷ Lebensdauer, linear, höchstens 100 %.',
      'Beitrag zur Gesamtentwertung = Gruppenanteil × Bauteilanteil × Entwertung des Bauteils.',
      'Entwertung des Gebäudes = Summe aller Beiträge.',
    ],
    afterFormulas:
      'Die lineare Entwertung ist eine praxistaugliche Näherung. Die Schweizer Bewertungsstandards kennen auch nicht-lineare Ansätze, bei denen der Minderwert mit zunehmendem Alter stärker steigt, sowie die Barwertrelation. Die lineare Rechnung hat den Vorteil, dass jede Zahl im Gutachten ohne Tabellenwerk nachvollziehbar bleibt.',
    tableTitle: 'Richtwerte für ein Wohngebäude (Anteile und Lebensdauer)',
    tableHead: ['Gruppe', 'Anteil am Gebäude', 'Bauteile (Anteil in der Gruppe · Lebensdauer)'],
    /* Bauteile wörtlich wie im Text («Fassade 23 % · 30 J.»), je Bauteil eine
       Zeile statt einer durchlaufenden «·»-Kette. */
    tableRows: [
      ['Grundsubstanz', '50 %', ['Tragstruktur, Rohbau · 100 Jahre']],
      [
        'Gebäudehülle',
        '20 %',
        ['Fassade 23 % · 30 J.', 'Dach 30 % · 40 J.', 'Fenster 40 % · 25 J.', 'Beschattung 7 % · 25 J.'],
      ],
      [
        'Installationen',
        '18 %',
        [
          'Wärmeerzeugung 23 % · 20 J.',
          'Wärmeverteilung 16 % · 40 J.',
          'Wasserleitungen 14 % · 35 J.',
          'Abwasserleitungen 13 % · 40 J.',
          'Elektro 34 % · 35 J.',
        ],
      ],
      [
        'Innenausbau',
        '12 %',
        [
          'Küche 25 % · 25 J.',
          'Bad 20 % · 30 J.',
          'Bodenbeläge 25 % · 30 J.',
          'Wandbeläge 10 % · 25 J.',
          'Deckenbeläge 10 % · 30 J.',
          'Diverser Ausbau 10 % · 25 J.',
        ],
      ],
    ],
    afterTable: [
      'Die Werte sind Richtwerte aus der Bewertungspraxis, keine Norm. Bei einem Gebäude mit besonders hochwertiger Hülle oder einfacher Installation passt man Anteile und Lebensdauern an – wichtig ist, dass die Anteile jeder Ebene zusammen 100 % ergeben und die Anpassung im Gutachten begründet ist.',
      'Innerhalb eines Bauteils können die Lebensdauern stark streuen: Küchengeräte halten oft nur 10 bis 15 Jahre, das Küchenmobiliar 20 bis 30. Malerarbeiten sind nach rund 8 bis 10 Jahren fällig, Plattenbeläge halten deutlich länger. Wer solche Unterschiede abbilden will, teilt das Bauteil auf.',
    ],
  },

  beispiel: {
    h2: 'Rechenbeispiel: Einfamilienhaus mit Teilrenovation',
    intro:
      'Ein Einfamilienhaus mit Baujahr 1990 wird per 2026 bewertet. 2015 wurden Fenster, Beschattung und Heizung ersetzt, 2018 das Bad. Alles andere ist im Originalzustand. Das Gebäude ist also 36 Jahre alt, die 2015 erneuerten Bauteile 11 Jahre, das Bad 8 Jahre.',
    tableTitle: 'Entwertung je Gruppe (gerundet)',
    tableHead: ['Gruppe', 'Anteil', 'Entwertung in der Gruppe', 'Beitrag'],
    tableRows: [
      ['Grundsubstanz (36 von 100 Jahren)', '50 %', '36,0 %', '18,0 %'],
      ['Gebäudehülle (Fassade und Dach alt, Fenster neu)', '20 %', '70,7 %', '14,1 %'],
      ['Installationen (Heizung neu, Leitungen alt)', '18 %', '86,8 %', '15,6 %'],
      ['Innenausbau (Bad neu, Rest alt)', '12 %', '85,3 %', '10,2 %'],
    ],
    tableTotal: ['Total Altersentwertung', '100 %', '', '58,0 %'],
    effectTitle: 'Was die Renovationen ausmachen',
    effect: [
      'Ohne die Erneuerungen von 2015 und 2018 läge die Entwertung bei 66,9 %.',
      'Bei einem Neuwert des Gebäudes von CHF 1’000’000 beträgt der Zeitwert damit rund CHF 420’000 statt rund CHF 331’000.',
      'Die gezielten Investitionen sind im Realwert also mit rund CHF 89’000 sichtbar – und jede Zahl lässt sich auf ein Bauteil zurückführen.',
    ],
    outro:
      'Mit der pauschalen Methode müsste man die Wirkung derselben Renovationen über ein angepasstes wirtschaftliches Alter schätzen. Das Ergebnis kann ähnlich sein, die Herleitung bleibt aber eine Ermessensfrage.',
  },

  praxis: {
    h2: 'Worauf es in der Praxis ankommt',
    items: [
      {
        term: 'Erneuerungsjahr statt Baujahr:',
        text: 'Für ein ersetztes Bauteil beginnt das Alter mit der Erneuerung neu. Eine Teilerneuerung (z. B. nur die Hälfte der Fenster) lässt sich über ein mittleres Erneuerungsjahr oder eine Aufteilung des Bauteils abbilden.',
      },
      {
        term: 'Höchstens 100 %:',
        text: 'Ein Bauteil, das älter ist als seine Lebensdauer, ist vollständig entwertet, aber nicht mehr. Das Gebäude als Ganzes behält den Wert der Teile, die noch nicht abgeschrieben sind – vor allem der Grundsubstanz.',
      },
      {
        term: 'Stichtag beachten:',
        text: 'Das Alter wird auf das Jahr des Bewertungsstichtags gerechnet, nicht auf das Datum, an dem das Gutachten geschrieben wird.',
      },
      {
        term: 'Bauschäden separat abziehen:',
        text: 'Akuter Sanierungsbedarf oder Bauschäden werden nicht über eine künstlich verkürzte Lebensdauer abgebildet, sondern als eigener Betrag (Sofortinvestition) vom Zeitwert abgezogen. So wird nichts doppelt gezählt und der Abzug bleibt begründbar.',
      },
      {
        term: 'Werterhaltend oder wertvermehrend:',
        text: 'Eine werterhaltende Renovation (gleicher Standard, neu) setzt das Alter des Bauteils zurück und führt den Zeitwert wieder an den Neuwert heran. Eine wertvermehrende Investition (höherer Standard, mehr Fläche) erhöht dagegen den Neuwert selbst.',
      },
      {
        term: 'Begründen, wo man abweicht:',
        text: 'Richtwerte sind ein Startpunkt. Wer eine Lebensdauer verkürzt oder verlängert, sollte den Grund nennen (Material, Zustand, Nutzung).',
      },
    ],
  },

  /* Auch Quelle der FAQPage (JSON-LD) – zeichengleich zur Seite. */
  faq: {
    h2: 'Häufige Fragen',
    items: [
      {
        q: 'Wie lange hält welches Bauteil?',
        a: 'Als Richtwerte gelten für Wohngebäude etwa: Heizung (Wärmeerzeugung) 20 Jahre, Fenster, Beschattung und Küche 25 Jahre, Fassade und Bad 30 Jahre, Wasser- und Elektroleitungen 35 Jahre, Dach, Wärmeverteilung und Abwasserleitungen 40 Jahre, Grundsubstanz rund 100 Jahre. Küchengeräte und Malerarbeiten halten deutlich kürzer, etwa 8 bis 15 Jahre. Im Einzelfall entscheidet der Zustand vor Ort.',
      },
      {
        q: 'Was passiert mit der Altersentwertung nach einer Renovation?',
        a: 'Für das erneuerte Bauteil zählt das Erneuerungsjahr statt des Baujahrs – sein Alter beginnt neu und seine Entwertung sinkt entsprechend. Die übrigen Bauteile bleiben unverändert.',
      },
      {
        q: 'Kann die Altersentwertung mehr als 100 % betragen?',
        a: 'Nein. Jedes Bauteil wird höchstens zu 100 % entwertet. Da die Grundsubstanz eine lange Lebensdauer hat, bleibt die Entwertung eines ganzen Gebäudes in der Regel deutlich darunter.',
      },
      {
        q: 'Pauschal oder nach Bauteilen – was ist besser?',
        a: 'Für einheitliche, kaum erneuerte Gebäude reicht oft die pauschale Methode über das wirtschaftliche Alter. Wurde gezielt renoviert, ist die Rechnung nach Bauteilen genauer und im Gutachten leichter zu begründen.',
      },
    ],
  },

  valanto: {
    h2: 'So rechnet Valanto',
    text: 'In Valanto wählen Bewerterinnen und Bewerter im Realwert zwischen der gewichteten Alterstabelle (wirtschaftliches Alter) und dem Bauteil-Raster. Das Raster ist mit den Richtwerten aus diesem Artikel vorbelegt, jede Zeile lässt sich anpassen, das Baujahr kommt aus den Basisdaten, Erneuerungsjahre werden je Bauteil erfasst. Im Gutachten erscheint die Tabelle mit Anteil, Lebensdauer, technischem Alter, Entwertungssatz und Abzug in Franken.',
  },
}
