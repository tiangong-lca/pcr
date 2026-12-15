---
title: "Accept batch cpc-91-92-wave-002 cpc-91134 CPC mapping"
docType: "decision"
scope: "repo"
status: "accepted"
authoritative: true
owner: "tiangong-lca-pcr"
language: "en"
lastReviewedAt: "2026-12-08"
---

# Batch cpc-91-92-wave-002: cpc-91134

Decision: Reviewed six evidence-backed boundaries for upgrades in place. Each of the original CPC 3.0 service methods requires an exact-byte machine plus independent factual review and full integration qualification before mapping acceptance.

Approved by codex-cpc-91-92-controller at 2026-12-08T06:49:43.902Z.

Reuse search: Frozen original only; reconciled shared accepted mappings in both directions at the wave baseline. Reuse the retained source and scope investigation controller/91134-controller-supplement-20261208.json (SHA-256 17241cc03ed328ee50e2f34c3a4d90f54e66df2f1ad4bcbea0e5d858e6ed06b6). A case assertion needs the directly checked supporting original, and study quantities need independent contextual records.

Semantic boundary: First formal UK Maritime and Coastguard Agency Port State Control findings package supplied to the master for one completed initial inspection episode of a foreign commercial vessel in a UK port. Distinguish actual DESPINA K 2024 inspection and contemporaneous mandatory handover workflow from any specific signed receipt; exclude later rectification, detention-release rounds and ship operation. Frozen CPC p.492 explicitly covers government water transport regulation.

Accept narrower from CPC 3.0 91134 to pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-transport-and-communications (library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/public-administrative-services-related-to-transport-and-communications).

Author commit (author_commit): 9825c3427316cc630d35f4684da391a7d4f1570c; author: codex-author-91113; independent reviewer: codex-cpc-91-92-controller.

The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.

