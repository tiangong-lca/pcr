---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-motorcycles
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Workshop front disc-brake pad replacement for road motorcycles

## 1. Scope and Applicability

This PCR covers a fee-based workshop service that replaces the worn pads of a single front disc brake on a customer-owned road motorcycle with one compatible set for that brake. It starts at documented intake and job authorization, and ends when the same vehicle is accepted and returned after qualifying in-shop functional verification. Service-specific checking, a workshop-powered test bench if used, attributable rework and residuals handling belong to the job. The applicable procedure must allow verification without running the motorcycle's own powertrain or taking it on a road test. Separate stationary and externally powered bench configurations in the data. Use the procedure applicable to the actual motorcycle, market, configuration and workshop. The Honda owner manual and parts catalogue distinguish pad wear and the front pad set from work on the whole brake assembly. The DVSA inspection manual illustrates observable condition and functional evidence. Its statutory criteria and its alternative test routes belong to that inspection context (`honda-cb500f-2019-pads`, `honda-cb500x-parts-catalogue`, `dvsa-motorcycle-brakes`).

The route is a narrower subset of CPC 3.0 `87142`, which includes motorcycle maintenance, repair, body repair and specialized breakdown services. Periodical technical inspection of road vehicles, including motorcycles, belongs to `83444`, even when sold on the same visit. Separate diagnosis-only work, independent inspections, rotor or caliper replacement, hydraulic-system work, pads on a second front disc or rear brake, breakdown services, body work, parts retail, resale refurbishment and motorcycle manufacture. If wider repair or vehicle-powered testing is indispensable to acceptance, the case requires a different documented service profile. The service provider has temporary custody. The customer retains the motorcycle; ownership and custody of replacement parts and removed materials are recorded separately (`unsd-cpc3-motorcycle-services-2025`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-motorcycles |
| classification_refs | CPC 3.0 `87142`, narrower workshop brake-pad service (`unsd-cpc3-motorcycle-services-2025`) |
| covered_products | Fee-based replacement of the worn pad set of one front disc brake on a customer's road motorcycle, with in-shop verification and accepted return |
| excluded_products | Stand-alone diagnosis or statutory inspection, rear or second front disc work, wider brake repair, required road or vehicle-powered tests, breakdown services, parts retail, own-account resale refurbishment and vehicle manufacture |
| representative_product | One accepted replacement job for a declared single-front-disc motorcycle and compatible pad set, with a documented in-shop verification route |
| production_route | Authorized intake and condition record → compatible parts issue and pad replacement → applicable in-shop verification → acceptance and same-vehicle handoff |
| market_state | Completed paid-service scope, including applicable linked warranty rework, at accepted return to the customer |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed workshop replacement of the worn pad set on one front disc brake of a customer-owned road motorcycle |
| How much | One unique accepted service case on one identified motorcycle |
| How well | Document wear as the job trigger, the actual set's compatibility, completion of the applicable in-shop pad-condition and functional checks, any failed or repeated checks, and signed or equivalent return acceptance. Retain the procedure locator, result fields and disposition. |
| How long or cycle | One authorized case from intake through first accepted return, with case-linked rework and residuals reconciled through the stated follow-up and waste-custody cutoffs. No post-return service life is implied. |
| reference_flow_link | `accepted_pad_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted workshop front disc-brake pad replacement service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | case and pseudonymous vehicle identifiers; make / model / model year / market / front-brake configuration; fee or payer and temporary vehicle custody; wear trigger; compatible pad part number / specification / supplier ownership; actual check procedure revision / mode / equipment / result; dates of intake / acceptance / same-vehicle return; linked repeats and warranty follow-up cutoff; workshop / cohort / measurement coverage; fates of removed pads / unused or rejected parts / other residuals |

One `item` denotes one work-order service case and maps one-to-one to the native `Item(s)` unit. The motorcycle may appear at both custody gates with its case identifier. Its entry and return describe the same asset; only the accepted workshop service supplies the declared reference quantity. Keep comparability strata by site, compatible brake configuration, parts-supply arrangement and verification mode.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_accepted_case` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one unique case after documented acceptable verification and return of the same motorcycle. Treat failed attempts, repeats, reopening and attributable warranty work as part of the linked case. Count zero service outputs for open, cancelled, failed or unaccepted cases. |
| `preserve_metered_energy` | electricity inputs | Energy | kWh, MJ | Use calibrated meter differences for matched job and equipment intervals, with 1 kWh = 3.6 MJ when needed. Reconcile parent and submeter readings and standby. Keep powered-bench and workshop allocations traceable by meter boundary. Time, current rating and motor size alone do not establish electricity consumption. |
| `reconcile_material_bases` | pad and residual ledgers | Number of items and net mass | item, kg | Record part-number-specific quantities and package-to-set factors, with installed, returned, held and scrapped fates. Keep removed-pad counts alongside separately tared residual masses. Converting a count to a mass requires a measured or supplier-verified mass for that part and state; a new-set mass cannot substitute for worn-pad mass. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Customer's road motorcycle at authorized workshop intake with worn pads still present on one front disc brake |
| starting_condition_role | foreground_start |
| product_classification_scope | Fee-based workshop pad-set replacement through in-shop verification and documented accepted return of the same vehicle |
| recursive_input_rule | Same-case repeat fitting or testing stays in the original case. A qualifying external service stage needs evidence of scope, energy boundary and case link, with one upstream account for that activity. A required off-site or vehicle-powered test falls outside this profile. |
| upstream_dataset_requirement | Link actual parts and consumables, attributable electricity and applicable inbound delivery once. Link evidenced onward waste transport and treatment from the first receiving gate once. Carry prior motorcycle manufacture and driving in the enclosing vehicle model. |
| disclosure | Report site, custody and fee, acceptance and cohort, verification mode and procedure, specific part supply and fates, meter boundaries, unresolved flows, cutoffs and exclusions. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `intake_authority_gate` | `case_intake`, `verify_return` | Match contract scope, charge or warrantor, pre-service condition and vehicle identity at intake with the final check and return receipt. Segregate customers' vehicle manufacture, routine use, travel to and from the site, and any separate jobs on that vehicle. | `unsd-cpc3-motorcycle-services-2025`; `honda-cb500f-2019-pads` |
| `actual_test_gate` | `verify_return` | Include the actual in-shop verification required for release and every linked repeat. Record the applicable technical reference, equipment, power source, activity interval, result and release decision. If an indispensable road or vehicle-powered test was required, classify the case outside this model. A separately sold statutory inspection remains separately inventoried. | `unsd-cpc3-motorcycle-services-2025`; `dvsa-motorcycle-brakes` |
| `part_supply_once` | `pad_exchange` | Include consumed new sets and directly attributable consumables regardless of whether the customer, workshop or warrantor supplies them. Disclose the input provider and any already linked part or packaging burden. Add separately sourced components or packaging if present. | `honda-cb500x-parts-catalogue` |
| `residual_gate` | `residual_handoff` | Track attributable cleanup, segregation and on-site storage through the first documented receiving party. Maintain the original case or cohort link across delayed collection. Keep actual customer returns, waste transfers and held residuals distinct. Use local classification and treatment evidence and disclose operational scope, including exclusion of fixed workshop and equipment capital. | `ea-vehicle-waste` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `case_intake` | Authorized intake and vehicle custody | required | Every assigned route attempt | Identify customer asset, commercial scope and wear trigger | per reference flow |
| `pad_exchange` | Pad-set exchange and associated workshop energy | required | Covered exchange attempts | Record stock, fitment, directly attributable consumables and bay loads | per reference flow |
| `verify_return` | In-shop verification and accepted return | required | Track attempts and count only accepted returns | Tie check evidence and measured test-equipment energy to case | per reference flow |
| `residual_handoff` | Removed parts and workshop residuals | required | Reconcile fates for covered attempts and cleanup | Track physical returns, segregated waste, stock and receiving evidence | per reference flow |

Record one separate atomic exchange for each observed, applicable additional material, utility, release or waste, with its compatible provider and physical basis. Where an actual stream crosses the gate as a documented waste transfer, its constituent mass is not a direct release. For attributable process emissions outside a captured stream, identify each emitted substance, compartment, amount evidence and coverage gap. Report demonstrated absence separately from missing records. The cards are site-data requirements; external sources do not provide transferable per-job quantities or ranges.

### Process: Authorized intake and vehicle custody (`case_intake`)

#### Inputs

##### Product flows

###### Customer-owned road motorcycle at intake (`motorcycle_in`)

Record the accepted custodial intake by case and pseudonymous vehicle key, with single-front-disc configuration and pads present. Carry the vehicle only as a physical custody transfer; the service model adds no new manufacture of the incoming vehicle.

- Selected flow: Customer-owned road motorcycle at intake
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Count actual custodial intakes in the matched case cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-motorcycle-services-2025`

### Process: Pad-set exchange and associated workshop energy (`pad_exchange`)

#### Inputs

##### Product flows

###### Compatible new front disc-brake pad set (`new_pad_set`)

Record the actual compatible set by part number, supplier, payer, batch where available, quantity and packaging. Distinguish unused returns from sets consumed by eligible attempts or rework. Count consumed rejects if disposed as waste. Keep distinct part specifications in separate inventory records.

- Selected flow: Compatible new front disc-brake pad set
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Reconcile issues, unused returns, stock and net consumed sets for the cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `honda-cb500x-parts-catalogue`

###### Grid electricity for workshop work (`bay_electricity`)

Use metered tools and bay demand plus an evidenced share of relevant shared loads. Scope this row to the reported grid and voltage and exclude intervals or loads already booked to electrically powered verification equipment. Record separately any actual additional supply technology.

- Selected flow: Grid electricity
- Flow property / unit: Energy `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Sum nonoverlapping measured bay loads and supported attributable shared loads.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-protocol-product-standard-2011`

###### Unused cellulose cleaning wipe (`clean_wipe_in`)

Include the dry tared mass or product-specific measured dry mass per wipe used if a cellulose wipe is consumed. Add an actual cleaning formulation separately if used and identify its fate in the release or residual ledger.

- Selected flow: Unused cellulose cleaning wipe
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use measured dry mass or actual recorded count with verified corresponding dry unit mass.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ea-vehicle-waste`

### Process: In-shop verification and accepted return (`verify_return`)

#### Inputs

##### Product flows

###### Grid electricity for powered brake test equipment (`test_electricity`)

If externally powered equipment is used, meter its actual sessions including attributable startup, standby or repeat checks. Retain the device identity, technology and trace to matching cases. Document verified absence of powered equipment in the stationary stratum. Separate electricity sourcing if different from the workshop supply.

- Selected flow: Grid electricity
- Flow property / unit: Energy `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Use nonoverlapping metered verification demand and evidenced shared components.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `dvsa-motorcycle-brakes`

#### Outputs

##### Product flows

###### Accepted workshop front disc-brake pad replacement service (`accepted_pad_service`)

Count once when the reference conditions are satisfied. Link the vehicle and release record, applicable check result, paid scope and any linked follow-up.

- Selected flow: Accepted workshop front disc-brake pad replacement service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-motorcycle-services-2025`; `dvsa-motorcycle-brakes`

###### Customer-owned road motorcycle at return (`motorcycle_out`)

Link to the incoming asset. Record accepted returns and unaccepted returns distinctly in the custody ledger; only accepted cases contribute to the service output. Retain the custody state at the observation cutoff for vehicles still onsite.

- Selected flow: Customer-owned road motorcycle at return
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Count actual vehicle returns in the matched case cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-motorcycle-services-2025`

### Process: Removed parts and workshop residuals (`residual_handoff`)

#### Outputs

##### Product flows

###### Removed front disc-brake pads returned as customer property (`removed_pads_return`)

A documented customer-property return uses case-linked count, tare, receiver and signoff. It carries no displacement credit. When the parts leave in a legally designated waste transfer, use the waste output instead.

- Selected flow: Removed front disc-brake pads returned as customer property
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use net measured mass of returned pads with matching count in the custody record.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ea-vehicle-waste`

##### Waste flows

###### Discarded worn front disc-brake pads (`worn_pad_waste`)

Weigh removed pads sent to waste by evidenced material classification and treatment route. Use distinct exchanges when different waste identities or treatment providers apply. Reconcile temporary stock and collection tickets; retain custody gaps explicitly.

- Selected flow: Discarded worn front disc-brake pads
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use tared net mass transferred, matched to the cohort and separated by actual waste identity and destination.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ea-vehicle-waste`

###### Discarded rejected replacement pad set (`reject_pad_waste`)

Separate scrapped replacement stock from worn originals, conforming unused returns and held items. Link quantities and net weight to the failure or rejection record and disposal receipt.

- Selected flow: Discarded rejected replacement pad set
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use tared net mass of the rejected replacement sets actually transferred as waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ea-vehicle-waste`

###### Used cellulose cleaning wipe with brake residue (`used_wipe_waste`)

If a cellulose wipe is used and discarded, measure its collected net waste mass, with residue included and external container tare removed. Keep the waste status and treatment evidence for the actual contaminated stream.

- Selected flow: Used cellulose cleaning wipe with brake residue
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use tared net mass of segregated wipe waste transferred to the recorded receiver.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ea-vehicle-waste`

###### Waste corrugated pad-set carton (`carton_waste`)

Record corrugated cartons generated by the job separately when observed and disposed. Declare whether their production is included in the linked pad-set supply. Record other packaging materials and actual product or custody returns as distinct flows.

- Selected flow: Waste corrugated pad-set carton
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Weigh segregated corrugated board or use counted cartons multiplied by measured net mass by carton type, reconciled with transfer records.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ea-packaging-waste`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct_first` | Bundled visits, shared tools and test equipment | Subdivide by case and activity. Directly assign issued parts, waste, consumables and metered energy. When a meter spans other work, separate its measured loads where possible. Allocate a remaining eligible shared total only over a documented physical driver for that load, such as metered duty-derived occupied equipment time, including other services in the driver total. Report boundaries, fractions, conservation and material sensitivity. | `ghg-protocol-product-standard-2011` |
| `allocate_attempts` | Linked rework and unaccepted attempts | Assign parts, electricity and residuals from failed attempts, repeat tests and linked callbacks to the original service case. Separately identify unsuccessful in-scope attempts that close without acceptance and include their route losses in the matched site/configuration stratum. Keep open and unrelated workloads separate and disclose all exclusions, pending burdens and late callbacks. |  |
| `allocate_no_recovery_credit` | Vehicle custody, pad returns and residues | The same vehicle and customer property returns are custody transfers and carry no share of service burden as co-products. Link evidenced waste management once and state the downstream recycling convention. A salvage receipt alone supplies no avoided-production credit. | `ea-vehicle-waste` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_intake` | `case_intake` | Eligible job and vehicle custody | Authorized work order | Case key, pseudonymous vehicle key, make/model/year/market, brake configuration, wear trigger and source, authorization, payer and scope lines | Match signed or electronic authorization to custody intake and isolate bundled lines | case | Each candidate job | Published cohort start and end, through each attempted job's intake | Same workshop and configuration | Deduplicate order revisions and map linked attempts to the originating case | Work order, intake record and linkage check |
| `cp_parts` | `pad_exchange` | Compatible parts and consumed ancillary material | Supplier and stock ledger | Part number, compatibility reference and revision, supplier, payer, package factor, issue, fitment, rejects, returns, balances, actual material and net mass | Trace stock issue, supplier evidence and installer closeout; separately record customer-supplied and warranty parts | item, kg | Each issue, fitment, return or disposition | Cohort starts through stated follow-up cutoff | Actual workshop inventory and attributable suppliers | Sum new sets consumed by part and case; keep counted sets, measured masses and unused stock balances separate | Invoice or customer supply receipt, compatibility evidence, stock reconciliation and calibrated scale record when used |
| `cp_bay_meter` | `pad_exchange` | Workshop electricity | Meter, activity and duty log | Circuit, electricity provider and voltage, meter ID and calibration, timestamp, start/end readings, standby, equipment occupation and all concurrent activities | Meter tools or use calibrated submetered circuits, reconcile to parent meter and trace each shared driver | kWh, min | Each metered interval; aggregate over the reporting period | Same case activity windows and complete shared-meter intervals | Identified bay, circuit and workshop | Sum exclusive loads and conserved shares of eligible common loads | Meter trace, coverage, physical allocation basis and meter overlap reconciliation |
| `cp_check` | `verify_return` | Applicable functional verification | Check and instrument record | Case, procedure and revision, verification mode and equipment, checks performed, result fields, units, timestamps, repeat/failure and acceptance decision | Retain the workshop's applicable verification record and instrument evidence for every trial | case, recorded result unit | Each attempt, including repeat verification | From exchange to accepted return and case-linked follow-up | Applicable vehicle configuration and site equipment | Retain result per trial; classify by actual stationary or externally powered bench route | Complete check record, equipment trace and dated release authorization |
| `cp_test_meter` | `verify_return` | Powered verification electricity | Test-device meter log | Device, power source, case/session IDs, intervals, start/end kWh, idle, calibration and overlapping circuit ID | Use a calibrated device meter or isolated meter intervals; document unpowered checks as such | kWh | Each session or isolated group of sessions | Every in-scope original or repeat verification | Actual test equipment and electricity delivery point | Sum nonoverlapping measured and attributable shared test energy | Meter extracts, device/session log and overlap check with bay meter |
| `cp_release` | `verify_return` | Accepted service and vehicle handoff | Release and callback ledger | Case and vehicle IDs, matching check, return timestamp, acceptance, failure or withdrawal, payer, reopening and callback links | Reconcile final closure and customer signoff or equivalent handoff record with intake; preserve late work links | item, case | Each release, failure, reopen or linked callback | Cohort close and disclosed follow-up endpoint | Same paid scope and workshop | Count unique qualifying released cases once and report every non-counting status separately | Matching intake and release identity, final check and reviewed duplicate log |
| `cp_residual` | `residual_handoff` | Removed pads, other wastes and returns | Residual and receiver ledger | Case/lot, stream, part count, gross/tare/net mass, stock, classification, receiver, transfer date and treatment or return evidence | Weigh separately by stream and use matching documented transfer or customer receipt; reconcile delayed collection to residual stock | item, kg | Each removal, stock movement and transfer | In-scope attempts through first receiver handoff or pending-stock cutoff | Workshop and first receiving gate | Sum attributable net mass by physical stream and destination; keep closing untransferred stock separate | Tare and calibration record, transfer note or customer receipt, inventory reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_count` | `accepted_pad_service` | For a fixed eligible cohort, N = the number of distinct origin cases with qualifying final check and first accepted same-vehicle return. Linked repeats or callbacks add zero. A cohort with N = 0 cannot supply a normalized result. | `cp_intake`, `cp_check`, `cp_release` | Accepted unique service count N in item | `unsd-cpc3-motorcycle-services-2025`, `dvsa-motorcycle-brakes` |
| `calc_part_balance` | `new_pad_set`, `reject_pad_waste` | Within each part number and stock boundary, consumed sets = opening eligible stock + issues into the boundary − conforming unused returns − closing stock. Reconcile with mutually exclusive accepted fitment and unrecoverable consumption, including scrap or losses from repeat jobs. Count a set again only when a different set is actually consumed. | `cp_parts`, `cp_release`, `cp_residual` | Net consumed sets by part and case, with separately reconciled waste mass | `honda-cb500x-parts-catalogue` |
| `calc_energy` | `bay_electricity`, `test_electricity` | Use ending minus starting meter readings for each eligible interval. For a measured shared load, multiply its mutually exclusive shared total by the eligible share of the documented physical driver. Sum exclusive and apportioned intervals once. Apply 3.6 MJ per kWh only when needed for the provider link. | `cp_bay_meter`, `cp_check`, `cp_test_meter`, `cp_release` | Reconciled electricity by supply and activity in kWh or MJ | `dvsa-motorcycle-brakes`, `ghg-protocol-product-standard-2011` |
| `calc_residual_balance` | `removed_pads_return`, `worn_pad_waste`, `reject_pad_waste`, `used_wipe_waste`, `carton_waste` | Net transferred mass = gross mass − container tare. Reconcile opening stock + mass received into the residual ledger with documented customer returns, waste transfers and closing stock for each stream. Record changed moisture or contamination basis and measurement discrepancy explicitly. Independently reconcile counts for pad part movements. | `cp_parts`, `cp_residual` | Net kg by distinct stream and actual gate fate, plus separate pending stock | `ea-vehicle-waste`, `ea-packaging-waste` |
| `calc_normalize` | All attributable inventory exchanges | Divide each reconciled cohort quantity by N. Include linked repeat burdens and terminal in-scope failures assigned to the same stratum. Disclose separate workloads, unresolved follow-up and the paired cutoff used for both numerator and denominator. | `cp_intake`, `cp_parts`, `cp_bay_meter`, `cp_check`, `cp_test_meter`, `cp_release`, `cp_residual` | Amount of each atomic exchange per declared reference item | `unsd-cpc3-motorcycle-services-2025` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_case_match` | Cohort and functional output | Each counted case has one origin ID, authorized fee scope, same-vehicle return, documented applicable successful check and one acceptance. Keep open, failed, cancelled, unrelated and reopened cases traceable. | Case crosswalk, acceptance records, status counts and duplicate review |
| `dq_fitment_parts` | Compatibility and supply | Verify the part against the exact configuration. Reconcile who supplied and paid for it, each stock movement and where the upstream burden is accounted for. | Maker or supplier fitment reference, part/stock evidence, provider link and warranty ledger |
| `dq_actual_test` | Verification mode and energy | Evidence the actual test mode, results, power source, boundaries and any repeat. Match calibration and intervals, eliminate nested-meter overlap, and disclose missing coverage or unresolved energy as a gap. | Check report, meter traces, calibration, metering map and shared-load driver evidence |
| `dq_residual_fate` | Removed pads and other waste | Match segregated records to first receiver and applicable local waste classification. Disclose any held lot, unresolved handling path or missing measured mass. | Transfer note, net weighing and tare records, waste classification evidence and stock ledger |
| `dq_scope_cutoff` | Normalization and review | Preserve paired activity, case and residual dates with the follow-up rule and material uncertainty. Report evidence status for each material stream and share, including measured absence or missing evidence. | Cohort flow reconciliation, coverage notes, uncertainty review and separate out-of-scope workload totals |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_reference` | Count, scope and custody | Reject denominator records with no completed check, unresolved vehicle key, incompatible or undocumented pad set, unaccepted return, a duplicate claim, or a required road or vehicle-powered test. Verify N is positive and linked to the matching attempt cohort. | `unsd-cpc3-motorcycle-services-2025`; `honda-cb500x-parts-catalogue`; `dvsa-motorcycle-brakes` |
| `validate_energy` | Electricity and shared loads | Check meter units, nonnegative differences, no overlapping counted intervals, equipment evidence, standby and conserved shared totals. Missing key meter coverage makes the applicable energy result incomplete. | `dvsa-motorcycle-brakes` |
| `validate_material` | Part, custody and residual balances | Verify count and mass on their own bases. Check supply, part movements, fate exclusivity, return and first receiver, and ensure customer vehicle and installed-part burdens are connected only once. | `honda-cb500x-parts-catalogue`; `ea-vehicle-waste` |
| `validate_disclosures` | Dataset interpretation | Report what was checked and any unverified site records, unsupported foreground amounts, unresolved native links and incomplete treatment pathways. Use workshop-specific comparable strata and state restrictions before downstream use. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Candidate foreground workshop-service inventory; eligible for a secondary dataset after review of matched site evidence and compatible providers |
| downstream_use | Operation module for a specified brake-pad maintenance event in a motorcycle lifecycle model, with one linked event and separately declared upstream and downstream responsibility |
| allowed_use | Declared workshop, customer ownership, single-front-disc configuration, part supply, verification mode and cohort with evidence of comparable conditions |
| excluded_use | Motorcycle production, safety certification, statutory test, brake-part product footprint, full brake refurbishment, vehicle use or durability, roadside assistance and road- or vehicle-powered test profiles |
| required_metadata | Reference qualifiers, scope/profile, site/cohort and follow-up cutoff, actual checks, supply datasets, utility and waste boundaries, and linked case evidence |
| required_quality_disclosure | Acceptance, repeat and terminal-failure counts, measured versus shared loads, regional/temporal representativeness, missing flows or ranges, unresolved native linking, allocation and treatment uncertainties |
| update_trigger | Change in brake configuration, parts or payer arrangement, verification power source or procedure, meter/utility setup, residual routing, or evidence for material gaps |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-motorcycle-services-2025` | `official_guidance` | United Nations Statistics Division, [CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), PDF pages 467 and 428 | Motorcycle maintenance and repair scope of `87142` and the separate periodical road-vehicle inspection scope of `83444` |
| `honda-cb500f-2019-pads` | `handbook` | Honda, [2019 CB500F/FA Owner's Manual](https://cdn.powersports.honda.com/documentum/MWOM/ml.remawmom.2019_31mkpb00_cb500f.pdf), printed page 92 | Model-specific evidence for worn brake pads and separate front and rear pad condition; no transferable material or energy values |
| `honda-cb500x-parts-catalogue` | `handbook` | Boon Siew Honda, [CB400XA/CB500X/CB500XA Parts Catalogue](https://boonsiewhonda.com.my/wp-content/uploads/2023/08/CB500XAN-Parts-Catalogue-2022.pdf), frame groups F-12 and F-12-1 | Model-specific front pad-set identity and applicability distinct from a caliper assembly; variant differences, with no adopted part quantity, rate or time default |
| `dvsa-motorcycle-brakes` | `official_guidance` | UK Driver and Vehicle Standards Agency, [MOT inspection manual for motorcycles, section 1: Brakes](https://www.gov.uk/guidance/mot-inspection-manual-for-motorcycles/1-brakes), §§1.1.13 and 1.2 | Observable pad-condition and functional evidence, and equipment-dependent test scope; statutory thresholds and procedures remain specific to their context |
| `ea-vehicle-waste` | `official_guidance` | Environment Agency, [Vehicle and oily wastes: how to classify](https://www.gov.uk/guidance/vehicle-and-oily-wastes-how-to-classify), brake pads and contaminated materials | England example for keeping removed-pad and contaminated wipe fates distinct; use actual local classification and receiving evidence |
| `ea-packaging-waste` | `official_guidance` | Environment Agency and Defra, [Packaging waste and recyclables: how to classify](https://www.gov.uk/guidance/packaging-waste-and-recyclables-how-to-classify), packaging waste and recyclables | England example for segregating actual cardboard packaging waste; document the applicable classification at the site |
| `ghg-protocol-product-standard-2011` | `standard` | WRI and WBCSD, [Product Life Cycle Accounting and Reporting Standard](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard-EReader_041613_0.pdf), chapters 8 and 9 | Basis for collecting direct site activity data, preferring subdivision and justifying physical allocation of measured shared loads |
