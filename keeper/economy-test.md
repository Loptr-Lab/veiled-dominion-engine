# Keeper Game Economist: test 001

**Status:** synthetic research proposal; no player observations, vendor selection, recruitment or canonical rule changes. The Keeper curates provenance; the Game Economist sets up comparisons and records results, without determining what happened to a real person. PIXIE remains a separate interface, not the Keeper or an adjudicator.

## Question and counterfactual

If reward follows only replay volume, does credit concentrate on the most replayed variant? Does a capped reward for preserving a source and correction change that outcome without making it harder for a participant to leave or for a new creator to enter? Keep all inputs the same between conditions. Do not label clicks as belief, exposure as agreement or narrative attention as cash.

| Synthetic record | Replays | Source and correction both carried through? |
| --- | ---: | --- |
| Clip A | 8 | no |
| Clip B | 2 | yes |

- Replay-only: allocate all ten points proportional to replays. Expected A = 8, B = 2.
- Context rule: allocate four points proportional to replays, plus six points split equally among records with both a verified source and a visible correction. A = 3.2, B = 6.8. If no record qualifies, leave six points unallocated; with zero total replays leave the replay pool unallocated. Count each synthetic record once in the context pool. This rule is only a test harness, not a reward schedule for players.
- Reproduce using integer tenths or an exact fraction before displaying rounded numbers. Reorder the same event list and replay it twice; totals must agree. Duplicate a correction on an already qualifying record; this must not award context twice. The same initial state and inputs should reproduce without a network dependency.
- False-positive check: a wrong-but-linked source must not qualify. In human review, compare independent decisions about the source before scoring a case. Keep corrections attached without exposing personal details or making unverified claims more visible.

## What to measure next, with consent

Start with short sessions that compare the same fictional excerpt under both rules. Counterbalance which condition each person sees first. Before reviewing results, set a stopping rule, a threshold for noticing the source/correction, and a limit on any reduction in task completion or ability to leave. Measure source-following, correction recognition, reward concentration, newcomer participation, voluntary exits and reviewer workload. No telemetry or participant collection is enabled here. A comparison of invented inputs validates arithmetic, not a human effect or real-world transfer.

A separate hosted-table business test records price, the cost to pay staff and accessibility testers, and whether a buyer returns. Never convert these points, views or opens into revenue. Never treat compensation as optional for a commissioned test.

## Infrastructure decision

The historical SpatialOS model distributes simulation state and work across processes. Application rules determine incentives and authority over the game economy. Start with a single authoritative event log and versioned rules. Only consider a distributed implementation after profiling against an agreed load, latency and recovery target. If testing distribution later, compare handoff with a replay of the same event log: no duplicate rewards, no dropped corrections, equivalent final state, and no disclosure of private or hidden state. Keep the data and rules portable. No service, cloud spend or dependency is authorized by this document.

## Record maintenance

Edit evidence.json through the existing contribution workflow. Preserve stable IDs, the public source, date or stated uncertainty, record type, support, limit and last review date. Add a corrections entry referencing the old ID, date, superseded wording and reason. Do not silently replace an interpretation with a fact or post personal data. New metrics must state units, provenance, dates and sample size or label themselves synthetic.
