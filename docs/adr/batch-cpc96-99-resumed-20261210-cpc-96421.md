---
title: "Accept batch cpc96-99-resumed-20261210 cpc-96421 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-96421

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using botanical and zoological, glasshouse, nature reserve, garden services. No material title matched these terms. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Operation of public access to a botanical glasshouse garden. Use an admitted visit and separately meter heat, irrigation and circulation against other garden functions. Exclude botanical goods sales, zoological and nature-reserve visits.

Accept narrower from CPC 3.0 96421 to pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.botanical-and-zoological-garden-services (library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/botanical-and-zoological-garden-services).

Author commit (author_commit): 060385963aac8472b20447e089a79e2b58ca53d3; author: /root/author_98000; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/botanical-and-zoological-garden-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "fd305dc0106378a3671b899e34be4db6c9c997de40b22b9ab20353aa6039ae6b",
      "pcr.en-US.md": "610aaaaf7ab5c86c7c5e294259ea290548946349f807d45c32ae76e7b7873ffa",
      "pcr.zh-CN.md": "f093af6b536a84c574652b41351014880104cf7c0790290b61a275119cc077f8",
      "structured.yaml": "82bdeb4f016cf3b14985d752b2f65e8b3480cc594bdc08ee9c689f83d2e007cf"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "060385963aac8472b20447e089a79e2b58ca53d3"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/botanical-and-zoological-garden-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "fd305dc0106378a3671b899e34be4db6c9c997de40b22b9ab20353aa6039ae6b",
      "pcr.en-US.md": "610aaaaf7ab5c86c7c5e294259ea290548946349f807d45c32ae76e7b7873ffa",
      "pcr.zh-CN.md": "f093af6b536a84c574652b41351014880104cf7c0790290b61a275119cc077f8",
      "structured.yaml": "82bdeb4f016cf3b14985d752b2f65e8b3480cc594bdc08ee9c689f83d2e007cf"
    },
    "author_id": "/root/author_98000",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One physically verified visitor episode to a defined, open tropical plant display is counted once, with controlled re-entry, excluded staff and closed routes and bounded duration. A park-wide annual pass, premium tour purchase or failed admission is not an observed greenhouse visit.",
        "evidence": [
          {
            "pcr_pointer": "§§3–4 count_greenhouse_visits and §9 verify_visit_boundary",
            "source_ref": "materials:993cb29006640b7089fd3b8db828baa3b09f597e26d73ab6d08e960bf5a2ac62/whole-site-general-pass",
            "locator": "paragraph General Ticket (Annual Pass)",
            "observation": "Eden describes an annual ticket for multiple Biomes, gardens, events and exhibitions. Its purchase cannot determine whether any given person visited this greenhouse, or how many times."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "The water balance distinguishes external rainwater/mains supply, internal recirculation, storage change, plant/substrate retention, evaporation and transfer to sewer or another verified receiving environment. Measured plant stock and prunings have separate routes; an unexplained residual cannot become an emission.",
        "evidence": [
          {
            "pcr_pointer": "§§4, 6, 8–9 water_stock_fate and verify_water_recipient",
            "source_ref": "materials:3982eb7d5a219d5651f03f38ba80e5fa305a90c7935b6654a4e3215b61373724/rainwater-irrigation-and-humidification",
            "locator": "paragraph Water 20%, lead paragraph, pdf_page 32",
            "observation": "The operator’s 2010/11 report specifically documents rainwater for irrigation and humidification in the Rainforest Biome. The surrounding total includes other uses and water sources and is not a greenhouse water factor."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Heat and electrical auxiliaries are separate. Shared heat follows actual delivery, common distribution losses and all supported zones. Necessary out-of-hours living-display care is retained; independent nursery, education, offices, retail plants and research have separate claims.",
        "evidence": [
          {
            "pcr_pointer": "§7 allocate_delivered_heat and allocate_display_care; §9 verify_plant_beneficiaries",
            "source_ref": "materials:7b34551569f5b91f8bc7a76dd72888b3dc700acda5ff304ac31c49f52bcd4100/geothermal-heat-to-multiple-beneficiaries",
            "locator": "paragraph Growing Point and Geothermal energy, published 22 May 2024",
            "observation": "The operator reports heat delivery to the Biomes, nursery and offices. Those actual joint beneficiaries invalidate charging the entire thermal network to greenhouse visitors."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "The original 96421 is retained for ordinary public access to a designated indoor living botanical display. Independently guided visits, plant sales, zoological gardens, aquariums and reserve operations are outside this narrow method.",
        "evidence": [
          {
            "pcr_pointer": "§§1–2, 5 and 10; manifest.classification_refs",
            "source_ref": "materials:7759456757517c79462055c48f55c1660ee5dafc4d7d3e787b9eae68934dc4ed/cpc-96421",
            "locator": "pdf_page 527, section CPC 3.0 96421 Botanical and zoological garden services, pp. 527–527",
            "observation": "UNSD p.527 includes operation of botanical gardens and access/visiting services as part of a broader class. Outdoor reserves have a separate adjacent code."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "Eden’s public access and historic water evidence establish particular practices in the named facility. The price of a premium tour, facility temperature statements, headline savings and nursery throughput never serve as measured per-visit inventory.",
        "evidence": [
          {
            "pcr_pointer": "§§8–11 verify_comparability, verify_heat_delivery and source limitations",
            "source_ref": "materials:695245df625742ffb82c9cdb3f2bf83f088dd39d277fcb03838929560c536d06/nursery-and-multiple-plant-beneficiaries",
            "locator": "paragraph Growing Point description",
            "observation": "Eden’s Growing Point description identifies a nursery with multiple uses and destinations. Evidence of propagation does not establish the particular display’s share, attendance or environmental burden."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "The study checks actual membrane or glass, installed ventilation, pumps, plant cohorts, irrigation, inputs and measured receiving routes. Twenty exchange identities and the reference product remain explicitly unresolved. Operated hours, useful heat and electrical input cannot be interchanged.",
        "evidence": [
          {
            "pcr_pointer": "§§4, 6 and 8 lifetime_shares and water_stock_fate; manifest.review_metadata.unresolved",
            "source_ref": "materials:40f06ec5a5a4cb34ed99e9629cc35a746664f0c13f6f98899fc214a78d18d07c/biome-etfe-enclosure",
            "locator": "paragraph The Biomes",
            "observation": "The actual Eden enclosure uses ETFE cushions; thus a generic glass fabrication inventory cannot be assigned without a bill of installed materials. The document establishes a technology, not an LCA factor."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both language versions retain actual admission, ordinary display access, out-of-hours living-plant care, all heat beneficiaries and distinct water destinations. The four process cards, twenty protocols, fourteen tables and rule references agree with the projected structure.",
        "evidence": [
          {
            "pcr_pointer": "Both texts §§3, 6–9 and bilingual/scope evidence",
            "source_ref": "materials:993cb29006640b7089fd3b8db828baa3b09f597e26d73ab6d08e960bf5a2ac62/premium-rainforest-is-separate",
            "locator": "paragraph Tours and Experiences: Premium Rainforest Experience",
            "observation": "The operator sells a premium guided experience in addition to admission. Both texts preserve this boundary and require separately evidenced access to include the ordinary visit."
          }
        ]
      }
    ]
  }
}
```
