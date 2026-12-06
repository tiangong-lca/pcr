---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.engines-and-turbine-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract finish machining of new civil steam-turbine rotor shafts

## 1. Scope and Applicability

Use this factory-gate service method for separately charged finish machining of a new, dedicated rotor shaft for an identified conventional civil stationary steam turbine. The workshop receives a traceable near-net steel forging that has never been in service. The customer retains title to the forging, work in progress and finished shaft. The order, material issue and first acceptance must describe the same completed shaft. Record gate release to the owner or the owner's designated carrier.

UNSD CPC 3.0 division 88 defines commissioned conversion on physical inputs owned by others, valued by the service fee. Subclass 88761 applies that rule to engine and turbine manufacturing. ISIC Rev. 4 class 2811 includes manufacturing steam turbines and their parts. The physical counterpart is a dedicated part of a steam turbine under CPC 3.0 43153 (parts of 43141). The narrower service scope selects one part and one handoff from that wider manufacturing service.

The BHEL procurement identifies machining of a steam-turbine rotor from purchaser material as a separately procured job. HFW directly offers new turbine shaft manufacture with a customer-supplied stock option. Dezhou Daily's visit to Baoding's workshop documents finish machining of a steam-turbine main rotor shaft and reports deliveries to power-station equipment manufacturers. Dongfang's issuer filing and Genyuan's own product records corroborate the wider rotor component market. These sources establish commercial and physical context. Require the executed documents for each modeled order to show the conventional civil steam application, retained ownership, separate conversion fee, new input, complete shaft identity and first acceptance.

Exclude merchant sale from the workshop's own principal stock, generic blanks and intermediate-only machining, separately ordered heat treatment and inspection, prior-use repair or overhaul, whole turbines and assembled rotor units, generator shafts, gas turbines, propulsion, defence and nuclear applications, freight, installation and later operation.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.engines-and-turbine-manufacturing-services |
| classification_refs | CPC 3.0 88761, narrower scope. The physical steam-turbine part corresponds to CPC 3.0 43153 within the manufacturing activity of ISIC Rev. 4 2811. |
| covered_products | Factory service for one newly finish-machined, customer-owned shaft dedicated to a documented conventional civil stationary steam turbine. |
| excluded_products | Merchant goods, generic blanks, intermediate stages, independent tests, used parts, whole turbines, assembled rotor units, generator shafts, gas turbines, propulsion, defence or nuclear applications, and downstream work. |
| representative_product | First complete accepted factory release of a newly machined steam-turbine rotor shaft under a separately payable customer-stock contract. |
| production_route | Documented near-net forging receipt, attributable workshop conversion and integral gate acceptance, and first accepted release to the customer. |
| market_state | Completed and separately billed machining service with continuous customer title and matched gate release. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete the contracted workshop finish machining of a new dedicated steam-turbine rotor shaft through first accepted factory release. |
| How much | Service for one complete accepted shaft of the declared part configuration. |
| How well | The customer's authenticated final acceptance identifies the complete shaft and closes any recorded reservations before release. |
| How long or cycle | One workshop cycle from receipt of the traceable customer forging through first complete accepted release, including attributable attempts and pre-acceptance rework. |
| reference_flow_link | rotor_shaft_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract finish-machining service for one first-accepted new civil steam-turbine rotor shaft |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | executed order line and distinct conversion fee record; continuous owner title and issue-lot trace; unused dedicated near-net forging; identified conventional civil stationary steam application and shaft configuration key; unique shaft key; workshop and period; authenticated first complete acceptance and matched gate release; cohort coverage; net mass basis; verified residual destinations |

