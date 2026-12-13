---
pcr_id: pcr.community-social-and-personal-services.other-services.other-miscellaneous-services-n-e-c
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Staffed public flush washroom visit

## 1. Scope and Applicability

Apply to an operator providing public access to a staffed fixed washroom with flush fixtures and a verified piped water supply and sewer connection. Count one member of the public actually completing a toilet or urinal use and leaving the facility. Include the attendant, hygiene and accessibility support assigned to that use, its readiness, replenishment, cleaning and sanitation-related releases. Fixed equipment includes permanently utility-connected modular units. The public washroom is expressly included in CPC 97990. Exclude tank-serviced portables, unattended-only provision, bathing and showers, independently provided handwash/change-only services and public park or street services. (unsd-public-washroom, sf-embarcadero-launch, sf-pit-stop-operating-directory)

San Francisco's 2022 launch announcement describes an attendant, connected city water, electricity and sewer, and routine and automatic cleaning at Embarcadero Plaza. The director's report at the December 2, 2022 meeting confirms the unit was in operation at that time. The commission adopted the minutes on December 16, 2022. The dated operating-directory snapshot used here marks this location out of service. Bryant Park separately advertises a staffed public restroom with automatic fixtures. These sources substantiate actual operating routes but do not provide measured eligible visits, utility quantities or site-specific wastewater treatment data. (sf-embarcadero-launch, sf-embarcadero-adopted-minutes, sf-pit-stop-operating-directory, bryant-park-public-restroom)

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.other-services.other-miscellaneous-services-n-e-c |
| classification_refs | CPC 3.0 `97990` Other miscellaneous services n.e.c. (narrower). |
| covered_products | Completed actual toilet or urinal use by a member of the public in a staffed, fixed flush washroom with piped water and sewer. |
| excluded_products | Portable tank toilet service, unattended-only washrooms, handwash-only or changing-only visits, public bathing, stand-alone cleaning, sewage works, street services and separate retail/advertising functions. |
| representative_product | One completed visit by one actual public toilet user, with attributable facility hygiene and operating support. |
| production_route | Open and ready the washroom; admit and support users; maintain fixtures and hygiene; anonymously reconcile actual completed use; reset and link utility and waste pathways. |
| market_state | Staffed public facility available during the actual visit, with toilet use completed regardless of whether an access fee applies. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One person completing a qualifying use of a toilet or urinal during one visit to a staffed public fixed flush washroom. |
| How much | Count one actual completed visit. Several fixture activations, payment events, assistance or brief within-visit exit/re-entry do not create extra units. A child with independently evidenced actual use qualifies regardless of assisted access. |
| How well | Verify staffed open condition, a usable flush fixture with declared functioning utilities, actual use completed and anonymous nonduplicate count. Record supplied hygiene and accessibility and any outage/fault that prevented completion. Do not presume a volume per use or an equivalence from posted hours. |
| How long or cycle | Actual public arrival through exit after completed use. Include attributable opening, upkeep, reset and readiness across the same closed observation or operating cohort, with separately documented stoppages and other uses. |
| reference_flow_link | `completed_staffed_public_toilet_visit` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed toilet or urinal visit in a staffed public flush washroom |
| Reference flow property | Number of items (01846770-4cfe-4a25-8ad9-919d8d378345) |
| Reference unit group | Units of items (5beb6eed-33a9-47b8-9ede-1dfe8f679159) |
| Reference unit | item |
| Required qualifiers | Site and operator with fixture/zone IDs; staffed actual public open interval and interruptions; eligible actual uses and anonymous reconciliation method; water sources and actual drain connection and downstream route; current energy/cleaning and jointly served facility coverage; non-identifying aggregate evidence and its uncertainty. |

