---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.amusement-park-and-similar-attraction-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Bundled park admission carousel ride for one passenger

## 1. Scope and Applicability

This PCR covers one completed passenger ride on an electrically driven platform carousel operated by a park and included in general admission. Include ride-specific preparation, dispatch, physical rotation and exit, attributable availability, care and the measured share of common facilities supporting this ride. The starting point is park entitlement and the operator's preparation of the identified machine. The output is delivered when a passenger actually completes the operating cycle under the applicable conditions and disembarks. Other park rides and entertainment, separately sold carousel rides, independent coin-operated play, wagering, standalone manufacture or rental of the ride, and independent visitor travel are outside this boundary. Sources are `unsd-96910`, `unsd-96930`, `holiday-admission`, `holiday-carousel` and `glen-echo`.

Holiday World's Star Spangled Carousel is a named, installed Chance Rides attraction with movable animal positions and chariots. Holiday World includes open eligible rides in park admission. The operator's accessibility guide recognizes ride-specific companion arrangements and permits riding in a wheelchair at this attraction. Count each person who actually rides under the applicable conditions, including permitted companions who board and participate in motion. Verify boardings and completions in the operator's activity log. Separate stationary familiarization and ambient entertainment from this motion-based output. Glen Echo documents physical stationary access and separate carousel tickets, illustrating a different service scope. Sources are `holiday-admission`, `holiday-carousel`, `holiday-access` and `glen-echo`.

