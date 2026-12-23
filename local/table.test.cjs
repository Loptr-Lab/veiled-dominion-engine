const test = require("node:test");
const assert = require("node:assert/strict");
async function table(history, extra = {}, expected = 200) {
  const response = await fetch("http://127.0.0.1:5184/table", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ history, ...extra }),
  });
  assert.equal(response.status, expected);
  if (expected === 200) return response.json();
}
test("board, Death choice and invalid actions", async () => {
  const start = await table([]);
  assert.equal(start.cells.length, 160);
  assert.equal(start.cells.filter((c) => c.blocked).length, 4);
  assert.equal(start.cells.filter((c) => c.type).length, 64);
  assert.equal(start.cells[0].type, "Death");
  assert.equal((await table([], { right: true })).cells[7].type, "Death");
  await table([{ from: 3, to: 4 }], {}, 400);
  await table([{ from: 20, to: -1, spend: true }], {}, 400);
});
test("full rotation, preview purity, cycle suppression and replay", async () => {
  const cycle = [
    [20, -1],
    [54, 53],
    [178, 164],
    [43, 44],
  ].map(([from, to]) => ({ from, to }));
  const start = await table(cycle);
  assert.equal(start.turn, 0);
  assert.equal(start.strikes, 4);
  const preview = await table(cycle, { previewSpend: true });
  assert.deepEqual(start.canonical, preview.canonical);
  assert.ok(preview.cells.find((c) => c.id === 17).moves.includes(31));
  const played = await table([...cycle, { from: 17, to: 31, spend: true }]);
  assert.ok(played.quiet);
  assert.equal(played.tokens, 0);
  assert.deepEqual(await table(played.history), played);
});
test("The Fall ends the match", async () => {
  const opening = { from: 17, to: 31 };
  assert.match((await table([opening])).result, /Fall/);
  await table([opening, { from: 54, to: 53 }], {}, 400);
});

async function lesson(choice, status = 200) {
  const url = new URL("http://127.0.0.1:5184/lesson-state");
  if (choice !== undefined) url.searchParams.set("choice", choice);
  const response = await fetch(url);
  assert.equal(response.status, status);
  if (status === 200) return response.json();
}
test("first lesson replays three legal choices from the same earned-Boon setup", async () => {
  const entry = await lesson();
  assert.equal(entry.boons, 1);
  assert.equal(entry.turn, 5);
  assert.equal(entry.sacrificed, "North pawn at D2");
  assert.deepEqual(entry.choices.map((c) => c.id), ["advance", "sanctuary", "boon"]);
  const impact = [
    [[true, true, false], [true, false, true]],
    [[true, true, false], [false, false, false]],
    [[true, true, false], [true, false, false]],
  ];
  const outcomes = [];
  for (const [i, option] of entry.choices.entries()) {
    const outcome = await lesson(option.id);
    outcomes.push(outcome);
    assert.equal(outcome.id, option.id);
    assert.equal(outcome.outcome, null);
    assert.equal(outcome.snapshot.TurnNumber, 6);
    assert.deepEqual(outcome.snapshot.Graveyard.map((p) => p.Id), ["north-reserve"]);
    assert.equal(outcome.snapshot.Actions.filter((a) => a.Kind === 3).length, i === 2 ? 1 : 0);
    assert.equal(outcome.remainingBoons, i === 2 ? 0 : 1);
    assert.equal(outcome.ruinSuppressed, i === 2);
    assert.deepEqual(outcome.allies, option.allies);
    assert.deepEqual(outcome.allies.map((a) => [a.inRange, a.sanctuary, a.veiled]), impact[i]);
    assert.deepEqual(await lesson(option.id), outcome);
  }
  assert.deepEqual(outcomes[0].snapshot.Actions.slice(0, 8), outcomes[1].snapshot.Actions.slice(0, 8));
  assert.deepEqual(outcomes[0].snapshot.Actions.slice(0, 8), outcomes[2].snapshot.Actions.slice(0, 8));
  await lesson("not-offered", 400);
  assert.deepEqual(await lesson(), entry);
});
test("first lesson keeps navigation and text alternatives in the existing local site", async () => {
  for (const [path, checks] of [
    ["/", [/lesson\.html/]],
    ["/lesson.html", [/href="table\.css"/, /<legend>Choose Rebirth/, /id="lesson-preview" role="status"/, /id="lesson-result" role="status"/, /noscript/]],
    ["/lesson.js", [/lesson-state/, /textContent/, /input\.type = "radio"/]],
  ]) {
    const response = await fetch("http://127.0.0.1:5184" + path);
    assert.equal(response.status, 200);
    const content = await response.text();
    for (const check of checks) assert.match(content, check);
  }
});
