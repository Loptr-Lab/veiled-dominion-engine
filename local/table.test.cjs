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
