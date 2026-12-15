---
title: "Accept batch cpc-91-92-wave-001 cpc-91131 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-08"
---

# Batch cpc-91-92-wave-001: cpc-91131

Decision: Reviewed bounded source-backed upgrades to six original CPC service methods for dual-stamp factual and machine qualification. Mapping acceptance is contingent on that qualification and the full library gate.

Approved by codex-cpc-91-92-controller at 2026-12-08T06:09:40.434Z.

Reuse search: Reconciled CPC 3.0 accepted mapping in both directions against the baseline and 52 frozen originals, with no competing edge for this original. Retain this identity and directory. Prior shared-material queries, source limits and scope evidence retained in controller/91131-scope-investigation.json, Forestry Commission guidance and positive register case.

Semantic boundary: First statutory woodland tree-felling licence issued by the Forestry Commission in England. Frozen CPC p.491 expressly includes issuing tree-felling licences. Forestry Commission record 019/526/17-18 demonstrates case and polygon separation.

Accept narrower from CPC 3.0 91131 to pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-agriculture-forestry-fishing-and-hunting (library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/public-administrative-services-related-to-agriculture-forestry-fishing-and-hunting).

Author commit (author_commit): 760e01fc38e9b4016021999d37a6b3a3f0b0220f; author: codex-author-91112; independent reviewer: codex-cpc-91-92-controller.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/public-administrative-services-related-to-agriculture-forestry-fishing-and-hunting",
    "workspace": "current",
    "files": {
      "manifest.yaml": "f3adf6491062052d2fb0e6404db02028d1298b295feae228ee6024a7ff36f2db",
      "pcr.en-US.md": "19dc94f3281e8148ecbde17d72eea166477e62cabed925ea758a93763de70c02",
      "pcr.zh-CN.md": "9d9b2a02fb84cb4eee8f3d16dcdb1373a744bcd142398bdc10a4999f4fcb4e8c",
      "structured.yaml": "0ca41dceafa8daf304bde7e9229e749b5a4b9e71da185a5f73963503831a9d22"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "760e01fc38e9b4016021999d37a6b3a3f0b0220f"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/public-administrative-services-related-to-agriculture-forestry-fishing-and-hunting",
    "workspace": "current",
    "files": {
      "manifest.yaml": "f3adf6491062052d2fb0e6404db02028d1298b295feae228ee6024a7ff36f2db",
      "pcr.en-US.md": "19dc94f3281e8148ecbde17d72eea166477e62cabed925ea758a93763de70c02",
      "pcr.zh-CN.md": "9d9b2a02fb84cb4eee8f3d16dcdb1373a744bcd142398bdc10a4999f4fcb4e8c",
      "structured.yaml": "0ca41dceafa8daf304bde7e9229e749b5a4b9e71da185a5f73963503831a9d22"
    },
    "author_id": "codex-author-91112",
    "reviewer_id": "codex-cpc-91-92-controller",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One distinct approved statutory licence through first authorized availability defines both the service unit and the eligible completion cohort.",
        "evidence": [
          {
            "pcr_pointer": "§§1, 3–4 and 8 issue_cohort",
            "source_ref": "materials:70d1d622095da85a27234a8b26781d68db4d7b733661a361d49fd7fcd89dd837",
            "locator": "Publisher ArcGIS OBJECTIDs 8830 and 23134, FELLREF 019/526/17-18",
            "observation": "Two geometries share one conditional approval and date. First availability is a separate study evidence requirement."
          },
          {
            "pcr_pointer": "§§5 first_release and 8 cp_issue",
            "source_ref": "materials:04c916187c4d6fc184b545ab2032e06b6a53ddad940696f1659bd93a511bfede",
            "locator": "Operations Note 045 v2.6 §13, PDF pp.20–21",
            "observation": "The December 2025 digital workflow separates notification and access. It gives no channel or availability timestamp for the 2018 case."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "The authorization is a count. The two internal dossiers balance without adding units. Physical paper, toner, envelope and actual waste exchanges are measured on their own basis.",
        "evidence": [
          {
            "pcr_pointer": "§§4, 6, 8 cp_intake, cp_assessment, cp_media and leg_and_energy_units",
            "source_ref": "materials:04c916187c4d6fc184b545ab2032e06b6a53ddad940696f1659bd93a511bfede",
            "locator": "Operations Note 045 v2.6 §§11–13, PDF pp.18–21",
            "observation": "Queries, documents and approval are distinct. Document or page count is not licence count; mass is derived from physical measurements or documented conversions."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Direct assignment precedes a matched causal pool. Cross-period work is matched to closure once. Rejected and withdrawn work and unused capacity stay visible; supplier and full-life stages are partitioned.",
        "evidence": [
          {
            "pcr_pointer": "§§7–8 non_issue_case, pool_partition, asset_life, non_output_bridge and normalize_inventory",
            "source_ref": "materials:702ced1605ad06b8cbf6386ab82ac3a1e256b7c176bd217f303f176cc41320df",
            "locator": "Corrected Annex I §4.5, PDF pp.87–88",
            "observation": "Subdivide independent outputs and apply a physical driver over all corresponding users; reject material overlap or an unresolved completeness gap."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "CPC 91131 expressly includes tree-felling licence issuance. The original record narrows to first separate English licences; physical forestry, other jurisdictions, substituted routes, independently delivered environmental consent and compliance after issue are outside.",
        "evidence": [
          {
            "pcr_pointer": "§§1–2, 5 authority_only, coordinated_dossier and land_and_asset",
            "source_ref": "materials:58325040d0079a0d888734ea0115577eb1d3d1e9afcd04fca807f6ee92818c87",
            "locator": "Frozen CPC 3.0 pp.491–494, 91131, 91132 and 91140",
            "observation": "Licensing tree felling is expressly identified as forestry administration, with separate energy and environmental administration classes."
          },
          {
            "pcr_pointer": "§§1–2 and 9 validate_intermediate",
            "source_ref": "materials:7895538a4e1572bd26227e0371028b75872f1e3bd2bd598deb39ef9be3000823",
            "locator": "Forestry Act 1967 §10(1), (2)(a)–(b), (6)",
            "observation": "This statutory act may grant, condition or refuse. Drafting conditions needed for the licence is inside the gate, while physical performance and independent outputs remain outside."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "The historical approval, contemporary channel and study-specific data have distinct evidentiary limits. No case-level inventory defaults are drawn from sector or agency totals.",
        "evidence": [
          {
            "pcr_pointer": "§§1, 5 first_release and 8 quality_issue_identity",
            "source_ref": "materials:8a503b6d32db93aa486e9ae776fc863d9d514bdf12ffe4eb0ed6e93af6fd2df7",
            "locator": "Forestry Commission KPI 2025–26, PDF p.44 §25 and Figure 29",
            "observation": "Administrative data report area under actually issued licences and discuss stand-alone applications, corroborating actual issuance activity. Area is not number of first deliveries or evidence of the 2018 release timestamp."
          },
          {
            "pcr_pointer": "§§8 cp_office, quality_physical_pool and 11 fc-annual-2025-26",
            "source_ref": "materials:0eb7d9f746bce2f8804d0b40236b1c75a46d1dfa2d792ab1c408053cce114179",
            "locator": "Annual Report and Accounts 2025–26 PDF pp.24–25, printed pp.21–22",
            "observation": "Core building resource use is reported by landlords and not apportioned to Core by the reporting owner. Actual consumption and all-user drivers must be supplied."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "Observed route controls any field, consultation, printing or hosted activity. Support flows separate operation, capital and treatment; each unresolved scope-specific flow appears in the manifest.",
        "evidence": [
          {
            "pcr_pointer": "§§5–6 and 8 cp_assessment, cp_visit, cp_hosting, cp_assets; manifest review_metadata.unresolved.inventory_flow_uuids",
            "source_ref": "materials:46c5bc93a87431ce05e737de9bfb7572206de2692413a26eb7673eacabe0654d",
            "locator": "Tree Felling: Getting Permission PDF pp.15–19, §§5.3, 6.1–6.5.1",
            "observation": "The guidance distinguishes completeness, possible site visit, approval constraints and consultation. No field journey, channel, fuel or material quantity is assumed for a case."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both languages align on the count reference, nine qualifiers, four process roles, 19 cards, eight collection protocols, conditional observations and the within-scope first-issue event.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md and pcr.zh-CN.md §§1–11, especially §§3–5 and 7–9",
            "source_ref": "materials:04c916187c4d6fc184b545ab2032e06b6a53ddad940696f1659bd93a511bfede",
            "locator": "Operations Note 045 §13, PDF pp.20–21; bilingual method tables and linked cards",
            "observation": "Comparisons cover scope separability, document handovers, no-output work, matched drivers, lifetime attribution and the requirement for first-availability evidence, including the historical limits."
          }
        ]
      }
    ]
  }
}
```
