---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.government-services-to-research-and-development
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Public research grant peer-panel assessment and funding decision

## 1. Scope and Applicability

This PCR covers competitive assessment of a full research-project grant proposal by a government research funding office, with an external peer panel and a first authorized award or decline notification. It includes reviewers acting for the office, whether they serve at a venue or remotely. A separate ad hoc review before a panel is included when commissioned. Identify the funding instrument, decision branch and panel mode for each case.

NSF’s Proposal & Award Policies & Procedures Guide 24-1 documents program receipt, merit review, funding recommendation and distinct decision authority. Its FY 2023 Merit Review Digest records real award and decline dispositions and panel review routes. Those records establish an operating example and do not measure resources for a representative decision.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.government-services-to-research-and-development |
| classification_refs | CPC 3.0 91114, narrower correspondence for public research project grant decisions after peer-panel review |
| covered_products | Government funding office assessment of eligible full competitive research project grant proposals through external peer panel to initial decision notification |
| excluded_products | Applicant drafting, research execution, proposal return without merit review, internal-only or ad hoc-only routing, standalone fellowships, contracts, block funding, reconsideration, award disbursement and post-award monitoring |
| representative_product | First authorized communicated award or substantive decline after completed panel review of one full research project proposal |
| production_route | Intake and screen, recruit reviewers and check conflicts, assess and discuss proposals, document panel summary, authorize determination, and transmit outcome |
| market_state | Non-market public administration delivered to the applicant and issuing programme |

CPC 91114 includes government offices administering research funding. Research performance itself lies in CPC Division 81. Fiscal administration, general government administration and broader planning or statistics describe different outputs from deciding the disposition of a specific research proposal.

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Assess and determine grant eligibility for funding through a public research funder’s competitive external panel route |
| How much | One unique, completed and notified assessment and decision for an eligible full proposal |
| How well | Valid authority and declared eligibility, review and conflict rules were met. The required rationale and review record are complete and the first decision was sent via the authorized channel. |
| How long or cycle | From receipt of the full submission through first authorized notification, including work attributable to recommissioned reviews, rerouted panels and actual pre-decision checks. |
| reference_flow_link | `first_decision` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | First authorized research project grant decision after peer-panel review |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | public funder and grant programme; rules version and instrument; full proposal and initial decision key; proposal receipt and decision communication dates; designated review criteria and conflict controls; panel mode and supplementary review route; review workload and panel docket; authorized outcome and notification method; whether pre-award checks took place; site and travel coverage; provider and ledger boundaries |

Retain the declared qualifiers with the case ledger or the aggregate inventory metadata. Changes to applicant, review or decision records must remain attributable to a stable full-proposal identity. The countable product is one decision service per qualifying case.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| decision_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | A completed case requires one distinct full proposal key, a completed external panel record and an authorized first award or decline communicated through the official channel. Count notices, portal copies and delivery retries under that key once. |
| physical_normalization | applicable inventory | Exchange property | Per exchange | Keep metered energy, actual passenger distance, service activity and materials in their own units. Reconcile allocated physical amounts to the eligible notified decision count. Currency, grant value and honoraria are unsuitable denominators. |
| route_comparability | multiple cases | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Report separate outcome and panel mode strata or disclose the observed stratum counts and resource coverage of an actual mix. Apply the same gate and route in numerator and denominator. A general decision count cannot be an award-only denominator. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A full proposal received by the public funder for a competitive research project grant under an identified solicitation. Existing portal, templates and resources can have allocated burdens. |
| starting_condition_role | foreground_start |
| product_classification_scope | Public research funding administration for proposal assessment and initial decision. Explicitly separate administration from laboratory, engineering or other actual R&D. |
| recursive_input_rule | For a fresh formal application after substantial revision, link only attributable reused work and present work. Prior decision or appeal burdens remain with the original case. Document and assign any review asset or service share once. |
| upstream_dataset_requirement | Link equivalent market inventories for regional power, venue services, transport, accommodation, digital services, materials, asset production and actual treatment. Resolve supplier coverage before adding overlapping operations. |
| disclosure | Declare review mode, certified procedural milestones, notification gate, scope of agency and external work, facilities, travel, hosting, record cutoff and gaps. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_receipt_gate | Case window | Include compliance screening, reviewer selection and conflict handling, external reading and report writing, panel deliberation and summary, programme approval or decline, required pre-award administrative and risk checks, notice transmission and necessary handling or retention up to initial notification. Capture reruns, substitute reviews and failed transmission within that window. | nsf-pappg-2024 |
| b_funder_service | Scope and participants | Include funder staff, actual service providers and convened experts, even if experts are unpaid or perform work at their home institutions. Include only decision-induced travel, accommodation, venue use, ICT and administrative materials. Applicant proposal drafting and unrelated institutional activity are outside the service. Add only case-required applicant attendance or clarification activity performed for the funder’s decision. | nsf-pappg-2024, nsf-peer-panel |
| b_output_gate | Decision state | A substantive programme decline or an adverse pre-award decision is a countable result after the declared panel process if authorized and notified. A recommendation, a return without merit review, a withdrawal, a postponement and an uncommunicated disposition are distinct status records. Exclude appeal, later administration and actual grant-funded project operations. Keep the award amount as optional metadata. | nsf-pappg-2024, nsf-merit-digest-2024 |
| b_open_excluded | Screened, interrupted and renewed submissions | Keep preliminary screens, incomplete submissions and returns without merit review as separate intake records with zero eligible decision items. Retain withdrawal and cancelled-panel work under the actual case, including preparation, travel already taken, failed reviews or abandoned review sessions. Close withdrawn or definitively cancelled cases in a separate zero-output ledger. Keep suspended cases open, with their accrued work attached to the same key for possible later completion. Do not divide any of these separate or open amounts by the eligible decisions of another case cohort or period. A resubmission receives a new decision key only if the authority records a new formal full submission, conducts a qualifying new panel review and issues a first authorized notification under the new key. Corrections to the same case and resending its notice do not count again. Link genuinely reused review material once and retain its original effort under the original case. | nsf-pappg-2024 |
| b_actual | Physical completeness | Screen each physical exchange for on-premises and remote operations, including regional utilities, travel, lodging, outsourced room services, printing, network, platform capacity, hardware, cooling, direct combustion, refrigerants and wastes. Add each material missing row by its exact type and route. Inventory direct emissions only for foreground activities outside included background services. If the model omits a material or supplier stage, record the gap and avoid claiming full coverage. | itu-l1410-2024, ec-pef-2021 |

