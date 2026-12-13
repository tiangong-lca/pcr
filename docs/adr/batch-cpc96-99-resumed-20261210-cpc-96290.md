---
title: "Accept batch cpc96-99-resumed-20261210 cpc-96290 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-96290

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using live entertainment services, lighting design, lighting equipment, performing arts facility. Adjacent material titles include Toll manufacture of table luminaires from customer-owned glass bottles. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Contract operation of stage lighting equipment for a live theatre performance, through cue delivery and strike. Distinguish operator-led service and power custody from equipment rental, lighting design or whole-event presentation.

Accept narrower from CPC 3.0 96290 to pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.other-performing-arts-and-live-entertainment-services (library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/other-performing-arts-and-live-entertainment-services).

Author commit (author_commit): 1c1af5ab32d24b888362d3b3cff83a6a63633338; author: /root/author_96111; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/other-performing-arts-and-live-entertainment-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "9de1a723953cac4a43fdb6e4bf8f7a64c6e3435d3000aa425f1ff7e1d9908ce9",
      "pcr.en-US.md": "5e3db34d9d31ca35dfead1c1ecabb41d8032c6d44bdd472b044fb0bed11cdbbc",
      "pcr.zh-CN.md": "46f32dbbe6dd454417beecbeb1b1c11afb5d9c02caed68268ecac2ef24339423",
      "structured.yaml": "9c6bb62387fe1efce0b02e803ffa40caf70d8c44a1b208a56dab0349f63028ff"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "1c1af5ab32d24b888362d3b3cff83a6a63633338"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/other-performing-arts-and-live-entertainment-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "9de1a723953cac4a43fdb6e4bf8f7a64c6e3435d3000aa425f1ff7e1d9908ce9",
      "pcr.en-US.md": "5e3db34d9d31ca35dfead1c1ecabb41d8032c6d44bdd472b044fb0bed11cdbbc",
      "pcr.zh-CN.md": "46f32dbbe6dd454417beecbeb1b1c11afb5d9c02caed68268ecac2ef24339423",
      "structured.yaml": "9c6bb62387fe1efce0b02e803ffa40caf70d8c44a1b208a56dab0349f63028ff"
    },
    "author_id": "/root/author_96111",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One item closes only with the live show, execution of agreed cues or approved changes, actual handoff and contracted strike/restore/sign-off. Separate performances in a run require separate execution records.",
        "evidence": [
          {
            "pcr_pointer": "§§3, 8–9 c_service and v_gate",
            "source_ref": "materials:4ce89674bd679303d9f59d76e3e96cbcc57a18f6215aab69f1e31d5a3581b5b4/lighting-operator-contract",
            "locator": "pdf_page 1, section Lighting operator",
            "observation": "Massey’s operator duties include set, operate and strike and restoring both house hang and console patch after the contract. The staffing description gives no count of an accepted show."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Actual powered phases include test, rehearsal, intermission and reset. Disjoint meters or measured W times h divided by 1000 establish kWh; a reusable rig and a failed fitting are accounted for by duty, return, repair or a documented end-of-life route.",
        "evidence": [
          {
            "pcr_pointer": "§§6–8 c_power, c_equipment and c_logistics",
            "source_ref": "materials:8e939ea5e9df435fc7d333ed2d08c99ad8c259fdae5b7848bb7f1f9a651511ab/house-and-rented-kit",
            "locator": "section Where do we store the lighting / Do we rent out or borrow lighting for shows too?",
            "observation": "Lyceum distinguishes stock kept at the theatre from equipment hired from external suppliers, requiring different custody and return paths."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "First use exclusive lighting circuit loads, then an all-beneficiary share of the residual. Combined technical orders require physical subdivision; a shared lighting/video desk or already covered transport is counted once.",
        "evidence": [
          {
            "pcr_pointer": "§7 a_subdivide, a_shared, a_life; §8 c_power",
            "source_ref": "materials:ef5258b5322ecabae3c4bc21f18f284e81e50d044ebfe789df384ea68bf6b100/mixed-supplier-scope",
            "locator": "section John Barrowman UK Tour, technical production overview",
            "observation": "Adlib supplied lighting, projection and audio on a tour. Its bundled case cannot establish one stand-alone lighting order or support attributing every component to lighting."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "The original 96290 is a narrower relation to a single theatrical lighting operator’s delivered service. Designer credit, dry hire, general house power and a whole presentation are separately defined.",
        "evidence": [
          {
            "pcr_pointer": "§§1–2, 5, 9–10 and manifest.classification_refs",
            "source_ref": "materials:7759456757517c79462055c48f55c1660ee5dafc4d7d3e787b9eae68934dc4ed/cpc-96290",
            "locator": "pdf_page 526, section CPC 3.0 96290 Other performing arts and live entertainment services, pp. 526–526",
            "observation": "UNSD p.526 expressly includes operation of lighting and sound equipment for performing arts as ancillary entertainment services."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "Massey staffing rates demonstrate distinct contractual roles, Lyceum demonstrates actual house practice and Adlib documents a bundled tour. The method does not infer contract acceptance, staff hours, kWh or transferable cue intensities from these sources.",
        "evidence": [
          {
            "pcr_pointer": "§§8–11 dq_operated, dq_comparable, source limitations",
            "source_ref": "materials:edc9c60b10e788d786dc0ec3265a1edd83a17b8304a3548da1b00cfb1f87ef84/separate-lighting-staff",
            "locator": "pdf_page 4, section Staff Charges, Technical Staff",
            "observation": "The theatre rate sheet itemizes Head LX/Lighting technical staff and rate bands. These are commercial terms, with no measured physical demand."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "Console, moving-head and fixed fixtures, operator/house electricity, kit freight and actual discarded LEDs have different inventory identities. Eight exchange IDs and the reference-product gap remain expressly unresolved; electrical duty is measured by operating state.",
        "evidence": [
          {
            "pcr_pointer": "§§4, 6, 8–9 c_equipment and v_use",
            "source_ref": "materials:ef5258b5322ecabae3c4bc21f18f284e81e50d044ebfe789df384ea68bf6b100/preparation-and-live-control",
            "locator": "section Glorious Lighting",
            "observation": "The technical supplier documents live lighting control, programmed cue stacks and a backup console alongside video. It supplies configuration evidence rather than verified public database IDs or per-show kWh."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Compared the operator's role, cue-call handoff, reconciling cancellations, full return and power conversion in both languages. Fourteen tables each carry identical rule IDs and eight linked exchanges; Chinese preserves the lighting share of combined technical jobs.",
        "evidence": [
          {
            "pcr_pointer": "Both texts §§3, 6–9 and bilingual projection",
            "source_ref": "materials:8e939ea5e9df435fc7d333ed2d08c99ad8c259fdae5b7848bb7f1f9a651511ab/desk-cue-execution",
            "locator": "section Talk me through how to read a lighting chart / rig sheet and Talk me through a lighting desk",
            "observation": "Lyceum distinguishes the deputy stage manager calling GO from the board operator triggering the programmed lighting state. Both renderings preserve this division."
          }
        ]
      }
    ]
  }
}
```
