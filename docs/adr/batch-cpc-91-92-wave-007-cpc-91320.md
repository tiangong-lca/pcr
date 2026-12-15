---
title: "Accept batch cpc-91-92-wave-007 cpc-91320 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-08"
---

# Batch cpc-91-92-wave-007: cpc-91320

Decision: Review approved the scoped actual services for original PCR upgrading. Final mappings and candidates require both authorized qualification stamps and complete locally staged validation.

Approved by codex-cpc-91-92-controller at 2026-12-08T18:30:58.522Z.

Reuse search: Existing frozen PCR id and semantic directory verified. Current accepted edges and coverage checked at both ends; scoped material and reuse evidence controller/91320-controller-scope-wave002-20261208.json SHA-256 8d34c12757539f7c5cca337b37c138388807352489ab83538139d717839bb1c2. Reusable general modules and methods may be referenced. No proxy or replacement record.

Semantic boundary: One first issued standard Old Age Security basic-pension payment for a new Canadian beneficiary entitlement administratively processed by Service Canada. Frozen CPC pp.497–498 expressly includes government administration of old-age schemes; the selected output is a service case for the basic pension. Distinguish Guaranteed Income Supplement, contributory CPP, permanent disability, household child benefits, tax processing unrelated to the case and subsequent pension cycles. ESDC FY2025–26 actual results list the percentage of basic payments made in the first month of entitlement, separately from CPP and disability. ESDC Phase 1 evaluation explicitly measures first-month timeliness for actual new pension beneficiaries and distinguishes automatic enrollment and application paths. Neither percentage proves the number nor the inventory of any subset. One first release for a distinct eligible new basic OAS episode. Stage observation starts at authorized program intake of the required automated enrolment data or actual application. Report separate physical workflows for automated and manual, privacy-safe process quantities, eligibility review and any paper and payment dispatch actually used. Later installments, paired GIS amounts, failed/reissued transfers or shared operational systems do not duplicate a unit. Do not take transfer balances or published service timeliness targets as physical quantities.

Accept narrower from CPC 3.0 91320 to pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.administrative-services-related-to-government-employee-pension-schemes-old-age-disabili-764dd0da (library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/administrative-services-related-to-government-employee-pension-schemes-old-age-disabili-764dd0da).