## 6. Process Inventory Structure

Use separately traceable physical rows. For directly operated vehicles, fuel, charging and elementary exhaust are added from the actual logs by individual fuel or emission species when no purchased transport dataset covers the operation. Add distinct room and hosted electricity, water and refrigerant releases by actual utility, grade, chemical identity and receiving environment where material and disaggregated. Supplier billing values and headcounts must never stand in for physical amounts without a defensible activity model.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| intake | Receive full proposals and verify rule compliance | required | Supplied application and electronic intake or necessary document handling | foreground_production | per reference flow |
| assessment | Commission and complete proposal-level expert review | required | Record reviewer assignment, conflicts, preparatory reads, individual comments and replacement effort | foreground_production | per reference flow |
| panel | Convene peer deliberation and prepare docket-level summaries | required | Panel activity required, with mode-specific endpoints and venue support as used | foreground_production | per reference flow |
| mobility | Move and accommodate participants for panel work | conditional | Include actual panel, site or mandated clarification trips and accommodation where attributable | foreground_production | per reference flow |
| determine | Issue the first authorized decision notice | required | Complete route-specific approval, pre-award due diligence where required and actual secure delivery | foreground_production | per reference flow |
| stock | Account for supporting facilities and durable assets | required | Screen facilities, end-user equipment and hosting assets for material use and reconciled evidence | foreground_production | per reference flow |

### Process: Receive full proposals and verify rule compliance (`intake`)

#### Inputs

##### Product flows

###### Grid electricity (`intake_grid`)

Record agency intake workstation electricity used for electronic receipt, completeness and research-scheme eligibility screening. Use case-linked work intervals to assign separately metered endpoints.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from `cp_power`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_power`
- Sources: `nsf-pappg-2024`
- Range: Provisional endpoint-mode energy screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: .012
  - Upper: .09
  - Unit: kWh/h
  - Basis: Per active device-hour for one agency intake notebook with its internal display. The screen assumes 12–90 W at the plug during receipt and completeness review. Multiply by observed hours of each device and replace with matched plug measurements or calibrated mode readings. Treat room HVAC, charging counted at another meter and standby separately.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Managed application-portal computing service (`portal_hosting`)

Use the provider-confirmed portal compute resource linked to secure intake and case routing. Treat digital storage or networking separately only when the supplier confirms distinct coverage.

- Selected flow: Managed application-portal computing service
- Flow property / unit: Time / vCPU-h
- Amount rule: Attributable quantity per reference flow from `cp_platform`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_platform`
- Sources: `itu-l1410-2024`

