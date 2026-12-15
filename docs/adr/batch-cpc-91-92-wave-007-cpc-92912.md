---
title: "Accept batch cpc-91-92-wave-007 cpc-92912 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-08"
---

# Batch cpc-91-92-wave-007: cpc-92912

Decision: Review approved the scoped actual services for original PCR upgrading. Final mappings and candidates require both authorized qualification stamps and complete locally staged validation.

Approved by codex-cpc-91-92-controller at 2026-12-08T18:30:58.522Z.

Reuse search: Existing frozen PCR id and semantic directory verified. Current accepted edges and coverage checked at both ends; scoped material and reuse evidence controller/92912-controller-scope-wave004-20261209.json SHA-256 f48f504dd606461d77ec25ab1315970f15bc627181e479a3a70b83ed6066f3c3. Reusable general modules and methods may be referenced. No proxy or replacement record.

Semantic boundary: One verified completed instructor-delivered adult swimming lesson under the published YMCA of Greater New York staged pool instruction programme, to one actual participant in the declared lesson with its stage recorded. CPC 3.0 92912 expressly includes swimming instruction. Community YMCA adult swim classes are non-academic sports teaching outside academic school courses, lifeguard credentialing, public recreation pool admissions, competitive team practice, wellness therapy and normal membership. YMCA NYC Aquatics Center 2024 institutional impact report records 4,900 adult swim lessons. Its 2024 Community Benefit report has the same adult lesson indicator, separate from youth lessons, total participants and lifeguard training. Use these as actual occurrence at provider and age-segment level, never as per-stage attendance or participant count. Provider adult swim programme confirms the six offered adult stages, 18+ and published duration varying by branch. Capture one participant's actually delivered eligible lesson stage and teacher time. Meter or reconcile attributable lane-area-time, used water replacement, matched filtration/heat and actual water treatment including bathers and all facility uses, shared assets at real life, staff and supply roles and waste. Distinguish instructional and non-lesson user pools and wet/dry duration. No treatment concentrations or assumed energy constants.

Accept narrower from CPC 3.0 92912 to pcr.community-social-and-personal-services.education-services.sports-and-recreation-education-services (library/pcrs/community-social-and-personal-services/education-services/sports-and-recreation-education-services).

