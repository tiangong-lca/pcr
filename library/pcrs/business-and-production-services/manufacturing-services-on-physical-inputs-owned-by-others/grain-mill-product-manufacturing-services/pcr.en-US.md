---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.grain-mill-product-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll dry roller milling of common wheat into bulk refined flour

## 1. Scope and Applicability

Use this PCR for fee-based, gate-to-gate processing of customer-owned, precleaned food-grade common wheat (Triticum aestivum) into unfortified refined wheat flour dispatched in bulk. The contract covers intake, dry final cleaning, water tempering, electrically driven roller milling and separation, on-site holding, and bulk handover. The customer retains title to the grain and useful fractions, including flour, bran and any separately released middlings. Record the disposition of every fraction removed from the lot. The mill supplies and accounts for the conversion service. The official classification basis for the outsourced service is described in `unsd-cpc3-manufacturing-services-2025`. The mill operations are adapted from `epa-ap42-flour-milling-2003`.

Exclude milling in which the operator buys the grain or takes title to a useful fraction as payment, and standalone cleaning, storage, or packing contracts. Exclude wholemeal flour, durum semolina, mixed-grain flour, wet milling, fortification, bleaching and bagging. The covered line uses grid electricity and supplied potable water, with dry cleaning of grain and equipment and no on-site process fuel combustion.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.grain-mill-product-manufacturing-services |
| classification_refs | CPC 3.0 `88161`, narrower scope within grain mill product manufacturing services (`unsd-cpc3-manufacturing-services-2025`) |
| covered_products | Completed dry roller milling service for customer-owned common wheat, with bulk refined flour accepted at the mill gate |
| excluded_products | Operator-owned flour manufacturing, contracts transferring a useful fraction to the mill as payment, and the grain types, routes and finishing services excluded in section 1 |
| representative_product | Fee-based conversion of precleaned common wheat into bulk refined flour with customer custody transfers reconciled by lot |
| production_route | Dry final cleaning, potable-water tempering, roller breaking and reduction, sifting and purification, dry holding and bulk loading |
| market_state | Completed conversion service at the mill gate, evidenced by the customer's acceptance of the bulk flour and documented disposition of all separated fractions |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed fee-based dry roller milling service for customer-owned common wheat |
| How much | Completed service per 1 kg of received processing-lot dry matter at accepted intake, including incoming impurities, net of material returned unprocessed |
| How well | The bulk unfortified refined flour meets the contract's flour grade and acceptance criteria, with separately reconciled fractions and residues |
| How long or cycle | One traceable lot or campaign from intake to accepted handover, including lot-attributable holding, start-up, run-out and rework |
| reference_flow_link | `toll_milling_service_out` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll dry roller milling service for common wheat |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | customer title to wheat and useful outputs; fee-based contract and its operations; common-wheat intake grade; intake-lot moisture and incoming impurity basis; roller and dry-cleaning route; unfortified bulk refined flour grade and acceptance criteria; mill gate and campaign coverage; received processing-lot dry matter basis including impurities and deducting unprocessed returns; useful-fraction and residue destinations; responsibility for utilities and residue treatment |

