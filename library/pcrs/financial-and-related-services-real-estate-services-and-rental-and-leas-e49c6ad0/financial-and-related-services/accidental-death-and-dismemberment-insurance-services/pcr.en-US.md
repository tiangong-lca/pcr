---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.accidental-death-and-dismemberment-insurance-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Accidental death and dismemberment insurance services

## 1. Scope and Applicability

Apply this PCR to one elapsed and reconciled reporting interval of accident-only accidental death and dismemberment (AD&D) insurance that a direct insurer actually provided to an enrolled employer group. Verify a separately identifiable accident-only insurance policy, the distinct employer sponsor and carrier roles, actual assumption of risk and an active enrolled cohort during the covered interval. Include enrolled dependants where the same eligible policy scope applies and records can distinguish them from separately issued or elected coverage. A first, continuing or final interval may qualify when it was observed and closed under the same evidence requirements. Count the protection actually delivered. A documented interval with no reported claim or with no benefit payment can qualify. Missing claims evidence is a coverage gap.

In Civil Action 05-4570, the U.S. District Court for the Eastern District of Pennsylvania based its account on joint stipulated facts. It documents existing AD&D coverage through employment under a group policy funded and administered by Prudential, and actual receipt and handling of a claim. The 10-0933 record from the U.S. District Court for the District of New Mexico separately records active group accident cover under an insurance contract, a distinct employer plan administrator, and Life Insurance Company of North America, referred to as CIGNA in the opinion, funding benefits under the group policy. The latter record also describes separate supplemental participation. It establishes roles and performed insurance service for that separate case without setting the coverage scope of the first. Neither case verifies a full interval close, group-by-period reconciliation or observed service resources.

The Middle District of Alabama record in 3:13-cv-234 independently documents issue of a separate employer group accident policy, actual participation and payment of required premiums, and actual handling by a claims administrator. The record describes multiple carriers and periods. Keep that history separate from the two other cases. A payment record, claim decision or disputed carrier succession does not establish which insurer supplied a particular closed interval. Use these original records to corroborate the service boundary. Study evidence must establish the matched policy, carrier, active group and final reconciliation.

CPC 3.0 subclass 71321 covers underwriting against accidental death and loss of bodily members or sight. This PCR covers the narrower direct employer group accident-only route. Exclude general life cover (71311), medical, dental and broad disability cover (71322), employer liability, workers’ compensation, transport and travel insurance (71337 for travel), separate broking, administration-only and employer-funded benefit arrangements, and insurance assumed from another insurer (71420). An omnibus employer programme can contain eligible cover when it has a distinct in-force accident insurance policy and separable service work. Identify other policy sections and supplementary cover separately. Exclude claim events, healthcare and activities of the insured employer from the carrier's foreground. Do not include case details, benefit design, financial terms or underwriting and claim decisions in the life-cycle evidence package.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.accidental-death-and-dismemberment-insurance-services |
| classification_refs | CPC 3.0 71321 Accidental death and dismemberment insurance services, narrower scope |
| covered_products | An elapsed and reconciled interval of direct accident-only AD&D cover actually supplied by a risk-bearing insurer to an enrolled employer group |
| excluded_products | General life, health, dental, broad disability, travel, transport, workers’ compensation, employer liability, self-funded or administration-only benefits, brokerage, supplementary extensions that cannot be isolated and reinsurance |
| representative_product | One reconciled employer group accident-only AD&D protection interval with confirmed in-force participation and carrier assumption |
| production_route | Verify effective risk acceptance and covered group → administer cover and attributable document contacts → reconcile the elapsed period with the sponsor |
| market_state | Actual coverage elapsed with a matched close and disclosed claim observation status |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver and reconcile one reporting interval of actually active direct employer group accident-only AD&D cover |
| How much | One agreed elapsed reporting interval for a single effective policy scope, employer sponsor, direct risk-bearing carrier and enrolled group |
| How well | Match versioned policy and carrier assumption, aggregate in-force coverage, changes, report and documented reconciliation. Record claims status and the cut-off for related work. |
| How long or cycle | Set start, end and time zone for the observed reporting period and date the close and follow-up cut-off. Include attributable prior activation, elapsed service and actual close. |
| reference_flow_link | reconciled_group_add_interval |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Reconciled direct employer group accident-only AD&D coverage interval |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Pseudonymous sponsor and direct insurer roles; policy scope and version; covered group and eligible participant classes; actual aggregate enrollment and changes; effective dates and carrier risk assumption; elapsed nonoverlapping interval and time zone; matching report and reconciliation; claim observation status and cut-off; attributable work sites and periods; physical inventory and supplier coverage |

