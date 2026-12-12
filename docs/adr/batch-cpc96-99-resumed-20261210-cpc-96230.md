---
title: "Accept batch cpc96-99-resumed-20261210 cpc-96230 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-96230

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using performing arts facility, concert hall, sports facility, building operation. No material title matched these terms. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Operating an existing indoor concert hall for a booked live concert with a defined occupied hall-hour. Model opening, building services, standby, and turnaround. Separate promoter, hired performers and equipment already metered by a client.

Accept narrower from CPC 3.0 96230 to pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.performing-arts-facility-operation-services (library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/performing-arts-facility-operation-services).

Author commit (author_commit): ac83caebad2311772d22ec3833ab16874ae81fe0; author: /root/author_98000; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/performing-arts-facility-operation-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "74bb88b6fcd9fa01c43d80b6716fbc1a820c52929bbc8e7235526558df209b2d",
      "pcr.en-US.md": "d582f16741a598132e28de12327dae19fc12b44039e2246d1bc39e3ec1dd30be",
      "pcr.zh-CN.md": "1c5937bd9d7da2fcd99cd230c0209dafb9ede3025109a80f4af1f43777dbf37a",
      "structured.yaml": "16da304db584fd4d1ca38c55e8a15ddcbde3906d5fcaf70f8c12f6b29fd07b2f"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "ac83caebad2311772d22ec3833ab16874ae81fe0"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/performing-arts-facility-operation-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "74bb88b6fcd9fa01c43d80b6716fbc1a820c52929bbc8e7235526558df209b2d",
      "pcr.en-US.md": "d582f16741a598132e28de12327dae19fc12b44039e2246d1bc39e3ec1dd30be",
      "pcr.zh-CN.md": "1c5937bd9d7da2fcd99cd230c0209dafb9ede3025109a80f4af1f43777dbf37a",
      "structured.yaml": "16da304db584fd4d1ca38c55e8a15ddcbde3906d5fcaf70f8c12f6b29fd07b2f"
    },
    "author_id": "/root/author_98000",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "A fractional occupied hall-hour requires actual audience presence and agreed service availability. Eligible nonoverlapping minutes are divided by 60 once; prep, completed-empty bookings, rehearsals and reset add attributable burden without adding hours. Booking price and capacity supply no denominator.",
        "evidence": [
          {
            "pcr_pointer": "§§3–4 occupied_service_duration and §8 occupied_hours",
            "source_ref": "materials:422636277c653ddad2aa7ea8fd33c3bb707f9652bb82ea2c96038414f07c75d1/booking-and-timings",
            "locator": "paragraph Securing your booking",
            "observation": "The hall operator documents contract, confirmation and event timing requirements. Actual occupancy and fulfilment must be recorded separately from booked time."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Measured sources of grid/PV, ventilation and process duties are separated from output hours. Water, cleaning, wastewater and waste treatment track distinct input, transfer, storage and loss paths; refuse bought by attendees is not classified as purchased detergent.",
        "evidence": [
          {
            "pcr_pointer": "§§4,6 and 8 cleaning_quantity_basis and keep_sources_separate",
            "source_ref": "materials:8a3be4489caa4d8d32bae969ea197db803bf8b79e503b011a8ca065535ce3a99/subhourly-metering-and-events",
            "locator": "paragraph Section 3 Methodology, Figure 6 and adjacent text, pdf_page 3",
            "observation": "The Hamburg study matched building observations, interval meter data and theatre event activity for a specific site. It supports data collection, without supplying site-independent flows."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Direct circuits, venue-provided or client-paid supplies, common residuals and end-of-life coverage are partitioned before division by H. Physical shares consider other rooms, concessions and compatible occupied and idle services. The corrected capital rule binds the actual air_handler_asset row.",
        "evidence": [
          {
            "pcr_pointer": "§7 allocate_facility, allocate_client_scope and §8 shared_life_share",
            "source_ref": "materials:96d7297a6036839b414ca1d179eb9d7de5553d4e24f90b2bf55b8ab0925dd815/pef-subdivision-and-physical-relationships",
            "locator": "paragraph Annex I §4.5 decision hierarchy; PDF pp.87–88, pdf_page 87",
            "observation": "Annex I §4.5 gives the physical subdivision and allocation hierarchy for jointly delivered services. Nothing in the original supports a split by invoice, seat count alone or a fixed percentage of the centre."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "Indoor concert hall operation is a narrower instance of the retained 96230. The texts separate the promoter, artist and production services, standalone technical operator, sports arenas and a lease without operation.",
        "evidence": [
          {
            "pcr_pointer": "§§1–2, 5 and 10; manifest.classification_refs",
            "source_ref": "materials:7759456757517c79462055c48f55c1660ee5dafc4d7d3e787b9eae68934dc4ed/cpc-96230",
            "locator": "pdf_page 525, section CPC 3.0 96230 Performing arts facility operation services, pp. 525–525",
            "observation": "UNSD p.525 names concert halls and theatres and excludes mixed-use sports stadiums and arenas; the adjacent official paragraphs separately assign concert promotion and presentation."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "Glasgow hire and annual review support actual hall service and equipment, not a transferable energy per hour. The procurement is a BMS replacement and the Hamburg measurements are a different building. No capital cost, yearly utilization or room capacity is used as per-hour consumption.",
        "evidence": [
          {
            "pcr_pointer": "§§8–11 quality_measurement, verify_comparability and data sources",
            "source_ref": "materials:817ef39fb7e1a7f18b851e733c8f93a06f8d932127d0ed557f66878783d36ba7/reported-operation-and-assets",
            "locator": "paragraph Shaping Glasgow's cultural future",
            "observation": "The actual annual review lists PA, solar and LED improvements and counts rehearsal days among use. Its whole-venue usage therefore cannot establish audience-occupied concert hours or measured resource intensity."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "Real venue air handling and control, physical heat purchases, on-site gas and direct fossil emissions have disjoint branches. Separate immutable TianGong XMLs confirm Duration and the time group containing h. Twenty-two exchange IDs and the reference product remain unconfirmed by the live catalog and are recorded explicitly.",
        "evidence": [
          {
            "pcr_pointer": "§§3–4, 6 and 8 keep_sources_separate; manifest.review_metadata.unresolved",
            "source_ref": "materials:87165311cb345ea98985ac0fc7d82de86aff09226e34a5ee5211abcb7e735473/existing-bms-and-ahus",
            "locator": "paragraph Contract award notice SEP459301, section II.2.4",
            "observation": "The award describes the legacy BMS and drives for installed air-handling units. Its equipment count does not measure energy. The original support XMLs and verified hashes are recorded in evidence/96230/reference-support.json."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both texts retain first-to-last actual occupancy with empty gaps removed, the positive fractional-hour basis, all-beneficiary facility allocation and separate technical operators. The independent review read eleven original fragments. Four process cards and 22 protocols align; the repaired capital rule has the same valid scope in each language.",
        "evidence": [
          {
            "pcr_pointer": "Both renderings §§3, 6–9; structured projection and independent scope-links.json",
            "source_ref": "materials:422636277c653ddad2aa7ea8fd33c3bb707f9652bb82ea2c96038414f07c75d1/concert-kit-and-separate-operators",
            "locator": "paragraph Catering and Equipment for Concert Hire",
            "observation": "The operator separates bars run by another provider and concert-specific equipment or engineering packages. Both renderings require actual contractual and metered scope before attribution."
          }
        ]
      }
    ]
  }
}
```