###### Managed data storage service (`portal_storage`)

Measure attributable storage capacity-time of the case file through first notice, including required pre-notice duplication when uncovered by a bundled portal. Preserve bytes-versus-capacity, time and provider boundaries.

- Selected flow: Managed data storage service
- Flow property / unit: Capacity-time / GB-h
- Amount rule: Attributable quantity per reference flow from `cp_platform`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_platform`
- Sources: `itu-l1410-2024`

### Process: Commission and complete proposal-level expert review (`assessment`)

#### Inputs

##### Product flows

###### Grid electricity (`reviewer_grid`)

Track expert endpoint use during proposal reading and report preparation, at the agency, institution or residence. Use metered or defensible mode-power and duration evidence while excluding the general household baseline.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from `cp_power`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_power`
- Sources: `nsf-peer-panel`, `itu-l1410-2024`
- Range: Provisional endpoint-mode energy screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: .012
  - Upper: .11
  - Unit: kWh/h
  - Basis: Per active device-hour for one reviewer notebook with up to one separate display. The screen assumes 12–110 W combined depending on the screen in use. Multiply by observed hours of each device and replace with matched plug measurements or calibrated mode readings. Treat room HVAC, charging counted at another meter and standby separately.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Internet data transmission service (`reviewer_data`)

Record project-file transfer and review submission traffic metered or reported by the access/network provider where outside the platform bundle. Work time is a separate allocation driver.

- Selected flow: Internet data transmission service
- Flow property / unit: Data amount / GB
- Amount rule: Attributable quantity per reference flow from `cp_platform`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_platform`
- Sources: `itu-l1410-2024`

###### Uncoated office printing paper (`review_print_paper`)

Use documented mass of materials printed for expert packs, including actual rejected prints. Verify paper grade and exclude generic print quantities when papers stayed digital. Use the specified at-plant product for compatible uncoated copy stock and record delivery only for stages outside that product boundary. Identify other stock separately by its grade.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from `cp_material`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_material`
- Sources: `nsf-peer-panel`

###### Black laser printer toner (`toner`)

If used in printing review materials, attribute actual black toner consumed from cartridge mass records or verified yield matched to the print job. Record other consumables independently.

- Selected flow: Black laser printer toner
- Flow property / unit: Mass / kg
- Amount rule: Use measured toner consumption from cartridge records. Where estimating from yield, multiply the verified consumed toner mass per printed side for the actual cartridge and comparable coverage by the attributed printed sides including reruns. Divide attributed mass by eligible decisions.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_material`
- Sources:
- Range: Provisional black toner yield screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 2e-05
  - Upper: 0.0002
  - Unit: kg/printed side
  - Basis: Provisional monochrome laser screen for ordinary text near the cartridge’s rated coverage, from an assumed net 60–200 g of consumed dry toner over 1,000–3,000 printed sides. Establish actual yield and consumption for the purchased device and case jobs, and include reprints. Eco mode, graphics and unverified coverage need separate calibration.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


#### Outputs

##### Waste flows

###### Waste office paper (`secure_paper_waste`)

Weigh confidential paper transferred for secure destruction within the gate and match treatment evidence. Avoid accounting for confidential papers retained for post-notice management twice.

- Selected flow: Waste office paper
- Flow property / unit: Mass / kg
- Amount rule: Use the net weighed office-paper mass on a secure destruction transfer record in `cp_material`. If collected in a shared batch, attribute the evidenced share within the gate and divide by eligible decisions.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_material`
- Sources:
- Range: Provisional sheet-mass conversion screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00436
  - Upper: 0.00624
  - Unit: kg/sheet
  - Basis: Per counted dry A4 uncoated office sheet (whole-sheet equivalent for documented offcuts). The provisional grade span is 70–100 g/m² over 0.210 × 0.297 m, yielding 4.36–6.24 g per sheet after outward rounding. Quantify other formats, retained outputs and tare separately and prefer net weighed mass or actual paper specification.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


### Process: Convene peer deliberation and prepare docket-level summaries (`panel`)

#### Inputs

##### Product flows

###### Grid electricity (`panel_grid`)