Count eligible use using verified, anonymous aggregate records or representative staffed observations at the public entrance or exit with voluntary, non-identifying completion confirmation. Do not observe private areas, record identifiable traits or track a person. Distinguish staff work, test/cleaning flushes, accompaniment-only, people turned away or leaving before use, and handwash- or changing-only from the served use. Track local counts of unidentified cases and uncertainty. Within a group entry count each independently evidenced actual use, and document how a brief re-entry or multiple fixtures still forms a single visit.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_completed_uses | Eligible completed visits | Number of items | item | Count an anonymously verified completed toilet or urinal use once per visit. Gate events, fixture use cycles, payments or sales totals and planned shifts are separate observations. |
| m_supply_drain | Supply water and actual sewage flows | Volume | m³ | Measure synchronized supplies by source and sewer volume by physical route. Note water captured or reused, storage and losses, test flushing and actual discharge. Do not substitute same-period intake directly for sewer volume or automatic cycles for persons. |
| m_power | Supply and charge equipment | Energy | kWh | Use actual purchased electricity or verified measured alternative carrier. Observe automated and manual cleaning, occupied use, closed standby and overlapping common duties in the actual meter period. A rating alone is not an operating energy measurement. |
| m_material_assets | Consumables, treatment and equipment | Mass, time or Number of items by exchange | kg, h or item | Use measured exact supply and waste net mass or verified dry/moist count-to-mass basis, with actual finished formulation and concentration. Allocate distinct capital pieces by verified all-use life. Use observed and matched time only for a service with a time-based dataset. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Operating staffed public flush facility with declared physical site, fixtures, attendants, actual opening and verified utility and sewage connection. |
| starting_condition_role | Existing declared infrastructure supports the service. Include the attributable equipment and operating share, separately tracing contracted or shared facility support. |
| product_classification_scope | Narrower public washroom service under CPC 97990, fixed and staffed on the actual visit. |
| recursive_input_rule | Link physical supplies, power, equipment and matched cleaning, receipt and downstream treatment once with an actual physical and service boundary. |
| upstream_dataset_requirement | Match actual source water and reuse, equipment, utility geography, cleaning activity and supplies/use, downstream sewer and solid waste technology and delivery boundaries. |
| disclosure | Disclose actual attended periods and outages, toilet use method and uncertainty, metering and branches, sewer connection/routing, capture and recycling, and shared function splits. |

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| b_public_service | Staffed operation and facility provision | Include actual toilet and urinal use, associated handwashing and accessible operation, attributable supplies, fixture duty, planned opening readiness, testing/cleaning and routine maintenance. Account for premise and fixture lifetime share where attributable. Handwashing-only or changing-only, attendant patrols serving multiple amenities and jointly used lighting, cleaning or exterior access require distinct activity or causal allocation. | sf-embarcadero-launch; sf-pit-stop-operating-directory; healthmatic-separate-counters; bryant-park-public-restroom |
| b_roles | Purchased supporting service versus independent outputs | Treat physically attributable attendant/cleaning support and downstream sewer collection/treatment as separate supporting services that are linked once. Keep unrelated plaza upkeep, separately offered sharps or dog waste, advertising, street washing and bathing outside. Contract financing arrangements do not allocate physical burdens without documented common use. | sf-embarcadero-launch; sf-pit-stop-operating-directory; sf-programme-flush-use-tracking; sfpuc-collection |
| b_water_route | Actual facility water, surface cleaning and wastewater interfaces | Include metered or physically balanced site inflows and outlet, with water-flush energy and supplies actually used. Separate non-washroom roof runoff and other property outflows. Distinguish facility discharge handed to the sewer from external collection and treatment. A municipal connection confirms a route to the utility boundary, while the actual downstream system, storm conditions and treatment coverage require utility or other supported matching evidence. | sf-embarcadero-launch; sfpuc-collection; epa-water-leak-checklist |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| operate_washroom | Ready and operate the staffed washroom | required | Fixed, measured and staffed facility with working water, waste and use access during the actual declared period. | foreground_production | Attributed operation and facility resources per eligible completed visit. |
| clean_reconcile_outputs | Clean, route waste and reconcile actual visits | required | Match the operating period and actual hygiene duties, material transfer and anonymous exit counts. | foreground_production | `completed_staffed_public_toilet_visit` |

Representative inputs and outputs are conditional on actual assets and suppliers. An integrated equipment dataset or verified purchased cleaning package can be linked with uncovered items only, or replaced by a complete disjoint model of the same duties. Keep toilet tissue routed through the sewer separate from collected towels, wipes and liners. When materials leave as one matched waste mixture do not add its components again. Add actual distinct sanitary products, treatment residues, equipment or different energy and water carriers separately when relevant.

### Process: Ready and operate the staffed washroom (`operate_washroom`)

#### Inputs

##### Product flows

###### Purchased potable municipal supply for public washroom (`wash_municipal_water`)

Measure a synchronized intake branch serving fixtures, handwashing and attributable facility upkeep. Separate other site branches and consumption of captured nonpotable supply. Capture leakage during matched periods and determine its actual destination; a mains total is not automatically a sewage volume or a fixture-use rate.

- Selected flow: Purchased potable municipal supply for public washroom
- Flow property / unit: Volume / m³
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_wash_municipal_water`
- Sources: sf-embarcadero-launch; sfpuc-collection; epa-water-leak-checklist

###### Purchased municipal reclaimed nonpotable supply for fixtures (`wash_municipal_nonpotable`)

Use only if a verified separate municipal reclaimed water line is actually used. Record site-harvested rainwater and internal reused water separately in the water balance, with capture origin, storage/overflow and actual need, plus pump or treatment duty. Do not count site collection as purchased water or internal cycling as another volume received.

- Selected flow: Purchased municipal reclaimed nonpotable supply for fixtures
- Flow property / unit: Volume / m³
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_wash_municipal_nonpotable`
- Sources: sf-embarcadero-launch; sfpuc-collection

###### Purchased grid electricity for public washroom operation (`wash_station_grid`)

Meter the portion serving fixtures, door/control, lighting, fans, toilet-seat/wash equipment, hot water or electric hygiene equipment only as actually installed. Observe occupied, cleaning, standby and closed state, and pass any distinct heating carrier or purchased heat through its own verified flow. Separate other amenities and actual power-carrier origin.

