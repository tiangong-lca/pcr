---
title: "Accept batch cpc96-99-resumed-20261210 cpc-97290 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-97290

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using other beauty treatment, depilation, waxing, cosmetic treatment. No material title matched these terms. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Standalone salon depilation of an agreed lower-leg area using warm strip wax on intact skin as a non-medical personal-care service. Delimit actual heater duty, wax and strips discarded per completed visit, excluding unrelated treatments.

Accept narrower from CPC 3.0 97290 to pcr.community-social-and-personal-services.other-services.other-beauty-treatment-services-n-e-c (library/pcrs/community-social-and-personal-services/other-services/other-beauty-treatment-services-n-e-c).

Author commit (author_commit): 9d954e251aeca843ee5c4b9f35e3b2e97a0450af; author: /root/author_98000; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/other-services/other-beauty-treatment-services-n-e-c",
    "workspace": "current",
    "files": {
      "manifest.yaml": "2d732cdfcedd0af78a49409b07b4bebe8042eaf49abb340609f89aca8e4fd81e",
      "pcr.en-US.md": "13b33fe38c88da9239d459ef6233ce0d31f31ea7aea062436627a5962391a789",
      "pcr.zh-CN.md": "690a45c6dd0328ece7d281a3e84854a1c868e70ba23fd7452278fcc29f2a468e",
      "structured.yaml": "f01cec8fe3ffd4ef86a5b38ae072f1b07ebac264cee144985cff98d62b425290"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "9d954e251aeca843ee5c4b9f35e3b2e97a0450af"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/other-services/other-beauty-treatment-services-n-e-c",
    "workspace": "current",
    "files": {
      "manifest.yaml": "2d732cdfcedd0af78a49409b07b4bebe8042eaf49abb340609f89aca8e4fd81e",
      "pcr.en-US.md": "13b33fe38c88da9239d459ef6233ce0d31f31ea7aea062436627a5962391a789",
      "pcr.zh-CN.md": "690a45c6dd0328ece7d281a3e84854a1c868e70ba23fd7452278fcc29f2a468e",
      "structured.yaml": "f01cec8fe3ffd4ef86a5b38ae072f1b07ebac264cee144985cff98d62b425290"
    },
    "author_id": "/root/author_98000",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One bilateral knee-to-ankle treatment counts after the agreed lower-leg area on both sides is completed. A time slot, one leg or a touch-up is not another completed unit.",
        "evidence": [
          {
            "pcr_pointer": "§§1,3,8 count_bilateral_completion",
            "source_ref": "materials:4786de61deabf9f6671b28d4a27ce00bfef0f6ad94f0f1d9bee79cbfdc661e01/bookable-lower-leg",
            "locator": "paragraph Half-leg service menu",
            "observation": "The salon offers a half-leg booking and distinguishes lower from upper legs. The bilateral anatomical boundary and confirmation are explicit method qualifiers."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Clean retained wax, dispensed wax, wax on used strips or tools and separately discarded material have distinct custody; waste containing wax is not counted twice.",
        "evidence": [
          {
            "pcr_pointer": "§§6,8 balance_wax_and_solid_residual",
            "source_ref": "materials:d4a6a3c8961f9538e0b25cf10cee58545b77bb7952c9364ea56458dbe5a28274/client-separated-materials",
            "locator": "paragraph Protect Your Clients, pdf_page 1",
            "observation": "The public health unit distinguishes unused supply from contacted wax and disposable implements. This supports separate material streams without assuming a disposal mass."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Actual preheat and holding periods, shared room loads, purchased laundry and local washing are partitioned. The warmer's full lifetime is allocated by matching documented duty.",
        "evidence": [
          {
            "pcr_pointer": "§§7,8 reconcile_device_phase_energy and reconcile_wash_work",
            "source_ref": "materials:fa29bcc853259db5c927b844aeb5954836ea330a455b7f34fcdafc5e5c1cd7ae/controlled-wax-warmer",
            "locator": "paragraph Step 1 wax conditioning",
            "observation": "The manufacturer documents an adjustable wax warmer. Neither its setting nor an advertised booking duration provides the measured duty of a particular unit."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "The service is an ordinary cosmetic depilation on intact skin using warmed soft wax and separate strips. Other body areas, hard wax, retail supply and clinical treatment are outside.",
        "evidence": [
          {
            "pcr_pointer": "§§1,2,5",
            "source_ref": "materials:7380b73a36e9189aa5aa80b12d20b5450b7d820753e5c3dde5582884fed88aa8/cpc-97290",
            "locator": "pdf_page 532, section CPC 3.0 97290 Other beauty treatment services n.e.c., pp. 532–532",
            "observation": "UN CPC explicitly includes depilation and distinguishes medical intervention. Restricting this method to a supported bilateral lower-leg route is consistent with that scope."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "The salon and product supplier document complementary aspects of this route. Product ingredients are identified only for the supplier's specific material, with no invented concentrations or claim of use at Melatone.",
        "evidence": [
          {
            "pcr_pointer": "§§1,8,11",
            "source_ref": "materials:5e6677afec3f4a004280fdb9a98b24039e632bc535ed542deac798a8ea05563d/lycotec-product-basis",
            "locator": "paragraph First product-table row, LYCOtec White Strip Wax, pdf_page 1",
            "observation": "The supplier sheet identifies a strip-wax product and selected constituents. It does not give actual use per appointment or identify the salon's supplier."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "Separate strips and warm wax, stock and spent spatulas, water and actual receiving routes have individual rows. Exact unverified flow identities remain explicitly listed.",
        "evidence": [
          {
            "pcr_pointer": "§§6,8–9; manifest review_metadata",
            "source_ref": "materials:fa29bcc853259db5c927b844aeb5954836ea330a455b7f34fcdafc5e5c1cd7ae/strip-vs-hard-wax",
            "locator": "paragraph Manufacturer identifies different wax routes",
            "observation": "The supplier distinguishes warm strip wax with a separate removal strip from hard wax that can be removed on its own; the inventory reflects the former."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both languages preserve pre-agreed anatomical exclusions, bilateral completion, independent strip use, and actual heater and waste measurements across 19 inventory rows.",
        "evidence": [
          {
            "pcr_pointer": "EN/ZH §§1,3,6–9",
            "source_ref": "materials:4786de61deabf9f6671b28d4a27ce00bfef0f6ad94f0f1d9bee79cbfdc661e01/warm-strip-large-areas",
            "locator": "paragraph Warm wax and hot wax",
            "observation": "The provider identifies the warm-strip technique used for larger areas including legs. Both languages retain the narrower area and reject a one-leg output."
          }
        ]
      }
    ]
  }
}
```
