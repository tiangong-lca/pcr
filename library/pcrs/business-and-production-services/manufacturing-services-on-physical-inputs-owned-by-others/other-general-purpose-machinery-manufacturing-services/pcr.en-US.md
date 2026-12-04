---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-general-purpose-machinery-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract manufacture of copper-tube aluminium-fin coils for industrial air conditioning

## 1. Scope and Applicability

Apply this rule to a completed and separately paid factory service that converts customer-owned new copper tube and aluminium fin stock into a new, complete air-to-refrigerant heat-exchange coil dedicated to non-domestic industrial air-conditioning machinery. Declare the coil's evaporator or condenser role and keep different roles or configurations in separate cohorts. Customer title to both principal materials, work in progress and completed coil must continue through the same order's first documented acceptance and factory handback before installation. Use a signed acceptance and custody record or equivalent authoritative matched records of first factory acceptance and handback, including where the customer delegates gate acceptance. A dispatch note or a fee alone leaves eligibility unresolved. [unsd-cpc30-2025], [unsd-isic4-2819], [unsd-cpc30-43941].

The Aomeisen disclosure and reporting accountant describe actual outsourced heat-exchanger work by Xi'ai Refrigeration for Guangdong Aosen. In January to September 2021 and again from March 2023, Guangdong Aosen supplied principal physical materials and Xi'ai charged for conversion. In the intervening arrangement, Xi'ai acquired the main copper and aluminium stock, bore inventory risk and sold finished goods. Its processing element in the price does not make that arrangement eligible. The accountant distinguishes customer-material custody from provider stock and describes a separate deposit against damage to entrusted materials. The disclosures establish the commercial route and exchanger family. Use the actual order, lot and acceptance records to confirm that the specific coil was the declared dedicated part, that title continued through return and that the fee was separately paid. The Aosen group catalogue separately describes copper-tube aluminium-fin coils. The issuer's second round reply identifies special air-conditioning markets, including data rooms and central air conditioning. This material and market evidence supports the selected scope without identifying the route or destination of a particular coil. The public files supply no site-level environmental quantities. [aomeisen-issuer-bse-2025], [aomeisen-second-bse-2025], [aomeisen-accountant-bse-2025], [aosen-fin-coil-catalogue].

Division 88 covers manufacturing on another party's physical inputs, where the provider does not own the output and the service value is its fee. ISIC Rev. 4 class 2819 covers heat-exchanger manufacture and general-purpose machinery parts. This PCR takes a narrower route within CPC 3.0 subclass 88769. The completed physical part fits the goods context of CPC 43941 only when its dedication to an air-conditioning machine is documented. Standalone exchangers, complete air-conditioning equipment, other 88769 machinery, boilers, automotive radiators, manufacture of the incoming tube or foil, ordinary sales, retubing, after-use repair, design, installation, commissioning and equipment operation fall outside this route. Use actual records of completed work for environmental accounting. Engineering design, pressure requirements, operating settings and refrigerant charge are outside scope. [unsd-cpc30-2025], [unsd-isic4-2819], [unsd-cpc30-43941].

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-general-purpose-machinery-manufacturing-services` |
| classification_refs | See the manifest and canonical CPC 3.0 mapping for the classification relation and decision. |
| covered_products | Paid factory conversion of customer-owned copper tube and aluminium fin stock to an accepted new complete coil dedicated to industrial air conditioning. |
| excluded_products | Provider-owned goods, standalone exchangers, whole machines, other 88769 technologies, boilers, vehicle radiators, feedstock manufacture, repair, installation and use. |
| representative_product | New customer-owned copper-tube aluminium-fin air-to-refrigerant coil, accepted and handed back at the factory as a dedicated industrial air-conditioning part. |
| production_route | Matched receipt and custody of the two principal materials, shop conversion, factory verification and first accepted factory handback under the same paid conversion order. |
| market_state | Completed conversion service for a new uninstalled coil of the declared configuration. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed fee-paid conversion of customer-owned copper tube and aluminium fin stock into a new dedicated industrial air-conditioning heat-exchange coil. |
| How much | Service for one distinct complete coil of the declared configuration first accepted and handed back at the factory. |
| How well | The order-linked factory acceptance record identifies a conforming new complete coil, its destination equipment class and its custody return. |
| How long or cycle | One closed set of comparable order lots from identified receipt through first factory acceptance and handback, with their attributable resource and fate accounts reconciled. |
| reference_flow_link | `coil_conversion_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract conversion service for an accepted industrial air-conditioning heat-exchange coil |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | factory location and period; matching customer order and material lots; coil configuration and revision; evaporator or condenser role and documented dedication to industrial air conditioning; continuous customer title to both materials and work in progress and finished coil; separate paid conversion evidence; new uninstalled complete state; acceptance and factory handback identifiers and dates; closed cohort accepted count; measurement and allocation and fate coverage |

