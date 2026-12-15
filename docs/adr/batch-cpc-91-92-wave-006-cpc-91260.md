---
title: "Accept batch cpc-91-92-wave-006 cpc-91260 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-08"
---

# Batch cpc-91-92-wave-006: cpc-91260

Decision: Review approved the scoped actual services for original PCR upgrading. Final mappings and candidates require both authorized qualification stamps and complete locally staged validation.

Approved by codex-cpc-91-92-controller at 2026-12-08T17:56:12.972Z.

Reuse search: Existing frozen PCR id and semantic directory verified. Current accepted edges and coverage checked at both ends; scoped material and reuse evidence controller/91260-controller-scope-wave004-20261209.json SHA-256 205f629fad46fb08aaf5f108509db26b3bc56084fc31f710cfcf729caff65f97. Reusable general modules and methods may be referenced. No proxy or replacement record.

Semantic boundary: One documented closed FDNY public fire department response to a confirmed structural residential fire, from evidence of eligible actual response activity through final case closure. Use the actual residential incident class and deduplicated incident rather than number of fire companies. CPC 3.0 91260 includes official fire protection and fire fighting services. Public FDNY response to a structural residential fire is a bounded provider and emergency type. Exclude patrol, false alarm, medical-only attendance, nonresidential/nonstructural fires, inspection/education, building fire emissions and reconstruction and related government identity setup. New York City FY2024 Mayor’s Management Report physical p.88 table distinguishes 19,544 actual structural residential fires from nonresidential, nonstructural and false alarm classes. FDNY's 8m42-w767 published data description explicitly captures creation through closure and resource assignment. No public aggregate demonstrates single private dwelling case closure, methods or summary inventory. Provider study requires actual closed and confirmed eligible de-identified records. Collect documented actual event resource exchanges only, using observed energy, fleet resource use, treatment, separately attributable washed material/physical consumption and full-life/shared readiness when in matched scope. Keep event count independent of number of responding units, same-case updates and emissions caused by the building fire. No response instructions, incident addresses, operational safety details or resource assumptions from reported time or counts.

Accept narrower from CPC 3.0 91260 to pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.police-and-fire-protection-services (library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/police-and-fire-protection-services).

Author commit (author_commit): 6efed0becdaee345b7078b101263f4d60b04fb23; author: /root/author_91113; independent reviewer: codex-cpc-91-92-controller.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/police-and-fire-protection-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "55576f7d68598b8d5869110fd6b3f247d99d8ea4282a00c2b787d7d7e69dbee7",
      "pcr.en-US.md": "8154ada84b3d3b6bf7d6c37342c637c60b544cb8231b4b682823dc1ea44d4dd4",
      "pcr.zh-CN.md": "40e16c4b578e1031d8a77180bbca12bab31ee5fbdf68416f2d795a448db60f87",
      "structured.yaml": "802a41870c2dda46976e45ac503aa072a654e9232ba2f68badb1f6dcdc43a385"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "6efed0becdaee345b7078b101263f4d60b04fb23"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/police-and-fire-protection-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "55576f7d68598b8d5869110fd6b3f247d99d8ea4282a00c2b787d7d7e69dbee7",
      "pcr.en-US.md": "8154ada84b3d3b6bf7d6c37342c637c60b544cb8231b4b682823dc1ea44d4dd4",
      "pcr.zh-CN.md": "40e16c4b578e1031d8a77180bbca12bab31ee5fbdf68416f2d795a448db60f87",
      "structured.yaml": "802a41870c2dda46976e45ac503aa072a654e9232ba2f68badb1f6dcdc43a385"
    },
    "author_id": "/root/author_91113",
    "reviewer_id": "codex-cpc-91-92-controller",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "The output requires a confirmed final residential structural incident, actual public FDNY response, and final closure covering one unique eligible event. Calls, responding company assignments, fiscal counts and false alarms remain separate.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#reference-flow",
            "source_ref": "materials:7b87edba051578fc0772788c9aaecb3c6da5a7dfad5a83277fd0f9e132e10b43",
            "locator": "FY2024 Indicator Definitions, PDF pp.40–41",
            "observation": "The program distinguishes residential-structure class from company response and timing indicators. Actual response/closure use separate authorized evidence for a case."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Actual measured energy, water, material and wastewater/waste exchanges are conditional and attributable to the public service. Building fire products and mixed or unverified runoff stay excluded or are documented as scope gaps.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#process-inventory-structure",
            "source_ref": "materials:14a299949dcb4ad4307d5696edbbc6010bdbdda4dc61c717ad2fbf094082b429",
            "locator": "FY2024 MMR pp.88, Goal 1b structural incident classifications",
            "observation": "The provider source establishes incident category occurrence while no measured cleanup, energy, consumables or water quantities are established."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "The method uses direct allocation first and scope-matched actual fleet/site/asset and dispatch pools across all beneficiaries. No duplication of direct use and purchased service; no attribute inferred from dwelling losses or avoided outcomes.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#allocation-and-co-product-handling",
            "source_ref": "materials:139a45fdca6298dd5e2108493491af9ed97b04482f8577a2bac1adfab76d5bcb/physical-allocation",
            "locator": "PEF Annex I §4.5, physical allocation with real drivers",
            "observation": "Shared resources and infrastructure are assigned only on a measured, compatible pool."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "Narrow CPC 91260 covers public firefighting in the verified NYC residential structural class. Other services, building fuel/emissions, reconstruction, attack mechanics and operational particulars are outside the stated methodological scope.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#scope-and-applicability",
            "source_ref": "materials:b21bc8ed87dd171257f9ffd6bc98abd077840e156e21180a44135a2ce45dd1e4",
            "locator": "Frozen UN CPC PDF p.496, 91260",
            "observation": "The narrow class constitutes an actual public firefighting service with a precise provider, eligibility and closure boundary."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "The official 19,544 figure is an actual FY24 category count distinct from non-residential fires and company responses. Coverage, reported categories, close time and physical values are separately sourced and positive case gates need real records.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#data-sources",
            "source_ref": "materials:14a299949dcb4ad4307d5696edbbc6010bdbdda4dc61c717ad2fbf094082b429",
            "locator": "PDF p.88 printed 78, actual FY24 structural residential category",
            "observation": "Counts establish actual provider category provision and cannot be converted to an audited closure or per-case values."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "The physical model describes valid matched units/fuel factor coverage for attributable fleet fossil carbon, excluded structure emissions and appropriate scope of energy, water, care and assets. It requires actual applicability and records remaining uncertainties.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#foreground-data-collection-calculation-and-quality-rules",
            "source_ref": "materials:7e255479910ea6a1e9a4301e5d53906ccde912d694947fa7a8b6593b746375c8",
            "locator": "EPA Emission Factors for Greenhouse Gas Inventories Table 2, physical p.2",
            "observation": "Mobile fossil fuel combustion is conditional on measured quantities and matched factor, with no upstream or building emissions conflation."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both language versions share the same incident criteria and attributable operational boundaries, direct scope and material gaps. Reporting avoids sensitive data and site/crew-specific observations.",
        "evidence": [
          {
            "pcr_pointer": "pcr.zh-CN.md#范围与适用性",
            "source_ref": "materials:7b87edba051578fc0772788c9aaecb3c6da5a7dfad5a83277fd0f9e132e10b43",
            "locator": "Indicator Definitions residential and separate response entries",
            "observation": "Both editions distinguish the qualifying final incident class from company activity and public aggregate."
          }
        ]
      }
    ]
  }
}
```