Author commit (author_commit): 77c2763990edb88635e1ecf1ee7f8443856f4846; author: /root/author_92120; independent reviewer: codex-cpc-91-92-controller.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/education-services/sports-and-recreation-education-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "39054448c2f662b3dcd1113bcc2340ca097efbc4c186fe6a6ae076076aea82e3",
      "pcr.en-US.md": "e2a4485bd91957e15e7f82fbf4608131f95fc8098ef4cff711e654360e0abe76",
      "pcr.zh-CN.md": "cff2e69d5a18d85c4cb0c9bba61bbadb67329df0100a8fe7675078e052e2612b",
      "structured.yaml": "23df6e716c17bd2318af920f8ba305515208987d299ab955a3b9e876aa1bb35c"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "77c2763990edb88635e1ecf1ee7f8443856f4846"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/education-services/sports-and-recreation-education-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "39054448c2f662b3dcd1113bcc2340ca097efbc4c186fe6a6ae076076aea82e3",
      "pcr.en-US.md": "e2a4485bd91957e15e7f82fbf4608131f95fc8098ef4cff711e654360e0abe76",
      "pcr.zh-CN.md": "cff2e69d5a18d85c4cb0c9bba61bbadb67329df0100a8fe7675078e052e2612b",
      "structured.yaml": "23df6e716c17bd2318af920f8ba305515208987d299ab955a3b9e876aa1bb35c"
    },
    "author_id": "/root/author_92120",
    "reviewer_id": "codex-cpc-91-92-controller",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "Count one distinct eligible adult completing one actual coached lesson at the observed branch and stage. A make-up is counted once at actual delivery. Bookings, partial attendance, cancellations, minutes and unique annual members cannot stand in for eligible completions.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#count_participant_lesson",
            "source_ref": "materials:e276a3e46f7c9674966f66cff5e4b64db284d76c87828a5585a34a8e6e15fe36/verified-92912-fact",
            "locator": "YMCA Adult Swim Lessons, stages 1–6 and age eligibility",
            "observation": "The provider describes the adult staged offering and location-dependent scheduled duration. Completed participant–lesson pairs require an actual instructor and attendance record."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Matched pool beginning/end stock and measured fill, make-up, verified external outflows/leaks and recorded losses close without adding recirculation. Keep separately observed shower input, actual backwash discharge and validated batch product consumption distinct.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#reconcile_basin_water",
            "source_ref": "materials:1fb802e1d282babd7f828b9a703b238c4714e88a7cf74d199317775c7828d6bd/verified-92912-water-waste",
            "locator": "NYC Health Code Article 165, physical p.23 §165.33(a)–(c)",
            "observation": "The original treats supply and discharge separately and distinguishes approved sewer routes and filter exceptions. The PCR requires the actual route and does not infer backwash volume from circulating volume."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Deduct direct uses and overlapping boundaries first. Match branch, basin, circuit, interval, causal duty and all beneficiary uses. Documented service-linked readiness can enter without producing a lesson; unrelated closure is excluded and unresolved differences remain explicit. Capital uses supported full-life all uses.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#allocate_linked_readiness",
            "source_ref": "materials:eeb1c3ed1440861e2f1d0dd8589b9fcd000cf3b29892015c70279e96d48ddf39/verified-92912-circulation",
            "locator": "NYC Health Code §165.29(b), physical p.20",
            "observation": "The requirement for continuous operation can make a real service support load outside a taught slot. It supplies no per-class consumption, actual compliance evidence or attribution fraction."
          },
          {
            "pcr_pointer": "pcr.en-US.md#allocate_group_and_shared_lanes",
            "source_ref": "materials:5dc91cc945954164ee729e66b374a73f5a61c74c4db5b1728de09717177688fc/physical-allocation",
            "locator": "PEF Annex I §4.5, physical allocation",
            "observation": "The annex supports direct subdivision and appropriate physical relationships; lane and bather drivers require the PCR's actual context and compatibility checks."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "Adult YMCA instructor-led swimming is a narrower instance of non-academic swim education. Pool access, rental, school curriculum, training competition, therapy, lifeguard testing, travel or membership do not give reference outputs under this branch-specific scope.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#select_club_instruction",
            "source_ref": "materials:0c7da594f4a755ab4628082d225e60c2035c0ee33fb2daedf0df656070ede5fd/verified-92912-fact",
            "locator": "CPC 3.0 frozen Explanatory Notes physical p.505, 92912–92919",
            "observation": "The note expressly includes swim instruction and excludes school incidental instruction and camps that are accommodation. The documented adult teaching route fits within its stated training boundary."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "Both YMCA 2024 reports show 4,900 adult swim lessons as one repeated aggregate. The separate youth, school-partnership and other activity fields are distinct, and neither report states the narrower completed pupil-class denominator or physical amounts. Published minutes describe schedules only.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#normalize_adult_lesson",
            "source_ref": "materials:3f3aedb5b94c951cb36b7e7bdf0f5a5bf136bd55c08c8072c684fc0a580851b9/verified-92912-fact",
            "locator": "Aquatics programme impact PDF p.1",
            "observation": "The figure is an organisation-level Adult Swim Lessons label rather than a branch, stage or unique-person count."
          },
          {
            "pcr_pointer": "pcr.en-US.md#validate_participant_lesson_denominator",
            "source_ref": "materials:aca015de52dcba62c3cca62effd247490e3773f726be3cd143257cb54ce331f3/verified-92912-fact",
            "locator": "2024 Community Benefit PDF p.2, Teaching New Yorkers to Swim",
            "observation": "The same adult total appears next to other classes of aquatics indicator. The PCR does not add duplicated reporting of the same activity."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "Actual product grade and as-supplied mass prove conditional treatment use, distinct from water-quality readings. Use disjoint pump/room electricity and actual net heat with correct flow×time×density×heat-capacity×differential units. No invented product quantity, installed technology or bound flow UUID.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#treatment_material_by_lot",
            "source_ref": "materials:39b81d549f2635a600c9226bea285915c149be76ec1f88260c545782106f9626/verified-92912-pool-records",
            "locator": "NYC Health Code §165.39(a), physical p.24",
            "observation": "The original lists water added, operating times, chemical additions and chlorine/pH results as distinct records. Actual formulation, batch density and measured use remain case requirements."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both language editions retain lesson completion, the adult stage, no pooled publication denominator, disjoint utility modes and conditional dosing. The Chinese kJ-to-MJ, reserve operation and abandonment treatments match the English formula and rendered inventory.",
        "evidence": [
          {
            "pcr_pointer": "pcr.zh-CN.md#calculate_net_pool_heat",
            "source_ref": "materials:eeb1c3ed1440861e2f1d0dd8589b9fcd000cf3b29892015c70279e96d48ddf39/verified-92912-circulation",
            "locator": "NYC Health Code §165.29(b)",
            "observation": "Both languages distinguish physical circulation and any actual consumed net heat from a presumed equipment nameplate or stated operating obligation."
          },
          {
            "pcr_pointer": "pcr.zh-CN.md#verify_staged_activity",
            "source_ref": "materials:e276a3e46f7c9674966f66cff5e4b64db284d76c87828a5585a34a8e6e15fe36/verified-92912-fact",
            "locator": "Adult Swim Lessons stage and planned timing blocks",
            "observation": "Both renderings preserve location variation and require an independently observed wet/deck split."
          }
        ]
      }
    ]
  }
}
```
