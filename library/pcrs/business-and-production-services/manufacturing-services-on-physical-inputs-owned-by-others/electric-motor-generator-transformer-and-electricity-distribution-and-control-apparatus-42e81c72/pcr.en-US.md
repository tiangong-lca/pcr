---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.electric-motor-generator-transformer-and-electricity-distribution-and-control-apparatus-42e81c72
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Contract manufacture of new industrial induction motor stators from customer-owned stock

## 1. Scope and Applicability

This PCR describes the retrospective foreground environmental inventory of a separately paid conversion of a customer's new laminated electrical-steel core and new enamelled copper winding wire into one complete, identifiable new stator dedicated to a civilian stationary industrial induction motor. The customer owns both principal inputs before intake and retains title through conversion and handback of the complete stator. The order, custody ledger and invoice/payment records must establish those facts. The factory gate is the documented handback of the unpackaged, first-accepted stator into the customer's custody or that of its designated agent.

The UNSD notes for this CPC leaf refer to division 88. Division 88 covers outsourced manufacture on others' physical inputs, with output owned by someone other than the service provider and value based on the fee. ISIC Rev. 4 class 2710 supplies industrial activity context. A complete stator dedicated to an electric motor is a motor part in the goods context of CPC 46131 and HTS heading 8503, even though the exchange measured here is the conversion service. CPI describes industrial OEM contract manufacture, including stator work and the option of customer-supplied materials. Independently, Windtech describes making and testing custom stators at its factory and accepting customer-supplied laminations. These offerings support the route's plausibility. Eligibility of a particular transaction requires the site's evidence for both principal inputs, title to the output and the separate fee.

