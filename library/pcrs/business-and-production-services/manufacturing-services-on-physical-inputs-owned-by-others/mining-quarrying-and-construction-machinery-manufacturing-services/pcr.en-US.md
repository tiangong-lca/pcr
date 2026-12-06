---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.mining-quarrying-and-construction-machinery-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract machining of support beams for civil tunnel-boring machines

## 1. Scope and Applicability

This rule covers one separately paid, single-site machining service on a traceable steel support-beam blank supplied by the customer for a newly manufactured civil shield tunnel-boring machine. The beam is a dedicated machine part that supports the tunnel-segment erector. Confirm this function from an opaque customer part identifier, specification revision and acceptance record. The customer retains title to the blank, work in progress and finished beam throughout. The service ends at the machining shop’s first documented conforming handback with customer acceptance of the newly finished beam. [unsd-cpc30-2025], [crchi-sse-outsourcing-2020], [crchi-support-beam-2017], [cheng-erector-2018], [jia-erector-2020].

The stock exchange filing identifies paid machining of tunnel-boring-machine support beams by named suppliers, including a 2019 machining price of CNY 35,145 per item from MCC Jingcheng (Xiangtan) Heavy Equipment. This historical price establishes the transaction basis, with no use as a model parameter. It distinguishes separately charged work on customer-issued inventory, returned to the customer and retained in its inventory accounting, from purchasing complete components. Its accountant describes confirmations of outsourcing purchases and off-site stock and sampling of settlement records. The filing does not publish an individual job’s acceptance sheet, serial-linked custody chain or environmental measurements. Before using this rule, join the actual purchase order, material issue, contractual title terms, machining-only charge plus settlement or payment proof, inspection acceptance and signed return against the same beam or lot. Carry contractual title separately from custody, transport risk, drawing ownership and scrap disposition. A quote, financial aggregate or receipt without acceptance does not qualify a job. [crchi-sse-outsourcing-2020].

Division 88 encompasses separately paid manufacturing on another unit’s physical material with output belonging to that unit. ISIC Rev. 4 class 2824 places tunnelling machinery manufacture in mining, quarrying and construction machinery. The physical beam is a dedicated boring-machine part in the goods scope of CPC 3.0 subclass 44461. The contracted conversion is a narrower route within subclass 88774. Exclude provider-owned component sales, generic beams or metalworking jobs whose machine-part identity is unknown, fabrication of the incoming blank, repair or remanufacture of a used beam, whole-machine assembly, field installation and operation. Cover only ordinary civil infrastructure. This document describes retrospective environmental data from completed work. [unsd-cpc30-2025], [unsd-isic4-2824], [unsd-cpc30-44461].

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.mining-quarrying-and-construction-machinery-manufacturing-services` |
| classification_refs | See the manifest and canonical CPC 3.0 mapping for the classification relation and its acceptance evidence. |
| covered_products | Separately paid single-site machining of one specification of customer-owned new steel support-beam blank into an accepted support beam for a segment erector on a civil shield tunnel-boring machine. |
| excluded_products | Provider-owned goods, generic steel beams, blank manufacture, repairs, refurbishment, coating-only service, whole-machine manufacture, installation, tunnel operation and earthworks. |
| representative_product | Customer-owned newly machined segment-erector support beam returned and accepted at the shop gate. |
| production_route | Identified receipt, retrospective accounting for shop machining and inspection, work on the same order as needed, and signed handback at the shop gate. |
| market_state | Completed and settled contract machining service with the accepted beam returned in customer custody. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed fee-based machining of a customer-owned steel support-beam blank into a dedicated new civil tunnel-boring machine support beam. |
| How much | Service for one distinct accepted and handed-back support beam of the declared specification. |
| How well | Actual customer acceptance against the declared opaque specification revision and condition, with full part or lot identity and lawful custody return. |
| How long or cycle | One closed matched order cohort from shop receipt through first conforming handback and accounting reconciliation. |
| reference_flow_link | `beam_machining_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract machining service for a civil tunnel-boring machine support beam |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | shop site and country; order and cohort dates; opaque part identifier and acceptance revision; civil shield tunnelling and segment-erector support role; new blank and finished state; continuous title from blank through work in progress to finished output; separate paid fee evidence; first acceptance and signed handback IDs and dates; count and tare-corrected mass evidence; unresolved inventory and allocation coverage |

