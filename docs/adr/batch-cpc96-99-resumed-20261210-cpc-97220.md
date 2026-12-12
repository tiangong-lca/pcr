---
title: "Accept batch cpc96-99-resumed-20261210 cpc-97220 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-97220

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using manicur, cosmetic treatment, nail lacquer, pedicur. Adjacent material titles include Other articles of cutlery; manicure or pedicure sets and instruments. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Provision of an in-salon natural-nail manicure with conventional air-dried lacquer. Model a completed hand service, filed material, lacquer and remover use where applicable, hygiene and captured waste; exclude gel/UV curing, extensions, pedicures and health treatment.

Accept narrower from CPC 3.0 97220 to pcr.community-social-and-personal-services.other-services.cosmetic-treatment-manicuring-and-pedicuring-services (library/pcrs/community-social-and-personal-services/other-services/cosmetic-treatment-manicuring-and-pedicuring-services).

Author commit (author_commit): 12c1c6fe861e98f28e7af85a7d6e2fbc3ebb0600; author: /root/author_96111; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/other-services/cosmetic-treatment-manicuring-and-pedicuring-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "baa95c75cbf00f55a17dc27c517be7a449a189cb3eb1a37dd0a9d65ceee4bfc9",
      "pcr.en-US.md": "c0f5594839590125e40378266a5649755500e99bd2413e7b704378474461354a",
      "pcr.zh-CN.md": "ac64369843ebb34578417adf789e25540c97b078c4f9557a6b84cb7736ea4d26",
      "structured.yaml": "d2c81dcdecd7aba1d6ccc7aacdf885ec7db45e1ea0b9d9e2c9e2940de0f75ab7"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "12c1c6fe861e98f28e7af85a7d6e2fbc3ebb0600"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/other-services/cosmetic-treatment-manicuring-and-pedicuring-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "baa95c75cbf00f55a17dc27c517be7a449a189cb3eb1a37dd0a9d65ceee4bfc9",
      "pcr.en-US.md": "c0f5594839590125e40378266a5649755500e99bd2413e7b704378474461354a",
      "pcr.zh-CN.md": "ac64369843ebb34578417adf789e25540c97b078c4f9557a6b84cb7736ea4d26",
      "structured.yaml": "d2c81dcdecd7aba1d6ccc7aacdf885ec7db45e1ea0b9d9e2c9e2940de0f75ab7"
    },
    "author_id": "/root/author_96111",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One accepted ambient-dried finish on the customer's two natural hands is the service. Fingers, coats, appointments and redo work are not separate units.",
        "evidence": [
          {
            "pcr_pointer": "§§1,3,8 c_close",
            "source_ref": "materials:323c926cdbf09d99c58e7bde6ea22aa3c34c0db76a32c6b94cbdcc24cbe24f0d/classic-commercial-manicure-steps",
            "locator": "section Paint Nails London, Classic Manicure and Service Overview",
            "observation": "The salon describes filing, buffing, cuticle care and conventional colour between base and top coats. Its menu does not substitute for a documented handoff."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Dispensed formulation is balanced against film left on nails, wet pads, other residues and net atmospheric release; removed pre-existing film is separately introduced in that balance.",
        "evidence": [
          {
            "pcr_pointer": "§§6,8 c_coating_balance and c_species",
            "source_ref": "materials:cdfd74aaafdfd250c39b398b094577242d2d32b591780bba3aced2a063811367/solvent-products-and-volatile-releases",
            "locator": "pdf_page 1, section EPA Nail Salons Community Information Sheet, What kinds of air pollutants may come from nail salons?",
            "observation": "The EPA recognises volatile solvent releases from nail products. Product issued cannot automatically be assigned entirely to air when other physical destinations are observed."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Local exhaust and common room ventilation are partitioned by actual covered duty. Captured residue is not an atmospheric flow; station downtime and shared drying are attributed once.",
        "evidence": [
          {
            "pcr_pointer": "§§7–8 a_space and c_meter",
            "source_ref": "materials:cdfd74aaafdfd250c39b398b094577242d2d32b591780bba3aced2a063811367/local-exhaust-dust-and-solvent-waste",
            "locator": "pdf_page 2, section Local exhaust, Minimize Dust and Practice Proper Waste Disposal",
            "observation": "The US EPA identifies exhaust, filing dust, vapours and distinct waste handling. The method requires site-specific exhaust operation and evidence for capture."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "Only the salon's conventional air-dried two-hand manicure is included. Gel curing, pedicure, unrelated care and independent retail transactions stay outside.",
        "evidence": [
          {
            "pcr_pointer": "§§1,2,5",
            "source_ref": "materials:7380b73a36e9189aa5aa80b12d20b5450b7d820753e5c3dde5582884fed88aa8/cpc-97220",
            "locator": "pdf_page 532, section CPC 3.0 97220 Cosmetic treatment, manicuring and pedicuring services, pp. 532–532",
            "observation": "The UN expressly includes manicure and pedicure as distinct routes within this broader cosmetic category and distinguishes health care."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "The ingredient sheet establishes possible speciated solvent identities for its particular base coat. Its ranges are not per-client emissions or a recipe for other products.",
        "evidence": [
          {
            "pcr_pointer": "§§6,8 c_species, 11",
            "source_ref": "materials:6939f571d419edb44c7ab0d22c2982bb563fdf2b8e4e139ae3078875e543ea5f/identified-base-coat-formulation-constituents",
            "locator": "pdf_page 2, section Safety data sheet §3 Composition/information on ingredients",
            "observation": "The manufacturer's US base-coat SDS specifies particular constituents. Site-specific dispensing, product identity and physical destinations are needed for emission calculations."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "The ordinary lacquer dries without a curing lamp. Electricity is assigned to actual reachable processes such as ventilation and tools; no generic gel lamp or verified solvent UUID is assumed.",
        "evidence": [
          {
            "pcr_pointer": "§§4–6 and manifest review_metadata",
            "source_ref": "materials:83d62e9c16f8047a7e98b9552ce0c456720dd5dcf61aa041f37edd33f734e2c4/solvent-lacquer-air-dry",
            "locator": "section OPI Professional Nail Lacquer, What is Nail Lacquer? and Prep",
            "observation": "OPI describes solvent-based lacquer which requires no lamp curing. The method separately measures active equipment and actual downstream treatment."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both languages preserve the two-hand service, in-session removal condition, stable finish, separate retained film and net emissions, and matched inventory protocols.",
        "evidence": [
          {
            "pcr_pointer": "EN/ZH §§1,3,6–9",
            "source_ref": "materials:83d62e9c16f8047a7e98b9552ce0c456720dd5dcf61aa041f37edd33f734e2c4/removal-with-actual-remover",
            "locator": "section OPI Professional Nail Lacquer, How to Remove Glitter Polish",
            "observation": "The manufacturer supplies an actual removal example for a specified existing finish. Neither language generalises it to removal in every appointment or later home care."
          }
        ]
      }
    ]
  }
}
```
