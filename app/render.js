// Rendering: turns deals and state into HTML strings. No network, no
// images fetched — every card is text and numbers from deals.js.

import { discountPct, savings, verdict, money, checkDay } from "./verdict.js";
import { applyFilters, categories, stores, SORTS } from "./filters.js";
import { compareGroups } from "./compare.js";

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function dealCard(d) {
  const v = verdict(d);
  return (
    '<article class="card" data-id="' +
    esc(d.id) +
    '">' +
    '<div class="card-top"><span class="pct">-' +
    discountPct(d) +
    '%</span><span class="verdict v-' +
    v.key +
    '">' +
    v.label +
    "</span></div>" +
    '<h3><a href="#/deal/' +
    esc(d.id) +
    '">' +
    esc(d.title) +
    "</a></h3>" +
    '<p class="meta">' +
    esc(d.store) +
    " · " +
    esc(d.category) +
    "</p>" +
    '<p class="prices"><span class="now">' +
    money(d.price) +
    '</span> <span class="was">' +
    money(d.was) +
    "</span> <span class=\"save\">save " +
    money(savings(d)) +
    "</span></p>" +
    '<p class="checked">Checked ' +
    checkDay(d.checked) +
    " · " +
    esc(d.source) +
    "</p>" +
    '<a class="go" href="' +
    esc(d.url) +
    '" target="_blank" rel="noopener">See it at ' +
    esc(d.store) +
    " →</a>" +
    "</article>"
  );
}

function filterBar(deals, state) {
  const catOpts = ["all", ...categories(deals)]
    .map(
      (c) =>
        '<option value="' +
        esc(c) +
        '"' +
        (state.category === c ? " selected" : "") +
        ">" +
        (c === "all" ? "All categories" : esc(c)) +
        "</option>",
    )
    .join("");
  const storeOpts = ["all", ...stores(deals)]
    .map(
      (s) =>
        '<option value="' +
        esc(s) +
        '"' +
        (state.store === s ? " selected" : "") +
        ">" +
        (s === "all" ? "All stores" : esc(s)) +
        "</option>",
    )
    .join("");
  const sortOpts = Object.entries(SORTS)
    .map(
      ([k, label]) =>
        '<option value="' +
        k +
        '"' +
        (state.sort === k ? " selected" : "") +
        ">" +
        esc(label) +
        "</option>",
    )
    .join("");
  const offOpts = [0, 20, 30, 40, 50]
    .map(
      (n) =>
        '<option value="' +
        n +
        '"' +
        (state.minOff === n ? " selected" : "") +
        ">" +
        (n === 0 ? "Any discount" : n + "% off or more") +
        "</option>",
    )
    .join("");
  return (
    '<div class="filters">' +
    '<input id="q" type="search" placeholder="Search deals, stores, categories…" value="' +
    esc(state.q) +
    '" aria-label="Search deals">' +
    '<select id="category" aria-label="Category">' +
    catOpts +
    "</select>" +
    '<select id="store" aria-label="Store">' +
    storeOpts +
    "</select>" +
    '<select id="minOff" aria-label="Minimum discount">' +
    offOpts +
    "</select>" +
    '<select id="sort" aria-label="Sort">' +
    sortOpts +
    "</select>" +
    "</div>"
  );
}

export function listView(deals, state) {
  const shown = applyFilters(deals, state);
  const totalSave = shown.reduce((s, d) => s + (d.was - d.price), 0);
  const head =
    '<section class="hero">' +
    "<h1>Black Friday, checked deal by deal.</h1>" +
    "<p>" +
    deals.length +
    " real deals from " +
    stores(deals).length +
    " stores, every price read from a named source on 27 November 2026. " +
    "A deal is only listed when its usual price is stated too — so the discount always adds up.</p>" +
    '<p class="hero-stats"><strong>' +
    shown.length +
    (shown.length === 1 ? " deal shown" : " deals shown") +
    "</strong> · " +
    money(totalSave) +
    " total savings across them</p>" +
    "</section>" +
    filterBar(deals, state);
  if (shown.length === 0) {
    return head + '<p class="empty">No deals match those filters. Loosen one and try again.</p>';
  }
  return head + '<div class="grid">' + shown.map(dealCard).join("") + "</div>";
}

export function detailView(deals, id) {
  const d = deals.find((x) => x.id === id);
  if (!d) return '<p class="empty">That deal is not on the board. <a href="#/">Back to all deals</a></p>';
  const v = verdict(d);
  const groups = compareGroups(deals);
  const others = (groups.get(d.title) || []).filter((x) => x.id !== d.id);
  const compare =
    others.length === 0
      ? ""
      : '<section class="compare"><h2>Same product, another store</h2><ul>' +
        others
          .map(
            (o) =>
              "<li><strong>" +
              esc(o.store) +
              ":</strong> " +
              money(o.price) +
              " (was " +
              money(o.was) +
              ") — " +
              (o.price < d.price
                ? "cheaper here by " + money(d.price - o.price)
                : "this page is cheaper by " + money(o.price - d.price)) +
              ' · <a href="#/deal/' +
              esc(o.id) +
              '">see it</a></li>',
          )
          .join("") +
        "</ul></section>";
  return (
    '<article class="detail">' +
    '<p class="back"><a href="#/">← All deals</a></p>' +
    '<div class="card-top"><span class="pct">-' +
    discountPct(d) +
    '%</span><span class="verdict v-' +
    v.key +
    '">' +
    v.label +
    "</span></div>" +
    "<h1>" +
    esc(d.title) +
    "</h1>" +
    '<p class="meta">' +
    esc(d.store) +
    " · " +
    esc(d.category) +
    "</p>" +
    '<p class="prices big"><span class="now">' +
    money(d.price) +
    '</span> <span class="was">' +
    money(d.was) +
    "</span> <span class=\"save\">you save " +
    money(savings(d)) +
    " (" +
    discountPct(d) +
    "%)</span></p>" +
    '<section class="why"><h2>Is it really a deal?</h2><p>' +
    esc(d.evidence) +
    "</p></section>" +
    '<section class="proof"><h2>Where the price was read</h2><p>Sale price ' +
    money(d.price) +
    ", usual price " +
    money(d.was) +
    ", read from <strong>" +
    esc(d.source) +
    "</strong> on " +
    checkDay(d.checked) +
    ".</p></section>" +
    compare +
    '<a class="go big" href="' +
    esc(d.url) +
    '" target="_blank" rel="noopener">Buy it at ' +
    esc(d.store) +
    " →</a>" +
    "</article>"
  );
}
