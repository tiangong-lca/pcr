---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.general-liability-reinsurance-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# General liability reinsurance services

## 1. Scope and Applicability

Use this PCR for an actually delivered, reconciled reporting interval of commercial general liability (CGL) quota-share protection provided by an assuming reinsurer to a distinct originating insurer. Eligible original policies cover third-party liability from ordinary commercial operations. Require a separately identifiable proportional CGL scope, at least one eligible policy exposure actually assumed and in force during the interval, and a matched interval close. Determine the eligible scope from policy classifications, effective dates and endorsements. A policy can have attached before the reporting interval if its continued effective cover is documented. Explicitly reported zero losses can qualify. An absent report or an unresolved scope does not establish an output.

The New York State Department of Financial Services examination of Kingstone Insurance Company as of 31 December 2011 identifies an in-force CGL quota-share treaty for the period beginning in 2011 and an independent CGL excess-of-loss treaty. Other lines are listed separately. The regulator reviewed in-force ceded agreements and validated Schedule F reporting and supporting risk-transfer analysis at program level. Kingstone's FY2011 Form 10-K corroborates the writing and cession of non-auto CGL under that quota share and a separate excess treaty. Here Kingstone is the originating insurer and recipient of the ceded protection. Its separately reported assumed business does not establish an assuming counterparty in this case. Kingstone's FY2013 Form 10-K records actual adjustments to earlier cessions at commercial lines treaty transitions. These records establish actual CGL cession and later servicing activity, with treaty years and later revisions kept distinct. They do not disclose a matched policy ledger, a row-specific assuming counterparty, case payments or a cedant-acknowledged close for the governed unit.

First Acceptance's September 2015 Form 10-Q separately reports CGL premium cessions and CGL losses and loss adjustment expense. This is independent evidence that line-specific reporting can be distinguished from auto and property activity. Its separate treaty adjustment is not evidence of an equivalent CGL quota share or close. The subsequent Form 10-K identifies the annual quota-share agreements discussed there as homeowners agreements. The Penn-America and Penn-Star exhibit identifies originating insurers, a distinct assuming entity and a liability section subject to an excess threshold. Treat the signed exhibit as evidence of these boundaries. The three issuer records concern different programs and cannot be joined to qualify one interval.

CPC 3.0 subclass 71435 covers liability reinsurance. This PCR covers the narrower original CGL quota-share route. Exclude direct liability insurance (71335), any standalone excess or umbrella layer, professional liability and surety, commercial and personal motor, aviation, freight, workers' compensation and employer liability, personal lines, fixed property, retrocession and inseparable bundled cover. Policies carrying distinct eligible and excluded sections qualify only where the eligible scope and its work are demonstrably separable. Original policy origination, ordinary policyholder servicing, direct claim investigation, remediation and the insured commercial activity are outside the assuming-side inventory.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.general-liability-reinsurance-services |
| classification_refs | CPC 3.0 71435 General liability reinsurance services, narrower scope |
| covered_products | One reconciled reporting interval of actually performed original commercial general liability quota-share protection with verified attached policy exposure |
| excluded_products | Direct underwriting and claims handling, separate excess and umbrella layers, professional liability and surety, auto, aviation, freight, workers' compensation and employer liability, personal lines, fixed property, retrocession and inseparable cover |
| representative_product | One completed CGL quota-share reporting interval, with effective original policy cohort and matched handoff to the originating insurer |
| production_route | Verify original policy and endorsement eligibility → administer assumed protection and report movements → reconcile the period and hand over the agreed close |
| market_state | Covered service actually assumed and elapsed for the agreed period, with a documented reconciled close |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide and reconcile the agreed reporting interval of actual original CGL quota-share protection |
| How much | 1 interval for one cedant, assuming reinsurer, CGL quota-share scope and agreed reporting window, using one recorded version sequence |
| How well | Match effective terms, qualifying policy and endorsement records, evidence of assumption, reconciled report and cedant acknowledgment. Record the status and inventory cut-off for claim follow-up. |
| How long or cycle | Declare window dates, report and close dates and the cut-off for included follow-up. Include attributable preparation, elapsed service and close. |
| reference_flow_link | reconciled_cgl_protection_interval |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Reconciled commercial general liability quota-share reinsurance protection interval |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Cedant and distinct assuming reinsurer; agreement section and version sequence; underlying policy cohort and CGL exposure class; reporting window and effective cover; actual attached policy evidence; endorsement and correction status; report version and cedant acknowledgment; claims status and cut-off; provider sites and workload period; physical inventory and supplier coverage |

