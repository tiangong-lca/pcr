---
pcr_id: pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.metal-forging-pressing-stamping-roll-forming-and-powder-metallurgy-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract cold stamping of aluminium sheet into intermediate blanks

## 1. Scope and Applicability

Apply this PCR to fee-based cold press stamping of uncoated wrought aluminium sheet owned by the customer. The operator receives the sheet against one released customer drawing and returns an accepted, unfinished and unmachined intermediate blank. The declared application family is civilian industrial equipment. At the gate the blank has no identifiable future use for classification. The customer retains title to the sheet and the blanks, and the fee pays for conversion. Document the actual custody arrangements for unissued sheet, rejects, and scrap separately.

CPC 3.0 89330 explicitly includes non-ferrous stamping to drawings and describes intermediate outputs as typically unidentifiable by future use in the Harmonized System. This PCR covers a narrower route. Forging, cold extrusion, roll forming and powder metallurgy also belong within the subclass but are outside this method. Cast intermediates (89310 and 89320), general machining (88732), metal treatment and coating (88731), and paid recovery that transforms scrap into secondary raw material (89410) have separate CPC scopes. Recognizable downstream articles and own-account goods sales require their own goods classification. Exclude independently contracted stock preparation and subsequent machining, heat treatment, coating and assembly from this dataset. (`unsd-cpc3-89330-2025`)