The service count and the net mass of the owner's shaft are separate records. A count-compatible native reference product flow must identify the machining service itself before it can be bound.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each unique eligible shaft once at first complete accepted factory release. Exclude duplicate signatures, holds, terminal rejects and incomplete stages. A lot sign-off supports a count only with an unambiguous list of matched shaft keys. |
| custody_net_mass | owner forging, accepted shaft and steel residuals | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use traceable net weights on a consistent steel basis. Subtract packaging or container tare and separate attached non-steel material and entrained liquid where material. Measure the accepted shaft and each applicable residual fate independently. |
| cohort_basis | normalized foreground exchanges | Declared row property | Declared row unit | Use the positive eligible release count N of the same closed cohort, site and declared part configuration. Match each numerator and attributable failed attempt to the cohort and divide once by N. |
| electricity_unit | purchased electricity | Energy | kWh or MJ | Preserve raw interval values and units. Apply 1 kWh = 3.6 MJ when converting. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Workshop custody receipt of a traceable unused near-net steel forging dedicated to a new conventional civil stationary steam-turbine rotor shaft and continuously owned by the customer. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Separately charged factory conversion through the first accepted gate release of the complete dedicated shaft. |
| recursive_input_rule | Keep internal movement, work in progress and pre-acceptance rework inside the service. Link the owner forging as a traceable upstream input in an expanded study without traversing back into the same machining service. |
| upstream_dataset_requirement | Match an upstream steel forging dataset to the actual documented receipt state and link it once in a wider product study. Match utilities, supplies and treatment datasets to their actual delivery or receiving conditions. |
| disclosure | Report fee and ownership evidence, forging and shaft linkage, release point, stage separation, measurement coverage, custody balance, and evidenced waste or discharge destinations. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_order | order applicability | Require the same executed order line to identify continuous customer title across input, work in progress and the accepted shaft, the separate conversion fee and the complete dedicated civil steam-turbine part. A free-issue note alone supports custody only. | unsd-cpc3-2025; unsd-isic4-2811; unsd-cpc3-steam-parts; bhel-rotor-job-2026; hfw-new-shafts |
| b_gate | workshop_finishing | Start at documented custody receipt. Include attributable internal handling, workshop conversion, routine integral acceptance activity and pre-acceptance rework. End at first complete customer acceptance and matched factory release. For a later signature require evidence that it confirms the same completed factory-gate state and isolate all post-gate burdens. | bhel-rotor-job-2026; jrc-ilcd-2010 |
| b_stage | stage and cohort | Exclude prior forging production, independently ordered work, generic roughing, off-site transport, downstream rotor assembly, plant installation and use. Leave the restricted foreground incomplete where an off-scope stage remains inseparable. Follow jobs across reporting intervals to account for earlier work and classify open jobs separately. | unsd-cpc3-2025; bhel-rotor-job-2026; jrc-ilcd-2010 |
| b_outlet | physical custody and outlets | Record returned product, non-waste returns, waste transfers and actual environmental releases according to evidenced condition, recipient and fate. An owner-returned waste transfer remains a waste. Keep captured material distinct from a direct release. Record unresolved disposition explicitly. | jrc-ilcd-2010 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| workshop_finishing | Finish-machining service through first accepted gate release | required | Executed conversion order, continuous purchaser title, dedicated unused forging, and documented complete first acceptance with linked gate release | Account for attributable site conversion and reconcile separate service and physical custody flows | rotor_shaft_service |

### Process: Finish-machining service through first accepted gate release (`workshop_finishing`)

#### Inputs

##### Product flows

###### Customer-owned forging received (`owner_forging`)

Link the delivered unused dedicated forging to the owner issue and the individual shaft key. Retain the actual prior condition and count each net receipt once across reporting periods.

- Selected flow: Near-net steel rotor shaft forging
- Flow property / unit: Mass / kg
- Amount rule: Net attributable receipt mass divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `bhel-rotor-job-2026`; `jrc-ilcd-2010`

###### Purchased grid electricity (`shop_electricity`)

Use this row for confirmed grid supply. Document delivery location and supply tier, and keep other actual electricity sources in their own exchanges.

- Selected flow: Grid electricity delivered to the workshop
- Flow property / unit: Energy / kWh
- Amount rule: Attributable shop grid-meter quantity divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

###### Donaldson Synteq XP polyester-and-glass-fiber mist filter (`mist_filter_synteq_xp`)

Use only for a separately acquired, documented Synteq XP filter installed for mist control serving eligible work. Count the actual as-supplied unit mass. Reconcile its retained service life, cleaned/reused units and shared duty without counting purchase twice.

- Selected flow: Donaldson Synteq XP polyester-and-glass-fiber mist filter
- Flow property / unit: Mass / kg
- Amount rule: Matched attributable net kg divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `donal-wso-mist-filter`

###### Mineral cutting oil when consumed (`neat_cutting_oil`)

Use only when this specific product is issued to the covered service. Track net consumption after returns and stock changes. Identify other actual formulations separately.

- Selected flow: Neat mineral cutting oil
- Flow property / unit: Mass / kg
- Amount rule: Attributable consumed mass divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### First accepted conversion service (`rotor_shaft_service`)