The kg denotes received processing-lot dry matter as defined by `reference_throughput` and calculated by `dry_throughput`. Flour, bran, and any externally released middlings retain their independently measured masses. Record the required qualifiers in the foreground metadata, process notes or reference-flow comment.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_throughput` | completed service reference and inventory | Mass | kg | Use 1 kg reference flow per 1 kg of received processing-lot dry matter. Weigh accepted lots net of tare and measure their moisture before final cleaning and tempering. Include all incoming dry solids in the accepted lots, including impurities later removed during cleaning. Exclude loads rejected at intake and deduct the dry solids, including impurities, of any portion returned before processing. Exclude added tempering water and count each received quantity once. |
| `moisture_basis` | intake lots, flour, fractions, residues and stock changes | Mass | kg; wet-basis moisture fraction | Pair each net wet mass with a representative wet-basis moisture fraction for the same material. Calculate dry solids as net wet mass multiplied by one minus that fraction. If only grain moisture is measured, use separately measured constituent masses and moisture for mixed intake and unprocessed returns. Use documented dry mass for demonstrably dry inorganic material. Include added tempering water only in the wet and water balances. |
| `meter_basis` | electricity and tempering water | Energy or mass | kWh or kg | Preserve unrounded meter readings and original units. For a volumetric water meter convert to mass using a documented density and temperature basis. Retain electricity in kWh or convert using 1 kWh = 3.6 MJ. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Customer's precleaned, food-grade common wheat accepted at the mill intake before final dry cleaning and water tempering |
| starting_condition_role | Physical custody input with prior wheat production, precleaning, storage and off-site transport accounted for by the customer |
| product_classification_scope | Outsourced toll dry roller milling for a fee, with customer title to grain and useful outputs. The flour and separated useful fractions are material handovers alongside the completed service. |
| recursive_input_rule | Keep same-lot returns to earlier milling stages inside the service boundary. The purchased service is linked once by the customer. An additional dataset covering any of the same mill operations would duplicate that link. |
| upstream_dataset_requirement | Link grid electricity, supplied water and actual service-attributable residue transport and treatment once, in the party model that accounts for each activity. Keep customer-owned wheat supply and transport in the customer's material chain. |
| disclosure | Provide the exact intake and dispatch points, contract responsibilities, energy and water meter coverage, mass balance, destinations and treatment responsibility, and any excluded activities or material data gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_contract` | eligibility and start/end | Verify title from the tolling agreement and separate the service invoice from the goods. Open the lot at accepted intake and close it at bulk flour handover and documented fraction or waste transfer. Exclude grain production, off-site inbound and onward goods transport, baking and flour use. | `unsd-cpc3-manufacturing-services-2025`; `eu-pef-method-2021` |
| `boundary_site` | on-site operations | Include attributable wheat unloading and holding, final dry cleaning, water tempering, break and reduction rollers, separation, conveying, aspiration and filters, lot-related start-up, idle, run-out and rework, holding and bulk loading. Include releases at their actual source and residue management once according to responsibility. | `epa-ap42-flour-milling-2003`; `eu-pef-method-2021` |
| `boundary_custody` | interface with customer | Maintain physical amounts for the custody ledger even when no material supplier links are made in the service model. Use custody records as separate balance evidence if a modelling format would connect these exchanges to upstream production or generate separate goods burdens. At the interface reconcile measured transfers, utility providers and treatment links; count each activity exactly once across the service and the customer's goods model. | `unsd-cpc3-manufacturing-services-2025`; `eu-pef-method-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `intake_cleaning` | Intake and final dry cleaning | required | Every covered lot | grain custody and screenings | kg wet mass and kg dry matter of accepted intake lots, including impurities |
| `tempering` | Water tempering | required | Every covered lot | grain conditioning | kg tempered grain released to first break |
| `milling_sieving` | Roller milling and separation | required | Every covered lot | staged grinding, sifting and purification | kg flour and separately measured fractions |
| `bulk_handover` | Bulk handover and service completion | required | Every covered lot | closed customer custody and service acceptance | 1 kg reference flow |
| `shared_operations` | Attributable utilities and air control | required | Every covered lot | meter attribution and deduplicated controlled releases | 1 kg reference flow |

Internal clean wheat, tempered grain, flour to the dispatch silo and any reused middlings or captured flour dust are recorded in the operating ledger by process and lot where needed for stock reconciliation. Record measured internal transfers when modelling separate stages, and cancel them when consolidating the service inventory. The flow cards below cover recorded gate exchanges. Add a separate, specific exchange for any other measured material stream or applicable emission with evidence of quantity, destination or compartment, and its collection method. If a reported particulate series contains overlapping size fractions, only use separately documented, non-overlapping elementary quantities for impact accounting.

### Process: Intake and final dry cleaning (`intake_cleaning`)

#### Inputs

##### Product flows

###### Customer grain intake (`accepted_common_wheat`)

Weigh the accepted customer lot including incoming impurities before final cleaning. Retain the moisture basis for the full lot and reconcile unprocessed returns separately.

- Selected flow: Precleaned common wheat
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-ap42-flour-milling-2003`

#### Outputs

##### Product flows

###### Unprocessed customer wheat returned (`unprocessed_wheat_return`)

Weigh and measure moisture separately for any portion of accepted intake returned before processing. Deduct its full dry mass, including impurities in that portion, in `dry_throughput`.

- Selected flow: Unprocessed precleaned common wheat
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-manufacturing-services-2025`

##### Waste flows

###### Grain screenings for treatment (`discarded_grain_screenings`)

