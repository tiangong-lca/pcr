---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-education
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Statutory full primary school inspection and first public report

## 1. Scope and Applicability

This PCR covers one statutory full onsite inspection of a state-funded primary school and first public publication of its official final report by a competent public education inspectorate. It covers direct full inspection and formal conversion of an earlier visit into a full inspection when the same official case completes all required onsite evidence and produces one final report. Declare and model the routes separately.

Ofsted’s published case records for Kells Lane Primary School and Barrow CofE Primary School show direct full inspection and onsite continuation after a monitoring visit was converted to a full inspection. These examples anchor the two routes. Resource quantities must be collected for the actual inspection and its case window.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-education |
| classification_refs | CPC 3.0 91121, narrower correspondence for statutory full inspection of a state-funded primary school |
| covered_products | Full onsite regulatory inspection of one state-funded primary school by a public inspectorate and first publication of its accepted regulatory report |
| excluded_products | Routine teaching, care and school operation, independent-school inspection, standalone monitoring or advisory visit, school self-evaluation, unrelated research, later reinspection, complaints work after first publication or separate internal-only report |
| representative_product | One completed full primary school inspection episode linked to one publicly released final report, direct or lawfully converted within the same case |
| production_route | Authorize and prepare the case, travel and gather onsite evidence, review findings and draft, address prepublication quality issues, authorize and publish |
| market_state | Non-market public education administration delivered through regulator inspection and reporting |

CPC 91121 includes the public administration of school inspection. The teaching observed during the visit belongs to the education services classified in Division 92. General education policy, school operations and monitoring without a qualifying full inspection are broader or different services than this category boundary.

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Perform the declared statutory full onsite school inspection and publish the legally authorized final report. |
| How much | One complete inspection case for one statutory school identity with one first official public release. |
| How well | Record applicable authority and framework, statutory premises coverage and scope of evaluated domains, completed onsite evidence, quality clearance and accessible official report. Any inspection outcome can qualify if these conditions are met. |
| How long or cycle | From the case-specific authorization or planning assignment through the first available final report on the official public channel. Include physical preparation before the visit and any documented same-case return. |
| reference_flow_link | `first_public_report` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | First published statutory full primary school inspection report service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | competent regulator and jurisdiction; statutory remit and applied procedure version; school identity and state-funded primary status; inspected premises and coverage; inspection case key and route of initiation; conversion or suspension status and continuity; visit dates and inspector coverage; required evidence domains and report quality clearance; official first release time and artifact key; provider and inspection-induced school work scope; actual travel and site operating windows |

Declare the qualifiers in the foreground case ledger or normalized dataset metadata. Preserve the case-to-school and report link across prior, converted and repeat visits. Where approval and official publication differ in time, the release log fixes the end of the case.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| report_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count a unique completed full inspection case and its first approved public report once. Record the observed case key, site list, first release ID and dates. The report is one service outcome even if it has several components or language formats. |
| case_resource_basis | applicable physical exchanges | Exchange property | Per exchange | Collect case-specific resource records by physical numerator unit. Assign direct and shared quantities to the same eligible case set before dividing by first published reports. Inspector-days and evaluated pupil counts are qualitative or workload descriptors. |
| route_split | case mix | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Report direct and converted full inspections separately within any mixed cohort, with each linked activity counted once. A separate monitoring visit, duplicate report format, school notification or draft does not create a full-inspection item. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A particular school and lawful inspectorate task are scheduled or assigned, with existing education records available as inputs. Where a precursor visit was formally converted into the full case, include documented precursor work consumed by that same full case. |
| starting_condition_role | foreground_start |
| product_classification_scope | Public statutory inspection of a state-funded primary school and first regulatory report. Teaching, school management activity outside the inspection and broader inspection types have their own scope. |
| recursive_input_rule | Reuse earlier inspection reports or school records for the new case as existing information. Count actual retrieval and review. Prior independently delivered inspection production remains allocated to its original case, and reused historical files are not fresh physical stock. |
| upstream_dataset_requirement | Match region and route for travel, lodging, office and school operational increments, materials, ICT, asset production and treatment. Identify any transport or supplier use aggregates that include operational or embodied burdens. |
| disclosure | Record inspectorate authority, school remit and premises, case conversion or cancellation links, announced or unannounced mode, external party scope and first-regulator-publication gate. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_scope | Inspection-induced scope | Include scheduling conflict checks, desktop risk and context review, school notification and necessary questionnaires or evidence access, travel, onsite observation and interviews, safeguarding and evidence records, grading and feedback, moderation, required factual checks, and secure digital staging through actual first official public release. Authority-directed prepublication rework and any case-specific translation or accessibility production needed for that release are in scope. | ofsted-school-guide-2026, ofsted-school-info-2026 |
| b_school_counterfactual | School-side increment | Observing a lesson, accessing routine attendance records or using an already operating corridor creates no claim on the ordinary educational activity. Count school-side physical changes directly required by the inspection, including a dedicated room opened, incremental after-hours heating, newly printed evidence, special transfer or attributable device use. Show the ordinary school baseline and reason for excluding it. School staff time supports allocating increments when a causal driver can be shown. Do not inventory pupils, staff hours or regular tuition as products. | un-cpc3-2025, ofsted-school-guide-2026, ec-pef-2021 |
| b_continuity | Deferral, suspension and conversion | Record preparatory work and missed or aborted travel under the assigned case even if a visit fails. A deferred or suspended inspection counts zero until the regulator completes the same case and publishes the final full report. For a documented same-case conversion or continuation, add original and repeat work attributed to the full remit once, including associated trips. A separate previously published monitoring case or later standalone reinspection receives its own ledger and no item here. Permanently cancelled or abandoned cases retain their consumed resources in separate zero-output records. Do not transfer such resources to unrelated inspections or claim that cancelled means no work. | ofsted-school-guide-2026, ofsted-school-info-2026, ofsted-barrow-report-2026, ofsted-barrow-register-2026 |
| b_release | Publication boundary | Distinguish verbal feedback, the draft, dispatch of the final report to the school and the regulator’s first official public release. Count only the last event, supported by the public register or equivalent official channel. Include publication-specific hosting, format checks and case-required transfer through that event. The school’s independent redistribution, audience downloads after release, archives and later regulatory enforcement are outside the boundary. In a model of a route with school actions before that event, count only work necessary to the authority’s first report. | ofsted-school-info-2026, ofsted-kells-register-2026 |
| b_physical | Providers and additional exchanges | Include physical work performed by authorized contracted inspectors, interpreters or third parties if contracted or otherwise needed for the case. Check actual travel, lodging, electrical and thermal utilities, equipment, digital hosting, record media, water and disposal. Add missing present exchanges as one row per actual mode, utility, material, treatment or emission species. Separate direct emissions from already included supplier combustion and identify the receiving compartment. | ofsted-school-guide-2026, ofsted-accounts-2026, itu-l1410-2024 |

