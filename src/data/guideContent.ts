export interface SolarhandelSet {
  id: string;
  name: string;
  subtitle: string;
  wpTotal: number;
  inverterW: number;
  moduleType: string;
  weightPerModuleKg: number;
  idealFor: string[];
  mountingIncluded: string;
  priceRangeEur: string;
  estimatedAnnualKwh: string;
  ctaLabel: string;
  affiliateUrl: string;
  scenarios: {
    location: ('balkon' | 'flachdach' | 'garten' | 'fassade')[];
    housing: ('miete' | 'eigentum')[];
    priority: ('leichtgewicht' | 'maximalertrag' | 'budget')[];
  };
}

export const SOLARHANDEL24_BASE_URL =
  'https://www.solarhandel24.de/?utm_source=pv-ratgeber&utm_medium=affiliate&utm_campaign=balkonkraftwerk-selber-bauen';

export const HERO_KEY_METRICS = [
  {
    value: '800 W',
    label: 'Einspeisegrenze Wechselrichter',
    detail: 'Gesetzliches Limit laut Solarpaket I',
  },
  {
    value: '2.000 Wp',
    label: 'Maximale Modulleistung',
    detail: 'Für höhere Erträge bei Schwachlicht',
  },
  {
    value: '~10 Min.',
    label: 'MaStR-Anmeldung',
    detail: 'Nur noch 5 Pflichtangaben online',
  },
  {
    value: '3–4 Jahre',
    label: 'Typische Amortisation',
    detail: 'Danach Jahrzehnte kostenloser Strom',
  },
];

export const MODULE_COMPARISON = [
  {
    feature: 'Zelltechnologie & Aufbau',
    mono: 'Monokristalline Glas-Folie-Module (meist N-Typ TOPCon oder PERC). Rückseite besteht aus robuster, leichter Kunststoff-Verbundfolie.',
    bifazial: 'Glas-Glas-Module mit transparentem Rückseitenglas. Vorder- und Rückseite wandeln direktes sowie reflektiertes Licht um.',
    flexible: 'Ultraleichte Kunststoff-Trägerplatte (ETFE) ohne Glas und Aluminiumrahmen.',
  },
  {
    feature: 'Gewicht pro Modul (~430–450 Wp)',
    mono: 'ca. 20 bis 22 kg',
    bifazial: 'ca. 23 bis 26 kg',
    flexible: 'ca. 3 bis 6 kg',
  },
  {
    feature: 'Mehrertrag durch Rückseite',
    mono: 'Keiner (0 %)',
    bifazial: '+5 bis +20 % bei hellem Untergrund oder offener Geländer-Montage',
    flexible: 'Keiner (0 %)',
  },
  {
    feature: 'Haltbarkeit & Garantie',
    mono: '12–15 Jahre Produktgarantie · ca. 25 Jahre Leistungsgarantie',
    bifazial: '25–30 Jahre Produkt- und lineare Leistungsgarantie',
    flexible: '5–10 Jahre Produktgarantie (empfindlicher gegen Hitze)',
  },
  {
    feature: 'Empfohlener Einsatzort',
    mono: 'Solides Stahlgeländer, Schrägdach, Garten',
    bifazial: 'Flachdach, Terrasse, Gitter-Balkon, weiße Hauswand',
    flexible: 'Alte Balkone mit Gewichtslimit, Mietwohnung ohne Bohren',
  },
];

