---
pcr_id: pcr.business-and-production-services.support-services.window-cleaning-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Window cleaning services

## 1. Scope and Applicability

Use this PCR for contracted maintenance cleaning of installed exterior building window glass with a purified-water-fed pole operated from ground level. The covered route uses mains-fed, provider-controlled reverse osmosis followed by deionization (RO/DI), at the premises or the provider's depot. The operator brushes and rinses the glazing with purified water and delivers the work against a documented acceptance criterion. The UN class also covers other window-cleaning methods. The North Lanarkshire award identifies water-fed poles as one of several separately identifiable access methods. The HSE and Federation of Window Cleaners guide describes ground-operated pole work, and Gardiner's operating guide documents tank-supplied purified water, brushing and rinsing.

The model applies to routine maintenance visits. Declare the starting soiling and any first-clean or exceptional condition separately. Use the same route and comparable soiling, geometry, pole reach, weather, frame coverage, acceptance criteria and visit interval for comparative results. A site visit cancelled or curtailed for weather can incur a service burden without delivering any area.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.window-cleaning-services |
| classification_refs | CPC 3.0 85320, Window cleaning services. This PCR covers a narrower subset. |
| covered_products | A contracted visit to clean an exterior face of installed building window glass by a ground-operated purified-water-fed pole. |
| excluded_products | Interior glass, rope or cradle access, platform or ladder work, chemical stripping, post-construction cleaning, window manufacturing and installation, façade washing, and whole-facility janitorial services. |
| representative_product | One accepted square metre of one exterior window-glass face for one declared maintenance visit. |
| production_route | Provider-controlled RO/DI water production, attributable mobilization, ground-level pole brushing and rinsing, inspection and handover. |
| market_state | Completed and accepted exterior window-cleaning service delivered at the building. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Contract cleaning of one exterior face of installed building window glass using a ground-operated purified-water-fed pole. |
| How much | One square metre of actual accepted exterior glass surface area. |
| How well | Meets the contract's recorded acceptance criterion for residual visible soil, spots and streaks on the dry glass. Declare the inspection conditions, sampling coverage and observed conformance. |
| How long or cycle | One declared scheduled cleaning visit and its attributable rework through acceptance. Declare the visit interval and prior condition. |
| reference_flow_link | accepted_glazing |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted exterior window-glass cleaning service |
| Reference flow property | Area `93a60a56-a3c8-19da-a746-0800200c9a66` |
| Reference unit group | Units of area `93a60a57-a3c8-18da-a746-0800200c9a66` |
| Reference unit | m2 |
| Required qualifiers | Site and geography, scheduled visit and interval, reporting dates, unique surface references and accepted area, soil before cleaning, glazing geometry and reach, frame/edge work included in the contract, ground-operated access, weather and interruptions, acceptance conditions and sign-off, RO/DI location and water-quality readings, water and waste routes, mobilization and shared-burden allocation. |

