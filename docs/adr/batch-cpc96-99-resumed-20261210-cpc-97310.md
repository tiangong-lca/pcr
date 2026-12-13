---
title: "Accept batch cpc96-99-resumed-20261210 cpc-97310 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-97310

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using cemeteries, cremation services, landscape care, undertaking. No material title matched these terms. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Operation of a cemetery for recurring documented care of occupied graves and shared grounds. Define an annual grave-care service with specified maintained area and tasks, distinguishing operator care from contracted landscaping, burial and cremation.

Accept narrower from CPC 3.0 97310 to pcr.community-social-and-personal-services.other-services.cemeteries-and-cremation-services (library/pcrs/community-social-and-personal-services/other-services/cemeteries-and-cremation-services).

Author commit (author_commit): 5c26d325d321f267eea1082b5dee1d1d1ae23655; author: /root/author_96111; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/other-services/cemeteries-and-cremation-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "4962cd88084390f1e0e3c2c39ca6be4af414313268e674637d0f2f687882acc4",
      "pcr.en-US.md": "d1870589366b188b847a64dbc2d4ad797357058e9b14aa2dad3039cbb967124f",
      "pcr.zh-CN.md": "af3e7c0cbe1057c13b7437ef3355d38449d9bc5f6e2e46963bef3cc3b6506133",
      "structured.yaml": "4ac84e2f0bcbd0e5843ab5e43ccd5f0fe537752d74083c9fb1933e6be8ac9309"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "5c26d325d321f267eea1082b5dee1d1d1ae23655"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/other-services/cemeteries-and-cremation-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "4962cd88084390f1e0e3c2c39ca6be4af414313268e674637d0f2f687882acc4",
      "pcr.en-US.md": "d1870589366b188b847a64dbc2d4ad797357058e9b14aa2dad3039cbb967124f",
      "pcr.zh-CN.md": "af3e7c0cbe1057c13b7437ef3355d38449d9bc5f6e2e46963bef3cc3b6506133",
      "structured.yaml": "4ac84e2f0bcbd0e5843ab5e43ccd5f0fe537752d74083c9fb1933e6be8ac9309"
    },
    "author_id": "/root/author_96111",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "The reference is one measured occupied interment plot whose defined annual care cycle has actually closed. Jobs, graveside memorials and interred persons cannot multiply this unit.",
        "evidence": [
          {
            "pcr_pointer": "§§3,8 annual-cycle closure",
            "source_ref": "materials:ba3be816f6215eeb05efe86dca3a2e7f8473d24f9cbe2292e6162f50d83aaadd/annual-occupied-interment-site-plan",
            "locator": "pdf_page 1, section Maintenance options: Annual maintenance plan",
            "observation": "The cemetery's plan is sold per single interment site for an annual set of scheduled and conditional work. Evidence of application alone does not establish completion."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Actual vegetation, clippings and purchased formulations have separate physical fates and quantities, and extraordinary soil or turf additions are separate from recurrent work.",
        "evidence": [
          {
            "pcr_pointer": "§§6,8 c_material_fate",
            "source_ref": "materials:ba3be816f6215eeb05efe86dca3a2e7f8473d24f9cbe2292e6162f50d83aaadd/specific-planting-infill-and-renewal",
            "locator": "pdf_page 2, section One-off planting or turfing, infill, and terms and conditions",
            "observation": "The cemetery lists soil reconditioning, turfing and establishment under a one-off service. Those materials are not a general annual input."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "A single pass serving basic and paid-additional work is attributed once. Aisles and other common areas use all beneficiaries and equipment uses its full service life.",
        "evidence": [
          {
            "pcr_pointer": "§§5,7,8 c_log_quantities",
            "source_ref": "materials:bcb9162808292405219fbcc9d82fa5f0adef85ad49c49381f58ef1514893da79/operator-baseline-aisles-grave-tops-and-add-on",
            "locator": "section About this service and Costs and services: baseline, annual maintenance plan",
            "observation": "The operator describes a basic standard for aisles and grave tops plus additional work. This establishes a real risk of overlapping tasks if the tiers are added without reconciliation."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "Management and care by the cemetery are included. Standalone gardening for the cemetery, monument repair, burial and cremation are outside this narrower output.",
        "evidence": [
          {
            "pcr_pointer": "§§1,2,5",
            "source_ref": "materials:7380b73a36e9189aa5aa80b12d20b5450b7d820753e5c3dde5582884fed88aa8/cpc-97310",
            "locator": "pdf_page 533, section CPC 3.0 97310 Cemeteries and cremation services, pp. 533–533",
            "observation": "The UN names cemetery maintenance and grave care and explicitly routes separately provided gardening to 85950."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "Darlington and Waverley establish operational offerings, not uniform work frequencies, actual fuel consumption or a completed individual plot-year.",
        "evidence": [
          {
            "pcr_pointer": "§§1,8,11",
            "source_ref": "materials:f478baf517ee82f5b1e63c1716e3f07f9bfbb897649e94c82fbd1d85eb02c977/operating-crew-annual-scheme-and-separate-memorials",
            "locator": "section Cemetery maintenance and Headstones and memorials",
            "observation": "The municipality confirms its own team, a general standard of maintenance and an annual scheme for traditional graves. Productive rules still require annual work records."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "Purchased repair and monument work have independently evidenced responsibility. Care tools, formulation mass and handling of vegetation use compatible actual flows without invented identifiers.",
        "evidence": [
          {
            "pcr_pointer": "§§5–8; manifest review_metadata",
            "source_ref": "materials:bcb9162808292405219fbcc9d82fa5f0adef85ad49c49381f58ef1514893da79/separate-monument-provider",
            "locator": "section Apply for works, maintenance or repair",
            "observation": "The municipality directs applicants to independent approved monumental masons for installation or repair, supporting exclusion from this operating care unit."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both languages preserve the twelve-month occupied vegetated plot, conditional work, common-area allocation and distinction from a one-off visit. Units and inventory protocols correspond.",
        "evidence": [
          {
            "pcr_pointer": "EN/ZH §§1,3,6–9",
            "source_ref": "materials:ba3be816f6215eeb05efe86dca3a2e7f8473d24f9cbe2292e6162f50d83aaadd/separate-one-off-clean-or-wash",
            "locator": "pdf_page 1, section One-off maintenance service and grave wash",
            "observation": "The same operator sells one-off mowing and cleaning separately, confirming why the mere performance of a task does not qualify as an annual service in either version."
          }
        ]
      }
    ]
  }
}
```
