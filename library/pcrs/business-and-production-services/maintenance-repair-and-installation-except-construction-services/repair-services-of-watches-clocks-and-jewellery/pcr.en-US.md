---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.repair-services-of-watches-clocks-and-jewellery
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Workshop battery replacement to restore a stopped analog quartz wristwatch

## 1. Scope and Applicability

This method covers a paid workshop repair of an existing customer-owned analog quartz wristwatch stopped by depletion of its primary zinc–silver oxide button cell. The workshop confirms the fault, installs a compatible new primary zinc–silver oxide button cell, records successful timekeeping and documents accepted handback of the same watch. The customer retains title during workshop custody.

CPC 3.0 subclass 87220 includes watch repair and alteration. Corrective cell replacement on an identified stopped wristwatch is one narrower repair route within that subclass. Tissot lists paid light battery replacement separately from a broader partial service. Grand Seiko's service request identifies the individual watch and offers battery replacement with a separately priced water test. Citizen describes approval and payment of repair estimates. These examples support the commercial distinction. Eligibility, test results and burdens come from the actual work order and workshop records. A manufacturer may list different compatible cells by caliber and a low-cell signal on a still-running watch. That signal alone does not qualify as stopped intake. [Sources: `unsd-cpc3-87220`, `tissot-us-watch-service`, `grand-seiko-us-service-request`, `citizen-us-paid-repair`, `grand-seiko-caliber-battery`]

The route excludes standalone battery sales or diagnostics, preemptive cell changes on running watches, clock and jewellery repair, mechanical and smart watches, rechargeable or solar-powered movements, other primary-cell chemistries, leakage or corrosion remediation, movement or other component repairs, comprehensive overhaul, separate water-resistance restoration or certification, watch sales, customer travel, shipping of the watch and subsequent wear. Only authorized and compatible case-back sealing work incidental to the covered replacement can qualify under the conditions in section 5.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.repair-services-of-watches-clocks-and-jewellery |
| classification_refs | CPC 3.0 87220 (narrower) |
| covered_products | Paid bench restoration of timekeeping of an existing stopped customer-owned analog quartz wristwatch through replacement of a confirmed depleted primary zinc–silver oxide button cell |
| excluded_products | Goods sales, preventive changes, other cell chemistries and faults, separate waterproofing and certification, other workshop service routes and watch use after handback |
| representative_product | One accepted battery replacement repair and documented return of the same stopped analog quartz wristwatch with timekeeping restored |
| production_route | Identified workshop intake → depletion and compatible cell confirmed → replacement and scoped bench checks → accepted same-watch handback and tracked residuals |
| market_state | Chargeable corrective repair completed and accepted, with the owner's watch returned |

## 3. Reference Flow

### Functional Unit

| Field | Value |
| --- | --- |
| What | Restore the timekeeping function of one existing stopped customer-owned analog quartz wristwatch through compatible primary zinc–silver oxide button-cell replacement |
| How much | One qualifying completed paid repair episode for one watch |
| How well | Confirm depletion of the removed cell against the applicable documented criterion. Record fitted cell compatibility, observed resumed hand movement and time indication against an identified benchmark over the recorded release-check interval, passing the model-appropriate or agreed shop criterion. Document accepted handback of the same watch after passing every release check applicable to the authorized scope. |
| How long or cycle | One repair episode from workshop intake to valid accepted handback, with attributable residuals tracked to first documented transfer or evidenced closing stock |
| reference_flow_link | `completed_watch_repair` |

### Reference Flow Definition

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed corrective primary button-cell replacement service for an analog quartz wristwatch |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Workshop and cohort dates, distinct episode and protected watch identifier, model or caliber, customer ownership, stopped intake and depletion evidence, removed and fitted cell chemistry and identifiers, authorized service and payment evidence, timekeeping method and measured check results, applicable sealing scope and results, acceptance and same-watch handback, cohort outcomes, electricity basis and residual destinations |

