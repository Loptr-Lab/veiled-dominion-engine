# VEILED DOMINION — Master Game Design Document

## 1. Executive Summary

Veiled Dominion is a four-player chess variant that reimagines the board not as a battlefield of conquest, but as a classroom for the cosmos. The protagonist, Rebirth, is dangerously overpowered. Her challenge is not gaining strength, but mastering temperance. You do not win by destroying the board; you win by learning to exist on it without breaking it.

**Project invariant:** Power becomes mastery through restraint.

**Design question:** Every game teaches you to become more powerful. What if the lesson was the opposite?

The current design target is a four-player game on a 14×14 cross-shaped board. The rules guide is provisional; a stable, ratified game canon has not yet been established. See `docs/CANON_AND_CONTINUITY.md` for source authority and continuity boundaries.

## 2. Core Pillars

- **Asymmetry:** One player, Rebirth, plays by different rules from the three Mortal factions.
- **Restraint as a mechanic:** The most powerful piece on the board is a liability to her own team.
- **Alternative victory:** Leadership/Mercy play provides a non-capturing path to victory.

## 3. Signature Mechanics

- **Radius of Ruin:** Rebirth emits a one-square aura. Affected pieces ending a turn within it become Veiled according to the canonical rulebook.
- **Veiled lifecycle:** Veiling lasts until the start of the affected piece owner's next turn. It is owner-turn-based, not a generic fixed two-turn timer.
- **Sanctuary:** Death provides a one-square protected psychic space where qualifying friendly pieces are shielded from Radius of Ruin.
- **Martyr's Boon:** A voluntary allied sacrifice grants a Boon that can temporarily suppress Rebirth's aura.
- **Soul Reservoir:** Every three friendly pieces in the Graveyard unlocks Rebirth's ability to phase through other pieces.
- **Leadership/Mercy:** Merciful, non-capturing maneuvers earn Leadership Points; the current rulebook sets victory at 10 LP.

Rebirth's stated immunity to Veiling conflicts with the broader loss-of-control direction and with Duet's experimental behavior. The rulebook preserves the current immunity while this remains an explicit unresolved design decision.

## 4. Verified Document Matrix

### Spatial prototype and map transition

Duet's experimental Fog Mode uses elevation on chessboard squares to test how terrain height shapes sight and fog of war. This is an intentional spatial prototype: lessons from the grid can inform a future actual-map, MOBA-style direction for the four-player game. This design intent does not promote Duet's 8×8 layout, elevation values, sight radii, HP combat, attack modifiers, or hidden-information rules into four-player canon; those mechanics remain experimental until separately reviewed and adopted.

### Current game-design documentation

- `docs/CANON_AND_CONTINUITY.md` — source hierarchy, continuity boundaries, cross-repository contract, and unresolved decisions.
- `docs/design/GDD.md` — working four-player design direction and system overview.
- `docs/RULEBOOK_v0.1` — provisional rules guide for the four-player design, including the currently written turn structure and victory conditions; not ratified canon.
- `docs/gameplay/rules.md` — gameplay rules and edge-case documentation; reconcile it through explicit review if it diverges from the rulebook.

### Intended C#/Unity implementation

The repository contains two inconsistent path/casing families:

- Lowercase paths: `src/board/GridTopology.cs`, `src/pieces/BasePiece.cs`, `src/systems/RadiusOfRuin.cs`, and `src/systems/VeiledStateManager.cs`.
- Uppercase paths: `src/Board/BoardCoordinate.cs`, `src/Board/BoardState.cs`, `src/Pieces/Piece.cs`, and `src/Systems/RadiusOfRuinSystem.cs`.

These are distinct paths on case-sensitive systems. Their ownership and intended consolidation must be resolved before implementation work. Documentation must not invent missing files or imply that placeholder architecture is complete.

Unity setup references currently include both `docs/UNITY_INIT.md` and `docs/UNITY_PROJECT_SETUP.md`. Their scopes should be compared before either is merged, renamed, or removed.

### Unrelated TypeScript exercise harness

The root `package.json` identifies the TypeScript package as `veiled-dominion-engine-exercise-harness`. Its `engine.ts`, `types.ts`, `engine.test.ts`, and related files model a six-position, two-owner Ember/Tide/Root/Gale exercise with Burning and Steam effects.

That harness is not the canonical four-player Veiled Dominion engine. Do not implement Radius of Ruin, Sanctuary, Veiling, or other canonical mechanics by extending it, and do not write canonical regression tests against it.

### Online systems and player identity

