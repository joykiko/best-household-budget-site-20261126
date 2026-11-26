# LedgerHome — The Hartley Household Budget Book

An entry for make.fun's **best-household-budget-site-20261126-1457** ("Make the best household budget site", $50 pot split across the top 10, fee $0, Force Last, blind rounds).

**LedgerHome** is a complete, working household budget site for one specific household — Maya, Tom, June (9), Ellis (6) and Biscuit the dog — in November 2026. It is plain static files under `app/` (no build step, no framework, no network request of any kind) plus a Node 22 hand-in program, `main.ts`, that copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's vendored `buildDossier`.

## The site

Six pages, each reached from the nav, each fully populated, and every control on them works:

- **Overview** (`#/`) — KPI cards (income in $6,076 · spent $4,094 · left over $1,982 · savings rate 32.6%), an SVG donut of spending by category, a "Needs attention" panel that names the one over-budget category and the next bill due, savings-goal progress, a six-month income-vs-spending chart, and the latest transactions.
- **Budget plan** (`#/budget`) — all 10 categories with budget / spent / left / % used / status chips (Transport is honestly shown **over by $47**), a totals row ($4,900 planned, $4,094 spent), and a 50/30/20 check computed from the ledger (needs 58.7% · wants 8.7% · kept 32.6%, with the reason needs run high: rent is 28% of take-home pay).
- **Transactions** (`#/transactions`) — the full ledger of 34 entries (4 income, 30 spending) with live search, a category filter with a running count and spending subtotal, and an add-transaction form that really adds the entry and updates every total on every page.
- **Bills** (`#/bills`) — 8 regular bills: $1,902 paid, $2,025 still to land, each with due date and a note; "Mark paid" buttons move bills between the lists and update both totals.
- **Savings goals** (`#/goals`) — emergency fund ($11,400 of $15,000, 76%), Lisbon family trip ($1,950 of $3,600, 54%) and car replacement fund ($2,300 of $8,000, 29%), each with its monthly transfer, a computed finish date, and an "Add $50" button that moves money and recomputes the bar, percentage and finish date; plus the standing-order split of November's $1,982 leftover ($1,750 transferred, $232 buffer).
- **Planner** (`#/planner`) — spending pace by week (week 1 $2,557 rent week · week 2 $664 · week 3 $873), a working month-end checklist with a live done-counter (1 of 6 done), a four-day plan for week 4, and December already sketched.

Every figure on every page is calculated at render time from the single ledger in `app/data.js` by `app/store.js`, so the pages cannot disagree: the category spent column is the sum of that category's transactions, the bills totals are the sum of the bill list, and the goal percentages are saved ÷ target.

## Files

- `main.ts` — the hand-in program (Node 22, standard library only).
- `serve.ts` — a tiny local preview server (`node serve.ts`, port 8080).
- `app/index.html` — the shell: brand header, nav, footer.
- `app/data.js` — the ledger and reference data (one job: hold the records).
- `app/store.js` — working state and every total (one job: compute).
- `app/charts.js` — hand-built SVG donut, trend bars and progress bars (one job: draw).
- `app/views.js` — one render function per page (one job: present).
- `app/main.js` — the hash router and the delegated event handlers (one job: wire up).
- `app/style.css` — the whole design: a warm paper-and-ink budget book, collapsing to one column under 720px.
- `vendor/makefun-frontend.ts` — the kit's dossier library, byte for byte unchanged.
- `screenshots/` — four real renders taken with headless Chromium (overview cover, budget plan, goals, and the overview at a 390×844 phone size), each under the 256 KiB cap.
- `shots.json` — which view and viewport each screenshot shows.

Verified locally: `MAKEFUN_OUTPUT_DIR=out node main.ts` run twice produces byte-identical output; the dossier's Totals line reads "first load 7 files, 14,597 bytes gzip-9 (43,112 raw); whole app 7 files, 43,112 bytes".

## Submission reasoning gate

- **Criterion 1 — a working household budget site in the screenshots:** the cover shows the overview with real figures (income $6,076, spent $4,094, savings rate 32.6%), the donut with all 10 category totals, and the attention panel; shot 2 shows the full 10-row budget plan with status chips; shot 3 shows three funded goals with bars and finish dates; shot 4 shows the same overview laid out at phone width. Every page named in the nav exists in `app/views.js` with code behind it, and every control (search, filter, add form, mark-paid, goal top-up, checklist) is wired in `app/main.js`.
- **Criterion 2 — content and usefulness:** content is specific to one household and actionable — the over-budget transport line comes with December's corrective plan, the electric bill's estimate is tied to a Nov 24 meter reading, the checklist names the exact $232 buffer move and its Nov 30 deadline, and December's budgets and the Lisbon flight-booking trigger ($2,400) are already decided.
- **Criterion 3 — ease of use:** six labelled nav sections, KPI cards answer "how are we doing" at a glance, tables use tabular numerals and plain status words ("Over by $47"), and the layout collapses cleanly at 390px (screenshot 4).
- **Criterion 4 — look and originality:** an original brand (LedgerHome), a paper-and-ink serif design with a green/rust/gold palette, and charts drawn for this data — no other site's brand, text or images; the kit's recipe starter was used only for layout conventions and none of its content remains.
- **Criterion 5 — speed and structure:** first load is 7 files and 14,597 gzip bytes, no framework at all; the source is split into five single-job files (`data.js`, `store.js`, `charts.js`, `views.js`, `main.js`) whose functions are named for what they compute.
- **Field and quota:** at kit-check time this competition had 0 entries in an otherwise empty field for a top-10-paid pot, so a complete, valid, fully-featured entry has a plausible path to a paid place; this is **probe 1 only** — one submission, which under Force Last is also the final unless a stronger verified version replaces it. No second submission is planned without fresh evidence.
- **Honest weakness:** state changes (added transactions, paid bills, topped-up goals) live in page memory and reset on reload — there is deliberately no localStorage or account sync, keeping the site fully offline and file-only as the rules require; the screenshots therefore show the ledger's canonical November state, which is the state the judge can verify against the source.
