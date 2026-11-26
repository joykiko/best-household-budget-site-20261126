// LedgerHome data: one ledger for the Hartley household, November 2026.
// Every figure the site shows is calculated from these records by store.js,
// so the overview, the budget plan, the bills and the goals always agree.
// Amounts are whole US dollars; expenses are positive numbers in `amount`
// and are told apart from income by their category.

export const HOUSEHOLD = {
  name: "The Hartley Household",
  members: "Maya, Tom, June (9), Ellis (6) — and Biscuit the dog",
  monthLabel: "November 2026",
  dayOfMonth: 26,
  daysInMonth: 30,
};

export const INCOME_CATEGORY = "Income";

// kind is "need" or "want" and drives the 50/30/20 check on the Budget page.
export const CATEGORIES = [
  { name: "Housing",       kind: "need", budget: 1850, color: "#256d46" },
  { name: "Groceries",     kind: "need", budget: 780,  color: "#4c9a5f" },
  { name: "Utilities",     kind: "need", budget: 340,  color: "#7fb069" },
  { name: "Transport",     kind: "need", budget: 420,  color: "#e0a458" },
  { name: "Dining out",    kind: "want", budget: 260,  color: "#d1603d" },
  { name: "Health",        kind: "need", budget: 300,  color: "#5b8e7d" },
  { name: "Kids & school", kind: "need", budget: 380,  color: "#bc6c25" },
  { name: "Home & pets",   kind: "want", budget: 240,  color: "#8a7ca8" },
  { name: "Fun & streaming", kind: "want", budget: 180, color: "#c97b84" },
  { name: "Giving & gifts",  kind: "want", budget: 150, color: "#606c38" },
];

// date is the day of November 2026. `who` is the household member or payee.
export const TRANSACTIONS = [
  { date: 1,  name: "Maya Hartley — salary",        category: "Income",          amount: 3240 },
  { date: 15, name: "Tom Hartley — salary",         category: "Income",          amount: 2410 },
  { date: 8,  name: "Freelance invoice — logo work", category: "Income",         amount: 380 },
  { date: 20, name: "Interest & card cashback",     category: "Income",          amount: 46 },

  { date: 2,  name: "Rent — 14 Willow Lane",        category: "Housing",         amount: 1695 },
  { date: 9,  name: "Renter's insurance",           category: "Housing",         amount: 32 },

  { date: 3,  name: "Market Basket — weekly shop",  category: "Groceries",       amount: 186 },
  { date: 10, name: "Green Grocer — fruit & veg",   category: "Groceries",       amount: 142 },
  { date: 17, name: "Market Basket — weekly shop",  category: "Groceries",       amount: 168 },
  { date: 21, name: "Pantry staples & rice",        category: "Groceries",       amount: 96 },

  { date: 5,  name: "Internet — fibre plan",        category: "Utilities",       amount: 65 },
  { date: 6,  name: "Electric bill — October use",  category: "Utilities",       amount: 118 },
  { date: 12, name: "Water & sewer",                category: "Utilities",       amount: 54 },
  { date: 14, name: "Phone plan — two lines",       category: "Utilities",       amount: 88 },

  { date: 1,  name: "Transit passes — November",    category: "Transport",       amount: 76 },
  { date: 4,  name: "Fuel — the hatchback",         category: "Transport",       amount: 132 },
  { date: 11, name: "Auto insurance — monthly",     category: "Transport",       amount: 141 },
  { date: 18, name: "Fuel — the hatchback",         category: "Transport",       amount: 118 },

  { date: 7,  name: "Bistro dinner — anniversary",  category: "Dining out",      amount: 84 },
  { date: 13, name: "Pizza night — family Friday",  category: "Dining out",      amount: 46 },
  { date: 19, name: "Coffee & pastries",            category: "Dining out",      amount: 28 },

  { date: 3,  name: "Gym — Maya's membership",      category: "Health",          amount: 45 },
  { date: 8,  name: "Pharmacy — prescriptions",     category: "Health",          amount: 64 },
  { date: 16, name: "Dentist — Ellis check-up copay", category: "Health",        amount: 120 },

  { date: 4,  name: "School lunches — both kids",   category: "Kids & school",   amount: 92 },
  { date: 15, name: "Books & coding club — June",   category: "Kids & school",   amount: 58 },
  { date: 20, name: "School shoes — Ellis",         category: "Kids & school",   amount: 74 },

  { date: 9,  name: "Hardware — tap repair parts",  category: "Home & pets",     amount: 67 },
  { date: 17, name: "Biscuit — food & vet visit",   category: "Home & pets",     amount: 118 },

  { date: 2,  name: "Streaming — film & music",     category: "Fun & streaming", amount: 24 },
  { date: 12, name: "Board game — family shelf",    category: "Fun & streaming", amount: 30 },
  { date: 21, name: "Cinema — Saturday matinee",    category: "Fun & streaming", amount: 38 },

  { date: 6,  name: "Charity — food bank appeal",   category: "Giving & gifts",  amount: 40 },
  { date: 18, name: "Birthday gift — Grandma Rose", category: "Giving & gifts",  amount: 55 },
];

