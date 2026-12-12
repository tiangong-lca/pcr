---
pcr_id: pcr.business-and-production-services.support-services.packaging-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contract corrugated case packing of finished retail units

## 1. Scope and Applicability

Use this PCR for a separately identifiable contract service that groups a client's finished, individually sealed retail units into a corrugated fibreboard case closed with polypropylene-backed pressure-sensitive tape. The packer receives the units as finished goods and leaves their primary packs intact. The contract specifies the contents, case and closure, and the job records verify conformance before the packer releases the case at its station. Manual and electrically assisted operations are eligible where they perform the same service. The published RELY contract example documents the receipt, configuration and closing of already sealed units in outer cartons. The 3M technical specification confirms a route for sealing corrugated cases with polypropylene-backed tape by hand or by machine.

The scope is narrower than the CPC subclass for packing goods for others. It excludes standalone parcel and gift wrapping, coin or currency packing, other closure and outer-pack formats, and primary filling or wrapping. Separate manufacture of the corrugated cases, package design, and printing as a standalone service are outside the foreground. Exclude processing that turns the client's goods into a different product and packing or crating incidental to transport. A mixed contract is eligible only if the qualifying packing operation and its resources can be isolated from manufacturing, stockholding, fulfilment and transport.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.packaging-services |
| classification_refs | CPC 3.0 85400 Packaging services, narrower scope |
| covered_products | Contract corrugated case packing of finished, individually sealed retail units to a declared configuration |
| excluded_products | Primary filling or wrapping, processing client material into another product, corrugated case manufacture, design or printing alone, packing incidental to transport, fulfilment and warehousing, parcel or gift wrapping, coin or currency packing, other closure or outer-pack formats |
| representative_product | Contract service of preparing one accepted tape-sealed corrugated case to the agreed retailer or customer configuration |
| production_route | Receive finished units and ready-to-erect cases → set up → erect, load and tape-seal cases → check, rework as needed, and release accepted cases at the station |
| market_state | Accepted packing service with a recorded packing specification and release status for each job |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Prepare and release one accepted corrugated case containing the client's specified finished retail units, with their primary packs intact |
| How much | 1 accepted case-packing operation |
| How well | Case grade and size, unit quantities and arrangement, closure integrity, and any required identification meet the documented contract specification |
| How long or cycle | One case from the packing station's intake to documented release. Collect flows across a matched job period that captures setup, checks and rework. |
| reference_flow_link | accepted_case_packing |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted corrugated case-packing service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Contract/job and site, reporting period and acceptance point, configuration and revision, quantities by retail stockkeeping unit and intact primary-pack requirement, outer-case size and board grade, tape construction and closure specification, identification requirements when applicable, manual or electric-assisted route, rework and rejection treatment, electricity supply and attribution, packaging supply ownership and inventory scope |