The denominator counts conversion services. The separate physical handback record tracks the same coil and associated mass without adding a second reference or co-product. Native property and unit-group evidence supports the count. Native binding requires a separately verified compatible service flow.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_reference` | Reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each unique complete coil once at matched first factory acceptance and handback. For a lot, use the evidenced accepted quantity and deduplicate split, corrected and repeated records. |
| `net_custody_mass` | Copper and aluminium custody | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Keep individual material masses on a consistent net basis using traceable weighing, tare and material content evidence. Record coil gross and net readings separately if packaging is present. Mass supports closure and does not replace the item denominator. |
| `electricity_units` | Electricity | Energy | kWh or MJ | Retain the meter unit and conversion lineage. For a report in MJ multiply attributable kWh by 3.6 exactly once. |
| `closed_positive_count` | Reference normalization | Number of items | item | Divide only by a finite positive N of accepted and handed-back coils from the same closed site, route, role, configuration and accounting period. Uncertain membership or zero N leaves per-item quantities unresolved. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Receipt at the processing factory of traceable new copper tube and aluminium fin stock under the same separately paid conversion order with customer title. |
| starting_condition_role | Principal physical inputs enter processor custody and open the foreground service account. Their upstream supply remains visible as a separate background interface. |
| product_classification_scope | Initial fee-based conversion to a new dedicated industrial air-conditioning coil, ending at its first accepted factory handback. |
| recursive_input_rule | Keep same-order in-shop transfers and rework inside one foreground. Distinct outsourced steps require their own non-overlapping boundary and evidence or an unresolved interface. |
| upstream_dataset_requirement | Retain quantities of owner material inputs and inbound freight separately for a linked study. Carry compatible upstream material, provider supplies, utilities and treatment exactly once in the appropriate linked system. |
| disclosure | State order and title evidence, receipt and handback times, configuration, physical custody, losses and destination evidence, included site supplies and shared activities, and any background interfaces still unresolved. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `eligible_order` | Declared conversion order | Tie both principal material lots, physical coil identity, dedicated part role, continuous title, accepted factory handback and separately paid fee to the same order. Hold a disputed or incomplete chain. | `unsd-cpc30-2025`, `unsd-cpc30-43941`, `aomeisen-issuer-bse-2025`, `aomeisen-accountant-bse-2025` |
| `receipt_to_handback` | Processing factory | Include documented receipt and internal handling, attributable preparation and shop conversion, inspection, standby, same-order rework and in-boundary losses until first accepted factory handback. Record outward waste and customer returns at their actual custody gates and link subsequent treatment separately. Exclude downstream transport, mounting and operation from the foreground. | `aomeisen-accountant-bse-2025`, `eu-pef-2021` |
| `linked_materials` | Joined coil study | Keep owner material crossing quantities visible and reconcile their inventory separately. Count actual upstream supply and any pre-gate freight once in linked accounts and prevent duplication at physical handback. | `unsd-cpc30-2025`, `eu-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `coil_order` | Factory conversion of an industrial air-conditioning coil | `required` | Match the completed paid order, principal material custody, dedicated part, first acceptance and factory handback. | Fee-paid environmental foreground and companion physical ledger. | 1 item of completed service per accepted and handed-back coil |