Use the native Item(s) with factor 1. Count the matched scope and reporting interval once. Any revisions from the same protection scope remain part of the same lineage. Reissued reports, multiple endorsements or cases, financial postings and the existence of a separate layer do not add outputs. Applied intervals must be nonoverlapping for the same assumed share and policy cohort. When intervals differ in duration, underlying cohort or cut-off, record those differences before comparison.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_interval` | reconciled_cgl_protection_interval | Number of items | Item(s) | Count the completed and reconciled scope once using cp_interval_close. Require actual attached protection and documented reporting status. |
| `measure_electricity` | attachment_power, reporting_power, reconciliation_power | Energy | kWh | Use supplier- and site-matched measured or physically attributed quantities. Convert 1 kWh to 3.6 MJ when required by the linked data. Reconcile supplier and on-site coverage. |
| `measure_storage` | cgl_record_storage | Occupied data volume over time | GB·h | Multiply occupied decimal GB by elapsed hours for each matching segment and sum. Capacity or transfers alone cannot establish occupied volume-time. Record the included replication. |
| `measure_delegated_review` | delegated_cgl_case_review | Number of items | Item(s) | Count each evidenced completed and supplied review once using the matched supplier unit. A case identifier alone does not establish performed review. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The originating insurer has placed eligible commercial general liability policies and separately agreed effective CGL quota-share coverage with the assuming entity. |
| starting_condition_role | Use original policy classes, effective records and endorsements as evidence. Include the assuming-side setup and eligible scope intake activities. |
| product_classification_scope | Original CGL quota-share protection under one effective agreement scope and reconciled reporting window |
| recursive_input_rule | Model attributable resources once across the assuming entity and suppliers. Link any other reinsurance level or reported product separately. |
| upstream_dataset_requirement | Match actual service roles, units, sites and periods. Verify embedded electricity, equipment, compute, storage and premises before adding separately measured resources. |
| disclosure | Disclose covered policy class, versions, linked aggregate reports, period, actual assumption, status of claim follow-up, cut-offs, mixed-layer separation, scope revisions and gaps. Keep supporting records subject to access controls. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `sb_effective_cohort` | cgl_attachment | Include agreement setup and verification of the eligible original policy and endorsement cohort on the assuming side. Track effective exposure movements by reporting window and isolate the quota-share section from separate excess and other cover. | `unsd-cpc3-71435`, `nydfs-kingstone-2011`, `kingstone-sec-2011`, `penn-sec-agreement-2003` |
| `sb_report` | cgl_administration | Include actual coverage administration, distinct assumed-side follow-up on eligible cedant notices, and preparing regular reports and version corrections. Keep a report of zero losses, an open or notified status and a missing status distinct. | `kingstone-sec-2013`, `first-acceptance-sec-q3-2015`, `ec-pef-2021` |
| `sb_reconcile` | cgl_reconciliation | Reconcile the admitted cohort, exclusions, changes and claims status across both parties' evidence for the declared window. Include the matched handoff and attributable late work only through the stated cut-off. Record open work and later adjustments with the existing interval link. | `nydfs-kingstone-2011`, `kingstone-sec-2013`, `ec-pef-2021` |
| `sb_financial_evidence` | all processes | Use premium, reserve, loss and other settlement records to corroborate roles, movement and status. Collect physical activity and supplied service quantities independently of monetary values. | `first-acceptance-sec-q3-2015`, `first-acceptance-sec-fy2015`, `ec-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| cgl_attachment | CGL agreement and policy cohort setup | required | Include attributable setup and verification of actually attached eligible policy and endorsement exposure | Assign to the in-force CGL quota-share section and reporting window | Accepted agreement revision and effective exposure records |
| cgl_administration | CGL reporting and liability case administration | required | Include actual report and scope maintenance, with case follow-up when performed and attributable | Maintain eligible scope and account for actual assuming-side case workload | Matched reporting and case work records |
| cgl_reconciliation | CGL interval reconciliation and handoff | required | Include the effective period close and matched cedant acknowledgment with declared follow-up cut-off | Clear or document differences and verify the reconciled output | reconciled_cgl_protection_interval |