export const SITE_CHECK_ITEMS = [
  {
    id: 'orientation',
    title: 'Ausrichtung zwischen Ost, Süd und West',
    detail:
      'Süd liefert den höchsten Jahresertrag. Ost/West verteilt den Strom gleichmäßiger auf Morgen und Abend – ideal für Berufstätige. Reine Nordlagen lohnen sich kaum.',
    weight: 25,
  },
  {
    id: 'shading',
    title: 'Mindestens 4–5 Stunden unverschattete Sonne',
    detail:
      'Schon ein schmaler Ast, eine Satellitenschüssel oder ein Nachbarbalkon kann den Ertrag eines Moduls um 30–60 % einbrechen lassen.',
    weight: 25,
  },
  {
    id: 'outlet',
    title: 'Außensteckdose (oder geschützte Durchführung) in Reichweite',
    detail:
      'Standard-Anschlusskabel sind 5 Meter lang. Prüfen Sie, ob eine Feuchtraum-Steckdose (IP44+) vorhanden ist, um Stolperfallen zu vermeiden.',
    weight: 20,
  },
  {
    id: 'statik',
    title: 'Tragfähigkeit & Befestigungspunkt geklärt',
    detail:
      'Standardmodule wiegen rund 22–25 kg pro Stück plus Halterung. Prüfen Sie bei Balkongeländern Handlaufstärke, Strebenabstand und Substanz.',
    weight: 15,
  },
  {
    id: 'space',
    title: 'Ausreichend Platz (ca. 1,76 m × 1,13 m pro Standardmodul)',
    detail:
      'Für zwei klassische 430–450 Wp Module benötigen Sie etwa 3,60 m Breite oder alternativ ein kompaktes 2-Modul-System mit kleineren Maßen.',
    weight: 15,
  },
];

export const ORIENTATION_DATA = [
  {
    direction: 'Süd (180°)',
    yieldFactor: '100 % (Referenz)',
    profile: 'Hohe Mittagsspitze zwischen 11:00 und 15:00 Uhr.',
    bestFor: 'Homeoffice, Wärmepumpe, Grundlast + Mittagskochen.',
  },
  {
    direction: 'Süd-Ost / Süd-West',
    yieldFactor: '92–96 %',
    profile: 'Sehr ausgewogen mit breitem Ertragsfenster bis in den Nachmittag.',
    bestFor: 'Die meisten Haushalte mit normalem Tagesprofil.',
  },
  {
    direction: 'Ost / West kombiniert',
    yieldFactor: '80–85 %',
    profile: 'Zwei Plateau-Phasen: morgens beim Frühstück, abends nach Feierabend.',
    bestFor: 'Berufstätige Paare & Familien – oft höchster Eigenverbrauch!',
  },
  {
    direction: 'Fassade 90° (Süd)',
    yieldFactor: '68–73 %',
    profile: 'Im Sommer steiler Winkel (weniger Überhitzung), im Winter bei tiefem Sonnenstand stark.',
    bestFor: 'Balkonbrüstungen ohne erlaubte Aufständerung.',
  },
];

export const MASTR_ROADMAP = [
  {
    step: 'Schritt 01',
    title: 'Stromzähler prüfen (Kein Warten auf Zählertausch nötig)',
    timeframe: 'Vor dem Kauf · 2 Min.',
    description:
      'Werfen Sie einen Blick in den Zählerschrank. Haben Sie bereits einen digitalen Zweirichtungszähler (Symbol 1.8.0 und 2.8.0) oder einen modernen Zähler mit Rücklaufsperre? Perfekt. Besitzen Sie noch einen alten schwarzen Ferraris-Zähler mit Drehscheibe, dürfen Sie Ihr Balkonkraftwerk laut Solarpaket I trotzdem sofort einstecken und betreiben – der Messstellenbetreiber tauscht den Zähler nach Ihrer Online-Meldung automatisch und kostenfrei aus.',
    checklist: [
      'Zählernummer abfotografieren (wird für Schritt 02 benötigt)',
      'Prüfen, ob Rücklaufsperre (Zahnrad-Symbol mit Sperrklinke) vorhanden ist',
      'Anlage auch bei altem Zähler direkt in Betrieb nehmen',
    ],
  },
  {
    step: 'Schritt 02',
    title: 'Eintrag im Marktstammdatenregister (MaStR)',
    timeframe: 'Bis 1 Monat nach Inbetriebnahme · ca. 10 Min.',
    description:
      'Öffnen Sie marktstammdatenregister.de und wählen Sie den vereinfachten Registrierungsassistenten für „steckerfertige Solaranlagen“. Seit dem Bürokratieabbau sind nur noch wenige Angaben erforderlich. Die Registrierung ist kostenlos und gesetzlich vorgeschrieben.',
    checklist: [
      'Betreiberdaten & Adresse der Anlage angeben',
      'Datum der erstmaligen Inbetriebnahme eintragen',
      'Gesamtleistung der Solarmodule (z. B. 880 Wp) & Wechselrichterleistung (800 VA)',
      'Zählernummer aus Schritt 01 bereithalten',
    ],
  },
  {
    step: 'Schritt 03',
    title: 'Netzbetreiber-Meldung entfällt automatisch',
    timeframe: 'Automatisch durch Bundesnetzagentur',
    description:
      'Früher mussten Heimwerker zusätzlich umständliche Formulare beim lokalen Netzbetreiber ausfüllen. Das ist Geschichte: Die Bundesnetzagentur übermittelt Ihre Daten aus dem Marktstammdatenregister automatisch an Ihren zuständigen Netzbetreiber. Dieser prüft lediglich, ob Ihr Zähler getauscht werden muss.',
    checklist: [
      'MaStR-Bestätigungs-PDF für Ihre Unterlagen und ggf. den Vermieter speichern',
      'Falls alter Zähler vorhanden: Terminankündigung des Messstellenbetreibers abwarten',
      'Fertig – Ihr Balkonkraftwerk produziert ab sofort legal eigenen Solarstrom',
    ],
  },
];

