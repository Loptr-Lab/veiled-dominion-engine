"use strict";
const byId = (id) => document.getElementById(id);
const controls = byId("lesson-controls");
const choices = byId("lesson-choices");
const button = byId("lesson-play");
const preview = byId("lesson-preview");
const result = byId("lesson-result");
const replay = byId("lesson-replay");
const error = byId("lesson-error");
let moves = [];
let selected;
let playing = false;

function describe(value, committed) {
  const allies = value.allies.map(({ square, inRange, sanctuary, veiled }) => {
    const name = "The ally on " + square;
    if (veiled) return name + (committed ? " is" : " would be") +
      " Veiled until North’s next turn begins and has only pawn-level movement in the meantime.";
    if (inRange && sanctuary && !value.ruinSuppressed)
      return name + (committed ? " is" : " would be") + " protected by Death’s Sanctuary.";
    if (!inRange) return name + " is outside the new Radius of Ruin.";
    return name + (committed ? " is" : " would be") +
      " unaffected because the Boon quiets the Radius of Ruin.";
  }).join(" ");
  const boon = value.remainingBoons === 0 ?
    (committed ? "One Boon was spent." : "This would spend one Boon.") +
      " Ruin stays quiet until Rebirth’s next turn begins." :
    committed ? "No Boon spent; one remains." : "No Boon would be spent; one would remain.";
  return allies + " " + boon + (committed ? " " + (value.outcome || "The match continues; The Fall did not trigger.") : "");
}

function choose(id) {
  selected = moves.find((move) => move.id === id);
  if (!selected) return;
  preview.textContent = describe(selected, false);
  result.textContent = "No move played.";
  replay.hidden = true;
  button.disabled = false;
}

async function get(url) {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error("Lesson not available");
  return response.json();
}

button.addEventListener("click", async () => {
  if (!selected || playing) return;
  playing = true;
  error.textContent = "";
  // Keep the button focused and available to retry on failure. Prevent concurrent
  // submissions in code and keep the selected choice stable until the result arrives.
  for (const input of choices.querySelectorAll("input")) input.disabled = true;
  try {
    const params = new URLSearchParams({ choice: selected.id });
    const value = await get("lesson-state?" + params);
    result.textContent = value.label + ". " + describe(value, true);
    replay.href = "lesson.html?" + params;
    replay.hidden = false;
  } catch {
    error.textContent = "The move could not be played. Check the local server and try again.";
  } finally {
    for (const input of choices.querySelectorAll("input")) input.disabled = false;
    playing = false;
  }
});

async function start() {
  try {
    const data = await get("lesson-state");
    moves = data.choices;
    for (const move of moves) {
      const row = document.createElement("p");
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = "lesson-move";
      input.value = move.id;
      input.addEventListener("change", () => choose(move.id));
      label.append(input, " " + move.label);
      row.append(label);
      choices.append(row);
    }
    controls.hidden = false;
    const saved = new URLSearchParams(location.search).get("choice");
    if (saved !== null) {
      const input = Array.from(choices.querySelectorAll("input")).find((candidate) => candidate.value === saved);
      if (!input) {
        error.textContent = "This replay choice is unavailable. Choose a move to start again.";
        return;
      }
      input.checked = true;
      choose(saved);
      button.click();
    }
  } catch {
    error.textContent = "The lesson could not be loaded. Start the local C# table and reload.";
  }
}
start();