## 6. Process Inventory Structure

Record physically attributable resources under the inspection case that caused them. Use separate rows for different travel services and actual direct fuels where applicable. When a school contribution follows its usual timetable and supply pattern, document baseline treatment before any use allocation. Tag preparatory, on-site, review and release activity separately even when their coverage shares the same meter or service provider.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| prepare | Authorize and prepare the inspection case | required | Regulator case allocation, scope and logistical preparation | foreground_production | per reference flow |
| journey | Travel and stay for field inspection | conditional | Any inspection-induced journeys or hotel stays for inspection participants | foreground_production | per reference flow |
| observe | Gather and deliberate onsite evidence | required | Statutory premises visits, meetings, observation, and inspection-induced support | foreground_production | per reference flow |
| reconcile | Write findings and obtain approval | required | Paper or electronic processing, evidence retention through authorization, review and factual corrections | foreground_production | per reference flow |
| release | Stage and first publicly release the report | required | Produce public artifact, verify access and reconcile first release identity | foreground_production | per reference flow |
| support | Assign inspectorate facilities and long-lived assets | required | Record qualifying shared premises, host or asset stock if relevant | foreground_production | per reference flow |

### Process: Authorize and prepare the inspection case (`prepare`)

#### Inputs

##### Product flows

###### Grid electricity (`desk_grid`)

Track desktop evidence checking, risk planning, inspector coordination and notification endpoints. Include actual agency and home-office device activity.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from `cp_ict`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_ict`
- Sources: `ofsted-school-guide-2026`
- Range: Provisional endpoint-mode energy screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: .015
  - Upper: .15
  - Unit: kWh/h
  - Basis: Per active device-hour for an inspection planning endpoint with one display. The screen assumes 15–150 W across the assumed notebook and desktop modes. Multiply by observed hours of each device and replace with matched plug measurements or calibrated mode readings. Treat room HVAC, charging counted at another meter and standby separately.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Telephone voice connection service (`notice_voice`)

Record connected contact and planning call time, including attempts consuming network activity where attributable. Provider coverage determines telephony inputs.

- Selected flow: Telephone voice connection service
- Flow property / unit: Time / min
- Amount rule: Attributable quantity per reference flow from `cp_ict`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_ict`
- Sources: `ofsted-school-guide-2026`

###### Internet data transmission service (`case_data_transfer`)

Where distinct from bundled hosting, use attributable pre-visit document and survey data exchanges and provider region. Separate actual content transmission from hosting and storage capacity.

- Selected flow: Internet data transmission service
- Flow property / unit: Data amount / GB
- Amount rule: Attributable quantity per reference flow from `cp_ict`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_ict`
- Sources: `ofsted-school-guide-2026`, `itu-l1410-2024`

### Process: Travel and stay for field inspection (`journey`)

#### Inputs

##### Product flows

###### Passenger railway transport (`rail_journey`)

Model actual inspector train segments, stations, round trips and class if relevant. Allocate remaining shared travel by logged itinerary and use purpose.

- Selected flow: Passenger railway transport
- Flow property / unit: Transport service / passenger-km
- Amount rule: Attributable quantity per reference flow from `cp_trip`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_trip`
- Sources: `ofsted-accounts-2026`

