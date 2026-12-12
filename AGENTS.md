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
    - "mayhem/index.html"
    - "training/training.css"
    - "scripts/check-field-notes-breadcrumbs.cjs"
  fails_silently: "A page renders visible breadcrumb navigation although the HTML and build remain valid."
  justification: "BreadcrumbList is search metadata only throughout the site. Explicit navigation and reading controls remain available."
  verify: "scripts/check-field-notes-breadcrumbs.cjs"
```

Use field-notes-breadcrumbs for Field Notes JSON-LD and mayhem-breadcrumbs for Mayhem; retain existing site-breadcrumbs metadata elsewhere. Never generate visible breadcrumb trails. Preserve explicit navigation and reading controls. CI must fail when this registry or its required invariant disappears. Deployment and device acceptance are separate from source checks.
