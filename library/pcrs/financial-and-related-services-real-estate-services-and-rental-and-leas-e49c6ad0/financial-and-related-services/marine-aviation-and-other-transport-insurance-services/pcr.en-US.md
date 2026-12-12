---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.marine-aviation-and-other-transport-insurance-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Direct hull insurance for commercial freight vessels

## 1. Scope and Applicability

Model the direct insurer's service of underwriting and carrying the risk of physical hull damage or loss for an identified commercial freight vessel. The service requires documented acceptance of the hull component and actual coverage in force. CPC 3.0 subclass 71332 covers commercial passenger and freight vessel risks as well as other transport insurance. This PCR covers the narrower case of commercial freight vessel hull insurance where that component's operations can be attributed independently. CPC 71333 covers additional insurance of the freight itself. CPC 71334 includes insurance of non-commercial vessels such as private pleasure boats, as well as non-commercial aircraft. [Source: `unsd-cpc3-transport-insurance-2025`]

In *5801 Associates, Ltd. v. Continental Insurance Company*, the Fifth Circuit records that Ocean Transport Corporation, bareboat charterer of the commercial cargo barge *Ocean Transporter*, obtained hull and protection and indemnity (P&I) coverage from Continental. Owner 5801 Associates was listed as an additional assured. Continental initially denied hull coverage for the loss. The court affirmed partial summary judgment recognizing the owner's entitlement to hull coverage. Continental's documented payment to cargo owners was under P&I. The opinion leaves the final hull disposition and any hull payment unverified. It also leaves the full policy start and end dates, the hull limit and deductible amounts, the premium and the insurer's physical resource inventory unestablished. A foreground study requires its own policy and service records. [Source: `us-ca5-5801-continental-1993`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.marine-aviation-and-other-transport-insurance-services |
| classification_refs | CPC 3.0 71332, narrower direct hull insurance for commercial freight vessels |
| covered_products | One actual effective interval of separately attributable hull coverage provided by a direct insurer for one commercial freight vessel |
| excluded_products | P&I and other liability cover, freight cargo insurance, stand-alone insurance brokerage and reinsurance, passenger-only or non-commercial vessel insurance, other transport modes, vessel ownership and operation, freight carriage, repairs and salvage |
| representative_product | One contractually evidenced in-force hull coverage interval for one commercially deployed cargo barge |
| production_route | Assess submitted hull exposure and accept terms → bind and issue hull cover → administer the effective cover → perform any attributable hull claim work |
| market_state | Accepted hull coverage carried through its documented effective interval with any subsequent work linked to that interval |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Assume and administer the defined risk of physical loss of or damage to the hull of an identified commercial freight vessel under a direct policy |
| How much | One documented continuous effective hull coverage interval for one vessel in one direct insurer's policy component |
| How well | Verify the bound hull terms, vessel's commercial freight use, insurer and covered parties, insured interest, scope of covered hull risk, limits, deductibles, exclusions and any hull claim or unresolved follow-up |
| How long or cycle | Use the actual interval from attachment for that vessel and component until expiry or earlier cessation. Include attributable work before attachment and hull claim work arising from the interval through documented close-out or the stated observation cutoff. |
| reference_flow_link | `hull_cover_interval` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Effective direct hull coverage interval for a commercial freight vessel |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | direct insurer key; policy component key; protected vessel key; policyholder and insured-interest details with additional assured roles where applicable; commercial freight use and vessel type; actual attachment and end dates with time basis and amendments; hull scope including covered risks and exclusions; limit and deductible with currency; separability from other cover components; service geography and delivery arrangement; claim status and observation cutoff |

