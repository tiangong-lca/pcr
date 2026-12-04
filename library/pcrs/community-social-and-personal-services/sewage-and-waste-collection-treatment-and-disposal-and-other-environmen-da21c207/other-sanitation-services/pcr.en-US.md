---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.other-sanitation-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Manual litter collection on visitor beaches

## 1. Scope and Applicability

Use this method for a fee-based contract to collect visible, non-hazardous anthropogenic surface litter by hand on one existing designated visitor beach sector per service event. Work proceeds from authorized sector access and pre-work inspection through walking the sector, hand pickup, in-sector movement of collected litter, signed inspection and first custody transfer at a named on-site collection point. The commissioner controls access, defines the eligible sector and accepts the service. The contractor holds collected litter in operational custody until a designated receiving party takes it over under the work order. Record who is responsible for the material at each stage. The commissioned service and the transferred waste are distinct exchanges. Alcúdia's dedicated manual beach-cleaning procurement establishes the service route, and the Girgaon procurement illustrates signed work records and traceable weighing in a wider contract (`alcudia-manual-beach-contract-2017`, `mcgm-girgaon-beach-tender-2020`).

CPC 3.0 explicitly includes beach cleaning and drain unblocking in subclass 94590. This method covers one narrower beach-cleaning route. Exclude drain unblocking, street or promenade sweeping, mechanical beach grooming or sand screening, routine bin emptying, independently supplied litter hauling or waste treatment, water and sediment remediation, dredging, hazardous incident or spill response, beach nourishment or restoration, and specialist work on restricted or ecologically sensitive areas. Exclude seaweed, driftwood, shells and sand from the target litter. Map access restrictions and habitat exclusions before fieldwork and update the map if conditions change. Consider manufactured objects carried ashore when they are inside the eligible sector and meet the contract's litter definition (`unsd-cpc3-other-sanitation-2025`, `defra-litter-refuse-code`, `fwc-beach-cleaning-guidance`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.other-sanitation-services |
| classification_refs | CPC 3.0 `94590`, narrower subset for manual litter collection on visitor beaches (`unsd-cpc3-other-sanitation-2025`) |
| covered_products | Commissioned hand pickup of eligible anthropogenic surface litter from an existing mapped visitor beach sector |
| excluded_products | Drain unblocking, mechanical grooming, natural material removal, routine bin service, off-site hauling and treatment, work on restricted habitat, dredging and hazardous response |
| representative_product | Accepted manual litter collection on an eligible mapped visitor beach sector during a declared service event |
| production_route | Baseline inspection, walked coverage and hand collection, in-sector consolidation, signed acceptance and first on-site custody transfer |
| market_state | Completed service at the first qualified acceptance and documented on-site custody gate |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed manual litter collection service on an eligible designated visitor beach sector |
| How much | Service for 1 square metre of distinct eligible horizontal area walked and accepted in the event |
| How well | Confirm the contracted litter definition and inspection method and the agreed acceptance condition. Require mapped completed coverage, dated signed inspection and traceable on-site custody transfer, or a signed zero-litter record for documented completed coverage. |
| How long or cycle | One identified service event from baseline inspection to the point when both the commissioner acceptance and the first on-site custody record are complete, with linked corrections |
| reference_flow_link | `accepted_beach_area_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted manual service for anthropogenic litter collection on a visitor beach |
| Reference flow property | Area `93a60a56-a3c8-19da-a746-0800200c9a66` |
| Reference unit group | Units of area `93a60a57-a3c8-18da-a746-0800200c9a66` |
| Reference unit | m2 |
| Required qualifiers | contract or work order with commissioner/operator/receiver roles; beach and sector ID with dated map and coordinate reference system and access or habitat exclusions; event ID and period and actual survey and inspection times; tide or waterline and weather and observed initial litter class and loading; eligible litter definition and inspection method and contract acceptance criterion; walked and accepted geometry and signed acceptance; custody point and net quantities and verified receiver or signed no-litter record |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_accepted_area` | Reference product | Area | m2 | Compute horizontal area from surveyed or verified mapped worked polygons clipped to the dated eligible sector and corresponding signed acceptance geometry. Use a documented local projected coordinate system suitable for area or a documented geodesic area method. Remove closures, unwalked gaps and overlaps within the event. A GPS centreline, nominal contract area or bounding box cannot establish completed coverage. Record map resolution and boundary uncertainty. |
| `measure_litter_net` | Litter custody and stocks | Mass | kg | Weigh each actual outgoing stream and held stock under consistent declared conditions using a scale with calibration evidence. Preserve gross, matched tare, units, timing, signs of wetting or retention of sand, and the net basis. Identify any separately measured incidental natural material and keep it outside litter mass. Report the unresolved fraction if measurements cannot support separation. |
| `preserve_energy_units` | Attributed grid electricity | Energy | kWh, MJ | Preserve metered kWh. Where the selected electricity dataset requires MJ, use 1 kWh = 3.6 MJ. Reconcile main and subordinate meters before conversion or scaling. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Existing designated visitor beach sector, released for manual work by the commissioner, with surveyed working limits, actual baseline surface condition and access or habitat exclusions |
| starting_condition_role | Physical site and initial litter condition at work-order entry |
| product_classification_scope | Contracted manual pickup of eligible anthropogenic surface litter through signed inspection and first on-site custody gate |
| recursive_input_rule | Same-event repeat passes, failed inspection and corrective pickup remain within the original service event. Keep collected material held on site in stock until first transfer and preserve its original identification. |
| upstream_dataset_requirement | Connect matched background supply for actual operator inputs and attributable support. Place downstream hauling and treatment at the verified receiving boundary once, under the responsible party, outside the beach service foreground. |
| disclosure | Declare map and timing, work and acceptance status, exclusions, staffing and attributable support, resource coverage, litter amounts and wet basis, custody, pending stocks and uncertainty. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_map_and_route` | Site, operating route and exclusions | Use the baseline inspection and a dated polygon for the designated visitor sector. Exclude open water, inundated or inaccessible patches, mapped restricted habitat, and natural beach material. Distinguish eligible hand collection from mechanized cleaning, promenade sweeping and separate bin services on mixed contracts. | `unsd-cpc3-other-sanitation-2025`, `alcudia-manual-beach-contract-2017`, `defra-litter-refuse-code`, `fwc-beach-cleaning-guidance` |
| `boundary_work_and_acceptance` | Operational activities and first gate | Include contracted inspection, attributable operator mobilization and support, walking and hand pickup, in-sector transfer to the first collection point, segregating and weighing collected streams, verification and attributable corrections. Close only after authorized sign-off and documented first custody transfer of the event's released streams. Record any remaining stock or unresolved exit explicitly; an incomplete gate cannot establish a qualified service area. Ordinary commuting, subsequent off-site hauling and treatment are outside this foreground. | `alcudia-manual-beach-contract-2017`, `mcgm-girgaon-beach-tender-2020` |
| `boundary_natural_material` | Natural and out-of-scope material | Leave natural wrack, driftwood, shells and sand in place. Record incidental entrainment, measured separation and final disposition separately when they occur. Exclude hazardous or restricted discoveries from ordinary litter grades and quantities and document separately any barrier, referral or resulting closure. | `defra-litter-refuse-code`, `fwc-beach-cleaning-guidance` |
| `boundary_mobilization_exhaust` | Attributable road support | Include actual on-duty road support attributable to the manual event and its qualifying corrections. Identify leg purposes and endpoints. Exclude private commuting, mechanical beach cleaning and off-site transport after first local custody. For each shared or hired leg reconcile full-use transport coverage against the underlying fuel supply and exhaust; on the directly modelled leg link only fuel supply upstream. Walking and hand pickup do not create vehicle exhaust. | `alcudia-manual-beach-contract-2017`, `epa-mobile-ghg`, `epa-moves6-overview-2026` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `manual_beach_collection` | Manual beach litter collection and on-site handoff | required | Each assigned visitor-sector event with documented manual route and acceptance boundary | Baseline, attributable support, walked litter pickup, segregation, inspection and handoff | 1 m2 reference flow |

Use a separate atomic row for each additional observed foreground exchange, such as an actual replacement glove material, vehicle fuel, direct elementary emission or independently identified waste stream. Document evidence of absence when applicable. Separate consumables, equipment use and durable tool replacement when material to the study, supported by issue, maintenance and service-life records. Worker hours and geometry link activities to the service cohort. Record stationing, time and distance for attribution; these data do not replace fuel or electricity measurements. Source examples do not establish a default material list, resource rate, litter yield, composition or rejection rate.

### Process: Manual beach litter collection and on-site handoff (`manual_beach_collection`)

#### Inputs

##### Product flows

###### Litter collection liners (`polyethylene_liner_in`)

Record this consumable when used to contain eligible litter during manual pickup or on-site consolidation.

- Selected flow: Polyethylene litter collection liner
- Flow property / unit: Mass / kg
- Amount rule: Record actual liners depleted during the event using issue and return counts and measured dry unit mass for each lot. Reconcile unused stock and retained reusable containers.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `mcgm-girgaon-beach-tender-2020`

###### Protective gloves (`nitrile_glove_in`)

Track nitrile gloves only where the operator actually issues that distinct protective consumable.

- Selected flow: Nitrile rubber protective glove
- Flow property / unit: Mass / kg
- Amount rule: Record consumed gloves from issue, reuse and replacement records and measured net mass by actual specification. Retained reusable gloves remain in stock.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `mcgm-girgaon-beach-tender-2020`

###### Diesel for attributable mobilization (`road_diesel_in`)

Use for the actual grade-matched diesel supply for attributable on-duty mobilization. Verify the supply specification and distinguish usable remainder from actual burn and documented noncombustion loss. Represent another fuel or nonmatching blend with its own identity.

- Selected flow: Road diesel fuel
- Flow property / unit: Volume / L
- Amount rule: Attributable reconciled road diesel supply in L divided by A. Exclude waste haul and other out-of-scope duties.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-mobile-ghg`, `ipcc-mobile-combustion-2006`

