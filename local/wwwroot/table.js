const $ = (id) => document.getElementById(id),
  names = ["North", "East", "South", "West"];
const suits = ["♥︎ Hearts", "♣︎ Clubs", "♦︎ Diamonds", "♠︎ Spades"];
const domains = ["Restoration", "Fortification", "Intelligence", "Conquest"];
names.forEach((name, i) => {
  const label = document.createElement("span");
  label.className = "n" + i;
  label.textContent = name + " " + "↓←↑→"[i] + " " + suits[i];
  const domain = document.createElement("small");
  domain.textContent = domains[i];
  label.append(domain);
  $("suits").append(label);
});
const mark = {
  King: "K",
  Queen: "Q",
  Knight: "H",
  Pawn: "P",
  Bishop: "B",
  Rook: "R",
  Death: "D",
  Rebirth: "✦",
};
const coord = (i) =>
  String.fromCharCode(65 + (i % 14)) + (1 + Math.floor(i / 14));
let state,
  selected,
  busy = false,
  focusId = 20;
const cells = new Map(),
  say = (s) => ($("message").textContent = s);
function describe(c) {
  return [
    coord(c.id),
    c.blocked ? "Void, blocked" : "",
    c.type
      ? names[c.seat] + " " + (c.type === "King" ? "Leader" : c.type)
      : "empty",
    c.type ? suits[c.seat].slice(2).trim() : "",
    c.veil ? "Veiled" : "",
    c.ruin ? (state.quiet ? "Ruin suppressed" : "Radius of Ruin") : "",
    c.sanctuary ? "Sanctuary" : "",
  ]
    .filter(Boolean)
    .join(", ");
}
function draw() {
  for (const c of state.cells) {
    const b = cells.get(c.id),
      legal = selected?.moves.includes(c.id);
    b.className =
      "n" +
      c.seat +
      (c.seat === state.turn && !state.result ? " active" : "") +
      ((c.id + Math.floor(c.id / 14)) % 2 ? " alt" : "") +
      (legal ? " legal" : "");
    b.replaceChildren();
    const tag = document.createElement("small");
    tag.textContent =
      (c.ruin ? (state.quiet ? "×" : "○") : "") +
      (c.sanctuary ? "+" : "") +
      (c.blocked ? "VOID" : "") +
      (c.veil ? "V" : "") +
      (legal ? "◆" : "");
    if (c.type) {
      const token = document.createElement("span");
      token.className = tag.textContent ? "token marked" : "token";
      token.textContent = names[c.seat][0] + mark[c.type];
      b.append(token);
    }
    b.append(tag);
    b.title = describe(c) + (legal ? ", legal destination" : "");
    b.setAttribute("aria-label", b.title);
    b.setAttribute("aria-pressed", String(c === selected));
  }
  $("offer").disabled = !selected?.offer;
}
function choose(i) {
  if (busy) return;
  if (state.result) return say(state.result);
  const c = state.cells.find((x) => x.id === i);
  if (selected?.moves.includes(i)) return play(i);
  if (c === selected) {
    selected = null;
    say("Selection cleared");
  } else if (c.seat === state.turn) {
    selected = c;
    say(
      describe(c) +
        ". " +
        (c.moves.length
          ? "Legal targets " + c.moves.map(coord).join(", ")
          : "No legal moves") +
        (c.offer ? ". Sacrifice available" : ""),
    );
  } else
    say(
      describe(c) +
        ". Invalid target. Select a " +
        names[state.turn] +
        " piece or a marked target.",
    );
  draw();
}
function play(to) {
  refresh(
    {
      right: state.right,
      history: [
        ...state.history,
        { from: selected.id, to, spend: $("spend").checked },
      ],
    },
    true,
  );
}
async function refresh(input, returnFocus = false) {
  if (busy) return;
  busy = true;
  try {
    const response = await fetch("/table", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    if (!response.ok) throw Error();
    const next = await response.json();
    const previous = state;
    state = next;
    selected = null;
    if (!cells.size) {
      const valid = new Set(state.cells.map((c) => c.id));
      for (let i = 0; i < 196; i++) {
        const b = document.createElement(valid.has(i) ? "button" : "span");
        $("board").append(b);
        if (!valid.has(i)) continue;
        cells.set(i, b);
        b.tabIndex = i === focusId ? 0 : -1;
        b.onclick = () => choose(i);
        b.onfocus = () => {
          cells.get(focusId).tabIndex = -1;
          focusId = i;
          b.tabIndex = 0;
        };
        b.onkeydown = (e) => {
          if (e.key === "Escape") {
            selected = null;
            draw();
            say("Selection cleared");
            return;
          }
          const step = {
            ArrowLeft: -1,
            ArrowRight: 1,
            ArrowUp: -14,
            ArrowDown: 14,
          }[e.key];
          if (!step) return;
          e.preventDefault();
          if (
            Math.abs(step) === 1 &&
            Math.floor(i / 14) !== Math.floor((i + step) / 14)
          )
            return;
          cells.get(i + step)?.focus();
        };
      }
    }
    $("data").value = JSON.stringify(state, null, 2);
    $("badge").className = "n" + state.turn;
    $("badge").textContent = state.result
      ? "Match ended"
      : suits[state.turn] + " · " + domains[state.turn];
    $("badge").hidden = false;
    $("turn").textContent =
      state.result ||
      names[state.turn] + " to move" + (state.check ? " · Check" : "");
    $("score").textContent =
      "Leadership " +
      state.points +
      "/10 · Friendly Veils " +
      state.strikes +
      "/5 · Boons " +
      state.tokens +
      " · Ruin " +
      (state.quiet ? "off ×" : "on") +
      " · Reservoir " +
      state.graves.filter((g) => g.startsWith("0-")).length +
      " · Dash " +
      (state.dash ? "ready" : "locked") +
      " · Lost " +
      state.graves.length;
    $("spend").checked = !!state.previewSpend;
    $("spend").disabled = !!state.result || !!state.turn || !state.tokens;
    draw();
    const m = state.history.at(-1);
    const action = m
      ? coord(m.from) +
        (m.to < 0 ? " sacrificed" : " to " + coord(m.to)) +
        (previous && state.graves.length > previous.graves.length
          ? " · lost " + state.graves.at(-1)
          : "")
      : "Select a piece";
    say(action + ". " + $("turn").textContent + ". " + $("score").textContent);
    if (returnFocus) cells.get(focusId).focus();
  } catch {
    say("Unable to load match. Check the local server and replay moves.");
  } finally {
    busy = false;
  }
}
$("spend").onchange = () =>
  refresh({
    right: state.right,
    history: state.history,
    previewSpend: $("spend").checked,
  });
$("offer").onclick = () => play(-1);
$("reset").onclick = () =>
  refresh({ right: !!$("side").selectedIndex, history: [] });
$("load").onclick = () => {
  try {
    refresh(JSON.parse($("data").value));
  } catch {
    say("Invalid replay JSON");
  }
};
$("safe").onchange = () =>
  document.body.classList.toggle("bold", $("safe").checked);
$("safe").onchange();
$("reset").click();