The reference counts completed services. Each accepted physical beam is a separate custody record. The native count support establishes the measurement basis. Bind a dedicated service-product flow only after direct verification of its identity and compatible reference property.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_item` | Reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each distinct accepted and handed-back support beam once. Match the accepted part and handback before including it. Keep pending, rejected and unused evidence separately. |
| `material_mass` | Steel custody mass | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Retain separately measured net mass for the blank, finished beam, segregated steel fractions and stock changes, with scale and tare evidence. Keep masses as inventory or audit evidence for the count-based service. |
| `electricity_unit` | Electricity | Energy | kWh or MJ | Retain the source readings in kWh and convert once at 1 kWh = 3.6 MJ when reporting MJ. |
| `finite_basis` | Allocation and normalization | Number of items | item | Require a finite positive accepted count N and a closed matched cohort before dividing by N. A missing total or zero denominator leaves the normalized value unresolved. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Traceable new steel support-beam blank received at the processor’s workshop under a separate machining order with continuous customer title. |
| starting_condition_role | The customer issues work in progress into custody at the processor’s gate. The machining service account opens at receipt. |
| product_classification_scope | A contracted manufacturing step that yields one dedicated component for civil tunnelling machinery. The physical beam travels in the custody ledger, and the fee-based completed machining is the service. |
| recursive_input_rule | Keep receipt, in-shop transfers and same-order rework within the single foreground. Record independent work by another supplier against its own boundary once, and hold unknown overlapping or circular service links. |
| upstream_dataset_requirement | Keep actual owner-supplied blank supply and any inbound freight visible as separate background requirements. Bind compatible background burdens once in any linked part system. Link actual processor consumables, electricity and external treatment once. |
| disclosure | State the issuance, title, acceptance and handback evidence, treatment routes, cohort period, exclusions, and whether the linked study already carries the blank or another foreground burden. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `scope_job_chain` | Each service cohort | Match the new dedicated blank to the accepted beam by customer issue, opaque part and order identifiers, title terms, separately paid machining charge and gate handback. Hold eligibility if title during conversion or identity across records is unresolved. | `unsd-cpc30-2025`, `crchi-sse-outsourcing-2020` |
| `scope_shop_gate` | Included shop activities | Include receipt, handling, attributable preparation and standby, machining, inspection, same-order rework, rejection and residue handling and handback preparation through the signed gate transfer. Exclude earlier blank manufacture and offsite transport, downstream coating, assembly, field use and end of life. Link external waste treatment at its own boundary as applicable. | `crchi-sse-outsourcing-2020`, `nist-machining-inventory-2013`, `eu-pef-2021` |
| `scope_custody` | Customer material | Reconcile receipts, final handed-back beams, unused returns, residues, rejection and stocks. Show the blank’s upstream requirement separately. In a cradle-to-gate beam result link the appropriate blank burden, including attributable losses, once. A custodial material return does not establish a second product. | `crchi-sse-outsourcing-2020`, `eu-pef-2021` |
| `scope_screen` | Conditional site flows | Screen material use, packaging, direct releases and outsourced activity against site records. Split each evidenced additional physical flow by exact identity and receiving destination or elementary compartment. Record coverage gaps as unresolved and document evidence for absence. | `nist-machining-inventory-2013`, `eu-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `beam_order` | Civil tunnel-boring machine support-beam machining | `required` | Same qualifying order from receipt to first accepted handback, with matched shop activity and residual closeout | Fee-paid environmental service foreground, with physical steel custody ledger | 1 item of completed service per accepted handed-back support beam |

### Process: Civil tunnel-boring machine support-beam machining (`beam_order`)

#### Inputs

##### Product flows

###### Owner-issued blank (`blank_issued`)

Record the actual shop receipt in customer custody, with matched new-state evidence and net measured mass.