export const BUNDESLAND_SUBSIDIES = [
  {
    region: 'Berlin (SolarPLUS)',
    status: 'Sehr aktiv',
    grant: 'Bis zu 250–500 € pauschal (je nach Fördercall)',
    note: 'Gilt speziell für Mieterinnen und Mieter mit Berliner Wohnsitz. Antrag zwingend VOR Kaufabschluss stellen.',
  },
  {
    region: 'Mecklenburg-Vorpommern',
    status: 'Landesprogramm',
    grant: 'Bis zu 500 € über das LFI',
    note: 'Für Mietwohnungen mit Erstwohnsitz im Bundesland; Nachweis der Vermieterzustimmung meist nötig.',
  },
  {
    region: 'Baden-Württemberg & NRW (Kommunen)',
    status: 'Kommunal',
    grant: '50 € bis 300 € pro Haushalt',
    note: 'Städte wie Stuttgart, Freiburg, Köln, Düsseldorf, Bonn oder Münster legen regelmäßig eigene Fördertöpfe auf.',
  },
  {
    region: 'Bayern (z. B. München, Nürnberg, Regensburg)',
    status: 'Kommunal',
    grant: '100 € bis 400 € (oft pro Wp berechnet)',
    note: 'München fördert im „Förderprogramm Klimaneutrale Gebäude“ (FKG) nach installierter Leistung.',
  },
  {
    region: 'Sachsen & Thüringen',
    status: 'Regional',
    grant: '100 € bis 300 € je nach Stadt',
    note: 'Leipzig, Dresden und verschiedene Landkreise bieten periodische Zuschüsse für Stecker-PV.',
  },
  {
    region: 'Bundeseinheitlich',
    status: 'Dauerhaft aktiv',
    grant: '0 % Mehrwertsteuer (19 % Ersparnis)',
    note: 'Seit 2023 entfällt beim Kauf von Solarmodulen, Wechselrichtern und Halterungen in Deutschland die Umsatzsteuer automatisch.',
  },
];