The item counts one successfully performed service. A case that passes after rework yields one item and its failed attempts remain in the numerator. Use distinct configurations and routes for estimates unless pooling is supported by actual job data and preserves comparability.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_accepted_case` | accepted_case_packing | Number of items | item | Reconcile unique accepted cases with the job release record in cp_acceptance. Denominate every exchange by accepted cases from the same job stratum. Case or content mass, attempted cases and labels printed do not establish accepted output. |
| `measure_package_mass` | corrugated_case, polypropylene_sealing_tape | Mass | kg | Weigh the same case specification on a tared scale or use a verified supplier mass for that exact specification. For tape, reconcile net tape mass across opening and closing job stock, issues and usable returns, or multiply consumed length by the verified mass per metre for the exact construction and width, excluding cores. |
| `measure_electricity` | low_voltage_electricity | Energy | kWh | Record measured kWh and supply location and voltage. If the selected dataset requires MJ, multiply kWh by 3.6. Equipment nameplate power alone does not establish energy used. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Finished individually sealed retail units and ready-to-erect corrugated cases available to the packer at the packing station |
| starting_condition_role | Finished client-owned goods accompany the service as a custody transfer. Single-use outer cases and tape consumed by the job are attributed material inputs, whoever bought them. |
| product_classification_scope | Contract corrugated case packing to a specified case configuration, ending at accepted release |
| recursive_input_rule | Account once for each case, closure material and attributable resource. Re-packing increments actual inputs and time without recreating the unchanged product or treating every attempt as another service. |
| upstream_dataset_requirement | Use matching upstream case, tape, attributable electricity and any other consumed input datasets. Link operation waste to its actual treatment. Link the client's goods manufacture separately when modelling the packed product, including any additional units lost because of packing, exactly once. |
| disclosure | Declare station intake through accepted release as the foreground, actual supply and waste links, and exclusions for pre-intake and post-release logistics, ordinary inventory storage and downstream end-of-life of accepted packaging. Explain any capital equipment or premises exclusions and resulting study limits. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `sb_pack_operation` | case_pack | Include job setup, point-of-use movement, case erection, loading, taping, required marking, inspection, start-up losses, rework, and waste segregation up to accepted station release. Meter or attribute the energy necessary for these operations. | `rely-variety-pack-2026`, `3m-case-sealing-tape-373`, `ec-pef-2021` |
| `sb_distinct_services` | mixed contracts | Separate the qualified packing operation using its job and handoff records. Long-term storage, order fulfilment, dispatch palletizing and freight past the release point are separate. Inbound freight to supply outer packaging may be linked as an upstream packaging input if not included in its dataset. | `unsd-cpc3-85400`, `rely-variety-pack-2026`, `ec-pef-2021` |
| `sb_goods_custody` | client goods | Reconcile incoming, accepted, returned, lost and outstanding units by stockkeeping unit. The service inventory assigns no manufacture of units passing through intact. For packing-caused losses, record the actual waste by item and link replacement production once in the combined packed-product model. If loss attribution is unresolved, disclose it and withhold a complete packed-product result. | `rely-variety-pack-2026`, `ec-pef-2021` |
| `sb_waste_routes` | operational waste | Record actual discarded case material, tape, and any damaged contents by observed composition and treatment. Weigh mixed streams once and record their composition and uncertainty. Keep in-process rejects separate from downstream end-of-life of accepted cases. | `ec-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `case_pack` | Contract case packing and acceptance | required | All qualified jobs, from point-of-use preparation through acceptance | foreground service | 1 item accepted case-packing service |

### Process: Contract case packing and acceptance (`case_pack`)

#### Inputs

##### Product flows

###### Ready-to-erect corrugated fibreboard case (`corrugated_case`)

Record the actual size and grade issued to this job, including cases consumed in rejects and rework. Reconcile unused stock and separate any supplier shipping packaging where material.

- Selected flow: Ready-to-erect corrugated fibreboard case
- Flow property / unit: Mass / kg
- Amount rule: Net corrugated case mass consumed, including rejects. Divide the job amount by the matching accepted output count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cases`
- Sources: `rely-variety-pack-2026`, `ec-pef-2021`

###### Polypropylene-backed pressure-sensitive carton-sealing tape (`polypropylene_sealing_tape`)

Use the tape as supplied, including backing and adhesive. Account for failed seals and changeover waste and keep unused tape and core mass separate.

- Selected flow: Polypropylene-backed pressure-sensitive carton-sealing tape
- Flow property / unit: Mass / kg
- Amount rule: Net tape mass consumed. Divide the job amount by the matching accepted output count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_tape`
- Sources: `3m-case-sealing-tape-373`, `ec-pef-2021`

###### Low-voltage electricity (`low_voltage_electricity`)

Include attributable electrical operation, support, changeover and idle load. Document a verified absence of attributable electricity for a manual route where applicable.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Meter or attribute qualifying electricity and divide by the matching accepted output count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`
- Sources: `ec-pef-2021`

#### Outputs

##### Product flows

###### Accepted case-packing service (`accepted_case_packing`)

Count only the contract-qualified packing performed for an accepted individual case. The client goods themselves remain physically identified in the custody register.

- Selected flow: Accepted corrugated case-packing service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acceptance`
- Sources: `rely-variety-pack-2026`, `unsd-cpc3-85400`

##### Waste flows

###### Clean corrugated case scrap (`clean_corrugated_case_scrap`)

Include this row when clean case scrap is segregated and sent to treatment. A discarded taped case recorded as a mixed stream belongs in its own waste row.

