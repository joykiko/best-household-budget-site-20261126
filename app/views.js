// LedgerHome views: one function per page of the budget book. Each view
// reads the store, so a change made on any page (a new transaction, a
// bill marked paid, a goal topped up) shows on every other page at once.

import { TREND, TRANSFERS, WEEKS } from "./data.js";
import {
  billsTotal, categoryRows, filteredTransactions, formatMoney, goalEta, goalPct,
  moneyLeft, needsWantsSavings, recentTransactions, savingsRate, state,
  totalBudget, totalIncome, totalSpent, totalTransferred, unallocatedBuffer,
} from "./store.js";
import { donutChart, progressBar, trendChart } from "./charts.js";

function kpiCard(label, value, note) {
  return '<section class="kpi"><h3>' + label + "</h3><p class=\"kpi-value\">" + value + "</p><p>" + note + "</p></section>";
}

function legendList(rows) {
  return rows
    .filter((r) => r.spent > 0)
    .map((r) => '<li><span class="swatch" style="background:' + r.color + '"></span>' + r.name + "<strong>" + formatMoney(r.spent) + "</strong></li>")
    .join("");
}

function transactionRows(list) {
  return list
    .map((t) => {
      const income = t.category === "Income";
      return "<tr><td>Nov " + t.date + "</td><td>" + t.name + '</td><td><span class="tag">' + t.category +
        '</span></td><td class="num ' + (income ? "in" : "out") + '">' + (income ? "+" : "-") + formatMoney(t.amount) + "</td></tr>";
    })
    .join("");
}

export function viewOverview() {
  const rows = categoryRows();
  const over = rows.filter((r) => r.left < 0);
  const attention = over
    .map((r) => "<li><strong>" + r.name + " is " + formatMoney(-r.left) + " over budget</strong> — fuel and the insurance month landed together. December's answer: hold the grocery and dining lines, do not borrow from savings.</li>")
    .join("");
  const goals = state.goals
    .map((g) => '<li><div class="row-between"><span>' + g.name + '</span><strong>' + formatMoney(g.saved) + " of " + formatMoney(g.target) + '</strong></div>' + progressBar(goalPct(g), "#256d46", g.name) + "</li>")
    .join("");
  return (
    '<section class="hero"><h1>November, with four days to go: the Hartleys are ' + formatMoney(moneyLeft()) + ' ahead.</h1>' +
    "<p>Income of " + formatMoney(totalIncome()) + " came in, " + formatMoney(totalSpent()) + " went out across " + state.transactions.length +
    " ledger entries, and " + formatMoney(totalTransferred()) + " of the difference is already sitting in savings. One category is over budget and one bill lands on Saturday — both are named below, with the plan for each.</p></section>" +
    '<div class="kpis">' +
    kpiCard("Income in", formatMoney(totalIncome()), "Two salaries, one freelance invoice, $46 interest & cashback") +
    kpiCard("Spent so far", formatMoney(totalSpent()), "Of a " + formatMoney(totalBudget()) + " monthly plan across 10 categories") +
    kpiCard("Left over", formatMoney(moneyLeft()), formatMoney(totalTransferred()) + " moved to savings · " + formatMoney(unallocatedBuffer()) + " buffer unallocated") +
    kpiCard("Savings rate", savingsRate() + "%", "Best of the last six months — October was 30.7%") +
    "</div>" +
    '<div class="grid-two"><section class="panel"><h2>Where the money went</h2><div class="donut-wrap">' + donutChart(rows, totalSpent()) +
    '<ul class="legend">' + legendList(rows) + "</ul></div></section>" +
    '<section class="panel"><h2>Needs attention</h2><ul class="attention">' + attention +
    '<li><strong>Electric bill due Sat Nov 28 — $124 estimated.</strong> The meter was read on Nov 24, so the real bill should land within $10 of the estimate.</li>' +
    '<li><strong>' + formatMoney(unallocatedBuffer()) + ' buffer is still unallocated.</strong> The month-end checklist moves it to the emergency fund before Nov 30.</li></ul>' +
    '<h2 class="subhead">Savings goals</h2><ul class="goal-mini">' + goals + "</ul>" +
    '<p><a class="textlink" href="#/goals">Open the goals page →</a></p></section></div>' +
    '<section class="panel"><h2>Six months of keeping more</h2>' + trendChart(TREND) +
    '<p class="legend-line"><span class="swatch" style="background:#256d46"></span> Income <span class="swatch" style="background:#d1603d"></span> Spent — the label over each month is what was kept. August dipped for a car repair and a holiday; the plan since September holds spending under $4,400.</p></section>' +
    '<section class="panel"><h2>Latest transactions</h2><table class="ledger"><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead><tbody>' +
    transactionRows(recentTransactions(8)) + '</tbody></table><p><a class="textlink" href="#/transactions">See all ' + state.transactions.length + " transactions →</a></p></section>"
  );
}

