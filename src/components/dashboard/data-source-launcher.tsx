"use client";

import { useEffect, useState } from "react";
import type { CategoryName } from "@/types/finance";

type SourceKey = "manual" | "upload";

type QuickExpense = {
  merchant: string;
  amount: string;
  category: CategoryName;
  date: string;
};

const categories: CategoryName[] = [
  "Groceries",
  "Food & Drinks",
  "Investments",
  "Shopping",
  "Rent",
  "Utilities",
  "Transportation",
  "Entertainment",
  "Health",
  "Travel",
  "Subscriptions",
  "Others",
];

const QUICK_EXPENSES_STORAGE_KEY = "finance-agent-quick-expenses";

const sourceContent: Record<
  SourceKey,
  {
    title: string;
    description: string;
    action: string;
    detail: string;
  }
> = {
  manual: {
    title: "Quick add expense",
    description:
      "Capture a payment instantly with merchant, amount, date, and category suggestions.",
    action: "Expense form ready",
    detail: "Best for cash payments, UPI spends, and quick manual corrections.",
  },
  upload: {
    title: "Upload CSV or receipt",
    description:
      "Import a bank statement, transaction CSV, receipt image, or screenshot for OCR extraction.",
    action: "Upload queue armed",
    detail: "Supports statement ingestion, merchant parsing, and AI auto-categorization.",
  },
};

export function DataSourceLauncher() {
  const [selectedSource, setSelectedSource] = useState<SourceKey>("manual");
  const [form, setForm] = useState<QuickExpense>({
    merchant: "",
    amount: "",
    category: "Food & Drinks",
    date: new Date().toISOString().slice(0, 10),
  });
  const [savedExpenses, setSavedExpenses] = useState<QuickExpense[]>(() => {
    if (typeof window === "undefined") {
      return [];
    }

    const storedExpenses = window.localStorage.getItem(
      QUICK_EXPENSES_STORAGE_KEY,
    );

    if (!storedExpenses) {
      return [];
    }

    try {
      return JSON.parse(storedExpenses) as QuickExpense[];
    } catch {
      window.localStorage.removeItem(QUICK_EXPENSES_STORAGE_KEY);
      return [];
    }
  });
  const [message, setMessage] = useState<string>("");
  const current = sourceContent[selectedSource];

  useEffect(() => {
    window.localStorage.setItem(
      QUICK_EXPENSES_STORAGE_KEY,
      JSON.stringify(savedExpenses),
    );
  }, [savedExpenses]);

  function updateForm<K extends keyof QuickExpense>(key: K, value: QuickExpense[K]) {
    setForm((currentForm) => ({
      ...currentForm,
      [key]: value,
    }));
  }

  function handleQuickAddSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.merchant.trim() || !form.amount.trim() || Number(form.amount) <= 0) {
      setMessage("Add a merchant and a valid amount to save the expense.");
      return;
    }

    setSavedExpenses((currentExpenses) => [form, ...currentExpenses].slice(0, 4));
    setMessage(`Added ${form.merchant} for ₹${Number(form.amount).toLocaleString("en-IN")}.`);
    setForm({
      merchant: "",
      amount: "",
      category: form.category,
      date: new Date().toISOString().slice(0, 10),
    });
  }

  function handleClearSavedExpenses() {
    setSavedExpenses([]);
    setMessage("Cleared saved quick-add expenses from this device.");
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <SourceButton
          label="Quick add expense"
          isActive={selectedSource === "manual"}
          onClick={() => setSelectedSource("manual")}
        />
        <SourceButton
          label="Upload CSV or receipt"
          isActive={selectedSource === "upload"}
          onClick={() => setSelectedSource("upload")}
        />
      </div>

      <div className="rounded-[24px] border border-cyan-400/15 bg-slate-950/35 p-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/80">
              Data source
            </p>
            <h3 className="mt-2 text-lg font-semibold text-white">{current.title}</h3>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">
              {current.description}
            </p>
          </div>
          <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-100">
            {current.action}
          </span>
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-400">{current.detail}</p>

        {selectedSource === "manual" ? (
          <div className="mt-5 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            <form
              className="grid gap-3 rounded-2xl border border-white/8 bg-white/5 p-4"
              onSubmit={handleQuickAddSubmit}
            >
              <label className="grid gap-2 text-sm text-slate-300">
                Merchant
                <input
                  className="rounded-xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300"
                  onChange={(event) => updateForm("merchant", event.target.value)}
                  placeholder="Starbucks, Blinkit, Uber..."
                  type="text"
                  value={form.merchant}
                />
              </label>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="grid gap-2 text-sm text-slate-300">
                  Amount
                  <input
                    className="rounded-xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300"
                    min="1"
                    onChange={(event) => updateForm("amount", event.target.value)}
                    placeholder="2500"
                    type="number"
                    value={form.amount}
                  />
                </label>
                <label className="grid gap-2 text-sm text-slate-300">
                  Date
                  <input
                    className="rounded-xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none transition focus:border-cyan-300"
                    onChange={(event) => updateForm("date", event.target.value)}
                    type="date"
                    value={form.date}
                  />
                </label>
              </div>
              <label className="grid gap-2 text-sm text-slate-300">
                Category
                <select
                  className="rounded-xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none transition focus:border-cyan-300"
                  onChange={(event) =>
                    updateForm("category", event.target.value as CategoryName)
                  }
                  value={form.category}
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </label>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  className="rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
                  type="submit"
                >
                  Save expense
                </button>
                {message ? <p className="text-sm text-cyan-100">{message}</p> : null}
              </div>
            </form>

            <div className="rounded-2xl border border-white/8 bg-slate-950/40 p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
                  Recently added
                </p>
                {savedExpenses.length > 0 ? (
                  <button
                    className="text-xs font-medium text-slate-400 transition hover:text-white"
                    onClick={handleClearSavedExpenses}
                    type="button"
                  >
                    Clear saved items
                  </button>
                ) : null}
              </div>
              <div className="mt-4 space-y-3">
                {savedExpenses.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-white/10 bg-white/5 p-4 text-sm leading-6 text-slate-400">
                    No quick-add expenses yet. Save one here to confirm the flow and keep it
                    stored on this device across refreshes.
                  </div>
                ) : (
                  savedExpenses.map((expense) => (
                    <div
                      key={`${expense.merchant}-${expense.amount}-${expense.date}`}
                      className="rounded-2xl border border-white/8 bg-white/5 p-4"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-medium text-white">{expense.merchant}</p>
                        <p className="text-sm font-semibold text-slate-100">
                          ₹{Number(expense.amount).toLocaleString("en-IN")}
                        </p>
                      </div>
                      <p className="mt-1 text-sm text-slate-400">
                        {expense.category} • {expense.date}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        ) : null}

        {selectedSource === "upload" ? (
          <div className="mt-5 rounded-2xl border border-white/8 bg-white/5 p-4 text-sm leading-6 text-slate-300">
            Upload flow placeholder: next we can wire this to CSV parsing, receipt OCR, and
            screenshot ingestion.
          </div>
        ) : null}
      </div>
    </div>
  );
}

function SourceButton({
  isActive,
  label,
  onClick,
}: {
  isActive: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
        isActive
          ? "bg-cyan-300 text-slate-950 hover:bg-cyan-200"
          : "border border-white/15 bg-white/5 text-slate-100 hover:bg-white/10"
      }`}
      onClick={onClick}
      type="button"
    >
      {label}
    </button>
  );
}
