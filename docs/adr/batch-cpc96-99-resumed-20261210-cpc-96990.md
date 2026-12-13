---
title: "Accept batch cpc96-99-resumed-20261210 cpc-96990 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-96990

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using other recreation and amusement, beach, nature reserve, sports facility. Adjacent material titles include Manual litter collection on visitor beaches. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Operation of recreational public beach access and associated visitor amenities. Use a supported visit-count basis and account for operator cleaning, waste and facility energy across uses. Distinguish recreation parking, sport-facility operation and activity instruction.

Accept narrower from CPC 3.0 96990 to pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.other-recreation-and-amusement-services-n-e-c (library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/other-recreation-and-amusement-services-n-e-c).

Author commit (author_commit): b73b3f33d411836a015091b498d97c132d805cb5; author: /root/author_98000; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/other-recreation-and-amusement-services-n-e-c",
    "workspace": "current",
    "files": {
      "manifest.yaml": "a634e8bc7f353cbcf25326537d5e5ad580ae4a89116574e60268ce3f3e141548",
      "pcr.en-US.md": "c50810db61bbffd0b3056be106e5083e0334873e8e63feb10d5034815ee7f8ca",
      "pcr.zh-CN.md": "7fe475463d6da96e925e67e43a4d39f1e600cd40d468486b24de957b9b49a778",
      "structured.yaml": "017d5be67aee591d2ff24c25806d3e3c6ba6a9009bbe07f0504627f19e4915f4"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "b73b3f33d411836a015091b498d97c132d805cb5"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/other-recreation-and-amusement-services-n-e-c",
    "workspace": "current",
    "files": {
      "manifest.yaml": "a634e8bc7f353cbcf25326537d5e5ad580ae4a89116574e60268ce3f3e141548",
      "pcr.en-US.md": "c50810db61bbffd0b3056be106e5083e0334873e8e63feb10d5034815ee7f8ca",
      "pcr.zh-CN.md": "7fe475463d6da96e925e67e43a4d39f1e600cd40d468486b24de957b9b49a778",
      "structured.yaml": "017d5be67aee591d2ff24c25806d3e3c6ba6a9009bbe07f0504627f19e4915f4"
    },
    "author_id": "/root/author_98000",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "Count one eligible person in the managed beach zone per declared local operating day, including eligible free visitors; repeat entry on that day and credential issue are separate observations.",
        "evidence": [
          {
            "pcr_pointer": "§§3,8–9 verify_visit_gate",
            "source_ref": "materials:5d0165933c135e008b2a8a3c24c15d1c1a82cefd633081222e456827e125d9c5/daily-weekly-seasonal-and-free",
            "locator": "paragraph Beach Fees and free/discount classes",
            "observation": "Seaside Heights offers different credential durations and free access categories. Those sales and entitlements cannot establish actual visited person-days."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Water, wastewater and litter require disjoint source, stock, measured delivery and receiving routes. Collection in a bin does not prove material-specific recycling.",
        "evidence": [
          {
            "pcr_pointer": "§§6,8 reconcile_energy_water and reconcile_litter_and_logistics",
            "source_ref": "materials:1be18089e0bc8927e4cce8448378f1466dfb30680c4eec15690806cd9efd528a/beach-receptacles-and-attendants",
            "locator": "paragraph Steps to Maintain Beach Cleanliness",
            "observation": "The operator identifies on-beach waste receptacles. The PCR requires separate evidence for the materials and their actual receiving facilities."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Direct work is assigned by serviced zone; site-wide utilities, guard assets and outside contractors are partitioned across actual beneficiaries. An outsourced cleaning job is represented once.",
        "evidence": [
          {
            "pcr_pointer": "§§5,7–9 verify_disjoint_activities",
            "source_ref": "materials:dcf22b26e23ab60c87b8afbcf993c60f15025d4c58ee461481295b0698e49e10/beachfront-and-other-units",
            "locator": "paragraph Duties",
            "observation": "The municipality distinguishes beachfront maintenance, boardwalk and building maintenance, and sanitation. Those services cannot be allocated in full to this beach segment."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "The narrower method covers recreational beach access during a declared staffed window, not a park-wide bundle, sporting activity or entry to a nature reserve.",
        "evidence": [
          {
            "pcr_pointer": "§§1,2,5",
            "source_ref": "materials:7380b73a36e9189aa5aa80b12d20b5450b7d820753e5c3dde5582884fed88aa8/cpc-96990",
            "locator": "pdf_page 530, section CPC 3.0 96990 Other recreation and amusement services n.e.c., pp. 530–530",
            "observation": "CPC expressly identifies recreation park and beach services. The operator's specific public bathing beach falls within the beach service."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "The documented shoreline, access rules and service season support a real case without transferring visitor totals, fuel rates or fixed attendance.",
        "evidence": [
          {
            "pcr_pointer": "§§1,3,11",
            "source_ref": "materials:020320884a88930f3a22955000c15dd55bd182096e872b2f4dbeb020a7dcc564/designated-beach-location",
            "locator": "paragraph Locations",
            "observation": "The borough names the upper and lower endpoints of its ocean beach. It does not report the number of actual eligible entries for the study period."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "Guard and amenity energy, equipment, waste collection and transport are separate conditional flows. Physical receiver and inventory identity need their own evidence.",
        "evidence": [
          {
            "pcr_pointer": "§§6,8–9 verify_received_destinations; manifest",
            "source_ref": "materials:96d7297a6036839b414ca1d179eb9d7de5553d4e24f90b2bf55b8ab0925dd815/pef-subdivision-and-physical-relationships",
            "locator": "paragraph Annex I §4.5 decision hierarchy; PDF pp.87–88, pdf_page 87",
            "observation": "The PEF source supports physical subdivision. The code-specific method applies it to assets, access and distinct material handoffs; exact flow UUID gaps are recorded."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both versions retain the same open zone and staffed window, count paid and free eligible admissions on one basis and do not require swimming. Seventeen exchanges and their protocols align.",
        "evidence": [
          {
            "pcr_pointer": "EN/ZH §§1,3,6–9",
            "source_ref": "materials:020320884a88930f3a22955000c15dd55bd182096e872b2f4dbeb020a7dcc564/protected-swimming-and-lifeguards",
            "locator": "paragraph Seasonal lifeguard operation and areas",
            "observation": "The borough describes seasonal guards and specific protected areas for water entry. These are operating conditions, while the study output is actual recreational access to the beach."
          }
        ]
      }
    ]
  }
}
```
