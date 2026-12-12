---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-earth-and-environmental-sciences
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Commissioned research on groundwater regimes in English dune wetlands

## 1. Scope and Applicability

Apply this PCR to a commissioned investigation of an unresolved question about naturally occurring groundwater regimes in two or more English coastal dune wetland systems. The agreed research plan identifies the systems and the basis for comparing them, such as contrasts in recharge, groundwater flow, or the timing and duration of slack inundation. It links a desk study and targeted field investigation to site conceptual groundwater models and a comparative interpretation. Passive water-level measurements and existing series may have uneven coverage across sites. The service culminates in one evidence package accepted by the commissioning recipient. Acceptance is based on the agreed deliverables and evidence quality, including defensible inconclusive or negative findings.

Natural England commissioned NECR153 under a memorandum of agreement with the Centre for Ecology and Hydrology (CEH) and British Geological Survey (BGS). Its hydrology work combined desk and field evidence to conceptualize seven groundwater systems. Existing water-level series were available for Braunton Burrows, Ainsdale Sands and Sandscale Haws. Uncertain well elevations limited their interpretation at Sandscale. Other models depended on geology and topography. At Lindisfarne and Ross Links, the vegetation field team gathered the hydrological background information. The report proposed a detailed cross-site typology as future work. Its public release establishes delivery to the commissioning organization and the research route, with campaign-specific acceptance and material quantities to be established separately. See `natural-england-dune-commission-2014` and `natural-england-dune-hydrology-2014`.

CPC 3.0 subclass 81114 includes hydrology, ecology and environmental geoscience R&D. This PCR takes only the groundwater research component of a mixed commission, including vegetation or soil observations only insofar as they serve the specified hydrological inference or shared collection must be attributed. Exclude independent vegetation classification, habitat inventories, routine monitoring, mapping and compliance audits, geological or environmental consulting advice, remediation planning or implementation, and civil or environmental engineering design and R&D. Agricultural drainage or irrigation research and environmental biotechnology have other service boundaries. Exclude separately commissioned deep drilling, chemical groundwater dating and own-account research originals for sale. Site management or restoration may use the research findings later and belongs to its own life cycle. See `unsd-cpc3-earth-environment-2025`, `oecd-frascati-2015` and `natural-england-dune-hydrology-2014`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-earth-and-environmental-sciences |
| classification_refs | CPC 3.0 81114 (narrower scope) |
| covered_products | Commissioned field-to-model research comparing naturally occurring groundwater regimes in English coastal dune wetlands |
| excluded_products | Independent surveys and testing, advisory and engineering services, interventions, other research routes and own-account R&D originals |
| representative_product | Commissioned dune wetland groundwater research service |
| production_route | Scope the uncertainty and collate site evidence → investigate and monitor → check evidence and compare conceptual models → deliver for acceptance and reconcile instrument disposition |
| market_state | One research service accepted under an identified commission |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Investigate one agreed comparative groundwater question across the declared dune wetland systems and deliver the methods, evidence and conceptual interpretation |
| How much | 1 accepted campaign package |
| How well | Meet the agreed coverage and evidence-quality criteria. Deliver traceable records or controlled data references, site models, evidence checks, the comparative interpretation and documented limitations. |
| How long or cycle | From authorized campaign planning through recipient acceptance, with reconciliation of attributable retrieval, return and waste routing. Declare the monitoring dates and the historical evidence period separately. |
| reference_flow_link | groundwater_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Commissioned dune wetland groundwater research service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Commission details with recipient and work-package identifiers; research question and comparator; sites and measurement points; dates and coverage for new versus shared versus historical data; observed and inferred status by site; vertical datum and time conventions; monitoring protocol and model evidence criteria; package version and recipient acceptance reference; boundaries for resource use and supplier work and instrument disposition |

