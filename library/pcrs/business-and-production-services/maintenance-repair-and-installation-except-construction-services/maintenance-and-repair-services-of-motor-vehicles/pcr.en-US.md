---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-motor-vehicles
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Workshop engine-oil and oil-filter change for gasoline passenger cars

## 1. Scope and Applicability

This PCR covers one completed workshop engine-oil and oil-filter change for a specified non-hybrid gasoline passenger car. The covered route is a sump drain and refill using manufacturer-approved SAE 0W-20 oil dispensed from bulk stock, a replaceable spin-on oil filter and a drain-plug sealing washer replaced with each change. The 2022 US Honda Civic Sedan with the 2.0 L gasoline engine is the reference configuration for interpreting the route. Other configurations qualify only when their manufacturer's procedure specifies the same service route and the relevant parts, oil specification and acceptance evidence are documented.

CPC 3.0 subclass 87141 includes scheduled preventive and routine motor-vehicle maintenance along with engine overhaul, body repair and other services. An oil-and-filter change fits the maintenance scope. The route covers only a subset of the subclass. The UNSD note separately excludes rebuilt and retreaded tyres (36120), tyre retail (62281) and technical automobile inspection (83444). [Source: `unsd-cpc3-87141`]

A bundled maintenance visit may contain the covered task. Identify and account for that task separately. An oil-only top-up, oil-only change, flush or suction-only extraction, independent inspection, repair, roadside job, body work, component overhaul, or work on hybrid, electric or diesel vehicles is outside the declared route. A post-change oil-level and leak check belongs to the change itself.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-motor-vehicles |
| classification_refs | CPC 3.0 87141 (narrower) |
| covered_products | Completed workshop engine-oil and spin-on oil-filter change on an identified non-hybrid gasoline passenger car using the declared drain-and-refill route |
| excluded_products | Oil-only service or topping up, flush or suction-only extraction, standalone inspection or repair, other powertrains and bundled tasks beyond this route |
| representative_product | One accepted engine-oil and oil-filter change for a 2022 US Honda Civic Sedan with the 2.0 L gasoline engine |
| production_route | Workshop intake → sump drain and filter removal → seal and filter replacement and bulk oil fill → functional checks and handoff, with segregated collection of removed materials |
| market_state | Accepted workshop maintenance service with recorded vehicle configuration and completion criteria |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Restore the declared car's engine lubrication service condition by replacing the engine oil, oil filter and drain-plug sealing washer |
| How much | One completed and accepted change on one identified vehicle |
| How well | Verify compatible oil and parts, final oil level and absence of leaks at the filter and drain plug following the applicable manufacturer procedure. Record any required maintenance indicator update and signed completion. |
| How long or cycle | One work-order cycle from workshop intake through acceptance and vehicle handoff, with attributable workshop waste custody up to the first evidenced transfer. Record the service trigger and odometer. |
| reference_flow_link | `accepted_change` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed workshop engine-oil and oil-filter change |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | vehicle model, model year, market and engine code; work-order identifier and site; manufacturer procedure and specified oil grade and approval; oil and replacement part identifiers; service trigger and odometer; bulk dispensing and drain route; service start and acceptance or handoff; final oil-level and leak check results; required indicator reset status; bundled activities and shared-workshop basis; waste collection routes and observation period |

