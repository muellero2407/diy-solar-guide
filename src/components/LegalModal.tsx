import { useEffect } from 'react';
import { X } from 'lucide-react';

export type LegalDocType = 'impressum' | 'datenschutz' | 'transparenz' | null;

interface LegalModalProps {
  activeDoc: LegalDocType;
  onClose: () => void;
}

export function LegalModal({ activeDoc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!activeDoc) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeDoc, onClose]);

  if (!activeDoc) return null;

  const titles: Record<Exclude<LegalDocType, null>, string> = {
    impressum: 'Impressum',
    datenschutz: 'Datenschutzerklärung',
    transparenz: 'Affiliate-Transparenz & Haftungsausschluss',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xl space-y-6 text-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <h2 id="legal-modal-title" className="text-xl sm:text-2xl font-bold text-slate-900">
            {titles[activeDoc]}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fenster schließen"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 shrink-0 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {activeDoc === 'impressum' && (
          <div className="space-y-4 text-sm leading-relaxed">
            <div className="space-y-1">
              <h3 className="font-semibold text-slate-900">Angaben gemäß § 5 DDG</h3>
              <p>
                Christian Müller
                <br />
                Hoher Markstein 8
                <br />
                97631 Bad Königshofen
                <br />
                Deutschland
              </p>
            </div>

            <div className="space-y-1">
              <h3 className="font-semibold text-slate-900">Kontakt</h3>
              <p>
                E-Mail:{' '}
                <a
                  href="mailto:info@diy-solar-guide.com"
                  className="underline hover:text-amber-700"
                >
                  info@diy-solar-guide.com
                </a>
              </p>
            </div>

            <div className="space-y-1">
              <h3 className="font-semibold text-slate-900">
                Redaktionell verantwortlich gemäß § 18 Abs. 2 MStV
              </h3>
              <p>
                Christian Müller
                <br />
                Hoher Markstein 8
                <br />
                97631 Bad Königshofen
                <br />
                Deutschland
              </p>
            </div>
          </div>
        )}

        {activeDoc === 'datenschutz' && (
          <div className="space-y-4 text-sm leading-relaxed">
            <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-300 text-amber-950 text-xs">
              <strong>Hinweis vor dem Livegang:</strong> Ergänzen Sie bei Bedarf Ihren konkreten
              Webhosting-Anbieter unter Punkt 2 und prüfen Sie die Einbindung externer Schriftarten
              (Google Fonts in <code>index.html</code>).
            </div>

            <div className="space-y-1">
              <h3 className="font-semibold text-slate-900">1. Verantwortlicher (Art. 4 Nr. 7 DSGVO)</h3>
              <p>
                Christian Müller
                <br />
                Hoher Markstein 8, 97631 Bad Königshofen, Deutschland
                <br />
                E-Mail:{' '}
                <a
                  href="mailto:info@diy-solar-guide.com"
                  className="underline hover:text-amber-700"
                >
                  info@diy-solar-guide.com
                </a>
              </p>
            </div>

            <div className="space-y-1">
              <h3 className="font-semibold text-slate-900">2. Hosting &amp; Server-Logfiles</h3>
              <p>
                Diese Website wird bei [Name und Anschrift Ihres Hosting-Anbieters, z. B. IONOS /
                Strato / All-Inkl] gehostet. Beim Aufruf der Seiten erfasst der Webserver automatisch
                Server-Logfiles (IP-Adresse, Datum/Uhrzeit, Browsertyp, Referrer). Rechtsgrundlage
                ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an sicherem und stabilem
                Betrieb). Mit dem Hoster besteht ein Auftragsverarbeitungsvertrag (AVV).
              </p>
            </div>

            <div className="space-y-1">
              <h3 className="font-semibold text-slate-900">3. Lokale Berechnungen &amp; Cookies</h3>
              <p>
                Der Ertragsrechner, der Ballast-Rechner, die Standort-Checkliste und der
                Musterschreiben-Generator arbeiten ausschließlich lokal in Ihrem Browser. Es werden
                keine eingegebenen Formulardaten an einen eigenen Server übermittelt und keine
                Tracking-Cookies durch diese Anwendung gesetzt.
              </p>
            </div>

            <div className="space-y-1">
              <h3 className="font-semibold text-slate-900">4. Affiliate-Links (Solarhandel24)</h3>
              <p>
                Beim Klick auf einen Partnerlink zu Solarhandel24 verlassen Sie unsere Website. Auf
                der Zielseite können durch den Shop-Betreiber Cookies oder UTM-Parameter zur
                Provisionszuordnung verarbeitet werden. Weitere Informationen finden Sie in der
                Datenschutzerklärung von Solarhandel24.
              </p>
            </div>

            <div className="space-y-1">
              <h3 className="font-semibold text-slate-900">5. Ihre Rechte (Betroffenenrechte)</h3>
              <p>
                Sie haben jederzeit das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16),
                Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit
                (Art. 20), Widerspruch (Art. 21) sowie Beschwerde bei der zuständigen
                Datenschutz-Aufsichtsbehörde (Art. 77 DSGVO).
              </p>
            </div>
          </div>
        )}

        {activeDoc === 'transparenz' && (
          <div className="space-y-4 text-sm leading-relaxed">
            <div className="space-y-1">
              <h3 className="font-semibold text-slate-900">
                Werbe- &amp; Affiliate-Hinweis (§ 5a UWG, § 6 DDG)
              </h3>
              <p>
                PV-Ratgeber ist ein unabhängiges Informationsangebot rund um steckerfertige
                Solaranlagen. Links zu Komplettsets, Modulen und Halterungen bei{' '}
                <strong>Solarhandel24</strong> sind Affiliate-Links (mit{' '}
                <code>rel=&quot;sponsored&quot;</code> gekennzeichnet). Kommt über einen solchen
                Link ein Kauf zustande, erhalten wir eine Provision. Für Käufer entstehen keine
                Mehrkosten.
              </p>
            </div>

            <div className="space-y-1">
              <h3 className="font-semibold text-slate-900">
                Technischer &amp; rechtlicher Haftungsausschluss
              </h3>
              <p>
                Alle Anleitungen, Ertragsberechnungen und Rechtshinweise (z. B. zum Mietrecht nach
                § 554 BGB oder zum Marktstammdatenregister) dienen der allgemeinen Orientierung und
                ersetzen keine individuelle Rechtsberatung, statische Prüfung oder Abnahme durch
                eine eingetragene Elektrofachkraft.
              </p>
              <p>
                Arbeiten an der Hauselektrik müssen den geltenden VDE-Vorschriften entsprechen. Die
                mechanische Befestigung und dauerhafte Sturmsicherheit liegen in der Verantwortung
                des Errichters.
              </p>
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
          >
            Schließen
          </button>
        </div>
      </div>
    </div>
  );
}
