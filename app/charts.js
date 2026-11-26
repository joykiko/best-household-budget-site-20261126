// LedgerHome charts — hand-drawn SVG, no library, no external assets.
// Both charts take plain cent values and return an SVG string; views.js
// decides where each one belongs.

const LH_DONUT_CIRC = 2 * Math.PI * 70;

// Spending by category as a donut of ring segments. Everyday spending
// only (the savings transfer is not a spending slice). A centre label
// carries the total so the chart reads without the legend too.
function lhDonutSVG(spentByCategory) {
  const rows = LH_CATEGORIES.filter(function (c) { return c.id !== "savings" && spentByCategory[c.id] > 0; });
  const total = rows.reduce(function (s, c) { return s + spentByCategory[c.id]; }, 0);
  let offset = 0, parts = "";
  rows.forEach(function (c) {
    const frac = spentByCategory[c.id] / total;
    const dash = Math.max(0, frac * LH_DONUT_CIRC - 3);
    parts += '<circle cx="90" cy="90" r="70" fill="none" stroke="' + c.colour + '" stroke-width="26" ' +
      'stroke-dasharray="' + dash.toFixed(1) + " " + LH_DONUT_CIRC.toFixed(1) + '" ' +
      'stroke-dashoffset="' + (-offset).toFixed(1) + '" transform="rotate(-90 90 90)">' +
      "<title>" + c.name + " " + lhMoney(spentByCategory[c.id]) + "</title></circle>";
    offset += frac * LH_DONUT_CIRC;
  });
  return '<svg viewBox="0 0 180 180" class="donut" role="img" aria-label="Spending by category donut chart">' +
    '<circle cx="90" cy="90" r="70" fill="none" stroke="#eee5d8" stroke-width="26"></circle>' + parts +
    '<text x="90" y="84" text-anchor="middle" class="donut-total">' + lhMoney(total) + "</text>" +
    '<text x="90" y="104" text-anchor="middle" class="donut-label">spent in Nov</text></svg>';
}

function lhDonutLegend(spentByCategory) {
  const total = LH_CATEGORIES.reduce(function (s, c) {
    return s + (c.id === "savings" ? 0 : spentByCategory[c.id]);
  }, 0);
  return LH_CATEGORIES.filter(function (c) { return c.id !== "savings"; }).map(function (c) {
    return '<li><span class="swatch" style="background:' + c.colour + '"></span>' + c.name +
      '<span class="legend-amt">' + lhMoney(spentByCategory[c.id]) + " · " + lhPctLabel(spentByCategory[c.id], total) + "</span></li>";
  }).join("");
}

// Income vs spent for six months as paired bars. The scale tops out at
// the largest value rounded up to the next $1,000 so bars stay honest.
function lhBarsSVG(series) {
  const max = Math.ceil(Math.max.apply(null, series.map(function (h) { return Math.max(h.income, h.spent); })) / 1000) * 1000;
  const W = 560, H = 190, base = 160, plotH = 130;
  let out = '<svg viewBox="0 0 ' + W + " " + H + '" class="bars" role="img" aria-label="Income versus spending, last six months">';
  out += '<line x1="34" y1="' + base + '" x2="' + (W - 8) + '" y2="' + base + '" class="axis"></line>';
  series.forEach(function (h, i) {
    const x = 44 + i * 86;
    const ih = h.income / max * plotH, sh = h.spent / max * plotH;
    out += '<rect x="' + x + '" y="' + (base - ih) + '" width="26" height="' + ih + '" class="bar-in"></rect>';
    out += '<rect x="' + (x + 30) + '" y="' + (base - sh) + '" width="26" height="' + sh + '" class="bar-out"></rect>';
    out += '<text x="' + (x + 28) + '" y="' + (base + 18) + '" text-anchor="middle" class="bar-label">' + h.month + "</text>";
  });
  out += '<text x="44" y="14" class="bar-note">Green: money in · Red: everyday spending · Top of scale ' + lhMoney(max * 100) + "</text>";
  return out + "</svg>";
}

// One horizontal progress bar, reused for budgets, goals and pace rows.
function lhBarHTML(pct, tone) {
  const width = Math.max(0, Math.min(100, pct)).toFixed(1);
  return '<div class="bar"><div class="bar-fill ' + (tone || "") + '" style="width:' + width + '%"></div></div>';
}
