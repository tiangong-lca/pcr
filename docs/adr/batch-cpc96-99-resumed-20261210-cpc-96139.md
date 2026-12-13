---
title: "Accept batch cpc96-99-resumed-20261210 cpc-96139 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-10"
---

# Batch cpc96-99-resumed-20261210: cpc-96139

Decision: Authorize in-place authoring within each reviewed narrower service boundary. Each accepted edge requires independent exact-byte factual and machine evidence, both-direction uniqueness and complete pack validation. Scientific approval and release remain separately governed.

Approved by codex-cpc-96-99-controller at 2026-12-10T05:30:19.545Z.

Reuse search: Checked the normalized CPC 3.0 leaf and original manifest, both endpoints of the accepted mapping, and the material PCR catalog using post-production services, compression, duplication of masters, streaming services. Adjacent material titles include Commissioned VHS transfer to a digital preservation master / Compression-ignition internal combustion piston engines, of a kind used for the propulsion of vehicles other than railway or tramway rolling stock / Parts of spark-ignition reciprocating, compression ignition or rotary internal combustion piston engines. The selected activity and service output are bounded as described above. Retain the original service identity, reuse relevant measurement/allocation rules, and substantiate the specific operational route before factual acceptance.

Semantic boundary: Contract encoding and compression of a supplied picture master into one specification-defined set of streaming video renditions. Count accepted sets and all actual failed encodes and checks, excluding hosting and format transfer for preservation.

Accept narrower from CPC 3.0 96139 to pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.other-post-production-services (library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/other-post-production-services).