Use the same protected asset key from intake through handback. For watches lacking a usable serial number, retain a unique workshop tag with controlled intake and handback identification evidence. Declare the qualifiers in the dataset or traceable controlled records. The item count represents the completed service; the watch is held and returned under custody.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_watch_repair` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count a unique eligible episode only after a documented passed release check, accepted same-watch handback and matched paid repair record. Count the episode once across all related tickets and rework. |
| `record_cell_and_residuals` | replacement_silver_oxide_cell, waste_silver_oxide_cell, replacement_nbr_gasket, waste_nbr_gasket, pet_blister, paperboard_backer, waste_pet_blister, waste_paperboard_backer | Number of items for cell issue and installation, mass for material quantities | item, kg | Reconcile cell counts in the parts and fate ledgers. Use calibrated, tare-corrected net masses for waste and packaging. Convert grams to kg by dividing by 1,000. Derive mass from counts only with a measured net unit mass matched to the material, item and lot. Keep loose cells separate from pack materials. |
| `measure_bench_electricity` | workshop_grid_electricity | Energy | kWh | Record interval electricity in kWh or derive it from measured average active power in watts multiplied by observed operating minutes and divided by 60,000. Preserve mode-specific loads and retain the meter interval. Convert kWh to MJ with a factor of 3.6 only for a compatible provider that requires MJ. |
| `record_timekeeping` | completed_watch_repair | Elapsed time and comparison result | s | Retain actual start and end timestamps or elapsed seconds, time reference, observed display or instrument results, applicable criterion, pass or fail, and technician sign-off. Record the diagnostic measurement or approved indicator and decision criterion for the old cell. An instantaneous observation that the hands started moving alone is insufficient. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An existing, customer-owned analog quartz wristwatch is identified and received stopped at the workshop. Confirm depletion of the identified primary zinc–silver oxide button cell before assigning the replacement route. |
| starting_condition_role | foreground_start |
| product_classification_scope | Paid workshop restoration of a stopped analog quartz wristwatch by corrective replacement of its depleted primary zinc–silver oxide button cell through documented accepted handback of the same watch |
| recursive_input_rule | The incoming watch is customer property under temporary custody. Include actual replacement parts and uniquely attributable resources once. This workshop profile excludes a fully or partly subcontracted repair with an unverified execution or test boundary and inseparable service bundles. |
| upstream_dataset_requirement | Link documented providers for actual cells, ancillary parts, attributable inbound supplies and packaging, grid electricity and onward residual transport and treatment when the inventory includes those life-cycle stages. Keep packaging embedded in supplier datasets distinct from separately modelled supply. |
| disclosure | Declare workshop gate and geography, work order and paid scope, cell and asset identity, test methods and results, optional sealing stratum, meter and allocation coverage, residual routes and any separate treatment of capital. |

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| `watch_service_gate` | `watch_battery_repair` | Begin at documented intake and include evaluation, compatible cell replacement, scoped bench check, attributable repeated attempts and rework, and handback. Acceptance requires linkage between original watch, chargeable work order, payment or settled invoice, passed timekeeping check and documented release to the owner or authorized recipient. Keep distinct records for declined or otherwise out-of-scope jobs. | unsd-cpc3-87220, tissot-us-watch-service, grand-seiko-us-service-request, citizen-us-paid-repair |
| `sealing_scope` | `watch_battery_repair` | Include case-back closure within the repair. Include new gaskets only where directly required for this authorized work, verified compatible and materially identified. This profile provides a row for a documented nitrile rubber case-back gasket. An actual dry case seal check is included only if agreed as incidental, compatible with the case, measured and required for this release. Retain the procedure ID, instrument, outcome and power evidence, and distinguish these jobs from basic timekeeping-only jobs. Exclude wet tests, wider seal restoration, separate warranties and unresolved bundled work. A bench check gives evidence only for the stated check conditions. | tissot-us-watch-service, grand-seiko-us-service-request |
| `watch_and_transport` | `watch_battery_repair` | Exclude prior manufacture and use of the existing watch and old cell, customer travel, inbound and outbound shipping of the watch, post-release use, future repairs and retirement. Include actual replacement parts even when furnished by the customer. Record relevant input-supply transport, packing and waste transfer; disclose their coverage and model any included linked burdens once. Keep capital treatment explicit and separately disclosed. | unsd-cpc3-87220, ghg-product-inventory |
| `residual_custody` | waste_silver_oxide_cell, waste_nbr_gasket, waste_pet_blister, waste_paperboard_backer | Include attributable site segregation and first transfer or evidenced closing stock. Classify each removed and consumed trial cell by actual chemistry, condition and custody. Use the local applicable management requirements and obtain the actual recipient and next route. A customer return, supplier return, pending stock and documented waste receipt are distinct outcomes. Routing evidence for a collector establishes custody; claim final treatment only with treatment evidence. Record a coverage gap where fate is unverified. | epa-used-batteries, epa-universal-waste |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| watch_battery_repair | Workshop battery replacement, checks and same-watch handback | required | Observed bench cohort with eligible stopped watches confirmed by depletion, verified actual cell compatibility, repair work orders, completed check and accepted handback records, and terminal outcomes for related attempts | foreground_production | per reference flow |

### Process: Workshop battery replacement, checks and same-watch handback (`watch_battery_repair`)

Represent each other evidenced, attributable site input or release as its own atomic exchange, with a documented identity, unit, provider or fate and measurement basis. Include separately attributable waste-handling consumables and alternative bench power sources when observed. Mark actual coverage gaps explicitly.

#### Inputs

##### Product flows

###### Compatible new primary zinc–silver oxide button cell (`replacement_silver_oxide_cell`)

Identify the actual part and lot and substantiate compatibility with the documented model or caliber. Link the cell production provider and declare whether the supplier dataset includes packaging.

- Selected flow: Primary zinc–silver oxide button cell for an analog quartz wristwatch
- Flow property / unit: Number of items / item
- Amount rule: Count net new cells consumed in the matched cohort, including fitted, failed and discarded trial cells while excluding unused cells returned to stock.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `maxell-silver-oxide-watch-cell`, `tissot-us-watch-service`

###### Attributable workshop grid electricity (`workshop_grid_electricity`)

Track measured powered diagnosis, timekeeping checks and any agreed dry case seal check in a test subtotal, including repetitions. Record evidenced absence of powered checks separately from missing readings and account for actual workshop electricity independently.

- Selected flow: Low-voltage workshop grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum direct test and non-test kWh plus the supported residual meter allocation once, including the matched burden of eligible attempts.
- Value mode: Calculated from foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-inventory`

