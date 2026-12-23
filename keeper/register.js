"use strict";
const form = document.getElementById("record-filter");
const query = document.getElementById("query");
const category = document.getElementById("theme");
const status = document.getElementById("register-status");
const list = document.getElementById("records");

function node(tag, value) {
  const element = document.createElement(tag);
  if (value !== undefined) element.textContent = value;
  return element;
}
function show(records, term = "", theme = "") {
  const words = term.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = records.filter((row) => {
    const searchable = Object.values(row).join(" ").toLowerCase();
    return (!theme || row.theme === theme) && words.every((word) => searchable.includes(word));
  });
  const elements = matches.map((row) => {
    const item = node("li");
    const heading = node("h3", row.id + " · " + row.title);
    const source = node("a", row.source);
    const url = new URL(row.url, location.href);
    if (url.protocol === "https:" || url.origin === location.origin && url.protocol === "http:") source.href = url.href;
    const link = node("a", "Link to " + row.id);
    link.href = "#" + row.id;
    item.id = row.id;
    item.append(heading, node("p", row.status + " · " + row.theme + " · " + row.date), source,
      node("p", "Supports: " + row.supports), node("p", "Does not establish: " + row.limit),
      node("p", "Last reviewed: " + row.lastReviewed), link);
    return item;
  });
  list.replaceChildren(...elements);
  status.textContent = matches.length + (matches.length === 1 ? " record" : " records") + " shown.";
}
fetch("evidence.json")
  .then((response) => {
    if (!response.ok) throw new Error("Record download failed");
    return response.json();
  })
  .then(({ records }) => {
    for (const theme of [...new Set(records.map((row) => row.theme))]) {
      const option = node("option", theme);
      option.value = theme;
      category.append(option);
    }
    form.hidden = false;
    show(records);
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target && list.contains(target)) target.scrollIntoView();
    }
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      show(records, query.value, category.value);
    });
    form.addEventListener("reset", () => show(records));
  })
  .catch(() => { status.textContent = "The register could not load. Open the versioned JSON above."; });
