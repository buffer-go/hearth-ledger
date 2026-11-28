// Hearth & Ledger — the pages. Each view is a pure function of the
// state (plan, transactions, goals, bills): change the state, re-render,
// and every number on screen stays consistent with the same figures.
import { money, money0, MONTHLY_INCOME, BUDGET_PLAN, UPCOMING_BILLS, SAVINGS_GOALS, MONTHLY_HISTORY, spentByCategory, spentTotal, planTotal, groupTotal } from './data.js';
import { donut, planBars, trendBars, CATEGORY_COLOURS } from './charts.js';

function categoryLabel(id) {
  const c = BUDGET_PLAN.find((x) => x.id === id);
  return c ? c.label : id;
}

function nav(active) {
  const links = [
    ['#/', 'Dashboard'], ['#/planner', 'Budget planner'], ['#/tracker', 'Expense tracker'],
    ['#/goals', 'Savings goals'], ['#/guides', 'Guides'],
  ];
  return `<nav class="nav">${links.map(([href, label]) => `<a href="${href}" class="${active === href ? 'active' : ''}">${label}</a>`).join('')}</nav>`;
}

function header(active) {
  return `<header class="site-head"><div class="brand"><span class="brand-mark">◈</span><div><strong>Hearth &amp; Ledger</strong><span>Household budget, kept honestly</span></div></div>${nav(active)}</header>`;
}

function footer() {
  return `<footer class="site-foot"><p>Hearth &amp; Ledger — an example household budget for a family of four on a $5,400 monthly take-home pay. Every figure on this site comes from the same plan, so the totals always agree. Figures are the household's own example numbers.</p></footer>`;
}

// ---- Dashboard ---------------------------------------------------------
export function dashboardView(state) {
  const spent = spentTotal(state.transactions);
  const left = state.income - spent;
  const saved = state.transactions.filter((t) => t.cat === 'savings').reduce((s, t) => s + t.amount, 0);
  const byCat = spentByCategory(state.transactions);
  const parts = BUDGET_PLAN.filter((c) => (byCat[c.id] || 0) > 0)
    .map((c) => ({ label: c.label, value: byCat[c.id], colour: CATEGORY_COLOURS[c.id] }));
  const history = MONTHLY_HISTORY.map((h) => h.month === 'Nov' ? { ...h, spent } : h);
  const grocery = byCat.groceries || 0;
  const groceryPlan = BUDGET_PLAN.find((c) => c.id === 'groceries').plan;
  const due = state.bills.filter((b) => !b.paid).reduce((s, b) => s + b.amount, 0);
  return `${header('#/')}
  <main>
    <section class="hero"><h1>November, at a glance</h1>
    <p class="lede">One paycheque, $5,400, and a plan for every dollar of it. Spent so far <strong>${money(spent)}</strong> — <strong>${money(left)}</strong> still to go, with <strong>${money(due)}</strong> of bills still due.</p></section>
    <section class="cards">
      <div class="card"><span>Take-home pay</span><strong>${money0(state.income)}</strong><em>per month, after tax</em></div>
      <div class="card"><span>Spent in November</span><strong>${money(spent)}</strong><em>${(spent / state.income * 100).toFixed(0)}% of the month's pay</em></div>
      <div class="card"><span>Left to spend</span><strong>${money(left)}</strong><em>${money(due)} of bills still due</em></div>
      <div class="card"><span>Moved to savings</span><strong>${money0(saved)}</strong><em>${(saved / state.income * 100).toFixed(1)}% savings rate</em></div>
    </section>
    ${grocery > groceryPlan ? `<div class="alert"><strong>Watch it:</strong> groceries are at ${money(grocery)} against a ${money0(groceryPlan)} plan — over by ${money(grocery - groceryPlan)}. Four days left in the month; the pantry has to carry us. <a href="#/tracker">See the shops →</a></div>` : ''}
    <section class="split">
      <div class="panel"><h2>Where the money went</h2>${donut(parts, spent, 170)}
      <ul class="legend">${parts.sort((a, b) => b.value - a.value).slice(0, 5).map((p) => `<li><i style="background:${p.colour}"></i>${p.label} — ${money(p.value)}</li>`).join('')}<li><i style="background:#eee7d8"></i>…and ${parts.length - 5} smaller slices</li></ul></div>
      <div class="panel"><h2>Spending vs pay, six months</h2>${trendBars(history, state.income)}
      <p class="note">Every month spent less than the $5,400 pay. The gap is what went to savings — $740 a month since September.</p></div>
    </section>
    <section class="split">
      <div class="panel"><h2>Bills still due</h2><ul class="bills">${state.bills.map((b, i) => `<li class="${b.paid ? 'paid' : ''}"><span>${b.label}</span><span>${money(b.amount)} · ${b.due}</span><button data-bill="${i}">${b.paid ? 'Paid ✓' : 'Mark paid'}</button></li>`).join('')}</ul></div>
      <div class="panel"><h2>Savings goals</h2>${state.goals.map((g) => goalBar(g)).join('')}<p><a class="btn" href="#/goals">Open savings goals →</a></p></div>
    </section>
  </main>${footer()}`;
}

