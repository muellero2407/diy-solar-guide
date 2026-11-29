import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HERO_KEY_METRICS, SOLARHANDEL24_BASE_URL } from '../data/guideContent';
import { ImageWithFallback } from './ImageWithFallback';

export function HeroSection() {
  return (
    <section id="top" className="border-b border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left editorial headline & value proposition */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <p className="text-xs font-medium tracking-wide text-slate-500">
                Praxis-Handbuch für Mieter &amp; Hausbesitzer · Aktuelle Rechtslage (800-Watt-Regelung)
              </p>

              <h1
                className="font-bold text-slate-900 leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
              >
                Balkonkraftwerk selber bauen: Sicher planen, montieren und anmelden.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Kein Elektriker-Jargon, keine halben Wahrheiten: Auf PV-Ratgeber erfahren Sie
                Schritt für Schritt, wie steckerfertige Solaranlagen funktionieren, wie Sie die
                Anmeldung in zehn Minuten erledigen und welches Komplettset wirklich zu Ihrem
                Balkon oder Flachdach passt.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#kaufberatung"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-amber-600 hover:bg-amber-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
              >
                <span>Ertrag berechnen &amp; Set finden</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={SOLARHANDEL24_BASE_URL}
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600"
              >
                <span>Geprüfte Sets bei Solarhandel24</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right 16:9 architectural image */}
          <div className="lg:col-span-6 flex items-stretch">
            <div className="w-full flex flex-col justify-between">
              <ImageWithFallback
                src="/src/assets/images/hero_balkonkraftwerk_bau_v2_1795782941695.jpg"
                alt="Modernes Balkonkraftwerk mit zwei schwarzen Solarmodulen sauber an der Außenseite eines Stahlgeländers Richtung Sonne montiert"
                caption="Abb. 1: Sauber an der Geländer-Außenseite montiertes Balkonkraftwerk mit leicht nach außen angewinkelten Modulen Richtung Sonne."
                aspectClass="aspect-[16/9] lg:h-full"
                priority
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column key metric strip below hero split */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {HERO_KEY_METRICS.map((item) => (
            <div key={item.label} className="space-y-1">
              <div
                className="text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {item.value}
              </div>
              <div className="text-sm font-semibold text-slate-800">{item.label}</div>
              <div className="text-xs text-slate-500">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
