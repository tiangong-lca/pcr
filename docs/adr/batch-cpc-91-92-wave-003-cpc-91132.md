---
title: "Accept batch cpc-91-92-wave-003 cpc-91132 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-08"
---

# Batch cpc-91-92-wave-003: cpc-91132

Decision: Controller reviewed six narrower public administration and occupational teaching service boundaries for restoration of the original PCRs. Accept each mapping after independent dual-stamp and complete integration qualification.

Approved by codex-cpc-91-92-controller at 2026-12-08T15:55:10.999Z.

Reuse search: Original CPC 3.0 scaffold retained in place. Checked frozen coordinates, accepted mapping in both directions and prior CPC 91/92 material methods. Scoped earlier evidence at controller/wave-003/91132-controller-gas-scope.json (SHA-256 0e8c22b31da7c8625f5e7240e8e858c27a7ead00b1f98f8f6b64c60335ec14cc). Use common method evidence where applicable and independently confirm original occurrence and scope. No proxy, parallel canonical identity or shared product mapping.

Semantic boundary: Ofgem first express grant and first official delivery of a Great Britain gas shipper licence under Gas Act 1986 §7A(2), with case-linked application review. CPC 3.0 p. 492 expressly includes government administration of natural gas. The signed regulator notice for EP Commodities AG records the 12 September 2025 grant; the web notice on 16 September corroborates issuance and does not prove first recipient delivery, exact processing route or actual resources. Exclude gas supply/transporter licences, exemptions, transfers, post-grant regime, physical gas and pipeline operations.

Accept narrower from CPC 3.0 91132 to pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-fuel-and-energy (library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/public-administrative-services-related-to-fuel-and-energy).

