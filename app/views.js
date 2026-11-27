// The pages: a deal list with working search and filters, and one page per
// deal with the full check behind it. Everything is escaped before it is
// written into the page, so a deal's text can never break the markup.

import { deals, categories, stores, verdictLabels } from "./data.js";
import { discountPct, money, saved, filterDeals, sortDeals, sameCategory } from "./filters.js";

function esc(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function verdictBadge(deal) {
  return `<span class="verdict verdict-${deal.verdict}">${esc(verdictLabels[deal.verdict])}</span>`;
}

function priceLine(deal) {
  return `<p class="prices"><span class="price">${money(deal.price)}</span> <s class="was">${money(deal.was)}</s> <span class="off">-${discountPct(deal)}%</span></p>`;
}

function card(deal) {
  return `<article class="card">
    <a class="card-title" href="#/deal/${deal.id}">${esc(deal.title)}</a>
    <p class="meta">${esc(deal.store)} &middot; ${esc(deal.category)}</p>
    ${priceLine(deal)}
    <p class="save">You save ${money(saved(deal))}</p>
    ${verdictBadge(deal)}
    <p class="checked">Checked ${esc(deal.checked.slice(0, 10))} ${esc(deal.checked.slice(11, 16))} UTC</p>
    <a class="store-link" href="${esc(deal.url)}" target="_blank" rel="noopener">See it at ${esc(deal.store)} &rarr;</a>
  </article>`;
}

export function rows(list) {
  if (list.length === 0) {
    return `<p class="empty">No deals match those filters. Clear the search or loosen a filter to see the full board again.</p>`;
  }
  return list.map(card).join("");
}

export function filterBar(state) {
  const opt = (value, label, current) =>
    `<option value="${esc(value)}"${value === current ? " selected" : ""}>${esc(label)}</option>`;
  return `<form class="filters" id="filters" onsubmit="return false">
    <label>Search <input type="search" name="q" placeholder="Try &ldquo;TV&rdquo; or &ldquo;Sony&rdquo;" value="${esc(state.q || "")}"></label>
    <label>Category <select name="category">
      ${opt("", "All categories", state.category || "")}
      ${categories.map((c) => opt(c, c, state.category || "")).join("")}
    </select></label>
    <label>Store <select name="store">
      ${opt("", "All stores", state.store || "")}
      ${stores.map((s) => opt(s, s, state.store || "")).join("")}
    </select></label>
    <label>Min. discount <select name="minDiscount">
      ${opt("", "Any discount", state.minDiscount || "")}
      ${opt("20", "20% off or more", state.minDiscount || "")}
      ${opt("40", "40% off or more", state.minDiscount || "")}
      ${opt("50", "50% off or more", state.minDiscount || "")}
    </select></label>
    <label>Verdict <select name="verdict">
      ${opt("", "Any verdict", state.verdict || "")}
      ${Object.entries(verdictLabels).map(([v, l]) => opt(v, l, state.verdict || "")).join("")}
    </select></label>
    <label>Sort by <select name="sort">
      ${opt("verdict", "Best verdict first", state.sort || "verdict")}
      ${opt("discount", "Biggest discount", state.sort || "")}
      ${opt("saved", "Most dollars saved", state.sort || "")}
      ${opt("price-low", "Lowest price", state.sort || "")}
      ${opt("price-high", "Highest price", state.sort || "")}
    </select></label>
  </form>`;
}

export function list(state) {
  const shown = sortDeals(filterDeals(deals, state), state.sort || "verdict");
  const newLows = deals.filter((d) => d.verdict === "new-low").length;
  return `<section class="intro">
    <h1>Real Black Friday deals, checked today.</h1>
    <p>${deals.length} deals from ${stores.length} stores, every price read on <strong>27 November 2026</strong>. ${newLows} of them are new lows. Each card says honestly whether the price is really a deal &mdash; and shows the evidence.</p>
  </section>
  ${filterBar(state)}
  <p class="count" id="count">${shown.length} of ${deals.length} deals</p>
  <div class="deals" id="deals">${rows(shown)}</div>`;
}

export function deal(found) {
  const others = sameCategory(deals, found);
  return `<article class="detail">
    <p><a href="#/">&larr; All deals</a></p>
    <h1>${esc(found.title)}</h1>
    <p class="meta">${esc(found.store)} &middot; ${esc(found.category)}</p>
    ${priceLine(found)}
    <p class="save">You save ${money(saved(found))} (${discountPct(found)}% off the usual price of ${money(found.was)}).</p>
    ${verdictBadge(found)}
    <p class="evidence"><strong>Why this verdict:</strong> ${esc(found.evidence)}</p>
    <dl class="facts">
      <dt>Store</dt><dd>${esc(found.store)}</dd>
      <dt>Sale price</dt><dd>${money(found.price)}</dd>
      <dt>Usual price</dt><dd>${money(found.was)}</dd>
      <dt>Discount</dt><dd>${discountPct(found)}% off</dd>
      <dt>Price checked</dt><dd>${esc(found.checked.slice(0, 10))} at ${esc(found.checked.slice(11, 16))} UTC</dd>
      <dt>Where it was read</dt><dd>${esc(found.source)}</dd>
    </dl>
    <p><a class="store-link big" href="${esc(found.url)}" target="_blank" rel="noopener">See it at ${esc(found.store)} &rarr;</a></p>
    <h2>More in ${esc(found.category)}</h2>
    <div class="deals">${rows(others)}</div>
  </article>`;
}

export function missing() {
  return `<p class="empty">That deal is not on the board. <a href="#/">Back to all deals</a>.</p>`;
}
