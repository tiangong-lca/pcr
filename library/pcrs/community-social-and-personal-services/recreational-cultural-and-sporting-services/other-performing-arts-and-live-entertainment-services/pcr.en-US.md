---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.other-performing-arts-and-live-entertainment-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Commissioned stage lighting operation for one live theatre performance

## 1. Scope and Applicability

Apply to externally contracted execution of stage lighting for one identified live theatre performance at one venue. The operator receives the approved lighting plan and stage-management instructions, prepares and tests assigned gear, executes digital-console lighting cues and agreed manual overrides during the live performance, and strikes or returns the assigned gear and restores the venue's lighting configuration as agreed. A venue supplying house crew may qualify when the lighting scope and custody of equipment and power can be traced separately. A combined technical contract qualifies for this dataset only if the lighting operations, activity and joint burdens are separable.

CPC 3.0 subclass 96290 expressly includes operation of lighting equipment for performing arts. This route leaves out creative lighting design sold separately, equipment hire without operation, sound and projection, stage-management calling as a separate output, rights management, promotion, venue operation and performer services. The case record corroborates a separately recognizable role and actual cueing. It does not establish one case with independently metered lighting and a signed standalone acceptance record. (unsd-stage-lighting, massey-lighting-duties, massey-technical-rates, lyceum-lighting-work, adlib-stage-operations)

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.other-performing-arts-and-live-entertainment-services |
| classification_refs | CPC 3.0 `96290` Other performing arts and live entertainment services (narrower). |
| covered_products | Contracted live execution of one theatre performance's stage lighting, with assigned lighting preparation and closure. |
| excluded_products | Standalone lighting design, equipment-only hire, venue service, other technical disciplines and event presentation as a whole. |
| representative_product | A cue-list theatre performance with a digital lighting console and controllable stage luminaires. |
| production_route | Confirm approved inputs, prepare, rig, focus and rehearse the assigned system, run the performance, strike/reset and hand off evidence of execution. |
| market_state | Executed and accepted service after contractual restoration and actual handoff. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Operation of the stage-lighting service for one identified live theatre performance, from the agreed approved technical handover to verified completion. |
| How much | One accepted performance-specific lighting operation service. Each performance in a run has its own execution record. |
| How well | Evidence shows use of the agreed cue list or authorized revision, delivery of agreed cues or accepted deviations during the completed performance, and completion of agreed return or reset and technical sign-off. |
| How long or cycle | Include assigned preparation and rehearsal intervals, lighting support for the actual show plus interval standby, and contracted strike/reset, with necessary corrective work until both actual handoff and documented acceptance. Closure requires all these conditions. |
| reference_flow_link | `operated_stage_lighting` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted live theatre stage-lighting operation service |
| Reference flow property | Number of items (01846770-4cfe-4a25-8ad9-919d8d378345) |
| Reference unit group | Units of items (5beb6eed-33a9-47b8-9ede-1dfe8f679159) |
| Reference unit | item |
| Required qualifiers | Contracted lighting scope and event identifier; venue; rig and power custody; fixture and console configuration; approved cue sheet and change authority; rehearsal and actual performance intervals; shared usage and geography; handoff and acceptance with exclusions. |

