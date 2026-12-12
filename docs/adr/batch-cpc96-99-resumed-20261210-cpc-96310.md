---
title: "Accept batch cpc96-99-resumed-20261210 cpc-96310 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-96310

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using services of performing artists, live recording, performing arts event production. Adjacent material titles include On-location multitrack audio recording of public concerts / Engineer-operated studio sound recording and digital handoff. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Independent instrumentalist's contracted live recital performance. Measure performer travel, instrument and rehearsal resources per accepted engagement. Separate the artist from the presenter, facility, promoter and recording service.

Accept narrower from CPC 3.0 96310 to pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.services-of-performing-artists (library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/services-of-performing-artists).

Author commit (author_commit): 201cd75d6f68fda86664f58f12837e232201a85c; author: /root/author_97110; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/services-of-performing-artists",
    "workspace": "current",
    "files": {
      "manifest.yaml": "2dffc27aeaf21377bdc506eaf3221fec90f717132e0f67922a70fc701a354378",
      "pcr.en-US.md": "00299919d2421bec1839f62bf12edbe864f1fe3475413f7cf411b798291c0ff1",
      "pcr.zh-CN.md": "3eaffaa80753fa87741945dcc1428a574e5c5d9719b127a040fb7e19c98237d4",
      "structured.yaml": "4d2b696c07d6e803ca9979aa5be5fe86812619156059fc04826d7715c7712f47"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "201cd75d6f68fda86664f58f12837e232201a85c"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/services-of-performing-artists",
    "workspace": "current",
    "files": {
      "manifest.yaml": "2dffc27aeaf21377bdc506eaf3221fec90f717132e0f67922a70fc701a354378",
      "pcr.en-US.md": "00299919d2421bec1839f62bf12edbe864f1fe3475413f7cf411b798291c0ff1",
      "pcr.zh-CN.md": "3eaffaa80753fa87741945dcc1428a574e5c5d9719b127a040fb7e19c98237d4",
      "structured.yaml": "4d2b696c07d6e803ca9979aa5be5fe86812619156059fc04826d7715c7712f47"
    },
    "author_id": "/root/author_97110",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "The output is one independent musician’s actually performed and hirer-accepted solo recital using a resident acoustic grand. Duration, tickets, fees and rehearsals do not each create another delivery.",
        "evidence": [
          {
            "pcr_pointer": "§§1–4; §8 accepted_recital_normalization",
            "source_ref": "materials:46f0db0d7b5361c1365f4c5c4b8b6e56eeee86712481a92d1f52fef0d0d71863/distinct-engagement-agreement",
            "locator": "pdf_page 1, section L2 Standard Live Engagement Contract, Hiring a Solo Musician, agreement and conditions, PDF p.1",
            "observation": "The Musicians’ Union L2 agreement identifies an engagement for hiring a solo musician. It establishes the contracting structure but cannot establish completion for any particular recital."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Matched rail legs use passenger-km and car operation uses vehicle-km. Occupied hotel nights and non-overlapping practice/rehearsal/performance kWh have distinct ledgers. Delays, cancelled jobs and rescheduled work preserve burdens without duplicate output.",
        "evidence": [
          {
            "pcr_pointer": "§§7–9 reconcile_cancelled_work and reconcile_trip_stay_and_kwh",
            "source_ref": "materials:022e2ef53acc2aee10e4c57a86bf86de1efedb8641b7c15a69c3caba0a540b53/rail-and-pianist-guidance",
            "locator": "section Presenter logistics and pianist notes, retained visible lines 127–155",
            "observation": "The presenting society distinguishes performer travel arrangements and pianist requirements. Physical journey and readiness records are needed to quantify them."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "The whole piano uses compatible duty across all beneficiaries throughout its life. Each actual tuning is apportioned once among the uses it serves. A fee paid by the presenter does not alter the physical boundary; whole hall or lodging load cannot also be assigned as a pianist end use.",
        "evidence": [
          {
            "pcr_pointer": "§§6–8 allocate_instrument_support and piano_life_and_tuning",
            "source_ref": "materials:858e9d212b6290e1959da3eab7e7844296d5c673c5fe4b4bae0c382420749eb9/stationary-grand-and-authorised-tuning",
            "locator": "section Conditions of Use, retained visible lines 16–30",
            "observation": "Galway distinguishes access to its resident instrument, separate hall booking and authorized tuning arrangements, so the instrument and tuning can be verified separately."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "The narrower original 96310 concerns the identified live solo performer. Recording, composing, presenting, managing the venue, ensembles and a transported piano fall outside the chosen route.",
        "evidence": [
          {
            "pcr_pointer": "§§1–2, 5 and 9 validate_solo_delivery; manifest.classification_refs",
            "source_ref": "materials:7759456757517c79462055c48f55c1660ee5dafc4d7d3e787b9eae68934dc4ed/cpc-96310",
            "locator": "pdf_page 526, section CPC 3.0 96310 Services of performing artists, pp. 526–526",
            "observation": "UNSD includes musicians’ services. Adjacent 96210, 96220 and 96320 separately cover concert promotion, presentation and artistic composition work."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "The Hillsdale organiser confirms a real recital and TBS independently reports a second performed programme. The artist rider dates to a later season; both texts decline to infer historic instruments, contractual fulfilment records, durations or consumption from it.",
        "evidence": [
          {
            "pcr_pointer": "§§8–11 show_order_and_completion; case citations",
            "source_ref": "materials:3ffc031e37020ae1eb7c1ae339b32db11593faf3e363b1f7cbe9a02743b5f3c6/named-completed-recital",
            "locator": "section Host press release about Robin Spielberg, retained visible lines 174–181",
            "observation": "Hillsdale explicitly reports hosting Robin Spielberg at Markel Auditorium and describes the repertoire actually performed. It supplies no signed engagement or site meter records."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "Instrument provision and tuning, road/rail, lodging and dedicated rehearsal or show circuits remain identifiable inputs. Nine exchange identities and the independent reference-product binding are explicitly unverified, while the count unit is supported separately.",
        "evidence": [
          {
            "pcr_pointer": "§§4, 6 and 8; manifest.review_metadata.unresolved",
            "source_ref": "materials:79355d0005494853e6e75282b380bf6d22c187940b511af3413204ae57347d4f/grand-and-tuning",
            "locator": "pdf_page 1, section Professional artist rider §2 Performance Instrument/Tuning, PDF p.1",
            "observation": "The artist's 2025–26 rider specifies presenter-provided acoustic instrument readiness and tuning conditions. This supports a technology/role boundary without identifying a TianGong product record."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Checked eight corresponding reference qualifiers, the nine inventory rows and fourteen tables in each language. Both preserve live solo delivery, responsibility for the resident piano, acceptance, the split between person-distance and vehicle-distance and the separate tuning share.",
        "evidence": [
          {
            "pcr_pointer": "Both renderings §§3, 6–9 and structured projection",
            "source_ref": "materials:79355d0005494853e6e75282b380bf6d22c187940b511af3413204ae57347d4f/rehearsal-and-performance",
            "locator": "pdf_page 2, section Professional artist rider §§3–5, PDF p.2",
            "observation": "The rider describes presenter arrangements for setup/rehearsal and the performance. Both versions prevent an unfulfilled or rehearsal-only booking from being counted."
          }
        ]
      }
    ]
  }
}
```
