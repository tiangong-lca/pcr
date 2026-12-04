---
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.support-services-to-forestry-and-logging
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract fixed-area field inventory of forest stands

## 1. Scope and Applicability

Use this PCR for a contracted, in-person, non-destructive field inventory of standing trees within identified forest stands, using a declared fixed-area plot or plot-cluster design. The provider prepares the job and layout, mobilizes, identifies or locates the plots, records the contracted observations, checks and processes field data, and delivers the accepted plot records together with completeness and quality evidence. The client retains title to the land and standing trees. Read the contract for rights, access and custody of the data. The modeled output is the inventory service. Neither standing trees nor a transfer of forest land belongs in its exchange inventory.

The UNSD explanatory notes expressly include forestry inventories among forestry production support and place landscaping work outside the subclass. The route is narrower than the subclass. Whole-unit operation on a fee or contract basis is a separate service; forestry nurseries, planting, thinning, felling, logging and extraction, standalone timber valuation and fire protection are outside this method. Keep remote sensing-only products, destructive biomass sampling, forest management plans, and carbon validation, verification or credit issuance outside the foreground. Include maps or imagery only to the extent that their attributable use supports the specified field design, access or data checks. Separate bundled work before applying this method.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.support-services-to-forestry-and-logging |
| classification_refs | See the manifest and canonical classification mapping. |
| covered_products | Contracted non-destructive fixed-area plot inventory of an identified forest stand with accepted field data and quality evidence |
| excluded_products | Forestry-unit operation, landscaping, forestry nurseries, planting, thinning, harvest and extraction, standalone timber valuation, fire protection, remote sensing-only surveys, destructive sampling, management plans and carbon credit services |
| representative_product | One accepted set of field observations and quality records for one declared fixed-area plot or plot cluster |
| production_route | Authorize and design the survey, mobilize, locate and observe plots, validate and reconcile records, deliver the accepted data and close out the job |
| market_state | Plot inventory accepted by the named client or delegate at the documented digital data handoff |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Contracted non-destructive, fixed-area field inventory service for one plot or cluster in a declared forest stand |
| How much | One accepted inventory deliverable for one unique design unit in one contract survey cycle |
| How well | Identified location and footprint, contract-required observations such as tree identity and diameter, documented checks against the versioned protocol, any permitted deviations and signed or logged acceptance |
| How long or cycle | One defined survey cycle including mobilization, essential repeat visits, processing and service closeout |
| reference_flow_link | `accepted_plot_inventory` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted fixed-area forest plot inventory service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | contract and service cycle; stand and site and survey stratum; sampling frame and protocol version; single-plot or cluster design with subplot layout and size; nominal and actually observed horizontal footprint by variable group; represented stand area and coverage; specifications and exception policy and actual acceptance record; on-site access and geography; resource attribution and provider and receiver boundaries |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_plot_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one accepted case per contract, cycle and unique design plot or cluster ID. Combine its subplots and all check or correction visits within that case. Count a new campaign separately only when new contracted observations and acceptance are evidenced. |
| horizontal_plot_footprint | nominal and observed footprints by variable group | Area | m2 | State the designed horizontal geometry and calculate the nominal footprint by variable group. Record observed horizontal area from mapped or otherwise documented sampled portions. Declare units, method, omissions and their cause. Keep nested observation domains separate and avoid duplicated area within each group. |
| represented_stand_area | target or represented forest area | Area | ha | Record the eligible stand or stratum area and the design or estimator that relates sampled plots to it. An area expansion factor can describe the forest estimate. The LCI reference count stays tied to the accepted case ledger. |
| logged_field_travel | vehicle distance and purchased transport service | Length | km | Record matched route-leg distance in vehicle-km, including relevant return legs and empty travel. Fuel uses separately reconciled L quantities. Preserve the native property of the actual purchased transport dataset and document any measured conversion before linking it. |
| electrical_energy | charging and office loads | Energy | kWh | Use traceable metered or validated interval energy. Rating and elapsed time alone do not establish measured consumption. If converting for a compatible dataset, 1 kWh = 3.6 MJ. |

