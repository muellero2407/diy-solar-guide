import { useState } from 'react';
import { Check, ArrowUpRight, Sun, Cpu, Wrench } from 'lucide-react';
import {
  MODULE_COMPARISON,
  ORIENTATION_DATA,
  SITE_CHECK_ITEMS,
  SOLARHANDEL24_BASE_URL,
} from '../data/guideContent';
import { ImageWithFallback } from './ImageWithFallback';

export function SectionFoundations() {
  const [checkedIds, setCheckedIds] = useState<string[]>(['orientation', 'outlet']);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const readinessScore = SITE_CHECK_ITEMS.reduce(
    (sum, item) => (checkedIds.includes(item.id) ? sum + item.weight : sum),
    0
  );

  const getReadinessVerdict = (score: number) => {
    if (score >= 85) {
      return {
        label: 'Standort sehr gut geeignet',
        text: 'Alle wesentlichen Voraussetzungen für hohe Solarerträge und eine sichere Montage sind erfüllt.',
      };
    }
    if (score >= 50) {
      return {
        label: 'Standort grundsätzlich geeignet',
        text: 'Prüfen Sie noch die fehlenden Punkte (vor allem Verschattung und Befestigungspunkt), bevor Sie ein Set bestellen.',
      };
    }
    return {
      label: 'Voraussetzungen noch offen',
      text: 'Klären Sie zunächst Sonneneinstrahlung, Kabelführung und Halterung, um Fehlkäufe zu vermeiden.',
    };
  };

  const verdict = getReadinessVerdict(readinessScore);

  return (
    <section id="grundlagen" className="py-16 lg:py-24 border-b border-slate-200 bg-[#F8F9FA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="text-xs font-medium text-slate-500">
            01. Grundlagen &amp; Technik · Balkonkraftwerk-Basiswissen
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
            Wie ein Balkonkraftwerk aus Sonnenlicht direkt Ihren Haushaltsstrom macht
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Eine steckerfertige Solaranlage ist kein kompliziertes Kraftwerk, sondern ein
            überschaubares Trio aus Solarmodulen, einem kompakten Mikrowechselrichter und einer
            sturmsicheren Halterung. Wer das Zusammenspiel versteht, vermeidet Planungsfehler.
          </p>
        </div>

        {/* 1.1 Funktionsweise & Komponenten */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4 max-w-prose">
              <h3 className="text-xl sm:text-2xl font-semibold text-slate-900">
                Der photovoltaische Effekt – einfach erklärt
              </h3>
              <p className="text-base text-slate-700 leading-relaxed">
                Treffen Sonnenstrahlen (Photonen) auf die Siliziumschichten einer Solarzelle, lösen
                sie dort Elektronen aus ihren Bindungen. Es entsteht elektrische Spannung – zunächst
                als <strong>Gleichstrom (DC)</strong>, ähnlich wie bei einer Batterie. Da unsere
                Haushaltsgeräte jedoch mit <strong>Wechselstrom (AC, 230 Volt)</strong> arbeiten,
                wandelt der Wechselrichter diesen Strom sekundenschnell um.
              </p>
              <p className="text-base text-slate-700 leading-relaxed">
                Der erzeugte Solarstrom fließt über die Steckdose direkt in Ihren Wohnungsstromkreis
                und nimmt den kürzesten Weg zu laufenden Verbrauchern wie Kühlschrank, WLAN-Router,
                Homeoffice-PC oder Waschmaschine. Ihren Stromzähler bremst das sofort – jede selbst
                erzeugte Kilowattstunde müssen Sie nicht mehr teuer vom Energieversorger zukaufen.
              </p>
            </div>

            {/* Three Components Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
                <Sun className="w-5 h-5 text-amber-600" aria-hidden="true" />
                <h4 className="text-base font-semibold text-slate-900">1. Solarmodule</h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Wandeln Licht in Gleichstrom um. Moderne N-Typ-Zellen liefern selbst bei
                  Bewölkung noch solide Grundlast-Erträge.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
                <Cpu className="w-5 h-5 text-amber-600" aria-hidden="true" />
                <h4 className="text-base font-semibold text-slate-900">2. Mikrowechselrichter</h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Das Gehirn der Anlage. Wandelt DC in 230V AC, regelt per MPPT das Maximum heraus
                  und schaltet bei Netzausfall sofort ab (NA-Schutz).
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
                <Wrench className="w-5 h-5 text-amber-600" aria-hidden="true" />
                <h4 className="text-base font-semibold text-slate-900">3. Halterung</h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Sichert 20–25 kg schwere Module windfest an Geländer, Flachdach oder Fassade und
                  bestimmt den optimalen Neigungswinkel.
                </p>
              </div>
            </div>

            {/* Legal Watt Limit */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <h3 className="text-lg font-semibold text-slate-900">
                Aktuelle Leistungsgrenze: 800 Watt Wechselrichter &amp; bis zu 2.000 Wp Module
              </h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Mit dem Solarpaket I gilt in Deutschland für steckerfertige Solaranlagen eine{' '}
                <strong>Einspeisegrenze von 800 Watt (VA)</strong> am Wechselrichter-Ausgang.
                Gleichzeitig dürfen Sie Solarmodule mit bis zu <strong>2.000 Wattpeak (Wp)</strong>{' '}
                Gesamtleistung anschließen. Diese sogenannte „Überbelegung“ ist für Heimwerker ein
                enormer Vorteil: Auch an trüben Herbsttagen, früh morgens oder spätabends stehen oft
                noch 300 bis 800 Watt zur Verfügung, während der Wechselrichter an sonnigen
                Hochsommertagen sauber bei 800 Watt abregelt.
              </p>
            </div>
          </div>

          {/* Right column: Studio Inverter Image + Quick Spec */}
          <div className="lg:col-span-5 space-y-6">
            <ImageWithFallback
              src="/src/assets/images/komponenten_wechselrichter_v2_1795782943109.jpg"
              alt="Kompakter 800W Mikrowechselrichter mit Kühlrippen, vier MC4-DC-Steckern und AC-Anschlusskabel"
              caption="Abb. 2: Moderner 800-Watt-Mikrowechselrichter mit Aluminium-Kühlrippen, vier MC4-DC-Eingängen und wetterfestem AC-Kabel."
              aspectClass="aspect-[4/3]"
            />

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <h4 className="text-base font-semibold text-slate-900">
                Warum ein String-Wechselrichter meist die schlechtere Wahl ist
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                In Balkonkraftwerken kommen fast immer <strong>Mikrowechselrichter</strong> (auch
                Einspeisewechselrichter genannt) mit 2 oder 4 unabhängigen MPPT-Trackern zum Einsatz.
                Fällt ein Schatten auf Modul A, liefert Modul B ungestört weiter volle Leistung. Bei
                älteren Reihenschaltungen würde hingegen die gesamte Anlage einbrechen.
              </p>
              <a
                href={SOLARHANDEL24_BASE_URL}
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-800 underline underline-offset-4"
              >
                <span>Komplettsets mit 800W-Mikrowechselrichter bei Solarhandel24 vergleichen</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* 1.2 Komponentenkunde: Monokristallin vs. Bifazial vs. Leicht */}
        <div className="space-y-5">
          <div className="max-w-3xl space-y-2">
            <h3 className="text-2xl font-bold text-slate-900">
              Komponentenkunde: Monokristallin, Bifazial oder Leichtmodul?
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Im Handel treffen Sie vor allem auf drei Modultypen. Die Wahl entscheidet über
              Gewicht, Lebensdauer und wie viel Strom Sie durch reflektiertes Licht zusätzlich
              gewinnen.
            </p>
          </div>

          <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="py-3.5 px-5 text-xs font-semibold text-slate-600 w-1/4">
                    Merkmal
                  </th>
                  <th className="py-3.5 px-5 text-xs font-semibold text-slate-900 w-1/4">
                    Monokristallin (Glas-Folie)
                  </th>
                  <th className="py-3.5 px-5 text-xs font-semibold text-slate-900 w-1/4">
                    Bifazial (Glas-Glas)
                  </th>
                  <th className="py-3.5 px-5 text-xs font-semibold text-slate-900 w-1/4">
                    Ultraleicht (ETFE-Flex)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm text-slate-700">
                {MODULE_COMPARISON.map((row) => (
                  <tr key={row.feature} className="align-top hover:bg-slate-50/60">
                    <td className="py-4 px-5 font-medium text-slate-900">{row.feature}</td>
                    <td className="py-4 px-5 leading-relaxed">{row.mono}</td>
                    <td className="py-4 px-5 leading-relaxed font-medium text-slate-900">
                      {row.bifazial}
                    </td>
                    <td className="py-4 px-5 leading-relaxed">{row.flexible}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 1.3 Standort-Check & Interaktive Checkliste */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Orientation & Shading Table */}
          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-slate-900">
                Standort-Check: Ausrichtung, Neigung &amp; Verschattung
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Ein häufiger Irrtum: Nur reine Südbalkone lohnen sich. Tatsächlich erzielen
                Ost/West-Anlagen oft einen höheren direkten Eigenverbrauch, weil der Strom genau
                morgens und abends fließt. Kritischer ist <strong>Verschattung</strong>: Schon der
                Schatten eines Fahnenmasts oder Regenrohrs über eine Zellreihe kann ein Modul
                stark drosseln.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
              {ORIENTATION_DATA.map((item) => (
                <div key={item.direction} className="p-4 sm:p-5 space-y-1.5">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-semibold text-slate-900">{item.direction}</span>
                    <span
                      className="text-sm font-semibold text-amber-700 tabular-nums"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {item.yieldFactor}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600">{item.profile}</p>
                  <p className="text-xs text-slate-500">Ideal für: {item.bestFor}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Checklist */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  Interaktive Standort-Checkliste
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Haken Sie die Kriterien ab, die auf Ihren Balkon oder Ihr Dach zutreffen.
                </p>
              </div>
              <div
                className="text-lg font-semibold text-slate-900 tabular-nums"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {readinessScore} / 100 Pkt.
              </div>
            </div>

            <div className="space-y-3">
              {SITE_CHECK_ITEMS.map((item) => {
                const isChecked = checkedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleCheck(item.id)}
                    aria-pressed={isChecked}
                    className={`w-full text-left p-4 rounded-lg border transition-colors flex items-start gap-3.5 ${
                      isChecked
                        ? 'border-emerald-700/30 bg-emerald-50/40'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center shrink-0 border transition-colors ${
                        isChecked
                          ? 'bg-emerald-700 border-emerald-700 text-white'
                          : 'bg-white border-slate-300 text-transparent'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span className="space-y-1">
                      <span className="block text-sm font-semibold text-slate-900">
                        {item.title}
                      </span>
                      <span className="block text-xs text-slate-600 leading-relaxed">
                        {item.detail}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-lg bg-slate-50 border border-slate-200 p-4 space-y-2">
              <div className="text-sm font-semibold text-slate-900">{verdict.label}</div>
              <p className="text-sm text-slate-600 leading-relaxed">{verdict.text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
