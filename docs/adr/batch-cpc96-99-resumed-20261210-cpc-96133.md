---
title: "Accept batch cpc96-99-resumed-20261210 cpc-96133 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-96133

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using colour grading, colour correction, audiovisual editing, duplication of masters. Adjacent material titles include Contract picture editing of supplied documentary footage / Commissioned VHS transfer to a digital preservation master. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Commissioned digital colour grading of one pre-conformed live-action sequence delivered and accepted without changing the cut. Distinguish reference display and render energy from client transfer, review and physical storage.

Accept narrower from CPC 3.0 96133 to pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.colour-correction-and-digital-restoration-services (library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/colour-correction-and-digital-restoration-services).

Author commit (author_commit): 72606604053a44618ae9c2c6fc6defd652242c2c; author: /root/author_96111; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/colour-correction-and-digital-restoration-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "b5898d88d9aeb13910136e6b54ce021c7fff843a8c9d44e89be21190e6332fdf",
      "pcr.en-US.md": "0a2d77a49bf2a900617e372bdf50fae318c0d525a4366bc3337d908aa9fb2a35",
      "pcr.zh-CN.md": "08b827923b0adc3b2fe5f762e6ce5f7b0102b615567e3d85ef6d7528a9796b91",
      "structured.yaml": "8d814e9b5e90feea105a41360010ac36acc621182f821b358c714e94303a22ea"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "72606604053a44618ae9c2c6fc6defd652242c2c"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/colour-correction-and-digital-restoration-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "b5898d88d9aeb13910136e6b54ce021c7fff843a8c9d44e89be21190e6332fdf",
      "pcr.en-US.md": "0a2d77a49bf2a900617e372bdf50fae318c0d525a4366bc3337d908aa9fb2a35",
      "pcr.zh-CN.md": "08b827923b0adc3b2fe5f762e6ce5f7b0102b615567e3d85ef6d7528a9796b91",
      "structured.yaml": "8d814e9b5e90feea105a41360010ac36acc621182f821b358c714e94303a22ea"
    },
    "author_id": "/root/author_96111",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "The output is one contracted grade of one pre-conformed sequence at one named target. Frames, duration, file sizes and alternate review copies describe the job without increasing its unit count. The denominator needs both receipt of the final file and approval of the same version.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §§2–4 and c_closed; pcr.zh-CN.md §§2–4",
            "source_ref": "materials:b1f415f5ad2de447317e769266e2f1daf63313f88c9baa65c8c401f4b4218914/pre-conformed-commission",
            "locator": "section Colour Grade Brief; Process through Delivery",
            "observation": "The studio describes one previously conformed sequence arriving for a specific grading brief. This substantiates the commissioned activity. Final receipt, raster, cadence, look, target and sign-off are job-specific requirements."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Input picture and grade are information objects. The study reconciles opening and closing WIP, rejected jobs and repeated exports against unique completed services. Material retirement is measured in kg and actual transfers and copies are reconciled independently of accepted item count.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md a_completed_pool, c_closed, c_digital, v_full_gate; pcr.zh-CN.md 对应条目",
            "source_ref": "materials:b1f415f5ad2de447317e769266e2f1daf63313f88c9baa65c8c401f4b4218914/remote-review-upload",
            "locator": "section Client Interaction, Invoicing and Payment, Feedback and Finalisation, Results",
            "observation": "The client's feedback and the supplier's upload are distinct events. The source supplies no download receipt or mass yield. The rule therefore requires actual receipt, carries unresolved jobs forward and keeps review traffic inside the numerator."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Reconciled power intervals exclude overlapping child meters. Equipment shares reconcile across all beneficiary jobs over physical life. In the final bilingual a_coverage, the two valid inventory paths are a verified bundle supplemented for gaps or a complete reconstruction of mutually exclusive physical components.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md a_pool, a_life, a_coverage, c_assets, c_energy; pcr.zh-CN.md a_coverage",
            "source_ref": "materials:9c0539386acaf50a231da3169019c1d030d7caa7db1956a08c69b3dabd31f205/physical-causality",
            "locator": "pdf_page 87, section Annex I §4.5 Handling multi-functional processes",
            "observation": "The PEF discussion supports subdivision followed by physical attribution for shared activity. It supplies no grading workstation coefficient. I checked the corrected EN and ZH line against the parent and verified that an entirely disaggregated inventory retains the full service."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "Accept only the electronic colour-adjustment branch for supplied fixed-cut live-action footage. Tracked masks may constrain colour changes. Changing picture content, replacing backgrounds, editing the cut and scratch removal fall outside. The corrected manifest retains the single original CPC 3.0 narrower reference and removes the provisional decision; formal acceptance is recorded by the controller in the mapping and ADR.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §§1–2, b_setup, v_scope; manifest.yaml classification_refs",
            "source_ref": "materials:941de62d617bf0f27c2abbe49bd06eea11338e9ffdba67355a5f418fe511ed42/adjacent-pcr-scope",
            "locator": "pdf_page 523, printed_page 523, section CPC 3.0 explanatory notes 96131–96133",
            "observation": "UNSD p.523 separately describes electronic colour modification and scratch restoration under 96133 and distinguishes editing, master transfer and VFX. The original directory and code support the narrower case without absorbing its neighbors. I compared the manifest deletion with the unchanged bilingual scope and verified continued scientific-review independence."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "The case supports commissioning, remote review and upload. The technical guide supports shot matching and output transforms while the display requirements distinguish critical reference viewing. No training time, case file size, fixed wattage or grade-specific numeric range is presented as an industry input.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §§4, 8 and 11; source IDs peachykeen-jbl, blackmagic-colour, ebu-reference-monitor, nist-si-energy",
            "source_ref": "materials:baf715900ebcaa616ac1c5f700d99a2578a3b8005e153026fc38c53c9f8c2fa1/shot-balance-scopes",
            "locator": "pdf_page 95, printed_page 69, section Lesson 2 Creating Color Continuity",
            "observation": "I checked the original guide's shot-matching example at printed p.69, colour management at p.171 and rendering at pp.423/444, the EBU display definitions at pp.8 and 21 and NIST's kWh-to-MJ entry. Each is used within its physical or technical scope."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "The 14 atomic entries separate the grade service, site and receiving-end electricity, compute/display/calibration equipment, hosted storage time, network volume and equipment waste. Confirmed count-property/unit-group IDs are used only for the quantity basis. All exchange identities remain unbound after the actual authentication failure and are present in the unresolved register.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §§3, 6, dq_colour; manifest.yaml review_metadata.unresolved; structured.yaml processes",
            "source_ref": "materials:cb9afdf7a2368adf98f86a9825eb982cbb5df59c43734e95a0f6778e4646635e/reference-monitor-sdr",
            "locator": "pdf_page 8, printed_page 8, section §1.1 Definition of a Grade 1 monitor",
            "observation": "The EBU defines the role of a reference monitor in critical post-production evaluation. It does not identify the actual grading monitor, electricity geography, energy consumption or a Tiangong product flow. No such identity or empirical resource amount is asserted."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "EN and ZH preserve the same fixed-cut eligibility, nine qualifiers, final receipt plus approval, monitoring, positive closed denominator, allocation alternatives, GB·h storage, GB transfers, kWh and treatment mass. Both contain 14 well-formed tables and the same row, rule, source and collection identifiers.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md and pcr.zh-CN.md §§1–11, especially m_data, c_digital, a_coverage, dq_delivery",
            "source_ref": "materials:baf715900ebcaa616ac1c5f700d99a2578a3b8005e153026fc38c53c9f8c2fa1/remote-review",
            "locator": "pdf_page 445, printed_page 419, section Lesson 10, Uploading Presentations",
            "observation": "The training guide's review workflow concerns presentation and comments, not customer receipt of the final master. Both texts preserve that distinction and refer to actual delivery verification. Independent field, table and row comparison found no missing localized projection fields."
          }
        ]
      }
    ]
  }
}
```