### Process: Factory conversion of an industrial air-conditioning coil (`coil_order`)

#### Inputs

##### Product flows

###### Copper tube received into custody (`copper_tube_in`)

Record lot-linked net copper tube crossing into shop custody from the customer.

- Selected flow: Customer-owned new copper tube
- Flow property / unit: Mass / kg
- Amount rule: Net incoming mass from the closed cohort divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `aomeisen-accountant-bse-2025`

###### Aluminium fin stock received into custody (`aluminium_fin_stock_in`)

Record the incoming foil lot issued for the fins of coils in the cohort.

- Selected flow: Customer-owned aluminium fin foil
- Flow property / unit: Mass / kg
- Amount rule: Net incoming foil mass from the closed cohort divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `aomeisen-accountant-bse-2025`

###### Electricity supplied at the shop gate (`grid_electricity`)

Record grid electricity attributable to qualifying shop activity and its auxiliaries. Match the actual grid and voltage from site evidence. Disclose and trace onsite generation separately when present.

- Selected flow: Grid electricity supplied to the conversion factory
- Flow property / unit: Energy / kWh
- Amount rule: Reconciled directly metered and physically attributed quantity divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `eu-pef-2021`

###### Municipal water supplied at the shop gate (`tap_water`)

Include evidenced municipal piped tap water attributable to the jobs. Keep internal recirculation outside the exchanged quantity and record other supply sources separately if present.