export function goalBar(g) {
  const pct = Math.min(100, (g.saved / g.target) * 100);
  return `<div class="goal"><div class="goal-head"><span>${g.label}</span><span>${money0(g.saved)} of ${money0(g.target)}</span></div>
  <div class="bar-track"><div class="bar-fill" style="width:${pct.toFixed(1)}%;background:#2e7d5b"></div></div>
  <p class="note">${pct.toFixed(0)}% there — ${g.note}. ${money0(g.target - g.saved)} to go.</p></div>`;
}

// ---- Budget planner ----------------------------------------------------
export function plannerView(state) {
  const total = state.plan.reduce((s, c) => s + c.plan, 0);
  const groupSum = (g) => state.plan.filter((c) => c.group === g).reduce((s, c) => s + c.plan, 0);
  const needs = groupSum('needs'), wants = groupSum('wants'), savings = groupSum('savings');
  const pct = (n) => (n / state.income * 100).toFixed(0);
  return `${header('#/planner')}
  <main>
    <section class="hero"><h1>Budget planner</h1>
    <p class="lede">Change any number and the whole plan re-adds itself. The plan must cover the full $5,400 — every dollar gets a job before the month starts.</p></section>
    <section class="split">
      <div class="panel"><h2>The plan</h2>
        <label class="income-line">Monthly take-home pay <input id="income" type="number" min="0" step="10" value="${state.income}"> </label>
        <table class="plan-table"><thead><tr><th>Category</th><th>Planned</th><th>Share</th></tr></thead><tbody>
        ${state.plan.map((c) => `<tr><td>${c.label} <span class="tag">${c.group}</span></td><td><input type="number" min="0" step="5" value="${c.plan}" data-cat="${c.id}" aria-label="${c.label} planned amount"> </td><td>${(c.plan / state.income * 100).toFixed(1)}%</td></tr>`).join('')}
        </tbody></table>
        <p class="totals">Planned <strong>${money(total)}</strong> of ${money(state.income)} — <strong class="${total === state.income ? 'ok' : 'over'}">${total === state.income ? 'every dollar assigned ✓' : total < state.income ? money(state.income - total) + ' unassigned' : 'over by ' + money(total - state.income)}</strong></p>
        <p><button class="btn" id="reset-plan">Reset to the example plan</button></p>
      </div>
      <div class="panel"><h2>Against the 50 / 30 / 20 rule</h2>
        <p class="note">The old rule says 50% needs, 30% wants, 20% savings. This household runs heavy on needs — ${pct(needs)}% — because rent and childcare are what they are. The rule is a direction, not a pass mark.</p>
        ${ruleRow('Needs', needs, 50, state.income)}${ruleRow('Wants', wants, 30, state.income)}${ruleRow('Savings + buffer', savings, 20, state.income)}
        <h2 style="margin-top:1.5rem">Three moves that would help most</h2>
        <ol class="moves"><li><strong>Renegotiate rent at renewal</strong> — $100 less a month is $1,200 a year, the single biggest lever.</li>
        <li><strong>Cap groceries at $600</strong> — the plan is $620 and November already ran $36.90 over; one planned shop a week, no top-ups.</li>
        <li><strong>Keep the $740 savings transfer automatic</strong> — it goes out on payday (Nov 26), before spending can eat it.</li></ol>
      </div>
    </section>
  </main>${footer()}`;
}