The quantitative reference counts the completed service once for each eligible unique shaft key linked to the gate and fee evidence.

- Selected flow: Contract finish-machining service for one first-accepted new civil steam-turbine rotor shaft
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-2025`; `bhel-rotor-job-2026`; `hfw-new-shafts`

###### Accepted physical shaft released (`accepted_owner_shaft`)

This physical custody transfer retains the same customer's title. The shaft mass supports reconciliation with the original forging and residuals.

- Selected flow: Finished customer-owned steel steam-turbine rotor shaft
- Flow property / unit: Mass / kg
- Amount rule: Total net mass of the accepted shafts at the gate divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-steam-parts`; `bhel-rotor-job-2026`; `jrc-ilcd-2010`

###### Non-waste rejected shaft workpiece returned (`owner_reusable_return`)

Apply only when a signed return and evidenced direct reuse distinguish the returned workpiece from waste. Exclude the item from accepted service count.

- Selected flow: Reusable unfinished steel rotor shaft workpiece
- Flow property / unit: Mass / kg
- Amount rule: Net attributable mass of evidenced reusable workpiece returns divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

##### Waste flows

###### Segregated steel chip waste (`steel_chip_waste`)

Identify the receiving waste route even when the owner arranges it. Measure the net shipment and document the steel share separately if entrained liquid is material.

- Selected flow: Steel machining chips sent as waste
- Flow property / unit: Mass / kg
- Amount rule: Net attributable shipment mass divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

###### Rejected steel shaft workpiece sent as waste (`rejected_steel_workpiece`)

Use for the identifiable terminally rejected physical workpiece with evidenced waste transfer. Keep pending custody stock open until disposition is documented.

- Selected flow: Discarded unfinished steel rotor shaft workpiece
- Flow property / unit: Mass / kg
- Amount rule: Net attributable discarded workpiece mass divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

###### Discarded oil-loaded Synteq XP polyester-and-glass-fiber mist filter (`discarded_synteq_xp`)

Use for an actual independently identified and received used filter waste. Count loaded mass once if the oil leaves within the filter. Count drained liquid separately only if taken off the filter and transferred apart.

- Selected flow: Discarded oil-loaded Synteq XP polyester-and-glass-fiber mist filter
- Flow property / unit: Mass / kg
- Amount rule: Matched attributable net kg divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `donal-wso-mist-filter`

###### Separately collected spent mineral cutting-oil coalescer drainage (`collected_mineral_oil_liquid`)

Use only for confirmed mineral cutting-oil condensate physically collected and received for treatment. Return to the tool sump stays within the circulation ledger. If the drainage is already in the weighed spent sump-oil flow or used filter, count the combined transfer once.

- Selected flow: Separately collected spent mineral cutting-oil coalescer drainage
- Flow property / unit: Mass / kg
- Amount rule: Matched attributable net kg divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `nederman-oil-mist-recovery`

###### Spent mineral cutting oil sent for treatment (`spent_cutting_oil`)

Apply where this specific used liquid crosses to a documented receiver. Separate steel chips and retain the supplier and receiver records for the actual liquid.

- Selected flow: Spent neat mineral cutting oil
- Flow property / unit: Mass / kg
- Amount rule: Net attributable liquid transfer mass divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

##### Elementary flows

###### Evidenced mineral-oil mist emitted to air (`mineral_oil_mist_air`)

Use only with site data identifying this substance, an actual air outlet and attributable emitted mass. Keep captured material in its documented physical waste stream.

- Selected flow: Mineral oil aerosol to ambient air
- Flow property / unit: Mass / kg
- Amount rule: Evidenced attributable emitted mass divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