###### Passenger car transport (`car_journey`)

Use actual mileage and occupancy with a compatible car transport process. Include drop-off and deadhead segments if part of service inventory. Separate goods or in-house fuel-based modelling when the selected car product does not cover that service.

- Selected flow: Passenger car transport
- Flow property / unit: Transport service / passenger-km
- Amount rule: Attributable quantity per reference flow from `cp_trip`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_trip`
- Sources: `ofsted-accounts-2026`

###### Scheduled bus passenger transport (`bus_journey`)

Use actual stop-to-stop distance for local bus access included in the inspection case. Keep rail and local access separate.

- Selected flow: Scheduled bus passenger transport
- Flow property / unit: Transport service / passenger-km
- Amount rule: Attributable quantity per reference flow from `cp_trip`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_trip`
- Sources: `ec-pef-2021`

###### Commercial passenger air transport (`air_journey`)

If an actual case required a flight, use ticketed segment distance and passenger class that match the chosen carrier inventory. Do not assign a flight from agency totals.

- Selected flow: Commercial passenger air transport
- Flow property / unit: Transport service / passenger-km
- Amount rule: Attributable quantity per reference flow from `cp_trip`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_trip`
- Sources: `ofsted-accounts-2026`

###### Hotel room accommodation service (`hotel_stay`)

Record actually occupied inspection-associated room-nights by property region and service coverage. Separate visits without overnight stay and any personal extension.

- Selected flow: Hotel room accommodation service
- Flow property / unit: Room-night / room-night
- Amount rule: Attributable quantity per reference flow from `cp_trip`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_trip`
- Sources: `ofsted-accounts-2026`

### Process: Gather and deliberate onsite evidence (`observe`)

#### Inputs

##### Product flows

###### Grid electricity (`field_grid`)

Collect actual charging or direct use of inspector field devices used for notes, surveys and meetings. Distinguish school meter inputs from elsewhere and remove any overlap with room loads.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from `cp_site`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_site`
- Sources: `ofsted-school-guide-2026`, `ofsted-school-info-2026`
- Range: Provisional endpoint-mode energy screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: .006
  - Upper: .07
  - Unit: kWh/h
  - Basis: Per active device-hour for one portable notes device or notebook, measured at its charger input. The screen assumes a 6–70 W average AC draw over a verified charging or plugged-use interval. Multiply by observed hours of each device and replace with matched plug measurements or calibrated mode readings. Treat room HVAC, charging counted at another meter and standby separately.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Grid electricity (`site_grid_increment`)

For inspection-only room or equipment use, compare dedicated or inspection-induced use to the documented normal school schedule before assigning site electricity. Do not count all school metered load in which inspections are embedded.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from `cp_site`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_site`
- Sources: `ec-pef-2021`

###### Purchased district heating (`site_heat_increment`)

Where actual incremental purchased heating can be separated, use interval measurements or a supported thermal zone model. If school heat comes from another carrier, model that carrier separately.

- Selected flow: Purchased district heating
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity per reference flow from `cp_site`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_site`
- Sources: `ec-pef-2021`

###### Potable tap water (`site_tap_water`)

Record only actually attributable inspection room and participant sanitation or drinking-water draw using isolated or supported quantity evidence. Ordinary pupil use remains school baseline.

- Selected flow: Potable tap water
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity per reference flow from `cp_site`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_site`
- Sources: `ofsted-accounts-2026`

###### Hosted videoconferencing service (`interpretation_video`)

If remote interpretation or evidence discussion supports the onsite case, retain actual session capacity-time matched to the provider functional unit. Record actual onsite interpretation work through its physical inputs and travel if present.

- Selected flow: Hosted videoconferencing service
- Flow property / unit: Time / participant-h
- Amount rule: Attributable quantity per reference flow from `cp_ict`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_ict`
- Sources: `ofsted-school-guide-2026`, `itu-l1410-2024`

###### Uncoated printing paper (`inspection_paper`)

Count actual newly printed inspection packs or field note paper, including attributable discarded sheets. Ordinary classroom handouts and already existing school records are excluded. Use the specified at-plant product for compatible uncoated copy stock and record delivery only for stages outside that product boundary. Identify other stock separately by its grade.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from `cp_material`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_material`
- Sources: `ofsted-school-info-2026`, `ofsted-accounts-2026`

###### Black laser printer toner (`inspection_toner`)

If actual new printing uses black toner, derive consumed mass from cartridge or service records and match print job evidence. Use separate cards for other inks or toners.

