---
title: "Accept batch cpc96-99-resumed-20261210 cpc-97320 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-97320

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using undertaking services, funeral, cemeteries and cremation. No material title matched these terms. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Undertaker's arrangement and provision of an attended funeral ceremony in an existing chapel. Measure one completed ceremony and separate owned facilities, setup, transport and purchased services, excluding cemetery management and separate cremator operation.

Accept narrower from CPC 3.0 97320 to pcr.community-social-and-personal-services.other-services.undertaking-services (library/pcrs/community-social-and-personal-services/other-services/undertaking-services).

Author commit (author_commit): cf0e6d81417a7d64e7ee90c03633a433760dccf0; author: /root/author_97110; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/other-services/undertaking-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "14169bc228c3f58d112a8c092512b15317822a7bb1b69dce9e065fedec269269",
      "pcr.en-US.md": "dbea8b5fda5e2ae7dca153bda7edbf327cacda85e67cad2a643a55259501e8d2",
      "pcr.zh-CN.md": "bc632349faa7bce4d8400f58e2ec8ae3a4f53808e5fc632248ab0ffd6dd634e9",
      "structured.yaml": "3dcdfee026a6108405d7cc8ed3bc0e312cde016511f057d73cec72823f941afb"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "cf0e6d81417a7d64e7ee90c03633a433760dccf0"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/other-services/undertaking-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "14169bc228c3f58d112a8c092512b15317822a7bb1b69dce9e065fedec269269",
      "pcr.en-US.md": "dbea8b5fda5e2ae7dca153bda7edbf327cacda85e67cad2a643a55259501e8d2",
      "pcr.zh-CN.md": "bc632349faa7bce4d8400f58e2ec8ae3a4f53808e5fc632248ab0ffd6dd634e9",
      "structured.yaml": "3dcdfee026a6108405d7cc8ed3bc0e312cde016511f057d73cec72823f941afb"
    },
    "author_id": "/root/author_97110",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "The denominator is a documented attended chapel ceremony. No output is counted for a cancellation, and prior work may move once into an actual completed case. Attendance, time and number of vehicles are separate measurements.",
        "evidence": [
          {
            "pcr_pointer": "§§1–2, normalize_completed_attended_events and validate_event_and_handoff",
            "source_ref": "materials:86b438340fac3136738ce1cdad1c3de804ce118081485a4cc519579c95c453bb/existing-ceremony-hall",
            "locator": "section The Barsby Service Chapel, retained visible lines 116–121",
            "observation": "The provider identifies a purpose-built operating hall for a funeral or memorial. This supports facility type; actual mourners, presence of the deceased and completed delivery require the individual anonymous service record."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Case inventory balances actual receipts, use, retained stock, returns and discard. The selected service handles ordinary event materials and contracted care without treating the deceased as a material output.",
        "evidence": [
          {
            "pcr_pointer": "balance_actual_ceremony_materials, cp_care and custody_mobility_and_material_basis",
            "source_ref": "materials:7a43d5e1ec7ad1adc0dfb47e02f72855440a0255253548a5fdfeb428e7e7a535/included-before-separate-after-food",
            "locator": "pdf_page 2, section The Barsby Service Chapel, included drinks and separately available reception, physical p.2, retained lines 19–25",
            "observation": "The chapel brochure identifies included tea and coffee before the service and separately available catering afterwards. The two services support separate material and cleaning inventories; actual quantities require the in-scope records."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Shared chapel electricity, separate thermal delivery and contracted cold custody have distinct measured boundaries. Reconciled residuals may be attributed over eligible physical drivers; duplicate metered circuits, purchased services and in-house inputs are excluded.",
        "evidence": [
          {
            "pcr_pointer": "allocate_shared_venue_and_ordinary_custody and reconcile_venue_and_custody_energy",
            "source_ref": "materials:f75078fef825b30d72a3fe7730afe3b5be715e8ffe68ced03bc06cf9ff9c196d/observed-physical-custody-space",
            "locator": "section Firsthand visit, private arrangement and dedicated custody rooms, retained lines 72–75",
            "observation": "An on-site visitor records separate resting rooms, refrigeration and dressing accommodation. Their existence supports a distinct allocation boundary without implying every ceremony uses cold storage or any universal consumption factor."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "The narrower service is the director's attended chapel ceremony with contracted movement through handover. Technical disposition, grave opening, exhumation, cemetery management and standalone care remain distinct.",
        "evidence": [
          {
            "pcr_pointer": "§1 and custody_and_disposition_interface",
            "source_ref": "materials:7380b73a36e9189aa5aa80b12d20b5450b7d820753e5c3dde5582884fed88aa8/cpc-97320",
            "locator": "pdf_page 533, section CPC 3.0 97320 Undertaking services, pp. 533–533",
            "observation": "The UNSD subclass includes arranging ceremonies and carriage as well as interment, exhumation and funeral-parlour services. The selected ceremony and contracted transfers form a bounded subset."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "The first-party physical price-list page differentiates the chapel, hearse, conductor, officiant and crematorium. Tariffs establish commercial responsibilities and support no default activity level, emissions intensity or individual delivery claim.",
        "evidence": [
          {
            "pcr_pointer": "§1 and validate_event_and_handoff",
            "source_ref": "materials:18cb4218c435678699c1340a51aa75196a8b990a2930a817830dcdfe82aafd98/event-versus-crematorium-price",
            "locator": "pdf_page 5, section Example Barsby Service – Cremation",
            "observation": "The table lists hearse and conductor/bearers above third-party charges for an officiant and direct or attended-direct crematorium. Its amounts are financial; the PCR instead requires case-specific quantities and receiver evidence."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "The hearse service and collection vehicle use actual distinct eligible legs and a boundary-matched purchased service or operated inventory. Specific stock, transport and service flow UUIDs remain subject to authoritative matching.",
        "evidence": [
          {
            "pcr_pointer": "sum_actual_director_legs, funeral_hearse_vehicle_km and §5 inventory bindings",
            "source_ref": "materials:ac50d3911c0c53b03f0e67e51e2ef7407aec4bf82b8181bcb24ff2d3fb15fe6e/ceremony-and-hearse-resources",
            "locator": "section Coffin, Motor Hearse, Conductor & Pall Bearers, Barsby Service Chapel, retained visible lines 141–148",
            "observation": "The provider describes motor hearses, the director/conductor and bearers who drive and assist. The source verifies a service role, not travel distance, fuel type, emissions, or any LCA flow UUID."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "English and Chinese consistently require a deceased-present in-person ceremony, separate viewing/catering rooms, conditional custody and receiver handover. Both languages handle zero completions and common burdens with the same rule and row keys.",
        "evidence": [
          {
            "pcr_pointer": "Bilingual §§1–2, normalize_completed_attended_events, validate_event_and_handoff and structured.yaml",
            "source_ref": "materials:f75078fef825b30d72a3fe7730afe3b5be715e8ffe68ced03bc06cf9ff9c196d/observed-chapel-separateness",
            "locator": "section Firsthand visit to Upper Bond Street, onsite Barsby Service Chapel and separate catering suite, retained lines 67–69",
            "observation": "The on-site report separates the ceremony chapel and adjoining reception suite. Both language renderings preserve their different functions without counting a separately provided reception."
          }
        ]
      }
    ]
  }
}
```
