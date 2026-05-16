import type { InvestmentHolding } from "@/types/finance";

type InvestmentPortfolioProps = {
  holdings: InvestmentHolding[];
};

export function InvestmentPortfolio({
  holdings,
}: InvestmentPortfolioProps) {
  const totalInvested = holdings.reduce((sum, holding) => sum + holding.invested, 0);
  const totalValue = holdings.reduce(
    (sum, holding) => sum + holding.currentValue,
    0,
  );
  const totalPnl = totalValue - totalInvested;

  return (
    <section className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
            Investment tracking
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-white">
            Cross-portfolio performance snapshot
          </h2>
        </div>
        <div className="text-right">
          <p className="text-sm text-slate-400">Total current value</p>
          <p className="text-3xl font-semibold text-white">
            ₹{totalValue.toLocaleString("en-IN")}
          </p>
          <p
            className={`mt-1 text-sm font-medium ${
              totalPnl >= 0 ? "text-emerald-200" : "text-rose-200"
            }`}
          >
            {totalPnl >= 0 ? "+" : "-"}₹
            {Math.abs(totalPnl).toLocaleString("en-IN")} overall P/L
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {holdings.map((holding) => (
          <article
            key={holding.asset}
            className="rounded-2xl border border-white/8 bg-slate-950/35 p-4"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-medium text-white">{holding.asset}</p>
                <p className="mt-1 text-sm text-slate-400">{holding.type}</p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  holding.pnl >= 0
                    ? "bg-emerald-400/10 text-emerald-100"
                    : "bg-rose-400/10 text-rose-100"
                }`}
              >
                {holding.pnl >= 0 ? "+" : "-"}₹
                {Math.abs(holding.pnl).toLocaleString("en-IN")}
              </span>
            </div>
            <div className="mt-4 flex items-end justify-between gap-3">
              <div>
                <p className="text-sm text-slate-400">Invested</p>
                <p className="text-lg font-semibold text-slate-100">
                  ₹{holding.invested.toLocaleString("en-IN")}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-400">Current value</p>
                <p className="text-lg font-semibold text-white">
                  ₹{holding.currentValue.toLocaleString("en-IN")}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