Use the native Item(s) with factor 1. Count the matched scope and period once, independent of the number of enrolled people, files, claim contacts or payments. Corrections remain linked to the original reporting window. Separate carrier changes at verified effective boundaries. Do not count two periods for the same group and assumed scope when their windows overlap or annualise an unobserved period. Disclose duration, aggregate covered exposure and follow-up coverage before comparing intervals.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_protection_interval` | reconciled_group_add_interval | Number of items | Item(s) | Use cp_interval_close to count a single documented reporting close with actual in-force exposure and verified carrier assumption. |
| `measure_site_power` | activation_power, coverage_power, close_power | Energy | kWh | Use measured or physically attributed electricity for actual sites and times. Convert 1 kWh to 3.6 MJ where required by linked data and reconcile metering and embedded coverage. |
| `measure_record_storage` | coverage_record_storage | Occupied data volume over time | GB·h | Sum occupied decimal GB multiplied by elapsed hours for eligible records. Check actual included replication and distinguish occupancy from transfer or capacity. |
| `measure_supplied_work` | enrollment_feed_processing, delegated_claim_contact | Number of items | Item(s) | Count documented provider jobs on compatible delivery units. Identify actual duplicate logs or billing. Work counts are inventory numerators separate from the insured interval. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The sponsor and carrier have an identifiable issued accident-only group policy, a defined participant group and an effective arrangement that the carrier actually assumes. |
| starting_condition_role | Include the insurer's attributable setup and verification activities before the first observed activation when related to this service. Sponsor employment and independent policyholder activities provide boundary evidence. |
| product_classification_scope | Direct risk-bearing accident-only employer group AD&D protection with an elapsed and reconciled reporting interval |
| recursive_input_rule | Match the insurer and suppliers to the work actually done for the period. Trace external records or services by verified scope and count embedded resources once. Treat separate products and reinsurance as outside the modeled product. |
| upstream_dataset_requirement | Verify covered workload, region, period, unit and suppliers’ embedded electricity, equipment, network, computation, storage and facilities before adding separately modeled resources. |
| disclosure | State policy and group scope, role evidence, active aggregate participation, effective and observed dates, reconciliation, claim cut-off and status, supplier scope, allocation and gaps. Use controlled links and aggregate reporting. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `sb_activation` | group_activation | Include insurer-side authorization records, eligible group setup and actual enrollment processing needed for effective protection. Keep carrier risk assumption separate from employer welfare-plan and independent administrative roles. Assign setup to the activity and intervals it actually serves. | `unsd-cpc3-71321`, `paed-add-2006`, `nmd-add-2011` |
| `sb_active_cover` | active_cover_administration | Include maintaining in-force group records, reconciling group changes, preparing regular carrier reports and any attributable administrative work actually done for eligible claim contacts. Exclude medical, incident and judicial activities. | `paed-add-2006`, `nmd-add-2011`, `almd-add-2013` |
| `sb_close` | interval_reconciliation | Match activation or ongoing coverage to an elapsed report, verify changes and record a sponsor and carrier reconciliation with a clear observation cut-off. Attribute actual later work back to the same insured interval and disclose it separately if outside the cut-off. | `almd-add-2013`, `ec-pef-2021` |
| `sb_financial_evidence` | all processes | Use premium and benefit records solely as optional evidence about roles, active service or status. Physical inventory uses actual administrative loads and supplied work, regardless of any financial amount or outcome. | `paed-add-2006`, `nmd-add-2011`, `almd-add-2013`, `ec-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| group_activation | Direct insurer activation and eligible group setup | required | Include actual activities needed for scoped enrollment or continuity. Where initial setup predates the period, include only its attributable share. | Establish effective policy, assumption and enrolled group evidence | Actual coverage and compatible setup records |
| active_cover_administration | In-force coverage and attributable claims administration | required | Include actual in-scope maintenance, reporting and any observed insurer-side document processing | Administer active coverage, record movements and any eligible claim contact work | Dated aggregate coverage and activity records |
| interval_reconciliation | Elapsed interval reconciliation and handoff | required | Require period completion, documented reconciliation and declared claim observation cut-off | Confirm the scope actually delivered and record close | reconciled_group_add_interval |

