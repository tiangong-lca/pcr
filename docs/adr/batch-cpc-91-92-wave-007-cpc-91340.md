---
title: "Accept batch cpc-91-92-wave-007 cpc-91340 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-08"
---

# Batch cpc-91-92-wave-007: cpc-91340

Decision: Review approved the scoped actual services for original PCR upgrading. Final mappings and candidates require both authorized qualification stamps and complete locally staged validation.

Approved by codex-cpc-91-92-controller at 2026-12-08T18:30:58.522Z.

Reuse search: Existing frozen PCR id and semantic directory verified. Current accepted edges and coverage checked at both ends; scoped material and reuse evidence controller/91340-controller-scope-wave006-full-audit-20261209.json SHA-256 028cef192ef343efa7209954bbaf773ab7df60bdfa0fc1555c46688d320c0b1a. Reusable general modules and methods may be referenced. No proxy or replacement record.

Semantic boundary: The first issued Canada Child Benefit payment for one newly approved family entitlement case, following initial receipt, benefit eligibility and first CRA payment release. Frozen CPC p.498 covers administering household or family allowances for dependent children. CRA benefit administration is the product; health, maternity income replacement, subsequent maintenance of national tax records, and child care/change support are separate. CRA public payment instructions confirm the first payment follows application processing and eligibility. Current FY 2025–26 CRA performance standards explicitly cover issuance of notice and applicable payment and report 85% digital and 64% paper applications processed within standard. These are mixed application-level timeliness measures, not the number of approved first payments, workload or observed mode within a case. Historical 2021 OAG public audit summary independently attests actual CCB administration, valid eligibility and payments, and names first payment as an important distinct gate. The study needs a linked first approved family entitlement and actual first issue; the application system, channel, resources and dates remain case evidence. The audit §4.30 documents actual validation after the issue of first payments in some cases. Positive processing status used by CRA to authorize a first payment and subsequent risk-based validation are different stages. §§4.44 and 4.57 phrase historical timing differently (receipt and processing for digital routes); retain dated evidence and use actual case dates, without treating historical/current deadlines or aggregate performance as labour time. §§4.55–4.57 evidence actual CRA-to-PSPC handoff and separate printing, mailing, calendar and manual exceptions. Do not adopt reported timing or mix of channels as fixed model amounts. Use observable payment dispatch activity, authorized partner processing, mailing stock or electronic supplier services, and local meter and staff-workload evidence for shared physical resource attribution. The first payment amount is context, not LCI. Reconcile grouped multi-child awards, later recurring payments, delayed evidence and non-eligible resource-bearing cases without multiplying outputs. The audit §4.30 documents actual validation after the issue of first payments in some cases. Positive processing status used by CRA to authorize a first payment and subsequent risk-based validation are different stages. §§4.44 and 4.57 phrase historical timing differently (receipt and processing for digital routes); retain dated evidence and use actual case dates, without treating historical/current deadlines or aggregate performance as labour time. §§4.55–4.57 evidence actual CRA-to-PSPC handoff and separate printing, mailing, calendar and manual exceptions. Do not adopt reported timing or mix of channels as fixed model amounts.

Accept narrower from CPC 3.0 91340 to pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.administrative-services-related-to-family-and-child-allowance-programmes (library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/administrative-services-related-to-family-and-child-allowance-programmes).