The current Chance Rides professional specification distinguishes the electric drive, lighting and controller. Its rated power, seating and suggested ride duration describe the specified product. Use the assessed installation, actual operating records and interval meters for the study. Holiday World's February 2020 maintenance account describes lighting and electrical work, repainting and planned phased refurbishment of panels and animals. The account establishes relevant work categories. Verify the actual configuration, consumables, material composition, installed replacements, life and treatment for the study period. Sources are `chance-platform`, `chance-spec` and `holiday-maintenance`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.amusement-park-and-similar-attraction-services |
| classification_refs | CPC 3.0 96910, narrower. A completed passenger carousel ride included in general amusement park admission. |
| covered_products | One cycle actually delivered to one aboard passenger, with attributable setup, operation, waiting-to-dispatch availability, care and shared site support. |
| excluded_products | Full park visit, non-motion visit, separately purchased carousel ride, coin-operated machine, gambling, unrelated entertainment, and manufacture or rental of amusement equipment as a separate product. |
| representative_product | One passenger completes a cycle aboard an operator-dispatched electric platform carousel included in park admission. |
| production_route | Verify park entitlement and prepare the machine → admit and board eligible passengers → dispatch and complete motion → allow exit → close the operator's cycle record. |
| market_state | Park operator has actually supplied the qualifying ride to an eligible passenger. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One eligible passenger's completed cycle aboard the operating electric platform carousel under bundled park admission. |
| How much | One item for one eligible actual passenger completing one cycle. Count repeat rides in separate completed cycles, and count an authorized accompanying rider only if aboard during the completed motion. |
| How well | Verify the identified machine, the park's entitlement, authorized boarding and applicable occupied positions, completed motion, safe exit and recorded cycle status. Record actual short, aborted and repeated runs distinctly. Compare only materially compatible operation and access conditions. |
| How long or cycle | One dispatched operating cycle from boarding through completed movement and disembarkation. Record motion time and total cycle time separately. Attribute preparation, availability and post-cycle activities by the allocation and collection rules. |
| reference_flow_link | `completed_carousel_ride` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed bundled-admission carousel ride for one passenger |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Site and installed ride configuration; bundled park entitlement; cycle dates and matched reporting period; actual occupied positions and completed passengers by cycle; companion and accessible boarding rules; measured motion and total cycle duration; operating mode and interruptions; electricity measurement boundary; common-area drivers and asset life; maintenance and waste fate. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `observed_passenger_cycle` | `completed_carousel_ride` | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each person once per actually completed dispatched cycle. Use observed headcount verified as aboard and actual exit or equivalent cycle closeout. Report available capacity and occupancy separately for each configuration. Exclude queues, unoccupied positions, admissions, test and empty cycles, and runs that failed or were canceled. Count a resumed cycle only when the operator confirms qualifying completion and exit on that same cycle. |
| `disjoint_ride_power` | `ride_drive_electricity`; `ride_lighting_electricity`; `ride_control_electricity`; `ride_sound_electricity`; `ride_feed_electricity`; `shared_area_electricity` | Energy | kWh | Use reconciled interval kWh or measured real W and elapsed hours. Preserve total kWh once and label the covered loads when using one combined meter. Record load and operating states separately, including common services. Rated kW, apparent kVA and a published duration do not determine actual energy. |
| `asset_and_care_units` | `installed_carousel_asset`; `replacement_carousel_motor`; `replacement_carousel_light`; `carousel_coating`; `carousel_lubricant`; `carousel_cleaning_water`; `carousel_cleaning_wastewater`; `discarded_carousel_led_fixture`; `carousel_coating_residue`; `spent_carousel_lubricating_oil` | Number of items, mass and volume | item; kg; m3 | Use evidenced fractional item shares for equipment. Use kg on actual formulation or weighed material basis and m3 for supply and wastewater. Use compatible measured density for conversion from litres to mass. Identify or separate materials, stocks and residues with different custody or fate. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Park admission entitles an eligible guest to use the operating carousel and the park assigns the installed machine and staff to deliver the ride. |
| starting_condition_role | Admission defines access. Evidence of physical boarding, operated motion and exit defines output. The foreground includes attributable preparation and real usage, including eligible efforts without output. |
| product_classification_scope | Operation of an included amusement-park attraction. Exclude other admission benefits, independent stand-alone play, gambling, and equipment production as the service output. |
| recursive_input_rule | Link actual electricity, equipment and parts, consumables, treatment and any traceable purchased maintenance. Separate shared sources and exclude duplicate provider-system coverage. Record separately where identified physical exchanges occur upstream. |
| upstream_dataset_requirement | Use site and period-specific electricity, installation and maintenance coverage of the identified asset, verified replacement and consumable specifications, and real receipt and treatment. |
| disclosure | Declare responsibility, operating and allocation scope, actual occupancy and cycle outcomes, electrical metering, common facility allocation, historic and expected life use, intervention, waste destinations and data gaps. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `park_ride_gate` | `completed_carousel_ride`; `shared_area_electricity` | Assess the ride itself from dedicated preparation and admission-linked access to cycle closeout, with documented support. Other benefits included in the park ticket stay with those services. A separately ticketed or coin-operated machine is outside this selected route. | `unsd-96910`; `unsd-96930`; `holiday-admission`; `holiday-carousel`; `glen-echo` |
| `actual_dispatch_and_availability` | `completed_carousel_ride`; `ride_drive_electricity`; `ride_lighting_electricity`; `ride_control_electricity`; `ride_sound_electricity`; `ride_feed_electricity` | Record attributable opening preparation, motion, idle readiness, closeout, inspection and failed runs during comparable operation. Include lighting, music and controls actually operated, distinguishing stationary access, tests, faults, cancellation and any quieter or shorter completed ride mode. | `holiday-access`; `holiday-rules`; `chance-spec`; `glen-echo` |
| `tracked_care_and_assets` | `installed_carousel_asset`; `replacement_carousel_motor`; `replacement_carousel_light`; `carousel_coating`; `carousel_lubricant`; `carousel_cleaning_water`; `carousel_cleaning_wastewater`; `discarded_carousel_led_fixture`; `carousel_coating_residue`; `spent_carousel_lubricating_oil` | Include attributable commissioning and durable equipment as verified upstream scope, actual repair and surfaces maintained, and actual destination of separate wastes. For outsourced care record provider and job coverage and enter a complete purchased service or its disjoint components. Add any material observed waste or emission separately with its verified identity and receiving compartment or treatment. | `chance-platform`; `chance-spec`; `holiday-maintenance`; `holiday-handbook` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `ride` | Carousel dispatch and delivered passenger ride | required | Attributable dedicated electricity and operating states, real passengers, motion and exit. | reference service | per reference flow |
| `site` | Common park services supporting the ride | conditional | Attribute only documented shared access or site load with a non-overlapping metering boundary and justified driver. | measured shared support | per reference flow |
| `care` | Ride asset, upkeep and physical waste | required | Include effective lifetime allocation and attributable maintenance, actual withdrawals, wastes and treatment. | asset and upkeep | per reference flow |

### Process: Carousel dispatch and delivered passenger ride (`ride`)

#### Inputs

##### Product flows

###### Electricity for carousel drive (`ride_drive_electricity`)