Declare the strata, selection and substitution rules, geometry, tree inclusion rule, required variables and acceptance tolerances before fieldwork. For example, the USDA Forest Service core FIA design treats four fixed 24.0 ft-radius subplots as one plot, with satellite centers 120 ft from the central subplot at the specified bearings (National Core Field Guide v9.5, § 0.0 and fig. 0-1). The nominal core tree-subplot footprint for that arrangement is four times the area of one horizontal circle. Its separately defined microplot and optional macroplot footprints apply to their own populations. State the applicable observation domain and compute its actual area from what was sampled. The FIA layout illustrates a design and uses its own protocols. This PCR also accommodates other documented fixed-area designs and sets no common minimum area, sample intensity or quality tolerance.

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified standing forest and a survey instruction authorizing an in-person fixed-area job, before project-specific planning and mobilization |
| starting_condition_role | Existing land and trees provide the site and observations and stay in the client's ownership. Keep them in the scope and observations ledger without including forest growth, land occupation by the forest or biological stocks as service input exchanges. |
| product_classification_scope | Non-destructive fixed-area field inventory through client acceptance, within forestry and logging support services |
| recursive_input_rule | Prefer matching, verified subcontracted travel or survey/processing datasets where acquired. Check their gates, resource coverage and actual service supplied, and substitute their covered scope once. |
| upstream_dataset_requirement | Match fuels, transport, electricity geography and voltage, devices and materials to actual provision. Match waste treatment to documented receiver and state. Declare overlap with vehicle use, energy supply, equipment manufacture and retirement as applicable. |
| disclosure | Record locations, field and office providers, data handoff, included mobilization and return, durable equipment and indirect service coverage, cutoffs, incomplete observations, unallocated loads and material residual or emission gaps. |

### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| define_inventory_scope | `field_inventory` | Require the authorized contract, identified stand and fixed-area design before assigning the activity to this profile. Separate forestry-unit operation and other support routes from the inventory service. | `unsd-cpc-3-0-explanatory-notes-2025`; `usfs-fia-national-field-guide-2025` |
| match_start_and_handoff | `field_inventory` | Include project preparation, field travel from dispatch through return, plot location and non-destructive measurements, checks and required retries, digital delivery and closeout linked to the accepted job. End the service output gate at documented acceptance. Any subsequent interpretation or management prescription is outside this process. | `usfs-fia-national-field-guide-2025`; `fao-forest-inventory-qa-qc` |
| record_actual_fates | `field_inventory` | Record recovered and unused kit, documented in-place retained survey markers, actual discarded items and measured or defensibly estimated direct releases. Distinguish intentional marker retention from waste transfer. Record any observed material site disturbance and investigate separately before claiming a complete inventory. | `usfs-fia-national-field-guide-2025` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| field_inventory | Fixed-area field survey, digital checking and delivery | required | Identified stand, declared design and matched cohort of accepted plot records for a contracted field inventory | One foreground service process with separately traced preparation and travel, field measurement, digital processing and closeout stages | `accepted_plot_inventory` |

Inventory exchanges below are a starting set of distinct flows for this route. Prefer metered values and matching supplier evidence. For additional material flows, record each actual carrier, equipment or consumable, segregated waste and characterized emission as a distinct exchange. Preserve source, coverage and identity gaps. No resource quantity or per-plot range is transferable from the field guides.

### Process: Fixed-area field survey, digital checking and delivery (`field_inventory`)

#### Inputs

##### Product flows

###### Diesel for survey vehicles (`field_diesel`)

This row covers fuel for dedicated or causally attributed diesel vehicle operation.

