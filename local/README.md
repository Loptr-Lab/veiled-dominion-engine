# Four-player table · provisional playtest

From the repository root on a case-sensitive filesystem with the .NET 8 SDK, run
`dotnet run --project local -c Release` and visit http://127.0.0.1:5184/ on that computer.
Pass one device clockwise. No login, telemetry, sound, animation or remote storage.
Safe Mode adds stronger outlines. Static changes take 0 ms in both modes. There is no WebGL frame loop.
Check keyboard focus, zoom, VoiceOver announcements and small-screen horizontal scrolling with human testers.

Try G2 sacrifice, M4 to L4, K13 to K12, B4 to C4, then spend the Boon and move D2 to D3.
Compare D2 to D3 on the very first turn. The five adjacent allies cause immediate defeat.
The standard setup makes the opening exceptionally restrictive. Review the every-resolution aura trigger
(§5.1 and §8 versus §6), repeated friendly applications after expiry, and owner-Start expiry before movement.
Rebirth remains immune. No Duet loss rule. Four center cells are blocked per the existing review branch.
Check delivery, checkmate, elimination, promotion, Death captures, castling, en passant and simultaneous wins
remain outside this review. A blocked position may require restart or replay. No automatic draw or pass.

Copy the inspection text before reload. Paste it and choose Replay to restore a position.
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