Record actual allocated kWh for the verified drive circuit, including eligible loaded and empty running, start-up, testing and readiness. Use the matching regional electricity mix. Use the separate whole-ride feed row if submetering cannot split loads.

- Selected flow: Electricity for carousel drive
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power`
- Sources: `chance-spec`; `holiday-carousel`

###### Electricity for carousel lighting (`ride_lighting_electricity`)

Use disjoint measured light circuit or evidenced subloads covered by the assessed ride, including instances when lighting stays on while the ride is stationary. Document the circuit and any scope included in a parent feed.

- Selected flow: Electricity for carousel lighting
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power`
- Sources: `chance-spec`; `holiday-maintenance`

###### Electricity for carousel controls (`ride_control_electricity`)

Record actual control-panel kWh, including verified powered readiness and checks. For nested meters enforce energy reconciliation before using a child amount.

- Selected flow: Electricity for carousel controls
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power`
- Sources: `chance-spec`

###### Electricity for carousel sound system (`ride_sound_electricity`)

When a ride-specific sound system is actually operated, separate its measured or documented real load, distinguishing independent shared ambient entertainment and quiet sessions. Omit a separate sound exchange if it is already covered in the ride meter total.

- Selected flow: Electricity for carousel sound system
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power`
- Sources: `glen-echo`

###### Electricity for combined carousel circuits (`ride_feed_electricity`)

Use the actual whole-ride meter when component loads cannot be separated. Identify which circuits it covers and include only disjoint additional loads elsewhere. Preserve materially unmeasured remainder as a data gap.

- Selected flow: Electricity for combined carousel circuits
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power`
- Sources: `chance-spec`

#### Outputs

##### Product flows

###### Completed bundled-admission carousel ride for one passenger (`completed_carousel_ride`)

Count one actual eligible passenger aboard for the completed operating cycle and exit. A person aboard in an authorized accompanying role counts if they complete motion. An empty seat, a person watching from the queue, access without rotation, an aborted ride or a park admission does not count.

- Selected flow: Completed bundled-admission carousel ride for one passenger
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `fixed_value`
- Specificity: `generic`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_dispatch`
- Sources: `unsd-96910`; `holiday-carousel`; `holiday-access`; `holiday-admission`

### Process: Common park services supporting the ride (`site`)

#### Inputs

##### Product flows

###### Electricity for shared park areas serving the ride (`shared_area_electricity`)

Use the actually supported share of common entrance and shared circulation or lighting where causally required. For shared circuits deduct disjoint ride electricity already inventoried and retain all verified other users in the driver denominator.

- Selected flow: Electricity for shared park areas serving the ride
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_shared`
- Sources: `holiday-admission`; `holiday-carousel`

#### Outputs

### Process: Ride asset, upkeep and physical waste (`care`)

#### Inputs

##### Product flows

###### Installed electric platform carousel (`installed_carousel_asset`)

Allocate the observed installed unit's evidenced life inventory, recording actual surveyed configuration, included motors, lights and controls, and retained or replaced assemblies. Reconcile historic use when refurbished. A new catalog unit is not a substitute for verified composition or as-built identity.

- Selected flow: Installed electric platform carousel
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `holiday-carousel`; `chance-spec`; `holiday-maintenance`

###### Replacement electric carousel drive motor (`replacement_carousel_motor`)

Include separately purchased replacement drive motor only for verified replacement and separate upstream coverage. Allocate by actual use and evidenced full component life. The originally installed motor remains in the as-built inventory if included there.

- Selected flow: Replacement electric carousel drive motor
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `chance-spec`

###### Replacement carousel LED light fixture (`replacement_carousel_light`)

For independently documented replacement fixtures use installed additions, part evidence and evidenced component life. Keep actual disposal separate only where no selected product or maintenance inventory contains it.

- Selected flow: Replacement carousel LED light fixture
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `chance-spec`; `holiday-maintenance`

###### Finish coating applied to the carousel (`carousel_coating`)

Use actual coating product identity, formulation and wet mass dispensed net of unopened or reusable returned material. Distinguish shop painting from in-park painting. Record any measured loss, specific species emitted, and residues only when supported by product and work records. Capitalized refurbishment receives a documented useful interval.

- Selected flow: Finish coating applied to the carousel
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care`
- Sources: `holiday-maintenance`

###### Lubricating oil used in the drive assembly (`carousel_lubricant`)

