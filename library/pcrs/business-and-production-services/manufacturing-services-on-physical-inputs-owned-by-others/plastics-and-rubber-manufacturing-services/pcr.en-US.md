---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.plastics-and-rubber-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Toll compounding of polypropylene into primary-form pellets

## 1. Scope and Applicability

This PCR covers fee-based melt compounding of prepared virgin polypropylene (PP) primary resin and contract-specified compatible additives, all owned by the customer, into one specified grade of bulk primary-form pellets at one named facility. Start at recorded customer-material intake. Include line preparation, dosing, melt compounding, pelletizing, conditioning, attributable rework and lot testing. End at the first authorized conforming release with measured net pellet mass before dispatch. Document customer title to the feed and pellet output throughout, along with custody at the intake and release gates. The quantitative reference is the contracted compounding service. The pellets ready for return are a separate physical output. [unsd-cpc3-2025; green-plast-pp-compounding; ccc-toll-compounding]

CPC 3.0 Division 88 identifies outsourced manufacturing by customer ownership and the service fee, and 88423 refers to that general note. ISIC Rev. 4 class 2013 includes custom resin blending in primary forms and lists 88423 in the older CPC correspondences. Class 2220 distinguishes shaping plastic articles from primary-form processing. Pelletizing restores a bulk material supply form. Shaping an article or intermediate plastic part is outside this route. CPC 89200 covers specified third-party forming of plastic parts, and CPC 88520 covers plastic product manufacturing services under Division 88. Own-account sales of resin or compounds belong to goods classification. Exclude polymer synthesis, preparation of recovered feed from plastic waste, other polymers and rubber, separately commissioned formulation or laboratory work, dispatch, and subsequent molding or extrusion of an article. [unsd-cpc3-2025; unsd-isic4-resin; unsd-isic4-articles]

