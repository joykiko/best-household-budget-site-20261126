// LedgerHome data — the Hartley household, November 2026.
// One ledger dataset lives here and nowhere else: every page reads these
// rows through store.js, so a figure on one page cannot disagree with
// the same figure on another. Amounts are dollars; expense amounts are
// positive and carry kind "out", income carries kind "in".
// Category "spent" is never stored — store.js derives it from the ledger.

const LH_MONTH_LABEL = "November 2026";
const LH_HOUSEHOLD = "Maya, Tom, June (9), Ellis (6) and Biscuit the dog";

// kind: "need" | "want" | "save" drives the 50/30/20 check on the plan page.
// The ten budgets add up to the month's income of $7,040 on purpose:
// what is left in the envelopes is exactly what is left of the pay.
const LH_CATEGORIES = [
  { id: "housing",   name: "Housing",        budget: 1950, kind: "need", colour: "#2f6f4e" },
  { id: "groceries", name: "Groceries",      budget: 850,  kind: "need", colour: "#7fb069" },
  { id: "transport", name: "Transport",      budget: 480,  kind: "need", colour: "#4d908e" },
  { id: "utilities", name: "Utilities",      budget: 420,  kind: "need", colour: "#577590" },
  { id: "kids",      name: "Kids & School",  budget: 360,  kind: "need", colour: "#f2a65a" },
  { id: "health",    name: "Health",         budget: 300,  kind: "need", colour: "#c1666b" },
  { id: "homepets",  name: "Home & Pets",    budget: 240,  kind: "need", colour: "#8d6e63" },
  { id: "dining",    name: "Dining Out",     budget: 240,  kind: "want", colour: "#d1495b" },
  { id: "fun",       name: "Fun & Streaming", budget: 200, kind: "want", colour: "#7d5ba6" },
  { id: "savings",   name: "Savings Transfer", budget: 2000, kind: "save", colour: "#30638e" }
];

// 35 ledger entries: 3 income, 32 out. Per-category out sums:
// housing 1825.00, groceries 684.40, transport 361.20, utilities 342.75,
// kids 278.50, health 194.00, homepets 152.35, dining 246.80, fun 128.99,
// savings 700.00 — everyday spending (out, savings excluded) $4,213.99.
const LH_TRANSACTIONS = [
  { date: "2026-11-01", label: "Maya — salary, community clinic", category: "income", kind: "in", amount: 3850.00 },
  { date: "2026-11-01", label: "Tom — salary, depot logistics", category: "income", kind: "in", amount: 2950.00 },
  { date: "2026-11-14", label: "Maya — freelance chart review", category: "income", kind: "in", amount: 240.00 },
  { date: "2026-11-01", label: "Rent — 14 Willow Lane", category: "housing", kind: "out", amount: 1750.00 },
  { date: "2026-11-08", label: "Renters insurance, annual share", category: "housing", kind: "out", amount: 75.00 },
  { date: "2026-11-02", label: "Market Basket — big weekly shop", category: "groceries", kind: "out", amount: 148.60 },
  { date: "2026-11-09", label: "Green Grocer — fruit and veg box", category: "groceries", kind: "out", amount: 132.40 },
  { date: "2026-11-16", label: "Market Basket — weekly shop", category: "groceries", kind: "out", amount: 156.90 },
  { date: "2026-11-21", label: "Pantry staples and baking", category: "groceries", kind: "out", amount: 118.50 },
  { date: "2026-11-25", label: "Market Basket — top-up shop", category: "groceries", kind: "out", amount: 128.00 },
  { date: "2026-11-03", label: "Transit passes — Maya and Tom", category: "transport", kind: "out", amount: 110.00 },
  { date: "2026-11-10", label: "Fuel — two fill-ups", category: "transport", kind: "out", amount: 110.20 },
  { date: "2026-11-17", label: "Car service and brake pads", category: "transport", kind: "out", amount: 96.00 },
  { date: "2026-11-24", label: "Parking and bridge tolls", category: "transport", kind: "out", amount: 45.00 },
  { date: "2026-11-05", label: "Internet — fibre plan", category: "utilities", kind: "out", amount: 79.00 },
  { date: "2026-11-12", label: "Electric bill — October use", category: "utilities", kind: "out", amount: 128.40 },
  { date: "2026-11-13", label: "Water and sewer", category: "utilities", kind: "out", amount: 54.35 },
  { date: "2026-11-19", label: "Mobile phones — two lines", category: "utilities", kind: "out", amount: 81.00 },
  { date: "2026-11-18", label: "School meals and June's field trip", category: "kids", kind: "out", amount: 164.00 },
  { date: "2026-11-20", label: "Books and art supplies", category: "kids", kind: "out", amount: 62.50 },
  { date: "2026-11-22", label: "Ellis — new school shoes", category: "kids", kind: "out", amount: 52.00 },
  { date: "2026-11-06", label: "Dentist — Tom, check-up and filling", category: "health", kind: "out", amount: 85.00 },
  { date: "2026-11-15", label: "Pharmacy and vitamins", category: "health", kind: "out", amount: 69.00 },
  { date: "2026-11-23", label: "Clinic — June's ear check", category: "health", kind: "out", amount: 40.00 },
  { date: "2026-11-11", label: "Biscuit — vet check and jabs", category: "homepets", kind: "out", amount: 68.00 },
  { date: "2026-11-16", label: "Biscuit — dog food, big bag", category: "homepets", kind: "out", amount: 54.35 },
  { date: "2026-11-24", label: "Cleaning kit and light bulbs", category: "homepets", kind: "out", amount: 30.00 },
  { date: "2026-11-07", label: "Pizza night — family", category: "dining", kind: "out", amount: 58.80 },
  { date: "2026-11-14", label: "Sushi lunch — Maya and Tom", category: "dining", kind: "out", amount: 74.00 },
  { date: "2026-11-21", label: "Taco truck — family dinner", category: "dining", kind: "out", amount: 78.00 },
  { date: "2026-11-26", label: "Coffee and bakery treats", category: "dining", kind: "out", amount: 36.00 },
  { date: "2026-11-07", label: "Cinema — family matinee", category: "fun", kind: "out", amount: 44.00 },
  { date: "2026-11-09", label: "Streaming bundle — films and music", category: "fun", kind: "out", amount: 26.99 },
  { date: "2026-11-22", label: "Board game and museum tickets", category: "fun", kind: "out", amount: 58.00 },
  { date: "2026-11-15", label: "Transfer to savings account", category: "savings", kind: "out", amount: 700.00 }
];

