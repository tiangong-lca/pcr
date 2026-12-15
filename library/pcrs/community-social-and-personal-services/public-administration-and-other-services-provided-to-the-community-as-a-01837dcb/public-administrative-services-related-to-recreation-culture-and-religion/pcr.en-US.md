---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-recreation-culture-and-religion
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# First-time full museum venue accreditation administration

## 1. Scope and Applicability

Applies to the Welsh Government route under the UK Museum Accreditation Partnership's 2018 Standard for a museum venue seeking recognition for the first time. The public assessor checks the full application against governance and management, collections arrangements, and users and their experiences. The partnership's committee panel decides the award. The reference service is completed when the provider first communicates the panel's Full Accreditation determination for that venue. Participation in the scheme is voluntary.

Inclusion requires the actual 2018 Standard route for the venue. The December 2026 standard and the associated 2027 transition involve a redesigned process and platform. Apply this method only to documented 2018 Standard cases, including cases that demonstrably stay on that route during transition. Keep on-site assessment and any evidenced alternatives as separate inventory strata. Bangor University’s October 2025 announcement confirms first accreditation for its museum collections, including the Brambell Museum. The Welsh Government register lists Bangor University Museum under accreditation number 2551. To count a venue, match it to the scope of the final Full Accreditation decision and to dated evidence that its first official notice was sent or made available. Use the case records to determine the assessment mode, duration and resource use.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-recreation-culture-and-religion |
| classification_refs | CPC 3.0 91124, bounded cultural facility support administration |
| covered_products | The first official notification of the public partnership panel's Full Accreditation decision after assessment of an eligible museum venue's initial application under the 2018 Standard. |
| excluded_products | Eligibility and Working Towards Accreditation, later certificate and renewal, return and provisional review, post-award significant change, buildings and facilities works or permitting, direct museum operations, scientific or commercial appraisal, separately sold consultancy or private certification, grant award administration, and recreation or religious administration. |
| representative_product | The first official notice of a Full Accreditation decision covering one eligible Welsh museum venue after assessment of its full initial application. |
| production_route | Authority receipt of initial full application, validation and evidence review, documented field verification when performed, professional panel determination, formal written notice. |
| market_state | Public administrative service delivered under the UK Museum Accreditation Partnership; it determines recognition status, without transferring goods, funds or an asset. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | First written Full Accreditation outcome notice issued by the public museum accreditation service for one eligible venue after completed first-entry assessment. |
| How much | One notified first full accreditation (`1 item`). |
| How well | Venue-level evidence reviewed under the 2018 Standard, the venue matched to the final Full Accreditation panel decision, and first authorized notification sent or made available for that venue with dated evidence. Areas for Development may accompany this status. |
| How long or cycle | From receipt of the first submitted full application after confirmed eligibility to first formal communication of the final Full Accreditation decision. Include actual assessment and rework before delivery. |
| reference_flow_link | `first_full_notice` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | First formal Full Accreditation notice for a museum venue |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | assessing public authority and scheme panel; applicable accreditation standard and transition route; venue type and stable venue and docket keys; initial full application intake date; assessment mode and visit count; panel decision status and mode; official first Full Accreditation notice date and channel; single-venue or group dossier configuration; delivery cohort and carry-forward reconciliation; case-specific contractors and shared resource pools; data quality and exclusions |

Retain these qualifiers in study metadata or equivalent foreground records. Use stable venue and docket identifiers.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_notice | Reference output | Items | item | Set the reference amount to 1 item of first formal Full Accreditation notification for one venue. Count that venue once after matching it to the final decision’s award scope and to dated proof of its first official notice. |
| m_transport | Field and panel travel | Distance or matched service unit | vehicle-km or passenger-km | Retain the actual travel basis by mode and dataset. Use vehicle-km or observed fuel for vehicle operations as appropriate. For purchased transport, match the supplier exchange: vehicle-km for whole-vehicle service and passenger-km for service measured by rider. Record actual occupancy and the driver-counting convention. Match return, empty repositioning and shared legs to the corresponding dataset and count each leg once. |
| m_pool | Decision cohort and grouped venue dossier | Matching activity bases | as recorded | Retain raw flow units, resource-pool units and output count in separate fields. Convert each numerator once to the selected unit and preserve the same written cohort boundary throughout. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The assessor's logged receipt of the first submitted full venue application after confirmed eligibility under the 2018 Standard. |
| starting_condition_role | foreground_start |
| product_classification_scope | CPC 3.0 91124 cultural facility support administration; first complete museum venue recognition route under the 2018 Standard only. |
| recursive_input_rule | Trace direct operational and attributable upstream goods and services from the public provider, contracted assessment support and authorized partner panel, once per exchange, through the first delivered notice. |
| upstream_dataset_requirement | Match geography, year, meeting mode, fuel, logistics and asset service life to primary data or disclose a documented substitute with uncertainty. Use both entrant and shared-resource ledgers. |
| disclosure | State the version, completion gate, shared dossier and panel arrangements, primary-data gaps, unsuccessful cases and reconciled work in process. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_scope | 2018 standard and licensed route | Select cases assessed by the Welsh Government or a delegate serving the Welsh public route, with the UK partnership's documented panel recommendation-to-decision chain. Verify the route during the 2026–2027 transition using the actual docket version. A voluntary or externally supported route may qualify if the government still supplies the administrative recognition service. | uk-first-application, uk-2018-standard, uk-2026-transition-announcement |
| b_gate | Per-venue entry and delivery | Start on documented receipt of a first submitted full application for an eligible physical venue. Include checking and follow-up of evidence, the site visit when undertaken, moderation, committee deliberation and authorized notice. End at the documented date when the first formal notice of the final Full Accreditation decision covering the venue is sent or made available for that venue. Later acceptance of terms, certificates, returns, renewals and status monitoring are separate. A group profile, lead venue, or shared corporate policy does not change the venue as the assessment object. | uk-first-application, uk-2018-legacy-outcomes |
| b_public | Service provider and actual auxiliary resources | Include the attributable activity of the authority, formally delegated assessor, public panel members and its secretariat, plus supplier resources used for that public function. During venue verification screen only incremental host inputs directly used to supply the assessment. Exclude applicant preparation outside the service window, independently purchased applicant advice, curatorial operation, sample testing, production of museum exhibits, preservation work and construction or corrective investment. | unsd-frozen-cpc-3, uk-site-visit-protocol, welsh-assessment-procurement |
| b_status | Results and route classes | Place initial screening and Working Towards Accreditation before the declared start. After start, retain evidence of cases closed without Full Accreditation and keep open deferred cases in work in process. Formal refusal, provisional status or a partial recognition has zero reference outputs under this positive deliverable scope. Existing participants' provisional reviews or renewal assessments remain different workloads. Areas for Development attached to a Full Accreditation notice retain Full status and do not add a second output. | uk-first-application, uk-2018-legacy-outcomes |
| b_classification | Adjacent products | Place accreditation under cultural facility support administration in 91124. Exclude water/housing/community amenity administration (91123), environmental programme administration (91140), cross-sector economic licensing or market regulation (91138), building standards/occupation (91133), construction (54), museum operation and historical site preservation (96411, 96412) and execution of scientific work or testing (81, 8344). Distinguish collecting museum-object evidence from actually appraising an object or administering a research grant. | unsd-frozen-cpc-3, uk-2018-standard, uk-site-visit-protocol |
| b_inventory | Recursion of foreground materials and services | Check goods production and replacement, fuels and purchased electricity, purchased room, travel and digital services and actual waste treatment. Add a material observed exchange not represented by the illustrative cards as its own named physical flow, with evidence and the same output denominator. Match the provider boundary for electricity, cooling, transport, hardware and waste before modelling disaggregated resources. Model mail or paper provision where it actually enters first-notice delivery. | pef-physical-causality, wales-environmental-data-guide |

