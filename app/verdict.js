// The verdict math: every number on a deal card is computed from the
// deal's own two prices, so the discount can never disagree with them.
// A verdict is honest by construction — a record low is only claimed
// where the source called it one, and the rest follow the cut alone.

export function discountPct(deal) {
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

export function savings(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

// new-low: the source called it a record or best-of-year low.
// strong: a cut of 30% or more. decent: 20% or more.
// routine: anything smaller — still a cut, but say so.
export function verdict(deal) {
  if (deal.low) return { key: "new-low", label: "NEW LOW", rank: 0 };
  const pct = discountPct(deal);
  if (pct >= 30) return { key: "strong", label: "STRONG DEAL", rank: 1 };
  if (pct >= 20) return { key: "decent", label: "DECENT DEAL", rank: 2 };
  return { key: "routine", label: "ROUTINE SALE", rank: 3 };
}

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

export function checkDay(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