Green Plast documents toll PP compounding into pellets, gravimetric dosing, traceability and checks before release. CCC Plastics independently documents a customer-supplied feed and specification model for toll compounding, including PP. The LyondellBasell Jackson plant confirms PP resin compounding and identifies loss of pellets to the environment as an operational concern. Obtain contract-level evidence and measured quantities from the modeled site. Published supplier examples support the route and release context and supply no inventory defaults, acceptance thresholds, or evidence of a particular order's ownership, yield or environmental releases. [green-plast-pp-compounding; ccc-toll-compounding; lyb-jackson-pp]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.plastics-and-rubber-manufacturing-services |
| classification_refs | CPC 3.0 88423, narrower coverage of Plastics and rubber manufacturing services. See the manifest and unsd-cpc3-2025. |
| covered_products | Toll melt compounding of prepared customer-owned virgin PP resin and specified compatible customer-owned additives to one customer-owned grade of primary-form bulk pellets. |
| excluded_products | Own-account compound or resin sales, polymer synthesis, waste recovery and recyclate preparation, standalone dry blending or formulation, rubber and other resin compounding, downstream injection molding, extrusion of articles or parts, and transport after release. |
| representative_product | Contracted PP melt compounding on a documented line, with an identified grade specification, lot certificate or equivalent inspection record, and authorized net-mass release. |
| production_route | Feed receipt and checks, component issue and dosing, melt blending with pelletizing and cooling, lot conditioning and testing, and first conforming release. Include changeover and documented internal rework attributable to the lot. |
| market_state | Completed paid conversion service at the first authorized plant release of conforming bulk pellets. Pellets remain in customer ownership before off-site dispatch. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide toll compounding from prepared customer-owned PP resin and specified compatible additives to accepted primary-form PP compound pellets. |
| How much | Service for 1 kg net accepted pellets of a single declared grade at first authorized site release. |
| How well | Meet the approved grade and formulation revision and agreed tests and limits. Record actual methods, test conditions and measured results for the specified properties, such as melt flow rate, density, colour or pellet integrity as applicable. |
| How long or cycle | From intake of identified feed lots through first conforming release of the matched campaign. Link earlier work or later residual custody through ledger events. There is no use-phase performance duration. |
| reference_flow_link | pp_compounding_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll compounding service for accepted primary-form polypropylene compound pellets |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | toll order and fee basis; resin and additive identity, lots and customer title; site, line and coverage dates; approved formulation and grade revision; pellet condition at release; acceptance methods, test conditions, limits and results; unique release identifier, gross weight, tare and released net mass; matched cohort, opening and closing stock and rework linkage; residue custody and fate |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| released_net_mass | pp_compounding_service; accepted_pellets_return | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Sum unique weighed portions of the grade first authorized for release in the matched cohort. Deduct the measured tare of the same carrier or vessel from gross readings, or use verified direct net weighing. Document pellet conditioning and release moisture criteria if specified. Exclude free water, equipment and package tare, unapproved hold or reject quantities, and repeat releases from Q. |
| physical_stock_mass | resin, additives, intermediate stock, transfers and residuals | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Keep actual net masses by material identity and lot. Declare the weighing condition and any supported moisture correction used for the solids balance. Keep water and carrier mass on separate ledgers from pellet solids. |
| power_energy | grid_electricity | Energy `f6811440-ee37-11de-8a39-0800200c9a66` | kWh, MJ | Use metered interval energy or integrate observed power over elapsed time. Preserve meter units and convert 1 kWh to 3.6 MJ once where required. Before binding a native exchange, verify the selected flow's declared property slot and document how its unit and amount basis preserve the attributable metered electrical energy. Retain the native property identity and leave the exchange binding unresolved until compatibility is verified. |
| matched_basis | all inventory rows | Declared row property | row unit | Assign the amounts to the same site, grade and matched release cohort and divide once by its positive Q. Keep net accepted pellet mass distinct from intake, extruder throughput, packed weight and invoiced mass. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Prepared virgin PP resin and individually identified compatible additives owned by the customer, documented at the compounder's intake and suitable for the specified grade. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Narrower CPC 3.0 88423 fee-based manufacturing of primary-form PP compound pellets on physical inputs owned by the customer. |
| recursive_input_rule | Track authorized internal rework as linked stock and operations inside the same foreground boundary. Carry prior burdens once with traceable lots crossing periods. Treat externally prepared inputs as identified upstream feeds. |
| upstream_dataset_requirement | Use the applicable upstream data once for each material in the customer pellet product system, and once for energy and consumed operator supplies in the conversion service. Preserve material pass-through quantities and use a combined product inventory with explicit linkage and no duplicated incoming material burdens. |
| disclosure | Declare intake and release gates, accepted grade and pellet condition, ownership and fee, line and utility coverage, stock and cohort matching, rework and purges, water circuit, residual mass and actual destination, and quantitative gaps. |

### Custody and attribution

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_toll_intake | pp_compounding | Verify the service order, fee and customer title to the identified feed and resulting pellets. Include intake checks, in-plant custody before release, feed handling, setup and attributable changeover. Link polymer synthesis and other upstream production as separate activities in the customer system where applicable. | unsd-cpc3-2025; unsd-isic4-resin; ccc-toll-compounding |
| b_pellet_release | pp_compounding_service; accepted_pellets_return | Include dosing, melt blending, primary-form pelletization, cooling, conditioning, inspection and in-boundary rework. Stop normal operations at recorded conforming net-mass release before dispatch or shaping into plastic articles or parts. Keep post-release transport and downstream forming separately modeled. | unsd-cpc3-2025; unsd-isic4-resin; unsd-isic4-articles; green-plast-pp-compounding |
| b_actual_losses | pp_compounding | Follow material losses through recovery, documented waste handoff or actual entry to a receiving compartment. Record collected pellet spills, purges and captured fines separately from environmental releases. Keep the origin, treatment responsibility and downstream handoff evidence for each actual residual. | lyb-jackson-pp; ec-environmental-footprint-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| pp_compounding | Toll PP melt compounding and pellet release | required | One site, route and grade with a matched intake, conversion, control, stock, release and residual ledger. | foreground | pp_compounding_service |

### Process: Toll PP melt compounding and pellet release (`pp_compounding`)