## 6. Process Inventory Structure

Collect each exchange in its own physical units and normalize it to the same reference flow. Include actual activity. Record any material physical exchange outside the examples as a separate row for its actual fuel, power source, material, waste or receiving medium.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_docket | Full application intake | required | A venue's first submitted full application is received by the Welsh assessing authority. | foreground_production | One received initial application, retained in the cohort ledger |
| p_assess | Museum evidence assessment and moderation | required | The public assessor handles the first-entry docket, including rework or documented early closure following full application intake. | foreground_production | One or more documented assessment tasks linked to venue dockets |
| p_visit | Museum venue verification visit | conditional | An authority or delegated assessor undertakes, attempts or reschedules a venue-specific site visit with attributable activity. Identify and report actual visit mode. | foreground_production | Each actual on-site or attempted travel leg and visit task matched to the venue docket |
| p_panel | Accreditation panel deliberation | required | A documented panel route forms the full award decision. Keep agenda and resource records for all matters serviced in the same sitting. | foreground_production | A venue-specific disposition supported by the common agenda and decision record |
| p_notice | Formal first outcome notification | required | The authorized provider records dispatch or making available of the panel's decision outcome. Only the first formal Full Accreditation notice counts. | foreground_production | One first notified Full Accreditation decision for one venue |
| p_assets | Shared offices, information technology and lifecycle assets | conditional | A documented estate, asset or purchased computing service contributes to the authority, partner panel or delegated assessor operations. | foreground_production | Supported share of each eligible resource pool and lifetime asset attributable to the cohort |

### Process: Full application intake (`p_docket`)

#### Inputs

##### Product flows

###### Grid electricity (`docket_power`)

Allocate workstation electricity to acknowledgement, eligibility-link check and evidence request records using directly logged use or justified device-hours.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Use attributable quantity per reference flow from `cp_docket`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_docket`
- Sources: `uk-first-application`, `pef-physical-causality`
- Range: Provisional endpoint electricity screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.012
  - Upper: 0.09
  - Unit: kWh/h
  - Basis: Per observed active device-hour for an intake notebook using its built-in display to check submitted evidence, using a provisional 12–90 W at the plug. Multiply each type by its attributed hours. Use matched plug measurements when available and record off, standby, room load and remote hosting separately if in scope. Apply each endpoint or meter contribution once.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Hosted application computing service (`docket_compute`)

If separately purchased and measured, retain portal compute used by the accreditation docket. Set an alternate dataset to the same activity or one reconciled documented composite supplier service.

- Selected flow: Hosted application computing service
- Flow property / unit: Computing activity / vCPU-h
- Amount rule: Use attributable quantity per reference flow from `cp_docket`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_docket`
- Sources: `uk-first-application`, `pef-physical-causality`

###### Hosted application storage service (`docket_storage`)

Record attributable storage while the file is active, including material rework versions. Exclude storage already bundled under a single quantified provider dataset.

- Selected flow: Hosted application storage service
- Flow property / unit: Stored data over time / GB-month
- Amount rule: Use attributable quantity per reference flow from `cp_docket`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_docket`
- Sources: `uk-first-application`, `pef-physical-causality`

###### Data transmission service (`docket_network`)

Use measured transfer volume for the file and its attachments when separable from hosted application service.

- Selected flow: Data transmission service
- Flow property / unit: Data volume / GB
- Amount rule: Use attributable quantity per reference flow from `cp_docket`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_docket`
- Sources: `uk-first-application`, `pef-physical-causality`

### Process: Museum evidence assessment and moderation (`p_assess`)

#### Inputs

##### Product flows

###### Grid electricity (`desk_power`)

Measure or attribute workstation use for policy/log review, documenting an accreditation recommendation and quality moderation. Separate the resource pools for intake and panel activity.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Use attributable quantity per reference flow from `cp_assess`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assess`
- Sources: `uk-first-application`, `uk-2018-standard`
- Range: Provisional endpoint electricity screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.018
  - Upper: 0.15
  - Unit: kWh/h
  - Basis: Per observed active device-hour for a workstation and up to one display for record review and quality moderation, using a provisional 18–150 W combined at the plug. Multiply each type by its attributed hours. Use matched plug measurements when available and record off, standby, room load and remote hosting separately if in scope. Apply each endpoint or meter contribution once.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Office printing paper (`desk_paper`)

Record paper printed for museum evidence review or moderation, using measured mass or paper size and actual grammage with sheet counts. Use the specified at-plant product for matching uncoated copy stock. Verify the grade and model delivery beyond the plant once. Track other stock separately by its actual grade.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Use attributable quantity per reference flow from `cp_assess`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assess`
- Sources: `uk-first-application`, `uk-2018-standard`
- Range: Provisional dry A4 sheet mass
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00436
  - Upper: 0.00624
  - Unit: kg/sheet
  - Basis: For assessment printing only where the actual stock is dry uncoated A4 (210 × 297 mm) and provisional grammage is 70–100 g/m². Multiply by the attributable physical sheet count or evidenced whole-sheet equivalents of cuttings. Weigh actual net mass or use purchase specifications for other sizes and grades. Exclude sheets still stored, delivered or sent to a different waste route from discarded counts.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Black printer toner (`desk_toner`)