The reference counts the service. Customer vehicle mass, labour hours, litres of oil and distance travelled are activity descriptors. One item can be exported as `Item(s)` with the same numeric count.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_completed` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each unique accepted oil-and-filter service event once after the final check. A repeat ticket or reopened work order for the same vehicle and service event remains part of the original event. Use the accepted count from cp_order as the denominator for attributable exchanges. |
| `oil_mass` | fresh_oil, used_oil | Mass | kg | Report streams separately on a net mass basis. Use calibrated net weights or multiply measured volume by density for the same oil stream and temperature. A new-oil product-sheet density cannot convert a measured used-oil volume. |
| `electricity_basis` | workshop_electricity | Energy | kWh | Use metered electricity or an evidenced attributed share of the same workshop-period meter total. Keep measured operating hours as activity, not energy. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | In-service vehicle received at the workshop for the scheduled oil-and-filter change, with its existing oil and filter installed |
| starting_condition_role | foreground_start |
| product_classification_scope | Bulk-dispensed SAE 0W-20 sump drain and refill and spin-on filter plus drain-plug washer replacement on a qualifying non-hybrid gasoline passenger car |
| recursive_input_rule | Separate the covered task from other bundled work. A subcontracted stage enters as an identified service input with matched scope and no duplicate workshop inventory for that stage. |
| upstream_dataset_requirement | Link actual lubricant and replacement part supply, incoming logistics where included, and attributable fuel and electricity supply. Link each waste stream to documented onward transport and treatment when extending the foreground inventory. |
| disclosure | Declare vehicle and engine, manufacturer procedure, workshop and observation period, load measurement and allocation, waste collection point and destination, any excluded capital equipment and any unlinked background process. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `workshop_gates` | oil_change | Include intake, any service-required warming, sump draining, old filter and washer removal, refill and replacement, functional checks, attributable cleanup and vehicle handoff. Include the fuel, electricity and releases caused by the task, including any indispensable engine run during the checks. Record vehicle arrival condition so customer travel and unrelated running stay outside the task. | honda-civic-2022-oil |
| `installed_materials` | oil_change | Count new oil, filter and washer when issued and used in the covered task, regardless of who supplies them. The customer vehicle and pre-existing contents define intake condition. Their prior manufacture and use, routine post-handoff driving, separate repair and customer travel fall outside this service. Record used oil and the removed components on exit. | honda-civic-2022-oil |
| `waste_custody` | used_oil, used_filter, used_washer, oily_wipe, filter_carton_waste | Include attributable on-site collection, segregation, storage and handover to the first receiving party. Model onward collection transport, treatment and recovery in linked processes with the evidenced path, even when performed after vehicle handoff. The workshop output records physical transfer of each stream, without using a treatment or recycling credit as its quantity. The applicable jurisdiction governs waste classification and handling. | epa-used-oil |
| `operations_boundary` | oil_change | Include attributable workshop operation and the actual flow rows for support energy, consumables, packaging, wastes and direct emissions. This operational profile excludes fixed workshop building and service-equipment capital. Document that exclusion and any separate capital module along with the model boundary. |  |
| `check_engine_emissions` | service_gasoline, fossil_co2, biogenic_co2, methane, nitrous_oxide, carbon_monoxide | Record fuel and direct exhaust from service-induced engine starts, warming, idling or in-bay movement. Use activity- and vehicle-matched records or measurements. Keep upstream fuel production in the fuel provider. Classify additional applicable pollutants in separate exchanges and evidence any gap. | epa-mobile-combustion; epa-moves-idling |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| oil_change | Covered workshop oil-and-filter change and handoff | required | Identified qualifying vehicle and complete accepted task with documented waste custody | foreground_production | per reference flow |

### Process: Covered workshop oil-and-filter change and handoff (`oil_change`)

#### Inputs

##### Product flows

###### SAE 0W-20 passenger-car engine oil (`fresh_oil`)

Record oil from bulk stock by specific product and batch used for filling, gasket wetting and check-related top-ups. The specified oil grade and approval are part of the flow description.

- Selected flow: SAE 0W-20 passenger-car engine oil
- Flow property / unit: Mass / kg
- Amount rule: Net amount consumed, including attributable losses after dispensing. Check but do not substitute the model-specific nominal refill.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `honda-civic-2022-oil`

###### Spin-on engine-oil filter (`new_filter`)

Identify the compatible part number and count units actually installed or consumed during rework.

- Selected flow: Spin-on engine-oil filter
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Parts issued less unused returns, checked against the work order.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `honda-civic-2022-oil`

###### Engine-oil drain-plug sealing washer (`new_washer`)

Identify the compatible sealing washer and count units installed or consumed, including rework.

- Selected flow: Engine-oil drain-plug sealing washer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Parts issued less unused returns, checked against the work order.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `honda-civic-2022-oil`

###### Low-voltage workshop electricity (`workshop_electricity`)

Include electricity attributable to the bay and its actual lift, extraction and lighting use. Preserve grid region, supply voltage and any specifically metered on-site generation as a distinct supply.

- Selected flow: Low-voltage workshop electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum individually metered electricity and the justified share of any remaining shared electricity.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

###### Gasoline for service-induced engine operation (`service_gasoline`)

Account for incremental gasoline in the customer vehicle consumed during the service, including the acceptance check. Identify grade and fossil or renewable blend.

- Selected flow: Gasoline for service-induced engine operation
- Flow property / unit: Mass / kg
- Amount rule: Use logged fuel use or an evidenced engine-mode fuel-rate estimate with observed duration and any required stream-specific density.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `honda-civic-2022-oil`; `epa-mobile-combustion`; `epa-moves-idling`

###### Unused cellulose workshop wipe (`dry_wipe`)

Include the actual wipe input if disposable cellulose wipes were used. Model another demonstrated material or a reusable laundry route separately.

- Selected flow: Unused cellulose workshop wipe
- Flow property / unit: Mass / kg
- Amount rule: Net dry mass of issued and consumed wipes for the covered task.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

###### Corrugated fibreboard oil-filter carton (`filter_carton`)

Include the incoming carton in a separate exchange when a supplier or parts dataset excludes this separately accounted packaging. Document the incoming share embedded in the supplier dataset if it already covers the carton.

- Selected flow: Corrugated fibreboard oil-filter carton
- Flow property / unit: Mass / kg
- Amount rule: Actual net carton mass from package count and verified sample mass or direct weighing.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Completed workshop engine-oil and oil-filter change (`accepted_change`)

Close the covered work-order task after recorded check and handoff. This card is the quantitative reference.

- Selected flow: Completed workshop engine-oil and oil-filter change
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `honda-civic-2022-oil`

##### Waste flows

###### Collected used engine oil (`used_oil`)

Include free oil drained from the sump and free liquid separated from the removed filter within the workshop. Retain spent-stream identity and document water, fuel dilution or other contamination.

- Selected flow: Collected used engine oil
- Flow property / unit: Mass / kg
- Amount rule: Net free liquid collected for the cohort, reconciled to waste tank stock and issued transfer quantities.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-used-oil`