Weigh the organic screenings stream when sent to waste treatment. Where a separately verified use exists, document it as a distinct customer handover.

- Selected flow: Dry wheat screenings sent to waste treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-ap42-flour-milling-2003`

###### Stones from the destoner (`discarded_stones`)

If collected separately, weigh the destoner reject and document its treatment route.

- Selected flow: Stone waste from wheat cleaning
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-ap42-flour-milling-2003`

###### Ferrous debris from magnetic separation (`discarded_ferrous_metal`)

If collected separately, weigh the magnetic reject and document its actual treatment or recycling route.

- Selected flow: Ferrous metal waste from wheat cleaning
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-ap42-flour-milling-2003`

### Process: Water tempering (`tempering`)

#### Inputs

##### Product flows

###### Supplied potable water for tempering (`potable_tempering_water`)

Use attributable dose or submeter records. Measure only water added to the process; moisture already in the grain is part of the grain balance.

- Selected flow: Potable water
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-ap42-flour-milling-2003`

#### Outputs

##### Elementary flows

###### Water evaporated to air (`process_water_evaporation`)

Where supported by moisture, dosing and stock records, quantify atmospheric water loss across the covered process. Report this as a water-balance estimate with the uncertainty and discharge compartment; use an explicit elementary exchange where the selected method requires it.

- Selected flow: Water vapor to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable calculated amount per 1 kg reference flow.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-ap42-flour-milling-2003`

### Process: Roller milling and separation (`milling_sieving`)

#### Outputs

##### Product flows

###### Wheat bran released for use (`released_wheat_bran`)

Record bulk bran at actual handover, with wet-basis moisture, customer authorization, receiver and intended use.

- Selected flow: Wheat bran
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-ap42-flour-milling-2003`

###### Wheat middlings released for use (`released_wheat_middlings`)

Use only for separately collected middlings released outside the mill; middlings sent through the reduction rolls stay internal.

- Selected flow: Wheat middlings
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-ap42-flour-milling-2003`

##### Waste flows

###### Wheat bran sent to treatment (`discarded_wheat_bran`)

Apply only to the separately recorded amount removed as waste, with actual treatment and responsibility documented.

- Selected flow: Discarded wheat bran
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

###### Wheat middlings sent to treatment (`discarded_wheat_middlings`)

Apply only to the separately recorded amount removed as waste, with actual treatment and responsibility documented.

- Selected flow: Discarded wheat middlings
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

### Process: Bulk handover and service completion (`bulk_handover`)

#### Outputs

##### Product flows

###### Completed toll milling service (`toll_milling_service_out`)

Use a service-class product flow with a mass property based on received processing-lot dry matter. Release it only for a completed service with conforming flour and reconciled fractions.

- Selected flow: Toll dry roller milling service for common wheat
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-manufacturing-services-2025`

###### Accepted bulk flour handed over (`accepted_bulk_flour`)

Record net actual-moisture flour at bulk transfer with lot, grade and acceptance evidence. It is a customer custody transfer.

- Selected flow: Bulk refined common wheat flour
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-ap42-flour-milling-2003`

### Process: Attributable utilities and air control (`shared_operations`)

#### Inputs

##### Product flows

###### Grid electricity attributable to the service (`grid_electricity`)

Include actual electricity for the covered operations, from receiving through bulk load-out, with an appropriate provider and voltage at each linked site.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable calculated amount per 1 kg reference flow.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

#### Outputs

##### Waste flows

###### Separately discarded wheat-cleaning aspiration dust (`discarded_wheat_cleaning_dust`)

Include only dust collected by final dry cleaning before tempering and transferred separately to an evidenced waste receiver. Keep it separate from flour dust, air releases and internal reuse. Dust sent in the same weighed load as screenings is included once in the screenings total.

- Selected flow: Captured wheat-cleaning aspiration-dust waste
- Flow property / unit: Mass / kg
- Amount rule: Matched as-received kg of separately transferred wheat cleaning dust divided by the positive accepted processing-lot dry matter D in kg.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-ap42-flour-milling-2003`

###### Captured flour dust sent to treatment (`discarded_flour_dust`)

Report collector catch removed as waste. Record reuse within the lot as an internal return, and only report uncaptured atmospheric release in the elementary row.

