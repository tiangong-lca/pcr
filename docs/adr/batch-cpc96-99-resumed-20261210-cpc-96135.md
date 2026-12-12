---
title: "Accept batch cpc96-99-resumed-20261210 cpc-96135 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-96135

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using animation services, stop motion, cinematographic cameras, visual effects. Adjacent material titles include Photographic (including cinematographic) cameras. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Commissioned frame-by-frame physical stop-motion animation of one agreed shot. Measure set occupation, lighting, frame capture and actual retakes against approved footage. Separate commission from an own-account original or standalone effects compositing.

Accept narrower from CPC 3.0 96135 to pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.animation-services (library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/animation-services).

Author commit (author_commit): 13b2a590e37576d0f11705256e55379b724effe5; author: /root/author_96111; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/animation-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "fbd02979aaa6a0a389c70353dfae8f8f9457612d01c52c8524416d5f9a37b255",
      "pcr.en-US.md": "7ad80b98837a972fffab179fb28fe47c2bd7def95d5de56d52f6a5e70ed453bf",
      "pcr.zh-CN.md": "cea55a9557100594b3246f899af00622b73b71a913d2b30699a1c5fccc1567ea",
      "structured.yaml": "7a5bee1f5a8b6b61981b76b335735c43c67b5d74597d5d4d8409b2e4cdd62200"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "13b2a590e37576d0f11705256e55379b724effe5"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/animation-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "fbd02979aaa6a0a389c70353dfae8f8f9457612d01c52c8524416d5f9a37b255",
      "pcr.en-US.md": "7ad80b98837a972fffab179fb28fe47c2bd7def95d5de56d52f6a5e70ed453bf",
      "pcr.zh-CN.md": "cea55a9557100594b3246f899af00622b73b71a913d2b30699a1c5fccc1567ea",
      "structured.yaml": "7a5bee1f5a8b6b61981b76b335735c43c67b5d74597d5d4d8409b2e4cdd62200"
    },
    "author_id": "/root/author_96111",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "Count one physically animated shot against its commissioned action, agreed timing, specified raster, accepted version and verified receipt. The delivered frame count and capture attempts are distinct denominators.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §§1–4, m_count, m_timing; pcr.zh-CN.md §3",
            "source_ref": "materials:9c0539386acaf50a231da3169019c1d030d7caa7db1956a08c69b3dabd31f205/service-functional-unit",
            "locator": "pdf_page 32, section Annex I §3.2.1 Functional unit and reference flow",
            "observation": "The PEF functional-unit section asks for quantified performance and duration. Here the agreed action and screen time characterize the service, while the verified shot supplies the count."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Material issued for puppets and sets is reconciled by condition to returns, parts kept for reuse, disposal and documented losses. Failed poses, replacements and abandoned takes draw resources without adding accepted shots. Physical strike follows its originating shot even after digital acceptance.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md c_stock, c_throughput, a_failed and v_close; pcr.zh-CN.md §8",
            "source_ref": "materials:f2a50769270ee17b1a46a91759d42d7a9ae9b2f9f7893cfaee87ecf818c440b0/reshoot-exposures-frames",
            "locator": "pdf_page 162, printed_page 146, section Reshooting Frames from the Timeline",
            "observation": "The capture manual distinguishes replacing all exposures of a frame from replacing a single exposure. I checked that extra exposure work can increase measured resources while leaving the accepted frame sequence and service count unchanged."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "The method subtracts only concurrent measured subloads, allocates remaining common stage resources to all physical beneficiaries, and attributes the manufacturing burden of a reusable rig or scene part over its entire evidenced life. Completed or failed jobs and provider-included equipment enter only their matching pool.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md a_shared, a_life, a_provider, c_energy and c_asset",
            "source_ref": "materials:9c0539386acaf50a231da3169019c1d030d7caa7db1956a08c69b3dabd31f205/physical-causality",
            "locator": "pdf_page 87, section Annex I §4.5 Handling multi-functional processes",
            "observation": "PEF Annex I §4.5 establishes subdivision and physical relationships. The nominated net stage area-hours and device use are conditional on the matched load with other jobs included. The PCR distinguishes a physical material return from an avoided-production credit."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "UNSD 96135 covers directed physical animation. Eligibility requires an independently identifiable shot produced by discrete photography of posed objects. Continuous puppetry, undirected time lapse, pure CGI, stand-alone post effects, complete films and distribution fall outside. The single retained manifest reference is consistent with this narrower scope.",
        "evidence": [
          {
            "pcr_pointer": "manifest.yaml classification_refs; pcr.en-US.md §§1–2, v_identity; pcr.zh-CN.md §§1–2",
            "source_ref": "materials:5689881c78f3700d1be8c7370a7737b6c18502fbc4aa198330a8aec57c64e07c/physical-animation-boundary",
            "locator": "pdf_page 523, printed_page 523, section 96134–96136, with 96135 animation and claymation",
            "observation": "UNSD p.523 includes clay/object animation alongside other animation techniques. Its adjacent heading distinguishes applying effects after principal photography. Mixed-method commissioned campaigns require a separately evidenced practical shot."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "The director and agency cases substantiate external commissioning, practical fabrication and shooting. They do not supply verified per-shot acceptance, typical reshoot frequency or measured electricity. The dated supplier and capture guidance are used for route and revision evidence only.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §1, dq_commission, v_evidence and §11; pcr.zh-CN.md §11",
            "source_ref": "materials:47391cf168e59e4d611056e6f47f86e41d25ceea9d9245b440251ede31d68b06/external-commission-practical-shoot",
            "locator": "section Opening production account and client credits",
            "observation": "Ménard describes the commissioning parties, digital model designs, subsequent physical manufacture and a London shoot. The PCR requires the actual job brief and shot acceptance before allowing an example to enter a study denominator."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "The process cards separately identify optional casting components, reusable armature, lighting, capture, life shares, assembly, transport and strike. Material grade, curing chemistry, rig model and waste destination must come from actual project records; the 21 flow rows remain unbound where the catalog identity is unresolved.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §6, cp_silicone_curing_part, cp_shot_capture_identity, v_actors; manifest.yaml review_metadata",
            "source_ref": "materials:8fdecd908eb8ec4305aee008250ed62a20cc3bc53fec72fd134c3c1a25a6267f/physical-cast-puppet-lighting",
            "locator": "section What animation techniques are used in the commercial? and character/world development",
            "observation": "Aardman's producer reports armatures, mostly cast silicone, and CG faces added separately for this specific campaign. I checked that these observations are not promoted to universal material specifications, and the PCR distinguishes practical lighting and capture from post-capture CG."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "The two renditions align on the eight reference qualifiers, actual exposure versus delivered frame, shot acceptance and receipt, post-delivery physical closure, cohort and life denominators, energy, material and byte-time units. All 14 tables in each language retain their widths and the rule IDs agree.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §§3–9, c_throughput and v_close; pcr.zh-CN.md §§3–9, c_throughput and v_close",
            "source_ref": "materials:88ebac97c6cfa0f58f6c32cf90bf1b3e6fec28e2b471a4d5c9d865c8650865af/in-scope-provider-correction",
            "locator": "section Can I ask for revisions or changes?",
            "observation": "The provider distinguishes corrections for its own error from additional work commissioned after a change. Both languages retain same-scope failed or corrected effort within its originating service, and require a separate scope for separately commissioned work."
          }
        ]
      }
    ]
  }
}
```
