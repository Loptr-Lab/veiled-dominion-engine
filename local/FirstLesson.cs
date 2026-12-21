#nullable enable
using System.Text.Json;
using VeiledDominion.Board;
using VeiledDominion.Match;
using VeiledDominion.Pieces;

// Teaching fixture only. All four seats, movement, sanctuary, costs, and replay
// use ReviewMatch. The standard opening and its disagreements are unchanged.
static class FirstLesson
{
    static readonly Step[] Setup =
    [
        new(Faction.Rebirth, ActionKind.Sacrifice, "north-reserve"),
        new(Faction.MortalFactionA, ActionKind.Move, "east-leader", 12, 7),
        new(Faction.MortalFactionB, ActionKind.Move, "south-leader", 7, 11),
        new(Faction.MortalFactionC, ActionKind.Move, "west-leader", 1, 9)
    ];
    static readonly (string Id, string Label, Step Step)[] Choices =
    [
        ("advance", "Advance from E4 to F5", new(Faction.Rebirth, ActionKind.Move, "rebirth", 5, 4)),
        ("sanctuary", "Move from E4 to F4 instead", new(Faction.Rebirth, ActionKind.Move, "rebirth", 5, 3)),
        ("boon", "Spend one Boon and advance from E4 to F5", new(Faction.Rebirth, ActionKind.Move, "rebirth", 5, 4, true))
    ];

    internal record Step(Faction Player, ActionKind Kind, string Piece, int X = 0, int Y = 0, bool Spend = false);
    internal record Ally(string Square, bool InRange, bool Sanctuary, bool Veiled);

    static ChessPiece Piece(string id, PieceType type, Faction owner, Seat seat, int x, int y) =>
        new(id, type, owner, seat, new BoardCoordinate(x, y));

    static ReviewMatch NewMatch() => new([
        Piece("north-leader", PieceType.King, Faction.Rebirth, Seat.North, 10, 0),
        Piece("rebirth", PieceType.Rebirth, Faction.Rebirth, Seat.North, 4, 3),
        Piece("death", PieceType.Death, Faction.Rebirth, Seat.North, 7, 2),
        Piece("north-reserve", PieceType.Pawn, Faction.Rebirth, Seat.North, 3, 1),
        Piece("north-pawn", PieceType.Pawn, Faction.Rebirth, Seat.North, 6, 3),
        Piece("north-knight", PieceType.Knight, Faction.Rebirth, Seat.North, 6, 5),
        Piece("east-leader", PieceType.King, Faction.MortalFactionA, Seat.East, 12, 6),
        Piece("south-leader", PieceType.King, Faction.MortalFactionB, Seat.South, 7, 12),
        Piece("west-leader", PieceType.King, Faction.MortalFactionC, Seat.West, 1, 8)
    ]);

    static void Accept(ReviewMatch match, PlayerAction action)
    {
        var result = match.Apply(action);
        if (!result.Accepted)
            throw new InvalidOperationException($"Lesson fixture rejected {action.Kind}: {result.Reason}");
    }

    static ReviewMatch Replay(Step? ending = null)
    {
        var match = NewMatch();
        foreach (var m in ending == null ? Setup.AsEnumerable() : Setup.Append(ending))
        {
            if (m.Spend) Accept(match, new(m.Player, ActionKind.SpendBoon));
            Accept(match, new(m.Player, ActionKind.BeginMovement));
            Accept(match, new(m.Player, m.Kind, m.Piece, m.X, m.Y));
        }
        return match;
    }

    static JsonElement Read(ReviewMatch match)
    {
        using var doc = JsonDocument.Parse(match.Snapshot());
        return doc.RootElement.Clone();
    }

    static Ally[] Impact(JsonElement snapshot)
    {
        var pieces = snapshot.GetProperty("Pieces").Deserialize<PieceSnapshot[]>()!;
        var rebirth = pieces.Single(p => p.Type == PieceType.Rebirth);
        return pieces
            .Where(p => p.Id is "north-pawn" or "north-knight")
            .OrderBy(p => p.Y)
            .Select(p => new Ally(
                $"{(char)('A' + p.X)}{p.Y + 1}", Math.Max(Math.Abs(p.X - rebirth.X), Math.Abs(p.Y - rebirth.Y)) <= 1,
                p.Sanctuary, p.Veiled)).ToArray();
    }

    public static object Start()
    {
        var match = Replay();
        return new {
            boons = match.Boons, turn = match.TurnNumber,
            sacrificed = "North pawn at D2",
            choices = Choices.Select(c => {
                var preview = Replay(c.Step);
                return new { c.Id, c.Label, allies = Impact(Read(preview)), remainingBoons = preview.Boons,
                    ruinSuppressed = preview.RadiusSuppressed };
            }).ToArray()
        };
    }

    public static object? Result(string choice)
    {
        var c = Choices.FirstOrDefault(c => c.Id == choice);
        if (c.Step == null) return null;
        var match = Replay(c.Step);
        var snapshot = Read(match);
        return new { c.Id, c.Label, allies = Impact(snapshot), remainingBoons = match.Boons,
            ruinSuppressed = match.RadiusSuppressed, outcome = match.Outcome, snapshot };
    }
}
