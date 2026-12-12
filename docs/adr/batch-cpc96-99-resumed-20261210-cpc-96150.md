---
title: "Accept batch cpc96-99-resumed-20261210 cpc-96150 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-96150

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using projection services, cinematographic projectors, motion picture distribution, cinema. Adjacent material titles include Physical installation of a professional digital cinema projector / Cinematographic projectors / Parts and accessories for the goods of subclass 48322; parts and accessories of cinematographic projectors; parts and accessories of photographic flashlight apparatus; parts and accessories of image projectors (except cinematographic) and photographic (except cinematographic) enlargers and reducers; parts and accessories n.e.c. of apparatus and equipment for photographic laboratories; parts and accessories of negatoscopes and projection screens. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Digital projection of one completed scheduled movie screening in an indoor cinema auditorium. Separate projection, sound, lighting and HVAC from concessions, distributor services and film production, and record occupancy and screening duration.

Accept narrower from CPC 3.0 96150 to pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.motion-picture-projection-services (library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/motion-picture-projection-services).

Author commit (author_commit): 55f30dd12527390e7c43b0cf66422b3121483448; author: /root/author_98000; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/motion-picture-projection-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "6d632d064baa1333696f6c44ba07a77283ad8f3c9bb252eefbcee68b56309289",
      "pcr.en-US.md": "333cda7304a7915489c524d2475a3b5e2ab9e6b27449f4c3dc96a24089d42f6d",
      "pcr.zh-CN.md": "aa27f98d875b7b6400f09170385e393c82b0c637e6eaa5d1db3e88e354788684",
      "structured.yaml": "bf0ede9b8c6779c00d51421a9fc90f425d1a5235c19160344ba6e6023436a699"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "55f30dd12527390e7c43b0cf66422b3121483448"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/motion-picture-projection-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "6d632d064baa1333696f6c44ba07a77283ad8f3c9bb252eefbcee68b56309289",
      "pcr.en-US.md": "333cda7304a7915489c524d2475a3b5e2ab9e6b27449f4c3dc96a24089d42f6d",
      "pcr.zh-CN.md": "aa27f98d875b7b6400f09170385e393c82b0c637e6eaa5d1db3e88e354788684",
      "structured.yaml": "bf0ede9b8c6779c00d51421a9fc90f425d1a5235c19160344ba6e6023436a699"
    },
    "author_id": "/root/author_98000",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "The output is one completed audience-facing 2D feature screening at a specified room and showtime. Actual admissions and seating capacity are separate qualifiers. An empty test, ticket sale or re-launch of the same showing cannot create another service.",
        "evidence": [
          {
            "pcr_pointer": "§§1–4 count_completed_shows and verify_actual_exhibition",
            "source_ref": "materials:10591a59d7b6793eaf38c3baa2811a65d91277329e87c659b02c81b3c8fb8db5/digital-title-listing",
            "locator": "paragraph 4K premiere and restoration format synopsis",
            "observation": "The cinema identifies the title, restoration and presentation format. Its public programme is evidence of an offering; the PCR calls for independent playback, attendance and completed close-out records."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Media receipt, failed ingest or tests, interrupted exhibition and reset are logged against the same show or comparable cohort. Water and wastewater, detergent and sweepings require actual records. A lamp retirement is counted only when really transferred for treatment.",
        "evidence": [
          {
            "pcr_pointer": "§§5–8 turn_auditorium, verify_support_and_waste and count_completed_shows",
            "source_ref": "materials:54660c0ce61ed8efd0828a29f2cfaf646ce0750dc232fc0456299fa4d527800e/dcp-receipt-and-screen-test",
            "locator": "paragraph Private Hire FAQ: supplied format, media return, rehearsal and screen test",
            "observation": "The venue describes advance DCP intake, optional test and carrier return; such activity may occur outside the feature runtime. It is not proof that any scheduled screening was completed."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Projector AC electricity, separate auditorium ventilation, booth or projector cooling and recovered heat require measured, nonoverlapping boundaries. Zone-hour allocations require physical support and include other beneficiaries. Heat generation is not a second electricity input.",
        "evidence": [
          {
            "pcr_pointer": "§§6–9 allocate_venue and verify_operating_energy",
            "source_ref": "materials:739f796fad2e4960f0268b085f6fa7cd3522f7c93e03c8dc11b8f2120e05f348/power-and-generated-heat",
            "locator": "paragraph Step 1 (Energy and Heat), pdf_page 5",
            "observation": "Barco explains how projector input is transformed into heat and light. I checked that design heat and electrical ratings do not replace meter data or justify adding the same thermal load as electricity."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "The original 96150 projection class includes different venues and projection media. This PCR narrows it to an indoor scheduled 2D DCP presentation and excludes film manufacture, distributor stages, concession service and other venue products.",
        "evidence": [
          {
            "pcr_pointer": "manifest.yaml classification_refs; §§1–2 and verify_actual_exhibition",
            "source_ref": "materials:90140d1248998f453f54e06a13b6c8530823a60a9869aa95c692f4145bf637db/indoor-digital-exhibition",
            "locator": "paragraph Subclass 96150 heading and definition across PDF pp. 524–525, pdf_page 524",
            "observation": "The official definition continues from page 524 to 525 and expressly covers digital cinema projection, including venues outside the chosen scope. It does not require the chosen 2D presentation or attendance threshold universally."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "The title listing, cinema delivery terms, ICO technical guide and Barco examples are used for actual format, operational stage and equipment design respectively. Run time or public listings do not establish audience, duty cycle, lamp model or application-specific energy.",
        "evidence": [
          {
            "pcr_pointer": "§§1, 8–11 and verify_comparison",
            "source_ref": "materials:54660c0ce61ed8efd0828a29f2cfaf646ce0750dc232fc0456299fa4d527800e/dcp-receipt-and-screen-test",
            "locator": "paragraph Private Hire FAQ: supplied format, media return, rehearsal and screen test",
            "observation": "The venue describes electronic or hard-disk input and test conditions; the independent technical guide distinguishes secure ingest and, where needed, a separate KDM. The PCR demands the actual path and run evidence."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "Separate controls for media ingest, projection, the audio chain, lighting and HVAC coexist with route-dependent xenon replacement and equipment lifetime shares. Projection, network and treatment UUID gaps remain declared until verified.",
        "evidence": [
          {
            "pcr_pointer": "§6 projection_power, audio_power, replacement_xenon_lamp and hvac_power; manifest.yaml review_metadata",
            "source_ref": "materials:739f796fad2e4960f0268b085f6fa7cd3522f7c93e03c8dc11b8f2120e05f348/integrated-or-separate-cooling",
            "locator": "paragraph Figure 7 and adjacent paragraphs, pdf_page 10",
            "observation": "The manufacturer illustrates both integral and external cooling options. The rule checks configuration before linking external cooling or any separately attributed energy or replacement component."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both renditions retain eleven qualifiers and align for actual attendance, feature completeness, reset, shared room and energy pools, package custody, temporary retries, lamp disposal and separate secondary per-attendee metrics. All 20 collection rows and 14 table widths align.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md and pcr.zh-CN.md §§3–9, verify_media_and_rerun and verify_operating_energy",
            "source_ref": "materials:e8d54035259aee392de533864dfe2869b7d0313796ba6b8f63e8b0b97fbb9b66/sound-chain",
            "locator": "paragraph Sound",
            "observation": "ICO describes decoding and the processor-to-speaker playback stage. Both renditions separately measure projection and sound where feasible, subject to parent-meter reconciliation and specified presentation quality."
          }
        ]
      }
    ]
  }
}
```
