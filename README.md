# Budget Planner (web)

Mobile-first React + TypeScript + Vite + Tailwind CSS v4. These are the **static screens** from the
clickable prototype: they run on sample data in `src/data/mock.ts`, nothing is saved yet.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
```

## Screens (routes)

| Route | Screen |
| --- | --- |
| `/login`, `/register` | Auth (forms only, no API yet) |
| `/plan` | Plan length (1, 2, 3, 6 months or 1 year), income, savings, other expenses |
| `/dashboard` | Left to spend, savings, category usage, history chart + range filter, recent transactions |
| `/transactions`, `/transactions/new` | Month list with delete, add-transaction form |

## Structure

```
src/
  App.tsx              routes
  components/          AppShell, AuthLayout, Card, MonthNav, HistoryChart, ...
  pages/               one file per screen
  lib/budget.ts        monthStats(), statusOf() - all budget maths lives here
  lib/format.ts        inr(), month helpers
  data/mock.ts         sample plan + transactions (delete when real data is wired)
  types.ts             Plan, PlanItem, Tx
```

## Wiring it up later

Every place that needs real behaviour is marked with a `TODO` comment (login, register, save plan,
add transaction). Natural Redux Toolkit split: `auth`, `plan`, `transactions` slices (or RTK Query
endpoints), with pages reading from the store instead of `data/mock.ts`. Route protection is not
implemented yet; add a guard around the `AppShell` routes once auth exists.

Colours are CSS variables in `src/index.css` (light + dark via `prefers-color-scheme`).
