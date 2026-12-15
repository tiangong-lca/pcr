---
title: "Accept batch cpc-91-92-wave-001 cpc-92330 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-08"
---

# Batch cpc-91-92-wave-001: cpc-92330

Decision: Reviewed bounded source-backed upgrades to six original CPC service methods for dual-stamp factual and machine qualification. Mapping acceptance is contingent on that qualification and the full library gate.

Approved by codex-cpc-91-92-controller at 2026-12-08T06:09:40.434Z.

Reuse search: Reconciled CPC 3.0 accepted mapping in both directions against the baseline and 52 frozen originals, with no competing edge for this original. Retain this identity and directory. Prior shared-material queries, source limits and scope evidence retained in controller/92330-scope-investigation.json, OCR H432, OECD ISCED and Hills Road/Ofsted.

Semantic boundary: Delivered two-year general upper-secondary English A-level programme with Chemistry A and supervised practical endorsement provision. OECD ISCED 344 and actual Hills Road delivery distinguish it from lower-secondary and occupational routes.

Accept narrower from CPC 3.0 92330 to pcr.community-social-and-personal-services.education-services.upper-secondary-education-services-general (library/pcrs/community-social-and-personal-services/education-services/upper-secondary-education-services-general).

Author commit (author_commit): ab826bb0944640d3bdf5a33690bf891431ed1d5d; author: codex-author-92120; independent reviewer: codex-cpc-91-92-controller.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/education-services/upper-secondary-education-services-general",
    "workspace": "current",
    "files": {
      "manifest.yaml": "cf4a1f8dd6377ca94183a863806ad3e6bb16a7150396ced25296df3590646bc9",
      "pcr.en-US.md": "72ddcaa717485c38efec6b5a7f30014eddf096e84f2d4e6cc1828c8e99cf3650",
      "pcr.zh-CN.md": "f6e8daf105e98e1e7e5cf6e73d029e95ec120a44cf9bbee1e9cef840f30401c7",
      "structured.yaml": "4b775e029754d0541ab419d1f83c1b35f93179bcf804469808bc198a85b87ce5"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "ab826bb0944640d3bdf5a33690bf891431ed1d5d"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/education-services/upper-secondary-education-services-general",
    "workspace": "current",
    "files": {
      "manifest.yaml": "cf4a1f8dd6377ca94183a863806ad3e6bb16a7150396ced25296df3590646bc9",
      "pcr.en-US.md": "72ddcaa717485c38efec6b5a7f30014eddf096e84f2d4e6cc1828c8e99cf3650",
      "pcr.zh-CN.md": "f6e8daf105e98e1e7e5cf6e73d029e95ec120a44cf9bbee1e9cef840f30401c7",
      "structured.yaml": "4b775e029754d0541ab419d1f83c1b35f93179bcf804469808bc198a85b87ce5"
    },
    "author_id": "codex-author-92120",
    "reviewer_id": "codex-cpc-91-92-controller",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One completed provider-delivered subject portfolio per learner is the reference. Actual supervised practicals and terminal assessment participation determine the count; examination or endorsement outcome remains a separate observation.",
        "evidence": [
          {
            "pcr_pointer": "§§3–4 and 8 count_completed_delivery; §9 reject_ineligible_count",
            "source_ref": "materials:78bf8d8c237f89cf7a286b4da0f7823e3e9b122e65e5aab8c76eaee5b6d6446c",
            "locator": "H432 specification v3.1 PDF pp.72, 96–98",
            "observation": "Written assessment and practical endorsement are distinguishable. Group practical work can support individual observations, without one apparatus event per learner."
          },
          {
            "pcr_pointer": "§§1 and 8 collect_pathway",
            "source_ref": "materials:a2dd9c9b0320798f4e060205f60cce0d228a74e7f2cadcf031cde74a51bac980",
            "locator": "2026 A-Level Results Day, Year 13 cohort and Shaping the future",
            "observation": "The provider reports real completion of two years of cohort study and a subject combination including chemistry. These published examples do not establish the eligible denominator."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "The service is counted independently of chemical mass, volume and wastes. Mass accounting conserves stock and verified transfers by formulation and identity, avoids double counting a purchased mixture and its constituents, and separates recovered or retained material from emissions.",
        "evidence": [
          {
            "pcr_pointer": "§§4 reconcile_reagent_units, 6 laboratory_residues, 8 collect_reagent and close_lab_material",
            "source_ref": "materials:b53bbddb516b6f74acf12bcc92fe2b114658d24fa35ed1d4d1e79f98d3d89d45",
            "locator": "Classify different types of waste, Classification and Waste transfer or consignment sections",
            "observation": "Measure actual streams, characterize waste and confirm the receiving route. Compatibility with a route requires evidence; there is no inferred sewer release or treatment fraction."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Use direct physical assignment first. Matched all-beneficiary denominators cover shared lab preparation, campus and ventilation workloads, private examination capacity and capital stages; non-output work consumes resources without creating a full pathway.",
        "evidence": [
          {
            "pcr_pointer": "§§7–8 split_room_services, split_exam_users, allocate_usable_life, partition_shared_services and normalize_academic_inventory",
            "source_ref": "materials:e947e834b32b790adf894718297b51baa7677f32c1f2347178c519f7c4619fc1",
            "locator": "Financial Statements 2025 PDF pp.9–10, printed pp.7–8, estates and SECR",
            "observation": "The reported estate and energy pool spans 13 months at group scope. It cannot be used as this two-year pathway inventory without actual period, site and activity disaggregation and remaining pool closure."
          },
          {
            "pcr_pointer": "§§5 bound_assessment_service and 7 split_exam_users",
            "source_ref": "materials:88b1e22be14211bf0a7b975d8e43c185a3b70d856f6217f5ba175018ef93ab86",
            "locator": "Book an exam, private candidates and repeat examination provisions",
            "observation": "Private and re-sit examination services may use the same centre. Their usage remains separately attributable and contributes no academic-pathway output."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "CPC 92330 covers general upper secondary programmes. The A-level pathway including H432 remains general ISCED-P 344 and is separated from T Levels, isolated examinations, commercial lab service and subsequent tertiary education.",
        "evidence": [
          {
            "pcr_pointer": "§§1–2, 5 product_classification_scope and 9 check_level_and_subject",
            "source_ref": "materials:58325040d0079a0d888734ea0115577eb1d3d1e9afcd04fca807f6ee92818c87",
            "locator": "Frozen CPC 3.0 PDF pp.500–502, 92330 and 92340",
            "observation": "Differentiate the level and programme orientation before mapping. The accepted service is bounded within general upper secondary education."
          },
          {
            "pcr_pointer": "§§1–2 and 9 check_level_and_subject",
            "source_ref": "materials:96f3ec25cabbdb894c1be71ea410ffe3c209b5a45e6b465442106714d23b83ce",
            "locator": "OECD Working Paper 288, PDF p.95, printed p.94, England qualification rows",
            "observation": "England A-Level is labelled 344 General with tertiary access; T-Levels are labelled 354 Vocational on the same page. Chemistry laboratory teaching does not establish occupational orientation."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "The independent provider observation and the provider's course and cohort records support actual programme delivery. Recognized qualification rules do not supply per-learner hours, contents or foreground quantities.",
        "evidence": [
          {
            "pcr_pointer": "§1 reference example and §§3–4 count basis",
            "source_ref": "materials:487d734375992f740d7c86d39d8bd79badb256ebce8f4c4f84155ceea4ed1f2b",
            "locator": "Ofsted April 2025 inspection, PDF pp.1–3",
            "observation": "The observed single-campus sixth form teaches A-level portfolios with chemistry among its most popular subjects, including second-year students."
          },
          {
            "pcr_pointer": "§1 reference example and §8 collect_pathway",
            "source_ref": "materials:c7bfef61908ec60897ba8e23844828c3790caba5302be6a961f850fd25f12247",
            "locator": "A-level Chemistry, Course and Assessment sections",
            "observation": "Hills Road specifies OCR H432 teaching, three examination papers and development for a practical endorsement. Actual required provision and participation belong to the modeled cohort records."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "The model connects lab setup and observed instruction to physical supplies, distinct waste custody, assessment transports, actual energy and building services. Posted estate equipment is illustrative, and no class-specific exchange UUIDs or material amounts are asserted.",
        "evidence": [
          {
            "pcr_pointer": "§§5 bound_supervised_practical, bound_lab_release_routes, 6 chemistry_practicals and 8 collect_lab_waste",
            "source_ref": "materials:78bf8d8c237f89cf7a286b4da0f7823e3e9b122e65e5aab8c76eaee5b6d6446c",
            "locator": "H432 specification v3.1 PDF pp.17, 96–98; practical activity and individual requirements",
            "observation": "Practical activity and independent competence evidence can coexist with shared equipment. Actual consumed stock, measured utilities and consented destinations must be collected and shared physical use counted once."
          },
          {
            "pcr_pointer": "§§6 site_export_electricity and programme_assets; §7 preserve_output_role",
            "source_ref": "materials:8cdb03d63dde62f64f129685f592ef284f122fbf43631963cbd449db5a0711e4",
            "locator": "New Study Centre opens doors, facility and technology description",
            "observation": "Photovoltaics and heat pump corroborate differentiated physical facilities, without proving electricity export. Book export separately only on measured transfer, without subtracting it from consumed grid imports."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "The paired languages match on portfolio scope and exclusions, ten qualifiers and count units, all 36 exchanges, non-output resource treatment, measurements, collection methods and the timing of closure.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md and pcr.zh-CN.md §§1–11, especially §§3–4 and 7–9",
            "source_ref": "materials:78bf8d8c237f89cf7a286b4da0f7823e3e9b122e65e5aab8c76eaee5b6d6446c",
            "locator": "H432 specification v3.1 PDF pp.96–98 and paired bilingual method tables",
            "observation": "Verified parallel details for actual subject, exam, practical participation and independent results; one physical shared event, matched closure and lifetime allocation, and case-dependent waste destinations."
          }
        ]
      }
    ]
  }
}
```