Record panel-room equipment or attributable remote endpoint loads, standby if reserved, and actual test/reconnection electricity. Keep shared lighting, HVAC and hosted video separately accounted.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from `cp_power`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_power`
- Sources: `nsf-peer-panel`, `itu-l1410-2024`
- Range: Provisional endpoint-mode energy screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: .02
  - Upper: .13
  - Unit: kWh/h
  - Basis: Per active device-hour for one remote participant notebook with camera and audio enabled. The screen assumes 20–130 W at the endpoint, with meeting-room equipment measured separately. Multiply by observed hours of each device and replace with matched plug measurements or calibrated mode readings. Treat room HVAC, charging counted at another meter and standby separately.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Hosted videoconferencing service (`managed_video`)

Record the matched service units for a virtual or hybrid panel from actual endpoints and session intervals. Keep reusable endpoint hardware and any network not included in the supplier contract separate.

- Selected flow: Hosted videoconferencing service
- Flow property / unit: Time / participant-h
- Amount rule: Attributable quantity per reference flow from `cp_panel`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_panel`
- Sources: `nsf-peer-panel`, `itu-l1410-2024`

###### Internet data transmission service (`panel_network`)

Collect actual remote meeting uplink and downlink and use network boundary evidence. Split truly separate stages and avoid overlap with videoconferencing or local portal provider inventory.

- Selected flow: Internet data transmission service
- Flow property / unit: Data amount / GB
- Amount rule: Attributable quantity per reference flow from `cp_platform`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_platform`
- Sources: `itu-l1410-2024`

###### Conference room occupancy service (`venue_room`)

Record area and reservation window for an externally provided room. Specify HVAC, room energy, water and cleaning included in the provider inventory. Do not add covered venue operations a second time.

- Selected flow: Conference room occupancy service
- Flow property / unit: Area-time / m2-h
- Amount rule: Attributable quantity per reference flow from `cp_panel`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_panel`
- Sources: `nsf-peer-panel`

###### Potable tap water (`panel_water`)

Where venue water is tracked separately, allocate potable panel-related sanitation or drinking supply using targeted meter data or occupancy over a reconciled premises pool.

- Selected flow: Potable tap water
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity per reference flow from `cp_panel`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_panel`
- Sources: `ec-pef-2021`
- Range: Provisional sanitary fixture water screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.0045
  - Upper: 0.012
  - Unit: m³/visit
  - Basis: Per sanitation visit using one flush and one handwash at conventional plumbed fixtures in the panel venue only when that water is separately in scope. For screening, assume 4–9 L per flush plus 0.5–3 L of basin draw. Multiply by recorded attributable fixture uses and sum separate cleaning and drinking water. Use measured fixture volumes in preference to this provisional range.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Prepared brewed coffee (`panel_coffee`)

If the panel buys this beverage alone, meter quantity actually delivered, including attributable spoilage, and match supplier preparation coverage. Other refreshments, packaging or catering items need separate actual exchange rows.

- Selected flow: Prepared brewed coffee
- Flow property / unit: Volume / L
- Amount rule: Use delivered litres on the supplier docket or the measured delivered volume, including the portion delivered and subsequently spoiled. For a shared panel use the evidenced meeting share before dividing by eligible decisions.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_material`
- Sources:
- Range: Provisional serving-volume screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.12
  - Upper: 0.3
  - Unit: L/cup
  - Basis: Provisional delivered volume per nominal 120–300 mL cup of brewed coffee at an in-person panel. Use actual measured serving volume, and separately record additional delivered but unserved brew to obtain total supplied litres. Apply only if coffee is supplied within the declared panel inventory.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


### Process: Move and accommodate participants for panel work (`mobility`)

#### Inputs

##### Product flows

###### Commercial passenger air transport (`flight`)

Use actual flown segments and passenger counts with aircraft category and travel class if the background model distinguishes them. Include attributable diversions or positioning legs only where part of the modelled trip.

- Selected flow: Commercial passenger air transport
- Flow property / unit: Transport service / passenger-km
- Amount rule: Attributable quantity per reference flow from `cp_mobility`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_mobility`
- Sources: `ec-pef-2021`, `nsf-peer-panel`

###### Passenger railway transport (`rail`)

Use recorded routes and passengers and link a compatible passenger rail inventory for actual trips.

- Selected flow: Passenger railway transport
- Flow property / unit: Transport service / passenger-km
- Amount rule: Attributable quantity per reference flow from `cp_mobility`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_mobility`
- Sources: `ec-pef-2021`

###### Scheduled bus passenger transport (`road_transit`)

Use actual stop-to-stop routes and passengers, including venue access if attributable. Add separately identified taxi or other modes when used.