ISIC Revision 4 class 2591 independently corroborates stamping as a metalworking activity. Use the CPC 3.0 explanatory note to determine the service classification. (`unsd-isic4-2591`)

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.metal-forging-pressing-stamping-roll-forming-and-powder-metallurgy-services |
| classification_refs | CPC 3.0 `89330`, narrower contract aluminium stamping route (`unsd-cpc3-89330-2025`) |
| covered_products | Cold press stamping service using customer-owned uncoated wrought aluminium sheet and a grid-powered press, through first documented acceptance of an unmachined blank |
| excluded_products | Other forming routes, casting, separate sheet preparation, machining, heat treatment, coating, assembly, scrap transformation, recognizable articles, own-account goods and downstream logistics and use |
| representative_product | One accepted unfinished stamped aluminium blank for unspecified application within civilian industrial equipment |
| production_route | Accepted sheet intake and issue, attributable cold stamping and any integral trimming, pre-release rework, inspection and first documented acceptance |
| market_state | Fee-based conversion completed at the plant acceptance gate, with customer title to the physical blank |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed contract cold stamping for one drawing-defined aluminium intermediate blank |
| How much | 1 accepted blank at the plant acceptance gate |
| How well | Meets the documented acceptance criteria for the declared drawing revision, sheet alloy and temper, and blank condition. Record the inspection decision and evidence for each release lot. |
| How long or cycle | One completed service cycle in a closed order or traceable matched sublot, through first documented acceptance, including attributable pre-release correction |
| reference_flow_link | `accepted_cold_stamping_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract cold stamping service for an accepted aluminium intermediate blank |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | fee and material title terms; site and press or line identifier; order and sheet lots with observation dates; drawing revision; alloy; temper; declared sheet thickness and receipt surface condition; acceptance criteria and signed result; first documented acceptance gate and custody record; lubrication status; reject and scrap ownership; reject and scrap handling responsibility and final destination |

The accepted blank count measures the completed service. The net physical mass and custody record support material reconciliation and customer modelling. Any later dispatch must be traceable to the acceptance record.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_first_acceptance` | Service output | Number of items | Item(s) | Derive the unique positive accepted count N from signed inspection and acceptance records for the same drawing revision and cohort. Use unique blank IDs or nonoverlapping sublot counts. A corrected blank counts at its first acceptance. Held, unfinished and definitively rejected blanks contribute no accepted count. |
| `weigh_metal_streams` | Sheet, accepted blanks, stocks and metal residuals | Mass | kg | Use calibrated net weighing and record tare by container or fixture. Weigh the accepted cohort or use traceably sampled same-specification net mass with actual accepted count and documented uncertainty. Reconcile metal on a common alloy-specific basis. Where oil or contamination is material, document the evidence-backed correction and retain separately the measured as-dispatched mass. |
| `convert_metered_energy` | Site electricity | Energy | kWh, MJ | Record interval kWh and use 1 kWh = 3.6 MJ when the provider requires MJ. Preserve the original readings, meter coverage and allocated shares. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Customer-owned uncoated wrought aluminium sheet accepted into the site against one drawing revision, declared alloy, temper and thickness |
| starting_condition_role | Customer material input after upstream sheet manufacture and inbound transport, measured at custody intake |
| product_classification_scope | Fee-based grid-powered cold press stamping of a drawing-defined aluminium intermediate through first documented acceptance |
| recursive_input_rule | Record staged stock, work in process and usable material reissued within the cohort as internal movement. Link any already processed external input at its actual upstream boundary and verify that it still satisfies the declared starting condition. |
| upstream_dataset_requirement | Link attributable site electricity, used auxiliaries, tooling and contractor-responsible waste services once. Link upstream sheet manufacture and its supply logistics once in the coupled customer product model, using reconciled sheet quantities. |
| disclosure | Declare contract, title and custody, site and meter boundaries, drawing and cohort, inventory cutoffs, first acceptance, tooling coverage, residual status and responsibility and unresolved coverage. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_contract_and_gate` | Intake and first acceptance | Verify the conversion fee, retained customer title, sheet receipt and scope of the drawing. End at first documented acceptance of the unmachined blank at the plant. Match the physical custody record, including later dispatch when it has occurred. Exclude subsequent holding and dispatch activity after acceptance. | `unsd-cpc3-89330-2025` |
| `boundary_attributable_operations` | Site operations and dedicated tooling | Include attributable receiving, staging and internal handling, setup and tryout, pressing, integral cutting or trimming, inspection, eligible rework, cleanup and on-site residual segregation to the gate. Include covered support electricity and account for the die set and refurbishment on the declared tooling basis. At integrated plants subdivide away extraneous lines, utilities and work. | `cooper-rossie-gutowski-2017`; `eu-pef-method-2021` |
| `boundary_coupled_sheet_and_fate` | Sheet burdens and residual responsibility | Account for gross sheet demand net of unused returns and reconciled stock changes in the coupled customer model. This demand includes sheet consumed in failures and scrap. Measure sheet custody within the service foreground and link its upstream impacts once through the customer model. Record actual waste fate after custody transfer and link attributable contractor-responsible treatment once as a downstream waste service. | `unsd-cpc3-89330-2025`; `cooper-rossie-gutowski-2017`; `eu-pef-method-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `sheet_intake` | Sheet intake and stock control | required | Every covered order | Sheet receipts, reversible stock movements and unused returns | per reference flow |
| `cold_stamping` | Cold stamping and attributable support | required | Every covered order | Press, setup, integral trimming, rework, auxiliary use and attributed tooling | per reference flow |
| `blank_acceptance` | First acceptance and residual disposition | required | Every covered order | Unique accepted service, physical custody and residual disposition | 1 Item(s) reference flow |

The cards describe gate exchanges for this route. Record other evidenced in-scope inputs and direct releases separately by actual substance or material, origin and receiving compartment as applicable. Document supported absence and unresolved coverage. Keep internal movement and recirculation in the site ledger. Section 8 defines site evidence without binding unverified identities to exchange protocols.

### Process: Sheet intake and stock control (`sheet_intake`)

#### Inputs

##### Product flows

###### Uncoated wrought aluminium sheet (`aluminium_sheet_received`)

Use the net customer-owned sheet received under the covered drawing, by actual alloy, temper and sheet lot. Track opening and closing stock separately.

- Selected flow: Uncoated wrought aluminium sheet
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-89330-2025`; `cooper-rossie-gutowski-2017`

#### Outputs

##### Product flows

###### Unused uncoated wrought aluminium sheet (`unused_aluminium_sheet_return`)

Use verified net returns of unissued compliant sheet as customer property. Keep retained stock and used or nonconforming material separate.

- Selected flow: Unused uncoated wrought aluminium sheet
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-89330-2025`

