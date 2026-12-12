---
title: "Accept batch cpc96-99-resumed-20261210 cpc-96930 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-96930

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using coin-operated amusement, pinball, amusement park, gambling. No material title matched these terms. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Operation of a separately coin-operated non-prize pinball game. Measure paid completed plays and idle time, machine electricity, servicing and equipment share. Separate coin handling and premises energy from admission-bundled rides and gambling.

Accept narrower from CPC 3.0 96930 to pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.coin-operated-amusement-machine-services (library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/coin-operated-amusement-machine-services).

Author commit (author_commit): 8dbb9a386c7919292ec9b1e1cf82c1b06549c4a0; author: /root/author_97110; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/coin-operated-amusement-machine-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "6f68caa2302c6336f3e9483eea54e3faa87c12ee3523816e416346d44df47713",
      "pcr.en-US.md": "dbdbe262ea46433069cc31271fdbd1dff1ca64093f3a324646d12b9e4a3ab3a5",
      "pcr.zh-CN.md": "ccdd26eb691f3fe1aa030963ff7dd6a409c94b6931a8e8a1c7d78f78acf545b8",
      "structured.yaml": "1ab49a844e11a99da9527d8d753d9852eb9df7a8ca61a0f7cfdd29a6271b7012"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "8dbb9a386c7919292ec9b1e1cf82c1b06549c4a0"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/coin-operated-amusement-machine-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "6f68caa2302c6336f3e9483eea54e3faa87c12ee3523816e416346d44df47713",
      "pcr.en-US.md": "dbdbe262ea46433069cc31271fdbd1dff1ca64093f3a324646d12b9e4a3ab3a5",
      "pcr.zh-CN.md": "ccdd26eb691f3fe1aa030963ff7dd6a409c94b6931a8e8a1c7d78f78acf545b8",
      "structured.yaml": "1ab49a844e11a99da9527d8d753d9852eb9df7a8ca61a0f7cfdd29a6271b7012"
    },
    "author_id": "/root/author_97110",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One coin-paid player slot ending normally is the reference. Separate balls, earned replays, free or service plays, additional players and credits in stock do not establish that output.",
        "evidence": [
          {
            "pcr_pointer": "§§3,8–9 validate_paid_outcome_gates",
            "source_ref": "materials:c5e0b273a93dbdf9269f20df05a7b983989376c9b8832d69c2089129602829fe/normal-and-abnormal-end-state",
            "locator": "pdf_page 19, section Section 2, Chapter 1, printed p.5, Game Endings and Entering Initials/Name",
            "observation": "The model's operating manual distinguishes normal end of play from terminated or aborted operation. The method requires evidence tying that state to a particular paid slot."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Coins, posted credits, actual use and normal finishes are separately reconciled. Replacement parts and consumed care products are balanced with remaining stock or actual transfer to disposal.",
        "evidence": [
          {
            "pcr_pointer": "§§6–8 balance_coins_and_credit_classes and allocate_equipment_and_verify_repair",
            "source_ref": "materials:d524df4651870e2ae9bc6edbecbf7cdf7fdb3f7dffd5f3e70bc69056ea4c1e60/free-credit-use-and-derived-total",
            "locator": "pdf_page 48, section Printed p.34, Standard Audits definitions 01–02, 06 and 13–15",
            "observation": "The manual defines total plays as a sum involving paid and used free credits. It separately describes when free credits enter the audit. That counter cannot establish completed paid games."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Shared premises and cabinet plug load are mutually exclusive. Multiplayer elapsed cabinet time is counted once; whole-life and repair components are assigned using actual duty and supplier coverage.",
        "evidence": [
          {
            "pcr_pointer": "§§6–8 sum_state_load_and_apportion",
            "source_ref": "materials:d524df4651870e2ae9bc6edbecbf7cdf7fdb3f7dffd5f3e70bc69056ea4c1e60/service-fault-and-timing-audits",
            "locator": "pdf_page 49, section Printed p.35, selected service, malfunction, flipper and time labels",
            "observation": "The machine has service-credit, fault and timing fields suitable for distinguishing operating states. The PCR requires actual measured power and attributed durations."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "The bounded operation is an individually coin-paid physical pinball machine in a free-entry venue without prize redemption. Admission-bundled rides, rented floor space and gambling machines are outside.",
        "evidence": [
          {
            "pcr_pointer": "§§1,2,5",
            "source_ref": "materials:377748ee43eaae0dd2b1e4e877168af277e05d0bbe987f3dbd36d158ea49c044/cpc-96930-complete",
            "locator": "pdf_page 530, printed_page 530, section CPC 3.0 subclass 96930 full inclusions and exclusions",
            "observation": "The complete CPC note includes coin-operated pinball and explicitly distinguishes bundled arcade or theme-park admission and gambling."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "The venue lists the 2003 Stern game; the matching original machine manual informs counter meaning, not the machine's actual current settings, play count or power intensity.",
        "evidence": [
          {
            "pcr_pointer": "§§1,8,11",
            "source_ref": "materials:f7b7b346ae40e3498dc731f369a678271b8452ad948363324939acfd4968ef75/installed-lotr-commercial-machine",
            "locator": "section Alphabetical list, exact entry Lord of the Rings 2003 Stern, Row 3b2, retained visible lines 205–209",
            "observation": "The PHoF listing identifies the Stern solid-state Lord of the Rings cabinet and its row. That is model-specific provenance only."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "Cabinet and boards, replacement steel balls and rubber, care products and their waste are kept distinct and require observed occurrence and compatibility.",
        "evidence": [
          {
            "pcr_pointer": "§§6–9 validate_asset_and_materials; manifest",
            "source_ref": "materials:03017e5255d3bc311906ba5c66d6738acb256d878e885fe7d19518d58bb0187e/actual-maintenance-item-classes",
            "locator": "pdf_page 1, section Service Bulletin 119, Preventative and Predictive Maintenance",
            "observation": "The manufacturer's service bulletin identifies physical playfield maintenance and wear items. It gives no site-specific replacement inventory or verified dataset identity."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both versions preserve individual paid slot, normal end, nonredeemable replay, abnormal end and jointly observed payment/end status. Machine counts and physical meters stay separate.",
        "evidence": [
          {
            "pcr_pointer": "EN/ZH §§1,3,6–9",
            "source_ref": "materials:c5e0b273a93dbdf9269f20df05a7b983989376c9b8832d69c2089129602829fe/coins-credits-and-player-start",
            "locator": "pdf_page 19, section Section 2, Chapter 1, printed p.5, Starting a Normal Game",
            "observation": "The model manual distinguishes insertion of coins, posting credit and deducting it at a player's start. Both renderings add an independently checked normal completion."
          }
        ]
      }
    ]
  }
}
```
