---
title: "Accept batch cpc96-99-resumed-20261210 cpc-96590 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-96590

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using scuba, sports and recreational sports services, rental services, tourist guides. Adjacent material titles include Wild live eviscerated SCUBA-harvested red sea cucumber / Chauffeured passenger-car hire engagement service / Rental services of buses and coaches with operator. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Guided shore-entry recreational scuba dive offered by a dive operator to a certified participant. Model the service visit, cylinder filling, gear sharing, site logistics and actual operator transport. Exclude training, marine research and standalone rental.

Accept narrower from CPC 3.0 96590 to pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.other-sports-and-recreational-sports-services (library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/other-sports-and-recreational-sports-services).

Author commit (author_commit): 37d856a5cd1eb3c75cf4094cbd4815f4b80e85a0; author: /root/author_97110; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/other-sports-and-recreational-sports-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "e47fc95574ff94bed433a8187c2b05e7e930a40c059ed9a0c9a78742bcf152d8",
      "pcr.en-US.md": "311238972b6fe1ad3ab6a623ab255a9626277567b5790beb50b3db565f032f37",
      "pcr.zh-CN.md": "fcfdef4a403dbbc0b52d962654a90f1445334a4a93412d4b4de639b3608fa309",
      "structured.yaml": "23b91b53ab5ceadfe8fa8b597e55a930d9c6587694d94cdccbfbc27ff7eef77b"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "37d856a5cd1eb3c75cf4094cbd4815f4b80e85a0"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/other-sports-and-recreational-sports-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "e47fc95574ff94bed433a8187c2b05e7e930a40c059ed9a0c9a78742bcf152d8",
      "pcr.en-US.md": "311238972b6fe1ad3ab6a623ab255a9626277567b5790beb50b3db565f032f37",
      "pcr.zh-CN.md": "fcfdef4a403dbbc0b52d962654a90f1445334a4a93412d4b4de639b3608fa309",
      "structured.yaml": "23b91b53ab5ceadfe8fa8b597e55a930d9c6587694d94cdccbfbc27ff7eef77b"
    },
    "author_id": "/root/author_97110",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "The output is one certified guest who actually completed two guided shore dives as one outing, not two guests or two packages.",
        "evidence": [
          {
            "pcr_pointer": "§§3,8 normalize_actual_dive_guests",
            "source_ref": "materials:2ed80f131a1ffc4e6052e319988c4393a4ce6d0e1fd2c60c247515d4b6b6985d/independent-two-dive-guide-and-rental",
            "locator": "section Personalized Guided Shore Dives, Experience Overview and What's Needed, retained visible lines 125–147",
            "observation": "The independent operator offers two shore dives with a guide and distinguishes extra rented gear. An offer defines the route; actual completion requires operator records."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "The gas ledger separates issued and returned gas, usable opening and closing stocks, losses, cylinder mass and water volume at matched reference conditions.",
        "evidence": [
          {
            "pcr_pointer": "§§4,6,8 reconcile_compressed_air_and_station",
            "source_ref": "materials:7c3ce4ebfc05b93a563afc8ec6583ae1e37502af4225fc5416e111fe1aeaca71/separate-free-air-water-volume-and-mass",
            "locator": "pdf_page 2, section L6X Aluminum PED cylinder pattern, table header and rows",
            "observation": "The manufacturer's table reports free-air capacity, internal water volume, empty weight and service pressure in different columns. None alone is the measured gas transfer."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Transport allocation distinguishes independently driven guests from operator vehicles and purchased passenger transport. Full cycles and durable equipment are allocated over actual beneficiaries and uses.",
        "evidence": [
          {
            "pcr_pointer": "§§7,8 sum_operator_legs and apportion_gear_and_retirement",
            "source_ref": "materials:b37506092a3d351b42f4da62600355459fd1afcb533099c52daa0d9ed3f03720/operator-arranged-return-transport",
            "locator": "section Guided dives, certification, try diving and refresher FAQ, retained visible lines 279–288",
            "observation": "One operator explicitly includes return transport. The Nanaimo operator separately requires guests to arrange their own transport; per-vehicle and per-passenger units are kept separate."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "Scuba-diving services are specifically classified here; the route excludes teaching, standalone rental, boat or mixed-gas services and occupational diving.",
        "evidence": [
          {
            "pcr_pointer": "§§1,2,5",
            "source_ref": "materials:7380b73a36e9189aa5aa80b12d20b5450b7d820753e5c3dde5582884fed88aa8/cpc-96590",
            "locator": "pdf_page 528, section CPC 3.0 96590 Other sports and recreational sports services, pp. 528–528",
            "observation": "The UN lists scuba-diving within other sports and recreational sports services. A certified guest on a guided open-circuit ordinary-air shore outing is a narrower route."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "Published packages support actual service configurations and inclusion of tanks or lead. Price and listed cylinders do not demonstrate net gas, site distance or guest completion.",
        "evidence": [
          {
            "pcr_pointer": "§§1,3,11 nanaimo and nanaimo-rentals",
            "source_ref": "materials:e75a02f0095590d1205eaa219fb9a3a88c5cce54e437e1a262d4e4ead5fad9f7/included-air-weight-and-guest-transport",
            "locator": "section Guided Dives FAQ, included equipment, own equipment and transport, retained visible lines 163–172",
            "observation": "The operator expressly lists a per-person day and two filled tanks, equipment choices and the guest's own transportation. The PCR requires separate foreground measures."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "An external fill and its internal energy, lubricant, cartridges and condensate are mutually exclusive for the same supply. Actual equipment evidence selects the motor and physical exchanges.",
        "evidence": [
          {
            "pcr_pointer": "§§5,6,8 separate_fill_and_bottles and reconcile_compressed_air_and_station",
            "source_ref": "materials:445731eccaf045b0b85a27eb902b39303f4904952243f0c0257fa578339ed756/commercial-motor-and-rating-distinction",
            "locator": "section Technical Data, compressor models and note, retained visible lines 348–387",
            "observation": "BAUER gives separate model and drive ratings. These support identification without supplying a measured fill amount or energy consumption, or verifying a library UUID."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "English and Chinese retain two actual immersions, returned gas, specific units, attribution of equipment care and distinction between self-arranged and purchased travel across 25 exchanges.",
        "evidence": [
          {
            "pcr_pointer": "EN/ZH §§3,6–9",
            "source_ref": "materials:e75a02f0095590d1205eaa219fb9a3a88c5cce54e437e1a262d4e4ead5fad9f7/certified-guest-independent-products",
            "locator": "section Guided Dives scope, independent shore support and multi-day options, retained visible lines 121–140",
            "observation": "The Nanaimo provider distinguishes certified guided customers from self-guided equipment rental and fills. The same distinction appears at the eligibility gates in both languages."
          }
        ]
      }
    ]
  }
}
```
