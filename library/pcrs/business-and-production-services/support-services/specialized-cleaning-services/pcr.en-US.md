---
pcr_id: pcr.business-and-production-services.support-services.specialized-cleaning-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Specialized cleaning services

## 1. Scope and Applicability

Use this PCR for outsourced routine interior turnaround cleaning of an in-service passenger train between journeys. The scope is one specified complete train formation and its contracted interior zones. It starts with an incoming train released to the cleaning provider with a documented baseline condition and ends when the operator or its designated representative accepts the completed cleaning against the agreed interior standard. A gain in passenger satisfaction or a train being in service again does not establish acceptance of an individual cleaning job.

Churchill Group reported that its Eurostar contract began in 2021 and that its teams were providing cleaning between journeys. Its April 2022 account distinguishes this work from cleaning during journeys, overnight and periodic heavy cleans, exterior work, and cleaning buildings. Eurostar's 2025–2026 service-quality report describes recurring train cleaning, independent audits and supplier audits on agreed criteria, and a revised scope during major disruption. These public records establish actual service and oversight. A job-level release, cleaning specification, train configuration and physical inventory must come from the study cohort. Eurostar's published audit criterion and monthly target are operator-specific evidence. Use the contract's own acceptance rule and evidence of application to the declared cohort.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.specialized-cleaning-services |
| classification_refs | CPC 3.0 85340, Specialized cleaning services. Routine passenger-train interior turnaround cleaning is a narrower part of transportation-equipment cleaning in this subclass. |
| covered_products | Contracted routine interior cleaning between passenger train journeys for the declared complete formation and required interior zones. |
| excluded_products | Cleaning during journeys, overnight or periodic deep cleaning, exterior rolling-stock cleaning, tank emptying or servicing, standalone vehicle disinfection (85310), standalone upholstery or carpet cleaning (97130), station or depot building cleaning (85330 for general janitorial work), downstream waste treatment as a separate service, passenger carriage and train maintenance. |
| representative_product | One completed and accepted routine interior cleaning turnaround for one declared passenger train formation. |
| production_route | Attributable preparation and logistics, interior cleaning and litter removal, inspection and correction where needed, accepted handover and transfer of collected material at the declared interface. |
| market_state | Accepted cleaning service delivered to the passenger train operator. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Routine interior turnaround cleaning of one declared complete passenger train formation, covering all contractually specified interior zones. |
| How much | One cleaning job accepted for the entire declared scope of one formation in one turnaround. |
| How well | Conforms to the applicable quality specification, shown by inspection and customer acceptance, or by a documented customer-authorized job closeout under an acceptance system with declared audit coverage. Record criteria, sampling, deficiencies and corrective disposition. An audit covering a sample supports only that sampling scope. |
| How long or cycle | One between-journey turnaround episode from release to cleaning through documented acceptance. Link related rework and reinspections to the original job. |
| reference_flow_link | accepted_turnaround |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted passenger-train interior turnaround cleaning service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Cleaning provider and recipient operator; service geography and reporting period; formation type and coach count; required interior zones and tasks; incoming condition class; ordinary or modified service specification; quality criteria and acceptance mechanism; audit scope and sampling coverage; treatment of failed or corrected jobs; responsibility and handover points for supplies and collected material; material shared-work drivers |

