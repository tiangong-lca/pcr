---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-elevators-and-escalators
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Planned preventive maintenance of existing hydraulic passenger elevators

## 1. Scope and Applicability

This PCR covers a separately contracted, fee-based planned preventive maintenance service for one identified existing customer-owned hydraulic passenger elevator at its installed site during one declared service period. It starts with the authorized asset-specific schedule and documented starting condition. The service includes the eligible visits and their associated checks, separately measured work and test resources, in-scope follow-up and attributable residuals. It ends when the contract's authorized representative accepts the matched asset-period service record after reviewing its required scope and the disposition of outstanding items. The customer retains the installed asset throughout. The provider delivers the maintenance service and its acceptance record.

CPC 3.0 `87157` includes maintenance and repair of elevators, goods lifts, escalators and moving pavements. This PCR covers a narrower subset. Exclude traction passenger elevators, goods lifts, escalators, moving walks and platform lifts from this profile. Separate independent statutory inspection, recertification and the contractor's assistance with those separately identified activities, emergency call-outs and corrective repairs outside the declared schedule, modernization, installation under CPC 3.0 `54691`, routine passenger-operation electricity and building operations. Real bundled contracts may list these activities alongside preventive maintenance. Use separately identifiable work and resource records to establish eligibility (`unsd-cpc3-elevator-maintenance-2025`, `unsd-cpc3-lift-installation`, `mobile-elevator-maintenance-2020`, `rockville-elevator-maintenance`, `surrey-lift-maintenance-2022`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-elevators-and-escalators |
| classification_refs | CPC 3.0 `87157`, narrower planned preventive maintenance of one hydraulic passenger elevator per declared period (`unsd-cpc3-elevator-maintenance-2025`) |
| covered_products | Fee-based planned preventive maintenance of an identified existing hydraulic passenger elevator installed at the customer's site, through authorized acceptance of its matching asset-period record |
| excluded_products | Other elevator types, separate statutory inspection and assistance, emergency repair outside scheduled scope, modernization, installation, routine operation, equipment sale and other building services |
| representative_product | One accepted asset-period for an identified existing hydraulic passenger elevator with a declared visit and verification schedule |
| production_route | Authorized asset and schedule → eligible visits and documented in-scope verification → resolution or authorized contract-compliant disposition of open work → acceptance of matched asset-period record |
| market_state | Contracted on-site service accepted for the defined asset-period, with subsequent linked follow-up and residuals tracked to disclosed evidence cutoffs |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Delivered and accepted planned preventive maintenance for one identified customer-owned hydraulic passenger elevator at its installed site |
| How much | One unique accepted asset-period under one defined contract scope |
| How well | Match asset, dates and schedule revision to completed eligible obligations, actual check evidence against the applicable contract and technical references, recorded exceptions and disposition, and signed or equivalent authorized acceptance |
| How long or cycle | One declared service period from authorized start through acceptance of that period's record, retaining actual late completion and linked activity and waste evidence through stated cutoffs |
| reference_flow_link | `accepted_elevator_maintenance` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted planned hydraulic passenger elevator maintenance service for one asset-period |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | pseudonymous asset key and installed site; hydraulic passenger configuration and asset condition at start; owner and payer; contract scope and revision; period start and end and required visit schedule; applicable verification record and status; authorized acceptance role and date; material supply and waste custody; repeat-work and waste cutoffs; metering and cohort scope |