- Selected flow: Captured flour dust waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-ap42-flour-milling-2003`

##### Elementary flows

###### Filterable particulate released to air (`filterable_particulate_to_air`)

Use attributable post-control releases. Before linkage select the measured size definition and air subcompartment; use a disjoint size split when required by the impact method.

- Selected flow: Total filterable particulate matter to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable calculated amount per 1 kg reference flow.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-ap42-flour-milling-2003`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_service_activity` | joint equipment and utilities | Use direct meters or dedicated time windows for each step and lot first. For a shared electricity meter, partition only the unassigned remainder using compatible equipment duty time weighted by measured operating power. Document attributable idle, run-out and cleaning and reconcile resulting totals to the same meter and interval. If the driver cannot explain a material share, flag a primary-data gap. | `eu-pef-method-2021` |
| `retain_single_service` | contracted conversion service | Keep the complete covered conversion burden on the service output. Track accepted bulk flour and all useful fractions as separate customer material handovers. The service fee establishes the type of transaction; neither invoice shares nor milling fractions partition the single service result. | `unsd-cpc3-manufacturing-services-2025`; `eu-pef-method-2021` |
| `customer_product_partition` | downstream flour and useful fractions | In a separate customer goods model, link the service once using the measured received processing-lot dry matter D for the applicable lots. Link the customer's upstream wheat once. Preserve the whole balance before applying the customer's applicable product allocation. Trace separately measured burdens to the relevant outputs first, then apply a documented, relevant physical relationship or the applicable method's fallback to residual joint burdens. Report basis and shares; leave modelling incomplete when a material joint allocation lacks evidence. | `eu-pef-method-2021` |
| `distinguish_use_and_waste` | bran, released middlings and residues | Require a quantity, condition, receiver and documented intended use before classifying a fraction as a useful output; track waste by actual treatment route and responsible party. Keep captured dust, air releases and internally recirculated material separate. Do not credit feed substitution in the toll service or count a waste treatment link again in the goods model. | `epa-ap42-flour-milling-2003`; `eu-pef-method-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Use these site records to document the completed lots, reconcile mass and moisture, and determine attributable water, energy and releases. Apply a formal collection protocol at exchange level after verifying the matching Tiangong flow identity.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `record_intake` | `intake_cleaning` | accepted intake lots including impurities | weigh tickets and moisture tests | lot id; gross; tare; grade; acceptance; net rejected and unprocessed-return mass; wet-basis moisture and the material it represents; constituent wet masses and moisture or documented dry masses if measured separately; clean-grain mass and moisture if extraction yield is reported | Weigh accepted intake before final cleaning and tempering and weigh unprocessed returns separately on a calibrated scale. Obtain representative wet-basis moisture for each weighed mixture or measure its constituents separately. If reporting extraction yield, separately weigh and sample clean wheat feed at the final dry-cleaning outlet before tempering. | kg; mass fraction | delivery and return; per lot for clean-grain measurement when used | complete covered lots | identified intake scale and silo; clean-grain measurement point when used | per 1 kg reference flow | calibration evidence, intake tickets, traceable moisture results and constituent or return records |
| `record_water` | `tempering` | tempering water | dosing or submeter log | opening and closing readings; lot; density if volumetric; dosing interval; line | Read calibrated dosing meters and reconcile doses against supply for the same period | kg or m3 | each tempering batch | same lot or campaign | tempering line | per 1 kg reference flow | meter checks, dose and supply reconciliation |
| `record_outputs` | `milling_sieving` | released physical fractions and stock | weigh tickets, moisture tests and bin logs | input lot; stream; wet mass; moisture; opening and closing stock; any internal return; receiver; intended use | Reconcile stage records to calibrated scales, representative moisture tests and customer-approved transfer documents | kg; mass fraction | lot, dispatch or inventory cut | status at intake and close | mill and dispatch silos | per 1 kg reference flow | scale calibration, sample records, bin logs and destination evidence |
| `record_residues` | `shared_operations` | residues to treatment | container weights and transfer records | lot; stream; net mass; moisture or validated dry mass; handling route; receiver; responsible party | Weigh by stream, reconcile captured material to return or removal records, and verify off-site transfer separately. Record collector ID and cleaning stage, gross and tare, moisture sampling, collector catch, reuse, separately confirmed waste transfer and whether screenings weight includes catch. | kg; mass fraction | each measured disposal or return | same campaigns through disposition | cleaning and dust collection areas | per 1 kg reference flow | weights, dust collector logs and treatment tickets |
| `record_service` | `bulk_handover` | completed service | title, work order and release records | work order; client; terms; fee; lot id; grade criteria; test result; acceptance date; recipient; return and waste disposition; received processing-lot dry matter D | Match purchase order, site records, test results, release records and disposition to the same lots and record D from `dry_throughput` | kg received processing-lot dry matter | each completed lot | intake to accepted handover | covered service line | per 1 kg reference flow | signed contract, lot acceptance and open-lot reconciliation |
| `record_power` | `shared_operations` | grid electricity | meter and duty logs | interval kWh; hierarchy of meters; lot times; measured load; idle, cleaning and rework times | Use meter hierarchy and time records to isolate attributable electricity and reconcile to main meter for same time window | kWh | by lot or time interval | same campaign; account for start-up and run-out | all included operations, including dust collection and loading | per 1 kg reference flow | meter calibration, time log and remainder allocation record |
| `record_air` | `shared_operations` | filterable dust emitted to air | source tests or engineering calculation | source; compartment; controlled or fugitive release; test method; concentration; flow; run time or factor and activity; moisture if relevant | Prefer representative controlled emission measurements, estimate remaining sources only using justified matching control and activity bases | kg particulate matter | representative source conditions, updated after changes | same lot or representative campaign | each stack and relevant fugitive source | per 1 kg reference flow | test report or source-specific factor and activity verification |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `dry_throughput` | `toll_milling_service_out` | For completed lots, D equals the sum of accepted intake dry masses minus the sum of dry masses of portions returned before processing. Calculate both at their respective measured moisture bases under `moisture_basis`, with incoming impurities included. Require D to be positive. Reconcile opening and closing stocks by lot so each eligible quantity is counted once upon completion. Keep final-cleaning rejects in the received dry mass and record them as separate outputs. Internal rework adds no throughput. | `record_intake`; `record_service` | received processing-lot dry matter D in kg | `unsd-cpc3-manufacturing-services-2025`; `eu-pef-method-2021` |
| `inventory_per_service` | all inventory rows | Divide each attributable exchange total for the same completed lots by D in kg, then report per 1 kg reference flow. Use the ratio of sums across lots. Retain attributable intake rejection, cleaning, scrap, rework and failed-pass burdens in the numerators without adding throughput. Reconcile open and cancelled work and its burdens separately. | D; attributable exchange totals | exchange per 1 kg reference flow | `eu-pef-method-2021` |
| `solids_water_balance` | intake lots, water, outputs and inventories | Reconcile inputs plus opening stocks against external outputs plus closing stocks and actual or supported estimated losses on wet-mass, dry-solids and water bases. Record cleaning rejects and unprocessed returns as distinct outputs. Calculate each water mass as net mass multiplied by the corresponding wet-basis moisture fraction, add tempering water, and identify evaporation separately. Retain signed residuals and their uncertainty. Establish a site-specific tolerance from scale, sampling and meter uncertainties, and investigate discrepancies beyond it before use. Keep dry-solids residual separate from inferred evaporation. Calculate received-lot flour recovery as accepted flour dry mass divided by D. If reporting clean-grain flour extraction yield, divide the corresponding dry flour mass by independently measured clean-wheat dry mass after final dry cleaning and before tempering, matched to the same flour and lots. Keep D as the service denominator. | D; `record_intake`; `record_water`; `record_outputs`; `record_residues`; `record_air` | lot balance, residual, estimates, received-lot flour recovery and, where separately measured, clean-grain flour extraction yield | `epa-ap42-flour-milling-2003`; `eu-pef-method-2021` |
| `weigh_wheat_cleaning_dust` | `discarded_wheat_cleaning_dust` | Subtract measured tare from gross transfer weight. Sum verified separate transfers and reconcile opening holdings and catch against closing holdings, reuse, and catch mixed with screenings. Allocate a shared collector using documented causal use and reconcile all shares. Report attributable net mass divided by D. For the dry-solids ledger use the same net mass multiplied by one minus its measured wet-basis moisture fraction. Count a mixed screenings transfer once at its combined weight. | record_residues; dry_throughput; solids_water_balance | kg as received per kg processing-lot dry matter and dry kg for the solids reconciliation | `epa-ap42-flour-milling-2003` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_contract_chain` | covered lots | Verify title and match completed lots across the contract, intake and unprocessed-return weighing and moisture records, impurity accounting, flour moisture, fraction dispositions and acceptance record. Preserve a ledger of excluded or open lots and their assigned activities. | signed agreement, acceptance record and custody ledger |
| `quality_mass_meter` | balance and utility shares | Show measured share, estimate coverage, meter reconciliation, dry and wet closure and sensitivity of attribution. Report missing or unresolved exchanges explicitly. | signed reconciliation, calibration records, meter logs, uncertainty basis |
| `quality_interface` | downstream linkage | Provide a service handover with measured D, the incoming impurity and unprocessed-return treatment used to derive it, external transfer quantities and a responsibility register. Support treatment destinations and document each overlap check against the customer model. | transfer record, evidence of actual use or treatment and dataset linkage record |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_eligibility` | applicability and reference | Require evidence of a fee-based common-wheat route, retained customer title, covered operations and accepted bulk flour. Require positive D under `dry_throughput` and a unique completed-service reference output. | `unsd-cpc3-manufacturing-services-2025`; `epa-ap42-flour-milling-2003` |
| `validate_temporal_mass` | amounts and moisture | Check numerator and denominator against the same lots and boundaries. Verify moisture fractions match the weighed material, D includes dry impurities present at accepted intake and deducts dry mass returned before processing, and any reported extraction yield uses its own measured clean-grain denominator. Check scale calibration, wet-mass, dry-solids and water balances, stock changes, internal returns, and records for every excluded or rejected load. Flag unresolved residuals beyond the documented tolerance. | `epa-ap42-flour-milling-2003`; `eu-pef-method-2021` |
| `validate_attribution` | utility and residue accounting | Reconcile submeters and allocation of shared load to the facility total, check source-specific air releases against accounted capture, and classify each off-site fraction once with destination and competent party. Missing evidence requires review; a missing record alone never establishes a zero. | `epa-ap42-flour-milling-2003`; `eu-pef-method-2021` |
| `validate_no_duplicate_links` | customer model handover | Review the combined link list for grain supply, conversion, utilities, useful fractions and waste treatment. Require a single conversion link and no co-product substitution credit in the service. Keep unresolved database flow identities visible until verified. | `unsd-cpc3-manufacturing-services-2025`; `eu-pef-method-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | `secondary_dataset` or `background_dataset` for matched toll milling |
| downstream_use | Represent conversion in the customer goods model using measured kg of received processing-lot dry matter D, including incoming impurities and deducting unprocessed returns. Link customer material and agreed treatment burdens separately. |
| allowed_use | Comparable grids, sites and contracts within the dry common-wheat roller route, bulk handover and stated quality and responsibility scope |
| excluded_use | Standalone wheat flour or bran product footprint, supplier-owned milling, wholemeal and other grain milling routes, packaged flour and cradle-to-gate wheat supply |
| required_metadata | Required reference qualifiers, gate coordinates, contract responsibilities, reporting period, flour and fraction amounts and destinations, and foreground/upstream provider links |
| required_quality_disclosure | Moisture and service-denominator bases, incoming impurity and unprocessed-return accounting, received-lot flour recovery basis and separately measured clean-grain basis if extraction yield is reported, data gaps, balance residuals, meter and emissions coverage, utility attribution and any excluded or separately linked activities |
| update_trigger | Change in ownership, contract scope, wheat or flour grade, process technology, utilities, emission control, treatment or handover conditions |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-manufacturing-services-2025 | official_guidance | [UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 473–474](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 ownership, fee and outsourced-process test; subclass scope |
| epa-ap42-flour-milling-2003 | official_guidance | [US EPA, AP-42, §9.9.1 Grain Elevators and Processes, April 2003, wheat flour milling and Figure 9.9.1-2](https://www.epa.gov/sites/default/files/2020-10/documents/c9s0909-1.pdf) | Process decomposition, sources of particulate emissions and milling fractions; use source-specific factor applicability if estimating releases |
| eu-pef-method-2021 | official_guidance | [European Commission Recommendation (EU) 2021/2279, Annex I §§3.2.1–3.2.2, 4.4.2 and 4.5–4.6](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | Reference flow, data and multifunctionality principles as methodology support; application does not establish PEF conformity |