Classification acceptance is not methodology/translation approval or publication.

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/public-administrative-services-related-to-transport-and-communications",
    "workspace": "current",
    "files": {
      "manifest.yaml": "36f85b6312050bcf5e30d07f85b0e8dfa8144a59087aecdd8a0fc3392433504f",
      "pcr.en-US.md": "cf8edf858311d9aa86131d0b8bade470825715f1f2a9e174cb8400a3ab5689fe",
      "pcr.zh-CN.md": "332f304f4715e19f62f33d19b17eb0298522f9f0f09785761eeae6bfd26c930c",
      "structured.yaml": "c73680b83605260af3aa3d66668c65d4fb2809caf3f62fab02639247ba5454ab"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "9825c3427316cc630d35f4684da391a7d4f1570c"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/community-social-and-personal-services/public-administration-and-other-services-provided-to-the-community-as-a-01837dcb/public-administrative-services-related-to-transport-and-communications",
    "workspace": "current",
    "files": {
      "manifest.yaml": "36f85b6312050bcf5e30d07f85b0e8dfa8144a59087aecdd8a0fc3392433504f",
      "pcr.en-US.md": "cf8edf858311d9aa86131d0b8bade470825715f1f2a9e174cb8400a3ab5689fe",
      "pcr.zh-CN.md": "332f304f4715e19f62f33d19b17eb0298522f9f0f09785761eeae6bfd26c930c",
      "structured.yaml": "c73680b83605260af3aa3d66668c65d4fb2809caf3f62fab02639247ba5454ab"
    },
    "author_id": "codex-author-91113",
    "reviewer_id": "codex-cpc-91-92-controller",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One first supplied statutory inspection report is counted for a distinct completed foreign commercial vessel episode. A detention outcome, number of deficiencies or later release does not multiply the first output.",
        "evidence": [
          {
            "pcr_pointer": "§§1,3–4 episode_count and 8 cp_issue",
            "source_ref": "materials:ce97205bd40e09c2cb6d53204a4ca00ae2d34c797bfd2eb6620bc51bcace48c3/required-copy-at-completion",
            "locator": "Regulation 7 point-in-time 7 June 2024",
            "observation": "Prepare completed report and provide copy to master required. Rules require positive actual delivery evidence in the study, beyond statutory obligation."
          },
          {
            "pcr_pointer": "§§1,5 first_report_gate and 8 report_dedup",
            "source_ref": "materials:1927000c2db7f37cec1ae12d2b3350d33adbc271d0d33064d472bdea4792d184/despina-k-distinct-dates",
            "locator": "June 2024 release listing PDF p.8 DESPINA K, IMO9559690; p.2 summary",
            "observation": "Newport inspection 7 June and release 19 June are different events. Repeated publications derive from the same administration and are not independent inspection counts."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "Physical material accounting separates the initial report output and internal findings from retained materials, records supplied to the master, discarded stock and additional incremental work.",
        "evidence": [
          {
            "pcr_pointer": "§§6 first_report and shared_support; §8 cp_media and material_reconcile",
            "source_ref": "materials:318ba0e42cdc855d37a42b60e3b7ae150bd640e3050cddc7689966a69e0f86ff/authority-inspection-aggregate",
            "locator": "MCA 2024–25 Annual Report, PDF pp.42–46, resource and reported waste boundary",
            "observation": "Annual material categories reflect only their provider boundary. Actual stock, transferred media, segregation and quantities require same-cohort observations; checks or deficiency records do not establish measured material yield."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "Allocate actual case use only after direct subdivision. Include other inspections and non-output or unrelated stages as users of any genuinely shared pool, then match full-life drivers to acquired assets without stage overlap.",
        "evidence": [
          {
            "pcr_pointer": "§§7 split_before_share, shared_leg, lifetime_use, case_balance and 8 physical_share, equipment_share",
            "source_ref": "materials:139a45fdca6298dd5e2108493491af9ed97b04482f8577a2bac1adfab76d5bcb",
            "locator": "Corrected PEF Annex I §§4.4.3–4.4.4 and 4.5",
            "observation": "Physical attribution is appropriate when tied to actual process service; complete all-user exposure, defined case accounting and explicit idle/unassigned portions prevent arbitrary changes to eligible case intensity."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "Government maritime transport regulation places the verified initial service within 91134. Reported support and authorizations differ from routine vessel activities, private vetting, separate enforcement and later rectification, detention-release or repair.",
        "evidence": [
          {
            "pcr_pointer": "§§1–2,5 public_case_gate and first_report_gate",
            "source_ref": "materials:8fde0141965020e0387aedaaafca997ee519218eb99fa5ea07b237f5d85cc98a/water-transport-scope",
            "locator": "Frozen CPC PDF p.492, 91134 explanatory note",
            "observation": "Government water transport regulation is included in 91134. Evaluate the actual authority purpose, even when one provider or physical journey serves multiple parties."
          },
          {
            "pcr_pointer": "§5 first_report_gate and §9",
            "source_ref": "materials:19939fb8a8140a2073216b4f57a929cd96bf19adf3e85dfaae48d2f8551374d1",
            "locator": "Historical guidance §§9.4, 12.1–12.3",
            "observation": "Flag notification associated with that report and later rectification and release have different events; the required copy to master defines the main modeled gate."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "Actual inspection and distinct case disposition are supported. Historical and contemporary legal procedural information is applied by date. Aggregate statistics are not per-case quantities or signed handover proof.",
        "evidence": [
          {
            "pcr_pointer": "§1 historical case; §§8 case_provenance and variation",
            "source_ref": "materials:29f62968a8b0cc82813aa7a5b6122aa244d4798ae773c22d42e158be62f6fce4",
            "locator": "MCA 15 July 2024 notice, DESPINA K entry",
            "observation": "Named actual inspection and date/details corroborate occurrence. Source does not supply exact report handover, resource amounts or timing of a case increment."
          },
          {
            "pcr_pointer": "§1 applicability and §5 first_report_gate",
            "source_ref": "materials:e98747d8e8efc572ccac742aa4ab131aaf6966dabcb39d19e12099a140295aad/first-report-and-master",
            "locator": "S.I. 2026/563 commences 23 June 2026, regulation 10 and Schedule 1",
            "observation": "Contemporary reporting requirements preserve first provision, but this instrument is distinct from the instrument that was in force on 7 June 2024."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "An appropriate case can involve distinct preparation, observed attendance, any authorized disjoint commissioned work and first report delivery. The inventory distinguishes actual travel, field increments, support, physical media, electricity and associated fuel and lifecycle boundaries.",
        "evidence": [
          {
            "pcr_pointer": "§§5 ship_increment; 6 four processes; 8 cp_field and attributable_increment",
            "source_ref": "materials:32d9290f34dfcc084e92546da9f4e9caf015c8af6b0cf362d6b09118acdd7937/report-and-flag-notification",
            "locator": "MGN 711 PDF pp.4–7, §§6,8 and 11–12",
            "observation": "Inspection scope varies by case. Incremental measured carrier use only enters with observed causal activity. Routine vessel load, repair, speculative tests and post-report follow-up stay outside. Actual UUIDs remain individually unresolved where not matched."
          },
          {
            "pcr_pointer": "§8 cp_legs, cp_office and shared_trace",
            "source_ref": "materials:318ba0e42cdc855d37a42b60e3b7ae150bd640e3050cddc7689966a69e0f86ff/authority-inspection-aggregate",
            "locator": "Annual Report PDF pp.29,42–46",
            "observation": "The 1,393 PSC inspection count and overall reporting of authority travel and waste relate to provider operations, but are not a compatible intensity denominator or evidence of any one actual mode."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "The paired English and Chinese renderings align on the inspection episode, required first receipt by master, distinct case stages/outcomes, physical flows and all-user and lifetime attribution.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md and pcr.zh-CN.md §§1–11, especially §§3–5 and 7–9",
            "source_ref": "materials:ce97205bd40e09c2cb6d53204a4ca00ae2d34c797bfd2eb6620bc51bcace48c3/required-copy-at-completion",
            "locator": "Regulation 7 (7 June 2024); bilingual source-driven rules and cards",
            "observation": "The same eight qualifiers, four process roles, 25 potential atomic exchanges, actual first provision evidence and separate initial versus post-report activities are preserved with the same positive N and same physical processing boundaries."
          }
        ]
      }
    ]
  }
}
```
