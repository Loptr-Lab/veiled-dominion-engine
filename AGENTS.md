# Repository instruction entry — Loptr-Lab/veiled-dominion-engine

Scope: this repository. Four-player Veiled Dominion rules and in-progress engine; includes Gods of Mayhem and a separate candidate exercise.

Before work, explicitly read the [shared ecosystem instructions](https://github.com/ibloud/ibloud.github.io/blob/main/docs/ECOSYSTEM_INSTRUCTIONS.md)
(or `docs/ECOSYSTEM_INSTRUCTIONS.md` in a locally available `ibloud/ibloud.github.io` checkout),
then the local sources below and any applicable nested `AGENTS.md`.
A link does not automatically load or inherit instructions. The shared instructions merged through
portfolio PR #59. Read the current version on main. If unavailable,
identify the gap and stop only work dependent on it; do not fabricate its contents.
Local security, privacy, canon, license, tests and release authority remain local.

## Local essentials and sources

Keep four-player canon separate from Duet and the TypeScript exercise. Starter placeholders and CI exceptions are not verified gameplay. LICENSE.md maps software to MIT; older CONTRIBUTING.md wording says CC BY-NC-SA for code: unresolved authority conflict, not permission to relicense. Preserve behavior and ask the owner only before work dependent on resolving that conflict. Mayhem is the existing human team/community and paper-playtest pathway, not an AI or membership backend.

Read: [README.md](README.md), [ARCHITECTURE_OVERVIEW.md](ARCHITECTURE_OVERVIEW.md), [docs/RULEBOOK_v0.1](docs/RULEBOOK_v0.1), [docs/CANON_AND_CONTINUITY.md](docs/CANON_AND_CONTINUITY.md), [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), [LICENSE.md](LICENSE.md).
Inspect existing changes, open issues/PRs and unpublished work before creating a duplicate.
Use the current contribution entry in README and the local contribution policy where present;
record ideas as proposals, not automatic assignments. Identify exact source conflicts and
preserve behavior; do not invent precedence or relax a hold.

## Existing work

Read [boundary PR #57](https://github.com/Loptr-Lab/veiled-dominion-engine/pull/57) and [stabilization issue #41](https://github.com/Loptr-Lab/veiled-dominion-engine/issues/41); do not restart candidate or canonical-engine work.

## Checks and release boundary

Commands confirmed in local scripts/configuration (not a claim of current passing results):

- `npm run typecheck`
- `npm test -- --runInBand`

CNAME loptrlab.com is configured; live deployment and current review URL unverified.
No merge, deploy, release, DNS, authentication or infrastructure change is authorized
by this instruction structure. Preserve existing palettes, symbols, stylesheet ownership,
privacy and governance gates. Report committed documentation, checks, previews, merged
source and observed live behavior separately. Automated checks do not establish physical
iPad/Safari/VoiceOver acceptance. MCP tools do not automatically discover or enforce this file.

No nested AGENTS.md was found in the inspected revision; add one only for materially different directory requirements.

# AGENTS.md

Follow existing CONTRIBUTING.md, project canon and rights gates. Read the full registry before code work. Known touch-points are not exhaustive; search for other consumers and update this registry in the same change. Report consulted IDs and actual test results; a self-reported check is not proof.

## PACS Registry

Convention adapted from Pietro Impagliazzo's [PACS specification](https://github.com/pietro-works/PACS/blob/main/SPEC.md), MIT. No upstream CLI or hooks installed.

```yaml
PACS0001:
  anchor: "training/training-display.js:PACS0001"
  sync_with:
    - "field-notes/index.html"
    - "field-notes/15-minutes-for-change.html"
    - "field-notes/bridge-between-worlds.html"
    - "field-notes/artist-agreements-living-catalogue.html"
    - "field-notes/putting-ourselves-to-work.html"
    - "field-notes/one-universe-many-entrances.html"
    - "field-notes/a-world-of-games-that-grows-with-you.html"
    - "field-notes/whittier-community-asset-reuse.html"
    - "field-notes/designing-the-invisible.html"
    - "field-notes/the-wild-fate-credit-choice.html"
    - "field-notes/when-helping-takes-away-a-turn.html"
    - "mayhem/index.html"
    - "mayhem/press.html"
    - "training/training.css"
    - "scripts/check-field-notes-breadcrumbs.cjs"
  fails_silently: "A page renders visible breadcrumb navigation although the HTML and build remain valid."
  justification: "BreadcrumbList is search metadata only throughout the site. Explicit navigation and reading controls remain available."
  verify: "scripts/check-field-notes-breadcrumbs.cjs"
```

Use field-notes-breadcrumbs for Field Notes JSON-LD and mayhem-breadcrumbs for Mayhem; retain existing site-breadcrumbs metadata elsewhere. Never generate visible breadcrumb trails. Preserve explicit navigation and reading controls. CI must fail when this registry or its required invariant disappears. Deployment and device acceptance are separate from source checks.

## Local four-player review table

Keep local/Table.cs on src/Match/ReviewMatch.cs validation and snapshot semantics.
Verify with tests/canonical and local/table.test.cjs as described in local/README.md.
Preserve the separate candidate exercise baseline and PACS0001.


## Mayhem navigation contract

Mayhem owns its header layout in `training/training.css`, the shared
stylesheet; Training masthead grid rules must not reposition its logo or
reading controls. Keep Start playing, For partners, 15 minutes for change and
Join the Mayhem visible, and the other four established routes in the native
Explore Mayhem disclosure. Do not remove destinations, add a page-local
stylesheet, or accumulate conflicting header overrides. Use the shared
design palette and native reading settings with 48px controls, and preserve
the no-JavaScript navigation path. Verify the closed and open menu, all target
anchors, keyboard controls, and dark/light at standard and largest reading
sizes on desktop, tablet, and 320px width. The source invariant is checked in
`scripts/check-mayhem-navigation.cjs`; the existing
`scripts/test-mayhem-browser.cjs` tests the rendered page. State actual
device/preview limitations and retain the release gate.

## Phuck Godfellow character and editorial presentation

Before proposing, generating or placing a Phuck asset, read the illustrated
[character and wardrobe sheet](mayhem/assets/PHUCK-CHARACTER-SHEET.md) and
[asset provenance register](mayhem/assets/README.md). Preserve the original
2017 mascot silhouette and approved 2027 broadcast identity across costumes.
Use the published championship, Home Office executive satire, noir evidence
broker and rebellious optional house-intermission roles for their documented
editorial purposes, not as independent characters or third-party franchises.
Great Knight is a presentational challenge host for DUET only; PIXIE retains
the coaching role. Do not alter rules, game states or canon under a branding
assignment. The 468×60 vintage-web house-ad motif is a responsive design
reference, not permission for tiny text, fake browser chrome, advertisement
tracking, compulsory interruptions or autoplay. Preserve the one stylesheet,
actual approved assets, attribution and all editorial/rights/release boundaries.

## Mayhem display and print contract

Keep the original commissioned 2017 banner archived alongside later reviewed
Phuck Godfellow concept art. Use [Material 3 type roles](https://m3.material.io/styles/typography/applying-type)
and the existing palette to distinguish expressive display headlines, editorial
headlines, readable body copy and labels; preserve 20px ordinary reading size,
relative enlargement and comfortable leading. The Mayhem landing page and
printable starter kit share `training/training.css`; scope kit print styling to
the kit and preserve its 160 playable cells, 64 tokens, and baseline rules.
Do not make free play or learning contingent on Patreon, email capture,
subscription or application. Verify both pages at narrow, tablet and wide
viewports, light/dark, standard and enlarged text; inspect actual print output
and preserve original assets and the eight existing navigation destinations.
