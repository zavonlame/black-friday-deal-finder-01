// Search, filters and sorting: pure functions over the deal list, so
// the list view and the counts always agree with each other.

import { discountPct, verdict } from "./verdict.js";

export const SORTS = {
  "best-deal": "Best deal first",
  "biggest-off": "Biggest % off",
  "biggest-save": "Biggest $ saving",
  "price-low": "Price: low to high",
  "price-high": "Price: high to low",
};

export function categories(deals) {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function stores(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

export function applyFilters(deals, state) {
  const q = state.q.trim().toLowerCase();
  let out = deals.filter((d) => {
    if (state.category !== "all" && d.category !== state.category) return false;
    if (state.store !== "all" && d.store !== state.store) return false;
    if (state.minOff !== 0 && discountPct(d) < state.minOff) return false;
    if (q && !(d.title + " " + d.store + " " + d.category).toLowerCase().includes(q))
      return false;
    return true;
  });
  const by = {
    "best-deal": (a, b) =>
      verdict(a).rank - verdict(b).rank || discountPct(b) - discountPct(a),
    "biggest-off": (a, b) => discountPct(b) - discountPct(a),
    "biggest-save": (a, b) => b.was - b.price - (a.was - a.price),
    "price-low": (a, b) => a.price - b.price,
    "price-high": (a, b) => b.price - a.price,
  };
  return out.sort(by[state.sort] || by["best-deal"]);
}