Declare all required qualifiers in the foreground package. Record the included passenger areas, vestibules and on-board toilet surfaces where specified. A partially cleaned formation is incomplete for the declared unit. Public reporting can use anonymized job keys and aggregate dates and location descriptions appropriate to the declared representativeness.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| turnaround_count | accepted_turnaround | Number of items | Item(s) | Give one count to each unique eligible order and formation turnaround once the required interior scope is complete and accepted. Keep corrections under the original order. Give zero to unresolved, cancelled or finally rejected jobs and to partial results. |
| cohort_basis | all inventory rows | Declared exchange property | Declared row unit | Use the same closed cohort for assigned exchanges and accepted jobs. Track open jobs and their quantities separately until final disposition. Split resource and acceptance records when formation scope, starting condition or specifications differ materially. |
| physical_units | water, electricity and material flows | Volume, energy and mass | L, kWh and kg | Preserve raw measurements and documented conversions. Convert metered m³ to L by multiplying by 1000. Convert kWh to MJ only as required by a linked dataset, using 3.6 MJ per kWh. Convert packaged amounts with a measured net content and checked opening, closing and returned stock. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Existing operational passenger train released to the provider with a documented incoming condition and contract cleaning scope. Attributable consumables, equipment, supply preparation and logistics can precede release. |
| starting_condition_role | The train and its pre-clean condition define the service context. Model the additional resources and residual transfers caused by delivering the cleaning service. |
| product_classification_scope | Contracted routine between-journey interior cleaning of a declared passenger train formation within CPC 3.0 85340. |
| recursive_input_rule | Include the resources attributable to the covered scope whether supplied by the provider or its customer. Split a subcontracted turnaround into auditable physical activity, or link one bounded equivalent provider dataset for that portion and omit its duplicated component records. |
| upstream_dataset_requirement | Match the actual input, provider technology, geography, time, amount and boundary. Check coverage before using a background supply or a site-wide cleaning dataset. |
| disclosure | Declare acceptance and material handover boundaries, shared sites and equipment, included upstream burdens, cut-offs and why each omitted or unresolved activity matters. Identify downstream treatment links separately if the study extends beyond handover. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_jobs | turnaround_clean, mobilize | Isolate routine interior turnaround jobs from other tasks in a bundle. Separate jobs under a materially reduced disruption specification, as well as overnight, periodic, en-route, exterior, tank and building work. Existing train production, ordinary passenger service operation and drive energy remain outside the cleaning foreground. | unsd-cpc3-notes, churchill-eurostar-award-2022, eurostar-service-quality-2025-2026 |
| b_support | turnaround_clean, mobilize | Include attributable stock preparation, supplies, actual use of cleaning equipment and utilities, mobilization caused by the service, inspection, corrections, and material transfers through handover. Use a declared capital policy for dedicated and common equipment and include any attributable burden material to the study. Use a verified link for outsourced cloth laundering or subdivide on-site laundering and record its actual inputs and discharges. | ghgp-product-standard-2011 |
| b_outlets | turnaround_clean | Distinguish cleaning-generated wastewater and consumed supplies from pre-existing passenger litter handled during cleaning. Inventory actual collection and handover of each stream by destination. Keep separately contracted carriage or treatment after that interface in a distinct linked activity with declared ownership and boundary. Model elementary releases only with verified substance, amount and receiving compartment. Retain an unknown route as a gap. | churchill-eurostar-award-2022, ghgp-product-standard-2011 |
| b_interfaces | all processes | Check utility, fleet, laundry and material-transfer interfaces for duplicate modelling by the cleaning contractor, property or rail operator, and any linked background dataset. Track electricity or fuel used solely for cleaning equipment or cleaning-only movements if observed, separately from other train or site operations. | ghgp-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| mobilize | Provide attributable service mobility | conditional | Dedicated or shared service-related movement proven by records | foreground | Assigned vehicle-km |
| turnaround_clean | Complete and hand over interior cleaning | required | Declared eligible interior turnaround campaign with verified acceptance criteria | foreground | accepted_turnaround, 1 Item(s) |

The exchange cards cover concrete possible records. The foreground producer adds a separate exchange for each materially different actual formulation, material, energy source, wastewater route, recovered waste stream or elementary emission. For each conditional exchange, use observed applicability, quantities and identities. Missing evidence remains unresolved. A documented absent activity contributes zero. The public commercial case supplies no exchange amounts or default ranges.

### Process: Provide attributable service mobility (`mobilize`)

