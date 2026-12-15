---
title: "Accept batch cpc-91-92-wave-002 cpc-91133 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-08"
---

# Batch cpc-91-92-wave-002: cpc-91133

Decision: Reviewed six evidence-backed boundaries for upgrades in place. Each of the original CPC 3.0 service methods requires an exact-byte machine plus independent factual review and full integration qualification before mapping acceptance.

Approved by codex-cpc-91-92-controller at 2026-12-08T06:49:43.902Z.

Reuse search: Frozen original only; reconciled shared accepted mappings in both directions at the wave baseline. Reuse the retained source and scope investigation controller/91133-preliminary-scope-lead.json (SHA-256 3d5be785719266fb040533cf809c1e902154e776e33f31653c42291260a1882a). A case assertion needs the directly checked supporting original, and study quantities need independent contextual records.

Semantic boundary: Hong Kong Buildings Department first ordinary occupation permit for one new domestic apartment block. The frozen CPC p.492 names issuing occupation certificates. The official September 2026 Table 5.6 identifies HK45/2026/OP and proves the issued administrative output. Keep temporary, partial, non-domestic and composite scopes separate. Prove actual case route and first availability separately from table dates and approval.

Accept narrower from CPC 3.0 91133 to pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-mining-and-mineral-resources-manufacturing-an-e0754e54 (library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/public-administrative-services-related-to-mining-and-mineral-resources-manufacturing-an-e0754e54).

