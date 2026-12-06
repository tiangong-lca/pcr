---
pcr_id: pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.moulding-pressing-stamping-extruding-and-similar-plastic-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract injection moulding of polypropylene intermediate blanks

## 1. Scope and Applicability

This PCR covers fee-based job-shop production of unfilled, solid polypropylene (PP) intermediate blanks to a customer's drawing, with customer-owned pellets and customer-owned moulded material. A covered cell uses a conventional all-electric reciprocating-screw injection press, a cold-runner mould and a recirculating water circuit for mould cooling. The service starts when the job's resin is received into site custody and ends with acceptance and handoff in the moulder’s dispatch area. A conforming blank can require further work by the customer and has no end-use identity apparent from its condition at handoff.

The UNSD CPC 3.0 note for 89200 includes manufacturing plastic parts by plasticization to third-party specifications. It characterizes the resulting parts as intermediates whose future-use identity is typically indeterminate under the Harmonized System. This contract route is a narrower subset. Check the object actually delivered and its objective end-use identifiability at handoff. A customer part number, dimensional drawing or confidential application alone does not settle classification. Outsourced manufacture of identifiable plastic goods on customer-owned inputs is outside this intermediate-blank profile. Verify the specific division 88 subclass that fits the outsourced work. CPC 88520 is one possibility when its plastic-product manufacturing scope applies. A moulder selling its own plastic articles is supplying goods for classification under the relevant product heading. [Source: `unsd-cpc3-89200`]