#### Inputs

##### Product flows

###### Cleaning service van operation (`service_van`)

Use only for verified service van movements caused by this service. Use the vehicle energy mix and class shown by fleet records. Reconcile the link boundary so that operation and separately reported fuel or power are counted once.

- Selected flow: Cleaning service van operation
- Flow property / unit: Distance / vehicle-km
- Amount rule: Attributable van distance per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_mobility`
- Sources: `ghgp-product-standard-2011`

### Process: Complete and hand over interior cleaning (`turnaround_clean`)

#### Inputs

##### Product flows

###### Mains water (`mains_water`)

Measure gross mains water acquired for cleaning if used, including operator-supplied volumes. Keep volumes and outgoing wastewater fates separate.

- Selected flow: Mains water
- Flow property / unit: Volume / L
- Amount rule: Attributable mains water supply per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water`
- Sources: `ghgp-product-standard-2011`

###### Grid electricity (`grid_electricity`)

Measure grid supply attributable to preparation or cleaning equipment where used. Record supply and charging interfaces once and resolve unrelated use on shared meters.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable grid electricity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Sources: `ghgp-product-standard-2011`

###### Neutral hard-surface cleaning detergent (`neutral_detergent`)

Inventory one observed purchased formulation if this product is used. Retain supplier identity and net stock consumption for that formulation. Account for separately acquired water without counting prepared solution mass again as purchased detergent.

- Selected flow: Neutral hard-surface cleaning detergent
- Flow property / unit: Mass / kg
- Amount rule: Attributable net mass of the verified formulation as purchased per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_consumables`
- Sources: `ghgp-product-standard-2011`

###### Reusable microfiber cleaning cloth (`microfiber_cloth`)

If cloths are used, attribute acquisition and replacement using documented cloth use and service life. A reuse or wash cycle does not acquire a new cloth.

- Selected flow: Reusable microfiber cleaning cloth
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable new cloth demand per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_consumables`
- Sources: `ghgp-product-standard-2011`

###### Polyethylene bin liner (`polyethylene_liner`)

Record the mass of new polyethylene liners actually used if evidenced. Track liner mass included in a measured outbound stream so that the same disposal is counted once.

- Selected flow: Polyethylene bin liner
- Flow property / unit: Mass / kg
- Amount rule: Attributable net liner mass per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_consumables`
- Sources: `ghgp-product-standard-2011`

###### Outsourced cleaning-cloth laundering service (`cloth_laundry`)

Use for verified external laundry assigned to eligible turnaround work. Define the supplied service basis as dry cloth mass and match the provider boundary before linking it.

- Selected flow: Outsourced cleaning-cloth laundering service
- Flow property / unit: Mass / kg
- Amount rule: Attributable dry mass of externally laundered cleaning cloth per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_laundry`
- Sources: `ghgp-product-standard-2011`

#### Outputs

##### Product flows

###### Accepted passenger-train interior turnaround cleaning service (`accepted_turnaround`)

Use the accepted job records for the declared train formation and specification. Link each accepted closeout to one job and retain separate disposition of nonconforming work.

- Selected flow: Accepted passenger-train interior turnaround cleaning service
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s).
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_acceptance`
- Sources: `eurostar-service-quality-2025-2026`

##### Waste flows

###### Spent interior cleaning water to sewer (`cleaning_wastewater`)

Use for spent interior cleaning water only where the receiving sewer connection is verified. Keep toilet tank contents, laundry effluent and other destinations separate. A water acquisition volume alone does not establish a discharge volume.

- Selected flow: Spent interior cleaning water to sewer
- Flow property / unit: Volume / L
- Amount rule: Attributable measured or reconciled discharge per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water`
- Sources: `ghgp-product-standard-2011`

###### Mixed residual passenger litter (`residual_litter`)

Use for a verified mixed residual litter stream removed from passenger areas and transferred to the declared receiver. Keep independently separated fractions and cleaning-generated discards in their own records.