- Selected flow: New steel tunnel-boring machine support-beam blank
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net steel mass received in the matched cohort divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `crchi-sse-outsourcing-2020`

###### Imported grid electricity (`grid_electricity`)

Record operation, setup, attributable idle and ancillary draw. Reconcile included auxiliaries and site supply without overlapping meters.

- Selected flow: Grid electricity delivered to the workshop
- Flow property / unit: Energy / MJ
- Amount rule: Net attributable metered electricity divided by N, converted once when needed.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `nist-machining-inventory-2013`

###### Municipal water drawn (`tap_water`)

Include only measured municipal tap water entering the activity, such as attributable makeup water. Exclude internally recirculating liquid. Verify actual supply identity.

- Selected flow: Tap water `d1e0e36c-07f0-4a75-bdcb-efb5d9e2ac36`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net attributable supplied mass divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water`
- Sources: `nist-machining-inventory-2013`

###### Fresh water-miscible metalworking concentrate (`fresh_fluid`)

Use this card if the actual identifiable formulation was issued as concentrate. Account separately for water added at the site. Treat premixed or neat fluid as its own exchange if present.

- Selected flow: Water-miscible metalworking fluid concentrate
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable net concentrate mass from issues and stock change divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `nist-machining-inventory-2013`

###### Consumed carbide cutting insert (`carbide_insert`)

Use only for carbide inserts actually consumed and attributed to the order. If the same insert serves several jobs, require a measured, physically representative consumption share. Keep the spent article separate.

- Selected flow: Carbide cutting insert `57aaa55c-4dd6-405c-a16d-3b280b55b9c0`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Measured or documented attributed insert mass divided by N, with auditable mass conversion if source records use counts.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_consumables`
- Sources: `nist-machining-inventory-2013`

#### Outputs

##### Product flows

###### Quantitative reference service (`beam_machining_service`)

Count the first conforming, paid and handed-back result for each distinct beam ID.

- Selected flow: Contract machining service for a civil tunnel-boring machine support beam
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `unsd-cpc30-2025`, `crchi-sse-outsourcing-2020`

###### Accepted beam custody handback (`beam_handed_back`)

Post independently measured net bare beam mass to the custody ledger. This is one physical memorandum for the service and creates no supplied coproduct.

- Selected flow: Customer-owned finished steel tunnel-boring machine support beam
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Sum of verified accepted handed-back beam net steel mass divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `crchi-sse-outsourcing-2020`

###### Unused blank custody return (`blank_returned`)

Record material returned unused to the customer. Carry remaining work in progress in stock instead of posting it as an accepted item.

- Selected flow: Unused steel tunnel-boring machine support-beam blank
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Verified unused return mass divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `crchi-sse-outsourcing-2020`

##### Waste flows

###### Segregated steel chips (`steel_chips`)

Record the segregated chip stream at waste handoff. Keep attached fluid status and evidenced steel fraction for the steel balance. This identity applies only to independently verified steel chips.

- Selected flow: Steel chips `7b085ff2-e543-40e3-b293-1322740eabcb`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Separately weighed steel-chip waste mass attributable to the cohort divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residues`
- Sources: `nist-machining-inventory-2013`, `eu-pef-2021`

###### Untreated spent metalworking fluid (`spent_fluid`)

Use this row for the separately recorded untreated waste formulation transferred out. Distinguish spent fluid from fresh concentrate, wastewater, contaminated sorbent and internal working stock.

- Selected flow: Waste metalworking fluid `bf97f4ae-2c9f-4d3e-be86-911597e353aa`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Independently measured attributable untreated fluid mass divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residues`
- Sources: `nist-machining-inventory-2013`, `eu-pef-2021`

###### Retired tungsten carbide tooling (`spent_carbide`)

Apply only to verified whole retired inserts of this material type crossing the waste boundary. Record the actual receiver. Include only the attributable mass supported by tool-use records.