Count the effective coverage once for the insurer, vessel, policy component and continuous term. Additional assureds, endorsements that continue that cover, multiple cargo movements and claims do not add units. Count a renewal separately when records establish a new effective term. Exclude quotes, unbound applications and periods without effective hull coverage. A verified no-claim interval still delivers the service. Report actual dates and duration for every counted interval.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `verified_hull_cover_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reconcile one insurer, vessel, policy component and effective interval key under `cp_hull_term`. Count it once across assureds, continuing endorsements, cargo movements and claims. |
| `comparable_hull_intervals` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Use the actual duration and match hull cover, vessel use and risk, service delivery and claim observation before pooling or comparing intervals. Report materially different intervals separately. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An identified commercial freight vessel and its insurable interest are submitted for direct hull coverage that subsequently becomes effective |
| starting_condition_role | Submitted risk and coverage records establish which insurer, parties, vessel and hull component the underwriting service concerns |
| product_classification_scope | Direct hull insurance for commercial freight vessels within the narrower scope of CPC 3.0 subclass 71332 |
| recursive_input_rule | The vessel and its commercial use establish the insured risk. When a purchased operating input is attributable, link its matching upstream inventory or build its evidenced constituent inventory once. |
| upstream_dataset_requirement | Match material electricity, office and IT equipment, hosting, communications, transportation, supplies, purchased claim work and waste treatment to observed exchanges and supplier boundaries |
| disclosure | State coverage dates and component, services and facilities used, linked provider and allocation boundaries, exclusions and the extent of hull claim follow-up |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_direct_hull` | covered hull service | Include risk review and binding work attributable to the effective hull component, policy issuance, in-force administration, endorsements and actual hull claim work. Verify commercial freight use and distinguish the hull interest and covered parties from separate P&I, freight cargo insurance and other coverage. Screen bundled policies only where the hull service can be separated by evidence. | `unsd-cpc3-transport-insurance-2025`, `us-ca5-5801-continental-1993` |
| `boundary_claim_work` | hull claim activity | Include actual insurer review, adjustment and disposition work linked to the hull interval, including a commissioned hull damage assessment if the insurer received it. Include attributable work on denied or reopened claims where performed. Keep vessel manufacture and operation, freight carriage, towing, physical repairs, salvage, replacement and cargo or other liability activities outside this product. Payment or reimbursement alone establishes a financial transfer. Require evidence of an insurer-commissioned assessment and the provider's delivery before including it. | `us-ca5-5801-continental-1993`, `jrc-ilcd-detailed-guidance-2010` |
| `boundary_operations` | operating resources and purchased services | Screen actual office energy, hosting, equipment use, communications, supplies, travel, waste and releases from insurer activities and purchased inputs. Include attributable upstream production, maintenance and end-of-life shares for material resources. Link supplier inventory once and reconcile its electricity, equipment, travel and waste against any separately recorded exchanges. | `jrc-ilcd-detailed-guidance-2010` |

## 6. Process Inventory Structure

Record the exchanges below where they occur. Use `cp_other_resources` to screen and measure other material exchanges and add each in a separate card under its contributing process. Use task records to distinguish documented absence from unavailable observations. The historical opinion provides no physical amounts or default quantities for insurer services.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `bind` | Commercial freight vessel hull underwriting and binding | required | Assess hull risk and bind the hull cover that becomes effective for the qualifying vessel | foreground preparation | per reference flow |
| `administer` | In-force hull coverage administration | required | Verify effective cover and administer the hull component, including applicable endorsements and cover termination | foreground delivery | per reference flow |
| `claims` | Hull claim handling and follow-up | conditional | Include documented hull-related work for occurrences linked to the effective interval, including work after the term | foreground support | per reference flow |

### Process: Commercial freight vessel hull underwriting and binding (`bind`)

#### Inputs

##### Product flows

###### Electricity for underwriting and binding (`bind_power`)

Record measured electricity attributable to eligibility review, hull terms and binding at the actual underwriting sites.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured electricity per reference flow under `cp_bind_power`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_bind_power`
- Sources: `jrc-ilcd-detailed-guidance-2010`

### Process: In-force hull coverage administration (`administer`)

#### Inputs

##### Product flows

###### Electricity for in-force administration (`admin_power`)

Record measured electricity attributable to in-force policy administration. Reconcile shared site totals against binding, claim work and unrelated activity.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured electricity per reference flow under `cp_admin_power`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_admin_power`
- Sources: `jrc-ilcd-detailed-guidance-2010`

###### Office paper used in hull policy administration (`policy_paper`)

