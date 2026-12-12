---
pcr_id: pcr.business-and-production-services.support-services.tourist-guide-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Live public heritage walking guide sessions

## 1. Scope and Applicability

This method covers a named provider delivering live, in-person direction and interpretation of heritage or architecture to members of the public on a defined walking route. The provider may deliver through staff, volunteers or contracted guides. It remains responsible for the specified guiding service. A separately evidenced public walking session can qualify when listed within a festival, including a free session.

CPC 3.0 subclass 85962 includes direction and commentary on cultural, historic, archaeological and natural attractions. This method covers its narrower live public heritage or architectural walking route. Mountain, hunting and fishing guides are excluded from 85962. Assembling and marketing a package belongs to 85961, destination promotion to 85971, and general destination information to 85972. A self-guided printed or audio route, passenger transport, heritage-site operation, catering and independently delivered activities have their own outputs. If the same entity supplies these, treat the guiding session separately only when its delivery and resource boundary can be distinguished. Source `unsd-cpc3-85962`.

The National Trust's September 2025 retrospective records a delivered history walk with its curator Tim and local historian Pauline. They walked from Bath Assembly Rooms to Burdall's Yard, stopping to interpret stories of people in Bath from the Georgian period onward. The provider's photograph shows a group receiving commentary. Bathscape's event listing identifies the provider, public free-ticket offer and 6 September schedule. Its description places the planned end of the walk at about 15:00, whereas the overall scheduled event runs from 14:00 to 16:00 and includes refreshments and a chance to share stories. These are planned times. The sources give no verified actual times, headcount, resource ledger or independent quality result. Use delivery records for those fields. The National Trust separately reports an audio trail. Open City's published 308 guide-led tours cover a programme that includes walking, cycling and boat tours and distinguishes print and audio products. Use that figure as programme evidence only. Sources `nt-bath-history-walk`, `bathscape-history-walk` and `open-city-impact-2024`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.tourist-guide-services |
| classification_refs | CPC 3.0 85962, Tourist guide services (narrower scope) |
| covered_products | Provider-led live heritage or architectural interpretation and direction on defined public walking routes |
| excluded_products | Package tour operation, tourism promotion, visitor information, self-guided print or audio routes, transport, heritage-site operation, catering, independently delivered activities, and mountain, hunting or fishing guiding |
| representative_product | One completed public walking session with live heritage commentary from the designated start to the declared route end |
| production_route | Plan route and guiding delivery → assemble and guide one public walking group with live commentary → record session outcome and accept the delivery |
| market_state | Delivered identifiable public guiding service, whether free or paid |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver in-person guidance and live interpretation of the declared heritage or architectural content to a public walking group |
| How much | One distinct completed and accepted group session on the declared walking route |
| How well | The provider records at least one public participant who completed the guided route, live commentary covering the declared minimum content, service to the documented group within the study's evidenced group limit, and completion at the declared end or a documented equivalent route end allowed by the service criteria. Record language and accessibility commitments and any deviations. |
| How long or cycle | Begins with guiding delivery to the assembled group at the actual departure point and ends when route commentary and guided direction conclude at the actual end point. Declare actual start and end times, elapsed duration and any route deviations. |
| reference_flow_link | `guided_walk_session` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed live public heritage walking guide session |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Provider and guide or co-guide responsibilities; public audience and verified attendance basis; date and time zone; planned and actual start and end points and times; delivered route and distance; intended and delivered commentary; language and accessibility; checked-in count; actual departure and completion counts; peak concurrent public attendance if it changes; offered capacity and documented applicable group limit; deviations and delivery acceptance evidence; coverage of preparation through delivery and closeout; resource and supplier boundaries and excluded activities |