Declare the qualifiers in dataset metadata, process notes or the reference-flow description. Mark the reference-flow definition incomplete when any qualifier is missing.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_package | Reference output | Number of items | Item(s) | Count one package upon acceptance of the scoped campaign as evidenced by cp_acceptance. One package may contain multiple site reports and annexes. Record incomplete handoff or nonacceptance without calculating a per-service result. |
| campaign_basis | All inventory rows | Number of items | Item(s) | Normalize each exchange per declared reference flow, retaining its own physical unit in the numerator. Visits, sample counts, site count and deployment days remain activity data. |
| elevation_datum | Water-level series and terrain | Length | m | Preserve the signed measurement-point elevation, depth direction and vertical datum. Convert depths or corrected pressure heads to elevations on the same datum before comparing levels or inundation. |
| electricity_unit | Electricity exchange rows | Energy | MJ | Convert attributed meter kWh at the same supply interface using 1 kWh = 3.6 MJ. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Authorization defines the question, comparator, geographic scope, expected handoff and what wells, instruments, maps and records are already available |
| starting_condition_role | Entry point for foreground attribution and review of reused infrastructure and evidence |
| product_classification_scope | Narrow scope of earth and environmental science R&D within CPC 3.0 81114 |
| recursive_input_rule | Link purchased field, survey or computing work at its evidenced interface, or expand its exchanges once. Reuse of an existing dataset is identified separately from additional contracted data generation. |
| upstream_dataset_requirement | Match the vehicle, equipment, battery, power supply and waste treatment to actual technology, geography, time and supplier coverage. Record overlap and remaining gaps at each interface. |
| disclosure | Contract scope, campaign dates, station coverage, inherited assets and data, shared allocation, excluded work, model and evidence limits, waste and equipment routing |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| include_hydrology_cycle | Campaign activities | Include question definition, site and historical evidence review, reconnaissance, leveling and passive measurements, deployment and checks, data preparation, model evaluation and delivery. Include attributable unsuccessful visits, damaged sensors, repeat measurements and revisions within the accepted campaign, with retrieval and waste routing where attributable. | natural-england-dune-hydrology-2014; eu-pef-2021 |
| separate_mixed_tasks | Mixed field and analytical work | Separate standalone botanical work and site management advice by task, travel leg and work record. Include any necessary co-located ecological observation only to the extent that the groundwater work uses it. Apply the shared-trip rule when the same journey supports both. | natural-england-dune-hydrology-2014; oecd-frascati-2015 |
| retain_existing_boundaries | Reused observations and facilities | Distinguish previously collected observations from current commissioning-period measuring or digitization. Record inherited monitoring hardware and responsibility for new upkeep. Inventory actual incremental reuse work and the attributable share of used physical assets, and disclose historical generation outside the campaign, unless new work was contracted or performed for this research. | natural-england-dune-hydrology-2014; eu-pef-2021 |
| separate_natural_water | Hydrological observations | Treat rainfall, in-situ groundwater level, natural recharge and inundation as research observations. The passive observation route has no groundwater withdrawal exchange from water-level measurement. Screen any actual ancillary abstraction, sample removal, discharges or physical site disturbance separately. A materially different active pumping or drilling route requires separate applicability review. | natural-england-dune-hydrology-2014 |
| limit_downstream | Use of results | Exclude future management actions, abstraction decisions, drainage alterations, remediation and future condition monitoring undertaken outside the declared campaign. Do not claim avoided ecological damage or water-use credits from recommendations. | natural-england-dune-commission-2014; eu-pef-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| desk_scope | Research scoping and evidence collation | required | All covered campaigns | Research plan, site evidence and data provenance | per declared reference flow |
| field_observation | Comparative field investigation and passive monitoring | required | Direct or documented coordinated field investigation, with actual monitoring effort by site | Reconnaissance, surveying, deployment, readings, visits and site checks | per declared reference flow |
| model_delivery | Groundwater interpretation, checks and delivery | required | All covered campaigns | Time-series checks, site models, comparison and acceptance | per declared reference flow |
| equipment_closeout | Instrument disposition and waste handoff | required | Reconcile the fate of equipment used in the campaign and consumables when used | Recovery, redeployment, return, retention or documented treatment | per declared reference flow |

Screen actual supply and treatment routes and add other material exchanges individually. Examples include separately supplied survey accessories, servicing, paid survey work, field communications power, hosted data processing and equipment or waste transport. Use one physical exchange per row. Quantify material contamination, leaks or disturbances where evidenced and exclude releases embedded in linked supply and treatment inventories. Determine amounts from the actual inventory and verify source applicability. Record unmeasured quantities as gaps.

### Process: Research scoping and evidence collation (`desk_scope`)

#### Inputs

##### Product flows

###### Desk-study workstation electricity (`desk_electricity`)

