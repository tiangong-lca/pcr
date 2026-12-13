---
title: "Accept batch cpc96-99-resumed-20261210 cpc-96422 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-96422

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using nature reserve, national parks, tourist guides, botanical and zoological. No material title matched these terms. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Operation of a marked walking visitor trail in a designated nature reserve, including access management and documented trail and visitor-facility upkeep. Count actual visits using a disclosed counting method; separate unrelated conservation projects and guided-tour contracts.

Accept narrower from CPC 3.0 96422 to pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.nature-reserve-services-including-wildlife-preservation-services (library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/nature-reserve-services-including-wildlife-preservation-services).

Author commit (author_commit): bdc6bd1477096212749469dd8c65a9d39f96bc00; author: /root/author_96111; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/nature-reserve-services-including-wildlife-preservation-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "fe1b047e9f6327df855a2cbca9faad8e848646ef98f1bbc96a6f464cf37283a6",
      "pcr.en-US.md": "639124084842b63b9ed7efcf6498e2914a1f13f9b898c03a1c38c905768ebe85",
      "pcr.zh-CN.md": "b4446b375afb8e577f179949be9e181da8f6515631f844309a105c72f228c889",
      "structured.yaml": "f2813f6df7dbe0df35fa58061d9b201f76754f0cc329368d763cf76e17bcaa19"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "bdc6bd1477096212749469dd8c65a9d39f96bc00"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/nature-reserve-services-including-wildlife-preservation-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "fe1b047e9f6327df855a2cbca9faad8e848646ef98f1bbc96a6f464cf37283a6",
      "pcr.en-US.md": "639124084842b63b9ed7efcf6498e2914a1f13f9b898c03a1c38c905768ebe85",
      "pcr.zh-CN.md": "b4446b375afb8e577f179949be9e181da8f6515631f844309a105c72f228c889",
      "structured.yaml": "f2813f6df7dbe0df35fa58061d9b201f76754f0cc329368d763cf76e17bcaa19"
    },
    "author_id": "/root/author_96111",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One completed eligible day-walking episode is the reference, with through routes, repeated sensor crossings and people who pass no covered sensor reconciled.",
        "evidence": [
          {
            "pcr_pointer": "§§3,8 c_eligible_episodes",
            "source_ref": "materials:e1abba03ce6d51aba338305719702667cea7ff0663f0773ef27b3ba6a42700a4/matched-return-crossings",
            "locator": "pdf_page 15, printed_page 6, section Methods and Data Analysis",
            "observation": "The Bartlett report divided event counts by two specifically for its out-and-back route and documented visual calibration. The PCR restricts a local equation to the observed route and denominator."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Water supply, removed residual solids and pumped vault contents remain separate physical lines. An emptying event must match actual storage and treatment.",
        "evidence": [
          {
            "pcr_pointer": "§§6,8 c_resources and vault_toilet_waste",
            "source_ref": "materials:977f542cd0b544499d6cbe06ece139679f9df6773fe64480a08b791cb3ca75b4/designated-trail-and-facilities",
            "locator": "section Quick Facts and amenities",
            "observation": "The NPS route describes potable supply, resthouses and vault or composting toilets. The PCR conditions pumping on a documented vault destination and retains the relevant stock period."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Routine maintenance is divided by actual place, beneficiaries and physical cause; extraordinary restoration and conservation stay separate. Lifetime and closure activity are not additional visits.",
        "evidence": [
          {
            "pcr_pointer": "§§5,7 a_maintenance, a_cohort",
            "source_ref": "materials:4fc2fdc58e6e54a7060a8d8ddaa0086b7d805e439e8537e6c8b129efcf5d54c6/implemented-annual-upkeep",
            "locator": "pdf_page 135, printed_page 133, section Condition Assessment, assessed 23 October 2020",
            "observation": "The assessed trail had routine maintenance, natural rockslides, visitor erosion and exceptional restoration work. The original distinguishes actions with unlike physical drivers."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "The service is the protected area's managed marked walking access; independent guiding and overnight or vehicle excursions remain separately supplied activities.",
        "evidence": [
          {
            "pcr_pointer": "§§1,2,5",
            "source_ref": "materials:7759456757517c79462055c48f55c1660ee5dafc4d7d3e787b9eae68934dc4ed/cpc-96422",
            "locator": "pdf_page 527, section CPC 3.0 96422 Nature reserve services including wildlife preservation services, pp. 527–527",
            "observation": "The UN includes national parks, nature parks and reserves and the access and upkeep of those areas. This service covers only an operating walking-route subset."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "Route counts and dwell samples cannot establish a universal distance, duration or completed visits. Local direction and user-type observations govern.",
        "evidence": [
          {
            "pcr_pointer": "§§4,8 c_eligible_episodes, §§9,11",
            "source_ref": "materials:910298bf5f0252b25d309c6e67d3ee0114855eef98e279863a61903fd9c2409c/corridor-sensors-and-manual",
            "locator": "section The study and Methods",
            "observation": "The Grand Canyon study used selected segments and separate observation forms and periods. Its field sampling limits the meaning of sensor counts."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "Pack-animal maintenance freight is represented only where evidenced as distinct service, matched by payload and loaded distance. It is separate from passenger outings and permits no invented flow identifier.",
        "evidence": [
          {
            "pcr_pointer": "§§6,8 maint_pack_mule and c_support; manifest review_metadata",
            "source_ref": "materials:90415e6be2b798398692e9ca2f4c809b4119864c0de0221f8e6c72e8b075fe8e/administrative-load-haul",
            "locator": "pdf_page 12, printed_page 6, section Chapter 1, purpose and need; existing administrative stock uses",
            "observation": "The NPS specifically describes administrative stock carrying supplies and dirt for corridor trail work. No typical load or route distance is supplied."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both languages allow same-entry and through-route visits, condition turnbacks and require measured eligibility rates. All nine exchanges retain matching directions, units and protocols.",
        "evidence": [
          {
            "pcr_pointer": "EN/ZH §§1,3,6–9",
            "source_ref": "materials:1d9115e10d4630432416c70e8ffd30d32e1c896e4aac197a9e757351c18df04c/observation-grain-and-gates",
            "locator": "section Visitor Use Levels; Estimating Visitor Use Across Space and Time",
            "observation": "The parks source distinguishes counts of people passing a point and counts at a specific place and time. Both versions preserve that distinction at the participant episode."
          }
        ]
      }
    ]
  }
}
```
