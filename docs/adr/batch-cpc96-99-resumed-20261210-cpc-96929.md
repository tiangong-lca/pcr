---
title: "Accept batch cpc96-99-resumed-20261210 cpc-96929 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-96929

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using gambling and betting, on-line gambling, lotter, printing services. Adjacent material titles include Contract sheet-fed black offset printing of book interiors. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Brick-and-mortar operation selling an entry and issuing a paper draw-lottery ticket at a retail terminal. Reconcile printed tickets, replacements, canceled entries, paper, terminals and independently supplied draw services, distinguishing online participation.

Accept narrower from CPC 3.0 96929 to pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.other-gambling-and-betting-services (library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/other-gambling-and-betting-services).

Author commit (author_commit): d41ae1062e196fb0d411cbd2118e9a791c5cd103; author: /root/author_96111; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/other-gambling-and-betting-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "1a76b4da6ad0a0b15bea27ab022b8297db51d867d6ac0da02796ee61a7f84861",
      "pcr.en-US.md": "b6f7000f8763b8c485d1eba851e6949e51decc03d029a31adfe8d2330846d492",
      "pcr.zh-CN.md": "a32ab2c02408924361158c6643d9e0f0047a16cd8d302773133349afde75ae7b",
      "structured.yaml": "fd825ad7af3adab73ccd0f5c7e6d230fc6f25b42e4ac8bbeb93270963d75b77f"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "d41ae1062e196fb0d411cbd2118e9a791c5cd103"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/other-gambling-and-betting-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "1a76b4da6ad0a0b15bea27ab022b8297db51d867d6ac0da02796ee61a7f84861",
      "pcr.en-US.md": "b6f7000f8763b8c485d1eba851e6949e51decc03d029a31adfe8d2330846d492",
      "pcr.zh-CN.md": "a32ab2c02408924361158c6643d9e0f0047a16cd8d302773133349afde75ae7b",
      "structured.yaml": "fd825ad7af3adab73ccd0f5c7e6d230fc6f25b42e4ac8bbeb93270963d75b77f"
    },
    "author_id": "/root/author_96111",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One paid play for one draw delivered on one matching paper ticket counts after payment, central registration and actual handoff. A sheet, print attempt or winning outcome alone cannot count.",
        "evidence": [
          {
            "pcr_pointer": "§§3,8 c_gate",
            "source_ref": "materials:0af8e893412415de66b813a7f65ec1930c46df055aa52890d523ab0caa9cabc4/retail-terminal-system-play-and-ticket",
            "locator": "section 61 Pa. Code §875.3 definitions: central system, terminal, on-line retailer, play, terminal-based game and ticket",
            "observation": "Pennsylvania distinguishes a licensed physical terminal, the central system, the play and the ticket, which may contain several plays. This method deliberately limits eligibility."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Paper issued, reprinted, withheld, wasted or retained reconciles against purchased and closing stock. Erroneous printing has both a physical result and a distinct central status.",
        "evidence": [
          {
            "pcr_pointer": "§§6,8 c_paper",
            "source_ref": "materials:b2e09876225fd0aec7a3c7239487de3fa422bc089fa0e7cd89e752964d178e3e/purchase-issue-and-no-post-print-cancellation",
            "locator": "section 61 Pa. Code §875.8(a)–(c), purchase, issue and ticket characteristics",
            "observation": "Pennsylvania §875.8 bars post-print cancellation even for a printing error. The physical rejected paper is not evidence that the central record was voided."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Retail terminal stock, commercial printing, central registration, network and whole-device life are separately attributed across actual uses and services.",
        "evidence": [
          {
            "pcr_pointer": "§§5,7–8 a_full_life and c_energy",
            "source_ref": "materials:6453e4b221c9c07a6a84ef8aa9fc5e746b548e3c49495abf346b7b56396b4cb8/retail-task-sharing-and-terminal-printer",
            "locator": "pdf_page 1, section Pennsylvania Lottery Retailer Equipment QRG, The WAVE 8 Terminal and WAVE 8 & Peripherals",
            "observation": "The operator equipment guide identifies a shared WAVE terminal for different products, payment or validation tasks and reports. Total terminal demand is not exclusively selling this product."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "The licensed attended counter sells a physical-lottery entry, distinct from operator-side online purchasing, an independent print contract, draw conduct or prize payment.",
        "evidence": [
          {
            "pcr_pointer": "§§1,2,5",
            "source_ref": "materials:7380b73a36e9189aa5aa80b12d20b5450b7d820753e5c3dde5582884fed88aa8/cpc-96929",
            "locator": "pdf_page 529, section CPC 3.0 96929 Other gambling and betting services, pp. 529–529",
            "observation": "The UN explicitly includes lottery selling services alongside a broader set of gambling activities. The bounded paper-counter method fits the selling branch."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "The actual Brookville retailer case establishes the physical channel and drawing while leaving the play count, consumption and verified handover of a particular study transaction open.",
        "evidence": [
          {
            "pcr_pointer": "§§1,11",
            "source_ref": "materials:7a20db0577815d6e327b2eb3465d04bae83b9acb207396a4a93ea619d2883025/brookville-in-person-draw-sale",
            "locator": "pdf_page 5, section SalesMaker Summer 2025, Making Waves, Treasure Hunt drawing in Brookville",
            "observation": "The Pennsylvania Lottery identifies the retail seller and Treasure Hunt draw sale. Its notice provides no operating energy, stock loss or purchaser delivery log."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "Authorized replacement, central validity and actual paper possession are distinct. Equipment service sharing requires a matched terminal process, while concrete exchange identities remain declared gaps.",
        "evidence": [
          {
            "pcr_pointer": "§§6–9 a_exceptions and v_gate; manifest",
            "source_ref": "materials:9c7d0c63f1c8c0d91ab2c01848cf20c3bc7669e991938f3985f14e87d505b0db/replacement-can-be-current-game",
            "locator": "section 61 Pa. Code §875.10(b)(1)–(3), invalid or defective tickets and replacement",
            "observation": "The regulation permits an equivalent-price ticket from a current game as a remedy. A replacement is not automatically the same play or a separately paid sale."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "The English and Chinese rules consistently require matched payment, central status and physical receipt; both preserve the special post-print and replacement treatment, units and stock records.",
        "evidence": [
          {
            "pcr_pointer": "EN/ZH §§3,6–9",
            "source_ref": "materials:9c7d0c63f1c8c0d91ab2c01848cf20c3bc7669e991938f3985f14e87d505b0db/licensed-issue-and-matching-pre-draw-record",
            "locator": "section 61 Pa. Code §875.10(a)(5), (8) and (10); licensed issuer, central record and defect bar",
            "observation": "The official rules link retailer issuance to a corresponding central record before the drawing. Neither language treats the later prize-validation step as delivery."
          }
        ]
      }
    ]
  }
}
```