Declare each required qualifier in dataset metadata, process notes or the reference flow comment. If the contract covers a run, identify the accepted performances and the common preparation or strike covered by their acceptance.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_output | Accepted service | Number of items | item | Count qualified accepted performances only. Cue counts, operator calls, audience and ticket counts remain qualifiers or observations. |
| m_energy | Electricity | Energy | kWh | Use unique metered intervals or calibrated actual device-state power times observed duration. Convert once at 1 kWh = 3.6 MJ if needed. A console level, lamp rating or cue count is insufficient as actual electrical demand. |
| m_kit | Reusable lighting gear | Number of items | attributable item-equivalent | Keep a discrete physical asset count and allocate each unit's life-cycle inventory by its documented useful service. The prorated unit is distinct from count of accepted output. |
| m_freight | Documented freight and discarded device | Transport work or mass by distinct exchange | t·km or kg by distinct exchange | Use actual shipment mass and route distance, or measured net discard mass with transfer record, respectively. Preserve separate exchanges and treatment. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified show at one venue with supplied approved design, cue specifications and stage-caller contact. Assigned lighting crew, fixture control, facility and power custody are recorded before the operator begins commissioned preparation. |
| starting_condition_role | Operational service input and qualification condition. |
| product_classification_scope | Execution of assigned lighting within CPC 96290 and performance-specific technical closure. |
| recursive_input_rule | Link geographically and technologically matching electricity, equipment, actual transport and treatment upstream or downstream once when they serve this contract. |
| upstream_dataset_requirement | Document what house equipment and power or supplier services cover before rebuilding attributable assets, transport and kWh. Require distinguishing site and technology of matched datasets. |
| disclosure | Identify each inclusion/exclusion, equipment type, energy geography and period, supplier cut, temporary storage or return, allocation basis and unresolved ranges. |

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| b_prepare | From authorized preparation | Include job-specific pre-programming and equipment movement, rig preparation, patch and focus, device check and covered rehearsal. Take creative design and standing venue availability as supplied boundary conditions. | lyceum-lighting-work; adlib-stage-operations |
| b_live | Execution and technical closure | Include operator-driven lighting, powered reserve and equipment kept available across intervals, actual technical retries and coordinated follow-spot operation when within scope, agreed strike and return/restoration. Include covered corrections until both verified actual handoff to the commissioner and documented acceptance. Count no cancelled or incomplete performance as output. | massey-lighting-duties; lyceum-lighting-work |
| b_split | House loads or technical bundles | Include the demonstrably attributable share of house-supplied lighting equipment, power and additional actually affected facility power regardless of the payor. Keep general house lighting for building use, emergency lighting, ordinary HVAC, audio, media projection, independently provided stage calling, box office and audience travel out. Reject an indivisible combined data set for this reference flow. | massey-lighting-duties; adlib-stage-operations; doe-metering-2010; ec-pef-allocation-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| prepare_lighting | Prepare, check and rehearse | required | Where assigned preparation is required, including virtual pre-programming if commissioned. | foreground_production | Attributed activity per accepted performance. |
| operate_and_reset | Run performance and close | required | Each closed job, with repeats, reset and corrections as actually required. | foreground_production | `operated_stage_lighting` |

Inventory cards give representative atomic exchanges with the process recorded at the actual site and interval. Add other material device types, energy supplies, consumables, freight legs, event-induced crew transport and waste individually when evidenced. Ordinary commuting stays out. Consolidate repeats of the same physical exchange only after reconciling site, time, role and ownership. Exclude the equivalent capital or service burden wherever an already linked inventory demonstrably covers it.

### Process: Prepare, check and rehearse (`prepare_lighting`)

#### Inputs

##### Product flows

###### Grid electricity during lighting preparation (`prep_grid_electricity`)

Use the attributable supply of each preparation facility, from pre-programming or rig check to the recorded transition from preparation to show operation, including any assigned rehearsal. Preserve separately measured device and facility coverage boundaries.

- Selected flow: Purchased grid electricity for lighting preparation
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_prep_grid_electricity`
- Sources: lyceum-lighting-work; doe-metering-2010; nist-si-energy

###### Purchased diesel truck transport for lighting kit (`lighting_freight`)

Count only documented show-related dispatch or return apportioned to this rig and its lighting work. Keep dispatch and return records distinct with actual timing, and total the attributable legs once under this logistics exchange. Select a separately identified mode for any other leg.

- Selected flow: Diesel truck freight transport service for lighting equipment
- Flow property / unit: Transport work / t·km
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_lighting_freight`
- Sources: adlib-stage-operations; ec-pef-allocation-2021

### Process: Run performance and close (`operate_and_reset`)

#### Inputs

##### Product flows

###### Grid electricity during live operation and reset (`show_grid_electricity`)

Measure the attributable show-phase operating, standby, covered maintenance and strike/reset load. Include operator station, supplied control and stage fixtures once, with attributed additional facility draw if independently evidenced.

- Selected flow: Purchased grid electricity for live stage lighting operation
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_show_grid_electricity`
- Sources: lyceum-lighting-work; doe-metering-2010; nist-si-energy

###### Digital stage-lighting console use (`lighting_console`)

Include console life-cycle share across preparation, rehearsal and operation, with a distinct compatible backup console unit if actually reserved. Split shared video service use from lighting. Model separately a backup computer if actually used.

- Selected flow: Digital stage-lighting control console
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_lighting_console`
- Sources: lyceum-lighting-work; adlib-stage-operations; ec-pef-allocation-2021

###### Moving-head LED wash luminaire use (`moving_led_wash`)

As representative controllable wash fixtures, count separately the actual connected units and synchronize use or reserved time with patch maps and rehearsals. Attribute applicable equipment life-cycle shares instead of counting full replacement of each installed unit.

