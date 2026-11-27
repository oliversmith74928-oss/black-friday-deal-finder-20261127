// Pure deal math and filtering: no DOM here, so the rules are easy to test.
// A deal's discount is always computed from its two prices, never typed in.

export function discountPct(deal) {
  if (!deal.was || deal.was <= deal.price) return 0;
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function saved(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

// Verdict strength, strongest first, so "best verdict" sorting works.
export const verdictRank = { "new-low": 0, strong: 1, fair: 2, routine: 3 };

export function filterDeals(deals, state) {
  const q = (state.q || "").trim().toLowerCase();
  return deals.filter((d) => {
    if (q && !(d.title + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    if (state.category && d.category !== state.category) return false;
    if (state.store && d.store !== state.store) return false;
    if (state.verdict && d.verdict !== state.verdict) return false;
    if (state.minDiscount && discountPct(d) < Number(state.minDiscount)) return false;
    return true;
  });
}

export function sortDeals(deals, key) {
  const list = [...deals];
  switch (key) {
    case "discount":
      return list.sort((a, b) => discountPct(b) - discountPct(a) || a.price - b.price);
    case "price-low":
      return list.sort((a, b) => a.price - b.price);
    case "price-high":
      return list.sort((a, b) => b.price - a.price);
    case "saved":
      return list.sort((a, b) => saved(b) - saved(a));
    case "verdict":
    default:
      return list.sort(
        (a, b) =>
          verdictRank[a.verdict] - verdictRank[b.verdict] ||
          discountPct(b) - discountPct(a),
      );
  }
}

export function sameCategory(deals, deal, n = 3) {
  return deals
    .filter((d) => d.category === deal.category && d.id !== deal.id)
    .sort((a, b) => discountPct(b) - discountPct(a))
    .slice(0, n);
}