Include only separately evidenced actual liquid oil top-ups or changes for an applicable drive. Use actual product and stock-issued mass or a verified density for measured volume. Identify grease separately if observed, and reconcile material already in a purchased assembly or bundled maintenance inventory.

- Selected flow: Lubricating oil used in the drive assembly
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care`
- Sources: `chance-platform`; `chance-spec`

###### Mains water for wet carousel surface cleaning (`carousel_cleaning_water`)

Include only measured or supported cleaning water for the ride when the park actually applies wet cleaning. Keep other venue or staff use and embedded supply in a complete procured service disjoint.

- Selected flow: Mains water for wet carousel surface cleaning
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care`
- Sources: `holiday-handbook`

#### Outputs

##### Waste flows

###### Collected carousel surface-wash wastewater (`carousel_cleaning_wastewater`)

Enter only separately measured or evidenced liquid routed to the documented treatment or sewer. Separate water retained or evaporated and other mixing. Furnish actual composition evidence for any direct environmental release, using its actual receiving compartment.

- Selected flow: Collected carousel surface-wash wastewater
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care`
- Sources: `holiday-handbook`

###### Discarded carousel LED light fixture (`discarded_carousel_led_fixture`)

Weigh the identified discarded article at withdrawal or use receiver-scale mass with matching scope. Require documented collection route and authorized recipient. Retained components, reuse and return to supplier have separate custody records.

- Selected flow: Discarded carousel LED light fixture
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `holiday-maintenance`

###### Collected residue of carousel finish coating (`carousel_coating_residue`)

Record captured coating residue at actual mass and documented product composition. Record its generator and treatment receiver. Track removed finish from an earlier coat separately from new coating input when it can be identified. Do not treat airborne loss or usable returned stock as collected residue.

- Selected flow: Collected residue of carousel finish coating
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care`
- Sources: `holiday-maintenance`

###### Spent carousel drive lubricating oil (`spent_carousel_lubricating_oil`)

Include verified drained oil by actual mass and shipment or on-site treatment scope. Keep oil held in the drive, spills, returned stocks and embedded maintenance scope separate. The manufacturer specification does not establish oil use for a particular carousel.

