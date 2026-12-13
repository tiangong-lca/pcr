---
title: "Accept batch cpc96-99-resumed-20261210 cpc-97910 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-97910

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using escort services, tourist guides, guard services, home-care services. No material title matched these terms. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Contracted nonsexual adult social-event accompaniment for a booked period, supplied as companionship only. Model one fulfilled companion-hour with attributable travel and booking resources; exclude security, clinical care, travel guiding and matchmaking.

Accept narrower from CPC 3.0 97910 to pcr.community-social-and-personal-services.other-services.escort-services (library/pcrs/community-social-and-personal-services/other-services/escort-services).

Author commit (author_commit): 168fdc6b6f8bae63c4da3bf8596ab565acfde1c5; author: /root/author_98000; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/other-services/escort-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "08b76cba0ad538f67072703c9d455da6845855ab2a7aa59ab2a3407bc0c8daaf",
      "pcr.en-US.md": "4bc9703404cbcd4df40c22760dd74c19862739ca32c116d0617f578fad1e632a",
      "pcr.zh-CN.md": "fabbd8f2ca069f1f1eb228a100b664fb554311b2f3159ff22ca3cbb16f86806b",
      "structured.yaml": "e14e926b6cc06be14986c54542481b43cb24890167041fa4a0c1d436714fceda"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "168fdc6b6f8bae63c4da3bf8596ab565acfde1c5"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/other-services/escort-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "08b76cba0ad538f67072703c9d455da6845855ab2a7aa59ab2a3407bc0c8daaf",
      "pcr.en-US.md": "4bc9703404cbcd4df40c22760dd74c19862739ca32c116d0617f578fad1e632a",
      "pcr.zh-CN.md": "fabbd8f2ca069f1f1eb228a100b664fb554311b2f3159ff22ca3cbb16f86806b",
      "structured.yaml": "e14e926b6cc06be14986c54542481b43cb24890167041fa4a0c1d436714fceda"
    },
    "author_id": "/root/author_98000",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "The reference is an hour of actually delivered and accepted in-person accompaniment, allowing evidenced fractions. Multiple bookings, quotes or scheduled hours alone cannot be counted.",
        "evidence": [
          {
            "pcr_pointer": "§§3,4,8 time measurement; Tiangong reference support",
            "source_ref": "materials:bf639f850070d4a813f361cb33b3924b9e4e0b4d8608725ccdf3f91ec7e939cb/agreed-duration-is-not-attendance",
            "locator": "paragraph Mutual Agreement and documentation",
            "observation": "The platform allows hourly or longer arrangements by agreement. It cannot establish delivered time from an advertised or requested duration."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Open engagements and cancellations keep separately identifiable transport, device and garment burdens. Concurrent presence is not counted twice and the boundary includes attributable return and closeout.",
        "evidence": [
          {
            "pcr_pointer": "§§5,6,8",
            "source_ref": "materials:a17cffc9f2c52c6cde2d609bd23eef38114a8305711af9200ccc0fb56e491615/separate-travel-and-other-expenses",
            "locator": "paragraph Meals, tickets and travel are separate where agreed",
            "observation": "The provider’s platform separates the agreed time from actual travel and other expenses. These require their own physical records rather than conversion from a paid fee."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "A direct provider and the platform have separate actual responsibilities and energy layers. Travel, shared devices, laundry and eventual retirement use physical usage, not fee percentages.",
        "evidence": [
          {
            "pcr_pointer": "§§7–9 verify_disjoint_platform_and_devices",
            "source_ref": "materials:922fb55147f69dc9cb082a973cbcf04d45f0a3ef29f71f8f8a0bc5d8a11a57dc/intermediary-not-companion",
            "locator": "paragraph §10 Role and liability",
            "observation": "The platform terms distinguish intermediary and service provider. The fee split is not an energy or asset allocation factor."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "Companionship is limited to paid adult platonic in-person accompaniment at a social event. The classification follows the UN description, irrespective of a marketplace's commercial naming.",
        "evidence": [
          {
            "pcr_pointer": "§§1,2,5",
            "source_ref": "materials:7380b73a36e9189aa5aa80b12d20b5450b7d820753e5c3dde5582884fed88aa8/cpc-97910",
            "locator": "pdf_page 533, section CPC 3.0 97910 Escort services, pp. 533–533",
            "observation": "UN CPC 97910 explicitly lists accompaniment to a social event or entertainment. The PCR excludes other activities encompassed by the wider class."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "Public listings document a real wedding offer but cannot prove individual attendance, travel, pay or environmental quantities. Waived companion pay is outside the paid route.",
        "evidence": [
          {
            "pcr_pointer": "§§1,3,11",
            "source_ref": "materials:80367959d2a6ab113114d33577aa6b2733b742350e7fba9c77dba6948193b831/hourly-fee-vs-waiver",
            "locator": "paragraph Hourly rates and waived rate options",
            "observation": "The primary platform explains that negotiated hourly fees can be waived. A published price or a supplied ticket therefore cannot prove the qualifying paid commitment."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "The method binds the hour to the Duration property and time-unit group; the actual companion product and other operational flows stay explicitly unbound when verification is unavailable.",
        "evidence": [
          {
            "pcr_pointer": "§§3,6,8; manifest review_metadata",
            "source_ref": "materials:be6857f83c2467ba06e8d33031cfe250d1cb5982231ad69626cc192260d84b38/actual-social-function-and-window",
            "locator": "paragraph A booked companion at a specific wedding or comparable event",
            "observation": "The commercial provider describes agreement on duration and the accompaniment role. The exact retained Tiangong XML separately verifies the Duration and h unit support, without asserting a companion-product identifier."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both languages keep the provider's self-description and classification scope transparent and cumulative minutes distinct from planned hours, remittances or a booking fee.",
        "evidence": [
          {
            "pcr_pointer": "EN/ZH §§1,3,6–9",
            "source_ref": "materials:a17cffc9f2c52c6cde2d609bd23eef38114a8305711af9200ccc0fb56e491615/platform-no-direct-completion-record",
            "locator": "paragraph Reviews and direct arrangements",
            "observation": "Pay2Party explicitly says a direct arrangement does not create a completed booking record on its platform. Both versions require corroborated attendance and agreed service time."
          }
        ]
      }
    ]
  }
}
```
