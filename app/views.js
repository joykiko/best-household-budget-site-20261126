// LedgerHome views — the six pages. Each view is a function returning
// HTML built only from store.js figures; main.js wires the controls
// after the page lands. Nothing here stores a total of its own.

function lhTxnRow(t) {
  const cat = t.category === "income" ? "Income" : lhCategory(t.category).name;
  const amt = (t.kind === "in" ? "+" : "−") + lhMoney(lhCents(t.amount));
  return '<tr><td>' + t.date.slice(5) + '</td><td>' + t.label + '</td><td>' + cat +
    '</td><td class="num ' + (t.kind === "in" ? "in" : "") + '">' + amt + "</td></tr>";
}

function lhViewOverview() {
  const t = lhTotals(), spent = lhSpentByCategory(), rows = lhBudgetRows();
  const over = rows.filter(function (r) { return r.left < 0; });
  const attention = over.map(function (r) {
    return "<li><strong>" + r.category.name + " is over budget</strong> — spent " + lhMoney(r.spent) +
      " of " + lhMoney(r.budget) + " (" + lhMoney(-r.left) + " over). The December cap is being agreed on the Planner page.</li>";
  }).join("");
  const latest = lhState.transactions.slice(-5).reverse().map(lhTxnRow).join("");
  return "" +
  '<section class="kpis">' +
    '<div class="kpi"><span>Money in</span><strong>' + lhMoney(t.income) + "</strong><small>Two salaries + one freelance job</small></div>" +
    '<div class="kpi"><span>Everyday spending</span><strong>' + lhMoney(t.spent) + "</strong><small>Across 9 spending envelopes</small></div>" +
    '<div class="kpi"><span>Left to spend</span><strong>' + lhMoney(t.left) + "</strong><small>After " + lhMoney(t.saved) + " moved to savings</small></div>" +
    '<div class="kpi"><span>Savings rate</span><strong>' + t.savingsRate.toFixed(1) + "%</strong><small>Of income not spent day-to-day</small></div>" +
  "</section>" +
  '<section class="grid2"><div class="card"><h2>Spending by category</h2><div class="donut-wrap">' + lhDonutSVG(spent) +
    '<ul class="legend">' + lhDonutLegend(spent) + "</ul></div></div>" +
  '<div class="card"><h2>Needs attention</h2><ul class="attention">' + attention +
    "<li><strong>Rent is due Dec 1</strong> — " + lhMoney(175000) + ", the biggest of " +
    lhMoney(lhBillTotals().upcoming) + " in upcoming bills. Covered by the " + lhMoney(t.left) + " left.</li>" +
    "<li><strong>Savings transfer is short of plan</strong> — " + lhMoney(t.saved) + " moved of the " +
    lhMoney(lhCents(2000)) + " envelope. The payday split on the Goals page closes the gap.</li></ul>" +
  '<p><a href="#/budget">See the full budget plan</a> · <a href="#/bills">See bills</a></p></div></section>' +
  '<section class="card"><h2>Income vs spending — six months</h2>' + lhBarsSVG(lhMonthSeries()) +
    "<p class='note'>November's red bar is drawn from the live ledger, so it moves when a transaction is added.</p></section>" +
  '<section class="card"><h2>Latest transactions</h2><table class="txns"><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead><tbody>' +
    latest + '</tbody></table><p><a href="#/transactions">All transactions, search and add</a></p></section>';
}

