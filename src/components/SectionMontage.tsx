import { useState } from 'react';
import { ArrowUpRight, ShieldAlert, CheckCircle2, XCircle } from 'lucide-react';
import { COMMON_MISTAKES, SOLARHANDEL24_BASE_URL } from '../data/guideContent';
import { ImageWithFallback } from './ImageWithFallback';
import { SafetyNotice } from './SafetyNotice';

type MontageTab = 'alle' | 'vorbereitung' | 'balkon' | 'flachdach' | 'elektrik' | 'fehler';

export function SectionMontage() {
  const [activeTab, setActiveTab] = useState<MontageTab>('alle');
  const [windZone, setWindZone] = useState<'1-2' | '3-4'>('1-2');
  const [tiltAngle, setTiltAngle] = useState<15 | 25 | 35>(25);

  const recommendedBallastKg =
    (windZone === '1-2' ? 40 : 65) + (tiltAngle === 15 ? 0 : tiltAngle === 25 ? 10 : 25);

  const tabs: { id: MontageTab; label: string }[] = [
    { id: 'alle', label: 'Komplettes Handbuch' },
    { id: 'vorbereitung', label: '1. Vorbereitung' },
    { id: 'balkon', label: '2. Balkongeländer' },
    { id: 'flachdach', label: '3. Flachdach & Fassade' },
    { id: 'elektrik', label: '4. Verkabelung' },
    { id: 'fehler', label: 'So bitte nicht!' },
  ];

  const showSection = (section: MontageTab) =>
    activeTab === 'alle' || activeTab === section;

  return (
    <section id="montage" className="py-16 lg:py-24 border-b border-slate-200 bg-[#F8F9FA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
        {/* Header & Interactive Chapter Filter */}
        <div className="space-y-6">
          <div className="max-w-3xl space-y-3">
            <div className="text-xs font-medium text-slate-500">
              03. Die Montage-Masterclass · Schritt-für-Schritt-Handbuch
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Sicher montieren: Vom Balkongeländer bis zur Schuko- oder Wieland-Dose
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Ein Balkonkraftwerk ist an einem Samstagnachmittag installiert – vorausgesetzt,
              Werkzeug, Schraubenmaterial und Sicherheit passen. Arbeiten Sie Abschnitt für
              Abschnitt durch.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Montage-Kapitel filtern"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-200/70 rounded-xl w-fit"
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === tab.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3.1 Vorbereitung & Sicherheit */}
        {showSection('vorbereitung') && (
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="space-y-2 max-w-3xl">
              <div className="text-xs font-medium text-amber-700">Handbuch-Kapitel 3.1</div>
              <h3 className="text-2xl font-bold text-slate-900">
                Vorbereitung, Werkzeug &amp; Absturzsicherung
              </h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Standard-Solarmodule messen ca. 1,76 × 1,13 Meter und wiegen bis zu 25 Kilogramm.
                Windböen machen aus dieser Fläche ein unhandliches Segel. Planen Sie die Montage
                deshalb unbedingt bei <strong>Windstille und zu zweit</strong>.
              </p>
            </div>

            <SafetyNotice
              contextTitle="Vorbereitung & Absturzsicherung"
              specificRule="Sichern Sie Werkzeug und Bauteile beim Arbeiten über Gehwegen gegen Herabfallen. Ab Montagehöhen über 4 Metern über öffentlichem Grund sind ausschließlich bauaufsichtlich zugelassene bzw. geprüfte Klemmsysteme mit doppelter Sicherung einzusetzen."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="space-y-3">
                <h4 className="text-base font-semibold text-slate-900">
                  Benötigtes Werkzeug &amp; Material
                </h4>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>Drehmomentschlüssel oder Steckschlüsselsatz (meist 13 mm &amp; 17 mm)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>Inbusschlüssel (meist 6 mm) für die Modulklemmen</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>Edelstahl-A2/A4-Schrauben mit selbstsichernden Muttern (DIN 985)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>UV-beständige Edelstahl-Kabelbinder für das Kabelmanagement</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>Arbeitshandschuhe, Schutzbrille und weiche Unterlage (z. B. Karton)</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="text-base font-semibold text-slate-900">
                  Die goldene 4-Punkte-Sicherheitsregel vor Start
                </h4>
                <ol className="space-y-2 text-sm text-slate-700 list-decimal list-inside">
                  <li>
                    <strong>Module abdecken:</strong> Legen Sie vor dem Verkabeln die Transportpappe
                    über das Modul, damit im Steckmoment keine Gleichspannung anliegt.
                  </li>
                  <li>
                    <strong>Bereich absperren:</strong> Niemand darf sich während der Montage direkt
                    unter dem Balkon aufhalten.
                  </li>
                  <li>
                    <strong>Schraubensicherung:</strong> Jede tragende Schraubverbindung mit
                    Stoppmutter oder Federring gegen Wind-Vibration sichern.
                  </li>
                  <li>
                    <strong>Wetter prüfen:</strong> Keine Außenmontage bei Nässe, Frost oder Böen.
                  </li>
                </ol>
              </div>
            </div>
          </div>
        )}

        {/* 3.2 Montage am Balkongeländer */}
        {showSection('balkon') && (
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-5">
                <div className="space-y-2">
                  <div className="text-xs font-medium text-amber-700">Handbuch-Kapitel 3.2</div>
                  <h3 className="text-2xl font-bold text-slate-900">
                    Montage am Balkongeländer: Klemmsysteme vs. Bohren
                  </h3>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    Bei Mietwohnungen ist die <strong>Klemm- und Einhänge-Montage</strong> der
                    Standard: Massiv verschweißte Edelstahlhaken umgreifen den oberen Handlauf
                    (rund oder eckig) und werden unten zusätzlich mit einer Rohrschelle oder einem
                    Sicherungsbügel an einer senkrechten Geländerstrebe fixiert. Bohren in
                    Betonbrüstungen ist nur nach ausdrücklicher Eigentümer-Freigabe zulässig.
                  </p>
                </div>

                <ol className="space-y-3 text-sm text-slate-700">
                  <li className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                    <strong>1. Haken vormontieren:</strong> Obere Haken mit Gummipuffern (schützt
                    den Lack des Geländers) locker am Rahmen des Solarmoduls verschrauben.
                  </li>
                  <li className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                    <strong>2. Wechselrichter anbringen:</strong> Den Mikrowechselrichter direkt an
                    der Aluminium-Montageschiene oder am Modulrahmen verschrauben – mit mindestens 3
                    cm Luftspalt zur Hinterlüftung.
                  </li>
                  <li className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                    <strong>3. Einhängen &amp; unten kontern:</strong> Modul zu zweit von innen
                    über das Geländer heben, Einhängehaken aufsetzen und sofort die untere
                    Strebenhalterung bzw. Teleskop-Anwinkelung (0° bis 30°) festziehen.
                  </li>
                </ol>
              </div>

              <div className="lg:col-span-5">
                <ImageWithFallback
                  src="/src/assets/images/montage_balkongelaender_v2_1795782941756.jpg"
                  alt="Edelstahl-Einhängehaken über dem Handlauf, verschraubt mit dem Aluminiumrahmen eines außen hängenden Solarmoduls"
                  caption="Abb. 3: Korrekte Haken- und Klemmverschraubung am Handlauf mit Edelstahl-Schrauben und selbstsichernden Muttern."
                  aspectClass="aspect-[4/3]"
                />
              </div>
            </div>

            <SafetyNotice
              contextTitle="Balkongeländer-Montage"
              specificRule="Prüfen Sie vorab, ob das Geländer (insbesondere alte Holz- oder Leichtmetallgeländer) die statische Last und den Winddruck dauerhaft aufnehmen kann. Ziehen Sie nach 4 Wochen alle Klemmmuttern einmalig nach."
            />
          </div>
        )}

        {/* 3.3 Montage auf Flachdach, Garten & Fassade */}
        {showSection('flachdach') && (
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5">
                <ImageWithFallback
                  src="/src/assets/images/montage_flachdach_ballast_v3_1795782958973.jpg"
                  alt="Zwei Solarmodul-Reihen mit großzügigem Abstand auf einem Kies-Flachdach mit Bautenschutzmatten und Betonplatten-Ballastierung"
                  caption="Abb. 4: Flachdach-Aufständerung mit großzügigem Abstand gegen gegenseitige Verschattung, Bautenschutzmatten und Betonplatten-Ballastierung."
                  aspectClass="aspect-[4/3]"
                />
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="space-y-2">
                  <div className="text-xs font-medium text-amber-700">Handbuch-Kapitel 3.3</div>
                  <h3 className="text-2xl font-bold text-slate-900">
                    Flachdach, Garten &amp; Fassade richtig ausführen
                  </h3>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    Auf Garagen, Carports oder im Garten wird nicht gebohrt, um die Dachabdichtung
                    nicht zu verletzen. Stattdessen kommen dreieckige{' '}
                    <strong>Aluminium-Aufständerungen (15°–35°)</strong> zum Einsatz, die auf eine
                    Gummischutzmatte gestellt und mit Beton-Gehwegplatten beschwert werden.
                  </p>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    Bei einer <strong>senkrechten Fassadenmontage (90°)</strong> ist eine tragfähige
                    Dübelfixierung im Mauerwerk (keine ungesicherte Montage in weicher
                    Wärmedämmung ohne Abstandshülsen!) nötig. Rechnen Sie gegenüber 35° Süd mit ca.
                    25–30 % weniger Jahresertrag – dafür punktet die Fassade im Winter bei tiefem
                    Sonnenstand.
                  </p>
                </div>

                {/* Interactive Ballast Estimator */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-slate-900">
                      Orientierungs-Rechner: Ballastgewicht je Modul (Flachdach)
                    </h4>
                    <span
                      className="text-lg font-bold text-amber-700 tabular-nums"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      ca. {recommendedBallastKg} kg / Modul
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="space-y-1.5">
                      <span className="font-medium text-slate-600 block">Windzone / Lage</span>
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => setWindZone('1-2')}
                          className={`flex-1 py-2 px-3 rounded-lg border font-medium transition-colors ${
                            windZone === '1-2'
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'bg-white text-slate-700 border-slate-300'
                          }`}
                        >
                          Binnenland (Zone 1–2)
                        </button>
                        <button
                          type="button"
                          onClick={() => setWindZone('3-4')}
                          className={`flex-1 py-2 px-3 rounded-lg border font-medium transition-colors ${
                            windZone === '3-4'
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'bg-white text-slate-700 border-slate-300'
                          }`}
                        >
                          Küste / Exponiert (3–4)
                        </button>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <span className="font-medium text-slate-600 block">Aufstellwinkel</span>
                      <div className="flex gap-1.5">
                        {([15, 25, 35] as const).map((angle) => (
                          <button
                            key={angle}
                            type="button"
                            onClick={() => setTiltAngle(angle)}
                            className={`flex-1 py-2 px-2 rounded-lg border font-medium tabular-nums transition-colors ${
                              tiltAngle === angle
                                ? 'bg-slate-900 text-white border-slate-900'
                                : 'bg-white text-slate-700 border-slate-300'
                            }`}
                          >
                            {angle}°
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500">
                    Richtwert (z. B. 2–3 Beton-Gehwegplatten 50×50×5 cm à ~28 kg) plus
                    Bautenschutzmatte unter den Alu-Schienen. Beachten Sie die maximale Dachlast.
                  </p>
                </div>
              </div>
            </div>

            <SafetyNotice
              contextTitle="Flachdach-, Garten- & Fassadenmontage"
              specificRule="Unterlegen Sie Flachdach-Schienen zwingend mit Bautenschutzmatten (Weichmacher-Migration verhindern) und orientieren Sie die tatsächliche Ballastierung an den Herstellerangaben Ihrer Gebäudehöhe und Windlastzone."
            />
          </div>
        )}

        {/* 3.4 Verkabelung & Elektrischer Anschluss */}
        {showSection('elektrik') && (
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="space-y-2 max-w-3xl">
              <div className="text-xs font-medium text-amber-700">Handbuch-Kapitel 3.4</div>
              <h3 className="text-2xl font-bold text-slate-900">
                Verkabelung &amp; elektrischer Anschluss: Schuko vs. Wieland
              </h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Auf der Gleichstrom-Seite (DC) verbinden Sie die Plus- und Minus-Kabel der
                Solarmodule direkt mit den MC4-Eingängen des Wechselrichters – diese Stecker sind
                verpolungssicher und rasten mit einem hörbaren „Klick“ wasserdicht ein.
                Anschließend folgt die Wechselstrom-Seite (AC) ins Hausnetz:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-slate-200 rounded-xl p-5 space-y-2.5 bg-slate-50">
                <h4 className="text-base font-bold text-slate-900">
                  Option A: Schuko-Stecker (Schutzkontaktstecker)
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Die meisten Komplettsets liefern ein 5-Meter-Kabel mit klassischem Schuko-Stecker.
                  Moderne Mikrowechselrichter schalten beim Herausziehen des Steckers binnen 0,2
                  Sekunden spannungsfrei (NA-Schutz nach VDE-AR-N 4105). Achten Sie darauf, eine
                  einzelne, sauber abgesicherte Außensteckdose zu nutzen – niemals eine
                  Mehrfachsteckdose.
                </p>
              </div>

              <div className="border border-slate-200 rounded-xl p-5 space-y-2.5 bg-slate-50">
                <h4 className="text-base font-bold text-slate-900">
                  Option B: Wieland-Energiesteckvorrichtung
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Die spezielle Einspeisesteckdose (Typ RST20i3) besitzt berührungsgeschützte
                  Kontakte und eine mechanische Verriegelung. Einige ältere Mietverträge oder
                  Vermieter wünschen ausdrücklich eine Wieland-Dose. Der Austausch einer bestehenden
                  Steckdose muss durch eine Elektrofachkraft erfolgen.
                </p>
              </div>
            </div>

            <SafetyNotice
              contextTitle="Elektrischer Anschluss & Hausnetz"
              specificRule="Öffnen Sie niemals eigenmächtig Steckdosen oder Unterverteilungen. Bei veralteter Hauselektrik (z. B. klassische Nullung ohne FI-Schutzschalter oder brüchige Leitungen) lassen Sie den Stromkreis vor dem Einstecken von einem Elektriker prüfen."
            />
          </div>
        )}

        {/* 3.5 Häufige Montagefehler */}
        {showSection('fehler') && (
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2 text-xs font-semibold text-red-700">
                  <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                  <span>Praxis-Check · So bitte nicht!</span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900">
                  Die 4 häufigsten Montagefehler bei DIY-Balkonkraftwerken
                </h3>
              </div>

              <a
                href={SOLARHANDEL24_BASE_URL}
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-800 underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                <span>Zertifizierte Halterungen bei Solarhandel24 ansehen</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {COMMON_MISTAKES.map((item) => (
                <div
                  key={item.title}
                  className="border border-slate-200 rounded-xl p-5 space-y-3 bg-[#F8F9FA]"
                >
                  <h4 className="text-base font-bold text-slate-900">{item.title}</h4>
                  <div className="flex items-start gap-2.5 text-sm text-red-900 bg-red-50 border border-red-200 rounded-lg p-3">
                    <XCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="font-semibold">Falsch: </span>
                      <span>{item.wrong}</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    <strong>Warum riskant?</strong> {item.whyDangerous}
                  </p>
                  <div className="flex items-start gap-2.5 text-sm text-emerald-950 bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                    <CheckCircle2
                      className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="font-semibold">Richtig: </span>
                      <span>{item.right}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <SafetyNotice contextTitle="Fehlervermeidung & Haftung" />
          </div>
        )}
      </div>
    </section>
  );
}
