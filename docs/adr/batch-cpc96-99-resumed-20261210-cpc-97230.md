---
title: "Accept batch cpc96-99-resumed-20261210 cpc-97230 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-97230

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using physical well-being, sauna, health care, sports facility. No material title matched these terms. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Non-medical access to a shared electrically heated dry sauna. Reconcile participant visits, preheat, standby, ventilation and cleaning at documented operating conditions, excluding steam baths, clinical treatment and separately sold services.

Accept narrower from CPC 3.0 97230 to pcr.community-social-and-personal-services.other-services.physical-well-being-services (library/pcrs/community-social-and-personal-services/other-services/physical-well-being-services).

Author commit (author_commit): 54a956c288365e318f770d69903e6841f438b53a; author: /root/author_97110; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/other-services/physical-well-being-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "b50e9a9df96b2f1ad07a611f8cd03f1a94b01f4ac0fe9dc5e4c86209056e4739",
      "pcr.en-US.md": "b4cb478c8753ce37d839407b0b128869aab1618d308867136d4575b05ce9ee61",
      "pcr.zh-CN.md": "b68c1072c17520a1dba08830af662093c3cbaf79718bc386861d739b1ee0da32",
      "structured.yaml": "1c3ff9cf3b5bb7f9828870a91af2002ebca59986b5d7072b45fb7d9a16e2cfa2"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "54a956c288365e318f770d69903e6841f438b53a"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/other-services/physical-well-being-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "b50e9a9df96b2f1ad07a611f8cd03f1a94b01f4ac0fe9dc5e4c86209056e4739",
      "pcr.en-US.md": "b4cb478c8753ce37d839407b0b128869aab1618d308867136d4575b05ce9ee61",
      "pcr.zh-CN.md": "b68c1072c17520a1dba08830af662093c3cbaf79718bc386861d739b1ee0da32",
      "structured.yaml": "1c3ff9cf3b5bb7f9828870a91af2002ebca59986b5d7072b45fb7d9a16e2cfa2"
    },
    "author_id": "/root/author_97110",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One person completing a visit to the specified electric dry room is counted. Multiple rounds or use of an aquatics pass do not multiply visits; occupied minutes are retained separately.",
        "evidence": [
          {
            "pcr_pointer": "§§1,3,8–9",
            "source_ref": "materials:4296eb6a9701946eac1c288d82ddc66d0b8c57138e58ab558443df972fdf2d52/aquatics-admission-fee-architecture",
            "locator": "section Fees effective January 5, 2026, Swimming and pass eligibility, retained lines 104–123",
            "observation": "The public facility has shared access tariffs. Payment and pass records alone do not identify a dry-room visit."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Incoming and outgoing water and heat, retained or discharged quantities and actual cleaning and equipment changes are separately accounted. The shower water and its heating service have separate compatible units.",
        "evidence": [
          {
            "pcr_pointer": "§§6,8 balance_water_thermal_and_care",
            "source_ref": "materials:5756f6fb52829e5fa9ce7531ecc51c0d255870548b15f5a3cd9973293b2a4c70/facility-cleaning-and-shower-shared-use",
            "locator": "section Keep it clean and safe; No sipping or snacking, retained lines 101–104",
            "observation": "The facility's public rules identify shared shower and facility-cleaning functions. These are allocated on actual use rather than assigning all water or drainage to sauna visits."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Disjoint metering separates resistance heating, ventilation, lights and common loads. Idle, preheat, occupied and shutdown periods are retained in the supporting cohort.",
        "evidence": [
          {
            "pcr_pointer": "§§4,7,8",
            "source_ref": "materials:5f0224d99c74b4704864c1fe1c347585a9b5b7cbca1606b09d8a38271336e4c9/thermostat-electrical-duty",
            "locator": "section FAQ 1–2, energy transfer and heating duty, retained visible lines 29–35",
            "observation": "The manufacturer explains the difference between heating up and thermostat-controlled cycles. Nameplate power multiplied by opening time is not a general energy measure."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "Shared non-medical electric dry sauna access is a narrower physical well-being service. Separate steam rooms, pools, smoke-fired saunas and private hire are excluded.",
        "evidence": [
          {
            "pcr_pointer": "§§1,2,5",
            "source_ref": "materials:7380b73a36e9189aa5aa80b12d20b5450b7d820753e5c3dde5582884fed88aa8/cpc-97230",
            "locator": "pdf_page 532, section CPC 3.0 97230 Physical well-being services, pp. 532–532",
            "observation": "The UN includes sauna and steam bath services. The selected route is a distinct dry sauna provided under operator-documented electric and humidity conditions."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "Site and supplier facts are time- and site-specific: Delbrook's status, another facility's heater outage and a professional model rating are not combined into a claimed installation or energy factor.",
        "evidence": [
          {
            "pcr_pointer": "§§1,8,11",
            "source_ref": "materials:4f7fd2bba06768492e257d89b6c5cc0d05cb416ca718bc740514ba67894a9680/independent-delbrook-sauna-state",
            "locator": "section Delbrook hot tub closure and continuing use of other facilities, retained lines 90–91",
            "observation": "The municipal notice records the sauna operating independently of a hot-tub closure. It does not describe the installed heater rating or daily kWh."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "Electrical elements and separate dry and steam facilities have direct operational evidence. Conditional heater replacements, stones, cleaning and wastewater require actual dates, supplies and receivers.",
        "evidence": [
          {
            "pcr_pointer": "§§5–9; manifest review_metadata",
            "source_ref": "materials:5756f6fb52829e5fa9ce7531ecc51c0d255870548b15f5a3cd9973293b2a4c70/actual-electric-dry-use",
            "locator": "section Respect the equipment; aquatic use rules, retained lines 99–101",
            "observation": "The North Vancouver operator explicitly identifies electric elements and dry saunas without water being poured on the rocks, supporting this technical branch."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "The Chinese and English records preserve actual dry-room use, the exclusion of neighbouring steam rooms, whole-visit counting, separate thermal states and all 18 exchanges.",
        "evidence": [
          {
            "pcr_pointer": "EN/ZH §§1,3,6–9",
            "source_ref": "materials:0e83649d7b82612d5cf7ded9034e1471a8b2fa34818337851feeda944e761adb/separate-dry-and-steam-rooms",
            "locator": "section Facility amenities table, Dry sauna and Steam room rows with column header as in preceding fragment, retained lines 172–181",
            "observation": "The named facility lists a dry sauna separately from its steam room. Both renderings require that separation throughout physical allocation and output counting."
          }
        ]
      }
    ]
  }
}
```