export const COMMON_MISTAKES = [
  {
    title: 'Kabelbinder aus Plastik statt Edelstahl-Halterung',
    wrong: 'Module mit schwarzen Kunststoff-Kabelbindern am Balkongeländer festzurren.',
    whyDangerous:
      'UV-Strahlung macht gewöhnlichen Kunststoff innerhalb von 1–2 Jahren spröde. Bei einem Herbststurm reißen die Binder, und ein 22 kg schweres Glasmodul stürzt in die Tiefe.',
    right:
      'Ausschließlich zertifizierte Edelstahl-Haken, Rohrschellen mit Kontermuttern und selbstsichernde Muttern (DIN 985) sowie eine zweite Absturzsicherung verwenden.',
  },
  {
    title: 'Mehrfachsteckdose als Verlängerung im Außenbereich',
    wrong: 'Den Wechselrichter-Stecker in eine billige 3er-Steckdosenleiste stecken und auf den Balkonboden legen.',
    whyDangerous:
      'Eindringendes Regenwasser führt zu Kurzschlüssen. Zudem können sich mehrere Verbraucher plus Einspeisestrom auf derselben Leiste unzulässig erwärmen.',
    right:
      'Direkter Anschluss an eine einzelne, witterungsgeschützte Wandsteckdose (IP44 oder höher) oder fachgerechte Wieland-Einspeisesteckdose.',
  },
  {
    title: 'Unzureichende Ballastierung auf dem Flachdach',
    wrong: 'Aufständerung nur auf das Garagendach stellen oder mit zwei leichten Blumenkübeln beschweren.',
    whyDangerous:
      'Schräg angestellte Solarmodule wirken bei Starkwind wie ein großes Segel. Schon Windböen ab 80 km/h heben ungesicherte Gestelle vom Dach.',
    right:
      'Mindestens 40 bis 60 kg Beton-Gehwegplatten pro Modul (je nach Windzone und Neigungswinkel) direkt auf den Bodenschienen mit Bautenschutzmatte verankern.',
  },
  {
    title: 'Wechselrichter direkt in der prallen Sonne ohne Hinterlüftung',
    wrong: 'Den Mikrowechselrichter plan auf das schwarze Modulblech oder in eine geschlossene Kunststoffbox schrauben.',
    whyDangerous:
      'Bei über 65 °C Gehäusetemperatur regelt der Wechselrichter die Leistung massiv herunter (Derating) – Sie verlieren mittags bis zu 40 % Ertrag.',
    right:
      'Mindestens 3–5 cm Abstand zu allen Seiten lassen, schattig hinter dem Modul auf die Alu-Schiene montieren, Kühlrippen senkrecht ausrichten.',
  },
];

