// Deal Hound's wiring: hash routes, and the list page's search and filters.
// The deals live in data.js, so the site needs no network to run; every
// filter change re-renders from the same data, in the browser, at once.
//
//   #/            the board, with search, filters and sorting
//   #/deal/<id>   one deal, with the check behind it
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { list, deal, missing, rows } from "./views.js";
import { deals } from "./data.js";
import { filterDeals, sortDeals } from "./filters.js";

const app = document.getElementById("app");

const state = { q: "", category: "", store: "", minDiscount: "", verdict: "", sort: "verdict" };

function refreshList() {
  const shown = sortDeals(filterDeals(deals, state), state.sort);
  const grid = document.getElementById("deals");
  const count = document.getElementById("count");
  if (grid) grid.innerHTML = rows(shown);
  if (count) count.textContent = `${shown.length} of ${deals.length} deals`;
}

function wireList() {
  const form = document.getElementById("filters");
  if (!form) return;
  form.addEventListener("input", (event) => {
    const field = event.target;
    if (!field.name) return;
    state[field.name] = field.value;
    refreshList();
  });
  form.addEventListener("change", (event) => {
    const field = event.target;
    if (!field.name) return;
    state[field.name] = field.value;
    refreshList();
  });
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Deal Hound`;
    app.innerHTML = found ? deal(found) : missing();
  } else {
    document.title = "Deal Hound — Real Black Friday deals, checked";
    app.innerHTML = list(state);
    wireList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