Use one unit process with traced operations and separate exchanges for each observed material, utility, waste and environmental release. The conditional cards illustrate atomic flow types for this route. Add each actual additive formulation, other energy source, packing item or emission separately with its own identity, quantity and fate. Assign absence only when the record supports it. Keep material inputs, customer-property returns and any measured residual streams in the foreground reconciliation. Section 8 specifies independent site ledgers for those observations.

#### Inputs

##### Product flows

###### Virgin PP resin pellets (`pp_resin_in`)

Match supplier grade, resin lot, customer title and net external input to the inventory and feed issue. Reconcile residual usable resin by lot.

- Selected flow: Virgin PP resin pellets
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: green-plast-pp-compounding; ccc-toll-compounding

###### Calcium carbonate mineral filler (`calcium_carbonate_in`)

Use the net as-supplied mass for the verified customer-supplied calcium carbonate needed by the declared PP grade. Identify its untreated or surface-treated state and whether it is separately dosed as a powder. A carrier-bound concentrate supplied as one material uses its actual material identity and mass once, with embedded filler on the formulation ledger.

- Selected flow: Calcium carbonate mineral filler
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: green-plast-pp-compounding; omya-pp-mineral-filler

###### PP-carrier colour masterbatch (`colour_masterbatch_in`)

Use only for an identified PP-carrier colour masterbatch. Record the actual item and lot separately from base resin and any other formulation. Include its entire as-supplied mass in the solids ledger.

- Selected flow: PP-carrier colour masterbatch
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: green-plast-pp-compounding; ccc-toll-compounding

###### Grid electricity (`grid_electricity`)

Measure line and attributable auxiliary electricity including startup, running, cooling, testing, rework, changeover and extraction where present. Reconcile shared loads across the site supply.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: green-plast-pp-compounding; ec-environmental-footprint-2021

###### Mains water used for pellet cooling (`mains_cooling_water`)

Where the circuit uses mains water, measure external intake or makeup. Track recirculated volume internally and measure blowdown separately where applicable.

- Selected flow: Mains water used for pellet cooling
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: green-plast-pp-compounding; ec-environmental-footprint-2021

#### Outputs

##### Product flows

###### Toll compounding service for accepted primary-form polypropylene compound pellets (`pp_compounding_service`)

The reference output records completed fee-based service corresponding to net authorized pellet release. Its mass basis measures completed work, and this service entry stays outside the physical solids balance.

- Selected flow: Toll compounding service for accepted primary-form polypropylene compound pellets
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; green-plast-pp-compounding; ccc-toll-compounding

###### Accepted primary-form polypropylene compound pellets (`accepted_pellets_return`)

Record the net physical quantity of customer-owned pellets made available for return at first conforming release. Keep the lot acceptance and custody records associated with the corresponding service.

- Selected flow: Accepted primary-form polypropylene compound pellets
- Flow property / unit: Mass / kg
- Amount rule: Physical net accepted pellet mass Q / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; green-plast-pp-compounding

###### Unused virgin PP resin pellets (`unused_resin_return`)

Record verified unused resin returned out of the process boundary. Keep resin retained onsite in closing stock and record each separately returned additive by identity.

- Selected flow: Unused virgin PP resin pellets
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; ccc-toll-compounding

###### Nonconforming PP compound pellets returned as customer material (`offspec_pellets_return`)

Record segregated nonconforming lots when the contract and release evidence show a physical customer-material return outside the accepted grade. Retain disposition evidence and exclude from Q.

- Selected flow: Nonconforming PP compound pellets returned as customer material
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; green-plast-pp-compounding

##### Waste flows

###### Rejected PP compound pellet waste (`offspec_pellet_waste`)

Record off-spec pellet mass that leaves the boundary as waste, including waste sent for external recovery. Use the lot disposition and receiving records and exclude clean internal rework.

- Selected flow: Rejected PP compound pellet waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: green-plast-pp-compounding; lyb-jackson-pp

###### PP compound changeover purge waste (`purge_waste`)

Weigh and identify generated purge that is sent to waste management. Trace the triggering order and the lot source when a purge spans two production runs.

- Selected flow: PP compound changeover purge waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: green-plast-pp-compounding; lyb-jackson-pp

