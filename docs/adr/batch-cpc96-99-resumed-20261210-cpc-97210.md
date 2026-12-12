---
title: "Accept batch cpc96-99-resumed-20261210 cpc-97210 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-97210

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using hairdressing, barber, clipper, personal grooming. Adjacent material titles include Medical, surgical, dental or veterinary furniture; barbers' chairs and similar chairs, having rotating as well as both reclining and elevating movements. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Paid one-length electric clipper haircut for one seated client, with no bundled wash or beard work. Separate service completion and station turnover, clipper electricity, instrument care, laundry and cut-hair collection.

Accept narrower from CPC 3.0 97210 to pcr.community-social-and-personal-services.other-services.hairdressing-and-barbers-services (library/pcrs/community-social-and-personal-services/other-services/hairdressing-and-barbers-services).

Author commit (author_commit): e4f09266f7da25d2f6ca3489aea9739dcd9c6bb5; author: /root/author_98000; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/other-services/hairdressing-and-barbers-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "35f13896d9c2e6a5df21fb6ce082c401b469bbf5ac624af55f0310d9a2c631a8",
      "pcr.en-US.md": "40ab4d4eabe7c26ea5cdaadd81500df2d46a85756a6071103c612f6f81d2b90c",
      "pcr.zh-CN.md": "ba66ef133a3a65d08b2a5d566578d6cf0e5b61166c67b1b5f352fda5e88ad28f",
      "structured.yaml": "8cf5e69e74739f8a74b25fb1929fd3ef34983f1d3bcc4becf02cc90477ba2e96"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "e4f09266f7da25d2f6ca3489aea9739dcd9c6bb5"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/other-services/hairdressing-and-barbers-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "35f13896d9c2e6a5df21fb6ce082c401b469bbf5ac624af55f0310d9a2c631a8",
      "pcr.en-US.md": "40ab4d4eabe7c26ea5cdaadd81500df2d46a85756a6071103c612f6f81d2b90c",
      "pcr.zh-CN.md": "ba66ef133a3a65d08b2a5d566578d6cf0e5b61166c67b1b5f352fda5e88ad28f",
      "structured.yaml": "8cf5e69e74739f8a74b25fb1929fd3ef34983f1d3bcc4becf02cc90477ba2e96"
    },
    "author_id": "/root/author_98000",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One seated client's separately paid, dry, single-length scalp cut is counted once after the agreed finish, acceptance and release with turnaround linked to the order/cohort. Price, minutes, hair mass, retries and arrivals are not denominators.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §§1–4, count_accepted_cuts, verify_output; pcr.zh-CN.md §§1–4",
            "source_ref": "materials:c9a010611edf64f57454ee1ab4a3471758e1dc610d14deebbff51396a7eb8f7c/charged-one-guard-service",
            "locator": "paragraph Service description, What is included, and What happens in the chair",
            "observation": "The shop offers a whole-head haircut at a chosen guard length, with neckline detailing and separate variants. The PCR requires actual station/order evidence for the absence of washing and other bundled activities."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Client hair is an opening physical condition. Separate clipping, neck-strip, mixed sweepings, effluents and any separately collected chemical waste follow actual collection and destination with tare and moisture accounted for. Accepted-service and mass-flow balances remain separate.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md starting_condition_role, allocate_waste, route_mass_and_water, quality_waste",
            "source_ref": "materials:e651c21f5e7d39fd0828e415dad404e7f8c6faa0a2df9a80780b27e34abbd0bf/cape-and-neck-barrier",
            "locator": "paragraph Rule body, pdf_page 1",
            "observation": "The local original allows a documented barrier and specific cape contact/laundry alternatives, so a neck strip or cape-use event cannot automatically become one separate waste pickup or laundry cycle per cut. Separate vs mixed disposition is determined by site records."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Mains supply and charging losses enter measured wall electricity once. Shared charging sessions and overlapping site meter loads use compatible physical drivers. Mixed laundry uses supported dry textile shares for comparable cycles, outsourced coverage is reconciled, and actual asset-life fractions are normalized once over the closed cohort.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md allocate_charge, allocate_shared, allocate_assets, allocate_cape and exchange_per_service",
            "source_ref": "materials:96d7297a6036839b414ca1d179eb9d7de5553d4e24f90b2bf55b8ab0925dd815/pef-subdivision-and-physical-relationships",
            "locator": "paragraph Annex I §4.5 decision hierarchy; PDF pp.87–88, pdf_page 87",
            "observation": "Annex I §4.5 prioritizes subdivision and demonstrable physical relationships. The site chooses a physically supported driver for chair/lighting use or laundry loads. Neither prices nor the shop's nominal appointment duration determine resource consumption."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "The candidate covers fixed-site paid dry hair cutting at one agreed guarded length, an evidenced subset of subclass 97210. Fades, wet cutting/wash bundles, beard work, home cutting, mobile provision and cosmetic treatment are outside this method.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §§1–2 and verify_output; manifest.yaml classification_refs",
            "source_ref": "materials:60523e8164a3ee436501cde77dbc83509ca9f19f1e0897c7bb54ca89d6350c80/classification-97210-97220",
            "locator": "paragraph Subclasses 97210 and 97220, pdf_page 532",
            "observation": "UNSD p.532 includes cutting alongside other barber/hairdressing services and distinguishes the adjacent cosmetic subclass. The shop separately offers a beard bundle. These facts support narrower mapping without extending the case to all hairdressing."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "Verified the shop description, professional clipper manual, Ohio device/neck rules, UN explanatory notes and PEF allocation original. Documented service time, charges, nominal blade setting and battery specification are not presented as measured study energy, residual hair length or sector averages.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §§1, 3–4, quality_scope, §11; pcr.zh-CN.md §11",
            "source_ref": "materials:5f1c4304a9e526c97b567cd28ef5813d9afb22f7b4d085a0448052e7fa223925/mains-and-charging",
            "locator": "paragraph USING CORD/CORDLESS CLIPPERS, CORDED OPERATION, CHARGING THE BATTERY, pdf_page 1",
            "observation": "The professional Wahl source describes direct corded and rechargeable use, which establishes possible operating paths. It supplies no measured kWh per completed cut. The Ohio materials serve as examples within their jurisdiction and the customer case supplies no evidence about no-wash practice."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "The inventory distinguishes actual formulated disinfectant, oil, soap, electricity, water, replacement parts, laundry service and treatment. An intact retired clipper with its embedded battery and separately evidenced replacements are reconciled with upstream coverage. Published flow identities are explicitly unresolved for 25 atomic exchanges and the service reference.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md clipper_disinfectant, clipper_asset, retired_clipper, verify_residuals; manifest.yaml review_metadata",
            "source_ref": "materials:5f1c4304a9e526c97b567cd28ef5813d9afb22f7b4d085a0448052e7fa223925/blade-care-and-retirement",
            "locator": "paragraph BLADE CARE AND OILING and CLIPPER DISPOSAL AND RECYCLING, pdf_page 1",
            "observation": "The manufacturer describes blade lubrication and a clipper/battery retirement route for a compatible model. The PCR requires actual model, local receiver and product evidence, and does not infer an emission or a verified exchange UUID from the technical description."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "The two renderings preserve the same guard/coverage, customer handover and associated station turnover, treatment of failed or pending jobs, charge pooling, dry-textile laundry basis and mixed/sorted waste treatment. The 25 exchange IDs and corresponding individual collection records agree.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md and pcr.zh-CN.md §§1–11, particularly allocate_charge, allocate_cape, verify_cohort, quality_waste",
            "source_ref": "materials:939e6d95563204fad2121fe7a1da03d2be6795b7809d7ac3063c844159525e39/clipper-turnover",
            "locator": "paragraph (D) and (E), pdf_page 1",
            "observation": "The cited Ohio example distinguishes removal of debris, disinfection of applicable equipment/attachments and care of used cleaning tools. Both languages require the actual site route and keep water, chemicals and waste conditional. The Chinese text introduces no universal hygiene dose or default wash per cut."
          }
        ]
      }
    ]
  }
}
```
