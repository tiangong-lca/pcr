---
title: "Accept batch cpc96-99-resumed-20261210 cpc-97990 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-97990

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using miscellaneous services, public washroom, sewage, cleaning services. Adjacent material titles include Closed-loop perchloroethylene dry cleaning of apparel / Contract washing and return of hotel-owned cotton bath towels / Asbestos remediation of resilient floor tile and adhesive in schools. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Operation of a staffed public washroom providing access for one completed visit. Meter water, energy, consumables and sewage at the facility boundary and separate shared-site burdens, waste collection and cleaning contractors.

Accept narrower from CPC 3.0 97990 to pcr.community-social-and-personal-services.other-services.other-miscellaneous-services-n-e-c (library/pcrs/community-social-and-personal-services/other-services/other-miscellaneous-services-n-e-c).

Author commit (author_commit): a13a5e470f87b728cbdb038925de863e0c6d9548; author: /root/author_96111; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/other-services/other-miscellaneous-services-n-e-c",
    "workspace": "current",
    "files": {
      "manifest.yaml": "31d11f40c9d2b48d3a0cda0bc9c9bf5c07f30f0fd5265d91dd122fd2d7756ec9",
      "pcr.en-US.md": "6c8d617f252295faa20c2f8ce27422cf4e5a59259f3dc3d28ea35e433552af13",
      "pcr.zh-CN.md": "2328557b0d67fe560c542e00de76c651bff0efd0e0f0062a0af23e8ee59cd59c",
      "structured.yaml": "d40664ff5b14486e6095bf0d92e9ddf3c7717fc4308ed6976155f30df839f01b"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "a13a5e470f87b728cbdb038925de863e0c6d9548"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/other-services/other-miscellaneous-services-n-e-c",
    "workspace": "current",
    "files": {
      "manifest.yaml": "31d11f40c9d2b48d3a0cda0bc9c9bf5c07f30f0fd5265d91dd122fd2d7756ec9",
      "pcr.en-US.md": "6c8d617f252295faa20c2f8ce27422cf4e5a59259f3dc3d28ea35e433552af13",
      "pcr.zh-CN.md": "2328557b0d67fe560c542e00de76c651bff0efd0e0f0062a0af23e8ee59cd59c",
      "structured.yaml": "d40664ff5b14486e6095bf0d92e9ddf3c7717fc4308ed6976155f30df839f01b"
    },
    "author_id": "/root/author_96111",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One anonymously evidenced individual completing a toilet or urinal use counts once. Cleaning, accompanying-only entrances, repeat flushes and door movements do not add visits. Normalization requires a positive, matched denominator.",
        "evidence": [
          {
            "pcr_pointer": "§2, c_comp_count and c_normalize",
            "source_ref": "materials:1700e8227e4339be20759806b6ca191085aa8ae6e6bb8dd22e5a5a9069063377/programme-counts-flushes-or-uses",
            "locator": "pdf_page 8, section 2022 Pit Stop Uses, Flushes/Uses and Needles Collected",
            "observation": "The published 2022 table expressly combines flushes and uses; it does not establish completed person-visits at this site. The calibration and refusal/unknown treatment address this limitation."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Supply meters, storage, independent reuse, losses, non-sewer routes and sewer handover are reconciled for the same period. Transfers within the boundary do not manufacture additional input water or discharge.",
        "evidence": [
          {
            "pcr_pointer": "c_water_and_sewer, wash_sanitary_wastewater and c_supplies_energy",
            "source_ref": "materials:d19139711f428573b29613b67b30e5f586a3de43e6875e6fd5b4cea251645195/distinct-sewer-collection-and-treatment-boundaries",
            "locator": "section Catch Basins and Storm Drains, and Storage/Transport Boxes",
            "observation": "The utility describes sanitary lateral connections and runoff entering a combined system elsewhere. This supports the distinction at sewer entry, without assigning external runoff, a generic treatment plant or a default fraction to a facility."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Dedicated loads are assigned first. Common attendance, energy, cleaning and equipment require all physically served users in the denominator. Purchased sanitation or treatment is linked once, and maintenance for another municipal function is split away.",
        "evidence": [
          {
            "pcr_pointer": "a_direct, a_common, a_life_and_provider and b_roles",
            "source_ref": "materials:9a870e05e823be9d6c089eb8c5ac943374d0848a13617e87371cc2328122e7df/programme-attendant-and-sanitation-services",
            "locator": "section The Pit Stop Story, service and supply overview",
            "observation": "The city's programme also handles needle receptacles and dog-waste stations. Their co-location and common staffing do not make all their burdens attributable to washroom visits; actual duties support attribution."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "The UNSD leaf explicitly lists public washroom services among diverse other services. The selected staffed, fixed, water- and sewer-connected flush route is narrower. Standalone showers, tank-serviced units and unstaffed-only operations are separate.",
        "evidence": [
          {
            "pcr_pointer": "§1 Scope and Applicability and v_compare",
            "source_ref": "materials:7380b73a36e9189aa5aa80b12d20b5450b7d820753e5c3dde5582884fed88aa8/cpc-97990",
            "locator": "pdf_page 533, section CPC 3.0 97990 Other miscellaneous services n.e.c., pp. 533–534",
            "observation": "The UNSD inclusion for public washrooms establishes membership in CPC 97990. It provides no basis to generalize this provider boundary across all miscellaneous personal services."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "The method ties the San Francisco example to observed historical provision and identifies the out-of-service directory snapshot. Bryant Park supports a separate staffed route. Neither an advertised schedule nor a flush count supplies measured visits or consumption.",
        "evidence": [
          {
            "pcr_pointer": "§1 and a_interruption",
            "source_ref": "materials:9a870e05e823be9d6c089eb8c5ac943374d0848a13617e87371cc2328122e7df/operator-directory-marks-site-out-of-service",
            "locator": "section The Embarcadero: Embarcadero Plaza listing",
            "observation": "The directory lists the Embarcadero Plaza facility together with nominal operating hours and an explicit OUT OF SERVICE status. The two language versions preserve the qualification."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "The PCR supports actual installed controls and physical energy/water loads, avoiding implicit fixed flush volumes or unsupported flow UUIDs. Operational state, readbacks, coverage and supplier boundaries are required.",
        "evidence": [
          {
            "pcr_pointer": "cp_wash_station_grid, c_comp_count, c_water_and_sewer and v_compare",
            "source_ref": "materials:e0fc9bb6924409599bd74200dcfd326fa522c0f822e85cc84615f512809c5177/actual-flush-cycles-and-leaks-differ",
            "locator": "pdf_page 2, section Checklist for Spotting Water Waste, In the restroom",
            "observation": "EPA's facility checklist specifically identifies sensor double flushing and continuously running water. These can affect utility loads independently of eligible output and cannot substantiate an inventory flow UUID."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both languages preserve assistance, anonymous counts and calibrated periods, excluded visits, outage handling and the same physical and supplier allocation boundaries. The bilingual and compiled row audits match the actual author snapshot.",
        "evidence": [
          {
            "pcr_pointer": "Bilingual §§1–2, c_comp_count, c_normalize, q_data and structured.yaml",
            "source_ref": "materials:b93afa75864d8a9a2056c7c29f8ed28ec62fc12226ac0d937fe886cea3a83a25/separate-staffed-public-washroom-offer",
            "locator": "section Bryant Park, Our public restroom",
            "observation": "Bryant Park describes daily staffing, automated toilets and changing facilities. Both renderings use that case without counting independent changing-only users or substituting posted hours for delivered uses."
          }
        ]
      }
    ]
  }
}
```