- Selected flow: Retired cemented carbide tooling, tungsten carbide and cobalt binder `0982eada-4396-4f8d-b32c-e6346c298155`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Independently weighed attributable retired tooling mass divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_residues`
- Sources: `nist-machining-inventory-2013`, `eu-pef-2021`

###### Final rejected beam sent as waste (`rejected_beam_scrap`)

Use when the final rejected article leaves as a distinct waste stream. Track customer-retained rejected articles separately as a custody disposition and keep pending rework in stock.

- Selected flow: Rejected steel tunnel-boring machine support-beam scrap
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Measured final discarded steel beam mass divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `crchi-sse-outsourcing-2020`, `eu-pef-2021`

###### Separately transferred water-miscible metalworking fluid mist condensate (`mist_collector_condensate_waste`)

Apply only when the covered collector removes a separately identified condensate from the actual water-miscible cutting fluid and the workshop separately dispatches it as waste. Return to a sump is internal circulation. If the residue leaves mixed in a measured spent-fluid shipment, report that mass once in the actual shipment rather than as this separate transfer.

- Selected flow: Discarded water-miscible metalworking fluid mist condensate
- Flow property / unit: Mass / kg
- Amount rule: Measured separate condensate waste mass assigned to the closed cohort divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_mist`
- Sources: `niosh-metalworking-aerosol`; `eu-pef-2021`

##### Elementary flows

###### Mineral oil in cutting-fluid aerosol released to ambient air (`metalworking_mineral_oil_aerosol_air`)

Use only when the actual cutting fluid contains a documented mineral-oil fraction and independent constituent-specific measurements establish that fraction's aerosol mass at the workshop's actual outdoor outlet. Match the sampled fraction and device state. Keep captured and recirculated mist separate, and do not assign worker breathing-zone samples, gross aerosol mass or fluid loss to this environmental flow.