Exclude used cores, rewinding or repair of equipment in service, the sale of provider-owned goods, separate manufacture of wire, laminations, bare cores or loose coils, whole motors, generators, transformers, distribution and control apparatus, drives, programming, installation, commissioning, and operation. Exclude mobile, aerospace, military and other non-civilian or non-stationary applications. The inventory uses only environmental and acceptance records. Use an opaque specification identifier, material categories and pass/release status for matching, with no design or geometry, assembly instructions, equipment or performance settings, or operational parameters.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.electric-motor-generator-transformer-and-electricity-distribution-and-control-apparatus-42e81c72 |
| classification_refs | CPC 3.0 88751, narrower scope limited to the declared new stator conversion |
| covered_products | One separately paid new stator conversion using the customer's new principal core and conductor stock, with retained title and gate acceptance and handback |
| excluded_products | Used-unit repair or rewinding, provider-owned goods, core/wire/loose-coil-only work, complete motors and other electrical apparatus, drives, programming, installation, use, mobile, aerospace or military equipment |
| representative_product | One completed conversion service documented against one first-accepted complete stator for a civilian stationary industrial induction motor |
| production_route | Single-site contract manufacture on new buyer-owned inputs, from intake and release records through gate handback |
| market_state | New manufacture, fee separately evidenced, customer's unpackaged stator accepted and handed back at the factory gate |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed fee-based stator conversion service for one declared stator class |
| How much | 1 item of service for one first-accepted complete stator |
| How well | A gate release signed under the contract and linked to the customer's acceptance and recorded handback, the new part identifier, and the customer-owned principal material lots |
| How long or cycle | One factory job cycle from input intake through first accepted gate handback, including in-scope attempts before handback |
| reference_flow_link | `completed_stator_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract stator conversion service for one first-accepted complete new stator |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | manufacturing site and region; reporting window and cohort ID; order and fee evidence ID; customer stock/title record IDs for the core and conductor and complete stator; opaque stator specification identifier and revision; new and dedicated to a civilian stationary industrial induction motor; part identifier; first acceptance and release and handback references and dates; source period and boundary of inventory and shared plant measurements; excluded items and unresolved data |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_service` | `completed_stator_service` | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | One eligible unique stator with first accepted gate handback gives one service item. Join site, order and traceable part ID. Separate release revisions, attempts, invoices and lots from service count. Use only a positive count from the matched cohort. |
| `physical_transfer_mass` | customer custody and waste records | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use calibrated net weights or traceable lot weighing. Deduct tared containers and packaging. Keep gross physical transfers, constituent masses and residual destination records explicit, independent of the service count. |
| `amount_electricity` | purchased electricity for the matched cohort | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Retain actual kWh register readings and timestamps. If using MJ, apply 1 kWh = 3.6 MJ once to reconciled electricity. Use the same energy basis for the cohort and the plant control total. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Intake of new customer-owned laminated electrical-steel cores and new enamelled copper winding wire for a segregated fee order, with traceable intake weights and stock records |
| starting_condition_role | Beginning of on-site conversion and custody accounting, while original production of the received items is upstream |
| product_classification_scope | One complete new stator exclusively for the declared stationary civilian induction motor application, with the principal stock and output owned by its customer throughout |
| recursive_input_rule | Record each transferred input at receipt and link its upstream dataset once in any combined customer study. Record provider supplies, utility and actual treatment datasets once each at their appropriate boundary. Keep customer material production outside the standalone service inventory so the downstream model can add it once. |
| upstream_dataset_requirement | Match supplier or background dataset to delivered material state and geography, actual electricity supply and documented residual destination. Disclose any missing link or use of secondary data and its effect. |
| disclosure | Declare facility, dates, cohort definition, new state, proof of title and fee, plant utility boundary, treatment destinations, outside processes, data gaps and allocation assumptions. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `sb_title_gate` | intake and factory gate | Begin at provider intake of the owned stock. Include attributable on-site reception, conversion, internal handling, inspection, holds and pre-acceptance rework, release and handback. End at the first accepted unpackaged gate handback. Keep outside transportation, packing for subsequent shipping, upstream stock production and use outside this foreground boundary. | `un-cpc-3-0-notes-2025`, `cpi-contract-manufacturing`, `windtech-custom-stators` |
| `sb_route_limits` | stand-alone new stator contract | Confirm both inputs and output belong to the customer and the charge is for conversion. Separate prior-service work, provider-owned goods, manufacturing of a different article and outsourced conversion outside the declared facility from the scoped route. A covered job cannot skip an indispensable off-site conversion operation to fit this single-site profile. | `un-cpc-3-0-notes-2025`, `un-isic4-2710`, `un-cpc-3-0-46131`, `usitc-hts-8503-2026`, `eriks-actual-rewind-case` |
| `sb_direct_exchanges` | exchanges at the facility boundary | Include utilities, actual consumables, residuals and direct releases attributable to the matched cohort. Use a separate atomic row for each additional material, utility, waste or measured or defensibly calculated emission actually present. Document recipient or environmental compartment. Missing records remain gaps, with absence supported by site evidence. | `ghgp-product-standard-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `contract_stator_conversion` | New stator conversion and gate handback | required | The evidenced single-site fee, stock title and acceptance requirements are met | Account for conversion burdens and report the separate customer-owned material custody movements | 1 item of completed service |

### Process: New stator conversion and gate handback (`contract_stator_conversion`)

The rows below describe inventory roles and quantities from completed operations. Add separate atomic rows when evidence identifies further exchanges. Site ledger methods in section 8 describe the required evidence independently of any native flow assignment.

#### Inputs

##### Product flows

###### Core received (`customer_core_in`)

The customer transfers custody of its new stator core at intake.

- Selected flow: Customer-owned new laminated electrical-steel stator core
- Flow property / unit: Mass / kg
- Amount rule: Use net received mass attributable to the cohort. Reconcile lot quantities, unused returns, stock changes and all dispositions.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `un-cpc-3-0-notes-2025`

###### Conductor received (`customer_conductor_in`)

New customer-owned winding wire crosses the intake gate in a traceable lot.

- Selected flow: Customer-owned new enamelled copper winding wire
- Flow property / unit: Mass / kg
- Amount rule: Use net received wire mass excluding spools. Reconcile receipts, returns, stock changes, material incorporated and wire residuals. Track enamel within the as-received wire mass.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `un-cpc-3-0-notes-2025`

###### Provider-supplied insulating resin (`epoxy_insulation_in`)

Record the exact resin or ready-to-use formulation that is actually issued and used for electrical insulation. For an approved two-component system with separate measured issue, record the verified resin component here and the separately identified hardener on its own row. When the actual supply is a single formulation, record that product once with its supplier identity and measured net amount.

- Selected flow: Electrical insulating epoxy resin
- Flow property / unit: Mass / kg
- Amount rule: Use the separately measured resin mass for a separately issued two-component system, or net consumed mass of the actual formulation when supplied as one material.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

###### Epoxylite C 234 electrical-insulating epoxy hardener (`epoxylite_c234_hardener_in`)

Apply when the qualified new-stator specification calls for Epoxylite E 234 resin and separately identified C 234 Hardener, and the actual hardener label, supplier record, lot and factory issue confirm it. Weigh the separately issued hardener net of tare and reconcile stock and usable returns. Record the E 234 resin by its own verified identity in epoxy_insulation_in. A kit total can cross-check the components once they are separately weighed. Use the actual supplied product alone for a single premixed formulation.

- Selected flow: Epoxylite C 234 electrical-insulating epoxy hardener
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_epoxy_component_issue`
- Sources: elantas-epoxylite-e234-c234, elantas-industrial-motor-epoxy

