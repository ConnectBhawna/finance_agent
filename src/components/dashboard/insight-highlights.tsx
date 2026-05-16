import type { CoachSuggestion, SmartAlert } from "@/types/finance";

type InsightHighlightsProps = {
  suggestions: CoachSuggestion[];
  alerts: SmartAlert[];
};

const severityClasses: Record<SmartAlert["severity"], string> = {
  info: "border-sky-400/15 bg-sky-400/10 text-sky-50",
  warning: "border-amber-400/15 bg-amber-400/10 text-amber-50",
  critical: "border-rose-400/15 bg-rose-400/10 text-rose-50",
};

export function InsightHighlights({
  suggestions,
  alerts,
}: InsightHighlightsProps) {
  return (
    <section className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-xl shadow-slate-950/20 backdrop-blur">
      <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
        Smart recommendations
      </p>
      <h2 className="mt-2 text-2xl font-semibold text-white">
        AI-generated savings and risk signals
      </h2>

      <div className="mt-6 space-y-4">
        {suggestions.map((suggestion) => (
          <article
            key={suggestion.title}
            className="rounded-2xl border border-white/8 bg-slate-950/35 p-4"
          >
            <p className="font-medium text-white">{suggestion.title}</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">{suggestion.detail}</p>
          </article>
        ))}
      </div>

      <div className="mt-6 space-y-3">
        {alerts.map((alert) => (
          <div
            key={alert.title}
            className={`rounded-2xl border p-4 ${severityClasses[alert.severity]}`}
          >
            <p className="font-medium">{alert.title}</p>
            <p className="mt-1 text-sm leading-6 opacity-85">{alert.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