###### Electricity for equipment support (`grid_electricity_in`)

Include attributable purchased electricity for actual in-boundary equipment support.

- Selected flow: Grid electricity, low voltage
- Flow property / unit: Energy / kWh
- Amount rule: Use only where metered electricity actually supports this job, such as charging the field survey device. Attribute metered interval use and retain the regional supplier and voltage details.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `mcgm-girgaon-beach-tender-2020`

#### Outputs

##### Product flows

###### Accepted manual service (`accepted_beach_area_service`)

This product output represents fulfilment of the contracted service on qualifying beach area. Obtain the event total from the signed unique eligible area at the first qualified service gate.

- Selected flow: Accepted manual service for anthropogenic litter collection on a visitor beach
- Flow property / unit: Area / m2
- Amount rule: 1 m2
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `mcgm-girgaon-beach-tender-2020`

##### Waste flows

###### Residual beach litter (`mixed_beach_litter_out`)

This waste exit records residual material transferred in one actual receiving stream at the first custody point.

- Selected flow: Mixed non-hazardous beach litter for residual waste management
- Flow property / unit: Mass / kg
- Amount rule: Use the net mass of the actual single residual stream handed to the recorded receiver. Exclude separately weighed PET and other separately reported streams, reusable-container tare, and separately measured natural material. Disclose any inseparable incidental constituents and the actual wet basis.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `mcgm-girgaon-beach-tender-2020`