- Selected flow: Purchased grid electricity for public washroom operation
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_wash_station_grid`
- Sources: sf-embarcadero-launch; sf-pit-stop-operating-directory; bryant-park-public-restroom

###### Reusable fixed ceramic flush toilet fixture (`wash_flush_fixture`)

Record the identified fixed toilet type where actually installed. A different urinal, faucet or fixture technology uses a distinct matching asset. Include the physical lifetime of the documented bowl or integrated fixture only within the eligible life share, with replacements and end of life covered once.

- Selected flow: Reusable fixed ceramic flush toilet fixture
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_wash_flush_fixture`
- Sources: sf-embarcadero-launch; bryant-park-public-restroom

###### Reusable automatic public washroom access and cleaning controller (`wash_automatic_controller`)

Use only where a distinct matched controller actually provides the modeled access or automated cleaning. Include separate controls or room equipment only if not already within the installed module's dataset. Use the actual all-user service life rather than the duration of a concession agreement. Add attributable facility structure and other actual asset scope separately as material.

- Selected flow: Reusable automatic public washroom access and cleaning controller
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_wash_automatic_controller`
- Sources: sf-embarcadero-launch; healthmatic-separate-counters

###### Toilet tissue paper for public washroom (`wash_toilet_tissue`)

Measure actually dispensed net tissue by supply balance, roll weights or matched bulk inventory. Exclude core or wrapper unless it is included in the bound supply and separated for measured waste. Trace actually sewered tissue within wastewater coverage; only directly collected tissue goes to the physical solid waste stream.

- Selected flow: Toilet tissue paper for public washroom
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_wash_toilet_tissue`
- Sources: sf-pit-stop-operating-directory; sf-embarcadero-launch

###### Liquid handwashing soap for public washroom (`wash_hand_soap`)

Use the identified soap and measure consumed mass. Attribute soap to qualifying users and other groups as actually supported. Distinguish dispensed mass from its active ingredient and separately measured facility cleaning products. Do not claim all products or mass reach the same sewer branch without tracing.

- Selected flow: Liquid handwashing soap for public washroom
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_wash_hand_soap`
- Sources: sf-pit-stop-operating-directory; sf-embarcadero-launch

###### Dry disposable paper hand towels (`wash_paper_towels`)

Record actual net dry product mass, excluding dispenser hardware. Observe which users use towels or supplied hand dryers, keeping allocation within the eligible scope. Do not add a universal towel quantity per visit or assume a collected towel's moisture matches dry delivered mass.

- Selected flow: Dry disposable paper hand towels
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_wash_paper_towels`
- Sources: sf-pit-stop-operating-directory; sf-embarcadero-launch; bryant-park-public-restroom

### Process: Clean, route waste and reconcile actual visits (`clean_reconcile_outputs`)

#### Inputs

##### Product flows

###### Aqueous surface cleaning detergent for washroom (`wash_cleaner`)

Quantify one actual supplied formulation by its as-purchased mass and clearly distinguish the stock product, dilution and wet residues. Verify actual cleaning operation, fuel or electricity and contractor coverage; a different disinfectant or formula needs its own product row. Avoid assuming a post-use wash action matches visitor count.

- Selected flow: Aqueous surface cleaning detergent for washroom
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_wash_cleaner`
- Sources: sf-embarcadero-launch; sf-pit-stop-operating-directory; epa-water-leak-checklist

###### Polyethylene liner for washroom waste bin (`wash_bin_liner`)

Use if actual disposed liner material is polyethylene and replenishment belongs to service or the contractor-excluded portion. Link measured mass and transfers, not every site liner. Other polymers or sack products require separate matching quantities.

- Selected flow: Polyethylene liner for washroom waste bin
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_wash_bin_liner`
- Sources: sf-embarcadero-launch; sf-pit-stop-operating-directory; bryant-park-public-restroom

###### Contracted on-site washroom cleaning service (`wash_contract_cleaning`)

Use actual verified task hours only where contractor services and linked inventory have the same hour definition and physically served facility. Match on/offsite cleaning and supplied products, power, water, travel and waste handling. Add only relevant uncovered services/materials; alternatively reconstruct the complete service from disjoint physical components. Keep any contractor's other site tasks and a separately supplied sewer service outside this task.

- Selected flow: Contracted on-site washroom cleaning service
- Flow property / unit: Time / h
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_wash_contract_cleaning`
- Sources: sf-embarcadero-launch; sf-pit-stop-operating-directory; healthmatic-separate-counters

#### Outputs

##### Product flows

###### Completed toilet or urinal visit in a staffed public flush washroom (`completed_staffed_public_toilet_visit`)

Use one qualifying completed toilet or urinal visit by one member of the public from anonymous reconciled observations or defensibly calibrated aggregate records. Keep gate payments, entry events, flush counters and maintenance records as independent support and retain disclosure of counts declined or not inferable.

- Selected flow: Completed toilet or urinal visit in a staffed public flush washroom
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_completed_staffed_public_toilet_visit`
- Sources: unsd-public-washroom; sf-pit-stop-operating-directory; sf-programme-flush-use-tracking; healthmatic-separate-counters; bryant-park-public-restroom

