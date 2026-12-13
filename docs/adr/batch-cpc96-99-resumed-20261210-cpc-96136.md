---
title: "Accept batch cpc96-99-resumed-20261210 cpc-96136 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-96136

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using captioning, subtitling, transcription, audiovisual editing. Adjacent material titles include Contract picture editing of supplied documentary footage. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Post-production of one accepted same-language closed-caption track for a prerecorded video, including transcription, timing and QC. Runtime of the program and revisions of the sidecar are distinct from a count of deliverables.

Accept narrower from CPC 3.0 96136 to pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.captioning-titling-and-subtitling-services (library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/captioning-titling-and-subtitling-services).

Author commit (author_commit): cbce6e5679c0248a6293395625bb5606ddf60ebb; author: /root/author_97110; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/captioning-titling-and-subtitling-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "8648452c6f8f3f519ba073349a3dc0f07735d6a40bb0995d69328f232d13cfe2",
      "pcr.en-US.md": "0f693bc6185aa770a8f3c344e7186f4bb5dbafc6bfd41bf31261894bc2fa81bd",
      "pcr.zh-CN.md": "58e440633eb6ecd0c234d1ebd0068f522484211a9437725e040818773cbe97d0",
      "structured.yaml": "31bf8c2be94733337f53add77b3a0ac3bfc39428f4b42078e21a45bccfd21101"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "cbce6e5679c0248a6293395625bb5606ddf60ebb"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/captioning-titling-and-subtitling-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "8648452c6f8f3f519ba073349a3dc0f07735d6a40bb0995d69328f232d13cfe2",
      "pcr.en-US.md": "0f693bc6185aa770a8f3c344e7186f4bb5dbafc6bfd41bf31261894bc2fa81bd",
      "pcr.zh-CN.md": "58e440633eb6ecd0c234d1ebd0068f522484211a9437725e040818773cbe97d0",
      "structured.yaml": "31bf8c2be94733337f53add77b3a0ac3bfc39428f4b42078e21a45bccfd21101"
    },
    "author_id": "/root/author_97110",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One human-reviewed English caption track for the locked English recording is the reference service. A valid file, selectable playback, usable delivery and approval are required. The covered program time is a union of agreed intervals. Cue overlaps, corrected versions and language/format variations cannot inflate the count.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §§1–4, released_track_count, time_origin_and_duration; pcr.zh-CN.md §§1–4",
            "source_ref": "materials:08cad303ea2a4d1b63efe45d6d5b3c563d77e5434f6150eafdd7617f7f78102c/offline-scope-and-file-33",
            "locator": "pdf_page 33, section MA 210000001559 Schedule A §1.1(a)–(c), PDF p. 33, printed p. 30",
            "observation": "The education authority's procurement separately describes prerecorded source submission and delivery of a caption file. It allows alternative formats. The narrowed model chooses WebVTT; the order must establish the actual file and range covered."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Digital source and timed cues are custody records. Failed timing corrections, revised exports, optional draft processing, repeated delivery and WIP are booked to the eligible cohort; only the positive number of completed tracks normalizes those resources. Device retirements and file volume are measured separately.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md corrected_and_failed_jobs, cp_order, validate_program_and_gate; pcr.zh-CN.md §7",
            "source_ref": "materials:08cad303ea2a4d1b63efe45d6d5b3c563d77e5434f6150eafdd7617f7f78102c/delivery-and-approval-34",
            "locator": "pdf_page 34, section MA 210000001559 Schedule A §1.1(c) continuation and §2.2, PDF p. 34, printed p. 31",
            "observation": "The contract distinguishes approval from final submission, including changes following review. Those activities can occur on different dates. The method can therefore include their energy and transfers without counting provisional approval or every file as a separate output."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "The physical accounting subdivides workstation, playback and supporting power and excludes overlapping meter totals or provider-included operations. Storage uses byte-time, transfer uses actual bytes, optional machine drafting uses evidenced processing and assets use a whole-life share.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md digital_load_and_assets, device_lifetime_allocation, §§7–8",
            "source_ref": "materials:cdcf36f4f7d07160f6ce09897a27e93bc72d400e0e636c87a13f484d67189084/providers-and-data-activities",
            "locator": "pdf_page 59, section §7.3.3.9 ICT services allocation, PDF p.59",
            "observation": "ITU-T L.1410 distinguishes different provider-process boundaries and traffic-based activity from directly attributable energy. A program minute or transmitted GB cannot supply a universal electricity factor. The PCR specifies matched measured or supplier inventory evidence."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "CPC closed captioning is narrowed to same-language, manually reviewed captions for prerecorded English media. Speech, essential non-speech and speaker identification are considered. Open captions, cross-language subtitles, live feeds and music or title creation fall outside. The corrected manifest retains the single original CPC 3.0 narrower reference and removes the provisional decision; formal acceptance is recorded by the controller in the mapping and ADR.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §§1–2, caption_audio_to_text, validate_assigned_caption_route; manifest.yaml classification_refs",
            "source_ref": "materials:cc06076280e3bdec7dc989244274ba133e6b13b1c77ae7348012f240ae2691b1/caption-and-neighbours-523",
            "locator": "pdf_page 523, section PDF and printed p. 523, CPC 96131–96136",
            "observation": "UNSD p.523 distinguishes closed captions that a viewer can select from text always visible. DCMP further details meaningful audio and speaker identification. The pair supports the selected accessibility service and the stricter format limitation. I compared the manifest deletion with the unchanged bilingual scope and verified continued scientific-review independence."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "The IRS provider case evidences the external captioning of recorded training. The Michigan offline contract and UW procurement establish the WebVTT/English offering independently. The W3C document is identified by its dated Candidate Recommendation Draft status, and no timing or price is reused as a resource intensity.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §1 and §11; pcr.zh-CN.md §11",
            "source_ref": "materials:544e1ad55ef94ef15bfb1dac278a5cb3a39e3ca90554c8a8cc36cf336604d782/awarded-recorded-training-case",
            "locator": "section IRS Case Study, Situation, Approach, Results and named client statement, retained visible lines 129–140",
            "observation": "The IRS case describes the tender/service and the results of captioning. Its file syntax is unspecified. I checked the .vtt option on Michigan contract printed p.30, delivery/review on p.31 and the separately cited W3C file structure. The PCR does not attribute that format to the IRS example."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "The record requires human editing of an actual optional speech-recognition draft, cue timing against the correct source, significant sound information, line/placement review and a switchable track tested in the target player. Syntax alone does not establish accessibility. Fifteen specific exchange IDs and the reference flow remain unresolved after actual authentication failures.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md caption_audio_to_text, valid_file_and_receipt, validate_operational_data; manifest.yaml review_metadata",
            "source_ref": "materials:0c4b3f030d0b46e20a5989e73e097dc8b7868da1f73699fc31e7b269a122ef0a/definition-and-quality",
            "locator": "section Captioning Key, Definition through Elements of Quality Captioning, retained visible lines 184–207",
            "observation": "DCMP's original describes synchronized representation of speech and meaningful non-speech, separately from the equipment and WebVTT syntax. I compared the technical file and timing definitions with the target-player rule. No source was substituted for a published flow identity or actual measured workstation electricity."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "EN and ZH preserve the same language, locked-program and track identity, optional human-corrected draft, complete receipt/approval, non-speech and player check, elapsed-time basis, chargeable failures, hardware allocation and explicit scope exclusions. Row, source and rule IDs, 11 qualifiers and all 14 table widths agree.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md and pcr.zh-CN.md §§1–11, especially time_origin_and_duration, valid_file_and_receipt and corrected_and_failed_jobs",
            "source_ref": "materials:3d51552de673d6f4817aac6c87b40fd93c6e3d3e06fa3b11346ae784e9474e58/caption-placement",
            "locator": "section Captioning Key, Text > Caption Placement, retained visible lines 253–270",
            "observation": "The DCMP text separates visual placement from text accuracy. Both versions require positioning that preserves important images and actual playback in addition to a syntax check, and preserve the same item, time, energy and storage units."
          }
        ]
      }
    ]
  }
}
```
