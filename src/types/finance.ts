export type CategoryName =
  | "Groceries"
  | "Food & Drinks"
  | "Investments"
  | "Shopping"
  | "Rent"
  | "Utilities"
  | "Transportation"
  | "Entertainment"
  | "Health"
  | "Travel"
  | "Subscriptions"
  | "Others";

export type DashboardStat = {
  label: string;
  value: string;
  delta: string;
  tone: "positive" | "neutral" | "warning";
};

export type MonthlySpendPoint = {
  month: string;
  spend: number;
  savings: number;
  investments: number;
};

export type CategorySpend = {
  category: CategoryName;
  amount: number;
  change: string;
  color: string;
};

export type BudgetItem = {
  category: CategoryName;
  spent: number;
  budget: number;
  status: "healthy" | "watch" | "danger";
};

export type Transaction = {
  merchant: string;
  amount: number;
  category: CategoryName;
  date: string;
  source: "CSV" | "Bank sync" | "Receipt OCR" | "Manual";
};

export type RecurringPayment = {
  name: string;
  amount: number;
  nextDate: string;
  frequency: "Monthly" | "Quarterly" | "Weekly";
};

export type InvestmentHolding = {
  asset: string;
  type: "Stocks" | "Crypto" | "Mutual Funds" | "SIP";
  invested: number;
  currentValue: number;
  pnl: number;
};

export type CoachSuggestion = {
  title: string;
  detail: string;
};

export type SmartAlert = {
  title: string;
  description: string;
  severity: "info" | "warning" | "critical";
};

export type GamificationStat = {
  label: string;
  value: string;
  note: string;
};

export type Workflow = {
  title: string;
  description: string;
  accent: "emerald" | "amber" | "sky" | "rose";
};
