---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.collection-services-of-other-hazardous-waste
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Commissioned household hazardous solvent-containing waste paint collection

## 1. Scope and Applicability

Apply this PCR to a separately identifiable municipal service that collects one declared grade of already legally classified hazardous solvent-containing waste paint from residential premises by appointment. The household generated the paint and the program records it in accepted closed containers. Service completion requires first verified custody transfer to a facility authorized to receive the grade, supported by actual net weighing. Establish eligibility with the commissioning or service schedule, booking and residential origin, prior applicable classification, pickup and receiver records. The municipality commissions the service, the household supplies the waste, the collector takes custody at pickup, and the receiver takes custody upon acceptance. Determine title or legal responsibility from the actual agreement and records where applicable. A household fee is optional. A residential address alone cannot establish household origin.

CPC 3.0 subclass 94219 covers collection specifically designed for regulated hazardous waste from non-industrial locations. This PCR covers the narrower combination of household origin, municipal appointment-based pickup, one previously classified grade and an evidenced first acceptance gate. The City of London offers booked household chemical collection including solvent-based paint, and Bromley identifies the City of London as the service provider on its behalf. Greenwich's public register documents a 2020–2025 City of London collection and disposal contract including paints. Universal City's contract §4.10 independently corroborates commissioned residential hazardous waste pickup within a broader municipal service. These sources support the route and institutional roles. Use site records for the actual inventory (`unsd-cpc3-notes-2025`, `city-london-hhw`, `city-london-chemical-sheet`, `bromley-hhw`, `greenwich-hhw-contract`, `universal-city-hhw-contract`).