- Selected flow: Black laser printer toner
- Flow property / unit: Mass / kg
- Amount rule: Use the consumed black toner mass shown in cartridge or service records. For a shared cartridge allocate its observed consumption by inspection print-job sides with comparable coverage, including reprints, and divide by eligible first reports.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_material`
- Sources:

#### Outputs

##### Waste flows

###### Waste inspection note paper (`secure_record_waste`)

When paper records or copies are destroyed during the case, retain physical mass and qualified secure waste service scope. Future statutory archive treatment is outside the case operation through public release.

- Selected flow: Waste inspection note paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from `cp_material`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_material`
- Sources: `ofsted-school-info-2026`
- Range: Provisional sheet-mass conversion screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00436
  - Upper: 0.00624
  - Unit: kg/sheet
  - Basis: Per counted dry A4 uncoated office sheet (whole-sheet equivalent for documented offcuts). The provisional grade span is 70–100 g/m² over 0.210 × 0.297 m, yielding 4.36–6.24 g per sheet after outward rounding. Quantify other formats, retained outputs and tare separately and prefer net weighed mass or actual paper specification.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


### Process: Write findings and obtain approval (`reconcile`)

#### Inputs

##### Product flows

###### Grid electricity (`analysis_grid`)

Meter or attribute regulator and contractor endpoints used for report writing, grade consistency checks, complaint-related prepublication quality review and clearance. Include real corrections.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from `cp_ict`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_ict`
- Sources: `ofsted-school-guide-2026`, `ofsted-school-info-2026`
- Range: Provisional endpoint-mode energy screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: .015
  - Upper: .15
  - Unit: kWh/h
  - Basis: Per active device-hour for one report-drafting endpoint with one display. The screen assumes 15–150 W for the endpoint across editing and reviewing. Multiply by observed hours of each device and replace with matched plug measurements or calibrated mode readings. Treat room HVAC, charging counted at another meter and standby separately.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Managed data storage service (`secure_case_storage`)

Allocate bounded protected evidence and moderation copies through release. Verify whether the provider pool covers replica storage, backup, power and hardware.

- Selected flow: Managed data storage service
- Flow property / unit: Capacity-time / GB-h
- Amount rule: Attributable quantity per reference flow from `cp_ict`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_ict`
- Sources: `ofsted-school-info-2026`, `itu-l1410-2024`

###### Managed virtual CPU computing service (`assessment_compute`)

If independently modelled, attribute case preparation, evidence indexing or report rendering tasks through attributable job workload with a verified service inventory. Keep support and replication boundaries distinct.

- Selected flow: Managed virtual CPU computing service
- Flow property / unit: Time / vCPU-h
- Amount rule: Attributable quantity per reference flow from `cp_ict`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_ict`
- Sources: `itu-l1410-2024`

### Process: Stage and first publicly release the report (`release`)

#### Inputs

##### Product flows

###### Internet data transmission service (`publication_transfer`)

Use staging and first official public-access verification transfers, with provider-bound network activities matched once. School distribution unrelated to producing the official first report and subsequent reader downloads do not enter.

- Selected flow: Internet data transmission service
- Flow property / unit: Data amount / GB
- Amount rule: Attributable quantity per reference flow from `cp_ict`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_ict`
- Sources: `ofsted-school-info-2026`, `itu-l1410-2024`

#### Outputs

##### Product flows

###### First published statutory full primary school inspection report service (`first_public_report`)

The published report is the delivery evidence for one completed full inspection of one identified school. One converted case with a second visit and one final report is still one output.

- Selected flow: First published statutory full primary school inspection report service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: `fixed_value`
- Specificity: `product_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Collection protocol: `cp_case`
- Sources: `ofsted-kells-report-2026`, `ofsted-kells-register-2026`, `ofsted-barrow-report-2026`, `ofsted-barrow-register-2026`

### Process: Assign inspectorate facilities and long-lived assets (`support`)

#### Inputs

##### Product flows

###### Grid electricity (`office_grid`)

Allocate residual office grid use after removing direct device and bundled loads. Use evidenced zone occupation and causal common loads rather than evenly spreading the agency total by all inspections.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from `cp_facility`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_facility`
- Sources: `ofsted-accounts-2026`, `ec-pef-2021`
- Range: Residual meter reconciliation for the assigned electricity share
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Attributed residual kWh for shared inspectorate office locations at the time recorded for the inspection cohort divided by independently metered parent kWh less all directly assigned kWh on the same meter, boundary and intervals. The divisor must be positive. Preserve unassigned uses and check that every allocation and remainder closes within meter uncertainty before adding separately metered loads.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `ec-pef-2021`


###### Pipeline natural gas (`office_gas`)

Where a dedicated foreground gas meter serves the inspectorate office, identify gas metering and allocated actual use. If the landlord supplies heat as an included service, use the compatible heat or room inventory instead and include no duplicate gas. Use the specified pipeline gas when the supplier matches the handover boundary. Record its volume reference temperature, pressure, composition, calorific value and density and verify that the inventory and supply profile share the same conditions.

