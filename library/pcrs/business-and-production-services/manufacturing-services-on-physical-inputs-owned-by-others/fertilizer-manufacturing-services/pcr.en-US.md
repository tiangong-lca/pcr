---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.fertilizer-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Toll dry granulation of potassium sulfate fertilizer fines

## 1. Scope and Applicability

Apply this PCR to fee-only workshop dry granulation of identifiable, non-hazardous, non-waste fines already classified as agricultural potassium sulfate fertilizer. The customer retains title to the fines and granules. The contractor changes their particle form without adding binders, coating or other material. The contract specifies one agricultural grade. The service ends when the contractor first documents that conforming granules are released and available to the owner at the workshop gate. [unsd-cpc3-2025; da-agriculture; da-toll; compass-ag]

CPC 3.0 subclass 88422 refers to the Division 88 note on manufacturing on another unit's materials, ownership of the processed goods and valuation by service fee. ISIC Rev. 4 class 2012 includes straight potassic fertilizer manufacture and supplies the activity context. The physical agricultural fertilizer belongs to CPC 3.0 subclass 34632. This PCR covers a narrower service within 88422. Exclude own-account manufacture and merchant sales of fertilizer goods, initial synthesis and mineral extraction or beneficiation, ammonium or nitrate products, blends, coatings, hazardous or waste feed, packaging-only contracts, external haulage, distribution and application to land. [unsd-cpc3-2025; unsd-cpc3-34632; unsd-isic4-2012]

D&A identifies potassium sulfate fines and describes customer title, lot tracking and same-material return under toll processing. Renovo separately describes conversion fees and campaign certificates of analysis. The QC Corporation investment announcement corroborates actual industry provision of custom fertilizer-related granulation services. The Compass Minerals label confirms a granular potassium sulfate grade meant for agricultural crops. These sources do not provide one completed order with linked title, fee, measured quantities and release evidence. [da-agriculture; da-toll; renovo-services; qc-investment-2014; compass-ag]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.fertilizer-manufacturing-services |
| classification_refs | CPC 3.0 fertilizer manufacturing services, narrower. See the manifest and canonical mapping for the classification relation. |
| covered_products | Fee-only dry granulation of already classified agricultural potassium sulfate fertilizer fines in continuous customer ownership. |
| excluded_products | Own-account fertilizer goods and merchant sales, mineral extraction and beneficiation, fertilizer synthesis, ammonium and nitrate products, mixtures, coated products, hazardous or waste feed, packaging-only services, external transport, distribution and field application. |
| representative_product | Workshop conversion service for one declared uncoated agricultural potassium sulfate granule grade. |
| production_route | Receive segregated fines, dry-granulate and classify by size, manage within-order rework, inspect and release the first conforming material. |
| market_state | First documented conforming release at the workshop gate, measured before dispatch and net of container, liner and pallet tare. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the contracted dry granulation service evidenced by first release of the customer's conforming agricultural potassium sulfate granules. |
| How much | Service corresponding to 1 kg of net first accepted granules at measured release moisture, with all packaging and tare excluded. |
| How well | Meet the agreed single grade and release criteria. Record agricultural fertilizer identity and specification revision, declared sieve fraction, assay basis, moisture criterion, sampling method and actual release results. [da-agriculture; da-toll; renovo-services; compass-ag] |
| How long or cycle | Workshop receipt through first conforming release for each order cohort, including its attributable setup, sampling and rework. |
| reference_flow_link | granulation_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll dry granulation service for accepted agricultural potassium sulfate granules |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | customer title to input and output; fee-only contract and billing evidence; workshop and line; order and input lot and accepted lot identifiers; reporting period and carryover status; incoming fertilizer identity and material condition; one declared grade and specification revision; sieve fraction and assay and moisture basis; sampling and acceptance evidence and first release event; actual gate net mass and tare; attributable energy and residual disposition |

