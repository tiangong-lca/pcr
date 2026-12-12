---
title: "Accept batch cpc96-99-resumed-20261210 cpc-96910 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-96910

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using amusement park, attraction services, coin-operated amusement, carousel. Adjacent material titles include Fairground amusements: complete steel/FRP electric carousel manufacture. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Operation of an amusement-park carousel whose rides are included in park admission. Model a rider-cycle at recorded occupancy, idle electricity, equipment and shared site loads with park admission treated consistently; exclude independent coin-operated machines.

Accept narrower from CPC 3.0 96910 to pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.amusement-park-and-similar-attraction-services (library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/amusement-park-and-similar-attraction-services).

Author commit (author_commit): 25d88b1d903cde93fc5ebfe4f28e48aa56a24865; author: /root/author_97110; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/amusement-park-and-similar-attraction-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "ebf2c15a5361439554a2937cec2fc585f5a7286d359e1de3feddb783db8d7994",
      "pcr.en-US.md": "da5ccc58e1f43caadf68880187a4d8147472c892b52c14577fec26626c00ac1c",
      "pcr.zh-CN.md": "889582d299178f8e5a4910026e86fc3c9409efde398290e39631383f9e4382ca",
      "structured.yaml": "715f4376a8841c95aad3657043c815635f4374d6c9b35f5c66d90a954a3712ff"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "25d88b1d903cde93fc5ebfe4f28e48aa56a24865"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/amusement-park-and-similar-attraction-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "ebf2c15a5361439554a2937cec2fc585f5a7286d359e1de3feddb783db8d7994",
      "pcr.en-US.md": "da5ccc58e1f43caadf68880187a4d8147472c892b52c14577fec26626c00ac1c",
      "pcr.zh-CN.md": "889582d299178f8e5a4910026e86fc3c9409efde398290e39631383f9e4382ca",
      "structured.yaml": "715f4376a8841c95aad3657043c815635f4374d6c9b35f5c66d90a954a3712ff"
    },
    "author_id": "/root/author_97110",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "Count one passenger completing one dispatched moving cycle and disembarking. Repeat rides count only as separately completed cycles. Available seats or park entries do not indicate ridership.",
        "evidence": [
          {
            "pcr_pointer": "§§1,3,8–9",
            "source_ref": "materials:856ab2886bd0eeef118a97473fe5e72c66f7ea02e1722b663cfa069c7acef245/boarding-and-ride-output",
            "locator": "section Accessibility, Ride Description, Attraction Access and Riding Position, retained visible lines 58–65",
            "observation": "The operator describes moving animal positions and chariots, passenger positions and a required companion in some cases. The gate counts actual passengers on a completed movement."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Purchased coating and replacement fixtures, retained stock, installed items and attributable disposal remain separate. An installed replacement is not automatically the same physical quantity as a discarded item.",
        "evidence": [
          {
            "pcr_pointer": "§§6,8 balance_maintenance_materials",
            "source_ref": "materials:68391ee205d7357a74196e66535c1dc9b803c1d9c8995e84403ea6c4043374c7/led-and-panel-figure-work",
            "locator": "section S2E6 All the King’s Horses, audio timestamp 16:57–17:19",
            "observation": "The technicians report a staggered LED conversion and refurbishment of panels and figures. This establishes physical maintenance activity without assuming quantities or waste routes."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Disjoint meters or total ride feed determine energy, including unoccupied, standby and shutdown periods. Common power is partitioned from the upstream pool once.",
        "evidence": [
          {
            "pcr_pointer": "§§4,7,8 reconcile_ride_and_shared_power",
            "source_ref": "materials:425a638de8efce09d626f31c8c7d20f1bc7698d9b66aec34f010cc3a6b03502c/separate-drive-light-and-control-rating",
            "locator": "pdf_page 2, section Current product-linked Chance 2025 Spec Sheet, specifications and power requirements",
            "observation": "The Chance sheet distinguishes separate electrical drive, lighting and control requirements. Published technical ratings are not actual operating energy."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "Movement of an admission-bundled installed ride is within amusement park operations. Separate ride tickets and free stationary access are outside the study route.",
        "evidence": [
          {
            "pcr_pointer": "§§1,2,5",
            "source_ref": "materials:f95c5c868c2f6067d50991cddef0fad4083e257330bfbf31f7a0f95af088c876/same-ticket-open-attractions",
            "locator": "section Pick Your Date Ticket, changes and included open rides, retained visible lines 47–59",
            "observation": "Holiday World states its ticket includes access to open rides subject to eligibility. Checking the operator's ride page verifies the carousel belongs to the studied offer."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "The 2020 work report and a current supplier specification serve distinct purposes. No manufacturer capacity, cycle duration, retrofit quantity or material lifetime is transferred to the study.",
        "evidence": [
          {
            "pcr_pointer": "§§1,8,11",
            "source_ref": "materials:68391ee205d7357a74196e66535c1dc9b803c1d9c8995e84403ea6c4043374c7/paint-refurbishment",
            "locator": "section S2E6 All the King’s Horses, audio timestamp 16:34–16:39",
            "observation": "The operator described repainting at the cited time in an identifiable maintenance program. The method requires site records for quantities and later operations."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "Drive, lighting, control, optional sound and site loads have distinct custody and datasets. Washing or component retirement is included only with affirmative site evidence.",
        "evidence": [
          {
            "pcr_pointer": "§§6,7,8 apportion_asset_life; manifest",
            "source_ref": "materials:68391ee205d7357a74196e66535c1dc9b803c1d9c8995e84403ea6c4043374c7/electrical-work-light-systems",
            "locator": "section S2E6 All the King’s Horses, audio timestamp 16:18–16:28",
            "observation": "The operator's technicians identify electrical and lighting work on the specific carousel. The evidence does not imply every possible auxiliary or a matched library UUID."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both language renderings require actual passengers in motion, classify authorized companions consistently and retain distinct stationary access, interruptions and empty cycles.",
        "evidence": [
          {
            "pcr_pointer": "EN/ZH §§1,3,6–9",
            "source_ref": "materials:ead592b3e9aec50d6138dc0c9645addc7dd37d4c14443b8d882cd06c20eaacff/standalone-ticket-and-stationary-access",
            "locator": "section Admission and Sensory-Friendly Hours, retained visible lines 25–37",
            "observation": "Glen Echo describes separate tickets and access while the carousel is not moving. Both languages distinguish this case from a completed admission-bundled ride."
          }
        ]
      }
    ]
  }
}
```