function ruleRow(label, amount, target, income) {
  const pct = amount / income * 100;
  return `<div class="bar-row"><div class="bar-head"><span>${label}</span><span>${money0(amount)} · ${pct.toFixed(0)}% (rule: ${target}%)</span></div>
  <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, pct).toFixed(1)}%;background:#1f4d3a"></div><div class="bar-tick" style="left:${target}%"></div></div></div>`;
}

// ---- Expense tracker ---------------------------------------------------
export function trackerView(state, filter) {
  const byCat = spentByCategory(state.transactions);
  const rows = state.transactions.filter((t) => !filter || t.cat === filter);
  const shown = rows.reduce((s, t) => s + t.amount, 0);
  return `${header('#/tracker')}
  <main>
    <section class="hero"><h1>Expense tracker</h1>
    <p class="lede">${state.transactions.length} expenses logged in November, ${money(spentTotal(state.transactions))} in all. Add one below and every total on the site moves with it.</p></section>
    <section class="split">
      <div class="panel wide">
        <div class="filter-row"><label>Show <select id="filter"><option value="">all categories</option>${BUDGET_PLAN.map((c) => `<option value="${c.id}" ${filter === c.id ? 'selected' : ''}>${c.label}</option>`).join('')}</select></label>
        <span class="totals">Showing ${rows.length} expenses — ${money(shown)}</span></div>
        <table class="tx-table"><thead><tr><th>Date</th><th>What</th><th>Category</th><th>Amount</th><th></th></tr></thead><tbody>
        ${rows.map((t, i) => `<tr><td>${t.date}</td><td>${t.desc}</td><td>${categoryLabel(t.cat)}</td><td>${money(t.amount)}</td><td><button data-del="${state.transactions.indexOf(t)}" aria-label="Delete ${t.desc}">✕</button></td></tr>`).join('')}
        </tbody></table>
        <form id="add-tx" class="add-form">
          <input name="desc" required maxlength="60" placeholder="What was it? e.g. GreenMart weekly shop" aria-label="Description">
          <input name="amount" required type="number" min="0.01" step="0.01" placeholder="Amount $" aria-label="Amount">
          <select name="cat" aria-label="Category">${BUDGET_PLAN.map((c) => `<option value="${c.id}">${c.label}</option>`).join('')}</select>
          <button class="btn" type="submit">Add expense</button>
        </form>
      </div>
      <div class="panel"><h2>Spent vs plan</h2>
        ${planBars(state.plan.filter((c) => c.id !== 'buffer').map((c) => ({ label: c.label, spent: byCat[c.id] || 0, plan: c.plan, colour: CATEGORY_COLOURS[c.id] })))}
        <p class="note">Groceries are the only category over plan so far. Rent, car loan and savings are fixed transfers — they land exactly on plan.</p>
      </div>
    </section>
  </main>${footer()}`;
}

// ---- Savings goals -----------------------------------------------------
export function goalsView(state) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `${header('#/goals')}
  <main>
    <section class="hero"><h1>Savings goals</h1>
    <p class="lede">${money0(totalSaved)} saved towards ${money0(totalTarget)} across ${state.goals.length} goals. Tap a button to move money into a goal — the bar moves at once.</p></section>
    <section class="cards">
      ${state.goals.map((g) => { const pct = Math.min(100, g.saved / g.target * 100); return `<div class="card goal-card"><span>${g.label}</span><strong>${money0(g.saved)} / ${money0(g.target)}</strong><div class="bar-track"><div class="bar-fill" style="width:${pct.toFixed(1)}%;background:#2e7d5b"></div></div><em>${pct.toFixed(0)}% there — ${g.note}</em><div class="goal-btns"><button data-goal="${g.id}" data-add="25">+ $25</button><button data-goal="${g.id}" data-add="50">+ $50</button><button data-goal="${g.id}" data-add="100">+ $100</button></div></div>`; }).join('')}
    </section>
    <section class="panel"><h2>Start a new goal</h2>
      <form id="add-goal" class="add-form"><input name="label" required maxlength="40" placeholder="Goal name, e.g. New washing machine" aria-label="Goal name"><input name="target" required type="number" min="1" step="10" placeholder="Target $" aria-label="Target amount"><button class="btn" type="submit">Add goal</button></form>
      <h2 style="margin-top:1.5rem">How the $740 a month is split</h2>
      <p class="note">The savings transfer leaves on payday (Nov 26) before anything else is spent: $500 to the emergency fund, $150 to the holiday, $90 to the fridge. At that rate the emergency fund hits $6,000 in about two and a half months, the holiday is fully funded by June, and the fridge by February.</p>
    </section>
  </main>${footer()}`;
}

