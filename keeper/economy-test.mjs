// Run with: node keeper/economy-test.mjs
import assert from "node:assert/strict";

const fixture = [
  { id: "A", replays: 8, sourceVerified: false, correctionVisible: false },
  { id: "B", replays: 2, sourceVerified: true, correctionVisible: true },
];

export function allocate(records, reserve = 0) {
  assert([0, 6].includes(reserve));
  assert.equal(new Set(records.map((row) => row.id)).size, records.length);
  assert(records.every((row) => Number.isSafeInteger(row.replays) && row.replays >= 0));
  const eligible = records.filter((row) => row.sourceVerified && row.correctionVisible);
  const total = records.reduce((sum, row) => sum + row.replays, 0);
  return Object.fromEntries([...records].sort((a,b) => a.id.localeCompare(b.id)).map((row) => {
    const replay = total ? (10 - reserve) * row.replays / total : 0;
    const context = eligible.includes(row) ? reserve / eligible.length : 0;
    return [row.id, { replay, context, points: replay + context }];
  }));
}

const scores = (records, reserve) => Object.values(allocate(records, reserve)).map((row) => row.points);
assert.deepEqual(scores(fixture, 0), [8, 2]);
assert.deepEqual(scores(fixture, 6), [3.2, 6.8]);
assert.deepEqual(allocate([...fixture].reverse(), 6), allocate(fixture, 6));
assert.throws(() => allocate([...fixture, fixture[1]], 6));
assert.deepEqual(scores(fixture.map((r) => ({...r, sourceVerified: false})), 6), [3.2, 0.8]);
assert.deepEqual(scores(fixture.map((r) => ({...r, replays: 0})), 6), [0, 6]);
console.log("Synthetic fixture passed: replay only [8, 2]; context reserve [3.2, 6.8].");
