---
title: "Accept batch cpc96-99-resumed-20261210 cpc-96220 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-96220

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using performing arts event production, puppet, performing artists, theatre. Adjacent material titles include Own-account literary and artistic original creation. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Production and presentation of a contracted live puppet-theatre performance at an existing venue. Allocate technical rehearsals, set/puppet use and actual presentation loads across completed shows, separating presenter and venue records.

Accept narrower from CPC 3.0 96220 to pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.performing-arts-event-production-and-presentation-services (library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/performing-arts-event-production-and-presentation-services).

Author commit (author_commit): ede0097483dce9cb9b1e21630937357e8a3e1f55; author: /root/author_97110; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/performing-arts-event-production-and-presentation-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "f6fe76c7293f91ae0072f8ac19cbcbe51b20ef5bda23016583bb63fbd1ed81f6",
      "pcr.en-US.md": "23bee95341488bbadbb7eef5581f1eddc6d0ae261a37f22c1c7d18105dafaea6",
      "pcr.zh-CN.md": "d2a12f5bb0f4bd84ed9590b8e4fbec9a9ae752bb6b89024a5022327de745d46d",
      "structured.yaml": "a1df685dd7561d44f1e8422906acac626553f2984dcfd536dd8f2cf780bf2f20"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "ede0097483dce9cb9b1e21630937357e8a3e1f55"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/performing-arts-event-production-and-presentation-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "f6fe76c7293f91ae0072f8ac19cbcbe51b20ef5bda23016583bb63fbd1ed81f6",
      "pcr.en-US.md": "23bee95341488bbadbb7eef5581f1eddc6d0ae261a37f22c1c7d18105dafaea6",
      "pcr.zh-CN.md": "d2a12f5bb0f4bd84ed9590b8e4fbec9a9ae752bb6b89024a5022327de745d46d",
      "structured.yaml": "a1df685dd7561d44f1e8422906acac626553f2984dcfd536dd8f2cf780bf2f20"
    },
    "author_id": "/root/author_97110",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One accepted performance of an existing live touring puppet work is joined to its performance ID, host, actual start/end and audience. Rehearsal, ticket, lesson and additional crew calls are not additional performances.",
        "evidence": [
          {
            "pcr_pointer": "§§1–4 completed_performance; verified_live_delivery",
            "source_ref": "materials:0eaeb82044e2745b2d3db49ccd4dab7d2d98f489227b393358b40edaa73b64f8/presenter-event-and-fee",
            "locator": "section Réseau Ontario FICT post-performance record, retained visible lines 28–96",
            "observation": "The post-performance register identifies MIFO, the company, show, venue and actual audience. Its fee includes at least one travel/subsistence component; it provides no unit inventory or price-to-emissions conversion."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "A tour's loaded, partially occupied, cancelled and return legs are reconciled across the tour once. Distinct crew travel and purchased freight have different physical units; durables remain in inventory through reuse and disposal, while failed activity stays in the closed cohort.",
        "evidence": [
          {
            "pcr_pointer": "§§5–8 tour_resource_boundary, attempts_and_assets",
            "source_ref": "materials:3fff90a33e6e9221c57867e2f1cbf2418ab4a76a86f9f32fcde4829373511093/touring-freight-and-crew",
            "locator": "pdf_page 18, section Theatre Green Book Sustainable Productions, chapter 11 Touring, p.18",
            "observation": "The touring guidance treats movement of equipment and people separately. The PCR checks mode, eligible route and load/unit basis for actual trips, including any return and shared stop."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Technical assets and utilities contributed by the company and host enter a responsibility matrix. Direct stage electricity, host-provided gear, purchased stage service, shared facility and full-life scenery burdens are counted once per physical boundary.",
        "evidence": [
          {
            "pcr_pointer": "§§5–8 physical_stage_and_host; §9 validate_ledger_and_comparison",
            "source_ref": "materials:f7a61bbb56bc4811f8971cec2b0452d936c61d4f599b0e0df2a12ad1ee7576c3/setup-and-host-staff-2",
            "locator": "pdf_page 2, section 176 Steps Technical Rider p.2, §§1–4",
            "observation": "The rider defines host crew and advance setup conditions alongside the tour's own work. Nominal call time and staff counts do not establish measured kWh or duplicate the host contribution bundled into another service."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "The sole CPC reference covers production and presentation of a staged puppet show at an existing indoor host venue. Promotion, facility operation, standalone artist, workshop and recording are excluded from this service.",
        "evidence": [
          {
            "pcr_pointer": "manifest.yaml classification_refs; §§1–2; validate_show_and_scope",
            "source_ref": "materials:7759456757517c79462055c48f55c1660ee5dafc4d7d3e787b9eae68934dc4ed/cpc-96220",
            "locator": "pdf_page 525, section CPC 3.0 96220 Performing arts event production and presentation services, pp. 525–525",
            "observation": "UNSD expressly includes puppet shows under live production and presentation. The adjacent 96210 covers promotion and organization, which cannot satisfy this production's delivery gate."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "The FICT report substantiates a real French-language performance and separately recorded workshop. The English technical rider supports process and actor boundaries for the same work, without proving its precise lighting layout, venue loads or call lengths in the reported show.",
        "evidence": [
          {
            "pcr_pointer": "§1 and §11 mifo-performance, tdo-rider; §8 operating_coverage",
            "source_ref": "materials:0eaeb82044e2745b2d3db49ccd4dab7d2d98f489227b393358b40edaa73b64f8/separate-workshop",
            "locator": "section Réseau Ontario FICT report, audience-development activity fields, retained visible lines 97–136",
            "observation": "The report lists the audience-development activity after the performance/expenses fields. The author kept those outputs separate and explicitly limited transfer from the comparable rider."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "Staging, pre-hang, cue operation, performance and strike use the actual configuration, with freight, accommodation, electricity, service and reusable or discarded materials separately identifiable. Fourteen atomic exchange identities and the reference product remain unresolved after the unavailable catalog lookup.",
        "evidence": [
          {
            "pcr_pointer": "§6 inventory; §8 operating_coverage; manifest.yaml review_metadata",
            "source_ref": "materials:f7a61bbb56bc4811f8971cec2b0452d936c61d4f599b0e0df2a12ad1ee7576c3/sound-and-tour-logistics-4",
            "locator": "pdf_page 4, section 176 Steps Technical Rider p.4, §§7–11",
            "observation": "The rider identifies company-supplied booth components and host-side amplification. It does not verify an interchangeable Tiangong product or a universal equipment complement. The PCR directs site verification."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both renditions retain the same boundaries for live delivery, presenter acceptance, setup and strike, crew versus kit transport, cancellation, bundled inputs, asset lifetime and material reuse. Fourteen well-formed tables align between EN and ZH.",
        "evidence": [
          {
            "pcr_pointer": "EN/ZH §§3–9 physical_stage_and_host, attempts_and_assets, validate_ledger_and_comparison",
            "source_ref": "materials:3fff90a33e6e9221c57867e2f1cbf2418ab4a76a86f9f32fcde4829373511093/scenery-afterlife-12",
            "locator": "pdf_page 12, section Theatre Green Book Sustainable Productions, chapter 6 continuation, p.12",
            "observation": "The guidance treats scenery's subsequent use and disposition as real physical decisions. Neither language treats reuse as a second purchase or turns an unmeasured afterlife into a default environmental credit."
          }
        ]
      }
    ]
  }
}
```