- Selected flow: Tap water `d1e0e36c-07f0-4a75-bdcb-efb5d9e2ac36`
- Flow property / unit: Mass / kg
- Amount rule: Reconciled net mass of water supplied divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water`
- Sources: `eu-pef-2021`

###### Separately issued coil-forming lubricant (`coil_forming_lubricant`)

Include only an identified as-supplied lubricant actually issued for in-gate fin forming, tube forming or expansion. Keep any supplier-applied material integral to incoming stock with that stock.

- Selected flow: Separately issued coil-forming lubricant
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified net mass attributable to the matched cohort by positive N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `aomeisen-issuer-prospectus-2025`

###### Separately issued coil-cleaning material (`coil_cleaning_agent`)

Use only for an identified cleaner consumed in the declared shop and order. Distinguish actual cleaning supply, water makeup and reused solution.

- Selected flow: Separately issued coil-cleaning material
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified net mass attributable to the matched cohort by positive N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `aomeisen-issuer-prospectus-2025`, `epa-metal-products-2003`

###### Separately issued coil-joining filler (`coil_joining_filler`)

Where the qualified order requires a separately issued joining filler, retain the verified material, lot and actual supplied form. Keep the part retained at the joint distinct from the separate material input in the custody balance.

- Selected flow: Separately issued coil-joining filler
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified net mass attributable to the matched cohort by positive N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `aomeisen-issuer-prospectus-2025`

###### Separately issued coil-joining flux (`coil_joining_flux`)

Include only separately used and identified flux for an evidenced operation. Flux already present in a received combined joining product remains in that product quantity.

- Selected flow: Separately issued coil-joining flux
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified net mass attributable to the matched cohort by positive N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `aomeisen-issuer-prospectus-2025`

#### Outputs

##### Product flows

###### Completed paid conversion service (`coil_conversion_service`)

Count each qualifying completed service at the first accepted and matched factory handback.

- Selected flow: Contract conversion service for an accepted industrial air-conditioning heat-exchange coil
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `unsd-cpc30-2025`

###### Accepted coil handed back as customer property (`coil_custody_out`)

Record the new, dedicated complete coil as a physical custody output, independent of the fee-based service reference.

- Selected flow: Customer-owned finished industrial air-conditioning heat-exchange coil
- Flow property / unit: Mass / kg
- Amount rule: Net accepted coil mass excluding packaging divided by N. Retain component-level copper and aluminium for closure.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `aomeisen-issuer-bse-2025`

###### Usable copper tube returned (`copper_tube_return`)

Record identifiable unused material returned as usable stock under the order. Keep material actually sent for waste treatment distinct.

- Selected flow: Unused customer-owned copper tube
- Flow property / unit: Mass / kg
- Amount rule: Net mass of evidenced usable copper tube returned divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `aomeisen-accountant-bse-2025`

###### Usable aluminium foil returned (`aluminium_foil_return`)

Record identifiable unused foil returned as usable stock, with its custody return and actual site ledger.

- Selected flow: Unused customer-owned aluminium fin foil
- Flow property / unit: Mass / kg
- Amount rule: Net mass of evidenced usable aluminium fin foil returned divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `aomeisen-accountant-bse-2025`

##### Waste flows

###### Segregated copper offcuts sent for treatment (`copper_offcut`)

Use for discarded segregated copper offcuts only. Retain evidence of contamination, receiver and treatment destination. Use the selected identity only for compatible copper scrap sorted for secondary smelting. For other fates verify a separate native identity.

- Selected flow: Copper Scrap `4fbbb5f1-560a-4052-ba0c-652c5dfc282e`
- Flow property / unit: Mass / kg
- Amount rule: Net mass of this distinct stream delivered for treatment divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: `eu-pef-2021`

###### Segregated aluminium offcuts sent for treatment (`aluminium_offcut`)

Use for discarded segregated foil offcuts only. Retain material state, custody and actual receiver evidence. Use the selected identity for compatible segregated fabrication scrap with verified recovery handoff. For other fates verify a separate native identity.

- Selected flow: Aluminium Scrap `96c5f842-ea53-419b-b1cd-c02c479efb45`
- Flow property / unit: Mass / kg
- Amount rule: Net mass of this distinct stream delivered for treatment divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: `eu-pef-2021`

###### Finally rejected coil sent for treatment (`rejected_coil`)

Use for an intact finally rejected coil delivered as waste. Keep it outside the accepted count. Separately discarded metal fractions use their individually evidenced streams and are not counted again here.

- Selected flow: Rejected copper-tube aluminium-fin coil waste
- Flow property / unit: Mass / kg
- Amount rule: Net mass of intact rejected coils delivered for the documented waste route divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `eu-pef-2021`

###### Spent coil-forming oil sent for treatment (`coil_spent_forming_oil`)

Record only an independently transferred and identified spent oil stream. Recoverable or recirculated oil stays in the inventory ledger. Oil in another manifested waste remains in that waste quantity.

- Selected flow: Spent coil-forming oil sent for treatment
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified net mass attributable to the matched cohort by positive N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `aomeisen-issuer-prospectus-2025`, `epa-metal-products-2003`

###### Coil cleaning effluent transferred for treatment (`coil_washwater_to_treatment`)

Use only for an actual outlet to an identified treatment receiver. Record transferred effluent separately from internal reuse and environmental discharge.

- Selected flow: Coil cleaning effluent transferred for treatment
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified net mass attributable to the matched cohort by positive N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `aomeisen-issuer-prospectus-2025`, `epa-metal-products-2003`

###### Separately transferred coil-stage capture residue (`coil_captured_stage_residue`)

Use for an identified separately removed and transferred residue from actual coil forming, cleaning or joining controls. Verify its as-transferred state and handling. Keep loaded media or blended waste in the actual single transfer it belongs to.

- Selected flow: Separately transferred coil-stage capture residue
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified net mass attributable to the matched cohort by positive N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `aomeisen-issuer-prospectus-2025`, `epa-metal-products-2003`

Additional observed utilities, consumables, packaging, waste or releases require their own exchange identity, compartment where applicable, measured quantity and attributed fate. Document absence, detection limitations and unresolved quantities separately. Report recorded effluent transferred to treatment separately from a direct release, and trace the corresponding electricity and water without counting internal loops or shared auxiliaries twice.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `direct_first` | Shared factory resources | Subdivide or directly meter first. For a genuinely shared measured pool, use complete contemporaneous job records and a physical driver verified to track that resource, such as measured attributable equipment time for a demonstrably comparable load. Include provider-stock jobs and other eligible users in the pool denominator. Reconcile setup, standby and common loads. Hold an unsupported share. | `eu-pef-2021` |
| `retain_failure` | Rework, rejects and unfinished stock | Carry attributable attempts, same-order rework and final rejects with the closed service cohort. Count the accepted output once, including after rework. Segregate unresolved pending work and its identifiable resources. Verify any opening or closing carryover before closing the cohort. | `eu-pef-2021` |
| `custody_no_credit` | Customer return, scrap and recoverable materials | Record first accepted coil and unused customer stock as custody returns. Classify discard and any independently marketed recovered material with evidence of title, receiving route and the applicable treatment or multi-output method. Avoid a substitution or recovery credit based on scrap price or presumed recyclability. Document an unresolved disposition or allocation and withhold an affected modeled result. | `unsd-cpc30-2025`, `aomeisen-accountant-bse-2025`, `eu-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Use these site ledgers to build the evidence for each closed cohort. Exchange binding requires verified native identity independently of ledger completeness. Continue collecting actual evidence where native binding remains unresolved.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_gate` | `coil_order` | Conversion service and handback | Order, fee, custody and acceptance ledger | order and material lot IDs, customer title terms, finished coil unique IDs or controlled lot counts, configuration and function, acceptance and custody timestamps, separate conversion payment or completed settlement and exception status | Join purchaser agreement, processor receipt, job trace, acceptance and first handback, separate payable conversion and actual payment or completed settlement for the same order. | item | Each intake, disposition and fee closeout | Receipt through first accepted handback and ledger close | One shop, role and configuration, including applicable failed or reworked attempts | per 1 item reference flow | Reconciled signed records and traceable links across all events |
| `cp_metal_ledger` | `coil_order` | Copper tube, aluminium fin foil, physical coil and usable returns | Custody, weighing and stock ledger | material, lot, ownership, incoming and outgoing gross and tare, net mass, packaging, separately evidenced metal shares and opening and closing attributable stock | Reconcile scale and store records by origin, lot and material. Accept measured composition or traceable weight evidence and record uncertainty. | kg by material and stream | Each issue, weigh, return or stock close | Matched site processing interval with documented carryover | Receipt point, shop stores and handback gate | per 1 item reference flow | Calibrated scale, tare, part content evidence and lot reconciliation |
| `cp_electricity` | `coil_order` | Purchased grid electricity | Meter and machine-activity ledger | meter ID and scope, voltage and grid region, interval and readings, all served jobs, direct load, setup and idle, allocation driver and auxiliary inclusion | Join records to the cohort and reconcile disjoint submeters and shared pools to purchased supply. Check any generation or imported utility already covered elsewhere. | kWh | Meter interval and job or pool close | During actual cohort work and validated shared intervals | Workshop supply meters, feeders and identified pools | per 1 item reference flow | Calibration and time coverage, meter reconciliation and validated driver |
| `cp_water` | `coil_order` | Supplied municipal tap water | Water meter or documented issue ledger | supply identity, net incoming reading, measured mass or documented density if volume is converted, makeup and recirculation, discharge or handoff route and coverage period | Reconcile supply records to jobs, preserve conversion basis and track supplied water and actual fate. Keep internal circulation separate. | kg | Each measurable issue or pool interval | Actual processing and reconciled water-account interval | Factory supply and accountable workshop boundary | per 1 item reference flow | Supply and meter documentation, unit conversion evidence and water reconciliation |
| `cp_treatment` | `coil_order` | Offcuts, article rejection and residual destinations | Disposition, weighing and receiver ledger | material and lot, mixture and contamination, mass and unit, ownership, hazardous classification if documented, receiver, route, inventory carryover and acceptance or transfer ID | Reconcile removal notes and receiver evidence with calibrated quantities. Split offcuts, intact rejects, usable returns and other specifically measured streams. | kg by stream | Each disposition and stock close | Actual lot interval and verified common collection period | Shop storage, transfer gate and matched receiver | per 1 item reference flow | Waste manifest, acceptance of transfer, measurement and actual treatment evidence |
| `cp_coil_stages` | `coil_order` | Actual forming, cleaning and joining | Job records, equipment and material ledger, outlet and manifests | order and coil role, actual operation and timing, equipment and energy source, forming lubricant, cleaner, filler and flux lot and form, stock issues and returns, retained material, recirculation and fate, actual outlet and controls, species concentration, matched discharge volume and detection limits | Match actual in-gate stages to job, equipment, consumables, controls and terminal fates. Subdivide dedicated or shared equipment only where coverage is demonstrated and match release or transfer to actual operation and interval. | kg, original units and emitted mass | Each relevant forming, cleaning, drying, joining and transfer or monitoring interval | Matched accepted order histories of the same configuration and role | Actual in-gate operations and their terminal outlets or handoffs | Reconciled distinct net use, releases and transfers, with unresolved amounts visible | Job, meter and material evidence, controls, monitoring coverage and receiver proof |
| `cp_coverage` | `coil_order` | Remaining utilities, each material and each emission | Foreground completeness and monitoring log | actual identity, activity, interval, measurement and unit, receiving compartment or offsite destination, reason for absence, detection threshold and uncertainty | Compare utility and purchase records, workshop activity and environmental monitoring. Record named individual exchanges separately and document missing evidence. | Measured unit for each atomic exchange | Each cohort and changed scope | Matched intervals and supported monitoring overlap | Shop and actual release boundaries | per 1 item reference flow | Record provenance, monitoring coverage and reconciled exclusions |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_accepted` | Reference service | N equals the number of distinct complete coils of the same declared configuration and role, linked to the qualified fee, acceptance and first factory handback. Use unique serials or reconcile mutually exclusive accepted lot quantities. | Order, title, material issue, conformance, custody return and paid settlement records | Positive count N in item for the closed cohort | `unsd-cpc30-2025`, `aomeisen-issuer-bse-2025` |
| `allocate_pool` | One distinct shared material or utility pool | Attribute the reconciled measured pool quantity multiplied by the job's eligible measured physical driver divided by the sum of that driver across every job served. Record the driver test, finite positive denominator, included standby and nonoverlap with direct readings. | Measured pool, driver evidence and totals for all served jobs | Attributable job share in the original exchange unit | `eu-pef-2021` |
| `reconcile_coil_stages` | Actual forming, cleaning and drying, and joining | Reconcile attributable as-supplied use from opening stock plus issues less unused returns and closing stock. Distinguish retained joining material, metal and liquid reuse, captured residue, separate spent oil and cleaning effluent treatment, other transfers and actual environmental release. Count each actual as-transferred waste once, including capture retained on a carrier. Attribute shared loads only with evidenced coverage and physical driver. Verify actual purchased heat, electric heating or site firing. For evidenced firing reconcile net fuel supply separately from actual burned quantity and nonburn fate. | cp_coil_stages; cp_electricity; cp_water; cp_treatment; allocate_pool | Raw attributable stage usage, actual fates and differences | `aomeisen-issuer-prospectus-2025`, `epa-metal-products-2003` |
| `quantify_coil_stage_release` | Evidenced actual air or water discharge | Use actual terminal species mass or multiply compatible concentration by net discharged volume for the same outlet, interval and conditions, with unit conversion. An estimate must match actual operation, material, phase or particle fraction, controls, factor activity and coverage. Use compatible fuel and equipment factors only for verified actual in-gate firing activity. Keep treatment transfers separate from direct air or water discharge. Include only verified named species as separate elementary flows and retain detection limits, coverage and unreconciled amounts. Supplied composition or an operation's presence cannot establish released mass. | cp_coil_stages; cp_coverage; cp_treatment; reconcile_coil_stages | Attributable emitted mass by species, compartment and outlet, with coverage gaps | `aomeisen-issuer-prospectus-2025`, `epa-metal-products-2003`, `eu-pef-2021` |
| `normalize_item` | All inventory rows | Divide each attributable exchange's direct and eligible allocated totals by positive N. Preserve original and reported numerator units and convert electricity from kWh to MJ only when that reporting unit is used. | Matched cohort exchange totals, conversion lineage, reconcile_coil_stages, quantify_coil_stage_release and N | Quantity per 1 item reference flow | `eu-pef-2021` |
| `close_each_metal` | Copper and aluminium custody reconciliation | For each metal separately, reconcile opening stock plus net receipts against closing stock, accepted coils' metal content, unused returns, final rejected metal, segregated offcuts and other evidenced exits. Convert constituents on a consistent mass basis. Report the residual and uncertainty without using it as a measured flow. | Net measured masses, separable content evidence, stock movement and actual fates | Separate copper and aluminium closure residuals in kg | `aomeisen-accountant-bse-2025`, `eu-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `title_and_acceptance` | Each included order and counted item | Demonstrate continuous customer title, separately paid conversion, dedicated new complete part, first factory acceptance and handback on the same matched order. | Signed agreement, matched customer material lots, fee and settlement proof, part identity and accepted return. |
| `period_and_scope` | Cohort, site and roles | Verify consistent configuration and role, same shop boundary, complete measurement periods, deduplicated accepted count and documented carryover. Explain any different monitoring vintage and hold an unsupported result. | Job timeline, measuring intervals, chosen physical driver and cohort closeout. |
| `material_and_destination` | Material, waste and emissions | Report separate metal closures, measured losses, accountable disposition, and uncertainty. Document directly observed absence, measured results and missing evidence individually. | Weigh records, content evidence, receiver confirmation, release records and uncertainty evidence. |
| `native_and_quantities` | Each modeled flow | Confirm flow type, identity, property, unit and applicable condition before native binding. The public business sources provide no transferable environmental ranges or standard coil mass. | Site measurement and source lineage, direct native dataset evidence and unresolved inventory record. |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_order_gate` | Service scope | Verify both input titles, continuing finished output title, distinct conversion-only payment, dedicated industrial part, same-order new complete state and first accepted factory handback. Exclude provider-stock sales, work on already used coils and field work. Treat missing transaction links as inconclusive. | `unsd-cpc30-2025`, `unsd-cpc30-43941`, `aomeisen-issuer-bse-2025`, `aomeisen-accountant-bse-2025` |
| `validate_denominator` | Reference and normalizations | Check for exactly one service reference in item, a finite positive and deduplicated N and compatible inventory periods. Verify the accepted coil as a custody transfer and check that failed or reworked activity is included only once without adding a service unit. | `eu-pef-2021` |
| `validate_closure` | Metal, utility and waste accounts | Check separate metal closures against stated measurement uncertainty and reconcile pool totals and recorded destinations. Verify no duplicate stock, offcuts, rejected articles, return quantities or background burdens. Withhold values affected by unresolved records. | `aomeisen-accountant-bse-2025`, `eu-pef-2021` |
| `validate_binding` | Native data and review coverage | Require direct verified compatibility for the service identity and each bound exchange. Report evidence accepted, checks performed and skipped, material findings and completeness. A valid schema and a goods code do not establish entitlement to bind or use the service dataset. | `unsd-cpc30-2025`, `eu-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | `secondary_dataset` |
| downstream_use | Conversion foreground in a model of the same dedicated industrial air-conditioning coil, with owner material, upstream transport and outgoing treatment connected once as needed. |
| allowed_use | Compatible paid conversion job with equivalent site scope, accepted configuration and role, continuous title and verified environmental data. |
| excluded_use | Provider-stock goods sale, whole machinery, standalone exchanger, repair, installation or operation, certification, design and pressure or performance claims. |
| required_metadata | Site and vintage, configuration and function, dated receipt and handback, order and title evidence, accepted denominator, disposition, scope and links to foreground measurement and background. |
| required_quality_disclosure | Actual measurement coverage and uncertainty, outstanding native identities, allocations, exclusions, shared pool and material reconciliation, and missing receiver evidence. |
| update_trigger | Change in title model, fee composition, part function, configuration, shop route, utility or waste coverage, or acceptance and custody gate. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc30-2025` | `official_guidance` | [UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 483](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 ownership and payment perimeter and the 88769 service subclass. |
| `unsd-isic4-2819` | `official_guidance` | [UN Statistics Division, ISIC Rev. 4, class 2819](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2819) | Manufacture of heat exchangers and parts of general-purpose machinery. |
| `unsd-cpc30-43941` | `official_guidance` | [UN Statistics Division, CPC 3.0 subclass 43941](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/43941) | Physical goods context for a documented part of air-conditioning machines in subclass 43912. |
| `aomeisen-issuer-bse-2025` | `literature` | [Aomeisen and Cinda Securities, first BSE inquiry reply, 3 March 2025, pp. 166–168](https://www.bse.cn/disclosure/2025/2025-03-03/1740987034_368184.pdf) | Reported actual contract amendments, processing-only route and contrasting provider-stock sale. |
| `aomeisen-accountant-bse-2025` | `literature` | [WUYIGE Certified Public Accountants, second BSE inquiry response, 9 May 2025, subsection on Guangdong Aosen's changes of business model, pp. 48–54](https://www.bse.cn/disclosure/2025/2025-05-09/1746787347_697823.pdf) | Accountant's review of copper tube and aluminium foil supply, custody risk, the deposit and distinction between the two business models. |
| `aomeisen-second-bse-2025` | `literature` | [Aomeisen and Cinda Securities, second BSE inquiry reply, 9 May 2025, pp. 57–62](https://qxb-pdf-osscache.qixin.com/AnBaseinfo/950f40619ebf07c56509339c75d8ad5e.pdf#page=61) | Named processing shop, material custody and separate commercial application context including special air conditioning. |
| `aomeisen-issuer-prospectus-2025` | `literature` | [Aomeisen issuer prospectus, 2025, printed pp. 1-1-107 to 1-1-109](https://qxb-pdf-osscache.qixin.com/AnBaseinfo/5d38380395d36e1c36f3d51f65320949.pdf#page=109) | Generic description of fin stamping, tube forming and expansion, degreasing and drying, joining and equipment alternatives. Actual job configuration, firing and quantities need separate evidence. |
| `epa-metal-products-2003` | `official_guidance` | [US EPA, Metal Products and Machinery Effluent Guidelines development document, 2003](https://www.epa.gov/sites/default/files/2015-11/documents/mp-m_dd_2003.pdf), §4.2.2.1 and Chapter 5 | Distinguishes actual forming oil and cleaning liquids, recovery and waste treatment. Provides no values for this order. |
| `aosen-fin-coil-catalogue` | `literature` | [Zhejiang Aosen Machinery, finned heat exchanger catalogue](https://cn.aosen-group.com/product/re-jiao-huan-qi/) | Copper-tube aluminium-fin product family and distinct foil types, without contract or lot-level warranty. |
| `eu-pef-2021` | `official_guidance` | [European Commission Recommendation (EU) 2021/2279, Annex I, Environmental Footprint method](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | Foreground data quality, physical allocation hierarchy and separately evidenced material and treatment interfaces. |