Record the required qualifiers in dataset metadata, process notes, reference flow comments or equivalent fields. A foreground package with omitted qualifiers has an incomplete reference definition.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| area_basis | accepted_glazing | Area | m² | Measure actual exposed glass surface. Use visible glass dimensions or a checked drawing by uniquely identified exterior lite or accepted subsection. Sum one exterior face per scheduled visit, including accepted partial areas only to their measured extent. Exclude frame and sill area, the interior face, unswept or inaccessible area, areas awaiting acceptance and overlapping records. |
| cohort_basis | all inventory rows | Declared numerator property | Declared row unit | Match physical activity and acceptance to the same visit cohort. Divide assigned period activity by the cohort's total accepted m². Keep all passes, remedial work and attributable failed mobilizations in the numerators. Carry visits pending acceptance with their accumulated activity until disposition. |
| water_and_energy_units | water exchanges and electricity | Volume and energy | L and kWh | Keep feed, purified water, brush water, treatment rejects and glass runoff in separately identified volume records. Convert m³ to L by multiplying by 1000. Retain the energy meter basis and convert kWh to MJ only where required, using 3.6 MJ/kWh. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Installed accessible exterior glazing and a defined maintenance service order. Provider water-treatment, service equipment and mobilization start from recorded supply and route conditions. |
| starting_condition_role | Existing glazing provides the service surface. A declared contract fixes the sites, service window and inspection requirements. |
| product_classification_scope | Ground-operated, purified-water maintenance cleaning of exterior building window glass within CPC 3.0 85320. |
| recursive_input_rule | Expand provider-controlled RO/DI and pole operation. Use verified background links for purchased feedwater, electricity, replacements, vehicle operation and observed waste treatment. Resolve internal purified water as one upstream-to-downstream transfer. |
| upstream_dataset_requirement | Match geography, technology, reporting dates, unit and boundary for each supplier or background link. Disclose site water, depot power, vehicle and receiver data, source version and gaps. |
| disclosure | Include preparation, water processing and storage, dedicated or attributable travel, site setup, brushing, rinse, inspection, rework, teardown and verified waste fate. Disclose equipment and consumable burdens. Exclude manufacture and installation of the existing glazing, private commuting, activities for other contracts and subsequent soiling or cleaning. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_scope | pole_clean, mobilize | Separate the water-fed exterior route within a mixed contract. Check access from ground, glazing geometry, included surrounding-edge work, soiling and weather or access interruptions in the visit record. | unsd-cpc3-notes, north-lanarkshire-window-award-2021, hse-fwc-water-fed-poles, hse-window-work |
| b_water | prepare_water, pole_clean | Record mains feed, RO/DI permeate and concentrate at treatment. Distinguish startup and maintenance flushes, changes in stored permeate, brush wash and final rinse, and runoff after glass contact. Connect the transferred permeate in both unit processes and cancel the transfer when aggregating them. | unger-ro20s-manual, gardiner-wfp-operation |
| b_outlet | prepare_water, pole_clean | Trace each non-product water stream by outlet and destination. Connect a treatment dataset only for a verified managed route and match the receiving technology. For direct releases identify the actual receiving compartment and characterize each substance using applicable evidence. Record unknown routing, volume or composition as a gap. A hose connection or a site drain alone does not establish treatment or any elementary emission. | unger-ro20s-manual |
| b_equipment | all processes | Include attributable equipment, wear items and replacements under the study's declared capital and cut-off policy. Identify the process and recorded service exposure used to assign equipment across jobs. Model additional actual materials, each chemical, fuel, waste and elementary emission as separate physical exchanges with evidence. | unger-ro20s-manual, ghgp-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| prepare_water | Produce and store purified water | required | Provider-operated RO/DI at site or depot | foreground | permeate_out in L |
| mobilize | Mobilize crew and equipment | conditional | When service activity causes dedicated or shared vehicle operation | foreground | Assigned vehicle-km |
| pole_clean | Clean and accept the exterior glazing | required | Declared ground-operated water-fed maintenance route | foreground | accepted_glazing at 1 m2 |

### Process: Produce and store purified water (`prepare_water`)

#### Inputs

##### Product flows

###### Mains water (`mains_feed`)

Measure the gross municipal feed entering the provider system for assigned batches, including attributable startup and flush demand. Link the actual municipal supply.

- Selected flow: Mains water
- Flow property / unit: Volume / L
- Amount rule: Assigned gross feed volume per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment_water`
- Sources: `unger-ro20s-manual`

###### Electricity for RO/DI water production (`ro_electricity`)

Record electricity at the RO/DI equipment, including actual startup, treatment and maintenance operation. Assign only the linked treatment burden to the service.

- Selected flow: Electricity for RO/DI water production
- Flow property / unit: Energy / kWh
- Amount rule: Assigned treatment electricity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_ro_power`
- Sources: `unger-ro20s-manual`

###### RO carbon and sediment prefilter cartridge (`ro_prefilter`)

Record installed replacement prefilter cartridges and part identity. Allocate observed replacement consumption over the actual treated volume served.

- Selected flow: RO carbon and sediment prefilter cartridge
- Flow property / unit: Number of items / item
- Amount rule: Assigned replacement quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_filters`
- Sources: `unger-ro20s-manual`

###### Reverse-osmosis membrane element (`ro_membrane`)

Record installed reverse-osmosis membrane elements separately from prefilters and DI resin cartridges. Retain the installed part and period served.

- Selected flow: Reverse-osmosis membrane element
- Flow property / unit: Number of items / item
- Amount rule: Assigned replacement quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_filters`
- Sources: `unger-ro20s-manual`

###### Deionization resin cartridge (`di_resin`)

Record installed deionization resin cartridges and assign the actual replacements to the documented treatment throughput served.

- Selected flow: Deionization resin cartridge
- Flow property / unit: Number of items / item
- Amount rule: Assigned replacement quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_filters`
- Sources: `unger-ro20s-manual`

#### Outputs

##### Product flows

###### RO/DI purified water (`permeate_out`)

Record accepted product water dispatched to the service stock or directly to the pole. Maintain tank inventory and carry associated treatment burdens by batch.

- Selected flow: RO/DI purified water
- Flow property / unit: Volume / L
- Amount rule: Assigned internal transfer volume per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment_water`
- Sources: `unger-ro20s-manual`