- Selected flow: Clean corrugated case scrap
- Flow property / unit: Mass / kg
- Amount rule: Attributed net clean scrap mass divided by the matching accepted output count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_case_scrap`
- Sources: `ec-pef-2021`

###### Discarded polypropylene-backed sealing tape (`discarded_polypropylene_tape`)

Include this row when used tape scraps are collected separately. Tape attached to a discarded case weighed as mixed waste belongs only to that mixed stream.

- Selected flow: Discarded polypropylene-backed carton-sealing tape
- Flow property / unit: Mass / kg
- Amount rule: Attributed net segregated tape waste mass divided by the matching accepted output count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_tape_scrap`
- Sources: `ec-pef-2021`

Additional flows are conditional on observed operations. Record each actual supplementary component, spent core, combined case scrap, discarded retail item, separately purchased utility, or direct elementary emission as a distinct exchange with its own identity, source and collection protocol. Document absence when supported and identify a gap when evidence is missing. Electricity generation emissions belong to the supply dataset.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `alloc_job` | shared line and facility burdens | Subdivide by direct job issues, waste and meters where possible. Allocate genuinely shared electricity with measured equipment and operating-state duty or another demonstrated physical driver. Reconcile allocations against the meter, including attributable standby and changeover, and disclose the driver and sensitivity. A count share is suitable only if measured resource demand per case is comparable. | `ec-pef-2021` |
| `alloc_rework` | failed attempts and process waste | Charge actual rework and scrap to the job that incurred them, including completed zero-acceptance runs attributable to that job. Publish no normalized result for a group with zero accepted cases. The accepted service is the sole reference output. Apply the study's documented treatment and recycling method to waste without inferring an avoided burden from a recycling label or from scrap revenue. | `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_acceptance | case_pack | reference product and custody ledger | job, stock and acceptance records | job, configuration version, run dates, case acceptance IDs or reconciled counts, per-stockkeeping-unit receipts, accepted contents, returns, packing-caused loss, closing and opening stock, rework and release status | Reconcile line checks, counted accepted cases, client handoff and stock changes by job. Deduplicate rechecked cases. | item | each job and release | whole matched reporting period | point of use to station release | per reference flow | approved configuration and job sign-off, stock reconciliation |
| cp_cases | case_pack | corrugated case input | issue, return and weighing records | case specification, issued/returned counts, opening and closing job-stock counts, actual unit mass, weigh dates and tare | Match stock and measured or verified supplier mass for each size and grade, including packaging consumed in rejected attempts. | kg | each issue/return and grade or size change | same period as acceptance | assigned packing inventory | per reference flow | scale checks or exact supplier specification, issue/return logs |
| cp_tape | case_pack | carton-sealing tape input | issue, return and consumption records | tape identity and width, net issued and returned mass, opening and closing usable stock, or consumed length and verified mass per metre | Tare cores and weigh matching stock movements or use actual length times verified linear mass for the specific tape. | kg | each job and tape change | same period as acceptance | tape used by the job | per reference flow | weigh records or checked length counter and supplier data |
| cp_power | case_pack | electricity input | metering and line time records | initial/final readings, meter boundary, voltage, supply location, run/setup/idle intervals, measured draw by operating state and attribution share | Prefer job submetering. Reconcile the share of any larger meter with measured demand and activity by job and operating state. | kWh | each shift or run and changeover | same period as acceptance | all electricity attributed to the job | per reference flow | meter records, scope diagram and reconciled driver data |
| cp_case_scrap | case_pack | corrugated scrap output | waste log and treatment records | case material, net mass, job, contamination, handler and route | Weigh clean stream once before collection and link to the handler and observed route. | kg | each job or segregated collection | same period as acceptance | case scrap from the job | per reference flow | scale check, transfer records and stock cross-check |
| cp_tape_scrap | case_pack | tape waste output | waste log and treatment records | tape specification, net separate tape mass, job, contamination, handler and route | Weigh the segregated tape waste without cores and cross-check it against other waste streams and consignment records. | kg | each job or segregated collection | same period as acceptance | separately collected tape waste from the job | per reference flow | scale check and waste consignment |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_by_acceptance | all inventory rows | Within a comparable job stratum, sum job-attributed exchange quantities across the reporting period and divide by the total unique accepted cases N for those jobs. Require N > 0. Do not average job-level ratios without output weighting. | job amounts, N, cp_acceptance | exchange amount per reference flow | `ec-pef-2021` |
| packaging_net_used | corrugated_case, polypropylene_sealing_tape | For material made available to a job, consumed mass equals opening job stock plus issues less usable returns and closing job stock. Reconcile to applied material and packing losses within the declared uncertainty. | cp_cases, cp_tape, cp_case_scrap, cp_tape_scrap | kg consumed by material and job | `ec-pef-2021` |
| reconcile_custody | client goods | For each stockkeeping unit, opening units plus received units equal units in accepted cases plus returned units, actual discarded units and closing units. Rework transfers within the job cancel. Log and investigate unaccounted units separately. | cp_acceptance and loss records | stockkeeping-unit balance and observed discard | `rely-variety-pack-2026`, `ec-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_matched_period | all inventory rows | Match time windows, configuration and boundary for inputs, waste and unique output. For representative datasets document job mix, coverage, route and variation including rework and setup. | job register, configuration history, acceptance and metering logs |
| dq_traceable_materials | case, tape and operational waste | Keep identification, own/client supply records, material weight evidence, waste composition and actual treatment. Track relevant mixed waste with one mass and a disclosed composition estimate. | specifications, tared weights, material reconciliation and treatment records |
| dq_disclose_gaps | all inventory rows | Report estimates, metering and allocation uncertainty, missing inputs, absent treatment links and background representativeness. Missing evidence cannot establish zero. | meter verification, stock discrepancy log, dataset provenance and uncertainty analysis |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `vr_scope_and_output` | accepted_case_packing | Require the contract and positive matched acceptance count. Verify declared cases, contents and closure, intact primary packs, deduplication and the separation point from logistics. | `unsd-cpc3-85400`, `rely-variety-pack-2026` |
| `vr_inputs_and_custody` | job balances | Verify that attributable inputs, including client-purchased cases and tape, rework and site power, use the same positive denominator. Check case and tape use against issued/returned stock and verify the unit-level custody balance. | `ec-pef-2021`, `rely-variety-pack-2026` |
| `vr_waste_and_links` | wastes and background | Verify net waste masses, observed treatment, distinct mixed or segregated streams and losses by actual stockkeeping unit. Verify upstream and downstream ownership of each material and recorded loss to avoid omission and duplicate accounting. Flag unknown treatment or attribution as incomplete. | `ec-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | foreground inventory for a defined contracted case-packing service |
| downstream_use | secondary_dataset, background_dataset |
| allowed_use | Use for a matching specification and comparable job route. Combine with separately modelled client-product and logistics modules where required. |
| excluded_use | Proxy for filled retail goods, manufacture of cases, primary filling, generic third-party logistics, other outer-pack or closure formats, or a whole-life packed-product footprint |
| required_metadata | All reference qualifiers, job scope and period, accepted counts, package specifications, ownership and included background links, energy attribution, loss records, waste treatment and handoff boundary |
| required_quality_disclosure | Job and sampling coverage, original measurements, unresolved identities and evidence, allocation sensitivity, losses and exclusions from the service profile |
| update_trigger | Change in unit configuration, case or tape specification, closure, electricity supply, job route, acceptance criteria, allocation conditions, packing loss or treatment route |