The conversion service is the reference output. The same accepted mass Q measures the physical custody transfer listed separately in the inventory. An invoice or shipping note corroborates an eligible release when linked to its acceptance and scale records.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_mass | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | At first conforming release, weigh the accepted lot or segregated sublot with a calibrated scale. Deduct actual container, liner and pallet tare. Preserve the measured release moisture for Q and retain the scale and release records. |
| common_dry_basis | material reconciliation | Mass and wet-basis water mass fraction | kg, kg/kg | Record net mass m and representative wet-basis moisture w separately at receipt, release, stock checkpoints and relevant residue handovers. Calculate dry solids D = m × (1 − w) for reconciliation only. If a result uses dry-basis moisture w_d, retain the original and convert by w = w_d / (1 + w_d). Retain distinct prior and current measurements and state basis, method and uncertainty. |
| electricity_units | electricity inputs | Energy | kWh, MJ | Keep original meter readings in kWh. When the selected dataset requires MJ, convert that same electricity by 1 kWh = 3.6 MJ before aggregation and normalization as applicable. |
| cohort_basis | all inventory rows | Declared row property | Declared row unit | Divide each attributable quantity A_i by Q once after matching carryover, utilities and quantities to the same first-release cohort. Use the as-weighed gate mass for Q and the separate dry-solids basis to check material closure. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Receipt of customer-owned segregated non-hazardous, non-waste agricultural potassium sulfate fertilizer fines, with lot, grade, prior condition, title, net mass, moisture basis and intended conversion order documented. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Fee-only physical conversion of one customer-owned agricultural potassium sulfate fertilizer form into another under the covered service. The material retains its separate commodity identity. |
| recursive_input_rule | Carry internal clean fines rework and other same-order in-process material by lot and recorded state. Preserve original receipts and previous burdens through reuse. A new order or off-site reprocessing requires an explicit additional boundary. |
| upstream_dataset_requirement | Account for attributable purchased electricity, other actual service supplies and waste treatment. Link upstream fertilizer manufacture to the owner's product model once using the actual incoming grade and mass basis. Preserve physical custody records for that linkage. |
| disclosure | Declare site, line, grade, cohort, fee and title evidence, intake and first-release gates, moisture basis, prior and closing stocks, energy coverage, residual fate and the owner-side material linkage. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_gate | workshop_granulation | Include receipt and attributable internal handling, line preparation, dry granulation, sizing, dust capture, quality sampling, same-order rework and first accepted release. End at first documented conformity and availability to the owner. Account for later dispatch, external transport and downstream use separately. | da-agriculture; da-toll; renovo-services |
| b_fee_title | fee and custody | Verify title using the contract and custody records for input and processed material. Verify fee using separately identifiable conversion charges and order billing. Link both to the same order. Provider sale or purchase of the fertilizer is outside the scope. | unsd-cpc3-2025; unsd-isic4-2012; da-toll; renovo-services |
| b_rework | material genealogy | Record trial material, screened fines and off-grade granules by lot and disposition. Reintroduce only documented eligible material under the same covered order. Keep already released stock separate. A hold, re-test, repack, reweigh or subsequent shipment creates no new first release. | da-agriculture; da-toll |
| b_residual | ancillary activity and residuals | Include actual supplies, measured direct releases and residual management attributable to the cohort. Add relevant separately identified exchanges with site evidence when present. Keep captured dust, stock and independently quantified releases separate and document their actual fate. | ec-pef-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| workshop_granulation | Toll dry granulation and first workshop release | required | One declared workshop line, one agricultural fertilizer grade and traceable first-release cohort. | foreground | granulation_service |

### Process: Toll dry granulation and first workshop release (`workshop_granulation`)

#### Inputs

##### Product flows

###### Customer fertilizer fines at receipt (`sop_fines_receipt`)

Trace as-received net mass and moisture to each incoming fertilizer lot. Retain unprocessed stock and carryover by lot and period.

- Selected flow: Agricultural potassium sulfate fertilizer fines
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: da-agriculture; da-toll; unsd-cpc3-34632

###### Purchased workshop electricity (`grid_electricity`)

Include directly metered and evidenced shared load serving this cohort, including setup, sizing, dust capture, applicable inspection and rework. Reconcile the supply point to nested meters.

- Selected flow: Grid electricity at the workshop supply point
- Flow property / unit: Energy / kWh
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ec-pef-2021

#### Outputs

##### Product flows

###### Quantitative reference service (`granulation_service`)

Count only the first conforming, tared, documented release to the owner at the declared gate.

- Selected flow: Toll dry granulation service for accepted agricultural potassium sulfate granules
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; da-toll; renovo-services

###### Conforming fertilizer made available to the owner (`accepted_granules`)

Record the granules and linked acceptance event used to establish Q. The physical transfer has the same net mass but a distinct role from the fee service.

- Selected flow: Accepted uncoated agricultural potassium sulfate fertilizer granules
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-34632; da-toll; compass-ag

###### Unprocessed stock returned to owner (`unused_fines_return`)

