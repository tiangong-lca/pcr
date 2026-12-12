---
title: "Accept batch cpc96-99-resumed-20261210 cpc-96512 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-96512

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using sports clubs, swimming pool, sports event promotion, sports facility. No material title matched these terms. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Member sports club's organization and management of a scheduled club swimming meet. Record managed participant starts and meet conditions, separating pool operating and event-promoter services and preventing double counting of purchased facility access.

Accept narrower from CPC 3.0 96512 to pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.services-of-sports-clubs (library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/services-of-sports-clubs).

Author commit (author_commit): 26a502a4266cf415d984bd06c62177cfe502fc01; author: /root/author_98000; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/services-of-sports-clubs",
    "workspace": "current",
    "files": {
      "manifest.yaml": "0e17c69c7006e708449606bb2df5e66d803fe118380b85eef3aaf4ddd14d10b5",
      "pcr.en-US.md": "1901655a8fbc3d23e7878e957a09bb7eef35d88ae50b1235b47b37306a670c10",
      "pcr.zh-CN.md": "f1de8259d281c2e88f1a22f88bb4ef29ef36465435b8221b28e4439432274918",
      "structured.yaml": "c7e46bae7558063f9ec92eedee1b389ff3b836f8583780c8d50b75785346f519"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "26a502a4266cf415d984bd06c62177cfe502fc01"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/services-of-sports-clubs",
    "workspace": "current",
    "files": {
      "manifest.yaml": "0e17c69c7006e708449606bb2df5e66d803fe118380b85eef3aaf4ddd14d10b5",
      "pcr.en-US.md": "1901655a8fbc3d23e7878e957a09bb7eef35d88ae50b1235b47b37306a670c10",
      "pcr.zh-CN.md": "f1de8259d281c2e88f1a22f88bb4ef29ef36465435b8221b28e4439432274918",
      "structured.yaml": "c7e46bae7558063f9ec92eedee1b389ff3b836f8583780c8d50b75785346f519"
    },
    "author_id": "/root/author_98000",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "Output counts each eligible swimmer, event and conducted round once on an actual start with official disposition. DNF or DQ is only eligible with evidence of the start.",
        "evidence": [
          {
            "pcr_pointer": "§§3,8 count_round_starts, 9 verify_counted_starts",
            "source_ref": "materials:ee0d2c9dd89b8887584c94e049fee2be51a9649231d599661a513f55a439feea/verified-start-disqualification-distinction",
            "locator": "paragraph Part Two §§4.4–4.4.2, pdf_page 60",
            "observation": "World Aquatics §4.4 explicitly distinguishes a race continuing when the signal precedes the decision from standing athletes down before the signal."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Intake, storage change, physical losses and discharges reconcile separately from chemicals, and ordinary internal recirculation is not a new intake.",
        "evidence": [
          {
            "pcr_pointer": "§§6,8 reconcile_water_and_materials",
            "source_ref": "materials:04119f62e466b31b2846c643984f962da6b96a04f90f0322a64598d1dda375bf/verified-hydraulic-treatment",
            "locator": "paragraph Water treatment and backwash, pdf_page 61",
            "observation": "The engineering guide identifies filter backwash by reversal of the flow and discharge to drain; it gives no per-start makeup water."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "The facility fee, service hours and physical inventory represent different quantities. Attributed pool and timing supply uses mutually exclusive provider coverage and source-specific duty.",
        "evidence": [
          {
            "pcr_pointer": "§§7,8 allocate_pool_loads and reconcile_supplier_load",
            "source_ref": "materials:96d7297a6036839b414ca1d179eb9d7de5553d4e24f90b2bf55b8ab0925dd815/pef-subdivision-and-physical-relationships",
            "locator": "paragraph Annex I §4.5 decision hierarchy; PDF pp.87–88, pdf_page 87",
            "observation": "The PEF hierarchy supports separating a multifunctional process before partitioning shared physical loads. Conditional reconstructions preserve that closure."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "A swimming club organizes and manages actual race starts, distinct from the facility providing a pool or an external event promoter.",
        "evidence": [
          {
            "pcr_pointer": "§§1,2,5",
            "source_ref": "materials:7759456757517c79462055c48f55c1660ee5dafc4d7d3e787b9eae68934dc4ed/cpc-96512",
            "locator": "pdf_page 528, section CPC 3.0 96512 Services of sports clubs, pp. 528–528",
            "observation": "CPC expressly includes swimming clubs organizing and managing sports events. The indoor long-course individual race excludes other sports, training and swimming access."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "The Leeds case identifies the host and venue, while its final heading confirms an issued result without proving all starts or a general operation factor.",
        "evidence": [
          {
            "pcr_pointer": "§§1,3,11 leeds-club-host and leeds-meet-final",
            "source_ref": "materials:87ee0f48bd9bef5b3285d1859e0ca2da7242f67f83921686fcc3bad023516af2/organiser-and-facility",
            "locator": "paragraph Details, Organiser and Venue",
            "observation": "The actual meet listing names City of Leeds Swimming Club separately from John Charles Aquatics Centre. The documentation does not assert a site inventory or complete start count."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "The separately hired timing service or separately rebuilt console, touchpad, starter and power have distinct treatment; the three assets have independent life allocations.",
        "evidence": [
          {
            "pcr_pointer": "§§6–8 allocate_service_assets; manifest review_metadata",
            "source_ref": "materials:8a7cfc5c9247c65911e4a07a63a6ecccdbe3d99b054d11bbe53a958a6cc9417a/hire-and-operator",
            "locator": "paragraph Timing system hire, equipment and optional extras",
            "observation": "A timing supplier offers actual meet timing equipment and a technical operator. The concrete product assignments remain listed as unresolved where authoritative lookup was unavailable."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both languages now allow a single scheduled meet and condition DNS, DNF and DQ on officials' actual start records; 17 exchanges and their source protocols align.",
        "evidence": [
          {
            "pcr_pointer": "EN/ZH §§1,3,6–9, structured projection",
            "source_ref": "materials:318d865d88634a8d47c77d62372b2f452e6343af0cd5e69b0d29d6c787dede71/verified-withdrawals-before-warmup",
            "locator": "paragraph Condition 11, withdrawal before warm-up, pdf_page 5",
            "observation": "The meet pack permits notification of a heat withdrawal before warm-up, supporting zero counted starts absent actual participation in either language."
          }
        ]
      }
    ]
  }
}
```