- `docs/PLAYER_IDENTITY_AND_RANKED_INTEGRATION.md` — planned AT Protocol (`rpg.actor`) identity and ranked-play architecture with server-side competitive authority.
- `src/integration/rpgActor/` and `tests/rpgActorAcceptance.spec.ts` — TypeScript integration work separate from the canonical board engine.

### Experimental repository

`Loptr-Lab/duet-solo-hackathon` is a separate two-player, 8×8, screen-reader-first mechanics experiment. Its fixed two-turn Veil timer, Rebirth loss-of-control rule, tiered promotion, and optional Fog Mode do not set four-player canon unless explicitly promoted.

### Variants and historical material

- `docs/variants/` contains variant concepts and proofs of concept; presence does not grant canonical status.
- `docs/variants/BACK_IN_DERRY.md` and `docs/variants/BACK_IN_DERRY_VARIANT.md` both exist and require an explicit authority decision rather than silent deletion or consolidation.
- Historical blueprints and older rulebooks remain design provenance, not current mechanics.
- Narrative adaptations and the standalone film reinterpretation remain distinct from rules authority.

## 5. World of Games: Learning Arc and Mode Boundaries

### Choose a starting path

The experience is intended to offer different doors rather than force every player through one ladder. These are design paths, not a claim that all modes or quick-start materials are finished.

| Player choice | What it offers | Development status |
| --- | --- | --- |
| Simple start | A short dice game of chance for players who want an easy first round. | The entry point is a design goal; its concise playable rules still need to be written. |
| Cards and resources | The standalone card game, side quests, politics, and deck expression. | Separate mode concept; card rules and resources are not yet a complete ruleset. |
| Strategy play | Explore the current four-player rules guide and test the written board mechanics. | Version 0.1 working guide; decisions remain open and may change. |
| Philosophy and design | Discuss why a rule rewards a behavior, how restraint and asymmetric power should feel, and who benefits from a system. Reading references give this conversation shared language. | Open to players who prefer analysis and discussion; no advanced play credentials required. |

Players should be able to start where they are comfortable, move deeper, or stay with the format they enjoy. The learning arc is an invitation to explore, not a gate or a promise that the underlying canon is settled.


The product direction is a connected world of games that can grow with a player: begin with a simple game of chance using dice, move into cards and resource management, then strategy, and eventually leadership. This is an educational progression across related experiences, not a mandatory release order or a claim that every mode is implemented.

| Experience | Design intent | Status and boundary |
| --- | --- | --- |
| Dice | A low-barrier game of chance that introduces uncertainty and shared resolution. | Direction; exact game and rules remain open. |
| Standalone card game | A Hearthstone-like, expandable game for side quests, political play, and distinct play styles. The many deck types let a player's own deck express point of view, identity, and the privilege or access that shapes it. | Direction; a separate card game, not a rule that all board modes require cards. Collection size or purchase must not become a proxy for authority or a guaranteed competitive advantage. |
| Strategy chess | The four-player asymmetric chess variant documented in `docs/RULEBOOK_v0.1`. | Current canonical baseline. |
| MOBA / leadership | A team-based map experience about coordinating roles, defending objectives, and exercising leadership. | Future mode concept; map, combat, duration, and balance are not specified. |

### Lore, ink, character learning, and spectators

Narrative and gameplay are connected parts of the experience. Lore should make a mechanic matter in the world; mechanics should give the story choices, costs, and consequences. The design is for both active players and people watching a match.

* **For players:** character briefings and optional post-match notes can connect a character's motives to their actual abilities, choices, costs, synergies, and counterplay. Story can help a player understand how to play a character without replacing the rules or claiming that a character's lore changes legal moves.
* **For spectators:** Ink-authored scene or commentary beats can respond to approved match events and explain why a turning point mattered. Replays can pair the mechanical event with the character's point of view, helping viewers follow the match as a story. Spectator presentation must not reveal hidden information to players.
* **For the team:** lore writers, Ink authors, game designers, illustrators, and playtesters should iterate together. Each narrative beat should map to an observable, named game event or an explicitly authored story choice. The game engine remains the authority for rules and state; Ink presents and varies narrative, but does not decide legality, results, or canon by itself.

Inkle's *Heaven's Vault* is a relevant process reference: Inkle describes Ink tracking knowledge and previous choices so that dialogue and story can respond to what a player has learned or missed. Its designers also describe keeping narrative presentation flexible while game code handles systemic behavior. That is an inspiration for a state-linked narrative layer, not a claim that this project has implemented Ink or copied *Heaven's Vault*.

