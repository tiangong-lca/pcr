---
title: Upstream review handoff for CPC 86–89 and 94
docType: report
scope: repo
status: current
authoritative: false
owner: tiangong-lca-pcr
language: en
---

# Upstream review handoff

The two fork deliveries are reviewed together. This change upgrades 210 existing PCR identities in place. Of the 213 frozen CPC 3.0 codes, 209 have an accepted narrower mapping in this change: 86 (19/19), 87 (29/29), 88 (121/125), 89 (10/10) and 94 (30/30). CPC 88720, 88767 and 88825 remain held for evidence from the same order. CPC 88909 retains its candidate method and canonical identity with no accepted mapping. The original upstream mapping edges remain intact.

- [Part 1 evidence](../part-1/README.md) and [part 2 evidence](../part-2/README.md) retain the original decisions, review references, corrections, and source availability limitations. [Part 1 mapping ADR](../../../adr/2026-12-01-cpc-services-part-1-accepted-mappings.md) and [part 2 mapping ADR](../../../adr/2026-12-01-cpc-services-part-2-accepted-mappings.md) govern the accepted edges.
- [Source provenance](source-provenance.json) identifies both immutable public reviewed-file snapshots. Each original file SHA-256 was rechecked against those snapshots. The original author and reviewer commit fields remain historical local identifiers. Batch evidence and amendments likewise retain their original paths and bytes.
- From the repository root, `shasum -a 256 -c docs/reviews/cpc-services-20261129/content-followup-20261204/part-1-final-file-sha256.txt` and `shasum -a 256 -c docs/reviews/cpc-services-20261129/content-followup-20261204/part-2-final-file-sha256.txt` verify the 840 canonical files from the preceding content-followup snapshot. Each list is separate from the original reviewed-file hashes. The [final route-review check report](../route-review-20261205/individual-checks-b0e8db88b6.json) provides the current 840 file hashes and 210 focused method checks for the revised delivery.
- [Fork #41 sealed qualification](fork-41/sealed-summary.json) and [fork #42 sealed qualification](fork-42/sealed-summary.json) preserve the successful attempts, all 26 job links per run, all eight test shard receipts per run, downloaded artifact hashes, browser and file download summaries, and platform identities. Representative PNGs are retained with their original checksums. Full Actions artifacts have the service retention dates recorded in their receipts.

Fork CI receipts apply to the named fork merge-check sources. The upstream PR description identifies its own head, tested merge commit and qualification. Candidate methodology status, scientific and translation approval, and publication each retain their existing lifecycle gates.

[Upstream CI follow-up](ci-followup-20261204.md) retains infrastructure failures and the bounded browser dependency mirror correction.

[2026-12-04 content amendments](../content-followup-20261204/README.md) retain original decisions and separate author/review/final hashes for nine revised methods. [Qualified upstream snapshot 16942b7](upstream-16942b7/README.md) retains its original CI, local validation and browser evidence; it does not qualify subsequent edits.
