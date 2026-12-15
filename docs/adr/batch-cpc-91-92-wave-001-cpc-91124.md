---
title: "Accept batch cpc-91-92-wave-001 cpc-91124 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-08"
---

# Batch cpc-91-92-wave-001: cpc-91124

Decision: Reviewed bounded source-backed upgrades to six original CPC service methods for dual-stamp factual and machine qualification. Mapping acceptance is contingent on that qualification and the full library gate.

Approved by codex-cpc-91-92-controller at 2026-12-08T06:09:40.434Z.

Reuse search: Reconciled CPC 3.0 accepted mapping in both directions against the baseline and 52 frozen originals, with no competing edge for this original. Retain this identity and directory. Prior shared-material queries, source limits and scope evidence retained in controller/91124-scope-investigation.json; reuse b6b35342 with lifecycle repair and re-review.

Semantic boundary: First full museum venue accreditation notice through Welsh Government administration under the 2018 standard. Frozen CPC p.491 includes public cultural-facility support. Bangor first accreditation and the provider roster support actual provision.

Accept narrower from CPC 3.0 91124 to pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-recreation-culture-and-religion (library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/public-administrative-services-related-to-recreation-culture-and-religion).

Author commit (author_commit): 470a8c2817ee20f6616e729441fc398b71fec6de; author: codex-author-91113; independent reviewer: codex-cpc-91-92-controller.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/public-administrative-services-related-to-recreation-culture-and-religion",
    "workspace": "current",
    "files": {
      "manifest.yaml": "02d1c0a51b85910db623ed0400c9e76d79fd873724b457c9817846fb35d856d7",
      "pcr.en-US.md": "26bcec1f43869341b255a2fca9cb78422b41e645a4a36f1280fa99d6a93204f0",
      "pcr.zh-CN.md": "1fcbd051394b1fce46c012dd04326dbc6ab286cd2e8fb1c50a2027153f964764",
      "structured.yaml": "e4622857add47154fb6058605cb8daa4af0810de830c029d6e3078325e4f6164"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "470a8c2817ee20f6616e729441fc398b71fec6de"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/public-administrative-services-related-to-recreation-culture-and-religion",
    "workspace": "current",
    "files": {
      "manifest.yaml": "02d1c0a51b85910db623ed0400c9e76d79fd873724b457c9817846fb35d856d7",
      "pcr.en-US.md": "26bcec1f43869341b255a2fca9cb78422b41e645a4a36f1280fa99d6a93204f0",
      "pcr.zh-CN.md": "1fcbd051394b1fce46c012dd04326dbc6ab286cd2e8fb1c50a2027153f964764",
      "structured.yaml": "e4622857add47154fb6058605cb8daa4af0810de830c029d6e3078325e4f6164"
    },
    "author_id": "codex-author-91113",
    "reviewer_id": "codex-cpc-91-92-controller",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One physical venue’s first formally communicated Full Accreditation is the counted administrative product. One intake cohort and its positive distinct-venue count anchor measurement and normalization.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §3, m_notice, cp_notice, close_and_count",
            "source_ref": "materials:dc0fcd8d6f1b09e907ad80f8946e0765831b067ba1575b03e12125924c74bc39",
            "locator": "First-application guide PDF pp.13–16, printed pp.12–15",
            "observation": "Venue-level assessment survives the shared applicant profile and lead file. Submission receipt, completion, panel decision, official communication and later certificate are distinguishable. No positive count for a deferred or unsuccessful docket or a repeated notice."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "The reference product is a recognition service. Paper, fuel, water, waste and estate resource quantities use independent physical boundaries and nonduplicated exchanges.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §6 desk_paper, desk_waste, office_water, office_sewer; §8 cp_assess, cp_assets and v_resource",
            "source_ref": "materials:1aeb7b0e7a3a544b4390c208096be9968b9add4c03fe5883ba435529a475b711",
            "locator": "Welsh public reporting guide §§7–9 and p.49, PDF p.55",
            "observation": "The organisation-level guide distinguishes actual resource records and fleet boundaries. The PCR measures printing and disposal separately, subtracts non-discharge from a justified water balance and counts electronic notifications as a service, with no assumed physical yield."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Shared assessment, panel, trip and capital burdens are allocated by complete physical driver pools, with closed failed applications and other uses accounted for.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §7 a_group, a_panel, a_assets and §8 pool_reconcile, asset_reconcile",
            "source_ref": "materials:139a45fdca6298dd5e2108493491af9ed97b04482f8577a2bac1adfab76d5bcb",
            "locator": "Corrected EU PEF Annex I §4.4.4 and §4.5, PDF pp.59,87–88",
            "observation": "Physical separation and causality support common workload, utilization and travel rules. Direct entries are removed once, all co-serving programmes are retained, residual/zero is explicit, and full-lifetime denominator is consistent."
          },
          {
            "pcr_pointer": "pcr.en-US.md §7 a_panel and a_relation",
            "source_ref": "materials:498474b02754007f97a466093597f45705431d15a769a6fa0d8ff0eef3016b1b",
            "locator": "Welsh Government award JAN497263 §§1.4–1.6.1",
            "observation": "Commissioned support spans first applications, returns and other tasks. Shared contractor consumption cannot all be assigned to successful first recognitions."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "The administrative service sits within 91124 cultural facility support. The route specifically requires documented Welsh 2018 standard first-entry cases.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §1, b_scope, b_classification and v_modes",
            "source_ref": "materials:14f94418ead19120a0d02edd834dc0b23e6b76d521451980637336abf3427ddb/cpc-91124-cultural-facility-support",
            "locator": "Frozen CPC 3.0 p.491, 91124; context pp.490–494",
            "observation": "Cultural facility support administration includes the competent recognition process. Museum operation, construction permits, applied research, assessment as a private service and unrelated public categories are distinct. Revised 2026 standard enters only as a scope exclusion unless actual 2018 standard routing is shown."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "Independent official sources corroborate actual first accreditation and the operational review steps. The public records are bounded to what they document.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §1, representative_product, v_identity and §11 wales-accreditation-register",
            "source_ref": "materials:506a217081b4cbf9f045748d962855543bf6c892883a6d0ea7635c07ed276e89",
            "locator": "Welsh Government register university museums table, registry ID 2551",
            "observation": "Bangor University Museum is recorded as accredited. Latest review and first formal notification are different facts; the register provides neither dispatch time nor resource intensity."
          },
          {
            "pcr_pointer": "pcr.en-US.md §1 and §11 bangor-recipient-case",
            "source_ref": "materials:d49ad22f56ed67f5fbfb8bf3719971dd1e699b7361df46b79cab4b77f7f59a2a",
            "locator": "Bangor University article dated 22 October 2025, first-recognition paragraph",
            "observation": "Recipient confirms first accreditation of its collections including Brambell Museum. There is no inference of mode, assessed travel, duration or panel resource figures."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "Application review, on-site evidence work, deliberation and issuance represent actual authority and delegate activities. No domain-specific flow is bound to an unverified UUID.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §6 p_assess, p_visit, p_panel and p_notice; manifest unresolved.inventory_flow_uuids",
            "source_ref": "materials:300a2fc4d34e93c03cd4e26e5deeeb483c3a23a589fde456c0eafaac0580133d",
            "locator": "Site-visit outline PDF pp.1–2; documentary review, tour and retrieval demonstration",
            "observation": "Actual site visits inspect the venue records and procedures. Only incremental host activity or traced delegate burdens may enter. Inventory separates actual travel modes, directly measured fuel, onsite electricity and packaged services. No dataset is claimed for an unresolved flow."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both languages maintain the exact eligibility, 2018 route, one venue and first written outcome, pooling, zero-output, life allocation and supplier conditions.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md and pcr.zh-CN.md §§1–11, including b_gate, a_panel, cp_visit and close_and_count",
            "source_ref": "materials:dc0fcd8d6f1b09e907ad80f8946e0765831b067ba1575b03e12125924c74bc39",
            "locator": "Guide PDF pp.13–16 and the bilingual matched rule IDs; 31 corresponding inventory cards, 6 protocols and 11 qualifiers",
            "observation": "Read matched rules and inventory notes, including actual cancelled trip legs, authorisation/dispatch evidence, no reissued output and common-purpose denominators. Both frontmatter states are now candidate; method language changes only remove provisional classification wording. The manuscript leaves methodology and translation acceptance separate from the controller mapping."
          }
        ]
      }
    ]
  }
}
```
