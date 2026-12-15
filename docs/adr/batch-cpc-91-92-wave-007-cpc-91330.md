---
title: "Accept batch cpc-91-92-wave-007 cpc-91330 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-08"
---

# Batch cpc-91-92-wave-007: cpc-91330

Decision: Review approved the scoped actual services for original PCR upgrading. Final mappings and candidates require both authorized qualification stamps and complete locally staged validation.

Approved by codex-cpc-91-92-controller at 2026-12-08T18:30:58.522Z.

Reuse search: Existing frozen PCR id and semantic directory verified. Current accepted edges and coverage checked at both ends; scoped material and reuse evidence controller/91330-controller-scope-wave002-20261208.json SHA-256 51aba426f6d7d33b702f7fd98dd8339a6089771c86a254aa78e97076dfd01a47. Reusable general modules and methods may be referenced. No proxy or replacement record.

Semantic boundary: California public administrative service for one regular state unemployment insurance case through issue of the first qualifying disbursement for the first compensable week in a benefit year. Frozen CPC 3.0 p.498 directly covers administrative, operational and support services for unemployment compensation; the work is benefit administration. Separate federally defined programmes, non-unemployment cash schemes, career counselling and any employer operations; eligibility review and the payment-delivery process are within administrative scope. California EDD May 2026 UI Fund forecast p.7 Table 2 records 1,014,774 first payments in 2024 and labels calendar data and applicability in footnotes. It distinguishes first payments from new claims and compensated weeks; figures do not establish narrower study stratum, provider operations or individual quantities. The US ETA 9050 handbook specifies the first-compensable-week event and categories. Include actual state and authorized service case intake, adjudication, fact finding, notices, and payment processing; allocable assistance, data center or supplier boundary, office overhead, follow-up needed before payment, and measured stock/postage by physical scope; exclude actual transfer dollars as flow, bank consumer withdrawal, later recipient activities, and repeated weeks. Keep shadow claim activity, rejected claims and incomplete cohort records reconciled.

Accept narrower from CPC 3.0 91330 to pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.administrative-services-related-to-unemployment-compensation-benefit-schemes (library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/administrative-services-related-to-unemployment-compensation-benefit-schemes).