- Selected flow: Diesel fuel
- Flow property / unit: Volume / L
- Amount rule: Attributed diesel actually burned plus independently evidenced attributable unburned losses in L, divided by N
- Value mode: Calculated (`calculated_value`)
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_field_travel`
- Sources: `epa-field-mobile-ghg`; `ipcc-field-mobile-combustion`

###### Motor gasoline for survey vehicles (`field_motor_gasoline`)

Use this row only on applicable journeys controlled by the survey provider.

- Selected flow: Motor gasoline
- Flow property / unit: Volume / L
- Amount rule: Attributed motor gasoline actually burned plus independently evidenced attributable unburned losses in L, divided by N
- Value mode: Calculated (`calculated_value`)
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_field_travel`
- Sources: `epa-field-mobile-ghg`; `ipcc-field-mobile-combustion`

###### Purchased light-vehicle travel (`purchased_field_road_transport`)

Include the actual vehicle service supplied by a separate carrier.

- Selected flow: Light-duty road vehicle transport service
- Flow property / unit: Length / km
- Amount rule: Use invoiced vehicle-km with vehicle, leg and occupancy evidence. Confirm native basis and include covered fuel and use only through the purchased transport inventory.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`

###### Grid electricity for field-device charging (`field_charging_electricity`)

Match charging to field equipment and the actual electricity supply.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Use metered plug-load kWh or an evidenced share of a charging circuit. Separate this share from office processing even if charged at the office.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`

###### Grid electricity for data processing (`office_grid_electricity`)

Track power for digital preparation, checking and delivery.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Use attributable kWh for project data preparation, checking, reprocessing and handoff. Separate non-project loads and field-device charging.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`

###### Durable GNSS receiver provision (`field_gnss_receiver`)

Distinguish a separate receiver from a device with integrated positioning.

- Selected flow: GNSS receiver
- Flow property / unit: Number of items / Item(s)
- Amount rule: Where used, assign a documented fraction of each actual durable receiver using its evidenced lifetime and job use on the same time basis.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`

###### Durable field tablet provision (`field_tablet`)

Include the tablet actually used for non-destructive observations.

- Selected flow: Field data-collection tablet
- Flow property / unit: Number of items / Item(s)
- Amount rule: Where used, charge the evidenced job share of actual tablet provision. If the tablet is the positioning device, account for that same asset once.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`

###### Durable workstation provision (`office_workstation`)

Use the asset and run ledgers for the office processing device.

- Selected flow: Computer workstation
- Flow property / unit: Number of items / Item(s)
- Amount rule: Where used, assign only the evidenced lifetime share for preparation, validation and release for this job.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`

###### Single-use alkaline AA cell (`alkaline_aa_cell`)

Apply this card only to observed provision of this disposable cell chemistry.

- Selected flow: Primary alkaline AA battery cell
- Flow property / unit: Number of items / Item(s)
- Amount rule: Use issues less verified unused returns and closing stock on the same basis. Apply only to the actual chemistry. Track cells still in service for later disposition.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`

###### Aluminum plot identification tag (`aluminum_plot_tag`)

Installation follows the authorized site design and access conditions.

- Selected flow: Aluminum plot identification tag
- Flow property / unit: Number of items / Item(s)
- Amount rule: Count newly issued tags retained in place or consumed by this job, distinguishing unused returns and recovered reusable tags.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`

#### Outputs

##### Product flows

###### Accepted plot inventory deliverable (`accepted_plot_inventory`)

The exchange occurs when the named client or delegate accepts the data and quality records. Count one unique accepted plot or cluster per survey cycle. Quality-check files and revisions support the same deliverable.

- Selected flow: Accepted fixed-area forest plot inventory service
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`

##### Waste flows

###### Discarded alkaline AA cell (`spent_alkaline_aa_cell`)

Use the actual segregated waste route for this spent battery chemistry.

- Selected flow: Spent alkaline AA battery cell
- Flow property / unit: Number of items / Item(s)
- Amount rule: Count actual cells assigned to this survey that reach the segregated waste stream. Match the receiver record and use verified net mass if its dataset requires it.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`

###### Discarded aluminum plot marker (`discarded_aluminum_plot_tag`)

A discarded tag is distinct from authorized retention and later reuse.