##### Waste flows

###### Public washroom sanitary wastewater accepted at sewer boundary (`wash_sanitary_wastewater`)

Measure or reconcile the actual discharge volume at the documented sewer handoff. Include actual toilet water, applicable wash and cleaning water, and their demonstrated constituents. Keep independently drained or collected materials separate. In water-saving comparisons, characterize matched discharge volume and composition for each operating condition and calculate the sanitary sewage loads according to `c_compare_sewer_load`. Carry these as characteristics of the one sewer transfer and use them to match or parameterize the receiving collection and treatment dataset. The facility handoff is a waste flow to the sewer. Any emissions from collection, treatment or a verified overflow belong to the process and receiving compartment where they occur.

- Selected flow: Public washroom sanitary wastewater accepted at sewer boundary
- Flow property / unit: Volume / m³
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_wash_sanitary_wastewater`
- Sources: sf-embarcadero-launch; sfpuc-collection; epa-water-leak-checklist; epa-wastewater-sampling; epa-echo-wastewater-load; epa-nutrient-treatment-basis

###### Collected used paper hand towels (`wash_used_paper_towels`)

Measure actual received net collected towel mass after subtracting container, record moisture and the actual destination. If mixed with other independent public washroom solids, use the matching mixed waste product, with no other output for the same towel mass. Keep materials actually flushed in the sewer route or out-of-scope separately.

- Selected flow: Collected used paper hand towels
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_wash_used_paper_towels`
- Sources: sf-pit-stop-operating-directory; sf-embarcadero-launch; sfpuc-collection

###### Collected used polyethylene washroom bin liner (`wash_used_bin_liner`)

Model documented net liner material when actually recovered and separated, with actual route. When the treatment dataset includes liner material in measured mixed waste, do not add another output or treatment. Add other materials only with genuinely disjoint measured coverage.

- Selected flow: Collected used polyethylene washroom bin liner
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_wash_used_bin_liner`
- Sources: sf-embarcadero-launch; sf-pit-stop-operating-directory

###### Separated residual aqueous washroom cleaning solution (`wash_spent_cleaner`)

Record only an actual separately collected cleaning liquid supported by controlled transfers and actual waste treatment coverage. Keep any cleaner going into the direct sewage stream within that balance as permitted and evidenced. Identify specific chemical content or unresolved identity in the waste. Different hazardous and ordinary treatment routes require distinct measured outputs or marked unknowns.

- Selected flow: Separated residual aqueous washroom cleaning solution
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_wash_spent_cleaner`
- Sources: epa-water-leak-checklist; sf-embarcadero-launch; sfpuc-collection

