---
title: "Accept batch cpc-91-92-wave-002 cpc-91135 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-08"
---

# Batch cpc-91-92-wave-002: cpc-91135

Decision: Reviewed six evidence-backed boundaries for upgrades in place. Each of the original CPC 3.0 service methods requires an exact-byte machine plus independent factual review and full integration qualification before mapping acceptance.

Approved by codex-cpc-91-92-controller at 2026-12-08T06:49:43.902Z.

Reuse search: Frozen original only; reconciled shared accepted mappings in both directions at the wave baseline. Reuse the retained source and scope investigation controller/91135-scope-investigation.json (SHA-256 a8475f8a53554cffbb590f7d024f35bc8dce50f6af9657e15718728540be64fb). A case assertion needs the directly checked supporting original, and study quantities need independent contextual records.

Semantic boundary: First formally issued fixed-site on-premises prepared-food restaurant municipal operating licence after regulatory inspections. Frozen CPC pp.492–493 covers administration of restaurant operation. Chicago licence 3035897 joins the actual BACP first issue to two pre-issue CDPH visits; later independent canvass and operating the restaurant are outside the gate.

Accept narrower from CPC 3.0 91135 to pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-the-distributive-and-catering-trades-hotels-a-97177849 (library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/public-administrative-services-related-to-the-distributive-and-catering-trades-hotels-a-97177849).

