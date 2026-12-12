---
title: "Accept batch cpc96-99-resumed-20261210 cpc-96140 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-96140

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using motion picture distribution, projection services, distribution rights, audiovisual originals. No material title matched these terms. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Distributor service granting an exhibitor time- and territory-bounded theatrical screening access to one title, including delivery or activation of exhibition material. Distinguish distributor transactions from producer copyright licensing and cinema operation.

Accept narrower from CPC 3.0 96140 to pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.motion-picture-videotape-and-television-programme-distribution-services (library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/motion-picture-videotape-and-television-programme-distribution-services).

Author commit (author_commit): 00e83aa097ad5dd374b165912b608018ed699a97; author: /root/author_97110; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/motion-picture-videotape-and-television-programme-distribution-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "c891b5fcf117b2e180cc52c65b6b7bf02495b36c759fb300e06f0060110a08e7",
      "pcr.en-US.md": "899fd6e4e08b9fdfdf2e2d4997497356e86eab640d1aa6105d297617bad0c588",
      "pcr.zh-CN.md": "3fcb8e66fcbdb87828f1eb7b15fea4553e1785adeb775893f65bfcb5d3f14343",
      "structured.yaml": "0b46cc843c99ca5c319e76fa8c205ee1f42264e72c9afe38c4b4c8b209368d9b"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "00e83aa097ad5dd374b165912b608018ed699a97"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/motion-picture-videotape-and-television-programme-distribution-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "c891b5fcf117b2e180cc52c65b6b7bf02495b36c759fb300e06f0060110a08e7",
      "pcr.en-US.md": "899fd6e4e08b9fdfdf2e2d4997497356e86eab640d1aa6105d297617bad0c588",
      "pcr.zh-CN.md": "3fcb8e66fcbdb87828f1eb7b15fea4553e1785adeb775893f65bfcb5d3f14343",
      "structured.yaml": "0b46cc843c99ca5c319e76fa8c205ee1f42264e72c9afe38c4b4c8b209368d9b"
    },
    "author_id": "/root/author_97110",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "The unit is a contractual title/composition, site and time-window booking with an effective grant and verified usable electronic handover. Screens, device keys, retransmissions and actual screenings do not increase the booking count.",
        "evidence": [
          {
            "pcr_pointer": "§§2–4 booking_quantity and validate_service_gate",
            "source_ref": "materials:b9afcfd4fc39135aeb0c6d2127f4b6450599309d98b10f925fb620ba287047ad/booking-grant",
            "locator": "section Outbound terms opening and §1 Rights, retained visible lines 16–57",
            "observation": "The distributor's Deal Memo records the actual licensee and commercial exhibition terms. The PCR requires this authority along with delivery and readiness at the contracted venue."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Replacements, retries and cancelled attempts remain in the activity ledger while work in progress is carried to a matching closed cohort. An existing DCP is held in custody. One staged copy, repeated receiver transfers and actual retired equipment have different accounting units.",
        "evidence": [
          {
            "pcr_pointer": "§§5–8 attempts_and_lifecycle, transport_and_storage, cp_booking",
            "source_ref": "materials:0bae5d537d972cb331d1d0eaf9292309e30b17cc9bbf8e2b6d0bf600a1179915/package-receipt-integrity",
            "locator": "pdf_page 47, section DCI 1.4.2 §§5.5.2.2–5.5.3, PDF p.47",
            "observation": "DCI describes transport and package integrity at receipt. Distinct copies and failed attempts require measured transfer and storage but do not establish additional contractual grants."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "The PCR distinguishes the distributor, network provider and receiving exhibitor. It allocates physical shared network segments and retained copies across actual beneficiaries and isolates receiver legs, intrinsic hardware and energy already supplied under a contract.",
        "evidence": [
          {
            "pcr_pointer": "§§5–8 shared_infrastructure, validate_resource_balance",
            "source_ref": "materials:b3c639da4c720ff7c9a38fec6547771ad0c4063da0062c42d97c7287f50ce590/providers-and-data-activities",
            "locator": "pdf_page 59, section §7.3.3.9 ICT services allocation, PDF p.59",
            "observation": "ITU distinguishes traffic-related from fixed network loads; neither a licence fee nor the authorized screen hours alone determines electricity. The method requires a causal activity measure and a documented shared denominator."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "The sole original CPC reference narrows 96140 to distributor-to-cinema electronic theatrical bookings. Copyright-holder reproduction or distribution-rights grants and the exhibitor's public projection occupy different scopes.",
        "evidence": [
          {
            "pcr_pointer": "manifest.yaml classification_refs; §1; booking_and_authority and handoff_and_screening",
            "source_ref": "materials:7759456757517c79462055c48f55c1660ee5dafc4d7d3e787b9eae68934dc4ed/cpc-96140",
            "locator": "pdf_page 524, section CPC 3.0 96140 Motion picture, videotape and television programme distribution services, pp. 524–524",
            "observation": "UNSD p.524 expressly defines the distributor/exhibitor transaction and excludes the copyright holder's licensing under 73320. The adjacent 96150 class covers public projection."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "The Park Circus–AAM historical agreement and named Casablanca release establish digital distribution practice, while electronic transfer, KDM and tracking come from separate vendor terms and technical evidence. The named screening is not represented as a measured network shipment.",
        "evidence": [
          {
            "pcr_pointer": "§1 and §11 park-case, park-terms, uniquex-delivery",
            "source_ref": "materials:092fd762b584ffccc3806fb5d15111222f454a0542d2e2b8fe23da7d1b7b7f90/aam-and-casablanca",
            "locator": "section Digital Cinema deal with Arts Alliance, retained visible lines 15–24",
            "observation": "The release mentions the historical exhibition network and several services in the agreement. The narrower booking requires its own carrier, venue receipt and operating records."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "A prepared encrypted composition, timed authorization for matching equipment, usable media, receipt confirmation and remedial work all have separate evidence gates. Eleven atomic exchange IDs are listed as unresolved and the reference identity is documented separately.",
        "evidence": [
          {
            "pcr_pointer": "§§3–6 key_time_and_energy, validate_service_gate; manifest.yaml review_metadata",
            "source_ref": "materials:0bae5d537d972cb331d1d0eaf9292309e30b17cc9bbf8e2b6d0bf600a1179915/time-and-recipient-key",
            "locator": "pdf_page 80, section DCI 1.4.2 §9.3.2, PDF p.80",
            "observation": "The DCI excerpt describes validity times and the equipment recipient. The method checks these without requiring public playback and uses no inferred flow UUID or kWh per key."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both languages retain the same eight qualifiers, electronic route, site/window, multiple devices within the same booking, two completion records, shared versus endpoint traffic, byte-time, asset life and failure attribution.",
        "evidence": [
          {
            "pcr_pointer": "EN/ZH §§3–9, transport_and_storage, validate_resource_balance",
            "source_ref": "materials:dc41a75fe8ecd1b629708433f9a72376d3cdae2cfe65cb7afeb2fd068c7404d9/network-and-key-fulfilment",
            "locator": "section MovieTransit and Key features, retained visible lines 64–109",
            "observation": "The supplier documents managed DCP and key fulfilment. Neither rendition treats this technical service alone, upload or a licence document alone as the end product."
          }
        ]
      }
    ]
  }
}
```
