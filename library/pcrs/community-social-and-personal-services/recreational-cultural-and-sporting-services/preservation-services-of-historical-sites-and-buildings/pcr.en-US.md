---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.preservation-services-of-historical-sites-and-buildings
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Timed public interior visit to a preserved monument by elevator

## 1. Scope and Applicability

This PCR covers operation of timed, screened public access to the interior of an existing preserved historic monument where an electric passenger elevator serves an elevated observation level. It includes actual admission handling, screening, elevator travel, circulation and access to the observation level, return and exit, and the operator's attributable routine access and care activities. A small interpretive area forming part of this same route is included. Public grounds, concessions, standalone museum admissions or events, visitor travel, major restoration and construction as commissioned products, and independent wilderness access are excluded. Record the applicable shared fabric care instead of attributing all preservation work to the interior visitors. Sources: `unsd-96412`; `visit-plan`; `historic-fabric`.

The U.S. National Park Service (NPS) Washington Monument is the representative operated route. NPS describes separately open grounds, advance or same-day timed admission, screening, elevator ascent to the observation level, the path to the interpretive level with an elevator alternative, and elevator descent. The operator publishes actual visits to the top, about 250,000 in each of 2023 and 2024, and records that operations resumed in September 2019 after elevator renewal and screening-area construction. The published historical totals establish activity at this site, but are rounded top-level attendance without the visit-level egress, utility, maintenance quantity or lifetime inventory needed for an LCA. Project planning dates, installation specifications, public timing and rates are not foreground data. Sources: `admission-route`; `visit-plan`; `actual-visits`; `retrofit-scope`; `elevator-predesign`.