- Selected flow: Scheduled bus passenger transport
- Flow property / unit: Transport service / passenger-km
- Amount rule: Attributable quantity per reference flow from `cp_mobility`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_mobility`
- Sources: `ec-pef-2021`

###### Passenger car transport (`car_trip`)

When fuel and vehicle production are already included in a matched passenger transport inventory, record actual route, occupancy and fuel type. Additional legs in a shared route require attribution across purposes.

- Selected flow: Passenger car transport
- Flow property / unit: Transport service / passenger-km
- Amount rule: Attributable quantity per reference flow from `cp_mobility`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_mobility`
- Sources: `ec-pef-2021`

###### Hotel room accommodation service (`hotel_room`)

Record actual attributable room-nights by location and booking/occupancy record and match hotel type and covered room functions. Use room-nights rather than reimbursement totals.

- Selected flow: Hotel room accommodation service
- Flow property / unit: Room-night / room-night
- Amount rule: Attributable quantity per reference flow from `cp_mobility`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_mobility`
- Sources: `nsf-peer-panel`

### Process: Issue the first authorized decision notice (`determine`)

#### Inputs

##### Product flows

###### Grid electricity (`determination_grid`)

Record workstations used for panel-summary reconciliation, program determination, authorization, required financial risk checking and official notification. Retain evidence for both recommendation and actual decision stages.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from `cp_power`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_power`
- Sources: `nsf-pappg-2024`
- Range: Provisional endpoint-mode energy screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: .015
  - Upper: .13
  - Unit: kWh/h
  - Basis: Per active device-hour for one adjudication operator station with one display. The screen assumes 15–130 W for the station during checking and release. Multiply by observed hours of each device and replace with matched plug measurements or calibrated mode readings. Treat room HVAC, charging counted at another meter and standby separately.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)


###### Internet data transmission service (`notification_transfer`)

Include attributable secure notice generation and completed transfer through the notification gate when the connectivity is distinct from the portal provider’s coverage. Retain actual retry traffic without increasing case count.

- Selected flow: Internet data transmission service
- Flow property / unit: Data amount / GB
- Amount rule: Attributable quantity per reference flow from `cp_platform`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_platform`
- Sources: `nsf-pappg-2024`, `itu-l1410-2024`

#### Outputs

##### Product flows

###### First authorized research project grant decision after peer-panel review (`first_decision`)

One traceable first notice after a panel-reviewed full proposal meets the declared authority and decision criteria. Count each proposal and decision key once, irrespective of the number of peer reports or added recipients.

- Selected flow: First authorized research project grant decision after peer-panel review
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: `fixed_value`
- Specificity: `product_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Collection protocol: `cp_decision`
- Sources: `nsf-pappg-2024`, `nsf-merit-digest-2024`

### Process: Account for supporting facilities and durable assets (`stock`)

#### Inputs

##### Product flows

###### Grid electricity (`office_grid`)

Allocate shared office or owned panel-room electricity after removing direct endpoint meters and externally bundled venue operations. Use the actual occupied/remnant zone and period.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from `cp_facility`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_facility`
- Sources: `ec-pef-2021`
- Range: Residual meter reconciliation for the assigned electricity share
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Attributed residual kWh for common grant-processing workplace energy apportioned by evidenced occupancy or use divided by independently metered parent kWh less all directly assigned kWh on the same meter, boundary and intervals. The divisor must be positive. Preserve unassigned uses and check that every allocation and remainder closes within meter uncertainty before adding separately metered loads.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `ec-pef-2021`


###### Purchased district heating (`district_heat`)

Where purchased, allocate actual compatible thermal meter load by matched conditioned-area time or a demonstrated physical driver. Distinguish an electrically heated room from a purchased heat supply.

- Selected flow: Purchased district heating
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity per reference flow from `cp_facility`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_facility`
- Sources: `ec-pef-2021`

###### Laptop computer (`laptop_share`)

Assign the review share of selected owned or expert endpoint production and end-of-life using logged and reconciled lifetime active hours or reserved hours when dedicated capacity drives replacement. Record the device replacement profile.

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

###### Rack server (`server_share`)

Include material hardware embodied share only for unbundled or self-operated hosting. Use the compatible measured or reserved capacity use over the documented complete service life, separating direct server energy.