###### Purchased electricity (`grid_power_in`)

This exchange covers the purchased electricity assigned to the reported cohort.

- Selected flow: Purchased grid electricity
- Flow property / unit: Net calorific value / MJ
- Amount rule: Use attributable metered electricity from the recorded facility supply. Include the matched share of actual support and release activities and check against the meter control total.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

#### Outputs

##### Product flows

###### Completed conversion service (`completed_stator_service`)

First accepted gate handback of the identified stator completes the paid service and triggers the sole reference output.

- Selected flow: Contract stator conversion service for one first-accepted complete new stator
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `un-cpc-3-0-notes-2025`

###### Accepted customer stator handed back (`accepted_stator_transfer`)

Handback returns the completed physical stator to the customer or designated agent.

- Selected flow: New complete stationary industrial induction motor stator
- Flow property / unit: Mass / kg
- Amount rule: Record net physical handback mass, with the same part ID as the service count and no packing mass. Check mass against the constituent ledger independently of counting the service.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `un-cpc-3-0-notes-2025`

###### Unused core returned (`unused_core_return`)

Record the documented handback of a customer's unused core when it crosses the gate.

- Selected flow: Unused laminated electrical-steel stator core
- Flow property / unit: Mass / kg
- Amount rule: Use documented net mass signed back to customer custody. Keep returned unused cores separate from accepted stators and rejected items.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

###### Unused conductor returned (`unused_conductor_return`)

Account for unused customer wire actually transferred back through the gate.

- Selected flow: Unused enamelled copper winding wire
- Flow property / unit: Mass / kg
- Amount rule: Use net mass of actual unused material returned, excluding spools. Reconcile returned stock separately from processed residuals.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

##### Waste flows

###### Wire offcuts sent to treatment (`wire_offcut_waste`)

Include discarded wire offcuts dispatched as a segregated waste stream.

- Selected flow: Discarded enamelled copper winding wire offcuts
- Flow property / unit: Mass / kg
- Amount rule: Use weighed waste mass and document custody, carrier, destination and treatment. Record waste only where the evidence supports that status.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

###### Steel residual sent to treatment (`steel_core_waste`)

Include segregated discarded steel-core material sent to the evidenced recipient.

- Selected flow: Discarded laminated electrical-steel core scrap
- Flow property / unit: Mass / kg
- Amount rule: Use weighed steel-core scrap and documented disposal or recovery route. Exclude intact stator rejects kept in the separate row.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

###### Intact reject sent to treatment (`discarded_stator_waste`)

Track an intact rejected stator when it leaves for documented waste treatment.