export function viewBudget() {
  const rows = categoryRows();
  const split = needsWantsSavings();
  const body = rows
    .map((r) => {
      const status = r.left < 0 ? '<span class="chip over">Over by ' + formatMoney(-r.left) + "</span>"
        : r.pct >= 85 ? '<span class="chip tight">Nearly used</span>' : '<span class="chip ok">On track</span>';
      return "<tr><td><span class=\"swatch\" style=\"background:" + r.color + '"></span>' + r.name + "</td><td class=\"num\">" + formatMoney(r.budget) +
        '</td><td class="num">' + formatMoney(r.spent) + '</td><td class="num">' + formatMoney(r.left) + '</td><td class="bar-cell">' +
        progressBar(r.pct, r.left < 0 ? "#b3392b" : r.color, r.name) + "</td><td>" + r.pct + "%</td><td>" + status + "</td></tr>";
    })
    .join("");
  return (
    "<section class=\"hero\"><h1>The November plan: " + formatMoney(totalBudget()) + " of spending, decided before the month began.</h1>" +
    "<p>Every category got a limit on October 31, from October's actuals. The table is live: add a transaction and the spent, left and status columns move. One line is honestly over — transport, by $47 — and the plan says so instead of hiding it.</p></section>" +
    '<section class="panel"><table class="ledger plan"><thead><tr><th>Category</th><th class="num">Budget</th><th class="num">Spent</th><th class="num">Left</th><th>Used</th><th>%</th><th>Status</th></tr></thead><tbody>' +
    body + '<tr class="total-row"><td>Total plan</td><td class="num">' + formatMoney(totalBudget()) + '</td><td class="num">' + formatMoney(totalSpent()) +
    '</td><td class="num">' + formatMoney(totalBudget() - totalSpent()) + "</td><td></td><td>" + Math.round((totalSpent() / totalBudget()) * 100) + "%</td><td></td></tr></tbody></table></section>" +
    '<section class="panel"><h2>The 50/30/20 check</h2><p>A common yardstick: about 50% of take-home pay on needs, 30% on wants, 20% kept. The Hartleys run needs-heavy — rent alone is 28% of income — and answer by holding wants under 10% and keeping the rest.</p>' +
    '<div class="split-row"><span>Needs — ' + formatMoney(split.needs) + "</span>" + progressBar(split.needsPct, "#256d46", "Needs") + "<strong>" + split.needsPct + "% · target 50%</strong></div>" +
    '<div class="split-row"><span>Wants — ' + formatMoney(split.wants) + "</span>" + progressBar(split.wantsPct, "#d1603d", "Wants") + "<strong>" + split.wantsPct + "% · target 30%</strong></div>" +
    '<div class="split-row"><span>Kept — ' + formatMoney(split.kept) + "</span>" + progressBar(split.keptPct, "#bc6c25", "Kept") + "<strong>" + split.keptPct + "% · target 20%</strong></div></section>"
  );
}

export function viewTransactions() {
  const list = filteredTransactions();
  const spentShown = list.filter((t) => t.category !== "Income").reduce((s, t) => s + t.amount, 0);
  const options = ["All categories", "Income", ...categoryRows().map((r) => r.name)]
    .map((c) => '<option value="' + c + '"' + (state.filterCategory === c ? " selected" : "") + ">" + c + "</option>")
    .join("");
  return (
    "<section class=\"hero\"><h1>Every dollar, in one ledger.</h1><p>" + state.transactions.length +
    " entries for November — " + state.transactions.filter((t) => t.category === "Income").length + " in, " +
    state.transactions.filter((t) => t.category !== "Income").length + " out. Search it, filter it, or add tonight's spending: the form really adds it, and the budget plan and overview update with it.</p></section>" +
    '<section class="panel"><form id="filter-form" class="filters"><label>Search <input id="filter-text" type="text" placeholder="Try “fuel” or “groceries”" value="' + state.filterText + '"></label>' +
    '<label>Category <select id="filter-category">' + options + '</select></label><p class="filter-count">Showing ' + list.length + " entries · " + formatMoney(spentShown) + " of spending</p></form>" +
    '<table class="ledger"><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead><tbody>' +
    (list.length ? transactionRows(list) : '<tr><td colspan="4">No entries match — try a different search or category.</td></tr>') + "</tbody></table></section>" +
    '<section class="panel"><h2>Add a transaction</h2><form id="add-form" class="add-form">' +
    '<label>Day in November <input id="add-date" type="number" min="1" max="30" value="26" required></label>' +
    '<label>What was it? <input id="add-name" type="text" placeholder="e.g. Market Basket — top-up shop" required></label>' +
    '<label>Category <select id="add-category">' + categoryRows().map((r) => '<option value="' + r.name + '">' + r.name + "</option>").join("") + "</select></label>" +
    '<label>Amount ($) <input id="add-amount" type="number" min="1" step="1" placeholder="42" required></label>' +
    '<button type="submit">Add to the ledger</button></form>' +
    '<p class="hint">Added entries live in this page\'s memory: they update every total on the site until the page is reloaded.</p></section>'
  );
}

