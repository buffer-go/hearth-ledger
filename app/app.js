// Hearth & Ledger — the app shell: state, routing and wiring.
// State starts as a copy of the figures in data.js. Edits stay in this
// browser session (and in localStorage, when the browser allows it);
// nothing is sent anywhere — the site makes no network request at all.
import { MONTHLY_INCOME, BUDGET_PLAN, TRANSACTIONS, UPCOMING_BILLS, SAVINGS_GOALS, money } from './data.js';
import { dashboardView, plannerView, trackerView, goalsView, guidesView, guideView } from './views.js';

const STORE_KEY = 'hearth-ledger-v1';

function freshState() {
  return {
    income: MONTHLY_INCOME,
    plan: BUDGET_PLAN.map((c) => ({ ...c })),
    transactions: TRANSACTIONS.map((t) => ({ ...t })),
    bills: UPCOMING_BILLS.map((b) => ({ ...b })),
    goals: SAVINGS_GOALS.map((g) => ({ ...g })),
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return freshState();
    const saved = JSON.parse(raw);
    const base = freshState();
    return {
      income: typeof saved.income === 'number' ? saved.income : base.income,
      plan: Array.isArray(saved.plan) && saved.plan.length ? saved.plan : base.plan,
      transactions: Array.isArray(saved.transactions) ? saved.transactions : base.transactions,
      bills: Array.isArray(saved.bills) ? saved.bills : base.bills,
      goals: Array.isArray(saved.goals) && saved.goals.length ? saved.goals : base.goals,
    };
  } catch {
    return freshState();
  }
}

function saveState(state) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch { /* private mode: edits still work for the session */ }
}

let state = loadState();
let filter = '';

function route() {
  const hash = location.hash || '#/';
  const root = document.getElementById('app');
  if (hash === '#/' || hash === '') root.innerHTML = dashboardView(state);
  else if (hash === '#/planner') root.innerHTML = plannerView(state);
  else if (hash === '#/tracker') root.innerHTML = trackerView(state, filter);
  else if (hash === '#/goals') root.innerHTML = goalsView(state);
  else if (hash === '#/guides') root.innerHTML = guidesView();
  else if (hash.startsWith('#/guides/')) root.innerHTML = guideView(hash.slice(9));
  else root.innerHTML = dashboardView(state);
  window.scrollTo(0, 0);
  wire();
}

function rerender() { saveState(state); route(); }

function wire() {
  // Dashboard: mark a bill paid.
  document.querySelectorAll('[data-bill]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const b = state.bills[Number(btn.dataset.bill)];
      if (b) { b.paid = !b.paid; rerender(); }
    });
  });
  // Planner: income and per-category amounts.
  const income = document.getElementById('income');
  if (income) income.addEventListener('change', () => {
    const v = Number(income.value);
    if (v > 0) { state.income = v; rerender(); }
  });
  document.querySelectorAll('[data-cat]').forEach((input) => {
    input.addEventListener('change', () => {
      const c = state.plan.find((x) => x.id === input.dataset.cat);
      const v = Number(input.value);
      if (c && v >= 0) { c.plan = v; rerender(); }
    });
  });
  const reset = document.getElementById('reset-plan');
  if (reset) reset.addEventListener('click', () => {
    state.plan = BUDGET_PLAN.map((c) => ({ ...c }));
    state.income = MONTHLY_INCOME;
    rerender();
  });
  // Tracker: filter, delete, add.
  const filterSel = document.getElementById('filter');
  if (filterSel) filterSel.addEventListener('change', () => { filter = filterSel.value; route(); });
  document.querySelectorAll('[data-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.transactions.splice(Number(btn.dataset.del), 1);
      rerender();
    });
  });
  const addTx = document.getElementById('add-tx');
  if (addTx) addTx.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(addTx);
    const amount = Number(f.get('amount'));
    const desc = String(f.get('desc') || '').trim();
    if (!desc || !(amount > 0)) return;
    state.transactions.push({ date: 'Nov 27', desc, cat: String(f.get('cat')), amount });
    rerender();
  });
  // Goals: add money, add a goal.
  document.querySelectorAll('[data-goal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const g = state.goals.find((x) => x.id === btn.dataset.goal);
      if (g) { g.saved = Math.min(g.target, g.saved + Number(btn.dataset.add)); rerender(); }
    });
  });
  const addGoal = document.getElementById('add-goal');
  if (addGoal) addGoal.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(addGoal);
    const label = String(f.get('label') || '').trim();
    const target = Number(f.get('target'));
    if (!label || !(target > 0)) return;
    state.goals.push({ id: 'g' + Date.now(), label, saved: 0, target, note: 'New goal — add money with the buttons above.' });
    rerender();
  });
}

window.addEventListener('hashchange', route);
route();