###### Nitrile rubber case-back gasket (`replacement_nbr_gasket`)

Include a new gasket only if the authorized repair required one and the part records confirm the specified nitrile elastomer and fit. Record gasket reuse through custody rather than as new material.

- Selected flow: Nitrile rubber wristwatch case-back gasket
- Flow property / unit: Mass / kg
- Amount rule: Measure net mass of new compatible nitrile rubber gaskets consumed, including attributable failed attempts.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `tissot-us-watch-service`, `ghg-product-inventory`

###### PET blister shell for cell supply (`pet_blister`)

Apply where actual packaging records verify an identifiable PET blister shell whose supply is separately modelled. A blister format alone gives no material identification.

- Selected flow: PET blister shell for a watch button cell
- Flow property / unit: Mass / kg
- Amount rule: Measure attributable net PET shell mass outside the linked cell-supply package scope.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `maxell-silver-oxide-watch-cell`, `ghg-product-inventory`

###### Paperboard backer for cell supply (`paperboard_backer`)

Apply where the actual backing card is identified as separable paperboard and its supply is separately modelled. Subdivide supplier inputs and quantify any other observed packaging as separately identified exchanges.

- Selected flow: Paperboard backer for a watch button cell
- Flow property / unit: Mass / kg
- Amount rule: Measure attributable net paperboard mass outside the linked cell-supply package scope.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-inventory`

#### Outputs

##### Product flows

###### Accepted completed watch repair (`completed_watch_repair`)

Release of the same identified customer watch with documented restoration of the scoped timekeeping function and accepted handback establishes the service output.

- Selected flow: Completed corrective primary button-cell replacement service for an analog quartz wristwatch
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-87220`, `grand-seiko-us-service-request`, `citizen-us-paid-repair`

##### Waste flows