Include uncoated copy paper actually used for attributable documentation if physical copies are used. Reconcile drawn stock and returns.

- Selected flow: Uncoated office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable paper mass per reference flow under `cp_policy_paper`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_policy_paper`
- Sources: `jrc-ilcd-detailed-guidance-2010`

#### Outputs

##### Product flows

###### Effective commercial freight vessel hull cover (`hull_cover_interval`)

Count the documented hull service for the qualifying vessel and effective interval. Record the component, dates and follow-up status.

- Selected flow: Effective direct hull coverage interval for a commercial freight vessel
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `product_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_hull_term`
- Sources: `unsd-cpc3-transport-insurance-2025`, `us-ca5-5801-continental-1993`

##### Waste flows

###### Discarded office copy paper (`waste_policy_paper`)

Include attributable copy paper leaving the service boundary for waste treatment. Record retained files as retained stock until a discard is observed.

- Selected flow: Waste office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured discarded mass per reference flow under `cp_policy_paper`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_policy_paper`
- Sources: `jrc-ilcd-detailed-guidance-2010`

### Process: Hull claim handling and follow-up (`claims`)

#### Inputs

##### Product flows

###### Electricity for hull claim handling (`claims_power`)

Record electricity attributable to actual hull claim tasks, including investigation, communication and disposition, through the stated observation cutoff.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured electricity per reference flow under `cp_claims_power`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_claims_power`
- Sources: `jrc-ilcd-detailed-guidance-2010`

###### Commissioned hull damage assessment (`hull_damage_survey`)

Include an independent hull damage assessment only if commissioned and received by the insurer for its hull claim work. Require the scope and delivery record. Reconcile provider travel and equipment within the linked assessment inventory.

- Selected flow: Hull damage survey service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable verified survey deliveries per reference flow under `cp_hull_survey`.
- Value mode: `foreground_record`
- Specificity: `product_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_hull_survey`
- Sources: `jrc-ilcd-detailed-guidance-2010`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_combined_cover` | hull and other service components | Assign hull-only work directly. For a shared measured pool, use the attributable share of a measured driver shown to cause that resource use, such as operating time for equivalent workstation electrical loads. Include the full pool driver and all beneficiary components, including P&I where shared. Separate materially different work or use a workload-specific measured driver. Flag a material gap where the study cannot separate hull and other work. | `us-ca5-5801-continental-1993`, `jrc-ilcd-detailed-guidance-2010` |
| `allocate_occurrence_work` | hull claims and follow-up | Assign attributable case workload to the coverage interval in force for the relevant occurrence. Use insurer, vessel, coverage component and occurrence keys to reconcile repeated notices and reopened work. For work serving multiple components, record each supported workload share and reconcile the provider records. | `us-ca5-5801-continental-1993`, `jrc-ilcd-detailed-guidance-2010` |
| `allocate_contract_ledger` | contract and payment records | Retain the premium, limit, deductible, recorded loss valuations, reserves, indemnity and recoveries in the contractual ledger. Exclude these amounts as inventory exchanges or workload drivers. A hull entitlement, a settlement and a payment are separate statuses. | `us-ca5-5801-continental-1993`, `jrc-ilcd-detailed-guidance-2010` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_hull_term` | administer | hull_cover_interval | coverage_record | Pseudonymized insurer, policy, vessel and insured party keys, insured interests and roles, commercial freight use, bound hull scope and conditions, dates, endorsements, limit, deductible, currency and follow-up cutoff | Match bind or issue proof and the hull schedule to the in-force register, applicable endorsements and reliable commercial-use evidence. Reconcile the actual attachment and end, hull versus P&I and any other component. | Item(s) | each term and applicable change | attachment to effective end and linked work through cutoff | direct insurer and insured interest record | per reference flow | issued policy or equivalent binding record, in-force register, hull endorsement and commercial-use evidence |
| `cp_bind_power` | bind | bind_power | meter_record | Meter and supply, kWh, interval, site, attributable activity, measured driver and whole pool | Reconcile direct readings or office metering to binding tasks. Check each shared resource driver against the full population served. | kWh | each reporting interval or attributable reading | attributable risk review, terms and binding | actual underwriting sites | per reference flow | readings or utility records, task records and reconciled shares |
| `cp_admin_power` | administer | admin_power | meter_record | Meter and supply, kWh, interval, site, attributable activity, measured driver and whole pool | Reconcile direct readings or office metering to the in-force hull administration activities and reconcile their share with other functions. | kWh | each reporting interval or attributable reading | hull administration and administrative closure | actual administration sites | per reference flow | readings or utility records, task records and reconciled shares |
| `cp_claims_power` | claims | claims_power | meter_record | Meter and supply, kWh, interval, site, original term key, measured driver and whole pool | Reconcile direct readings or office metering to observed hull tasks and linked coverage intervals, including attributable work after expiry. | kWh | each reporting interval or attributable reading | actual hull claim work through close-out or cutoff | actual servicing sites | per reference flow | readings or utility records, linked case tasks and reconciled shares |
| `cp_policy_paper` | administer | policy_paper, waste_policy_paper | material_and_waste_record | Paper grade, mass or count with supplier sheet mass, attributable draw, returns, retained and discarded mass, date and treatment | Reconcile attributable use from weighed or stock records. Verify waste transfer and treatment from separate discard records. Convert piece counts to mass only with a supported mass per sheet. | kg | each documented use period and discard event | attributable use and actual waste transfer in the study | insurer or records processing site | per reference flow | stock and weight reconciliation, paper specification and waste transfer records |
| `cp_claim_work` | claims | hull occurrence and workload | claim_activity_record | Pseudonymized original term, component and occurrence keys, dates, actual tasks, activity units, providers, disposition, evidence for hull payment if reported, unresolved follow-up and cutoff | Link work orders, service records and claim disposition to the original hull interval. Keep P&I and hull statuses distinct and substantiate any reported hull payment with a reconciled transaction. | actual activity unit by task, currency in separate contractual ledger | each occurrence and work record | occurrence through documented close-out or observation cutoff | insurer and commissioned providers | assign one reconciled workload record or share to the originating hull interval | dated claim and task records, provider delivery evidence, documented status and cutoff |
| `cp_hull_survey` | claims | hull_damage_survey | supplier_delivery_record | Commission, hull occurrence and interval keys, survey scope and delivery, provider inventory and included travel | Match verified delivery to the insurer commission and hull case. Reconcile provided scope, resource records and any linked upstream inventory. | Item(s) | each verified delivery | attributable work through close-out or cutoff | actual supplier and work locations | per reference flow | commission, delivered assessment and provider boundary evidence |
| `cp_other_resources` | administer | other atomic service exchanges | direct_or_supplier_record | Contributing phase, site, resource identity, amount, unit, driver and pool where shared, supplier boundary, waste treatment or release compartment where relevant | Screen hosting, communication, office and IT assets, other energy, supplies, staff travel, wastes and releases across all service phases. Quantify each material exchange from activity logs, measurements or supplier records and assign it to the contributing process. | actual exchange unit | each attributable delivery, activity or measurement period | linked work from underwriting through claim observation cutoff | actual contributing sites and providers | per reference flow | use logs, supplier inventory, emission and treatment records, transport record or underlying measurements |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_hull_interval` | all inventory rows | For each exchange, divide the reconciled attributable totals by the verified count of distinct qualifying effective intervals. Use one verified interval for an individual case. Pool only comparable intervals under `comparable_hull_intervals`. A zero or unverified count yields no normalized result. | cp_hull_term, cp_bind_power, cp_admin_power, cp_claims_power, cp_policy_paper, cp_claim_work, cp_hull_survey, cp_other_resources | each exchange quantity per reference flow | `jrc-ilcd-detailed-guidance-2010` |
| `share_operating_resources` | shared resource pools | For a homogeneous measured pool, multiply the observed resource total by the eligible hull workload driver divided by the positive whole-pool driver measured for the same period. Verify assigned shares and explained residuals sum to the recorded total. | measured resource total, eligible driver, whole-pool driver and reconciliation | attributable exchange quantity in the measured unit | `jrc-ilcd-detailed-guidance-2010` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_hull_term` | hull_cover_interval | Verify in-force hull coverage for the named commercial freight vessel and its recorded insured interests. Retain evidence of the qualifying term and separate hull terms, with protected join keys for the study. | cp_hull_term, hull schedule, in-force register and commercial freight evidence |
| `quality_claim_observation` | claim status and actual work | Verify documented activities and their case links. Record hull entitlement, disposition and payments separately from P&I. Record the observation cutoff and flag unobserved material follow-up work. Verify absence of claim work from the relevant register and period. | cp_claim_work, task records, dispositions, payment evidence if reported and coverage of the observation window |
| `quality_operating_inventory` | material service exchanges | Quantify every material exchange from attributable study records and verify flow identity, unit and supplier boundary. Document unresolved identities and unmeasured resources without supplying default values or ranges from the public case. | site and supplier records, measured pool reconciliation, matched flow identity and completeness log |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_qualifying_hull_cover` | hull_cover_interval | Require evidence of actual hull attachment, term, separately attributable coverage, direct insurer and commercial freight use. Check reference qualifiers and count the coverage once per insurer, vessel, hull component and effective term. | `unsd-cpc3-transport-insurance-2025`, `us-ca5-5801-continental-1993` |
| `validate_claim_and_payment` | claims and transfers | Link observed hull work to the original term. Verify any asserted hull payment with matched accounting evidence. Reject P&I or cargo payments, owner operation, marine repairs or salvage as hull underwriting inputs. Mark material unresolved follow-up as incomplete at the stated cutoff. | `us-ca5-5801-continental-1993` |
| `validate_physical_data` | contributing operations | Require traceable exchange units and resources, reconcile shared workloads and supplier boundaries, and flag incomplete material exchanges. Require evidence of comparable duration, coverage, delivery and claim observation before reusing a per-interval inventory. | `jrc-ilcd-detailed-guidance-2010` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground process inventory of one separately attributable effective direct hull insurance interval for a commercial freight vessel |
| downstream_use | `secondary_dataset` or `background_dataset` for the verified purchased insurance service in an eligible organization or value-chain study |
| allowed_use | Apply only with matched commercial vessel use, hull scope, term, service route, geography and claim observation |
| excluded_use | Estimating vessel operations, cargo supply or carriage, covered-asset or insurance-associated emissions, repair, salvage, premiums or claim entitlement |
| required_metadata | All reference qualifiers, verified term, attribution and collection methods, material suppliers, sites and claim follow-up status |
| required_quality_disclosure | Evidence gaps and omitted flows, unresolved identity or quantity, pool and provider boundaries, observation cutoff, outstanding material tasks and transferability limits |
| update_trigger | Material change to hull scope, actual term, processing resources or service delivery, new claim work within the studied boundary or improved foreground evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-transport-insurance-2025` | official_guidance | [UNSD CPC Version 3.0 explanatory notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=386), PDF p. 386, subclasses 71332–71334 | Commercial vessel hull risk within transport insurance, distinction from additional first-party freight cover and non-commercial vessel coverage. |
| `us-ca5-5801-continental-1993` | dataset | [Fifth Circuit, 5801 Associates, Ltd. v. Continental Insurance Company, No. 91-3419, 18 February 1993](https://www.ca5.uscourts.gov/opinions/pub/91/91-3419.0.wpd.pdf#page=2), PDF pp. 1–3, facts, n. 3 and partial judgment; pp. 6–7, coverage findings and disposition | Direct hull and P&I on a commercially deployed barge, charterer and additional-assured owner, initial hull denial, actual P&I payment and affirmed owner hull coverage. The decision does not establish hull settlement or payment, full policy dates or environmental quantities. |
| `jrc-ilcd-detailed-guidance-2010` | handbook | [European Commission JRC, ILCD Handbook Detailed Guidance, JRC48157](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157), 2010, §§7.9.2 and 7.9.3.2, printed pp. 255–257 | Direct subdivision and physical causality for measured shared resources. The PCR's operational driver and comparability choices require study evidence. |