## 7. Allocation and Co-product Handling

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct | Dedicated site loads and washroom-exclusive services | Assign dedicated fixture circuits, measured utility branches, consumables, work and dedicated cleaning first. If a meter serves several properties or purposes, allocate using actual disjoint branch measurements or verified physical duty. Separate a toilet visit's associated handwashing from independent use, with a disclosed unallocated gap if separate measurement or causal share is not supportable. | sf-embarcadero-launch; sf-pit-stop-operating-directory; healthmatic-separate-counters; bryant-park-public-restroom |
| a_common | Shared hygiene, attendance, utilities, space and treatment | Allocate shared cleaning and attendant duty by audited actual cleaned area and time, supplied duty or direct effort. Allocate shared pumps, exhaust, lights or treatment by actual occupied/supplied volume, measured load or verified causal equivalent, with all eligible and other beneficiary uses in the denominator. Keep venue/lobby, bathing, staff, exterior and contracted activities distinct where they benefit. Payment revenue or a right to operate ads is not evidence of joint physical use. | sf-embarcadero-launch; sf-pit-stop-operating-directory; healthmatic-separate-counters; bryant-park-public-restroom; sfpuc-collection |
| a_life_and_provider | All-use life and coverage of actual equipment and purchased support | For each verified device or attributable room asset use measured activity or capacity-time share within the compatible complete life. Include past and predicted remaining beneficiaries; reconcile cumulative shares to one at retirement and report future uncertainty. Tie parts and disposal to actual scope. Use a matched supplier service plus only uncovered physical components, or replace the whole scope with disjoint measured items. Never repeat an embedded upstream or treatment load. | sf-embarcadero-launch; sf-pit-stop-operating-directory; healthmatic-separate-counters; bryant-park-public-restroom; sfpuc-collection |
| a_interruption | Short interruptions, prolonged closure and missing output | Include cleaning closure, denied entry, test work and short attributable operational interruptions in the same eligible provision cohort when they support that cohort. Keep closed-only intervals and genuinely inactive assets explicit. Carry measurable corrective or preparatory work to a later operating cohort only when its use is physically traceable to that cohort and not already counted. Do not move resources from permanently failed or unrelated closures into open visits without supported attribution; report these separately. A period with zero or unknown eligible use has no per-visit value. | sf-embarcadero-adopted-minutes; sf-pit-stop-operating-directory; sf-programme-flush-use-tracking; healthmatic-separate-counters; epa-water-leak-checklist |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_wash_municipal_water | operate_washroom | wash_municipal_water | Traceable order or supplier record | Service meter/period, potable grade and utility, operating supply, test/cleaning values, branch recipients and known loss destinations | Reconcile original site/activity or supplier measurements with the unique job and boundary. | m³ | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_wash_municipal_nonpotable | operate_washroom | wash_municipal_nonpotable | Traceable order or supplier record | Verified source and grade, net metered receipts, actual end use, matching supply boundary and tank observations | Reconcile original site/activity or supplier measurements with the unique job and boundary. | m³ | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_wash_station_grid | operate_washroom | wash_station_grid | Interval meter or matched device state | Circuit and meter hierarchy, device duties and times by state, local supply, submeter/interval reads and any common use | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kWh | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_wash_flush_fixture | operate_washroom | wash_flush_fixture | Traceable order or supplier record | Installed device, source and verified scope/model, fixture count, occupied/standby/service use, maintenance, all-user life, retirement | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_wash_automatic_controller | operate_washroom | wash_automatic_controller | Traceable order or supplier record | Integrated module BOM and included parts, component ID and use, maintenance, asset life and replacement, co-use | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_wash_toilet_tissue | operate_washroom | wash_toilet_tissue | Traceable order or supplier record | Receipt, paper and stock periods, net mass over roll change, actual contaminated route and relevant included supply | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_wash_hand_soap | operate_washroom | wash_hand_soap | Traceable order or supplier record | Product and supplier, dispensed or stock/return quantity, concentration where material, users served and drain fate | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_wash_paper_towels | operate_washroom | wash_paper_towels | Traceable order or supplier record | Product and stock movement, deployment state, measured net supply, declared allocation and collection route | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_wash_cleaner | clean_reconcile_outputs | wash_cleaner | Traceable order or supplier record | Actual preparation and lot, concentration, stock use and dilution, cleaning event and coverage, residue fate | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_wash_bin_liner | clean_reconcile_outputs | wash_bin_liner | Traceable order or supplier record | Liner and actual polymer, net issues and stock weights, attributable bin use and included supplier components | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_wash_contract_cleaning | clean_reconcile_outputs | wash_contract_cleaning | Traceable order or supplier record | Actual work-order coverage, service period and audited task times, included quantities, common site destinations and same scope | Reconcile original site/activity or supplier measurements with the unique job and boundary. | h | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_completed_staffed_public_toilet_visit | clean_reconcile_outputs | completed_staffed_public_toilet_visit | Traceable order or supplier record | Site, staffed period, hours/activity bins, aggregate exit-supported eligible events and exclusion and uncertainty, raw auxiliary counters and method IDs | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_wash_sanitary_wastewater | clean_reconcile_outputs | wash_sanitary_wastewater | Paired outlet flow log, sampling and receiving records | Sampling point and relationship to the handoff, fixture and operating condition, actual discharge and visit windows, measured flow and interval volume, sample times and compositing weights, BOD5/COD and relevant nitrogen basis, lab methods, preservation, detection limits, excluded/background branches, wet-weather routing, utility and treatment scope | Use a representative measurable washroom outlet before other flows join where possible. Pair each flow/volume record with flow-proportional composites or validated volume-weighted interval samples over the same actual discharge window, including cleaning and attributable closure discharges. Log and reconcile unsampled batches, mixed branches and routing changes. Use suitable collection, preservation and analytical methods for each indicator. | m³ | Each defined baseline or water-saving discharge cohort, including representative peak, off-peak and phase-specific discharges | Matched discharge window and associated operating/visit cohort, including measured travel time to a distinct sampling point where relevant | Washroom sewer handoff or demonstrated separable contribution at a mixed point, and verified downstream receiver | per reference flow | Meter check, sample timestamps and methods, chain of custody, detection/quantitation limits, measured or bounded coverage, background attribution and compatible treatment data |
| cp_wash_used_paper_towels | clean_reconcile_outputs | wash_used_paper_towels | Traceable order or supplier record | Separated waste weights, container tare and moisture, actual receiver, pickup and handling coverage | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_wash_used_bin_liner | clean_reconcile_outputs | wash_used_bin_liner | Traceable order or supplier record | Actual material and disposal, net measured or representative mass, mixed waste coverage, receiver | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_wash_spent_cleaner | clean_reconcile_outputs | wash_spent_cleaner | Traceable order or supplier record | Source product and use, measured mass after dilution, containment, documented receiver and route | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_comp_count | Operation cohorts and actual completed uses | Build disjoint staffed/open intervals from operator records. Use actual anonymous completed-use count when available, otherwise calibrate auxiliary counters within matching time, mode and cohort strata using paired public-side aggregate observation plus optional voluntary completion confirmation. Estimate only disjoint unsampled eligible intervals with a documented compatible coverage/duty basis and propagate uncertainty, response refusals and unknown statuses. Check group entry, accessible access, re-entry, payments, multiple actions, cleaner or test use and incomplete visits separately. Do not take the apparent agreement of door and flush totals as proof of completed users. | cp_completed_staffed_public_toilet_visit, staffed and outage roster, anonymous aggregate observation and calibrated auxiliary counters | Verified existing or defensibly estimated positive completed-use count with matched scope and variance | unsd-public-washroom; sf-embarcadero-adopted-minutes; sf-pit-stop-operating-directory; sf-programme-flush-use-tracking; healthmatic-separate-counters; bryant-park-public-restroom; epa-water-leak-checklist |
| c_water_and_sewer | Facility water use and separate sewer transfer | Prefer actual aligned water-supply and sewer-interface measures. If needed document the balance over the same boundary and times: measured utility inflow and actually used external captured water plus other physically verified contributions, adjusted for net inventory change, leakage beyond the sewer, evaporation, other transfers and documented overflow. Count internally recirculated water as internal and avoid double subtracting storage if measuring net delivered tank water from a source. Attribute sanitary wastewater based on verified connection and actual routing; keep separately drained stormwater and collected liquids and any uncertain composition visible. Match actual elapsed times and fixture models for estimates of component water use and account for repeat/continuous flushing and cleaning. | cp_wash_municipal_water, cp_wash_municipal_nonpotable, cp_wash_sanitary_wastewater, actual rainwater/reuse and loss ledger and sewage route | Reconciled m³ by water source and separate actual receiving pathway | sf-embarcadero-launch; sf-pit-stop-operating-directory; sfpuc-collection; epa-water-leak-checklist |
| c_compare_sewer_load | wash_sanitary_wastewater | For each baseline and water-saving condition, pair the volume V_i measured in m³ with the representative concentration C_ij in mg/L of indicator j at the same outlet and discharge window i. For each indicator compute M_j = 0.001 × sum_i(V_i × C_ij) kg over the measured cohort. A representative flow-weighted composite may use its total matched volume. For separate intervals sum masses, not unweighted concentration averages. Record BOD5 and/or COD on a declared oxygen basis (kg O₂), matching total/filtered and analytical basis between conditions. Include total nitrogen (TN) and/or ammonia nitrogen as N (kg N) where material to the receiving process or comparison. TN and ammonia nitrogen are distinct, overlapping indicators and must not be added together. Divide each supported load by its own matching positive eligible visit count to compare kg per visit, separately from m³ per visit. For a mixed outlet, subtract only independently measured or defensibly bounded background volumes and corresponding masses on the same hydraulic/time basis, including relevant transit or storage lags. With unresolvable overlap, nonrepresentative coverage or unbounded measurement differences, report the load as unresolved or bound it where validated. Never scale load by volume reduction alone. | cp_wash_sanitary_wastewater, cp_completed_staffed_public_toilet_visit, flow/volume and lab data per matched window and condition, actual background split and uncertainty | Attributable m³ and separate indicator kg per condition and per eligible visit. Preserve bounds or unresolved load, and distinguish missing or below-quantitation observations from confirmed zero. | epa-wastewater-sampling; epa-echo-wastewater-load; epa-nutrient-treatment-basis |
| c_match_receiving_treatment | wash_sanitary_wastewater | Match the actual sewer catchment and discharge routing, plant or other verified receiver, technology, applicable operating condition, study period and reference basis. Compare measured inlet composition/load to the receiving dataset's represented influent basis. If supported, parameterize or model distinct hydraulic, organic and nutrient burdens with actual compatible plant data. Use a per-m³ surrogate with fixed influent only if representativeness for the stated condition and purpose is justified, or report it as a volume-only sensitivity with the composition gap explicit. A fixed-composition proxy cannot establish a change in loading or in treatment impacts due to changed composition. Link the facility sewer transfer to collection and downstream treatment once. Verify where conveyance, overflow, effluent emissions, sludge and disposal, energy and reagents are covered before adding any separate processes. The reported inlet load characterizes the single wastewater transfer. Do not inventory it again as an elementary emission or add treatment impacts already included in the matched dataset. | Verified utility catchment/route and plant inventory, operating and treatment coverage, matched hydraulic and analyte loads, uncertainty | One disjoint downstream chain on a supported volume/quality basis, or disclosed unresolved treatment or composition sensitivity | sfpuc-collection; epa-nutrient-treatment-basis |
| c_supplies_energy | Physical cleaning, supplies, waste and energy | Use dated meter differences or measured equipment state and elapsed time for actual electricity. Balance supply stock against received quantities, returns, ending stock, used material and controlled residue. Allow wet/dry changes using weights from matching states. Deduplicate automatic and contractor resources by coverage, and distinguish used sewered tissue and liquid handling from binned waste. Match the actual waste or sewer recipient and link collection and treatment once. | cp_wash_station_grid, cp_wash_toilet_tissue, cp_wash_cleaner, cp_wash_used_paper_towels, cleaning, waste receipts and meter records | Actual attributed electricity and material quantities by relevant scoped path | sf-embarcadero-launch; sf-pit-stop-operating-directory; healthmatic-separate-counters; sfpuc-collection; epa-water-leak-checklist |
| c_normalize | Closed operating period and all attributed exchanges | After balancing activity and stock and reconciling source and waste routes, divide each applicable attributed amount by the verified positive eligible visits of the same site and operating cohort once. Use traceable opening and closing carryover for associated readiness or repair so direct and delayed quantities are never counted twice. Report closed-only burdens separately where not attributable to resumed provision. Never construct an output for a planned or unobserved opening. | Unique scoped physical amounts, verified matched positive completed count, reopening and residual ledger | Per-reference-flow exchange only with a positive matching denominator | unsd-public-washroom; sf-embarcadero-adopted-minutes; sf-pit-stop-operating-directory; sf-programme-flush-use-tracking; healthmatic-separate-counters; sfpuc-collection |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_data | Private-by-design anonymous service evidence | Document actual staffed state and observation window, completion verification, validation at representative operating times and explicit unmatched/unknown counts. Protect service users and staff by retaining aggregate data only. Do not use ID, payment detail or private-area images. State criteria for counting assisted children and group access. | Operator shifts and service outage logs, archived anonymous aggregate observation and response/counter checks |
| q_meters | Actual branches, sewer and waste providers | Document installed fixture/technology verification, actual electricity and incoming water sources, leaks, uncertainty of repeated flushes and downtime, and the actual receiving sewer and solid-waste pathway. Verify boundary of a cleaning or treatment bundle. Do not infer a receiving plant solely from the existence of the city connection. | Meter and site map, supplier/utility and custody records, downstream pathways and actual representative physical evidence |
| q_sewer_load | wash_sanitary_wastewater | Retain paired lab and flow measurements by discharge and service cohort, analyte methods and oxygen/nitrogen basis, compositing weights, lab quality and coverage, background/extraneous inputs, storm and cleaning conditions, receiving treatment scope, and uncertainty including values below quantitation. Use representative individual samples only for a justified batch or condition. Distinguish measured absence, partial representativeness and unknown. | Synchronized meters, laboratory and chain-of-custody records, matched background and utility records, documented unresolved gaps |
| q_coverage | Matching role and period and actual outputs | Disclose independent support uses, days with no opening, days with no counts, comparable operating conditions and gaps, measured versus estimated quantities and period-specific allocation. A programme total or an equipment vendor statement alone is not a visit record, especially across heterogeneous sites. | Verified programme scope and actual venue/date observations with allocation and uncertainty |

