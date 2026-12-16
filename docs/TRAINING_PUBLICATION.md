# Training publication and routing — 21 October 2026

Public entry: https://loptrlab.com/training/ . Serve the current guide directly;
do not add a JavaScript redirect, meta refresh, iframe, or old curriculum wrapper.
The normal HTTP redirect from `/training` to `/training/` is directory normalization.

The curriculum's authoring authority remains `Loptr-Lab/training`, `docs/`.
The files here under `training/` are generated publication copies. Their exact
source revision is recorded in `training/publication-source.json`. Edit the owning
training repository, regenerate its HTML as required there, then refresh this
publication; do not maintain a competing curriculum by editing the copies.

To update after a training change, the maintainer checks out both repos, then runs
`python3 scripts/sync-training-site.py /absolute/path/to/training-checkout` from
this repository. Review `git diff --stat` and source revision, check local HTML
links, commit the generated publication plus sitemap and provenance, and push main.
The existing GitHub Pages branch build publishes it. Verify the deployed landing,
career tracks, equipment and PIXIE contributor pages before reporting completion.
This is a maintainer-run sync, not an automatic cross-repository release.

The old engine curriculum remains `training/engine-curriculum.md`, published at
https://loptrlab.com/training/engine-curriculum/ . Do not overwrite or delete it.
The GitHub-hosted training site remains an accessible alias. Its canonical
metadata must be changed to the branded public pages only after live verification. No DNS or Pages domain change is
required. One canonical URL per HTML page and the branded sitemap identify the
preferred publication; canonical tags do not guarantee a search-ranking outcome.

The removed `training/index.md` used a Jekyll theme, a body-level zero-second meta
refresh and JavaScript replacement. Its theme rendered before navigation, and
Jekyll's own canonical conflicted with the canonical embedded in that body. This
explains the reported flash and host change; no cache clearing should be required
to fix the underlying source. CDN caches may briefly retain the previous page.

## Release state — blocked, not live

The branded publication is committed on main and passed local link/canonical checks.
The live site still serves the October 13 redirect. No new workflow or Pages setting
was added. Automatic approval review rejected both a new deployment workflow and a
rerun of existing Pages build job 115267166827 (run 38388809577). The old build's logs
show checkout ref `main`, but the review treated its October 13 run identity as an
old-source rebuild. Explicit owner approval is required before retrying that job.

The canonical-only change in training commit
`1abf60c40bba568dd11809546f106c4656af1475` was reverted until the branded page is live,
so the current alias does not advertise an unpublished canonical destination.
After approval: rerun the existing Pages build, verify the checked-out source SHA
and successful deployment, verify HTTP 200 at /training/ without client redirects,
check equipment/contributor routes and one branded canonical per HTML page, then
reapply the prepared training canonical metadata. Do not claim release beforehand.

## Observation — 13 December 2026

Read-only observation on 13 December 2026: `https://loptrlab.com/training/` returned
HTTP 200 and served a branded guide page; it did not serve the October 13 redirect
described in the 21 October release-state snapshot above. The page's
`publication-source.json` reported Training source commit
`b1817d3d6b64e761de7510428a3f4964bbbdae0b`. At the time checked, `Loptr-Lab/training`
`main` was `c6a9b64a67f209ebf50cb1da8096a3ca1e685f77`. A read-only page comparison
found that the branded page and the GitHub Pages alias differ. These observations
record the published source identifier and the current authoring branch identifier;
they do not establish why they differ or assert broader page currentness.

No synchronization, deployment, release, or publication change was performed. The
existing explicit owner-approval gate for synchronization/release remains in force.
