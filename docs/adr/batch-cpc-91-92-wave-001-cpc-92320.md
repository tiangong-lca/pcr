---
title: "Accept batch cpc-91-92-wave-001 cpc-92320 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-08"
---

# Batch cpc-91-92-wave-001: cpc-92320

Decision: Reviewed bounded source-backed upgrades to six original CPC service methods for dual-stamp factual and machine qualification. Mapping acceptance is contingent on that qualification and the full library gate.

Approved by codex-cpc-91-92-controller at 2026-12-08T06:09:40.434Z.

Reuse search: Reconciled CPC 3.0 accepted mapping in both directions against the baseline and 52 frozen originals, with no competing edge for this original. Retain this identity and directory. Prior shared-material queries, source limits and scope evidence retained in controller/92320-scope-investigation.json and 92320-author-evidence.json; reuse 785cfd74.

Semantic boundary: Delivered full Portuguese lower-secondary CEF Tipo 2 bakery and pastry pathway, including school training, host placement and final practical assessment delivery. ISCED 254 vocational and verified Valongo provider activity; upper-secondary professional and separately supplied goods outside.

Accept narrower from CPC 3.0 92320 to pcr.community-social-and-personal-services.education-services.lower-secondary-education-services-technical-and-vocational (library/pcrs/community-social-and-personal-services/education-services/lower-secondary-education-services-technical-and-vocational).

