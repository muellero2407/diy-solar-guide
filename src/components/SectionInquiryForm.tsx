import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

const TRACKING_KEYS = [
  'gclid',
  'gbraid',
  'wbraid',
  'fbclid',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
];

const ROOF_PV_HIGHLIGHTS = [
  'Vollständige Dachanlage (z. B. 5 bis 20 kWp) statt 800-W-Steckergerät',
  'Fachgerechte Auslegung mit Speicher, Wallbox oder Wärmepumpe',
  'Vermittlung über unsere Partnerfirma an einen geprüften Fachinstallateur vor Ort',
];

export function SectionInquiryForm() {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [iframeHeight, setIframeHeight] = useState<number>(900);

  const iframeSrc = useMemo(() => {
    const p = new URLSearchParams(window.location.search);
    const q = new URLSearchParams({
      embed: '1',
      source: 'website',
      page: window.location.origin + window.location.pathname,
    });
    TRACKING_KEYS.forEach((k) => {
      const value = p.get(k);
      if (value) q.set(k, value);
    });
    return `https://pv-mail-public.mueller-1ae.workers.dev/f/anfrage?${q.toString()}`;
  }, []);

  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      const frame = iframeRef.current;
      if (
        frame &&
        e.source === frame.contentWindow &&
        e.data &&
        e.data.type === 'pv-anfrage-height' &&
        typeof e.data.height === 'number'
      ) {
        setIframeHeight(e.data.height + 20);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return (
    <section id="anfrage" className="py-16 lg:py-24 border-t border-slate-200 bg-[#F8F9FA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <div className="text-xs font-medium text-slate-500">
              05. Konventionelle Dachanlage · Vermittlung an Fachbetrieb
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Lieber eine richtige PV-Anlage statt Balkonkraftwerk? Jetzt Fachinstallateur anfragen
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Ein Balkonkraftwerk stößt bei höherem Strombedarf, E-Auto oder Wärmepumpe schnell an
              seine Grenzen. Wenn Sie stattdessen eine konventionelle Dach-Solaranlage planen, können
              Sie hier unverbindlich über unsere Partnerfirma eine Anfrage bei einem ordentlichen
              Fachinstallateur stellen.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
            {ROOF_PV_HIGHLIGHTS.map((item) => (
              <div key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle2
                  className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6">
          <div id="pv-anfrage">
            <iframe
              ref={iframeRef}
              src={iframeSrc}
              title="Anfrageformular für konventionelle Photovoltaik-Anlage vom Fachinstallateur"
              style={{ width: '100%', height: `${iframeHeight}px`, border: 0 }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