References: [Inkle's *Heaven's Vault* press kit](https://www.inklestudios.com/press/heavensvault/), [Game Developer interview with Inkle's co-founders](https://www.gamedeveloper.com/design/knockin-on-i-heaven-s-vault-i-how-inkle-designed-its-first-3d-game), and the existing [Ink continuity exercise](../../training/NARRATIVE_CONTINUITY_INK.md).

#### The Way Back: two-seat browser playtest

Dominique Devereaux’s original Gods of Mayhem design notes supply three starting constraints: fixed starter cards, a shared failure condition, and three escalating phases. The prototype asks whether new evidence can change the meaning of the same mark. Ink tracks the opening answer and the choice at rebirth; isolated browser rules determine legal actions, pressure, stability and the outcome. The existing four-seat engine and canon are unchanged.

The mark’s wording and the encounter’s balance are provisional. The first playtest question is: “What made you change your mind about the mark, if anything?” Use the [Field Note and playtest entry](https://loptrlab.com/field-notes/when-helping-takes-away-a-turn.html#the-way-back). This test does not use Epic material, record player answers, establish native VoiceOver acceptance, or verify a PDS save.

### Reading lenses for design decisions

The project's [Threshold reading path](../training/threshold.html) already connects selected books to design questions. Use them to help a table discuss choices; they do not set mechanics or ratify canon.

- [*Rules of Play* by Katie Salen and Eric Zimmerman](../training/threshold.html#rules-of-play) offers vocabulary for win conditions, feedback loops, and asymmetric balance.
- [*The Art of Game Design* by Jesse Schell](../training/threshold.html#art-of-game-design) is a systems-design lens for testing whether the cost, reward, and alternatives in Martyr's Boon are clear.
- [*Ancillary Justice* by Ann Leckie](../training/threshold.html#ancillary-justice) offers a narrative lens on identity, power, and restraint. It does not supply game abilities or story canon.

### Fog, elevation, encounters, and movement references

Duet's elevated squares and Fog of War are a spatial prototype. Three-dimensional chess is a reference for thinking about layered positions and how elevation changes sight; it does not select a particular 3D chess ruleset or make Duet's numeric vision rules canonical. For future map movement, Federation Commander and Federation & Empire are reference points for Star Trek-inspired tactical and operational movement. The exact source rules, scale, and adaptation have not been selected. These references are design research, not licenses or copied rules.

When opposing players encounter one another under Fog of War, the intended resolution is a diplomacy exchange. A card frames the available resolution or stakes; a die clarifies uncertainty only when the card does not settle the result. This is a design principle, not yet a complete deterministic procedure: initiative, card timing, permissible outcomes, ties, retreat, and the interaction with movement costs still need definition before implementation or competitive play.

### MOBA direction and promotion boundary

The intended MOBA scenario is a team facing Daughter and Death as the Nexus-like opposing objective. PIXIE and Mortis may be playable defenders, extending the four-against-one premise of *Violet's Revenge*. More than one Queen can make sense in this team mode because heroes and roles are distributed across a team; that is not a change to four-player chess. The current four-player guide describes one Rebirth piece in the Rebirth army and a promotion boundary; these remain working rules that can be reviewed and revised. MOBA hero count, repeated Queens, team composition, and objective rules remain open balance decisions.

### How intentional gaps support the team

A documented open question can be an invitation to contribute: researching a movement reference, proposing a diplomacy procedure, testing a card interaction, or mapping an accessibility need. These bounded gaps are meant to build shared understanding, morale, and a sense of authorship across related projects. They are not undisclosed defects, promises of employment, or a reason to leave player-facing rules vague. Before a mode is playable, its rules must be explicit. Before work begins, contributors need a clear scope, time commitment, publicness, credit choice, and exit path; paid production requires a separate written agreement. See `CONTRIBUTING.md` and the studio mission.

## 6. Business Model, Team, and Live / Work / Play Vision

The commercial question is how a welcoming entry point can support a durable family of experiences. The current hypothesis is a learnable starter experience that opens into optional deeper play, story, and deck-building. Starter access, additional decks, expansions, events, and related creative work are possible product areas to research, not approved prices, revenue forecasts, or launch commitments. The model should keep the basic learning path accessible and make the value of optional purchases legible. Deck ownership can express perspective and privilege inside the fiction; it should not let spending buy team authority, canon control, or a guaranteed win.

The team model follows the same progression as the games: people can enter through a small, bounded task, learn through review and playtesting, take ownership of a system, and grow into coordination or leadership when they choose. Connected repos are intended to build on one another so skills and relationships can develop over time. Collaboration, credit, belonging, and morale are goals in their own right. They do not substitute for wages, and unpaid participation must not be described as a job, promised path to employment, or compensation.

The wider live / work / play vision is to explore rehabilitating property into accessible places where people can live, work, learn, create, and play together. Residents and local participants should help shape the design and governance. No property, financing, rehabilitation, or operating program is claimed to exist as a result of this concept.

Universal basic income is a long-term social vision already stated in the studio mission. It belongs in the conversation about who benefits from productivity, creative work, housing, and community infrastructure. It is not a current payment from Loptr Lab, a project benefit, or compensation for participation. People on fixed incomes and people with circumstances that could qualify them for public support should be able to participate in shaping this work without being asked to disclose private records or assume that participation is financially safe. Any effect on an individual's benefits depends on their own circumstances and applicable program rules; the project does not determine eligibility. This is a design and policy conversation, not benefits, legal, housing, or tax advice.

## 7. Paragon as a Process Reference

Paragon is a reference for creative permission, a mix of team perspectives, learning through player response, and a game designed to grow—not a source of mechanics, characters, assets, or business guarantees. In a 2015 GameSpot interview, executive producer John Wasilczyk described the rare freedom to “make anything,” the team’s mix of action-game and MOBA experience, and the intention to observe how players interacted with the game and adapt it. The useful connection is the development posture: combine different expertise, make the experience understandable, learn from real play, and evolve deliberately. It does not mean Paragon's design or commercial outcome can be transferred to Veiled Dominion.

Reference: [GameSpot interview with John Wasilczyk](https://www.gamespot.com/articles/epic-talks-moving-from-gears-of-war-to-mobas-with-/1100-6432936/).

### Scarlet Nexus as a comparative reference

[Designing the Invisible: What Scarlet Nexus Teaches Us About Building Original IP](https://loptrlab.com/field-notes/designing-the-invisible.html) examines relationship-dependent abilities, differing character perspectives, the studio's evaluation-build process and musical identity. These inform research questions about existing narrative presentation, diplomacy and accessible multimodal cues; they do not authorize new mechanics, hidden-information disclosures, asset reuse or canon changes. See [Bandai Namco Studios' development retrospective](https://www.bandainamcostudios.com/en/behind-the-game/472).

### Cultural authenticity and healthier engagement — comparative review lens (2026-12-15)

Extend the existing Scarlet Nexus comparison, not its mechanics. Preserve culturally specific identities and character agency; treat urban and international settings as lived communities, not racial shorthand or a uniform cyberpunk aesthetic. Ancestral intuition is a narrative/design lens for cultural knowledge and lived experience, not a racial trait, stat or canonical power. PIXIE and Rebirth remain distinct. Ask whether cooperation preserves refusal and autonomy, whether existing mercy/diplomacy paths are understandable, and whether presentation, stopping points, help and sensitive-content options respect player choice and accessibility without revealing hidden state. Review motion, photosensitivity, difficulty and sensitive content against [Xbox Accessibility Guidelines](https://learn.microsoft.com/en-us/xbox/accessibility/guidelines). These are research questions, not new rules, approved features, health outcomes or a release gate. See the expanded [Field Note](../../field-notes/designing-the-invisible.html) for evidence and limitations.

### Spatial simulation and portable identity — comparative reference (December 15, 2026)

DUET's existing elevation/Fog Mode is a bounded spatial-mechanics experiment, not a distributed simulation or MMO. Its visibility, terrain and diplomacy questions can inform the future map-based team mode without promoting DUET's experimental rules into the four-player design. The historical SpatialOS architecture and [Improbable's current MSquared/MML technology](https://www.improbable.io/building) are optional comparative research; not a selected engine or runtime dependency. AT Protocol identity and public discovery records remain separate from authoritative game state, private saves and hidden information. Preserve accessible non-3D play, guest access, culturally specific settings, character autonomy and provider exit. For costs, privacy, rights, portability and acceptance gates see the [existing infrastructure-plan review](https://github.com/ibloud/pixie-device-stewardship/pull/90). No new mechanics, service, dependency or implementation task is authorized.

## 8. Documentation Rules

- Do not silently promote experimental mechanics.
- Do not rewrite historical material as current canon.
- Do not create mechanics merely to make documents align.
- Label contradictions as unresolved design decisions until an authoritative source resolves them.
- Update documentation alongside implementation decisions and add regression coverage only to confirmed game-engine code.