One `item` means one qualifying asset-period and maps one-to-one to native `Item(s)`. A technician visit, a recorded test, and a customer asset identifier are each insufficient to define an additional service output. Disclose period length, scheduled obligations, asset configuration and starting condition as comparability qualifiers. A fee or a generic service report alone supplies insufficient evidence of acceptance.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_accepted_period` | Reference service output | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one unique asset-period at first valid acceptance. Merge revisions, rescheduled visits, repeat checks and linked corrections. An unresolved, cancelled or terminally failed period contributes zero accepted outputs. |
| `measure_test_intervals` | Documented test time and electricity | Time and energy | h, kWh, MJ | Keep actual test elapsed time and staff-hours as distinct recorded quantities, and match meter intervals to the asset and eligible activity. Use 1 kWh = 3.6 MJ where needed. Operating duration or nameplate power alone cannot quantify electrical use. |
| `measure_material_state` | Eligible material issues and residuals | Net mass and number of items | kg, item | Use actual net mass by formulation or residual state, with recorded product-specific density at the measured condition if source volume must be converted. Keep part counts by part number and state, and measure residual mass independently when required for a provider. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Installed existing customer-owned hydraulic passenger elevator, observed condition and authorized planned-service schedule for its declared period |
| starting_condition_role | foreground_start |
| product_classification_scope | Planned preventive maintenance and qualified asset-period record acceptance for one existing hydraulic passenger elevator |
| recursive_input_rule | Linked correction of the original planned work stays with its originating asset-period. For a qualifying subcontracted activity, use an evidenced disjoint subcontract service inventory or its constituent measured burdens once. |
| upstream_dataset_requirement | Link actual attributable electricity, consumables, covered parts, mobilization and deliveries once. Match residual transport and treatment to the actual next receiver when included. Carry already-installed equipment and routine building-operation burdens in the encompassing asset model. |
| disclosure | Declare contract partition, starting condition, accepted scope, matching cohort and cutoff, material supply, actual transport and metering coverage, shared-load bases, unresolved exchanges and treatment paths. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_authorized_scope` | `authorize_period`, `planned_visit` | Bind the existing asset, work schedule, documented starting condition, fee scope and exclusions at authorization. Separate separately mandated inspection assistance and external statutory services even if listed on the maintenance contract. If eligible work cannot be isolated from bundled excluded work, disclose the unresolved boundary and withhold a complete profile. | `unsd-cpc3-elevator-maintenance-2025`, `unsd-cpc3-lift-installation`, `mobile-elevator-maintenance-2020`, `rockville-elevator-maintenance` |
| `boundary_check_and_accept` | `verify_accept` | Include evidence of actual checks required within the planned-service scope and linked failed or repeated checks. Use the applicable contract and technical reference revision to document results, exceptions and authorized disposition, then match the acceptance to the same asset-period. Treat statutory certification as a separate activity and retain its source as contextual evidence only when needed. | `mobile-elevator-maintenance-2020`, `rockville-elevator-maintenance`, `surrey-lift-maintenance-2022` |
| `boundary_site_energy` | `planned_visit`, `verify_accept` | Trace authorized activity and directly attributable mobilization, work electricity and test demand on the covered asset or portable instruments. Exclude ordinary passenger operation and unrelated site demand using measured separation or justified attribution. Disclose the meter perimeter and counterfactual baseline when a baseline is subtracted. | `rockville-elevator-maintenance`, `ghg-product-standard-2011` |
| `boundary_road_combustion` | `planned_visit` | Choose one representation for each attributable road leg. For direct modelling, link upstream-only supply for attributable fuel burned and documented attributable unburned losses. Record tailpipe exchanges for combustion and track loss fates separately. For a provider transport dataset, confirm the matching vehicle, trip activity and covered stages, including any return legs. A dataset covering both fuel supply and vehicle operation replaces both links for its covered legs. Document and fill any separately evidenced gaps once. | `ghg-product-standard-2011`, `ipcc-road-mobile-2006`, `epa-direct-mobile-ghg-2023` |
| `boundary_residual_custody` | `residual_handoff` | Track attributable waste and customer property through holding and first evidenced transfer; link subsequent treatment once in the wider model. Disclose the cutoff and keep unresolved releases distinct from captured waste and pending stock. | `epa-used-oil`, `ghg-product-standard-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `authorize_period` | Asset-period authorization and schedule | required | Every candidate asset-period | Establish asset, current condition, ownership, eligibility and scope | per reference flow |
| `planned_visit` | Planned visit execution, mobilization and material use | required | Each eligible activity or attempted visit | Record attributable travel, work resources, consumed stock and linked corrections | per reference flow |
| `verify_accept` | In-scope verification and record acceptance | required | All in-scope checks and record dispositions | Link check history, electricity and one authorized outcome | per reference flow |
| `residual_handoff` | Residual stock and custody mapping | required | Each eligible attempt, recording observed residuals or evidenced absence | Distinguish physical return, waste receiver, unresolved release and pending stock | per reference flow |

This on-site service involves the same installed asset throughout. Asset work access and acceptance are ledger events. Parts incorporated in the customer asset are material inputs to the service and may be shown in the enclosing asset inventory through one burden link. Add a separate physically specific exchange for each other material formulation, part type, power source, waste or demonstrated direct release that occurs. The listed conditional rows illustrate applicable exchange identities. The external evidence supports boundary and recording choices. Route-specific quantities, ranges, material replacement frequency and test use must come from the matched sites.

### Process: Asset-period authorization and schedule (`authorize_period`)

Record the approved scope, eligible schedule and observed starting condition for the installed asset. The authorization ledger qualifies later work and acceptance records. The installed asset stays at the customer's site and generates no physical intake exchange in this process.

### Process: Planned visit execution, mobilization and material use (`planned_visit`)

#### Inputs

##### Product flows

###### Grid electricity for scheduled service work (`work_electricity`)

Record site-supplied grid electricity directly attributable to planned visit work, including portable equipment where applicable. Identify the actual market, circuit, time window and supply. Deduplicate the corresponding test intervals and shared upstream meter readings.

- Selected flow: Grid electricity
- Flow property / unit: Energy `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Sum nonoverlapping metered work demand and any defensible share of measured common loads for this supply.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard-2011`

###### Road diesel for service mobilization (`road_diesel`)

For directly modelled diesel service-vehicle legs, record the actual road fuel, its documented blend and the amounts burned or lost without combustion. Record other fuels or traction electricity as separate applicable inputs. Apply `boundary_road_combustion` to provider-modelled legs.

- Selected flow: Road diesel fuel
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Sum attributable fuel burned and documented attributable unburned losses for the supply quantity. Allocate shared quantities before normalizing to one accepted asset-period.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_road_vehicle`
- Sources: `ghg-product-standard-2011`, `epa-direct-mobile-ghg-2023`