## 11. Data Sources

| source_id | type | reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-85400 | official_guidance | UN Statistics Division, CPC Version 3.0 explanatory note for subclass 85400. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/85400 | Scope of separately provided packing of others' goods and exclusions for incidental transport packing, design, standalone printing and manufacturing transformation |
| rely-variety-pack-2026 | literature | RELY Contract Manufacturing, Case Study No. 10, Variety-pack co-packing, 2026, program scope and steps A–D. https://relycm.com/white-papers-case-studies/case-study-10-variety-pack-launch/ | Primary example of specified carton packing and separation from manufacture of sealed retail units. Its capacity, lead time and output apply to that individual job. |
| 3m-case-sealing-tape-373 | handbook | 3M, Scotch High Tack Box Sealing Tape 373+, 3M ID 7100292002, Details and Typical Properties. https://www.3m.com/3M/en_US/p/dc/v101517045/ | Technical evidence for polypropylene-backed pressure-sensitive tape applied by hand or machines to seal corrugated cases |
| ec-pef-2021 | official_guidance | Commission Recommendation (EU) 2021/2279, Annex I §§3.2–3.3, 4.4.8, 4.5 and 4.6.1. https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:32021H2279 | Functional unit and transparent boundary, foreground waste and treatment, physical allocation hierarchy, company-specific consumption, stock and material evidence |
