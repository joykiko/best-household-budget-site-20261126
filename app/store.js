// LedgerHome store: the working state of the budget book and every total
// the pages show. State starts as a copy of data.js so the Transactions,
// Bills and Goals pages can change it (add a transaction, mark a bill
// paid, top up a goal) and every page re-renders from the same numbers.

import { BILLS, CATEGORIES, CHECKLIST, GOALS, INCOME_CATEGORY, TRANSACTIONS, TRANSFERS } from "./data.js";

export const state = {
  transactions: TRANSACTIONS.map((t) => ({ ...t })),
  bills: BILLS.map((b) => ({ ...b })),
  goals: GOALS.map((g) => ({ ...g })),
  checklist: CHECKLIST.map((c) => ({ ...c })),
  filterText: "",
  filterCategory: "All categories",
};

export function formatMoney(n) {
  const sign = n < 0 ? "-$" : "$";
  return sign + Math.abs(Math.round(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export function totalIncome() {
  return state.transactions
    .filter((t) => t.category === INCOME_CATEGORY)
    .reduce((sum, t) => sum + t.amount, 0);
}

export function totalSpent() {
  return state.transactions
    .filter((t) => t.category !== INCOME_CATEGORY)
    .reduce((sum, t) => sum + t.amount, 0);
}

export function spentInCategory(name) {
  return state.transactions
    .filter((t) => t.category === name)
    .reduce((sum, t) => sum + t.amount, 0);
}

// One row per budget category: plan, spent, left and the share used.
export function categoryRows() {
  return CATEGORIES.map((c) => {
    const spent = spentInCategory(c.name);
    return { ...c, spent, left: c.budget - spent, pct: c.budget > 0 ? Math.round((spent / c.budget) * 100) : 0 };
  });
}

export function totalBudget() {
  return CATEGORIES.reduce((sum, c) => sum + c.budget, 0);
}

export function moneyLeft() {
  return totalIncome() - totalSpent();
}

export function totalTransferred() {
  return TRANSFERS.reduce((sum, t) => sum + t.amount, 0);
}

export function unallocatedBuffer() {
  return moneyLeft() - totalTransferred();
}

export function savingsRate() {
  const income = totalIncome();
  return income > 0 ? Math.round((moneyLeft() / income) * 1000) / 10 : 0;
}

// The 50/30/20 split of take-home income: needs, wants, and what was kept.
export function needsWantsSavings() {
  const rows = categoryRows();
  const byKind = (kind) => rows.filter((r) => r.kind === kind).reduce((sum, r) => sum + r.spent, 0);
  const income = totalIncome();
  const pct = (n) => (income > 0 ? Math.round((n / income) * 1000) / 10 : 0);
  return {
    needs: byKind("need"),
    wants: byKind("want"),
    kept: moneyLeft(),
    needsPct: pct(byKind("need")),
    wantsPct: pct(byKind("want")),
    keptPct: pct(moneyLeft()),
  };
}

export function billsTotal(status) {
  return state.bills.filter((b) => b.status === status).reduce((sum, b) => sum + b.amount, 0);
}

// Whole months until a goal is full at its standing monthly transfer,
// counted from December 2026.
export function goalEta(goal) {
  const remaining = goal.target - goal.saved;
  if (remaining <= 0) return "Funded";
  const months = Math.ceil(remaining / goal.monthly);
  const start = new Date(2026, 11, 1); // December 2026
  start.setMonth(start.getMonth() + months - 1);
  const label = start.toLocaleDateString("en-US", { month: "short", year: "numeric" });
  return months + (months === 1 ? " month · " : " months · ") + label;
}

export function goalPct(goal) {
  return Math.min(100, Math.round((goal.saved / goal.target) * 100));
}

export function recentTransactions(count) {
  return [...state.transactions].sort((a, b) => b.date - a.date).slice(0, count);
}

export function filteredTransactions() {
  const text = state.filterText.trim().toLowerCase();
  return [...state.transactions]
    .sort((a, b) => b.date - a.date)
    .filter((t) => state.filterCategory === "All categories" || t.category === state.filterCategory)
    .filter((t) => text === "" || t.name.toLowerCase().includes(text) || t.category.toLowerCase().includes(text));
}