- Selected flow: Natural gas, gaseous `4f19ca0e-7b3b-11dd-ad8b-0800200c9a66`
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity per reference flow from `cp_facility`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_facility`
- Sources: `ofsted-accounts-2026`

###### Potable tap water (`office_tap_water`)

Where disaggregated, allocate measured office water attributable to regulator case work using verified occupancy or potable supply submeter. Distinguish separately metered school water from inspectorate premises.

- Selected flow: Potable tap water
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity per reference flow from `cp_facility`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_facility`
- Sources: `ofsted-accounts-2026`
- Range: Provisional sanitary fixture water screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.0045
  - Upper: 0.012
  - Unit: m³/visit
  - Basis: Per sanitation visit using one flush and one handwash at conventional plumbed fixtures in the regulator office in the inspection inventory. For screening, assume 4–9 L per flush plus 0.5–3 L of basin draw. Multiply by recorded attributable fixture uses and sum separate cleaning and drinking water. Use measured fixture volumes in preference to this provisional range.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Laptop computer (`laptop_share`)

Attribute inspector and analyst endpoint embodied share using documented equivalent assets and a full life of active or reserved service, as appropriate. Record pre-release cases, separate research and unrelated duties in the lifetime driver.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Attributable quantity per reference flow from `cp_asset`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset`
- Sources: `itu-l1410-2024`, `ec-pef-2021`

###### Office building (`office_stock_share`)

If material and not included in leased premises service, use a complete building lifetime with delivered area distinguished from its occupancy-time driver. For school premises, allocate a dedicated inspection-provisioned facility only when identifiable and material.

- Selected flow: Office building
- Flow property / unit: Area / m2
- Amount rule: Attributable quantity per reference flow from `cp_asset`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset`
- Sources: `ec-pef-2021`

###### Rack server (`host_stock_share`)

For disaggregated case hosting hardware, reconcile attributable workload capacity over the complete server life and exclude separately bundled provider hardware.

- Selected flow: Rack server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Attributable quantity per reference flow from `cp_asset`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset`
- Sources: `itu-l1410-2024`

#### Outputs

##### Waste flows

###### Discarded laptop computer (`retired_laptop`)

If the treatment is modelled as an explicit asset share, use actual asset disposition mass and traceable recycling or other treatment. Link it once across the complete stock ledger.

- Selected flow: Discarded laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from `cp_asset`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset`
- Sources: `ofsted-accounts-2026`, `itu-l1410-2024`

##### Elementary flows

###### Carbon dioxide, fossil (`office_fossil_co2`)

For actually controlled and separately represented natural gas combustion, obtain fossil carbon dioxide mass using the matching gas specification, quantity, factor and compartment, or actual monitoring. Foreground supplier coverage must exclude equivalent combustion to avoid counting it twice. Use the listed exchange for emissions to air when the inventory supports no finer receiving compartment. Where the actual release environment supports a finer air compartment, use the corresponding verified fossil CO₂ exchange. Reconcile the other material combustion species to the complete combustion inventory.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from `cp_facility`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_facility`
- Sources: `epa-ghg-hub-2024`
- Range: IPCC Tier 1 CO₂ factor uncertainty for natural gas
  - Range role: Uncertainty range (`uncertainty_range`)
  - Lower: 54300
  - Upper: 58300
  - Unit: kg/TJ
  - Basis: Per TJ of net calorific fuel input for the matching IPCC commercial/institutional stationary combustion category (natural gas, Table 2.4). Convert measured fuel energy to TJ on the same net calorific basis. Use matched direct measurements or equipment-specific factors when available. For fossil-specific flows isolate the documented fossil fuel portion and account for other shares separately.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-2006`


## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_episode | One case and report components | Trace case-specific resource use to the official case and school identity before any shared division. Several visits, school sites on the same inspection mandate, quality cycles, formats and translations of one report are constituent activities. A monitoring visit previously treated as a standalone activity remains in its own account. Formally converted precursor and continuation work on the same complete full inspection is assigned once to the resulting full case. | ofsted-school-guide-2026, ofsted-barrow-report-2026, ec-pef-2021 |
| a_multischool | Journeys across schools | Assign dedicated legs and hotel stays to their cause, including a return visit and unsuccessful travel that occurred. For an itinerary serving several schools or official services, partition shared distances by actual legs and the case purposes that caused them. Document a reproducible physical allocation for common segments, apply the same assignment to paired return legs and align hotel-night attribution with actual trip purpose. Reconcile all shares including out-of-scope purposes to the full itinerary. Passenger-distance is counted once under the chosen provider unit. | ofsted-accounts-2026, ec-pef-2021 |
| a_context | School increments and inspection location | Isolate case-induced room and equipment changes first. For shared school rooms, compare against a matched normal timetable, zone and metering boundary. Allocate a measured increment using supported occupied area-time or device use, if causal. Use the normal school asset only if a separately supported inspection-provisioned share is material. If ordinary school operation and incremental inspection activity cannot be distinguished, report an unresolved coverage gap with sensitivity. | ec-pef-2021 |
| a_shared_work | Shared inspectorate or external support | Divide residual tracked premises, digital platforms and office support by demonstrable physical drivers after removing direct metered or contracted services. Use matches such as meter zone area-time, tagged host job power and time, actual network traffic where it drives demand, or documented device activity. Full denominators include other school cases, abandoned/unclosed cases, unrelated administrative purposes and any separate research that used the pool. Keep their shares outside the completed cases ledger. | itu-l1410-2024, ec-pef-2021 |
| a_lifetime | Capital use and disposal | For material cases, assign the appropriate fraction of long-lived laptops, report servers and premises stock to the case. Measure the case driver and the equivalent asset’s total complete lifetime driver with actual and justified forecast uses. Document occupied or reserved capacity, unallocated stock or idle duty, and all other uses. Close case, other-use, future and residual shares to the asset total, including maintenance and case-apportioned treatment only once. Disclose asset vintage and test life and utilization assumptions. | itu-l1410-2024, ec-pef-2021 |
| a_outcome | Inspection findings and external data use | Report grades and statutory findings describe service scope and never determine physical burden allocation. Do not apply credits for observed educational benefits or funded improvements. If the authority also carries out a distinct research activity, assign its directly traceable resources separately while retaining its share in any common pool that it used. | ofsted-school-info-2026, ec-pef-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_case | release | Case and authorized release identification | case register and public artifact | case key, school identifier and status, sites, original and converted authority, attempted and completed dates, support scope, safeguarding suspension or cancellations, final clearance and public timestamp/identifier | Reconcile dated activity, clearance and public register with one final artifact. Maintain traceable separate keys for independently delivered monitoring and post-gate cases. Keep completed, deferred, abandoned and converted case statuses with associated effort and no duplicated rows. | item | Each case close and status change | authorization through actually available first public report | all competent regulator and school identity registers | per reference flow | authority, clearance and public register link |
| cp_ict | prepare | Endpoint, portal and public release ICT | meter, device or service activity logs | case tags, stage times, endpoint mode load, measured call duration, served data transfer points, cloud locations and meters, host job unit, storage duration and replica, supplier coverage, processing retries | Use separable circuit or device metering for endpoint power. Match provider usage logs, agreed units and case tags for hosted portal, quality checking and staging. Collect remote versus in-person support and actual duplicate transfers without conflating GB with power. | kWh, min, GB, GB-h, vCPU-h, participant-h | Per stage, meter window and provider event | preparation through public first-release verification | regulator, authorized remote endpoint and service provider sites | per reference flow | meter validation and provider boundary/usage logs |
| cp_trip | journey | Field mobility and hotel stays | itinerary receipts and actual activity | case and leg key, stop, modes, distance or actual itinerary, traveller and occupancy, vehicle or class, purpose, other sites, cancellations and material use despite cancellation, hotel nights and covered services | Collect completed segments and room records, match supplier service units and include unsuccessful trips actually made. Record allocated shares from hosted or inspector contractor travel by case relationship, avoiding overlap or use of financial reimbursement as activity. | passenger-km, room-night | Each itinerary and visit | initial travel through case completion including authorised repeat visits | all route locations, hotels and authorized personnel | per reference flow | case travel ledger with full itinerary and share reconciliation |
| cp_site | observe | Dedicated school operational increments | zone counters and matching baseline | case and school, zone, day and time, timetable, device register, room zone and occupancy, direct meter input, actual and normal load, context for matching day, weather, occupancy and any claimed shared use | Use dedicated meter readings or before/after comparison for comparable operating conditions, supported by observed extra use or device power-time. Separate inspector equipment, school baseline and newly activated zones or altered hours. Check that an apparent negative increment is not an unrelated baseline shift. | kWh, MJ, m3 | Per visit, meter or measurement interval | pre-visit activation and all documented inspection site activity | inspected premises and case-dependent support rooms | per reference flow | matched typical-operation comparison or dedicated measurements |
| cp_material | observe | Inspection-specific print and treatment | issued stock and waste evidence | supplier, fresh paper dimensions or weight, prints and retries, toner use and grade, case and printing location, waste mass, handler, treatment and date | Use actual event-issued consumables, identifying reused versus newly produced documents. Link genuine secure treatment when it occurs within the foreground window. Do not publish protected inspection evidence as activity data. | kg | Per material batch or disposition | preparation through first public report | inspectorate and schools’ incremental operations and waste handler | per reference flow | dated issue records and documented handling |
| cp_facility | support | Inspectorate offices and shared utilities | utility meters, supply and occupancy logs | meter and ownership, region and period, direct debits or landlord load coverage, shared zone occupancy, thermal carriers, potable use, fuel specification and matching factor if applicable | Reconcile lease utility boundaries and direct or borrowed-site amounts before assigning any residuals. Use measured zone load and supported occupied area-time or driver. For separately modelled combustion retain approved factor provenance, numerator units, composition and applicable year. | kWh, m3, MJ, kg | Meter or supplier interval | full, truncated or concurrent case windows matched to utilities | inspectorate sites, leased rooms and separate provider pools | per reference flow | meter and contract boundaries with full user pool |
| cp_asset | support | Lifetime equipment and property records | asset register, activity and retirement records | asset and identification, stock quantity and manufacture, remaining life and real historic drivers, repair/replacement and retirement, reserved/idle use, outside service procedures and provider stock scope | Group equivalent assets with documented stock units and driver definitions. Calibrate observed use from case logs and lifetime assumptions from inventories, retirement or support contracts. Allocate actual and future shares across all services and maintain a verified residual ledger. | item, m2, h, kg | Lifecycle changes and case closure | complete lifetime associated with actual case activity | owned, leased or disaggregated agency and vendor assets | per reference flow | traceable asset, disposition and reconciled shares |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| case_normalize | all inventory rows | Sum attributable physical quantities for eligible full inspections in the same case cohort and divide by its positive count of unique first published reports. Include completed same-case continuation and necessary prepublication work in each numerator; hold unclosed or separate zero-output effort outside this numerator. | cp_case, cp_ict, cp_trip, cp_site, cp_material, cp_facility, cp_asset | physical exchange per report service | ofsted-school-info-2026, ec-pef-2021 |
| site_increment | inspection-induced site use | Use dedicated metering for work solely induced by the inspection. In shared zones compare the use with an evidenced like-for-like ordinary school baseline, with weather, opening hours and occupancy controlled where relevant. Reject unsupported or negative differences. Use only demonstrated increments and avoid double-counting separately metered equipment or ancillary operations. | cp_site, cp_ict | attributable school resource quantity | ec-pef-2021 |
| pool_share | shared resource pools | Deduct direct traced quantities first. Multiply the positive or zero residual by the case’s matched driver divided by the positive total driver of every use of that same pool, including open, cancelled and other work. Sum allocated and explicitly outside portions to the actual pool quantity. | cp_ict, cp_trip, cp_site, cp_facility | allocated residual activity | itu-l1410-2024, ec-pef-2021 |
| asset_share | laptop_share, office_stock_share, host_stock_share, retired_laptop | Multiply reference asset stock or treatment quantity by the case’s evidenced driver share of complete lifetime use or justified reserved capacity over complete life. Require reconciled historic, current, future and remaining shares. Link the same treatment only once even when a purchased asset process already includes treatment. | cp_asset | case-assigned stock or treatment share | itu-l1410-2024, ec-pef-2021 |
| gas_exhaust | office_fossil_co2 | Where actual separately accounted foreground combustion applies, multiply the assigned natural gas quantity by a traceable matching factor in compatible units, or use valid direct measurements. Preserve the factor’s fuel composition, date, receiving compartment and operator scope and exclude combustion already covered by supplied heat. | cp_facility | direct fossil carbon dioxide mass | epa-ghg-hub-2024 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_case | Status and published artifacts | Confirm case, statutory scope, school, appropriate route, covered sites, date and report link, and attach those to a redacted inspection ledger. Validate resources and phase boundaries for converted or partially completed work one activity at a time. | Public register and inspected-case activity summary |
| q_data | Resource evidence and data uncertainty | Avoid resource values derived from institutional annual totals without a matched physical allocation. Preserve units, route, geography, scope and actual metering or assumptions. Test material uncertainty in trip sharing, school baseline, provider coverage, unrecorded timing and use of capital stock. | Receipts, matched activity records and documented sensitivity |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_gate | Eligible output | Reject a reference report without one authoritative case key, public state-funded primary school identity, complete onsite full-inspection mandate, release clearance or independently verifiable public publication. Reject duplicate case keys, pages/versions as outputs, standalone monitoring and isolated orientations. A full report with adverse findings can count if procedurally complete. | un-cpc3-2025, ofsted-school-guide-2026, ofsted-school-info-2026 |
| v_failed_and_renewed | Deferred, interrupted or renewed work | Require original and continuation links for a converted or suspended case. Missing publication leaves zero observed qualifying items and no denominator for that open ledger. Document cancelled or superseded resources, exclude them from unrelated case numerators and keep every actual contributing shared use in the appropriate total driver. Later statutory inspection after publication uses a separate eligible case only if it independently meets the full scope and release gate. | ofsted-school-guide-2026, ofsted-barrow-report-2026, ofsted-barrow-register-2026 |
| v_basis | Physical and supplier coverage | Reject negative or nonfinite quantities, invalid shared driver totals, gaps in the physical case ledger, duplicated supplier scope and lifetime shares above the original asset amount. Document genuine absence rather than setting missing increments to zero. Do not claim complete coverage where material provider or primary evidence is unavailable. | itu-l1410-2024, ec-pef-2021 |
| v_privacy | Evidence handling | Use school-level public records, case counters and redacted resource evidence. Do not include pupil-level information, secure safeguarding records, original witness interviews or staff identities in the LCA foreground package. Confirm that the official artifact is already public before recording it as such. | ofsted-school-info-2026 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset or background_dataset for the statutory inspection and report service |
| downstream_use | Represent inspection-related administration in studies where school type, legal route and case/gate coverage match. |
| allowed_use | Use the declared state-funded primary school case or a properly normalized and disclosed cohort by matching authority, full-inspection route, school scope and travel intensity. |
| excluded_use | Do not proxy teaching, pupil outcomes, childcare, a school’s operational footprint, standalone monitoring, the unknown effort of another regulator or other school phase. |
| required_metadata | Declare all reference qualifiers and first-release evidence, direct or converted route, dates, physical coverage, third-party scope, excluded baseline records and upstream matches. |
| required_quality_disclosure | Disclose allocation method, material coverage and supplier overlap checks, evidence gaps, sensitivity and privacy limits. |
| update_trigger | Reassess on changes in statutory inspection authority, route, publication procedure, school-side work, provider resource boundary, journey patterns or equipment and premises stock. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, §91121 and Division 92](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Public school inspection and distinction from provision of education |
| ofsted-school-guide-2026 | official_guidance | [Ofsted School inspection operating guide for inspectors, for inspections from 7 September 2026](https://www.gov.uk/government/publications/school-inspection-toolkit-operating-guide-and-information/school-inspection-operating-guide-for-inspectors-for-use-from-september-2026) | Case planning, evidence and visits, suspension, onsite feedback, grading and report drafting |
| ofsted-school-info-2026 | official_guidance | [Ofsted Inspection information for state-funded schools, for inspections from 7 September 2026](https://www.gov.uk/government/publications/school-inspection-toolkit-operating-guide-and-information/inspection-information-for-state-funded-schools-for-use-from-september-2026) | Full and monitoring inspection routes, moderation and publication gate, secure data handling |
| ofsted-kells-report-2026 | official_guidance | [Ofsted Kells Lane Primary School inspection report, October 2026, About this inspection](https://files.ofsted.gov.uk/v1/file/50318827) | Observed direct statutory full inspection and onsite dates |
| ofsted-kells-register-2026 | official_guidance | [Ofsted Kells Lane Primary School register entry, report published 24 November 2026](https://reports.ofsted.gov.uk/provider/21/131106) | Observed public release date for the direct full inspection |
| ofsted-barrow-report-2026 | official_guidance | [Ofsted Barrow CofE Primary School inspection report, October 2026, About this inspection](https://files.ofsted.gov.uk/v1/file/50318729) | Observed conversion and onsite return to complete full inspection |
| ofsted-barrow-register-2026 | official_guidance | [Ofsted Barrow CofE Primary School register entry, full report published 23 November 2026](https://reports.ofsted.gov.uk/provider/21/111270) | Observed release date and distinction from separately reported monitoring |
| ofsted-accounts-2026 | official_guidance | [Ofsted Annual Report and Accounts 2025–26, Sustainability report and Appendix D](https://assets.publishing.service.gov.uk/media/6a7ae44d0a700895e2d7a07f/Ofsted_Annual_Report_and_Accounts_25_26_Accessible.pdf) | Institutional resource pools, travel modes, utilities, waste and ICT; no case-level quantities |
| itu-l1410-2024 | standard | [ITU-T L.1410, November 2024, §§7.1.5, 7.2.3.5 and 7.3.3.9](https://www.itu.int/rec/T-REC-L.1410-202411-I/en) | ICT boundaries, asset life and physically justified allocation |
| ec-pef-2021 | official_guidance | [European Commission Recommendation (EU) 2021/2279, Annex I §§4.4.3, 4.4.4 and 4.5](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230) | Transport parameters, capital goods relevance, subdivision and physical allocation |
| epa-ghg-hub-2024 | method_factor | [U.S. EPA Emission Factors for Greenhouse Gas Inventories, 5 June 2024](https://www.epa.gov/system/files/documents/2024-02/ghg-emission-factors-hub-2024.pdf) | Table 1 illustrates stationary-combustion gas-specific factors and their fuel or higher-heating-value basis. Select a factor for the actual jurisdiction, fuel blend, equipment and period. Report fossil CO₂ by mass and retain the underlying source and conversions. |
| `ipcc-energy-2006` | method_factor | IPCC 2006 Guidelines for National Greenhouse Gas Inventories, Volume 2 Energy, Tables 2.4 and 3.2.1. [Preserved full-volume copy](https://beta.ghg.inergy.vn/upload/others/2025/03/27/Vol%202%20-%20IPCC%202006%20-%20Energy%20-%20B%E1%BA%A3n%20%C4%91%E1%BA%A7y%20%C4%91%E1%BB%A7-ed024a64-eec2-4c39-a541-15fe744889cd.pdf) | Published Tier 1 factor uncertainties for applicable fuel classes on a net calorific basis. The factor intervals are per unit of fuel energy. |