Add distinct exchanges for any actual material supplies, paper, print, communications, premises, travel, computation or waste handling. Determine which organization performed the work and whose supplied service already includes each exchange. Retain missing physical figures, uncertain overlap or unverified services as gaps. Document evidence for omitted activities. The inventory can contain separately purchased administrative work attributable to the direct carrier. A standalone administration service does not qualify as the reference product.

### Process: Direct insurer activation and eligible group setup (`group_activation`)

#### Inputs

##### Product flows

###### Group activation electricity (`activation_power`)

Include confirmed site electricity for insurer-side contract and group activation work.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum measured or physically attributed electricity for work actually assigned to the period.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_activation_power`
- Sources: `ec-pef-2021`

###### Hosted group enrollment batch processing (`enrollment_feed_processing`)

Include separately supplied processing of enrollment feeds for the eligible policy and group.

- Selected flow: Hosted group enrollment batch processing service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Count eligible batches executed on the supplier's compatible processing unit. Verified reprocessing represents work only.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_enrollment_feed`
- Sources: `ec-pef-2021`

### Process: In-force coverage and attributable claims administration (`active_cover_administration`)

#### Inputs

##### Product flows

###### Active group coverage electricity (`coverage_power`)

Include confirmed electricity for in-force coverage, reporting and attributable carrier-side administrative contacts.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum measured energy for the eligible workload and remove overlapping supplier or premises coverage.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_coverage_power`
- Sources: `ec-pef-2021`

###### Hosted active coverage record storage (`coverage_record_storage`)

Include actual scoped storage that is physically separate from included processing coverage.

- Selected flow: Hosted object storage service
- Flow property / unit: Occupied data volume over time / GB·h
- Amount rule: Sum compatible occupied volume-time and account for provider-covered replication once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_coverage_record_storage`
- Sources: `ec-pef-2021`

###### Delegated insurer-side claim document contact (`delegated_claim_contact`)

Include completed separately supplied document contact work that can be attributed to the carrier's actual obligation for this group.

- Selected flow: Delegated AD&D claim document contact service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Count documented completed contacts in a matched supplier unit. Use controlled activity identifiers to remove duplicated insurer entries.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delegated_contact`
- Sources: `ec-pef-2021`

### Process: Elapsed interval reconciliation and handoff (`interval_reconciliation`)

#### Inputs

##### Product flows

###### Group interval reconciliation electricity (`close_power`)

Include verified supply for actual period reconciliation and sponsor handoff.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum attributable measured power after reconciling overlap with equipment, earlier stages and purchased services.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_close_power`
- Sources: `ec-pef-2021`

###### Attributed coverage reconciliation workstation (`close_workstation`)

Include the attributable manufacture of a workstation actually used for insurer-side close work outside existing supply coverage.

