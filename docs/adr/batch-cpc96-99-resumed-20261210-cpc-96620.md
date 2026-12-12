---
title: "Accept batch cpc96-99-resumed-20261210 cpc-96620 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-96620

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using support services related to sports, timekeeping, sports event promotion, athletes. No material title matched these terms. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Contracted electronic timekeeping service for a road race. Use an accepted, reconciled event results deliverable and track deployment, reader power, bib/tag usage and returns; distinguish judging or promotion, participation or equipment rental.

Accept narrower from CPC 3.0 96620 to pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.support-services-related-to-sports-and-recreation (library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/support-services-related-to-sports-and-recreation).

Author commit (author_commit): f362bf36d16a431ff18191a0da093199b0f3093c; author: /root/author_96111; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/support-services-related-to-sports-and-recreation",
    "workspace": "current",
    "files": {
      "manifest.yaml": "9a15ebcc73e3672f3cf5bfa597e55c7603e6199c0bc7b5032a1c5045aa067fa0",
      "pcr.en-US.md": "843b6032fbb3e60aeea5c1789fb68e756e2cdfadd487c39101c0fac5840b2f4c",
      "pcr.zh-CN.md": "6e425b474e39de47e6fd3c205c5220c059fb6335a84da0a48b3f1c10c41c8da1",
      "structured.yaml": "2a7d271c0e51796a1fe268cb923955d886f9ebac6a78cc5b302797473de21a73"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "f362bf36d16a431ff18191a0da093199b0f3093c"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/support-services-related-to-sports-and-recreation",
    "workspace": "current",
    "files": {
      "manifest.yaml": "9a15ebcc73e3672f3cf5bfa597e55c7603e6199c0bc7b5032a1c5045aa067fa0",
      "pcr.en-US.md": "843b6032fbb3e60aeea5c1789fb68e756e2cdfadd487c39101c0fac5840b2f4c",
      "pcr.zh-CN.md": "6e425b474e39de47e6fd3c205c5220c059fb6335a84da0a48b3f1c10c41c8da1",
      "structured.yaml": "2a7d271c0e51796a1fe268cb923955d886f9ebac6a78cc5b302797473de21a73"
    },
    "author_id": "/root/author_96111",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One contracted reconciled results package is counted on the first qualified handoff with evidenced acceptance. Multiple runners, distances and later corrections remain within the same scope.",
        "evidence": [
          {
            "pcr_pointer": "§§3,8 c_close, 9 v_count",
            "source_ref": "materials:e088803e944d08955b95232dee0af40a2178bb86f62b0e08703c505d2a059326/real-event-and-distance-headings",
            "locator": "section 2025 MLK Dream Run, event summary and distance headings",
            "observation": "Huber publishes one identifiable event with several distance classifications. The public result confirms an actual reporting format, not purchaser acceptance."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Bibs and inlays balance opening and closing stock, issued and wasted items; assembled stock cannot also be supplied as separate pieces. Recharge and stored energy are physically reconciled.",
        "evidence": [
          {
            "pcr_pointer": "§§4,6,8 c_inventory, c_energy",
            "source_ref": "materials:e707df9f215eaab1f1effeb33870153d536a01f2f962f34075b8da7c790040a3/passive-chip-service-and-delivery",
            "locator": "section Services we provide, Race timing, Timing chips, Bib pickup and Results production",
            "observation": "The timing company uses passive UHF tags on bibs and distinguishes the equipment it operates. The scheme does not assume the purchase form or a mass per tag."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Portal workload, site reader duty, shared travel and lifetime hardware shares use causally matching physical activity. Equipment rental and the measured underlying supplies cannot be summed twice.",
        "evidence": [
          {
            "pcr_pointer": "§§6–8 c_inventory and c_normalize",
            "source_ref": "materials:cd6f62541baef694f6e16d7d64be34af253316c91d463e64474468e43fdb0220/reader-power-clock-and-network",
            "locator": "section Hardware, PRO2",
            "observation": "The supplier documents a powered technical timing system with network functionality; measurement is required for operational and hosting loads and their respective scopes."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "The service is the independent timekeeper's contracted operation and delivery. Event promotion, rental of hardware alone and unrelated support services are excluded.",
        "evidence": [
          {
            "pcr_pointer": "§§1,2,5",
            "source_ref": "materials:7380b73a36e9189aa5aa80b12d20b5450b7d820753e5c3dde5582884fed88aa8/cpc-96620",
            "locator": "pdf_page 529, section CPC 3.0 96620 Support services related to sports and recreation, pp. 529–529",
            "observation": "The UN explicitly names timekeepers under support services related to sports and recreation."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "Published chip and gun headings are distinct. Missing or erroneous reads and corrections need reconciliation; example finishers, sites and results do not set loads or prove acceptance.",
        "evidence": [
          {
            "pcr_pointer": "§§1,8 c_time, 11",
            "source_ref": "materials:62d301f582763fcba2c9be90565eae05dd12c31b809df2d3007a2e9ab703648e/reconcile-bib-and-time-records",
            "locator": "section Missing results, Wearing bibs, and Chip versus Gun time",
            "observation": "The professional timer describes missing or mismatched results and a correction channel. The method requires the commissioned coverage and accepted treatment of exceptions."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "Disposable tags, mats, antennas and reused readers have their own accounting and evidence. No assumed installation or verified specific flow identity is attached to the sample event.",
        "evidence": [
          {
            "pcr_pointer": "§§6,8 and manifest review_metadata",
            "source_ref": "materials:cd6f62541baef694f6e16d7d64be34af253316c91d463e64474468e43fdb0220/mats-antennas-and-tags",
            "locator": "section Hardware, FlashPoint, Timing Mats, Timing Tags",
            "observation": "ChronoTrack identifies distinct mats, side antennas and alternative tag formats. This identifies plausible components without assuming Huber purchased that hardware."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both languages keep gun and chip time, raw tag reads, published result fields, accepted handoff and corrected releases distinct and preserve inventory rows and protocols.",
        "evidence": [
          {
            "pcr_pointer": "EN/ZH §§3,4,6–9",
            "source_ref": "materials:e088803e944d08955b95232dee0af40a2178bb86f62b0e08703c505d2a059326/separate-time-field-headings",
            "locator": "section 2025 MLK Dream Run, 5K Top Results header only",
            "observation": "The actual event summary labels both Chip Time and Gun Time; the bilingual measurement and calculation clauses do not use those quantities as output counts."
          }
        ]
      }
    ]
  }
}
```
