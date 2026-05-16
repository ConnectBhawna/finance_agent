import type { CategorySpend } from "@/types/finance";

type SpendingCategoriesCardProps = {
  categories: CategorySpend[];
};

export function SpendingCategoriesCard({
  categories,
}: SpendingCategoriesCardProps) {
  const total = categories.reduce((sum, category) => sum + category.amount, 0);

  return (
    <section className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-xl shadow-slate-950/20 backdrop-blur">
      <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
        Category intelligence
      </p>
      <h2 className="mt-2 text-2xl font-semibold text-white">
        Auto-categorized spending mix
      </h2>

      <div className="mt-6 h-4 overflow-hidden rounded-full bg-white/5">
        <div className="flex h-full">
          {categories.map((category) => (
            <div
              key={category.category}
              className={category.color}
              style={{ width: `${(category.amount / total) * 100}%` }}
            />
          ))}
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {categories.map((category) => (
          <div key={category.category} className="flex items-center gap-3">
            <span className={`h-3 w-3 rounded-full ${category.color}`} />
            <div className="flex flex-1 items-center justify-between gap-3 border-b border-white/5 pb-3">
              <div>
                <p className="font-medium text-white">{category.category}</p>
                <p className="text-sm text-slate-400">{category.change} vs last month</p>
              </div>
              <p className="text-sm font-semibold text-slate-200">
                ₹{category.amount.toLocaleString("en-IN")}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