- Selected flow: Mineral oil aerosol to air
- Flow property / unit: Mass / kg
- Amount rule: Verified emitted mineral oil aerosol mass attributed to the closed cohort divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_mist`
- Sources: `niosh-metalworking-aerosol`; `eu-pef-2021`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `assign_direct` | Order inputs, activities and loss | Use measured job-specific resources first. Retain same-order setup, failed work and rework resources in the cohort. Close rejected profiles and stock separately. Never count a retry, rejected beam or stock item as an additional unit. | `nist-machining-inventory-2013`, `eu-pef-2021` |
| `allocate_shared` | Resources shared across qualifying and other jobs | Subdivide metered loads first. For a remaining defined pool use a measured physical driver linked to that pool, such as logged occupied equipment time within a verified comparable load stratum for shop standby. Include every served job in the driver denominator. Reconcile all assigned amounts to the pool and retain uncertainty. Leave unsupported portions unresolved. Service fee and full machine price serve no allocation function. | `nist-machining-inventory-2013`, `eu-pef-2021` |
| `residual_disposition` | Blanks, returned beams, rejected steel and chips | Treat material held or returned for the owner as custody transfer. Attribute production losses and treatment to the conversion cohort. Track metal value and settlement separately. Where recovery is documented, apply the chosen study method to the stated recycler boundary once. The machining-service result carries no automatic avoided-steel credit or coproduct share. | `crchi-sse-outsourcing-2020`, `eu-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_job` | `beam_order` | Eligibility and accepted count | Order and gate ledger | order ID, customer and processor roles, opaque beam and revision IDs, unique issued and accepted member IDs, issue and handback dates, vintage, title terms, separate conversion line and verified settlement, acceptance outcome and signature | Match commercial, issue, inspection and gate records before closing the cohort. Retain secure source IDs with the unit records. | item | Every issue, disposition and handback | Closed matched order cohort including acceptance and rework | Named processing site’s receipt and dispatch gates | Deduplicate accepted handed-back IDs, joined to the same eligible order and scope | Signed gate records and inspectable title, vintage, acceptance and payment evidence |
| `cp_steel` | `beam_order` | Customer steel custody and net mass | Material ledger | beam or lot, gate receipts, measured gross and tare, clean steel fraction, rejection and return IDs, opening and closing stock, destination and transfer owner | Compare calibrated weighing and dispatch records, and document independently evidenced steel fraction when weighed material carries liquid. | kg | Each custody movement, waste transfer and stock close | Same order through reconciliation | Workshop and gate, with evidence of explicit receiver | Reconcile movements and stocks by order and material lineage, keeping residual and scale uncertainty visible | Scale history, tare, custody IDs, residue weights and receiving or return records |
| `cp_electricity` | `beam_order` | Imported electricity | Meter and event ledger | meter boundary, start and end values and times, event-to-job keys, auxiliary inclusion, grid and voltage, shared pool, complete driver totals | Join existing meter readings to completed shop jobs, reconcile to the supply meter and flag included auxiliaries. | kWh | Continuous record or each measurable job or pool interval | Matched production periods including rework, attributable idle intervals and setup | Actual shop feeder or metered pool and reconciled site supply | Direct measurements plus reconciled attributable shared share, with disjoint meter coverage | Calibrated meter records, job clock reconciliation and documented non-overlap |
| `cp_water` | `beam_order` | Municipal tap-water input | Water issue or meter ledger | supply, meter interval, makeup volume, existing loop boundary, attributable use and measured mass or density basis when needed | Reconcile documented municipal makeup against site meter and issue records. Keep internal recirculation separate and attribute measured supplied quantity once. | kg | Each attributable fill or accounting period | Matched cohort and reconciled allocation period | Actual workshop water inlet or documented supply pool | per 1 item reference flow | Supply record, verified units, conversion basis and pool reconciliation |
| `cp_consumables` | `beam_order` | Fresh fluid and attributable tooling | Supply and tool-use ledgers | exact product or formulation identifier, issued and returned amounts, reused quantities, wear or replacement history, period, stock change and job or pool | Match actual records for each material and distinguish job use from purchased, reused, retired or stored quantity. Use direct issues or validated physical records. Keep input and residue accounting distinct. | kg by exchange identity | Each issue, return, material change or tool retirement | Actual consumption period reconciled to cohort | Shop stores and work area | per 1 item reference flow | Inventory record, formulation or procurement evidence, allocation evidence and job key |
| `cp_residues` | `beam_order` | Chips, fluid and final rejected beam | Weighing and disposition ledger | exact stream, separate mass, contamination status, accumulation period, custody title, waste receiver and treatment flag | Join collection and transfer notes and verify branch-specific mass through calibrated weighing or recorded receiver measurement. Separate each material, destination and steel fraction before matching mass to the job. | kg per stream | Each collection transfer and stock close | Same order or validated shared collection interval | Actual workshop release or treatment handover | per 1 item reference flow | Mass and composition evidence, job attribution and receiving documentation |
| `cp_mist` | `beam_order` | Collected cutting-fluid condensate and measured outdoor residual aerosol | Collector, fluid issue, waste and sampling records | Order, matched fluid product, sump source, collector and exhaust IDs, active interval, capture and recirculation state, actual separately shipped liquid net mass and receiver, identified mineral-oil aerosol mass or concentration and matching released air volume, size or sampling basis and detection limits | Match cutting operation and verified disposition to the same cohort. Specify actual constituent identity, verified environmental outlet and disjoint waste shipment. | kg or mg/m3 and m3 | Each eligible shipment or matched sampling interval | Declared eligible closed orders | Machining and documented collector, receiver or outdoor outlet | per reference flow | Calibrated mass, material identity, actual treatment and outlet evidence |
| `cp_coverage` | `beam_order` | Conditional activities and releases | Completeness log | checked activity, release source, named pollutant or flow, compartment, measurement period, detection limit, reason for absence or coverage gap | Compare completed-job logs and environmental records to the declared gate and document gaps. | Exchange-specific source unit | Each cohort and changed route | Same closed cohort or justified monitoring interval | Declared workshop, actual release point and receiving compartment | Keep measured, absent and unquantified exchanges distinct. Reconcile endpoints and log remnant gaps. | Record reference, detection basis, boundary and quality review |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_handed_back` | Service reference | N equals the number of distinct IDs meeting new state, customer title, independently accepted status, actual shop handback and matching paid conversion evidence at cohort close. | Issue, disposition, acceptance, transfer, title and settlement records | Unique accepted cohort count N in item | `crchi-sse-outsourcing-2020`, `unsd-cpc30-2025` |
| `share_by_driver` | One shared resource pool | For job j and one pool p, A_j,p = pool quantity multiplied by the job driver divided by the sum of the same measured driver for every job served by the pool. Require a positive finite denominator, nonoverlapping direct readings and a reconciled pool. | Meter or stock pool total, all covered jobs and measured physical driver values | Job-specific amount in the original resource unit | `nist-machining-inventory-2013`, `eu-pef-2021` |
| `normalize_quantity` | One atomic exchange | q = attributable cohort exchange total / N on the same finite, closed cohort. Compute each unit basis once. Electricity in MJ equals metered kWh times 3.6. | Direct and eligible reconciled allocated amounts, original units and N | Site quantity per 1 item reference | `nist-machining-inventory-2013`, `eu-pef-2021` |
| `close_steel` | Steel custody | Steel closure residual = opening stock + net issue in − closing stock − accepted beam net steel − unused returns − final rejected steel disposition − separately evidenced steel in chips or other releases. Record significant imbalance and uncertainty. Do not back-calculate an absent exchange from the residual. | Measured net kg, stock, consistent contamination fractions and outward branch evidence | Independent kg closure and unresolved discrepancy | `crchi-sse-outsourcing-2020`, `eu-pef-2021` |
| `mist_mass` | mist_collector_condensate_waste and metalworking_mineral_oil_aerosol_air | Determine the weighed net condensate actually sent separately and the measured emitted mineral-oil aerosol mass, each where applicable. When mass comes from concentration, multiply the verified fraction concentration by discharged air volume on the same measurement basis and interval, and convert mg to kg. Pass the two distinct cohort masses to ordinary normalization. Retain capture, re-use, mixed shipping, unknown composition and non-detects separately. Never infer ambient mass from a fluid balance residual. | cp_mist; cp_consumables; cp_residues | Two possible distinct cohort quantities in kg before normalization | `niosh-metalworking-aerosol`; `eu-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `job_eligibility` | Every counted item | Link new physical condition, dedicated functional part, specification revision, continuous title, exact separate machining fee, acceptance and signed shop handback to the same job. Evidence for the accepted product and confidential records may be represented through verifiable opaque identifiers. | Order, accepted beam IDs, material ledger, signed acceptance and return, invoice or settlement and proof of payment |
| `cohort_consistency` | All normalized quantities | Match reporting period, location, order scope and complete acceptance count. Resolve opening or closing stock and rework boundaries before using the data as a closed cohort. | Gate and meter intervals, order close signature, unique ID reconciliation and sample checks |
| `measurements_traceable` | Energy, mass and materials | Retain measured units, scale and meter ranges, tare, allocation lineage, uncertainty and waste disposition. Resolve duplicate reads and missing periods. | Calibration or reconciliation records, custody and receiver documentation, replacement and records of withdrawals |
| `gaps_and_limits` | Model use | Identify absent versus unmeasured flows and unresolved native identities individually. The commercial evidence supplies no default environmental quantities or ranges. | Scope coverage list, evidence links and open findings |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_job` | Scope and count | Require the same customer issue, new dedicated beam role, continuous title, processing-only paid fee, inspection acceptance and signed shop handback. Reject a component sale, repair, field assembly or generic structural beam. Report unresolved when the transaction chain is missing. | `unsd-cpc30-2025`, `unsd-isic4-2824`, `crchi-sse-outsourcing-2020` |
| `validate_basis` | Reference and exchanges | Require one service reference in item and a finite positive matched N. Keep the accepted beam transfer on the separate custody ledger. Verify each normalized value with its original unit and denominator. Reject count, mass or reused burdens counted twice. | `crchi-sse-outsourcing-2020`, `eu-pef-2021` |
| `validate_closeout` | Losses and shared resources | Verify independently measured material and pool residuals against documented measurement uncertainty. Retain failed and reworked resources, and trace steel, fluid and final rejection destinations. Report unresolved missing records rather than entering zeros. | `nist-machining-inventory-2013`, `eu-pef-2021` |
| `validate_native` | Dataset binding and review | Require a compatible directly verified native service identity before native binding. Report checks performed and skipped, data gaps and findings. Part classification, opaque identifiers and schema checks do not establish job eligibility on their own. | `unsd-cpc30-2025`, `crchi-sse-outsourcing-2020` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | `secondary_dataset` |
| downstream_use | Workshop machining module in a compatible civil shield tunnel-boring-machine support-beam study, with verified customer blank burden linked separately. |
| allowed_use | Completed, paid service within equivalent site, part function, acceptance, custody and inventory coverage boundaries. |
| excluded_use | Whole machine, goods sale, used-part repair, general metalwork, tunnel construction, equipment installation or use, and engineering conclusions. |
| required_metadata | Service order and location, vintage, part identifier and revision, accept/handback and title lineage, fee evidence, count, direct measurement and pool bases, foreground gate and declared background. |
| required_quality_disclosure | Date and cohort coverage, meter and custody uncertainty, data coverage and unverified identities, residue routes and duplicate burden checks. |
| update_trigger | Change of part function or accepted state, conversion scope, title, fee basis, shop site, shared resources, or receipt and handback gate. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc30-2025` | `official_guidance` | [United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 483](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 payment and ownership and the service subclass. |
| `unsd-isic4-2824` | `official_guidance` | [United Nations Statistics Division, ISIC Rev. 4 class 2824](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2824) | Civil tunnelling machinery manufacture. |
| `unsd-cpc30-44461` | `official_guidance` | [United Nations Statistics Division, CPC Version 3.0 subclass 44461](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/44461) | Dedicated boring machinery parts on the goods side of the service boundary. |
| `crchi-sse-outsourcing-2020` | `literature` | [China Railway Construction Heavy Industry, Shanghai Stock Exchange inquiry response, question 8.2, pp. 8-1-92–93 and 8-1-109–113](https://static.sse.com.cn/stock/disclosure/announcement/c/202011/000560_20201116_SFTI.pdf) | Named tunnelling-machine beam machining contracts and rates, retained customer stock, returned material, separate fee and independent review of settlements. |
| `crchi-support-beam-2017` | `literature` | [China Railway Construction Heavy Industry, published utility model CN206035509U](https://patents.google.com/patent/CN206035509U/zh) | Dedicated support part function for a segment erector in a shield tunnel-boring machine. |
| `cheng-erector-2018` | `literature` | [Cheng et al., mechanical properties analysis of the segment erector of a slurry shield, Journal of Harbin Engineering University, 2018](https://html.rhhz.net/HEBGCDXXB/html/201705080.htm) | Research and civil metro application evidence of a distinct segment-erector support beam. |
| `jia-erector-2020` | `literature` | [Jia and Li, Key technologies of segment erector for super-large shield machine, Journal of Zhejiang University (Engineering Science), 2020, §2](https://www.zjujournals.com/eng/article/2020/1008-973X/202004022.shtml) | Independent China Railway Engineering Equipment civil tunnel project evidence identifying a dedicated support beam within the segment erector. |
| `nist-machining-inventory-2013` | `literature` | [NIST Interagency Report 7975, 2013](https://nvlpubs.nist.gov/nistpubs/ir/2013/NIST.IR.7975.pdf) | Retrospective energy, water, tooling, auxiliary and consumable measurement boundaries. |
| `eu-pef-2021` | `official_guidance` | [European Commission Recommendation (EU) 2021/2279, Environmental Footprint methods](https://eur-lex.europa.eu/eli/reco/2021/2279/oj) | Physical allocation, foreground data quality and cut-off or treatment boundary discipline. |
| niosh-metalworking-aerosol | official_guidance | [NIOSH Criteria for a Recommended Standard, Occupational Exposure to Metalworking Fluids](https://www.cdc.gov/niosh/media/pdfs/2026/06/98-102_1.pdf), §1.2 and ventilation/control discussion. | Supports liquid aerosol formation, constituent distinction, capture and return or recirculation assessment. Worker-exposure quantities are not emission factors or actual outdoor measurements. |
