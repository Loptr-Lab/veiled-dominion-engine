# Public licensing review and contributor disclosure

First recorded 16 November 2026. Updated 12 December 2026.

> **Independent legal review pending.** This summary is for information only. It grants no rights. Before relying on disputed terms, ask qualified counsel to verify ownership, applicable licenses and permissions for the intended use.

## What conflicts
| Source | Published statement |
| --- | --- |
| [LICENSE.md](../LICENSE.md) | Software, tests and build configuration: MIT. Original creative content, including rules text, narrative, documentation and visual assets: CC BY-NC-SA 4.0 unless otherwise identified. Names/marks reserved; third-party rights excluded. |
| [CONTRIBUTING.md](../CONTRIBUTING.md), licensing section and checklist | Engine code: CC BY-NC-SA 4.0, commercial permission required. Core narrative and character IP described as proprietary. |

Both the software terms and the creative-content scope need reconciliation. Public repository visibility is not evidence that every item has the same permissions. This notice alone does not resolve those permissions.

## Build-in-public practice during review
Continue public discussion, provenance inventory and scoped review. Do not use this notice as clearance for redistribution, commercial reuse, relicensing or incorporation of disputed material.
Preserve license notices and git history. Record new contributions' authors, sources and agreed terms before accepting rights-dependent changes; do not imply that participation transfers copyright.
Existing third-party terms and agreements remain applicable. Avoid publishing private contracts, signatures, correspondence, personal information or privileged legal advice. Public updates should state decisions and status, with a redacted evidence index where appropriate.
Creative Commons advises against using its licenses for software and explains that existing CC grants are generally irrevocable for compliant recipients. A later documentation edit must not be represented as automatically withdrawing earlier rights.

## Epic Games / Paragon boundary
Dominique describes Paragon as a creative antecedent: “the game we are walking in the ashes of.” Record this as owner-described inspiration, not an Epic partnership, endorsement, transfer of Paragon IP or official continuation.
Loptr Lab's original manga, characters and mythology remain distinct from any licensed Epic assets. Neither this repository's MIT nor CC notices can relicense Epic content.
Epic's current Paragon: Revenant listing describes use in Unreal Engine projects and prohibits using the PARAGON trademark to advertise or name a game. This example is not an audit of every Paragon pack.
Epic's Content License Agreement defines UE-Only content, restricts standalone/source redistribution, and prohibits combinations that impose incompatible license terms on its content. Do not place acquired Epic asset source files in the public repository merely because they were free.
Fab's general Standard License is not proof that a particular legacy Paragon acquisition has those terms: Epic says the acquisition license generally continues to apply.
Actual Paragon asset usage, acquisition dates/licenses, intended engine, public renders/video permissions, distribution packaging and proposed names require an asset-by-asset check. No asset inventory or project clearance is established by this notice. Any proposed public title using “Paragon,” including “Paragon Reborn,” needs separate name/marketing review before adoption.

## What Dominique can prepare now
1. Write the intended permissions by category: generic engine code; rules text; manga/story/characters; artwork/music; studio marks. State whether commercial reuse and fan adaptations are intended. This is a decision brief, not a new license.
2. Assemble a dated private rights register: file/asset, author, original source, first publication, license/version and acquisition record, contributor or commission agreement, known reuse, and gaps. Include Epic/Fab receipts and pack listings when relevant.
3. Preserve relevant commits, releases and existing license notices. Identify outside contributors and third-party material; do not rewrite history.
4. Provide a concrete use list: public code/forks, commercial games, manga/animation, film pitches, merchandise and crowdfunding. Identify the intended engine and which assets would ship or appear in publicity.
5. Request a fixed-scope licensing/chain-of-title review using that packet. Keep a public status/decision record, while retaining confidential documents privately.
6. After the decision and any necessary permissions are established, reconcile the license map, contributor guide/checklist, file exceptions and attribution records together. Verify links and disclosures before a separately authorized merge/release.

## Specialist to seek
Seek an intellectual-property/technology transactions attorney with hands-on open-source software licensing experience and games/interactive-media experience. Ask specifically about conflicting historical grants, contributor rights, software/content separation, Epic/Unreal/Fab terms and distribution.
For the manga, animation and film chain of title, seek entertainment/IP counsel experienced in publishing, animation, commissioned art and adaptation agreements. One firm may cover both; confirm relevant experience and jurisdiction before engagement.
Ask for a bounded review and written implementation recommendations, not a full-company legal overhaul. No attorney has been retained or endorsed by this notice.

