# Veiled Dominion Engine

## Repository instructions and contribution entry

Start with [AGENTS.md](AGENTS.md), explicitly read the
[shared ecosystem instructions](https://github.com/ibloud/ibloud.github.io/blob/main/docs/ECOSYSTEM_INSTRUCTIONS.md), then follow the local sources and existing
issues/PRs identified there. Portfolio PR #59 merged the shared instructions. Read current main.
A link does not load instructions automatically. Project-specific canon, privacy,
security, licensing and release gates remain in this repository.


## Loptr Lab mission and participation

Loptr Lab is a pre-seed, people-over-profit, accessibility-first venture working toward a self-sustaining model within a capitalist economy. Money sustains the work; meaningful change for people is its purpose. We accept funding only on terms that keep people and accessibility first. Our long-term vision includes universal basic income. We aim to bring change to life and leave a transparent record of what we tried, what worked, and what failed so others can carry it forward. This mission governs our projects, funding decisions, and partnerships; it is not a temporary marketing position.

Current open review and contribution opportunities are voluntary and unpaid. Before work begins, agree in writing on scope, time, what will be public, credit preferences, and an exit path. You can stop at any point. Participation does not promise employment, ownership, revenue share, academic credit, or future pay. Any paid commission or other formal arrangement requires a separate signed agreement before work begins. External assistance or benefits belong to the participant and are not compensation from Loptr Lab.

Financial support is optional and sustains infrastructure, maintenance, accessibility work, and documented development. Paying does not buy contributor status, canon authority, approvals, ownership, or employment. Participation and accessibility are not sponsorship rewards. Project-specific licenses and existing signed agreements continue to apply.

[Full mission and participation terms](https://github.com/ibloud/ibloud.github.io/blob/main/MISSION.md).


Veiled Dominion is a 4-player chess variant that reimagines the board not as a battlefield of conquest, but as a classroom for restraint. One player controls **Rebirth**, a piece dangerously overpowered by standard rules. The other three must cooperate—without a formal alliance—to suppress her by mastering restraint.

**Playable local prototype · v0.1** — Four players can take turns in one browser on a computer running the C# engine. The [review build in PR #104](https://github.com/Loptr-Lab/veiled-dominion-engine/pull/104) supports local playtesting. There is no public play link or online multiplayer.

- **Learners** can [try a first round](local/README.md#try-a-first-round) and see how a sacrifice changes the outcome. One person can play all four seats.
- **Developers** can [trace a move and run the checks](local/README.md#trace-a-move). The prototype runs independently of Unity, DUET and the Training exercises.

**Creative lineage:** Veiled Dominion is original IP with a documented development
history. [`docs/CREATIVE_LINEAGE.md`](./docs/CREATIVE_LINEAGE.md) explains how
earlier narrative experiments contributed transferable design questions without
transferring third-party expression or overriding this repository's canon.

---

## PIXIE

**P.I.X.I.E. — Paraconsistent Inclusive Xenodochial Intuitive Ecstatic** is a cross-project Loptr Lab interface and stewardship layer. Veiled Dominion is one receiving production context in which PIXIE may be presented; this repository does not make the game engine the sole canonical home or owner of PIXIE. PIXIE is an ethical, accessibility-oriented presentation and mediation presence: she can help a person encounter, navigate, hear, and engage with the work without deciding what the work means or making choices on the player's behalf.

PIXIE is **not Rebirth**, and PIXIE is not the Keeper. The Keeper/archive and PIXIE/interface have distinct functions. Individual prototypes may expose PIXIE capabilities differently; those implementation choices do not create a new character identity or rewrite narrative canon.

Current review surface: [`50 Ways to Leave Another`](./50-ways.html). Its browser prototype includes an opt-in PIXIE reader using the browser's available speech synthesis. This is a review implementation, not a claim that the full PIXIE runtime is complete.

See [`docs/interactive/PIXIE_50_WAYS_INTEGRATION.md`](./docs/interactive/PIXIE_50_WAYS_INTEGRATION.md) and [`docs/CANON_AND_CONTINUITY.md`](./docs/CANON_AND_CONTINUITY.md) for the current boundary and continuity rules.

---

## Documentation

The [original tarot hero experiment](./docs/contracts/original-tarot-experiment.md) is a separate, documentation-only design track for original characters, build choices and consequential stories. It does not change the four-player rules or claim a playable hero-card runtime.

See [`docs/CANON_AND_CONTINUITY.md`](./docs/CANON_AND_CONTINUITY.md) for canon, continuity, reinterpretation, and IP boundaries.

See [`docs/interactive/PIXIE_50_WAYS_INTEGRATION.md`](./docs/interactive/PIXIE_50_WAYS_INTEGRATION.md) for the current PIXIE review integration and accessibility boundary.

---

## Local Development Quick Start

### Play locally with .NET 8

Follow the [setup instructions](local/README.md#run-the-table) to start the browser table. The commands below check the engine without opening the board.

The canonical C# review core now builds headlessly with .NET 8; it is a restricted engine review, **not yet a complete match client**. See [the implementation review](docs/CANONICAL_ENGINE_REVIEW.md) for source ownership, unresolved rules, reproducible scenarios, and limitations.

```bash
dotnet build src/VeiledDominion.Core.csproj
dotnet run --project tests/canonical/VeiledDominion.Regression.csproj
```

### Separate TypeScript exercise

The TypeScript/Jest exercise below remains unrelated to canonical gameplay. Its deliberately unfinished stubs are not C# engine verification.

#### Prerequisites
- Node.js 20+
- npm 10+

#### Bootstrap
```bash
npm ci
```

#### Verify locally
```bash
npm run typecheck
npm test
```

### Optional devcontainer workflow
1. Open the repo in VS Code.
2. Reopen in Dev Container.
3. The container runs `npm ci` automatically.

### Environment variables
No environment variables are required for local test runs right now. If needed later, copy `.env.example` to `.env`.

---

## This Is the Game Repo

This repository is the actual **Veiled Dominion game engine** (C#/.NET, Unity) — game design, rules, and architecture.

If you're looking for the **candidate coding exercise** (TypeScript, used for hiring and VRS-supported training), that's a separate, self-contained repo: **[github.com/Loptr-Lab/training](https://github.com/Loptr-Lab/training)**.

---

## Core Mechanics

- **The Radius of Ruin** — Rebirth emits a 1-square aura. Any piece that ends its turn within it becomes *Veiled*: stripped to pawn-level movement for one turn.
- **The Sanctuary** — Death, Rebirth's mentor, provides a 1-square safe zone immune to the aura.
- **Martyr's Boon** — sacrificing an ally grants a token that can disable the aura for a turn.
- **The Soul Reservoir** — every 3 friendly pieces lost unlocks Rebirth's ability to phase through other pieces.
- **Victory** is possible three ways: standard checkmate, Rebirth reaching 10 Leadership Points through merciful (non-capturing) play, or the Mortal Factions winning collectively if Rebirth Veils 5 of her own pieces.

Full rules: [`RULEBOOK_v0.1`](./docs/RULEBOOK_v0.1). Full design doc: [`docs/design/GDD.md`](./docs/design/GDD.md).

---

## Accessibility

Veiled Dominion's visual identity relies on extreme contrast (void-black vs. amber glow), which creates real risk for photosensitive and vestibular-sensitive players if not engineered carefully. We're building accessibility-first:

- [`docs/ENGINE_ACCESSIBILITY_A11Y_PARADOX.md`](./docs/ENGINE_ACCESSIBILITY_A11Y_PARADOX.md) — rendering/temporal-safety rules
- [`docs/ENGINE_ACCESSIBILITY_AUDIO_AURA.md`](./docs/ENGINE_ACCESSIBILITY_AUDIO_AURA.md) — non-visual play design for blind/low-vision players
- [`docs/ACCESSIBILITY_GRANT_POSITIONING.md`](./docs/ACCESSIBILITY_GRANT_POSITIONING.md) — current build status against these specs
- [`docs/interactive/PIXIE_50_WAYS_INTEGRATION.md`](./docs/interactive/PIXIE_50_WAYS_INTEGRATION.md) — current PIXIE reader/accessibility review surface

These docs track implementation status honestly (planned vs. built) — check there before assuming any given accessibility feature is live.

---

## Community

This project follows a [Code of Conduct](./CODE_OF_CONDUCT.md). See [`SECURITY.md`](./SECURITY.md) to report a vulnerability.

## Contributing

See [`CONTRIBUTING.md`](./CONTRIBUTING.md) for engine contribution guidelines and [`docs/CONTRIBUTOR_SKILLSET_AND_RESOURCES.md`](./docs/CONTRIBUTOR_SKILLSET_AND_RESOURCES.md) for the skills and arc you'll need.

Interested in contributing but new to the codebase? The [training curriculum](https://github.com/Loptr-Lab/training) is a structured on-ramp, including a hands-on graded exercise that mirrors this engine's architecture.

For narrative, archival, research, accessibility, production, and rights work
across the wider practice, see the
[Loptr Lab ecosystem collaboration pathways](https://ibloud.github.io/collaborate/).

---

### New to open source?
Start with the [Loptr-Lab/training](https://github.com/Loptr-Lab/training) repo — a self-contained TypeScript exercise built as a proxy for real engine work. Complete it before opening a PR here.

---

## Support

Loptr Lab is an independent creative studio. If you'd like to support this project's development: see [`SPONSORS.md`](./docs/SPONSORS.md) and [`SPONSORSHIP_STRATEGY.md`](./docs/SPONSORSHIP_STRATEGY.md), or [become a sponsor](https://github.com/sponsors/Loptr-Lab).

---

## License and fan forks

Software is MIT-licensed; original rules, narrative, documentation, and original art are CC BY-NC-SA 4.0. Loptr Lab names and marks are reserved. See [LICENSE.md](./LICENSE.md) and [FAN_FORK_GUIDE.md](./FAN_FORK_GUIDE.md) before redistributing or publishing a fork.

## 📬 Contact

Direct pull requests, design manifestos, or structural inquiries to:

**<questions@loptrlab.com>** *(Include links to your portfolio or repository footprints. We respect the craft.)*

**Audio:** [Returning to the Void (Paragon Homage)](https://audius.co/baphometrix/returning-to-the-void-paragon-homage-15668) — the original 2019 teaser built from Epic's audio assets.