###### Captured PP compound fines waste (`captured_fines_waste`)

Use for retained PP compound fines sent to waste management, by actual net collection weight and documented fate. Keep reused fines in the stock ledger. Treat independently quantified particulate reaching outside air as a separate release. Report other captured materials by their actual stream identity and disposition.

- Selected flow: Captured PP compound fines waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: lyb-jackson-pp

###### Collected PP compound pellet spill waste (`collected_spill_waste`)

Record caught pellets discarded as waste. Pellet recapture for authorized internal reuse remains a stock event. Distinguish material collected in drains from verified loss beyond containment.

- Selected flow: Collected PP compound pellet spill waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: lyb-jackson-pp

###### Pellet cooling blowdown wastewater sent to treatment (`cooling_blowdown_wastewater`)

Use where cooling blowdown is sent for wastewater treatment. Measure the net discharged volume and retain receiving and quality records. Keep captured solids and any substantiated releases after treatment separately attributable.

- Selected flow: Pellet cooling blowdown wastewater sent to treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: green-plast-pp-compounding; ec-environmental-footprint-2021

##### Elementary flows

###### PP compound pellets emitted to freshwater (`pellets_to_freshwater`)

Use only when evidence identifies pellet mass actually reaching freshwater. Document incident, size class, quantity basis, uncertainty and destination. Keep identified releases to other media separate and unresolved loss explicit.

- Selected flow: PP compound pellets emitted to freshwater
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured quantity A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: lyb-jackson-pp; ec-environmental-footprint-2021

###### Calcium carbonate particulate from PP compounding to air (`calcium_carbonate_particulate_to_air`)

Apply where independently measured or chemically characterized outlet particulate is attributable to the charged calcium carbonate filler and actually reaches outside air after any controls. Verify actual dry dosing or other observed release source. A carrier-bound filler, raw product particle size, total dust or collected baghouse weight alone cannot establish this emitted species and fraction.