###### Spent spin-on engine-oil filter (`used_filter`)

Measure the physically handed-over used filter at the recorded drainage condition. Residual oil remaining in the filter belongs to this waste mass.

- Selected flow: Spent spin-on engine-oil filter
- Flow property / unit: Mass / kg
- Amount rule: Net measured filter mass after the actual drainage, excluding free oil transferred to the liquid stream and container tare.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `honda-civic-2022-oil`; `epa-used-oil`

###### Removed engine-oil drain-plug sealing washer (`used_washer`)

Keep the physical sealing washer separate from filters, bulk oil and other shop scrap and report its material and destination.

- Selected flow: Removed engine-oil drain-plug sealing washer
- Flow property / unit: Mass / kg
- Amount rule: Weigh separately, or multiply the documented discarded count by a representative measured mass for the same part and condition.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `honda-civic-2022-oil`

###### Oil-contaminated cellulose workshop wipe (`oily_wipe`)

Report when spent wipes were generated. Record retained oil in their net waste mass and any recovered free liquid in the used-oil stream only.

- Selected flow: Oil-contaminated cellulose workshop wipe
- Flow property / unit: Mass / kg
- Amount rule: Net mass of the segregated attributable spent wipes at collection.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-used-oil`

###### Discarded corrugated fibreboard oil-filter carton (`filter_carton_waste`)

Record the carton leaving the workshop as a waste stream if generated, whether the incoming packaging was supplied separately or was included in the parts dataset.

- Selected flow: Discarded corrugated fibreboard oil-filter carton
- Flow property / unit: Mass / kg
- Amount rule: Net discarded carton mass attributable to the covered task.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

##### Elementary flows

###### Carbon dioxide, fossil, to air (`fossil_co2`)

Assign the fossil carbon dioxide component from service-induced engine use to air.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Measured fossil component or calculate from recorded consumed fuel and documented fossil-carbon content using an applicable method.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-mobile-combustion`

###### Carbon dioxide, biogenic, to air (`biogenic_co2`)

Report the biogenic carbon dioxide component separately where a documented renewable fuel blend contributes it.

- Selected flow: Carbon dioxide, biogenic, to air
- Flow property / unit: Mass / kg
- Amount rule: Measured or calculated biogenic component with fuel carbon-origin evidence.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-mobile-combustion`

###### Methane, to air (`methane`)

Record methane separately using a matching engine type, fuel and operating-mode method or a compatible measurement.

- Selected flow: Methane, to air
- Flow property / unit: Mass / kg
- Amount rule: Direct measurement or operating activity multiplied by a matched methane factor.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-mobile-combustion`; `epa-moves-idling`

###### Dinitrogen monoxide, to air (`nitrous_oxide`)

Record nitrous oxide separately and match the observed engine and activity.