// Bills are the month's obligations as a checklist: three already paid in
// November, five still to come. Paid $275.40 + upcoming $2,026.19 = $2,301.59.
const LH_BILLS = [
  { id: "b-rent",    name: "Rent — 14 Willow Lane", due: "Dec 1",  amount: 1750.00, paid: false },
  { id: "b-electric", name: "Electric bill",        due: "Nov 12", amount: 128.40,  paid: true },
  { id: "b-internet", name: "Internet — fibre",     due: "Nov 5",  amount: 79.00,   paid: true },
  { id: "b-meals",   name: "School meals top-up",    due: "Nov 18", amount: 68.00,   paid: true },
  { id: "b-water",   name: "Water and sewer",       due: "Dec 9",  amount: 56.20,   paid: false },
  { id: "b-mobile",  name: "Mobile phones",         due: "Dec 12", amount: 81.00,   paid: false },
  { id: "b-stream",  name: "Streaming bundle",      due: "Dec 15", amount: 26.99,   paid: false },
  { id: "b-carins",  name: "Car insurance",         due: "Dec 18", amount: 112.00,  paid: false }
];

// pace is the household's usual monthly top-up for each goal; the finish
// month is computed from it in store.js, never written here.
const LH_GOALS = [
  { id: "g-emergency", name: "Emergency fund", detail: "Six months of essentials, kept in a separate account.", target: 10000, saved: 6400, pace: 450, share: 50 },
  { id: "g-holiday",   name: "Family holiday — coast trip, April", detail: "Cottage week plus train fares for four.", target: 2400, saved: 1350, pace: 250, share: 30 },
  { id: "g-laptop",    name: "New laptop for Maya", detail: "The current one loses its battery by lunch.", target: 1200, saved: 780, pace: 120, share: 20 }
];

// The five months before November are closed books; November's own bar in
// the chart comes from the ledger (store.js swaps it in), so it can never
// drift from the transactions page.
const LH_HISTORY = [
  { month: "Jun", income: 6820, spent: 3980 },
  { month: "Jul", income: 6950, spent: 4310 },
  { month: "Aug", income: 7040, spent: 4485 },
  { month: "Sep", income: 6910, spent: 4120 },
  { month: "Oct", income: 7180, spent: 4355 },
  { month: "Nov", income: 0, spent: 0 }
];

const LH_CHECKLIST = [
  { id: "c-bills", text: "Check every December bill is listed and covered" },
  { id: "c-dining", text: "Agree a December dining cap after this month's overrun" },
  { id: "c-savings", text: "Move the payday split into the three goal pots" },
  { id: "c-pantry", text: "Pantry and freezer audit before the December shop" },
  { id: "c-review", text: "Ten-minute money review — Maya and Tom, Sunday tea" }
];