Record only actual returns of unused identifiable fines as material. Keep stored fines in the stock ledger.

- Selected flow: Unused agricultural potassium sulfate fertilizer fines
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: da-toll

###### Off-grade material returned to owner (`off_grade_granules_return`)

Use only for off-grade granules with a documented non-waste return. Keep this mass outside Q and record the recipient and claimed use.

- Selected flow: Off-grade uncoated potassium sulfate granules
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: da-toll; unsd-cpc3-2025

##### Waste flows

###### Discarded screened fines (`discarded_sop_fines`)

Weigh screened fines sent for waste treatment and record the receiving route. Material held for documented internal rework stays in the stock and rework log.

- Selected flow: Discarded screened potassium sulfate fines
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: da-agriculture

###### Discarded rejected granules (`discarded_sop_granules`)

Record weighed rejected granules relinquished as waste, using their final disposition. Track samples separately in the ledger and count discarded material once under its verified stream.

- Selected flow: Discarded potassium sulfate granules
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: da-agriculture; renovo-services

###### Captured dust sent for treatment (`captured_sop_dust`)

Weigh dust captured from the line when it is discarded. Keep dust inventories until a recorded handover and separate the waste stream from airborne releases.

- Selected flow: Discarded captured potassium sulfate dust
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ec-pef-2021

##### Elementary flows

###### Independently quantified potassium sulfate particulate release (`sop_particulate_air`)

Record only attributable potassium sulfate particulate directly released to air with a verified measurement or site-specific estimate and documented medium, particle fraction and time coverage. Unexplained mass or dry-solids difference and captured dust are separate from this row.

