import { useState } from 'react';
import { SOLARHANDEL24_BASE_URL } from '../data/guideContent';
import { LegalModal, type LegalDocType } from './LegalModal';

export function Footer() {
  const [activeDoc, setActiveDoc] = useState<LegalDocType>(null);

  return (
    <>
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
              </ul>
            </div>

            <div className="md:col-span-2 space-y-2">
              <div className="text-xs font-semibold text-slate-900">Rechtliches</div>
              <ul className="space-y-1.5 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveDoc('impressum')}
                    className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors text-left"
                  >
                    Impressum
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveDoc('datenschutz')}
                    className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors text-left"
                  >
                    Datenschutz
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveDoc('transparenz')}
                    className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors text-left"
                  >
                    Werbe- &amp; Haftungshinweis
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

          <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
            <span>© {new Date().getFullYear()} PV-Ratgeber · Wissensportal für Stecker-Solar</span>
            <span>Alle Angaben ohne Gewähr · Stand der Rechtslage: Solarpaket I</span>
          </div>
        </div>
      </footer>

      <LegalModal activeDoc={activeDoc} onClose={() => setActiveDoc(null)} />
    </>
  );
}