- Selected flow: Spent carousel drive lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care`
- Sources: `chance-platform`; `chance-spec`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `attributed_states_and_retries` | `completed_carousel_ride`; `ride_drive_electricity`; `ride_lighting_electricity`; `ride_control_electricity`; `ride_sound_electricity`; `ride_feed_electricity` | Subdivide metered intervals and job records by measured use. Keep resources for program opening, downtime, empty or test movement, aborted attempts and retries serving the assessed ride. Attributable routine availability and unlinked or canceled activity stays in the compatible operating cohort. Link directly traceable retry burdens once to the corresponding later qualifying delivery and remove them from the originating pool when carried forward. If no delivery occurs in the period, keep the actual burdens and zero output separately until any documented transfer. | `holiday-carousel`; `holiday-rules`; `chance-spec`; `glen-echo` |
| `split_common_park_sources` | `shared_area_electricity` | Separate any direct submetered loads from the parent total. Allocate only the eligible remainder by comparable observed activity, occupancy-time or served area-time and meter coverage for the actual shared function. The driver denominator includes all beneficiaries, and assigned and unassigned shares together equal the parent remainder. Report assumptions and sensitivity when a material allocation can change comparisons. Preserve any unassigned remainder. Ticket revenue, whole-park admission count and equal attraction shares are insufficient grounds. | `holiday-admission`; `holiday-carousel`; `holiday-rules` |
| `asset_life_and_repair` | `installed_carousel_asset`; `replacement_carousel_motor`; `replacement_carousel_light`; `discarded_carousel_led_fixture`; `carousel_coating`; `carousel_coating_residue` | Attribute the actual asset or task first, then use compatible duty within total evidenced useful life. Include historical duty where the assessed existing asset was used or rebuilt earlier and record separately physically retained or newly installed components. Use quantity and life shares for verified replacement assets and major refurbishment. Directly assign routine repairs to the matching period or equipment. Reused and reinstalled parts keep their traceable treatment and remaining service history. Keep only separately observed disposal outside an already inclusive dataset. | `holiday-carousel`; `chance-spec`; `holiday-maintenance` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_dispatch` | ride | eligible completed passenger rides and operating states | operator dispatch, counters, interruption logs and contemporaneous observations | ride and cycle IDs, entitlement and access type, start and end, motion time, permitted capacity, physical boardings including companions, disembarkation, outcome, interruption, rerun ID and relevant operating mode | Match a timestamped count or sampled physical boarding and exit observed against the dispatch record and eligibility. Distinguish actual passengers and occupied positions. If sampling, stratify by operating mode and loading pattern, document coverage, expansion and uncertainty, and confirm actual completed status. | item; min; h; cycles | each dispatch or validated representative sampling by mode, with exception log | opening preparation through closure and inspection, including recorded retry across reporting periods | assessed carousel and actual passenger loading at its site | per reference flow | cycle record and actual matched observations, permitted configuration and exception closeout |
| `cp_power` | ride | actual ride electrical load | meter interval, electrical measurement, circuit coverage and dispatch record | kWh or real W, interval time, circuit and meter IDs, parent relationships, power state, lights, controls, motion, sound, start, idle, test and stop | Read calibrated energy meters. Where unresolved subloads matter obtain non-overlapping circuit measurements or validated operating-state real-power records with hours from matched timestamps. Reconcile child counts with parent energy and record unexplained balance or inability to split. | kWh; W; h | each matching interval or documented verified state sample | representative operating and readiness periods, inspection and closeout | equipment circuits and unambiguously attributable upstream meter | per reference flow | meter logs, circuit scope and verified timing aligned with observation |
| `cp_shared` | site | eligible portion of shared site electricity | parent meter, facility coverage plan, observed common-area use or equivalent site service ledger | parent draw, directly measured subloads, time and purpose, beneficiaries including other attractions, measured driver numerator and denominator, circulation or serviced area, exclusions | Identify physical service and demand relationship. Select appropriate common-area observation or compatible engineering allocation, reconcile with measured total and report uncertain or unassigned amounts. Track shifts or weather states that change facility use. | kWh; person-h; m²·h | each common meter or agreed sampling interval by service | same or matched representative site-use period as the ride cohort | serving common facility and all actual served products | per reference flow | parent and residual meter balance, factor justification, activity records and alternate driver sensitivity |
| `cp_assets` | care | asset installation, component use and life treatment | as-built or surveyed asset, purchase and prior-use log, repair and disposal receipt | equipment and part IDs, design as installed, actual identified life start, prior duration, observed service and expected remaining comparable duty, work scope, purchases, retention, reuse, treatment, waste mass | Reconcile asset and part sources, including refurbished stock and component timing, onto a common verified life-duty basis. Compare installed unit, outsourced work and actual successor parts against supplier scope. Weigh separately inventoried documented withdrawals and match handling. | item; h; cycles; kg | each acquisition, material intervention, retirement and reporting reconciliation | full life basis and actual duty in the report period | assessed machine and its documented supply or treatment locations | per reference flow | serial or equivalent evidence, maintenance job and receiver record, service-life scenario and uncertainty |
| `cp_care` | care | actual materials and separately attributable waste from routine work or refurbishment | work order, stock movement, water meter, consumable evidence and waste handoff | component, work phase, actual product, wet and retained coating, old finish, lubricant supply and stock change, cleaner or rinse water, collected residues, separately observed species and mass, water discharge, destination and covered service | Collect measured or reconciled quantities only for actual work performed. Match net material use, emissions, wastewater and residues to site, batch and receiving route. Distinguish inventory transfers, existing finish removed, spills, drying and reusable leftovers. Include relevant offsite work if responsibility and comparable upstream scope are recorded. | kg; m3; h | each actual care task, replacement job or fluid batch | preparation and cleanup included for the actual repair or maintenance round | ride, shop and verified receiver | per reference flow | attributable job evidence, purchase and stock logs, measurement or evidenced estimate and actual receiving/treatment records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_completed_rides` | `completed_carousel_ride` and all attributed exchange rows | Compute N as the sum of passengers actually completing each qualifying cycle in the matched cohort. Document sample expansion where applicable. Divide each separately attributed compatible exchange amount by N only for positive N. Occupancy is the sum of occupied positions divided by sum of ordinary available positions over comparable verified cycles when a compatible position basis exists. Record accessible configuration and any authorized standing companion separately where they use a distinct position basis. Track low occupancy, faults and non-output consumption without assigning a capacity-based output. | cp_dispatch; actual cohorts and work or retry transfer records | one completed passenger ride and kWh, kg, m3 or fractional equipment items per completed passenger ride | `holiday-carousel`; `holiday-access`; `holiday-admission`; `holiday-rules` |
| `reconcile_ride_and_shared_power` | `ride_drive_electricity`; `ride_lighting_electricity`; `ride_control_electricity`; `ride_sound_electricity`; `ride_feed_electricity`; `shared_area_electricity` | Sum disjoint calibrated interval kWh, or sum measured real W multiplied by matched hours and divide by 1,000. Record direct loads, shared remainder and all beneficiary shares. For a compatible measured common driver, multiply the eligible remaining kWh by the carousel's driver quantity divided by all served uses' driver quantities. Keep bundled measured ride electricity as one disjoint and labeled load if split unavailable, and record unsupported common ratios as gaps. Divide only allocated quantities by N. | cp_power; cp_shared; cp_dispatch; assigned intervals and mode | kWh per completed passenger ride and a reconciled parent meter balance | `chance-spec`; `holiday-admission`; `holiday-rules`; `glen-echo` |
| `apportion_asset_life` | `installed_carousel_asset`; `replacement_carousel_motor`; `replacement_carousel_light`; `discarded_carousel_led_fixture` | Multiply the identified equipment quantity by period duty assigned to this use divided by total comparable evidenced lifetime duty across all uses. Where an allocated retirement is separately inventoried, apply the same compatible share to verified treatment mass, avoiding duplication with the equipment's lifecycle dataset. Use actual lifetime or documented evidence for consumed duty and remaining useful duty, including previous installations or reuse. | cp_assets; cp_dispatch; refurbishment and manufacturer data scope | fractional asset items and separately treated kg per completed passenger ride | `holiday-carousel`; `chance-spec`; `holiday-maintenance` |
| `balance_maintenance_materials` | `carousel_coating`; `carousel_lubricant`; `carousel_cleaning_water`; `carousel_cleaning_wastewater`; `carousel_coating_residue`; `spent_carousel_lubricating_oil` | For compatible same-material scope reconcile starting stock plus receipts against ending stock, transferred reusable stock and net material transferred into the job. For the job separately reconcile transferred material with retained or applied stock, discard and releases. Keep prior coating or lubricants already in the equipment in the appropriate opening stock or separate removal ledger. Compare separately measured discharge against freshwater and other water inputs, retention, evaporation and reusable carryover. Document conversions, receiver and unreconciled differences, allocate major renovation over evidenced duty and divide attributed quantities by N. | cp_care; cp_assets; cp_dispatch; waste recipient and material records | physical intake and outgoing kg or m3 per completed passenger ride and documented balances | `holiday-maintenance`; `holiday-handbook`; `chance-platform` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `observed_eligible_rides` | `completed_carousel_ride` | Show the bundled entitlement, actual occupancy, physical completion, assisted access as applicable, operating mode, same-period burden pool, lost/retried runs and source of observations. Facility specifications, park ticket sales and planned dispatches alone are insufficient. | Operator rules and admission, observed counts or validated sample, dispatch logs and closeout |
| `separated_and_complete_resources` | ride, site and care exchanges | Reconcile measurement intervals and submeter boundaries across startup, loaded motion, no output, standby and shutdown, supported common drivers, asset life, maintenance quantities, reuse and real receiver. Disclose gaps, uncertainty and representativeness for local operation and new versus older assets. | Circuit and meter records, duty and scope calculations, site operator and asset data, work orders and receiving records |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_eligible_delivery` | `completed_carousel_ride` | Require identified electric platform carousel, bundled admission, actual eligible people aboard and completed movement with recorded departure. Reject ticket, seat, unrotated access, test or failed run as an output. Distinguish quiet or shorter operating modes when materially different. | `unsd-96910`; `unsd-96930`; `holiday-admission`; `holiday-carousel`; `holiday-access`; `glen-echo` |
| `validate_meter_and_shares` | `ride_drive_electricity`; `ride_lighting_electricity`; `ride_control_electricity`; `ride_sound_electricity`; `ride_feed_electricity`; `shared_area_electricity` | Require a positive compatible completion denominator for normalized results and check dedicated, common and no-output interval coverage. Reject duplicated meter scope, unexplained power-to-energy conversion, unsupported common share and use of manufacturer ratings as site activity values. | `chance-spec`; `holiday-admission`; `holiday-rules` |
| `validate_care_and_asset_trace` | all asset, maintenance and waste exchanges | Verify real identity, material and relevant lifetime and recipient evidence. Reject non-evidenced consumables, replacement counted in already inclusive inventory, discarded mass inferred from acquisitions alone and attribution of another asset or attraction. Report conditional rows only as applied, and flag unmeasured material data where the activity occurred. | `chance-platform`; `chance-spec`; `holiday-maintenance`; `holiday-handbook` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Attributional study of an actual completed passenger ride on a bundled-admission electric park carousel. |
| allowed_use | Compare similar carousel operations using actual passenger rides and compatible operating modes, asset, reporting and common-service boundaries. |
| excluded_use | Whole park admission or visit, independently charged or coin-operated attraction, stationary access, unrelated entertainment and separate ride-equipment manufacture or rental. |
| required_metadata | Identified site and as-built machine, admissions, actual ride duration and passenger counts, operating mode, accessibility, measurement coverage, age and use of assets, maintenance and destination. |
| required_quality_disclosure | Occupancy and sampling uncertainty, outage, incomplete and repeated runs, scope of common utilities, lifetime scenarios, unmeasured loads or materials and treatment. |
| update_trigger | Change in access or charging basis, equipment, ride cycle or accessibility, electrical feed or operating schedule, major refurbishment, or treatment and allocation boundary. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-96910 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, p. 529, 96910. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | CPC definition includes park and fun fair services and preserved railways. The method selects one ride.  |
| unsd-96930 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, p. 530, 96930. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Separate coin-operated machines and rides. The note excludes rides bundled with park admission and refers those to 96910.  |
| holiday-admission | extension_guidance | Holiday World, Pick Your Date FAQ, included rides and changes. https://holidayworld.com/tickets-passes/pick-your-date-faq/ | Real park entitlement for open eligible rides and separately provided amenities. No actual carousel boardings or allocating visitor data.  |
| holiday-carousel | extension_guidance | Holiday World, Star Spangled Carousel, More Ride Details and Attraction Access. https://holidayworld.com/rides/star-spangled-carousel/ | Named installed carousel with animal or chariot positions, source maker and operator access. No measured outputs or as-built electrical load.  |
| holiday-access | handbook | Holiday World, 2026 Accessibility Guide, physical p. 19, right column Star Spangled Carousel. https://holidayworld.com/wp-content/uploads/2026/04/2026-Accessibility-Guide-v260326.pdf | Boarding, companion and wheelchair use requirements at this carousel. The left column covers another ride.  |
| holiday-rules | extension_guidance | Holiday World, Rules & Services, Rain & Storms, Ride Closures and Rides at Closing. https://holidayworld.com/park-info/rules-services/ | Documents closing, temporary interruptions and possible later reopening even with valid park entry. No individual carousel dispatch.  |
| holiday-handbook | handbook | Holiday World & Splashin’ Safari, 2025 Seasonal Handbook, physical p. 9, Cornerstone #4. https://jobs.holidayworld.com/wp-content/uploads/sites/2/2025/03/2025-Seasonal-Handbook.pdf | Supports work-area and adjacent-area cleaning responsibility. Specific wet process, materials and discharges require actual work records.  |
| chance-platform | extension_guidance | Chance Rides, 36-Foot Carousel, Standard Features. https://chancerides.com/rides/carousels/36-foot-carousel/ | Commercial variable-speed electric platform and lighting. The specified greaseless bearings illustrate that oil or grease cannot be assumed for individual components. Comparable current product, no confirmation of the case installation.  |
| chance-spec | handbook | Chance Rides, 36-Foot Carousel 2025 specification sheet, p. 2 specifications and power requirements. https://chancerides.com/wpcms/wp-content/uploads/2026/08/36-ft-Carousel-Spec-Sheet_2025.pdf | Separate drive, light and control ratings. Values belong to the described specification, and the engineering contract determines actual configuration.  |
| holiday-maintenance | extension_guidance | Holiday World Podcast, S2E6, 17 February 2020, All the King’s Horses, 16:18–16:28, 16:34–16:39 and 16:57–17:19. https://traffic.libsyn.com/secure/holidayworld/S2E6_-_The_One_with_the_Voyaging_Cheetah_Carousel.mp3 | Historically reported electrical and light work, repainting and panels and figure refurbishment. No current equipment, measured quantities or waste fate.  |
| glen-echo | extension_guidance | Glen Echo Park, Dentzel Carousel, Admission and Sensory-Friendly Hours. https://glenechopark.org/carousel | Separate tickets and open stationary access versus altered motion, lighting and music. Adjacent case only.  |
