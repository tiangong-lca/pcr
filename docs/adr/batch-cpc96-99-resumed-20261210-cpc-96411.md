---
title: "Accept batch cpc96-99-resumed-20261210 cpc-96411 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-96411

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using museum services, historical sites, art gallery, conservation services. No material title matched these terms. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Visitor access to a permanent indoor collection in a museum outside a historical-site attraction. Measure one admitted visit and actual site/collection-preservation allocations without selling artwork or assigning all shared building load to attendance.

Accept narrower from CPC 3.0 96411 to pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.museum-services-except-for-historical-sites-and-buildings (library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/museum-services-except-for-historical-sites-and-buildings).

Author commit (author_commit): cf7a0e32c70465e1cd53be4dd59541b6628f360a; author: /root/author_96111; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/museum-services-except-for-historical-sites-and-buildings",
    "workspace": "current",
    "files": {
      "manifest.yaml": "1fbbbb6fd4a743ab01ff85c0194c857cd56e8995ae2316ec28ba017f10734dd6",
      "pcr.en-US.md": "5bfdaab2c6c0820ff967db1669efff824de51e4254f42d8b136df740de831e1d",
      "pcr.zh-CN.md": "e3ebfbf243cf5cfa2f7373fcdbe6311832315edf9c1a0c351e86e9ca60925aa1",
      "structured.yaml": "d7830de8324afb2538a3e833b11ea1bcbde73afa233963681f43801d536a9c38"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "cf7a0e32c70465e1cd53be4dd59541b6628f360a"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/museum-services-except-for-historical-sites-and-buildings",
    "workspace": "current",
    "files": {
      "manifest.yaml": "1fbbbb6fd4a743ab01ff85c0194c857cd56e8995ae2316ec28ba017f10734dd6",
      "pcr.en-US.md": "5bfdaab2c6c0820ff967db1669efff824de51e4254f42d8b136df740de831e1d",
      "pcr.zh-CN.md": "e3ebfbf243cf5cfa2f7373fcdbe6311832315edf9c1a0c351e86e9ca60925aa1",
      "structured.yaml": "d7830de8324afb2538a3e833b11ea1bcbde73afa233963681f43801d536a9c38"
    },
    "author_id": "/root/author_96111",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One visit is a unique physical episode with actual access to an open permanent gallery. It is independent of ticket price or a reserved entry. Mixed visits can count once when access is evidenced; duplicate galleries, temporary-only admissions and an unverified historic-building visit cannot enter the denominator.",
        "evidence": [
          {
            "pcr_pointer": "§§3–4 and §8 c_denominator",
            "source_ref": "materials:8eb205c9990295c8e836caafe30dfcf8986f9a0b237464ef5bf70246bfea3596/temporary-only-window",
            "locator": "section Opening Hours, Wednesday evenings",
            "observation": "The Montreal Museum of Fine Arts publishes a time window for temporary-exhibition admission while the permanent collection is closed. A ticket or general entry alone cannot establish this reference service."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Water inputs and treatment are reconciled with losses, storage or reuse; disposal of printed guides is measured separately from issue, stock and return. Matched direct boiler emissions and the provider inventory are counted once. At zero eligible visits, physical use remains reportable without a per-visit intensity.",
        "evidence": [
          {
            "pcr_pointer": "§§6–8 c_water_paper, c_heat_electricity and c_denominator",
            "source_ref": "materials:97debae6c53a63854acb5dccd0fe160e6a1d55021ba051a8b73adc3fe9302849/metered-water-and-disposal",
            "locator": "pdf_page 30, printed_page 27, section Waste and finite resources and footnotes",
            "observation": "Tate reports water and waste at institutional or grouped-site scope. The figures do not identify water consumed or guide waste produced by the particular permanent-collection visit."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "The method first separates dedicated circuits and zones. It tests conservation/climate baseload against visitor-driven increments and the claims of storage, loan, archive and other beneficiaries, including during closed periods. Building and display-case shares use actual life and avoid double allocation.",
        "evidence": [
          {
            "pcr_pointer": "§7 a_climate and a_space_meter; §8 c_life",
            "source_ref": "materials:67d1866ea1baa0b8bfac79e49150c3e4a2b7ec9b369bc21d92bf8a6e1f1f34ef/climate-all-beneficiaries",
            "locator": "pdf_page 14, printed_page 14, section 6.1 Climate control",
            "observation": "The Canadian Conservation Institute covers rooms in which objects are displayed, used and stored. All three functional uses can require environmental control independently of public attendance."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "The narrower original 96411 concerns operating indoor permanent-collection access. Cases that cannot separate viewing a building or historic attraction from collection display are held or excluded. Louvre is used for movement and counting observations only, not to widen the scope.",
        "evidence": [
          {
            "pcr_pointer": "§§1–2, 5 and 9 v_visits; manifest.classification_refs",
            "source_ref": "materials:7759456757517c79462055c48f55c1660ee5dafc4d7d3e787b9eae68934dc4ed/cpc-96411",
            "locator": "pdf_page 527, section CPC 3.0 96411 Museum services except for historical sites and buildings, pp. 527–527",
            "observation": "UNSD includes display services of art, science, technology and historical collections while distinguishing historical site and building services."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "MMFA establishes the actual permanent-gallery offering; the Louvre study informs route sampling with explicit limitations; Tate-wide visitor and energy numbers do not establish eligible visits, dwelling times or site intensities. The denominator requires joint observation rather than independent guessed percentages.",
        "evidence": [
          {
            "pcr_pointer": "§§8–11 c_denominator, v_compare and source use",
            "source_ref": "materials:9de6593c3c292f403ac61d5635d916174e8a1424ce57f25a055eb0ab3544c659/permanent-galleries-open",
            "locator": "section Resumption of free admission the first Sunday of every month!",
            "observation": "The October 2021 MMFA notice identifies the reopening of named permanent collection galleries under a specific free-admission arrangement. It establishes the service without claiming measured gallery visits."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "Display and access electricity are disjoint, purchased gas and direct combustion are separately qualified, and case life and guide supplies have explicit physical bases. Ten exchanges and the reference-product identity remain unverified in the public lookup; no apparent title match becomes a UUID.",
        "evidence": [
          {
            "pcr_pointer": "§§4, 6 and 8 c_heat_electricity, c_life; manifest.review_metadata.unresolved",
            "source_ref": "materials:67d1866ea1baa0b8bfac79e49150c3e4a2b7ec9b369bc21d92bf8a6e1f1f34ef/sensor-and-filtration-zones",
            "locator": "pdf_page 16, printed_page 16–17, section 6.2 Sensors and 6.3 Filtration and ventilation, PDF pp. 16–17",
            "observation": "The CCI guidance calls for in-space observation rather than relying only on a return-air reading. It supports matched spatial measurements; it does not prescribe an energy factor for this site."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both texts preserve actual access, temporary-only exclusion, uncertain shared visits, one denominator across utilities and waste, and the portion of conservation load legitimately continuing during closure. Reviewed corresponding rules, ten inventory cards and fourteen tables in each language.",
        "evidence": [
          {
            "pcr_pointer": "Both texts §§3, 6–9 and the independent bilingual projection",
            "source_ref": "materials:dfaaff7ae0613392b36e2e81fff2a2199a61606c3f129fc63ceece7bcd13193d/presence-and-sampling-limits",
            "locator": "pdf_page 4, section Section 2, presence vs engagement and sample bias across PDF pp. 4–5",
            "observation": "The Louvre research explicitly discusses visitor observations and sample coverage. Neither language treats a sampled signal as proof of engagement, a ticket as a visit, or a single museum statistic as a sector-wide parameter."
          }
        ]
      }
    ]
  }
}
```