###### Mineral-based hydraulic oil added under the declared scope (`mineral_oil_in`)

Record the identified mineral-based hydraulic oil if an eligible visit actually consumes it. Retain product, supplier, quantity, stock movement and custody for the amount consumed. Use a distinct product exchange for a synthetic or other actual formulation.

- Selected flow: Mineral-based hydraulic oil
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Measure net oil issued and consumed, reconciling unused returns and stock for the identified product.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `rockville-elevator-maintenance`

###### Compatible new cartridge fuse used under the declared scope (`new_cartridge_fuse`)

Include a new cartridge fuse only when its type, source and actual consumption are evidenced for a visit in the defined schedule. Keep other part types as separate exchanges. Trace items used in linked failed attempts, unused returns and the owner of supplied stock.

- Selected flow: New cartridge fuse for the declared elevator configuration
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Count net consumed fuses by compatible part number and observed state.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `mobile-elevator-maintenance-2020`

#### Outputs

##### Elementary flows

For directly modelled combustion legs, quantify applicable exhaust per covered route using `cp_road_vehicle` and the calculation rules below. Route records for battery-only travel can support absence of tailpipe combustion. Exclude non-road engines and non-exhaust emissions from these cards. Create separate atomic cards when other applicable tailpipe species are identified by a compatible model or measurement. Mark an exchange as absent only with evidence. Unknown composition, activity, factor applicability or measured quantity leaves the affected exchange unresolved.

###### Fossil carbon dioxide in road-vehicle exhaust (`road_fossil_co2`)

Include the fossil carbon fraction of fuel actually burned on covered road trips.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Estimate fossil CO₂ from matched fossil fuel burn and disclose the carbon-origin basis.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_road_vehicle`
- Sources: `ipcc-road-mobile-2006`, `epa-direct-mobile-ghg-2023`

###### Biogenic carbon dioxide in road-vehicle exhaust (`road_biogenic_co2`)

Include when fuel records establish a biogenic carbon fraction in the fuel burned.

- Selected flow: Biogenic carbon dioxide to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Estimate biogenic CO₂ from the documented blend component and its actual biogenic carbon content.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_road_vehicle`
- Sources: `ipcc-road-mobile-2006`, `epa-direct-mobile-ghg-2023`

###### Methane in road-vehicle exhaust (`road_ch4`)

Account for CH₄ from the actual road-vehicle fuel and configuration, including biofuel blends where used.

- Selected flow: Methane to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use a matched on-road CH₄ factor and activity or a representative measured mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_road_vehicle`
- Sources: `ipcc-road-mobile-2006`, `epa-direct-mobile-ghg-2023`

###### Nitrous oxide in road-vehicle exhaust (`road_n2o`)

Account for N₂O from the actual fuel and exhaust-control configuration of the service vehicle.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use a matched on-road N₂O factor and activity or a representative measured mass, accounting for the actual aftertreatment.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_road_vehicle`
- Sources: `ipcc-road-mobile-2006`, `epa-direct-mobile-ghg-2023`

###### Carbon monoxide in road-vehicle exhaust (`road_co`)

Include applicable CO from running, start and idle exhaust according to the coverage of the selected method.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use matched CO activity and rates or representatively measured CO mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_road_vehicle`
- Sources: `epa-moves6-onroad-2026`

###### Nitrogen oxides in road-vehicle exhaust (`road_nox`)

Use the NOₓ reporting basis of the source. Add no separate NO or NO₂ exchange for constituents already represented by this total.

- Selected flow: Nitrogen oxides as nitrogen dioxide equivalent to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use matched NOₓ activity and rates or measured mass, with a documented conversion to mass as NO₂ where needed.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_road_vehicle`
- Sources: `epa-moves6-onroad-2026`

###### Fine particulate matter in road-vehicle exhaust (`road_pm25`)

Include primary exhaust PM₂.₅. Keep brake and tire wear separate and avoid overlaps with a broader PM total or with separately reported exhaust fractions.

- Selected flow: Particulate matter at most 2.5 µm aerodynamic diameter to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use a matched primary exhaust PM₂.₅ rate and activity or representative measured mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_road_vehicle`
- Sources: `epa-moves6-onroad-2026`

###### Sulfur dioxide in road-vehicle exhaust (`road_so2`)

Account for applicable SO₂ using the actual sulfur content of the fuel burned and a compatible road-diesel sulfur model, or representative exhaust measurements.

- Selected flow: Sulfur dioxide to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Multiply matched burned fuel mass by sulfur mass fraction, fraction of sulfur released as SO₂ and the SO₂/S mass ratio, or use representative measured SO₂ mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_road_vehicle`
- Sources: `epa-moves-road-fuel-2020`