- Selected flow: Discarded aluminum plot identification tag
- Flow property / unit: Number of items / Item(s)
- Amount rule: Record the discarded count and receiving route. Retained or reusable markers stay in their own ledger status. Verify net mass if the treatment dataset requires it.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`

##### Elementary flows

###### Fossil carbon dioxide to air from vehicle use (`field_fossil_co2_air`)

This row accounts for a direct combustion emission from actual field travel.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct fossil fuel CO2 kg divided by N
- Value mode: Calculated (`calculated_value`)
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_field_travel`
- Sources: `epa-field-mobile-ghg`; `ipcc-field-mobile-combustion`

###### Biogenic carbon dioxide from survey vehicle combustion (`field_biogenic_co2_air`)

Use origin-resolved measurements or the verified biogenic component of the blend actually burned with matching CO2 factors. Keep fossil fuel CO2 separate, and use disjoint component masses or a combined total for the common coverage. Leave unverified origin unresolved.

- Selected flow: Biogenic carbon dioxide from survey vehicle combustion
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct biogenic fuel CO2 kg divided by N
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_field_travel`
- Sources: `epa-field-mobile-ghg`; `ipcc-field-mobile-combustion`

###### Methane from survey vehicle combustion (`field_ch4_air`)

Use a result matched to the actual vehicle or engine, temperature, fuel, controls and duty. Preserve measured or factor carbon-origin coverage and bind a native fossil or biogenic flow only with appropriate evidence. Do not apportion CH4 based on blend volume alone.

- Selected flow: Methane from survey vehicle combustion
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct combustion CH4 kg divided by N
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_field_travel`
- Sources: `epa-field-mobile-ghg`; `ipcc-field-mobile-combustion`

###### Nitrous oxide from survey vehicle combustion (`field_n2o_air`)

Use compatible measured emission or a vehicle or engine, fuel, controls and duty-matched N2O factor. Account for applicable starts and other operational effects without overlapping a cycle that already covers them.

