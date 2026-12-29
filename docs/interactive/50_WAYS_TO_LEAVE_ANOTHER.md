# 50 Ways to Leave Another — Interactive Narrative Blueprint

> **MASTERCLASS REVIEW NOTICE**
>
> This is a creative/educational prototype prepared for discussion and critique. It is **not a finished game, commercial release, legal opinion, or production commitment**. The interactive structure, story relationship, terminology, and implementation choices are intentionally subject to review and revision.
>
> **Rights note:** References to characters, stories, music, performers, third-party materials, or interactive/AI uses should not be read as a representation that all production rights have been cleared. Rights clearance and chain-of-title review are production gates. This document is not legal advice.
>
> **AI-use note:** AI tools assisted with organization, implementation, and documentation. The repository's [`AI_USAGE.md`](../../AI_USAGE.md) describes that use. The underlying characters, story, philosophy, and worldbuilding are identified there as pre-existing creative work.

## Purpose

This document establishes the first implementation layer for **50 Ways to Leave Another** as a successor/expansion narrative inside the Veiled Dominion ecosystem.

The prototype is deliberately small. It demonstrates a narrative model in which player choices alter persistent state and therefore change the meaning of later scenes, rather than merely selecting isolated alternate endings.

## Canonical relationship to Veiled Dominion

The Lady Violet/Sebastien arc asks:

> Who gets to decide my life?

Veiled Dominion expands that question to:

> Who gets to decide the rules?

50 Ways to Leave Another advances it to:

> What happens when people decide they do not have to stay?

The project should therefore be treated as a **successor/expansion story** unless later canon establishes a direct continuation with the same protagonists.

## Prototype principles

1. **Persistent state over branch-count.** Choices change variables that survive recombination.
2. **Convergence is intentional.** Branches can return to shared scenes while preserving their consequences.
3. **Meaning changes, not just endings.** The same line, person, or location can read differently depending on prior choices.
4. **Agency is the mechanic.** The player should repeatedly confront whether they are choosing, complying, rescuing, possessing, escaping, or redefining the rules.
5. **No false choice architecture.** If two choices produce the same state and meaning, they should normally be collapsed.

## First playable slice

The first slice uses Violet and Sebastien as the canonical bridge. It begins at the airship encounter, tests three different approaches to agency, then reconverges at the moment the ship rises.

The player tracks:

- `trust` — willingness to believe or understand another person.
- `freedom` — willingness to act outside an assigned role.
- `control` — tendency to impose an outcome on another person.

The important design move is that **control is not simply a bad-ending meter**. It is a narrative condition that changes later interpretation.

## Design reference decision — Violet and The Nebuchadnezzar (26 December 2026)

**Chosen approach for review:** keep the present Ink/branching narrative, use Fate Condensed as the proposed tabletop rules vocabulary for Violet's future bridge exercise, and use the Fate Accessibility Toolkit as a separate accessibility reference. The live prototype has not implemented Fate or a ship simulator.

