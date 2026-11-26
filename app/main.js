// LedgerHome entry point: a small hash router. Each route renders one
// view from views.js into <main id="app">, the nav link for the current
// page is marked, and one delegated click/submit handler wires up every
// control the views render (filters, the add-transaction form, bill
// buttons, goal top-ups and the planner checklist).

import { state } from "./store.js";
import { viewBills, viewBudget, viewGoals, viewOverview, viewPlanner, viewTransactions } from "./views.js";

const ROUTES = {
  "/": { view: viewOverview, nav: "overview" },
  "/budget": { view: viewBudget, nav: "budget" },
  "/transactions": { view: viewTransactions, nav: "transactions" },
  "/bills": { view: viewBills, nav: "bills" },
  "/goals": { view: viewGoals, nav: "goals" },
  "/planner": { view: viewPlanner, nav: "planner" },
};

function currentPath() {
  const hash = window.location.hash.replace(/^#/, "");
  return ROUTES[hash] ? hash : "/";
}

export function render() {
  const route = ROUTES[currentPath()];
  document.getElementById("app").innerHTML = route.view();
  document.querySelectorAll("[data-nav]").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("data-nav") === route.nav);
  });
  window.scrollTo(0, 0);
}

function onSubmit(event) {
  if (event.target.id === "add-form") {
    event.preventDefault();
    const amount = Number(document.getElementById("add-amount").value);
    const name = document.getElementById("add-name").value.trim();
    const date = Math.min(30, Math.max(1, Number(document.getElementById("add-date").value) || 26));
    if (!name || !(amount > 0)) return;
    state.transactions.push({
      date,
      name,
      category: document.getElementById("add-category").value,
      amount: Math.round(amount),
    });
    state.filterText = "";
    state.filterCategory = "All categories";
    render();
  }
}

function onInput(event) {
  if (event.target.id === "filter-text") {
    state.filterText = event.target.value;
    const keepFocus = document.activeElement;
    render();
    const field = document.getElementById("filter-text");
    if (field && keepFocus && keepFocus.id === "filter-text") {
      field.focus();
      field.setSelectionRange(field.value.length, field.value.length);
    }
  }
  if (event.target.id === "filter-category") {
    state.filterCategory = event.target.value;
    render();
  }
}

function onClick(event) {
  const pay = event.target.getAttribute && event.target.getAttribute("data-pay");
  if (pay !== null && pay !== undefined) {
    state.bills[Number(pay)].status = "paid";
    render();
    return;
  }
  const goal = event.target.getAttribute && event.target.getAttribute("data-goal");
  if (goal !== null && goal !== undefined) {
    state.goals[Number(goal)].saved += 50;
    render();
  }
}

function onChange(event) {
  const box = event.target.getAttribute && event.target.getAttribute("data-check");
  if (box !== null && box !== undefined) {
    state.checklist[Number(box)].done = event.target.checked;
    render();
  }
}

window.addEventListener("hashchange", render);
document.addEventListener("submit", onSubmit);
document.addEventListener("input", onInput);
document.addEventListener("click", onClick);
document.addEventListener("change", onChange);
render();