export function viewBills() {
  const row = (b, i) =>
    '<li class="bill"><div><strong>' + b.name + '</strong><span class="bill-note">' + b.note + '</span></div>' +
    '<div class="bill-side"><span class="bill-due">Due ' + b.due + '</span><strong>' + formatMoney(b.amount) + "</strong>" +
    (b.status === "paid" ? '<span class="chip ok">Paid</span>' : '<button type="button" data-pay="' + i + '">Mark paid</button>') + "</div></li>";
  const paid = state.bills.map((b, i) => ({ b, i })).filter((x) => x.b.status === "paid");
  const upcoming = state.bills.map((b, i) => ({ b, i })).filter((x) => x.b.status === "upcoming");
  return (
    "<section class=\"hero\"><h1>Bills: " + formatMoney(billsTotal("paid")) + " paid, " + formatMoney(billsTotal("upcoming")) + " still to land.</h1>" +
    "<p>Eight regular bills run this household. Four are settled; the electric bill lands Saturday Nov 28 and December's rent follows on the 1st. Marking a bill paid here moves it between the lists and updates both totals.</p></section>" +
    '<div class="grid-two"><section class="panel"><h2>Still to come</h2><ul class="bills">' + upcoming.map((x) => row(x.b, x.i)).join("") + "</ul></section>" +
    '<section class="panel"><h2>Settled this month</h2><ul class="bills">' + paid.map((x) => row(x.b, x.i)).join("") + "</ul>" +
    '<p class="hint">Rule the household follows: the account balance never drops below the next rent payment after the 25th of the month.</p></section></div>'
  );
}

export function viewGoals() {
  const cards = state.goals
    .map((g, i) =>
      '<section class="panel goal"><h2>' + g.name + '</h2><p class="goal-figure">' + formatMoney(g.saved) + " <span>of " + formatMoney(g.target) + "</span></p>" +
      progressBar(goalPct(g), "#256d46", g.name) +
      '<p class="goal-meta">' + goalPct(g) + "% there · " + formatMoney(g.monthly) + " a month · fully funded in " + goalEta(g) + "</p>" +
      "<p>" + g.note + "</p>" +
      '<button type="button" data-goal="' + i + '">Add $50 from the buffer</button></section>')
    .join("");
  const transfers = TRANSFERS.map((t) => "<li><span>" + t.name + "</span><strong>" + formatMoney(t.amount) + "</strong></li>").join("");
  return (
    "<section class=\"hero\"><h1>Three goals, funded before anything fun gets a raise.</h1>" +
    "<p>On payday, November's leftover " + formatMoney(moneyLeft()) + " was split by standing order: " + formatMoney(totalTransferred()) +
    " into the goals below and a retirement top-up, leaving a " + formatMoney(unallocatedBuffer()) + " buffer the planner moves at month-end. The Add $50 buttons really move money: watch a goal's bar, percentage and finish date change.</p></section>" +
    '<div class="grid-three">' + cards + "</div>" +
    '<section class="panel"><h2>Where November\'s leftover went</h2><ul class="transfers">' + transfers +
    '<li class="total-row"><span>Left as buffer</span><strong>' + formatMoney(unallocatedBuffer()) + "</strong></li></ul></section>"
  );
}

export function viewPlanner() {
  const weeks = WEEKS.map((w) =>
    '<li><div class="row-between"><span>' + w.label + "</span><strong>" + (w.spent > 0 ? formatMoney(w.spent) : "—") + '</strong></div><p class="bill-note">' + w.note + "</p></li>").join("");
  const done = state.checklist.filter((c) => c.done).length;
  const items = state.checklist
    .map((c, i) => '<li><label><input type="checkbox" data-check="' + i + '"' + (c.done ? " checked" : "") + "> " + c.text + "</label></li>")
    .join("");
  return (
    "<section class=\"hero\"><h1>The last four days of November, planned.</h1>" +
    "<p>Spending came in three waves — rent week, a steady middle, and a week of one-off repairs and visits. What remains is a short list of deliberate moves, not a scramble. Tick them off: the counter is real.</p></section>" +
    '<div class="grid-two"><section class="panel"><h2>Spending pace by week</h2><ul class="weeks">' + weeks + "</ul>" +
    '<p class="hint">Four-day plan for week 4: electric bill $124, one grocery top-up of about $90, and nothing else that is not already listed.</p></section>' +
    '<section class="panel"><h2>Month-end checklist — <span id="check-count">' + done + " of " + state.checklist.length + ' done</span></h2><ul class="checklist">' + items + "</ul>" +
    '<h2 class="subhead">December, already sketched</h2><p>Grocery budget held at $780 despite holiday baking; gift budget capped at $300 inside Giving &amp; gifts; the Lisbon fund passes $2,400 in December, which is the household\'s trigger to book flights while they are still cheap.</p></section></div>'
  );
}