function lhViewBudget() {
  const rows = lhBudgetRows();
  const body = rows.map(function (r) {
    const status = r.left < 0 ? '<span class="chip over">Over</span>' : (r.pct >= 85 ? '<span class="chip watch">Watch</span>' : '<span class="chip ok">On track</span>');
    return "<tr><td><span class='swatch' style='background:" + r.category.colour + "'></span>" + r.category.name + "</td>" +
      '<td class="num">' + lhMoney(r.budget) + '</td><td class="num">' + lhMoney(r.spent) + '</td><td class="num">' + lhMoney(r.left) +
      "</td><td class='barcell'>" + lhBarHTML(r.pct, r.left < 0 ? "fill-over" : "") + "</td><td>" + r.pct.toFixed(0) + "%</td><td>" + status + "</td></tr>";
  }).join("");
  const totB = lhBudgetTotal(), totS = lhTotals().outAll, totL = totB - totS;
  const rule = lhRuleCheck().map(function (g) {
    const verdict = g.label === "Wants" ? (g.pct <= g.target ? "under the cap — room to breathe" : "over the cap")
      : (g.pct <= g.target ? "at or under target" : "over target by " + (g.pct - g.target).toFixed(1) + " points");
    return '<div class="rule"><h3>' + g.label + " — " + g.pct.toFixed(1) + "%</h3>" + lhBarHTML(g.pct) +
      "<p>Plan " + lhMoney(g.cents) + " of income vs a " + g.target + "% target (" + lhMoney(Math.round(lhTotals().income * g.target / 100)) + "): " + verdict + ".</p></div>";
  }).join("");
  return '<section class="card"><h2>Budget plan — ' + LH_MONTH_LABEL + '</h2>' +
    '<p class="lede">Ten envelopes that add up to the month\u2019s income of ' + lhMoney(lhTotals().income) +
    '. Spent comes straight from the ledger; add a transaction and this page moves with it.</p>' +
    '<table class="plan"><thead><tr><th>Category</th><th class="num">Budget</th><th class="num">Spent</th><th class="num">Left</th><th>Progress</th><th>Used</th><th>Status</th></tr></thead><tbody>' +
    body + '<tr class="totals"><td>Total</td><td class="num">' + lhMoney(totB) + '</td><td class="num">' + lhMoney(totS) +
    '</td><td class="num">' + lhMoney(totL) + "</td><td></td><td>" + lhPctLabel(totS, totB) + "</td><td></td></tr></tbody></table></section>" +
    '<section class="card"><h2>The 50/30/20 check</h2><div class="grid3">' + rule + "</div>" +
    "<p class='note'>The Hartleys run needs-heavy while rent is what it is; the check is shown honestly rather than tuned to pass. Savings still beats its 20% target because the savings envelope is funded first, on payday.</p></section>";
}

function lhTxnListHTML() {
  const rows = lhFilteredTransactions();
  if (!rows.length) return '<p class="note">No transactions match. Clear the search or pick another category.</p>';
  return '<table class="txns"><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead><tbody>' +
    rows.slice().reverse().map(lhTxnRow).join("") + "</tbody></table>";
}

