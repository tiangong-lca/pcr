---
title: "Accept batch cpc96-99-resumed-20261210 cpc-96137 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-96137

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using sound editing, foley, sound recording, live recording. Adjacent material titles include On-location multitrack audio recording of public concerts / Sound recording original production / Engineer-operated studio sound recording and digital handoff. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Commissioned Foley performance, recording and synchronized editing for a specified picture sequence. Bound prop use, studio and equipment time to the accepted picture-locked Foley tracks and exclude music licensing and live concert capture.

Accept narrower from CPC 3.0 96137 to pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.sound-editing-and-design-services (library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/sound-editing-and-design-services).

Author commit (author_commit): d6eaa9b09a8b43995dded933e941d3610959d820; author: /root/author_98000; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/sound-editing-and-design-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "49a38bac1d793d1a5ecd8193c2fbf2ef5961ec81d39a6bc54b200d1e7a83c08d",
      "pcr.en-US.md": "6651a48235c11f145c4f914b31bcfa449caea29f949d7f5c2de1f35fc6b3966c",
      "pcr.zh-CN.md": "0655f222794bcec541991322ea58599e303db559e3acd97f798a143e9bb47505",
      "structured.yaml": "b178d240454259c914ab3e14924da978a9b4f9c7531d2b8cadb0b244d977caf9"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "d6eaa9b09a8b43995dded933e941d3610959d820"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/sound-editing-and-design-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "49a38bac1d793d1a5ecd8193c2fbf2ef5961ec81d39a6bc54b200d1e7a83c08d",
      "pcr.en-US.md": "6651a48235c11f145c4f914b31bcfa449caea29f949d7f5c2de1f35fc6b3966c",
      "pcr.zh-CN.md": "0655f222794bcec541991322ea58599e303db559e3acd97f798a143e9bb47505",
      "structured.yaml": "b178d240454259c914ab3e14924da978a9b4f9c7531d2b8cadb0b244d977caf9"
    },
    "author_id": "/root/author_98000",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "Count one independently editable synchronized Foley package, with linked media, approved for this locked sequence and successfully handed over. Frames, cues, takes, track count, minutes and multiple transfer attempts describe the package without multiplying the unit.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §§1–4, count_closed_packages and verify_both_endpoints; pcr.zh-CN.md §§3–4",
            "source_ref": "materials:d1ac84fc17f1a8be309306b4bfa1eeaf1c118ea02ee27266842ed5fa89e6a878/paid-project-foley-delivery",
            "locator": "paragraph FAQ: Do you charge per day or per project?; What does the deliverable items look like?; Can I request a partial coverage?",
            "observation": "The studio documents project pricing, optional partial cue scope, and delivery of a session with required media. The PCR also demands per-commission cue/timebase details, client acceptance and usable handoff."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Opening prop stock and recorded deliveries reconcile to closing stock, separately routed waste, consumption and documented losses on the same mass basis. Retained shoes, cloth or floor panels have project life shares. Source picture custody, abandoned takes, recuts and carryover are tracked separately from accepted output.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md physical_prop_basis, reconcile_props, normalize_foley_exchange and §7; pcr.zh-CN.md §8",
            "source_ref": "materials:d3a97e5ba514c3c03887b2566f08cfae4f57d082fcafeba2779ead9ad22cd850/separate-passes-and-stems",
            "locator": "paragraph Steps 5–8: performance, distinct passes, alignment and delivery",
            "observation": "The studio describes alternative takes, multiple separate footstep, cloth and prop passes, and selecting and editing those takes to picture. The PCR charges the repeated work while measuring actual paper and surface replacement or waste only when they occur."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Preparation, stage, edit, local storage and common studio circuits are subdivided before allocating a measured residual across beneficiaries. Hosted GB-hours and actual transmitted GB use separate provider boundaries and coexist with physical asset-use shares only once.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md distribute_shared, lifetime_share, size_digital_services, verify_no_duplicate_loads; pcr.zh-CN.md §§7–9",
            "source_ref": "materials:65e1219e62e325e145abb4791a35b3a821d329158b2b8c3eb2fa65a92b19d6d6/itu-data-centre-network-allocation",
            "locator": "paragraph ITU-T L.1410 §7.3.3.9, PDF p.59 printed p.47, pdf_page 59",
            "observation": "The ITU allocation section distinguishes network traffic from subscriptions, transactions or data-centre usage. It supplies no universal electricity-per-GB factor. Project consumption and shared operating hours must be reconciled with measured/provider inventory scope."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "The record applies to a commissioned post-production service performed to a supplied locked live-action picture with an editable pre-mix Foley deliverable. Standalone studio recording, live recording, independent marketed sound originals, dialogue and final mixing are excluded. A single narrower CPC reference accompanies the original PCR identity.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §§1–2, boundary_recording, verify_contract_and_scale; manifest.yaml classification_refs",
            "source_ref": "materials:b23acf9fd283b5c60e1cefc28a9f6c7e6b5b34658133ac6bc864681a03398748/synchronized-sound-post",
            "locator": "paragraph Subclasses 96137 and 96139, pdf_page 524",
            "observation": "The UN text on p.524 describes synchronization of created or supplied sound with images. The neighbouring 96111–96113 notes describe distinct recording services and originals, which the Foley studio's capture step alone cannot establish as the delivered service."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "The two providers establish a commercially offered sound-to-picture workflow, partial briefs and editable track handoff. Their turnaround estimates, example recording formats and microphone models do not set environmental intensities or universal requirements.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §§1, 3, 11 and verify_comparability; pcr.zh-CN.md §§1, 11",
            "source_ref": "materials:d3a97e5ba514c3c03887b2566f08cfae4f57d082fcafeba2779ead9ad22cd850/spot-props-and-mic",
            "locator": "paragraph Steps 2–5: spotting, materials, capture, performance",
            "observation": "The practitioner describes conditional surfaces and close microphone placement and names an individual setup. The separate pricing source demonstrates a paid offering, without establishing the inventory, orders or consumption of a representative film."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "The ordered operations preserve performed source cues, timing edits, selectable passes and editable media links. The input picture is held in custody while the microphone, interface, props, studio electricity and eventual retirement have physical use records. Outstanding IDs stay unresolved under actual public catalog authentication failure.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §§5–6, verify_scene_and_media, cp_drive_waste; manifest.yaml review_metadata",
            "source_ref": "materials:ecfeb2328fce3974035e8c4769875286a037387014c33553bed6dfa29b5be560/sync-and-alternative-takes",
            "locator": "paragraph Working with phases and Working with takes",
            "observation": "The editor describes synchronizing individual phases of an actual captured take to visual events, adjusting or replacing them where needed. The two renditions require checks in the target session before handoff and the 23 manifest identity gaps cannot be mistaken for confirmed exchange UUIDs."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both languages specify the same 11 qualifiers, 23 inventory/collection rows and five processes. I compared concrete properties, timebase and picture lock, cue grouping, both completion events, local versus hosted data, failed work, lifetime shares, discarded props and the exclusion of the final mix. Each has 14 aligned tables.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §§3, 6–9, quality_technical; pcr.zh-CN.md §§3, 6–9, quality_technical",
            "source_ref": "materials:ecfeb2328fce3974035e8c4769875286a037387014c33553bed6dfa29b5be560/checks-and-editable-delivery",
            "locator": "paragraph Checking and Delivery",
            "observation": "The editorial account describes checking individual groups, timing against image and then their collective fit. Both languages preserve the same ordered checks and delivery evidence, and protect linked media and track separation through the pre-mix handoff."
          }
        ]
      }
    ]
  }
}
```