Exclude workplace and industrial sources (94212 for industrial hazardous collection), medical and biohazardous collection (94211), ordinary mixed household refuse (94231), nonhazardous paint including water-based paint recorded as nonhazardous, other waste grades, and stand-alone self-delivery. Model preparation, consolidation, storage and separate transfer stations (94311), onward transport, treatment, recovery and disposal outside this collection unit. This PCR addresses retrospective environmental accounting for waste already identified under the applicable framework (`unsd-cpc3-notes-2025`, `ea-wm3`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.collection-services-of-other-hazardous-waste |
| classification_refs | CPC 3.0 94219, narrower |
| covered_products | Commissioned municipal household pickup for one legally classified hazardous solvent-containing waste paint grade through first authorized receipt |
| excluded_products | Workplace, industrial and clinical waste, other grades, ordinary refuse, stand-alone drop-off and transfer operations, downstream treatment, recovery and disposal |
| representative_product | Commissioned household hazardous solvent-containing waste paint collection |
| production_route | Recorded booked household pickup and collector custody, attributable collection activity, first authorized weighed acceptance and collector closeout |
| market_state | Completed collection service quantified by accepted net paint mass |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Commissioned residential collection of one declared hazardous solvent-containing waste paint grade through first authorized receipt |
| How much | 1 kg of accepted as-received net paint mass, excluding containers and carrier equipment |
| How well | A dated authorized receiver verifies custody and grade-specific weight for uniquely linked residential-origin pickups |
| How long or cycle | The declared enrolment period of booked attempts followed through custody resolution and attributable collector closeout |
| reference_flow_link | completed_collection |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Commissioned household hazardous solvent-containing waste paint collection |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Municipality and commissioning scope; residential origin and booking cohort; applicable prior hazardous classification and one paint grade; accepted closed-container class and tare basis; authorized first receiver and receipt criterion; fleet and site activity; route attribution and exception closure; weighing uncertainty |

The kg basis quantifies delivered collection service. Record the actual paint custody transfer as a physical waste exchange using the same receiving evidence. Report service and waste separately and do not add their quantities.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `received_net_mass` | reference product and accepted paint | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use actual receiver-verified net paint weight or derive it from actual gross less matching verified tare. Retain scale verification, resolution and uncertainty. Count only independently weighed and identified accepted portions in partial receipts. |
| `tare_and_conversion` | custody and receiving mass records | Mass | kg | Convert readings to kg before subtraction and aggregation. Retain original units and declared tare basis, supported by actual same-configuration weight or a traceable tare record matched to the actual containers and equipment weighed. Exclude unrelated grades. Capacity, density, booking estimates and mixed-load weights cannot establish qualifying net weight. |
| `energy_and_factors` | fleet and site resource records | Volume or Energy | L or kWh | Retain actual fuel grade and native unit and electricity in kWh. Use documented conversions and actual applicable fuel density if the provider or factor requires mass. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One previously classified household hazardous solvent-containing waste paint grade in closed containers recorded as accepted by the program |
| starting_condition_role | Physical waste enters at documented collector custody. Attributable effort starts with the booked attempt and can occur without waste entry. Paint manufacture, household use and waste generation are upstream of this collection foreground. |
| product_classification_scope | Commissioned household pickup and associated collector activity through first authorized and evidenced custody acceptance |
| recursive_input_rule | Preserve original pickup and lot keys for retries, rerouting and reversals. Reconcile before counting each physical portion once. |
| upstream_dataset_requirement | Match actual energy providers by grade or region, time and native unit. Keep purchased supply and direct emissions disjoint. Declare collection capital and other input coverage. |
| disclosure | Report municipality or service area, cohort, fleet, resource and receiver coverage, custody and title where recorded, share driver, exceptions and omissions. Publish aggregated activity and pseudonymous or aggregate identifiers. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `collector_boundary` | Include attributable dispatch, depot activity, travel and energy before and between pickups, first delivery, collector-side handoff and attributable empty return or closeout. Include effort for failed attempts, refusals and retries. Restrict receiver activity to evidence of handoff and keep receiver preparation, consolidation, storage, treatment and onward transport outside this unit. | `unsd-cpc3-notes-2025`; `city-london-hhw`; `eu-ilcd-general-lca-2010` |
| `first_custody_gate` | Count first dated acceptance only when the actual authorized receiver verifies custody and positive grade-specific net mass for the same lot or separately weighed accepted portion. Use legally applicable records or equivalent service and receiving records where a specific form does not apply. At a multifunctional facility isolate first acceptance from subsequent facility work. | `unsd-cpc3-notes-2025`; `ea-duty-of-care`; `ea-consignee-return` |
| `exceptions_and_outlets` | Preserve missed pickups, site refusals, rejected or partial receipts, voids, retries, returns, carryover and losses. Track the actual source, responsibility and final outcome for each portion and include attributable effort. Keep undocumented fates open and distinguish accepted, separate terminal transfer, continued custody and documented loss. | `ea-duty-of-care`; `ea-consignee-return`; `eu-ilcd-general-lca-2010` |
| `vehicle_and_container_accounting` | Include only recorded vehicle duties and attributable provider resources needed for the booked collection from first attempt through the existing first acceptance and attributed closeout. Account once for actual purchased transport or matched foreground fuel, charging and direct releases. Track documented co-transferred or otherwise separately accepted packaging and preserve existing closed custody. A distinct recipient or packaging record does not bring downstream preparation, treatment or onward carriage into the collection gate. | `eu-ilcd-general-lca-2010`; `epa-mobile-ghg`; `uk-naei-road-emissions-2024`; `city-london-chemical-sheet`; `ea-packaging-waste`; `ea-consignee-return` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| collection | Commissioned household pickup and first receiving handoff | required | Booked residential service for the eligible grade with documented actual receiving acceptance | foreground | completed_collection |

### Process: Commissioned household pickup and first receiving handoff (`collection`)

#### Inputs

##### Product flows

###### Road diesel (`collection_diesel`)

Use actual upstream diesel supplied to cover attributable actual burn and separately documented noncombustion losses once. Keep unused stock, returned fuel, other duties and any matching supplier-covered quantities distinct, and identify other actual fuel grades separately.

- Selected flow: Road diesel fuel
- Flow property / unit: Volume / L
- Amount rule: Attributed upstream-only road diesel supplied in litres / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_exhaust`
- Sources: `eu-ilcd-general-lca-2010`; `epa-mobile-ghg`; `uk-naei-road-emissions-2024`

###### Purchased grid electricity (`grid_electricity`)

Include metered charging or service-side depot consumption if observed. Reconcile overlapping meter records to one supply quantity.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributed kWh of purchased grid electricity / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `eu-ilcd-general-lca-2010`

###### Aqueous urea solution for eligible diesel vehicles (`diesel_aftertreatment_urea_solution`)

Use only where verified vehicles actually use aftertreatment reagent for the declared collection effort. Confirm the grade and concentration and reconcile supplied, used, still held, returned and documented nonconverted portions. Distinguish actual reagent supply from raw consumed mass used to determine direct CO2. Check separately purchased vehicle-service contents before adding either supply or release.

- Selected flow: Aqueous urea solution of verified grade for diesel exhaust aftertreatment
- Flow property / unit: Mass / kg
- Amount rule: Attributed independently supplied urea solution kg divided by Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_exhaust`
- Sources: `ipcc-mobile-urea-2006`; `uk-naei-road-emissions-2024`

##### Waste flows

###### Paint entering collector custody (`paint_picked_up`)

Use matching net pickup measurements or document a reconstruction from independently evidenced custody outcomes. Keep container mass separate.

- Selected flow: Declared household hazardous solvent-containing waste paint at pickup
- Flow property / unit: Mass / kg
- Amount rule: Net paint mass first entering collector custody / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `city-london-hhw`; `ea-duty-of-care`

#### Outputs

##### Product flows

###### Completed collection service (`completed_collection`)

Require verified receiver acceptance, custody and net weighing by accepted portion.

- Selected flow: Commissioned household hazardous solvent-containing waste paint collection
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-notes-2025`; `greenwich-hhw-contract`; `ea-consignee-return`

##### Waste flows

###### Paint transferred at first acceptance (`paint_received`)

Report the actual net paint transfer on its verified scale basis. Retain container quantity and fate in the custody ledger. Only independent recorded quantities and acceptance establish a distinct packaging exchange.

- Selected flow: Declared household hazardous solvent-containing waste paint accepted at first receiver
- Flow property / unit: Mass / kg
- Amount rule: Accepted net paint mass / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-duty-of-care`; `ea-consignee-return`

###### Rejected paint transferred through a separate outlet (`paint_reject_outlet`)

Use only when paint already in collector custody leaves through a distinct documented outlet. Retained material is carryover. A refusal at the residence is an activity event without material input or output.

- Selected flow: Declared household hazardous solvent-containing waste paint transferred at a separate rejection outlet
- Flow property / unit: Mass / kg
- Amount rule: Net paint mass at separate documented rejection outlets / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-duty-of-care`; `ea-consignee-return`

###### Separately transferred paint-contaminated metal packaging (`separately_managed_contaminated_metal_containers`)

Use only for an already documented distinct waste transfer of verified paint-contaminated metal packaging attributable to this service. Require existing records of actual material, condition and receiver classification, independently measured quantity and actual acceptance. Do not treat the tare of a closed paint lot as a separately documented packaging handoff. If items pass together with the closed lot, record their mass basis and combined custody in the ledger. A mixed consignment may only be totaled once. No opening, preparation or separation is required to reconstruct an inventory.

- Selected flow: Separately transferred hazardous paint-contaminated metal packaging
- Flow property / unit: Mass / kg
- Amount rule: Attributed separately accepted net packaging kg divided by Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_net`
- Sources: `city-london-chemical-sheet`; `ea-packaging-waste`; `ea-consignee-return`

##### Elementary flows

###### Fossil carbon dioxide to air (`fossil_co2`)

Use an actual source-specific road exhaust measurement or a compatible vehicle and duty factor on the matching observed activity. Fuel-based CO2 estimates require actual net burn and documented fuel carbon origin. Keep reagent contributions separate and reconcile provider coverage.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct mass of fossil carbon dioxide / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_exhaust`
- Sources: `uk-ghg-conversion-method`; `epa-mobile-ghg`; `uk-naei-road-emissions-2024`

###### Combustion methane to air (`combustion_ch4`)

Use a constituent-specific direct measurement or an applicable vehicle and duty factor when combustion occurs.

- Selected flow: Combustion methane to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct mass of combustion methane / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_exhaust`
- Sources: `uk-ghg-conversion-method`; `epa-mobile-ghg`; `uk-naei-road-emissions-2024`

###### Nitrous oxide to air (`combustion_n2o`)

Use a constituent-specific direct measurement or an applicable vehicle and duty factor when combustion occurs.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct mass of nitrous oxide / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_exhaust`
- Sources: `uk-ghg-conversion-method`; `epa-mobile-ghg`; `uk-naei-road-emissions-2024`

Add observed material inputs, container exchanges, auxiliary wastes and releases as separate identified dataset exchanges where applicable. For incidents retain recorded quantity, constituent, compartment and fate when evidenced. A documented physical residual delivered to a receiver is a waste transfer. Disclose unavailable flows and quantities separately from evidenced absence. No representative site ranges support default fuel intensity, paint loss, route yield or direct emissions.

###### Biogenic carbon dioxide from collection vehicle exhaust (`road_diesel_biogenic_co2`)

Use for the evidenced biogenic exhaust fraction only. Require the actual fuel blend and documented biogenic carbon basis. Balance fossil and biogenic fractions to the same total CO2 using disjoint carbon amounts. Include actual eligible road duty uncovered by a linked provider inventory.

- Selected flow: Biogenic carbon dioxide from collection vehicle exhaust to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust biogenic carbon dioxide kg divided by Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_exhaust`
- Sources: `epa-mobile-ghg`; `uk-naei-road-emissions-2024`

###### Carbon monoxide from collection vehicle exhaust (`road_diesel_co`)

Use pollutant-specific exhaust evidence covering the actual engine controls, cold or warm state, and load. Keep measurements of other CO sources separate. Include actual eligible road duty uncovered by a linked provider inventory.

- Selected flow: Carbon monoxide from collection vehicle exhaust to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust carbon monoxide kg divided by Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_exhaust`
- Sources: `uk-naei-road-emissions-2024`; `epa-heavy-road-2026`; `epa-light-road-2026`

###### Nitrogen oxides expressed as nitrogen dioxide from collection vehicle exhaust (`road_diesel_nox`)

Use only for an aggregate result with documented NO2-equivalent mass, a verified compatible native flow, and known species coverage. The aggregate cannot stand in for molecular NO2 or NO. If independently supported individual species are used in the same source windows, retain one representation for each overlapping portion. Include actual eligible road duty uncovered by a linked provider inventory.

- Selected flow: Nitrogen oxides expressed as nitrogen dioxide from collection vehicle exhaust to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust nitrogen oxides expressed as nitrogen dioxide kg divided by Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_exhaust`
- Sources: `uk-naei-road-emissions-2024`; `epa-heavy-road-2026`; `epa-light-road-2026`; `epa-road-nox-basis`

###### Sulfur dioxide from collection vehicle exhaust (`road_diesel_so2`)

Use a matched measurement of gaseous SO2 or an applicable method using actual fuel sulfur, actual fuel burned and the partition to emitted SO2. Distinguish particulate sulfate and other sulfur fates. A regulatory fuel sulfur limit or total measured sulfur alone does not establish SO2 mass. Include actual eligible road duty uncovered by a linked provider inventory.

- Selected flow: Sulfur dioxide from collection vehicle exhaust to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust sulfur dioxide kg divided by Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_exhaust`
- Sources: `uk-naei-road-emissions-2024`; `epa-heavy-road-2026`; `epa-light-road-2026`; `epa-road-fuel-sulfur`

###### Exhaust particulate matter no larger than 2.5 micrometres from collection vehicle exhaust (`road_diesel_pm25`)

Use only a compatible source-specific exhaust aerodynamic PM2.5 result with documented filterable or condensable coverage. Separate brake wear, tyre wear, other road dust and other size fractions when applicable. Do not add overlapping fractions or constituents. Include actual eligible road duty uncovered by a linked provider inventory.

- Selected flow: Exhaust particulate matter no larger than 2.5 micrometres from collection vehicle exhaust to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust PM2.5 kg divided by Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_exhaust`
- Sources: `uk-naei-road-emissions-2024`; `epa-heavy-road-2026`; `epa-light-road-2026`; `defra-eft-v15`

###### Ammonia from collection road vehicle exhaust (`road_diesel_nh3`)

Use for measured or matched verified emissions of ammonia from actual road engine operation and exhaust control, including slip from documented selective catalytic reduction if relevant. A purchase or use of urea solution alone does not determine ammonia released. Keep any waste-custody or downstream releases separate from this exhaust exchange.

- Selected flow: Ammonia from collection vehicle exhaust to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct exhaust ammonia kg divided by Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_exhaust`
- Sources: `uk-naei-road-emissions-2024`; `epa-heavy-road-2026`

###### Carbon dioxide from consumed exhaust urea solution (`urea_reagent_co2_air`)

Use only for reagent-derived CO2 from an actual operated urea-based aftertreatment system. Record the mass of solution consumed in that system and the documented urea mass fraction, or use independently evidenced reagent-specific release. Keep fuel-carbon combustion and upstream solution manufacture disjoint. A combined measured tailpipe value cannot be added to its own estimated reagent share. Record verified reagent carbon origin for native binding and preserve an unresolved identity when it is unknown.

- Selected flow: Carbon dioxide to air from urea-based exhaust aftertreatment
- Flow property / unit: Mass / kg
- Amount rule: Attributed reagent-derived carbon dioxide kg divided by Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_exhaust`
- Sources: `ipcc-mobile-urea-2006`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `recorded_route_share` | Directly assign dedicated effort, including failed attempts. Subdivide shared resources using actual meters, shifts or service activity before allocating an inseparable pool. Use eligible measured activity divided by all measured activity for the same pool and interval. Match the recorded causal driver to the resource, such as aggregate distance for comparable motion, vehicle duty time for shared idling, or equipment time for depot electricity. Keep service for other grades in the shared activity denominator and qualify paint net weight separately. Verify shares sum to one, retain attempted-service effort, and check sensitivity when more than one driver is plausible. Treat a missing defensible driver as an inventory gap. | `eu-ilcd-general-lca-2010`; `uk-ghg-conversion-method` |
| `single_service_output` | Assign all attributable effort to the one service. Represent paint and its containers as physical custody records and exchanges where applicable. Keep subsequent treatment, material recovery and any products outside the service, with no avoided treatment, substitution or recycling credit. | `unsd-cpc3-notes-2025`; `eu-ilcd-general-lca-2010` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Use site evidence ledgers independently of exchange identities. Restrict exact residential locations and detailed route records to the authorized evidence custodian.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service | collection | Commissioning, eligibility and custody | Booking and custody ledger | Commissioning record, municipality, cohort date, original attempt, pseudonymous lot and residential origin, existing classification and grade, container class and condition, actual custody roles and outcome | Join municipal commissioning, booking, dispatch and custody records using restricted event and lot keys. | Event counts and record keys | Each first attempt and change of custody | Original enrolment period through closure of linked attempts | Commissioning area, collector and first authorized receiver | Keep one original attempt-key per enrolled event and preserve lot links through later outcomes. | Service schedule, grade record, residential origin, custody and authorization evidence |
| cp_net | collection | Actual received mass | Receiving, weighing and container ledger | Lot, receipt, receiver, receipt date and eligibility, accepted portion, gross, tare and net, weighing unit, scale verification and resolution, tare configuration, container type and count, amendments and uncertainty | Match receiver custody and acceptance to scale and tare records. Require separate mass evidence for the accepted part of a partial lot and for any independent packaging transfer. Keep jointly received closed containers in the aggregate handoff ledger. | kg net received paint, original weighing units and container count | Each first receipt and amendment | Original cohort through receipt or alternate documented outcome | First authorized receiver and its weighing records | per 1 kg reference flow | Original weight and acceptance records, matched configuration and amended receipts |
| cp_activity | collection | Energy and shared effort | Vehicle and site meter ledger | Shift, meter interval, actual fuel by grade, applicable stock change, charging and depot electricity, vehicle type and duty, aggregate distance and time, eligible and other activity, driver, share and capital coverage | Join dispatch, fleet, fuel and meter records by shift or interval. Subdivide direct use before allocating shared use. | L, kWh, aggregate distance or time units, fraction | Each shift or meter interval | Original cohort through attributable closeout | Collector fleet and collector-side depot, including attributable return activity | Sum direct and allocated resources without overlap. Reconcile pool totals and shares. | Meter logs, fleet records and reconciled attribution with sensitivity where needed |
| cp_exceptions | collection | Rejects, rework and losses | Lot closure and exception ledger | Original lot and attempt links, refusal, failed or voided receipt, retry, carryover, separate transfer or return proof, net mass, container fate, loss, constituent, compartment and fate where known | Compare booking, weight, custody and incident records with the final documented outcome. | kg by material, event count | Each failed, corrected or exceptional event | Through closure of original cohort lots or disclosed unresolved closeout | Declared service area, collector custody and documented receiver, return or outlet | Link each portion and its exception effort to the original cohort and preserve reversals. | Superseded receipt, signed or verified custody, corroborated weight and incident evidence |
| cp_exhaust | collection | Direct vehicle emissions | Constituent, factor or measurement ledger | Actual grade and blend, verified fuel burned, fuel sulfur and actual grade basis, vehicle class and model year or emission standard, active controls and duty, aggregate road running and starts or idle period, actual reagent supply, consumption and concentration, substance and air compartment, method/model scope and period and supplier evidence per mode and substance | Match deidentified actual duty and source to measured mass or compatible factor and activity. Keep road running, starts, idling, operating technology, fuel and included vendor scope by coverage. Reconcile reagent and fuel-origin releases separately and preserve method and missingness evidence. | Recorded activity units and kg by constituent after conversion | Each matched vehicle and activity interval | Same cohort and attributed activity periods | Attributable vehicle duty | per 1 kg reference flow | Validated factor applicability, unit match and activity evidence |


### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_accepted` | completed_collection, paint_received | Convert to kg and use verified actual net or Net = actual gross − matching verified tare. Require Net > 0 and unique authorized acceptance for each enrolled portion. Independently verify net mass for the accepted part of partial lots. Sum eligible and unvoided portions into Q. Failed or voided receipts contribute zero to Q and retain their linked activity. Enrol by original booked attempt and follow receipts through closure. | cp_service, cp_net, cp_exceptions | Q in kg of accepted net paint | `ea-duty-of-care`; `ea-consignee-return` |
| `calc_balance` | paint_picked_up, paint_received, paint_reject_outlet | Opening net paint in custody + newly collected net paint = accepted net paint + separately transferred reject or return + closing net paint in custody + documented net paint loss. Compare independent readings against evidenced uncertainty. Document reconstructed pickup amounts and do not present a reconstructed balance as independent evidence. Reconcile container mass and fate separately. Keep retries linked to original entries. | cp_service, cp_net, cp_exceptions, independent pickup or custody evidence | Net material balance and separate tare and fate ledger | `ea-duty-of-care`; `ea-consignee-return` |
| `calc_pool` | matching dedicated and shared vehicle or depot supply and activity | Attributed amount = direct amount + sum of each shared residual pool times its eligible share. Eligible share = matching eligible driver activity divided by all activity for that driver and pool. Require a positive activity denominator and nonoverlapping pools. | cp_activity including evidence for each residual pool, driver and share | Attributed resource quantity or activity in compatible units | `eu-ilcd-general-lca-2010`; `uk-ghg-conversion-method` |
| `calc_road_fuel_and_provider` | Vehicle fuel supply, net burn and bought service | For each compatible source and grade, reconcile opening usable stock plus receipts and transfers in with closing stock, unused returns and transfers out, documented fuel actually burned and actual evidenced noncombustion losses. Assign the actual eligible duty including failed collection, authorized redirects and return to the same cohort. Upstream-only attributable supply equals actual burn plus separately evidenced attributable unburned losses, each counted once. Keep documented containment, managed waste and actual environmental fate of the unburned portion separate. Treat dispensed or issued volume as burn only when equivalent after unused returns, drainage, bypass, recirculation and other noncombustion uses are removed on the same factor basis. Distinguish metered electricity or electric duty, and keep unsupported stock balances and other activity out. Identify actual purchased service coverage by pool, mode, species and supply terms. Avoid overlapping fuel, electricity or exhaust already covered under that same scope. An all-service invoice or aggregate CO2 equivalent does not resolve individual species coverage. | Recorded actual fuel grade and reconciled vehicle activity and stock by shared pool, known loss/return amounts and their fates, actual metering and covered carrier supply components | Unnormalized attributed supplier quantities, net burn or related mode activities, separate loss ledger and gaps | `eu-ilcd-general-lca-2010`; `epa-mobile-ghg`; `uk-naei-road-emissions-2024` |
| `calc_vehicle_reagent_co2` | Diesel exhaust reagent supply and attributable carbon dioxide | Reconcile actual verified supply and consumed mass for the matched diesel aftertreatment, accounting separately for unused returns, stock, leaks, waste and known unreacted contents. Use reagent-specific CO2 mass or calculate it as actual solution kg consumed in eligible aftertreatment multiplied by verified urea mass fraction and 44/60 kg CO2 per kg urea on the IPCC stoichiometric basis. If the recorded solution unit is litres, use the verified density for the actual grade. Exclude any substantiated nonconverted portions, retain uncertain conversion as a method gap, and do not infer consumption or concentration from generic diesel use. If measured tailpipe totals already include urea CO2, use a verified disjoint partition before separate reporting. Keep upstream reagent production and a compatible supplier's already included coverage separate. Verify reagent carbon origin before native elemental binding. | Actual fuel and engine, scope of provider included service, verified grade, strength, density and source, solution stock and supported actual consumption or direct reagent release measurement | Unnormalized reagent supply and raw reagent-derived CO2 kg with disjoint coverage | `ipcc-mobile-urea-2006`; `uk-naei-road-emissions-2024` |
| `calc_documented_container_fate` | Actual container custody records and net paint | Preserve matching container type, condition, count or compatible mass and accepted lot ID, with documented first authorized custody and actual disposition status. Check matched tare only on the paint mass basis. Continue to use the original matched net paint quantities for Q. For closed paint lots reaching the receiver together with containers, keep the evidenced complete physical handoff in the custody ledger and do not book a nominal tare subtraction as an extra waste transfer. For an independently documented packaging waste receipt within the scope, use the separately verified net measured mass and actual class and recipient once, with any identifiable contents accounted under the appropriate measured material basis without duplication. Do not infer a disposal, recovery or return from the difference between gross and net. Track retained containers and any actual return as their recorded stock or custody status. | Matched existing receipts, scale and tare record, packaging type and classification, custody and independently measured packaging handoffs | Nonduplicated actual container fate and separately evidenced unnormalized net waste packaging mass, with Q unchanged | `city-london-chemical-sheet`; `ea-packaging-waste`; `ea-consignee-return` |
| `calc_exhaust` | direct road exhaust species | Use actual measured source mass or verified activity times a compatible factor on the same vehicle, grade, year or emission standard, controls, geography, period and actual running, starts, idle, loaded or unloaded duty. Use actual burned fuel for fuel-based factors. Convert units to kg. Match fuel sulfur and applicable gaseous conversion and particle partition to actual burn for SO2 or use gaseous source measurements. Keep exhaust and non-exhaust particle evidence separate. Use either a supported NO2-equivalent aggregate or disjoint constituent results for any overlapping source coverage, with no assumed split. Enter NH3 only with actual source controls and compatible evidence. Keep fossil and biogenic carbon on one fuel-carbon basis and reconcile any actual reagent-derived carbon separately. Document actual pollutant coverage of provider inventory and only count physically disjoint sources. Do not use fuel or aggregate CO2 equivalent to infer a solvent emission from the contents. Evaluate actual incident evidence separately and record any unresolved custody or analytical quantities. Pass raw emitted quantities to single normalization. | cp_activity, cp_exhaust, documented provider scope | Unnormalized attributable kg by direct road substance and actual source scope | `uk-ghg-conversion-method`; `uk-naei-road-emissions-2024`; `defra-eft-v15`; `epa-heavy-road-2026`; `epa-light-road-2026`; `epa-road-fuel-sulfur`; `epa-road-nox-basis`; `epa-mobile-ghg` |
| `calc_normalize` | all inventory rows | Sum attributed amounts over the matched cohort and closeout, retaining effort that produced no accepted mass. Divide each total by Q once after confirming Q > 0. The reference output is 1 kg of completed service. | Positive Q, reconciled resources, custody and exceptions | Exchange amount per 1 kg reference flow | `eu-ilcd-general-lca-2010`; `ea-consignee-return` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_scope` | collection | Confirm municipal commissioning, residential origin, previously classified eligible grade, actual collection and first authorized handoff. Verify custody and responsibility from actual records. | Commissioning record, anonymized origin, prior classification, collector record and receiver authorization and acceptance |
| `dq_mass` | completed_collection, paint_received | Require matched final custody and positive scale-based net mass, verified tare, scale resolution and grade-specific partial acceptance. Evaluate discrepancies against actual measurement uncertainty. | Original weight, confirmation of scale and tare, acceptance and exception ledger |
| `dq_coverage` | collection | Verify cohort coverage, conservation of shared effort and exception closeout. Disclose evidence, representativeness, uncertainty and relevant coverage of capital, containers, energy and releases. | Dispatch, meter and receiver totals, allocation calculation, omissions and uncertainty register |
| `dq_identity` | all inventory rows | Verify specific flow identity, reference unit and provider links before interoperable use. Maintain a distinct record of unverified rows and evidence for genuinely absent exchanges. | Native flow and provider records and data completeness register |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_scope` | Fail eligibility when evidence does not establish commissioning, household origin, prior applicable hazardous grade classification, booked physical pickup or authorized first acceptance. Reject mass inferred from a booking, drop-off, later treatment ticket or unresolved mixed load. | `unsd-cpc3-notes-2025`; `city-london-hhw`; `greenwich-hhw-contract`; `ea-duty-of-care` |
| `validate_mass` | Require one reference output of 1 kg and positive Q from unique accepted net weights. Check tare, original units, grade-specific partial acceptance and material reconciliation. Exclude refused, duplicate, voided and unresolved masses from Q. Mark materially unresolved custody, weighing or cohort closure inconclusive. | `ea-consignee-return`; `eu-ilcd-general-lca-2010` |
| `validate_cohort` | Match vehicle, site resources, emissions, losses and exceptional effort to the same cohort and closeout. Verify shared activity conservation and keep direct emissions disjoint from upstream supply. Disclose missing or inapplicable inputs and how gaps affect completeness. | `eu-ilcd-general-lca-2010`; `uk-ghg-conversion-method` |
| `validate_reporting` | Report coverage, findings and material uncertainty. Verify native identities separately from numerical completeness. Comparative use requires matching grade, gate, route coverage, basis and allocation. | `eu-ilcd-general-lca-2010`; `unsd-cpc3-notes-2025` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific collection unit process quantified as completed service by accepted net paint mass |
| downstream_use | Link at the documented first authorized handoff, with separate units for subsequent activities. |
| allowed_use | Retrospective accounting for the declared cohort. Comparisons require aligned grade, weighing basis, geography, gate, route coverage, allocation and uncertainty. |
| excluded_use | Household disposal instructions, hazardous classification decisions, operational procedures, downstream treatment performance and recycling credits |
| required_metadata | Municipality, cohort, commissioning, declared grade, accepted net and tare basis, authorized receiver role, custody closure, aggregated route and energy activity and allocation |
| required_quality_disclosure | Receipt completeness, scale and tare uncertainty, meter and factor coverage, unresolved flows and outcomes, omitted capital and activities, allocation sensitivity and privacy-preserving reporting |
| update_trigger | Material change in commissioning, grade, tare basis, receiver gate, fleet, site activity, allocation driver or exception accounting |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [United Nations Statistics Division, CPC 3.0 Explanatory Notes, PDF pp. 513–515](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=513) | Non-industrial hazardous collection boundary and separate industrial, clinical, ordinary refuse, transfer and treatment services |
| city-london-hhw | official_guidance | [City of London, Hazardous waste collection, resident chemical collection including paint](https://www.cityoflondon.gov.uk/services/waste-and-recycling/hazardous-waste-collection) | Actual municipal booked residential paint collection |
| city-london-chemical-sheet | official_guidance | [City of London, Hazardous Waste Collection and Disposal Service chemical information](https://www.cityoflondon.gov.uk/assets/Services-Environment/chemical-information-sheet.pdf) | Solvent-based paint within the existing program |
| bromley-hhw | official_guidance | [London Borough of Bromley, Household hazardous waste disposal](https://www.bromley.gov.uk/household-waste-recycling/household-hazardous-waste-disposal) | City of London provision on behalf of the borough |
| greenwich-hhw-contract | official_guidance | [Royal Borough of Greenwich, January 2022 contract variation register, Appendix 11](https://greenwich.moderngov.co.uk/Data/Corporate%20Finance%20%26%20Performance%20Scrutiny%20Panel/202201191800/Agenda/Agenda%20Document%20Pack%20-%20Corporate%20Finance%20%26%20Performance%20Scrutiny%20Panel%20-%2019_01_2022.pdf) | Actual historical inter-authority collection and disposal contract including hazardous waste paint |
| universal-city-hhw-contract | official_guidance | [City of Universal City, Ordinance 525-Z and Frontier Waste Solutions contract, §4.10](https://www.universalcitytexas.gov/DocumentCenter/View/8871/Ordinance-525-Z-2026-Frontier-Waste-Solutions-Contract?bidId=) | Separate residential hazardous waste collection within the broader municipal award |
| ea-wm3 | official_guidance | [UK environment agencies, Waste Classification Technical Guidance WM3](https://www.gov.uk/government/publications/waste-classification-technical-guidance) | Classification evidence for distinguishing hazardous paint from other paint waste |
| ea-duty-of-care | official_guidance | [Environment Agency and Defra, Waste duty of care code of practice](https://www.gov.uk/government/publications/waste-duty-of-care-code-of-practice/waste-duty-of-care-code-of-practice) | Waste transfer roles and distinctions in applicable record types |
| ea-consignee-return | official_guidance | [Environment Agency, Hazardous waste consignee returns](https://www.gov.uk/guidance/hazardous-waste-returns-supplementary-guidance) | Receiver acceptance, grade, quantity and rejection fields where applicable |
| eu-ilcd-general-lca-2010 | official_guidance | [European Commission JRC, ILCD Handbook General Guide for LCA, detailed guidance](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf) | Foreground boundaries, subdivision, causal allocation and data quality |
| uk-ghg-conversion-method | official_guidance | [UK DESNZ, Government conversion factors for company reporting and annual methodology](https://www.gov.uk/government/collections/government-conversion-factors-for-company-reporting) | Activity and factor bases by direct GHG constituent and disjoint fuel-supply burdens |
| epa-mobile-ghg | official_guidance | [U.S. EPA, Direct Emissions from Mobile Combustion Sources, §§2.1–2.4 and 4](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | Road and nonroad CO2, CH4 and N2O methods, biogenic carbon and measured activity, and reconciliation of fuel purchases versus combustion. |
| uk-naei-road-emissions-2024 | official_guidance | [UK National Atmospheric Emissions Inventory, Road Transport Emission Factors for the 2024 NAEI, process methods](https://naei.energysecurity.gov.uk/sites/default/files/2026-04/2024_Road_Transport_Emission_Factor_Note.html) | Explains vehicle-specific activity matching, distinctions between hot and cold-start exhaust and abrasion, and conditional diesel catalyst and sulfur effects. National fleet-weighted factors do not establish the actual service route rates. |
| defra-eft-v15 | method_factor | [Defra and devolved administrations, Emission Factors Toolkit v15.0, Appendix B](https://laqm.defra.gov.uk/wp-content/uploads/2026/10/EFTv15.0-user-guide-v1.0.pdf) | Supports compatible source regime checks by actual vehicle, road and Euro class and disjoint exhaust and non-exhaust particulate evidence. Use a period-appropriate model with actual fleet inputs. |
| epa-heavy-road-2026 | method_factor | [US EPA, MOVES6 Heavy-Duty Onroad Exhaust Emission Rates, Table 1-1, §§2–5](https://www.epa.gov/system/files/documents/2026-09/420r26007.pdf) | Describes applicable engine, control and mode distinctions for heavy-duty vehicle evidence. A US dataset or averaged factor is not assumed to transfer to an England route. |
| epa-light-road-2026 | method_factor | [US EPA, MOVES6 Light-Duty Onroad Exhaust Emission Rates, Table 1-1, §§3–5](https://www.epa.gov/system/files/documents/2026-09/420r26008.pdf) | Distinguishes light vehicle and operating mode evidence for site matching, including start and running emissions. Does not establish local legal vehicle class or suitable factor for the observed service. |
| epa-road-fuel-sulfur | method_factor | [US EPA, Fuel Effects on Exhaust Emissions from Onroad Vehicles in MOVES3, §9.7](https://www.epa.gov/sites/default/files/2020-11/documents/420r20016.pdf) | Documents gaseous sulfur dioxide measurement-factor activity basis and a separate sulfur partition. Verify grade and actual road duty before use. |
| epa-road-nox-basis | official_guidance | [US EPA, What pollutants are included in oxides of nitrogen in MOVES?](https://www.epa.gov/moves/what-pollutants-are-included-oxides-nitrogen-moves) | Clarifies aggregate NOx coverage and relationship to individually reported nitrogen compounds. Verify the actual conversion and coverage of the chosen model. |
| ipcc-mobile-urea-2006 | method_factor | [IPCC 2006 Guidelines, Volume 2, Chapter 3, §§3.2.1.1 and 3.3.1.1, Eqs. 3.2.2 and 3.3.4](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | Separates noncombustive CO2 from consumed urea additive by documented mass purity. No default additive consumption or blend is transferred. |
| ea-packaging-waste | official_guidance | [Environment Agency and Defra, Packaging waste and recyclables: how to classify, packaging waste table](https://www.gov.uk/guidance/packaging-waste-and-recyclables-how-to-classify) | Identifies actually classified separate hazardous-substance-contaminated packaging including paint cans. Confirm actual material, applicable status and recorded transfer; a full or partly full paint container does not establish a separate packaging waste exchange. |