- Selected flow: Calcium carbonate particulate from PP compounding to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured mass A_i / Q for the matched release cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_pp_air_release`
- Sources: omya-pp-mineral-filler, us-epa-filterable-pm-method-5

###### Polypropylene polymer in emitted particulate to air (`pp_polymer_particulate_to_air`)

Apply where the actual outlet or separately quantified fugitive release contains independently identified and quantified PP polymer as solid particulate. Use mass of the measured PP polymer fraction on the actual discharge basis. Keep composite particles and bulk particulate measurements traceable. Captured fines, an input formulation and pellets reaching water do not provide this atmospheric quantity.

- Selected flow: Polypropylene polymer in emitted particulate to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured mass A_i / Q for the matched release cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_pp_air_release`
- Sources: us-epa-filterable-pm-method-5, airborne-polymer-analytical-pyrolysis

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct_and_shared | Line and common equipment | Assign directly metered run, start-up, changeover and rework resources to causal orders. For shared cooling, extraction, air supply or testing, use synchronized measurements of branch demand, load and duty to subdivide service use. Reconcile to the same supply meter after separating non-production use and explicitly allocating or disclosing standby. Justify the physical driver and sensitivity where direct subdivision is impracticable. | green-plast-pp-compounding; ec-environmental-footprint-2021 |
| a_rework_and_failed_runs | Work in progress and grade campaigns | Link approved internal rework to the donor and receiving lots by unique movement and mass. Carry prior attributable burden once and add later work once. Link losses and failed runs to their causal order or campaign and keep them in its numerator. Postpone normalization for zero-release campaigns or report them separately with their burdens and reason, without assigning them to an unrelated grade. | green-plast-pp-compounding; ec-environmental-footprint-2021 |
| a_customer_and_residue | Customer material, conversion service and residuals | Attribute the conversion to the service while retaining accepted pellets and other property returns as physical custody transfers with their measured quantities. Use linked customer material burdens once in the combined product system. Classify each leaving residual by actual owner, function and fate. Subdivide any independently demonstrated co-product activity where possible and document a justified causal partition for a shared activity. Apply no default recycling, substitution or disposal credit. | unsd-cpc3-2025; ccc-toll-compounding; ec-environmental-footprint-2021; lyb-jackson-pp |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Maintain the following standalone site ledgers. Join them by site, line, order, grade and formulation revision, feed or release lot, operation and interval. Protect confidential formulation details with controlled identifiers and reviewer-accessible records so the identity and material balance remain auditable.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_contract_lot | pp_compounding | Fee, ownership and input lot genealogy | Order and custody register | Order and fee basis, supplier, customer and owner, grade and revision, each resin and additive identity, input lot, receipt and issue timestamps, line and campaign | Cross-check the order and customer supply and title terms against intake, batch issue and stock documents | Record | Each order and lot movement | Intake through campaign close and attributable cross-period transfers | Named site, line and declared customer order | Join unique order, revision, lot and movement keys and retain custody changes | Contract or purchase order, intake check and source-lot trace |
| cp_release | pp_compounding | Accepted net pellet mass Q | Net weighing and quality release record | Lot and portion IDs, test method and conditions, required limits and measured results, approval, time, gross, matched tare or net, pellet condition | Match calibrated scale or vessel records for released portions to the authorized first conforming release and test results | kg | Each weighed portion and release | First release in matched cohort, mapping earlier holds and retests | Named site, declared line and grade | Sum accepted net mass across unique released portions before normalizing to the reference flow | Scale calibration, signed certificate or equivalent, approved release log and duplicate check |
| cp_solids | pp_compounding | External feed, opening and closing stocks and internal rework | Lot-level material and rework ledger | Item and lot, owner, net mass at actual condition, documented solids correction if applicable, material location, movement status, source and recipient lot, rejected or returned amount | Join calibrated receipt, feeder issue and stock quantities to weighbacks, purge events, authorized rework and stocktake; distinguish external crossings and internal movement | kg | Each movement and start and end of campaign or reporting window | Entire cohort including traced earlier stock and closing held stock | Named line, in-scope storage and actual inventory location | Reconcile per item and lot before aggregating on a common solids basis; count each internal transfer once in both movement records and net it out of external totals | Scale and feeder checks, stocktake and source-to-recipient genealogy |
| cp_power | pp_compounding | Electricity and shared auxiliaries | Meter and run-state register | Meter and supply ID, timestamps, integrated reading and unit, load, state, common equipment and recipient, allocation driver and gaps | Use reconciled line submeters or a synchronized observed load trace and run-state log; measure shared branch demand or substantiate its physical driver | kWh or MJ | Per meter interval and production state | Setup through release including stopped, trial and rework states and cross-period burden | Site supply, named line, relevant common equipment and nonproduction metering coverage | Sum direct and allocated interval electricity over the same cohort, reconciling to the supply meter | Meter calibration and reset logs, reconciliation and uncertainty check |
| cp_water | pp_compounding | Cooling circuit and effluent | Water meter and wastewater register | Supply and circuit ID, external intake or makeup, blowdown, recipient, observation interval, measurements of cooling-water quality where applicable | Check intake and outlet readings or documented measured volumes and receiving records; differentiate water held in circuit and closed-loop circulation | m3 | Meter interval and each distinct disposal or discharge event | Match production, cleanup and any carry-over water stock to the cohort | In-scope line and shared cooling boundary, known wastewater outlet | Sum external water and separately sum net effluent by destination; attribute shared volumes on measured duty or another substantiated physical basis | Checked meter records, wastewater receipt or release monitoring and stock adjustment |
| cp_pp_air_release | pp_compounding | Actual emitted solids and independently identified gases | Line, extraction and control records, sample and test reports | Facility, line and formulation lot, dry or carrier-bound charge, transfer and pelletization operation, melt or degassing vent, actual atmospheric outlet or verified fugitive path, active and bypass state, air volume and gas conditions, analyte and sampling fraction, compatible concentration or measured mass, detection limit, captured or recovered material and receiver | Map each included operation to its actual exhaust and control. Use representative post-control outlet or supported fugitive measurements for the same order and operating state. Identify each species or polymer in the actual sample and log incompatible, unmeasured and non-detect cases. Measure and track captured or recovered solids separately. | kg, mg/m3, m3, h | Each applicable source, test and matched state | Matched lot operations and first conforming release cohort, including attributable startups and rework | Actual external air boundary, extraction, control and associated stock points | per 1 kg reference flow | Actual lot and material form, representative operating and control evidence, valid species and fraction method, calibrated flow, blank checks and detection limits |
| cp_residual | pp_compounding | Rejected pellets, purges, fines and physical pellet loss | Residual, spill and fate register | Origin lot and event, material identity and condition, measured net mass, captured or escaped status, recipient or environmental compartment, incident and sampling basis, fate, uncertainty and unaccounted mass | Trace each event to stock or a handoff, weigh segregated residues, and follow actual escape via incident and monitoring evidence | kg | Every residual movement, waste transfer or spill event | All attributable processing, release and residual handoff events for the cohort | Named line, collection points, containment and first documented recipient or environmental compartment | Differentiate reuse, custody return, waste treatment and environmental loss; account for captured and escaped fractions without overlap | Waste or recovery receipt, incident log, calibrated weighing or supported site measurement, and balance reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_accepted_q | pp_compounding_service; accepted_pellets_return | Q = sum of net kg over unique portions with first authorized conforming release for the declared grade. Use verified net scale readings or matched gross less tare at release condition. Exclude free water, discard, held stock and duplicate events. Q must be positive for normalization. | cp_contract_lot; cp_release | Accepted release net mass Q | green-plast-pp-compounding; unsd-cpc3-2025 |
| calc_solids_close | Solid materials and residuals | On a common documented solids basis, compute the difference between external feed plus opening stock and accepted pellets plus external returns, managed solids, observed direct releases and closing stock. Keep the service entry and recirculating water outside the solids sum and cancel internal transfers. Preserve the difference with uncertainty as unresolved unless evidence identifies its fate. | cp_solids; cp_release; cp_residual; cp_water | Cohort mass balance, completeness and unresolved difference | green-plast-pp-compounding; lyb-jackson-pp; ec-environmental-footprint-2021 |
| calc_energy_share | grid_electricity | Add measured line energy and each synchronized shared interval energy multiplied by the supported order share in that interval. Reconcile fractions for all users, including explicit idle attribution, to the metered total. Convert between kWh and MJ only on the declared output basis. | cp_contract_lot; cp_power | Attributable electrical energy A_i | green-plast-pp-compounding; ec-environmental-footprint-2021 |
| calc_pp_air_releases | Actual emitted solids and independently established melt-vent species | Use separately measured release mass or sum representative measured concentration in mg/m3 times actual discharged m3 for matched operating intervals on the same gas basis. Multiply by 10^-6 for kg. Identify particle composition and sampled fraction with actual outlet tests. For each individually evidenced gaseous compound use its own validated method and emitted mass. Keep captured or recovered solids and freshwater pellets independent. Record supporting overlapping total and component observations without adding the same emitted fraction twice. Divide each eligible assigned mass by positive Q. | cp_pp_air_release, cp_solids, cp_residual, calc_accepted_q | kg of each supported air release per reference flow | us-epa-filterable-pm-method-5, airborne-polymer-analytical-pyrolysis, us-epa-organic-compounds-method-18, pp-copolymer-extrusion-experiment |
| calc_exchange_basis | all inventory rows | Normalize each attributable numerator A_i in its native measurement unit as A_i / Q for the matched cohort. Include linked carry-in burdens once and assign the burden of unreleased closing stock to its future cohort. Use separately traced accepted, returned, wasted and emitted mass rather than throughput. The physical accepted pellet quantity is Q / Q and is recorded independently from the unit service. | cp_release; cp_contract_lot; cp_solids; cp_power; cp_water; cp_residual | Each exchange per 1 kg reference flow and separately traced stock burdens | unsd-cpc3-2025; green-plast-pp-compounding; lyb-jackson-pp; ec-environmental-footprint-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_custody | Applicability and lot identity | Demonstrate paid service and customer ownership at receipt and release. Trace each feed and output lot to the single grade revision and named site. Record any restriction that affects evidentiary access. | Order, ownership clauses, goods receipt and release register |
| dq_release | Released net mass | Preserve unique accepted portion keys, actual measured quality results and authorized state. Where portions are combined or split, reconcile parent and child IDs and confirm that mass enters Q once. Match tare to the measured carrier and assess scale resolution against accepted mass. | Certificate or equivalent, portion trace, scale records and cross-check |
| dq_water_energy | Utilities and coverage | Reconcile measured and allocated quantities to site supply and documented actual routes. Quantify incomplete interval coverage and resulting uncertainty. Keep intake and once-through or recirculated water boundaries distinct. | Synchronized load and line records, meter reconciliation and wastewater records |
| dq_residual_balance | Stock balance and residual fate | Identify allocated materials and stocks on the same mass basis. Investigate material imbalance relative to documented scale, sampling and stock uncertainty. State unknown quantities or fates explicitly and preserve them for resolution. | Materials balance, calibration and uncertainty record, inventory and incident or destination evidence |
| dq_native_data | Dataset identity and quantitative transfer | Confirm each actual exchange and the service's native mass support before a native data package claims usable completeness. Use site observations and declared uncertainty. Public supplier route examples supply neither a quantitative range nor a cut-off or specification for reuse. | Verified flow identities and mass support, data coverage and provenance register |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope_order | scope and fee | Check declared customer title and service fee, prepared PP feed with identified additives, and a single grade of bulk primary-form pellet output. Flag own-account transactions, resin synthesis, waste reprocessing or flows measured beyond the pellet release gate for separate study. | unsd-cpc3-2025; unsd-isic4-resin; unsd-isic4-articles; ccc-toll-compounding |
| v_reference_reconciliation | pp_compounding_service; accepted_pellets_return | Confirm 1 kg reference flow and a unique positive matched Q. Reconcile accepted mass to the signed release and measured net weight. Flag nonconforming output, any duplicate release and incomplete acceptance evidence in Q. Exclude the service exchange from the solids sum. | green-plast-pp-compounding; ec-environmental-footprint-2021 |
| v_loss_and_rework | stock and residuals | Reconcile net feed and opening inventory against accepted and other outbound solids and closing inventory, checking the actual weighing and solids bases. Verify internal rework and captured pellets against movements and destinations. Record material imbalance as unresolved unless corroborated; an unreconciled difference alone cannot establish a release. | lyb-jackson-pp; green-plast-pp-compounding; ec-environmental-footprint-2021 |
| v_pp_air_and_fate | PP compounding particulate and melt vent releases | Verify actual formulation and source state, post-control or separately quantified fugitive exit, sample fraction and emitted mass for each applicable species or material. Confirm dry versus carrier-bound filler. Keep recovered and captured solid stock, environmental media and overlapping air fractions separate in the evidence. Flag unmatched or unquantified applicable releases. A total VOC reading, an experimental volatile signal or an upstream resin-synthesis factor does not establish a named release. | omya-pp-mineral-filler, pp-copolymer-extrusion-experiment, us-epa-filterable-pm-method-5 |
| v_utility_and_identity | energy, water and exchange records | Check measured coverage, synchronization, allocation and unit conversion, positive matched denominator and complete native flow identities for any native dataset claim. Flag unsupported fills, untraced stock burdens, mismatched cohorts and inferred zeros. | green-plast-pp-compounding; ec-environmental-footprint-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific conversion service dataset per kg of accepted pellets after lot evidence, quantities and relevant flow identities are independently verified. |
| downstream_use | Link the service to the matching customer-owned grade and retain the material inventory and losses; combine the measured conversion burdens with the applicable feed datasets once in the customer's physical product model. |
| allowed_use | One matching grade and declared facility, process configuration, fee and custody terms, reporting period, release condition and measured cohort. |
| excluded_use | Merchant compound supply, upstream resin synthesis or waste recycling, downstream forming or a complete article life cycle, cross-plant defaulting, and supply, quality or regulatory certifications beyond recorded evidence. |
| required_metadata | Order and site, customer title and fee evidence, grade and revision, input identity and lots, release quality and mass basis, coverage dates and cohort, physical flows, utilities, mass reconciliation, record provenance, stock transfer, allocations and residual fate. |
| required_quality_disclosure | Share of measured and estimated quantities, basis and uncertainty of calculations and allocations, meter and solids reconciliation, stock and loss discrepancies, unverified flow identities, confidentiality restrictions and how evidence remains auditable. |
| update_trigger | Changes to feed title or grade, formulation revision, site, route, process and meter boundary, release specification or measurement, rework treatment, residual fate, or native flow mapping. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 473, 478–479 and 487](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 ownership and service fee, 88423 classification and distinction from plastic product manufacturing services under 88520 and third-party forming of plastic parts under 89200. |
| unsd-isic4-resin | official_guidance | [UN Statistics Division, ISIC Rev. 4 class 2013](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2013) | Custom blending of resins in primary forms, including propylene polymer context and older CPC 88423 correspondences. |
| unsd-isic4-articles | official_guidance | [UN Statistics Division, ISIC Rev. 4 class 2220](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2220) | Intermediate or finished plastic product forming and explicit exclusion of primary-form plastics under 2013. |
| green-plast-pp-compounding | literature | [Green Plast, Polyethylene and polypropylene compounding, process overview and phases 02–05](https://www.greenplastsrl.com/en/produzione/compoundazione-di-polietilene-o-polipropilene) | Primary commercial example of toll pelletization of virgin feed, feed traceability and weighing, and batch quality and release. |
| ccc-toll-compounding | literature | [CCC Plastics, Toll Compounding and Custom Blending](https://www.ccc-group.com/plastics/services/toll-compounding-and-custom-blending/) | Primary commercial evidence of customer-supplied formulations, specifications and material in a toll compounding route that includes PP. |
| lyb-jackson-pp | literature | [LyondellBasell, Jackson site](https://www.lyondellbasell.com/en/locations/north-america/united-states/jackson-site/) | Industrial PP resin compounding and pellet-loss prevention context. The site's objective supplies no loss measurement. |
| omya-pp-mineral-filler | literature | [Omya, Polyolefin masterbatch and Omyafiber 800 powder description](https://www.omya.com/Documents/POL%20Microsites/POL_Article_IndustryEurope_Omyafiber.pdf#page=1) | Manufacturer distinguishes the mineral supplied as powder from calcium carbonate incorporated into PP carrier pellets. It supports the material state decision and not an emission quantity. |
| pp-copolymer-extrusion-experiment | literature | [Cáceres, Zborowski and Canevarolo (2011), Thermo-mechanical degradation and VOC emission of polypropylene copolymer during multiple extrusions, §§2.2 and 3.2.1](https://www.scielo.br/j/mr/a/p8TkWytHhNSfMhkSMn7q8nq/?lang=en) | Instrumented extrusion of a PP copolymer identifies a possible degassing pathway. Experimental collected volatile signals do not quantify this service's actual facility discharge. |
| us-epa-filterable-pm-method-5 | official_guidance | [US EPA, Method 5, §§1–2](https://www.epa.gov/sites/default/files/2021-05/documents/method_5_-_2020_12_07_0.pdf) | Atmospheric outlet test example for filterable particulate, requiring an additional compatible identification of the measured component. |
| airborne-polymer-analytical-pyrolysis | literature | [Development and validation of an analytical pyrolysis method for determination of microplastic polymers in atmospheric aerosols, abstract and method validation](https://doi.org/10.1016/j.jaap.2025.107423) | Primary aerosol matrix method validation shows polymer-specific PP quantification is possible. Validate matrix, recovery and suitability independently for the actual process outlet and sampling fraction. |
| us-epa-organic-compounds-method-18 | official_guidance | [US EPA, Method 18, §§1–2](https://www.epa.gov/system/files/documents/2025-04/m-18-04012025_0.pdf) | Example of individually quantified gaseous compounds where suitable. The method requires compound-specific applicability and sensitivity. |
| ec-environmental-footprint-2021 | method_factor | [European Commission Recommendation (EU) 2021/2279, Annex I, sections 4.5 and 4.6](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | General inventory principles for subdivision and justified allocation, and measured data quality and coverage. |
