---
title: "Accept batch cpc96-99-resumed-20261210 cpc-96412 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-96412

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using historical sites and buildings, museum services, historic monuments. No material title matched these terms. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Operation of visitor access to a designated historic building or monument. Model an admitted visit with access, site services and a documented physical share of care across uses, excluding construction/restoration contracts and standalone museum displays.

Accept narrower from CPC 3.0 96412 to pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.preservation-services-of-historical-sites-and-buildings (library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/preservation-services-of-historical-sites-and-buildings).

Author commit (author_commit): e9c900870e07c483e8896fbac09776f8aad0df31; author: /root/author_97110; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/preservation-services-of-historical-sites-and-buildings",
    "workspace": "current",
    "files": {
      "manifest.yaml": "b7531d89b47fe84746c096069d566d2ba780294c9866b444f18f48880afb7d8c",
      "pcr.en-US.md": "fd40f1585d97d04f885cac29013e6dca8643adbfff20b0224674ada70d8579c6",
      "pcr.zh-CN.md": "ad44f0d7dd3a8148e4c34eff6fc906e5c7c5befa3cf2f3865726353f1009d90e",
      "structured.yaml": "6d66f17a5f13e82c0565886c03ce46ecf676e461ffa30a4b582d678141e4532b"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "e9c900870e07c483e8896fbac09776f8aad0df31"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/preservation-services-of-historical-sites-and-buildings",
    "workspace": "current",
    "files": {
      "manifest.yaml": "b7531d89b47fe84746c096069d566d2ba780294c9866b444f18f48880afb7d8c",
      "pcr.en-US.md": "fd40f1585d97d04f885cac29013e6dca8643adbfff20b0224674ada70d8579c6",
      "pcr.zh-CN.md": "ad44f0d7dd3a8148e4c34eff6fc906e5c7c5befa3cf2f3865726353f1009d90e",
      "structured.yaml": "6d66f17a5f13e82c0565886c03ce46ecf676e461ffa30a4b582d678141e4532b"
    },
    "author_id": "/root/author_97110",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One person must actually complete the interior visit through observation access and the return/exit in a matched session. Group bookings, individuals exempt from ticketing, unused reservations, repeat elevator trips and aborted visits have explicit accounting.",
        "evidence": [
          {
            "pcr_pointer": "§§3–4 completed_person_visit and §8 normalize_to_completed_visits",
            "source_ref": "materials:cbc66a9c6352ffe0e19eeb75ef4cadb14e215f2448b166914006fca879ccb20f/ticket-vs-actual-admission",
            "locator": "section Tickets required, walk-up tickets and advance reservations, retained visible lines 27–40",
            "observation": "The operator distinguishes timed reservations and tickets and sets an age condition. Availability and issuance alone cannot establish the number of people completing the interior visit."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Metered physical inputs, used oil, removed metal and water sent to sewer are separately reconciled for scoped care orders. Closed/aborted periods carry their actual burdens. Material removed cannot be equated automatically with every new input.",
        "evidence": [
          {
            "pcr_pointer": "§§6–8 derive_care_exchanges, reconcile_failed_and_closed_intervals",
            "source_ref": "materials:d73c6c47c6d1ce9f75344574c785f25dd923d8b9aa9e89d51c6ef7e5d4f7e829/actual-routine-elevator-groups",
            "locator": "pdf_page 29, section Appendix A-1, Maintenance evaluation §I.A–B, 8 June 2016 visual review",
            "observation": "The dated maintenance evaluation describes actual equipment maintenance categories. It does not quantify present-day oil, metal, water or other exchange amounts; the method requires site work orders, stocks and receiving records."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Dedicated loads precede physical sharing of lift duty, staff uses, empty positioning and facility lighting. Distinct stewardship beneficiaries also receive their share of building care. Only one consistent service or disaggregated inventory is assigned and the visitor-support asset lifetime is separately accounted.",
        "evidence": [
          {
            "pcr_pointer": "§7 assign_access_loads and separate_care_and_asset_shares; §8 calculate_access_life_share",
            "source_ref": "materials:8de5f35807666eeb94bc3ea193384f5cbdf8679360c83f2e83fbceb9c0ccd403/preservation-purpose",
            "locator": "pdf_page 34, section Printed p.1-8, start of §1.1.7 Recommendations for Treatment and Use",
            "observation": "The historic structure report states that preservation supports continued use as both a memorial and a cultural visitor attraction. It does not assign all care to ticketed attendance."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "The retained 96412 methodology applies to operating a preserved monument for a timed interior visit with public elevator access; grounds-only attendance, distinct museums, construction projects and separately conserved locations are out of scope.",
        "evidence": [
          {
            "pcr_pointer": "§§1–2, 5 and 10; manifest.classification_refs",
            "source_ref": "materials:7759456757517c79462055c48f55c1660ee5dafc4d7d3e787b9eae68934dc4ed/cpc-96412",
            "locator": "pdf_page 527, section CPC 3.0 96412 Preservation services of historical sites and buildings, pp. 527–527",
            "observation": "UNSD p.527 expressly includes operating historic sites, monuments and buildings, including access and visiting services as well as preservation."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "NPS operating terms and documented historic attendance show actual service, with historical counts explicitly not evidence of exit and completion, energy or useful life. Major modernization is distinguished from an operating period, and site-specific quantities require new measurements.",
        "evidence": [
          {
            "pcr_pointer": "§§8–11 admission_to_exit_ledger and actual_scope_and_care",
            "source_ref": "materials:c42b6631cca77979eba7c389375ef1b3bca3aa3d80ab2520845654836d1e7adb/historical-top-visitation",
            "locator": "pdf_page 13, section Printed p.11, Section IV.B.2 Historical Visitation, Washington Monument",
            "observation": "The published historical statistic addresses visitors reaching the top over a named period. It cannot by itself confirm each eligible completed route or any present per-visit consumption."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "Electrical duty is disjoint for visitor operations and shared systems, measured in kWh or by interval W times hours divided by 1000. Relevant assets and routine materials are bounded independently of capital construction. Thirteen exchange identities and the product-flow identity remain unverified, separately from the count unit.",
        "evidence": [
          {
            "pcr_pointer": "§§4, 6 and 8 derive_site_energy; manifest.review_metadata.unresolved",
            "source_ref": "materials:f494881a1909096425970b0653cd17103af51ea40f5b909a0b8b42160a8774c5/separate-lift-and-screening-project",
            "locator": "section Project at a Glance and modernization narrative, retained visible lines 17–20",
            "observation": "The operator described an extended closure for a specific capital modernization project. It supports the distinction from normal upkeep, not a generic power rating or a material quantity."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both languages retain the same person-completion gate, disjoint operating and repair periods, water and waste mass/volume treatment, positive completed-visitor denominator and compatible lifetime shares. Eight qualifiers, thirteen inventory rows and fourteen Markdown tables align.",
        "evidence": [
          {
            "pcr_pointer": "Both texts §§3–9 and structured projection",
            "source_ref": "materials:3d1f2897c5a9098243d233d305ce0eb13ea2f056e4b29a68ef6f7ddd55e640e9/grounds-and-visitor-gate",
            "locator": "section Location, Hours of Operation, Timed Entry Tickets and Security Screening, retained visible lines 27–39",
            "observation": "The operator distinguishes public outdoor grounds from separately admitted interior visits. Both versions preserve that boundary without assuming all visitors enter."
          }
        ]
      }
    ]
  }
}
```