CPC 3.0 96412 explicitly includes historic site, monument and building operation with access and visiting services, as well as preservation. This method covers the physical operation of the interior visit and its attributable routine care. Museum services outside historic sites and buildings (96411) and nature reserve operations (96422) are outside the boundary. The historic building is the visited place, including its own interpretive infrastructure in service of the visit. Sources: `unsd-96412`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.preservation-services-of-historical-sites-and-buildings |
| classification_refs | CPC 3.0 96412, narrower. Timed operation of an interior observation visit to a preserved historic monument using a passenger elevator. |
| covered_products | Admission, screening, ascent, access to the observation level, descent and exit for a member of the public, with attributable routine care and access infrastructure. |
| excluded_products | Grounds-only visit, one-off museum admission unrelated to the site, separate events and concessions, visitor travel, new construction and separately commissioned major restoration. |
| representative_product | One completed timed public interior visit to the Washington Monument type route on a passenger elevator, including documented accessible circulation and exit. |
| production_route | Reconcile available admission → admit and screen → ascend, provide observation access and descend → complete and reconcile visit, failed attempts and attributed care. |
| market_state | The monument operator has provided one completed public observation visit, including the applicable free or reserved admission mechanism. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One person's completed timed, screened interior visit to an existing preserved historic monument via its operating public elevator route. |
| How much | One person admitted who reached the observation level and completed the operated return and exit. Reconcile unique people within the actual visit session, including groups and admitted occupants exempt from tickets. |
| How well | Evidence of authorized entry, operating and usable observation access, appropriate accessible circulation and a delivered return path. Record restrictions, interruption, evacuation, authorized route differences and actual completion. A materially curtailed or barred visit is an unsuccessful attempt. |
| How long or cycle | Gate check through return and egress for the visitor. Measure actual open, readiness, maintenance and interrupted intervals in the matched operating period. On-site residence and elevator cycle time are separately recorded. |
| reference_flow_link | `completed_monument_visit` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed timed interior historic monument visit |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Monument identity and visitor circuit; admission and accessible route; observation access and egress condition; operated period and service availability; completed persons and failure disposition; lift configuration and duty; energy and water scope; routine care and fabric/asset allocations. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `completed_person_visit` | `completed_monument_visit` | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one person completing the defined route once in the admitted session, regardless of intermediate lift rides or reservation payment. Verify linked admission, observation access and exit or a documented counter reconciliation for each bounded session. Exclude duplicates, staff travel, vouchers, outdoor visitors, voided tickets, no-shows and incomplete visits from this denominator. |
| `actual_circuit_energy` | `screening_electricity`; `elevator_electricity`; `interior_zone_electricity` | Energy | kWh | Read eligible electric circuits by phase in kWh or integrate measured real power over identified duty hours. Use actual duty including empty trips and standby for eligible readiness. Keep billed parent meter readings distinct from submeter subdivisions. Equipment nameplate, proposed ride time and ticket totals do not establish kWh. |
| `care_and_asset_units` | `care_water`; `care_wastewater`; `lift_lubricant`; `replacement_lift_hoist_rope`; `used_lift_lubricant`; `removed_lift_metal`; `routine_fabric_care`; `elevator_life_share`; `screening_facility_life_share` | Volume, mass, completed operation or allocated item | m3; kg; item | Measure fresh water and actual destination-specific wastewater independently in cubic metres, supplied ropes, lubricant and separated oil or metal in kilograms, and verified routine fabric tasks in matching actual service items. Durable foreground items are fractions per completed visit. Report actual custody, asset duty and independent waste acceptance. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A preserved existing monument offers a timed public indoor route with a staffed admission and screening interface, electric passenger elevator, observation area and return path. |
| starting_condition_role | The already existing historical fabric provides the place and is not a new monument construction project. Attribute actual routine conservation needed to sustain the route, and the evidenced lifecycle shares of installed supporting access equipment. |
| product_classification_scope | Timed and screened interior access for observation at the historic monument and its supporting operator activities. |
| recursive_input_rule | Reconcile attempts, continued readiness and access downtime with a matched period. Apply actual site load and fully allocated lifecycle inventory boundaries once across active, standby, service and work-order records. |
| upstream_dataset_requirement | Link actual electricity supply, water and permitted wastewater route where applicable, supplied lubricant, verified maintenance, installed access equipment inventories and any separate sorted scrap treatment. |
| disclosure | Declare measurement date, gate and accessible flows, site/grounds limits, opening and closures, actual functional results, disjoint meters, historic stewardship and asset share treatment. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `separate_gate_and_grounds` | `completed_monument_visit`; `screening_electricity`; `interior_zone_electricity` | Follow the controlled operator route to the actual public observation and subsequent egress. Allocate only causally related off-monument ticket/screening services and operator-controlled use, regardless of booking medium. Grounds-only circulation, nearby general restrooms, public space, concessions, unrelated special events and visitor transport remain separate. Treat free timed admission and a paid advance reservation as transaction variants of the same delivered visit. | `unsd-96412`; `visit-plan`; `admission-route` |
| `closure_and_reopening` | `completed_monument_visit`; `elevator_electricity`; `interior_zone_electricity` | Log actual interruptions, cancellations, evacuation, temporary routine maintenance and reopenings. Include measured access readiness, repeated cycles and routine cleanup borne by the matched operation, including zero-delivery intervals. Do not merge a major capital project or general grounds operation into operational consumption. | `admission-route`; `closure-schedule`; `actual-visits`; `retrofit-scope` |
| `distinguish_fabric_and_access_assets` | `routine_fabric_care`; `elevator_life_share`; `screening_facility_life_share` | Separate routine preservation of in-scope visitor surfaces and common fabric from access equipment, independent institutional preservation and building construction. Retain common structural care only through a documented physical function and defined allocation across users, including non-interior stewardship when relevant. Do not turn historic fabric into a replacement asset or treat capital renewal cost as recurrent operations. | `historic-fabric`; `elevator-predesign`; `retrofit-scope`; `actual-visits` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `admit` | Ticket reconciliation and entry screening | required | Match actual booking, same-day intake and screening to the defined visitor circuit. | admission and screening | per reference flow |
| `visit` | Elevator, observation area and egress | required | Verify operational route and unique actual completions with inaccessible or aborted segments recorded. | completed interior visit | per reference flow |
| `maintain` | Attributable care and access asset life | required | Collect actual duty and relevant routine work orders, associated exchanges and verified treatment where applicable. | maintenance and durable supplies | per reference flow |

Each inventory row gives a distinct supply, waste or reference output. Link it once to the measured operation or verified supplied inventory with matching coverage.

### Process: Ticket reconciliation and entry screening (`admit`)

#### Inputs

##### Product flows

###### Electricity for monument entry and screening (`screening_electricity`)