- Selected flow: Nitrous oxide from survey vehicle combustion
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct combustion N2O kg divided by N
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_field_travel`
- Sources: `epa-field-mobile-ghg`; `ipcc-field-mobile-combustion`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| assign_before_allocating | `field_inventory` | Assign directly measured resources to the actual job, including its rejected, aborted and repeated work. Subdivide mixed jobs and trips by observed task and leg before apportioning genuinely common burdens. Use logged distance for comparable shared motoring legs where direct fuel is unavailable. For shared kit and computer or circuit loads use compatible attributable duty or metered load. Record driver, totals and remaining unresolved share. |  |
| share_durable_provision | durable equipment provision | For each actual durable asset, apply a fraction equal to the job's attributable device-use time divided by evidence-backed lifetime usable time on the same basis. Keep procurement and service use distinct. Check whether linked equipment inventories already include maintenance or end of life. Publish any material provision gap separately. |  |
| one_service_no_credit | `accepted_plot_inventory` | Stand data, quality files and contractual handoff together form a single service. Retained trees, estimated biomass and any derived stocks or credits are outside the service exchange inventory. Separate optional services and independently traded outputs by physical subdivision or causal attribution first. Report incomplete coverage where their material shared burdens cannot be separated. | `unsd-cpc-3-0-explanatory-notes-2025`; `usfs-fia-national-field-guide-2025` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_plot_delivery | field_inventory | Survey design footprint, acceptance and exception evidence | Design register, field cases and digital delivery log | contract ID; cycle; site; stratum; design-unit and subplot IDs; design version; visit and parent IDs; nominal and measured area by variable group; accepted file version; disposition; approver and time | Freeze the design frame and retain its amendments. Link field forms, spatial records, failed attempts, repeat visits, corrections and accepted files to the unique case. Validate sampling and acceptance independently of billing. | Item(s); m2; ha | Each scheduled unit, visit, disposition and release | Design authorization through cohort acceptance and closeout | Stand, strata and named receiving party | One accepted count per unique contract-cycle-design unit. Measure horizontal footprint by group and retain represented stand area separately. | Contract, versioned design, spatial records, field forms, exception ledger, QA check results and authorized receipt |
| cp_field_travel | field_inventory | Attributable survey travel and direct combustion | Dispatch, vehicle, fuel, factor and provider records | Job, case and leg, vehicle or engine ID and verified road class, model year, local fuel grade or blend and carbon origin, controls, distance, starts, time and load, stocks, receipts, actual burn, unused losses and covered provider legs and exchanges | Link travel records and meters, direct measurement or match documented factor source, version, unit and covered duty, and verify provider coverage by leg. Record actual fuel transactions and vehicle return legs for the matched survey. | km, time, starts, L and kg by species | By leg, engine interval and fuel event | Preparation through last attributable return | Dispatch base, authorized access and survey travel | per reference flow | Confirm coverage of closed failed and repeat visits, shared resources and separate provider duties. Keep unresolved measurements and activity explicit. |
| cp_devices_and_data | field_inventory | Field equipment, charging and processing loads | Asset, meter and run log | device and circuit IDs; meter dates and kWh; meter multiplier; dispatch and return; workflow revision; equipment time and lifetime basis; allocation driver; excluded load; supplier | Read meters or traceable monitored loads by interval and match them to charging and data-processing tasks. Reconcile shared circuit and equipment time. | kWh; h; Item(s) | Each meter interval, device issue and processing run | Preparation through rechecks, handoff and closeout | Field charging points and actual data-processing locations or suppliers | Reconcile dedicated and allocated quantities with overlapping intervals removed. Use independently evidenced device life for provisioning fractions. | Meter verification, raw task logs, processing history, asset inventory and service records |
| cp_material_fates | field_inventory | Consumable and residual closure | Issue, recovery, stock and destination ledger | item, material and job ID; opening balance; receipts; issues; unused returns; reused or retained items; measured net quantity; closing stock; documented receiver; emission substance, compartment and factor basis if used | Inventory field use and recovered items by material. Reconcile retained markers with the authorized design and match outgoing waste to recipient records. Verify direct release measurements or compatible factors when used. | Item(s); kg where measured | Each issue, return, retention, waste transfer or recorded release | Setup through closeout with a traceable stock bridge to later transfer | Actual job, staging point and first receiver | Keep each material and its fate on a consistent unit basis and track observed loss separately from unresolved discrepancy. | Issue log, survey marker record, count or scale records, treatment receipt and release evidence |


### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| close_plot_cohort | accepted inventory service | U = N + R + I + W + P. U is the unique roster, including authorized replacement IDs. N is accepted; R is closed as rejected or failed for a reason other than access; I is closed inaccessible; W is withdrawn before field attempt; P is pending. Each ID has one disposition. Retries amend the same case. Link an authorized replacement to its original case and prevent counting both for one design slot. Use a closed cohort with P = 0 and N greater than zero for a final normalized dataset. | cp_plot_delivery | Accepted count N and reconciled cohort outcomes | `usfs-fia-national-field-guide-2025`; `fao-forest-inventory-qa-qc` |
| determine_observed_area | horizontal sampling footprint | For each case and variable group, derive nominal horizontal area from the union of designed sampling geometry and actual horizontal area from the union of protocol-qualified observed portions. Check actual area against nominal coverage for that design. Exclude inaccessible portions from actual area and never add nested domains across variable groups. | cp_plot_delivery | Nominal and observed area by variable group, with coverage difference | `usfs-fia-national-field-guide-2025`; `fao-field-inventory-design` |
| reconcile_resource_loads | service resource and waste ledgers | Sum direct activities and non-overlapping shared interval fractions. For a measured shared interval, multiply its total by the job's measured driver divided by the full corresponding driver; keep other jobs, excluded loads and unknown shares explicit. Reconcile physical stocks as opening plus receipts equals closing plus verified returns, use or outgoing fates, with any difference made explicit and each amount counted once. | cp_field_travel, cp_devices_and_data, cp_material_fates | Site-specific attributable exchange totals, allocation and closure record |  |
| reconcile_field_fuel | field_diesel, field_motor_gasoline | By actual grade and metered boundary, reconcile opening stock plus receipts to closing stock, unused returns or transfers, actual burn and evidenced unburned losses on compatible volume bases. For upstream supply count attributed burn plus independently evidenced attributable unburned loss once. Document loss fate separately and leave unexplained differences unresolved. Exclude unrelated duties and unused carryover. Link verified grade supply or mutually exclusive constituent supplies with blending coverage. | cp_field_travel, fuel supply and stock records, actual burn, documented losses and purchased coverage | Attributed litres supplied and burned before normalization by N | `epa-field-mobile-ghg` |
| calculate_field_exhaust | field_fossil_co2_air, field_biogenic_co2_air, field_ch4_air, field_n2o_air | Sum attributable measured species mass or disjoint activity × matched rate. For carbon dioxide use actual fuel burned and verified fossil or biogenic component and carbon basis. For CH4 and N2O match the documented factor basis to vehicle or engine class, age, fuel, controls and actual mode. For road-class vehicles use matched vehicle-km or other supported process activity. An unsealed access route does not by itself change the vehicle's class. For eligible, separately verified non-road-class survey travel use equipment-specific actual fuel at the factor basis or supported engine time and load. Match starts, idle and running distinctly or use one validated cycle. Include attributable closed failures, repeat visits and returns, and avoid duplicating purchased full-service coverage by leg and exchange. Leave unsupported coverage unresolved and pass raw attributable species mass to normalization by N. | cp_field_travel, actual burn, carbon origin, measurements or applicable source factors, and provider scope | Attributable direct species kg before normalization by N | `epa-field-mobile-ghg`; `ipcc-field-mobile-combustion` |
| normalize_accepted_plot | material exchanges other than the reference | Divide each attributable exchange total by N once, including preparation, completed work, closed failures, necessary repeat work and closeout in the same service cohort. Combine comparable non-overlapping cohorts using summed exchange quantities divided by summed unique accepted counts; retain design strata and report materially different service profiles separately. | cp_plot_delivery, cp_field_travel, cp_devices_and_data, cp_material_fates | Inventory per accepted plot or cluster service |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| document_design_and_coverage | `field_inventory` | Preserve the design version, plot type, strata, accessibility, population inclusion criteria, measurement tolerances, and protocol-based acceptance for each sampled case. Record how much of the plan was actually observed, why gaps occurred and whether deviations were allowed. | Versioned design, field and spatial records, independent or documented QA check and signed or logged client acceptance |
| reconcile_resource_records | field and processing burdens | Show measured fuel, energy, devices and material coverage by source and period, including return legs, checks, rework and attributable failed visits. Report unknown, omitted, shared and directly measured portions distinctly. | Fuel and route reconciliation, meter calibration and logs, actual electrical provision, asset use, invoices and allocation worksheets |
| verify_receivers_and_releases | material fate and direct emissions | Verify the receiver and material state for each material waste transfer. Include observed material direct emissions individually using the named substance, compartment, quantities and method. Report fuel CO2 by verified carbon origin and CH4 and N2O on source-matched bases. Assess other evidenced material species and document unsupported coverage. Mark unsupported quantities or fates as missing. | Receipts, material ledger, direct measurement or applicable factor, and transport dataset coverage |
| establish_claim_limits | external sources and site ranges | Use technical sources for procedure and quality evidence only. Report any resource ranges, uncertainty or coverage based on actual qualifying sites and surveys. Inaccessible plots or a failed QA check cannot be inferred to have consumed zero resources. | Source versions, site observation summaries and documented uncertainty and exclusions |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| check_route | `field_inventory` | Require a documented authorized survey with a named stand, declared fixed-area design and archived acceptance evidence. Flag mixed services or absent actual geometry and observation coverage. | `unsd-cpc-3-0-explanatory-notes-2025`; `usfs-fia-national-field-guide-2025` |
| check_unique_count_and_area | `accepted_plot_inventory` | Reconcile case dispositions against the full roster, test one accepted record per design unit or linked replacement slot, and check N is positive for a closed cohort. Confirm the declared reference is exactly one service item. Confirm plot footprint by variable group and represented area are separate, with differential coverage explained. | `usfs-fia-national-field-guide-2025`; `fao-forest-inventory-qa-qc` |
| check_match_and_overlap | field resources and releases | Check matched site, process and time coverage, including failed and repeated work, causal shares, provider coverage and no overlapping fuel, energy, asset, treatment or emission totals. Report unresolved material loads or denominator uncertainty as incomplete. |  |
| check_linked_flows_and_fates | all material exchanges | Require actual native flow and compatible property and unit evidence for each linked exchange, and a source-bounded coverage or gap statement. Distinguish material lost at a site, authorized markers remaining in place, returned stock and receiver-documented waste. Flag unsupported zero values and any unsubstantiated carbon-credit, timber product or broader stand footprint claims. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Stand- and campaign-specific foreground inventory service unit process through accepted delivery and matched resource closeout |
| downstream_use | An inventory service input for a forest study where the defined work, data quality and gates match; comparisons require comparable design, field access, actual coverage, quality and system boundaries |
| allowed_use | Environmental accounting of the observed fixed-area survey route and documented field and processing arrangements |
| excluded_use | Whole forest management or forestry product LCA, standing carbon stock footprint, carbon validation or credits, remote sensing-only survey and other forestry activities |
| required_metadata | Contract, site, dates, design/strata, field protocol, tree scope, nominal and observed footprint, represented area, cohort and handoff, transport and utility coverage, provider and residual details, verified native links |
| required_quality_disclosure | Method and observation completeness, excluded operations and unknown values, durability or allocation assumptions, matched numerator coverage, fate and direct-release evidence, and comparable-use limits |
| update_trigger | Change to sampling design, acceptance criteria, access geography, supply or equipment, inclusion or routing, or evidence materially affecting the declared service or inventory |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-0-explanatory-notes-2025 | official_guidance | [UNSD Central Product Classification Version 3.0 Explanatory Notes, 30 June 2025, PDF p. 464](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=464) | Inclusion of forestry inventories and distinction from whole-unit operation and landscaping |
| usfs-fia-national-field-guide-2025 | official_guidance | [USDA Forest Service National Core Field Guide for the Nationwide Forest Inventory, v9.5, September 2025, §§ 0.0–0.1, 1.17, 1.19 and 2.0](https://research.fs.usda.gov/sites/default/files/2026-04/v9-5_sep2025_fg_nfi_natl.pdf) | Fixed-area plot and subplot geometry, inaccessible portions, field and positioning records, and quality statuses |
| fao-field-inventory-design | handbook | [FAO National Forest Inventory Field Manual, template, §§ 2 and 4](https://www.fao.org/4/ae578e/AE578E00.htm) | Documented sampling design, plot forms and separated observations within a field survey |
| fao-forest-inventory-qa-qc | official_guidance | [FAO quality assurance and quality control in a national forest inventory](https://www.fao.org/sustainable-forest-management/toolbox/tools/tool-detail/en/c/1661587/) | Quality procedures and documented independent checks in field collection and data management |
| epa-field-mobile-ghg | official_guidance | [U.S. EPA, Direct Emissions from Mobile Combustion Sources, Biofuels and §§2–4, Eqs. 1–5](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | Distinguishes fuel actually burned, carbon origin, applicable road distance or other source-specific activity and upstream fuel from direct combustion. |
| ipcc-field-mobile-combustion | method_factor | [IPCC 2006 Guidelines, Volume 2, Chapter 3, §§3.2.1.1–3.2.1.2 and 3.3.1.1–3.3.1.4](https://efdb.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | Provides separate road and non-road combustion activity methods. National factors do not establish actual survey duty or unit ranges. |
