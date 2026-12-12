---
title: "Accept batch cpc96-99-resumed-20261210 cpc-96921 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-96921

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using on-line gambling, lotter, gambling and betting, payment processing. No material title matched these terms. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Operation of an online purchasing and confirmation channel for regulated lottery entries. Distinguish accepted electronic entries, canceled transactions, platforms and lottery draw infrastructure. Model energy, devices and payment processing only within documented control, with no wagering strategy.

Accept narrower from CPC 3.0 96921 to pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.on-line-gambling-services (library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/on-line-gambling-services).

Author commit (author_commit): 2122572ae6282c1494d07ec8d26cd019caf03ea7; author: /root/author_98000; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/on-line-gambling-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "f71fb07b79c68605bfb78c267fbb35b31249d8602036250453b310ca4c5a15c6",
      "pcr.en-US.md": "676c7b829cdc47110251da2c1e654882d28a9835c480ccbf391bd10551e0df9d",
      "pcr.zh-CN.md": "7e54223dcfac7c074323f3891de5ba34cfc24341f21d322983a2df322dd9e1ba",
      "structured.yaml": "819ee24b9d3e5764e20e6b94ba41c6c2400f019a52f203d3cdc192f86db5801f"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "2122572ae6282c1494d07ec8d26cd019caf03ea7"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/on-line-gambling-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "f71fb07b79c68605bfb78c267fbb35b31249d8602036250453b310ca4c5a15c6",
      "pcr.en-US.md": "676c7b829cdc47110251da2c1e654882d28a9835c480ccbf391bd10551e0df9d",
      "pcr.zh-CN.md": "7e54223dcfac7c074323f3891de5ba34cfc24341f21d322983a2df322dd9e1ba",
      "structured.yaml": "819ee24b9d3e5764e20e6b94ba41c6c2400f019a52f203d3cdc192f86db5801f"
    },
    "author_id": "/root/author_98000",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One online play for one specified draw requires a valid authoritative record and first matching confirmation available to the authorised account; retries and mere payment do not add units.",
        "evidence": [
          {
            "pcr_pointer": "§§3,8–9 verify_closed_count",
            "source_ref": "materials:1972464e1753a357e0f406187fdf47fb96b1e297de95fe2d618baca7a352eccc/authority-not-display",
            "locator": "paragraph VII Purchasing Tickets, Game Disputes",
            "observation": "The operator states that accepted evidence is data in its lottery system passing its checks. Screenshots and printouts are not evidence of purchase."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Failed requests and reversals retain actual operating loads without becoming output. Records, storage occupancy, transferred bytes and retired equipment remain distinct physical quantities.",
        "evidence": [
          {
            "pcr_pointer": "§§6,8 reconcile_data_and_retention and compute_asset_and_waste_share",
            "source_ref": "materials:65e1219e62e325e145abb4791a35b3a821d329158b2b8c3eb2fa65a92b19d6d6/itu-ict-service-system-boundary",
            "locator": "paragraph ITU-T L.1410 §7.2.3.5, PDF p.45 printed p.33, pdf_page 45",
            "observation": "ITU describes parallel systems and multiple services sharing networks; service storage and transfer are modeled with separate time/volume and flow measures."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "The channel allocates measured provider activity and local devices once, explicitly partitioning hosted and rebuilt scopes. Purchases from a funded wallet do not each imply a separate external payment.",
        "evidence": [
          {
            "pcr_pointer": "§§5,7–8",
            "source_ref": "materials:1972464e1753a357e0f406187fdf47fb96b1e297de95fe2d618baca7a352eccc/account-debit-vs-ticket",
            "locator": "paragraph VII Purchasing Tickets, Purchases",
            "observation": "The operator terms distinguish deduction from an account for a purchase. This does not support counting new cash-processing infrastructure on each wallet debit."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "The operator-side online draw channel belongs to this online subclass; paper tickets sold across a shop counter and the distinct drawing, claims or prize work are excluded.",
        "evidence": [
          {
            "pcr_pointer": "§§1–2,5",
            "source_ref": "materials:7380b73a36e9189aa5aa80b12d20b5450b7d820753e5c3dde5582884fed88aa8/cpc-96921",
            "locator": "pdf_page 529, section CPC 3.0 96921 On-line gambling services, pp. 529–529",
            "observation": "CPC 96921 expressly includes online gambling and neighboring 96929 identifies other lottery selling. The pathway limits the public channel further to traceable electronic draw entries."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "The primary annual report establishes real draw-based online operations. Its revenue and a help-page success screen do not give a count of committed entries or any energy intensity.",
        "evidence": [
          {
            "pcr_pointer": "§§1,8,11",
            "source_ref": "materials:11ff6b53c051be741eab63ba56df7badd6f327d9126324f9963dcfa79b889529/draw-based-operations",
            "locator": "paragraph Fiscal 2025 Management Discussion, iLottery, pdf_page 40",
            "observation": "The FY2025 operator report distinguishes e-Instants from draw-based games and customer deposits from playing. The method preserves the reporting boundary."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "Storage, digital transport, idle equipment and site energy use declared, distinct bases. Separation of hosted cooling, asset life and waste requires provider coverage evidence rather than a generic product match.",
        "evidence": [
          {
            "pcr_pointer": "§§6–9 compute_asset_and_waste_share; manifest",
            "source_ref": "materials:65e1219e62e325e145abb4791a35b3a821d329158b2b8c3eb2fa65a92b19d6d6/itu-data-centre-network-allocation",
            "locator": "paragraph ITU-T L.1410 §7.3.3.9, PDF p.59 printed p.47, pdf_page 59",
            "observation": "The ITU distinguishes data transport and data centre activity allocation. The PCR requires actual physical allocation and records unavailable specific flow identities."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "The bilingual units and protocols preserve initial operational reconciliation, verified first availability, unconfirmed attempts and later duplicates. Refund and invalidation remain distinct in both languages.",
        "evidence": [
          {
            "pcr_pointer": "EN/ZH §§1,3,6–9",
            "source_ref": "materials:1972464e1753a357e0f406187fdf47fb96b1e297de95fe2d618baca7a352eccc/account-history-convenience",
            "locator": "paragraph VI Online Purchases, Transaction History",
            "observation": "The operator explicitly calls the user-facing history a convenience and does not treat it as an official transaction record, consistent with both versions' audit rule."
          }
        ]
      }
    ]
  }
}
```