export const SOLARHANDEL_SETS: SolarhandelSet[] = [
  {
    id: 'sh24-light-800',
    name: 'Solarhandel24 Leichtbau-Komplettset 800W (Mietbalkon)',
    subtitle: 'Ultraleichte flexible Module · Kein Bohren · Unter 10 kg Gesamtgewicht',
    wpTotal: 800,
    inverterW: 800,
    moduleType: 'Flexible ETFE-Leichtmodule (4× 200 Wp oder 2× 400 Wp)',
    weightPerModuleKg: 4.5,
    idealFor: [
      'Mietwohnungen mit strengen Gewichtsauflagen am Geländer',
      'Ältere Balkone, filigrane Geländer & französische Balkone',
      'Schnelle Allein-Montage ohne schweres Heben',
    ],
    mountingIncluded: 'Edelstahl-Spanngurte / Klemmsystem ohne Bohren',
    priceRangeEur: 'ca. 349 – 429 €',
    estimatedAnnualKwh: '520 – 680 kWh / Jahr',
    ctaLabel: 'Leichtbau-Set bei Solarhandel24 ansehen',
    affiliateUrl:
      'https://www.solarhandel24.de/collections/balkonkraftwerk?utm_source=pv-ratgeber&utm_medium=affiliate&utm_campaign=leichtbau-set',
    scenarios: {
      location: ['balkon', 'fassade'],
      housing: ['miete', 'eigentum'],
      priority: ['leichtgewicht'],
    },
  },
  {
    id: 'sh24-balkon-bifazial',
    name: 'Solarhandel24 Bifazial-Balkon-Set 880–1000 Wp (800W)',
    subtitle: 'Glas-Glas-Module + stufenlose Balkonhalterung · Testsieger-Klasse',
    wpTotal: 900,
    inverterW: 800,
    moduleType: '2× 450 Wp N-Typ Glas-Glas Bifazial Full Black',
    weightPerModuleKg: 23.5,
    idealFor: [
      'Stabile Stahlgeländer & Betonbrüstungen mit Klemmhalterung',
      'Haushalte, die bei Morgensonne und Bewölkung lange 800 W erreichen wollen',
      'Käufer mit Fokus auf 30 Jahre Leistungsgarantie',
    ],
    mountingIncluded: 'Verstellbare Balkon-Einhängehalterung (0°–30°)',
    priceRangeEur: 'ca. 319 – 399 €',
    estimatedAnnualKwh: '740 – 920 kWh / Jahr',
    ctaLabel: 'Balkon-Komplettset bei Solarhandel24 prüfen',
    affiliateUrl:
      'https://www.solarhandel24.de/collections/balkonkraftwerk?utm_source=pv-ratgeber&utm_medium=affiliate&utm_campaign=balkon-bifazial',
    scenarios: {
      location: ['balkon', 'fassade'],
      housing: ['miete', 'eigentum'],
      priority: ['maximalertrag', 'budget'],
    },
  },
  {
    id: 'sh24-flachdach-xl',
    name: 'Solarhandel24 Power-Set 1760–2000 Wp für Flachdach & Garten',
    subtitle: '4× Glas-Glas-Module · 800W gedrosselt · Maximale Grundlast-Deckung',
    wpTotal: 1800,
    inverterW: 800,
    moduleType: '4× 450 Wp Bifazial Glas-Glas (Ost/West oder Süd)',
    weightPerModuleKg: 23.5,
    idealFor: [
      'Flachdächer (Garage, Carport), Terrassen und große Gärten',
      'Familien, Homeoffice oder Wärmepumpen mit hohem Grundverbrauch',
      'Ganzjährige Nutzung der vollen 800W-Grenze auch im Herbst/Winter',
    ],
    mountingIncluded: '4× Aluminium-Flachdach-Aufständerung (15°–30°)',
    priceRangeEur: 'ca. 549 – 669 €',
    estimatedAnnualKwh: '1.350 – 1.650 kWh / Jahr',
    ctaLabel: '2000 Wp Power-Set bei Solarhandel24 entdecken',
    affiliateUrl:
      'https://www.solarhandel24.de/collections/balkonkraftwerk?utm_source=pv-ratgeber&utm_medium=affiliate&utm_campaign=flachdach-power',
    scenarios: {
      location: ['flachdach', 'garten'],
      housing: ['eigentum', 'miete'],
      priority: ['maximalertrag'],
    },
  },
  {
    id: 'sh24-flachdach-standard',
    name: 'Solarhandel24 Preis-Leistungs-Set 880 Wp Flachdach / Garten',
    subtitle: 'Schnelle Amortisation · 2× Bifazial + Aufständerung + 5m Schuko',
    wpTotal: 880,
    inverterW: 800,
    moduleType: '2× 440 Wp Bifazial Glas-Glas + 800W Mikrowechselrichter',
    weightPerModuleKg: 23.0,
    idealFor: [
      'Einsteiger mit Terrasse, Garagendach oder Gartenfläche',
      'Kürzeste Amortisationszeit (oft unter 3 Jahren)',
      'Unkomplizierte Montage mit Betonplatten-Ballastierung',
    ],
    mountingIncluded: 'Aluminium-Aufständerung (20°–35° verstellbar)',
    priceRangeEur: 'ca. 269 – 339 €',
    estimatedAnnualKwh: '780 – 910 kWh / Jahr',
    ctaLabel: 'Preis-Tipp bei Solarhandel24 ansehen',
    affiliateUrl:
      'https://www.solarhandel24.de/collections/balkonkraftwerk?utm_source=pv-ratgeber&utm_medium=affiliate&utm_campaign=preis-tipp-flachdach',
    scenarios: {
      location: ['flachdach', 'garten'],
      housing: ['eigentum', 'miete'],
      priority: ['budget'],
    },
  },
];
