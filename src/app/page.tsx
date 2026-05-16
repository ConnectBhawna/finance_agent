import {
  aiCoachSuggestions,
  budgetItems,
  dashboardStats,
  financeAssistantPrompts,
  gamificationStats,
  investmentHoldings,
  monthlySpending,
  recurringPayments,
  smartAlerts,
  spendingCategories,
  transactions,
} from "@/lib/mock-data";
import { AgentWorkflowCard } from "@/components/dashboard/agent-workflow-card";
import { AiAssistantPanel } from "@/components/dashboard/ai-assistant-panel";
import { BudgetTracker } from "@/components/dashboard/budget-tracker";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { FinancialHealthPanel } from "@/components/dashboard/financial-health-panel";
import { InsightHighlights } from "@/components/dashboard/insight-highlights";
import { InvestmentPortfolio } from "@/components/dashboard/investment-portfolio";
import { SpendingCategoriesCard } from "@/components/dashboard/spending-categories-card";
import { SpendingTrendChart } from "@/components/dashboard/spending-trend-chart";
import { StatsOverview } from "@/components/dashboard/stats-overview";
import { TransactionFeed } from "@/components/dashboard/transaction-feed";
import type { Workflow } from "@/types/finance";

const workflows: Workflow[] = [
  {
    title: "Categorization agent",
    description:
      "Understands merchants, classifies transactions, and improves from user corrections over time.",
    accent: "emerald",
  },
  {
    title: "Insights agent",
    description:
      "Monitors trends, savings rate, unusual spikes, and month-over-month changes for proactive reporting.",
    accent: "amber",
  },
  {
    title: "Recommendations agent",
    description:
      "Suggests budget improvements, subscription cleanup, and investment next steps with coach-style nudges.",
    accent: "sky",
  },
  {
    title: "Budget monitor",
    description:
      "Tracks category limits, recurring bills, and risky spending patterns before they become problems.",
    accent: "rose",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(40,58,97,0.45),transparent_34%),linear-gradient(180deg,#09111f_0%,#08101b_40%,#060b13_100%)] text-slate-100">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8">
        <DashboardHeader />

        <StatsOverview stats={dashboardStats} />

        <section className="grid gap-6 xl:grid-cols-[1.45fr_0.95fr]">
          <div className="space-y-6">
            <SpendingTrendChart data={monthlySpending} />
            <div className="grid gap-6 lg:grid-cols-2">
              <SpendingCategoriesCard categories={spendingCategories} />
              <BudgetTracker items={budgetItems} />
            </div>
            <TransactionFeed
              transactions={transactions}
              recurringPayments={recurringPayments}
            />
          </div>

          <div className="space-y-6">
            <AiAssistantPanel prompts={financeAssistantPrompts} />
            <InsightHighlights
              suggestions={aiCoachSuggestions}
              alerts={smartAlerts}
            />
            <FinancialHealthPanel stats={gamificationStats} />
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <InvestmentPortfolio holdings={investmentHoldings} />
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-cyan-200/75">
                  Agent workflows
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-white">
                  Built for proactive finance operations
                </h2>
              </div>
              <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
                Memory-enabled
              </span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {workflows.map((workflow) => (
                <AgentWorkflowCard key={workflow.title} workflow={workflow} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