Keep work orders for other configurations separate. The route excludes hot runners, hydraulic or hybrid presses, filled or foamed plastics, thermosets, insert moulding, separately dosed masterbatch, externally purchased recyclate, chemical purging compounds, pressing, extrusion, vacuum plating and downstream machining, coating or assembly. Where the customer's specification allows it, clean internal PP regrind from the same grade and campaign may enter the feed again. Actual tolerances, operating conditions and utility demands come from the job and site records. The cited lab and plant studies establish process and measurement distinctions, with no default recipe, yield, scrap fraction or utility intensity. [Sources: `krantz-cold-runner-2025`, `gao-pp-embodied-energy-2024`, `lucchetta-mould-cooling-2018`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.moulding-pressing-stamping-extruding-and-similar-plastic-manufacturing-services |
| classification_refs | CPC 3.0 89200 (narrower) |
| covered_products | Contract all-electric, cold-runner injection moulding of customer-owned unfilled PP into an accepted intermediate blank whose end use is indeterminate at handoff |
| excluded_products | Customer-owned identifiable plastic product manufacture, own-account sales of plastic goods, other forming routes, separate recovery services, and downstream finishing or assembly |
| representative_product | Accepted unfilled PP blank from a documented customer order, drawing revision, resin grade and cold-runner mould configuration |
| production_route | Receipt and issue → set-up and warm-up → screw plasticization, injection and hold → closed-loop mould cooling and ejection → degating and inspection → acceptance and on-site handoff, with internal regrind and managed wastes where applicable |
| market_state | Accepted contract forming service at the moulder’s dispatch area with customer-owned blanks ready for customer collection or onward work |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide contract injection moulding of a customer's PP into a specified intermediate blank |
| How much | Service delivered for 1 kg net customer-accepted blanks at handoff |
| How well | Meet the revision-controlled drawing and customer inspection plan. Record actual required dimensional and visual checks, disposition of holds or rework, acceptance and handoff. |
| How long or cycle | One documented work-order campaign from resin receipt and attributable set-up to accepted handoff, with subsequent custody records through first external transfer for attributable residuals. Track actual time and cycle conditions. |
| reference_flow_link | `accepted_moulding_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract injection moulding service for accepted polypropylene intermediate blanks |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | service contract, customer ownership and end-use applicability; site, observation period, work order, cohort and drawing revision; actual accepted net blank mass and count, inspection plan, disposition and handoff; resin grade, batch and permitted regrind provenance and fed fraction; press and drive type, clamp capacity, mould and active cavities, runner configuration and shot weight; observed barrel and mould temperatures, cooling and total cycle time, deviations and start-up or changeover ownership; utility topology and supply, stock reconciliation, waste and release coverage, upstream and treatment links and exclusions |

The mass expresses the quantity of service delivered. Report dimensional and visual acceptance against the actual drawing and inspection plan, including tolerances for gate vestige, flash or deformation where specified. The blanks document physical completion and customer custody. Retain the material movement in the job ledger without adding a second reference or co-product output for the same accepted mass.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Normalize to 1 kg net accepted blanks at handoff. Q is the sum of measured tared net kg of unique accepted lots at handoff in the matched cohort. Exclude packaging, runners, purges, test specimens that leave as waste, rejects and holds. |
| `quantity_reconciliation` | accepted_moulding_service | Mass | kg | Tare each handling container or weigh unpacked lots. Reconcile count by part revision and lot with the measured mass. An evidenced mean item mass from the same lot and configuration may corroborate the scale result. Shots, invoiced kg, gross shipped kg and unverified standard weights cannot replace tared acceptance mass. |
| `utility_basis` | grid_electricity, mains_water | Measured energy and volume | kWh and m³ | Use matched cumulative readings with timestamps and meter limits. Convert actual electrical energy with 1 kWh = 3.6 MJ where needed. Recirculating water throughput and extracted cooling heat are activity measurements. Calculate external water make-up and electrical consumption from their respective meter records. |
| `once_per_cohort` | all inventory rows | Exchange property on the reference basis | exchange unit per kg | Retain raw exchange totals and normalize once to positive Q for the same closed campaign cohort. With Q = 0 retain actual activity but produce no unit inventory. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual customer-owned unfilled PP pellets received and identified at the moulder’s site, with the qualified cold-runner tool available for the order |
| starting_condition_role | foreground_start |
| product_classification_scope | Fee-based cold-runner injection moulding of an end-use-indeterminate intermediate PP blank to third-party specifications |
| recursive_input_rule | Retain same-campaign runner and reject regrind inside the declared cell boundary and retain its material and processing ledger. For a subcontracted actual operation use an identified, scope-matched service input, with demonstrated coverage and a single record of its upstream resin and activities. |
| upstream_dataset_requirement | Link the actual resin grade and existing customer supply node, applicable incoming transport, consumed utilities, auxiliary materials and packaging. Link evidenced onward waste transport and treatment as distinct processes. Account for each provider activity once across customer and moulder. |
| disclosure | Declare the acceptance gate, job and material ownership, measured lot boundary, utility meters and shared loads, return and waste custody, direct emissions scope, embedded packaging, excluded capital and any gaps in provider or treatment coverage. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `gate_operations` | contract_moulding | Include site receipt and handling, tool fitting and set-up, actual feed handling and conditioning, barrel warm-up, trials, injection and hold, recirculating cooling, ejection, degating, inspection and handoff. Include attributable idle time, stoppages, restart, cleanup, eligible grinding and site waste custody through its first external transfer. Retain the energy and material from lot-specific rework and failed attempts. | ifc-plastics-2007; gao-pp-embodied-energy-2024; lucchetta-mould-cooling-2018 |
| `custody_and_providers` | pp_pellets, accepted_moulding_service | Reconcile actual customer material received, returned unused and processed by grade, lot and weight. Link the external consumed resin and its upstream footprint once at the customer-supply interface, documenting whether inbound transport is embedded. Use the accepted lot record once for service output and keep the customer's blank handoff in custody records. Customer payment does not measure service volume or resin burden. | unsd-cpc3-89200; ghgp-product-allocation |
| `closed_cohort` | contract_moulding | Follow complete qualifying work orders to handoff or recorded cancellation. Use compatible cohorts that include failed and aborted orders with their actual burdens, and keep independent configurations separate. Keep open orders and unassigned work-in-progress in their own ledgers until cohort closure. Attribute operator and meter time by order even across reporting periods. | ghgp-product-allocation; gao-pp-embodied-energy-2024 |
| `cooling_and_waste` | mains_water, cooling_drain, runner_waste, reject_waste, pp_purge_waste, pp_dust_waste | Include the on-site circulation, electric cooling and actual make-up, documented water losses and drains, and the sorting, storage and transfer of individual wastes. Distinguish captured particulate sent to treatment from releases to the environment. Link actual external transport, recycling or disposal on the evidenced route. | ifc-plastics-2007; lucchetta-mould-cooling-2018; mannheim-pp-loops-2020 |
| `releases_and_capital` | contract_moulding | Screen heat-up, moulding, purge and granulation for actual emissions and distinguish each substance and receiving compartment. Include installed cooling-system refrigerant only through evidenced attributable top-up or release, carried separately. Declare the operational exclusion of building, press, mould and chiller manufacture, and keep separately booked toolmaking, downstream finishing, outbound customer transport and subsequent use outside this converter foreground. | ifc-plastics-2007; nie-plastics-vocs-2025 |
| `other_actual_flows` | contract_moulding | Document any actual ancillary inputs and outputs beyond the illustrative cards. Represent each consumed lubricant, cleaner, packaging component or other refrigerant and each associated waste or environmental release in a separate identified exchange when it occurs. Record a scope decision for a change to the declared moulding route. | ifc-plastics-2007 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| contract_moulding | Contract PP blank moulding and handoff | required | Qualifying all-electric cold-runner order with customer acceptance and site custody evidence | foreground_production | per reference flow |

### Process: Contract PP blank moulding and handoff (`contract_moulding`)

#### Inputs

##### Product flows

###### Unfilled polypropylene injection-grade pellets (`pp_pellets`)

Pellets enter the converter's production boundary under customer ownership.

- Selected flow: Unfilled polypropylene injection-grade pellets
- Flow property / unit: Mass / kg
- Amount rule: Tare each customer-owned lot issued and uniquely reconcile unused returns and attributable opening and closing stock. Include same-grade PP used for start-up and purging. Use the actual resin grade and supplier coverage.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: gao-pp-embodied-energy-2024; mannheim-pp-loops-2020

###### Grid electricity (`grid_electricity`)

Disaggregate the press, cooling loop, granulator and auxiliary electricity by meter and scope.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Measure the actual grid-supplied component of electricity to the press, cooling and other supported loads. Combine disjoint submeter and allocated loads on the same supply basis. Identify any distinct other electric supply separately.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: gao-pp-embodied-energy-2024; lucchetta-mould-cooling-2018

###### Municipal tap water for cooling-loop make-up (`mains_water`)

Tap water crosses the site utility boundary only as a measured external addition to the loop.

- Selected flow: Municipal tap water for cooling-loop make-up
- Flow property / unit: Volume / m³
- Amount rule: Include only when this supply actually provides external make-up for the declared plant water circuit. Use metered campaign increments, including attributable fills and replenishment, reconciled to stock and losses.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: lucchetta-mould-cooling-2018; mannheim-pp-loops-2020

###### R-134a refrigerant for chiller replenishment (`r134a_makeup`)

Maintenance records document the identified refrigerant entering the equipment.

- Selected flow: R-134a refrigerant for chiller replenishment
- Flow property / unit: Mass / kg
- Amount rule: Use only if the on-site cooling equipment actually uses R-134a and the net weighed addition from maintenance records can be attributed to the cohort. Record recoveries, installed charge and externally purchased cooling separately if applicable.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: ifc-plastics-2007

###### Corrugated fibreboard carton for handoff (`corrugated_carton`)

This disposable article protects the blanks during site handoff.

- Selected flow: Corrugated fibreboard carton for handoff
- Flow property / unit: Mass / kg
- Amount rule: Weigh separately issued cartons actually used in on-site handoff or attributable rejects. Retain component-specific stock, returns and supply records. Keep their mass outside Q.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)

###### Low-density polyethylene handoff liner (`ldpe_liner`)

This separate packaging component lines the container used at handoff.

- Selected flow: Low-density polyethylene handoff liner
- Flow property / unit: Mass / kg
- Amount rule: Measure the net mass of separately supplied LDPE liners attributable to the campaign when the specification uses them. Trace actual consumption, returns and outgoing custody separately from cartons and PP.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)

#### Outputs

##### Product flows

###### Contract injection moulding service for accepted polypropylene intermediate blanks (`accepted_moulding_service`)

Physical blank handoff evidences customer receipt of the service.

- Selected flow: Contract injection moulding service for accepted polypropylene intermediate blanks
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: 1 kg
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: unsd-cpc3-89200

##### Waste flows

###### Discarded unfilled polypropylene cold-runner material (`runner_waste`)

Degating separates cold sprues and runners from the blank.

- Selected flow: Discarded unfilled polypropylene cold-runner material
- Flow property / unit: Mass / kg
- Amount rule: Record actual net runner waste dispatched or held for documented treatment. Runner material kept for verified same-campaign grinding and re-feed remains in internal stocks.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: gao-pp-embodied-energy-2024; mannheim-pp-loops-2020

###### Discarded unfilled polypropylene moulded blanks (`reject_waste`)

This flow carries irrecoverable rejected blanks out of the production cohort.

- Selected flow: Discarded unfilled polypropylene moulded blanks
- Flow property / unit: Mass / kg
- Amount rule: Weigh permanently rejected part blanks assigned to waste after final disposition. Keep company-internal reuse, purge lumps and destroyed quality samples in separate ledger items.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: ifc-plastics-2007

###### Discarded polypropylene barrel purge (`pp_purge_waste`)

Start-up and order-specific cleaning can generate a distinct PP residue.

- Selected flow: Discarded polypropylene barrel purge
- Flow property / unit: Mass / kg
- Amount rule: Weigh expelled purge from the barrel and nozzle, including applicable set-up and changeover, and record grade or contamination and documented destination. Identify any outside-job contaminant separately in the material ledger.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: ifc-plastics-2007; gao-pp-embodied-energy-2024

###### Discarded polypropylene quality-test specimens (`pp_test_waste`)

Destructive quality tests generate sample material that leaves the covered stock.

- Selected flow: Discarded polypropylene quality-test specimens
- Flow property / unit: Mass / kg
- Amount rule: Weigh destructively tested samples leaving the covered stock as waste. Exclude this mass from both Q and the separate rejected-blank row.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)

###### Captured unfilled polypropylene granulator fines (`pp_dust_waste`)

The granulator's local control equipment can capture PP fines for separate waste handling.

- Selected flow: Captured unfilled polypropylene granulator fines
- Flow property / unit: Mass / kg
- Amount rule: Record weighed PP fines captured during eligible granulation and consigned to waste. Keep the captured mass out of the air-release amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: ifc-plastics-2007

###### Spent mould-cooling circuit water sent to treatment (`cooling_drain`)

Actual circuit drains sent for treatment are a distinct managed liquid output.

- Selected flow: Spent mould-cooling circuit water sent to treatment
- Flow property / unit: Volume / m³
- Amount rule: Record actual circuit water drained to a treatment system by measured volume, actual composition and evidenced receiving point. A separately documented direct discharge needs appropriate elementary flow characterization.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: ifc-plastics-2007; mannheim-pp-loops-2020

###### Discarded corrugated fibreboard handoff carton (`carton_waste`)

Discarded damaged cartons enter the converter's own waste custody.

- Selected flow: Discarded corrugated fibreboard handoff carton
- Flow property / unit: Mass / kg
- Amount rule: Record net on-site waste from damaged or unusable handoff cartons. Track intact cartons shipped with the accepted blanks in the packaging custody ledger.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)

###### Discarded low-density polyethylene handoff liner (`ldpe_liner_waste`)

Discarded liners are a separate packaging waste of a different material from PP.

- Selected flow: Discarded low-density polyethylene handoff liner
- Flow property / unit: Mass / kg
- Amount rule: Record the net weighed on-site discarded LDPE liner mass and its receiver, separately from in-use liners transferred with the accepted blanks.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)

##### Elementary flows

###### Acrolein released to outdoor air (`acrolein_air`)

Screen for this specific species in thermal-processing air monitoring.

- Selected flow: Acrolein released to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Include only an evidenced acrolein release from the covered route to outdoor air. Match speciation, measured conditions, emission duration and discharge point. Separate stack and fugitive evidence before aggregation.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: ifc-plastics-2007; nie-plastics-vocs-2025

###### Polypropylene granulator particulate released to outdoor air (`pp_fines_air`)

The row covers only airborne particles characterized as PP from the covered grinding operation.

- Selected flow: Polypropylene granulator particulate released to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Report only measured or validated PP particulate that actually reaches outdoor air after any control. Document particle-size fraction and any unmeasured release. Avoid aggregating with already counted captured fines.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: ifc-plastics-2007

###### R-134a refrigerant released to outdoor air (`r134a_air`)

Use the released species associated with the installed cooling circuit.

- Selected flow: R-134a refrigerant released to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Include only a supported leak of this specific refrigerant attributable to the covered cooling equipment and campaign. Separate recovery and retained charge to avoid treating gross top-up or a full installed charge as released.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: ifc-plastics-2007

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `assign_jobs` | contract_moulding | Subdivide by work-order and equipment records first. Assign set-up, warm-up, first trials, material purge and start-up rejects to the job that needs them. Assign job-required cleanup or shutdown to the job that caused it. Include necessary rework or repeated trials in that cohort and count each accepted lot once. For jointly caused changeovers record the causal allocation and allocate the shared amount once. | ghgp-product-allocation; gao-pp-embodied-energy-2024 |
| `shared_utility` | grid_electricity | Use direct meter increments first. Allocate each remaining shared electric component over its own time window and actual users. For a common chiller use measured extracted heat by branch in comparable operating intervals when justified, accounting separately for attributable stand-by or auxiliary loads using measured duty. Document all user shares and closure to the source meter. Keep an evidenced gap if no causal driver covers a remaining load. | lucchetta-mould-cooling-2018; ghgp-product-allocation |
| `loop_and_waste` | pp_pellets, runner_waste, reject_waste, pp_purge_waste, pp_dust_waste | Track clean runners and eligible rejects separately as internally generated, ground and re-fed. Retain mass, provenance and actual grinding energy. Apply the customer’s approved grade, fraction and inspection rules. Segregate purge and contaminated scrap from internal feed under this route. Assign burden to the covered service and document each external waste endpoint. Internal regrind, customer returns and a payment from a scrap collector convey no separate co-product or displacement credit. Treat a contracted sale of a specified secondary product as a different modelling case requiring review. | ifc-plastics-2007; mannheim-pp-loops-2020; ghgp-product-allocation |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Keep raw site evidence at work-order and batch resolution. These ledgers specify what to collect while exact Tiangong identities remain unresolved. An exchange-level collection protocol can be linked only after confirming the applicable identity.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| sr_orders | contract_moulding | acceptance and scope | customer work order and quality log | anonymized customer and contract, grade and scope, drawing revision, acceptance plan, lot and cavity, date, count, gross and tare weights, quality result, rework or rejection, acceptance and handoff identifiers | Match scale readings and test records with the final disposition and delivery record. Treat reshipment, duplicate ticket and reversal under the original lot history. | kg, count | every lot and event | complete qualifying work-order cohort | plant receiving and dispatch plus documented customer acceptance | per reference flow | calibrated scales, drawing sign-off and matching signed or digital acceptance and handoff |
| sr_press | contract_moulding | documented process configuration and production stages | machine and operator log | press model, actuation and rated clamp capacity, mould identifier and active cavities, runner and shot weight, barrel and mould operating temperatures, cooling and total cycle times, stoppages and reasons, job start-up and changeover intervals | Retain timestamped controller data or observed settings and operating states with time and job identifiers. Inspect deviations and link rejected parts to the actual conditions. | kg, kN, °C, s and h | per setup, production shift and change | across the same work orders as sr_orders | covered press, mould and ancillary equipment | per reference flow | machine log calibration where relevant, consistent timestamps, lot and measurement traceability |
| sr_polymer | contract_moulding | feed, stocks and resin dispositions | weigh and custody ledger | grade and batch, received or transferred stock, issue and return, opening and closing states, accepted blank mass, runners, rejects, samples, purge, spills and dust, regrind generation and re-feed, witnessed route | Use tared weights and verified stock snapshots. Separate never-issued resin, job stock, clean regrind, purge and each distinct discard. Reconcile the same job's recorded transfers and re-feed. | kg by physical stream | each transfer and at cohort boundaries | same completed or cancelled campaigns as sr_orders | receiving, hoppers, regrind and on-site waste stores | per reference flow | resin label and customer approval, scale records, reconciled send and return records, other material attribution when applicable |
| sr_power | contract_moulding | electricity used by plant equipment | electricity and load ledger | meter ID and scope, supplier and voltage, time, cumulative kWh, machine state, main and submeters, stop and standby, auxiliary branch, all shared users and matched driver | Take meter increments over matched intervals for direct and shared plant loads and align to job stages. Cross-check plant totals and meter overlap, and keep actual source mix. | kWh, h by operation | interval readings and state changes | same jobs and all matched shared periods | press, chiller, pumps, feeder, granulator, and attributable support | per reference flow | calibration, electrical scope diagram, account of every attributed and residual electrical increment |
| sr_cooling | contract_moulding | mould cooling and water balance | water and thermal meter ledger | loop ID, source, make-up volume, opening and closing loop volume, isolated drains and losses, branch flow and supply/return temperatures, time and serviced loads, refrigerant type, charge, recovery, top-up and loss records | Read boundary water meter and branch heat meter or calculate actual heat removed from synchronous measurements. Keep recirculating flow, physical water losses and electricity separate. | m³ water, kWh thermal, kg refrigerant | by job interval, service and drain event | matched utility window and job cohort | documented site cooling loop and chiller service | per reference flow | water meter, heat meter or temperature and flow calibration, maintenance cylinder weights and source records |
| sr_custody | contract_moulding | packaging, managed wastes and downstream links | transfer and receiver ledger | exact stream, mass and tare, attached packaging, issuing party, recipient, opening and closing custody stocks, collection dates, contamination and agreed or confirmed treatment | Trace each stream to the first receiving party using net generation and stock reconciliation, meter or weighed transfer. Check downstream receiving records for claimed treatment and exclude duplicate upstream packaging supply. | kg or measured m³ by stream | each receipt, issue and transfer | cohort-linked stock and subsequent documented transfers | converter stores and external receiving interface | per reference flow | weighing and stock records, packaging supply scope, transfer receipts and evidence of destination |
| sr_air | contract_moulding | characterized external emissions | stack and fugitive monitoring records | species and compartment, mode, elapsed duration, sample location, dry or wet gas and reference conditions, concentration, flow, control efficiency and coverage, detection limit and uncertainty | Match species, equipment, grade and operating condition to the actual release. Apply coincident concentration and flow at the emission point, with appropriate reference conditions. Quantify fugitive releases with an applicable measured method and distinguish them from captured waste. | concentration, m³/h, h and kg by species | representative modes and unusual release events | jobs and monitored start-up, purge, running and grinding conditions | actual equipment, ducts and receiving compartment | per reference flow | sample calibration, blank and limits, release coverage and metadata matching |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_cohort` | all inventory rows | Q = sum of tared kg of uniquely accepted blanks handed off from the matched closed cohort. Divide each raw exchange total after reconciliation and attribution by positive Q. Calculate pooled comparable jobs from summed numerators and Q, not a mean of individual rates. Record magnitude and cause of failures in the same eligible campaign cohort and report Q = 0 separately. | sr_orders and each matched exchange ledger | amount per reference flow | ghgp-product-allocation |
| `net_polymer` | pp_pellets, accepted_moulding_service, runner_waste, reject_waste, pp_purge_waste, pp_dust_waste | Net external feed M = fresh PP issued plus opening attributable PP stock less closing attributable PP stock and unused PP returned to external or unassigned stock. Use nonoverlapping stocks for fresh pellets, in-process polymer and retained regrind. Compare M to Q plus other evidenced exits, including segregated waste generation reconciled to custody stocks and identified process losses. Show unused returns excluded from M separately and exclude them from the compared exits. Internal runner grinding and re-feed cancel in the total but remain separately observable. A residual outside an uncertainty-based tolerance requires investigation, with no forced assignment to an unknown stream. | sr_polymer; sr_orders; sr_custody; sr_air | net external PP consumption and accounted losses in kg before normalization | mannheim-pp-loops-2020; ifc-plastics-2007 |
| `shared_power` | grid_electricity | Electricity for the campaign = direct kWh plus, for each disjoint shared meter and interval, unassigned shared kWh times the campaign’s measured driver share of all served users. For applicable measured thermal attribution, compute extracted heat from the time integral of mass flow times water heat capacity times return minus supply temperature. Check branch and interval comparability and keep the heat result as a driver only. Use measured duty for attributable idle baseload where justified, and close assigned plus residual shares to the meter. | sr_power; sr_cooling; sr_press | reconciled kWh assigned to campaign before normalization | lucchetta-mould-cooling-2018; ghgp-product-allocation |
| `water_and_waste` | mains_water, cooling_drain and managed wastes | Check make-up plus opening loop water inventory against closing loop water, drain, evidenced evaporation or leaks and other measured net losses. Count external water once and omit internal recirculation from exchange totals. Reconcile waste generated as custody transfers out plus closing stock less opening stock and documented additions from other jobs, showing separately any on-site loss, internal reuse or stream transfer before treatment. | sr_cooling; sr_custody; sr_polymer | external m³ and individual managed waste quantities | ifc-plastics-2007; mannheim-pp-loops-2020 |
| `release_mass` | acrolein_air, pp_fines_air, r134a_air | For monitored vents, integrate each release-point concentration times the matched actual volumetric flow over the represented duration using compatible reference conditions and convert the result to kg. Add only independently supported, disjoint fugitive quantities. For refrigerant use verified discharge data or reconcile opening charge plus additions against closing charge and recovered mass, with service data and uncertainty supporting any inferred release. A general concentration or a reported detection limit is not a site inventory value. | sr_air; sr_cooling; sr_press | separate release mass before normalization, or a declared coverage gap | ifc-plastics-2007; nie-plastics-vocs-2025 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_acceptance | accepted_moulding_service | Tie the quality result, unique tared net mass and handoff to the same eligible blank and work-order campaign. A disputed or held lot remains open. Reject use of invoice amounts, shot mass, nominal yield and unverified item weights as the denominator. | sr_orders; sr_press |
| dq_balance | pp_pellets and PP outputs | Verify lot purity and separate stock custody, material yield, regrind provenance and sampling, net waste generation and emission assessment. Record residual and uncertainty and identify unmeasured items separately. | sr_polymer; sr_custody; sr_air |
| dq_utilities | grid_electricity, mains_water, cooling_drain | Verify metering hierarchy and overlapping branches, all users and matched dates, actual load conditions, cooling water stocks and documented drain conditions. Retain sums, missing shares and uncertainties alongside any normalized amounts. | sr_power; sr_cooling |
| dq_coverage | all exchanges | The cited studies support process distinctions and collection choices. Site-specific factors, quality limits, operating settings, consumption and waste ranges remain unestablished. Record evidenced non-occurrence, below-detection results and unknowns distinctly. Provide study-specific acceptance, provider, treatment and measurement evidence for each claim. | sr_orders; sr_press; sr_polymer; sr_power; sr_cooling; sr_custody; sr_air |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | accepted_moulding_service | Verify customer ownership, purchase of moulding service, part-boundary evidence, qualifying PP, press and runner set-up, customer drawing and quality evidence at the declared gate. Check outsourced manufacture of identifiable plastic products and sales of own-account goods against their applicable classifications. | unsd-cpc3-89200; krantz-cold-runner-2025 |
| `validate_q` | all inventory rows | Require one reference output with 1 kg of service for customer-accepted blank mass and a positive Q backed by handoff and tared scale evidence. Check once-only acceptance and normalization, entire campaign inclusion, boundary stock, rework and failed-job matching. A record with no accepted output has no normalized result. | ghgp-product-allocation; gao-pp-embodied-energy-2024 |
| `validate_stock` | pp_pellets and PP outputs | Reconcile fresh issue, unused returns, disjoint opening and closing stock, accepted output, clear runner and reject fates, purge, dust and applicable losses. Check regrind as an internal transfer without external supply or credit, and capture and direct releases as disjoint. Investigate unexplained mass or misaligned cohort before using the inventory. | ifc-plastics-2007; mannheim-pp-loops-2020 |
| `validate_utility` | grid_electricity, mains_water, cooling_drain | Reconcile direct and shared electricity, branch heat drivers and associated meters to one consistent period. Check inlet water, circuit stock and discharge without classifying internal circulation as consumption. Check attributable refrigerant loss and the treatment or discharge link where applicable. | lucchetta-mould-cooling-2018; ifc-plastics-2007 |
| `validate_links` | all inventory rows | Require actual atomic flow and provider verification before claiming linked data coverage. Check a single upstream resin supply interface, distinct waste categories and verified receiver, pollutant form and compartment, and disclosed capital and transport boundary. List unknown identity, data gap or unverified treatment distinctly from evidenced non-occurrence. | unsd-cpc3-89200; ifc-plastics-2007; nie-plastics-vocs-2025 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Gate-to-gate conversion service component in a customer's PP intermediate or finished-product model, with explicit links to their single feed provider and actual waste treatment |
| allowed_use | Same service contract and moulding route with comparable press, tool, material, quality gate, workload and utility conditions |
| excluded_use | Full CPC 89200 coverage, commodity resin or plastic product supply, full product life cycle, stand-alone recovery service, generic PP conversion factors or energy comparison without route and quality equivalence |
| required_metadata | All reference qualifiers, scope and acceptance documentation, positive Q and matching raw ledgers, linked or unlinked providers, allocations, unit conversions, water balance and actual residual destinations |
| required_quality_disclosure | Measurement uncertainty, stock and meter closure, comparative limitations, conditional flows, detection limits, unverified identities, missing data and excluded capital or transport |
| update_trigger | Change in resin grade or authorized regrind, mould or active cavities, route or press, inspection criteria, upstream provider, utilities, emission controls or waste receiver |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-89200 | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, 89200 p. 487, 88520 p. 479 and division 88 p. 473. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Classification boundary and independent comparison, third-party forming of end-use-indeterminate intermediates and division 88 outsourced production |
| krantz-cold-runner-2025 | literature | Krantz et al. (2025), Machine Learning-Based Process Control for Injection Molding of Recycled Polypropylene, Methods §2.3. https://doi.org/10.3390/polym17070940 | Experimental fully electric PP press and cold-runner mould. Evidence of configuration, not a site operating recipe or acceptance specification |
| gao-pp-embodied-energy-2024 | literature | Gao et al. (2024), Analysis of the Embodied Energy of Different Grades of Injection-Molded Polypropylene, §§2–3. https://doi.org/10.3390/jmmp8040182 | Measured PP mould and grade differences, cold-runner mass loss, cycle and heater energy accounting |
| lucchetta-mould-cooling-2018 | literature | Lucchetta, Masato and Sorgato (2018), Optimization of mold thermal control for minimum energy consumption in injection molding of polypropylene parts, §§2–4. https://doi.org/10.1016/j.jclepro.2018.01.258 | Industrial observations separating press electricity, cooling load, chiller and pumping for PP injection moulding, subject to actual cooling arrangement |
| mannheim-pp-loops-2020 | literature | Mannheim and Simenfalvi (2020), Total Life Cycle of Polypropylene Products: Reducing Environmental Impacts in the Manufacturing Phase, §§2.3–2.5. https://doi.org/10.3390/polym12091901 | Inventory distinctions between PP scrap recirculation, cooling water loop and outward waste for a specific PP case |
| ifc-plastics-2007 | official_guidance | IFC/World Bank Group (2007), Environmental, Health, and Safety Guidelines for Metal, Plastic, and Rubber Products Manufacturing, pp. 9–11 and 22–23. https://www.ifc.org/content/dam/ifc/doc/2000/2007-metal-plastic-rubber-products-ehs-guidelines-en.pdf | Thermoplastic forming and granulation, separate waste and wastewater, and potential air-release screening |
| nie-plastics-vocs-2025 | literature | Nie et al. (2025), Emission characteristics and environmental health risk assessment of VOCs from the typical plastic products industry. https://doi.org/10.12153/j.issn.1674-991X.20240841 | Industrial injection moulding and extrusion monitoring for ABS/PP, supports differentiating point and fugitive releases and screening acrolein, with no single PP site value inferred |
| ghgp-product-allocation | standard | WRI and WBCSD, GHG Protocol Product Life Cycle Accounting and Reporting Standard, chapter 9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Subdivision and physical allocation, transparent shared methods and separate recycling decisions |