## 9. Validation Rules

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| v_qualify | Reference flow, privacy and scope | Verify an attended fixed plumbed washroom with actual toilet/urinal completion and documented scope. Verify that payment status and group door events do not decide eligibility. Keep non-use, abandoned entries and staff-only activities separate from completed use. Counter corroboration and operator ads do not independently qualify a use. Test coverage of uncertainty and closure and no personally identifying material. | unsd-public-washroom; sf-embarcadero-adopted-minutes; sf-pit-stop-operating-directory; sf-programme-flush-use-tracking; healthmatic-separate-counters; bryant-park-public-restroom; epa-water-leak-checklist |
| v_physical | Physical utility, contracted and output balances | Verify same measured cohort and disjoint stock, water sources, sewer/other disposal and energy. Confirm hygiene support coverage where common and actual cleaning bundles and treatment are counted once. Check cumulative all-user asset share and no false assumption from price or posted schedule. | sf-embarcadero-launch; sf-pit-stop-operating-directory; healthmatic-separate-counters; sfpuc-collection; epa-water-leak-checklist |
| v_compare | Applicable study and comparable site conditions | Require physical comparability of verified staffed service scope, fixtures, sewer and water topology and concurrent use, actual disruptions and visitor counting. Compare water and matched discharged pollutant loads separately, per eligible visit. A water-flow change alone cannot support a proportional load or downstream impact change. With no matched composition or compatible receiving treatment, disclose the gap and report any verified volume difference separately. No comparison with a zero count, unresolved denominator or fundamentally different service. Disclose unresolved data and eligible UUID gaps before using results. | unsd-public-washroom; sf-embarcadero-launch; sf-embarcadero-adopted-minutes; sf-pit-stop-operating-directory; sf-programme-flush-use-tracking; healthmatic-separate-counters; bryant-park-public-restroom; sfpuc-collection; epa-wastewater-sampling; epa-echo-wastewater-load; epa-nutrient-treatment-basis |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Candidate unit process of one completed visit using a staffed public fixed flush washroom toilet or urinal. |
| downstream_use | Use in a compatible public-facility operation model with actual visit counts and matched utility and sewer routes. |
| required_metadata | Facility and operator roles, staffed periods and outages, actual qualifying visits with anonymous calibration, installed fixtures and actual waste/energy/water boundary and provider coverage. |
| required_quality_disclosure | Direct measurement and estimation uncertainty, meter and treatment limits, separate other uses, closures and applicable unresolved identities. In water-saving comparisons report aligned volume and constituent loads, analyte and sample coverage, background attribution, per-visit denominator and receiving model or its gap. |
| allowed_use | Comparable actual staffed and plumbed fixed public flush toilet usage. |
| excluded_use | Portable sanitation, human waste treatment plant output, other public facilities, shopping and separate cleaning or public bathing. |
| update_trigger | Change in staffing, opening/site or measurement regime, supply/fixture, downstream sewer route or other plant/facility scope. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-public-washroom | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, PDF pp. 533–534, subclass 97990](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Specifically includes public washroom services. This narrower model is staffed fixed plumbed flush washroom operation. |
| sf-embarcadero-launch | official_guidance | [San Francisco Public Works, Embarcadero Plaza toilet launch, November 23, 2022](https://sfpublicworks.org/index.php/calendar/san-francisco-public-works-launches-new-jcdecaux-public-toilet-embarcadero-plaza) | City utility connections, attendants, automatic cleaning, rainwater and distinct advertising. Historic planned hours and old-unit flush totals do not establish actual operating periods or visits. |
| sf-embarcadero-adopted-minutes | official_guidance | [San Francisco Public Works Commission, Minutes of the December 2, 2022 meeting, adopted December 16, 2022, PDF pp. 1–2, cover and Director's Report](https://sfpublicworks.org/sites/default/files/2022-12-2%20PW%20Commission%20Minutes%20adopted%20%202022-12-16%20%281%29.pdf) | Confirms historical unit in operation. Provides neither actual completed-use counts nor current opening status. |
| sf-pit-stop-operating-directory | official_guidance | [San Francisco Public Works, Pit Stop Public Toilet Program, Embarcadero directory and programme story, snapshot 2026-12-10](https://sfpublicworks.org/pitstop) | Directory marks the historical example out of service. Separate programme evidence describes attendants, hand supplies and additional dog and sharps functions. |
| sf-programme-flush-use-tracking | official_guidance | [San Francisco Public Works Commission, September 1, 2023 Pit Stop grant, PDF p. 8 2022 Pit Stop Uses](https://sfpublicworks.org/sites/default/files/Item%205_PWC%20Pit%20Stop%20WFD%20MHH%202023-9-1%20v829.pdf) | Programme flushes/uses and separate sharps metric illustrate an aggregate indicator. No matched actual site or person count. |
| healthmatic-separate-counters | literature | [Healthmatic, HM Control System and Key Benefits](https://www.healthmatic.ie/public-toilets/operations/hm-control/) | Physical gate and cubicle, staff, coin and meter records are separate. No proof of usage completion or installation at an example site. |
| bryant-park-public-restroom | literature | [Bryant Park, Hours and Directions, Our public restroom](https://bryantpark.org/the-park/hours-and-directions) | Independent staffed facility and automatic fixture evidence. No actual utility routing, eligible count or transfer of Embarcadero technologies established. |
| sfpuc-collection | official_guidance | [San Francisco Public Utilities Commission, Wastewater Collection System, Catch Basins and Storm Drains and Storage/Transport Boxes](https://www.sfpuc.gov/about-us/our-systems/sewer-system/wastewater-collection-system) | Distinguishes sanitary discharge collection from shared stormwater conveyance and downstream routes. No confirmed treatment assignment for the historic toilet. |
| epa-water-leak-checklist | official_guidance | [U.S. EPA WaterSense, Fight Leaks and Water Waste in your Facility, PDF p. 2 In the restroom](https://www.epa.gov/sites/default/files/2019-02/documents/ws-falw-commercial-checklist.pdf) | Specific technical evidence of double or continuous flushing and leaks. No recent site measurement or default per-visit quantity. |
| epa-wastewater-sampling | official_guidance | [U.S. EPA, Industrial User Inspection and Sampling Manual for POTWs, EPA-831-B-17-001, §§3.7.1, 3.7.2.2 and 3.7.5, PDF pp. 90, 92–93 and 99](https://www.epa.gov/sites/default/files/2017-01/documents/iuinspect.pdf) | Representative locations, flow-proportional composites aligned to actual discharges and analyte-specific preservation. Generic sampling principles only; no industrial permit or example duration is transferred. |
| epa-echo-wastewater-load | official_guidance | [U.S. EPA ECHO, Hierarchy of Loading Calculations, monitoring-period introduction and concentration-based example](https://echo.epa.gov/trends/loading-tool/resources/loading-calculations) | Mass calculation from a concentration and corresponding discharge flow over a common monitoring period. Only the dimensional principle is used; no reporting example or load is adopted. |
| epa-nutrient-treatment-basis | official_guidance | [U.S. EPA, Nutrient Control Design Manual, EPA/600/R-10/100, August 2010, Table 12-1, PDF p. 317](https://www.epa.gov/sites/default/files/2019-08/documents/nutrient_control_design_manual.pdf) | Flow, BOD5/COD and defined nitrogen measurements at treatment-plant interfaces. Supports inlet and process matching; provides no washroom composition, treatment assignment or removal default. |