Author commit (author_commit): 93a28c653b4ac6062c82f806d3c9f81b7977719a; author: /root/author_91113; independent reviewer: codex-cpc-91-92-controller.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/administrative-services-related-to-family-and-child-allowance-programmes",
    "workspace": "current",
    "files": {
      "manifest.yaml": "453bfbfc3a37a10c00bb534705802acb7bdb3a7a1c06da3603208e68cd7cca72",
      "pcr.en-US.md": "e2b109ae3f41332f02af8f076db6f6628842590a1a059ad5d56aca3999501776",
      "pcr.zh-CN.md": "f9aabe753284bb9460b9b74e8b406325252332bf381087ef1a7550bd8f44f308",
      "structured.yaml": "087252d482f3cb44357c8fcd2087baa7359fc2021a5d6bd3685b31a517660f8e"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "93a28c653b4ac6062c82f806d3c9f81b7977719a"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/administrative-services-related-to-family-and-child-allowance-programmes",
    "workspace": "current",
    "files": {
      "manifest.yaml": "453bfbfc3a37a10c00bb534705802acb7bdb3a7a1c06da3603208e68cd7cca72",
      "pcr.en-US.md": "e2b109ae3f41332f02af8f076db6f6628842590a1a059ad5d56aca3999501776",
      "pcr.zh-CN.md": "f9aabe753284bb9460b9b74e8b406325252332bf381087ef1a7550bd8f44f308",
      "structured.yaml": "087252d482f3cb44357c8fcd2087baa7359fc2021a5d6bd3685b31a517660f8e"
    },
    "author_id": "/root/author_91113",
    "reviewer_id": "codex-cpc-91-92-controller",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One newly approved Canadian CCB family entitlement with a confirmed valid first release gives one item. A paid-in-arrears component, detected duplicate, added child or existing family change is linked to its proper original episode without a new count. Approval or an accepted file is still not confirmation of issue.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#count_approved_first_issues",
            "source_ref": "materials:25876d7d6ee79f4fd735be3cab49cd28cc1cef7d7f071330a8efc303249a67ee",
            "locator": "OAG 2021 Report 4 physical pp.15–16 and 18, §§4.43–47 and 4.55–57",
            "observation": "The audit distinguishes eligibility, calculations, actual agency payments, handoff and issue timing. No count is adopted from its aggregate data."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Paper branch physical stock, actual enclosed print, dispatched cheque and rejected paper treatment are measured separately. The same output is not a mass, payment amount or media count. Bundled printer and postal services cover their observed physical stages once.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#preparation_vs_release",
            "source_ref": "materials:25876d7d6ee79f4fd735be3cab49cd28cc1cef7d7f071330a8efc303249a67ee",
            "locator": "OAG physical p.18 §4.55, CRA preparation and PSPC instructions, print and mailing chain",
            "observation": "Actual printed cheque dispatch is distinguishable from its preparation and accepted metadata exchange. The historical timings and office outputs are not default physical quantities."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Attributable owner/issuer operations are subdivided by verified route and provider. Direct traces precede a positive compatible all-use pool share, including relevant zero-output and other-benefit use. Complete-life assets use matched measured drivers with disjoint purchased stages. Waiting days and transfer dollars are never used as operational activity.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#provider_batch_share",
            "source_ref": "materials:139a45fdca6298dd5e2108493491af9ed97b04482f8577a2bac1adfab76d5bcb/physical-allocation",
            "locator": "Annex I §4.5, prior subdivision and causal physical relationship",
            "observation": "The case method requires the same physical scope in D_case and D_all, outside use/uncertainty reconciliation and no overlap across issuer packages."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "This is public administration of a child allowance, bounded to CRA new-family first CCB release. Birth registry as a distinct service, unrelated tax handling, provincial benefits, downstream bank use, childcare, maternity income substitution, later recovery and repeat payments fall outside.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#partner_and_applicant_paths",
            "source_ref": "materials:b21bc8ed87dd171257f9ffd6bc98abd077840e156e21180a44135a2ce45dd1e4",
            "locator": "UNSD June 2025 CPC explanatory notes p.498, subclass 91340",
            "observation": "The note expressly covers administering household or family allowances for dependent children; dedicated CCB transfer work does not recategorize full birth registration or dependents' other services."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "The 2021 audit documents actual first payments and some later risk checks on p.12, and the §4.44 and §4.57 timing definitions are presented in their own wording. The CRA FY2025–26 85% digital and 64% paper figures relate to new application processing with payment where applicable. Neither set provides per-case effort, complete first-payment count or route market share.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#scope-and-applicability",
            "source_ref": "materials:25876d7d6ee79f4fd735be3cab49cd28cc1cef7d7f071330a8efc303249a67ee",
            "locator": "Physical p.12 §4.30, p.15 §4.44 and p.18 §4.57",
            "observation": "Separate case intake, processing, actual issue and postrelease validation. The historical reported operating/timing observations are never applied as universal activity times."
          },
          {
            "pcr_pointer": "pcr.en-US.md#workload_and_physical_units",
            "source_ref": "materials:b33b1063567b702c03707fede181f9078c4b56e222aac01cc87ccc0d6dcef25b",
            "locator": "CRA Service Standards 2025–26, Benefit applications digital and paper sections",
            "observation": "The published figures are actual shares within the relevant application service standards, which include notice and applicable payment. The PCR does not use either share for route composition or measurement."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "CRA initiates eligible payment instructions, PSPC can process/print in the actual paper branch, and documented execution establishes an electronic or cheque gate. Manual issue is conditional. Preserve post-release risk verification as separate, disjoint foreground activities and 21 unresolved exact exchange identities.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#real_issuer_route",
            "source_ref": "materials:25876d7d6ee79f4fd735be3cab49cd28cc1cef7d7f071330a8efc303249a67ee",
            "locator": "OAG 2021 Report 4 physical pp.15–16, 18, §§4.44–47 and 4.55–57",
            "observation": "The actual interagency data handoff precedes printing or payment action. An actual variant and actual provider boundaries are case requirements."
          },
          {
            "pcr_pointer": "pcr.en-US.md#approval_and_release_authority",
            "source_ref": "materials:25876d7d6ee79f4fd735be3cab49cd28cc1cef7d7f071330a8efc303249a67ee",
            "locator": "OAG physical p.12 §4.30",
            "observation": "Actual later risk-based validations are distinguishable from an initial favourable eligibility decision; they do not define the first-issue numerator."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both editions distinguish three intake routes, linked first family issuance, actual paper/electronic release properties, failed or invalid attempts, and later reviews. They preserve 85% and 64% as application-specific contextual observations, with physical/elapsed units, cycle and exclusions consistent with the projection.",
        "evidence": [
          {
            "pcr_pointer": "pcr.zh-CN.md#preparation_vs_release",
            "source_ref": "materials:ba4d55ede0e6928e893a6801ed0085698414360c63d7b445a575c2d331129db1",
            "locator": "CRA CCB Payment dates, When to expect your first payment",
            "observation": "Both text versions distinguish payment instruction and publicly described timing from the first verified release via actual channel."
          },
          {
            "pcr_pointer": "pcr.zh-CN.md#approval_and_release_authority",
            "source_ref": "materials:25876d7d6ee79f4fd735be3cab49cd28cc1cef7d7f071330a8efc303249a67ee",
            "locator": "OAG Report 4 physical p.12 §4.30 and p.18 §4.55",
            "observation": "The Chinese text retains the same after-first-payment risk separate scope and explicitly leaves provided cash outside physical inputs."
          }
        ]
      }
    ]
  }
}
```