###### Discarded primary zinc–silver oxide button cell (`waste_silver_oxide_cell`)

Track owner-origin depleted cells and newly consumed unsuccessful trial cells in distinct subledgers. Use this exchange for the represented waste stream only with actual chemistry, condition and compatible receiving route established. Split the exchange if the observed condition or treatment requires a different flow or provider.

- Selected flow: Waste primary zinc–silver oxide button cell
- Flow property / unit: Mass / kg
- Amount rule: Determine net mass of the identified cohort's discarded cells by measured stream and route, reconciling counts, transfer and stock. Keep documented non-waste returns in custody records.
- Value mode: Calculated from foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-used-batteries`, `epa-universal-waste`

###### Discarded nitrile rubber case-back gasket (`waste_nbr_gasket`)

Record a removed or consumed discarded gasket in this row if the material is verified and the actual route is documented. Report separately any other gasket chemistry or unresolved removed material.

- Selected flow: Waste nitrile rubber wristwatch case-back gasket
- Flow property / unit: Mass / kg
- Amount rule: Measure net discarded nitrile rubber gasket mass and tie it to the applicable repair records and receiving route.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-inventory`

###### Discarded PET cell blister shell (`waste_pet_blister`)

Track verified PET packaging waste generated at the workshop even when the input packaging burden was embedded in a supplier dataset. Document actual fate.