The native reference unit is Item(s), represented here as `item`. Group size, person-minutes, tickets and route distance characterize the service. A session contributes one item regardless of attendance within its accepted profile.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items | item | Count one distinct qualifying group session documented by cp_session. Normalize the inventory per reference flow using the same accepted-session denominator. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The provider has identified a public walking service with a defined route, commentary brief, guiding responsibility and delivery criteria |
| starting_condition_role | Trace attributable route preparation and readiness up to guiding delivery, then session completion, verification and associated closeout |
| product_classification_scope | Live public heritage or architectural walking guidance within part of CPC 3.0 subclass 85962 |
| recursive_input_rule | For subcontracted live guiding on the same session, model either the attributable purchased guiding service or its underlying resource inventory. Link the work to the same session and count one provider output. |
| upstream_dataset_requirement | Match the actual materials, energy, transport, service and equipment types, supplied units, geography, period and covered life-cycle stages. Document equipment production, operation, maintenance and retirement and reconcile overlapping supplier coverage. |
| disclosure | State the boundary for preparation, delivery and closeout, provider and supplier roles, participant travel treatment, allocation, missing life-cycle layers and separate activities. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_guiding | Preparation, delivery and closeout | Include attributable route and content preparation, necessary reconnaissance, scheduling or attendance administration, guide and co-guide delivery, and related outcome recording and closeout. Capture preparation and readiness for canceled and aborted sessions when part of the assessed offering. | unsd-cpc3-85962; nt-bath-history-walk; bathscape-history-walk; ghgp-product |
| b_assets | Material operating resources and equipment | Include attributable premises and charging electricity, equipment manufacture and end-of-life shares, maintenance and repair, material handouts or supplies, and attributable booking or ticketing services where used. Examine each actual layer for additional material exchanges, including heating fuel, refrigerant leakage, batteries, printing materials and separately handled waste. Attach the specific flow, unit and evidence for each relevant exchange. | ghgp-product |
| b_travel | Provider and participant movement | Include the evidenced provider or contracted guide travel needed to prepare or deliver the session, including volunteer travel with that purpose. Where a trip serves other work or private purposes, use evidenced dedicated legs or an attributable share and disclose the driver. Record mode, distance and coverage. Independent participant travel, accommodation and the rest of a visitor's trip belong outside this guide service. Separately supplied passenger transport lies outside the walking output. | unsd-cpc3-85962; ghgp-product |
| b_adjacent | Heritage assets and other offerings | Exclude ordinary construction, conservation and operation of the attractions being interpreted, independent admission, refreshments, broader festival programming and standalone digital routes. Include an attributable facility share where the guiding provider actually uses the facility for its service. If a separately delivered activity is also studied, define its own output and reconcile shared resources. | unsd-cpc3-85962; nt-bath-history-walk; bathscape-history-walk; open-city-impact-2024; ghgp-product |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| prepare_walk | Prepare route and organize delivery | required | Track attributable work for the declared walking offering, including failed starts | Route, content, guide readiness and session logistics | per reference flow |
| deliver_walk | Deliver and close the guided walk | required | Count a completed session only at the declared delivery gate | Live guiding, attendance and completion evidence | per reference flow |
| support_walk | Account for operating resources | required | Examine actual foreground and procured layers for material attributable exchanges | Quantified operating and upstream inventory | per reference flow |

Use the session or resource-pool identifiers to link preparation, delivery and support. Record each physical or bought exchange once and retain the links to the underlying activities.

### Process: Prepare route and organize delivery (`prepare_walk`)

Record route, planned content, schedule and guide assignments. Link any reconnaissance, booking, equipment setup, cancellation or rework to a session or the relevant service-period resource pool. Record guide and operations time as activity data and potential allocation drivers. Assign associated physical or purchased inputs to the resource inventory.

### Process: Deliver and close the guided walk (`deliver_walk`)

#### Outputs

##### Product flows

###### Completed live public heritage walking session (`guided_walk_session`)

Count a delivered group once after the provider records direction and commentary on the walk, actual departure and completion, attendance and conformance with the documented service criteria. A jointly guided session with one group counts once. Independently led groups count separately only with separate records proving each completed the criteria. Keep cancellations, no-shows and other non-qualifying outcomes with their attributable resources.

