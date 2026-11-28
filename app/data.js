// Hearth & Ledger — the household's figures in one place.
// Every number on the site is derived from this file, so the totals
// on the dashboard, planner and tracker always agree with each other.
// The household is an example family of four (two adults, two children)
// living on one take-home pay; the figures are a realistic monthly
// budget for them, not a copy of any real family's books.

// Monthly take-home pay, after tax.
export const MONTHLY_INCOME = 5400;

// The plan: what the household intends to spend in each category.
// These 14 lines add up to exactly MONTHLY_INCOME.
export const BUDGET_PLAN = [
  { id: 'rent',        label: 'Rent',          plan: 1450, group: 'needs' },
  { id: 'groceries',   label: 'Groceries',     plan: 620,  group: 'needs' },
  { id: 'utilities',   label: 'Utilities',     plan: 285,  group: 'needs' },
  { id: 'transport',   label: 'Transport',     plan: 310,  group: 'needs' },
  { id: 'childcare',   label: 'Childcare',     plan: 480,  group: 'needs' },
  { id: 'insurance',   label: 'Insurance',     plan: 265,  group: 'needs' },
  { id: 'carloan',      label: 'Car loan',      plan: 380,  group: 'needs' },
  { id: 'health',       label: 'Health',        plan: 120,  group: 'needs' },
  { id: 'dining',       label: 'Dining out',    plan: 180,  group: 'wants' },
  { id: 'fun',          label: 'Fun & leisure', plan: 150,  group: 'wants' },
  { id: 'clothing',     label: 'Clothing',      plan: 90,   group: 'wants' },
  { id: 'subscriptions',label: 'Subscriptions', plan: 64,   group: 'wants' },
  { id: 'savings',      label: 'Savings',       plan: 740,  group: 'savings' },
  { id: 'buffer',       label: 'Flex buffer',   plan: 266,  group: 'savings' },
];

// What the household has actually spent so far in November.
// Category totals are computed from these rows, never typed twice.
export const TRANSACTIONS = [
  { date: 'Nov 01', desc: 'Monthly rent',            cat: 'rent',       amount: 1450.00 },
  { date: 'Nov 02', desc: 'GreenMart weekly shop',   cat: 'groceries',  amount: 148.20 },
  { date: 'Nov 03', desc: 'Electric bill',           cat: 'utilities',  amount: 96.40 },
  { date: 'Nov 04', desc: 'Bus passes (2 adults)',   cat: 'transport',  amount: 84.00 },
  { date: 'Nov 05', desc: 'After-school club',       cat: 'childcare',  amount: 120.00 },
  { date: 'Nov 06', desc: 'GreenMart weekly shop',   cat: 'groceries',  amount: 132.75 },
  { date: 'Nov 07', desc: 'Cinema night (family)',   cat: 'fun',        amount: 46.50 },
  { date: 'Nov 08', desc: 'Fuel',                    cat: 'transport',  amount: 52.30 },
  { date: 'Nov 09', desc: 'Pharmacy',                cat: 'health',     amount: 28.90 },
  { date: 'Nov 10', desc: 'GreenMart weekly shop',   cat: 'groceries',  amount: 141.60 },
  { date: 'Nov 11', desc: 'Pizza Friday',            cat: 'dining',     amount: 34.80 },
  { date: 'Nov 12', desc: 'Internet bill',           cat: 'utilities',  amount: 59.00 },
  { date: 'Nov 13', desc: 'Kids winter coats',       cat: 'clothing',   amount: 87.40 },
  { date: 'Nov 14', desc: 'Car loan payment',        cat: 'carloan',    amount: 380.00 },
  { date: 'Nov 15', desc: 'Streaming + music',       cat: 'subscriptions', amount: 32.00 },
  { date: 'Nov 16', desc: 'GreenMart weekly shop',   cat: 'groceries',  amount: 63.65 },
  { date: 'Nov 17', desc: 'School lunches top-up',   cat: 'childcare',  amount: 45.00 },
  { date: 'Nov 18', desc: 'Takeaway Thai',           cat: 'dining',     amount: 41.25 },
  { date: 'Nov 19', desc: 'Fuel',                    cat: 'transport',  amount: 48.10 },
  { date: 'Nov 20', desc: 'Dentist check-up (kids)', cat: 'health',     amount: 60.00 },
  { date: 'Nov 21', desc: 'GreenMart weekly shop',   cat: 'groceries',  amount: 118.40 },
  { date: 'Nov 22', desc: 'Board game for rainy day',cat: 'fun',        amount: 24.99 },
  { date: 'Nov 23', desc: 'Water bill',              cat: 'utilities',  amount: 44.10 },
  { date: 'Nov 24', desc: 'Car insurance (monthly)', cat: 'insurance',  amount: 132.00 },
  { date: 'Nov 25', desc: 'GreenMart top-up',        cat: 'groceries',  amount: 52.30 },
  { date: 'Nov 26', desc: 'Savings transfer',        cat: 'savings',    amount: 740.00 },
];

// Bills still to pay before the month ends, with their due dates.
export const UPCOMING_BILLS = [
  { label: 'Electric bill',   amount: 96.40,  due: 'Nov 28', paid: false },
  { label: 'Internet',        amount: 59.00,  due: 'Dec 01', paid: false },
  { label: 'Water bill',      amount: 44.10,  due: 'Dec 03', paid: false },
  { label: 'Car insurance',   amount: 132.00, due: 'Dec 05', paid: false },
  { label: 'Phone plans (2)', amount: 78.00,  due: 'Dec 07', paid: false },
];

// Savings goals: saved so far against the target.
export const SAVINGS_GOALS = [
  { id: 'emergency', label: 'Emergency fund',   saved: 4200, target: 6000, note: '3 months of essentials' },
  { id: 'holiday',   label: 'Family holiday',   saved: 1150, target: 2400, note: 'Seaside week in July' },
  { id: 'fridge',    label: 'New fridge',       saved: 640,  target: 900,  note: 'Old one is 11 years old' },
];

// Spending in the last six months, for the trend chart.
// (Income is the same $5,400 every month; spending is what varied.)
export const MONTHLY_HISTORY = [
  { month: 'Jun', spent: 4180 },
  { month: 'Jul', spent: 4620 },
  { month: 'Aug', spent: 4410 },
  { month: 'Sep', spent: 4275 },
  { month: 'Oct', spent: 4530 },
  { month: 'Nov', spent: 0 }, // filled in from TRANSACTIONS at load
];

// Helpers every view shares.
export function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
export function money0(n) {
  return '$' + Math.round(n).toLocaleString('en-US');
}
export function planTotal() {
  return BUDGET_PLAN.reduce((s, c) => s + c.plan, 0);
}
export function groupTotal(group) {
  return BUDGET_PLAN.filter((c) => c.group === group).reduce((s, c) => s + c.plan, 0);
}
export function spentByCategory(transactions) {
  const out = {};
  for (const t of transactions) out[t.cat] = (out[t.cat] || 0) + t.amount;
  return out;
}
export function spentTotal(transactions) {
  return transactions.reduce((s, t) => s + t.amount, 0);
}