## Thoolie's limited role
[Thoolie](https://thoolie.com/) offers entertainment-production templates and educational resources. Its site explicitly says it is not a law firm, provides no legal advice/services and creates no attorney-client relationship.
It may help identify production paperwork to prepare; no template has been purchased, adopted or treated as resolving this repository's license conflict. Its E&O/distribution statements are provider claims, not verified insurance or distributor acceptance for Loptr Lab.

## Sources checked 16 November 2026
- [Creative Commons FAQ](https://creativecommons.org/faq/) — software suitability, existing grants and additional arrangements.
- [MIT license overview and text](https://choosealicense.com/licenses/mit/) — commercial-use permission and notice conditions.
- [Epic Content License Agreement](https://www.unrealengine.com/eula/content) — UE-Only content, distribution and incompatible-license restrictions.
- [Paragon: Revenant listing](https://www.fab.com/listings/a5f05f30-d6bd-48b4-9b41-5f3012c7e95d) — listing-specific use and naming terms.
- [Epic acquisition guidance](https://dev.epicgames.com/documentation/fab/purchasing-and-downloading-assets-in-fab) — legacy acquisitions and applicable licenses.
- [Thoolie](https://thoolie.com/) — production resources and provider disclaimer.

Owner: Dominique / Loptr Lab. Remaining decisions: intended permission categories, rights inventory, qualified review and coordinated correction. A public disclosure is transparency, not a cure or legal opinion.

## Owner-requested 2027 decision brief (1 January 2027; proposal, not effective grant)

The proposed direction is to preserve independently reusable original software under MIT, use CC BY-NC-SA 4.0 for expressly released original noncommercial creative content, and reserve unreleased narrative, marks and material not owned by the studio. The owner wants creators to develop independent products and purchase separately agreed services, not implicitly surrender a share of their future earnings. A commercial-use or commissioned-deliverable license can be negotiated separately. **These are proposed prospective categories, not a change to the currently published terms or confirmation that every file is covered.**

The published conflict is historically traceable. [The split license and fan-fork change (#35)](https://github.com/Loptr-Lab/veiled-dominion-engine/pull/35) was merged in September 2026; the conflicting contributor language predates it ([July 1, 2026 contributor-guidelines commit](https://github.com/Loptr-Lab/veiled-dominion-engine/commit/95ab0f8719c883a9351084fde42afd8a276cb503)). The [December 12, 2026 disclosure commit](https://github.com/Loptr-Lab/veiled-dominion-engine/commit/e258ba21d9380bcd720fcfe2f6c00500387b0f62) expressly made no new grant. Sequence alone is not a legal determination that earlier grants were superseded or withdrawn. Do not erase the conflicting wording, history or disclosure until the required authority is established.

- **Software scope candidate:** engine implementation, tests, build configuration and generic code examples verified to be independently owned or contributed under an applicable software license. Preserve copyright and MIT permission notices. Do not classify any third-party licensed module as Loptr Lab property.
- **Creative-content candidate:** identified original rules text, curriculum and noncommercial fan-adaptable creative files actually released under CC BY-NC-SA. Preserve attribution, share-alike terms and all effective historical grants. Identify the core story/character scope in the existing contribution guide, any prior creative grants, and ownership before changing file-level permissions.
- **Restricted/other:** excluded trademarks, unrelated commissioned works with unclear assignments, actual Epic/Fab/Paragon assets, recorded music and compositions, third-party artwork, names, likeness and private evidence. No generic license is granted for these categories. Original neutral placeholders remain the preferred independent runtime path.
- **Before any actual license edit:** owner approval of specific file categories; private chain-of-title ledger with relevant authors, dates, existing notices and contributor agreements; scoped counsel review to reconcile conflicting grants and applicable third-party obligations; coordinated changes to LICENSE.md, CONTRIBUTING.md, AGENTS.md, file-level exceptions, fan-fork guidance and asset records. Keep this disclosure visible until resolution is established. No new release, commercial permission or historical revocation follows from this proposed model.