Use electricity attributable to map preparation, archive review and the agreed study plan at the actual supply interface.

- Selected flow: Grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Metered or allocated electricity converted to MJ per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_desk_energy`
- Sources: `eu-pef-2021`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Comparative field investigation and passive monitoring (`field_observation`)

#### Inputs

##### Product flows

###### Field visit by passenger car (`field_car`)

Record documented passenger car use for reconnaissance, survey, checks, retrieval and return. For another actual vehicle class or travel mode add its own exchange. Match vehicle-km to the vehicle operation inventory; expand fuel and tailpipe exchanges only if replacing overlapping vehicle operation coverage.

- Selected flow: Passenger car operation
- Flow property / unit: Distance / km
- Amount rule: Attributable vehicle-km per declared reference flow, after reconciling shared trip legs.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_trip`
- Sources: `natural-england-dune-hydrology-2014`; `eu-pef-2021`

###### Shared observation dipwell (`dipwell`)

Record the attributable use of the actual passive observation installation, including its evidenced well materials and installation stage in the linked asset coverage where material. Record the construction type, casing, screen and cap if present. If disaggregating, list each actual material and installation activity separately and replace the overlapping assembly inventory.

- Selected flow: Groundwater observation dipwell
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable share of observation dipwell asset per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_deployment`
- Sources: `natural-england-dune-hydrology-2014`; `eu-pef-2021`

###### Submerged pressure measurement (`submerged_logger`)

Record the serial-numbered logger suspended in a dipwell or piezometer. Include its embedded battery only within the asset inventory when supplied as part of the device.

- Selected flow: Non-vented groundwater pressure transducer logger
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable share of submerged logger asset per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_deployment`
- Sources: `natural-england-dune-hydrology-2014`; `eu-pef-2021`

###### Atmospheric correction measurement (`barometric_logger`)

Record the actual atmospheric logger used to compensate non-vented water-level sensors. Reconcile shared coverage for multiple sensors or campaigns by a documented physical attribution.

- Selected flow: Barometric pressure logger
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable share of barometric logger asset per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_deployment`
- Sources: `natural-england-dune-hydrology-2014`; `eu-pef-2021`

###### Survey of station elevations (`terrain_receiver`)

Include attributable deployment of the survey receiver used to locate wells and establish elevations or the documented share of the relevant supplier activity. Supplier survey charges supply no physical quantity by themselves.

- Selected flow: Differential GNSS survey receiver
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable share of GNSS receiver asset per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_instrument_use`
- Sources: `natural-england-dune-hydrology-2014`; `eu-pef-2021`

###### Manual water-level checks (`dip_meter`)

Include attributable use for manual water-level readings and checks of automatic readings. Meter length and reading tolerance belong to the instrument record.

- Selected flow: Flat-tape electric water level meter
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable share of manual meter asset per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_instrument_use`
- Sources: `natural-england-dune-hydrology-2014`; `eu-pef-2021`

###### Co-located rainfall observation (`rain_gauge`)

Include when new local rainfall observations support interpretation of recharge. Reusing archived rainfall records does not require allocation of a newly deployed rain gauge.

- Selected flow: Field rain gauge
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable share of the field rain gauge asset per declared reference flow when deployed.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_deployment`
- Sources: `natural-england-dune-hydrology-2014`; `eu-pef-2021`

###### Co-located soil moisture observation (`moisture_profiler`)

Include when monitoring across soil depths is carried out to distinguish shallow wetting from recharge. Identify any separate data logger or access tube as its own asset when material and outside the probe inventory.

- Selected flow: Soil moisture profile probe
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable share of the soil moisture profile probe per declared reference flow when deployed.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_deployment`
- Sources: `natural-england-dune-hydrology-2014`; `eu-pef-2021`

###### Separately issued portable-instrument cell (`alkaline_cell`)

Use only when issue records identify this replaceable cell type. Identify any different chemistry or size as an independent exchange. A sealed or integrated cell already in the instrument inventory is not a separate issue.

- Selected flow: AA alkaline primary cell
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual net issues for this battery type per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_battery`
- Sources: `eu-pef-2021`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Groundwater interpretation, checks and delivery (`model_delivery`)

#### Inputs

##### Product flows

###### Hydrology data processing electricity (`model_electricity`)