Add an atomic exchange for each other evidenced purchase, fuel, water input, waste or direct emission that crosses this boundary. Keep the original supplier, metering or destination evidence. Omitted observations require a coverage statement. Record zero or not applicable only with evidence of absence. No public source supports transferable foreground ranges for these rows.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | workshop_finishing | Subdivide by order, shaft and activity where the records allow it. Assign attributable setup, acceptance work, repeated attempts and pre-acceptance rework to their causal cohort. Retain the burden of terminal rejects attributable to a closed cohort with positive accepted output. Keep open work and a standalone zero-output failed order on separate records until their fate and attribution are resolved. | jrc-ilcd-2010 |
| a_shared | pooled meters, supplies and outlets | Remove directly assigned or nested quantities from the applicable source total before sharing the residual. Use a measured causal physical driver for the same interval, such as recorded integrated electrical demand for shared electricity. Include all relevant users and reconcile standby, unmatched and unassigned quantities. A material unexplained remainder limits completeness. | jrc-ilcd-2010 |
| a_material | retained title and residual fates | Record owner property and scrap destinations independently from fee records. Treat the accepted shaft handback as physical custody for allocation. In the wider study, link the owner forging and any treatment once and attach the service burden once to the matched shaft chain. Accept a separate useful co-output only where quality and destination records substantiate it. Apply the declared study allocation method to that evidenced co-output, with sensitivity where material. Avoid automatic allocation by invoice value, scrap receipts or custody mass and automatic recycling credits. | unsd-cpc3-2025; jrc-ilcd-2010 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Keep the following site evidence ledgers as standalone records. Join them on site, order line, forging lot, individual shaft key and closed cohort.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_release | workshop_finishing | service count, title and fee | order, customer issue and acceptance ledger | Order line, actual distinct fee record, owner, forging lot, new condition, parent equipment family and use, part configuration key, shaft key, disposition, gate event, acceptance sign-off and dates | Match the executed contract, fee, material receipt, shaft history and acceptance to the same new complete shaft. Link later signatures to the documented gate state. | item | Every custody receipt, item transition and release | Full closed cohort from receipt records through first accepted release, including attributable earlier attempts | Workshop receipt and release with linked customer acceptance | Count each eligible shaft once and record attribution and disposition for reworked, held or rejected items. | Executed order, fee record, stock issue and custody trace, authenticated acceptance |
| cp_net_mass | workshop_finishing | owner forging, accepted shaft and material fates | weighing and custody ledger | Lot and shaft keys, raw gross weight and actual tare, scale record, common mass conditions, receipts, opening and closing stock, work in progress, returns and net accepted shaft mass | Reconcile calibrated net weights from the same custody records. Distinguish bare steel mass from as-transferred waste mass where other material is present. | kg | Each recorded transfer and custody close | Matched cohort and its prior or later custody links across reporting intervals | Workshop intake, storage and factory-gate transfer | Sum each lot movement once and reconcile primary steel separately from non-steel content. | Scale verification, tare, stock movement, transfer evidence and linked item IDs |
| cp_site_inputs | workshop_finishing | electricity and as-used shop material | site metering and issue ledger | Source, unit, location and supply tier, timestamps, nested and common meters, all users and substantiated share, stock issue, return, change and job link | Retain raw readings and original issue records. Match the intervals and materials to the covered orders and attribute shared quantities using a documented driver. | kWh, MJ or kg as recorded | Each source interval, issue, return and stock close | All eligible activity, attributable failed attempts and the same covered shared intervals | Workshop and source delivery points | Assign direct amounts first and reconcile the remaining shared burden, inventory changes and unattributed amounts. | Meter map and calibration, linked supply invoices, stock and attribution records |
| cp_fates | workshop_finishing | waste transfers and environmental releases | transfer and discharge ledger | Origin, material condition, actual recipient and treatment route, net mass, observed substance and compartment, observation period, quantification limit and uncertainty; collector SKU and stock/installation dates, served duty, capture return, separate receiver, measured pollutant concentration, compatible gas volume and sampling interval, duct return or actual environmental outlet | Match materials to receipt or treatment evidence. For direct releases use attributable site records identifying substance, mass and actual environmental outlet. | kg as recorded, with original monitoring units retained | Each transfer and observation interval | Same cohort or a documented compatible attributable interval | Workshop collection points, gate transfer and actual environmental outlets | Sum measured or supported quantities by separate fate and record held, absent, below quantification and unknown states distinctly. | Receiver record, outlet identification, calibration, date alignment and coverage evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_count | rotor_shaft_service | Count distinct shaft keys with an eligible first complete accepted release. Require positive N for one configuration and site. Record repeats, open jobs and terminal dispositions outside the count and retain the link from attributable failures to the closed cohort. | cp_order_release | Positive N and matched first accepted shaft list | unsd-cpc3-2025; bhel-rotor-job-2026 |
| c_steel_balance | customer steel custody | Compare opening tracked steel plus net received steel with the sum of net accepted shaft steel, non-waste return steel, steel in transferred waste, documented steel loss and closing tracked steel. Keep terminal rejects, recovered fractions and stock in their actual exclusive fates. Record the measured closure difference and its uncertainty. | cp_order_release; cp_net_mass; cp_fates | Net steel balance, separate physical transfer quantities and unresolved difference | jrc-ilcd-2010 |
| c_attribution | electricity, consumables and outlet quantities | For each compatible source interval add traced direct amounts and the residual common quantity multiplied by the evidenced cohort share of all relevant users. Preserve the original total and identify unattributable activity and material differences. | cp_order_release; cp_site_inputs; cp_fates | Cohort numerators and reconciled source totals | jrc-ilcd-2010 |
| c_mist_fates | mist_filter_synteq_xp; discarded_synteq_xp; collected_mineral_oil_liquid; mineral_oil_mist_air | Reconcile actual installed filter article net mass against stock and unused return. Allocate durable and shared filter use against documented total service-period duty. Keep reinstalled reusable filter and recirculated coolant as internal stocks. Reconcile weighed spent filter and collected liquid with receiving fates. For actual ambient oil aerosol use compatible measured kg, or multiply matching mass concentration by gas volume over the same representative period and convert units. Do not infer release from purchase, captured mass or indoor exposure monitoring. Distinguish upstream material and legitimate captured and ambient fates; normalize raw attributed masses once by N. | cp_site_inputs; cp_fates; c_attribution | attributable source and fate kg | donal-wso-mist-filter; nederman-oil-mist-recovery; osha-metalworking-fluids-manual |
| c_normalize | all foreground exchange rows | Divide each attributable numerator for the closed cohort by positive N once. Report one service item with independent physical quantities in their recorded units. Keep the source totals and time-linked stock ledger available for audit. | cp_order_release; cp_net_mass; cp_site_inputs; cp_fates | Per-service-item foreground inventory with traceable source totals | jrc-ilcd-2010 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | order eligibility and gate | Confirm a followed order line with continuous ownership, separately billed processing, unused dedicated forging, conventional civil steam end use and first complete accepted factory release. Separate any downstream or additional contract activity. | Executed order, charge record, issue and item trace, authenticated release and acceptance records |
| dq_cohort | numerators, normalization and stock | Align acceptance count, consumption, failed attempts, net mass, stock changes and outlets to a closed cohort. Retain links across reporting periods and quantify material gaps and associated uncertainty. | Linked cohort report, weighed transfers, interval coverage and source reconciliation |
| dq_fate | waste and environmental releases | Preserve actual waste receiver and treatment condition and evidence for direct releases. Distinguish evidenced absence, below quantification, documented estimates, and missing observations. Report representativeness instead of substituting an unsupported industry average. | Transfer documents, outlet measurements or compatible site estimates, limits and monitoring coverage |
| dq_native | native dataset binding | Verify each applicable flow's identity, flow type, direction and state, property and unit group, and match applicable delivery or receiving conditions to the represented activity. Require distinct service and physical release exchanges. | Direct native object, supporting property and unit-group records, and order or site evidence of route compatibility |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | commercial and physical boundary | Require one order with new dedicated conventional civil steam-turbine shaft, retained customer title, separate conversion charge, completed part and traceable first valid gate release. Treat unknown use, inseparable outside work, incomplete parts and unsupported acceptance as failing qualification for this scope. | unsd-cpc3-2025; unsd-isic4-2811; unsd-cpc3-steam-parts; bhel-rotor-job-2026; hfw-new-shafts |
| v_count | rotor_shaft_service | Validate one declared item reference, one unique linked service row and positive unduplicated cohort count. Verify the same key across issue, conversion, acceptance and release. Deduplicate repeated sign-offs and account for attributable rework and rejects without counting a second service item. | bhel-rotor-job-2026; jrc-ilcd-2010 |
| v_balance | measured custody, attribution and fate | Confirm finite, compatible measured quantities and common-period attribution. Reconcile net steel by exclusive fate, source meter totals and unmatched shares. Report completeness as unresolved for a material unexplained difference or missing material destination. Never infer a direct release from captured mass alone. | jrc-ilcd-2010 |
| v_native | native identity and downstream interpretation | Require a verified count-based service flow, matching exchange identities and destination or provider conditions before declaring a complete linked dataset. Keep unverified rows explicit. Apply comparisons only to compatible stage, configuration, title, gate, allocation and coverage. | unsd-cpc3-2025; jrc-ilcd-2010 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Gate-to-gate paid workshop service linked once to the separate tracing of upstream owner stock and downstream shaft or turbine production. |
| allowed_use | Modeling the matched new civil steam-turbine shaft conversion scope with the declared site, period, configuration and policy for shared burdens. |
| excluded_use | Merchant product footprints, whole-turbine inventories, maintenance or overhaul, plant operation, other turbine families, installation and conclusions on engineering performance. |
| required_metadata | Anonymized order and configuration linkage, retained title and charge basis, origin and new state of forging, site and period, first accepted gate state, native identity status and flow-unit basis. |
| required_quality_disclosure | Cohort count and scope, source representativeness, significant stock, rework and reject accounting, shared drivers, closure and uncertainty, named treatment routes and unresolved gaps. |
| update_trigger | Change to material receipt state, title or fee terms, gate or order scope, site or coverage, allocation driver, waste fate, or evidence and native identifiers affecting linkage. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 482. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Continuing external title, fee-valued conversion, and CPC subclass coverage. |
| unsd-isic4-2811 | official_guidance | UNSD, ISIC Rev. 4, class 2811. https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2811 | Dedicated steam-turbine part manufacture and independent generator and propulsion distinctions. |
| unsd-cpc3-steam-parts | official_guidance | UNSD, CPC Version 3.0, subclass 43153 and its reference to 43141. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/43153 | Physical component family that anchors the eligible shaft without equating physical transfer to service delivery. |
| bhel-rotor-job-2026 | literature | Bharat Heavy Electricals Limited, service request NIT_97851, 17 February 2026. https://tenders.bhel.com/machining-ip-turbine-rotor-bhel-material-4 | Direct purchaser evidence of a separately requested machining service using buyer material. Actual fee, title and acceptance come from the modeled order. |
| hfw-new-shafts | literature | HFW Industries, Power Generation Rebuild & Manufacturing, Manufacture New and FAQ. https://hfwindustries.com/industries/power-energy/ | Direct commercial evidence for manufacture of new turbine shafts with a separate customer-supplied material option. |
| donal-wso-mist-filter | literature | [Donaldson WSO Oil Mist Collector Filter](https://www.donaldson.com/en/products/oil-mist-filters/wso-filters/) | Documents polyester and glass fiber mixed media for WSO as one possible tool mist-control article. |
| nederman-oil-mist-recovery | literature | [Nederman FibreDrain Oil Mist Collection](https://www.nederman.com/en-us/industry-solutions/metalworking/fibredrain-oil-mist-collection) | Describes separate recovered fluid draining into storage or being returned to the machine, requiring actual destination evidence. |
| osha-metalworking-fluids-manual | official_guidance | [OSHA Metalworking Fluids, Mist Collectors](https://www.osha.gov/metalworking-fluids/manual) | Separates capturing return ventilation from true environmental exhaust. Occupational sampling alone does not establish a mass release. |
| baoding-steam-shaft-observation | literature | Dezhou Daily, on-site report on Shandong Baoding Heavy Industry's steam-turbine main rotor shafts. https://m.dezhoudaily.com/dzjj/p/1698495.html | Independent workshop observation of the completed machining stage for a steam-turbine main rotor shaft and reported deliveries to power-station equipment makers. It supplies no same-order evidence of title, charges or a matched gate release. |
| dongfang-rotor-production-2023 | literature | Dongfang Electric Corporation Limited, issuer response concerning private placement, rotor machining item, filed with the Shanghai Stock Exchange, July 2023. https://static.sse.com.cn/stock/disclosure/announcement/c/202307/600875_20230726_OEX1.pdf | Actual rotor processing across power equipment product families. Figures and other product families are outside this method. |
| genyuan-steam-shafts | literature | Zhejiang Genyuan Machinery, manufacturer and product profile. https://www.zjgenyuan.com/ | Corroboration of an established steam-turbine rotor manufacturing activity and listed main-shaft rotor. It supplies no order-level title, fee or scope history. |
| jrc-ilcd-2010 | method_factor | European Commission Joint Research Centre, ILCD Handbook, General Guide for Life Cycle Assessment, Detailed Guidance, 2010. https://publications.jrc.ec.europa.eu/repository/handle/JRC48157 | Attributional boundary, primary foreground evidence, subdivision before allocation, data quality and release disclosure. |