- Selected flow: Moving-head LED stage wash luminaire
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_moving_led_wash`
- Sources: adlib-stage-operations; lyceum-lighting-work; ec-pef-allocation-2021

###### Fixed LED batten luminaire use (`fixed_led_batten`)

This separately listed fixture uses its actual supplier inventory or technology-matched assets with life-cycle share. Repeat the allocation for relevant different fixture technologies as separate atomic flows, retaining the actual fixture mass if the selected dataset has a mass basis.

- Selected flow: Fixed LED stage batten luminaire
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_fixed_led_batten`
- Sources: adlib-stage-operations; lyceum-lighting-work; ec-pef-allocation-2021

#### Outputs

##### Product flows

###### Accepted theatre stage-lighting operation (`operated_stage_lighting`)

Produce one after the completed live presentation, agreed reset/returns, and verified actual delivery of the technical handoff and client acceptance. Record each performance result individually.

- Selected flow: Accepted live theatre stage-lighting operation service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operated_stage_lighting`
- Sources: massey-lighting-duties; unsd-stage-lighting; ec-pef-allocation-2021

##### Waste flows

###### Discarded failed LED stage luminaire (`discarded_stage_led`)

Return reusable or repairable kit to its asset ledger. Record an actual LED luminaire handed to waste treatment, with measured net mass and handling route. Attribute treatment once through either the asset life-cycle ledger or a documented incremental contract-specific residual treatment outside that ledger.

- Selected flow: Waste LED stage luminaire
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_discarded_stage_led`
- Sources: massey-lighting-duties; ec-pef-allocation-2021