- Selected flow: Mixed residual passenger litter
- Flow property / unit: Mass / kg
- Amount rule: Attributable handover mass of the mixed residual litter per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_litter`
- Sources: `churchill-eurostar-award-2022`, `ghgp-product-standard-2011`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | all processes | Assign observed physical exchanges to a job or its exclusive pool before allocating shared resources. Subdivide train interiors, buildings, special cleaning work and other contracts at actual meter, stock, crew or batch boundaries. Identify one reporting owner for each physical exchange and reconcile the assigned totals across recipients. | ghgp-product-standard-2011 |
| a_shared | all processes | For each inseparable pool, choose a measured physical driver that explains use for all services sharing the pool over the same period. Examples are equipment operating time at comparable load for shared power, dry cloth mass for laundry, and observed use cycles for reusable cloths. Attribute dedicated travel legs directly and share remaining legs by a documented physical cause of the movement. Reconcile both the quantities and assignment shares to the complete pool. Retain a material pool as unresolved if its physical basis cannot be established. | ghgp-product-standard-2011 |
| a_rework | turnaround_clean, mobilize | Attach repeat attempts, corrections, reinspections and mobility to their original order. In a closed cohort, retain eligible finally failed or cancelled job burdens with zero accepted output and report them separately. Carry together open jobs and their quantities until final disposition. | eurostar-service-quality-2025-2026, ghgp-product-standard-2011 |
| a_residuals | turnaround_clean | Treat transferred litter and cleaning residues as waste at the declared handover unless a different status is established by actual evidence. A separated stream or collected mass alone establishes neither a marketable co-product nor a recycling credit. Assign transport and treatment once under the study's declared waste policy. | churchill-eurostar-award-2022, ghgp-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Retain original physical totals before allocation and normalization. Close the cohort against final job disposition and the material support records that served it.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_acceptance | turnaround_clean | Accepted interior turnaround | Work orders, inspection and acceptance records | Anonymous job key, formation class and coach count, declared interior scope and condition, specification, completion, inspection or sampling coverage, responsible reviewer role, acceptance status, linked repeat and pending disposition | Join contractor completion to recipient-authorized acceptance or approved job closeout. Verify linkage to the contract standard and sample audits, and reconcile all final outcomes and linked rework. | Item(s) | Each eligible job through final disposition | Complete declared cohort with failed jobs and open balances reported | Declared operator, facilities and eligible formations | per reference flow | Authorized records, audit methodology, exception register and deduplicated cohort |
| cp_mobility | mobilize | Attributable service vehicle movement | Vehicle and work order logs | Pseudonymized leg identifier, vehicle class and propulsion, observed distance, related job or shared activity, causal driver, assigned share, returns and failed visits | Reconcile odometer data or equivalent movement records to dedicated jobs and each shared pool, including attributable return movement. | vehicle-km | Each attributable movement | Matched cohort with linked preparation and return data | Relevant service fleet and facilities | per reference flow | Vehicle log and reconciled allocation dataset |
| cp_water | turnaround_clean | Mains water and off-take by actual route | Meter, water use and handover records | Source, unit, openings and closings, issued volume, retained or transferred volume, measured effluent, receiving route and uncertainty | Check meter or verified volume observations and reconcile water use, losses, remaining stock and actual destination. Record wastewater evidence separately from incoming water. | L | Each traceable job or batch | Cohort and stock adjustments | Declared work areas, water supply and outlets | per reference flow | Meter readings, balance and receiver or drainage confirmation |
| cp_electricity | turnaround_clean | Cleaning equipment grid electricity | Meter and service equipment records | Supply, meter interface, kWh, equipment identity, measured load and use time if shared, other activities served and quantity already captured elsewhere | Use measured supply or equipment readings. Reconcile shared circuits using recorded attributable operating loads and durations. | kWh | Each use or reconciled meter interval | Same jobs and metering period with stock carry where applicable | Actual energy and charging interfaces | per reference flow | Meter evidence and checked shared-pool calculation |
| cp_consumables | turnaround_clean | Consumables and equipment replacements | Stores, job, purchase and maintenance records | Exact product or part, units, net contents, opening and closing stock, issues and returns, replenishments, use cycles and attributable conditions | Reconcile stock and issues by product. For reusable items link actual work exposure and replacement experience, with uncertainty for any lifetime estimate. | kg; Item(s) | Per issue or matched stock interval | Cohort, stock adjustments and recorded periods served | Contractor and operator supply points | per reference flow | Product identity, traceable stock and use records |
| cp_laundry | turnaround_clean | Externally laundered cloth | Laundry batch weights and service records | Batch, cloth category, assigned jobs, dry mass, recipient, supply and included transport boundary | Use measured dry mass or convert from verified batch data with documented moisture and uncertainty. Reconcile mixed batches to all jobs served. | kg | Each attributable batch | Matched job cohort and actual batch coverage | Declared laundry link and job assignment | per reference flow | Batch receipt, dry basis and verified service boundary |
| cp_litter | turnaround_clean | Collected litter and material handover | Weighing and transfer records | Stream, jobs or collection batch, net mass, liner tare basis, custodians, actual receiving route, separately sorted or discarded material | Reconcile each batch to job or pool records. Confirm the receiver and treatment evidence separately where the study includes treatment. | kg | Each collection and handover | Same cohort with any waste stock movements | Actual collection points and signed receiving interface | per reference flow | Weigh record, transfer or receipt and reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_accepted_count | accepted_turnaround | Set N to the sum of unique accepted jobs in a closed, comparable cohort. Count reworked jobs once when ultimately accepted. Add zero for finally rejected and cancelled jobs, and report open cases outside the closed totals. Require positive N. | cp_acceptance | N in Item(s) | eurostar-service-quality-2025-2026 |
| calc_pool | all inventory rows | Add the directly assigned exchange and that exchange's shares from eligible common pools. For each pool, multiply its measured quantity by eligible cohort driver divided by the complete pool driver. Require positive driver totals and shares across recipients that sum to one. Reconcile any stock carry to the original totals. | Observed exchange totals, direct assignments, shared physical drivers, stock records | Assigned quantity in the exchange's own unit | ghgp-product-standard-2011 |
| calc_per_turnaround | all inventory rows | Divide each assigned physical quantity for the closed eligible cohort, including its rework and unsuccessful-attempt burdens, by N. Preserve the numerator unit and normalization evidence. Keep accepted output fixed at one for the reference dataset. | N, reconciled assigned exchange quantity | Exchange per reference flow | ghgp-product-standard-2011 |
| calc_water_balance | mains_water, cleaning_wastewater | Reconcile gross acquired water and opening water stock against closing stock, verified discharges, moisture removed with solids and other documented fates. Record the measurement residual and uncertainty. Report a net consumption estimate only where actual returns and losses are supported. | cp_water, separately evidenced fate measurements | Water balance in L and identified routes | ghgp-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_acceptance | accepted_turnaround | Retain a traceable case-level link between described eligible work, completion and final acceptance. Identify the sampling design and coverage of audit, defects and any authorized modified scope. Retain counts and attributable burdens for finally failed or aborted jobs. | Contract scope, anonymized job register, authorized acceptance and audit records |
| q_exchanges | all processes | Verify provider-specific quantities and routing, stocked materials, driver scope, allocation and background congruence. Test sensitivity to material shared burdens, estimates and sampling or stock boundaries. Keep absent, collected and unresolved evidence distinguishable. | Calibrations, bills and receipts, driver records, balance and sensitivity records |
| q_comparability | all processes | Check equivalent formation and interior scope, incoming condition, applied specification, quality coverage, reporting period and waste interface. Keep any materially different work as separate datasets or disclose its separable results. | Scope matrix, matched cohort and coverage statement |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_count | accepted_turnaround | Verify a positive closed eligible accepted count, one acceptance per job, full contracted interior scope within the declared formation, and documented treatment of pending and rejected work and correction without double counting. A site audit percentage, passenger satisfaction figure, invoice count or train departure count cannot replace job-level acceptance. | eurostar-service-quality-2025-2026 |
| v_scope | all processes | Verify separation of dissimilar job classes, other services and ordinary passenger train operation. Reconcile contractor and operator evidence and any overlapping utilities, mobility, equipment or subcontracted service. | unsd-cpc3-notes, churchill-eurostar-award-2022, ghgp-product-standard-2011 |
| v_outlets | turnaround_clean | Verify separate waste streams and handover interfaces. Require substantiated route and flow identity for linked treatment or elementary releases. Record unknown fate or material amounts as gaps and avoid unsupported recycling assumptions. | churchill-eurostar-award-2022, ghgp-product-standard-2011 |
| v_balance | all processes | Verify that each physical exchange and pool is conserved and assigned once, uses the same cohort as the accepted count, and links to compatible measurement and receiving units. Keep quantitative use provisional when material identity, amounts, allocation or acceptance remains unresolved. | ghgp-product-standard-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Represents one accepted interior turnaround cleaning job in a process model for a passenger train of the declared formation, scope and quality. |
| allowed_use | Quantify equivalent outsourced routine interior turnaround services with matched formation, starting condition, specification, acceptance, site and boundary, after reviewed foreground study evidence is available. |
| excluded_use | Proxy for all of CPC 85340, all rail fleet cleaning, passenger transport, disinfection, deep cleaning, exterior work, cleaning of station premises, servicing of toilet tanks, or waste treatment. |
| required_metadata | Declared formation and included zones, initial condition, contract specification, cohort and acceptance, audit scope, handling of failures, materials and verified fates, allocation and source coverage. |
| required_quality_disclosure | Actual quantities, mapping of supplier and operator inventories, uncertainty and missing exchanges, acceptance coverage, failed and pending jobs, shared activity sensitivity and the treatment interface. |
| update_trigger | Material change in train formation, contract standard, quality verification, product or equipment route, supplier, labour and resource sharing, or waste routes. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes | official_guidance | United Nations Statistics Division, CPC Ver. 3.0 Explanatory Notes, 30 June 2025, pp. 448–449, subclasses 85310, 85330 and 85340. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Establishes the transportation-equipment cleaning inclusion in 85340 and adjacent category distinctions. |
| churchill-eurostar-award-2022 | literature | Churchill Group, Churchill Group wins train presentation and cleaning contract with Eurostar, 19 April 2022, opening paragraphs 1–4 and sustainability paragraph on material recovery. https://www.churchillservices.com/news/press-releases/churchill-group-wins-train-presentation-and-cleaning-contract-with-eurostar/ | Confirms the supplier and operator, contract implementation and delivery, the distinction from other contracted cleaning activities, and the stated recovery objective. It provides no job-level acceptance, flow quantities or verified waste fate. |
| eurostar-service-quality-2025-2026 | literature | Eurostar Service Quality Performance Report 2025–2026, p. 7, §3 Cleanliness, Train cleaning and Performance, and pp. 7–8, Stations. https://cdn.sanity.io/files/1wyn2xo2/cms-production/11d979caef9ab721ba58c337dd85de84aeb55742.pdf | Confirms post-service cleaning, independent and supplier audits, and modification of the specification during major disruption. Operator criteria and performance are limited to the reported context. No individual release or resource inventory is supplied. |
| ghgp-product-standard-2011 | standard | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chs. 7–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General method support for attributable process boundaries, foreground data and physical allocation following subdivision. No service-specific coefficients. |
