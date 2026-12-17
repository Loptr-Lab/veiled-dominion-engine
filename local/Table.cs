using System.Text.Json;
using VeiledDominion.Match;
using VeiledDominion.Board;
using VeiledDominion.Pieces;

sealed class Table(bool right)
{
    readonly ReviewMatch match = new(Setup.Standard(deathOnFirstRook: !right));
    static BoardCoordinate At(int i) => new(i % 14, i / 14);
    static int Id(PieceSnapshot p) => p.Y * 14 + p.X;
    static readonly int[] Tiles = Enumerable.Range(0, 196).Where(i => BoardGeometry.IsValidTile(At(i))).ToArray();
    static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web);
    record State(PieceSnapshot[] Pieces);


    bool Begin(bool spend) =>
        (!spend || match.Apply(new(match.ActivePlayer, ActionKind.SpendBoon)).Accepted)
        && match.Apply(new(match.ActivePlayer, ActionKind.BeginMovement)).Accepted;

    // Only use Dash when ordinary movement cannot reach the empty square.
    PlayerAction Intent(string id, int to)
    {
        if (to == -1) return new(match.ActivePlayer, ActionKind.Sacrifice, id);
        var c = At(to);
        bool dash = match.DashUnlocked && match.MovementRejection(id, c, true) == null && match.MovementRejection(id, c) != null;
        return new(match.ActivePlayer, ActionKind.Move, id, c.X, c.Y, dash);
    }
    public bool Play(PlayerIntent move)
    {
        if (!Tiles.Contains(move.From) || (move.To != -1 && !Tiles.Contains(move.To))) return false;
        var id = match.PieceIdAt(At(move.From));
        return id != null && Begin(move.Spend) && match.Apply(Intent(id, move.To)).Accepted;
    }

    // A fresh instance is reconstructed per request. Preserve the Start snapshot before previewing.
    public object View(Replay input)
    {
        using var document = JsonDocument.Parse(match.Snapshot());
        var canonical = document.RootElement.Clone();
        var state = canonical.Deserialize<State>(Json);
        var pieces = state.Pieces.ToDictionary(Id);
        bool Near(PieceType type, int i) => state.Pieces.Any(p => p.Type == type && Math.Max(Math.Abs(p.X - i % 14), Math.Abs(p.Y - i / 14)) <= 1);
        int tokens = match.Boons;
        bool previewSpend = input.PreviewSpend && tokens > 0 && match.ActivePlayer == 0 && match.Outcome == null;
        var graves = canonical.GetProperty("Graveyard").EnumerateArray().Select(g => g.GetProperty("Owner").GetInt32() + "-" + g.GetProperty("Id").GetString()).ToArray();
        bool live = Begin(previewSpend);
        bool quiet = match.RadiusSuppressed;
        var cells = Tiles.Select(id =>
        {
            pieces.TryGetValue(id, out var p);
            bool mine = live && p?.Owner == match.ActivePlayer;
            bool Legal(int to)
            {
                var action = Intent(p.Id, to);
                if (to != -1 && match.MovementRejection(p.Id, At(to), action.Dash) != null) return false;
                return match.PreviewMovement(action).Accepted;
            }
            return new
            {
                id,
                seat = (int?)p?.Seat,
                type = p?.Type.ToString(),
                veil = p?.Veiled ?? false,
                blocked = BoardGeometry.IsNeutralCenter(At(id)),
                ruin = Near(PieceType.Rebirth, id),
                sanctuary = Near(PieceType.Death, id),
                moves = mine ? Tiles.Where(Legal).ToArray() : Array.Empty<int>(),
                offer = mine && Legal(-1)
            };
        }).ToArray();
        return new
        {
            input.Right,
            input.History,
            canonical,
            turn = (int)match.ActivePlayer,
            points = match.LeadershipPoints,
            tokens,
            previewSpend,
            quiet,
            dash = match.DashUnlocked,
            result = match.Outcome,
            strikes = match.FriendlyVeilingCount,
            graves,
            cells
        };
    }
}