###### Separately received PET bottles (`pet_bottle_waste_out`)

This waste exit applies when sorting produces a separately identified and accepted PET bottle stream.

- Selected flow: Discarded polyethylene terephthalate beverage bottle
- Flow property / unit: Mass / kg
- Amount rule: Record net scale mass only for a separately received stream of discarded PET beverage bottles with verified identity and receiving record. Where absent or rejected into the residual stream, do not add another exit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `mcgm-girgaon-beach-tender-2020`

###### Discarded collection liner (`spent_polyethylene_liner_out`)

Keep used liners distinct from collected anthropogenic litter in the custody ledger.

- Selected flow: Discarded polyethylene litter collection liner
- Flow property / unit: Mass / kg
- Amount rule: Record separately only if the receiver records a distinct liner waste stream with measured net mass. Where liners themselves go into the residual waste stream, retain their contribution as a separately documented component of its mass and avoid double counting. Exclude reusable-container tare.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `mcgm-girgaon-beach-tender-2020`

###### Discarded protective glove (`spent_nitrile_glove_out`)

Keep used gloves distinct from collected anthropogenic litter in the custody ledger.

- Selected flow: Discarded nitrile rubber protective glove
- Flow property / unit: Mass / kg
- Amount rule: Use net weighed mass where the used protective glove goes to a distinct documented waste stream. If disposed within the residual stream, preserve the component and its origin in the ledger without adding another exchange.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `mcgm-girgaon-beach-tender-2020`