- Selected flow: Potassium sulfate particulate released to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ec-pef-2021

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_subdivide | workshop_granulation | Subdivide by order and line using direct meter and run records first. Attribute setup, idle time serving the order, failed attempts, rework and inspection to the triggering cohort. Carry open-order burdens with stock and work in progress. Account for a documented failed order with no future release separately under a justified loss rule and disclose its treatment. | ec-pef-2021 |
| a_shared | shared electricity | Reconcile the parent meter against its submeter readings for the same periods. Allocate the relevant remainder only among users it actually serves using metered use or synchronized runtime and measured load, including evidenced shared standby. Reconcile quantities to the source total, disclose unassigned use and test material uncertainty. | ec-pef-2021 |
| a_custody | service and material transfers | Assign in-scope conversion burdens to the fee service. Accepted granules, unused stock and eligible off-grade returns are customer custody transfers, not independently sold co-products. Include documented waste treatment without an assumed substitution credit. A separately offered product or recovery service requires a separate scope and allocation review. | unsd-cpc3-2025; da-toll; ec-pef-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Use these site ledgers to produce foreground quantities. Formal links from individual exchange rows require verified compatible native flow identities.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody | workshop_granulation | Eligibility, input and lot custody | Contract, billing, material identity and custody ledger | Site and line, signed order, customer title terms, fee invoice and separate charge, incoming lot and fertilizer declaration, material acceptance, container and tare, gross and net mass, moisture and sampling basis, timestamp, owner and receiver | Link fee evidence and title evidence independently to the same signed order, then join the material declaration and calibrated weigh tickets to the lot and custody transfer records. | kg, kg/kg | Each order, receipt and transfer | All receipts and transfers attributed to the release cohort including earlier receipts | Workshop intake and identified storage | Sum traceable net receipts by original lot and retain unused and transferred amounts as distinct states. | Signed documents and weigh tickets with lot and scale identification, independent fee and title evidence |
| cp_release | workshop_granulation | First accepted release | Grade, assay and release ledger | Order, input lot lineage, unique accepted lot or segregated sublot, gross mass, actual component tare, net gate mass, test method, sieve and assay results and bases, measured moisture, release authority, timestamp, prior status and event | Reconcile the order's grade specification, certificate of analysis or test sheet and calibrated tare and weight records to the first authorized release for the owner. | kg, kg/kg | Each tested lot or sublot and each release | The selected reporting period and antecedent order records for each first release | Workshop quality and release gate | Sum net mass once for unique first conforming releases under one grade. Keep held, rejected, re-tested and shipment records separately identified. | Calibrated weighing and documented sampling, test and signed acceptance records |
| cp_energy | workshop_granulation | Attributable electricity | Meter series and equipment statuses | Meter identity and parent links, start and end readings, timing, kWh, order activity, auxiliaries, runtime, observed power, shared standby, calibration or check | Match intervals with workshop order and equipment logs. Use direct meters and sufficient measurements for shared use. Check against the supply-point records. | kWh, kW, h | Each metered interval and order or equipment status change | All intervals serving the cohort, including prior work, setup, rework and holds where applicable | Workshop line, metered auxiliaries and shared supply point | Reconcile parent and child meters and keep attributable and unassigned amounts distinct. Carry uncompleted work burdens with the lot. | Meter hierarchy, time records, field checks, shared load measurements and utility reconciliation |
| cp_stock_residue | workshop_granulation | Inventory, rework and residual fate | Movement, stock, sampling, disposal and direct-release records | Original lot and rework link, prior and current stock checkpoints with net mass and basis, representative moisture, accrued energy and other burden, rejected, reused and discarded amounts, waste transfer and receiver, particulate measurement or estimate and fraction | Join receiving, work-in-progress and stock counts by lot. Verify samples and residues by weighing and receiver records. Trace eligible internal rework by original lot. Use an independent site method for any direct release. | kg, kg/kg, kWh | Each movement, disposition or measurement and each opening and closing stocktake | Complete cohort history and opening and closing checkpoints, including measured or explicitly incomplete residual evidence | Workshop inventory, process, dust capture, waste handoff and direct-release points | Retain each final fate once, link prior burdens and quantities, and reconcile stocks, qualified product, returns, waste and measured releases. | Stocktakes with calibrated tare and matched moisture, movement and waste receipts, sampling records, applicable release measurement evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_release | granulation_service | Q is the sum of gross mass less actual tare for each unique first released conforming lot or segregated sublot available to the owner. Require finite Q > 0 before division. Keep the burdens of unresolved lots with the lot, and account for failed orders with no release separately. | cp_custody, cp_release, cp_stock_residue | Q in kg at the measured workshop gate condition | da-toll; renovo-services |
| c_stock | cohort stock and dry solids | Reconcile opening material and WIP plus first receipts against closing material and WIP, accepted granules, other physical returns, measured discarded solids and independently quantified dry solids released. Convert each comparable net mass with its own measured moisture to dry solids. Carry prior checkpoint quantities and accrued burdens to the order with lineage. Preserve differences and quantified uncertainty. Internal circulation appears in the movement log only and no unexplained difference becomes an emission or waste estimate. | cp_custody, cp_release, cp_stock_residue, cp_energy | Dry-solids reconciliation with explained and unexplained variance in kg and carried burdens by cohort | |
| c_energy | grid_electricity | Sum directly metered electricity and the supported share of residual electricity, including prior accrued electricity for the release cohort. Reconcile to site meters while closing WIP and unrelated loads remain outside the released numerator. Convert energy units where required. | cp_energy, cp_stock_residue | Attributable cohort electricity in kWh or MJ | ec-pef-2021 |
| c_normalize | all inventory rows | After cohort and fate reconciliation, divide each attributable quantity A_i by Q once. For the service and physical accepted transfer A_i is the same positive Q, yielding 1 kg per reference flow for each distinct role. | cp_custody, cp_release, cp_energy, cp_stock_residue | Exchange quantity in its own unit per 1 kg reference flow | |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | contract and fertilizer | Verify separate ownership and fee records, one agricultural potassium sulfate grade and qualifying input state. Require documentary continuity from incoming lots to release. | Contract, fee invoice, input material declaration, custody log and release specification |
| dq_gate | first release and net kilograms | Verify actual tare, positive net mass, first acceptance event and deduplication for lot splits, previous releases and repeat tests. Test results must identify method and basis, and meet contracted criteria. | Scale checks and tickets, deduplicated lot genealogy, test record or certificate and authorized release |
| dq_balance | stock, rework and residuals | Compare representative measured moisture on one declared basis, record opening and closing quantities and burdens, and explain variance in relation to measurement uncertainty. Record the fate of rework, waste and samples. Hold completeness when a material discrepancy is unexplained. | Timed stocktakes, matched sampling, weighed movements, linked rework log, waste handover and applicable emissions evidence |
| dq_power | attributable energy | Check meter coverage and hierarchy, energy reconciliation and the chosen physical basis for shared loads. Material unmetered or unassigned amounts require disclosure and review. | Meter records, shared-load observations, documented allocation and sensitivity checks |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | model and fee boundary | Reject an ineligible activity or material. Withhold a complete result when fee, continuing customer title, agricultural fertilizer eligibility, distinct commodity linkage or same-order custody cannot be independently substantiated. | unsd-cpc3-2025; unsd-cpc3-34632; unsd-isic4-2012; da-toll |
| v_reference | granulation_service | Require one grade and exactly one service reference output. Confirm positive finite Q and non-overlapping accepted lots, the first-release gate, scale and tare, compatible moisture basis, and that Q equals the separate accepted custody mass. Reject a denominator based on dispatch, invoice estimate, feed mass, nutrient equivalent, dry-solids mass, rejected mass or repeated release. | da-toll; renovo-services |
| v_reconcile | activity and material data | Confirm receipt, release, returns, rework, waste, stocks and energy use refer to the same cohort. Keep prior quantities and prior burden through carryover. Verify matched moisture basis, material fate, and energy allocation. An unexplained residual or unsupported zero prevents a complete result. Independently verify air-release data and keep captured dust distinct. | ec-pef-2021 |
| v_disclose | completeness | Declare verification performed, missing evidence and any unresolved native exchange identity or unit compatibility. Zero requires evidence of measured zero or actual absence. Public sources support scope and typical evidence types. Require actual site quantities for energy, yields and residues and refrain from filling missing data with commercial specification numbers. | da-agriculture; renovo-services; compass-ag |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Link a separately verified workshop service contribution to the owner's product model and include upstream fertilizer production and later stages once as applicable. |
| allowed_use | Same fee and custody arrangement, eligible agricultural potassium sulfate fines, dry route, equivalent declared grade, gate and mass basis, and representative site and period. |
| excluded_use | Full fertilizer supply chain, agronomic efficacy, field emissions, own-account fertilizer manufacture, other fertilizer inputs and granulation routes or comparison of unverified equivalent grades. |
| required_metadata | Reference qualifiers, title and billing evidence, gate specification and first release, calibrated as-weighed net mass, energy boundaries, lot genealogy, disposition, stocks and carryover, and material linkage. |
| required_quality_disclosure | Site coverage and uncertainty of weighing, moisture, meter attribution, shared use and material balances, status of native identities and completeness of site evidence. Public evidence supplies no transferable quantitative ranges for electricity, yield, rework or residues. |
| update_trigger | Change of material title, fee basis, fertilizer grade, route, measurement or acceptance basis, shared energy attribution, work-in-progress practice or residual treatment. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 478](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 customer-ownership and service-fee rule, subclass 88422 and its distinction from adjacent chemical and agrochemical services. |
| unsd-cpc3-34632 | official_guidance | [UNSD, CPC 3.0 subclass 34632](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/34632) | Separate agricultural potassium sulfate commodity within potassic mineral or chemical fertilizers. |
| unsd-isic4-2012 | official_guidance | [UNSD, ISIC Rev. 4 class 2012](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2012) | Fertilizer manufacturing activity class and inclusion of straight potassic fertilizers. |
| da-agriculture | handbook | [D&A Granulation, Agriculture and Fertilizer Toll Granulation](https://dandagranulation.com/agriculture-fertilizer) | Primary evidence for agricultural potassium sulfate fines and commercial physical granulation with size classification. |
| da-toll | handbook | [D&A Granulation, How Toll Processing Works](https://dandagranulation.com/how-toll-processing-works) | Customer title, lot tracking, same material returned, fee basis, specification checks and weighing. |
| renovo-services | handbook | [Renovo Sustainable Products, Granulation, Coating and Blending Toll Services](https://renovo.eco/services) | Commercial conversion fees and campaign certificates of analysis, including particle size and moisture test capability. |
| qc-investment-2014 | handbook | [Paine and Partners and QC Corporation, Strategic Investment Announcement, 12 May 2014](https://www.sdaventures.com/_files/ugd/d9e73d_75322cfce08041698035d3d0ffb1a1e9.pdf) | Industry corroboration of custom fertilizer-related toll granulation from the parties' transaction announcement. |
| compass-ag | handbook | [Compass Minerals, Protassium+ Ag Granular product label](https://s3-us-west-2.amazonaws.com/protassium-product-collateral-2023/Ag_Granular.pdf) | A granular potassium sulfate fertilizer labeled for use on agricultural crops, with distinct nutrient and net weight statements. |
| ec-pef-2021 | official_guidance | [European Commission Recommendation (EU) 2021/2279, Annex I sections 4.2 and 4.5](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | Supply and inventory coverage and the hierarchy of subdivision and evidenced physical allocation. |
