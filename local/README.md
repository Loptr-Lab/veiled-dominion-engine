# Veiled Dominion playable prototype

Four people share a browser, or one learner can take every turn. The local C# engine validates moves, resolves the aura and tracks Leadership Points. The rules are provisional. There is no public game URL or remote matchmaking.

## Run the table

Install the .NET 8 SDK and Git. Use a case-sensitive filesystem because the repository contains directories that differ only in capitalization. For a fresh copy of the [PR #104 review branch](https://github.com/Loptr-Lab/veiled-dominion-engine/pull/104), run

```sh
git clone --branch review/local-table-11 https://github.com/Loptr-Lab/veiled-dominion-engine.git
cd veiled-dominion-engine
dotnet run --project local -c Release
```

If you already have the review branch, run only the last command from its root. Keep the terminal open and visit `http://127.0.0.1:5184/` in a browser on **that same computer**. Entering that address on a separate iPad points back to the iPad. Press Ctrl+C in the terminal to stop the server.

Pass one device clockwise. No login, telemetry, sound, animation or remote storage.
Safe Mode adds stronger outlines. Static changes take 0 ms in both modes. There is no WebGL frame loop.
Check keyboard focus, zoom, VoiceOver announcements and small-screen horizontal scrolling with human testers.

## Try a first round

North starts at the top. Columns A–N run left to right and rows 1–14 run downward, including the missing corners. Select a piece and then a destination marked ◆. With a keyboard, Tab to the board, use the arrow keys to explore, Enter or Space to select and Escape to cancel.

| Seat | Action | What to check |
| --- | --- | --- |
| North | Select the pawn directly below Rebirth (✦) on G2, then choose **Sacrifice selected piece**. | East moves next. North has 1 Boon, 1 lost ally and 4 of 5 friendly Veils. |
| East | Move M4 to L4. | South moves next. |
| South | Move K13 to K12. | West moves next. |
| West | Move B4 to C4. | North moves again. Its Veils expire, but the running count remains 4. |
| North | Check **Spend a Boon this cycle**, then move D2 to D3. | East moves next. Boons drop to 0 and Ruin stays off until North’s next turn. |

Save the replay before restarting if you want to keep this position. Now choose **Restart match** and move D2 to D3 first. Five nearby allies become Veiled and the Mortals win immediately through The Fall. This contrast shows why restraint matters and why the opening needs playtesting.

## Current limits

The standard setup makes the opening exceptionally restrictive. Review the every-resolution aura trigger
(§5.1 and §8 versus §6), repeated friendly applications after expiry, and owner-Start expiry before movement.
Rebirth remains immune. No Duet loss rule. Four center cells are blocked per the existing review branch.
Check delivery, checkmate, elimination, promotion, Death captures, castling, en passant and simultaneous wins
remain outside this review. A blocked position may require restart or replay. No automatic draw or pass.

## Save and replay

Expand **Inspect or replay** and copy the JSON into a text file before reloading or closing the tab. To restore the position, paste it back into the field and choose **Replay setup and moves**.

## Trace a move

Follow the sacrifice from [the browser controls](wwwroot/table.js) through [the local endpoint](Program.cs) and [table adapter](Table.cs) to [ReviewMatch.Apply](../src/Match/ReviewMatch.cs). Compare the result with the [rotation and replay test](table.test.cjs). The browser displays the engine’s legal destinations. Keep rule changes in the C# engine.

Only right (Death side), history and optional previewSpend control reconstruction. The canonical snapshot
records committed state before the optional spend preview. History uses zero-based row-major indices,
with -1 as sacrifice destination. The local request limit is 4 MiB and 2048 actions.
The server reconstructs ReviewMatch from scratch for each request. Legal highlights use the same validation
and resolution as committed actions. Long histories will cost more time.

Run `node --test local/table.test.cjs` with the server running. Independently run
`dotnet run --project tests/canonical -c Release`. The root Jest exercise has separate intentionally
incomplete starter code. Run the complete Jest command for regression reporting.

Unity guides agree on 2022 LTS and URP. UNITY_INIT specifies 2022.3 and a grey-box scene.
The browser adapter needs neither Unity nor new rendering assets. Keep the lowercase source family
excluded as described in the existing engine review. No decision on licensing or canonical rule disputes.
