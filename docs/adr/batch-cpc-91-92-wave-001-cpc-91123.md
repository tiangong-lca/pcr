---
title: "Accept batch cpc-91-92-wave-001 cpc-91123 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-08"
---

# Batch cpc-91-92-wave-001: cpc-91123

Decision: Reviewed bounded source-backed upgrades to six original CPC service methods for dual-stamp factual and machine qualification. Mapping acceptance is contingent on that qualification and the full library gate.

Approved by codex-cpc-91-92-controller at 2026-12-08T06:09:40.434Z.

Reuse search: Reconciled CPC 3.0 accepted mapping in both directions against the baseline and 52 frozen originals, with no competing edge for this original. Retain this identity and directory. Prior shared-material queries, source limits and scope evidence retained in controller/91123-independent-review.json and 91123-scope-investigation.json; reuse 9ea757af.

Semantic boundary: First issued standard public residential potable-water availability determination from existing mains without extension or upgrade. Frozen CPC pp.490–491 and the signed Seattle WAC establish public water-supply administration. Joint dispositions qualify only where the potable-water decision and actual resources can be separated.

Accept narrower from CPC 3.0 91123 to pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-housing-and-community-amenities (library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/public-administrative-services-related-to-housing-and-community-amenities).

Author commit (author_commit): fc9b20fdc4cb5cc59f7d2ab815abd277a9021c0b; author: codex-author-91112; independent reviewer: codex-cpc-91-92-controller.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/public-administrative-services-related-to-housing-and-community-amenities",
    "workspace": "current",
    "files": {
      "manifest.yaml": "22f9d936f2674de92b7007115e957e16e356c7437e2666ac29e8d0bf0ae50c4d",
      "pcr.en-US.md": "6befa10cc436303f1246307fa066a88830f31607517ada6c57118d400c05f164",
      "pcr.zh-CN.md": "830b532064b8882751d9eece7e30d279d26d208b15d68b7a8c43cf7520a6a08d",
      "structured.yaml": "75e72f50339e71f006f6da1fffdb5b68a301df1e4170ad844109d18f78a532e7"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "fc9b20fdc4cb5cc59f7d2ab815abd277a9021c0b"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/public-administrative-services-related-to-housing-and-community-amenities",
    "workspace": "current",
    "files": {
      "manifest.yaml": "22f9d936f2674de92b7007115e957e16e356c7437e2666ac29e8d0bf0ae50c4d",
      "pcr.en-US.md": "6befa10cc436303f1246307fa066a88830f31607517ada6c57118d400c05f164",
      "pcr.zh-CN.md": "830b532064b8882751d9eece7e30d279d26d208b15d68b7a8c43cf7520a6a08d",
      "structured.yaml": "75e72f50339e71f006f6da1fffdb5b68a301df1e4170ad844109d18f78a532e7"
    },
    "author_id": "codex-author-91112",
    "reviewer_id": "codex-cpc-91-92-controller",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One released standard positive decision for a new domestic potable-water case is the reference service; measurement, linked dossier and normalization use the same distinct eligible case population.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §3; §4 case_count; §8 count_first_issue",
            "source_ref": "materials:297b7e0bb59688724b9b54058180e83ef5435369b96115f3467d3b22bd80ba07/issued-standard-case",
            "locator": "Seattle Hearing Examiner Exhibit 4, PDF pp.2–5, WAC 20181384",
            "observation": "One signed decision for a multi-dwelling project under unchanged existing mains. Pages, dwellings, referral copies and subsequent order do not create units. The exhibit establishes issuance; subsequent exact first-release proof remains a study requirement."
          },
          {
            "pcr_pointer": "pcr.en-US.md §8 cohort_bridge and scale_case_inventory",
            "source_ref": "materials:d881813d5f109d041c4191f61c4f2112ff0f7cb4a4a6fdb662d37f675d928ea2/development-review",
            "locator": "SPU 2019 plan PDF pp.146–147 and CS-101 PDF pp.195–197",
            "observation": "The report distinguishes receipt, review and disposition. The rule joins effort across windows to the qualifying service and requires a positive N before dividing physical quantities."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "The administrative product has no production mass yield. Physical exchanges have their own inventory reconciliation, and counterpart case transfers and dispositions cannot be booked as duplicate products or discarded stock.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §6 internal dossiers, office_paper, discarded_paper; §8 cp_media and physical_exchange",
            "source_ref": "materials:297b7e0bb59688724b9b54058180e83ef5435369b96115f3467d3b22bd80ba07/issued-standard-case",
            "locator": "Exhibit 4, PDF pp.2–5",
            "observation": "Four certificate pages remain one administrative record. The method measures paper by format and basis weight or weighing, reconciles issue, return, retained/dispatch and actual waste, and adds qualified route-specific exchanges separately. The source gives no mass values."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Direct assignment precedes physical sharing across the full set of users; rejected or inseparable cases do not vanish from shared-driver totals. Asset, office and supplier coverage closes without double counting.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §7 direct_shared, lifecycle_shares, nonoutput_work; §8 common_physical_share and lifetime_asset_share",
            "source_ref": "materials:9c0539386acaf50a231da3169019c1d030d7caa7db1956a08c69b3dabd31f205/physical-causality",
            "locator": "Corrected Annex I §4.5, PDF pp.87–88",
            "observation": "Subdivision and causal physical allocation motivate the rule. Each complete time/asset pool includes other users and residual capacity, subtracts direct amounts once and excludes embedded supplier stages from separately booked operations."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "CPC 91123 covers administration of water regulation. The method applies to a bounded residential standard decision using an existing main and separately traceable water scope, with independently delivered functions outside.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §1, §2, §5 water_split and excluded_physical",
            "source_ref": "materials:b21bc8ed87dd171257f9ffd6bc98abd077840e156e21180a44135a2ce45dd1e4",
            "locator": "Frozen CPC 3.0 pp.490–494; 91123, 91133, 91140",
            "observation": "Public water-supply regulation is expressly included; construction approvals, physical water supply, and environmental programme administration remain distinct."
          },
          {
            "pcr_pointer": "pcr.en-US.md §1 current combined route and §9 valid_first_issue",
            "source_ref": "materials:0aa9149c41ee407d517de221986cbe15c8add1da12015aca2fef0d30aaa45fe7/current-joint-rule",
            "locator": "WTR-440 §§VI–VII, PDF pp.5–7",
            "observation": "A shared current document may cover drainage/wastewater, no-service and other decisions. Only an eligible separable new domestic standard decision qualifies. No assumption based on headings or historical channel."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "Source editions and observations support the occurrence and modelling process. No aggregate or case length becomes a default physical quantity.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §1 historical case and §11 spu-wac-2018",
            "source_ref": "materials:297b7e0bb59688724b9b54058180e83ef5435369b96115f3467d3b22bd80ba07/issued-standard-case",
            "locator": "Exhibit 4 PDF p.2; signed 24 October 2018",
            "observation": "Case reports approved status with no distribution change and a distinct later water order. It supplies no default duration, paper, energy, or route quantities."
          },
          {
            "pcr_pointer": "pcr.en-US.md §8 cp_site and §11 spu-ghg-2022",
            "source_ref": "materials:8007885cb9a9bbeb29c4e0287fe2a08cb626847c6aa3c1a3e804dcd43d3d003a/facility-resource-boundary",
            "locator": "SPU 2022 GHG inventory PDF pp.4,11,20",
            "observation": "Facility operational categories and whole-provider boundaries are cited. Disaggregated office usage, factors and constituent release amounts must be justified with study records."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "The public provider uses administrative and hydraulic records to assess existing main eligibility. Authority case work consumes resources distinct from the proposed water delivery and physical assets being reviewed.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §5 authority_gate and resource_gate; §6 capacity_review and case_support; manifest unresolved.inventory_flow_uuids",
            "source_ref": "materials:d881813d5f109d041c4191f61c4f2112ff0f7cb4a4a6fdb662d37f675d928ea2/development-review",
            "locator": "Development Services §§18.5.1–18.5.2; CS-101 §§3–4",
            "observation": "Domestic flow/pressure check uses observed/proposed records. Independent tests, field infrastructure, pumping and residential consumption are excluded. Office electricity, optionally hosted workload, print and physically verified travel are distinct. Specific flow UUIDs remain unbound and documented; no publisher name is claimed for them."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both language renderings preserve the first-issue object, all 9 qualifiers, matched N, conditional route rules and all-user and full-life allocations.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §§1–11 and pcr.zh-CN.md §§1–11, especially water_split, valid_first_issue, cp_site, cp_assets and scale_case_inventory",
            "source_ref": "materials:0aa9149c41ee407d517de221986cbe15c8add1da12015aca2fef0d30aaa45fe7/current-joint-rule",
            "locator": "WTR-440 §VI, PDF pp.5–6; paired rule IDs and 25 corresponding cards",
            "observation": "Compared both renderings, including new potable-water, standard status and no-change tests; separability, carryover, retained versus discarded material, lifetime stages, and unit/case counts are aligned. The retained English and Chinese exact bytes are unchanged from the earlier complete root review."
          }
        ]
      }
    ]
  }
}
```