###### Ammonia in road-vehicle exhaust (`road_nh3`)

Include NH₃ where the actual engine and controls make it applicable, including evidenced ammonia slip from selective catalytic reduction.

- Selected flow: Ammonia to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use matched NH₃ rates and activity for the installed controls and operating modes or representative measured mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_road_vehicle`
- Sources: `epa-moves6-onroad-2026`

### Process: In-scope verification and record acceptance (`verify_accept`)

#### Inputs

##### Product flows

###### Grid electricity for in-scope verification (`test_electricity`)

Record matched eligible test intervals for the elevator or external instruments, including attributable repeat runs and test-specific standby. Deduplicate intervals already recorded as work electricity. When passenger service or excluded checks overlap the circuit, use measured disaggregation or an evidenced background baseline matched to that circuit and activity. Missing separation makes the affected energy estimate incomplete.

- Selected flow: Grid electricity
- Flow property / unit: Energy `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Sum metered attributable check electricity for the identified grid supply, subtracting an independently evidenced background component only where applicable.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `rockville-elevator-maintenance`, `ghg-product-standard-2011`

#### Outputs

##### Product flows

###### Accepted planned hydraulic passenger elevator maintenance service (`accepted_elevator_maintenance`)

Count only the first valid authorized acceptance of the scoped records for one identified asset-period. An updated report or a linked correction preserves the existing service key. The elevator remains the customer's property in its installed location.

