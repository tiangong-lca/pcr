# CPC 96–99 review handoff

The [manifest](manifest.json) lists all 53 CPC 3.0 codes, their accepted mapping decisions, original PCR identities, author commits, and exact author and delivered SHA-256 hashes. Each author file can be retrieved at its repository-relative path in this PR snapshot. Fourteen historical first-handoff author manifests are retained under `author-manifests/` where their bytes differ from the integrated manifest. Use the per-file paths in the manifest for current author snapshots. The first-handoff archive remains intact.

The pack covers 38 codes in division 96, 13 in division 97, one in division 98, and one in division 99. It contains 51 narrower relations and two exact relations. The original five receipts are preserved in `corrections/`. Entries with `latest_method_review` now link to the current review and its actual machine-check options. Earlier reports document the corresponding earlier revisions. Historical local evidence paths in those reports are repository-relative archive locators. Source URLs, material identifiers and SHA-256 digests identify the referenced evidence.

CPC 99000 uses the [restored original identity](../../adr/2026-12-10-restore-cpc-99000-original-identity.md). CPC 96330 uses the previously accepted version. A subsequent title revision awaiting online UUID verification is held in the local author worktree. Scientific and translation review retain their recorded states. All 53 PCRs are candidates.

## December 11 follow-up

The [itemized response](follow-up.md) links current reviews, the all-record integrity checks, the shared-protocol decisions and the source-evidence index.

## December 12 follow-up

The [collection and evidence review](protocol-recheck/README.md) covers 87 protocol corrections, the 96113 electricity readback and registered ISO evidence for 97120. All 16 revised records have new independent reviews.
