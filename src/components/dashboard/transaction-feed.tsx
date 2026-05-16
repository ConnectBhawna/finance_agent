import type { RecurringPayment, Transaction } from "@/types/finance";

type TransactionFeedProps = {
  transactions: Transaction[];
  recurringPayments: RecurringPayment[];
};

export function TransactionFeed({
  transactions,
  recurringPayments,
}: TransactionFeedProps) {
  return (
    <section className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
            Expense tracking
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-white">
            Recent transactions across channels
          </h2>
          <div className="mt-6 space-y-4">
            {transactions.map((transaction) => (
              <article
                key={`${transaction.merchant}-${transaction.date}`}
                className="flex items-center justify-between gap-4 rounded-2xl border border-white/8 bg-slate-950/35 p-4"
              >
                <div>
                  <p className="font-medium text-white">{transaction.merchant}</p>
                  <p className="mt-1 text-sm text-slate-400">
                    {transaction.category} • {transaction.source} • {transaction.date}
                  </p>
                </div>
                <p className="text-lg font-semibold text-slate-100">
                  ₹{transaction.amount.toLocaleString("en-IN")}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="rounded-[24px] border border-white/8 bg-slate-950/35 p-5">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
            Recurring detection
          </p>
          <h3 className="mt-2 text-xl font-semibold text-white">
            Upcoming subscriptions and bills
          </h3>
          <div className="mt-5 space-y-3">
            {recurringPayments.map((payment) => (
              <div
                key={`${payment.name}-${payment.nextDate}`}
                className="rounded-2xl border border-white/8 bg-white/5 p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium text-white">{payment.name}</p>
                  <p className="text-sm font-semibold text-slate-200">
                    ₹{payment.amount.toLocaleString("en-IN")}
                  </p>
                </div>
                <p className="mt-1 text-sm text-slate-400">
                  {payment.frequency} • Next charge {payment.nextDate}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