Author commit (author_commit): 4eb2ab45148cc3662e36fc87a30568c40ac22ca0; author: codex-author-91112; independent reviewer: codex-cpc-91-92-controller.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/public-administrative-services-related-to-mining-and-mineral-resources-manufacturing-an-e0754e54",
    "workspace": "current",
    "files": {
      "manifest.yaml": "b57cf26dfdde6aa4269ba3bcec9af39bf0c53a5d66ddc75b2ac1d5b3ba4f9f41",
      "pcr.en-US.md": "83d6348634e9398644d2109225cc3b545940d417107412b10c066aa3d549319b",
      "pcr.zh-CN.md": "c0447ecdb2b202aada1a7f3abb451888070488606940ab00607231cd36dadd80",
      "structured.yaml": "aff1cb70fdd17bceb62c06e77920e248614ef5775e4efac5722d648707b49665"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "4eb2ab45148cc3662e36fc87a30568c40ac22ca0"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/public-administrative-services-related-to-mining-and-mineral-resources-manufacturing-an-e0754e54",
    "workspace": "current",
    "files": {
      "manifest.yaml": "b57cf26dfdde6aa4269ba3bcec9af39bf0c53a5d66ddc75b2ac1d5b3ba4f9f41",
      "pcr.en-US.md": "83d6348634e9398644d2109225cc3b545940d417107412b10c066aa3d549319b",
      "pcr.zh-CN.md": "c0447ecdb2b202aada1a7f3abb451888070488606940ab00607231cd36dadd80",
      "structured.yaml": "aff1cb70fdd17bceb62c06e77920e248614ef5775e4efac5722d648707b49665"
    },
    "author_id": "codex-author-91112",
    "reviewer_id": "codex-cpc-91-92-controller",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One first actually issued and made-available ordinary whole-block permit defines the authority output. The released-case cohort uses the same output count throughout.",
        "evidence": [
          {
            "pcr_pointer": "§§1,3–4 first_permit_count, 8 cp_issue and permit_cohort",
            "source_ref": "materials:0a59ee3c141c79ea91e293859b68deb5ec7e749b941444ad420bfbb0ff804488",
            "locator": "September 2026 Digest PDF p.27, printed p.23, Table 5.6",
            "observation": "HK45/2026/OP is one issued OP for a declared domestic block. Unit-area rows describe the building; the table does not establish first availability or the full signed document."
          },
          {
            "pcr_pointer": "§§1–2,5,9",
            "source_ref": "materials:819b8de6562b8ae8036272449a27fd5e54ee6f48efdabbf234f1830825a73a46",
            "locator": "Cap. 123 §21(2), (4), (7)–(8), unchanged official chapter member",
            "observation": "Ordinary and temporary authorizations and statutory deeming are distinct. A counted output requires actual first ordinary issue and availability."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Physical supplies and waste are independently measured and reconciled; housing units and administrative intermediates cannot become additional licence outputs.",
        "evidence": [
          {
            "pcr_pointer": "§§4 document_and_site_basis, 6 internal records and 8 cp_media",
            "source_ref": "materials:0a59ee3c141c79ea91e293859b68deb5ec7e749b941444ad420bfbb0ff804488",
            "locator": "Monthly Digest Table 5.6; unit characteristics",
            "observation": "The permit code is the single output identity. Actual print, stock, issued media and waste are measured or converted on the actual physical bases."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Direct operations precede shared all-user attribution. Trace cross-period case work, unsuccessful and pending users, and genuine separate authorizations. Tie capital phases to actual full-life exposure.",
        "evidence": [
          {
            "pcr_pointer": "§§7 and 8 period_pool, case_work_bridge and capital_cover",
            "source_ref": "materials:702ced1605ad06b8cbf6386ab82ac3a1e256b7c176bd217f303f176cc41320df",
            "locator": "Corrected PEF Annex I §§4.4.3–4.4.4 and 4.5",
            "observation": "Subdivide independent outputs and verify physical denominators including route returns, charging losses, unrelated utility users, lifetime and idle or unassigned capacity. Reconcile physical quantities once."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "CPC 91133 expressly covers public building standards and issuing occupation certificates. The chosen ordinary permit is distinct from housing programmes, physical construction, temporary or combined outputs and independent prerequisites.",
        "evidence": [
          {
            "pcr_pointer": "§§1–2 and 5",
            "source_ref": "materials:58325040d0079a0d888734ea0115577eb1d3d1e9afcd04fca807f6ee92818c87",
            "locator": "Frozen CPC 3.0 pp.490–492, 91123 and 91133",
            "observation": "Building-control responsibility and issuing occupancy certificates establish the classification."
          },
          {
            "pcr_pointer": "§§1–2 and 5 related permits",
            "source_ref": "materials:c3cb19dbed6385b4b3f541b101e09082d6bed55e8b95c23dab2627e722d9affd",
            "locator": "FSD Acceptance Inspection of Fire Service Installation and Equipment, FS 172",
            "observation": "The separate issuer's output supplies prerequisite evidence when applicable. Only the ordinary permit authority's use of such evidence and causally attributable work are in scope."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "The public case confirms actual issue; exact signed permit release, first ordinary lineage and historical case handling remain separate claims. Later operating guidance and agency resource reports are applied only at their documented scope.",
        "evidence": [
          {
            "pcr_pointer": "§1 and §8 quality_actual_receipt",
            "source_ref": "materials:b96b2cd0dc45d6145ef0eff4ab2401647253040e9ec50a165931f4c46a905c3a",
            "locator": "APP-78 revised November 2026, PDF pp.1–3, §§2–9 and 11–14",
            "observation": "This version documents formal receipt, conditional statutory review, site work and possible reinspection. It cannot authenticate September's exact workflow or turn statutory time into physical effort."
          },
          {
            "pcr_pointer": "§§7–8 cp_energy, cp_route, cp_host",
            "source_ref": "materials:5c6845850ad09fc4d34807f62553262621d3fabeeebb205550ab9f30b7acd864",
            "locator": "BD Environment Report 2025 printed pp.17–18,21–25 and 27",
            "observation": "The environment report motivates charging, paper, digital and space collection; no unconditional quantity, actual route or per-case load is supported."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "The service combines regulatory intake, liaison and inspections only as performed, and actual issue. Office, charging, field work, digital service and capital inventory are separated by observed causal stage and technology.",
        "evidence": [
          {
            "pcr_pointer": "§§5–6 and 8 cp_review, cp_energy and cp_route",
            "source_ref": "materials:b96b2cd0dc45d6145ef0eff4ab2401647253040e9ec50a165931f4c46a905c3a",
            "locator": "APP-78 §§2–9, 11–14",
            "observation": "Contingent site tasks and activities predating formal BA13 require documented linkage; separately delivered construction or testing do not enter the inventory. Registry resources and release media are conditional on observed service route. Unverified inventory UUIDs are explicitly listed."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "English and Chinese agree on nine qualifiers, four processing roles, 23 atomic exchanges and eight collection protocols, including actual ordinary first release, non-output and shared allocation treatment.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md and pcr.zh-CN.md §§1–11, particularly §§3–5,7–9",
            "source_ref": "materials:819b8de6562b8ae8036272449a27fd5e54ee6f48efdabbf234f1830825a73a46",
            "locator": "Official Cap. 123 §21 and paired bilingual rows",
            "observation": "The pair maintains the same temporary and deemed distinctions, count, conditional work, cross-period bridge, all-user drivers, physical normalization and actual delivery requirements."
          }
        ]
      }
    ]
  }
}
```