// Bills already paid this month and bills still to come, with due dates.
export const BILLS = [
  { name: "Rent — 14 Willow Lane",      due: "Nov 2",  amount: 1695, status: "paid",     note: "Standing order, leaves on the 2nd" },
  { name: "Internet — fibre plan",      due: "Nov 5",  amount: 65,   status: "paid",     note: "Direct debit" },
  { name: "Water & sewer",              due: "Nov 12", amount: 54,   status: "paid",     note: "Quarterly, this is the monthly share" },
  { name: "Phone plan — two lines",     due: "Nov 14", amount: 88,   status: "paid",     note: "Direct debit" },
  { name: "Electric bill — November use", due: "Nov 28", amount: 124, status: "upcoming", note: "Estimate from the meter reading on Nov 24" },
  { name: "Rent — 14 Willow Lane",      due: "Dec 1",  amount: 1695, status: "upcoming", note: "Keep the balance above this from Nov 30" },
  { name: "Internet — fibre plan",      due: "Dec 5",  amount: 65,   status: "upcoming", note: "Direct debit" },
  { name: "Auto insurance",             due: "Dec 11", amount: 141,  status: "upcoming", note: "Renewal quote arrived Nov 19 — $9 less than last year" },
];

// Savings goals. `monthly` is the standing transfer made on payday.
export const GOALS = [
  { name: "Emergency fund",        target: 15000, saved: 11400, monthly: 900, note: "Six months of essential spending ($2,500 a month). Started January 2025; this is the household's safety net before anything else is funded." },
  { name: "Lisbon family trip",    target: 3600,  saved: 1950,  monthly: 450, note: "Flights and a week in Lisbon, June 2027, for four. Saving monthly keeps it off the credit card." },
  { name: "Car replacement fund",  target: 8000,  saved: 2300,  monthly: 250, note: "The hatchback is 11 years old. A reliable used replacement, bought in cash, when this fund is full." },
];

// Where November's leftover money was sent on payday, in dollars.
export const TRANSFERS = [
  { name: "Emergency fund", amount: 900 },
  { name: "Lisbon family trip", amount: 450 },
  { name: "Car replacement fund", amount: 250 },
  { name: "Retirement top-up", amount: 150 },
];

// Six months of history for the trend chart: income, spent, kept.
export const TREND = [
  { month: "Jun", income: 5940, spent: 4610 },
  { month: "Jul", income: 5940, spent: 4885 },
  { month: "Aug", income: 6120, spent: 5240 },
  { month: "Sep", income: 6076, spent: 4372 },
  { month: "Oct", income: 6076, spent: 4208 },
  { month: "Nov", income: 6076, spent: 4094 },
];

// Spending by week of November, calculated from the ledger above.
export const WEEKS = [
  { label: "Week 1 · Nov 1–7",   spent: 2557, note: "Rent week — always the heavy one" },
  { label: "Week 2 · Nov 8–14",  spent: 664,  note: "Insurance and the big grocer run" },
  { label: "Week 3 · Nov 15–21", spent: 873,  note: "Dentist, vet and the pantry restock" },
  { label: "Week 4 · Nov 22–30", spent: 0,    note: "Still to come: electric bill and month-end transfers" },
];

export const CHECKLIST = [
  { text: "Read the electric meter and check the Nov 28 estimate ($124) against real use", done: true },
  { text: "Move the $232 unallocated buffer to the emergency fund before Nov 30", done: false },
  { text: "Confirm December's rent ($1,695) is covered by the Nov 30 balance", done: false },
  { text: "Compare the auto-insurance renewal ($141) with two other quotes before Dec 11", done: false },
  { text: "Set December grocery budget: $780 held, even with holiday baking", done: false },
  { text: "Book Lisbon flights when the trip fund passes $2,400 — expected December", done: false },
];
