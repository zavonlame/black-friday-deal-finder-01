// Boot: hash routing (#/ and #/deal/<id>), filter events, and the
// first render. Everything runs from local files — no fetch, no network.

import { deals } from "./deals.js";
import { listView, detailView } from "./render.js";

const root = document.getElementById("app");

const state = { q: "", category: "all", store: "all", minOff: 0, sort: "best-deal" };

function render() {
  const hash = location.hash || "#/";
  if (hash.startsWith("#/deal/")) {
    root.innerHTML = detailView(deals, decodeURIComponent(hash.slice(7)));
    window.scrollTo(0, 0);
    return;
  }
  root.innerHTML = listView(deals, state);
  wireFilters();
}

function wireFilters() {
  const q = document.getElementById("q");
  const category = document.getElementById("category");
  const store = document.getElementById("store");
  const minOff = document.getElementById("minOff");
  const sort = document.getElementById("sort");
  if (!q) return;
  q.addEventListener("input", () => {
    state.q = q.value;
    root.innerHTML = listView(deals, state);
    wireFilters();
    const again = document.getElementById("q");
    again.focus();
    again.setSelectionRange(again.value.length, again.value.length);
  });
  category.addEventListener("change", () => {
    state.category = category.value;
    render();
  });
  store.addEventListener("change", () => {
    state.store = store.value;
    render();
  });
  minOff.addEventListener("change", () => {
    state.minOff = Number(minOff.value);
    render();
  });
  sort.addEventListener("change", () => {
    state.sort = sort.value;
    render();
  });
}

window.addEventListener("hashchange", render);
render();