| Reference | Why it fits this particular story | Boundary |
| --- | --- | --- |
| [Fate Condensed](https://fate-srd.com/fate-condensed) | A compact, flexible narrative RPG framework makes character motivations, relationships, temporary complications and trade-offs part of play rather than relying on combat or a fixed class. This suits a scene where Violet already has agency and the question is who decides the next step. | Selected for a proposed paper/accessible bridge exercise, not installed as runtime or new Veiled Dominion canon. Do not claim Fate mechanics are implemented. |
| [Fate Accessibility Toolkit](https://evilhat.com/product/fate-accessibility-toolkit/) | Advice from contributors with lived disability experience makes player access, consent, safety, adaptive devices and respectful characterization explicit design concerns rather than optional difficulty settings. | A separate published resource, not a certification or blanket permission to reproduce its material; use consultation and original implementation, with rights checked for any excerpt, adaptation or artwork. |
| [inkle's Ink](https://www.inklestudios.com/ink/) | Writer-readable branching allows decisions to retain their consequences while rejoining a shared story, preserving the existing narrative and its themes of agency without multiplying endings. The upstream Ink tools are MIT-licensed. | The authored Ink file and browser's existing JavaScript review wrapper are distinct; full production Ink integration and automated parity remain future work. |

### Comparative research, not a borrowed world

- [Abney Park's Airship Pirates](https://www.abneypark.com/airshippirates/) is the historical transmedia precedent: music-inspired steampunk fiction became a tabletop roleplaying game, and later a board game. Its [separate Heresy Engine rules](https://www.abneypark.com/airshippirates/system.html) are not our chosen rules system. The precedent demonstrates cross-media possibility; no characters, world lore, imagery, soundtrack or rules text are imported.
- [Muse Games' Guns of Icarus Online](https://musegames.com/games/guns-of-icarus-online/) is a comparative example of players taking complementary roles aboard a shared airship. Our proposed experience borrows no setting, assets, combat design, or proprietary implementation. The Nebuchadnezzar and Violet remain part of the original story, and the purpose is agency and escape, not ship-to-ship combat.

### What the next bridge exercise would have to demonstrate

The opening encounter presents a burning sky castle, Violet already at the controls, and Sebastien entering the bridge. It asks what she chooses, not whether someone rescues or owns her.

| Proposed state or activity | Intended design question |
| --- | --- |
| Lift and fuel | Can we keep a fictional ship aloft within abstract resource limits? |
| Crew | Can participants assign and share tasks by consent, support one another, and change roles without penalty? |
| Repair | Can participants recognize a fictional system fault and choose an abstract recovery action without requiring a specific physical input? |
| Navigation | Can players choose a route, understand environmental conditions, and revise their plan? |
| Trust | Does cooperating or withholding information change how characters understand one another? Keep this separate from operational success. |
| Freedom | Can Violet retain the right to refuse, leave, or redefine her role regardless of whether the ship succeeds? Keep this separate from trust, existing control, and any ship resource meter. |

These are proposed paper-playtest and simulation requirements only, not implementation claims or physics/engineering specifications. Start with an untimed, small turn-based exercise, labeled controls, text independent of color or sound, keyboard and screen-reader announcements, explicit consent, an optional PIXIE reader, and meaningful action alternatives. Test the actual opening, choices, state changes, focus, restart and recovery at narrow/tablet/desktop widths and enlarged text. Compensated testers using physical iPad/Safari/VoiceOver and their normal assistive inputs must evaluate the resulting experience; automated browser checks alone are not device acceptance.

### External 3D environment experiment — The Meridian (29 December 2026)

Dominique directed and supplied a shareable 3D study of a generic fictional passenger airship and spatial access. It is AI-assisted and separate from the narrative: it does not rename the Nebuchadnezzar, add a new canon ship or scene, implement Fate, establish actual aviation engineering, transfer assets or state, or integrate 3D into the existing narrative wrapper. The original artwork, Ink/JavaScript choices and optional PIXIE reader remain unchanged. The external evaluation URL, screenshots and vendor performance information remain within the owner's review evidence pending distribution-rights clarification; no embed, external runtime loader or account integration is added here.

**Evidence, initial test and revision (29 December)**

| Check | Observed result |
| --- | --- |
| Desktop pointer, initial build | Independently inspected helm and signal repeater along Port (2/3); reached the Observation gallery by intermediate floor waypoints but Inspect remained disabled beside the lookout dial from attempted approach angles. Guide opened and closed; 150% visibly enlarged text; reset returned to Bridge, 0/3 and cleared route. |
| Initial owner-supplied evidence | Reported automated phone/desktop tour, reset and display checks. The separate pointer test found the barrier despite the reported checks. |
| Targeted revision | Preserve the layout and add three named destination controls with readable arrival status, a reachable lookout stop and labeled inspection. Use a forgiving interaction zone, no precision map clicking or reliance on color/sound, and focus/status support. |
| Desktop pointer, revised build | A separate Chrome walkthrough of the same revised evaluation URL displayed the new Walk to buttons for Bridge/helm, Connecting deck/repeater and Observation gallery/lookout. Selected Port; inspected helm, walked to connecting deck and inspected repeater, then walked to the gallery. The status announced “Lookout dial ready to inspect”; clicking Inspect recorded 3/3. Selected Starboard and used Walk to Bridge: “Arrived at the bridge. Tour complete.” Reset returned to Bridge, 0/3, all three uninspected and both route choices cleared. This independently verifies one complete pointer path using the new destination controls, not every input or every route. |
| Revised owner-supplied test report | Reported keyboard and touch-emulation tests reaching 3/3, Port-out/Starboard-return and the reversed routes, Guide pausing travel with Escape closing/restoring focus/resuming, Reset clearing log and cancelling travel, and 200% text at 320 CSS px. These reports were not independently replicated. |
| Remaining | Verify the reverse route, native touch/keyboard/assistive input, manual map interaction, Guide/Reset during travel, narrow/reflow and accessibility preference behavior; use physical controller and native VoiceOver/iPad/Safari testers. No confirmed source/export artifact, performance budget, commercial asset rights or engine integration follows from the exercise. |

**Learning result:** one real interaction barrier, one bounded repair, one repeated independent pointer path with a completed outcome. Keep the original failed attempt as evidence of why the revision mattered. Continue to record actual environment/input, expected and observed outcome, unresolved limits and repeatable steps. A successful prototype tour is not production approval or accessibility certification.

### Licensing and attribution

Use only clearly identified open Fate Condensed SRD material under the [CC BY 3.0 Unported license](https://creativecommons.org/licenses/by/3.0/) and follow [Evil Hat's official Fate licensing guidance](https://fate-srd.com/official-licensing-fate/cc) for required notices and attribution. Fate Condensed is a product of Evil Hat Productions, LLC; its credited developers, authors and editors are PK Sullivan, Lara Turner, Fred Hicks, Richard Bellingham, Robert Hanz and Sophie Lagacé. If SRD content is incorporated, retain the official attribution and original copyright notice, cite the license, identify changes and do not imply endorsement. No rules text or assets are incorporated by this documentation decision. This open SRD pathway does not cover the separate Accessibility Toolkit, other books, their artwork, logos, licensed settings, performers or music. Keep all such materials under their applicable licenses/permissions and existing repository rights gates.

## Review scope

For the masterclass, the useful questions are architectural rather than technical:

- Does persistent state make choices meaningfully different after branches reconverge?
- Does the design communicate agency without pretending every choice produces a separate story?
- Is leaving a **person**, a **role**, and a **story** sufficiently distinct as narrative mechanics?
- Where should the boundary sit between authored canon and player-created interpretation?
- What additional state would deepen the experience without turning it into a branch-count exercise?

## Current implementation status

- **Implemented:** first Ink narrative slice and its design blueprint.
- **Implemented:** persistent `trust`, `freedom`, and `control` state in the prototype.
- **Implemented:** convergent branching and three forms of leaving; the existing [browser review wrapper](https://loptrlab.com/50-ways.html) now includes an original AI-assisted opening-scene illustration and optional PIXIE reader. All nine two-choice combinations and restart were exercised on the published page in December 2026.
- **External separate prototype:** The Meridian Aura Slice is linked for 3D environmental exploration; partial independent pointer pass and reset/display checks above. It remains outside the authored narrative runtime.
- **Not yet implemented:** a Fate-based tabletop adaptation, integrated airship simulator, production graphical client, complete Ink test harness and runtime parity, final art/audio, performer integration, or commercial release pipeline.
- **Not yet cleared:** production rights for every possible future adaptation or interactive use.

The prototype should therefore be reviewed as a **working narrative experiment**, not represented as a finished or production-validated game.

## Next implementation pass

- Preserve the implemented second choice, three exits and convergence as the authored baseline.
- Add durable automated tests for every state transition and Ink/runtime parity before integrating a graphical client.
- Review the proposed bridge exercise with owner and accessibility testers before implementing any new game rules or simulation state.

## Rights/production gate

Before commercial publication, the project should have documented chain of title for the underlying story/IP and written agreements covering contributors, commissioned work, music, performer rights, and any interactive/AI/digital-replica uses that apply to the production.

The repository currently distinguishes software licensing from original narrative/documentation/art licensing. This prototype should remain in the appropriate rights-controlled project area rather than being treated as generic engine code.