- Selected flow: Dinitrogen monoxide, to air
- Flow property / unit: Mass / kg
- Amount rule: Direct measurement or operating activity multiplied by a matched nitrous oxide factor.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-mobile-combustion`; `epa-moves-idling`

###### Carbon monoxide, to air (`carbon_monoxide`)

Account for this exhaust pollutant when present using matching measurements or a documented pollutant-specific method for the observed engine and operating mode.

- Selected flow: Carbon monoxide, to air
- Flow property / unit: Mass / kg
- Amount rule: Measured or modelled carbon monoxide mass. Retain an evidence gap when the species method is unavailable.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `single_service` | accepted_change | All directly attributable resources and releases enter the covered maintenance task. Use separate work-order task lines, meters and stock records to subdivide a bundled service. Allocate compatible attributable rework and failed attempts to the observed cohort and count only finally accepted services. | ghgp-product-allocation |
| `shared_operations` | workshop_electricity | Divide the operation by direct metering first. Allocate the remaining independently reconciled shared meter component by a causal driver: actual equipment duty and load for equipment, or occupied bay-time if a given lighting or extraction branch serves comparable bays at stable load. Document the matching period, eligible numerator, all user activity in the driver denominator, closure to the meter total and sensitivity where driver fit is uncertain. | ghgp-product-allocation |
| `discarded_material` | used_oil, used_filter, used_washer, oily_wipe, filter_carton_waste | In this waste-output profile assign the workshop task burdens to the service and retain treatment links. Destination, collection payment or scrap proceeds alone do not make a manufactured co-product and confer no substitution credit. A study treating a recovered secondary material as a co-product must state and justify a separate recycling boundary, consistently account for treatment and disclose its allocation method and sensitivity. | epa-used-oil; ghgp-product-allocation |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

These records define the workshop measurements and supporting documents needed for cohort accounting. A formal exchange-level collection protocol requires a verified Tiangong flow identity.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | oil_change | accepted_change | work_order | anonymized job and vehicle identifiers; vehicle and engine configuration; service trigger, odometer and arrival condition; bundled task lines; check result and handoff; rework or abort status | Reconcile vehicle, service event and qualifying task line with checks and completion records. Link reopening, rework and reissued tickets to the original event, and count only its final acceptance. Record unrelated bundled lines separately and retain otherwise eligible aborts as workload without increasing completed output. | item | each task | complete work-order cohort | declared workshop and service configuration | per reference flow | signed or digitally closed work order, technician check register and deduplicated accepted count |
| cp_oil | oil_change | fresh_oil | dispensing_record | time; job; product, grade, approval and batch; dispensed net weight or volume and temperature; density evidence; documented returns or loss | Weigh or obtain calibrated bulk dispenser readings by work order, including check-related fill and gasket wetting. Reconcile dispensed amounts against period stock change and unrelated work. | kg | each dispense, stock by period | same cohort period as cp_order | bulk dispenser and enrolled bay operations | per reference flow | dispenser calibration, supplier batch and stock reconciliation |
| cp_parts | oil_change | new_filter; new_washer | parts_record | work order; part numbers; compatibility; units issued and returned; units consumed in rework | Match parts issues against the installed parts and valid returns. Reconcile actual usage over the cohort. | item | each job or rework | same cohort period as cp_order | parts for the covered task | per reference flow | manufacturer specification, parts stock and work-order reconciliation |
| cp_energy | oil_change | workshop_electricity | meter_record | meter ID; readings and boundaries; supply region and voltage; equipment duty, load and bay occupancy; other meter users | Reconcile direct submeter readings and shared component to the master period meter. Link measured driver logs to this cohort and all users of the shared component. | kWh | per shift or measurement period | same cohort period as cp_order | declared meters, equipment and covered bays | per reference flow | meter calibration, driver fit and allocation closure |
| cp_engine | oil_change | service_gasoline | engine_activity_record | work order; engine technology, condition and fuel blend; service-induced starts, modes and duration; fuel amount or fuel rate and basis | Distinguish arrival travel and unrelated operations from incremental engine-on activity. Use measured fuel or a documented engine-control log and verify the rate for the observed activity. | kg | each attributable engine run | service-induced activity in the cp_order cohort | covered vehicles at the workshop | per reference flow | timestamped observations and traceable fuel measurement or rate basis |
| cp_consumables | oil_change | dry_wipe; filter_carton | consumable_record | material; net weight or quantity and sample mass; job; return or discard; embedded packaging scope | Measure or sample each identified material. Reconcile issued, returned and discarded quantities and verify upstream packaging coverage. | kg | each batch of consumables and applicable job | same cohort period as cp_order | consumables issued to the covered task | per reference flow | tared weights, material identification, supplier scope and stock records |
| cp_waste | oil_change | used_oil; used_filter; used_washer; oily_wipe; filter_carton_waste | waste_chain_record | stream; source job or measured cohort share; drain condition or contamination; empty container and gross weights; opening and closing net stock; shipping date; receiving party and confirmed treatment | Segregate collections and record net masses by stream. When visible transfers span tasks or periods, reconcile contribution and tank or bin stock against receiver receipts and weigh tickets. Support the destination link with transfer and receiving evidence. | kg | each collection and transfer, stock by period | align opening and closing custody stock with the cp_order cohort | declared waste stations, covered tanks or receptacles and receiving boundary | per reference flow | sampling basis, calibrated scales, stock logs, manifests and receiver records |
| cp_exhaust | oil_change | fossil_co2; biogenic_co2; methane; nitrous_oxide; carbon_monoxide | exhaust_record | substance and compartment; engine, fuel and carbon origin; start, idle or movement activity; control technology; measured species mass or matched factor and unit | Use direct measurement, documented carbon calculation where applicable, or validated mode-specific factors with recorded activity. Record scope limits and retain unavailable species or fuel origin as evidence gaps. | kg | each monitored run or representative engine/mode test | same attributable runs and modes as cp_engine | covered service-induced workshop runs | per reference flow | method calibration and applicability, activity logs and source-factor documentation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `cohort_normalization` | all inventory rows | For each exchange total attributable to a comparable observed site and configuration cohort, divide the exchange total by its positive count J of uniquely accepted jobs. Retain compatible rework and failed attempts in the applicable numerator. Use either an attributable period total divided by J or an amount already expressed per reference flow, with only one normalization. Separate materially different routes or record justified stratum-specific weighted totals. | cp_order; matched exchange records | exchange amount per reference flow | ghgp-product-allocation |
| `density_and_fill_check` | fresh_oil, used_oil | Convert a measured stream volume in L to kg with stream-specific density in kg/L at its recorded measurement temperature, or use net weighing. The US 2022 Honda Civic Sedan 2.0 L handbook's nominal oil-change capacity with filter is 4.2 L. This is a configuration-specific plausibility check on refill only. Investigate deviations with the work order and use measured data. Distinguish any evidenced pre-service depletion, retained oil and collected losses and record the remaining uncertainty. | cp_oil; cp_waste; matched vehicle specification | fresh and used oil mass on the same reference basis | honda-civic-2022-oil |
| `custody_reconciliation` | used_oil, used_filter, used_washer, oily_wipe, filter_carton_waste | Reconcile net cohort generation by stream to net transfers out plus closing stock minus opening stock, less documented external additions, with measured losses and inter-stream transfers shown as separate reconciliation terms. If a shop-wide bin or tank is used, apply an independently measured contribution by comparable tasks to the reconciled total. Record filter-drained oil only once as liquid and retain residual oil only in the drained filter mass. | cp_waste; cp_order | segregated cohort waste quantities on the same reference basis | epa-used-oil |
| `shared_electricity` | workshop_electricity | Add directly attributable kWh to remaining shared kWh multiplied by the cohort's driver share, then divide by its accepted job count. Remove the already submetered component before allocating the remainder. If no causal driver is supportable, record the unreconciled portion as incomplete. | cp_energy; cp_order | kWh per reference flow | ghgp-product-allocation |
| `direct_exhaust` | fossil_co2, biogenic_co2, methane, nitrous_oxide, carbon_monoxide | Use measured species mass or join actual service-induced activity to compatible mode-based factors before aggregating. A fuel-carbon calculation must distinguish fossil and biogenic sources and document the conversion basis. Keep each resulting substance in its own air output. Road-distance factors cannot represent a stationary test with only an idling record. | cp_engine; cp_exhaust; cp_order | kg per species per reference flow | epa-mobile-combustion; epa-moves-idling |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_acceptance | accepted_change | An accepted completed service requires a matched vehicle and qualifying procedure, verified oil and parts, final oil level, no unresolved leak at the filter or drain plug, any applicable indicator update, and acceptance. Missing or failed checks prevent counting that order as a completed output. | cp_order; cp_oil; cp_parts |
| dq_mass | fresh_oil, used_oil, used_filter | Check tank and stock windows, gross/net weighing, density applicability, service-to-cohort matching and the nonoverlapping filter and free liquid masses. Flag discrepant or unavailable records. New-oil consumption and drained oil need not be equal because the vehicle arrives with an existing lubricant stock. | cp_oil; cp_waste |
| dq_custody | all waste outputs | Identify stream condition, waste destination and receipt or record the unknown treatment route as a coverage gap. A claim of recycling requires evidence of the actual treatment. | cp_waste |
| dq_scope | all inventory rows | Document any unavailable factor, missing provider or flow identity, absent conditional exchange and applicability decision. Use a measured zero only when supported by the logs and avoid treating missing data as zero. | work-order, meter, custody and provider records |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_service` | accepted_change | Verify 1 item of the qualified accepted service, one applicable work-order task and a passed level and leak check. Check the oil and filter were both replaced. Split any bundled tasks and verify the count is independent of currency, car mass, job hours or litres. | honda-civic-2022-oil |
| `validate_denominator` | all inventory rows | Verify a positive accepted-job count for the declared cohort, consistent observation periods, treatment of rework and shared meter shares, and the same service denominator throughout. Confirm the service unit exports as Item(s) without numerical conversion. | ghgp-product-allocation |
| `validate_waste` | used_oil, used_filter, used_washer, oily_wipe, filter_carton_waste | Check collection weights, drainage state, custody and receiving route against input and stock records. Rule out duplicate filter-retained oil and free oil. Retain unproven treatment or waste-classification applicability as a gap. | epa-used-oil |
| `validate_foreground_gates` | oil_change | Verify vehicle intake conditions, task-specific work and direct engine activity, handoff, own workshop and subcontract split, and documented background interfaces and exclusions. Reject unqualified general-repair footprints and unsupported recycling credits. | unsd-cpc3-87141; honda-civic-2022-oil; ghgp-product-allocation |
| `validate_exchange_identity` | all inventory rows | Resolve actual flow and provider identities before claiming linked inventory coverage. Review separate flow types and pollutant species, unmeasured applicable exchanges, unit and stock conversion, and any unverified supplier or downstream link. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | workshop_engine_oil_and_filter_change_service |
| downstream_use | Identified maintenance component in a passenger-car use or workshop service model |
| allowed_use | One accepted comparable workshop change of engine oil, filter and washer for the declared gasoline vehicle configuration |
| excluded_use | Whole vehicle life, all CPC 87141 services, broad maintenance contract, independent technical inspection, oil manufacture or recovered-product environmental performance |
| required_metadata | Reference qualifiers, matched site and period, denominator, allocations, direct engine mode, fuel and electricity supply, waste stream condition, custody and destination, provider links and boundary disclosures |
| required_quality_disclosure | Dispensed and waste mass method, stock closure, missing exchange identities or factors, configuration limitations, treatment evidence and the applicability of excluded items |
| update_trigger | Changed engine or service procedure, oil specification or packaging route, vehicle powertrain, supplied parts, fuel, electricity system, waste destination, or evidence that alters shared allocations |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-87141 | official_guidance | UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, subclass 87141, printed pp. 467–468. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Maintenance inclusion, broader subclass scope and official exclusions |
| honda-civic-2022-oil | handbook | Honda, 2022 Civic Sedan Owner’s Manual, US edition, Recommended Engine Oil and Changing the Engine Oil and Oil Filter, printed pp. 660 and 664–666. https://techinfo.honda.com/rjanisis/pubs/OM/AH/AT202222OM/enu/AT202222OM.PDF | SAE 0W-20 reference configuration, oil and part replacement, 2.0 L engine nominal refill, and oil level and leak checks |
| epa-used-oil | official_guidance | US EPA, Managing Used Oil: Answers to Frequent Questions for Businesses, sections on filters, spills, storage and transport. https://www.epa.gov/hw/managing-used-oil-answers-frequent-questions-businesses | Distinction between drained liquid and filter or wipe residues, segregation and documented handling. Legal examples are specific to the US context. |
| ghgp-product-allocation | standard | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, chapter 9, especially tables 9.1 and 9.2. https://ghgprotocol.org/product-standard | Subdivision, physical allocation basis and separately justified recycling treatment. No claim of full standard conformity. |
| epa-mobile-combustion | method_factor | US EPA, GHG Inventory Guidance: Direct Emissions from Mobile Combustion Sources, sections 2 and 4. https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P10199ZN.txt | Fuel and carbon bookkeeping, GHG distinctions and activity matching. No default vehicle emission factor adopted. |
| epa-moves-idling | official_guidance | US EPA, MOVES Greenhouse Gas Guidance, EPA-420-B-24-023, June 2024, section 4.14. https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P101AKJW.txt | Off-network idle activity and applicability checks, with no assumed default workshop duty. |
