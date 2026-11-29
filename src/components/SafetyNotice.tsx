import { AlertTriangle } from 'lucide-react';

interface SafetyNoticeProps {
  contextTitle: string;
  specificRule?: string;
}

export function SafetyNotice({ contextTitle, specificRule }: SafetyNoticeProps) {
  return (
    <aside
      role="note"
      aria-label={`Sicherheitshinweis: ${contextTitle}`}
      className="rounded-xl border border-amber-300 bg-amber-50/75 p-5 sm:p-6 text-slate-900"
    >
      <div className="flex items-start gap-3.5">
        <div className="shrink-0 mt-0.5 text-amber-800">
          <AlertTriangle className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="space-y-1.5">
          <div className="text-sm font-semibold text-amber-950">
            Wichtiger Sicherheitshinweis · {contextTitle}
          </div>
          <p className="text-sm text-slate-800 leading-relaxed">
            Alle Arbeiten an der Hauselektrik (z. B. der Einbau einer Wieland-Einspeisesteckdose
            oder das Prüfen der Leitungsabsicherung) müssen den geltenden VDE-Vorschriften
            entsprechen und dürfen ausschließlich durch eine eingetragene Elektrofachkraft
            erfolgen. Die mechanische Befestigung sowie die dauerhafte Sturmsicherheit
            (Schraubverbindungen, Ballastierung und Absturzsicherung) liegen in der vollen
            Verantwortung des Errichters.
          </p>
          {specificRule && (
            <p className="text-sm font-medium text-amber-950 pt-1">
              Praxispflicht für diesen Abschnitt: {specificRule}
            </p>
          )}
        </div>
      </div>
    </aside>
  );
}
