import type { MonthlySpendPoint } from "@/types/finance";

type SpendingTrendChartProps = {
  data: MonthlySpendPoint[];
};

export function SpendingTrendChart({ data }: SpendingTrendChartProps) {
  const maxValue = Math.max(...data.map((item) => item.spend));

  return (
    <section className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
            Spending insights dashboard
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-white">
            Monthly spending, savings, and investment trend
          </h2>
        </div>
        <div className="flex flex-wrap gap-3 text-sm text-slate-300">
          <Legend color="bg-cyan-300" label="Spend" />
          <Legend color="bg-emerald-300" label="Savings" />
          <Legend color="bg-violet-300" label="Investments" />
        </div>
      </div>

      <div className="mt-8 grid grid-cols-5 gap-4">
        {data.map((item) => (
          <div key={item.month} className="flex flex-col items-center gap-3">
            <div className="flex h-64 items-end gap-2">
              <Bar
                color="bg-cyan-300"
                height={(item.spend / maxValue) * 100}
                label={`${item.spend}k spend`}
              />
              <Bar
                color="bg-emerald-300"
                height={(item.savings / maxValue) * 100}
                label={`${item.savings}k savings`}
              />
              <Bar
                color="bg-violet-300"
                height={(item.investments / maxValue) * 100}
                label={`${item.investments}k investments`}
              />
            </div>
            <p className="text-sm font-medium text-slate-300">{item.month}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 rounded-[24px] border border-white/8 bg-slate-950/35 p-4 md:grid-cols-3">
        <InsightMetric title="Highest category" value="Rent" detail="₹22,000 this month" />
        <InsightMetric title="Food trend" value="+32%" detail="Driven by coffee and delivery" />
        <InsightMetric title="Savings opportunity" value="₹5,000" detail="Reduce impulse purchases" />
      </div>
    </section>
  );
}

function Bar({
  color,
  height,
  label,
}: {
  color: string;
  height: number;
  label: string;
}) {
  return (
    <div
      aria-label={label}
      className={`w-5 rounded-full ${color} shadow-lg shadow-black/20`}
      style={{ height: `${Math.max(height, 12)}%` }}
    />
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="inline-flex items-center gap-2">
      <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
      <span>{label}</span>
    </div>
  );
}

function InsightMetric({
  title,
  value,
  detail,
}: {
  title: string;
  value: string;
  detail: string;
}) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{title}</p>
      <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
      <p className="mt-1 text-sm text-slate-400">{detail}</p>
    </div>
  );
}
