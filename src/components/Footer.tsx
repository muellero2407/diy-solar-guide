import { SOLARHANDEL24_BASE_URL } from '../data/guideContent';

export function Footer({ onOpenAdmin }: { onOpenAdmin: () => void }) {
  return (
    <footer className="bg-[#F8F9FA] border-t border-slate-200 py-12 text-slate-600">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-4 space-y-2.5">
            <div
              className="text-lg font-bold text-slate-900"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              PV-Ratgeber
            </div>
            <p className="text-xs leading-relaxed text-slate-600 max-w-sm">
              Unabhängige Wissensplattform rund um das Thema „Balkonkraftwerk selber bauen“ für
              Heimwerker, Mieter und Hausbesitzer im deutschsprachigen Raum.
            </p>
            <p className="text-xs text-slate-700">
              Kontakt:{' '}
              <a
                href="mailto:info@diy-solar-guide.com"
                className="font-medium underline hover:text-amber-700"
              >
                info@diy-solar-guide.com
              </a>
            </p>
          </div>

          <div className="md:col-span-3 space-y-2">
            <div className="text-xs font-semibold text-slate-900">Themenbereiche</div>
            <ul className="space-y-1.5 text-xs">
              <li>
                <a href="#grundlagen" className="hover:text-slate-900 transition-colors">
                  01. Grundlagen &amp; Technik
                </a>
              </li>
              <li>
                <a href="#anmeldung" className="hover:text-slate-900 transition-colors">
                  02. Anmeldung &amp; Mietrecht
                </a>
              </li>
              <li>
                <a href="#montage" className="hover:text-slate-900 transition-colors">
                  03. Montage-Masterclass
                </a>
              </li>
              <li>
                <a href="#kaufberatung" className="hover:text-slate-900 transition-colors">
                  04. Ertragsrechner &amp; Kaufberatung
                </a>
              </li>
              <li>
                <a href="#praxis-blog" className="hover:text-slate-900 transition-colors">
                  05. Praxis-Blog &amp; Kundenprojekte
                </a>
              </li>
              <li>
                <a href="#anfrage" className="hover:text-slate-900 transition-colors">
                  06. Dach-PV Fachbetrieb anfragen
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-2">
            <div className="text-xs font-semibold text-slate-900">Über &amp; Rechtliches</div>
            <ul className="space-y-1.5 text-xs">
              <li>
                <a
                  href="/ueber-uns.html"
                  className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors"
                >
                  Über uns
                </a>
              </li>
              <li>
                <a
                  href="/kontakt.html"
                  className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors"
                >
                  Kontakt
                </a>
              </li>
              <li>
                <a
                  href="/impressum.html"
                  className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors"
                >
                  Impressum
                </a>
              </li>
              <li>
                <a
                  href="/datenschutz.html"
                  className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors"
                >
                  Datenschutz
                </a>
              </li>
              <li>
                <a
                  href="/nutzungsbedingungen.html"
                  className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors"
                >
                  Nutzungsbedingungen
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors text-left"
                >
                  Admin-Bereich
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2">
            <div className="text-xs font-semibold text-slate-900">
              Transparenz &amp; Sicherheitshinweis
            </div>
            <p className="text-xs leading-relaxed text-slate-500">
              Links zu{' '}
              <a
                href={SOLARHANDEL24_BASE_URL}
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="underline hover:text-slate-800"
              >
                Solarhandel24
              </a>{' '}
              sind Partnerlinks (Affiliate). Alle technischen und rechtlichen Hinweise ersetzen
              keine Prüfung durch eine Elektrofachkraft, einen Statiker oder Rechtsbeistand.
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-200 space-y-2">
          <div className="text-xs font-semibold text-slate-900">
            Vertiefende Ratgeber &amp; Kundenprojekte
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
            <a
              href="/ratgeber/balkonkraftwerk-anmelden-mastr-vermieter.html"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors"
            >
              MaStR-Anmeldung &amp; Vermieterrecht (§ 554 BGB)
            </a>
            <a
              href="/ratgeber/balkonkraftwerk-ertrag-rechner-speicher.html"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors"
            >
              Ertrag 485–2.000 Wp &amp; 5/10-kWh-Speicher
            </a>
            <a
              href="/ratgeber/metalldachziegel-blechziegel-pv-montage.html"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors"
            >
              Metall-Ersatzdachziegel bei Schneelast
            </a>
            <a
              href="/ratgeber/dynamische-strompreise-speicher-energiemanager.html"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors"
            >
              Dynamische Strompreise &amp; § 14a EnWG HEMS
            </a>
            <a
              href="/ratgeber/waermepumpe-pv-energiemanager-sg-ready.html"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors"
            >
              Wärmepumpe + PV (SG-Ready &amp; Modbus)
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} PV-Ratgeber · Christian Müller · diy-solar-guide.com</span>
          <span>
            <a href="/llms.txt" className="hover:text-slate-800 underline underline-offset-4">
              llms.txt
            </a>{' '}
            · Alle Angaben ohne Gewähr · Stand: Solarpaket I
          </span>
        </div>
      </div>
    </footer>
  );
}