##### Waste flows

###### RO concentrate sent to managed collection (`managed_concentrate`)

Use this waste exchange for routine concentrate actually captured or routed to a documented managed receiver. Keep separately discharged maintenance flush out of this quantity even if both flows share the same line.

- Selected flow: RO concentrate sent to managed collection
- Flow property / unit: Volume / L
- Amount rule: Assigned managed concentrate volume per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment_water`
- Sources: `unger-ro20s-manual`

###### RO maintenance flush water sent to managed collection (`managed_ro_flush`)

Use this waste exchange when maintenance flush water has a documented managed route. Identify any actual preservative or other chemical separately and document how the receiver handles this stream.

- Selected flow: RO maintenance flush water sent to managed collection
- Flow property / unit: Volume / L
- Amount rule: Assigned managed flush volume per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment_water`
- Sources: `unger-ro20s-manual`

###### Spent RO carbon and sediment prefilter cartridge (`spent_ro_prefilter`)

Measure spent prefilters as sent to the documented receiver. Record moisture state and match the actual waste treatment pathway.

- Selected flow: Spent RO carbon and sediment prefilter cartridge
- Flow property / unit: Mass / kg
- Amount rule: Assigned spent prefilter mass per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_filters`
- Sources: `unger-ro20s-manual`

###### Spent reverse-osmosis membrane element (`spent_ro_membrane`)

Weigh removed membrane elements as sent and record their actual destination separately from other equipment waste.

- Selected flow: Spent reverse-osmosis membrane element
- Flow property / unit: Mass / kg
- Amount rule: Assigned spent membrane mass per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_filters`
- Sources: `unger-ro20s-manual`

###### Spent deionization resin cartridge (`spent_di_resin`)

Weigh the spent resin cartridge as sent and use the documented collection or regeneration route. Verify any reuse claim with receiver records.

- Selected flow: Spent deionization resin cartridge
- Flow property / unit: Mass / kg
- Amount rule: Assigned spent resin-cartridge mass per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_filters`
- Sources: `unger-ro20s-manual`

### Process: Mobilize crew and equipment (`mobilize`)

#### Inputs

##### Product flows

###### Window-cleaning service van operation (`van_operation`)

Represent attributable dispatch and return as one vehicle operation link for each actual vehicle class and propulsion type. Link a verified supply-and-operation model for that vehicle, or expand the fleet operation with one row per actual fuel, electricity source and emission. Represent the same activities only once.

- Selected flow: Window-cleaning service van operation
- Flow property / unit: Vehicle travel distance / vehicle-km
- Amount rule: Assigned vehicle travel distance per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_route`
- Sources: `ghgp-product-standard-2011`

### Process: Clean and accept the exterior glazing (`pole_clean`)

#### Inputs

##### Product flows

###### RO/DI purified water (`permeate_in`)

Reconcile the batch-linked pure-water debit to the treatment transfer and stock ledger. Measure brushing and final rinse separately where the method has distinct stages. Record combined delivery if stages overlap, keeping the same integrated volume once. Record actual attributable non-brush losses separately in the ledger.

- Selected flow: RO/DI purified water
- Flow property / unit: Volume / L
- Amount rule: Assigned internal transfer volume per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_brush_water`
- Sources: `gardiner-wfp-operation`, `unger-ro20s-manual`

###### Electricity for the pole delivery pump (`pole_pump_electricity`)

Include electricity for a separately powered delivery pump when present. Measure its supply or attributable charging energy with a declared metering point. Count that supply once if already measured within other equipment or vehicle operation.

- Selected flow: Electricity for the pole delivery pump
- Flow property / unit: Energy / kWh
- Amount rule: Assigned pole delivery pump electricity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_pole_power`
- Sources: `gardiner-wfp-operation`, `unger-ro20s-manual`

#### Outputs

##### Product flows

###### Accepted exterior window-glass cleaning service (`accepted_glazing`)

Use the final signed acceptance and measured areas of distinct exterior faces. A corrected area retains its original visit identifier.