## 7. Allocation and Co-product Handling

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| a_subdivide | Shift, site, or technical bundle | Assign direct records to lighting by circuit, attributable equipment, crew activity and actual site/time. Use a matched bundle supplier inventory plus evidenced uncovered lighting components, or reconstruct the lighting with mutually exclusive and jointly complete physical components. Map each input, including any client-paid or venue-provided equipment, and count it once. Where neither route resolves lighting from other outputs, disclose the gap and do not claim a complete comparable service. | ec-pef-allocation-2021; adlib-stage-operations; massey-lighting-duties |
| a_shared | Shared circuits, console or common preparation | Use lighting-only measured demand first. Subtract disjoint measured child circuits before partitioning a shared meter residual among all concurrent beneficiaries with demonstrably relevant physical drivers. Allocate common preparation/reset across the documented benefiting performances by measured intensity and duration or attributable technical work. Use equal per-show division only when comparable cue scope, assigned rig and duty records substantiate equal benefit. Show reconciliation of all purchasers and other service shares at each partition. | doe-metering-2010; adlib-stage-operations; ec-pef-allocation-2021 |
| a_life | House, supplier and operator reusable assets | Use an all-user life ledger per asset, including users outside theatre lighting. Choose the causally appropriate service measure, such as load-weighted operating hours or verified reservation/use intervals where allocation of unavailable capacity is significant. Capture manufacture, applicable maintenance and end of life consistently. Include known elapsed use plus documented remaining useful life. Disclose model/basis, unallocated future fraction and sensitivity to uncertain retirement. At verified retirement cumulative fractions over all users and periods sum to 1. Use no substitute price or entire capital purchase charge. Reconcile changes and prevent double allocation between a venue, rental service or operator. | ec-pef-allocation-2021; lyceum-lighting-work |
| a_wip | Retests, cancelled performances and incomplete contracts | Keep repeated testing or repaired execution in the actual assigned job. Carry opening and closing work in progress by job and phase to the final accepted or failed cohort exactly once. A cancellation produces zero functional output and preserves actual lighting preparation, strike and corrective burdens. Record isolated failed work separately. For a comparable recurring closed cohort include unresolved failed-job burdens attributable to that cohort in its numerator with supported causality, using its accepted performances as denominator. Use no coefficient from seasons with unrelated work and publish no per-show result for N = 0. | ec-pef-allocation-2021; massey-lighting-duties |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_prep_grid_electricity | prepare_lighting | prep_grid_electricity | Interval meter or matched device state | Circuit and circuit coverage, meter interval kWh or matched actual W and time, venue and batch/site identity | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kWh | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_lighting_freight | prepare_lighting | lighting_freight | Traceable order or supplier record | Shipment ID, actual transport type and route km, measured manifested and all co-loaded masses, other confirmed coverage | Reconcile original site/activity or supplier measurements with the unique job and boundary. | t·km | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_show_grid_electricity | operate_and_reset | show_grid_electricity | Interval meter or matched device state | Circuit/meter map, non-overlap interval kWh, measured fixture and console state draws, cue/state and standby windows | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kWh | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_lighting_console | operate_and_reset | lighting_console | Traceable order or supplier record | Asset ID/type, owner, used or reserved states, commercial lights/video use split, actual and remaining all-user life | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_moving_led_wash | operate_and_reset | moving_led_wash | Traceable order or supplier record | Fixture/model/owner, quantity, circuit, assigned lighting activity, all-user use life and included upstream parts | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_fixed_led_batten | operate_and_reset | fixed_led_batten | Traceable order or supplier record | Asset fixture type, model or owner, actual counts and mass if needed, allocated active/reserved intervals, cumulative use | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_operated_stage_lighting | operate_and_reset | operated_stage_lighting | Traceable order or supplier record | Performance ID/date, cue sign-off or accepted exceptions, restore/returns log, handoff receipt, written acceptance | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_discarded_stage_led | operate_and_reset | discarded_stage_led | Traceable order or supplier record | Asset ID, actual discard authorization, weigh or matched measured mass, handover docket and treatment route, asset inventory coverage | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_service | Cue operations and shared closure | N = count of distinct performances with live lighting completed and accepted, actual agreed technical handoff received and relevant return/reset obligations met. For a defined closed cohort, sum each attributed physical exchange for accepted and supported failed activity, and divide each by the same N. Report zero and do not divide when N = 0. Use opening plus current activity minus closing work in progress and reconcile reversals when re-opened. | Closed contract scope, approved cue sheets and deviations, actual times, return/reset logs, handoff evidence and signed acceptance, WIP ledger | item and quantity of each exchange per item | massey-lighting-duties; lyceum-lighting-work; ec-pef-allocation-2021 |
| c_power | Lighting and support kWh | Sum non-overlapping measured lighting kWh and the justified residual share. If an interval lacks meter data, integrate matched actual W × observed hours ÷ 1000 for lighting channel/fixture and console state groups, including backup or intermission standby when powered. Match energized phases, lamp intensity/power modes and control configuration. Keep preparation and show-through-close meter windows disjoint and reconcile parent and child meters before dividing by N. Use the site-specific grid supplies. Convert to MJ once if needed. | Site, circuit hierarchy and meter timestamps, power profile at relevant cue load and durations, affected measured facility load, beneficiary driver | kWh per accepted service by grid location | doe-metering-2010; nist-si-energy; lyceum-lighting-work |
| c_equipment | Reusables and actual discard | For each asset, cohort usage share = supported attributable useful units ÷ documented whole-life useful units. Multiply by the matched life-cycle inventory for one physical asset, sum by distinct technology and divide by N. Apply measured unit mass only if matching a mass-based asset dataset. Reconcile actual returns, repairs and discarded devices. If the linked asset inventory already includes treatment, record the actual waste handover as evidence without counting the treatment again. | Asset IDs, custody, all-user measured or logged useful use, remaining service, weighed mass when needed, applicable waste route and inventory boundary | item-equivalent or masses by applicable exchange per service | ec-pef-allocation-2021; massey-lighting-duties; lyceum-lighting-work |
| c_logistics | Freight and other commissioned transport | Sum relevant actual payload mass in tonnes × leg km by actual mode for the consigned lighting share. Include verified return legs and ensure any allocated empty legs are covered once under the corresponding supplier inventory or separately with an appropriately matched vehicle operation dataset. Where mass misrepresents capacity use, require a documented supplier allocation and a matching activity unit. Attribute only transport not already present in linked equipment or supplier datasets, then divide by N. | Leg manifests, attributable shipment weights, distances, empty return and coverage records | t·km for freight per accepted service, or appropriate units for separately documented transport | adlib-stage-operations; ec-pef-allocation-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_operated | Service eligibility and acceptance | Record which entity calls cues, whose operator executes them and who supplies the rig/power. Retain actual cueing or show report and customer acceptance. Do not infer the individual show's operating output from a rate card or creative lighting designer credit. | Contract lighting annex, crew assignment, cue and reset records, customer sign-off |
| dq_intervals | Meter and equipment boundary | Keep actual connection and patch plan, meter IDs and interval coverage, calibration or comparable measured state profiles, and venue vs supplier coverage roster. Rated device maximum is an engineering bound only and cue-time estimate requires actual state duration. | Fixture list, power/cue logs, overlapping meter check, asset registry |
| dq_comparable | Use limitations | Keep different venues, rig intensity, delivered performance durations and quality separate until comparability is justified. No public source cited here provides transferable amount ranges or service acceptance for this selected route. | Input provenance, standardized qualifying fields, comparative coverage and uncertainty record |