Add separately measured material exchanges for any actual digital, facilities, paper, printing, travel, supplies, treatment or other work used in the governed service. Verify physical coverage and responsibility before counting. Where the cedant, reinsurer or a higher layer share inputs, use measured resources for each responsibility. Treat unverified amounts or use as gaps. Substantiate absent exchanges with evidence.

### Process: CGL agreement and policy cohort setup (`cgl_attachment`)

#### Inputs

##### Product flows

###### Policy cohort setup electricity (`attachment_power`)

Include confirmed electricity delivered to actual assuming-side set-up locations.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum metered or physically attributed electricity for agreement, policy cohort and endorsement setup.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_attachment_power`
- Sources: `ec-pef-2021`

###### Hosted CGL policy record processing (`cgl_record_processing`)

Include independently supplied processing of eligible policy and endorsement records on behalf of the assuming reinsurer.

- Selected flow: Hosted CGL policy record processing service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Count verified supplier processing events in the matching unit. Record corrections as actual work events.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_cgl_record_processing`
- Sources: `ec-pef-2021`

### Process: CGL reporting and liability case administration (`cgl_administration`)

#### Inputs

##### Product flows

###### CGL administration electricity (`reporting_power`)

Include confirmed power for CGL report production and attributable assuming-side case administration.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum actual electricity and remove overlap across devices, premises and linked services.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_reporting_power`
- Sources: `ec-pef-2021`

###### Attributed CGL reporting workstation (`reporting_workstation`)

Include the attributable manufacturing share of the desktop used for reporting and case work when supplier coverage is separate.

- Selected flow: Desktop workstation
- Flow property / unit: Number of items / Item(s)
- Amount rule: Multiply device count by eligible active hours divided by evidenced positive lifetime active hours. Record operating power separately.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_reporting_workstation`
- Sources: `ec-pef-2021`

###### Hosted CGL report storage (`cgl_record_storage`)

Include separately supplied storage for actual eligible CGL reports and case records outside included processing.

- Selected flow: Hosted object storage service
- Flow property / unit: Occupied data volume over time / GB·h
- Amount rule: Sum occupied volume-time on the compatible supplier boundary and count included replication once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cgl_record_storage`
- Sources: `ec-pef-2021`

###### Delegated CGL case administration review (`delegated_cgl_case_review`)

Include a separately supplied and completed administrative review of an eligible cedant notice on behalf of the assuming reinsurer.

- Selected flow: Delegated assumed-side CGL case administration review service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Count verified completed reviews that match the delivered unit, attributable case and layer. Preserve the cut-off.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delegated_cgl_case_review`
- Sources: `ec-pef-2021`

### Process: CGL interval reconciliation and handoff (`cgl_reconciliation`)

#### Inputs

##### Product flows

###### CGL interval reconciliation electricity (`reconciliation_power`)

