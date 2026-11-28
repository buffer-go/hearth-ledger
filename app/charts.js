// Hearth & Ledger — small SVG charts, drawn from data.js figures.
// No chart library: the donut and the bars are plain SVG built here,
// so the first load stays tiny and nothing is fetched from anywhere.

// One colour per budget category, reused by the donut, the bars and
// the category chips, so the site always means the same thing by a colour.
export const CATEGORY_COLOURS = {
  rent: '#1f4d3a', groceries: '#c96f3f', utilities: '#7a9e7e',
  transport: '#d9a441', childcare: '#8a6fb8', insurance: '#5b7fa6',
  carloan: '#a65d57', health: '#4f9d8f', dining: '#e07856',
  fun: '#c9a227', clothing: '#7d8ca3', subscriptions: '#b08968',
  savings: '#2e7d5b', buffer: '#9aa5a0',
};

// A donut of how the month's spending splits across categories.
// `parts` is [{label, value, colour}]; the centre shows the total.
export function donut(parts, total, size) {
  const r = 70, cx = 90, cy = 90, circ = 2 * Math.PI * r;
  let offset = 0;
  const slices = parts.filter((p) => p.value > 0).map((p) => {
    const frac = p.value / total;
    const dash = frac * circ;
    const gap = Math.max(circ - dash - 2, 0);
    const s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${p.colour}" stroke-width="34" stroke-dasharray="${dash.toFixed(1)} ${gap.toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" />`;
    offset += dash;
    return s;
  }).join('');
  return `<svg viewBox="0 0 180 180" width="${size}" height="${size}" role="img" aria-label="Spending by category, total ${total}">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#eee7d8" stroke-width="34" />${slices}
    <text x="90" y="84" text-anchor="middle" class="donut-total">$${Math.round(total).toLocaleString('en-US')}</text>
    <text x="90" y="104" text-anchor="middle" class="donut-label">spent in Nov</text>
  </svg>`;
}

// Horizontal bars: one row per item, value against a max, with the
// planned amount as a tick so "over plan" is visible at a glance.
export function planBars(rows) {
  const max = Math.max(...rows.map((r) => Math.max(r.spent, r.plan)), 1);
  return rows.map((r) => {
    const spentPct = Math.min(100, (r.spent / max) * 100);
    const planPct = Math.min(100, (r.plan / max) * 100);
    const over = r.spent > r.plan;
    return `<div class="bar-row">
      <div class="bar-head"><span>${r.label}</span><span>$${Math.round(r.spent)} of $${Math.round(r.plan)}${over ? ' — over by $' + Math.round(r.spent - r.plan) : ''}</span></div>
      <div class="bar-track"><div class="bar-fill${over ? ' over' : ''}" style="width:${spentPct.toFixed(1)}%;background:${r.colour}"></div><div class="bar-tick" style="left:${planPct.toFixed(1)}%"></div></div>
    </div>`;
  }).join('');
}

// Six-month trend: monthly spending as columns against a dashed line
// for the $5,400 income, so the savings gap is visible every month.
export function trendBars(history, income) {
  const max = Math.max(income, ...history.map((h) => h.spent)) * 1.05;
  const cols = history.map((h) => {
    const pct = (h.spent / max) * 100;
    return `<div class="trend-col"><div class="trend-bar" style="height:${pct.toFixed(1)}%" title="${h.month}: $${Math.round(h.spent)} spent"></div><span class="trend-val">$${(h.spent / 1000).toFixed(2)}k</span><span class="trend-month">${h.month}</span></div>`;
  }).join('');
  return `<div class="trend">
    <div class="trend-line" style="bottom:${((income / max) * 100).toFixed(1)}%"><span>Income $5,400</span></div>
    <div class="trend-cols">${cols}</div>
  </div>`;
}
