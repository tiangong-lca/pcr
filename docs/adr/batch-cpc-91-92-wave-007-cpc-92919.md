---
title: "Accept batch cpc-91-92-wave-007 cpc-92919 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-08"
---

# Batch cpc-91-92-wave-007: cpc-92919

Decision: Review approved the scoped actual services for original PCR upgrading. Final mappings and candidates require both authorized qualification stamps and complete locally staged validation.

Approved by codex-cpc-91-92-controller at 2026-12-08T18:30:58.522Z.

Reuse search: Existing frozen PCR id and semantic directory verified. Current accepted edges and coverage checked at both ends; scoped material and reuse evidence controller/92919-controller-scope-wave004-20261209.json SHA-256 04d123d1275d6737357837fe114c4c30aa3f9a6f808eebd1988b1cb31fa7bf41. Reusable general modules and methods may be referenced. No proxy or replacement record.

Semantic boundary: One successfully completed DVSA-regulated Great Britain compulsory basic motorcycle training course passage at an approved training body, including first valid DL196 issue for that specific distinct training completion. A verified retaken complete course is distinct from a replacement or duplicate certificate. CPC 3.0 92919 residual other education/training applies to road learner vocational-style, nondegree safe-driving instruction by a training operator. Its purpose and authorized integrated training output differ from recreational riding instruction 92912, independent testing, traffic administration or later licence issue, and formal vocational school credentials. DVSA approved training body guidance §5.1 confirms DL196 issue after a successful course. Official 2026 consultation topic 6 documents large numbers of actual completed repeated courses from the DVSA DL196 return records between March 2023 and March 2025. Its reported proportion and count/total are internally inconsistent and cannot be recomputed or used as factors. Do not infer first lifetime issue numbers, training time, routes or engine. Count one matched actual training passage and first original course completion document, exclude replacements and duplicates for same course and licensing/testing administration. Use actual didactic and practice venue, instructor and participant time, observed road or other vehicle/energy technology, metered fuel/energy and maintenance-life denominator, personal and separately shared protective equipment, operation geography and digital/paper completion. No road instructional manoeuvres needed.

Accept narrower from CPC 3.0 92919 to pcr.community-social-and-personal-services.education-services.other-education-and-training-services-n-e-c (library/pcrs/community-social-and-personal-services/education-services/other-education-and-training-services-n-e-c).

