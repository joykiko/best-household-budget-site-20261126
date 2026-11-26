// LedgerHome store — in-memory state plus every computed total.
// The site is file-only and offline, so edits (a new transaction, a bill
// marked paid, a $50 goal top-up, a ticked checklist box) live in this
// state for the visit and every page re-derives its figures from it.
// All money maths runs in integer cents so pages agree to the penny.

function lhCents(dollars) { return Math.round(dollars * 100); }
function lhMoney(cents) {
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(cents);
  const whole = String(Math.floor(abs / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return sign + "$" + whole + "." + String(abs % 100).padStart(2, "0");
}
function lhPct(part, whole) { return whole === 0 ? 0 : (part / whole) * 100; }
function lhPctLabel(part, whole) { return lhPct(part, whole).toFixed(1) + "%"; }

const lhState = {
  transactions: LH_TRANSACTIONS.slice(),
  bills: LH_BILLS.map(function (b) { return Object.assign({}, b); }),
  goals: LH_GOALS.map(function (g) { return Object.assign({}, g); }),
  doneChecklist: {},
  txnQuery: "",
  txnCategory: "all"
};

function lhCategory(id) {
  return LH_CATEGORIES.find(function (c) { return c.id === id; }) || { name: "Income", colour: "#30638e" };
}
function lhSpentByCategory() {
  const spent = {};
  LH_CATEGORIES.forEach(function (c) { spent[c.id] = 0; });
  lhState.transactions.forEach(function (t) {
    if (t.kind === "out" && spent[t.category] !== undefined) spent[t.category] += lhCents(t.amount);
  });
  return spent;
}

// The month's headline figures, in cents. "spent" is everyday spending
// (out, savings transfer excluded); the savings transfer is shown apart
// so income = spent + saved + left always holds on the overview.
function lhTotals() {
  let income = 0, outAll = 0, saved = 0;
  lhState.transactions.forEach(function (t) {
    if (t.kind === "in") income += lhCents(t.amount);
    else { outAll += lhCents(t.amount); if (t.category === "savings") saved += lhCents(t.amount); }
  });
  const spent = outAll - saved;
  return {
    income: income, spent: spent, saved: saved, outAll: outAll,
    left: income - outAll,
    savingsRate: lhPct(income - spent, income)
  };
}

function lhBudgetRows() {
  const spent = lhSpentByCategory();
  return LH_CATEGORIES.map(function (c) {
    const budget = lhCents(c.budget), used = spent[c.id];
    return { category: c, budget: budget, spent: used, left: budget - used, pct: lhPct(used, budget) };
  });
}
function lhBudgetTotal() {
  return LH_CATEGORIES.reduce(function (sum, c) { return sum + lhCents(c.budget); }, 0);
}

// 50/30/20 read off the budget plan itself: kinds group the envelopes,
// percentages are shares of the month's income (the budgets sum to it).
function lhRuleCheck() {
  const groups = { need: 0, want: 0, save: 0 };
  LH_CATEGORIES.forEach(function (c) { groups[c.kind] += lhCents(c.budget); });
  const income = lhTotals().income;
  return [
    { label: "Needs", target: 50, cents: groups.need, pct: lhPct(groups.need, income) },
    { label: "Wants", target: 30, cents: groups.want, pct: lhPct(groups.want, income) },
    { label: "Savings", target: 20, cents: groups.save, pct: lhPct(groups.save, income) }
  ];
}

function lhBillTotals() {
  let paid = 0, upcoming = 0;
  lhState.bills.forEach(function (b) { if (b.paid) paid += lhCents(b.amount); else upcoming += lhCents(b.amount); });
  return { paid: paid, upcoming: upcoming, total: paid + upcoming };
}

// Payday split of what is left, in cents, by each goal's share; the
// rounding remainder lands on the first goal so the parts sum exactly.
function lhPaydaySplit() {
  const left = Math.max(0, lhTotals().left);
  let assigned = 0;
  return lhState.goals.map(function (g, i) {
    let cents;
    if (i === lhState.goals.length - 1) cents = left - assigned;
    else { cents = Math.round(left * g.share / 100); assigned += cents; }
    return { goal: g, cents: cents };
  });
}

function lhGoalFinish(goal) {
  const remaining = lhCents(goal.target) - lhCents(goal.saved);
  if (remaining <= 0) return "Funded";
  const months = Math.ceil(remaining / lhCents(goal.pace));
  const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const idx = 10 + months; // November 2026 is month index 10
  return names[idx % 12] + " " + (2026 + Math.floor(idx / 12)) + " at " + lhMoney(lhCents(goal.pace)) + "/mo";
}

// Six-month series with November taken from the live ledger.
function lhMonthSeries() {
  const t = lhTotals();
  return LH_HISTORY.map(function (h, i) {
    if (i === LH_HISTORY.length - 1) return { month: h.month, income: t.income / 100, spent: t.spent / 100 };
    return h;
  });
}

// Spending pace per started week of November (1–7, 8–14, 15–21, 22–30),
// everyday spending only — the savings transfer is not weekly spending.
// The four weeks sum to lhTotals().spent by construction: every everyday
// transaction has a November date and lands in exactly one bucket.
function lhWeeklyPace() {
  const weeks = [0, 0, 0, 0];
  lhState.transactions.forEach(function (t) {
    if (t.kind !== "out" || t.category === "savings") return;
    const day = Number(t.date.slice(8, 10));
    weeks[Math.min(3, Math.floor((day - 1) / 7))] += lhCents(t.amount);
  });
  return weeks;
}

function lhFilteredTransactions() {
  const q = lhState.txnQuery.trim().toLowerCase();
  return lhState.transactions.filter(function (t) {
    if (lhState.txnCategory !== "all" && t.category !== lhState.txnCategory) return false;
    if (q && t.label.toLowerCase().indexOf(q) === -1) return false;
    return true;
  });
}
function lhSubtotal(rows) {
  return rows.reduce(function (sum, t) { return sum + (t.kind === "in" ? lhCents(t.amount) : -lhCents(t.amount)); }, 0);
}
