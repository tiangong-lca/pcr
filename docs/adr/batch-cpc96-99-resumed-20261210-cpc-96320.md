---
title: "Accept batch cpc96-99-resumed-20261210 cpc-96320 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-96320

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using services of authors, original works of authors, musical scores, sound recording. Adjacent material titles include Own-account literary and artistic original creation / Sound recording original production / Engineer-operated studio sound recording and digital handoff. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Commissioned composition and delivery of one original notated concert score to an identified commissioner. Model composition, revision, proofing and actual delivery, distinguishing commissioned work from an own-account score and live performance.

Accept narrower from CPC 3.0 96320 to pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.services-of-authors-composers-sculptors-and-other-artists-except-performing-artists (library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/services-of-authors-composers-sculptors-and-other-artists-except-performing-artists).

Author commit (author_commit): 9ca01758587d0edfa543e414d3848f5c3baeb061; author: /root/author_98000; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/services-of-authors-composers-sculptors-and-other-artists-except-performing-artists",
    "workspace": "current",
    "files": {
      "manifest.yaml": "6855332e85f53728e0d4309f31c2bafc2967f26b7065bde028374e682307758f",
      "pcr.en-US.md": "4d86541444f58503407595cebdadec9598845d609a30e24d5d0d692524e2fe10",
      "pcr.zh-CN.md": "355015604a278a9919c60cba98b94bf4df437fcc4a311bb7967dc09883e6c21b",
      "structured.yaml": "d294b9ae438204bbabbb3c81dab38879165676a21eb312ed1ad595cef7c519af"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "9ca01758587d0edfa543e414d3848f5c3baeb061"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/services-of-authors-composers-sculptors-and-other-artists-except-performing-artists",
    "workspace": "current",
    "files": {
      "manifest.yaml": "6855332e85f53728e0d4309f31c2bafc2967f26b7065bde028374e682307758f",
      "pcr.en-US.md": "4d86541444f58503407595cebdadec9598845d609a30e24d5d0d692524e2fe10",
      "pcr.zh-CN.md": "355015604a278a9919c60cba98b94bf4df437fcc4a311bb7967dc09883e6c21b",
      "structured.yaml": "d294b9ae438204bbabbb3c81dab38879165676a21eb312ed1ad595cef7c519af"
    },
    "author_id": "/root/author_98000",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "A known commissioner orders a new work. One complete and version-matched digital score/parts package requires successful delivery and the commissioner’s approval; further PDFs, purchasers, proof versions or payment milestones do not produce additional items.",
        "evidence": [
          {
            "pcr_pointer": "§§2–4 and §8 count_closed_scores",
            "source_ref": "materials:8b829ea51732f55d8fb2705adb15a4c565eeadf9be2e2b208ad3ad92ffa72b95/digital-score-and-written-acceptance",
            "locator": "paragraph Sections 1 and 2, pdf_page 1",
            "observation": "Yale’s commission template requires complete digital score and parts, progress review and acceptance. An unexecuted template supplies contractual structure, not a completed case."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Proof-paper stock, spoiled sheets, powder, whole cartridges including residual material, and returned cartridges have explicit quantities and transfer routes. Data copies, failed uploads and retained storage are quantified through closure independently of the one output.",
        "evidence": [
          {
            "pcr_pointer": "§§6–9 proof_paper, proof_toner, supplied_toner_cartridge, retired_toner_cartridge and verify_storage_closure",
            "source_ref": "materials:e0a355bbe36b07cf15e42174bb7e24087edafb473e7de3f1f8664674295ba0e6/select-parts-and-pdf-export",
            "locator": "paragraph Exporting your score and Graphical formats: PDF",
            "observation": "The notation software documentation allows separate or combined part export. A file, transfer or copy can therefore be evidence of physical processing without constituting another commission."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "The composer, subcontracted engraving and a bundled premiere, recording or publication are separated before allocation. Metered workstation/office loads, digital transfer and storage and proof devices use physical drivers and disjoint supplier coverage, including tariff-independent closure of work in progress.",
        "evidence": [
          {
            "pcr_pointer": "§7 allocate_separable_tasks, allocate_workspace, allocate_life and allocate_media",
            "source_ref": "materials:96d7297a6036839b414ca1d179eb9d7de5553d4e24f90b2bf55b8ab0925dd815/pef-subdivision-and-physical-relationships",
            "locator": "paragraph Annex I §4.5 decision hierarchy; PDF pp.87–88, pdf_page 87",
            "observation": "The PEF treatment of multifunctionality supports subdivision followed by justified physical allocation. No fee percentage or default per-GB coefficient is supplied."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "The original 96320 covers commissioned creation for an already identified buyer. It excludes an own-account original offered to the market, selling performance rights, live performance, or creating a recorded master; the public relation is narrower.",
        "evidence": [
          {
            "pcr_pointer": "§§1–2 and 9 verify_scope; manifest.classification_refs",
            "source_ref": "materials:df33d1891e096065e2fc9f685637eb02a52f2a63b4c8ba410d7edefda1c67aa3/commission-versus-own-account",
            "locator": "paragraph Subclasses 96320 and 96330 through own-account note, pdf_page 526",
            "observation": "UNSD includes composer services under 96320 but defines own-account original scores without a contract or known buyer under 96330."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "Actual TMTA commission decisions describe a programme that also includes performance. MTNA and Yale contract templates support delivery and distinct obligations. None provides a measured score-only inventory; the method requires evidence of the specific project and its boundaries.",
        "evidence": [
          {
            "pcr_pointer": "§§5, 9–11 verify_gate and sources",
            "source_ref": "materials:58386c0ddf2092e4402fe50e17914fbe2d16ca6d408b75f415d0d275cbfe5348/actual-affiliate-commissions",
            "locator": "paragraph Commissioned Composer, selection and Past Winners",
            "observation": "TMTA identifies the selection and actual awarding of a composition commission and a subsequent convention presentation. It does not document environmental quantities or a stand-alone score-only bill."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "Physical office energy, local storage, purchased hosting and network, notation hardware and consumables are separately declared. The instrument controller is an input asset, distinct from a live performance. Sixteen exchange UUIDs and the reference product remain unresolved; the count property and group identify units only.",
        "evidence": [
          {
            "pcr_pointer": "§§4, 6 and 8; manifest.review_metadata.unresolved",
            "source_ref": "materials:65e1219e62e325e145abb4791a35b3a821d329158b2b8c3eb2fa65a92b19d6d6/itu-actual-asset-life",
            "locator": "paragraph ITU-T L.1410 §7.1.5, PDF p.31 printed p.19, pdf_page 31",
            "observation": "ITU addresses the importance of actual operating life in interpreting equipment inventories. It does not supply the life, physical usage or public product identity for any project device."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "Both texts count an accepted and delivered score/parts package and close digital custody at the later gate. They retain sixteen atomic exchanges and protocols, shared commissioning, the printing options and distinct performance/recording obligations. Fourteen tables and ten reference qualifiers align.",
        "evidence": [
          {
            "pcr_pointer": "Both texts §§3, 6–9; projection and scope-links.json",
            "source_ref": "materials:8b829ea51732f55d8fb2705adb15a4c565eeadf9be2e2b208ad3ad92ffa72b95/premiere-is-distinct",
            "locator": "paragraph Section 3, pdf_page 1",
            "observation": "Yale handles the world-premiere rights in a separate contractual section. Both languages preserve that separation and do not use a performance as acceptance of the score."
          }
        ]
      }
    ]
  }
}
```
