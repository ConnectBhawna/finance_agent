import { DataSourceLauncher } from "@/components/dashboard/data-source-launcher";

export function DashboardHeader() {
  return (
    <section className="overflow-hidden rounded-[32px] border border-white/10 bg-white/8 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur sm:p-8">
      <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <div className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-cyan-100">
            AI-powered personal finance agent
          </div>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            One dashboard for spending clarity, budgeting discipline, and proactive money coaching.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Track payments across accounts, understand receipts and bank statements,
            monitor investments, and ask natural-language finance questions in one
            intelligent workspace.
          </p>
          <div className="mt-6">
            <DataSourceLauncher />
          </div>
        </div>

        <div className="grid gap-4 rounded-[28px] border border-white/10 bg-slate-950/35 p-5">
          <div className="rounded-[24px] border border-emerald-400/20 bg-emerald-400/10 p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-emerald-100/80">
              Daily automation
            </p>
            <p className="mt-2 text-lg font-semibold text-white">
              Today&apos;s summary prepared
            </p>
            <p className="mt-1 text-sm leading-6 text-emerald-50/80">
              12 transactions processed, 2 recurring payments detected, and 1 unusual
              spending alert generated.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <MetricPill label="OCR accuracy" value="98.1%" />
            <MetricPill label="Categorized" value="94 txns" />
            <MetricPill label="Pending review" value="3 items" />
            <MetricPill label="Agent memory" value="24 prefs" />
          </div>
        </div>
      </div>
    </section>
  );
}

function MetricPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-white/5 p-4">
      <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
    </div>
  );
}
