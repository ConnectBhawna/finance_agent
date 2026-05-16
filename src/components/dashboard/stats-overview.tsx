import type { DashboardStat } from "@/types/finance";

type StatsOverviewProps = {
  stats: DashboardStat[];
};

const toneClasses: Record<DashboardStat["tone"], string> = {
  positive: "text-emerald-200 bg-emerald-400/10 border-emerald-400/15",
  neutral: "text-sky-100 bg-sky-400/10 border-sky-400/15",
  warning: "text-amber-100 bg-amber-400/10 border-amber-400/15",
};

export function StatsOverview({ stats }: StatsOverviewProps) {
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <article
          key={stat.label}
          className="rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-xl shadow-slate-950/20 backdrop-blur"
        >
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
            {stat.label}
          </p>
          <div className="mt-4 flex items-end justify-between gap-3">
            <p className="text-3xl font-semibold text-white">{stat.value}</p>
            <span
              className={`rounded-full border px-3 py-1 text-xs font-medium ${toneClasses[stat.tone]}`}
            >
              {stat.delta}
            </span>
          </div>
        </article>
      ))}
    </section>
  );
}
