// LedgerHome boot and router. Hash routes keep every page reachable by
// a link with no server and no network: #/overview, #/budget,
// #/transactions, #/bills, #/goals, #/planner.

const LH_ROUTES = {
  "/overview": { title: "Overview", view: lhViewOverview },
  "/budget": { title: "Budget plan", view: lhViewBudget },
  "/transactions": { title: "Transactions", view: lhViewTransactions },
  "/bills": { title: "Bills", view: lhViewBills },
  "/goals": { title: "Goals", view: lhViewGoals },
  "/planner": { title: "Planner", view: lhViewPlanner }
};

function lhRoute() {
  const path = location.hash.replace(/^#/, "") || "/overview";
  return LH_ROUTES[path] ? path : "/overview";
}

function lhRender() {
  const path = lhRoute();
  document.querySelectorAll(".navlink").forEach(function (a) {
    a.classList.toggle("active", a.getAttribute("href") === "#" + path);
  });
  const main = document.getElementById("page");
  main.innerHTML = LH_ROUTES[path].view();
  document.title = "LedgerHome — " + LH_ROUTES[path].title;
  lhBind(path);
}

function lhBind(path) {
  if (path === "/transactions") lhBindTransactions();
  if (path === "/bills") lhBindBills();
  if (path === "/goals") lhBindGoals();
  if (path === "/planner") lhBindPlanner();
}

function lhRefreshTxnList() {
  const rows = lhFilteredTransactions();
  document.getElementById("txn-list").innerHTML = lhTxnListHTML();
  document.getElementById("txn-count").textContent = String(rows.length);
  document.getElementById("txn-sub").textContent = lhMoney(lhSubtotal(rows));
}

function lhBindTransactions() {
  const q = document.getElementById("txn-q");
  const cat = document.getElementById("txn-cat");
  q.addEventListener("input", function () { lhState.txnQuery = q.value; lhRefreshTxnList(); });
  cat.addEventListener("change", function () { lhState.txnCategory = cat.value; lhRefreshTxnList(); });
  document.getElementById("txn-form").addEventListener("submit", function (ev) {
    ev.preventDefault();
    const amount = Number(document.getElementById("f-amount").value);
    const label = document.getElementById("f-label").value.trim();
    if (!label || !(amount > 0)) return;
    lhState.transactions.push({
      date: "2026-11-26", label: label,
      category: document.getElementById("f-cat").value,
      kind: "out", amount: Math.round(amount * 100) / 100
    });
    lhRender();
  });
}

function lhBindBills() {
  document.querySelectorAll(".markpaid").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const bill = lhState.bills.find(function (b) { return b.id === btn.getAttribute("data-bill"); });
      if (bill) { bill.paid = true; lhRender(); }
    });
  });
}

function lhBindGoals() {
  document.querySelectorAll(".add50").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const goal = lhState.goals.find(function (g) { return g.id === btn.getAttribute("data-goal"); });
      if (goal) { goal.saved = Math.round((goal.saved + 50) * 100) / 100; lhRender(); }
    });
  });
}

function lhBindPlanner() {
  document.querySelectorAll("[data-check]").forEach(function (box) {
    box.addEventListener("change", function () {
      lhState.doneChecklist[box.getAttribute("data-check")] = box.checked;
      const done = LH_CHECKLIST.filter(function (c) { return lhState.doneChecklist[c.id]; }).length;
      document.getElementById("check-count").textContent = done + " of " + LH_CHECKLIST.length;
    });
  });
}

window.addEventListener("hashchange", lhRender);
lhRender();