Author commit (author_commit): 234ae0454bb4a117de28111008e7e1716f1c8b31; author: /root/author_96111; independent reviewer: /root.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/other-post-production-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "51900c6e59c25629a6eebdb8cfac1fd7f7ea8f30f743e27a7f5a067730639430",
      "pcr.en-US.md": "b949b7ba66f2de2cfd0bbfdab805a1c0e121bc8920fb2ead7511e90f7c56468c",
      "pcr.zh-CN.md": "27303c7147e9eb8ce1f525ab0b679490148138ed45d0b985940d7cf98decf98d",
      "structured.yaml": "aaeee7e99a229372d0772e64ab591cb75a3f62cb76cd9d04c1f58b99a30a8a2f"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "234ae0454bb4a117de28111008e7e1716f1c8b31"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/recreational-cultural-and-sporting-services/other-post-production-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "51900c6e59c25629a6eebdb8cfac1fd7f7ea8f30f743e27a7f5a067730639430",
      "pcr.en-US.md": "b949b7ba66f2de2cfd0bbfdab805a1c0e121bc8920fb2ead7511e90f7c56468c",
      "pcr.zh-CN.md": "27303c7147e9eb8ce1f525ab0b679490148138ed45d0b985940d7cf98decf98d",
      "structured.yaml": "aaeee7e99a229372d0772e64ab591cb75a3f62cb76cd9d04c1f58b99a30a8a2f"
    },
    "author_id": "/root/author_96111",
    "reviewer_id": "/root",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One accepted on-demand HLS set joins the order, finished master version, programme interval and approved ladder. A playlist, segment, rejected variant or job callback cannot independently satisfy the unit.",
        "evidence": [
          {
            "pcr_pointer": "§§2–4 m_ref, v_ref, accepted_hls_set",
            "source_ref": "materials:c565aa775a842c5e64bfcf32a4c101227d9ac1e30746fc0976fb4771a2845c72/multi-variant-metadata",
            "locator": "section §9, Multivariant Playlist",
            "observation": "Apple specifies variant metadata in the multivariant playlist. Completeness is judged over the referenced playable package and agreed scope, plus verified receipt and authorization."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "The master is inherited. Job attempts, corrupt-source failures, temporary objects and repeated network transfers enter the physical workload; only a completed qualifying set enters N. Disk disposal uses actual retired material rather than deleted file volume.",
        "evidence": [
          {
            "pcr_pointer": "§§6–8 encoding_scratch_ssd, c_normalize, c_data, c_life",
            "source_ref": "materials:fea50c74c558e1d1e3a3de6fc7572ac006123663c70f43c2c486aecdcb32d72a/failed-source-jobs",
            "locator": "section Migration",
            "observation": "The CoStar migration account distinguishes source-processing failures and completion callbacks from files actually usable by their recipient. Its failure frequency does not supply the study denominator or default losses."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "The model separates HLS from other output formats, then assigns shared decoding and server duty by evidenced common use. Bundle coverage, device life, submeter and facility data, and temporary storage and transfer are reconciled so the same hardware and electricity appear once.",
        "evidence": [
          {
            "pcr_pointer": "§§5–8 b_supply, a_work, c_energy, c_life",
            "source_ref": "materials:9c0539386acaf50a231da3169019c1d030d7caa7db1956a08c69b3dabd31f205/physical-causality",
            "locator": "pdf_page 87, section Annex I §4.5 Handling multi-functional processes",
            "observation": "Annex I §4.5 supports subdivision and physical allocation of common functions. A directly measured subload is deducted only from a matching parent interval; common load is shared across all beneficiaries."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "UNSD includes format conversion and compression under 96139. The original PCR narrows the class to commissioned compression of an existing finished master into an adaptive VOD package, excluding preservation, public delivery, live encoding and editorial modification.",
        "evidence": [
          {
            "pcr_pointer": "manifest.yaml classification_refs; §§1–2, b_gate, v_cut",
            "source_ref": "materials:7759456757517c79462055c48f55c1660ee5dafc4d7d3e787b9eae68934dc4ed/cpc-96139",
            "locator": "pdf_page 524, section CPC 3.0 96139 Other post-production services, pp. 524–524",
            "observation": "The official subclass explicitly names compression but supplies neither a technology profile nor an environmental factor. The method identifies HLS selection as its own documented subset."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "The CoStar case establishes file-based processing among other services and HLS among other outputs. Prices, savings, throughput and the former combined hosting arrangement are not extrapolated to this service's resource intensity.",
        "evidence": [
          {
            "pcr_pointer": "§1; §11 aws-costar; dq_resource",
            "source_ref": "materials:fea50c74c558e1d1e3a3de6fc7572ac006123663c70f43c2c486aecdcb32d72a/purchased-and-replacement",
            "locator": "section History",
            "observation": "The original supplier/customer account distinguishes the earlier combined service from the customer-managed replacement. I checked the case against the PCR's exclusion of persistent hosting."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "Variant selection, individual outputs and media groups are recorded from actual job settings and QC, with nonoverlapping handling for local or purchased computation. The service and 10 atomic exchanges retain explicit identity gaps.",
        "evidence": [
          {
            "pcr_pointer": "§§4–6 b_encode, b_supply, dq_package; manifest.yaml review_metadata",
            "source_ref": "materials:3c04aa38df60574dba6b1495c9c6a0678b14cfb0ac6beab46bbdc6664df8fd02/per-title-rendition-selection",
            "locator": "section Understanding automated ABR",
            "observation": "AWS describes input-dependent selection from candidate renditions. Project-specific ladder and execution records support the technical model; billable outputs cannot establish actual compute energy or published exchange IDs."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "EN and ZH agree on the seven qualifiers, one source interval, at least two playable video bitrates, order closure, nonfinal attempts, physical versus service inventories and separate GB and GB·h. Both contain 14 structurally consistent tables.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md §§1–9; pcr.zh-CN.md §§1–9; c_data, dq_package",
            "source_ref": "materials:c565aa775a842c5e64bfcf32a4c101227d9ac1e30746fc0976fb4771a2845c72/segments-and-vod-coverage",
            "locator": "section §§7 and 8, Media Segmentation and Media Playlists",
            "observation": "Apple defines segmentation and VOD continuity. I compared the two renditions' coverage and timing checks, source/track boundaries and QC-to-receipt rule against those delivered-file conditions."
          }
        ]
      }
    ]
  }
}
```