Author commit (author_commit): f716d03edc4c02fe879bb262bb0a914c7e9043b5; author: codex-author-92120; independent reviewer: codex-cpc-91-92-controller.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/public-administrative-services-related-to-the-distributive-and-catering-trades-hotels-a-97177849",
    "workspace": "current",
    "files": {
      "manifest.yaml": "a2c9f499c5fe5705f4fb5135c3c72d37e4cbe24392c8f1aa1f24d7210cf428c7",
      "pcr.en-US.md": "efec7d342a4482428068d83657bcc7032f5ac745f858a7a267ce7251ef092f4c",
      "pcr.zh-CN.md": "dcf9fdeb76b266470b976b4d0738eabfe52626d3545e2dd04617a136943f25da",
      "structured.yaml": "2b791f66c0b2c5f3e924c463960e1b8f25f152c3d7ca5fdba90bedd14573cdff"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "f716d03edc4c02fe879bb262bb0a914c7e9043b5"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/public-administrative-services-related-to-the-distributive-and-catering-trades-hotels-a-97177849",
    "workspace": "current",
    "files": {
      "manifest.yaml": "a2c9f499c5fe5705f4fb5135c3c72d37e4cbe24392c8f1aa1f24d7210cf428c7",
      "pcr.en-US.md": "efec7d342a4482428068d83657bcc7032f5ac745f858a7a267ce7251ef092f4c",
      "pcr.zh-CN.md": "dcf9fdeb76b266470b976b4d0738eabfe52626d3545e2dd04617a136943f25da",
      "structured.yaml": "2b791f66c0b2c5f3e924c463960e1b8f25f152c3d7ca5fdba90bedd14573cdff"
    },
    "author_id": "codex-author-92120",
    "reviewer_id": "codex-cpc-91-92-controller",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One eligible initial non-conditional fixed-site seated-restaurant licence, evidenced at first issue and first official availability, defines the output and its completion cohort.",
        "evidence": [
          {
            "pcr_pointer": "§§1, 3–4 measure_first_issue and 8 reconcile_initial_case_window",
            "source_ref": "materials:9ff71df9735ffff8b48084b6a2e322727a4f20a232cc1415b2c227f753f21aef",
            "locator": "Exact BACP API row 3035897-20251118, license class 1006; activity 735",
            "observation": "Initial ISSUE is established with issuance on 18 November and prior authorization on 17 November. The record distinguishes approval and issue and confirms the seated dining activity. Actual first availability needs the case delivery evidence."
          },
          {
            "pcr_pointer": "§§5 bound_pre_issue and 9 check_route_and_output",
            "source_ref": "materials:d2a8f7832fb49716cf7012fb93d2d898f8c4c87af11c42ab2526a3acbfc5c8ec",
            "locator": "Exact CDPH API, same licence no.; observations 2619866, 2626850 and 2630294",
            "observation": "June Not Ready and November Pass are genuinely separate licensing records contributing to one licence. January Canvass and subsequent inspection records belong to post-issue work."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "A licence is a case count. Physical stock conversion, utility draw and disposal timing use separate identified exchange quantities and documented receiving routes.",
        "evidence": [
          {
            "pcr_pointer": "§§4 measure_route, 6 field stocks, 8 collect_docket_stock, collect_site_check and close_physical_records",
            "source_ref": "materials:bd33c84012befe9b2a16102e9c167f9a36ff99679ec547c100d093182f243edd",
            "locator": "City Licensing Requirements for Food Establishments, sanitary and premises requirements",
            "observation": "Site evidence and municipal checking are different from ongoing use of premises supplies. Record attributable physical equipment or incremental water where observed; conserve documentary or other stock and record measured or supported article weights separately."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Link direct effort over periods to the corresponding closure. Unsuccessful and pending cases still consume observed shared resources, while assigned licences use matched full-beneficiary physical drivers. Capital phases and bundled contracts avoid overlap.",
        "evidence": [
          {
            "pcr_pointer": "§§7 trace_docket_and_visits, share_circuits, share_public_office, share_full_service_life and §8 attribute_shared_pools, normalize_first_licence",
            "source_ref": "materials:702ced1605ad06b8cbf6386ab82ac3a1e256b7c176bd217f303f176cc41320df",
            "locator": "Corrected Annex I §§4.4.3–4.4.4, 4.5; physical causality and applicability of capital",
            "observation": "Direct subdivision and full-population allocation support shared municipal and contracted trips, meters, systems and long-life assets. The successful cohort controls numerator and denominator; separately disposed work and retained asset phases are visible rather than silently reallocated."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "The administrative licence for restaurant operation is an instance of CPC 91135. Separate autonomous public health, food service operations, zoning or building permissions and ongoing inspections.",
        "evidence": [
          {
            "pcr_pointer": "§§1–2, 5 bound_prerequisites, bound_restaurant and §9 check_comparability",
            "source_ref": "materials:5b7ab9908973a063d3b6f8aaf6741d6e74cd7f2870cd8a01e258465d1da470fe",
            "locator": "Frozen CPC 3.0 pp.492–493, 91135 and adjacent administration classes",
            "observation": "Government operation regulation of restaurants is named. Reviewing prerequisites and organizing a linked food licensing check contributes to the selected output; independent production of other regulatory outputs does not enter the defined service."
          },
          {
            "pcr_pointer": "§§5 bound_pre_issue, bound_release",
            "source_ref": "materials:d2ebc03ff2a01d4dffcf02120936ccfc837a22a01c9345a719a6e2595c4822d5",
            "locator": "Retail Food/Hospitality/Amusement Licensing Inspections portal notice",
            "observation": "Inspection clearance supports the regulator's application processing rather than authorizing release on its own. The PCR ties one issuer's decision to a verified initial release."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "Positive public issuance and real inspection sequence establish the supplied service. Public dates and general resource statements do not supply actual contact, first receipt, visits, energy or material amounts.",
        "evidence": [
          {
            "pcr_pointer": "§1 historical case, §§8 linkage_and_event_precision and 11 case sources",
            "source_ref": "materials:9ff71df9735ffff8b48084b6a2e322727a4f20a232cc1415b2c227f753f21aef",
            "locator": "Public issue row; dates, scope, initial type",
            "observation": "Public application creation and license issue are separately reported. Actual intake, channel and first delivery date require independent evidence."
          },
          {
            "pcr_pointer": "§§8 collect_utilities, collect_docket_stock and observed_and_unknown",
            "source_ref": "materials:cfaa107ebc4a4683d476d959f6ff9a8f7493221129b3f8082e0a026d11bb3c57",
            "locator": "Moving Chicago Forward p.129, Fleet and Facility Management",
            "observation": "City operations plausibly include utilities, mail, graphic and fleet support. Source scale is citywide and unit amounts remain site/case dependent."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "Actual municipal operations include substantive receipt, prerequisite review, linked CDPH licensing checks and release. Study use is conditioned on observed transport, supplies and resource-supplying records, with distinct source and asset boundaries.",
        "evidence": [
          {
            "pcr_pointer": "§§5–6, 8 collect_route, collect_utilities and collect_host",
            "source_ref": "materials:16f46bf3ae1727d6fcdcd5a5f1d2c991e3ec9bdbf391527fa56d2e37b04cbced",
            "locator": "City Inspector General Third Quarter 2022, p.32, GPS notice for non-public-safety vehicles",
            "observation": "The source identifies contemporaneously described fleet record categories and limitations. It does not prove a trip occurred for this licence. Device, provider services and physical route exchanges require same scope and documented actual use."
          },
          {
            "pcr_pointer": "§§6 and 8 collect_site_check",
            "source_ref": "materials:bd33c84012befe9b2a16102e9c167f9a36ff99679ec547c100d093182f243edd",
            "locator": "City Licensing Requirements, premises requirements and statutory descriptions",
            "observation": "Inspection may check premises equipment but consumptions and custody are eligible only if attributable to actual qualifying administrative work. UUID identities remain explicitly unresolved where direct verification was unavailable."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both language renderings preserve the same 11 qualifiers, 25 exchange cards, 7 collection protocols, eligible first-issue case stock and rules for unsuccessful cases.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md and pcr.zh-CN.md §§1–11, especially §§5,7–9",
            "source_ref": "materials:d2a8f7832fb49716cf7012fb93d2d898f8c4c87af11c42ab2526a3acbfc5c8ec",
            "locator": "Exact licence join and scoped pair of licensing inspections; parallel methodology tables",
            "observation": "Verified chronology, separate inspection and issuing roles, conditional extra work, independent permits, period/full-lifetime shares and physical units. Corrected English unsuccessful-case wording matches the Chinese rule."
          }
        ]
      }
    ]
  }
}
```