Author commit (author_commit): c167e3e0fb0cb7d02467a6a00b591d18fe3ff2a9; author: /root/author_91113; independent reviewer: codex-cpc-91-92-controller.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/administrative-services-related-to-government-employee-pension-schemes-old-age-disabili-764dd0da",
    "workspace": "current",
    "files": {
      "manifest.yaml": "3fc4deacacf7c48329c7bdee50627a77adf5421ccc7551adad8ffd1b24734b57",
      "pcr.en-US.md": "5e1403950a64f8282e3e793eef93ab9f3e63c52e498137457a5faf2a25ff0ad0",
      "pcr.zh-CN.md": "9899ceb5bff4c60d59be43ea9b328d5428557f22b7a478db1306337e1f9de9e4",
      "structured.yaml": "9c7fc793d5a66a4cff216e559f2ffaa37c71e140b6b7f42b56719fe656f69271"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "c167e3e0fb0cb7d02467a6a00b591d18fe3ff2a9"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/administrative-services-related-to-government-employee-pension-schemes-old-age-disabili-764dd0da",
    "workspace": "current",
    "files": {
      "manifest.yaml": "3fc4deacacf7c48329c7bdee50627a77adf5421ccc7551adad8ffd1b24734b57",
      "pcr.en-US.md": "5e1403950a64f8282e3e793eef93ab9f3e63c52e498137457a5faf2a25ff0ad0",
      "pcr.zh-CN.md": "9899ceb5bff4c60d59be43ea9b328d5428557f22b7a478db1306337e1f9de9e4",
      "structured.yaml": "9c7fc793d5a66a4cff216e559f2ffaa37c71e140b6b7f42b56719fe656f69271"
    },
    "author_id": "/root/author_91113",
    "reviewer_id": "codex-cpc-91-92-controller",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "The reference item is a new basic OAS entitlement with a valid first executed payment. An enrolment or decision notice, failed attempt, optional GIS amount, scheduled instruction, reissue or resumption of the same entitlement cannot increase the count.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#first_basic_count",
            "source_ref": "materials:dbf083f6b95ce88f90124b9cd1c4597eb234508b101250ac61295d503a2e41a0",
            "locator": "Old Age Security Act Part I §§5 and 8, with the resumption distinction in §9.2",
            "observation": "The Act distinguishes entitlement, waiver and commencement from subsequent resumed payment. The PCR's counted gate requires actual reconciliation of execution for the basic component."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Physical paper used, cheque stock, dispatch and discarded stock are recorded on supported channels. Count equivalents are never used as purchased material mass. Supported paper mass is measured directly or calculated once from sheet count, area and actual grammage.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#paper_exchange",
            "source_ref": "materials:0bff05f7fa63b8a8552339680432bc9dc9acce6ce39697caf80e3e3b5097d5c5",
            "locator": "Service Canada While receiving your pension, Direct deposit and Payment by cheque",
            "observation": "Both transfer and cheque routes are offered. The page does not establish route proportions, postal counts, office-paper consumption or tonnes of waste."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Subdivide observed office, provider and ICT work first, then allocate compatible residuals over all actual users, including GIS, other benefits, failures and readiness where evidenced. Link the work-in-progress across periods once, avoid a benefit-money divisor, and require supported whole-life drivers before applying asset scope.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#remaining_pool_share",
            "source_ref": "materials:139a45fdca6298dd5e2108493491af9ed97b04482f8577a2bac1adfab76d5bcb/physical-allocation",
            "locator": "Annex I §4.5, subdivision and relevant physical relationships",
            "observation": "Causal physical allocation requires a matched residual pool, positive denominator and compatible drivers. The review does not treat degree of financial benefit as a share."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "This is public administration of a basic Canadian old-age pension's first execution, within 91320 but narrower than all old-age, disability, survivors and government employee pension activities. GIS, CPP, later cycles, independent tax data creation and claimant bank use are excluded.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#separate_schemes_and_support",
            "source_ref": "materials:b21bc8ed87dd171257f9ffd6bc98abd077840e156e21180a44135a2ce45dd1e4",
            "locator": "Frozen CPC 3.0 Explanatory Notes pp.497–498, subclass 91320",
            "observation": "The source expressly covers public administration of old-age schemes. A case's programme and first successful basic component are substantive limits."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "The FY2025–26 result is 73.0% of OAS basic benefits paid within the first entitlement month against a distinct 90% target. The older FY2016–17 Phase 1 report says 87% for new beneficiaries with a distinct application-month accommodation. Neither can stand for participants, individual outcomes or physical foreground quantities.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#scope-and-applicability",
            "source_ref": "materials:072d30adadbaf64356a37e19e7fc9ff40ed4129d925c90c689efd4cdd28b0644",
            "locator": "Departmental results actual service indicator row 4 and 2025–26 column",
            "observation": "The actual 73.0% appears under the basic OAS indicator separately from the 90% target and CPP line."
          },
          {
            "pcr_pointer": "pcr.en-US.md#scope-and-applicability",
            "source_ref": "materials:d5b0ca05b609de1057ab3d0cabe34b2e7ba15cc7690bc3efa9b0c8b2fc0b34f0",
            "locator": "Phase 1 §6.2 Table 5, timeliness and note for late applications",
            "observation": "The historical definition cites eligibility or application window, with separate GIS evidence. The PCR keeps the periods and definitions distinct."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "Actual application or authorised auto-enrolment data and decisions precede valid release. Online application does not establish electronic payment. Separate actual electronic/cheque rail execution, letters and site/ICT processes. Generic item property is distinguished from 18 unresolved exact exchange identities.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#successful_dispatch_gate",
            "source_ref": "materials:81f7bb5229998a7457e4c4941fe7942598b1b9fc278cea2e4f3c2299c064b661",
            "locator": "Service Canada After you apply, Application processing times and What your letter could include",
            "observation": "The decision letter can state an intended first payment. It is distinct from valid dispatch and private receipt."
          },
          {
            "pcr_pointer": "pcr.en-US.md#cp_digital",
            "source_ref": "materials:127589e39b19dab54ee96a7c48396805b7aac9a29bc1ccbfe815fa02ceecf993/data-centre-drivers",
            "locator": "ITU-T L.1410 §7.3.3.9, physical p.59",
            "observation": "Hosting and network attribution depend on actual workload and disjoint provider coverage; no programme-specific topology or electricity quantity follows."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "English, Chinese and the structured projection retain the same one-per-entitlement rule, effective first valid electronic/mailed event, unresolved identity treatment, and disjoint physical quantities and programme exclusions. Chinese describes the same historical time-window limitation.",
        "evidence": [
          {
            "pcr_pointer": "pcr.zh-CN.md#first_basic_count",
            "source_ref": "materials:dbf083f6b95ce88f90124b9cd1c4597eb234508b101250ac61295d503a2e41a0",
            "locator": "Part I §§5 and 8",
            "observation": "The Chinese gate preserves legal decision/waiver, subsequent actual issue evidence, and a correction of the original episode if an earlier release is invalidated."
          },
          {
            "pcr_pointer": "pcr.zh-CN.md#successful_dispatch_gate",
            "source_ref": "materials:0bff05f7fa63b8a8552339680432bc9dc9acce6ce39697caf80e3e3b5097d5c5",
            "locator": "Service Canada receiving page, direct deposit and paper cheque",
            "observation": "The bilingual gates distinguish actual valid physical dispatch or electronic release from a personally received payment."
          }
        ]
      }
    ]
  }
}
```