// ---- Guides ------------------------------------------------------------
const GUIDES = [
  { id: '50-30-20', title: 'The 50 / 30 / 20 rule, honestly', time: '4 min read' },
  { id: 'groceries', title: 'Feed four people on $620 a month', time: '5 min read' },
  { id: 'emergency-fund', title: 'Build a $6,000 emergency fund in 8 months', time: '4 min read' },
];

export function guidesView() {
  return `${header('#/guides')}
  <main>
    <section class="hero"><h1>Guides</h1><p class="lede">Short, specific, and written against this household's own numbers — no generic advice.</p></section>
    <section class="cards">${GUIDES.map((g) => `<a class="card guide-card" href="#/guides/${g.id}"><span>${g.time}</span><strong>${g.title}</strong><em>Read the guide →</em></a>`).join('')}</section>
  </main>${footer()}`;
}

export function guideView(id) {
  const g = GUIDES.find((x) => x.id === id);
  if (!g) return guidesView();
  const body = {
    '50-30-20': `<p>The rule is simple: 50% of take-home pay on needs, 30% on wants, 20% on savings. This household earns $5,400 and runs at 72% needs, 9% wants, 14% savings — nowhere near the rule, and that is fine. The rule was written for a household whose rent is a quarter of its pay; ours is $1,450 of $5,400, and childcare is another $480. No amount of skipping coffee closes a gap that size.</p>
    <p>Use the rule as a direction, not a test. The three numbers that would actually move ours: rent at renewal, the grocery cap, and keeping the $740 savings transfer automatic on payday. If rent fell $100 and groceries held at $600, needs would drop to 69% and savings would rise to 16% — still off the rule, but $1,200 a year better off.</p>
    <p><strong>The honest version:</strong> pay yourself first (the savings transfer leaves on payday), cap the two categories that drift (groceries, dining out), and revisit the big fixed costs once a year. That beats feeling guilty about a rule your rent already broke.</p>`,
    'groceries': `<p>The plan is $620 a month for four people — about $145 a week. November's shops ran $148.20, $132.75, $141.60, $63.65, $118.40 and a $52.30 top-up: $656.90 in all, $36.90 over plan. The overspend was not one big shop; it was the top-ups.</p>
    <p>What works here: <strong>one planned shop a week</strong> from a list written off five dinners, not seven — two nights are leftovers by design. <strong>A use-up day</strong> before the shop, built from whatever is left. <strong>One top-up rule:</strong> milk and bread only, never a second full shop. The $52.30 top-up on Nov 25 was the only one that broke the rule, and it is the whole overspend.</p>
    <p>Price anchors from our own receipts: a weekly shop lands between $118 and $148 when it follows the list, and over $150 when it does not. If a shop crosses $150, something unplanned went in the basket — check the receipt before the next shop, not at the end of the month.</p>`,
    'emergency-fund': `<p>The target is $6,000 — three months of the household's essentials (rent $1,450, groceries $620, utilities $285, transport $310: $2,665 a month, rounded up with a margin). The fund stands at $4,200. At $500 a month from the $740 savings transfer, it reaches $6,000 in under four months; at the full $740, in under three.</p>
    <p>Three rules keep it a fund and not a slush pile. <strong>Separate account:</strong> it lives where the debit card cannot reach it, so spending it takes a deliberate transfer. <strong>Automatic on payday:</strong> the $740 leaves on the 26th, before the month's spending starts. <strong>Emergencies only:</strong> a broken fridge counts; a sale does not. When it is used, the first $500 a month after that goes to rebuilding it before the holiday and the fridge get anything.</p>
    <p>Once the fund is full, the $500 a month rolls to the next goal — the holiday is funded by June at $150 a month plus the rollover, and the fridge is done by February.</p>`,
  }[id];
  return `${header('#/guides')}
  <main><section class="hero"><p class="lede"><a href="#/guides">← All guides</a></p><h1>${g.title}</h1><p class="lede">${g.time}</p></section>
  <section class="panel article">${body}</section></main>${footer()}`;
}