- Selected flow: Accepted planned hydraulic passenger elevator maintenance service for one asset-period
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-elevator-maintenance-2025`, `mobile-elevator-maintenance-2020`, `rockville-elevator-maintenance`

### Process: Residual stock and custody mapping (`residual_handoff`)

#### Outputs

##### Waste flows

###### Captured used mineral-based hydraulic oil sent to a waste receiver (`used_mineral_oil_waste`)

When collected and classified for the actual site as this waste stream, record its net transferred mass, stock changes, source asset-period, receiver and accepted route. Previously installed oil may enter the residual ledger independently of fresh oil input. Oil captured in other media and evidenced direct releases require separate physically specified records.

- Selected flow: Waste mineral-based hydraulic oil
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use tared net transferred mass matched to the source lots and documented receipt.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `rockville-elevator-maintenance`, `epa-used-oil`

###### Discarded cartridge fuse sent to a waste receiver (`cartridge_fuse_waste`)

Include a discarded fuse from eligible work when the first receiving record confirms waste status. Keep removed items distinct from rejected unused replacements, returns as customer property, and pending stock. If waste classification or receiver differs, create distinct records and resolve the applicable identities.

- Selected flow: Waste cartridge fuse
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record tared net mass transferred and the corresponding part count by origin and fate.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `mobile-elevator-maintenance-2020`, `ghg-product-standard-2011`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct_then_shared` | Shared trip, visits, circuit and equipment demand | Assign exclusive records directly to the eligible asset and work line. After subdivision, apportion any eligible measured common total over a documented physical driver for that total: for example, observed distance by stop-linked legs for shared mobilization when representative, or duty-weighted equipment occupation for shared electrical loads. Include all activities served by the shared total in the driver denominator, including excluded activities. Check conservation and disclose sensitivities or missing driver coverage. | `ghg-product-standard-2011` |
| `allocate_attempts_to_origin` | Missed, repeated, failed and reopened work | Trace all evidenced eligible resource use from missed visits, failures, rescheduling and callbacks fulfilling the same schedule to the original asset-period. Include terminal unsuccessful in-scope work in the same eligible closed cohort numerator and report it separately. Keep open-period burdens and unrelated emergencies separate. Disclose late records and reopen original ledgers when the accepted data window is formally revised. | `mobile-elevator-maintenance-2020`, `rockville-elevator-maintenance` |
| `allocate_residual_fates` | Accepted service and residuals | Attribute service burdens to the accepted service. Keep asset ownership, customer-property returns, segregated waste and closing stock explicit. Link actual treatment and transport once under the declared downstream convention. A waste receipt shows custody transfer but provides no basis by itself for an avoided-production credit. | `epa-used-oil`, `ghg-product-standard-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_scope` | `authorize_period` | Asset-period eligibility | Contract and asset register | Pseudonymous asset, hydraulic passenger configuration, site, owner, payer, contract and revision, opening condition, period dates, expected visit IDs, required records and excluded lines | Match the contractual schedule to the installed asset register and authorized scope before matching work records | item, date | At authorization and each approved scope revision | Period setup through first acceptance and any authorized revision | Same asset and installation site | Deduplicate revisions by original asset-period key and retain a crosswalk of eligible obligations | Signed scope, asset register, schedule revision history |
| `cp_visit` | `planned_visit` | Work attempts and mobilization | Activity and travel ledger | Asset-period, work-order and activity codes, visit time, elapsed service time, staff-hours, outcome, repeat origin, trip legs, shared stops, vehicle energy or provider scope | Match authorized tickets to actual work and vehicle or provider records; identify missed and failed events and any actual consumption | h, km, kg | Each attempted visit and route | Assigned period plus documented linked activities through cutoff | Installation site and attributable travel route | Sum disjoint activities and conserve shared route totals across all serviced stops | Visit log, route log, fuel evidence or provider boundary, reconciled shared driver |
| `cp_road_vehicle` | `planned_visit` | Direct road fuel and tailpipe exhaust or external transport coverage | Route, fleet, tank and emission records | Trip and leg IDs, linked work orders and asset-periods, eligible and other stops, outbound and return distance, vehicle class and model year, engine and emission controls, fuel type and blend, measured burn or fuel stocks, receipts and transfers, unused returns, documented non-combustion loss quantity and fate, volume and density, sulfur or heating value when relevant, starts and idle time as required by the method, measured mass or factor source, edition, units and coverage, provider boundary | Match odometer, dispatch or telematics records to visits and fuel records. Reconcile tank balances and loss fates and verify the applicability and operating-mode coverage of any factor or measurement, or inspect the provider documentation for covered legs and stages. Group only comparable vehicle, fuel, control and operating strata. Preserve return legs, allocate shared totals once and reconcile all shares | km, L, kg, MJ, starts, h | Each route, fuel or blend change and applicable monitoring interval | Eligible closed cohort and linked attempted visits and callbacks through its cutoff | Actual service routes and fleet geography | per reference flow | Trip logs, tank and purchase records, fuel specification, sampling or factor documentation, evidence of shared drivers and provider coverage |
| `cp_material` | `planned_visit` | In-scope oil and part use | Supply and stock ledger | Formulation, part number, lot, supplier, owner and payer, issue, consumption, installation, unused return, reject, balance, net mass or volume and density | Reconcile issue and disposition to case visits, using tared weights or product-specific conversion evidence and retaining counts by part number | kg, L, item | Each issue, consumption, return and disposition | Period through linked correction and stock-cutoff dates | Site and stock supplying the eligible work | Sum by product and state and exclude unused returns and closing stock from consumed amounts | Invoices or customer supply records, calibration and density evidence, part and stock reconciliation |
| `cp_meter` | `verify_accept` | Scheduled-work and test electricity | Meter and activity-interval ledger | Asset-period and activity, supply, circuit, parent meter, submeter, calibration, timestamps, readings, actual test elapsed time, standby, matched background and shared driver | Match service and check intervals to meter deltas. Use direct or submetered reads first; reconcile any shared or baseline component to comparable measured conditions | kWh, MJ, h | Each eligible metered work or test interval | All applicable visit and check intervals, including linked repeats | Actual circuits and relevant portable devices at the installation site | Sum disjoint eligible work and test totals by supply; record test time separately from kWh and staff-hours | Meter map, traces, calibration, activity timestamps and reconciled shared or background readings |
| `cp_accept` | `verify_accept` | Actual checks and accepted service | Check report and authorized acceptance | Work IDs, asset-period, eligibility, declared checks and actual results, reference and revision, exceptions, unresolved or repeated items, approved disposition, acceptance authority and date | Match the completed planned-service record and actual checks to the scope and authorized acceptance evidence. Retain nonaccepted statuses and statutory work separately | item, date | Each covered check and each period disposition | Declared period through actual acceptance or other terminal disposition, with linked work to cutoff | Authorized asset-period and actual site | Count unique accepted asset-period keys; retain open, cancelled and failed counts separately | Linked check reports, change log, acceptance or rejection record and reviewer crosswalk |
| `cp_residual` | `residual_handoff` | Residual generation, stock and transfer | Residual and receiver ledger | Asset-period, lot, identity, condition, custody, opening stock, tare, gross weight, count, local classification or customer-property status, receipt, receiving route, closing stock, releases or discrepancies | Match measured net amounts and transaction dates to the first receiving records, reconcile any shared batch and retain held or unresolved amounts | kg, item | Each generation, return or transfer and at stock cutoff | Eligible visits through declared waste custody cutoff | Actual site, storage and identified receiving points | Reconcile source lots and exclusive fates; retain pending stock and separately recorded releases | Weighing and tare records, custodian or receiver receipt, route evidence and stock reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_accept_count` | `accepted_elevator_maintenance` | N is the count of unique eligible asset-periods in the declared cohort with matched planned scope, required verification and first valid authorized acceptance. A repeated record or follow-up adds zero outputs. | `cp_scope`, `cp_visit`, `cp_accept` | N accepted asset-periods and a reconciliation of all observed dispositions | `mobile-elevator-maintenance-2020`, `rockville-elevator-maintenance` |
| `calc_metered_electricity` | `work_electricity`, `test_electricity` | For each disjoint interval, use end minus start readings after checking meter continuity. Subtract an evidenced background only when the mixed load includes that component. Add exclusive demand and allocated shares of remaining measured common demand once. Convert kWh to MJ at 3.6 MJ per kWh if required. | `cp_visit`, `cp_meter`, `cp_accept` | Reconciled kWh or MJ by supply and separate work and test activity, with independent actual test hours | `ghg-product-standard-2011` |
| `calc_road_fuel` | `road_diesel` and other directly modelled road fuel | Use metered burn. Where a vehicle fuel balance is used, calculate actual combustion as opening fuel plus refills and transfers in, minus closing fuel, unused returns, transfers out and separately recorded non-combustion losses. Resolve unexplained stock differences. Convert to kg with fuel density at the documented condition where needed. Calculate the upstream supply input as attributable fuel burned plus documented attributable unburned losses, counting their supply burden once. Exclude unused returns, carryover stock and quantities attributable to other cohorts. Keep unassigned quantities unresolved. Use only actual burn for fuel-based exhaust. Record the evidenced fate of each loss as a separate captured waste stream or direct release to the actual receiving medium, as applicable. Disclose unresolved fates. | `cp_visit`, `cp_road_vehicle` | Attributable fuel supply and actual combustion quantities, separately by vehicle and fuel type or blend, with the unburned loss and its fate reconciled | `epa-direct-mobile-ghg-2023`, `ghg-product-standard-2011` |
| `calc_road_co2` | `road_fossil_co2`, `road_biogenic_co2` | For each fuel or blend component, multiply the quantity actually burned by its matching road combustion CO₂ factor. Use compatible mass, volume or energy units with the density and heating-value basis required by the factor. Alternatively, multiply burned fuel by matched carbon content and 44/12 under a documented full-oxidation method. Use the documented blend composition and carbon origin of its components to calculate and report separate fossil and biogenic results. For representative measured CO₂, separate any evidenced non-combustion contribution such as urea-based aftertreatment before splitting the fuel-derived CO₂ by carbon origin. Account for that contribution once on its own evidence. | `cp_road_vehicle`, `calc_road_fuel` | kg fossil CO₂ and kg biogenic CO₂ in exhaust, separately | `ipcc-road-mobile-2006`, `epa-direct-mobile-ghg-2023` |
| `calc_road_non_co2` | `road_ch4`, `road_n2o` | Calculate each gas separately using distance multiplied by its on-road factor for the actual vehicle class, model year, fuel and emission-control technology, or use representative measured mass. Use another activity basis only when the source explicitly supports it for the applicable on-road vehicle. Document coverage of starts and idling and avoid overlap with any separately estimated operating mode. | `cp_road_vehicle` | kg CH₄ and kg N₂O in exhaust, separately | `ipcc-road-mobile-2006`, `epa-direct-mobile-ghg-2023` |
| `calc_road_pollutants` | `road_co`, `road_nox`, `road_pm25`, `road_so2`, `road_nh3` and other applicable tailpipe species | Use representative measured exhaust mass or sum compatible rate × activity for each pollutant, vehicle and nonoverlapping mode. Match running distance, starts, idle hours or burned fuel to the units and scope of the selected rate. For a fuel-sulfur SO₂ model, multiply burnt fuel mass by sulfur mass fraction, the applicable fraction of sulfur released as SO₂ and the molar mass ratio SO₂/S. Record on-road vehicle class, model year, actual fuel, emission controls, geography and operating-mode coverage for the selected source. | `cp_road_vehicle`, `calc_road_fuel` | kg of each applicable pollutant in tailpipe exhaust on its stated mass basis | `epa-moves6-onroad-2026`, `epa-moves-road-fuel-2020` |
| `calc_shared_driver` | Shared road fuel, exhaust, `work_electricity`, `test_electricity` | Assign exclusive quantities directly. For each remaining measured or calculated common total, multiply by the eligible driver quantity divided by the complete driver total for the same resource and window. Include return legs and all served activities, including excluded stops. Where control, fuel or operating mode changes, split into comparable legs or modes before applying a representative physical driver. Reconcile all shares to the route or meter total. A missing or zero driver denominator leaves the allocation unresolved. | `cp_visit`, `cp_road_vehicle`, `cp_meter` | Attributable shared quantities with driver and conservation evidence | `ghg-product-standard-2011` |
| `calc_consumed_and_transferred` | `mineral_oil_in`, `new_cartridge_fuse`, `used_mineral_oil_waste`, `cartridge_fuse_waste` | Calculate net consumed supply from opening stock plus issues into the ledger boundary less unused returns and closing stock, and reconcile to installed, consumed or rejected dispositions. Where needed, multiply observed volume by the documented density on its matching basis. Calculate net transfers as gross weight less tare and reconcile residual opening stock plus additions to customer returns, waste transfer, evidenced release or other recorded disposition, and closing stock. Keep part counts independent of residual mass. | `cp_material`, `cp_residual` | Net consumed resources and separate weighed residual fates, stocks and disclosed discrepancy by stream | `rockville-elevator-maintenance`, `epa-used-oil` |
| `calc_normalize` | All attributable inventory exchanges | Divide each reconciled eligible cohort quantity by positive N for the same site, asset stratum, defined period scope and linked-work and waste cutoffs. Retain linked repeats, attributable missed-visit burdens and terminal failed periods in the eligible closed-cohort numerator. Disclose separately the excluded work and pending open-period workload. | `cp_scope`, `cp_visit`, `cp_road_vehicle`, `cp_material`, `cp_meter`, `cp_accept`, `cp_residual` | One quantity for each applicable atomic exchange per reference flow | `unsd-cpc3-elevator-maintenance-2025`, `ghg-product-standard-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_scope_and_disposition` | Eligibility and acceptance | Match unique reference keys, completed schedule obligations, check evidence and authorized disposition. Retain attempt status, revised records and comparable period lengths, scope and equipment strata. | Asset and contract crosswalk, work and check logs, authorized acceptance evidence and status reconciliation |
| `dq_meter_and_time` | Energy and staff and test time | Check traceability and unit, time windows and metering calibration. Keep test elapsed hours and staff-hours distinct, reconcile nested meters and account for actual overlap with ordinary lift operation. | Meter traces and map, device calibration, timestamps, activity ledger and background or driver evidence |
| `dq_stock_and_receipts` | Materials and residual fates | Identify actual formulations and compatible part numbers, supplier and payer, count or mass basis and receiving route. Reconcile exclusive dispositions and state any missing first receipt, uncertainty, discrepancy or pending stock. | Supply, fit and stock records, measured amount and tare, actual waste or return receipts and local classification evidence |
| `dq_coverage` | Site and cohort representativeness | Report source dates, work and test coverage, seasonal and site constraints, missing data, evidenced absence and attribution uncertainty. Treat unsupported quantities and native flow links as disclosed gaps. | Cohort reconciliation, data coverage log, shared-driver checks and documented applicability review |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_unique_gate` | Reference flow, service scope and cohort | Require positive N, unique eligible asset-period keys, matched scope and dates, evidence for the actual required checks and one authorized acceptance for every counted period. Reject duplicate, overlapping claims for the same obligations, unresolved scope and missing acceptance. Expose open or failed obligations and charged excluded work in the status ledger. | `unsd-cpc3-elevator-maintenance-2025`, `mobile-elevator-maintenance-2020`, `rockville-elevator-maintenance` |
| `validate_energy_allocation` | Meter, route, time and common loads | Check expected circuit and market, interval and unit consistency and coverage, nonnegative reconciled readings, documented baseline, conservation of shared totals and matching cutoffs. Prevent overlapping direct and subcontracted burdens. Report unquantified material energy or mobility as incomplete. | `ghg-product-standard-2011` |
| `validate_road_combustion` | Covered road activity, fuel and exhaust | Verify linked outbound, return and in-scope callback records, conserved shared shares, separation of actual fuel burn from supplied amounts and evidenced loss fates, and matching fleet, fuel, model year, controls, factor units and mode coverage. Check separate fossil and biogenic CO₂ and compatible pollutant definitions. Compare provider coverage against direct fuel supply and exhaust to prevent overlap. A documented absence can support an omitted flow. Disclose unknown activity, fuel split, stock discrepancy, loss attribution or fate, or applicable exhaust as incomplete. | `ipcc-road-mobile-2006`, `epa-direct-mobile-ghg-2023`, `epa-moves6-onroad-2026`, `ghg-product-standard-2011` |
| `validate_material_custody` | Input and residual quantities and custody | Verify units, density basis when used, consumption and custody balances, first receiving evidence and exclusive waste, return and holding outcomes. Distinguish missing reconciliation from observed release. Connect upstream resource production and evidenced residual treatment once. | `rockville-elevator-maintenance`, `epa-used-oil`, `ghg-product-standard-2011` |
| `validate_applicability_limits` | Dataset use | Document coverage of checks actually performed, comparability of service periods and configurations, any unresolved native flow identities, unsupported quantities and unverified treatment. Keep LCA data acceptance distinct from statutory certification, permission to operate and safety or useful-life claims. | `rockville-elevator-maintenance`, `surrey-lift-maintenance-2022` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground planned-maintenance service inventory for an individual defined hydraulic passenger elevator asset-period, contingent on evidence and native-link review |
| downstream_use | A maintenance stage in an installed elevator's service-life model or a comparable scoped procurement inventory with one linked maintenance record per qualifying period |
| allowed_use | Declared hydraulic passenger equipment, installed site, scope, period length, verification coverage, supply and receiving routes supported by matching activity evidence |
| excluded_use | Independent statutory inspection or recertification, operating authorization, maintenance instructions, whole-life elevator footprint, unscoped corrective work, modernization, installation and ordinary passenger operation |
| required_metadata | Functional-unit qualifiers, cohort dates and status counts, pseudonymous site and asset keys, scope and technical reference revision, acceptance and follow-up, material ownership and stock, meter and travel boundaries, receipts, native flow links and providers |
| required_quality_disclosure | Coverage and uncertainty of affected cohort, material, power, transport and waste observations, pending stocks and open periods, shared-driver basis, incompatible models, unresolved identities and unsupported quantitative ranges. Also disclose reconciled fuel supply, actual burn, unburned loss fates and route coverage, fleet and factor applicability, fossil and biogenic split, measured or modelled exhaust coverage and gaps, and provider coverage. |
| update_trigger | Change in asset or contract scope, period or visit obligations, verification or acceptance evidence, material formulation, supplier, fuel or electricity boundary, allocation basis or actual waste route |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-elevator-maintenance-2025` | `official_guidance` | United Nations Statistics Division, [CPC Version 3.0 Explanatory Notes, p. 469](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=469) | Scope of elevator maintenance and repair and the narrower applicability of this planned hydraulic passenger-elevator service |
| `unsd-cpc3-lift-installation` | `official_guidance` | United Nations Statistics Division, [CPC Version 3.0 subclass 54691](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/54691) | Separate installation boundary and explicit maintenance exclusion |
| `mobile-elevator-maintenance-2020` | `official_guidance` | City of Mobile, [SC-018-20 elevator and escalator service and preventive maintenance project manual](https://www.cityofmobile.gov/bids_files/SC-018-20_SC-018-20ElevatorsandEscalatorsServiceandPM-VariousCityofMobileLocations.pdf), scope §§1.4–1.5 and §§4.1–5.1 | Actual contract example of scheduled work, service-report approval, follow-up, separately identified work and covered stock |
| `rockville-elevator-maintenance` | `official_guidance` | City of Rockville, [IFB 16-20 Elevator Maintenance and Repair](https://www.rockvillemd.gov/DocumentCenter/View/38612/IFB-16-20-Elevator-Maintenance-and-Repair?bidId=), §§3.14 and 4.2–4.12 | Actual contract example of acceptance, hydraulic asset work, consumables, regular reporting and separately recorded emergency and statutory work |
| `surrey-lift-maintenance-2022` | `official_guidance` | City of Surrey, [1220-040-2022-089 Elevator and Lift Preventative Maintenance](https://www.surrey.ca/business-economy/tenders-rfqs-rfps/elevator-and-lift-preventative-maintenance), scope of services | Separately identifiable scheduled maintenance, checks, parts, corrective work and records in an actual procurement |
| `epa-used-oil` | `official_guidance` | US Environmental Protection Agency, [Managing Used Oil: Answers to Frequent Questions for Businesses](https://www.epa.gov/hw/managing-used-oil-answers-frequent-questions-businesses) | Example of used hydraulic oil identity and separate receiving pathways; actual site classification and route require local evidence |
| `ghg-product-standard-2011` | `standard` | WRI and WBCSD, [Product Life Cycle Accounting and Reporting Standard](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf), chapters 7–9 | Attributable service inputs and wastes, collecting site activity data, subdividing eligible burdens and using evidenced physical allocation for shared activities |
| `ipcc-road-mobile-2006` | `method_factor` | [2006 IPCC Guidelines for National Greenhouse Gas Inventories, Volume 2, Chapter 3](https://efdb.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf#page=10), §§ 3.2.1.1–3.2.1.3 | Road transport methods, CO₂ from fuel carbon, biofuel treatment and road-specific CH₄ and N₂O method selection |
| `epa-direct-mobile-ghg-2023` | `official_guidance` | U.S. EPA, [Greenhouse Gas Inventory Guidance, Direct Emissions from Mobile Combustion Sources](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf), December 2023, Sections 2–4, Equations 1–4 | Road CO₂ from fuel burned, fossil and biogenic separation, and on-road distance and vehicle-specific factors for CH₄ and N₂O |
| `epa-moves6-onroad-2026` | `method_factor` | U.S. EPA, [Overview of EPA’s Motor Vehicle Emission Simulator (MOVES6)](https://www.epa.gov/system/files/documents/2026-10/420r26005.pdf), EPA-420-R-26-005, October 2026, Table 1-1 and §§ 3.1–3.4, 3.11 | On-road operating modes, vehicle stratification, pollutant definitions and rates. Use locally representative inputs or measurements. Justify the applicability of any U.S. default. |
| `epa-moves-road-fuel-2020` | `method_factor` | U.S. EPA, [Fuel Effects on Exhaust Emissions from Onroad Vehicles in MOVES3](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1010M6C.TXT), EPA-420-R-20-016, November 2020, §§ 9.4 and 9.7 | Road diesel sulfur and SO₂ calculation, including sulfate partition and mass conversion |