### Process: Cold stamping and attributable support (`cold_stamping`)

#### Inputs

##### Product flows

###### Grid electricity (`grid_electricity_input`)

Use synchronized measured press and directly attributable support electricity plus an evidenced share of the remaining parent meter loads. Verify site voltage, period and grid area.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `cooper-rossie-gutowski-2017`; `eu-pef-method-2021`

###### Cold stamping die set (`cold_stamping_die_set`)

Record the attributable fraction of the actual die set on the documented usage basis. The upstream tooling inventory and any eligible refurbishment carry the attributed burdens. Record onsite work separately only for scope excluded from the linked supplier inventory.

- Selected flow: Cold stamping die set
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `cooper-rossie-gutowski-2017`; `eu-pef-method-2021`

###### Mineral-based stamping oil (`mineral_stamping_oil_input`)

Use only when the site records this specific lubricant input. Resolve the actual single grade and its net use from the issue, return and stock records. If a different lubricant was used within scope, record its own substance or formulation and actual amount separately.

- Selected flow: Mineral-based stamping oil
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `cooper-rossie-gutowski-2017`

### Process: First acceptance and residual disposition (`blank_acceptance`)

#### Outputs

##### Product flows

###### Contract cold stamping service for an accepted aluminium intermediate blank (`accepted_cold_stamping_service`)

Record one completed service item for each unique blank with first documented acceptance in scope. Rework attempts count as resource use in the matched cohort.

- Selected flow: Contract cold stamping service for an accepted aluminium intermediate blank
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-89330-2025`

###### Accepted unmachined stamped aluminium blank (`accepted_aluminium_blank_custody`)

Record the net accepted physical mass against the relevant first acceptance and custody evidence, excluding transport aids and disclosing material residue corrections. Use the physical record for customer custody without a second service function.

- Selected flow: Accepted unmachined stamped aluminium blank
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-89330-2025`; `cooper-rossie-gutowski-2017`

###### Nonconforming stamped aluminium blank returned as property (`nonconforming_blank_customer_return`)

Record the measured exit as a separate custody transfer only when documentary evidence confirms its return as nonconforming customer material and its status is not waste. Exclude it from the accepted denominator and from the waste reject row.

- Selected flow: Nonconforming stamped aluminium blank returned as property
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-89330-2025`

###### Usable stamped aluminium sheet offcut (`usable_offcut_customer_return`)

Record only if the identified offcut remains usable material and actually returns to customer custody outside the waste route. Track it as an exit from attributable sheet demand reconciliation and exclude it from the accepted count.

- Selected flow: Usable stamped aluminium sheet offcut
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-89330-2025`; `cooper-rossie-gutowski-2017`

##### Waste flows

###### Waste aluminium stamping offcut (`aluminium_stamping_offcut_waste`)

Weigh discarded offcuts as their own stream and retain actual waste status, ownership, destination and any material oil contamination. Exclude internally reissued material, usable customer returns and whole rejected blanks.

- Selected flow: Waste aluminium stamping offcut
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `cooper-rossie-gutowski-2017`; `eu-pef-method-2021`

###### Discarded nonconforming stamped aluminium blank (`rejected_aluminium_blank_waste`)

Record net waste exits of definitively rejected stamped blanks, with originating order and actual destination. Track held stock and reworked units until disposition. Avoid duplicating material already recorded as offcut waste.

- Selected flow: Discarded nonconforming stamped aluminium blank
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `cooper-rossie-gutowski-2017`; `eu-pef-method-2021`

###### Separately collected used mineral-based stamping oil (`used_mineral_stamping_oil_waste`)

Record this waste only when the used oil is separately captured and transferred. Track oil retained on outgoing metal, internally recirculated oil and any other measured releases in their actual ledgers without double counting.