Author commit (author_commit): c4431ab79a1fa65efeb837a4dfb5ef5551ab10d0; author: codex-author-92120; independent reviewer: codex-cpc-91-92-controller.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/education-services/lower-secondary-education-services-technical-and-vocational",
    "workspace": "current",
    "files": {
      "manifest.yaml": "76106462ce5d547ce118f6e2772b225acf8634ed31328a680c19c96a21049362",
      "pcr.en-US.md": "4d644a343caeab149881f91070832ec4d748d29b840370ce040606a16f44316f",
      "pcr.zh-CN.md": "b3339402088b6b088f278c6b3b230292af94c0bc362fe7173c370112e4c571a9",
      "structured.yaml": "df1b6ea5ef46d7eb130564f45a3acd4aecba5688740f056e15d8701bb0d8324c"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "c4431ab79a1fa65efeb837a4dfb5ef5551ab10d0"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/education-services/lower-secondary-education-services-technical-and-vocational",
    "workspace": "current",
    "files": {
      "manifest.yaml": "76106462ce5d547ce118f6e2772b225acf8634ed31328a680c19c96a21049362",
      "pcr.en-US.md": "4d644a343caeab149881f91070832ec4d748d29b840370ce040606a16f44316f",
      "pcr.zh-CN.md": "b3339402088b6b088f278c6b3b230292af94c0bc362fe7173c370112e4c571a9",
      "structured.yaml": "df1b6ea5ef46d7eb130564f45a3acd4aecba5688740f056e15d8701bb0d8324c"
    },
    "author_id": "codex-author-92120",
    "reviewer_id": "codex-cpc-91-92-controller",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "The denominator is the number of complete documented learner pathways delivered, including required placement and assessment participation. It excludes unstarted, incomplete and duplicated delivery. A completed learner can fail the assessment.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §3, count_delivered_pathways, cp_delivery, derive_pathway_count",
            "source_ref": "materials:0950bf12352b552eb49006a3c802d992dfc2a0d977ba965289f1ada48b1517fa",
            "locator": "Joint Order 453/2004 PDF pp.3,5,6,10; Arts.2,3,8,15 and Annex II",
            "observation": "The formal curriculum includes practical workplace and final assessment components. Neither the official timetable nor grade outcome measures actual delivery. The same verified positive integer D is used once per compatible numerator."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "School and placement workshop balances use actual material custody, stock, moisture and effluent. Product, reuse and waste are tracked separately from educational output.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §6 school_batches, workshop_hygiene and host_practice; cp_food_destination, cp_host_food and close_batch_balance",
            "source_ref": "materials:504482157ec1b2184237d551a34d60c2dfdc42f2a6604ad725edd24e9f0ee5d1",
            "locator": "Industrial bread production process description and wastewater section",
            "observation": "Observed material and utility stages support the collection categories, not school quantities. Net stock changes, wet versus dry bases, evaporation, retained mass, discharged water and separately removed fats/solids are reconciled without double counting."
          },
          {
            "pcr_pointer": "pcr.en-US.md §7 classify_food_benefit",
            "source_ref": "materials:e472900febf28f576bfa910c53ea7a8b0fc8d31b9c23a04b307b293021b272bd",
            "locator": "Municipal 2017 Expoval final report, PDF/printed p.23 §4.1.3",
            "observation": "Students completed biscuit production for the exhibition project. The final version explicitly leaves type, delivery to visitors and sale unverified. No co-product status or avoided-product credit is inferred."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "School and host allocation follows subdivision, measured activity and complete physical pools. Food co-products require separate documented benefit and the shared estate is closed over the whole life.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §7 divide_mixed_loads, partition_independent_outputs, allocate_lifetime_benefit; §8 close_shared_pool and assign_lifetime_quantity",
            "source_ref": "materials:4da9ab148edb62ad4dd186052844f3e246f20d0cbb752d1e06d4a7684c54d2d2",
            "locator": "Corrected Annex I §§4.4.4 and 4.5, PDF pp.59,87–88",
            "observation": "First remove direct curriculum and commercial loads. Measure oven and idle operation, split actual mixed demand across all uses, preserve sanitation/meter boundaries and reconcile capital. Physical food balance does not set the allocation fraction."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "The full route qualifies within 92320 because it is formal occupational lower-secondary education. Professional upper-secondary, standalone assessment, separate commercial food production and generic cookery fall outside.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §§1–2, bound_curricular_delivery and verify_programme_classification",
            "source_ref": "materials:d128262104f2448cd3040ddf318e565818e5693bbd95af9816e5a40b80315fbe",
            "locator": "Frozen CPC 3.0 PDF pp.500–502, 92310/92320 and 92330/92340",
            "observation": "Technical and vocational ISCED 2 services include the programme. Occupational delivery is required; general lower-secondary and upper-secondary routes are distinct."
          },
          {
            "pcr_pointer": "pcr.en-US.md §§1 and 5, pt-cef-level",
            "source_ref": "materials:611ccec7a1d6d59e8d944429d1c0fdb1877819ac9c55a4aca1870d3f88171c21",
            "locator": "Cedefop/ReferNet Portugal spotlight PDF p.3 vocational CEF branch",
            "observation": "Lower-secondary CEF shows ISCED-P 254 and EQF 2. The national statute and approved cohort identify the exact Tipo 2 pathway, rather than treating an aggregate family chart as hours or case proof."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "Actual historical delivery and recent programme administration are separately supported. No public report is used to estimate missing learner completion or environmental intensity.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md scope second paragraph; §11 valongo-municipal-survey and valongo-self-evaluation",
            "source_ref": "materials:83c637dea4e76f2d8e9c4957d3cee8ed73df97284aca9758f363cd099b29826a",
            "locator": "Municipal Education Plan PDF p.54 table 38",
            "observation": "One table row documents AE Valongo CEF baking/pastry, four classes and 82 learners in 2012/13. These counts evidence historical supply, never a current denominator."
          },
          {
            "pcr_pointer": "pcr.en-US.md scope second paragraph; §11 valongo-operations-2026",
            "source_ref": "materials:1953e758144473524bf5af9701e1b6cec9f655e9dc4e611c39288b5c958dd097",
            "locator": "31 Jan 2026 operations register PDF pp.188,229, PESSOAS-FSE+-02005000 and -03368800",
            "observation": "Occupation and course type are identified. Author and reviewer distinguished administrative participants/planned dates from delivery, attendance, host and final assessment, which require individual records."
          },
          {
            "pcr_pointer": "pcr.en-US.md scope second paragraph; §11 valongo-actual-report",
            "source_ref": "materials:d54ec2495490471a0a3a52389f11487f7b5429dccc16124a0e9128415db4ac68",
            "locator": "PARF school activity PDF pp.17,20 (printed pp.16,19)",
            "observation": "School report records actual general CEF support and assessed outcomes using MISI/INOVAR. The aggregate cannot establish pastry individual completion."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "The activity has occupational substance through school-side process, separate training-host boundary, hygiene and verified output destinations. Flow examples do not claim a provider-specific recipe or unverified UUID.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md bound_host_training, bound_batch_service, cp_host and Applying the inventory; manifest unresolved.inventory_flow_uuids",
            "source_ref": "materials:ab78abca3ea20d118933cb59dba4d9e2116504b99aeb050523d41981e2015d9d",
            "locator": "CEF provider assessment list, bakery/pastry production and occupational hygiene and safety",
            "observation": "Actual provider curriculum distinguishes this route from generic cookery. Atomic exchanges reflect observed recipes and route evidence, and dissimilar host equipment, fuels, cleaning formulations and material destinations require separate records. No selected flow UUID is asserted."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "English and Chinese keep the same verified qualifier, completion object, assessment and placement requirements, food custody conditions, and all-beneficiary physical reconciliation.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md and pcr.zh-CN.md §§1–11, especially count_delivered_pathways, close_batch_balance, normalize_education_inventory, reject_invalid_pathways",
            "source_ref": "materials:0950bf12352b552eb49006a3c802d992dfc2a0d977ba965289f1ada48b1517fa",
            "locator": "Joint Order PDF pp.3,5,6,10 and paired rule IDs, 43 cards, 10 qualifiers",
            "observation": "Read both narratives and conditional quantities; one item/一件 explicitly denotes the native Item(s) group with no conversion difference. 14 source IDs align. Both clarify that exhibition output occurrence does not prove transfer/sale and reject funding, passing or preplanned hours as the denominator."
          }
        ]
      }
    ]
  }
}
```
