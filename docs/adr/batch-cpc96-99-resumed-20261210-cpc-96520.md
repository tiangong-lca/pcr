---
title: "Accept batch cpc96-99-resumed-20261210 cpc-96520 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-96520

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using sports facility operation, swimming pool, sports clubs, public baths. No material title matched these terms. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Operation of a heated indoor public swimming pool for lap-swimming access. Measure swimmer visits at declared opening time, water-temperature and access conditions; partition pool plant, make-up water and building loads by service/use.

Accept narrower from CPC 3.0 96520 to pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.sports-and-recreational-sports-facility-operation-services (library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/sports-and-recreational-sports-facility-operation-services).

Author commit (author_commit): 9311cd6aedd74dc8bb4629dbe551bf9d9c6d99bf; author: /root/author_96111; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/sports-and-recreational-sports-facility-operation-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "9b9f9cd55c8869e85337ed4c461e3b0bbe924a542a7fec15647cb5fc354d690c",
      "pcr.en-US.md": "493e4e1737b1ead1eb80dcd49c2394346ef8d37459d763374887d5e9e8fa1205",
      "pcr.zh-CN.md": "e3f8b43af2b3a3268fe0fac3b6f37dc99b5385d3b655bb5377859f9f78c64ce7",
      "structured.yaml": "8f2f50ce08efbcc275f78a3e43f54a5df0aec9f3d9b58c8c036c6c69ceb342e0"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "9311cd6aedd74dc8bb4629dbe551bf9d9c6d99bf"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/sports-and-recreational-sports-facility-operation-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "9b9f9cd55c8869e85337ed4c461e3b0bbe924a542a7fec15647cb5fc354d690c",
      "pcr.en-US.md": "493e4e1737b1ead1eb80dcd49c2394346ef8d37459d763374887d5e9e8fa1205",
      "pcr.zh-CN.md": "e3f8b43af2b3a3268fe0fac3b6f37dc99b5385d3b655bb5377859f9f78c64ce7",
      "structured.yaml": "8f2f50ce08efbcc275f78a3e43f54a5df0aec9f3d9b58c8c036c6c69ceb342e0"
    },
    "author_id": "/root/author_96111",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "A swimmer is counted once after actual public lap-lane use in a heated indoor basin. A pass, venue entry, schedule, multiple lengths or return to another lane do not create further visits.",
        "evidence": [
          {
            "pcr_pointer": "§§1,3,8–9 v_lap_visit",
            "source_ref": "materials:7541c04ee5cacd3664f7d0141f4ab4a0ecb8016aee1f83cf0fdf3a9e63991b39/multi-activity-pass",
            "locator": "section Rentals; Free North Portland Pass",
            "observation": "The Portland operator offers multipurpose passes and distinct programming. Admission records require observations or reconciliation linking them to actual lane swimming."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "The basin and building close water separately. Internally returned condensate and reuse, actual backwash, net vapor outflow and stock change have distinct terms.",
        "evidence": [
          {
            "pcr_pointer": "§§6,8 c_water_balance, v_heat_water",
            "source_ref": "materials:be5861a8975968412ff162a9554c5dd91675dfb4aa520dc7bb59a37e717bb149/filtration-effluent",
            "locator": "pdf_page 61, printed_page 60, section Filtration",
            "observation": "The design source describes filtration backwash water discharge and recovery options. Discharged water and purchased makeup cannot each stand for all flows."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "The method locates direct equipment and basin loads before sharing occupied and standby plant duty. Distinct pool, spa, clubs, lessons and other activities use the measured recipients.",
        "evidence": [
          {
            "pcr_pointer": "§§5,7 a_tank_controls and a_shared_baseline",
            "source_ref": "materials:6829f869d7cde5e16ae0eaad73044c7aa3813e0507f137ae29f67ca1c90315be/completed-shell-and-filter-work",
            "locator": "section Renovations complete and pool reopening",
            "observation": "The Portland operator documents pool mechanical works separately from the spa. A historic spa leak and capacity are not parameters for lap swimming."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "This is operation of the public swimming facility for actual lap access. It excludes operation of a club meet, lessons, sporting promotion and other pool products.",
        "evidence": [
          {
            "pcr_pointer": "§§1–2,5,9",
            "source_ref": "materials:7759456757517c79462055c48f55c1660ee5dafc4d7d3e787b9eae68934dc4ed/cpc-96520",
            "locator": "pdf_page 528, section CPC 3.0 96520 Sports and recreational sports facility operation services, pp. 528–528",
            "observation": "The UN subclass includes operation of and access to swimming pools; regular lane use of a monitored heated indoor basin is a limited subset."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "Changing lane allocations and case engineering examples are kept local. Neither a schedule nor published consumption estimates set a normative patron quantity.",
        "evidence": [
          {
            "pcr_pointer": "§§3,4,8,11",
            "source_ref": "materials:7541c04ee5cacd3664f7d0141f4ab4a0ecb8016aee1f83cf0fdf3a9e63991b39/split-lanes-and-time",
            "locator": "section Lap Swim Schedule",
            "observation": "The current Portland schedule distinguishes time windows with five lap lanes and one wave-run lane from windows with fewer available lap lanes."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "Actual utility supply and heat recovery are disjoint. Standby, heat, air handling, direct boiler emissions and net water vapor are matched to the measured plant, not generic IDs or ratings.",
        "evidence": [
          {
            "pcr_pointer": "§§6–9 pool_boiler_fossil_co2 and evaporated_pool_vapor; manifest",
            "source_ref": "materials:0015681872ed54da08f2a510ddee520c41f7e6eb066c982c88e36e057433153b/cover-and-operating-state",
            "locator": "section Smart Pool Covers Lead the Way",
            "observation": "Seattle reports that cover operation affects heating and indoor humidity load. The account supports separate operating states, not transferable energy-per-swimmer values."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both languages preserve actual swimmer eligibility, the full cohort for shared plant, and separate liquid, gas, heat and atmospheric flow bases in all 13 inventory rows.",
        "evidence": [
          {
            "pcr_pointer": "EN/ZH §§3–9",
            "source_ref": "materials:04c12dff1e421621a82783eb51f47d099a7fc03dcf7838584ee2a495dad32c25/evaporation-and-linked-loads",
            "locator": "pdf_page 1, section Technical Solutions, Swimming Pool Covers and pumps",
            "observation": "The DOE discussion links evaporation to energy and water use; the two language projections keep recovered condensate and final vapor release physically distinct."
          }
        ]
      }
    ]
  }
}
```
