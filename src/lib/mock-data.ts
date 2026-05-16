import type {
  BudgetItem,
  CategorySpend,
  CoachSuggestion,
  DashboardStat,
  GamificationStat,
  InvestmentHolding,
  MonthlySpendPoint,
  RecurringPayment,
  SmartAlert,
  Transaction,
} from "@/types/finance";

export const dashboardStats: DashboardStat[] = [
  {
    label: "Monthly spend",
    value: "₹74,320",
    delta: "+8.2% vs April",
    tone: "warning",
  },
  {
    label: "Savings rate",
    value: "26%",
    delta: "+4.1% this month",
    tone: "positive",
  },
  {
    label: "Investment ratio",
    value: "18%",
    delta: "On track with SIP goals",
    tone: "positive",
  },
  {
    label: "Recurring outflow",
    value: "₹12,900",
    delta: "3 subscriptions flagged",
    tone: "neutral",
  },
];

export const monthlySpending: MonthlySpendPoint[] = [
  { month: "Jan", spend: 52, savings: 19, investments: 12 },
  { month: "Feb", spend: 49, savings: 22, investments: 14 },
  { month: "Mar", spend: 55, savings: 18, investments: 13 },
  { month: "Apr", spend: 61, savings: 20, investments: 16 },
  { month: "May", spend: 74, savings: 26, investments: 18 },
];

export const spendingCategories: CategorySpend[] = [
  { category: "Food & Drinks", amount: 18200, change: "+32%", color: "bg-amber-300" },
  { category: "Groceries", amount: 12450, change: "+9%", color: "bg-emerald-300" },
  { category: "Rent", amount: 22000, change: "0%", color: "bg-sky-300" },
  { category: "Investments", amount: 14500, change: "+6%", color: "bg-violet-300" },
  { category: "Subscriptions", amount: 3200, change: "+18%", color: "bg-rose-300" },
  { category: "Transportation", amount: 3970, change: "-4%", color: "bg-cyan-300" },
];

export const budgetItems: BudgetItem[] = [
  { category: "Food & Drinks", spent: 18200, budget: 21000, status: "watch" },
  { category: "Groceries", spent: 12450, budget: 14000, status: "healthy" },
  { category: "Entertainment", spent: 7400, budget: 6000, status: "danger" },
  { category: "Travel", spent: 9800, budget: 12000, status: "healthy" },
];

export const transactions: Transaction[] = [
  {
    merchant: "Starbucks Reserve",
    amount: 840,
    category: "Food & Drinks",
    date: "Today, 8:45 AM",
    source: "Bank sync",
  },
  {
    merchant: "Blinkit",
    amount: 1320,
    category: "Groceries",
    date: "Yesterday",
    source: "Receipt OCR",
  },
  {
    merchant: "Zerodha Coin SIP",
    amount: 5000,
    category: "Investments",
    date: "May 14",
    source: "Bank sync",
  },
  {
    merchant: "Netflix",
    amount: 649,
    category: "Subscriptions",
    date: "May 13",
    source: "CSV",
  },
  {
    merchant: "Uber",
    amount: 420,
    category: "Transportation",
    date: "May 12",
    source: "Manual",
  },
];

export const recurringPayments: RecurringPayment[] = [
  { name: "Rent", amount: 22000, nextDate: "Jun 01", frequency: "Monthly" },
  { name: "Spotify Family", amount: 299, nextDate: "May 24", frequency: "Monthly" },
  { name: "YouTube Premium", amount: 189, nextDate: "May 27", frequency: "Monthly" },
  { name: "SIP - Nifty Index", amount: 5000, nextDate: "Jun 05", frequency: "Monthly" },
];

export const investmentHoldings: InvestmentHolding[] = [
  {
    asset: "Nifty Index SIP",
    type: "SIP",
    invested: 86000,
    currentValue: 94250,
    pnl: 8250,
  },
  {
    asset: "Apple",
    type: "Stocks",
    invested: 54000,
    currentValue: 61200,
    pnl: 7200,
  },
  {
    asset: "Bitcoin",
    type: "Crypto",
    invested: 35000,
    currentValue: 32750,
    pnl: -2250,
  },
  {
    asset: "Flexi Cap Fund",
    type: "Mutual Funds",
    invested: 48000,
    currentValue: 52240,
    pnl: 4240,
  },
];

export const aiCoachSuggestions: CoachSuggestion[] = [
  {
    title: "Reduce impulse food spending",
    detail: "You spent 32% more on cafe and delivery purchases this month. A weekly dining cap could save about ₹5,000.",
  },
  {
    title: "Clean up overlapping subscriptions",
    detail: "Three entertainment plans renew within 10 days. Cancelling one duplicate service saves ₹1,200 per month.",
  },
  {
    title: "Increase automated investing",
    detail: "Moving 5% of your discretionary spend into SIPs would lift your investment ratio from 18% to 23%.",
  },
];

export const smartAlerts: SmartAlert[] = [
  {
    title: "Food budget at 86%",
    description: "You are close to your monthly Food & Drinks cap with 15 days left.",
    severity: "warning",
  },
  {
    title: "Unusual subscription spike",
    description: "Subscription spend increased by ₹1,200 compared with April.",
    severity: "critical",
  },
  {
    title: "Savings streak alive",
    description: "You have stayed above a 20% savings rate for 4 consecutive weeks.",
    severity: "info",
  },
];

export const gamificationStats: GamificationStat[] = [
  {
    label: "Financial health score",
    value: "82/100",
    note: "Strong savings discipline, but lifestyle creep needs attention.",
  },
  {
    label: "Savings streak",
    value: "11 weeks",
    note: "You have hit your weekly savings goal consistently since March.",
  },
  {
    label: "Achievement",
    value: "Budget Guardian",
    note: "Stayed within grocery and utility budgets for 3 straight months.",
  },
];

export const financeAssistantPrompts = [
  "How much did I spend on food last month?",
  "Compare my grocery spending with the previous month.",
  "Show all recurring subscriptions.",
  "What can I do to save another ₹5,000 each month?",
];