##### Elementary flows

###### Direct fossil carbon dioxide (`fossil_carbon_dioxide_air_out`)

This elementary exchange represents direct fossil combustion emissions to air from attributable operator mobilization.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or appropriately calculated fossil carbon dioxide emitted on qualifying road legs divided by A.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-mobile-ghg`, `ipcc-mobile-combustion-2006`

###### Biogenic carbon dioxide from road mobilization to air (`mobilization_exhaust_biogenic_co2`)

Use for the evidenced biogenic exhaust fraction only. Require the actual fuel blend and documented biogenic carbon basis. Balance fossil and biogenic fractions to the same total CO2 using disjoint carbon amounts.

- Selected flow: Biogenic carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass from verified in-boundary road legs divided by A.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `record_vehicle_emissions`
- Sources: `epa-mobile-ghg`; `ipcc-mobile-combustion-2006`

###### Methane from road mobilization to air (`mobilization_exhaust_ch4`)

Use source-specific CH4 measurement or an activity and factor matched to the actual engine, fuel and operating mode. Keep exhaust distinct from any noncombustion release.

- Selected flow: Methane to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass from verified in-boundary road legs divided by A.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `record_vehicle_emissions`
- Sources: `epa-mobile-ghg`; `ipcc-mobile-combustion-2006`

###### Nitrous oxide from road mobilization to air (`mobilization_exhaust_n2o`)

Use source-specific N2O measurement or a factor on the supported road-vehicle and duty basis. Verify the vehicle, fuel and control scope. Keep an uncovered amount unresolved.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass from verified in-boundary road legs divided by A.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `record_vehicle_emissions`
- Sources: `epa-mobile-ghg`; `ipcc-mobile-combustion-2006`; `epa-moves6-overview-2026`

###### Carbon monoxide from road mobilization to air (`mobilization_exhaust_co`)

Use pollutant-specific exhaust evidence covering the actual engine controls, cold or warm state, and load. Keep measurements of other CO sources separate.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass from verified in-boundary road legs divided by A.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `record_vehicle_emissions`
- Sources: `epa-moves6-overview-2026`

###### Nitrogen oxides expressed as nitrogen dioxide from road mobilization to air (`mobilization_exhaust_nox`)

Use only for an aggregate exhaust result with a documented compatible NO2-equivalent mass basis. Do not substitute it for released NO2 alone, or sum it with NO or NO2 amounts covering the same exhaust. Where reporting individual species, use measured or validated separate species and disjoint coverage.

- Selected flow: Nitrogen oxides expressed as nitrogen dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass from verified in-boundary road legs divided by A.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `record_vehicle_emissions`
- Sources: `epa-moves6-overview-2026`

###### Sulfur dioxide from road mobilization to air (`mobilization_exhaust_so2`)

Use measured SO2 or a matched method with the actual fuel sulfur and documented sulfur conversion and control coverage. A fuel purchase or limit does not establish SO2 released.

- Selected flow: Sulfur dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass from verified in-boundary road legs divided by A.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `record_vehicle_emissions`
- Sources: `epa-moves6-overview-2026`

###### Exhaust particulate matter no larger than 2.5 micrometres from road mobilization to air (`mobilization_exhaust_pm25`)

Use only the measured or modeled exhaust PM2.5 fraction on the method's compatible aerodynamic cut and filterable or condensable basis. Record aftertreatment and regeneration where relevant. Exclude abrasion and resuspension. Do not sum overlapping particle size fractions or count separately reported constituents twice.

- Selected flow: Exhaust particulate matter no larger than 2.5 micrometres to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable emitted mass from verified in-boundary road legs divided by A.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `record_vehicle_emissions`
- Sources: `epa-moves6-overview-2026`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct_then_shared` | Labor-linked travel, equipment support and common supplies | Trace material, fuel and metered electricity directly by work and shift logs. For shared support, subdivide by meter, vehicle leg and batch issue first. Attribute remaining measured resource totals using a physical driver tied to consumption, such as equivalent fuel-use states and verified operating time for the same vehicle duty. Declare the competing functions, driver, measured shares, reconciliation and uncertainty. Flag a material unsupported allocation as incomplete. | `alcudia-manual-beach-contract-2017`, `mcgm-girgaon-beach-tender-2020` |
| `retain_rework_in_cohort` | Repeat passes, rejected patches and failed inspection | Keep original-event travel, failed work, repeat passes and corrections attributable to the declared event in exchange totals. Count a place only once when it passes acceptance within the event. A wholly failed or open event contributes no qualified service output. Retain its actual loads in the declared performance cohort or disclose their separately reported results and coverage. | `mcgm-girgaon-beach-tender-2020`, `defra-litter-refuse-code` |
| `keep_first_transfer_and_service_distinct` | Service output and litter custody | Treat waste transfers as tracked material exits. Reconcile the actual residual and segregated streams to the documented recipient, including tare and any incidental foreign matter or service consumables. Add no service area or avoided burden from collected mass, sale, recycling intent or a custodian change. Link downstream waste management once under the receiving arrangement. | `mcgm-girgaon-beach-tender-2020`, `defra-litter-refuse-code` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Use these standalone ledgers on the same declared event and any original-event corrections. Formal exchange-level links require confirmation of native identity and measurement compatibility.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `record_geometry_acceptance` | `manual_beach_collection` | Eligible and accepted service coverage | Survey and signed acceptance | Work order, sector and event IDs, survey time, weather, waterline, measured polygons, coordinate system, map resolution, restriction and closure polygons, initial litter observation, worked coverage, inspection criteria and outcome, inspector and signature | Map the authorized boundary and observed excluded polygons, corroborate completed coverage using field logs or mapped walked boundaries, and retain a signed map-linked decision from the authorized inspector. | m2 | Each event, sector change and final inspection | Pre-work baseline through final correction and signed acceptance | Designated sector, excluding inaccessible and restricted areas | Union the uniquely accepted eligible geometry within the event and retain the input evidence for the reference flow | Approved map, raw survey or verified site mapping, work log, calibration or resolution record, signed inspection |
| `record_operator_resources` | `manual_beach_collection` | Attributable materials and operational support | Issue, shift, meter and fuel records | Event ID, material specification, stock issues and returns, lot unit mass, staffing, vehicle, fuel and measurement basis, beginning and ending readings and refuelling, trip purpose, meter ID, coverage, charging and operating times | Reconcile measured materials, meters and vehicle fuel to uses with matching time, location and work purpose. Record related corrections, actual disjoint common loads and any measurement or attribution gaps. | kg, L, kWh, h, km | Each issue, trip or metered interval and stock cutoff | Job assignment through gate including linked corrective work | Staging, attributable on-duty travel, field and first collection point | Use attributable exchange totals per reference flow | Issue and return entries, calibration, supplier or fuel evidence, time or meter data and reconciled joint loads |
| `record_first_custody` | `manual_beach_collection` | Material custody and stock reconciliation | Tared scale tickets, stock ledger and receiving dockets | Event and batch ID, stream class, sampling or sorting evidence, receiver and custody point, dates, gross and tare, scale ID, wet condition, separated natural content and service consumables, opening and closing quantities, later disposition of holds | Match each physical batch to a uniquely identified movement and receiver. Record verified load composition, tare, measured mass, opening and closing stock, rejections and changes in custody. Verify a signed no-litter entry for a completed zero-collection event. | kg | Each weighed lot, transfer and stock cutoff | Same event through first on-site custody and separately tracked retention | Worked sector, holding area and designated on-site collection point | Reconcile each stream and attribute unique first-gate transfers per reference flow | Calibrated scale ticket, tare check, signed receiver receipt or zero record, documented stock and mixture reconciliation |
| `record_rework_exclusions` | `manual_beach_collection` | Corrections, unsuccessful work and uncovered area | Event change and exception log | Original event ID, overlapping areas and closure polygons, work time, cause of rejection or exception, observed natural or hazardous material, corrective action, actual load IDs and acceptance result | Log every repeat or cancelled pass against the original geometry and effort. Retain evidence for excluded areas and unresolved occurrences. Confirm what was actually accepted once. | m2, h | Each exception or corrective pass | Original event, any linked corrective work and reporting cutoff | Same sector and adjoining exclusion boundary | Exclude duplicates and unresolved patches from reference area while retaining attributable exchange totals | Change history, original and amended map, shift record, acceptance or unresolved disposition |
| `record_vehicle_emissions` | `manual_beach_collection` | Direct vehicle emissions | Fuel and exhaust evidence ledger | Trip and event IDs, vehicle and engine class and model year, actual fuel and biofraction/sulfur, tank and supply records, technology and aftertreatment, payload and road grade where relevant, distance, starts, running or idle and temperature, measured exhaust or factor version and basis, net burned basis, actual receiving compartment and transport dataset coverage | Match actual on-duty road legs and rework to representative tailpipe sampling or a supported local or transferable source-specific method. Verify distinct coverage by mode and actual workload, with no overlap with linked transport or excluded travel. Record detection limits and unsupported outlets or duty separately. | L fuel, kg pollutant | Each used vehicle and applicable factor stratum | Same attributed vehicle legs as the resource ledger | In-boundary contractor mobilization | per reference flow | Fuel and duty records, factor provenance and applicability or measurement QA, review of linked background coverage |


### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calculate_accepted_area` | Reference service and denominator | Determine A as the horizontal area of the union of walked and signed accepted polygons after clipping to the eligible event sector and removing closed, restricted and unworked geometry. Require A greater than zero for a qualified inventory. Keep distinct service events separate before any declared aggregation. | Event boundary and exclusions, worked and approved polygons, area method, inspection sign-off and transfer or signed zero record | Accepted area A in m2 | `alcudia-manual-beach-contract-2017`, `mcgm-girgaon-beach-tender-2020`, `defra-litter-refuse-code` |
| `normalize_service_inventory` | Foreground exchanges | For each atomic exchange divide the attributable event quantity by A. Include covered support, rejections and same-event corrections in the numerator. For matched events under the same strata, divide summed exchange totals by summed A and retain event-specific acceptance and allocation records. | Actual attributed exchange totals, event assignments, rework records, allocation shares, accepted area | Inventory per reference flow | `alcudia-manual-beach-contract-2017`, `mcgm-girgaon-beach-tender-2020` |
| `reconcile_litter_streams` | Material transfer, storage and custody | Subtract matched tare from gross and report actual material at handoff. When a disposable liner forms part of the received load, account for its material mass once even if tared out to obtain litter-only mass. Match opening stock plus measured additions to outgoing loads plus closing stock and documented changes. Record natural constituents and service-generated discarded items separately from anthropogenic litter pickup by measured component or actual segregated mass. Treat a combined receiving stream as a single exit and retain its known makeup separately. Investigate unexplained differences against actual scale and field uncertainty. | Matched gross and tare, stocks, distinct stream IDs and receiving dockets, measured components, incidental wetting and discrepancies | Reconciled net kg by physical exit and documented unresolved mass | `mcgm-girgaon-beach-tender-2020`, `defra-litter-refuse-code` |
| `mobilization_fuel_and_burn` | Verified road support fuel | Reconcile opening usable fuel and deliveries to closing usable fuel, returns or outward transfer, measured burn, documented noncombustion losses and any unresolved difference. Attribute only covered legs and corrections. Supply equals attributable actual burn plus evidenced attributable unburned loss once, excluding usable stocks carried or returned. Use burn only for fuel-based exhaust factors. Record actual destinations of unburned losses independently. Report an elementary release only for an identified substance and actual receiving compartment, with evidence of released quantity. | record_operator_resources, record_vehicle_emissions, matched stock and trip records | Event-attributed supply and burn in L by grade, losses and actual fates | `epa-mobile-ghg`, `ipcc-mobile-combustion-2006` |
| `calculate_attributed_resources` | Shared resources and direct emissions | Reconcile all measured resource totals to direct and shared loads over the same interval. Allocate only measured common use with documented driver shares that together account for the full common load. Sum exhaust by actual source, species and disjoint interval. Use measured mass, representative concentration times compatible discharged gas volume, or matched road activity times a supported factor. Use actual burn for fuel-based factors, verified starts for start factors and distance or run/idle time only with a compatible operating mode. Match engine class/year, fuel and controls, relevant temperature and load. Split fossil and biogenic carbon on measured blend or fuel-origin evidence. Keep NOx and particle fraction bases distinct and do not add any full-use linked transport for the same activity. Pass raw attributed quantities to normalization. | Site resource totals, joint duty records, measured fuel and exhaust or applicable factor, background boundary | Cohort resource and pollutant totals for normalization and explicit unmeasured coverage | `epa-mobile-ghg`, `ipcc-mobile-combustion-2006`, `epa-moves6-overview-2026` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_signed_area` | Reference denominator | Require consistent dated work, geometry and inspection records linked to the same event. Confirm known excluded geometry, area measurement method, unique area and required contract inspection or sign-off. | Signed inspection, lineage to surveyed or verified source map and spatial intersection and deduplication checks |
| `quality_custody_ledger` | Material outputs | Require traceable gross, tare, mass condition, stream, responsibility and first recipient for released material. A zero requires signed evidence of completed coverage with no eligible litter found. Unknown components, unresolved retention and transfers remain explicit. | Scale checks and reconciled tickets, signed receipt or no-litter record, disposition or open stock log |
| `quality_matched_loads` | Inputs, emissions and attributed burdens | Require matching site, time and activity for material and energy, evidenced usage and shared-load reconciliation. Flag transfer from a different site or route, unknown material exclusions and any unsupported exhaust or background coverage. | Meter and fuel ledger, stock and time sheets, duty logs, factor rationale or measured emissions, uncertainty and completeness statement |
| `quality_comparable_strata` | Aggregated or comparative results | Stratum records must document eligible surface, accessibility, starting litter load or verified ordinal class, inspection criterion and method, tide and weather, service frequency and covered interval, hand tool route and custody conditions. Disclose heterogeneity and evaluate whether aggregation or comparison is justified. | Work orders, environmental and baseline logs, inspection standard, comparisons of sector and cohort boundary and traceable exclusions |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_qualified_geometry` | Reference flow and cohort | Reject a claimed reference area with no signed acceptance, eligible and walked mapped overlap, documented area method, or positive unique accepted area. Reject repeat counts within an event and claimed outputs with unresolved first custody or missing no-litter sign-off. | `mcgm-girgaon-beach-tender-2020`, `defra-litter-refuse-code` |
| `validate_matched_measurement` | Foreground inventory | Require all quantified amounts to use the same disclosed event cohort and normalization per reference flow. Reject net masses below zero, contradictory cross-boundary double counting, or totals which cannot be reconciled to documented meter, mass or stock evidence within justified uncertainty. | `mcgm-girgaon-beach-tender-2020` |
| `validate_claim_coverage` | Dataset interpretation | Report undocumented inventory gaps separately from evidenced absences, and disclose unsupported comparisons when beach condition, access, timing or acceptance differs. Verify native identity, property and unit support for the reference service and used inventory exchanges before linking. Withhold qualified results when a material input, outgoing flow or service gate is unresolved. Restrict claims to the measured service and boundary. | `defra-litter-refuse-code`, `fwc-beach-cleaning-guidance` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Secondary dataset for documented, accepted manual litter collection on a visitor beach |
| downstream_use | Link once for a matching eligible sector service, event, assessment and custody gate. Represent waste transport and fate separately under the verified receiving arrangement. |
| allowed_use | Site-based modelling and justified comparison of qualified manual visitor beach litter collection with matched gate and comparability qualifiers |
| excluded_use | Generic coastal remediation, cleanup of freshwater or marine water, mechanized grooming, downstream waste management, removal of natural wrack and estimates of pollution avoided, habitat restoration or ecological benefit |
| required_metadata | Contract and roles, geography and period, dated map and method, planned exclusions and actual conditions, litter definition and acceptance, event records, receiver, actual inventory and normalization, allocation and responsibility |
| required_quality_disclosure | Spatial coverage and resolution, measurement uncertainty and included event share, signed checks, collection and custody coverage, unresolved flows and materials, allocation completeness and comparability. Route-specific quantitative ranges require compatible primary evidence. |
| update_trigger | Change in work route, included area or restriction rules, condition and inspection standard, material custody gate, measured resource boundary or verified evidence for native flows and site quantities |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-other-sanitation-2025 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, PDF pp. 516–518](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=518) | Inclusion of beach cleaning and drain unblocking in subclass 94590 and the separation of remediation and sweeping |
| alcudia-manual-beach-contract-2017 | standard | [Empresa Municipal de Serveis d’Alcúdia, administrative specifications for the manual beach cleaning contract, file 04/2017, section B and clauses 6 and 32](https://www.alcudia.net/export/sites/default/Emsa/ca/documentos/contractacio/03.-PCA-04-2017-Neteja-manual-de-platges.pdf) | Dedicated paid manual beach cleaning procurement and contractual specification of service |
| mcgm-girgaon-beach-tender-2020 | standard | [Municipal Corporation of Greater Mumbai, Girgaon beach cleanliness tender, sections 7 and 10, especially pp. 99–100 and 107](https://www.mcgm.gov.in/irj/go/km/docs/documents/Tenders/ETH/ETH_25062026_160720.pdf#page=100) | Primary example of contract work verification, cross-signed daily reports, protective consumables and measured refuse linked to receiving evidence within a wider cleanup contract |
| defra-litter-refuse-code | official_guidance | [Defra, Code of practice on litter and refuse, beach grading and paragraphs 9.55–9.62](https://www.gov.uk/government/publications/code-of-practice-on-litter-and-refuse/code-of-practice-on-litter-and-refuse#beaches) | Amenity beach designation, inspection condition examples, manufactured or processed litter and distinction from natural material |
| fwc-beach-cleaning-guidance | official_guidance | [Florida Fish and Wildlife Conservation Commission, Mechanical Beach Cleaning Guidelines, Beach Cleaning section](https://myfwc.com/wildlifehabitats/wildlife/sea-turtle/beach-activities/beach-cleaning-guidelines/) | Evidence for natural material retention, restrictions in sensitive areas and distinction between hand and machine routes |
| ipcc-mobile-combustion-2006 | official_guidance | [2006 IPCC Guidelines, Volume 2, Chapter 3, §§3.2.1 and 3.3.1](https://efdb.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | Road and nonroad GHG methods, by actual source and activity basis. No default factor is selected by this PCR. |
| epa-mobile-ghg | official_guidance | [U.S. EPA, Direct Emissions from Mobile Combustion Sources, §§2.1–2.4 and 4](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | Road and nonroad CO2, CH4 and N2O methods, biogenic carbon and measured activity, and reconciliation of fuel purchases versus combustion. |
| epa-moves6-overview-2026 | method_factor | [U.S. EPA, Overview of MOVES6, EPA-420-R-26-005, Table 1-1 and §§3.1–3.3, 4.1](https://www.epa.gov/system/files/documents/2026-10/420r26005.pdf) | Pollutant coverage by model and source, and separate running, start and idle modes. Nonroad N2O requires other compatible evidence. No local rates are transferred. |
