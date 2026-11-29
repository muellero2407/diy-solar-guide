import { useState } from 'react';
import { Copy, Check, FileText, ArrowUpRight, Search } from 'lucide-react';
import {
  BUNDESLAND_SUBSIDIES,
  MASTR_ROADMAP,
  SOLARHANDEL24_BASE_URL,
} from '../data/guideContent';

export function SectionLegal() {
  const [tenantName, setTenantName] = useState('Max Mustermann');
  const [apartmentAddress, setApartmentAddress] = useState('Musterstraße 14, 2. OG links');
  const [mountType, setMountType] = useState('Balkongeländer (ohne Bohren)');
  const [copied, setCopied] = useState(false);
  const [regionFilter, setRegionFilter] = useState('');

  const letterText = `Betreff: Anzeige einer steckerfertigen Solaranlage (Balkonkraftwerk) – ${apartmentAddress}

Sehr geehrte Damen und Herren,

ich beabsichtige, am Balkon meiner oben genannten Wohnung ein steckerfertiges Balkonkraftwerk (800-Watt-Mikrowechselrichter nach VDE-Norm) zu installieren.

Nach § 554 BGB (privilegierte Maßnahme zur Stromerzeugung durch Steckersolargeräte) besteht ein gesetzlicher Anspruch auf Zustimmung zur Anbringung, sofern berechtigte Interessen nicht entgegenstehen.

Folgende Rahmenbedingungen werden vollständig eingehalten:
- Montageart: ${mountType}, rückstandslos entfernbar und ohne Eingriff in die Bausubstanz
- Sturmsicherheit: Verwendung einer zertifizierten, doppelten Absturzsicherung aus Edelstahl
- Elektrische Sicherheit: Konformer Wechselrichter mit integriertem NA-Schutz (VDE-AR-N 4105)
- Anmeldung: Fristgerechte Registrierung im Marktstammdatenregister der Bundesnetzagentur

Eine ordnungsgemäße Haftpflichtversicherung für etwaige Schäden ist vorhanden. Ich bitte um eine kurze schriftliche Bestätigung bis in 14 Tagen und stehe für Rückfragen gern zur Verfügung.

Mit freundlichen Grüßen
${tenantName}`;

  const handleCopyLetter = async () => {
    try {
      await navigator.clipboard.writeText(letterText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const filteredSubsidies = BUNDESLAND_SUBSIDIES.filter(
    (s) =>
      s.region.toLowerCase().includes(regionFilter.toLowerCase()) ||
      s.note.toLowerCase().includes(regionFilter.toLowerCase())
  );

  return (
    <section id="anmeldung" className="py-16 lg:py-24 border-b border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="text-xs font-medium text-slate-500">
            02. Rechtlicher Rahmen &amp; Anmeldung · Marktstammdatenregister &amp; Mietrecht
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
            Anmeldung entmystifiziert: In 3 Schritten legal ans Netz
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Der Papierkram rund um ein Balkonkraftwerk wurde massiv vereinfacht. Eine doppelte
            Anmeldung beim Netzbetreiber gibt es nicht mehr, und Mieter genießen seit der
            Gesetzesreform starken Rückenwind.
          </p>
        </div>

        {/* 2.1 3-Step Registration Roadmap */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {MASTR_ROADMAP.map((item) => (
            <article
              key={item.step}
              className="bg-[#F8F9FA] border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span
                    className="font-semibold text-amber-700"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {item.step}
                  </span>
                  <span>{item.timeframe}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 leading-snug">{item.title}</h3>
                <p className="text-sm text-slate-700 leading-relaxed">{item.description}</p>
              </div>

              <ul className="space-y-2 pt-4 border-t border-slate-200">
                {item.checklist.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-xs text-slate-700">
                    <Check
                      className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* 2.2 Mietrecht & Vermieter-Argumentation + Musterschreiben */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-4">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-slate-900">
                Mietrecht &amp; WEG: So überzeugen Sie Ihren Vermieter
              </h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Durch die Aufnahme steckerfertiger Solaranlagen in den Katalog der{' '}
                <strong>privilegierten Maßnahmen (§ 554 BGB und § 20 WEG)</strong> haben Mieter und
                Wohnungseigentümer grundsätzlich einen Anspruch auf Genehmigung. Ein pauschales
                „Das wollen wir an der Fassade nicht“ reicht rechtlich nicht mehr aus.
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-[#F8F9FA] border border-slate-200 rounded-xl p-5 space-y-1.5">
                <h4 className="text-sm font-semibold text-slate-900">
                  Argument 1: Keine bauliche Veränderung (kein Bohren)
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Mit Klemmhalterungen oder Aufständerungen auf der Balkonfläche bleibt das
                  Mauerwerk unberührt. Beim Auszug wird das System spurlos entfernt.
                </p>
              </div>

              <div className="bg-[#F8F9FA] border border-slate-200 rounded-xl p-5 space-y-1.5">
                <h4 className="text-sm font-semibold text-slate-900">
                  Argument 2: Nachgewiesene Sicherheit &amp; Haftpflicht
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Weisen Sie auf VDE-konforme Wechselrichter, zertifizierte Edelstahl-Halterungen
                  und Ihre bestehende Privathaftpflichtversicherung hin – das nimmt Vermietern
                  sofort die Sorge vor Haftungsrisiken.
                </p>
              </div>

              <div className="bg-[#F8F9FA] border border-slate-200 rounded-xl p-5 space-y-1.5">
                <h4 className="text-sm font-semibold text-slate-900">
                  Argument 3: Leichte Alternativen bei Altbau-Geländern
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Falls der Vermieter Bedenken wegen des Gewichts hat, bieten sich ultraleichte
                  ETFE-Module (ca. 4–5 kg pro Modul) an.
                </p>
                <a
                  href={SOLARHANDEL24_BASE_URL}
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 hover:text-amber-800 pt-1 underline underline-offset-4"
                >
                  <span>Leichtmodule für Mietwohnungen bei Solarhandel24 ansehen</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Template Generator */}
          <div className="lg:col-span-7 bg-[#F8F9FA] border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-amber-700" aria-hidden="true" />
                <h4 className="text-lg font-bold text-slate-900">
                  Musterschreiben für Vermieter &amp; Hausverwaltung
                </h4>
              </div>
              <button
                type="button"
                onClick={handleCopyLetter}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-amber-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Text kopiert</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Brief kopieren</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-600">Ihr Name</span>
                <input
                  type="text"
                  value={tenantName}
                  onChange={(e) => setTenantName(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-amber-600"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-600">Wohnung / Adresse</span>
                <input
                  type="text"
                  value={apartmentAddress}
                  onChange={(e) => setApartmentAddress(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-amber-600"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-slate-600">Geplante Montage</span>
                <select
                  value={mountType}
                  onChange={(e) => setMountType(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-amber-600"
                >
                  <option value="Balkongeländer (ohne Bohren)">Geländer (Klemmsystem)</option>
                  <option value="Aufständerung auf dem Balkonboden">Balkonboden (Aufständerung)</option>
                  <option value="Ultraleicht-Module mit Spanngurten">Leichtmodule (Spanngurte)</option>
                </select>
              </label>
            </div>

            <pre className="bg-white border border-slate-200 rounded-lg p-4 sm:p-5 text-xs sm:text-sm text-slate-800 whitespace-pre-wrap font-sans leading-relaxed">
              {letterText}
            </pre>
          </div>
        </div>

        {/* 2.3 Förderungen Finder */}
        <div className="bg-[#F8F9FA] border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                Förderungen &amp; Zuschüsse richtig finden
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Zusätzlich zur bundesweiten <strong>0-%-Mehrwertsteuer</strong> bezuschussen viele
                Bundesländer, Städte und Stadtwerke Balkonkraftwerke mit 50 € bis 500 €. Wichtig:
                Beantragen Sie kommunale Fördermittel fast immer, <strong>bevor</strong> Sie das
                Gerät bestellen.
              </p>
            </div>

            <label className="relative block w-full sm:w-64 shrink-0">
              <span className="sr-only">Bundesland oder Stadt filtern</span>
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="text"
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
                placeholder="Stadt / Bundesland filtern…"
                className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-amber-600"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSubsidies.length > 0 ? (
              filteredSubsidies.map((sub) => (
                <div
                  key={sub.region}
                  className="bg-white border border-slate-200 rounded-lg p-5 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>{sub.status}</span>
                  </div>
                  <div className="text-base font-bold text-slate-900">{sub.region}</div>
                  <div
                    className="text-sm font-semibold text-amber-700 tabular-nums"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {sub.grant}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{sub.note}</p>
                </div>
              ))
            ) : (
              <div className="col-span-full py-6 text-center text-sm text-slate-500">
                Kein direkter Treffer. Prüfen Sie zusätzlich das Umweltportal Ihrer Stadtverwaltung
                oder Ihrer örtlichen Stadtwerke.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
