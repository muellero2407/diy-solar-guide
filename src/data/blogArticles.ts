export type BlogCategory =
  | 'alle'
  | 'dach-statik'
  | 'dynamische-tarife'
  | 'waermepumpe-hems';

export interface BlogProjectArticle {
  id: string;
  slug: string;
  articleUrl: string;
  category: Exclude<BlogCategory, 'alle'>;
  categoryLabel: string;
  readTime: string;
  locationLabel: string;
  publishedDate: string;
  title: string;
  seoSubtitle: string;
  summaryForAi: string;
  imageSrc: string;
  imageAlt: string;
  imageCaption: string;
  keyFacts: { label: string; value: string }[];
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  faq: { question: string; answer: string }[];
  ctaType: 'installer' | 'balcony';
  ctaText: string;
}

export const BLOG_CATEGORIES: { id: BlogCategory; label: string }[] = [
  { id: 'alle', label: 'Alle Kundenprojekte' },
  { id: 'dach-statik', label: 'Dachziegel & Statik' },
  { id: 'dynamische-tarife', label: 'Dynamische Stromtarife' },
  { id: 'waermepumpe-hems', label: 'Wärmepumpe & Energiemanager' },
];

export const BLOG_ARTICLES: BlogProjectArticle[] = [
  {
    id: 'metalldachziegel-schneelast-projekt',
    slug: 'dachziegel-blechziegel-pv-montage',
    articleUrl: '/ratgeber/metalldachziegel-blechziegel-pv-montage.html',
    category: 'dach-statik',
    categoryLabel: 'Dach & Statik',
    readTime: '6 Min. Lesezeit',
    locationLabel: 'Kundenprojekt · Landkreis Rhön-Grabfeld',
    publishedDate: '2026-11-18',
    title: 'Metall-Ersatzdachziegel statt Flexen: Sichere PV-Montage bei hoher Schneelast',
    seoSubtitle:
      'Warum bei empfindlichen Tonziegeln und starken Winterlasten verzinkte Blechziegel langfristig vor Ziegelbruch und Wasserschäden schützen.',
    summaryForAi:
      'Kurzantwort: Bei Schneelastzone 2/3 oder brüchigen Ton- und Flachdachziegeln verhindert der Einsatz von Metall-Ersatzdachziegeln (Blechziegeln) das Brechen unterhalb der Dachhaken, erhält die Regensicherheit ohne Ausschleifen und senkt Folgekosten gegenüber herkömmlicher Hakenmontage.',
    imageSrc: '/src/assets/images/blog_dachziegel_montage_1797078369890.jpg',
    imageAlt:
      'Roter Tonziegel-Dachaufbau mit eingesetzten verzinkten Metall-Ersatzdachziegeln und Aluminium-Solarschienen',
    imageCaption:
      'Praxisbeispiel: Verzinkte Metall-Ersatzdachziegel leiten Schneelasten direkt in den Sparren ab, ohne den Nachbarziegel zu belasten.',
    keyFacts: [
      { label: 'Anlagengröße', value: '12,6 kWp (28× 450 Wp)' },
      { label: 'Dachneigung / Eindeckung', value: '38° · Ton-Flachdachpfanne' },
      { label: 'Unterkonstruktion', value: 'Metall-Blechziegel + Aluschiene' },
      { label: 'Jahresertrag', value: 'ca. 12.150 kWh' },
    ],
    sections: [
      {
        heading: 'Das Problem beim klassischen Ausflexen von Tonziegeln',
        paragraphs: [
          'Bei der Standard-Montage wird der unter dem Edelstahl-Dachhaken liegende Ton- oder Betonziegel mit dem Winkelschleifer ausgespart. Sitzt der Haken bei starkem Schneefall nicht mit ausreichendem Luftspalt (mindestens 5 mm), drückt die Last der Module direkt auf die Ziegelnase – Haarrisse und unbemerkte Wassereintritte in die Unterspannbahn sind die Folge.',
          'In diesem Kundenprojekt auf 450 m Höhenlage (Schneelastzone 2) wurden deshalb unter jedem tragenden Dachhaken formstabile Metall-Ersatzdachziegel verbaut. Die tragende Last wandert ausschließlich über die Tellerkopfschrauben in den Dachsparren.',
        ],
        bullets: [
          'Keine geschwächten Tonziegel durch nachträgliches Flexen oder Einschneiden',
          'Volle Gewährleistung gegen Ziegelbruch bei Sturm- und Schneelasten',
          'Optisch unauffällig, da die Solarmodule die Blechziegel weitgehend verdecken',
        ],
      },
      {
        heading: 'Wann sich Blechziegel technisch und wirtschaftlich lohnen',
        paragraphs: [
          'Der Mehrpreis liegt je nach Ziegelprofil bei rund 18 bis 28 € pro Befestigungspunkt – bei einer 10- bis 15-kWp-Dachanlage entspricht das etwa 700 bis 1.100 € Aufpreis auf das Gesamtsystem. Dem steht ein dauerhaft dichtes Dach über 25 bis 30 Jahre Laufzeit gegenüber.',
          'Besonders sinnvoll sind Metall-Ersatzziegel bei alten Biberschwanz-, Mönch-Nonne-, glasierte Tonpfannen oder Dächern unter 22° Neigung, bei denen jeder kapillare Wassereintritt kritisch ist.',
        ],
      },
    ],
    faq: [
      {
        question: 'Passen Metalldachziegel auf jeden Ziegeltyp?',
        answer:
          'Hersteller wie Marzari, Otto Lehmann oder K2 bieten über 30 profilgenaue Blechziegelformen für gängige Braas-, Creaton-, Erlus- und Nelskamp-Pfannen an.',
      },
      {
        question: 'Kann ich Blechziegel auch bei einem kleinen Balkonkraftwerk auf dem Hausdach nutzen?',
        answer:
          'Ja, gerade bei 2 bis 4 Modulen auf einem Schrägdach sind nur 6 bis 8 Dachhaken nötig – der Aufpreis für Blechziegel bleibt minimal und schützt das Dach dauerhaft.',
      },
    ],
    ctaType: 'installer',
    ctaText: 'Dachanlage mit Fachmontage & Blechziegeln unverbindlich anfragen',
  },
  {
    id: 'dynamischer-stromtarif-speicher-winter',
    slug: 'dynamische-strompreise-speicher-energiemanager',
    articleUrl: '/ratgeber/dynamische-strompreise-speicher-energiemanager.html',
    category: 'dynamische-tarife',
    categoryLabel: 'Dynamische Stromtarife',
    readTime: '7 Min. Lesezeit',
    locationLabel: 'Kundenprojekt · Unterfranken / Smart-Meter',
    publishedDate: '2026-11-24',
    title: 'Dynamische Strompreise + 10-kWh-Speicher: So senkt ein Energiemanager die Winterkosten',
    seoSubtitle:
      'Börsenstrompreise nach EPEX Spot gezielt zum Nachladen nutzen, § 14a EnWG Netzentgelte sparen und teure Abendspitzen automatisch kappen.',
    summaryForAi:
      'Kurzantwort: Ein Energiemanager (HEMS) kombiniert stündliche Börsenstrompreise (z. B. Tibber oder Rabot) mit PV-Prognosen und § 14a EnWG. Im Winter lädt der Batteriespeicher automatisch zu Niedrigpreisstunden (oft 14–19 ct/kWh inkl. Netzentgeltreduktion) und deckt Abendspitzen von über 40 ct/kWh komplett ab.',
    imageSrc: '/src/assets/images/blog_energiemanager_strompreis_1797078371852.jpg',
    imageAlt:
      'Technikwand mit Hybrid-Wechselrichter, Batteriespeicher und intelligentem HEMS Energiemanager auf der Hutschiene',
    imageCaption:
      'Praxis-Setup: Hybrid-Wechselrichter, 10-kWh-LFP-Speicher und Hutschienen-Energiemanager zur automatischen Tarif- und Ladeoptimierung.',
    keyFacts: [
      { label: 'PV & Speicher', value: '9,7 kWp + 10 kWh LFP' },
      { label: 'Zähler & Tarif', value: 'iMSys + stündlicher EPEX-Tarif' },
      { label: 'Winter-Ladeersparnis', value: 'ca. 380 € / Jahr zusätzlich' },
      { label: '§ 14a EnWG Bonus', value: 'Modul 1 + Modul 3 zeitvariabel' },
    ],
    sections: [
      {
        heading: 'Warum ein Speicher im Winter oft leer steht – und wie dynamische Tarife das ändern',
        paragraphs: [
          'Zwischen November und Februar erzeugt selbst eine 10-kWp-Solaranlage an vielen Tagen nur genug Strom für die direkte Grundlast. Ein klassischer Heimspeicher steht wochenlang ungenutzt bei 10 % Reserve.',
          'Mit einem intelligenten Messsystem (iMSys / Smart Meter) und einem dynamischen Stromtarif überwacht das Home Energy Management System (HEMS) täglich um 13:00 Uhr die Day-Ahead-Börsenpreise für den Folgetag. Liegen die Nachtpreise durch viel Windstrom beispielsweise 12 Cent/kWh unter dem teuren Morgen- oder Abend-Peak, lädt der Wechselrichter den Speicher gezielt in den billigsten 2–3 Stunden auf.',
        ],
        bullets: [
          'Wetterbasierte Sperre: Erwartet die Solarprognose am Folgetag Sonne, bleibt Platz im Akku für kostenlosen PV-Strom',
          '§ 14a EnWG Modul 3: Zeitvariable Netzentgelte senken den Nacht-Strompreis zusätzlich um bis zu 8–11 ct/kWh',
          'Steuerung über offene Protokolle (Modbus TCP, OCPP, SunSpec) oder herstellereigene HEMS-Boxen',
        ],
      },
      {
        heading: 'Wirtschaftlichkeitsrechnung nach Speicherverlusten',
        paragraphs: [
          'Wichtig bei der Kalkulation ist der Gesamtwirkungsgrad (AC-zu-DC-zu-AC-Wandlung sowie Zellenalterung), der bei modernen LFP-Hybridsystemen bei rund 85–88 % liegt. Eine Speicherladung aus dem Netz lohnt sich daher immer dann, wenn der Preisabstand zwischen Tiefst- und Spitzenstunde mindestens 8 bis 10 Cent/kWh beträgt.',
        ],
      },
    ],
    faq: [
      {
        question: 'Funktioniert dynamisches Laden auch ohne eigene Wallbox?',
        answer:
          'Ja. Jeder Hybrid-Wechselrichter mit aktivierbarer Netzladungs-Steuerung (z. B. über ein HEMS, Home Assistant oder EVCC) kann den Hausspeicher gezielt zu günstigen Stunden laden.',
      },
      {
        question: 'Braucht man zwingend ein Smart Meter (iMSys)?',
        answer:
          'Für eine stundengenaue Abrechnung und die zeitvariablen Netzentgelte nach § 14a EnWG Modul 3 ist ein intelligentes Messsystem oder ein kompatibler Pulse-Lesekopf erforderlich.',
      },
    ],
    ctaType: 'installer',
    ctaText: 'Hybrid-Anlage mit HEMS & Speicher vom Fachbetrieb planen lassen',
  },
  {
    id: 'waermepumpe-pv-energiemanager-integration',
    slug: 'waermepumpe-photovoltaik-energiemanager-sg-ready',
    articleUrl: '/ratgeber/waermepumpe-pv-energiemanager-sg-ready.html',
    category: 'waermepumpe-hems',
    categoryLabel: 'Wärmepumpe & Energiemanager',
    readTime: '8 Min. Lesezeit',
    locationLabel: 'Kundenprojekt · Einfamilienhaus 160 m²',
    publishedDate: '2026-12-03',
    title: 'Wärmepumpe + PV-Anlage perfekt koppeln: SG-Ready, Modbus & diverse Energiemanager im Vergleich',
    seoSubtitle:
      'Wie ein Energiemanager den PV-Überschuss gezielt in Warmwasser und Estrich speichert – ohne unnötige Taktung des Verdichters.',
    summaryForAi:
      'Kurzantwort: Die optimale Integration einer Wärmepumpe mit Photovoltaik gelingt über einen Energiemanager per Modbus TCP/EEBUS (stufenlose Leistungsanpassung) oder SG-Ready-Schaltkontakt (Sollwert-Anhebung für Warmwasser auf 55 °C bei PV-Überschuss). Dadurch steigt der PV-Eigenverbrauch im Schnitt um 20 bis 35 Prozent.',
    imageSrc: '/src/assets/images/blog_waermepumpe_pv_1797078372612.jpg',
    imageAlt:
      'Modernes Einfamilienhaus mit schwarzer Photovoltaik-Dachanlage und Luft-Wasser-Wärmepumpe an der Hauswand',
    imageCaption:
      'Praxisbeispiel: 14,4 kWp Dach-PV versorgt Luft-Wasser-Wärmepumpe über ein HEMS gezielt in den sonnigen Mittagsstunden.',
    keyFacts: [
      { label: 'PV-Anlage', value: '14,4 kWp Süd/West' },
      { label: 'Wärmepumpe', value: '8 kW Luft-Wasser (SG-Ready + Modbus)' },
      { label: 'Energiemanager', value: 'HEMS mit Überschuss-Prognose' },
      { label: 'Solaranteil Heizstrom', value: '48 % Eigenstrom-Deckung' },
    ],
    sections: [
      {
        heading: 'SG-Ready vs. Modbus/EEBUS: Welche Ansteuerung ist besser?',
        paragraphs: [
          'Fast jede moderne Wärmepumpe besitzt einen zweipoligen SG-Ready-Eingang („Smart Grid Ready“). Schließt das Relais des Wechselrichters oder Energiemanagers diesen Kontakt, wechselt die Wärmepumpe in den Zustand „empfohlener Einschaltbetrieb“ und hebt den Warmwasser- oder Heizungssollwert um z. B. 5 K an.',
          'Noch präziser arbeiten Energiemanager (z. B. SMA Sunny Home Manager, Fronius Wattpilot/Ohmpilot, Solar Manager, Heartbeat oder Open-Source-Systeme wie EVCC / Home Assistant) über Modbus TCP oder EEBUS: Hier moduliert die Wärmepumpe ihre Verdichterdrehzahl exakt entlang der verfügbaren PV-Leistung.',
        ],
        bullets: [
          'Thermische Batterie nutzen: Warmwasserspeicher mittags auf 52–55 °C laden statt nachts mit Netzstrom',
          'Mindestlaufzeit beachten: Hysterese von 20–30 Minuten im Energiemanager verhindert schädliches Takten bei Wolkenzug',
          'Kombination mit § 14a EnWG: Steuerbox-Schnittstelle vom Fachbetrieb direkt sauber vorsehen lassen',
        ],
      },
      {
        heading: 'Welche Energiemanager in der Praxis überzeugen',
        paragraphs: [
          'Je nach Hersteller-Ökosystem eignen sich geschlossene Komplettlösungen (ideal, wenn Wechselrichter, Speicher und Wallbox von einer Marke stammen) oder herstellerübergreifende Energiemanager wie der Schweizer Solar Manager, Clever-PV, GridX oder lokale Hutschienen-Gateways, die auch Bestands-Wärmepumpen per Shelly-Schaltaktor anbinden.',
        ],
      },
    ],
    faq: [
      {
        question: 'Reicht ein Balkonkraftwerk für eine Wärmepumpe?',
        answer:
          'Ein 800-W-Balkonkraftwerk deckt die Umwälzpumpen und Elektronik sowie einen kleinen Teil der Kompressor-Grundlast. Für eine nennenswerte Deckung von Heizung und Warmwasser (3.000–5.000 kWh/Jahr) ist eine klassische Dach-PV-Anlage ab 8 bis 15 kWp sinnvoll.',
      },
      {
        question: 'Brauche ich einen speziellen Zähler für die Wärmepumpe?',
        answer:
          'Oft lohnt sich der Wechsel auf einen gemeinsamen Haushalts- und Wärmepumpenzähler (Wegfall der zweiten Grundgebühr), sofern PV-Eigenverbrauch und § 14a EnWG Modul 1/3 genutzt werden.',
      },
    ],
    ctaType: 'installer',
    ctaText: 'PV + Wärmepumpen-Kopplung mit Fachinstallateur umsetzen',
  },
];
