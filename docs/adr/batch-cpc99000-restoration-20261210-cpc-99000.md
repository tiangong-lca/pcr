---
title: "Accept batch cpc99000-restoration-20261210 cpc-99000 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc99000-restoration-20261210: cpc-99000

Decision: The requester authorized restoration of the exact original identity. Author and independently assess a substantive narrower consular service in place. Acceptance requires verified source evidence, exact hashes, dual uniqueness and full validation.

Approved by codex-cpc-96-99-controller at 2026-12-10T14:34:48.304Z.

Reuse search: Checked both endpoints of the mapping and all material catalog titles and paths for notarial, consular, embassy and signature acknowledgment services. Compare neighboring general notarial/legal service providers; the foreign mission performs the attributed consular service. Original artifacts and governance authorization are preserved in docs/adr/2026-12-10-restore-cpc-99000-original-identity.md.

Semantic boundary: A foreign embassy consular section delivers one paper individual signature acknowledgment certificate to one physically appearing individual, for one instrument, in the receiving country. Other notarial acts, local private providers, remote services and other diplomatic work have separate outputs.

Accept narrower from CPC 3.0 99000 to pcr.community-social-and-personal-services.services-provided-by-extraterritorial-organizations-and-bodies.services-provided-by-extraterritorial-organizations-and-bodies (library/pcrs/community-social-and-personal-services/services-provided-by-extraterritorial-organizations-and-bodies/services-provided-by-extraterritorial-organizations-and-bodies).

