# Gods of Mayhem recruitment preview review

Implementation date: 2026-11-08. Scope: implementation, testing and preview only. This document records evidence and limitations, not launch approval.

## Repository and continuity audit

Target: `Loptr-Lab/veiled-dominion-engine`, branch `feat/gods-of-mayhem-recruitment`, based on main `ff3d29f97eeaa64792b0e3daa5b1ab132d0febbf`.

The repository's [CNAME](../../CNAME) names `loptrlab.com`; its existing Pages configuration confirms this is the studio-domain site. The existing Vercel project is `veiled-dominion-engine`, project ID `prj_FCf7e96Ud0oe2uroCsKBnUf1qhmO`, team `loptr-lab`. No new application, repository or deployment project was created. `/mayhem/` is a route within that static site. `mayhem.loptrlab.com` is proposed, not configured by this work.

Reviewed the studio governance repository [`ibloud/ibloud.github.io`](https://github.com/ibloud/ibloud.github.io), especially its ecosystem architecture, mission and collaboration routes. It is not the current studio-domain deployment target. Training remains the separate canonical learning repository. No unrelated project was changed.

Open engine PRs at audit: #57 contributor test baseline, #53 original tarot experiment, #44 historical variants, #37 ecosystem architecture, #36 historical lineage, #29 training links, #6 documentation CI and #4 documentation setup. Their unfinished work was not incorporated or overwritten. PR #57 independently documents the exercise-harness baseline below.

Gameplay authority: [rulebook](../RULEBOOK_v0.1), [canon](../CANON_AND_CONTINUITY.md), [architecture](../../ARCHITECTURE_OVERVIEW.md), README and GDD. The four-player asymmetric design is distinguished from the separate two-player Duet experience. A finished four-player competitive service was not verified, so the page links the rules/build documentation rather than inventing a playable or ranked destination. No rules changed.

## Existing functionality reused

- `training/training.css`: appended a scoped `data-brand=mayhem` variant and `.mayhem` components. The original stylesheet prefix remains unchanged.
- `training/training-display.js`: existing device-local theme/text controls, including storage-failure fallback and reduced-motion CSS.
- Studio footer navigation: one `/mayhem/` link. Other routes and engine code remain unchanged.
- Existing `questions@loptrlab.com` contribution-contact route, documented in the owning source and studio governance. No arbitrary public GitHub issue is created; existing issue templates restrict unstructured issues.
- Existing Training/PIXIE public contribution pathway is an optional alternative. A public checkpoint is not a confidential application.
- Original user-supplied brand assets; [provenance and rights record](../../mayhem/assets/README.md).

Changed files: `index.html`, `training/training.css`, `mayhem/index.html`, `mayhem/recruitment.js`, two `mayhem/assets/*.jpg` files and their README, `scripts/test-mayhem-browser.cjs`, and this directory's review/preparation documents. No production domain or LinkedIn settings changed.

## Application verification and data flow

The implemented vertical slice prepares a short draft locally, validates required fields, lets the applicant review it, and provides a fixed-recipient mailto handoff plus exact-text download. Each department preselects its form category. Every edit invalidates the previous review and email link. Clear resets the draft. With JavaScript disabled, the contact address and instructions remain available.

No browser network request is made with applicant input. No applicant localStorage, account creation, email-address collection, analytics or CRM write is introduced. Only existing reading preferences persist. A manually downloaded file and the applicant's chosen email provider have their own storage behavior. Nothing is submitted by the web page.

Browser tests verify recipient, encoding, exact draft contents and downloaded bytes without invoking a mail client or sending mail. Mail delivery, inbox access, reviewer staffing, retention/deletion policy and response times are not verified. This is a working applicant-controlled contact handoff, not an application-submission backend.

Specific backend gap: no approved recruitment endpoint or authoritative consent/member-record integration was found in the audited sources. Future submission/identity integration needs an owner, data/retention contract and separate authorization before any new service is introduced. It is unnecessary for this preview's contact handoff.

Sifa.ID was verified as an external ATproto professional-profile service, not as a deployed Loptr recruitment backend. A public profile can optionally be included as a link; it is not fetched or verified. [Player identity/ranked integration](../PLAYER_IDENTITY_AND_RANKED_INTEGRATION.md) describes planned infrastructure; planned rpg.actor/ATproto capabilities are not represented as live. PIXIE project status was consulted for discovery, then checked against owning-source main; the ecosystem snapshot alone was not treated as current implementation evidence.

### Record-state boundary

| State | Meaning / evidence needed |
| --- | --- |
| Prospect | Public professional research only; no contact or consent implied. |
| Reviewed prospect | Human has checked current role, relevant evidence, fit and conflicts; not an invitation. |
| Invited candidate | Separately authorized invitation actually sent and recorded. None sent here. |
| Interested applicant | Person chooses to express interest. A locally prepared draft alone does not establish receipt. |
| Playtest participant | Specific participation and access agreed and recorded by the owning process. |
| Accepted member | Explicit role/membership approval and consent record; never created from a Clay record. |
| Crowdfunding subscriber | Separate voluntary marketing consent with unsubscribe/retention process. Not implemented here. |

## Clay research

Connected workspace [1458439](https://app.clay.com/workspaces/1458439) was verified. Company/role discovery and task-context reads returned public professional leads. No paid enrichment function, personal email lookup, invitation, campaign or member import was run. Search operations were not assumed to be a free unlimited service; no extra credits were purchased.

A separate research slate is kept outside public source/assets. The target allocation is 8 chess/strategy, 5 grassroots esports, 4 game-design/playtesting and 3 accessible-gaming/community leaders. Search results include self-described platform coaches and senior national-body executives: platform affiliation is not employment proof, and national leadership does not prove grassroots captain experience. Those distinctions are flagged, rather than padding a supposedly qualified cohort of 20.

Review tasks: chess `mcp-task_0to6p7xKGBhmrXSwiuo`; esports `mcp-task_0to6p8vnE7c4nKSzocB`; game development `mcp-task_0to6p8xnfN6P8fFR44G`; accessible community `mcp-task_0to6p86GcHGsDq9iH6u`. Additional designer/owner searches produced graphic-design leads or zero matches; they were not silently relabeled game designers. Three supplemental designer leads were checked against public publisher/creator pages instead. No willingness, relationship, endorsement or availability is inferred.

## Verification

Local Chromium, Playwright 1.56.1 and axe-core 4.11.0; system Chromium executable. No new runtime dependencies.

- 36 browser assertions passed: keyboard skip link; focused, linked required-field errors; all four department CTAs; unsafe/non-HTTPS/credentialed URLs rejected; text rendered literally; exact mailto recipient/body; exact download; stale draft invalidation; reset; preference persistence; applicant storage/network absence; image decoding; root navigation and no-JavaScript contact fallback.
- Ten axe WCAG 2 A/AA + 2.1 AA scans: zero violations in dark/light at 320, 375, 768, 1024 and 1440 CSS pixels, using the largest reading preference. No horizontal page overflow at those settings.
- Reduced-motion context exercised; no animated recruitment elements. Desktop and mobile screenshots visually inspected.
- `npm run typecheck` passed. Existing Jest baseline: 24 integration tests passed, 24 starter exercise tests failed in two suites. `engine.ts` still contains intentional `Not implemented` placeholders; this change does not modify them. The existing CI explicitly recognizes this exercise state. This is not an all-tests-pass claim.
- Physical iPad Safari and VoiceOver have not been tested. Chromium viewport checks and automated rules do not establish those results. Physical checks remain a release gate.

Reproduce optional browser verification without adding project dependencies:

```sh
npm install --prefix /tmp/mayhem-browser-tools --cache /tmp/mayhem-npm-cache --ignore-scripts --no-audit --no-fund playwright@1.56.1 axe-core@4.11.0
python -m http.server 8770 --directory .
# In another shell, with /usr/bin/chromium available:
NODE_PATH=/tmp/mayhem-browser-tools/node_modules node scripts/test-mayhem-browser.cjs
```

`MAYHEM_TEST_URL` can override the local origin; this script expects a local static server and forbids third-party requests. `MAYHEM_AXE_REPORT` overrides `/tmp/mayhem-axe.json`. It does not send mail. Authenticated Vercel preview verification is recorded on the PR, separately from the local browser run.

## Production gates

Do not merge or promote this branch without separate approval. Before launch: confirm artwork ownership/publication channels; test physical iPad Safari/VoiceOver; verify inbox ownership and agree review/privacy/retention responsibilities; approve selection and participant-record procedures; configure and verify the proposed subdomain; approve public copy and LinkedIn changes only after the destination works. Campaign rewards remain unavailable concepts until budgets, fulfillment, rights and terms pass their separate gates.

## Adaptive participation and repair amendment — 15 November 2026

See the [existing canonical consolidation handoff](https://github.com/ibloud/ibloud.github.io/blob/review/ifixit-pilot-record/docs/PIXIE_CONSOLIDATION.md#adaptive-employment--implementation-and-source-record-15-november-2026) for source register, continuity audit, file inventory, tests, preview/release record and remaining acceptance gates. This review adds no live provider, affiliation, data collection, employment promise or third-party outreach. Existing approval gates remain.


## Organizational support and legal-status alignment — 22 November 2026

Updated `mayhem/index.html` to describe the four owner-designated support destinations (Buy Me a Coffee, Patreon, GitHub Sponsors, PayPal.me/ibloud) as optional organizational support, separate from open play, contribution, belonging and Mayhem's existing free/low-cost participation options. Added Loptr Lab → Gods of Mayhem breadcrumb JSON-LD while retaining the existing noindex/nofollow release setting.

Replaced the prior active-looking corporate sponsorship ladder and percentage allocation with the current platform-channel model. The former $2–$1,000 tier matrix, $2,500 monthly target mix, milestone amounts and sponsor perks are now superseded planning history in `docs/SPONSORSHIP_STRATEGY.md`; they are not current offers or verified receipts. B2B licensing, branded editions, distribution, commissions and royalties remain separate negotiations requiring rights review, an identified contracting party and written terms.

The page now states that public materials reviewed do not establish the payment-account holders, legal recipient, consolidated receipts, reconciled payouts, entity-level financial statements or tax filings. Private provider dashboards, bank records and tax documents were not inspected. It does not claim that no entity or private records exist, and does not claim charitable/tax-deductible status.

Added browser assertions for the breadcrumb, all four support routes, open participation language and financial evidence caveat. Source changes are not a preview, production deployment, legal review, tax reconciliation or launch approval.

The four existing play options are now labelled Paths 0–3, with an explicit note that they are open participation paths rather than membership or sponsorship tiers; the $5 materials target is explicitly optional. This prevents the existing low-cost play guidance from being mistaken for the platform-based organizational support routes.

## Organizational readiness / 10 December 2026

The existing Mayhem landing now exposes a public assignment board at `/mayhem/#readiness-review`, with direct links to existing issues: portfolio #44 and #50, Holdings #14–18 and #74, and engine #90. The home page, Mayhem navigation, hero, participation panel and PIXIE guide provide explicit routes. Existing departments, governance, rights gates, approved assets, stylesheet and no-email/no-application-database policy are preserved. PACS0001 remains intact (metadata only, no visible breadcrumbs).

Public evidence is a sanitized routing summary; private emails and case-specific details are not published. Legal intake/referrals, vocational service limits, technical support feedback and grant eligibility were reviewed; none establishes a retained professional, funded engagement or awarded grant. Public service links are prospective resources, not invitations or confirmations of participation. Existing issue owners retain authority; prospective contributors propose scope and request assignment, and independent review is required. No assignee was appointed, no outreach sent, no costs incurred. Source checks and deployment/device verification are separate.

## 15 Minutes for Change — 10 December 2026
Owner correction to merged PR #93: make low-barrier, virtual-first contributions primary; retain its optional larger assignments and evidence routing. Four direct paths use existing Made Sick and GitHub destinations; no new form, platform, membership, financial commitment or appointments. Public source precedents: Free Geek Twin Cities and MPCA repair collaboration, Minnesota Legislative Auditor 2024 oversight report and city MDHR investigation; no partnership or causation attributed. Add linked Field Note, archive, sitemap, feeds and PACS0001 registration. Existing governance, CSS, artwork and privacy/rights boundaries unchanged. Source checks are not physical-device or live acceptance.

## Publication verification and social cover — 10 December 2026
The GitHub Pages dynamic workflow [48529820979](https://github.com/Loptr-Lab/veiled-dominion-engine/actions/runs/48529820979) packaged both HTML paths and reported successful deployment of merge 729541b to https://loptrlab.com/. A separate web retrieval showed the prior revision; that does not establish a DNS misconfiguration. Retain the canonical Pages configuration and Vercel preview/production mirror. Add the generated minimalist cover as a resized 600×314 JPEG (verified Git blob 06c65dde06aa8f59492b6130a15228ef11261c9d), absolute Open Graph and Twitter image metadata, source assertions, and bounded post-push canonical HTTPS verification in existing Repo Hygiene CI. The live check validates content markers and the deployed image bytes rather than relying on a hosting success flag. Physical device and actual LinkedIn crawler acceptance remain separate.

## Shared navigation correction — 22 December 2026

Live HTML and shared CSS bytes matched main revision `d582f8e`. Local Chromium
rendering of that source showed reading settings, brand, then eight links
wrapping in separate rows: 213px header at 1363/1440 CSS px and 517px at 320px.
No duplicate stylesheet was loaded; the cause was the unbounded flat link row
plus the inherited reading-control placement in the Mayhem exception.

The existing shared stylesheet now defines one Mayhem-specific header contract
and removes obsolete overrides. Start playing, For partners, 15 minutes for
change and Join the Mayhem stay visible; Explore Mayhem is a native disclosure
containing Long-term vision, Open assignments, Departments and The fine print.
All eight original anchors remain. Reading settings return to the upper right.
Wide standard-type layout is one compact aligned row; tablet/enlarged text
reflows in rows, and narrow screens use two link columns plus a full-width
native disclosure. No new styling asset, artwork, script, account, intake form
or governance change. Existing theme, typography, reduced motion, reading
controls, anchor targets and PACS0001 breadcrumb metadata remain.

Local Chromium rendering at 320, 768, 1024, 1363 and 1440 CSS px measured a
301px header at 320px and 73px at 1363/1440px with no page horizontal overflow.
The existing browser test is extended to check all destinations, keyboard
open/close, minimum 48px targets and viewport containment in the largest
reading preference in both themes. The source guard runs within Repo Hygiene.
The browser runner accepts `MAYHEM_CHROMIUM_PATH` for an available test binary.
Local and committed-source checks are not production verification; native
iPad and VoiceOver remain tester work. No deployment, release approval or
change to existing game behavior is implied.

Local browser runner passed 82 assertions and ten axe WCAG A/AA scans (dark
and light, largest reading preference at 320/375/768/1024/1440px); no page
errors, external applicant requests or horizontal overflow. Native disclosure
and Departments anchor navigation also passed with JavaScript disabled.