- Selected flow: Waste PET blister shell from a watch button cell
- Flow property / unit: Mass / kg
- Amount rule: Measure net discarded PET shell mass by actual route after removing reusable or returned shells from discard.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-inventory`

###### Discarded paperboard cell backer (`waste_paperboard_backer`)

Track verified paperboard packaging waste generated at the workshop including the portion whose supply is embedded in the linked cell dataset. Retain custody for reused or returned stock.

- Selected flow: Waste paperboard backer from a watch button cell
- Flow property / unit: Mass / kg
- Amount rule: Measure net discarded paperboard backer mass by actual receiving route.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-inventory`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| `episode_subdivision` | `watch_battery_repair` | Assign measured parts, utility, check and residual records to the actual episode first. Separate non-qualifying jobs and other independently traceable tasks. Carry all failed replacement attempts, closure checks and associated rework of the same episode through final closure. A later intake on the same watch starts a new eligible episode only with a separately authorized repair and evidence of a distinct new depletion after valid earlier handback. In a closed intake cohort include attributable work of eligible attempted replacement episodes that terminate without accepted return in the numerator, with zero service count for those episodes and their loads separately disclosed. | ghg-product-inventory, unsd-cpc3-87220 |
| `shared_bench_pool` | `workshop_grid_electricity` | Deduct direct metered loads already assigned to any user from the same meter interval before sharing the remainder. Use measured causal drivers for the remaining load, such as recorded energized bench minutes for a proved shared bench load. Include all actual driver users and any supported idle or non-repair share. Report unresolved residual electricity as a gap. Use repair prices only to establish the paid scope. | ghg-product-inventory |
| `custody_and_recovery` | completed_watch_repair, waste_silver_oxide_cell, waste_nbr_gasket, waste_pet_blister, waste_paperboard_backer | Attribute workshop burdens to the service. The owner's returned watch, documented customer or supplier returns and workshop waste do not create co-product output. Track any recovery route physically and connect actual verified treatment in a declared life-cycle model. Treat recovered material substitution, avoided manufacture and longer useful life as separate scenarios that require their own evidence. | ghg-product-inventory, epa-used-batteries, epa-universal-waste |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Use these standalone site ledgers for data collection. Formal exchange links require compatible verified flow identities.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_watch_episode | watch_battery_repair | Work order, diagnosis and same-watch release | Work order and custody ledger | Episode and related ticket IDs, protected asset tag or serial, model or caliber, title and intake status, removed cell ID and chemistry, depletion evidence and criterion, authorization and settlement record, acceptance, recipient and release status and time | Cross-check order, fault finding, technician release, identified owner or authorized recipient receipt and paid invoice. Link repeat ticket or reopened return to the original episode when attributable to the same repair. Track declined, ineligible, open, failed and accepted outcomes. | item | Every intake, attempt, closure and related reopening | Declared intake window followed through terminal closure, with attributable later corrections flagged for restatement | Identified workshop and controlled release records | Count unique accepted eligible episodes and reconcile all cohort outcomes | Protected serial or tag crosswalk, matched receipt and settled invoice, versioned status history |
| cp_watch_check | watch_battery_repair | Release test and scoped sealing | Bench check record | Episode and attempt ID, device and method, start and end time, time benchmark and observed indication, applicable criterion and result, case-back sealing scope, optional dry test readings and relevant instrument evidence | Match measured timekeeping observations and separately recorded applicable seal evidence to the same identified watch and attempt. Document the release criterion used, sign-off and any failed check. | s, actual instrument unit | Every diagnostic and release attempt | From intake first check through final closure and attributable rework | Actual bench and declared equipment | Retain all results and identify the passing check that supports final handback | Dated observation or test sheet, criterion version, appropriate equipment verification |
| cp_watch_parts | watch_battery_repair | New cells, optional gasket and packaging | Issue and mass ledger | Episode or interval, fitted and trial lot and part IDs, compatibility reference, chemistry, issue and return counts, gasket material, unpackaged and packaging mass by material, tare, supplier boundary | Reconcile purchasing and stock with actual issue, fitting, rejected parts and unused returns. Use calibrated direct net weighing or a matched measured unit mass and authenticated material or supplier data. | item, kg | Every issue, return, packaging batch and relevant stock take | Matched cohort, with opening and closing stocks for shared lots | Workshop stock and verified input suppliers | Keep consumed cell counts and attributable distinct material masses before normalization | Part invoices, cell markings, caliber compatibility evidence, measured net mass and stock records |
| cp_watch_power | watch_battery_repair | Bench checks and shared site electricity | Electricity use log | Episode and meter, device and supply, time stamps, metered kWh or measured active watts and runtime, test and non-test subtotals, matching all-user driver data, evidence of absent powered test | Measure direct consumption or use observed active-power and duration pairs; reconcile to the facility meter and all relevant users. Record power source and test profiles. Keep documented unpowered checks distinct from missing, below-resolution or differently supplied readings. | W, min, kWh | Each powered attempt, meter window and relevant equipment mode | Complete matched work windows and facility intervals | Identified workshop grid and declared bench devices | Sum matched and allocated kWh before normalization with no overlap | Calibration or measurement resolution, test log, allocations, meter reconciliation and provider evidence |
| cp_watch_fate | watch_battery_repair | Used cells, discarded gasket and packaging | Residual custody and weighing ledger | Episode or batch, material, cell chemistry and old or trial origin, damage state, count, net mass and tare, opening and closing stock, return or waste status, receiver, date, transfer and treatment evidence | Record each item or batch crossing the custody gate. Reconcile confirmed spent and trial cells against fitting records and keep returned parts apart from documented waste deliveries. Follow batch movements and preserve unconfirmed routes explicitly. | item, kg | Each removal, stock movement, return and transfer | Attributable generation through first transfer or supported closing stock | Workshop and actual receiving organizations | Sum by isolated material, chemistry, condition and fate before normalization | Scale and custody records, dated receipts, receiver and treatment evidence when claimed |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_watch_cohort` | all inventory rows | Select attempted replacements on an authorized priced repair order with confirmed in-scope intake, within the declared intake window and completed follow-up. Retain the number N of unique qualifying paid accepted handbacks. Divide each corresponding cohort exchange total by positive N. Carry all attributable activity of those episodes across reporting periods and include the measured burden of eligible terminal failures in the numerator. Exclude and separately disclose non-qualifying jobs. Defer a final profile while eligible attempts are open and restate any original cohort whose handback is invalidated by linked reopening. | cp_watch_episode, cp_watch_check, cp_watch_parts, cp_watch_power, cp_watch_fate | Physical exchange quantity per reference flow | ghg-product-inventory |
| `combine_bench_electricity` | workshop_grid_electricity | Sum direct diagnosis and check energy, direct non-test energy and the allocated residual from matching meter windows. For one measured device mode, kWh equals measured W multiplied by observed min and divided by 60,000. Apply the cohort driver share to only the unassigned physical meter pool. | cp_watch_check, cp_watch_power | Cohort-attributable kWh and test subtotal | ghg-product-inventory |
| `balance_watch_parts` | replacement_silver_oxide_cell, replacement_nbr_gasket, waste_silver_oxide_cell, waste_nbr_gasket | Reconcile new issues to fitted items, failed trials disposed or still held, and unused returns. Independently reconcile old asset-origin cells and gaskets to documented return, waste transfer or closing custody. For a segregated waste batch, generation equals documented transfers plus closing stock minus opening stock, after deducting unrelated additions. Compare the two cell-origin subledgers with aggregate mass. | cp_watch_episode, cp_watch_parts, cp_watch_fate | Net consumed part counts or mass and measured waste by material and route | maxell-silver-oxide-watch-cell, epa-used-batteries, epa-universal-waste |
| `balance_watch_packaging` | pet_blister, paperboard_backer, waste_pet_blister, waste_paperboard_backer | Assign unpacked packaging by component, supply boundary and matching issue lot. Allocate shared shipment or pack mass by a measured component or pack share justified for that lot. Reconcile packaging mass as discarded, reused, returned or held. Track embedded input packaging burdens once and measure each actual workshop discard independently. | cp_watch_parts, cp_watch_fate | Attributable input kg by material and waste kg by actual route | ghg-product-inventory |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_watch_identity | completed_watch_repair | Require paid scope, original custody key, stopped intake with confirmed depleted cell, actual compatible replacement, recorded acceptable timekeeping, applicable seal result and accepted same-watch handback. An invoice or a repairer's tariff alone establishes no completed service. | cp_watch_episode, cp_watch_check, cp_watch_parts |
| dq_watch_energy | workshop_grid_electricity | Demonstrate matching measurement windows and electricity provider, actual draw, repeat checks and physical allocation. Explain an evidenced absent powered test, missing readings, estimates or loads below meter resolution distinctly. | cp_watch_check, cp_watch_power |
| dq_watch_fate | waste_silver_oxide_cell, waste_nbr_gasket, waste_pet_blister, waste_paperboard_backer | Track actual chemistry or material and removed, failed, held, returned and wasted amounts. Preserve tare and recipient evidence. Classify unresolved downstream fates as gaps in connected inventory coverage. | cp_watch_parts, cp_watch_fate |
| dq_watch_cohort | all inventory rows | Reconcile all outcomes for the intake cohort and report failed, reworked, excluded and open counts and background linking gaps. Separate materially different cell types, procedures, dry test scope, site energy or treatment regimes. Use identified site records for amounts; this method supplies no default rate, quantity range or benefit. | cp_watch_episode, cp_watch_check, cp_watch_parts, cp_watch_power, cp_watch_fate |

## 9. Validation Rules

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_watch_release` | `completed_watch_repair` | Confirm one unique eligible paid episode and same original owner watch at both gates. Trace confirmed old-cell depletion, compatibility and fitted cell, recorded observed timekeeping against the applicable criterion, any applicable dry seal result and accepted handback. Reject retail cell sale, stopped watches with other faults, unsupported repair claims and duplicate or invalidated release records. | unsd-cpc3-87220, tissot-us-watch-service, grand-seiko-us-service-request, citizen-us-paid-repair, grand-seiko-caliber-battery, maxell-silver-oxide-watch-cell |
| `validate_watch_cohort` | all inventory rows | Verify positive N and a closed matched intake cohort, that eligible failed and reworked episode loads reconcile, and that service counts and electricity, part and fate records use compatible windows. Verify shared-load denominators cover actual meter users and that test energy enters once. Document missing coverage or inconsistent balances. | ghg-product-inventory |
| `validate_watch_custody` | replacement_silver_oxide_cell, replacement_nbr_gasket, pet_blister, paperboard_backer, waste_silver_oxide_cell, waste_nbr_gasket, waste_pet_blister, waste_paperboard_backer | Check the measured quantities, packaging and part custody balances, actual discarded amounts, materials, gate and receiver evidence. Distinguish used cells and failed new trial cells and verify their chemistry and route. Verify compatible flow identities and provider links before claiming completeness. | maxell-silver-oxide-watch-cell, epa-used-batteries, epa-universal-waste, ghg-product-inventory |
| `validate_watch_claims` | `watch_battery_repair` | Report checks performed and evidence gaps. Restrict results to the scoped observed service, applicable check and actual release. Incomplete checked coverage precludes a complete linked dataset claim. Waterproofness, guaranteed timekeeping duration, replacement interval, improved lifespan and avoided production require separately defined evidence and scope. | tissot-us-watch-service, grand-seiko-us-service-request, ghg-product-inventory |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Use as a repair-service input for one observed analog quartz wristwatch maintenance scenario with a compatible confirmed-depletion route and service gate. |
| allowed_use | One scoped paid corrective zinc–silver oxide button-cell replacement episode with matching model class, release criteria, sealing stratum, site electricity and actual fate assumptions. |
| excluded_use | Whole CPC subclass, preemptive cell change, cell or watch manufacture, other chemistries, waterproof certification, operational watch use, default repair frequency, avoided production claims and useful-life benefit. |
| required_metadata | Reference qualifiers, full matched-cohort outcomes, method variants, measurement and allocation windows, verified flow and provider links, declared site and period, receiving route and separate coverage of onward treatment or capital. |
| required_quality_disclosure | Site, period and check representativeness, evidence completeness and traceable gaps, quantity uncertainty, measured versus allocated shares, checked and excluded scopes and actual or unresolved waste destinations. |
| update_trigger | Change in accepted watch category, cell chemistry or compatible part class, test or sealing scope, ownership and handback gate, collection or electricity pooling method, input packaging or waste route. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-87220 | official_guidance | UN Statistics Division, Central Product Classification Version 3.0 Explanatory Notes, 30 June 2025, printed p. 470, subclass 87220. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Official class includes watch repair and alteration; supports the narrower corrective repair route. |
| tissot-us-watch-service | handbook | Tissot US, Service Prices, Quartz and Types of Maintenance Services. https://www.tissotwatches.com/en-us/service-prices | Paid quartz light-service battery replacement and distinction from wider gasket and water-resistance maintenance. |
| grand-seiko-us-service-request | handbook | Grand Seiko Service USA, Start a Service Request, Add Your Watch and Battery Replacement. https://grandseikoserviceusa.com/start-request/ | Model, case-back and individual serial evidence, identifiable paid battery service and separately listed water test. Supplies no default test for this PCR. |
| citizen-us-paid-repair | handbook | Citizen US, Parts & Services, Service & Repair. https://www.citizenwatch.com/us/en/parts-and-services | Inspection, estimate authorization and payment for actual repair work. |
| grand-seiko-caliber-battery | handbook | Grand Seiko, Quartz Watch Instructions, Battery. https://www.grand-seiko.com/instructions/html/GS_9F_en/BONDSYgghcatbi | Model-specific compatible cell identification and distinction between a near-depletion indication and stopped intake. |
| maxell-silver-oxide-watch-cell | handbook | Maxell Europe, SR920SW (371) technical product information. https://www.maxell.eu/product/sr920sw-371-10-pcs/ | Primary zinc–silver oxide cell chemistry, quartz-watch application and example blister form. Actual compatible part, mass and packaging materials come from workshop evidence. |
| epa-used-batteries | official_guidance | US Environmental Protection Agency, Used Household Batteries, Single-Use Batteries. https://www.epa.gov/recycle/used-household-batteries | Chemistry-dependent routing and specialized collection as context. Use applicable workshop rules and evidenced local fate. |
| epa-universal-waste | official_guidance | US Environmental Protection Agency, Universal Waste, Batteries. https://www.epa.gov/hw/universal-waste | Example commercial management framework for covered waste batteries. Apply actual jurisdiction and receiving evidence. |
| ghg-product-inventory | standard | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 8 and 9. https://ghgprotocol.org/product-standard | Foreground data quality, subdivision, causal physical allocation and treatment of recovery separately from the inventory claim. |
