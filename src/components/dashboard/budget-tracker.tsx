import type { BudgetItem } from "@/types/finance";

type BudgetTrackerProps = {
  items: BudgetItem[];
};

const statusTone: Record<BudgetItem["status"], string> = {
  healthy: "bg-emerald-400/10 text-emerald-100 border-emerald-400/15",
  watch: "bg-amber-400/10 text-amber-100 border-amber-400/15",
  danger: "bg-rose-400/10 text-rose-100 border-rose-400/15",
};

export function BudgetTracker({ items }: BudgetTrackerProps) {
  return (
    <section className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-xl shadow-slate-950/20 backdrop-blur">
      <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
        Budget management
      </p>
      <h2 className="mt-2 text-2xl font-semibold text-white">
        Monthly limits and category utilization
      </h2>

      <div className="mt-6 space-y-5">
        {items.map((item) => {
          const utilization = Math.min((item.spent / item.budget) * 100, 100);

          return (
            <article key={item.category}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <div>
                  <p className="font-medium text-white">{item.category}</p>
                  <p className="text-sm text-slate-400">
                    ₹{item.spent.toLocaleString("en-IN")} of ₹
                    {item.budget.toLocaleString("en-IN")}
                  </p>
                </div>
                <span
                  className={`rounded-full border px-3 py-1 text-xs font-medium ${statusTone[item.status]}`}
                >
                  {Math.round((item.spent / item.budget) * 100)}% used
                </span>
              </div>
              <div className="h-3 rounded-full bg-white/6">
                <div
                  className="h-full rounded-full bg-[linear-gradient(90deg,#34d399,#fbbf24,#fb7185)]"
                  style={{ width: `${utilization}%` }}
                />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
