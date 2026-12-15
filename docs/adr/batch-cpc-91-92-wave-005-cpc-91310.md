---
title: "Accept batch cpc-91-92-wave-005 cpc-91310 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-08"
---

# Batch cpc-91-92-wave-005: cpc-91310

Decision: Review approved the scoped actual services for original PCR upgrading. Final mappings and candidates require both authorized qualification stamps and complete locally staged validation.

Approved by codex-cpc-91-92-controller at 2026-12-08T17:21:32.839Z.

Reuse search: Existing frozen PCR id and semantic directory verified. Current accepted edges and coverage checked at both ends; scoped material and reuse evidence controller/91310-controller-scope-wave002-20261208.json SHA-256 cf64522a3be11bcbbfae85e359752d3b5797fc826e07e8ba2eac1b718af607bf. Reusable general modules and methods may be referenced. No proxy or replacement record.

Semantic boundary: One initial benefit payment execution for a positive California EDD State Plan Disability Insurance claim for temporary non-occupational inability to work. Frozen CPC p.497 includes benefits for income loss due to sickness, childbirth or temporary disability. The model is benefit administration rather than health care, statutory worker accident compensation proved under a separate scheme, unemployment benefits under 91330 or permanent disability benefits under 91320. The EDD May 2026 DI fund report PDF p.6 Table 2 reports distinct State Plan First Claims Paid, with 687,865 in 2024 and 751,639 in 2025 before projected years. The DI programme serves pregnancy and non-work-related illness/injury; do not claim a measured count limited to one cause. Declare cause stratum from records or maintain model as State Plan DI subject to valid case scope; keep PFL separate and exclude transfer dollars. Use anonymous linked claim evidence and administering agency's first actual payment release; medical evidence is reviewed administratively with clinical diagnosis and treatment outside. Follow first receipt, wage and documentary checking, scope-specific determination, deliverable notice and actual electronic dispatch or check stock as observed. No unsuccessful, repeated or replacement payment creates another first claim. Reconcile shared system use and facility or documentation burden without healthcare exchange duplication.

Accept narrower from CPC 3.0 91310 to pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.administrative-services-related-to-sickness-maternity-or-temporary-disablement-benefit-schemes (library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/administrative-services-related-to-sickness-maternity-or-temporary-disablement-benefit-schemes).

