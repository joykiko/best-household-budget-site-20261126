// LedgerHome charts: small hand-drawn SVG charts, generated from the
// ledger numbers at render time. No library, no images, no network —
// the markup below is built by these functions and nothing else.

import { formatMoney } from "./store.js";

// A donut of spending by category. Each slice is a circle segment whose
// length is the category's share of everything spent this month.
export function donutChart(rows, total) {
  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  const slices = rows
    .filter((r) => r.spent > 0)
    .map((r) => {
      const share = total > 0 ? r.spent / total : 0;
      const dash = Math.max(share * circumference - 2, 0);
      const el =
        '<circle cx="100" cy="100" r="' + radius + '" fill="none" stroke="' + r.color +
        '" stroke-width="30" stroke-dasharray="' + dash.toFixed(1) + " " + circumference.toFixed(1) +
        '" stroke-dashoffset="' + (-offset).toFixed(1) + '" transform="rotate(-90 100 100)"><title>' +
        r.name + ": " + formatMoney(r.spent) + "</title></circle>";
      offset += share * circumference;
      return el;
    })
    .join("");
  return (
    '<svg class="donut" viewBox="0 0 200 200" role="img" aria-label="Spending by category donut chart">' +
    slices +
    '<text x="100" y="94" text-anchor="middle" class="donut-total">' + formatMoney(total) + "</text>" +
    '<text x="100" y="114" text-anchor="middle" class="donut-label">spent in November</text></svg>'
  );
}

// Grouped bars for six months: income (green) against spending (rust).
export function trendChart(trend) {
  const width = 640;
  const height = 240;
  const base = 205;
  const max = Math.max(...trend.map((t) => t.income)) * 1.15;
  const scale = (v) => (v / max) * (base - 30);
  const groupWidth = width / trend.length;
  const barWidth = 26;
  let bars = "";
  trend.forEach((t, i) => {
    const x = i * groupWidth + groupWidth / 2;
    const incomeH = scale(t.income);
    const spentH = scale(t.spent);
    bars +=
      '<rect x="' + (x - barWidth - 3) + '" y="' + (base - incomeH) + '" width="' + barWidth + '" height="' + incomeH + '" rx="3" fill="#256d46"><title>' + t.month + " income " + formatMoney(t.income) + "</title></rect>" +
      '<rect x="' + (x + 3) + '" y="' + (base - spentH) + '" width="' + barWidth + '" height="' + spentH + '" rx="3" fill="#d1603d"><title>' + t.month + " spent " + formatMoney(t.spent) + "</title></rect>" +
      '<text x="' + x + '" y="' + (base + 20) + '" text-anchor="middle" class="axis-label">' + t.month + "</text>" +
      '<text x="' + x + '" y="' + (base - Math.max(incomeH, spentH) - 8) + '" text-anchor="middle" class="bar-value">' + formatMoney(t.income - t.spent) + " kept</text>";
  });
  return (
    '<svg class="trend" viewBox="0 0 ' + width + " " + height + '" role="img" aria-label="Income and spending by month, June to November">' +
    '<line x1="8" y1="' + base + '" x2="' + (width - 8) + '" y2="' + base + '" stroke="#cbbfa8" stroke-width="2"/>' +
    bars + "</svg>"
  );
}

// A labelled progress bar used for categories, goals and the 50/30/20 check.
export function progressBar(pct, color, label) {
  const clamped = Math.max(0, Math.min(100, pct));
  return (
    '<div class="bar" role="img" aria-label="' + label + " " + pct + '%"><span style="width:' +
    clamped + "%;background:" + color + '"></span></div>'
  );
}
