import type { GamificationStat } from "@/types/finance";

type FinancialHealthPanelProps = {
  stats: GamificationStat[];
};

export function FinancialHealthPanel({ stats }: FinancialHealthPanelProps) {
  return (
    <section className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-xl shadow-slate-950/20 backdrop-blur">
      <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
        Gamification
      </p>
      <h2 className="mt-2 text-2xl font-semibold text-white">
        Financial momentum and goals
      </h2>

      <div className="mt-6 space-y-4">
        {stats.map((stat) => (
          <article
            key={stat.label}
            className="rounded-2xl border border-white/8 bg-slate-950/35 p-4"
          >
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm uppercase tracking-[0.18em] text-slate-400">
                {stat.label}
              </p>
              <p className="text-xl font-semibold text-white">{stat.value}</p>
            </div>
            <p className="mt-2 text-sm leading-6 text-slate-400">{stat.note}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