- Selected flow: Desktop workstation
- Flow property / unit: Number of items / Item(s)
- Amount rule: Multiply device count by eligible active hours divided by evidenced positive lifetime active hours. Record operating electricity separately.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_close_workstation`
- Sources: `ec-pef-2021`

#### Outputs

##### Product flows

###### Reconciled insured group accident-only AD&D coverage interval (`reconciled_group_add_interval`)

Count one elapsed reporting interval when agreed coverage, actual enrollment and carrier assumption are matched to the close.

- Selected flow: Reconciled direct employer group accident-only AD&D coverage interval
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_interval_close`
- Sources: `paed-add-2006`, `nmd-add-2011`, `almd-add-2013`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `alloc_policy_scope` | Multiproduct carrier or employer programme | Subdivide by actual policy, enrolled group, time window and operating task before allocation. Keep the employer's general benefits work, bundled products and optional additions apart. Count setup once or divide its documented share over the periods supported. | `paed-add-2006`, `nmd-add-2011`, `ec-pef-2021` |
| `alloc_physical_basis` | Shared equipment, facility and supplier inputs | Allocate the measured shared exchange by matched physical drivers such as metered power, identified active hours, occupied space-time or occupied volume-time. Use compatible positive totals and reconcile remaining uses to the measured total. Premium, insured benefit and claim values are not physical drivers. | `ec-pef-2021` |
| `alloc_claim_contact` | Delegated or internal work and work after interval close | Link documented work to the effective insurer, scoped policy and original period. Check insurer and third-party records for duplicate work entries. Preserve the earlier output count and separately report later work outside the modeled cut-off. | `paed-add-2006`, `almd-add-2013`, `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_activation_power | group_activation | activation_power | Meter and activation work records | Site, meter scope, kWh, period, verified activation work | Match actual readings or measured use shares to activation and remove shared or previously counted work. | kWh | Each eligible metered segment | Actual attributable setup | Insurer activation sites | per reference flow | Dated meter readings and matched work |
| cp_enrollment_feed | group_activation | enrollment_feed_processing | Supplier batch usage records | Restricted batch key, unit, policy scope, task version, region, dates and included functions | Match eligible delivered batches and identify corrections, repeated billing and bundled payroll or health administration. | Item(s) | Each actual batch | Attributable setup or enrollment changes handled as activation work | Actual hosting region | per reference flow | Supplier usage and execution metadata |
| cp_coverage_power | active_cover_administration | coverage_power | Meter and task records | Supply site, kWh, meter scope, dates, report work and coverage boundaries | Match actual readings or observed use share to eligible administration and reconcile overlaps. | kWh | Each covered meter segment | Observed administration through the work cut-off | Insurer administration sites | per reference flow | Readings and linked work records |
| cp_coverage_record_storage | active_cover_administration | coverage_record_storage | Supplier storage usage log | Scope, region, occupied decimal GB, duration, tier and included replication | Link occupied volumes and periods to covered records and compare existing processing and hosting coverage. | GB·h | Each metered segment | Actual storage for the covered work through cut-off | Actual hosting region | per reference flow | Supplier occupancy and replication evidence |
| cp_delegated_contact | active_cover_administration | delegated_claim_contact | Supplier delivery and activity records | Restricted contact key, task, actual delivery, unit, policy scope, dates, role and coverage | Match assigned work and receipt references to the eligible carrier and period. Use aggregate status without personal records. | Item(s) | Each delivered attributable contact | Actual eligible work through the cut-off | Actual supplier service sites | per reference flow | Assignment, delivery and verified role coverage |
| cp_close_power | interval_reconciliation | close_power | Meter and close task records | Supply site, dates, meter coverage, kWh, matched work and embedded supply | Match electricity to actual reconciliation and check for overlapping supply scopes. | kWh | Each covered meter segment | Actual period close and handoff | Insurer reconciliation sites | per reference flow | Dated metering and close task coverage |
| cp_close_workstation | interval_reconciliation | close_workstation | Asset and device use records | Device key, configuration, actual active hours, lifetime active hours and included manufacture | Verify the used device and manufacturing coverage, then allocate by compatible active hours. | Item(s) | Each device used | Actual reconciliation and handoff workload | Actual device site | per reference flow | Asset, usage and lifetime evidence |
| cp_interval_close | interval_reconciliation | reconciled_group_add_interval | Versioned policy, in-force group record and matched close | Restricted sponsor, carrier, policy and group keys, effective and report dates, aggregate cohort, close and claim status | Reconcile verified coverage and changes with the sponsor and carrier close. Record actual cut-offs and claim status without identifiable data. | Item(s) | Once per qualifying interval | Elapsed effective window and verified close, with stated work cut-off | Actual insurer sites and sponsor handoff | per reference flow | Matched policy, live aggregate enrollment, claimed coverage dates supported by records, close and status evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_interval_count` | reconciled_group_add_interval | Count one when effective carrier assumption, aggregate in-force group records, elapsed scope and matched reconciliation are verified. Documented zero reported claims can qualify. Missing claim status remains a gap. No count for an unverified coverage or close. | cp_interval_close and matching restricted evidence | Reconciled protection interval count in Item(s) | `paed-add-2006`, `nmd-add-2011`, `almd-add-2013` |
| `calc_physical_share` | Shared physical exchanges | Multiply a verified physical quantity by recorded attributable use divided by compatible positive total use. Base workstation share on actual relevant hours over documented lifetime active hours. Check that allocated uses sum to the measured source total. | Verified resource quantities and physical use records | Physical quantities in their respective units | `ec-pef-2021` |
| `calc_inventory_basis` | All inventory cards | Sum compatible attributable quantities without overlap and divide by a verified positive reconciled interval count. For one qualifying interval the denominator is 1 Item(s). Keep each original exchange unit as the numerator. | Deduplicated quantities and qualifying closed interval count | Quantities per reference flow | `ec-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_risk_roles | Group accident policy and parties | Verify independent employer and direct carrier roles, eligible accident-only scope and actual carrier assumption. Separate administration-only contracts and verify any carrier switch promptly against effective coverage records. | Authorized policy metadata, role records and assumption evidence |
| dq_effective_group | Actual covered population and elapsed time | Verify aggregate active participation, effective dates, sponsor and carrier group identity and changes. Reconcile opening, changes and closing records without identifiable enrollment details. | Dated aggregate enrollment and in-force reports within controlled access |
| dq_close_and_status | Period reconciliation and work cut-off | Require matching report and reconciliation, record elapsed scope and distinguish explicitly reported zero claims, recorded claim handling, open work and unknown status. Scope eligibility does not require a paid claim. | Matched aggregate reports, close records and status evidence |
| dq_footprint | Inventory completeness and information handling | Use actual site, workload, supplier and quantity records. Disclose unverified or overlapping coverage. Preserve aggregate amounts and restricted references without identifiable insurance or medical details. | Meter, supplier and asset evidence plus restricted study coverage records |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `val_direct_product` | Applicability | Require separate accident-only cover actually assumed by the direct insurer for an enrolled employer group. Verify policy scope and distinguish funder, administrator, risk carrier and employer. | `unsd-cpc3-71321`, `paed-add-2006`, `nmd-add-2011` |
| `val_elapsed_close` | Reference service | Match effective scope, observed active group, nonoverlapping reporting interval, dated reconciliation and claim work cut-off. Neither a claim decision nor a financial transaction can replace these matched records. | `paed-add-2006`, `nmd-add-2011`, `almd-add-2013` |
| `val_claim_observation` | Claims work and renewal | Document actual supplier work and status, separate known zero from missing evidence and link later qualifying work to the original carrier and interval. A policy renewal or carrier succession does not establish completion by itself. | `paed-add-2006`, `almd-add-2013` |
| `val_inventory` | Units and evidence | Require finite nonnegative amounts, compatible units, a positive verified interval count for normalization and nonoverlapping resource coverage. Identify missing material data and unresolved exchange identifiers. | `ec-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Life-cycle inventory for one reconciled direct employer group accident-only AD&D coverage interval |
| downstream_use | Model a carrier's physical resource footprint for documented in-force protection and bounded attributable work |
| allowed_use | Compare services after checking duration, active aggregate group, policy scope, claims observation and inventory boundaries |
| excluded_use | Benefit decisions or insurance advice, forecasts of losses, clinical outcomes, personal insurance records, employer operations, underlying healthcare, other insurance and reinsurance |
| required_metadata | Policy group, carrier and sponsor role references, coverage scope and version, aggregate active cohort, elapsed dates, close, claim status and cut-off, sites, supplier limits and attribution |
| required_quality_disclosure | Coverage, uncertainty, baseline and scope changes, physical attribution, actual external services, unknown status and unresolved identities |
| update_trigger | Changes to carrier, policy scope, enrollment, elapsed reporting window, close, claim cut-off, operating sites or material resources |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-71321 | official_guidance | [UNSD CPC 3.0 explanatory notes, 30 June 2025, PDF p. 385](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=385) | Locates accident-specific death and dismemberment underwriting and adjacent insurance classes. |
| paed-add-2006 | official_guidance | [U.S. District Court, E.D. Pennsylvania, Civil Action 05-4570, D.E. 18, pp. 1–2 and n. 1](https://www.govinfo.gov/content/pkg/USCOURTS-paed-2_05-cv-04570/pdf/USCOURTS-paed-2_05-cv-04570-0.pdf#page=1) | Joint stipulated background about existing group AD&D, Prudential's funding and administration and actual claim handling. |
| nmd-add-2011 | official_guidance | [U.S. District Court, D. New Mexico, Civil 10-0933, D.E. 43, pp. 2–5, especially pp. 3–4](https://www.govinfo.gov/content/pkg/USCOURTS-nmd-1_10-cv-00933/pdf/USCOURTS-nmd-1_10-cv-00933-1.pdf#page=3) | Independent evidence of insurer-funded group accident protection and actual participation separate from employer plan administration. |
| almd-add-2013 | official_guidance | [U.S. District Court, M.D. Alabama, 3:13-cv-234, D.E. 44, pp. 3–7 and 10](https://www.govinfo.gov/content/pkg/USCOURTS-almd-3_13-cv-00234/pdf/USCOURTS-almd-3_13-cv-00234-0.pdf#page=3) | Documents separate employer group accident cover, required premiums, claim administration and historical carrier changes with limited linkage to individual intervals. |
| ec-pef-2021 | method_factor | [Commission Recommendation (EU) 2021/2279, Annex I, sections 3–4](https://eur-lex.europa.eu/eli/reco/2021/2279/oj) | Supports choosing the functional unit, the inventory boundary and physical allocation. |