Author commit (author_commit): 4fae310f7ff22f7b3679496d9ed2f3119c87dc26; author: /root/author_91112; independent reviewer: codex-cpc-91-92-controller.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/administrative-services-related-to-unemployment-compensation-benefit-schemes",
    "workspace": "current",
    "files": {
      "manifest.yaml": "c62991ba30eb71c0501d6666ac10591e8c39347b26fc1e3d7e9f65d1bfaee8d2",
      "pcr.en-US.md": "1e36cc6fe87d2b798d8f10d1e751fd2db31a00e1f86c24ae5893fea603673869",
      "pcr.zh-CN.md": "c29ee2978e6354a9154bddcb80096085c79c8b0a67b716dadeba2212795df546",
      "structured.yaml": "64781baaba9758279241ba7ec939ec9c49509f87b1b2e7a7d1a88d71d2aefdb2"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "4fae310f7ff22f7b3679496d9ed2f3119c87dc26"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/administrative-services-related-to-unemployment-compensation-benefit-schemes",
    "workspace": "current",
    "files": {
      "manifest.yaml": "c62991ba30eb71c0501d6666ac10591e8c39347b26fc1e3d7e9f65d1bfaee8d2",
      "pcr.en-US.md": "1e36cc6fe87d2b798d8f10d1e751fd2db31a00e1f86c24ae5893fea603673869",
      "pcr.zh-CN.md": "c29ee2978e6354a9154bddcb80096085c79c8b0a67b716dadeba2212795df546",
      "structured.yaml": "64781baaba9758279241ba7ec939ec9c49509f87b1b2e7a7d1a88d71d2aefdb2"
    },
    "author_id": "/root/author_91112",
    "reviewer_id": "codex-cpc-91-92-controller",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One item is one distinct ordinary California UI benefit-year case with the first evidenced positive claimant release for the earliest compensable week. Benefit weeks, first paid continuation, unpaid waiting credits, receipt, authorization, intercept and reissue do not inflate the reference count.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#count_qualified_cases",
            "source_ref": "materials:9ee9cd6a28bcabe824d0f39b41c062bf61e39e15a4772c373133883f493a74f7",
            "locator": "ETA 9050 V-1-228–229, D.1(c), points 1–5",
            "observation": "The manual distinguishes the earliest compensable week from the first paid continued week and treats applicable reversals as correction of the same case. The positive claimant release adds an explicit scope condition beyond 9050's offsets."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Check stock, paper, envelopes and toner are observed in the actual branch. The matched stock balance keeps closing inventory and returned stock separate from retained, dispatched and discarded media. An output is not itself mass or monetary benefit.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#media_balance_no_double_issue",
            "source_ref": "materials:dfcc7c903996ea1b4d155cc922442d196f990f7b7bb5b5cf8bfb8c9baaa6c0f8",
            "locator": "EDD Step 6, Select a payment option",
            "observation": "Electronic deposit, prepaid card and mailed check are alternative delivery channels. The PCR applies paper and actual dispatch only with the relevant physical records."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "The work-in-progress bridge shifts case-linked effort once to the first correct issuance period and retains actual comparable terminal no-output work. Distinct complete site and provider pools close across all users; assets use full-life physical drivers, and bundled energy is deducted before counting a disjoint contribution.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#physical_share",
            "source_ref": "materials:5dc91cc945954164ee729e66b374a73f5a61c74c4db5b1728de09717177688fc/physical-allocation",
            "locator": "Annex I §4.5, printed p.87 of the registered edition",
            "observation": "The annex prioritizes subdivision and relevant physical allocation. Matched case-hour or compatible provider denominators and the bridge are PCR methods; the annex gives no default workload."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "The selected operation is public unemployment compensation administration, narrowed to California ordinary state scheme initial positive release. UCFE, UCX, Work Sharing, training, independent appeals, later administration and personal banking are outside the selected producer delivery.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#eligibility_and_population",
            "source_ref": "materials:58325040d0079a0d888734ea0115577eb1d3d1e9afcd04fca807f6ee92818c87",
            "locator": "CPC 3.0 Explanatory Notes physical p.498, 91330 and adjacent subclasses",
            "observation": "The subclass covers administrative and operational unemployment-compensation schemes. Extending an initial case method to other payment services or training is unsupported."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "Table 2 lists 1,014,774 First Payments in calendar 2024, independently of New Claims and Weeks Compensated. Footnote (a) is attached to New Claims. The report is broader programme occurrence evidence and supplies no narrow cohort size, individual data or flow quantities.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#validate_public_stats_limits",
            "source_ref": "materials:5278b5885192d5387f87a0486068f24e086e38075c473387c347b94767df543a",
            "locator": "May 2026 UI Fund Forecast PDF p.7, Table 2 claim action and footnote (a)",
            "observation": "2024 is the actual year cited, and the PCR leaves the forecast-labelled columns and their footnoted variations outside its calculation."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "Two matched administrative dossier transfers close as internal records. Actual check dispatch, electronic provider release, metered office electricity, storage workload and material routes are separately observable. Unverified atomic flow identities are explicit without a suggested data source UUID.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#validate_release_and_branch",
            "source_ref": "materials:9ee9cd6a28bcabe824d0f39b41c062bf61e39e15a4772c373133883f493a74f7",
            "locator": "ETA 9050 V-1-231, D.2 and D.3",
            "observation": "The reporting release to a responsible institution or actual mail is distinguishable from payment authorization. The PCR uses issuer proof and excludes downstream banking."
          },
          {
            "pcr_pointer": "pcr.en-US.md#cp_ict",
            "source_ref": "materials:1b3a142d4c3eaf053ef442b15def2da814e1908f768ab6188b729105a78a1be7/ict-provider-activities",
            "locator": "ITU-T L.1410 §7.3.3.9, physical p.59",
            "observation": "ICT provider activity and scope support the method of separating workload, electricity and supplied stages; no EDD installation is inferred."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both language rules require the same first compensable week, explicit positive actual issuance, first benefit-year case key and same source limits. Stock and denominator formulas, route conditions and conditional carrier/hardware support agree with the deterministic projection.",
        "evidence": [
          {
            "pcr_pointer": "pcr.zh-CN.md#count_qualified_cases",
            "source_ref": "materials:9ee9cd6a28bcabe824d0f39b41c062bf61e39e15a4772c373133883f493a74f7",
            "locator": "ETA 9050 D.1(c), report 9050 and 9051 distinction",
            "observation": "The Chinese rule preserves first compensable week rather than the first week paid, and reports no reference item for an earlier continued payment or full zero release."
          },
          {
            "pcr_pointer": "pcr.zh-CN.md#validate_public_stats_limits",
            "source_ref": "materials:5278b5885192d5387f87a0486068f24e086e38075c473387c347b94767df543a",
            "locator": "PDF p.7, Table 2",
            "observation": "Both language renderings retain the 2024 year, correct row and the evidence-only treatment."
          }
        ]
      }
    ]
  }
}
```
