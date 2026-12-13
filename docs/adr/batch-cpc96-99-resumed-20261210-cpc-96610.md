---
title: "Accept batch cpc96-99-resumed-20261210 cpc-96610 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-96610

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using services of athletes, sports event promotion, advertising services, sports clubs. Adjacent material titles include Other advertising services. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: An individual self-employed athlete fulfilling a paid competitive race appearance as an athlete. Model travel, attributable equipment and training allocations per documented engagement; distinguish competing from sponsorship advertising, coaching and event organization.

Accept narrower from CPC 3.0 96610 to pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.services-of-athletes (library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/services-of-athletes).

Author commit (author_commit): 6e9c156d9c6867766677bcae40054d3c6c0f4509; author: /root/author_98000; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/services-of-athletes",
    "workspace": "current",
    "files": {
      "manifest.yaml": "6415fe5d05c75c43e32009555019c0701b99ae009aad05dc4f36069b92337175",
      "pcr.en-US.md": "901ea1fab7498e462db5b45bac88aabd6b8f1e20e815bef8bd74004b64befc3f",
      "pcr.zh-CN.md": "44b01c27b72cc12668a1bc319e719cf2778f2b9d50be29aad1a152467c6cafd0",
      "structured.yaml": "1d2d2c3cc285379377b79aebf4a76317524c154233d06ea9e11b4acb9c76e506"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "6e9c156d9c6867766677bcae40054d3c6c0f4509"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/services-of-athletes",
    "workspace": "current",
    "files": {
      "manifest.yaml": "6415fe5d05c75c43e32009555019c0701b99ae009aad05dc4f36069b92337175",
      "pcr.en-US.md": "901ea1fab7498e462db5b45bac88aabd6b8f1e20e815bef8bd74004b64befc3f",
      "pcr.zh-CN.md": "44b01c27b72cc12668a1bc319e719cf2778f2b9d50be29aad1a152467c6cafd0",
      "structured.yaml": "1d2d2c3cc285379377b79aebf4a76317524c154233d06ea9e11b4acb9c76e506"
    },
    "author_id": "/root/author_98000",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One actually started, contractually fulfilled and accepted competitive appearance is counted. DNS and a cancellation payment produce no output, and DNF depends on actual conditions and acceptance.",
        "evidence": [
          {
            "pcr_pointer": "§§3,8 calculate_delivered_count",
            "source_ref": "materials:e913ca97f89a587d3bf5dbbcc352361508602eb01b2710ceeb43ae66a7df22eb/fees-and-cancellation",
            "locator": "paragraph Payment of Appearance Money",
            "observation": "Run Ottawa separates agreements on appearance from bonuses, no-start and cancellation provisions. Payment alone is not evidence of performing this athletic service."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "The operational inventory closes supplies, drinking water, actual use, returned stocks and separately collected packaging. Clothing and shoes remain assets through measured use and transfer.",
        "evidence": [
          {
            "pcr_pointer": "§§6,8 reconcile_supplies_and_waste, share_actual_asset_life",
            "source_ref": "materials:4b1b115e8de7a00c7ad67733900f15da535a50f6c39b7ce2aa3b42cfb4197b1c/verified-technical-meeting-and-refreshments",
            "locator": "paragraph §§12.3–12.5 Technical Meeting, pdf_page 12",
            "observation": "The historical World Athletics provisions cover kit checks and separately identifiable athlete refreshments. They identify actual physical items with no assumed consumption or retirement."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Event-specific training facilities, race and training shoe duty, shared accommodation and transport use physical duty and actual journeys, including jointly supplied inputs only once.",
        "evidence": [
          {
            "pcr_pointer": "§§7–8 reconcile_duty_pools, share_actual_asset_life",
            "source_ref": "materials:e913ca97f89a587d3bf5dbbcc352361508602eb01b2710ceeb43ae66a7df22eb/actual-travel-and-reimbursement",
            "locator": "paragraph Booking & payment of travel",
            "observation": "The organiser can reimburse travel that the athlete or agent has booked. A reimbursement therefore does not justify a second physical trip."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "The individual provider must act on their own account in actual competition; salaried performances, prize-only entrants, coaching and promotional appearances are outside this sporting contract.",
        "evidence": [
          {
            "pcr_pointer": "§§1,2,5",
            "source_ref": "materials:7380b73a36e9189aa5aa80b12d20b5450b7d820753e5c3dde5582884fed88aa8/cpc-96610",
            "locator": "pdf_page 528, section CPC 3.0 96610 Services of athletes, pp. 528–528",
            "observation": "CPC identifies individual athletes acting on their own account. Provider independence requires separate evidence and cannot be inferred from a ranking."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "Historical rules, a 2026 race occurrence and a later intake or payment policy serve separate evidentiary roles. No named participant's fee or intensity is inferred.",
        "evidence": [
          {
            "pcr_pointer": "§§1,11 ottawa-2026-marathon, ottawa-elite-info",
            "source_ref": "materials:2f05e73bedf9320ddbd565120d614efadaaf2a39f04c6d6e0a0151f683540824/actual-elite-event",
            "locator": "paragraph 24 May release, elite marathon and route",
            "observation": "The May 2026 organiser report confirms the elite event happened; it does not identify a particular competitor's contractual status, commercial terms or equipment-use factors."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "The inventory separates athlete, buyer and intermediary obligations, distinct travel modes and actual equipment. Unverified specific flows remain disclosed.",
        "evidence": [
          {
            "pcr_pointer": "§§5–8 boundary_financial_records, manifest review_metadata",
            "source_ref": "materials:4b1b115e8de7a00c7ad67733900f15da535a50f6c39b7ce2aa3b42cfb4197b1c/verified-written-elite-contract",
            "locator": "paragraph §§6.4–6.5 Appearance negotiations, pdf_page 9",
            "observation": "The World Athletics source explicitly identifies signed terms, expense reimbursement, appearance fees and prizes as distinguishable obligations."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both versions require the same single accepted sporting appearance and separate sponsored media work, race-specific travel and transfers; the 18 exchanges and protocols correspond.",
        "evidence": [
          {
            "pcr_pointer": "EN/ZH §§1,3,6–9",
            "source_ref": "materials:ab8199fec9dc3145d36b0cc776d7733e42b6502000ad4d4049f0911c0a8b7d91/race-versus-media-obligations",
            "locator": "paragraph Expectations of an Athlete Visiting Run Ottawa",
            "observation": "The organiser distinguishes primary racing and ancillary media expectations. Both renderings require demonstrable separation for a bundled assignment."
          }
        ]
      }
    ]
  }
}
```