## 9. Validation Rules

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| v_gate | Before counting a reference item | Require a completed theatre performance, accepted lighting scope and documented actual handoff and contract return/reset. Exclude partial and cancelled work from the denominator but trace its physical burdens to the applicable final reconciliation. | massey-lighting-duties; unsd-stage-lighting |
| v_energy | Each interval and location | Test that stage-lighting and general house power have disjoint components, parent/child totals reconcile and no supplier kWh is repeated. If subtraction yields a negative or unsupported residual, check boundaries, clocks and units before selecting a result. | doe-metering-2010; nist-si-energy |
| v_use | Kit custody, haulage and failures | Check each counted asset and waste transfer once, equipment all-user life ledger closure, joint allocation mass/time balance and N. Preserve unmatched dataset coverage or unverified flows as explicit gaps for review. | ec-pef-allocation-2021; massey-lighting-duties; adlib-stage-operations |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Candidate unit process for commissioned operation of stage lighting. |
| downstream_use | Candidate secondary dataset rule for an accepted theatre lighting operation delivered as purchaser input. Confirm compatibility and close identity gaps before qualified use. |
| declared_unit | 1 accepted complete lighting operation for one performance. |
| required_metadata | Venue, contract and production, reference qualifiers, reporting period, electricity geography, inventory coverage and supplier/equipment/venue responsibility map. |
| required_quality_disclosure | Acceptance evidence, site measurement vs calculation, included life cycle, boundary gaps and impacts of alternative reasonable allocations. |
| allowed_use | Comparable operator-executed lighting with both cue control and technical close covered. |
| excluded_use | Lighting design, fixture hire, venue operation, presentation of the whole show, and outputs whose lighting slice cannot be resolved. |
| update_trigger | Change to rig technology, venue or grid, cue structure and duration, acceptance boundary, allocation or supplier coverage. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-stage-lighting | official_guidance | [UNSD CPC 3.0 Explanatory Notes, PDF p. 526](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 96290 includes operation of lighting equipment for performing arts. |
| massey-lighting-duties | extension_guidance | [Massey Theatre, Professional Staff & Services, PDF pp. 1–2, Lighting operator and Stage Supervisor](https://www.masseytheatre.com/wp-content/uploads/2015/10/Professional_Staff-Services.pdf) | Contract role covers equipment setup, operation, strike, reset and damage reporting. Caller and lighting operator have distinct duties. |
| massey-technical-rates | extension_guidance | [Eighth & Eight, Rental Rates & Staff Charges, PDF p. 4, Staff Charges](https://www.masseytheatre.com/wp-content/uploads/2025/04/MTS-Rental-Rates-2024-to-2026.pdf) | Contracting evidence for separately identifiable lighting personnel. Charge rates establish neither quantities nor energy. |
| lyceum-lighting-work | literature | [Royal Lyceum, Behind Stage Door, setup and lighting-desk interview](https://lyceum.org.uk/news/behind-stage-door-meet-our-lighting-team) | Staff describe production lighting preparation, tests, cue-list execution and actual use of house and hired kit. An in-house production supports process mechanics. |
| adlib-stage-operations | literature | [Adlib, John Barrowman UK Tour, Technical production overview and Glorious Lighting](https://www.adlib.co.uk/case-studies/john-barrowman-uk-tour) | Supplied technical service evidences rehearsal, live operation, backup and shared console use in a mixed tour. No standalone quantities or client acceptance reused. |
| ec-pef-allocation-2021 | official_guidance | [EC Recommendation (EU) 2021/2279, corrected Annex I §§3.2.1, 4.4.4 and 4.5, PDF pp. 32, 59 and 87](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230) | Functional unit, capital relevance and physically justified subdivision/allocation hierarchy adapted to lighting operation. |
| doe-metering-2010 | official_guidance | [U.S. DOE FEMP O&M Best Practices Guide, Ch. 8, §§8.3–8.4 and 8.8](https://www1.eere.energy.gov/femp/pdfs/OM_8.pdf) | Measurement and submeter hierarchy used to prevent double count, with actual technology and facility meter boundaries. |
| nist-si-energy | official_guidance | [NIST SP 811, Appendix B.9, energy](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9) | kWh to MJ conversion. |