Author commit (author_commit): 6a17b94e404de7b626cd35d95564d49f1987b03c; author: /root/author_91112; independent reviewer: codex-cpc-91-92-controller.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/education-services/other-education-and-training-services-n-e-c",
    "workspace": "current",
    "files": {
      "manifest.yaml": "6e254c90bcd0e8c4c6d2817564347aa4404ac9853a2c3d6e8d188ee697df1c14",
      "pcr.en-US.md": "4ffac699418735790ad14015a0e4196a2e0814f059db8c22efdda6e62fbf9f54",
      "pcr.zh-CN.md": "809cc245fe0265280d9cc32350e793fa9a5e4f2833e0162d24da62bf1569ecd1",
      "structured.yaml": "6057b8da600d1fcf8b30adab022a267595d3ac698910a2b38a8b40d8c428cce4"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "6a17b94e404de7b626cd35d95564d49f1987b03c"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/education-services/other-education-and-training-services-n-e-c",
    "workspace": "current",
    "files": {
      "manifest.yaml": "6e254c90bcd0e8c4c6d2817564347aa4404ac9853a2c3d6e8d188ee697df1c14",
      "pcr.en-US.md": "4ffac699418735790ad14015a0e4196a2e0814f059db8c22efdda6e62fbf9f54",
      "pcr.zh-CN.md": "809cc245fe0265280d9cc32350e793fa9a5e4f2833e0162d24da62bf1569ecd1",
      "structured.yaml": "6057b8da600d1fcf8b30adab022a267595d3ac698910a2b38a8b40d8c428cce4"
    },
    "author_id": "/root/author_91112",
    "reviewer_id": "codex-cpc-91-92-controller",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One documented distinct trainee-course with satisfactory completion of all CBT elements and first actual original valid DL196 issue is one item. Different dates in the same course still use one key. A separate whole retake can supply another output; no form copy, activity slot or duplicate does.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#count_matched_course_issue",
            "source_ref": "materials:9dd741877a714f85a829e3e48cfed65dacd217874d5a78ba039355128a74dc20",
            "locator": "DVSA Guide for ATBs §5.1, §5.10 and §§5.16–5.19",
            "observation": "Original certificate delivery follows successful training and is distinguished from same-course lost/stolen replacement."
          },
          {
            "pcr_pointer": "pcr.en-US.md#validate_reference_gate",
            "source_ref": "materials:225ba6fe42a8452e2f76c7df0caaa4880fbdc6ca566875ab68a71760db020373",
            "locator": "DVSA Guide §4, satisfactory syllabus completion before issue",
            "observation": "The syllabus is completed satisfactorily before the course's first completion output is recognised."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Each actual certificate medium has an explicit stock equation, net physical issue and one disposition. DVSA's copy descriptions differ within the guide, so the PCR calls for observed stock and custody without taking a fixed count. Other materials and vehicle fuels/charging remain separate actual physical exchanges.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#certificate_media_balance",
            "source_ref": "materials:9dd741877a714f85a829e3e48cfed65dacd217874d5a78ba039355128a74dc20",
            "locator": "DVSA §5.8 Security and §5.10 Completion",
            "observation": "The official text discusses retained and handed-over copies in different formulations. Specific form, sheet count, retained stock and actual printing/ink must be identified before numerical modelling."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Actual learner and instructor roles, classroom and practice support, road and off-road operations and relevant remaining stock are disjoint. Dedicated quantity is assigned first, then a causal all-user residual. Asset stages, relevant replacements and leased/embedded supplier coverage are reconciled over applicable full-life drivers.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#asset_and_supplier_lifetimes",
            "source_ref": "materials:5dc91cc945954164ee729e66b374a73f5a61c74c4db5b1728de09717177688fc/physical-allocation",
            "locator": "PEF Annex I §4.5, physical allocation and subdivision",
            "observation": "The publication supports physical burden subdivision; the specific study must use compatible motorised/gear/venue record dimensions and avoid overlapping supplier stages."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "CPC 92919 expressly includes motorcycle driving-licence training. This scope is the Great Britain approved, independent basic course and completion record, with regulator oversight separate from ATB training. Independent examinations, full licence issue, leisure coaching and personal journeys remain outside.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#regulated_training_provider",
            "source_ref": "materials:58325040d0079a0d888734ea0115577eb1d3d1e9afcd04fca807f6ee92818c87",
            "locator": "UNSD CPC 3.0 physical p.505, 92919 plus 92912",
            "observation": "CPC directly includes motorcycle licence training. The course output belongs to the specific bounded training function, distinct from sports instruction or an administrative licence grant."
          },
          {
            "pcr_pointer": "pcr.en-US.md#regulated_training_provider",
            "source_ref": "materials:d6f9f8ddfb2d0eb055cdb1759b589df3c027c8fccac17c695d67dde10d0ae0d6",
            "locator": "DVSA Guide §1, What is CBT, training delivery provider and certified instructor",
            "observation": "Proper authority is an ATB with a certified CBT instructor, distinct from a general driving instructor or regulation body itself."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "Topic 6 reports 77,000 learner riders who repeated CBT between March 2023 and March 2025, with the source identified in footnote 7 as DVSA internal DL196 returns. The neighboring 23% and 384,000 certificates use unlike or unreconciled quantities. Only the reported real occurrence of distinct retakes informs this PCR.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#validate_reported_repeats",
            "source_ref": "materials:e25082a9ab213db467cc23f28075c6d89a7b69c593a1d3390698c1c8ca9acac4",
            "locator": "2026 DVSA improving motorcycle training consultation, Topic 6 and footnote 7",
            "observation": "This actual reported figure is contextual. The source contributes no per-course resources, validated unique output denominator, precise repeat rate or enacted rule change."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "The distinct classroom, approved-site, supervised road and original issue stages carry linked records and actual operation. Meter charge and fuel independently on applicable technologies. An actual matching petrol mode and traceable fossil CO₂ factor or measurement are required, with no defaults from mandates. Thirty-one exact UUID gaps are declared rather than simulated.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#validate_physical_pools",
            "source_ref": "materials:790b37feba7d54ba7e1a7fcc3a06c1871f6c8325add64b406d5627095548c05b",
            "locator": "DVSA Guide §3, using an approved CBT site and approval conditions",
            "observation": "Real site scope is required, while responsibilities do not establish facilities, use rates, operation detail or fuel/emission inputs."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Chinese and English preserve one identified course and original issue, retake versus continued/replacement states, approval and five-part completion, and an actual measured physical route. Units and conditions and the 77,000 reporting limits agree with the current projection.",
        "evidence": [
          {
            "pcr_pointer": "pcr.zh-CN.md#count_course_and_original",
            "source_ref": "materials:9dd741877a714f85a829e3e48cfed65dacd217874d5a78ba039355128a74dc20",
            "locator": "DVSA §§5.1, 5.10 and 5.16–5.19",
            "observation": "Both renderings reserve one new output for a documented separate complete course and leave same-course replacement out."
          },
          {
            "pcr_pointer": "pcr.zh-CN.md#validate_reported_repeats",
            "source_ref": "materials:e25082a9ab213db467cc23f28075c6d89a7b69c593a1d3390698c1c8ca9acac4",
            "locator": "Topic 6 and footnote 7",
            "observation": "Both renderings retain the date, data provenance and the limits of the contextual figure."
          }
        ]
      }
    ]
  }
}
```