- Selected flow: Accepted exterior window-glass cleaning service
- Flow property / unit: Area `93a60a56-a3c8-19da-a746-0800200c9a66` / m2
- Amount rule: 1 m2
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_area`
- Sources: `hse-fwc-water-fed-poles`, `gardiner-wfp-operation`

##### Waste flows

###### Glazing wash runoff sent to managed collection (`managed_glass_runoff`)

Use this waste exchange only for glass-contact runoff actually routed to a documented managed collection or receiver. Track observed releases and any uncharacterized portion separately. Rainwater and other site drainage remain separate unless measured and attributed to the service.

- Selected flow: Glazing wash runoff sent to managed collection
- Flow property / unit: Volume / L
- Amount rule: Assigned managed glass runoff volume per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_runoff`
- Sources: `gardiner-wfp-operation`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | all processes | Assign directly metered or observed activity by treatment batch, route leg or visit before sharing common activity. Split bundled services and keep evidence that the same activity was assigned only once. | ghgp-product-standard-2011 |
| a_water | prepare_water | Allocate shared treatment inputs and residuals by the measured permeate volume delivered to each like use from the same batch or demonstrably uniform supply period. Carry the opening and closing tank stock with its associated treatment burdens. Record the fate of discarded stock and assign its burden to the service that required the production. Keep concentrate as a residual unless actual beneficial use and its substitution or allocation rules are independently established. | unger-ro20s-manual, ghgp-product-standard-2011 |
| a_route | mobilize | Assign site-specific legs directly. Reconcile each shared route's remaining loaded and return legs to one route total. Split a common leg by the documented jobs that caused the movement and a recorded physical driver of shared use, such as the carried service load where load drives activity. Record the driver for every served job, the resulting fractions, and sensitivity to a defensible alternative. A route with no defensible driver remains incomplete. | ghgp-product-standard-2011 |
| a_rework | pole_clean, mobilize | Assign repeated passes, return visits for defects and attributable aborts to the original scheduled job or responsible cohort. Keep their burdens in the assigned numerators. A job producing zero accepted area contributes no reference output. Retain burdens of failed jobs in the cohort serving the same contracted function and disclose their frequency. | ghgp-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Retain unnormalized quantities in the raw records. The aggregation column identifies the final reporting basis. Perform the area division once after cohort assignment.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_treatment_water | prepare_water | Water treatment and stock | batch meters and stock logs | Batch and outlet identifiers, water supplier, site, treatment configuration, feed, accepted permeate, concentrate, startup reject, maintenance flush, loss, transfer, opening and closing storage and hold-up, operation phase, dissolved-solids test and destination | Water-treatment operator reads calibrated meters or verified timed-volume records at each actual connection, reconciles tank readings, and checks outlet paths and receiving records. | L | each batch and tank transfer | complete reporting interval and stock carry | declared treatment site and tanks | per reference flow | calibration, tank logs, water quality result, outlet or receiver evidence |
| cp_ro_power | prepare_water | Treatment equipment electricity | equipment and supply meter records | Treatment equipment, energy source, meter boundary, reading, duration where needed, operating mode, linked batch | Utility custodian meters treatment electricity. For a measured shared circuit, reconcile totals using measured attributable operating intervals and loads. | kWh | each treatment batch | matched reporting interval and batches supporting stock carry | water preparation site | per reference flow | meter record and supply evidence |
| cp_pole_power | pole_clean | Pole delivery pump electricity | equipment and charging meter records | Pump and supply, meter boundary, reading, duration where needed, charge event, linked visit | Crew lead independently meters the powered delivery pump supply or attributable charge. Record the measurement point and reconcile overlapping vehicle or equipment electricity. | kWh | each pump or charge event | same cohort with charging carry where applicable | service building and vehicle power interfaces | per reference flow | meter, charge and supply evidence |
| cp_filters | prepare_water | Filter replacement and disposal | maintenance, purchase and receiver records | Part and configuration, replacement count, installation and removal dates, volume served, as-sent mass, moisture state, destination and waste movement reference | Maintenance custodian reconciles replacement tickets with purchasing evidence, treatment throughput and verified measured waste mass. Update equipment stock records when a service period crosses study dates. | item; kg | each replacement and consignment | reporting interval with observed service life | declared treatment site and receiver | per reference flow | part list, invoices, weigh record and receiver evidence |
| cp_route | mobilize | Attributable van travel | dispatch and vehicle records | Vehicle class and propulsion, route and leg identifiers, odometer or GPS distance, service and return stops, dedicated/shared status, load or other documented driver, assignment fractions, aborted and corrective stops | Dispatcher joins odometer or GPS legs and service manifests, reconciles distance to depot return, verifies the allocation driver and retains vehicle link evidence. | vehicle-km | each route leg | complete visit cohort including relevant returns and aborted stops | same service network and vehicle supply geography | per reference flow | trip log, vehicle record and reconciled allocation worksheet |
| cp_brush_water | pole_clean | Water dispatched and used at the pole | field meter and batch transfer records | Visit and batch ids, brush and rinse delivery or recorded combined delivery, repeated use, hose/storage loss, returned volume, retained tank stock, water-quality observation, pump configuration | Crew lead measures or verifies tank and nozzle flow and duration. Record distinct stages when independently observed. Reconcile site use, actual losses and residual stock to batch dispatch and return records. | L | each visit and redo | same cohort and linked stock carry | declared service building and connected depot | per reference flow | field meter log, treatment and service records |
| cp_runoff | pole_clean | Glass-contact runoff | runoff and downstream routing records | Visit id, weather, capture or receiving area, measured quantity or estimation method, distinct flows, destination, receiver, actual characterization or unknown fraction | Site operator inspects actual receiving paths, measures captured runoff or documents a validated estimate, records other observed fates and confirms receiving evidence. Record uncertainty for unmeasured discharge. | L | each visit with runoff observation | same cohort across weather conditions | cleaned glazing, affected drain routes and receivers | per reference flow | runoff measurement, site routing and receiver confirmation |
| cp_area | pole_clean | Accepted exterior glass-face area | window schedule and acceptance records | Site, scheduled visit and lite ids, visible dimensions, isolated accepted segments, glass geometry, weather, preclean condition, frame scope, reach, quality result, failed attempts, rework, acceptance date and signer | Surveyor verifies exposed glass dimensions; the designated reviewer records acceptance after inspection. Link rectified and interrupted work to the original visit and record any final exclusions. | m² | each scheduled visit through final disposition | declared full visit cohort including zero-output records | unique exterior glazed faces at declared buildings | per reference flow | checked drawing or survey, inspection and signed acceptance |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_area | accepted_glazing | For each scheduled visit, add the measured unique accepted exterior lite areas or disjoint accepted subsections. Sum over the declared cohort to give A. Require finite A > 0 before normalizing. Count acceptance after rework once under the original scheduled visit. | cp_area | A in m² |  |
| calc_exchange | all inventory rows | For any exchange, sum its activity assigned to the matched cohort, including the applicable opening carry and rework and excluding closing carry. Divide the assigned numerator by A. Keep numerator units and retain the raw totals and allocation fractions. | A, visit and batch records, assigned exchange quantity | Exchange per reference flow | ghgp-product-standard-2011 |
| calc_water | prepare_water, pole_clean | Reconcile feed and opening treatment hold-up against permeate produced, concentrate, separately measured off-spec or maintenance outlets, measured losses and closing hold-up. At storage and use, reconcile opening stock plus transferred permeate against brush wash, final rinse, measured non-brush losses, deliveries to other jobs and closing stock. Assign each discharge volume to one outlet even if the same port carries separate operations. Track runoff at the building separately from water delivered through the brush. Record uncertainty and any unresolved balance residual. Report gross mains feed as acquired volume. Derive net water consumption from the water balance only where actual fates and returned volumes are established. | cp_treatment_water, cp_brush_water, cp_runoff | Treatment and use balances in L | unger-ro20s-manual, gardiner-wfp-operation |
| calc_route | van_operation | Add dedicated leg vehicle-km and the assigned fractions of all shared legs, including the depot return. Across all jobs assigned to a leg, fractions sum to one. Match the vehicle supply and operation boundary to the selected transport model. | cp_route | Assigned vehicle-km | ghgp-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_acceptance | accepted_glazing | Maintain a dated window schedule with unique site, visit and face identifiers, dimensions, accepted subdivisions and exclusions. Record preclean soiling, first-clean status, inspection method and timing after drying, defects, remedial work, weather stops and final acceptance. State the sampling design if full visual coverage is infeasible. | Annotated survey, inspection and contract sign-off |
| q_water | prepare_water, pole_clean | Use calibrated volume readings or validated volume-per-time measurements at actual operating conditions. Declare water-quality test method and readings for supplied permeate. Quantify balance uncertainty and investigate unclosed quantities. Technical documents support possible process configurations. Use site records to establish actual volumes and waste routes. | Meter and calibration records, treatment batch and stock logs, discharge or receipt evidence |
| q_comparability | all processes | Match comparison scopes and characterize differences in service interval, accepted cleanliness, soiling and reach, frame work, weather, water preparation and supply, allocated route density and residual fate. Disclose temporal coverage and any gaps, including results sensitive to uncertain route or water routing. | Like-for-like scope and quality crosswalk, data completeness and sensitivity records |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_reference | accepted_glazing | Require finite positive accepted glass area, documented acceptance and unique exterior-face/visit identifiers. Reject nominal contracted area or duplicated area from rework or multiple strokes as the denominator. Report zero-output visits with burden and no added area. |  |
| v_scope | all processes | Require a bounded water-fed-pole service with the declared RO/DI route and excluded work separated. Verify that route activity, water batch, site records and sign-off reconcile to the same reporting cohort. | unsd-cpc3-notes, hse-fwc-water-fed-poles, north-lanarkshire-window-award-2021 |
| v_water | prepare_water, pole_clean | Require distinct treatment and use balances and documented receiving paths. Investigate unexplained imbalance, unverified treatment, unsupported elementary releases and duplication of permeate, concentrate, flush or runoff. Unknowns affecting completeness must remain open. | unger-ro20s-manual, gardiner-wfp-operation |
| v_allocation | all processes | Reconcile every common pool to the corresponding raw batch or route total, with no duplicated assigned quantities. Verify resource and waste providers agree with the route, site, vehicle or receiver. Verify a selected vehicle operation dataset covers the modeled boundary before linking it. | ghgp-product-standard-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | One square metre of verified exterior glazing cleaning for an equivalent ground-operated RO/DI visit scenario. |
| allowed_use | Model an equivalent contracted visit and scale by the equivalent accepted area and independently specified frequency. |
| excluded_use | Generic CPC-wide proxy, other access or treatment routes, all-building janitorial work, manufacture of windows, or results for a different quality or visit interval without scope reconciliation. |
| required_metadata | Required qualifiers and site mix, study period, throughput and uncertainty, primary data coverage, water balance and receiving routes, vehicle operation link, equipment policy and allocation. |
| required_quality_disclosure | State assumptions, exclusions, unresolved exchanges and data gaps, including the coverage of aborted visits and corrective work. |
| update_trigger | Contract acceptance change, different site or reach, service method or frequency change, treatment or waste-route change, fleet or route change, or new representative records. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes | official_guidance | United Nations Statistics Division, CPC Ver. 3.0 Explanatory Notes, 30 June 2025, p. 449, subclasses 85320 and 85330. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Separates window cleaning from general janitorial cleaning and supports the narrower exterior ground-operated service route. |
| north-lanarkshire-window-award-2021 | official_guidance | North Lanarkshire Council, Provision of Window and Glazing Cleaning 2022–2025, award NLC-CPT-21-020, section II. https://www.publiccontractsscotland.gov.uk/search/show/search_view.aspx?ID=OCT431033 | Real contract scope and evidence that water-fed poles are identified alongside distinct access methods. |
| hse-fwc-water-fed-poles | extension_guidance | HSE, Federation of Window Cleaners and dorsaVi, Window Cleaning with Water-Fed Poles, sections 1–3. https://f-w-c.co.uk/wp-content/uploads/2023/11/HSE-Window-Cleaners-Best-Practice-Guide.pdf | Ground setup, equipment positioning, cleaning motions and teardown for the covered route. |
| hse-window-work | official_guidance | UK Health and Safety Executive, Working at height whilst window cleaning, planning and equipment selection. https://www.hse.gov.uk/cleaning/topics/window-cleaning.htm | Ground access, reach, site and adverse-weather distinctions that affect service comparability. |
| gardiner-wfp-operation | handbook | Gardiner Pole Systems, How to clean windows with a WFP system, 17 December 2019. https://gardinerpolesystems.co.uk/blog/how-to-clean-windows-with-a-wfp-system/ | Tank supply with purified water, brushing followed by rinsing, and sources of variation from technique, frame work and soiling. |
| unger-ro20s-manual | handbook | Unger HydroPower RO20S Instruction Manual, §§3.2.6, 4.1–4.4, 5.4 and 7.2–7.3. https://usa.ungerglobal.com/wp-content/uploads/22842_HydroPower-RO20S-Manual-EN_0523.pdf | Confirms the example equipment's feed, permeate and concentrate interfaces, electric power, membrane flushing and distinct replacement components. Site records establish actual quantities and destination. |
| ghgp-product-standard-2011 | standard | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chs. 7–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General methodological support for attributable processes, foreground data and allocation by subdivision or a defensible physical relationship. It supplies no category-specific factor. |