- Selected flow: Separately collected used mineral-based stamping oil
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `cooper-rossie-gutowski-2017`; `eu-pef-method-2021`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_shared_electricity` | Site and line electricity | Subdivide or meter directly first. Allocate remaining shared loads using evidenced consumption or measured operating-state power and occupied time by order in the same parent-meter intervals. Include attributable idle and support demand and reconcile all measured and assigned shares to the parent reading. Use a measured contributor to partition shared compressor demand if applicable, with air reference conditions documented. | `cooper-rossie-gutowski-2017`; `eu-pef-method-2021` |
| `allocate_die_set` | New or reused die set and refurbishment | Identify the actual die set, provider coverage and maintenance. Attribute the full service-related burden of a die dedicated to the completed order when that order uses its entire documented life. For shared or longer-lived tooling, partition the documented tool inventory over its applicable service life with a causal usage share, such as logged comparable tool cycles including tryout and rework. Use verified totals for retired tooling or a documented usable-life estimate and sensitivity for tooling still in service. Match refurbishment to the period it supports, avoid duplication with direct onsite records and disclose missing tool inventory or uncertain life. | `cooper-rossie-gutowski-2017`; `eu-pef-method-2021` |
| `assign_service_burden` | Service output, stamping failures and custody transfers | Retain attributable setup, failures, same-order corrections and covered residual handling in the service numerator. Record customer-owned blanks and unused returns as custody movements without a second share of the conversion burden. Couple one service item to one matching accepted customer blank. | `unsd-cpc3-89330-2025`; `eu-pef-method-2021` |
| `assign_residual_fate` | Sheet offcuts, rejected blanks and waste oil | Distinguish internal reissue, usable unused returns, nonconforming property returns, and documented waste transfers. Keep distinct residual masses and custody even if streams share a container or receiver. Record unsplit observations and disclose unresolved separation. Require verified transfer status, destination and treatment responsibility. Use the governing study method for any evidenced marketed co-function or recycling allocation and document the linkage once. A scrap receipt or potential recyclability alone supplies no avoided-material credit. | `cooper-rossie-gutowski-2017`; `eu-pef-method-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `record_sheet_stock` | `sheet_intake` | Receipt, issue, open and close stock, material return | Receipt, stock and return ledger | Order, sheet lot, alloy, temper, drawing, stock state, tare, net mass, receipt and return status | Use calibrated tared scales at receipts, returns and stock cuts. Match usable sheet and metal in work in process to the same order and lot. Cancel internal reissues when combining records. | kg | Each transfer and stock cut | Closed order or reconciled cuts | Receiving and shop stores | per reference flow | Lot trace, calibration, stock reconciliation and customer transfer record |
| `record_press_electricity` | `cold_stamping` | Line and attributable support electricity | Synchronized meters and occupancy logs | Parent and submeter IDs, timestamps, kWh, order, operating state and occupied time, study coverage | Measure press and covered support intervals. Reconcile parent and submeter readings and justify any remaining shares with an observed driver. | kWh, kW, h | Each interval or test | Matched production through acceptance, including attributable setup, idle and rework | Same receiving, cell, shared support and acceptance areas | per reference flow | Calibration, meter hierarchy, grid supply and allocation record |
| `record_die_set` | `cold_stamping` | Tool provenance, inventory, refurbishment and use | Tool register, supplier inventory and job logs | Tool ID and version, ownership, supplier inventory coverage, maintenance records, cohort and total covered usage, usable-life basis and uncertainty | Match the actual tool and revisions to orders. Verify reused tooling history, estimate remaining service life from documented records when necessary and reconcile maintenance sources. | tool units, usage counts or hours | Each tool event and order | Applicable tool life and matched cohort | Tool provider and in-scope site use | per reference flow | Tool ID, scope, auditable usage denominator and sensitivity |
| `record_stamping_oil` | `cold_stamping` | Actual optional stamping oil and disposition | Material issue and waste ledger | Actual grade, issue, opening and closing stock, unused returns, separately captured waste, observed residues | Reconcile calibrated net quantities by grade, with supplier density and temperature basis when converting volume. Document dry operation where observed and retain the fate of oil on metal separately from oil sent to a waste receiver. | kg | Each issue, return, transfer and stock cut | Same stamping and cleanup cohort | Cell, stores and waste handoff | per reference flow | Supplier specification, stock data, tare and waste receipt |
| `record_blank_release` | `blank_acceptance` | Unique acceptance and custody | Inspection traveler and custody ledger | Order, drawing revision, sheet lot, blank IDs or signed sublot counts, original and subsequent inspection states, gate, acceptance date, net mass and custodian | Match the release and custody records. Count each accepted blank once and measure the accepted lot mass using the method in section 4. | Item(s), kg | Each inspection and acceptance | Matched first acceptances within the closed cohort | Plant inspection and custody gate | per reference flow | Signed acceptance, traceable counts, calibrated scale or sampling records |
| `record_rework_and_fate` | `blank_acceptance` | Failures, rework, held work, residual and property transfers | Travelers, bin tickets and receiver receipts | Order, lot, action and status, scrap or reject category, opening and closing holds, attributable rework inputs, net mass, owner and actual destination | Trace same-order corrections and meter and material records to the original cohort. Weigh distinct exits and match returns, waste and stock to signed or otherwise verified records. | Item(s), kg | Each event, transfer and stock cut | Matched cohort or reconciled cuts | Cell, inspection and onward recipient | per reference flow | Rework trail, signed transfers, weight documents and fate evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_accepted_blanks` | Service denominator and foreground exchanges | Define N as the unique number of blanks first accepted in the matched cohort and require N greater than zero. Divide each attributable cohort exchange total by N using the same stock cuts and accounting period. Include failed attempts and rework in the totals. Report a zero-acceptance cohort and its consumed resources as an exception without calculating a per-item result. | Acceptance records, matched stock cuts and attributable totals | Inventory per reference flow | `eu-pef-method-2021` |
| `reconcile_metal_stock` | Metal mass and customer sheet demand | For the same alloy and lot, subtract closing stock and work in process and unused sheet exits from opening stock and work in process plus incoming sheet. Compare this attributable sheet demand to accepted blank metal, offcuts, rejected blank metal and other documented metal exits or losses, each once. Record signed residual and review against documented weighing and sampling uncertainty. Derive yield only from the accepted net metal mass and positive attributable sheet demand for that same cohort. | Calibrated net weights, stock cuts, release and residual records | Attributable sheet demand, accepted mass, signed balance difference and measured yield | `cooper-rossie-gutowski-2017`; `eu-pef-method-2021` |
| `reconcile_electricity` | On-site electricity | Add directly assigned kWh and defensible shares of still-unassigned parent-meter kWh for the same intervals. Reconcile the sum of all covered and other shares to the parent before normalization. | Interval readings, allocation drivers and meter coverage | Attributable cohort kWh and normalized amount | `cooper-rossie-gutowski-2017`; `eu-pef-method-2021` |
| `apportion_tool_inventory` | Applicable die-set and refurbishment inventories | Multiply each covered tool inventory by the matched cohort usage divided by total applicable lifetime usage. For a fully consumed dedicated tool the share is one. Divide the cohort inventory by N. Show separate service-life coverage and uncertainty for any estimated share. | Tool inventory, cohort usage, lifetime evidence and accepted count | Tool-related inventory per reference flow and sensitivity | `cooper-rossie-gutowski-2017`; `eu-pef-method-2021` |
| `reconcile_stamping_oil` | Optional stamping oil | By actual oil grade, reconcile opening and incoming oil against closing stock and unused returns to obtain net oil used. Account for separately collected spent oil, measured oil leaving on material and any other evidenced outlet. Keep internal recirculation within the ledger and report unsolved differences and missing fate. | Grade-specific issue, stock, return and fate records | Net oil supplied to the cohort and oil fate evidence | `cooper-rossie-gutowski-2017`; `eu-pef-method-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_match_order` | Boundary, numerator and denominator | Require one drawing revision, one declared alloy, temper and thickness, consistent custody terms, and traceable metering, stock cuts, rework and accepted releases for the same scope. Reconcile staggered receipt, production and acceptance dates. | Order and release records, meter and stock trace |
| `quality_quantities` | Energy, metal, oil, tooling and residues | Prefer primary data and report coverage, uncertainty and material gaps. Establish balance tolerances from the observed weighing, sampling and meter uncertainties. The published prototype cases support relevant records and sensitivity checks. Route-specific yield, energy, tool life, oil and waste ranges require matched site evidence. | Raw records, scale and meter calibration, uncertainty and coverage statement |
| `quality_model_links` | Service, supply and treatment links | Verify native flow identity, unit and property, supplier representativeness, period, technology, location and actual treatment destination before linkage. Support measured or evidenced absence of conditional flows. Disclose unknown or unmeasured flows and their effect on completeness. | Source crosswalk, supplier and receiver evidence, coverage and exception register |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_contract_acceptance` | Scope and reference flow | Require a conversion fee and customer title, covered route and intermediate state, one service reference with a positive deduplicated count, the drawing and signed first acceptance. Trace physical custody separately and reject drawing, inspection or cohort mismatches. | `unsd-cpc3-89330-2025`; `eu-pef-method-2021` |
| `validate_material_and_fate` | Sheet, blanks, rework and residuals | Reconcile calibrated metal weights and stocks for the same cohort. Review signed differences against justified uncertainties. Require traceable fate, status and owner for each transfer and verify that internal reissues and reworked accepted units have no duplicate totals. Mark material unclassified exits or unresolved losses as incomplete. | `cooper-rossie-gutowski-2017`; `eu-pef-method-2021` |
| `validate_energy_tooling_and_oil` | Grid electricity, die-set life and lubrication | Check parent and submeter reconciliation and kWh conversion, scope and denominator of tooling shares and refurbishment coverage. Verify uptake and fate for oil where used and evidence for unlubricated runs. Mark material coverage gaps and unsupported shares as incomplete. | `cooper-rossie-gutowski-2017`; `eu-pef-method-2021` |
| `validate_downstream_linkage` | Customer modelling and waste links | Check one service item per matching accepted blank, one link to upstream sheet based on attributable demand, and no duplicate treatment or unsupported recycling credit. Record verified native compatibility for deployed exchanges and report pending identities separately from quantities. | `unsd-cpc3-89330-2025`; `eu-pef-method-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site and cohort-specific foreground unit process for contract cold stamping |
| downstream_use | Couple to customer sheet supply and product model using the actual compatible drawing and acceptance basis |
| allowed_use | Apply to matching customer-owned input, route, gate and documented attribution and treatment assumptions |
| excluded_use | Own-account goods datasets, downstream finished articles and other stamping routes or sites without new evidence |
| required_metadata | Site and scope, observation period, contract and custody, specification and acceptance, quantitative reference, physical ledger, provider links, tooling coverage and residual fate |
| required_quality_disclosure | Primary data coverage, balance and allocation uncertainty, and pending flow identity, destination and site evidence |
| update_trigger | Change to contract or custody, drawing revision or material, line, tooling coverage, acceptance, electricity mix or residual fate |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-89330-2025 | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, PDF pp. 481 and 487–489](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=488) | Subclass 89330 includes non-ferrous stamping to drawings and distinguishes its intermediate output from adjacent services. |
| unsd-isic4-2591 | official_guidance | [UNSD, ISIC Revision 4, class 2591](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2591) | Independent activity classification context for metal stamping. CPC 3.0 controls the proposed service relation. |
| cooper-rossie-gutowski-2017 | literature | [Cooper, Rossie and Gutowski, An Environmental and Cost Analysis of Stamping Sheet Metal Parts, ASME 139(4), 041012, DOI 10.1115/1.4034670](https://dspace.mit.edu/entities/publication/e1f972c9-cfdc-41f0-9ee3-259e0321360b) | Direct electricity measurements on hydraulic and mechanical presses, aluminium prototype case studies, Table 2 material data, die-set coverage and scope of sheet losses. The reported prototype results supply no default quantities for this service. |
| eu-pef-method-2021 | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I, §§ 3.2.1, 4.4.2 and 4.5–4.6](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | Functional basis, electricity attribution, physical allocation and primary-data quality. |