If used, attribute measured black toner consumption from printer records or cartridge inventory. Keep carrier, returnable cartridge and other toner separately if reported.

- Selected flow: Black printer toner
- Flow property / unit: Mass / kg
- Amount rule: Use attributable quantity per reference flow from `cp_assess`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assess`
- Sources: `uk-first-application`, `uk-2018-standard`
- Range: Provisional dry black toner screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 2e-05
  - Upper: 0.0002
  - Unit: kg/printed side
  - Basis: For monochrome text near the rated cartridge coverage, assume 60–200 g net toner consumed over 1,000–3,000 printed sides. Count reprints and use matched device consumption records or a measured marginal yield. Keep the cartridge shell outside toner mass.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

#### Outputs

##### Waste flows

###### Confidential waste office paper (`desk_waste`)

Use weighed confidential paper disposal and treatment records for assessment activity. Exclude reusable paper remaining in the archive at the agreed boundary.

- Selected flow: Confidential waste office paper
- Flow property / unit: Mass / kg
- Amount rule: Use attributable quantity per reference flow from `cp_assess`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assess`
- Sources: `uk-first-application`, `uk-2018-standard`
- Range: Provisional dry A4 sheet mass
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00436
  - Upper: 0.00624
  - Unit: kg/sheet
  - Basis: For confidential assessment print waste only where the actual stock is dry uncoated A4 (210 × 297 mm) and provisional grammage is 70–100 g/m². Multiply by the attributable physical sheet count or evidenced whole-sheet equivalents of cuttings. Weigh actual net mass or use purchase specifications for other sizes and grades. Exclude sheets still stored, delivered or sent to a different waste route from discarded counts.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

### Process: Museum venue verification visit (`p_visit`)

#### Inputs

##### Product flows

###### Passenger rail transport (`visit_train`)

Record purchased rail legs for the assessor, including return legs and any cancelled visit for which travel already occurred. Allocate a common tour to the actual uses.

- Selected flow: Passenger rail transport
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Use attributable quantity per reference flow from `cp_visit`.
- Value mode: `foreground_record`
- Specificity: `route_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_visit`
- Sources: `uk-site-visit-protocol`, `wales-environmental-data-guide`

###### Passenger car transport service (`visit_car`)

Use this row for purchased whole-vehicle service with a matched vehicle category, route boundary and vehicle-km dataset. For purchased services measured by rider, match a separate passenger-km exchange. Reconcile actual return and repositioning legs with the same vehicle service boundary. Choose one model for each leg, using the direct fuel route separately where applicable.

- Selected flow: Passenger car transport service
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Use attributable quantity per reference flow from `cp_visit`.
- Value mode: `foreground_record`
- Specificity: `route_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_visit`
- Sources: `uk-site-visit-protocol`, `wales-environmental-data-guide`
- Range: Occupied booked-leg passenger count reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0.25
  - Upper: 1
  - Unit: vehicle-km/passenger-km
  - Basis: Use only for a matched conventional occupied leg with one to four documented actual passengers riding the full segment and a passenger-km convention that excludes the driver. Let d be positive vehicle-km for that leg and n the count of those actual passengers. Passenger-km equals n × d and d ÷ (n × d) = 1/n. If the supplier counts the driver or occupancy changes, reconcile actual measurements by segment using the supplier’s basis. Account for actual empty travel and repositioning separately from this occupied-leg ratio.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `wales-environmental-data-guide`

###### Motor gasoline (`visit_petrol`)

Where the scheme controls a petrol vehicle and actual fuel is available for a leg, collect litres charged to the leg and retain the separate combustion boundary. For matching unleaded motor petrol use the point-of-use fuel input. Verify supplied grade and blend, and convert recorded litres to m³ by dividing by 1,000. Verify the production and delivery coverage of the fuel supplier profile and account for direct combustion once.