Use non-overlapping meter or measured loads for the monument-linked ticket validation and screening only, including service standby and actual attempts. At shared admission points isolate the devices or attributable periods. A booking fee is not a physical input quantity.

- Selected flow: Electricity for monument entry and screening
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity_admit`
- Sources: `admission-route`; `visit-plan`; `retrofit-scope`

#### Outputs

### Process: Elevator, observation area and egress (`visit`)

#### Inputs

##### Product flows

###### Electricity for the public access elevator (`elevator_electricity`)

Meter the actual lift supply including lift drive, controlled auxiliaries and relevant standby if on the same boundary. Include ascent, descent, eligible positioning, accessible trips and re-runs without treating each ride as a visit. Use the net supply measured at the eligible boundary when verified, with no second subtraction for recovered electricity. Keep any documented physical export separate.

- Selected flow: Electricity for the public access elevator
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity_visit`
- Sources: `admission-route`; `elevator-predesign`; `actual-visits`

###### Electricity for occupied monument visitor zones (`interior_zone_electricity`)

Measure visitor-zone circuits in the lobby, observation area and internal return route, such as installed lighting or interpretation equipment when actually used, plus any measured required zone readiness. Exclude lift and screening loads already assigned, the independently lit exterior and unrelated building duties. Meter zone conditioning separately before pooling this row if it is electrically supplied and required for the in-scope visit.

- Selected flow: Electricity for occupied monument visitor zones
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity_visit`
- Sources: `admission-route`; `historic-fabric`; `elevator-predesign`

#### Outputs

##### Product flows

###### Completed timed interior historic monument visit (`completed_monument_visit`)

Count one documented individual visit that reaches the observation level and completes the return and exit within the same admission session. Use reconciled operating records for actual completions instead of tickets sold, capacity, general grounds attendance or elevator movements. Do not distinguish people by admission fee.

- Selected flow: Completed timed interior historic monument visit
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `fixed_value`
- Specificity: `generic`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_visits_visit`
- Sources: `unsd-96412`; `admission-route`; `actual-visits`

### Process: Attributable care and access asset life (`maintain`)

#### Inputs

##### Product flows

###### Routine heritage inspection and surface care service (`routine_fabric_care`)

Use when a work order verifies a completed scoped inspection or minor surface-care task for an identified interior zone or documented shared fabric. Separate material activities by task family and scope before pooling one service unit. Record treated area and task duration where relevant. When an adequate contractor service includes water or waste already shown below, choose one coverage representation.

- Selected flow: Routine heritage inspection and surface care service
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care`
- Sources: `historic-fabric`; `closure-schedule`

###### Potable water used for routine interior care (`care_water`)

Use this separately only when a documented site-approved wet care method uses potable water and its measured or batch-record quantity is available. Keep any general restroom, exterior landscape, unrelated supply and contractor-bundled water separate. Clear missing evidence without imposing an assumed wet method.

- Selected flow: Potable water used for routine interior care
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care`
- Sources: `historic-fabric`; `closure-schedule`

###### Lubricating oil for lift maintenance (`lift_lubricant`)

Record actual specified oil and net mass used for the installed equipment, based on stock change or measured dose. Convert volume using the applicable oil density. Verify that the servicing arrangement does not already include the same lubricant. Do not assume oil used for modern installed equipment from old service descriptions.

- Selected flow: Lubricating oil for lift maintenance
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care`
- Sources: `elevator-predesign`

###### Public passenger elevator equipment lifecycle share (`elevator_life_share`)

Use the actual installed elevator and supplier lifecycle coverage, with apportioned shares for independently tracked component groups when relevant. Allocate by reconciled useful operating duty across public, staff, special access and maintenance use under one consistent lifetime basis. Do not represent an entire modernization as period consumption.

- Selected flow: Public passenger elevator equipment lifecycle share
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `elevator-predesign`; `retrofit-scope`; `actual-visits`

###### Visitor screening facility lifecycle share (`screening_facility_life_share`)

Use an installed screening facility or separable access fit-out represented by matching as-built inventory. Allocate only the share serving the declared visit route using actual area-time or another justified service capacity driver over its life and users. Do not reuse estimated project costs, temporary facility inventories or duplicated equipment.

- Selected flow: Visitor screening facility lifecycle share
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `visit-plan`; `retrofit-scope`; `actual-visits`

###### Steel hoist rope for elevator maintenance (`replacement_lift_hoist_rope`)

If an identified routine rope replacement actually occurs, use net installed rope mass and actual supplier and handling evidence. Track a distinct component service life where necessary, independently of the rest of the elevator. Component replacement already included in a complete equipment lifecycle or matching maintenance inventory is not a second input.

- Selected flow: Steel hoist rope for elevator maintenance
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care`
- Sources: `elevator-predesign`; `retrofit-scope`