function lhViewTransactions() {
  const rows = lhFilteredTransactions();
  const options = LH_CATEGORIES.map(function (c) {
    return '<option value="' + c.id + '"' + (lhState.txnCategory === c.id ? " selected" : "") + ">" + c.name + "</option>";
  }).join("");
  return '<section class="card"><h2>Transactions — ' + LH_MONTH_LABEL + '</h2>' +
    '<div class="tools"><label>Search <input id="txn-q" type="search" value="' + lhState.txnQuery.replace(/"/g, "&quot;") + '" placeholder="try: fuel, pizza, biscuit"></label>' +
    '<label>Category <select id="txn-cat"><option value="all">All categories</option><option value="income">Income</option>' + options + "</select></label>" +
    '<p class="subtotal">Showing <strong id="txn-count">' + rows.length + '</strong> · net <strong id="txn-sub">' + lhMoney(lhSubtotal(rows)) + "</strong></p></div>" +
    '<div id="txn-list">' + lhTxnListHTML() + "</div></section>" +
    '<section class="card"><h2>Add a transaction</h2><form id="txn-form" class="addform">' +
    '<label>What <input id="f-label" required maxlength="60" placeholder="e.g. Farmers market"></label>' +
    '<label>Category <select id="f-cat">' + LH_CATEGORIES.map(function (c) { return '<option value="' + c.id + '">' + c.name + "</option>"; }).join("") + "</select></label>" +
    '<label>Amount $ <input id="f-amount" type="number" min="0.01" step="0.01" required placeholder="0.00"></label>' +
    '<button type="submit">Add transaction</button></form>' +
    "<p class='note'>Adding updates the totals on every page for this visit — the overview KPIs, the budget plan and the weekly pace all read the same ledger.</p></section>";
}

function lhViewBills() {
  const bt = lhBillTotals();
  const rows = lhState.bills.map(function (b) {
    return "<tr><td>" + b.name + "</td><td>" + b.due + '</td><td class="num">' + lhMoney(lhCents(b.amount)) + "</td><td>" +
      (b.paid ? '<span class="chip ok">Paid</span>' : '<span class="chip watch">Upcoming</span>') + "</td><td>" +
      (b.paid ? "" : '<button class="markpaid" data-bill="' + b.id + '">Mark paid</button>') + "</td></tr>";
  }).join("");
  return '<section class="kpis">' +
    '<div class="kpi"><span>Bills total</span><strong>' + lhMoney(bt.total) + "</strong><small>8 bills this cycle</small></div>" +
    '<div class="kpi"><span>Already paid</span><strong>' + lhMoney(bt.paid) + "</strong><small>3 bills settled in November</small></div>" +
    '<div class="kpi"><span>Still upcoming</span><strong>' + lhMoney(bt.upcoming) + "</strong><small>5 bills, Dec 1–18</small></div>" +
    '<div class="kpi"><span>Cover</span><strong>' + lhMoney(lhTotals().left) + "</strong><small>Left to spend; upcoming bills use " + lhPctLabel(bt.upcoming, lhTotals().left) + " of it</small></div></section>" +
    '<section class="card"><h2>Bills</h2><table class="plan"><thead><tr><th>Bill</th><th>Due</th><th class="num">Amount</th><th>Status</th><th></th></tr></thead><tbody>' +
    rows + "</tbody></table><p class='note'>Marking a bill paid moves its amount from upcoming to paid above — the split always adds back to the bills total.</p></section>";
}

function lhViewGoals() {
  const cards = lhState.goals.map(function (g) {
    const pct = lhPct(lhCents(g.saved), lhCents(g.target));
    return '<div class="card goal"><h3>' + g.name + '</h3><p>' + g.detail + "</p>" +
      '<p class="goal-amt">' + lhMoney(lhCents(g.saved)) + " of " + lhMoney(lhCents(g.target)) + " · " + pct.toFixed(1) + "%</p>" +
      lhBarHTML(pct) + '<p class="note">Finish: ' + lhGoalFinish(g) + ".</p>" +
      '<button class="add50" data-goal="' + g.id + '">Add $50</button></div>';
  }).join("");
  const split = lhPaydaySplit().map(function (s) {
    return "<tr><td>" + s.goal.name + "</td><td>" + s.goal.share + '%</td><td class="num">' + lhMoney(s.cents) + "</td></tr>";
  }).join("");
  return '<section class="grid3">' + cards + "</section>" +
    '<section class="card"><h2>Payday split of what is left</h2><p class="lede">The ' + lhMoney(lhTotals().left) +
    ' left this month is split by the goals\u2019 standing shares. The three parts add back to the leftover exactly.</p>' +
    '<table class="plan"><thead><tr><th>Goal</th><th>Share</th><th class="num">Gets</th></tr></thead><tbody>' + split + "</tbody></table></section>";
}

function lhViewPlanner() {
  const weeks = lhWeeklyPace();
  const names = ["Week 1 · Nov 1–7", "Week 2 · Nov 8–14", "Week 3 · Nov 15–21", "Week 4 · Nov 22–30"];
  const max = Math.max.apply(null, weeks);
  const paceRows = weeks.map(function (w, i) {
    return '<div class="pace"><span>' + names[i] + "</span>" + lhBarHTML(lhPct(w, max)) +
      "<strong>" + lhMoney(w) + "</strong></div>";
  }).join("");
  const done = LH_CHECKLIST.filter(function (c) { return lhState.doneChecklist[c.id]; }).length;
  const checks = LH_CHECKLIST.map(function (c) {
    return '<label class="check"><input type="checkbox" data-check="' + c.id + '"' + (lhState.doneChecklist[c.id] ? " checked" : "") + "> " + c.text + "</label>";
  }).join("");
  const bt = lhBillTotals();
  return '<section class="card"><h2>Weekly spending pace</h2>' + paceRows +
    '<p class="note">Everyday spending by started week, from the ledger dates. Four weeks total ' + lhMoney(lhTotals().spent) + ', the same figure as the overview.</p></section>' +
    '<section class="card"><h2>Month-end checklist</h2><p class="subtotal"><strong id="check-count">' + done + " of " + LH_CHECKLIST.length + "</strong> done</p>" + checks + "</section>" +
    '<section class="card"><h2>December, sketched</h2><ul class="attention">' +
    "<li><strong>Bills first:</strong> " + lhMoney(bt.upcoming) + " of December bills are already listed, rent on Dec 1 at the front.</li>" +
    "<li><strong>Dining cap:</strong> November ran " + lhMoney(-lhBudgetRows()[7].left) + " over its " + lhMoney(lhBudgetRows()[7].budget) + " envelope, so December's cap is agreed before the month starts, not after.</li>" +
    "<li><strong>Groceries:</strong> a pantry audit comes before the big December shop; November closed " + lhMoney(lhBudgetRows()[1].left) + " under budget here.</li>" +
    "<li><strong>Goals:</strong> the payday split moves on Dec 1, with the emergency fund first in line.</li></ul></section>";
}