- Selected flow: Petrol `1611d42e-3a3f-46ff-b994-466fa33ca65d`
- Flow property / unit: Volume / L
- Amount rule: Use attributable quantity per reference flow from `cp_visit`.
- Value mode: `foreground_record`
- Specificity: `route_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_visit`
- Sources: `uk-site-visit-protocol`, `wales-environmental-data-guide`
- Range: Provisional conventional petrol vehicle screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 4
  - Upper: 16
  - Unit: L/100 vehicle-km
  - Basis: For the scheme-operated compact or mid-size conventional petrol inspection car, assume 6.25–25 vehicle-km/L for ordinary moving operation, equivalent to 4–16 L per 100 actual vehicle-km. Use matching fuel and odometer records and account for idle fuel, cold operation and deadhead in observed route totals. Apply to neither purchased transport nor electric legs.
  - Basis kind: Transport service (`transport_service`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Road diesel fuel (`visit_diesel`)

Where the scheme controls a diesel vehicle and actual fuel is available for a leg, collect litres charged to the leg and retain the separate combustion boundary.

- Selected flow: Road diesel fuel
- Flow property / unit: Volume / L
- Amount rule: Use attributable quantity per reference flow from `cp_visit`.
- Value mode: `foreground_record`
- Specificity: `route_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_visit`
- Sources: `uk-site-visit-protocol`, `wales-environmental-data-guide`
- Range: Provisional conventional diesel vehicle screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 3.5
  - Upper: 14
  - Unit: L/100 vehicle-km
  - Basis: For a scheme-operated compact or mid-size conventional diesel inspection car in ordinary moving operation, assume approximately 7.14–28.6 km/L, equivalent to about 3.5–14 L per 100 actual vehicle-km. Verify class, duty cycle and fuel from matched route records and account for idle fuel separately where it is not included.
  - Basis kind: Transport service (`transport_service`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Grid electricity (`visit_host_power`)

Record demonstrably additional electricity used by the accreditation visit, such as temporary evidence review equipment or extra meeting-room use. Exclude the venue's routine lighting, HVAC and collections care.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Use attributable quantity per reference flow from `cp_visit`.
- Value mode: `foreground_record`
- Specificity: `route_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_visit`
- Sources: `uk-site-visit-protocol`, `wales-environmental-data-guide`
- Range: Provisional endpoint electricity screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.008
  - Upper: 0.08
  - Unit: kWh/h
  - Basis: Per observed active device-hour for a temporarily powered portable endpoint only, used for inspection evidence at the museum, using a provisional 8–80 W at the plug. Multiply each type by its attributed hours. Use matched plug measurements when available and record off, standby, room load and remote hosting separately if in scope. Apply each endpoint or meter contribution once.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

#### Outputs

##### Elementary flows

###### Fossil carbon dioxide to air (`visit_gas_release`)

For fuel modelled as separately supplied to a scheme-operated vehicle, record or derive the fossil tailpipe carbon dioxide from vehicle fuel detail using supported factors. Omit the duplicate where the selected transportation dataset already includes it. Where the actual release environment supports a finer air compartment, use the corresponding verified fossil CO₂ exchange. Reconcile the other material combustion species to the complete combustion inventory. Apply the named fossil CO₂ exchange for direct release to non-long-term air with no evidenced finer receiving compartment. Confirm the fuel fossil carbon share separately for a blend.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Use attributable quantity per reference flow from `cp_visit`.
- Value mode: `calculated_value`
- Specificity: `route_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_visit`
- Sources: `epa-ghg-hub-2024`
- Range: IPCC road fuel factor envelope
  - Range role: Uncertainty range (`uncertainty_range`)
  - Lower: 67500
  - Upper: 74800
  - Unit: kg/TJ
  - Basis: Per TJ net calorific input of fossil road fuel for the actual scheme-operated visit leg. Apply the IPCC Energy Table 3.2.1 fuel-specific intervals separately: 67,500–73,000 for motor gasoline and 72,600–74,800 kg/TJ for gas/diesel oil. For blends verify fossil energy separately. Use documented matched direct or fuel-specific evidence when available.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-2006`

### Process: Accreditation panel deliberation (`p_panel`)

#### Inputs

##### Product flows

###### Grid electricity (`panel_power`)

Measure or attribute electricity for room use and scheme endpoints. Do not repeat electricity already part of an outsourced meeting service or estate pool.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Use attributable quantity per reference flow from `cp_panel`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_panel`
- Sources: `uk-first-application`, `pef-physical-causality`
- Range: Provisional endpoint electricity screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.02
  - Upper: 0.14
  - Unit: kWh/h
  - Basis: Per observed active device-hour for a conferencing endpoint with camera, microphone and up to one display, using a provisional 20–140 W combined at the plug. Multiply each type by its attributed hours. Use matched plug measurements when available and record off, standby, room load and remote hosting separately if in scope. Apply each endpoint or meter contribution once.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Hosted videoconference service (`panel_video`)

If supplied, collect actual participant connection time from hosted video session records and check the bundled system boundary.

- Selected flow: Hosted videoconference service
- Flow property / unit: Participant connection time / participant-h
- Amount rule: Use attributable quantity per reference flow from `cp_panel`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_panel`
- Sources: `uk-first-application`, `pef-physical-causality`

###### Passenger rail transport (`panel_train`)

Measure dedicated panel rail travel from booked or reimbursed tickets and include return segments. Allocate shared journeys to documented activities.

- Selected flow: Passenger rail transport
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Use attributable quantity per reference flow from `cp_panel`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_panel`
- Sources: `uk-first-application`, `pef-physical-causality`

###### Meeting-room rental service (`panel_room`)

If a partner or contractor provides a separately rented meeting-room service, use actual booked occupation and the stated supplier boundary.

- Selected flow: Meeting-room rental service
- Flow property / unit: Occupied room time / room-h
- Amount rule: Use attributable quantity per reference flow from `cp_panel`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_panel`
- Sources: `uk-first-application`, `pef-physical-causality`

### Process: Formal first outcome notification (`p_notice`)

#### Inputs

##### Product flows

###### Grid electricity (`notice_power`)

Attribute electricity for issuing the authorized outcome letter and electronically lodging proof of first communication.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Use attributable quantity per reference flow from `cp_notice`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_notice`
- Sources: `uk-first-application`, `wales-accreditation-register`
- Range: Provisional endpoint electricity screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.01
  - Upper: 0.09
  - Unit: kWh/h
  - Basis: Per observed active device-hour for a notebook with built-in display during secure issue and logging, using a provisional 10–90 W at the plug. Multiply each type by its attributed hours. Use matched plug measurements when available and record off, standby, room load and remote hosting separately if in scope. Apply each endpoint or meter contribution once.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Electronic document transmission service (`notice_transfer`)

If separately metered, record transfer of the written decision via portal or email, including actual delivery retries. Reconcile any bundled connectivity already in portal data.

- Selected flow: Electronic document transmission service
- Flow property / unit: Data volume / GB
- Amount rule: Use attributable quantity per reference flow from `cp_notice`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_notice`
- Sources: `uk-first-application`, `wales-accreditation-register`

#### Outputs

##### Product flows

###### First formal Full Accreditation notice for a museum venue (`first_full_notice`)

Count 1 item when the Full Accreditation decision covers the assessed venue and dated dispatch or portal records verify its first formal notice.

- Selected flow: First formal Full Accreditation notice for a museum venue
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: `fixed_value`
- Specificity: `product_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Collection protocol: `cp_notice`
- Sources: `uk-first-application`, `wales-accreditation-register`

### Process: Shared offices, information technology and lifecycle assets (`p_assets`)

#### Inputs

##### Product flows

###### Grid electricity (`office_power`)

Use allocated residual shared building electricity after metered direct workstation or meeting-room demands are reconciled with the parent meter.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Use attributable quantity per reference flow from `cp_assets`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `wales-environmental-data-guide`, `pef-physical-causality`
- Range: Allocated residual share of a matched electricity meter
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Use for the shared Welsh assessment or panel office circuits. Divide the assigned residual kWh by positive independently metered parent kWh after subtracting every directly assigned kWh on those same circuits and intervals. Reconcile assigned uses plus idle or unassigned residual to the parent within metering uncertainty. When a bundled supplier profile already covers a load inside the parent meter, deduct its matched submeter quantity once. Otherwise confirm that the supplier load is outside the meter boundary.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `pef-physical-causality`

###### Pipeline natural gas (`office_gas`)

Measure fuel energy consumed for office heating, based on bills or metered consumption and an explicitly matched heating value basis.

- Selected flow: Pipeline natural gas
- Flow property / unit: Energy / kWh
- Amount rule: Use attributable quantity per reference flow from `cp_assets`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `wales-environmental-data-guide`, `pef-physical-causality`
- Range: Matched thermal supply subdivision
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Divide assigned residual office boiler gas on the bill’s declared calorific basis by positive residual metered supply after subtracting direct assignments at the same meter and over the same delivery period. Check closure among other heating zones or direct loads, the case cohort and any unassigned residual. Keep separately supplied heat, boiler fuel and electricity in their respective pools.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `pef-physical-causality`

###### Purchased district heat (`office_heat`)

Allocate metered purchased district heat where present. The same heat supply cannot also be inventory for on-site gas heating.

- Selected flow: Purchased district heat
- Flow property / unit: Energy / kWh
- Amount rule: Use attributable quantity per reference flow from `cp_assets`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `wales-environmental-data-guide`, `pef-physical-causality`
- Range: Matched thermal supply subdivision
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Divide assigned residual delivered district heat into the declared assessment or panel estate by positive residual metered supply after subtracting direct assignments at the same meter and over the same delivery period. Check closure among other served zones and directly assigned heat, the case cohort and any unassigned residual. Keep separately supplied heat, boiler fuel and electricity in their respective pools.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `pef-physical-causality`

###### Drinking water supplied by network (`office_water`)

Apply site meter and occupancy or directly associated demand when relevant to appraisal and committee operations.

- Selected flow: Drinking water supplied by network
- Flow property / unit: Volume / m3
- Amount rule: Use attributable quantity per reference flow from `cp_assets`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `wales-environmental-data-guide`, `pef-physical-causality`
- Range: Provisional washroom draw per observed visit
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.0045
  - Upper: 0.012
  - Unit: m³/visit
  - Basis: For observed uses of a conventional plumbed washroom in the shared Welsh assessment workplace, assume one 4–9 L flush plus one 0.5–3 L handwash. Multiply by attributed fixture-use counts. Measure actual flush and basin draw and account for clean-up, drinking and other loads separately.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Laptop computer (`asset_laptop`)

Use the cohort's reconciled lifetime share of laptop manufacturing, maintenance, and end-of-life. Quantify operational electricity separately if the selected asset data excludes it.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Use attributable quantity per reference flow from `cp_assets`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `wales-environmental-data-guide`, `pef-physical-causality`
- Range: Tagged asset ledger reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: item/item
  - Basis: For tagged assessment laptop stock, divide attributable item-equivalents by positive starting item stock of the same unit. Allocate via active device use in the capacity unit chosen for that device. Reconcile assigned shares, other documented uses and any residual, with each asset or treatment handover booked once. A reused unit remains in the service ledger until its verified retirement.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `pef-physical-causality`

###### Server computer (`asset_server`)

If controlled and measured, use the lifetime compute-use share attributable to the case system. Exclude asset and energy already in a purchased hosting record.

- Selected flow: Server computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Use attributable quantity per reference flow from `cp_assets`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `wales-environmental-data-guide`, `pef-physical-causality`
- Range: Tagged asset ledger reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: item/item
  - Basis: For a tagged authority-controlled server with separately scoped hosting, divide attributable item-equivalents by positive starting item stock of the same unit. Allocate via comparable compute-use units over that same server’s service life. Reconcile assigned shares, other documented uses and any residual, with each asset or treatment handover booked once. A reused unit remains in the service ledger until its verified retirement.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `pef-physical-causality`

###### Office building usable floor-space service (`asset_office`)

Use this row when owned or leased office space is material to the study and a matched area-time service profile is used. Sum usable floor area by zone times attributable occupied time in years to obtain the cohort’s m²·years. Use this observed amount directly for the area-time service and normalize it once through close_and_count. For an office capital stock or lifecycle inventory representation, use the distinct matching exchanges and native units specified in estate_capital_reconcile. Choose one representation for the same floor space and reconcile utility, rental and hosting coverage.

- Selected flow: Office building usable floor-space service
- Flow property / unit: Floor area-time / m²·year
- Amount rule: Use attributable area-time per reference flow from `cp_assets` zone and occupancy records.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `wales-environmental-data-guide`, `pef-physical-causality`

#### Outputs

##### Waste flows

###### Office sanitary wastewater (`office_sewer`)

Collect discharged domestic wastewater or a justified water balance adjusted for non-discharge, and match receiving treatment.

- Selected flow: Office sanitary wastewater
- Flow property / unit: Volume / m3
- Amount rule: Use attributable quantity per reference flow from `cp_assets`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `wales-environmental-data-guide`, `pef-physical-causality`
- Range: Matched single-outlet sanitary water balance
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: m³/m³
  - Basis: For shared Welsh assessment and panel office discharge, divide measured sewer flow by positive total liquid input plus documented net storage depletion. Match site, time, physical allocation scope and volumetric conditions. Include all contributing mains and other liquid inputs, and reconcile other outlets, losses and metering uncertainty. At a treatment inlet use only the reconciled site-attributable volume. If the balance cannot close, use individual discharge records.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `pef-physical-causality`

###### Discarded laptop computer (`asset_e_waste`)

Use measured retired laptop mass and licensed treatment records across the attributed service life; only add a separate disposal exchange when asset inventory has not embedded that disposal.

- Selected flow: Discarded laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Use attributable quantity per reference flow from `cp_assets`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `wales-environmental-data-guide`, `pef-physical-causality`
- Range: Tagged asset ledger reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: For one retired assessment laptop whose treatment is outside the asset profile, divide apportioned waste mass by positive the independently weighed net discard mass of the same unit. Allocate via compatible lifetime device use associated with the tagged discarded unit. Reconcile assigned shares, other documented uses and any residual, with each asset or treatment handover booked once. A reused unit remains in the service ledger until its verified retirement.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `pef-physical-causality`

##### Elementary flows

###### Fossil carbon dioxide to air (`office_gas_release`)

Where on-site boiler fuel is separately modelled, derive the attributable fossil occupant-heating carbon dioxide from fuel records and matched combustion factors. Do not double count bundled on-site combustion. Where the actual release environment supports a finer air compartment, use the corresponding verified fossil CO₂ exchange. Reconcile the other material combustion species to the complete combustion inventory. Apply the named fossil CO₂ exchange for direct release to non-long-term air with no evidenced finer receiving compartment. Confirm the fuel fossil carbon share separately for a blend.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Use attributable quantity per reference flow from `cp_assets`.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `epa-ghg-hub-2024`
- Range: IPCC fossil CO₂ factor uncertainty
  - Range role: Uncertainty range (`uncertainty_range`)
  - Lower: 54300
  - Upper: 58300
  - Unit: kg/TJ
  - Basis: Per TJ of attributed pipeline natural gas at net calorific value for commercial and institutional stationary combustion, IPCC Energy Table 2.4. Multiply by the documented fossil-fuel energy and keep all non-fossil contributions separate. Use direct measurements or a better matched fuel-specific factor where available.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-2006`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_cohort | Cohort denominator and traceable application history | Group entrants by a declared intake window, authority and declared route. Include all same-service initial entries after receipt, including entries ultimately closed without an eligible delivered notice. Let their attributable qualifying work or unsuccessful pursuit remain in that cohort. Trace repeat submissions to the same venue using prior case keys and dates. No duplicate output for revised submissions, corrected letters, duplicated channels, deferred panel reappearances or a subsequently issued certificate. A later genuinely different venue is assessed separately. | uk-first-application, pef-physical-causality |
| a_group | One group file and multiple venues | When group policy or a national operator's service-wide evidence is reviewed centrally, identify the activity once, link each venue actually receiving it and allocate the common part by documented compatible record review or support workload. Keep each venue's site visit and specific review direct. Retain both in-scope and other actual beneficiaries in the driver denominator. For each counted venue, match the group decision’s award scope and the dated first-notice evidence to that venue. | uk-first-application, pef-physical-causality |
| a_panel | Committee and supporting shared resources | Assign logged venue-specific reading, moderation and discussion directly where possible. Subdivide fixed meeting time, room demand and platform use wherever supported. Allocate the remaining common activity by compatible minutes or other documented physical demand across every actual case and purpose in that pool, including deferrals, unsuccessful cases, later returns, provisional reviews and cases from other jurisdictions if present. Allocate one shared leg or trip once to its actual purposes before allocating to cases. Pay, grant amounts or count of favorable decisions are unsuitable driver substitutes. | uk-first-application, welsh-assessment-procurement, pef-physical-causality |
| a_relation | Utility, device and supplier pools | Where direct measurements are absent, connect the pool to its underlying use. Use occupied area-time for HVAC or office allocations where supported, device usage for terminals, and measurable compute/storage/network drivers for hosted work. Treat an outsourced package as the reporting basis or subdivide by supplier records. Shared resource denominator covers its full measuring window and all physical uses, without output eligibility restriction. Reconcile direct allocations, residual shares and any measured idle/unassigned residual to the original total. | wales-environmental-data-guide, pef-physical-causality |
| a_assets | Asset life and office area-time | For an office area-time service, use one usable floor-area and period definition and reconcile studied, other and unoccupied uses to the available area-time during that period. For capital stock or full asset lifecycle inventory, define a positive compatible total useful-life driver and reconcile cohort, other uses, supported future use and explicit residual. Register replacement, maintenance, renovation, transfer, retirement and collection once when observed. Disclose unsupported service life or material residuals and review completeness. | pef-physical-causality |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_docket | p_docket | Application intake and digital activity | Application register with endpoint and hosting records | Venue key, intake time, existing eligibility key, submission versions and case state, endpoint power or duration, provider compute and stored volume-time, transfer volume, metering period | Join the full application project number with the venue-based ledger and attach invoices and technical usage logs. Track every submission, including ineligible closures after entry and distinct venues under one parent account. Sum actual physical quantities assigned to the cohort per reference flow. Keep all eligible and ineligible post-receipt work and every actual service-pool user for allocation. | recorded intake dates, kWh, vCPU-h, GB-month, GB | Every receipt and each supplier or meter period | Declared intake cohort and all matched resource windows | Welsh assessor and shared partnership platform, including contracted service where assigned | per reference flow | Dated portal acknowledgement, receipt and workflow record, meter data and provider scope statement |
| cp_assess | p_assess | Assessment, clarification, grouped evidence and moderation | Assessment worksheet, document history and assessor activity log | Case and venue key, individual or common evidence, actual linked venue beneficiaries, review and QA time by task and provider, electricity, print sheets and paper grade, toner and waste treatment | Match desk review and moderation to requirements on governance, collections and users. Check the shared dossier and lead venue references before assigning staff time or document use. Assign direct case records and split evidenced common records once across all beneficiaries, then report per reference flow. | review minutes, kWh and kg | Each evidential review or clarification cycle | Intake to first qualifying notification or closure without Full Accreditation | Government assessor, contracted assessor and actual moderation locations | per reference flow | Assessment, document version, group cross-references, time and printing records and weighed treatment entry |
| cp_visit | p_visit | Verification at the venue and mobilization evidence | Dated visit checklist, journey and visit activity record | Venue key, reason, date, actual cancellation or completion, uptake of document review, exhibition and storage tour and catalogue retrieval, actual assessor/travel mode, departure and return legs, actual passenger count and driver convention by segment, purchase basis by vehicle or passenger, vehicle and fuel data, observed extra host load | Reconcile venue visit evidence with the assessor log, including cancellations or substitutions. Attribute actual legs, including aborted or shared travel, once. Distinguish purchased whole-vehicle service, purchased passenger service measured by rider and fuel for scheme-controlled vehicles. Record the relevant physical unit, actual passenger count and driver-counting convention. Identify empty or repositioning legs and send attributed quantities to close_and_count for normalization. | visit occasions, vehicle-km, passenger-km, L, kWh and kg | Each trip, attempted trip, visit or documented variation | Case interval from intake to official outcome or administrative closure | Route and actual assessed premises, including applicable off-site storage | per reference flow | Partner site checklist, log and matching fuel, travel or host measurement evidence |
| cp_panel | p_panel | Panel agenda and decision, common resources | Completed assessment bundle, issued agenda, panel minutes and operations log | Venue key, assessment completed or deferred, final determination, meeting mode and participants, shared agenda time by actual case/purpose, room and endpoint/venue data, provider video use, travel and venue extent | Join dated committee records with supplied meeting resources and any expenses, including volunteer or delegated partner activity. Declare purchased service boundaries and identify post-award or other scheme casework in the same pool. Use the full positive compatible driver total for all uses served by the same resource pool, including out-of-scope, unfinished and zero-output cases. Eligibility restricts the reference output count only. Sum the allocated cohort activity per reference flow. | agenda minutes, participant-h, room-h, passenger-km, kWh | Each moderation session, panel docket or adjournment | Complete actual meeting cycles serving the cohort including other work in each resource window | Panel venue, delegates' endpoints, travel and partnership operations | per reference flow | Agenda and venue logs, travel or meeting records and circulation of final determination or rationale for deferral |
| cp_notice | p_notice | First Full Accreditation outcome and formal notification | Panel determination and secure notification event ledger | Stable venue key including prior key history, official status, final decision identifier and award scope, notice recipient, actual first communication timestamp and channel, confirmations and retries, retention clock, complete route version, notice consumed resources | Use the venue key to link the panel’s final award scope to the dated record of the first authorized notice sent or made available for that venue. Reconcile duplicate transmissions, corrections and resubmissions for the same venue. In group dossiers, record the match for each venue counted. Maintain closed no-output, pending and carry-forward registers. Apply the Decision panel and Award letter stages in the first-application guide. Record the public register's review date separately from the first notification timestamp established by the sent letter or portal notice. Count one item per unique venue at first delivered Full Accreditation under this route. Send the closed cohort reference count to close_and_count after resolving carry-forward. | item, kWh and GB | Each dissent, deferral, closure, qualifying notification and reissue, plus cohort closing reconciliation | Trace across reporting intervals from entry through first delivery or documented final closure | Public provider correspondence system and case record | per reference flow | Authorized Full Accreditation decision with venue scope, dated dispatch or portal proof matched to the venue, and signed reconciliation |
| cp_assets | p_assets | Shared estate, devices and final treatment | Asset, billing, utilization and waste registers | Meter/zone and asset keys, direct consumption and building shared totals, floor-area times, device/runtime, capacity and asset ownership, maintenance and retirement, tenant use, future use and closing residual, transfer waste routing and embedded supplier scope | Use estate meter and occupancy logs for central and delegated offices. Join device and hosted service information to user and asset inventories. Record usable floor area, zones and occupancy intervals. For area-time services reconcile occupied and unoccupied use over the recorded period. For capital stock and lifecycle inventories verify compatible lifetime driver amounts and treatment receipts. Check supplier coverage so each office service or capital contribution and its included operating inputs are accounted for once. After closing the ledger, provide cohort numerators to close_and_count for normalization. | kWh, m3, kg, item, m², m²·year and device activity-time | Each bill, inventory period and asset activation, transfer or retirement | Full meter interval and full supported service life for asset allocations | Authority, panel and commissioned provider infrastructure, including third-party assets only where separate and evidenced | per reference flow | Meter, estate boundary, useful service life, project allocation, maintenance, replacement and retirement records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| close_and_count | All inventory rows | Close the intake cohort only after each entrant has either a verified first result or a documented terminal state. Preserve open work in its case ledger across calendar windows until closure and reconcile opening work plus new activity to closed work and remaining work. Sum direct and causally allocated physical quantities of supported closed first-entry work, including unsuccessful entries. Divide each unnormalized cohort numerator in its native exchange unit by the positive count N of distinct first Full Accreditation notices. Apply N once, at this step. Match capital and area-time service quantities to distinct exchange units and count each floor-space contribution once. If N is zero, report only the cohort burden. | cp_docket, cp_assess, cp_visit, cp_panel, cp_notice, cp_assets | Physical flow quantity per reference flow | uk-first-application, pef-physical-causality |
| pool_reconcile | Shared panel, dossiers, trips, ICT and utilities | For each measured pool subtract directly assigned quantities once. Multiply the nonnegative residual by the relevant compatible case or activity driver divided by the positive total compatible driver across all actual users of that pool. If identifiable residual is physically idle, report its disposition and whether it is attributable overhead. Do not use inappropriate denominators or silently divide a zero driver. Confirm the aggregate reconciles with the whole pool. | cp_docket, cp_assess, cp_visit, cp_panel, cp_assets | Reconciled physically assigned amount per resource pool | pef-physical-causality, wales-environmental-data-guide |
| travel_reconcile | Travel and field operations | Sum actual travel legs by mode. Convert units once to match a vehicle, fuel or passenger dataset. For actual measured fuel and direct combustion include each supported emission species outside bundled transport. Do not count suppressed or hypothetical travel. Use evidence of zero where no trip occurred and retain any actual aborted-trip resources. | cp_visit, cp_panel | Attributed travel and associated physical flows by case | wales-environmental-data-guide, pef-physical-causality |
| asset_reconcile | asset_laptop, asset_server, asset_office, asset_e_waste | Sum attributable usable floor area times occupied years by zone to form the asset_office cohort numerator in m²·years. Reconcile occupied and unoccupied use against available area-time during the recorded period. Allocate the other assets and separate treatment using compatible lifetime-use shares. Verify assigned amounts and residuals against each ledger total. Send the cohort numerators to close_and_count in their native units. | cp_assets | Cohort m²·years of office-space service and other device or treatment exchanges in their native units | pef-physical-causality |
| estate_capital_reconcile | Alternative office capital representation | Use separate matched exchanges for office capital stock in m²-equivalents or for each full lifecycle inventory exchange in its native unit. Multiply each stock or lifecycle quantity by its attributable area-time share of a positive compatible lifetime area-time total. Reconcile assigned shares and residual against the capital ledger and book original stock once. Exclude asset_office area-time service for the same building contribution. Submit attributable cohort numerators to close_and_count in their native units. | cp_assets | Cohort m²-equivalents of capital stock or lifecycle exchanges in their original units | pef-physical-causality |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_evidence | Recognition register and cohort | Reconcile the submitting organization and all venue histories to authoritative evidence. Keep award, no-output closed and carried cases traceable without exposing confidential applicant data. Audit a sample of duplicate channels and represented panel agendas. | Counted venue register and case-matching ledger |
| dq_physical | Provider records and representativeness | Collect activity by geography, time, route and supplier. Provider or entity greenhouse-gas reports describe reporting methods and pools. They do not establish amounts for a museum assessment. Screen missed fuel, fleet or host inputs, and explicitly state coverage of non-measured resources. | Source-period register, physical inventory, dataset boundaries and missing-data disclosure |
| dq_procurement | Delegated inputs | For any assessment contractor or system vendor, document the work the authority commissioned, its actual mode and scope and any use of supplier estimates. Keep routine museum activities and purchased case support distinct, and reconcile physical rows to the provider's reported service boundary. | Contract scope, delegated activity inventory and non-overlap cross-check |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_identity | Output gate | Verify one venue identifier, eligibility link, dated application receipt and documented completion against the applicable 2018 Standard. Match that venue to the scope of the final Full Accreditation decision and dated dispatch or portal evidence of its first official notification. If documentary evidence conflicts, hold the output count until reconciled. Use the public register and recipient announcements as corroboration of accreditation status. | uk-first-application, wales-accreditation-register |
| v_counts | Cohort closure | Reject duplicate venue-level outputs, or a numerator compiled from a different intake cohort or route. Count exactly zero for unsuccessful or unresolved outcomes. Reconcile closure or carry-forward for every initial application, including activities before and after a pending year boundary. A cohort with no positive outputs can report burdens only and must not report a per-reference inventory. | uk-first-application, pef-physical-causality |
| v_resource | Physical closure | Reject negative residuals, nonpositive shared driver totals for allocated activities, duplicated supplier inputs, mismatched driver units and unsupported zero trip or supplier values. Reconcile office space service on the recorded area-time basis and verify that the capital route closes on its compatible lifetime driver and native inventory units. Reject conversion of m²-equivalents to m²·years by relabelling and simultaneous booking of the same office service and capital stock. Record material unresolved allocations. A negative or unknown amount remains unresolved rather than being substituted by zero. | wales-environmental-data-guide, pef-physical-causality |
| v_modes | Casework comparability | Verify report and data marking the assessment and panel modes as actually delivered. Report evidence for a desk/onsite mix if applicable and disclose strata, hours, trip coverage and providers separately. Reassess applicability if the case follows a revised procedure, is a return, or offers an unverified partial or positive status surrogate. | uk-site-visit-protocol, uk-2026-transition-announcement |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional secondary_dataset representing the first formal notification of Full Accreditation for an eligible Welsh museum venue. |
| downstream_use | Link one administrative accreditation service as a downstream input in a museum organisation or project LCA. Match the 2018 Standard route, first-notice delivery rule, treatment of closed entry work and reporting periods. |
| allowed_use | Use documented first-entry public route evidence and disclosed mix or separately measured assessment and panel modes. |
| excluded_use | Routine museum provision or facility environmental declaration, grant administration, private certification, and venue returns or approvals under an unverified standard. |
| required_metadata | Reference venue and authority scope, version, first delivery gate, cohort closure accounting, ledger evidence, shared assets and supplier coverage. |
| required_quality_disclosure | Disclosure of actual counted determinations, unsuccessful and pending populations, data gaps, contracted use, background boundaries and geographic/temporal representativeness. |
| update_trigger | Change in standard, venue eligibility or scale, field assessment practice, panel authority or notification gate, or new platform/case result evidence affecting service equivalence. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-frozen-cpc-3 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 490–494 and 527](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Culture-facility support administration and adjacent public or physical service boundaries. |
| uk-first-application | official_guidance | [UK Accreditation Partnership eligibility and first application guide, November 2024, PDF pp. 3, 10–11 and 13–17](https://www.gov.wales/sites/default/files/publications/2025-10/Museum-accreditation-eligibility-guidance.pdf) | Establishes first-application eligibility and scope, and on PDF p. 16 (printed p. 15) distinguishes the panel decision, the outcome letter sent by email or Grantium, and the later award certificate. |
| uk-2018-standard | standard | [UK Museum Accreditation Standard, November 2018, PDF pp. 2–7](https://www.gov.wales/sites/default/files/publications/2019-05/museum-accreditation-scheme-standard.pdf) | Criteria concerning organizational health, collections, and users and their experiences. |
| uk-2018-legacy-outcomes | official_guidance | [UK Museum Accreditation supporting guidance for the 2018 Standard, pp. 81–83](https://nimc.co.uk/wp-content/uploads/2023/05/accreditation_guidance_2018.pdf) | Decision authority and distinction between full, deferred and provisional statuses for new entrants and existing participants. |
| wales-accreditation-register | dataset | [Welsh Government Accredited museums in Wales, University museums table, entry 2551](https://www.gov.wales/accredited-museums-wales-html) | Lists Bangor University Museum under accreditation number 2551 and reports the date of last review. Corroborates recorded accreditation status. |
| bangor-recipient-case | official_guidance | [Bangor University museum festival announcement, 22 October 2025, first-accreditation case paragraphs](https://www.bangor.ac.uk/news/2025-10-22-welsh-museums-festival-offers-a-golden-opportunity-to-see-rare-specimen-0) | Reports the first accreditation of Bangor University’s museum collections, including the Brambell Museum. |
| uk-site-visit-protocol | official_guidance | [UK Museum Accreditation site visit outline, PDF pp. 1–2](https://nimc.co.uk/wp-content/uploads/2024/12/Museum-Accreditation-site-visit-outline.pdf) | Evidence-document check, storage and display tour and collection documentation demonstration. |
| welsh-assessment-procurement | official_guidance | [Welsh Government contract award JAN497263, abstract and §§1.4–1.6.1](https://www.sell2wales.gov.wales/Search/Show/Search_View.aspx?ID=JAN497263) | Actual delegate support spans different application and review outputs. Commodity codes and spending do not establish service CPC or physical amounts. |
| uk-2026-transition-announcement | official_guidance | [Northern Ireland Museums Council, accreditation transition announcement, 1 December 2026](https://nimc.co.uk/news/new-accreditation-standard-published-in-first-major-milestone-for-accreditation-scheme-redesign/) | Documented transition to new standard, application process, and platform. Check case version before using the 2018 route. |
| uk-2026-standard | standard | [UK Museum Accreditation Standard, December 2026, PDF pp. 3–7](https://nimc.co.uk/wp-content/uploads/2026/12/ACE496-Accreditation-V7.pdf) | Successor standard and scope distinction only. |
| wales-environmental-data-guide | official_guidance | [Welsh Public Sector Net Zero Carbon Reporting Guide 2026, printed §§5.3, 7.3–7.6, 8.1–8.2 and 9](https://www.gov.wales/sites/default/files/publications/2026-04/welsh-public-sector-net-zero-carbon-reporting-guide_0.pdf) | Evidence of physical data collection methods and travel, estate and fuel measurement without case-level observations. |
| pef-physical-causality | method_factor | [Commission Recommendation (EU) 2021/2279, Annex I §§4.4.3, 4.4.4 and 4.5](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230) | Physical travel accounting, capital goods screening, subdivision and physically related allocation principles. |
| epa-ghg-hub-2024 | method_factor | [U.S. EPA Emission Factors for Greenhouse Gas Inventories, 5 June 2024](https://www.epa.gov/system/files/documents/2024-02/ghg-emission-factors-hub-2024.pdf) | Table 1 illustrates stationary-combustion gas-specific factors and their fuel or higher-heating-value basis. Table 2 illustrates direct mobile CO₂ per fuel unit, and Tables 3–5 distinguish other combustion gases. Select a factor for the actual jurisdiction, fuel blend, equipment and period. Report fossil CO₂ by mass and retain the underlying source and conversions. |
| `ipcc-energy-2006` | method_factor | IPCC 2006 Guidelines for National Greenhouse Gas Inventories, Volume 2 Energy, Table 2.4 and 3.2.1. [Preserved full-volume copy](https://beta.ghg.inergy.vn/upload/others/2025/03/27/Vol%202%20-%20IPCC%202006%20-%20Energy%20-%20B%E1%BA%A3n%20%C4%91%E1%BA%A7y%20%C4%91%E1%BB%A7-ed024a64-eec2-4c39-a541-15fe744889cd.pdf) | CO₂ factor uncertainty for matched fuel and combustion categories on a net calorific value basis. |