Include actual processing for pressure correction, datum correction, GIS comparison, model evaluation and report delivery. Account for separately hosted computing using its supplier coverage or expanded exchanges without counting the same operations again.

- Selected flow: Grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Metered or allocated supply converted to MJ per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_model_energy`
- Sources: `natural-england-dune-hydrology-2014`; `eu-pef-2021`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Accepted groundwater research campaign (`groundwater_service`)

Declare the one complete versioned package accepted for the scoped groundwater investigation by the recipient.

- Selected flow: Commissioned dune wetland groundwater research service
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acceptance`
- Sources: `natural-england-dune-commission-2014`; `natural-england-dune-hydrology-2014`

##### Waste flows

##### Elementary flows

### Process: Instrument disposition and waste handoff (`equipment_closeout`)

#### Inputs

##### Product flows

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Retired water-level logger (`retired_depth_logger`)

Record the actual retired device only when it enters a waste route attributable to the campaign. Check whether a sealed cell travels with the device and whether linked asset inventory already includes its treatment. Maintain any reusable device as an asset during return or redeployment.

- Selected flow: Waste water-level pressure logger
- Flow property / unit: Mass / kg
- Amount rule: Documented attributed net mass delivered to treatment per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_disposition`
- Sources: `eu-pef-2021`

###### Separately collected spent AA alkaline cell (`spent_alkaline_cell`)

Record this waste only when this cell type has an actual separate collection and handoff. Track the stored and returned quantities separately.

- Selected flow: Waste AA alkaline primary cell
- Flow property / unit: Mass / kg
- Amount rule: Documented attributed net mass delivered to treatment per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_disposition`
- Sources: `eu-pef-2021`

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| attribute_field_travel | Shared field trips | Assign dedicated and documented incremental legs directly to the work that required them. For inseparable legs use a physical driver tied to trip demand, such as logged task-specific on-site effort when it represents why the trip took place. Reconcile all task shares and unallocated km against actual route km and test a plausible alternate attribution when material. Unsupported shares remain unresolved. Petrol or fares documented as expenditures cannot substitute for measured distances or fuel quantities. | natural-england-dune-hydrology-2014; eu-pef-2021 |
| attribute_asset_use | Wells, passive loggers and survey instruments | Subdivide identifiable consumables, repairs and use before allocating shared asset supply. Apply the share of committed deployment days for continuously stationed equipment or logged use hours for portable devices relative to evidenced comparable lifetime service in the same unit. Include attributable failed monitoring and reserved deployment where the asset was unavailable to other tasks. Split shared use before summing and disclose the service life evidence and sensitivity. Device battery-life or pressure-accuracy specifications do not establish the project use or lifetime denominator. | natural-england-dune-hydrology-2014; eu-pef-2021 |
| attribute_shared_energy | Shared processing and charging | Use a separate submeter or logged jobs and observed operating-state power against meter totals. Reconcile desk study, modeling, instrument charging when it occurs, other projects and unresolved shares at the measured supply point. Use the covering provider inventory or its expanded resource data once. Document the unmeasured share and uncertainty where coverage is incomplete. | eu-pef-2021 |
| preserve_service_bundle | Deliverables, research records and reusable assets | Keep models, tables, authorized datasets and annexes within the single accepted service package. Handoffs within the supplier team are internal. If an independently ordered service or product is transferred, subdivide its activities and review unresolved common burdens before declaring the standard one-output profile. Route actual retired instruments as waste and do not credit hypothetical material substitution or avoided wetland impacts. | natural-england-dune-commission-2014; natural-england-dune-hydrology-2014; eu-pef-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_acceptance | model_delivery | groundwater_service | Commission and acceptance record | Commission, recipient, campaign and scope change IDs, package ID and version, required components, dates, deviations, criteria, recipient outcome and approval authority | Match the controlled order and approved changes to the final delivered documents, data references and signed approval or equivalent auditable acceptance. | Item(s) | Once per scoped campaign | Authorization through acceptance | Commission and recipient | per declared reference flow | Versioned receipt and package index |
| cp_desk_energy | desk_scope | desk_electricity | Power meter or allocation log | Meter ID, kWh, time window and supply point, job ID, duration, measured operating-state power when shared, overlap with modeling meter | Read the submeter or reconcile evidenced job-level demand to the main meter and the modeling ledger. | kWh | Each metered interval or job | Campaign preparation and desk review | Actual office/processing supply point | per declared reference flow | Meter record, site supply data and shared-load reconciliation |
| cp_trip | field_observation | field_car | Journey and task ledger | Journey and leg IDs, date, origin and destination, route km, vehicle type, occupancy, work-package IDs, canceled or repeated purpose, dedicated and shared sections | Reconcile an odometer or validated route log to field activities and identify any parallel provider transport. Separate directly assignable legs and document the physical driver for shared legs. | km | Each actual leg | Mobilization through recovery or agreed handoff | All actual origins, routes and field destinations | per declared reference flow | Journey logs, dated work orders and whole-trip reconciliation |
| cp_deployment | field_observation | dipwell; submerged_logger; barometric_logger; rain_gauge; moisture_profiler | Installation and due-care register | Serial or well ID, design and actual supply contents, campaign and shared users, deployment start and end, failed or idle intervals, inspection, repair and replacement, use denominator and end-of-life coverage | Cross-check deployment and retrieval logs, installation material records, paired logger IDs and equipment history. Compare attributable days with evidenced lifetime deployment days and record missing values. | days and Item(s) | Each installation, move, service visit, retrieval or retirement | From deployment preparation to return, retention or retirement | Study and any shared monitoring stations | per declared reference flow | Installation notes, dated asset records, service logs and documented life denominator |
| cp_instrument_use | field_observation | terrain_receiver; dip_meter | Portable instrument log | Serial ID, user, purpose, sites, calibration state, start/end, committed use hours, repair, use denominator and overlapping supplier coverage | Link check-out and in-field use logs to actual readings, calibrations and lifetime comparable-use records. | h and Item(s) | Each use period | Survey preparation through completion of field checks | All field teams and suppliers delivering scoped readings | per declared reference flow | Equipment register, calibration and job records |
| cp_battery | field_observation | alkaline_cell | Consumable issue and return ledger | Equipment and serial ID, chemistry, size, date, issue count, unused returns, disposition and supplier contents | Reconcile dated issue and return records with actual battery replacements and supplier packaging. Identify any cells included in asset supply. | Item(s) | Each issue or return | Deployment preparation through retrieval | Campaign equipment and stock locations | per declared reference flow | Issue log, product specification and supplier coverage |
| cp_levels | field_observation | hydrological_evidence | Station, calibration and raw time-series records | Station and sensor serial ID, coordinates, reference point and vertical datum, timestamps and time zone, intervals, manual depths, water and atmospheric pressures, dry/saturated or failed periods, offsets, calibration and historical provenance | Audit raw files, datum ties, spatial representativeness and clock alignment of barometric measurements, manual check readings and historical record provenance. Keep field, archive, corrected and inferred data distinguishable. | m, Pa, time | Each visit, logged interval and source import | Declared monitoring window and separately dated archival series | All in-scope observation points and reference pressure station | By site, station, time window and observation class, with records linked to the campaign | Sensor and site metadata, raw and corrected files, clock and datum checks, coverage flags |
| cp_model_energy | model_delivery | model_electricity | Compute and delivery electricity log | IDs of jobs and meters, site and supply interface, kWh, operating time and measured equipment load, overlap with field and desk work, hosted scope | Reconcile local meters and job allocation, and match supplier-supplied activity evidence to the scoped computations and access period. | kWh | Each metered interval or job | Data handling through accepted handoff | Actual workstation or hosting facilities | per declared reference flow | Meter, compute and provider coverage record |
| cp_model_evidence | model_delivery | conceptual_model_checks | Site evidence and version log | Research question, site and model version, hypotheses, predicted patterns, supporting and conflicting observations, missing intervals, usable time/site coverage, plausibility checks, reviewer and change record | Cross-link site geology and topography, corrected series, manual water levels, rainfall or land cover used, and explicit alternative explanations. Record comparison limits and how the reviewer treated conflicting evidence. | Evidence IDs and physical units of the original records | Each model revision and delivery | Desk interpretation through recipient handoff | Each declared comparison system | Relation of site observations, inferences and unresolved tests to the single accepted campaign | Reproducible evidence index, versions and documented review |
| cp_disposition | equipment_closeout | retired_depth_logger; spent_alkaline_cell | Asset closeout and waste receipt | Device and collection IDs, chemistry when applicable, actual retrieval or transfer date, physical status, net kg by waste type, holder, destination and included treatment activities | Reconcile retrieval and return records with weights and actual treatment receipts. Verify any retained equipment, spent cells in devices and allocation across user campaigns. | kg | Each handoff, retrieval or retention decision | Instrument assignment through documented closure or outstanding status | Study, storage and receiving facilities | per declared reference flow | Itemized closeout ledger and receiving facility records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| campaign_totals | All inventory exchanges | Sum directly recorded and evidenced allocated amounts for each distinct exchange over the declared campaign. Use the totals per reference flow after one package is accepted. Aborted, duplicate and reworked activities attributable to the campaign still consume resources. | Stage records; boundary reconciliation; cp_acceptance | Exchange quantity per accepted service | eu-pef-2021 |
| field_kilometres | field_car | For each actual leg multiply vehicle km by its verified campaign share. Sum dedicated and allocated legs once. Reconcile the allocation with route totals and exclude overlapping supplier transport from any second inventory. | cp_trip | Attributed vehicle km per declared reference flow | natural-england-dune-hydrology-2014; eu-pef-2021 |
| asset_share | dipwell; submerged_logger; barometric_logger; terrain_receiver; dip_meter; rain_gauge; moisture_profiler | For each serial number or well divide attributable committed deployment days or comparable use hours by the verified lifetime activity in the same unit. Multiply this dimensionless fraction by the installed asset count and sum compatible asset rows separately. Unknown denominators are unresolved. Reconcile a shared barometer across campaigns before summing. | cp_deployment; cp_instrument_use | Attributed asset equivalents in Item(s) per declared reference flow | eu-pef-2021 |
| energy_mj | desk_electricity; model_electricity | Multiply assigned kWh by 3.6 to obtain MJ after supply reconciliation. | cp_desk_energy; cp_model_energy | MJ per declared reference flow | eu-pef-2021 |
| correct_groundwater_head | Tracked groundwater series | For a non-vented sensor, subtract time-aligned atmospheric pressure from absolute submerged pressure. For raw pressure in Pa divide the difference by water density times gravitational acceleration in consistent SI units, documenting the density and gravity basis or the verified manufacturer conversion. Add head to the surveyed sensor elevation. For manual readings subtract depth below the marked measuring point from that point’s surveyed elevation. Preserve the common datum, offsets, timestamps and gap flags, and check coincident manual and logger readings. | cp_levels | Water-level elevations in m on the stated datum, with time and quality flags | natural-england-dune-hydrology-2014 |
| reconcile_device_fate | retired_depth_logger; spent_alkaline_cell | Reconcile asset and battery issue counts with retrieved, reusable, retained, lost and discarded counts. Where discarded, use documented net masses and verified attribution and treatment boundaries. Resolve or disclose discrepancies. Never count an integrated spent cell in two waste flows. | cp_deployment; cp_battery; cp_disposition | Attributed kg by waste type per declared reference flow | eu-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| trace_monitoring_coverage | All observation systems | Record planned, deployed, recovered, missing and invalid intervals, and preserve gaps from outages, dry wells, inaccessible stations, sensor drift or unknown well location or elevation. Distinguish a verified zero or measured absence, no observation, rejected reading and modeled value. Show usable coverage against the planned interval and declare any infilling method and its decision impact. | Station history, manual checks, calibration records and flagged time series |
| verify_conceptual_models | Groundwater hypotheses and comparison | Map observed groundwater, geological and topographic constraints to each model version. Evaluate consistency with available heads, directions, seasonal or event timing and possible boundaries, and record alternative explanations and contradictory data. Distinguish measurement-supported checks, data used to construct the model and independent checking when available, and inference-only sites. Use comparable evidence windows and metrics to draw contrasts, or state the limits. An accepted inconclusive result does not establish a validated predictive model. | Versioned site models and evidence matrix, comparison audit and documented review |
| qualify_inventory | Actual exchanges and asset shares | Verify delivered work, the exact exchange identity, property and unit, purchased-work and equipment contents, geographic and temporal matching, and overlap between suppliers and foreground. Disclose incomplete quantity evidence, treatment links or asset life. Hourly consultant fees, license fees and zero-cost sharing do not measure physical flows. | Dated inventories, meters, route logs, equipment ledger, supplier boundary statements and waste records |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_scope | Study eligibility | Confirm an agreed novel and uncertain groundwater question with a systematic planned field-to-model comparison across the declared dune wetland systems. Check that standalone vegetation, compliance, routine surveying, consultancy and engineering tasks are separated. | unsd-cpc3-earth-environment-2025; oecd-frascati-2015; natural-england-dune-hydrology-2014 |
| validate_reference | Commission and output | Check exactly one accepted package and version per declared campaign and a traceable recipient decision against the agreed evidence criteria. A publicly available report alone establishes neither acceptance of the modeled boundary nor the inventory quantities. | natural-england-dune-commission-2014; natural-england-dune-hydrology-2014 |
| validate_field_inference | Field observations, archives and models | Verify point and time alignment, datum, reference and manual checks and appropriate correction of pressure records when used. Each compared site must identify the evidence basis, gaps, competing explanations and limits of the interpretation. Flag unsupported predictive, causal or observed claims and undisclosed gaps. | natural-england-dune-hydrology-2014 |
| validate_physical_account | Vehicles, assets, energy and disposition | Check actual vehicle and routing evidence, whole-trip and meter balances, asset shares and documented lifetime bases, and separation of battery and equipment waste. Reconcile foreground rows with supplier inventories. Mark evidence gaps as unresolved and unsupported zeros as incomplete. A groundwater observation or a research recommendation does not provide an elementary exchange or credit. | natural-england-dune-hydrology-2014; eu-pef-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Inventory of one accepted comparative groundwater research service campaign |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | As a scope-matched commissioned R&D input. Compare only packages with compatible research function, observation coverage, landscape, evidence requirements, primary and historical data mix and boundary choices. |
| excluded_use | Generic ecology, monitoring, consultation, remediation or engineering dataset, unit of groundwater supplied, universal per-site factor, validated groundwater forecast or avoided-impact claim |
| required_metadata | Commission and acceptance IDs, site and station inventory, monitoring period, datum, field and study scope, evidence classifications, instrument ledger, shared resource reconciliation and linked supplier coverage |
| required_quality_disclosure | Observation gaps and evidence limitations, restricted data access, inadequate or unknown assets or quantities, inferred sites, source vintages, uncertainty of shared trips and energy, and downstream comparability limits |
| update_trigger | Material change in commission or site set, monitoring window or method, verification criteria, outsourced coverage, transport, equipment or disposition |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-earth-environment-2025 | official_guidance | UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, printed p. 404, subclass 81114. Adjacent boundaries pp. 405–406 (81121, 81125, 81131), 407 (81152), 426–427 (83411, 83421) and 434–435 (83931). https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=404 | Classification and separation of commissioned hydrological research from adjacent services |
| natural-england-dune-commission-2014 | official_guidance | Natural England, NECR153 publication record, 14 August 2014, memorandum-of-agreement description and report and annex index. https://publications.naturalengland.org.uk/publication/5447757800144896 | Actual recipient, institutional providers, commissioned work and delivery |
| natural-england-dune-hydrology-2014 | literature | Stratford et al., Natural England Commissioned Report NECR153, 2014. Foreword (PDF p. 3); Executive Summary, Hydrological investigation (PDF pp. 8–9); §1 and Table 1 (PDF pp. 16–20); §§3.2.1–3.2.7 and Fig. 2 (PDF pp. 32–34); §6.2 and Figs. 15–16 (PDF pp. 70–73); §6.3 (PDF p. 74); §8 (PDF p. 76) and Appendix 8 (PDF p. 98). https://publications.naturalengland.org.uk/file/5658059917492224 | Research question and tasks, shared field work, surveying and pressure measurement, co-located observations, provenance and conceptual-model limits. Historical examples do not establish new campaign LCI quantities. |
| oecd-frascati-2015 | official_guidance | OECD Frascati Manual 2015, Chapter 2, §§2.5–2.8 and 2.13–2.20 (R&D concept and criteria). https://doi.org/10.1787/9789264239012-en | Novelty, uncertainty, systematic work and evidence transfer |
| eu-pef-2021 | official_guidance | Commission Recommendation (EU) 2021/2279, Annex I §§4.4 and 4.5–4.6. https://environment.ec.europa.eu/publications/recommendation-use-environmental-footprint-methods_en | Evidence for supply, logistics and data quality; subdivision and physical attribution principles applied to the campaign |