Include verified electricity for effective period reconciliation and handoff.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum metered or physically attributed electricity after checking earlier and embedded supplier coverage.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_reconciliation_power`
- Sources: `ec-pef-2021`

#### Outputs

##### Product flows

###### Reconciled CGL quota-share protection interval (`reconciled_cgl_protection_interval`)

Count the window once when eligible exposure, actual effective assumed cover and dated cedant acknowledgment are matched.

- Selected flow: Reconciled commercial general liability quota-share reinsurance protection interval
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_interval_close`
- Sources: `nydfs-kingstone-2011`, `kingstone-sec-2011`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `alloc_cgl_layers` | Shared activities across policy classes or reinsurance sections | Subdivide activities by policy class, agreement section, committed version and assuming-side obligation before allocating. A policy can appear in both proportional and excess records. Attribute each resource once across those sections and never count the same protected share twice. | `nydfs-kingstone-2011`, `penn-sec-agreement-2003`, `ec-pef-2021` |
| `alloc_physical` | Shared digital, workplace and equipment inputs | Use verified causal quantities such as metered electricity, active device hours, occupied workspace time or occupied GB·h. Reconcile included shares and other uses to the supplier or measured input total. Exclude financial values and quota-share percentages from physical allocation. | `ec-pef-2021` |
| `alloc_case_period` | Actual liability case administration and subsequent corrections | Match covered case work and later corrections to the identified policy cohort and assumed obligation. Use a once-only activity key where the same case involves direct insurance, separate layers or multiple periods. State which later work is reported separately and reconcile revisions without adding outputs. | `kingstone-sec-2013`, `first-acceptance-sec-q3-2015`, `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_attachment_power | cgl_attachment | attachment_power | Meter and setup work logs | Site, supply, meter scope, period, kWh and linked task | Match the reading or measured activity share to the versioned setup and check overlap. | kWh | Each covered meter segment | Actual agreement and exposure setup | Assuming-side setup sites | per reference flow | Dated meter and activity records |
| cp_cgl_record_processing | cgl_attachment | cgl_record_processing | Supplier usage log | Event key, record version, function, unit, period, region and bundled coverage | Match supplied events to authorized policy or endorsement records and remove other lines and duplicate billing. | Item(s) | Each eligible event | Actual processing of eligible records | Actual supplier region | per reference flow | Verified usage and supplier scope |
| cp_reporting_power | cgl_administration | reporting_power | Meter and report activity records | Site, meter boundary, period, kWh, reporting and case work, embedded coverage | Link metered electricity or verified use shares to eligible jobs and reconcile supplier coverage. | kWh | Each covered meter segment | Actual reporting and follow-up through the cut-off | Actual administration sites | per reference flow | Verified readings and accountable work logs |
| cp_reporting_workstation | cgl_administration | reporting_workstation | Asset and device usage records | Device key, configuration, eligible active hours, lifetime active hours and embedded manufacture | Verify asset and supplier coverage and allocate by compatible recorded active hours. | Item(s) | Each used device | Actual reporting and eligible follow-up work | Actual workstation site | per reference flow | Asset and lifetime use evidence |
| cp_cgl_record_storage | cgl_administration | cgl_record_storage | Provider occupied volume time series | Covered scope, region, tier, occupied decimal GB, duration and replication | Match occupied storage segments to eligible records, covered replication and bundled compute. | GB·h | Each usage interval | Actual storage through stated cut-off | Actual hosting region | per reference flow | Storage telemetry and documented coverage |
| cp_delegated_cgl_case_review | cgl_administration | delegated_cgl_case_review | Delegated appointment and delivery log | Authorized case key, event, accepted deliverable, unit, duty, layer, date and coverage | Match assignment, actual completion and layer. Exclude direct claims handling and overlapping services. | Item(s) | Each actually delivered review | Attributable delegated review through cut-off | Actual review site | per reference flow | Appointment, accepted delivery and covered scope |
| cp_reconciliation_power | cgl_reconciliation | reconciliation_power | Meter and close task records | Site, period, meter scope, kWh, close activities and supplier coverage | Link readings or use shares to reconciliation and handoff and reconcile earlier stages. | kWh | Each covered meter segment | Actual reconciliation and handoff | Actual close sites | per reference flow | Dated metering and matched close work |
| cp_interval_close | cgl_reconciliation | reconciled_cgl_protection_interval | Versioned treaty, effective cohort, report and close records | Party roles, treaty section, versions, classes, effective records, dates, claims status, report and acknowledgment | Match effective assumed coverage and eligible changes and claims status to the reconciled report and cedant acknowledgment. Retain authorized references and aggregate status only. | Item(s) | Once per qualifying reconciled window | Effective period, actual close and follow-up cut-off | Assuming-side work sites and cedant handoff | per reference flow | Matched actual assumption, report version, dated acknowledgment and claims status |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_interval_count` | reconciled_cgl_protection_interval | Count each matched and reconciled scope once if the interval has qualifying attached coverage, effective terms and a documented close. Reported zero losses with verified status qualifies. Missing exposure or unmatched close does not qualify. | cp_interval_close and matched records | Count of reconciled protection intervals in Item(s) | `nydfs-kingstone-2011`, `kingstone-sec-2011` |
| `calc_physical_share` | Physically shared exchanges including workstation manufacture | Multiply the shared quantity by recorded eligible use and divide by the compatible positive use total. For device manufacture use the eligible share of evidenced lifetime active use. Reconcile allocations to the shared total. | Resource total and compatible use evidence | Allocated exchange amount in its own unit | `ec-pef-2021` |
| `calc_reference_quantities` | All inventory rows | Deduplicate and sum compatible attributable quantities. Divide by the verified positive interval count, equal to 1 Item(s) for one qualifying interval. Preserve each exchange numerator and withhold per-interval results when the denominator is unverified. | Reconciled quantities and verified interval count | Quantities per reference flow | `ec-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_role_version | Original insurance and assumed protection | Verify separate parties and the actual CGL quota-share scope and version sequence. Verify the coverage boundaries of endorsements and separate treaty layers. | Controlled contracts and matched role and version registers |
| dq_coverage_window | Effective exposure and reporting window | Verify eligible policy class, actual attachment and coverage overlap with the elapsed window. Require nonoverlapping counted scopes and identify corrections to prior intervals. | Matched anonymized policy and endorsement evidence and effective-date ledger |
| dq_close_status | Close and claims | Verify matching report and acknowledgment and a dated actual claims status for the chosen cut-off. Distinguish evidence of reported zero losses, actual case work, open work and missing evidence. | Versioned report, dated cedant acknowledgment and authorized status references |
| dq_inventory | Physical work and confidentiality | Verify sites, quantities, units, material supplier coverage and role boundaries. Restrict evidence to authorized references and aggregate claims status. | Resource and supplier records, inventory coverage and controlled evidence references |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `val_scope` | Product boundary | Require actual originator-to-reinsurer commercial general liability and a separable in-force quota-share section. Separate underlying insurance, a separate excess layer, other insurance classes and retrocession. | `unsd-cpc3-71435`, `nydfs-kingstone-2011`, `kingstone-sec-2011`, `penn-sec-agreement-2003` |
| `val_reconciliation` | Reference quantity | Require compatible version, effective exposures, declared window, reconciled report and dated cedant acknowledgment. Verify claim status at the explicit cut-off. Program-level financial filings or payment records alone cannot establish the reference output. | `nydfs-kingstone-2011`, `kingstone-sec-2013`, `first-acceptance-sec-q3-2015` |
| `val_case_layer` | Report and claims work | Reconcile policy class and layers before counting work. Verify activities and supplier responsibility, eliminate duplication with direct or other layer work, and preserve the original interval link for revisions. | `kingstone-sec-2011`, `kingstone-sec-2013`, `ec-pef-2021` |
| `val_physical` | Inventory completeness | Require finite nonnegative physical quantities, compatible units, a verified positive count, attributable work and no duplicated supply. Disclose material unresolved flow identity, quantity and supplier coverage. | `ec-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Life-cycle inventory for one reconciled interval of original CGL quota-share protection |
| downstream_use | Model assuming-side service where the effective cohort, reporting window, claim follow-up and physical inputs are evidenced |
| allowed_use | Compare compatible reconciled periods when duration, covered scope, case follow-up, cut-offs and resource boundaries are disclosed |
| excluded_use | Legal, financial or insurance pricing advice, actual losses or claim outcomes, underlying business footprints, direct insurance, other layers and retrocession |
| required_metadata | Reference qualifiers, exposure class, role and version evidence, period and matched acknowledgment, claims status and cut-off, work sites and supplier boundaries |
| required_quality_disclosure | Reconciliation status, coverage and allocation evidence, overlapping roles or layers, actual later work, unresolved material quantities and uncertainty |
| update_trigger | Change to agreement scope or versions, eligible coverage, period, amendments, close, claims status or cut-off, suppliers or material inventory evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-71435 | official_guidance | [UNSD CPC 3.0 explanatory notes, 30 June 2025, PDF p. 388 and subclass 71335](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=388) | Distinguishes liability reinsurance and direct liability insurance and locates adjacent reinsurance classes. |
| nydfs-kingstone-2011 | official_guidance | [NYDFS Kingstone Insurance Company examination as of 31 December 2011, §2.C, printed pp. 7–8, PDF pp. 9–10](https://www.dfs.ny.gov/system/files/documents/2021/11/13668f11.pdf#page=9) | Identifies actual distinct CGL quota share and excess treaties and program-level review of in-force agreements, Schedule F and risk transfer. |
| kingstone-sec-2011 | literature | [Kingstone Companies FY2011 Form 10-K, Commercial Lines and Note 7, pp. F-26–F-27](https://www.sec.gov/Archives/edgar/data/33992/000135448812001575/kins_10k.htm) | Corroborates performed original CGL cession and separately arranged excess cover, with commercial auto handled separately. |
| kingstone-sec-2013 | literature | [Kingstone Companies FY2013 Form 10-K, Commercial Lines Quota Share, pp. F-28–F-30](https://www.sec.gov/Archives/edgar/data/33992/000135448814001549/kins_10k.htm) | Records actual commercial treaty-transition activity in distinct later periods and identifies documented revisions as a separate administrative event. |
| first-acceptance-sec-q3-2015 | literature | [First Acceptance Form 10-Q at 30 September 2015, Part I item 2, Gross Premiums Ceded and Losses and Loss Adjustment Expenses](https://www.sec.gov/Archives/edgar/data/1069996/000114036115040238/form10q.htm) | Provides independent CGL line reporting and a distinct adjustment disclosure. The adjustment is not assigned to CGL. |
| first-acceptance-sec-fy2015 | literature | [First Acceptance FY2015 Form 10-K, Reinsurance and Commercial General Liability Insurance disclosures](https://www.sec.gov/Archives/edgar/data/1069996/000114036116057540/form10k.htm) | Distinguishes the referenced annual homeowners agreements from the CGL reporting example. |
| penn-sec-agreement-2003 | literature | [Penn-America and Penn-Star signed reinsurance agreement, preamble and articles I–III](https://www.sec.gov/Archives/edgar/data/910110/000095015903000649/exhibit10-2.txt) | Establishes distinct contracting roles and a liability section with an excess threshold, separate from the governed standalone quota-share boundary. |
| penn-sec-index-2003 | literature | [Penn-America Group FY2003 Form 10-K exhibit index, exhibit 10.21 and listed amendments](https://www.sec.gov/Archives/edgar/data/910110/000119312504038449/d10k.htm) | Corroborates the signed source and scope and the existence of later versions. |
| ec-pef-2021 | method_factor | [Commission Recommendation (EU) 2021/2279, Annex I, sections 3–4](https://eur-lex.europa.eu/eli/reco/2021/2279/oj) | Supports reference-unit boundaries, inventory and physically attributable allocation. |