- Selected flow: Rack server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Attributable quantity per reference flow from `cp_asset`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset`
- Sources: `itu-l1410-2024`, `ec-pef-2021`

###### Office building (`building_share`)

Include material embodied office/owned panel facility stock supported by floor area, zone occupancy and building service-life records. Do not repeat an already comprehensive external room service.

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

#### Outputs

##### Waste flows

###### Discarded laptop computer (`retired_terminal`)

If represented separately, record documented physical retirement mass, destination and treatment share for the applicable laptop asset. Reconcile this with the same asset’s lifetime allocation and supplier treatment boundaries.

- Selected flow: Discarded laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from `cp_asset`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset`
- Sources: `itu-l1410-2024`, `ec-pef-2021`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_docket | Shared panel and unclosed proposals | Trace proposal-specific reviewer work, panel slots, supplement tasks and decision checks. Assign panel discussion by documented agenda time and active reviewer duty when these factors explain resource consumption. Spread necessary common orientation, breaks and room reservation across every benefiting agenda item using matched work minutes or a justified service-use key. Include out-of-scope and incomplete cases in applicable shared-pool driver totals and retain their distinct shares. | nsf-peer-panel, ec-pef-2021 |
| a_review | External work and conflicts | Assign expert reading, comments and portal activity to the actual commissioned case. A replacement review contributes actual work. Where an expert was recused, record the real presence, no participation in discussion, and device or reservation status. Retain attempted preparatory work with its case where incurred. Do not treat headcount times scheduled hours as measured compute or electricity. | nsf-pappg-2024, itu-l1410-2024 |
| a_mobility | Trip, venue and accommodation | Assign dedicated legs directly to the panel they serve. For a multi-purpose trip or a single visit spanning several panels, distinguish incremental and shared legs using the actual travel purpose, participant duty time and panel activity. First allocate to the visits that caused the itinerary and then to cases using the panel service driver. Record non-panel shares and reconcile traveller distance, room-nights and any real catering to complete records. Compare plausible drivers if shared travel attribution materially changes the result. | nsf-peer-panel, ec-pef-2021 |
| a_compute | Shared networks, premises and platforms | Isolate the dedicated work first, including separately metered energy. Choose a driver matching the remaining pool. Active endpoint hours can explain local devices, metered job energy or evidenced resource usage can explain portal operation, and matched transmission or access time can explain selected network components. Use occupied area-time only for compatible premises loads. Record site and interval boundaries and check provider inventories for already included venue utilities, hardware, network or hosting components. | itu-l1410-2024, ec-pef-2021 |
| a_stock | Durable asset lifetime | Reconcile each material laptop, server or premises stock unit across workstreams. Use the eligible case’s driver and the full useful lifetime driver for the equivalent asset. Include observed uses and justified future uses, non-grant duties and an explicit treatment of reserved or idle capacity. Assign the same manufacturing, maintenance and treatment inventories only once. Close actual, forecast and residual asset shares to the complete stock unit with sensitivity to use and replacement. | itu-l1410-2024, ec-pef-2021 |
| a_results | One outcome and other services | Reviews, minutes and notice copies are constituent outputs of one decision service. Separately account other funding programmes, appeals and large infrastructure reviews. Never allocate shared burdens by award value, reviewer compensation or likelihood of success. Do not apply avoided-research credits for a decline or benefits credits for an award. | nsf-pappg-2024, ec-pef-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_decision | determine | Decision case register | case-system event log | case key, scheme, preliminary intake and eligible full receipt status, parent proposal key when resubmitted, panel summary and conflict checklist, outcome branch, authorization, date, officially delivered notice, status history | Match full submission to signed authorization and electronic dispatch or in-scope delivery. Collapse copies and retries by case key. Keep incomplete and excluded cases in the separate register. | item | Each decision | full receipt through first official notice | funder records and applicant-side acknowledgment only if required | per reference flow | traceable event chain and redacted clearance |
| cp_power | intake | Intake, expert and decision endpoint energy | meter and duty records | site, device model and supply, measurement interval, specific active mode, standby or idle, case/stage tag, driver used, external venue/hosting coverage | Use plug or circuit meter readings for traced activities, or logged device mode hours and measured representative power when meter isolation is absent. Reconcile direct intervals before matching the shared meter. | kWh | Case activity or sampling interval | active case preparation through notification, including redone work | agency, reviewers and panel endpoint locations | per reference flow | calibration, meter scope and tagged session logs |
| cp_platform | intake | Digital application, file storage and transmission | provider usage reports and system events | provider coverage, data centre and network region, case job tags, compute and storage unit, traffic segment, resource time, redundant or failed operations, platform share | Bind compute and storage events and measured network traffic to case stages and the same provider interval. Retain copies and retries and reconcile the shared provider pool. If only a provider-wide total is available, use a justified physical activity driver matched to it. | vCPU-h, GB-h, GB | Per case stage and bill or meter period | actual handling to notification | funder or partner locations and service providers | per reference flow | usage and region record with reliable boundary declaration |
| cp_material | assessment | Review materials and disposal | stock, procurement and waste records | printing unit, rendered copies, replacement and spoilage, toner issue and return, materials used, coffee delivered, waste mass and treatment contractor | Use actual weights and purchased amounts assigned to the event. Confirm materials left unused and actual regional waste treatment. Derive weights from declared paper format and grammage only with evidence. | kg, L | Per job, delivery and waste collection | case preparation or meeting through first notice | reviewer print sites, panel venue and treatment provider | per reference flow | stock balance, print job or measured waste receipts |
| cp_panel | panel | Panel agenda and venue service | docket, attendance and venue records | focused agenda minutes by case, common and standby intervals, attendance and recusal, online session timestamps, reserved room size, venue bundled components, tap water submeter or share | Reconcilable duty/event log traces actual discussion, cancellations and support. Use platform and facility evidence to map to provider units. For a shared reservation, sum the compatible driver for every benefited use in the same pool, including out-of-scope, incomplete and zero-output cases. Use that positive total as the resource denominator. Case eligibility applies only to the decision count. | participant-h, m2-h, m3 | Each panel and use window | testing and panel preparation through actual deliberation and summary | all physical rooms and remote sessions | per reference flow | reconciled agenda and attendance plus provider scope |
| cp_mobility | mobility | Travel legs and lodging | itinerary, receipt and staff records | panel and trip identifiers, segments, mode, class, occupancy, routed distance, purpose, hotel city and booked/occupied nights, cancellations and evidence of travel actually taken | Collect actual itineraries and compare with receipts and attendance. Match routes or supplier transport data and separate non-panel purposes. Record city and room-nights and match background lodging boundary. Separate inactivity from travel physically taken. | passenger-km, room-night | Per participant and itinerary | all attributable panel and required clarification legs including return | all facilities and mobility routes | per reference flow | bookings, completed itinerary and share reconciliation |
| cp_facility | stock | Shared premises resources | utility and occupancy records | meter and zone, date, utility numerator, loads removed or already covered, occupied area-time or actual supported alternative, room reservation, other users and uses | Subdivide individually tracked loads and then share residual premises resources using proven drivers from the matching utility and interval. Preserve thermal and electric pools separately. | kWh, MJ, m3 | Meter period and actual occupation | case, reservations and matched billing | agency and external premises with disaggregated resources | per reference flow | zone and meter mapping, load ledger and invoice |
| cp_asset | stock | Device and premises stock shares | register, use logs and treatment records | asset identifier and class, floor area if applicable, manufacture and treatment coverage, study-use amount, other historic and expected lifetime use, idle or reserved treatment, repair/retirement records, financed stock scope | Reconcile each stock class to a complete useful life and actual or prospectively justified case share. Check active versus reserved denominators and avoid adding a hardware or end-of-life share already included in a service package. | item, m2, kg, h | Asset and case ledger update | actual and expected full useful life | owned assets or proven disaggregated supplier sites | per reference flow | asset records, utilization and documented residual balance |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| closed_cases | all inventory rows | Use the positive count of closed eligible and notified case keys. Divide sum of their directly attributed and reconciled shared activities by the count. A single case uses one. Case work spanning reporting periods remains attached to the underlying case key so that its effort and output close together. | cp_decision, cp_power, cp_platform, cp_material, cp_panel, cp_mobility, cp_facility, cp_asset | physical exchange per decision | nsf-pappg-2024, ec-pef-2021 |
| docket_share | shared paneled work or assets | Subtract direct case assignments from the same pool. Allocate each residual resource by multiplying its remaining nonnegative quantity by the case driver divided by the full positive compatible driver over all uses. For venue or trip pools, reconcile panel share first and case share second. Residual and included assignments must sum to the parent pool. | cp_panel, cp_mobility, cp_power, cp_facility | case-assigned resource quantity | ec-pef-2021 |
| transport_activity | commercial passenger travel | Sum documented passenger distance by mode, occupancy scope and journey segment. Attribute a shared vehicle or trip once using its compatible provider unit. Do not divide a provider passenger-distance record again by occupancy. Separate accommodation by actual room-night and basis. | cp_mobility | case passenger-km and room-nights | ec-pef-2021 |
| lifetime_stock | laptop_share, server_share, building_share | Multiply tagged stock amount by the case lifetime driver share. Complement it with other observed uses, supported future use and an explicit residual. A lifetime denominator remains positive and consistent with each asset’s active or reserved basis. Updating a forecast never charges the original stock a second time. | cp_asset | assigned stock-equivalent exchange | itu-l1410-2024, ec-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_case | Case identity and timing | Retain redacted formal status and case-stage codes, physical consumption windows and shared effort assignment. Record reopened, abandoned and resubmitted keys and disposal of their attributable ledger shares. | Decision audit and panel register |
| q_physical | Physical evidence | Use actual operating sources with technology, geography, scope, date and declared numerator units. Test material assumptions on route, attendance, provider scope, allocation and asset life. Financial totals or reviewer headcounts are supporting descriptors only. | Meter calibration, provider boundaries, uncertainty record |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_complete_case | Output recognition | Reject a decision count without unique full-proposal identity, recorded qualifying panel review, authorized disposition and observed first-notice transmission. A draft or pending recommendation, compliance return, withdrawal and appeal decision fail the qualifying gate. Preserve their physical efforts in attributable ledgers or a separate scope. | nsf-pappg-2024 |
| v_scope_and_mode | Coverage and mix | Require evidence of actual travel, rooms and connectivity per mode and declare their included providers and stage coverage. For hybrid or partly rescheduled panels, tag each participant session and agenda interval as on-site or remote. Report venue occupation and attributable itinerary or accommodation separately from remote endpoint, platform and network use. Assign shared reservations once using the physical drivers of the matched resource pool. Virtual session attendance alone is insufficient for a claim of zero travel. Reject funded-only normalizations that pool all cases without consistent and disclosed attribution. | nsf-peer-panel, nsf-merit-digest-2024, ec-pef-2021 |
| v_bounded_shares | Calculation control | Reject negative or nonfinite quantities, zero used denominators, unsupported pooling, and cumulative asset or shared resource allocation beyond the measured or evidenced parent total. Check that actual versus forecast use, direct and shared services, and packaged provider overlap are reconciled. | itu-l1410-2024, ec-pef-2021 |
| v_evidence_and_secrecy | Data gaps and confidentiality | Require evidence for absence when reporting zero. Leave a material supplier or primary-data gap visibly unresolved and withhold an inventory completeness claim. Release only aggregate or redacted audit data. Keep unpublished proposals, confidential comments and personally identifiable applicant or reviewer information out of the inventory. | nsf-pappg-2024, itu-l1410-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset or background_dataset for this administrative decision service |
| downstream_use | Represent the environmental inventory of producing an official research grant decision where process coverage and review mode match. |
| allowed_use | Compare or use a disclosed matched outcome and panel mode to represent funder administrative work. For any combined use, retain observed outcome and route mix. |
| excluded_use | Do not proxy the funded research, staff payment, amount awarded, industrial project outcomes or subsequent monitoring. |
| required_metadata | Declare reference qualifiers, decision ledger, facility and reviewer coverage, platform boundaries, commissioned scope and upstream datasets. |
| required_quality_disclosure | Disclose transaction mode, phase and outcome split, approval-record scope, direct and shared resource completeness, estimates and exclusions. |
| update_trigger | Update on changes to delegated authority, panel route, filing systems, facilities, travel practice, decision scope, allocation or supplier boundary. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, §91114 and Division 81](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Government research funding administration and distinction from research performance |
| nsf-pappg-2024 | official_guidance | [NSF Proposal & Award Policies & Procedures Guide 24-1, Chapters III and IV](https://nsf-gov-resources.nsf.gov/files/nsf24_1.pdf?VersionId=m8jaLa_6ShoF6gQzkyYeMXFMImHgl5jl) | Receipt and eligibility, reviewer and panel route, recommendation, decision authority and first notification |
| nsf-merit-digest-2024 | official_guidance | [NSF Merit Review Process FY 2023 Merit Review Digest, 2024, About This Report, I and III.A Table 4](https://nsf-gov-resources.nsf.gov/files/FY-2023-MeritReviewDigest.pdf) | Actual competitive decisions and peer review methods, including reported panel-based routes |
| nsf-peer-panel | official_guidance | [NSF Volunteer as an NSF Reviewer, What does a reviewer do?](https://www.nsf.gov/funding/merit-review/volunteer) | Distinction between panel and ad hoc review, and distinct in-person and virtual routes |
| itu-l1410-2024 | standard | [ITU-T L.1410, November 2024, §§7.1.5, 7.2.3.5.2 and 7.3.3.9](https://www.itu.int/rec/T-REC-L.1410-202411-I/en) | ICT equipment lifetime, provider boundaries and physical service allocation |
| ec-pef-2021 | official_guidance | [European Commission Recommendation (EU) 2021/2279, Annex I §§4.4.3, 4.4.4 and 4.5, corrected 23 May 2022](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230) | General transport, infrastructure significance and physical allocation principles |