- Selected flow: Completed live public heritage walking guide session
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_session`
- Sources: `unsd-cpc3-85962`, `nt-bath-history-walk`, `bathscape-history-walk`

### Process: Account for operating resources (`support_walk`)

#### Inputs

##### Product flows

###### Guide operations grid electricity (`operations_electricity`)

Apply where the service draws grid electricity, including attributable operations space and charging where used. Identify the actual supply and reconcile device power-time estimates within the relevant meter coverage. Separate heating, fuel and other forms of supply if material.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable grid electricity divided by the accepted-session count. See cp_power.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`
- Sources: `ghgp-product`

###### Portable loudspeaker equipment share (`loudspeaker_share`)

Apply if a portable loudspeaker is used for the guiding service. Identify the actual apparatus and its supported life-cycle layers. Track other material equipment, such as the administrative laptop, an independent microphone or replaceable battery, as separate exchanges outside the loudspeaker inventory coverage.

- Selected flow: Portable loudspeaker
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Attributable portable loudspeaker life-cycle quantity divided by the accepted-session count. See cp_loudspeaker.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_loudspeaker`
- Sources: `ghgp-product`

###### Rail travel by guide for service delivery (`guide_rail_travel`)

Apply to actual attributable guide or supplier passenger rail travel with a matching supplier service dataset. Apply the dataset's distance basis. Record other actual modes separately with their corresponding units, such as vehicle-distance or fuel use, and reconcile nested supplier coverage.

- Selected flow: Passenger rail transport service
- Flow property / unit: Transport performance / passenger-km
- Amount rule: Attributable passenger rail activity divided by the accepted-session count. See cp_rail.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_rail`
- Sources: `ghgp-product`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct | Dedicated activity and shared delivery | First assign dedicated assets, quantities and journeys by identifiable session, activity or meter. Retain work for canceled, aborted and failed sessions within the matching offering and period. Count jointly led groups once and do not treat co-guide hours as an additional output. | ghgp-product; nt-bath-history-walk |
| a_shared | Shared premises, guide operations, festival and suppliers | Subdivide guide delivery from other activities and trace its dedicated inputs first. Allocate residual shared inputs using a measured relation to causation, such as equipment active hours for equipment load, occupied area-time for shared premises, or work logs for shared administration. For variable quantities driven by group size, use actual attendee exposure or counted issue records; use the evidenced service responsibility for fixed preparation. Reconcile shares to the pool. Test reasonable alternative drivers when consequential and disclose unexplained shares. Treat ticket receipts, honoraria, grants and sales as financial records; use measured or otherwise evidenced inventory quantities. | bathscape-history-walk; ghgp-product |
| a_assets | Equipment, procured guiding and travel | Attribute equipment manufacture and retirement using documented lifetime and use share. Include recurring maintenance and operational energy only to the extent relevant, with overlaps removed. Reconcile the provider and subcontractor's travel and other resources against the purchased service boundary. | ghgp-product |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_session | deliver_walk | guided_walk_session | Schedule, guide completion record and aggregate attendance record | Session ID and group ID; provider and guide roles; planned and actual route, distance, start and end points, date, time zone and times; commentary delivered against brief; accessibility, language and route deviations; offered capacity, maximum allowed group size, checked-in count, actual departure and completion attendance and peak attendance if changed; quality criteria, disposition and acceptance evidence | Join schedule and guide closeout, verify actual commentary and route completion, and reconcile public attendance and failures. Use anonymized counts; retain enough trace evidence for acceptance. | item | Each scheduled group and rework event | Declared observation period and stated closeout cutoff | Declared walking offering and its route variants | per reference flow | Dated guide or provider record and qualifying disposition, attendance evidence and dated service criteria |
| cp_work | prepare_walk | guide_and_operations_activity | Work log, itinerary, and operations record | Session or pool ID; role; preparation, reconnaissance, guiding, standby or closeout activity; paid or volunteer status; elapsed hours; pool denominator; cancellation or rework link | Record attributable work and reconcile hours across roles, service lines and periods. Treat the hours as activity data for resource assignment. | h | Each activity or matched work interval | Same observation period with preparation and closeout coverage | Provider and supplier work for the walking offering | per reference flow | Approved rota or work record and causal link to resources |
| cp_power | support_walk | operations_electricity | Meter, bill or equipment power log | Site and electricity supply; meter boundary and interval; kWh or power and measured runtime; shared allocation base; supplier coverage | Determine kWh for equipment from observed watts multiplied by measured hours and divided by 1,000. Reconcile estimates with metered or billed energy. Separate dedicated and shared coverage and confirm actual use or evidenced absence. | kWh | Each meter interval and material equipment change | Same observation period | Service preparation and operations sites and charging points | per reference flow | Meter or supplier record, equipment log and allocation reconciliation |
| cp_loudspeaker | support_walk | loudspeaker_share | Asset, service, usage and retirement record | Asset identity and configuration; supplied quantity; time in service; documented useful life in comparable units; use share by offering; repair, replacement and end-of-life coverage | Assign by use register and supported service life. Review whether the linked equipment data already cover maintenance or end-of-life, and model outstanding layers separately if material. | item | Deployment, change or retirement, with period reconciliation | Same observation period and linked asset life | Provider and supplier equipment actually used | per reference flow | Inventory, documented lifetime and utilization, and supply, repair and retirement evidence |
| cp_rail | support_walk | guide_rail_travel | Trip log, supplier statement or transport evidence | Trip and segment IDs; linked preparation or session; mode; documented distance basis; traveller count; trip purpose and attributable fraction; other included service layers | Match trip evidence to the service, divide mixed-purpose trips on a documented basis and reconcile duplicate provider and supplier records. | passenger-km | Each qualifying person-trip segment | Same observation period and linked preparation and closeout | Guide and attributable supplier rail segments | per reference flow | Dated travel evidence, route distances, documented allocation and supplier coverage |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_sessions | guided_walk_session | D is the number of distinct qualifying completed group session IDs in the observation period. Count an adjusted route only if documented criteria permit the changes and actual completion passes. Preserve non-qualifying records and their burdens. Withhold a normalized result if D is zero or the output records cannot be reconciled. | cp_session | D | nt-bath-history-walk; bathscape-history-walk |
| normalize_exchange | operations_electricity; loudspeaker_share; guide_rail_travel | For each exchange, divide the attributable resource quantity for the declared offering and observation period by D. Include attributable resources for non-qualifying sessions. Match preparation, delivery and closeout coverage to the same assessed offering and reconcile material carryover. | cp_session; cp_work; cp_power; cp_loudspeaker; cp_rail | exchange quantity per reference flow | ghgp-product |
| allocate_loudspeaker | loudspeaker_share | For each portable loudspeaker, divide measured time in service in the study period by documented service life in the same time unit and multiply by its measured or documented usage fraction attributable to the offering. Sum attributable item fractions across the assets. | cp_loudspeaker | attributable portable loudspeaker items | ghgp-product |
| measure_rail | guide_rail_travel | Sum verified passenger count times documented rail segment distance times the attributable service fraction for each in-scope segment. Reconcile the resulting passenger-km to the scope of the selected supplier inventory. | cp_rail | attributable passenger-km | ghgp-product |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_delivery | Session denominator | Reconcile every scheduled group to a disjoint outcome and link the accepted outputs to evidence of actual commencement, completed route and live commentary meeting the declared criteria. Retain counts for cancelled, no-show, aborted and unverified sessions. | Schedule-to-closeout reconciliation and contemporaneous evidence of service delivery |
| dq_attendance | Group-size and delivered profile | Report actual attendance distribution, group limit and capacity, duration, delivered route, language, accessibility and commentary requirements. Subdivide materially different group-size or delivery profiles and report each profile's denominator and inventory or test the effect of pooling. | Provider records, declared acceptance criteria and analysis of comparability |
| dq_resources | Resource numerator | Trace every material input to quantity, site, technology, period, owner, allocation and upstream coverage. Disclose missing and estimated layers separately. Require evidence before assigning zero and withhold a completeness or comparative claim where a material gap persists. | Activity and supplier records, overlap reconciliation and gap and sensitivity assessment |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_completed | Reference output | Verify an identifiable provider, at least one public participant completing the guided route, actual route start and finish, live direction and commentary matching the documented requirements, and a qualifying closeout. Reject a booking, schedule, vacant departure, isolated commentary stop, aborted service or unverified completion as evidence of a qualifying output. | unsd-cpc3-85962; nt-bath-history-walk; bathscape-history-walk |
| v_unique_profile | Output count and comparability | Verify distinct groups and dates against the source records. Deduplicate rebookings, duplicate reports and co-guides serving the same group. Reconcile actual and offered counts, assess changes in attendance through the route and verify compliance with the documented group limit. Compare like profiles or document the material difference and its effect. | nt-bath-history-walk; bathscape-history-walk; ghgp-product |
| v_resources | Boundary and inventory coverage | Reconcile failed service, preparedness, subcontractor coverage, material equipment layers and attributable travel. Check matched quantity and unit evidence, period, scope, driver and duplicate supplier coverage. Flag unverified exchange identities, unresolved quantities and misuse of programme-level attendance or planned event hours as session foreground. | bathscape-history-walk; open-city-impact-2024; ghgp-product |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Production inventory of the qualifying live public walking-guide service for an identifiable provider and declared profile |
| downstream_use | Model live heritage or architectural walking commentary as an attributable component of a larger study |
| allowed_use | Completed sessions with matched route, commentary coverage, language and access, duration and group-size profiles |
| excluded_use | Package tour or attraction footprints, destination marketing or visitor information, self-guided routes, stand-alone transport, visitor itineraries and per-visitor claims inferred from ticket sales |
| required_metadata | Reference qualifiers, delivery and closure criteria, route and group profile, provider and supplier scope, resource windows, allocation and travel boundaries |
| required_quality_disclosure | Accepted counts and failed outcomes, attendance distribution, material deviations, gaps, non-overlapping supplier layers, attribution and sensitivity |
| update_trigger | Material change to route, commentary or accessibility, group-size policy, service duration, travel or resource pattern, provider responsibility or delivery gate |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85962 | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 460–461, subclasses 85961, 85962, 85971 and 85972. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=460 | Guiding direction and commentary, narrower applicability and neighboring services |
| nt-bath-history-walk | literature | National Trust, Reconnecting the Rooms, Project timeline, September 2025 entry on the Bathscape history walk and its photograph, and August 2025 entry on the Voices of Bath audio trail. https://www.nationaltrust.org.uk/visit/bath-bristol/bath-assembly-rooms/reconnecting-the-rooms | Evidence of delivered staff and local historian guidance with historic commentary, route and public group, and distinct audio product |
| bathscape-history-walk | literature | Bathscape Landscape Partnership, Walking through history: Bath Assembly Rooms to Burdall's Yard, 6 September 2025 listing, event description and start, end and duration fields, available in the indexed copy when the live URL was unavailable. https://www.bathscape.co.uk/event/walking-through-history-bath-assembly-rooms-to-burdalls-yard/ | Identifies the National Trust service and public free-ticket offer, planned route and walk end versus longer event window and refreshments |
| open-city-impact-2024 | literature | Open City, Social Impact Report, March 2024, p. 7, Public Urban Tours. https://static1.squarespace.com/static/5ec1071a180f7335c3346217/t/65f9c28b29fd9237043db614/1710867088740/Open%2BCity%2BSocial%2BImpact%2BStudy_24.pdf#page=7 | Provider's delivered guide-led programme and separately reported print and audio products. The multi-mode aggregate supplies no walking-only or session-level data. |
| ghgp-product | standard | WRI and WBCSD, GHG Protocol Product Life Cycle Accounting and Reporting Standard, 2011, chapters 6–9, scope, boundary, data collection and allocation. https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General methodological evidence for attribution, data collection and allocation. Supplies no tourism-specific flow or coefficient. |