Author commit (author_commit): c5dce3813ad7d1a1c4662434260bcd55bf9b3cbc; author: /root/author_96111; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/services-provided-by-extraterritorial-organizations-and-bodies/services-provided-by-extraterritorial-organizations-and-bodies",
    "workspace": "current",
    "files": {
      "manifest.yaml": "0de98508897145c59da4d135ff489d05deded6878f22ab8ee3f269abc0a7ba0d",
      "pcr.en-US.md": "00f4e771ca0295e65519b366c27eb7947529c73dc6d1ccdc14322851e92a1bf3",
      "pcr.zh-CN.md": "5214c8719777d1c5fb15371c678605534eedba1675aa55bd8d8d413454bb7462",
      "structured.yaml": "2d5adc98e07b3e60b18e55cb9c9a772615274888cde03e53f23df10fd2a573cf"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "c5dce3813ad7d1a1c4662434260bcd55bf9b3cbc"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/services-provided-by-extraterritorial-organizations-and-bodies/services-provided-by-extraterritorial-organizations-and-bodies",
    "workspace": "current",
    "files": {
      "manifest.yaml": "0de98508897145c59da4d135ff489d05deded6878f22ab8ee3f269abc0a7ba0d",
      "pcr.en-US.md": "00f4e771ca0295e65519b366c27eb7947529c73dc6d1ccdc14322851e92a1bf3",
      "pcr.zh-CN.md": "5214c8719777d1c5fb15371c678605534eedba1675aa55bd8d8d413454bb7462",
      "structured.yaml": "2d5adc98e07b3e60b18e55cb9c9a772615274888cde03e53f23df10fd2a573cf"
    },
    "author_id": "/root/author_96111",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "The reference output is one qualifying act for one person and instrument after the first valid paper certificate is issued and picked up at the mission. Failed appointments and reissues of the same act are not new output.",
        "evidence": [
          {
            "pcr_pointer": "§3, c_close_case and c_normalize",
            "source_ref": "materials:f8208261d84e384ea84e4a82d835898cbc5edf725ca668ef679fb321f4a255a4/physical-signing-and-collection-option",
            "locator": "section How to Apply: sequence and in-Embassy collection alternative",
            "observation": "The embassy describes signing and attending its office, followed by elective in-person collection or mailing. Only actual collection closes the selected route. Payment, pages and visits cannot establish this count."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "The paper balance distinguishes the original private instrument, claimant-supplied supporting copies, issuer certificate paper, retained files, openings, closings, returns and confidential waste. Retained or returned papers do not become waste by assumption.",
        "evidence": [
          {
            "pcr_pointer": "b_print_held, c_paper_stock and consular_confidential_paper",
            "source_ref": "materials:f8208261d84e384ea84e4a82d835898cbc5edf725ca668ef679fb321f4a255a4/supporting-paper-and-independent-witness-boundary",
            "locator": "section What to Bring: no on-site copier/printer statement, private instrument, independent witness, retained copies",
            "observation": "The provider asks applicants to bring an additional set for its records and identifies a lack of onsite copying or printing. Supplied material, retained stock and separately procured printing each need actual evidence."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Direct case resources are assigned only once, residual shared resources use all relevant occupants or tasks, and identifiable rework is attributed to its original cohort. A purchased print service is reconciled with its coverage before any separate paper, power or equipment is added.",
        "evidence": [
          {
            "pcr_pointer": "a_direct, a_shared, a_life_and_bundles, a_fail and c_duty",
            "source_ref": "materials:febe089c8d19d6c07ad1b0cf7fca093c55f405988247f88090d9d69c5bf78577/document-acknowledgment-separate-from-jurat",
            "locator": "section Notarial Services item categories: Acknowledgement versus Jurat and Deposition",
            "observation": "One mission lists acknowledgment, jurat and deposition as distinct activities. It gives no physical consumption shares. The PCR allocates observed counter and room activity across all benefited work rather than using fees."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "CPC 99000 includes the foreign embassy as service provider. The method narrows that class to a specific individually delivered consular acknowledgment. Host-country public/private notaries, corporate acknowledgments, authentication and separate diplomatic services are outside the gate.",
        "evidence": [
          {
            "pcr_pointer": "§§1–2 and b_external_and_comparison",
            "source_ref": "materials:da489c4c04ed8c39e69335e21da868cc61f9648a5da8ea337c6769e83d2717f2/cpc-99000",
            "locator": "pdf_page 534, section CPC 3.0 99000 Services provided by extraterritorial organizations and bodies, PDF p534",
            "observation": "The official CPC 3.0 explanatory notes on PDF page 534 expressly name services supplied by embassies and representations of other countries as well as international organizations. The boundary does not use a general notarial service as a proxy."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "The mission's processing and pickup description and separate fee categories support the kind of service. Published historical outreach counts are neither this counter's delivered certificates nor physical inventory. The method requires actual matched case and operating data.",
        "evidence": [
          {
            "pcr_pointer": "§1, c_close_case and c_normalize",
            "source_ref": "materials:73e1298d782caf270c16224caea9aa46c756db0a6ec9e35602faa4ef1ac6584a/historical-actual-notarial-documents-mixed-output",
            "locator": "section 2024 annual outreach, actual rendered consular service totals",
            "observation": "The embassy reports a 2024 outreach total for notarial documents together with other consular activities. It does not identify this site's individual acknowledged-and-collected subset, its energy, or its paper consumption."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "Sealing equipment, printing material, toner and binding rows are conditional on actual technology and allocation. A distinct U.S. comparator is not an equipment specification for the Philippine mission. Unverified concrete flow UUIDs remain explicit gaps.",
        "evidence": [
          {
            "pcr_pointer": "b_print_held, consular_seal_press, consular_laser_printer and consular_purchased_print",
            "source_ref": "materials:eb5e05745b2934a21cb96566c46543564533d4511ee6290c84277a98b79579e5/reusable-sealing-press-for-notarial-work",
            "locator": "section 2 FAM 152.3 Sealing Equipment at Foreign Service Posts",
            "observation": "The U.S. department describes an impression seal attached to a press mechanism. This makes that specific technology plausible where observed. It gives no evidence of a particular press, printer, mass, service life or Tiangong flow at the reference post."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both language versions and their projection preserve the single individual and instrument, in-person issue and pickup, corrections counted once, and the reserve/stock and zero-denominator rules. They separate a private witness, jurat or apostille from the officer's acknowledgment.",
        "evidence": [
          {
            "pcr_pointer": "Bilingual §§1–3, 5 and 9, c_close_case and c_normalize; structured.yaml",
            "source_ref": "materials:f8208261d84e384ea84e4a82d835898cbc5edf725ca668ef679fb321f4a255a4/actual-embassy-private-document-paper-certificate",
            "locator": "section Consular Notarization: private document, personal appearance and covering certificate",
            "observation": "The mission describes a covering notarial certificate with an embassy seal and consular officer signature for private documents. The Chinese and English rules preserve that physical output and the same evidentiary limits."
          }
        ]
      }
    ]
  }
}
```