- Selected flow: Discarded nonconforming complete induction motor stator
- Flow property / unit: Mass / kg
- Amount rule: Use intact net reject mass dispatched as waste. Where disassembled and dispatched as separate streams, weigh the destinations separately and count the parent only as an internal record.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

###### Epoxy residual sent to treatment (`epoxy_residual_waste`)

Use for an actually segregated, transferred uncured electrical-insulating epoxy waste. Record the source formulation and whether the residue is unmixed resin or a mixed uncured formulation, tracking distinct waste streams separately. Identifiable unmixed C 234 and cured epoxy have their own waste entries.

- Selected flow: Discarded uncured electrical insulating epoxy resin
- Flow property / unit: Mass / kg
- Amount rule: Use the weighed mass of the identified actual uncured waste formulation, with documented classification and first receiver.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

###### Separately discarded unmixed Epoxylite C 234 hardener (`discarded_unmixed_c234_hardener`)

Use for identifiable unmixed C 234 hardener actually transferred as separate waste. Track measured mass, waste classification, any holding stock, actual receiver and route. Use the actual mixed uncured stream when components have been combined.

- Selected flow: Separately discarded unmixed Epoxylite C 234 hardener
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_epoxy_component_issue`
- Sources: elantas-epoxylite-e234-c234, ghgp-product-standard-2011

###### Segregated cured electrical-insulating epoxy residue (`discarded_cured_epoxy_drips`)

Use for weighed cured drips or other distinct solid cured epoxy actually separated and transferred for a documented waste route. Identify the originating formulation, lot and receiver. Leave epoxy retained in an intact accepted or rejected stator in its article account, and keep mixed waste on its actual stream.

- Selected flow: Segregated cured electrical-insulating epoxy residue
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_epoxy_component_issue`
- Sources: ghgp-product-standard-2011

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `alloc_plant_load` | directly measured and shared consumption | Subdivide by job and use direct meters first. For residual shared loads, use a documented physical driver causally related to each measured pool, such as logged occupied equipment time for a stable shared load. Use concurrent totals for all jobs in the pool, include idle loads where attributable and reconcile allocations to the pool. Disclose the driver, residual, uncertainty and sensitivity to a plausible alternative. | `ghgp-product-standard-2011` |
| `alloc_custody` | independently balanced service and customer transfers | Attribute conversion burdens to the completed service, including eligible failed attempts. Record the accepted physical item and unused stock returns as non-reference custody transfers. Carry customer input production once in the linked customer model. Do not split burdens by the stator's sale price or the combined mass of transfers. | `un-cpc-3-0-notes-2025`, `ghgp-product-standard-2011` |
| `alloc_residue` | waste, residual transfers and any co-product | Use actual authorized use or destination evidence to distinguish a verified usable output from waste or unused stock. Record a distinct output for an evidenced co-product, retain weights and receiver evidence and test the chosen causal allocation after subdivision. Attribute treatment of documented waste to the route before calculating the service intensity. Avoid automatic scrap credits, netting against incoming material, or allocating burdens to waste by mass. | `ghgp-product-standard-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_cohort` | `contract_stator_conversion` | eligibility and completed service | order, fee and signed gate ledger | site, job and part IDs, specification revision, title clauses and materials ownership, separate fee and paid invoice reference, new/use declaration, job attempt, release/pass, acceptance and handback IDs and dates, reject/hold status | Match order, customer stock records, paid conversion line and signed release and handback to one traceable complete stator. Resolve repeat entries and holds before the reporting close. | item | Each intake, disposition and first handback | Declared handback window and all related attempts, including earlier stock and job records | One declared facility and one stator class/revision | per reference flow | Order and title documents, separate fee evidence, customer or authorized representative sign-off, unique job/part reconciliation |
| `cp_materials` | `contract_stator_conversion` | material and custody reconciliation | net weigh and stock ledger | identity and owner, material and part IDs, opening/closing stock and work in progress, received and issued mass, tare, returned and accepted mass, internal recovery, discard, measurement uncertainty | Join calibrated net weighs and inventory movements to same job lots. Track component masses through accepted or rejected items using traceable as-built material records. Distinguish internal reuse from a boundary crossing. | kg | Each movement and inventory close | All matched cohort activity and adjacent stock boundaries | Segregated job ledger within the declared facility | per reference flow | Calibration and tare record, lot-to-part reconciliation, closure and unexplained variance log |
| `cp_energy` | `contract_stator_conversion` | electricity and attributable shared load | supply meter and subsidiary job-meter ledger | timestamps, opening/closing registers, meter ID and unit, facility supplier and region, job-time link, shared pool and complete driver totals, excluded loads | Read verified task meters and rolls of shared meter intervals. Reconcile to plant registers or purchases and explain unassigned energy, intervals and conversion. | kWh | Each measured period or job interval and billing close | All matched cohort processing intervals, with concurrent facility control totals | Actual declared site and included asset pool | per reference flow | Meter calibration, invoice or plant meter agreement, overlap reconciliation and allocation record |
| cp_epoxy_component_issue | contract_stator_conversion | Actual resin, separately supplied hardener and their material fates | Approved winding insulation specification, supplier and lot records, weighed issue and waste ledger | Job and part ID, resin and hardener labels and lots, matched specification, current SDS and receipt, ownership, tared issue and usable return, opening and closing unmixed and mixed stock, application and cure batch, retained and rejected items, segregated waste state, actual receiver | Use actual component issue weights and record when a ready-to-use formulation is supplied. Trace the mixture internally through use, retained stock or first separate waste transfer. Keep uncured and cured states and actual recipient evidence identifiable. | kg | Each receipt, issue, return, cure, stock cutoff and relevant actual transfer | Matched accepted and attributable cohort activity including recorded rework | Declared material stores, processing station and verified first waste destination | per reference flow | Supplier labels, matching specification and SDSs, verified weighing or same-lot quantity records, stock and receiver trace |
| `cp_disposition` | `contract_stator_conversion` | hold, rework, rejects, residuals and releases | nonconformance, residual manifest and direct-release ledger | job or lot ID, dates, disposition and status, segregated net amounts, material or compound identity, waste classification and recipient, compartment and measurement basis, outstanding quantities | Trace repeated work to the original job, match dispatch to recipient evidence, track hold and reopen events, and use measured or permitted source records for direct releases where applicable. | kg | Each event or measured interval | Matched jobs, disposition records and reconciliation to the period cut-off | Declared site and verified outgoing destinations | per reference flow | Signed disposition and receiver evidence, permit or test records when applicable, inventory tie-out and cutoff notes |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_cohort_count` | `completed_stator_service` | Count unique site/order/part identities with qualifying first accepted handback in the window. Keep unresolved holds outside the denominator, bridge their work and burden on a retained job ledger and apply on closure once. Repeated inspection, release, handback documentation and rework generate no extra item. | `cp_cohort`, `cp_disposition` | Positive count of completed service items for the cohort | `un-cpc-3-0-notes-2025` |
| `calc_quantity_intensity` | all inventory rows | Sum each atomic exchange across the matched cohort after any causal allocation and divide by the positive completed service count. Link earlier attempts and attributable terminal rejects of the same closed production cohort to that numerator once, including those with no accepted item of their own. Isolate unmatched or open work and reconcile it with the site total. If no eligible delivery closes, retain the numerator with its cohort and report the service intensity as unavailable. | `cp_cohort`, `cp_materials`, `cp_energy`, `cp_disposition` | Each reconciled atomic quantity per service item | `ghgp-product-standard-2011` |
| `calc_stock_closure` | physical materials and part transfers | For each material, opening stock plus receipts must reconcile to closing stock, unused returns, net material in accepted parts, rejected parts returned as customer property for a documented non-waste destination, other verified transfers, segregated waste and any separately evidenced losses or releases. Count work in progress within stock and internal recovery once. Treat each exit as one disposition, including rejects sent as waste. Check accepted total net mass against recorded material content, keeping physical transfers independent of service count. Investigate residuals beyond the documented combined measurement uncertainty and avoid arbitrary tolerances. | `cp_materials`, `cp_disposition`, accepted part records | Per-material balance and reasons for remaining differences | `ghgp-product-standard-2011` |
| calc_epoxy_component_balance | Electrical insulating epoxy, hardener and separate residues | Reconcile weighed receipts and opening stock of each actual supplied component with closing stock, usable returns and net attributable use. Verify each mix batch and trace retained material in accepted or rejected parts, held mixture, individually evidenced disposal and any independently quantified release. Do not count a kit or internal mixed batch again as supply. Where the supplied product is one material account for its actual physically assigned flows without inferred components. Normalize each eligible exchange by positive calc_cohort_count. | cp_epoxy_component_issue, cp_materials, cp_disposition, calc_cohort_count | kg of each attributable material or waste per completed service item | elantas-epoxylite-e234-c234, ghgp-product-standard-2011 |
| `calc_power_control` | `grid_power_in` | Bring job readings and pooled shares onto one electricity basis. The sum of direct and allocated work, other jobs, and disclosed residuals must reconcile to the matching facility pool for each interval. Convert reconciled kWh to MJ once using 3.6 MJ per kWh. | `cp_energy`, concurrent facility records | Validated energy numerator and disclosed unassigned electricity | `ghgp-product-standard-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_eligibility` | transaction and first acceptance | Require primary documents for both customer stock inputs, continuous customer ownership through handback, separate conversion fee and one new accepted stator at the declared gate. | Order and title terms, segregated intake, paid invoice line, signed first release, acceptance and handback |
| `dq_matched_records` | time, geography, technology and measurement | Match the site, revision, job identity, product class, delivered window and actual work intervals. Keep control totals, calibrated net and meter measurements, chronological custody evidence and treatment destinations. | Matched source register, calibration records, allocation numerator and denominator, uncertainty and closure log |
| `dq_missing` | quantity gaps and comparisons | Site records are required for the service numerator and denominator. Published examples supply no validated numerical ranges for this route. Identify each missing or estimated flow, justify any secondary background factor and record observed uncertainty and its effect. Treat zero as a documented absence. | Completeness register, collected values and source provenance, model sensitivity and unresolved gaps |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `val_gate_proof` | classification and reference | Reject applicability when the new, complete dedicated stator, customer principal inputs and continuous title, separate conversion charge, or first accepted factory gate handback cannot be documented. Check cohort scope against the declared use and exclusions. | `un-cpc-3-0-notes-2025`, `un-isic4-2710`, `un-cpc-3-0-46131`, `usitc-hts-8503-2026` |
| `val_count_burden` | normalization | Independently rebuild the positive unique service count from eligible handbacks and tie the numerator to the same closed cohort, including attributable rework and rejects. Confirm only `completed_stator_service` is the quantitative reference and physical transfer mass remains a separate exchange. | |
| `val_closure` | material and site electricity | Review opening/closing stock, weigh evidence, held items and dispositions. Reconcile site pools to measurements, and disclose and investigate unexplained stock or energy differences before treating the result as complete. Verify observed exchanges, justified absences and destinations separately. | `ghgp-product-standard-2011` |
| val_epoxy_component_fates | Electrical insulation input, actual fates and any evidenced emissions | Verify actual product and approved pair where used, physically separate issue, stock, cure state and first documented receiver. Check that kit, components and mixed material are counted once, and intact stator or mixed waste contents are not repeated as separate waste. Identify any material cure release only with compatible independently quantified actual substance, outlet, interval and control evidence. | elantas-epoxylite-e234-c234, ghgp-product-standard-2011 |
| `val_readiness` | native exchange binding and downstream use | Verify native flow identity, type and property/unit compatibility for any TIDAS link. Mark incomplete any deliverable with unresolved material identities, essential missing quantities or unresolved ownership/denominator evidence. Foreground checks alone cannot establish a completed motor inventory, product performance, compliance or a comparative claim. | |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific gate-to-gate contract conversion service for a declared new industrial induction motor stator |
| downstream_use | Add scoped conversion to a customer materials and downstream motor part model while retaining trackable physical custody exchanges |
| allowed_use | Retrospective reporting for one evidenced comparable stator class and matching service gate, per first accepted item handed back |
| excluded_use | Whole motor, operational energy, procurement of a stator as provider-owned goods, repair, design, safety or performance claims, a market average, or comparison of unmatched cohorts |
| required_metadata | Declared site and geography, handback dates and cohort, title and fee evidence, traceable identities and specification revision, material and energy balances, methods and residual destinations |
| required_quality_disclosure | Coverage, measurement and allocation uncertainty, rework/reject and hold treatment, tolerance basis, absent or missing flows, background data sources and outstanding native identities |
| update_trigger | Change of ownership model, accepted gate, stator class, responsible site, electricity basis, boundary or documented major residual treatment |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `un-cpc-3-0-notes-2025` | `official_guidance` | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 482, https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Exact service leaf and division 88 outsourcing, fee and ownership conditions |
| `un-isic4-2710` | `official_guidance` | United Nations Statistics Division, ISIC Rev. 4 class 2710, https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2710 | Activity context for electric motor manufacturing. The PCR is limited to new dedicated stators. |
| `un-cpc-3-0-46131` | `official_guidance` | United Nations Statistics Division, CPC Version 3.0 code 46131, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/46131 | Goods context for a dedicated electric-motor part |
| `usitc-hts-8503-2026` | `official_guidance` | US International Trade Commission, Harmonized Tariff Schedule 2026 revision 2, chapter 85 heading 8503, https://learning.usitc.gov/hts-docs/documents/Chapter%2085.pdf | Official identification of stators as parts of electric motors. Goods context only, with no service eligibility or tariff inference. |
| `cpi-contract-manufacturing` | `extension_guidance` | CPI Manufacturing, Contract Manufacturing Services, https://consultingpoint-tx.com/services/contract-manufacturing/ | Primary evidence of industrial motor contract manufacturing, stator work and the option to use customer-supplied materials |
| `windtech-custom-stators` | `extension_guidance` | Windtech Inc., Services, Custom Stators and Custom Lamination Cores, https://www.windtech.com/index.php/services-2/ | Independent primary evidence of manufacture and testing of complete custom stators at an operating facility and the option for customer-supplied laminations |
| `eriks-actual-rewind-case` | `extension_guidance` | ERIKS, A record rewind for ERIKS Chesterfield, https://eriks.co.uk/en/know-how-hub/blogs/engineering-repair-replace/record-rewind-for-ERIKS-Chesterfield/ | Documented excluded repair of a stator after prior equipment service |
| `elantas-industrial-motor-epoxy` | `literature` | [ELANTAS PDG, Industrial Motors, Epoxylite resins, pp. 2–3](https://www.elantas.com/fileadmin/elantas/companies/elantas_pgd/products/sales_brochures/elantas_pdg_industrial_motors_brochure__8-12___2_.pdf#page=2) | Manufacturer confirms stator impregnation and different electrical insulation products. Actual new-stator compatibility comes from the declared specification. |
| `elantas-epoxylite-e234-c234` | `literature` | [ELANTAS PDG, Epoxylite E 234 Technical Data Sheet, R02, p. 2, material as supplied](https://res.cloudinary.com/eisinc/image/upload/product/elantas-pdg-inc/E234APAIL_Brochure.pdf#page=2) | Manufacturer-authored sheet identifies E 234 resin and C 234 hardener as separate supplied components for motor-winding impregnation. Use current matching supplier documentation and shop measurements for the job. |
| `ghgp-product-standard-2011` | `standard` | WRI and WBCSD, GHG Protocol Product Life Cycle Accounting and Reporting Standard, chapters 6–10, https://ghgprotocol.org/product-standard | Boundary evidence, primary inventory records, consistency and allocation hierarchy as methodological context |