Author commit (author_commit): d84bf4c98624aef029fb4048b9667bded2c1d5e5; author: codex-author-91113; independent reviewer: codex-cpc-91-92-controller.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/public-administrative-services-related-to-fuel-and-energy",
    "workspace": "current",
    "files": {
      "manifest.yaml": "e81db64eba34a6e5fef12557cc11190c4b2fb56fa0444df8c96e6affd6160bce",
      "pcr.en-US.md": "e5c62f0092d3b0feda54e701b81be1b4bc5794dba63b69df2815625c14acbdb7",
      "pcr.zh-CN.md": "ffc5bff7bb7b6f3106f6b66160fca55c5fd23ac8abdb6a99ea48bf6b79bce548",
      "structured.yaml": "87b19c9c302b9704ca98bb5f5bc86b99044853364f68d1ca6ee04ed332649a4d"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "d84bf4c98624aef029fb4048b9667bded2c1d5e5"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/public-administrative-services-related-to-fuel-and-energy",
    "workspace": "current",
    "files": {
      "manifest.yaml": "e81db64eba34a6e5fef12557cc11190c4b2fb56fa0444df8c96e6affd6160bce",
      "pcr.en-US.md": "e5c62f0092d3b0feda54e701b81be1b4bc5794dba63b69df2815625c14acbdb7",
      "pcr.zh-CN.md": "ffc5bff7bb7b6f3106f6b66160fca55c5fd23ac8abdb6a99ea48bf6b79bce548",
      "structured.yaml": "87b19c9c302b9704ca98bb5f5bc86b99044853364f68d1ca6ee04ed332649a4d"
    },
    "author_id": "codex-author-91113",
    "reviewer_id": "codex-cpc-91-92-controller",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "A positive reference output is the competent authority's unique first explicitly granted shipper licence with documented original provision to the applicant. Normalize the eligible cohort once by a positive count.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#reference-flow",
            "source_ref": "materials:ed46622926a4cf2e74a8a50bb472b634aa7682b905e4e3ad2372c80f71c3f95d/current-separate-grant-and-publication",
            "locator": "Ofgem February 2026 version 2.2, PDF p. 26 §5.2",
            "observation": "The regulator separates electronic issue and the licence PDF from web notice and register copy. The relevant complete instrument provision is traced in the case and duplicate copy does not increase the count."
          },
          {
            "pcr_pointer": "pcr.en-US.md#measurement-and-unit-rules",
            "source_ref": "materials:3bca1eec3e1f8e63c8396369bf17be35356f06f9e0514ce7cab9a51efaab1940/section-7b-written-instrument-and-third-party",
            "locator": "Gas Act 1986 §7B(3) and §7B(9)(c), verified extract",
            "observation": "A written instrument and separately required notice to affected licence holders are distinguishable events. Initial filing and third-party publication are separate from the applicant handoff."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Two internal dossier transfers close as information. Foreground media, utilities and disposal use actual incompatible units only with a matched physical measurement, balance and stage.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#process-inventory-structure",
            "source_ref": "materials:2422dd28d3ea73fc289f063cfeeec400b1d8e489082e09491fe7bc26fdb1f6b9",
            "locator": "Ofgem Annual Report and Accounts 2025–26, PDF pp.37–40, business travel, waste and water reporting",
            "observation": "The original establishes real office and travel activities with estate aggregation and excluded waste scopes, not case-specific amounts. District heat remains conditional on the actual authority boundary and meter."
          },
          {
            "pcr_pointer": "pcr.en-US.md#calculation-rules",
            "source_ref": "materials:139a45fdca6298dd5e2108493491af9ed97b04482f8577a2bac1adfab76d5bcb",
            "locator": "PEF Annex I §§4.4.3–4.5",
            "observation": "Actual authorisation media is balanced by stock/supply, delivery transfer and separate waste; office water and waste follow real destinations. An internal report record supplies neither physical mass nor additional licence output."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Separate direct and included provider quantities before consulting actual physical allocation pools across all users, including failed and incomplete work and relevant lifetime capacity.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#allocation-and-co-product-handling",
            "source_ref": "materials:139a45fdca6298dd5e2108493491af9ed97b04482f8577a2bac1adfab76d5bcb",
            "locator": "PEF Annex I §4.5, subdivision and physical allocation and §4.4.4 capital",
            "observation": "The work verifies matching positive X, preserves allocation residuals, and treats fees, approval status and page counts independently from actual burden."
          },
          {
            "pcr_pointer": "pcr.en-US.md#foreground-data-collection-calculation-and-quality-rules",
            "source_ref": "materials:127589e39b19dab54ee96a7c48396805b7aac9a29bc1ccbfe815fa02ceecf993",
            "locator": "ITU-T L.1410 (11/2024), clauses 7.2.3.5 and 7.3.3.9",
            "observation": "Network, case system and supplier resource scopes are explicit. Shared data processing, electricity and lifetime stage boundaries are disjoint before normalization."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "The product scope fits natural-gas public administration and confines use to one regulatory licence service in Great Britain.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#product-category-identity",
            "source_ref": "materials:1f82e29ecb5a0ebbce85221c7c4be53eb070578c0b27a27e6afa4eea46eba1e2/cpc-natural-gas-public-administration",
            "locator": "UNSD CPC 3.0 Explanatory Notes p. 492, 91132 verified original",
            "observation": "Public administration of petroleum and natural gas is explicitly included. Documentation is of the regulatory service rather than the physical activity of shipping."
          },
          {
            "pcr_pointer": "pcr.en-US.md#system-boundary",
            "source_ref": "materials:d6034db094c6d4ecc72ff2e3e75dda7e40842c8b82a1cba480ec0c43702e8da2/section-7a-type-distinction",
            "locator": "Gas Act 1986, §7A(1) and (2)",
            "observation": "The statutory shipper provision is distinct from supplying gas to a premises. Exemptions, transport operation, later amendments and unrelated licence types are outside the supported service."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "Primary sources bound the recorded 12 September 2025 grant, the separate 16 September public posting and the later generic application procedure, each to the appropriate stage and edition.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#scope-and-applicability",
            "source_ref": "materials:6b868b159cb33c731cc12db15504958c96f2c4bfd370964c36aeb6f35982adaa/signed-september-12-express-grant",
            "locator": "Signed Ofgem §7B(9)(c) notice p. 1",
            "observation": "The signed page records actual express grant and entity EP Commodities AG. No initial applicant-licence handoff, screening tier or eligibility lineage is presented."
          },
          {
            "pcr_pointer": "pcr.en-US.md#data-sources",
            "source_ref": "materials:9572ae21158b43fe0e0a578f4eb12cb48e7f790049064a2c75cc1c97e42fbe03/notice-page-publication-september-16",
            "locator": "Official notice web publication date and grant announcement",
            "observation": "The actual 16 September site date and the formal 12 September grant date match the original citations. The February 2026 regulatory guide is treated separately from historical episode timing."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "The authority's receipt, applicable assessment and granted instrument are distinct stages; case-specific material and technology rows require actual use and evidence, with unsupported UUIDs explicitly unresolved.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#system-boundary",
            "source_ref": "materials:211a491646417c811090328cb295a7fea05e676e6742a9b36c4bea07050b9dca/actual-tier-risk-and-evidence",
            "locator": "Ofgem February 2026 version 2.2, pp.15–19, procedural evidence and tier review",
            "observation": "Existence of risk and added-evidence stages does not prove the historical case route, financial checks, site visit or process intensities. The draft relies on observed workload and qualifying official scope."
          },
          {
            "pcr_pointer": "pcr.en-US.md#validation-rules",
            "source_ref": "materials:2422dd28d3ea73fc289f063cfeeec400b1d8e489082e09491fe7bc26fdb1f6b9",
            "locator": "Ofgem FY2025–26 report PDF pp.37–40, institutional resource boundaries",
            "observation": "Aggregate office/waste/water and travel information justifies disjoint resource assessment, without case attribution or accepted database identity. Actual input flow choice must match field conditions."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "English and Chinese preserve the actual positive expression, qualifying shipper licence, affected-holder notice and distinct issuer handoff, first-count basis and phase-specific physical rules.",
        "evidence": [
          {
            "pcr_pointer": "pcr.zh-CN.md#参考流",
            "source_ref": "materials:d6034db094c6d4ecc72ff2e3e75dda7e40842c8b82a1cba480ec0c43702e8da2/section-7a-type-distinction",
            "locator": "Gas Act 1986 §7A(2) and §7A(1)",
            "observation": "The corresponding licensed regulatory output and applicable count remain matched, including the distinct gas supplier provision."
          },
          {
            "pcr_pointer": "pcr.zh-CN.md#系统边界",
            "source_ref": "materials:ed46622926a4cf2e74a8a50bb472b634aa7682b905e4e3ad2372c80f71c3f95d/current-separate-grant-and-publication",
            "locator": "Ofgem February 2026 v2.2 p.26 §5.2",
            "observation": "Both texts distinguish recipient instrument, forms and public copies, use compatible units and all-user allocation and preserve unmeasured stages rather than infer them."
          }
        ]
      }
    ]
  }
}
```