#### Outputs

##### Waste flows

###### Separately accounted wastewater from routine interior care (`care_wastewater`)

When actual wet work is documented, identify collected discharge volume, polluting materials where confirmed, and actual discharge destination and treatment. Use a measured receiving volume or reconcile input, retained liquid, evaporation and separately collected waste. Never assume drainage to a sewer or equality to water intake.

- Selected flow: Separately accounted wastewater from routine interior care
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care`
- Sources: `historic-fabric`; `closure-schedule`

###### Separated discarded ferrous elevator maintenance parts (`removed_lift_metal`)

Quantify only actual iron or steel parts removed in verified routine maintenance when attributable and managed as a separate waste. Weigh the identified fraction and retain receiver and final handling evidence. Whole-renewal waste belongs to the evidenced capital inventory only. No recycling credit follows from separation alone.

- Selected flow: Separated discarded ferrous elevator maintenance parts
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care`
- Sources: `elevator-predesign`; `retrofit-scope`

###### Separately collected used lift lubricant (`used_lift_lubricant`)

Record used oil only when a work order verifies actual collection, removal or drainage. Weigh independently or apply the specific waste density to measured volume and document actual authorized receiving treatment. Grease or lubrication remaining in the equipment is not all assumed to become collected waste.

- Selected flow: Separately collected used lift lubricant
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care`
- Sources: `elevator-predesign`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `assign_access_loads` | `screening_electricity`; `elevator_electricity`; `interior_zone_electricity` | Assign disjoint circuit measurements first. Allocate truly shared eligible lift activity from measured energy by run or state, then from evidenced trips, occupancy/load and duty when energy cannot be directly split. Assign accessible extra stops and empty positioning according to the activities served. Allocate zone or facility standby and shared lighting by demonstrated area-time or served operating hours across interior visits, staff and other supported uses. Group all causes of a shared parent reading and reconcile allocated shares to its total. | `admission-route`; `elevator-predesign`; `visit-plan` |
| `separate_care_and_asset_shares` | `routine_fabric_care`; `care_water`; `care_wastewater`; `lift_lubricant`; `replacement_lift_hoist_rope`; `used_lift_lubricant`; `removed_lift_metal`; `elevator_life_share`; `screening_facility_life_share` | Assign scoped routine work orders directly. For fabric work shared with outdoor and stewardship uses, use actual treated-area-time or other justified work driver, including conservation solely for safeguarding the memorial as a separate purpose. When this cannot be substantiated, flag the unknown share and compare a bounded sensitivity with documented activity. For each actual durable item, divide attributable duty by comparable whole-life duty over all users. Reconcile prior, current and evidenced remaining duty and close at retirement with shares summing to one. Include each supported lifecycle, separate maintenance and treatment stage once. Historic capital construction and separate renovation outputs remain outside. | `historic-fabric`; `elevator-predesign`; `actual-visits`; `retrofit-scope` |
| `reconcile_failed_and_closed_intervals` | `completed_monument_visit` and all associated input and waste rows | Keep actual operational standby, denied or interrupted attempts, ordinary closures, testing and repeated work counted in matched operating pools. Link a rebooking and completed retry without counting the failed attempt as output. Carry unfinished attempts over once if the study uses a close-out ledger. Use a positive completed count for a documented representative period. For a wholly closed or no-output pool retain measured burdens without per-visit division, and establish any later transfer once only if a causal period and cohort are documented. | `admission-route`; `closure-schedule`; `actual-visits` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_visits_admit` | admit | Admission, access status, interruptions and rejected entries before the qualified exit | Admission and access-state ledger | Anonymized visit/entry ID, actual gate time and route permission, access opening, refused and interrupted admissions, visit-group scope | Record admissions and access state directly at the gate. Match the same anonymized visit to qualified exit observations; admissions, refusals and interrupted visits do not independently count as completed visits. | item; min | For each timed session, record actual entry and refusals, including eligible ticket-exempt people, and log each verified closure or reopening. | From opening preparations through the day's admission sessions and end-of-shift gate reconciliation in the declared operating period, including zero-admission interruptions. | The operated ticket check, entry control and screening points for the interior route. | per reference flow | Timestamped gate and access-state logs with anonymized visit or bounded session keys; use observations to cross-check sampled gate counts and report repeats, tally corrections and discrepancies. |
| `cp_visits_visit` | visit | completed_monument_visit | Qualified visit completion and exit log | Anonymized visit ID, actual qualified access/service and exit, partial or interrupted state, link to recorded admission, completion criterion | Check observed access and exit against the declared route and eligible admission. Count each qualified completed visit once, retaining interrupted cases with actual attributable burdens. | item; min | For each observed attempt, record route outcome and exit, and reconcile each bounded session when cohort counts are used. | From linked screened admission to observation access and return or early exit; include interrupted or evacuated sessions and record any later retry against the original attempt. | The actual public interior circuit from lift access through the observation level and any authorized accessible return path to operator-controlled egress. | per reference flow | Matched anonymized admission, observation and egress records. When using counters, document the sample or manual cross-check, coverage and discrepancy or correction for repeat circulation and partial visits. |
| `cp_electricity_admit` | admit | screening_electricity | Stage equipment meter and activity log | Site, job, source and parent/child meter IDs, measured kWh or measured W and interval duration for screening load and admission equipment, distinguishing opening/standby, standby and supplier boundary | Record actual electricity for screening load and admission equipment, distinguishing opening/standby using meter differences or measured power integrated over compatible operating intervals. Match parent and interval IDs to other activities for closure; record this attributable branch once and exclude embedded provider loads. | kWh; W; h | At admission state changes, each planned meter reading within the observed period, and representative measured samples of screening states. | Cover setup and opening, occupied sessions, idle readiness, attributable routine checks and shutdown or closures in the same reporting period as admission logs. | The screening facility and identifiable admission equipment circuits, including only demonstrated attributable off-monument booking loads. | per reference flow | Calibrated circuit or equipment readings with state, timestamps and sample coverage linked to the gate diary. Verify scope and reconcile shared or parent readings for matching intervals, including other loads. |
| `cp_electricity_visit` | visit | elevator_electricity; interior_zone_electricity | Stage equipment meter and activity log | Site, job, source and parent/child meter IDs, measured kWh or measured W and interval duration for lift trips and evidenced interior visitor-zone loads, including lighting, interpretation equipment and required readiness, with any eligible electric conditioning measured separately, plus standby and supplier boundary | Record lift and evidenced interior visitor-zone electricity separately by meter differences or by integrating measured power over compatible intervals. Verify actual lighting and interpretation use and attributable readiness. Include conditioning only where electrically supplied, documented as required for the visit and measured separately before pooling the zone total. Match parent and interval IDs to other activities for closure; assign each branch once and exclude embedded provider loads. | kWh; W; h | For each metered interval and representative measured lift or interior-zone operating state, logging outages and restart times. | Cover occupied and empty lift cycles, staff use, zone operation, idle readiness and attributable routine testing or downtime matched to the actual visits and closure diary. | The identified lift supply and evidenced lighting, interpretation equipment and readiness circuits serving the interior visitor route, with any eligible conditioning separately identified and shared feeds traced to the upstream meter. | per reference flow | Calibrated time-matched readings and a circuit map, lift duty records and interior-zone state logs. Disclose sample coverage and uncertainty, and reconcile apportioned and other loads to the same parent supply. |
| `cp_care` | maintain | actual routine tasks, physical supplies and sorted outputs | maintenance order, stock record, invoice or receiver manifest | task and zone, shared treated area and duration, completed work, quantities and density, water source and destination, separately weighed scrap or captured waste, treatment, bundled inventories | Match actual routine work to tasks and technical authorization. Identify separately supplied consumables and destination/exchange, verify measurements and exclude duplication with a contractor or lifecycle dataset. | item; kg; m3; m2; h | each completed work order and recorded discharge or collection | same reporting period and actual work or receiving interval | historic visitor areas, shared facility care, lift and actual receiver | per reference flow | verified work order, counted packaging or supplier weight, metering or batch record, waste receiver and treatment confirmation. |
| `cp_assets` | maintain | physical lifespan and supporting equipment attribution | equipment and installed facility record and maintenance history | equipment/site identifier, actual installation boundary, inventory lifecycle coverage, prior/current/use projections and causal share, independent short-life components, retired assets and receiving route | Identify installed assets and distinct phases, verify model and actual use. Match lifecycle inventory and consistent duty per user and calculate shares. Disclose future use basis and actual disposal separately where appropriate. | item; h; lift cycles; m2·h | each use period, major component replacement or retirement | lifetime over all service functions | elevator and permanent screening assets and applicable external handler | per reference flow | asset and supplier record, work logs and explicit lifetime assumptions and treatment evidence. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_to_completed_visits` | `completed_monument_visit` and all attributable rows | Derive a unique completed visit count from matched actual admitted persons completing observation access and return/exit. Count once despite additional movement or help. Distribute each matched resource pool over its positive count. Include held, interrupted or failed attempts according to the closure ledger, and reconcile any carry-over from prior periods without a duplicate count or burden. | cp_visits_admit; cp_visits_visit; attributable pools; matched period and actual settlement of open attempts | quantity per completed visit item | `admission-route`; `actual-visits`; `closure-schedule` |
| `derive_site_energy` | `screening_electricity`; `elevator_electricity`; `interior_zone_electricity` | Sum disjoint metered kWh or integrate state W × h ÷ 1,000 for measured loads and duty. Match input to supplier and reconcile all parent, direct and shared meter quantities before dividing by completed visits. For a gross feeder measurement reconcile an independently measured local transfer first, or use the consistent net supply reading without a further subtraction. | cp_electricity_admit; cp_electricity_visit; cp_visits_admit; cp_visits_visit; physical allocation descriptors | attributable electricity in kWh per completed visit | `elevator-predesign`; `admission-route`; `visit-plan` |
| `derive_care_exchanges` | `routine_fabric_care`; `care_water`; `care_wastewater`; `lift_lubricant`; `replacement_lift_hoist_rope`; `used_lift_lubricant`; `removed_lift_metal` | For each identified task use one matching completed scoped intervention or its assigned share. Where disaggregated, sum actual water in cubic metres and separate verified discharge after reconciling volume losses and captured residues. Sum net installed hoist rope and lubricant quantities and separately sum measured removed metal and collected oil. Use the applicable fluid density for measured volume conversions and reconcile each documented material balance independently. For supplies included in the scoped task use its matched inventory or direct inputs once. | cp_care; cp_visits_admit; cp_visits_visit; zone and task shares | attributable intervention items, m3 or kg per completed visit | `historic-fabric`; `elevator-predesign`; `closure-schedule` |
| `calculate_access_life_share` | `elevator_life_share`; `screening_facility_life_share` | For each verified installed asset record one matching item of inventory. Apply period duty divided by whole-life duty on the same basis and partition among all compatible used functions. Multiply by the demonstrated share for the visitor route and divide by completed visits in the matched period. Track retired mass and routing through its lifecycle coverage or independently once. | cp_assets; cp_electricity_admit; cp_electricity_visit; cp_visits_admit; cp_visits_visit; actual installed inventory | compatible item share per completed visit | `retrofit-scope`; `actual-visits`; `elevator-predesign` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `admission_to_exit_ledger` | `completed_monument_visit` | Actual route, authorized access and physical output must be traceable over the same reporting periods as foreground inventories. Provide counting method, route interruptions, closed operation, tally corrections and uncertainty, with no visitor identity disclosure. | timed intake and actual circulation/exit records, site operation logs and matching access definition |
| `actual_scope_and_care` | all foreground exchanges | Show date, actual installed configurations and meter boundaries, distinguish observed and allocated quantities, match physical responsibility and show overlaps removed. Show work authorization, causes and allocation across other functions, and destination of actual generated material exchanges. Discuss gaps without taking design or visitor information as environmental observations. | circuit and asset records, caretaker orders, inventories, supplier scope and environmental receiving records |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `verify_monument_visitor_output` | `completed_monument_visit` | Reject ticket inventory, group reservations, park-wide footfall, planned capacity, empty rides or routine-personnel access as output. Require traceable actual admission, observation access and delivered exit on the declared historic site route. | `unsd-96412`; `visit-plan`; `admission-route`; `actual-visits` |
| `verify_energy_and_lifecycle` | all input and waste rows | Reject overlapping loads and supplier bundles, unsupported fresh/discarded mass or water fate, and charges for disconnected scopes. Verify actual roles of closed intervals and repeats, proportionate known lifetime shares and source limits. Compare studies only with declared equivalent routes, service quality, support factors, open periods, and split of care and access activities. | `closure-schedule`; `historic-fabric`; `elevator-predesign`; `retrofit-scope` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Model a timed, screened elevator-served interior visit to an existing conserved historic monument, including operator-attributed care. |
| allowed_use | Attributional study of verified completed public interior observation visits with operator counts, disjoint utilities, care and lifetime shares. |
| excluded_use | Entire park, exterior attendance, standalone museum, events, retail, independent visitor travel, heritage construction and separately commissioned major rehabilitation. |
| required_metadata | Historic site, route and entry/exit proof, reporting dates, accessible alternatives, actual completed persons, interruptions, electric circuits and care and asset basis. |
| required_quality_disclosure | Distinguish actual and estimated observations, eligibility and closure period, care/grounds sharing, waste destination, and lifespan/remaining-use uncertainty. |
| update_trigger | Material change in controlled route, observation accessibility, admission or care scope, equipment, facility or measurement and allocation conditions. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-96412 | official_guidance | UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, p.527, 96411, 96412 and 96422. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Historic monument operation includes access and visiting, distinct from museum services outside historic sites and nature reserve services. |
| visit-plan | official_guidance | National Park Service, Washington Monument, Plan Your Visit, Location, Timed Entry, Security Screening and Accessibility, May 17, 2026. https://www.nps.gov/wamo/planyourvisit/index.htm | Public grounds are separately open. Timed controlled access, screening and an elevator to the interior observation level are operator requirements. |
| admission-route | official_guidance | National Park Service, Washington Monument, Fees & Passes, Tickets, Security screening, Touring and Closures, November 10, 2026. https://www.nps.gov/wamo/planyourvisit/fees.htm | Timed admission, distinct reservation payment, actual route, accessibility and voided admission on closures. Visitor guidance timing does not provide measured operating data. |
| closure-schedule | official_guidance | National Park Service, Washington Monument, Operating Hours & Seasons, July 1, 2026. https://home.nps.gov/wamo/planyourvisit/hours.htm | Recurring routine maintenance closure distinct from open days. Use dated on-site operational logs instead of a copied calendar. |
| actual-visits | dataset | National Park Service, VA-NAMA003-25 Request for Proposals, Section IV.B.2, Historical Visitation, printed p.11, PDF p.13. https://www.nps.gov/subjects/concessions/upload/508_VA-NAMA003-25-RFP-Privilege_Percent_Agreement.pdf | Completed reopening in September 2019 and rounded 2022–24 visits to the top. Neither egress-level data nor utility or asset records are provided. |
| retrofit-scope | official_guidance | National Park Service, Washington Monument Elevator Modernization, Project at a Glance and project narrative, updated April 8, 2022. https://www.nps.gov/articles/wamoelevator.htm | Separate modernized elevator and screening facility. Its planned August reopening is superseded by the actual reopening in the NPS historical data. |
| elevator-predesign | handbook | CH2M HILL for National Park Service, Repair and Upgrade Washington Monument Elevator, September 2016, §2.05 and Appendix A and B, PDF pp.14, 29 and 57. https://www.nps.gov/aboutus/foia/upload/NPS-WAMO_Pre-Design-Report_Final_PUBLIC.pdf | Historical electrical scope and routine maintenance observations and planned upgrade items. No current loads, lubrication or life quantities inferred. |
| historic-fabric | handbook | Washington Monument Historic Structure Report Volume I, final June 2004, §§1.1.6–1.1.7, printed p.1-8, PDF p.34. https://irma.nps.gov/DataStore/FileSource/Get/2203445?filename=JohnMilnerAssociates_2004_WashingtonMonumentandAssociatedStructuresHSRVolume1WashingtonMonument.pdf | Dated documented historic fabric, interior finishes, maintenance work categories and the memorial and visiting purposes. No currently executed tasks or quantities established. |
