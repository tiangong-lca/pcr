---
title: "Accept batch cpc-91-92-wave-005 cpc-91250 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-08"
---

# Batch cpc-91-92-wave-005: cpc-91250

Decision: Review approved the scoped actual services for original PCR upgrading. Final mappings and candidates require both authorized qualification stamps and complete locally staged validation.

Approved by codex-cpc-91-92-controller at 2026-12-08T17:21:32.839Z.

Reuse search: Existing frozen PCR id and semantic directory verified. Current accepted edges and coverage checked at both ends; scoped material and reuse evidence controller/91250-controller-scope-wave002-20261208.json SHA-256 9ef44a7bde688e2bfac9c26385e0c4c7300312fbc690102fc8fc4ccb640c5625. Reusable general modules and methods may be referenced. No proxy or replacement record.

Semantic boundary: One completed national civil defence preparedness exercise core delivery event run by New Zealand NEMA around a natural-hazard scenario, with its attributable planning and exercise-specific observed closure. Frozen CPC p.496 explicitly includes carrying out civil emergency preparedness exercises involving civilian institutions and populations. Separate actual emergency response, police and fire work, generalized public information issuance, event training programs without exercised coordinated delivery, and remediation after the exercise. NEMA's official 2024/25 report confirms actual commencement on 27 March 2025 and five linked days overall with a November conclusion. Otago CDEM papers p.63 confirm the 5–6 November national Tier 4 exercise was held. Rangitikei Council p.57 independently records use of the exercise. Treat the two core delivery days and earlier scheduled phases as one name-linked coordinated exercise, not two or five identical units. NEMA's direct public post-event page was read but bytes blocked on direct fetch; the three originals below support the occurrence without that external page. Use actual preparation and coordination, evidenced exercised days, authorized rooms, travel, case-specific remote and hybrid sessions, actual materials, physical equipment and actual evaluation or closure activity. Denominator is one distinct coordinated event closed by the chosen attendance/delivery criteria. Exclude simulated consumption and assets; include real participant and supplier contributions only by provider boundary and physical observation. Do not infer actual travel, duration per agency or implementation of improvements.

Accept narrower from CPC 3.0 91250 to pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.civil-defence-services (library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/civil-defence-services).

Author commit (author_commit): 12cb72d1949ca4308f9e5efc54b6d60f528e4d0f; author: /root/author_91113; independent reviewer: codex-cpc-91-92-controller.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/civil-defence-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "b39f3d182dc8415c3a38875608cc002de471956916822b00267298ee325f9439",
      "pcr.en-US.md": "895710858dba8680f6fa75e02f2162cf3246fa65128ad658844aedc95666270f",
      "pcr.zh-CN.md": "feb29678c842c3e9589ee2f875e18380e78a4c729cd4ef694ce4089a04475a52",
      "structured.yaml": "6835fbb0e69d5ce214535d588dfe932d986a9d00b5aca0d8776b4f53983a2d24"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "12cb72d1949ca4308f9e5efc54b6d60f528e4d0f"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/civil-defence-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "b39f3d182dc8415c3a38875608cc002de471956916822b00267298ee325f9439",
      "pcr.en-US.md": "895710858dba8680f6fa75e02f2162cf3246fa65128ad658844aedc95666270f",
      "pcr.zh-CN.md": "feb29678c842c3e9589ee2f875e18380e78a4c729cd4ef694ce4089a04475a52",
      "structured.yaml": "6835fbb0e69d5ce214535d588dfe932d986a9d00b5aca0d8776b4f53983a2d24"
    },
    "author_id": "/root/author_91113",
    "reviewer_id": "codex-cpc-91-92-controller",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "Reference flow is one verified completed national Tier 4 coordinated core delivery. Event date, participating entity, day, exercise-wide phase or published plan cannot multiply outputs.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#reference-flow",
            "source_ref": "materials:fbb785068ffd217807f248cd31934b14f897aef8f3c99e527c589982d036732c",
            "locator": "Otago CDEM Joint Committee 5 March 2026 PDF p.63",
            "observation": "Retrospective institutional record confirms the actual nationally coordinated two-day 5–6 November 2025 core delivery."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "The method separates actual exercise support, paper/waste and travel from simulated resource activity, with case-linked scope and physical units. Conditional actual closure is collected independently of proof of the core.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#process-inventory-structure",
            "source_ref": "materials:7c12bd80379224211e3ce175b79c44ee8e7f16a5dee4e78a55acf45de5fcbcf2",
            "locator": "CDEM Director’s guideline DGL 10/19, preparation/conduct/evaluation sections",
            "observation": "Guideline identifies general stage responsibilities; model records actual physical exchanges where evidenced."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Event-specific resources are traced before allocating all-use facility, ICT, travel purpose and lifetime capital pools. Amounts for actual shared support need compatible units and identities.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#allocation-and-co-product-handling",
            "source_ref": "materials:139a45fdca6298dd5e2108493491af9ed97b04482f8577a2bac1adfab76d5bcb/physical-allocation",
            "locator": "PEF Annex I §4.5, physical sharing",
            "observation": "Observed resource drivers and pool completeness avoid allocating another programme or simulated exercise option to this event."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "Civil-defence preparation exercise falls within narrow CPC 91250, separate from real hazard response, recovery, police or fire response and independent education or public campaign.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#scope-and-applicability",
            "source_ref": "materials:b21bc8ed87dd171257f9ffd6bc98abd077840e156e21180a44135a2ce45dd1e4",
            "locator": "CPC 3.0 PDF p.496, 91250",
            "observation": "Civilian emergency preparedness exercises are an explicitly included service."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "DPMC establishes exercise commencement and broader five-day schedule, Otago establishes the actual date and tier of core delivery, and Rangitīkei corroborates local participation. Workload, attendance and complete closure are still distinct.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#data-sources",
            "source_ref": "materials:b08e23f9937276d22bf1fab46640e9b0b25120f882d6f67b5985e52d8730c803",
            "locator": "DPMC PDF pp.36 and 39",
            "observation": "The same named exercise began 27 March and broader design culminated in November."
          },
          {
            "pcr_pointer": "pcr.en-US.md#data-sources",
            "source_ref": "materials:a3008f5cec2417ae2127f4d6125c4aae4df6cccc16a485d442e46edab8ecbc1a",
            "locator": "Rangitīkei report PDF p.57 printed p.53",
            "observation": "Qualification of local exercise participation is not a denominator or additional national output."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "The process model links actual preparation, national delivery, closure and conditionally used physical/ICT support. Measured units, relevance, coverage and UUID gaps remain explicit.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#foreground-data-collection-calculation-and-quality-rules",
            "source_ref": "materials:127589e39b19dab54ee96a7c48396805b7aac9a29bc1ccbfe815fa02ceecf993",
            "locator": "ITU L.1410 §§7.1.5, 7.2.3.5 and 7.3.3.9",
            "observation": "Use observed data and provider scope with separately attributed supported assets and no operational topology."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Chinese and English methods preserve one core event, history and dates, observable vs simulated transfers, process and travel units, no assumed quantities and closure coverage disclosures.",
        "evidence": [
          {
            "pcr_pointer": "pcr.zh-CN.md#范围与适用性",
            "source_ref": "materials:fbb785068ffd217807f248cd31934b14f897aef8f3c99e527c589982d036732c",
            "locator": "Otago CDEM PDF p.63, Tier 4 and actual core dates",
            "observation": "Both renderings retain the same case evidence and scientific pending state."
          }
        ]
      }
    ]
  }
}
```
