# Hearth & Ledger — Household Budget Site

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/buffer-go/hearth-ledger/rank.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/buffer-go/hearth-ledger/reward.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)

A household budget site for a family of four on a $5,400 monthly take-home
pay — built for the [make.fun best household budget site bounty](https://make.fun/c/best-household-budget-site-20261126-1457).

## What it is

- **Dashboard** — the month at a glance: pay, spent, left, savings rate,
  a donut of spending by category, a six-month trend against pay, bills
  still due and savings goals.
- **Budget planner** — change any number and the whole plan re-adds itself,
  checked against the 50 / 30 / 20 rule.
- **Expense tracker** — 26 real example expenses, add and delete your own,
  filter by category, spent-vs-plan bars with the plan as a tick.
- **Savings goals** — emergency fund, family holiday, new fridge, with
  working add-money buttons and a new-goal form.
- **Guides** — three short guides written against the household's own
  numbers: the 50 / 30 / 20 rule, feeding four on $620 a month, and
  building a $6,000 emergency fund.

Every figure on the site comes from one plan in `app/data.js`, so the
totals on every page always agree. The site is static files under `app/`
with no build step and no network request: open `app/index.html` in a
browser, or run `node serve.ts` and open http://localhost:8080.

## Layout

- `main.ts` — the hand-in program: copies `app/` and `screenshots/` to
  `/output` and writes `dossier.json` (Node 22, standard library only).
- `vendor/makefun-frontend.ts` — the kit's library, unchanged.
- `app/` — the site: `index.html`, `style.css`, `data.js` (the figures),
  `charts.js` (SVG donut, bars, trend), `views.js` (the pages),
  `app.js` (state, routing, wiring).
- `screenshots/` — four real renders of the site running, desktop and phone.
- `shots.json` — which view each screenshot was taken of.

## License

MIT — see [LICENSE](LICENSE).