Author commit (author_commit): ba21a00b50eaf8f36a45aa782a3f9ab52a116740; author: /root/author_91112; independent reviewer: codex-cpc-91-92-controller.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/administrative-services-related-to-sickness-maternity-or-temporary-disablement-benefit-schemes",
    "workspace": "current",
    "files": {
      "manifest.yaml": "75d9ec768fc2e7ab391de112a12d8a4c668a5ba1a3d48e9835ed4e955829a068",
      "pcr.en-US.md": "2c798bfb34089039155202fbd3761bbac1812d6f1d7222bbead5cd911b060974",
      "pcr.zh-CN.md": "6568df8ea0ca2da82bb41688691a59540bfcd6545c92e3e0b97e2b64f7817a33",
      "structured.yaml": "b1cd444029f8d4b836b58fa54b6f2c0f0e03d25c7db6b4baaab225ac415259f2"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "ba21a00b50eaf8f36a45aa782a3f9ab52a116740"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/administrative-services-related-to-sickness-maternity-or-temporary-disablement-benefit-schemes",
    "workspace": "current",
    "files": {
      "manifest.yaml": "75d9ec768fc2e7ab391de112a12d8a4c668a5ba1a3d48e9835ed4e955829a068",
      "pcr.en-US.md": "2c798bfb34089039155202fbd3761bbac1812d6f1d7222bbead5cd911b060974",
      "pcr.zh-CN.md": "6568df8ea0ca2da82bb41688691a59540bfcd6545c92e3e0b97e2b64f7817a33",
      "structured.yaml": "b1cd444029f8d4b836b58fa54b6f2c0f0e03d25c7db6b4baaab225ac415259f2"
    },
    "author_id": "/root/author_91112",
    "reviewer_id": "codex-cpc-91-92-controller",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "The reference flow is one distinct eligible State Plan DI claim with verified first positive authorized execution. Channel release and operational acknowledgement or documented effective check dispatch are needed. Failed attempts, repeat disbursements and later settlement do not create an additional output.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#reference-flow",
            "source_ref": "materials:95297e6c0d8f5ef06da5ff472e8a3280928a9cde688dd35ecc6cd1f8037cfd3b",
            "locator": "EDD DI claim process, calculate benefits / determine eligibility / issue payment states",
            "observation": "Distinguishes actual public benefit administration from entitlement notices and intermediate states."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Apply case-linked evidence to actual documents and parcel or first-channel media, reconciled provider operations, paper/waste and ICT. A debit card dispatch does not inherently prove the first payment.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#process-inventory-structure",
            "source_ref": "materials:7c409b7f193597ee47df7b58c1f3fcdb55d20cace96892b931e82d26ec9b1890",
            "locator": "EDD benefit payment options, bank deposit, debit card, paper check",
            "observation": "Operational alternatives inform conditional paths without assigning actual channel prevalence, quantities or resources to a claim."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Separate attributable intake, adjudication, case evidence and authorization from actual EDD and provider disbursement, apply all-user service and lifetime pools, and reconcile duplicates, shared and non-output branches.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#allocation-and-co-product-handling",
            "source_ref": "materials:5dc91cc945954164ee729e66b374a73f5a61c74c4db5b1728de09717177688fc/physical-allocation",
            "locator": "PEF Annex I §4.5 physical allocation",
            "observation": "Document case or physical pool drivers separately and avoid duplicate contribution from provider and agency reporting."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "The output is narrowly within 91310 public benefit administration for temporary non-occupational inability to work. Exclude PFL, workers’ compensation, permanent disability, unemployment and clinical care. An eligible own pregnancy disability DI case remains in the programme scope as applicable.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#scope-and-applicability",
            "source_ref": "materials:58325040d0079a0d888734ea0115577eb1d3d1e9afcd04fca807f6ee92818c87",
            "locator": "Frozen 2025 CPC explanatory notes pp.497–498, 91310",
            "observation": "CPC explicitly concerns administration replacing income under a temporary condition."
          },
          {
            "pcr_pointer": "pcr.en-US.md#system-boundary",
            "source_ref": "materials:cb950479edb4b6f7b3031b8eb70edf04e219b6cc472a8419436878e4663092fb",
            "locator": "EDD DI Benefits and Payments FAQs",
            "observation": "Defining payment and eligibility distinctions, with recorded authorities and work."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "The 2024 State Plan FCP count evidences actual programme activity. The 2025–27 F columns are not used as observed totals; Section 1 separates the aggregate, case state, timing and resource quantities.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#data-sources",
            "source_ref": "materials:0c41c017149e0938d31db2b27be9e4caa8c2981bb46264d2653c166eaf11d2c7",
            "locator": "May 2026 DI fund report PDF p.6 Table 2",
            "observation": "2024 actual count 687,865 for State Plan first claims paid, excluding PFL. See column labels and Table 2 footnote."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "The process model covers linked initial intake, actual determination, initial channel-specific executed payment and in-boundary physical support. Use measured compatible time, energy, media, transport and assets without assumed amounts or UUIDs.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#foreground-data-collection-calculation-and-quality-rules",
            "source_ref": "materials:1b3a142d4c3eaf053ef442b15def2da814e1908f768ab6188b729105a78a1be7/ict-provider-activities",
            "locator": "ITU L.1410 ICT provider method",
            "observation": "Base actual digital processing and payment-system inventory on matched provider boundary and physical driver."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "EN and ZH match case eligibility, first execution and failed retries, programme and temporal evidence, record scope, quantities, channels and privacy-limited reporting.",
        "evidence": [
          {
            "pcr_pointer": "pcr.zh-CN.md#范围与适用性",
            "source_ref": "materials:0c41c017149e0938d31db2b27be9e4caa8c2981bb46264d2653c166eaf11d2c7",
            "locator": "May 2026 DI report PDF p.6 Table 2",
            "observation": "Both editions preserve the separate actual column and conditional physical resources."
          }
        ]
      }
    ]
  }
}
```
