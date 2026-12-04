---
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.support-services-to-aquaculture
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contract mechanical cleaning of in-place aquaculture net sections

## 1. Scope and Applicability

This PCR covers an independently contracted mechanical cleaning job on one mapped section of an existing non-biocidal net still attached to an enclosure at an identified working fish farm. The customer keeps the net, enclosure and fish under its control. The contractor receives access to the assigned section and delivers a service documented by the customer's first acceptance of the work. The section must have a verifiable area and a recorded pre-work condition. Obtain a net asset or procurement record that identifies the section as non-biocidal and a work record confirming the job was mechanical. [unsd-cpc3-2025; scot-net-washing-2024; ssf-dunstaffnage-eiar]

The UNSD notes include support related to fish farms and hatcheries under CPC 3.0 subclass 86154. Scottish Sea Farms identifies a separate incumbent contractor for in-place net cleaning and describes its per-net maintenance log. The Scottish Government distinguishes mechanical cleaning with nets attached at the farm from net washing at a separate land-based facility. These sources support the service type and narrower boundary. The study establishes contract, net status, actual coverage and acceptance from the specific job's records. [unsd-cpc3-2025; scot-net-washing-2024; ssf-dunstaffnage-eiar]

Exclude contracted operation of the farm or hatchery as a production unit, support to capture fishing, separately contracted land-based washing, new net construction and installation, net replacement or repair, independent inspections, chemical treatment, disinfection and biological treatment. The covered service maintains an existing asset and concerns environmental inventory of the documented work. [unsd-cpc3-2025; scot-net-washing-2024; ssf-dunstaffnage-eiar]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.support-services-to-aquaculture |
| classification_refs | CPC 3.0 Support services to aquaculture, narrower scope. See the manifest and unsd-cpc3-2025. |
| covered_products | Separately contracted mechanical cleaning of an identified section of an existing non-biocidal net while attached to its farm enclosure. |
| excluded_products | Full aquaculture operation, capture fisheries support, detached land-based washing, new net supply or installation, asset repair or replacement, independent inspections, chemical treatment, disinfection and biological treatment. |
| representative_product | The accepted environmental inventory basis for an in-place cleaning service on a measured net section under one farm work order. |
| production_route | Service order and asset identification, attributable mobilization and work, verification of covered area, and the first customer acceptance. |
| market_state | The net stays attached and in the customer's control. The service is delivered at first recorded acceptance at the named facility. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete separately contracted in-place mechanical cleaning of an identified section of a non-biocidal aquaculture net. |
| How much | Service for 1 m2 of verified, uniquely covered and first accepted net surface area. |
| How well | Meet the work order's section, coverage and completion criteria, with linked pre-work and acceptance records for that section. |
| How long or cycle | From attributable work-order mobilization to the first documented customer acceptance, including linked pre-acceptance rework. |
| reference_flow_link | net_cleaning_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract mechanical cleaning of in-place aquaculture net sections |
| Reference flow property | Area `93a60a56-a3c8-19da-a746-0800200c9a66` |
| Reference unit group | Units of area `93a60a57-a3c8-18da-a746-0800200c9a66` |
| Reference unit | m2 |
| Required qualifiers | Work order and contractor role, farm and enclosure IDs, net and section IDs, existing attached non-biocidal net evidence, as-installed net-surface geometry and area convention, pre-work condition, dated coverage evidence, acceptance criteria and first accepted area and record, observation period, work and rework coverage, shared-resource attribution, ordinary residual custody and fate, evidence gaps |

The measured net area quantifies the service output. The net remains an existing customer asset throughout the order. The Area and unit-group records support the dimension and unit. Confirm the native service flow and its property compatibility before publishing a native dataset. [unsd-cpc3-2025; ssf-dunstaffnage-eiar]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_net_area | net_cleaning_service | Area | m2 | For each first accepted section determine its single-face surface area along the installed net. Use measured boundaries or an as-installed measured geometry confirmed against the completion record. The area is the panel envelope including mesh openings. Exclude gaps outside the panel, unworked or rejected areas, and duplicate or overlapping coverage within the same job. Count a physical section once even where work is verified from both sides. [ssf-dunstaffnage-eiar; sintef-net-condition-2012] |
| area_traceability | section geometry and coverage | Area | m2 | Keep the measured dimensions or area, original units, shape and calculation, section boundary revision, coverage record, uncertainty and approval. If only a nominal enclosure area, machine run time or unverified track is available, withhold the area-normalized result. |
| site_quantities | attributable resource inputs and actual residuals | Native exchange property | row unit | Keep original readings and convert once. Where needed convert kWh to MJ by multiplying by 3.6, and L to m3 by dividing by 1000. Use documented density at the applicable basis for volume-to-mass conversion. For wet solids use measured gross mass less measured container tare. |
| matched_service_basis | all inventory | Native exchange property | row unit | Normalize each attributable native-unit quantity A_i to the same positive first accepted area Q in m2. Keep open jobs, failed attempts, repeated work and confirmed zero quantities identifiable. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A separately identifiable work order and mapped area on an existing non-biocidal net attached to an enclosure at the named farm, with asset and pre-work condition records. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Narrower scope within CPC 3.0 support services to aquaculture. The contractor delivers a particular net-cleaning job. |
| recursive_input_rule | Keep the existing net, enclosure and earlier maintenance history as starting-condition evidence. Reference each actual subcontracted component once and check overlaps with its measured foreground inputs. |
| upstream_dataset_requirement | Link attributable purchased utilities, actual consumables, attributable transport and evidenced residual transport and treatment. Keep original net production and the farm's general operations in their own product system. |
| disclosure | Record site, enclosure, section, order, net status and asset control, route, observation interval, geometry, linked coverage and acceptance, attributable travel and utilities, rework, residual custody and the inventory gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_order_gate | net_cleaning_job | Include attributable mobilization, setup, contracted on-site work, activity for checking and documenting acceptance, and pre-acceptance rework. Attach related demobilization and documented residual handoff and downstream treatment burdens to the order when attributable. The service output gate is first documented customer acceptance. | unsd-cpc3-2025; ssf-dunstaffnage-eiar |
| b_customer_asset | existing net and fish farm | Record customer asset identity and granted access as context and keep the net attached and customer-controlled. Exclude existing enclosure and net mass as service input or output exchanges. Separate unrelated farm work and subsequent maintenance orders from the measured cleaning job. | unsd-cpc3-2025; ssf-dunstaffnage-eiar; scot-net-washing-2024 |
| b_residual_fates | ordinary residuals | Trace separately collected ordinary wet solids and separately retained washwater to their actual custody and receiving record. Record direct releases only with supported quantity, constituent identity and receiving compartment. Document an unresolved route or quantity explicitly. Neither standing surface material nor the difference between two condition observations quantifies a release. | scot-net-washing-2024; ec-netwash; sintef-net-condition-2012 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| net_cleaning_job | Contract in-place net cleaning and acceptance | required | Separately contracted mechanical work order at the declared farm with a mapped existing attached non-biocidal net section and verifiable first accepted area. | foreground | net_cleaning_service |

### Process: Contract in-place net cleaning and acceptance (`net_cleaning_job`)

Use the order, section and event IDs to join coverage, travel, resources, acceptance and material disposition. Add other actual fuel grades, consumables, transport services, wastes and direct emissions as separate exchanges with their own evidence. Use the site ledgers in section 8 while exchange identity is pending.

#### Inputs

##### Product flows

###### Purchased grid electricity (`grid_electricity`)

Use synchronized job-period readings for identifiable grid supply. Assign shared use by supported demand data and record self-generated power separately in the activity ledger.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured use A_i / Q for the matched service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: ec-pef-primary-data

###### Marine diesel supplied for dedicated or shared assets (`marine_diesel`)

Use attributable upstream fuel supply for evidenced service travel and work, including actual burned mass and independently evidenced attributable unburned loss once. Record actual burn and loss fate separately. Separate equipment and vessel entries in the ledger. When an external carrier's dataset already includes fuel, inventory the carrier service once.

- Selected flow: Marine diesel
- Flow property / unit: Mass / kg
- Amount rule: Attributed actual marine diesel burned and independently evidenced attributable unburned losses in kg / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: ec-pef-primary-data; ipcc-mobile-combustion

###### Supplied tap water (`tap_water`)

Include documented tap water consumed for in-scope work when supplied. Account separately for any actual water abstraction whose source and volume are documented. Preserve the distinction between supply, retained washwater and unmeasured circulation.

- Selected flow: Tap water
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured supply A_i / Q for the matched service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: ec-pef-primary-data

###### Synthetic ester hydraulic fluid for included cleaning equipment (`synthetic_ester_hydraulic_fluid_in`)

Include only actual documented synthetic ester hydraulic fluid used in a separately identified cleaning or supporting hydraulic circuit, attributable to the original job. Verify actual grade and issue records. Other verified formulations need their own identity. Exclude unused carryover and duplicate supply already in equipment-service data.

- Selected flow: Synthetic ester hydraulic fluid for included cleaning equipment
- Flow property / unit: Mass / kg
- Amount rule: Attributed supplied hydraulic fluid kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_job_hydraulic`
- Sources: `ssf-dunstaffnage-eiar`; `epa-hydraulic-fluid-types`

##### Elementary flows

###### Actual seawater abstraction (`withdrawn_seawater`)

Account for seawater abstraction when the source, withdrawal record and measured external withdrawal volume are evidenced. Distinguish the measured external withdrawal from internal recirculation, ambient water and unmeasured amounts.

- Selected flow: Seawater abstracted from a marine water body
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured withdrawal A_i / Q for the matched service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: ssf-dunstaffnage-eiar; ec-pef-primary-data

#### Outputs

##### Product flows

###### Accepted in-place net cleaning service (`net_cleaning_service`)

Use the first verified acceptance of unique service coverage on the existing attached net. The work record is evidence of the service.

- Selected flow: Contract mechanical cleaning of in-place aquaculture net sections
- Flow property / unit: Area / m2
- Amount rule: 1 m2
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: unsd-cpc3-2025; ssf-dunstaffnage-eiar

##### Waste flows

###### Separately retained wet net-cleaning solids (`wet_net_residue`)

Record only ordinary wet solids physically retained and delivered to a documented receiver. Record wet condition, tare, lot and recipient. Keep temporary stock visible until the handoff is evidenced.

- Selected flow: Wet aquaculture net-cleaning solids sent for treatment
- Flow property / unit: Mass / kg
- Amount rule: Attested wet net solids mass A_i / Q for the matched service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: ec-netwash; scot-net-washing-2024

###### Separately retained net-cleaning wastewater (`retained_washwater`)

Use evidenced volume of separately retained liquid consigned to treatment. Exclude liquid already counted within the wet solids mass and reconcile the transfer with the receiver.

- Selected flow: Aquaculture net-cleaning wastewater sent for treatment
- Flow property / unit: Volume / m3
- Amount rule: Attested transferred volume A_i / Q for the matched service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: scot-net-washing-2024

###### Spent synthetic ester hydraulic fluid transferred to a receiver (`spent_synthetic_ester_hydraulic_fluid`)

Include actual separately collected used fluid withdrawn from attributable equipment in service scope and delivered to a verified receiver. Keep retained fluid, recovered stock, mixed washwater, and any separately demonstrated environmental loss disjoint. Use only the actual mass and verified formulation.

- Selected flow: Spent synthetic ester hydraulic fluid transferred to a receiver
- Flow property / unit: Mass / kg
- Amount rule: Attributed terminal spent hydraulic fluid kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_job_hydraulic`
- Sources: `ssf-dunstaffnage-eiar`; `epa-hydraulic-fluid-types`

##### Elementary flows

###### Fossil carbon dioxide from included net-cleaning fuel combustion (`carbon_dioxide_fossil_air`)

Where in-boundary fossil fuel combustion is evidenced, use a supported job-attributable measurement or a reviewed fuel-specific emission factor with the same quantity basis. Keep combustion distinct from the upstream fuel supply dataset and exclude emissions already included in a modeled subcontracted service.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Evidenced attributable fossil carbon dioxide mass A_i / Q for the matched service cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: ipcc-mobile-combustion

###### Biogenic carbon dioxide from included net-cleaning fuel combustion (`carbon_dioxide_biogenic_air`)

Use only documented biogenic carbon in the actual fuel combusted and matched component factors or origin-resolved measurement. Keep fossil, measured combined and separately included parts disjoint. Unverified composition or origin is unresolved.

- Selected flow: Biogenic carbon dioxide from included net-cleaning fuel combustion
- Flow property / unit: Mass / kg
- Amount rule: Attributed kg of direct biogenic fuel CO2 / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_direct_flows`
- Sources: `ipcc-mobile-combustion`; `epa-net-cleaning-mobile`

###### Methane from included net-cleaning combustion sources (`combustion_methane_air`)

Use actual engine class, grade and controls with an applicable activity factor or measured mass. Distinguish propulsion from separate equipment. Preserve documented carbon-origin coverage and do not assign a blend methane origin from volume ratios. Keep biological sources separate.

- Selected flow: Methane from included net-cleaning combustion sources
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct combustion CH4 kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_direct_flows`
- Sources: `ipcc-mobile-combustion`; `epa-net-cleaning-mobile`; `ipcc-net-cleaning-stationary`

###### Nitrous oxide from included net-cleaning combustion sources (`combustion_nitrous_oxide_air`)

Use supported emission measurements or applicable fuel, equipment, controls and duty-dependent factors. Keep air mass and actual engine source separate from water or biological processes.

- Selected flow: Nitrous oxide from included net-cleaning combustion sources
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct combustion N2O kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_direct_flows`
- Sources: `ipcc-mobile-combustion`; `epa-net-cleaning-mobile`; `ipcc-net-cleaning-stationary`

###### Attributable suspended solids released directly to marine water (`net_cleaning_suspended_solids_to_sea`)

Use only separately evidenced dry suspended solids mass directly released from the covered job, with compatible marine compartment and measured source load. Keep captured solids, retained liquids and open-water background distinct. Net condition observations or ambient particle-volume readings cannot establish a released dry mass.

- Selected flow: Attributable suspended solids released directly to marine water
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured direct suspended solids dry kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_direct_flows`
- Sources: `ec-netwash`; `elsheshtawy-net-cleaning-particles`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_exclusive_job | net_cleaning_job | Assign directly attributable transport, utilities, materials, verification and linked rework to the work order. Keep the existing net and fish out of the service's output and allocation basis. | unsd-cpc3-2025; ssf-dunstaffnage-eiar |
| a_shared_use | shared travel, equipment and metering | Subdivide by job, leg, meter or operating interval where records allow. For a shared total use a measured causal driver, such as actual fuel by trip leg or metered electrical demand by job. Use operating time only where comparable loads are evidenced and test the effect of that assumption. Reconcile shares to the shared total and disclose remaining gaps. | ssf-dunstaffnage-eiar |
| a_residual_custody | ordinary residual handoff | Treat retained ordinary materials as waste when transferred for waste management. Use actual custody and treatment receipts. Any claimed co-product or downstream substitution requires separate verified use, market and burden accounting and an independently reviewed scope before use. | scot-net-washing-2024; ec-netwash |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Site ledgers can establish quantities and traceability while the corresponding exchange identity is unresolved. Record non-applicability from actual job evidence. Keep unresolved identity, missing measurement, confirmed zero and fully evidenced omission distinguishable.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_geometry | net_cleaning_job | work-order scope and measured geometry | Order, net asset record and section map | Farm, contractor and work order, enclosure and net IDs, non-biocidal status document, attached state, section boundary and revision, as-installed dimensions and shape, original unit, limitations and pre-work condition | Join the work order and asset record. Confirm the section envelope against observed geometry or a measured as-installed plan and preserve an auditable area calculation. | m, m2, date/time | Each order and section geometry revision | Pre-work geometry through the final relevant coverage revision | Identified farm, enclosure and attached net section | Register each section once per geometry revision and retain the version used to verify first accepted coverage. | Work order, procurement or asset record, measured dimensions or plan, geometry method and uncertainty |
| cp_acceptance | net_cleaning_job | delivered service area and rework | Coverage, exception and acceptance ledger | Job, event and section IDs, map revision, date, covered area, uncovered or rejected parts, rework link, criteria and approver, first acceptance record | Reconcile recorded work with the exact mapped section, confirm covered and accepted geometry, and join any retry to its original work order. | m2, date/time | Each attempt, recheck and first acceptance | All work attempts for the declared cohort, including unfinished work and separate dated future orders | Same farm and net section as work order | Sum the union of accepted areas within each job and then sum eligible jobs. Retain failed and duplicate events only in the work and cost records. | Versioned map, work and incident logs, signed or traceable electronic acceptance, exception notes |
| cp_power_water | net_cleaning_job | purchased electricity, supplied water and measured seawater abstraction | Meter and service resource ledger | Work-order and branch IDs, source records, start and end readings and timestamps, interval coverage, water source and withdrawal type, shared total and attribution driver | Join attributable meters to work intervals, reconcile branch and supply totals and relate shared demand to evidenced job activity. | kWh, m3, h | Each attributable meter interval and source change | Setup, work, verification and linked rework for the matched cohort | Farm equipment and attributable support assets | Sum direct measurements and supported shared allocations by resource. Keep supplied water separate from any actual abstraction and from internal circulation. | Meter check, raw readings and times, invoices, activity and allocation logs |
| cp_travel_fuel | net_cleaning_job | fuel use and service travel | Fuel issue, transport and work logs | Work order, asset and leg IDs, mode, origin and destination, distance, trip and operating time, actual engine/install class and duty, grade and blend, supplied and burned quantities, unused returns, documented unburned loss/fate and stocks, carrier invoice and burdens covered | Reconcile fuel use to delivery and stock records or dedicated meters. Trace mobilization, demobilization and shared legs with their measured drivers and verify what purchased transport already includes. | kg, L, km, h | Each leg, fuel issue and shared-work interval | Attributable travel and service events including linked retries | Declared farm, mobilization point and evidenced travel boundary | Assign each leg and fuel quantity once. Reconcile allocated portions to measured totals and keep separate transport purchases identifiable. | Trip logs, fuel and stock records, measured allocation basis and carrier invoice |
| cp_residual_custody | net_cleaning_job | ordinary retained solid and liquid waste | Waste custody, stock and receiving ledger | Job and load ID, waste identity, wet gross mass and actual tare or metered volume, stock status, handoff date, receiver and destination, treatment confirmation | Measure each distinct ordinary waste stream on its own basis, join the handoff record to treatment evidence, and investigate discrepancies between retained stock and received quantities. | kg, m3, date/time | Each weigh or metering event, stock count and handoff | Each service-origin load through its actual receiving record or outstanding stock status | Identified farm, temporary custody and documented receiver | Sum actual transferred wet net solids and separately retained liquid independently. Carry unresolved stock or custody as open. | Scale or meter check, measured tare, dispatch, manifest or receipt, receiver confirmation |
| cp_direct_flows | net_cleaning_job | Actual direct air and marine water exchanges | Source-specific measurement, fate and factor records | Job, asset/outlet, engine and installation class or actual recipient, interval and duty, fuel grade and blend, actual activity, available control and technology, substance, compartment, method and uncertainty, direct or captured status | Match each emission or direct water interval to actual qualified job records and a compatible source, unit and technique. Measure actual discharged concentrations and matched volume when a distinct attributable outlet exists or use independently defensible measured load. | kg, m3, dates and source-specific activity units | Each documented credible source and interval | Same closed eligible net-cleaning cohort | Actual declared assets and verified receiving compartments | per reference flow | Verify mode, captured vs direct fate, petroleum and biogenic origin and method basis. Preserve missing or inconsistent intervals as unresolved. |
| cp_job_hydraulic | net_cleaning_job | Actual hydraulic supply and contained waste | Device, product, use and waste handoff records | Order, equipment and hydraulic circuit, actual fluid grade and formulation, stock, issues and returns, filled and drained mass, recovered amount, handoff and receiver, actual leak and reached compartment, supplier coverage | Link receipts and device records to actual included duty. Reconcile independently observed additions, captures and terminal fates | kg or volume with verified density | Each incident, issue and handling interval | Matched accepted area cohort and attributable demobilization | Actual included equipment and separate receiver | per reference flow | Avoid spent stock and handoff duplicate, and do not infer ambient receipt from unbalanced fluid stock. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_first_accepted_area | net_cleaning_service | Determine the union of all uniquely mapped, first accepted single-face net sections within each job. Sum those areas across eligible jobs to obtain Q. Require Q greater than zero. | Measured geometry, accepted coverage overlay, first acceptance and exception ledger | Cohort Q in m2 | ssf-dunstaffnage-eiar; sintef-net-condition-2012 |
| c_reconcile_jobs | matched cohort and rework | Lock the work orders and first acceptances in the cohort. Accumulate inputs for attempts and later accepted rework on these orders once. Carry open jobs and retain separately closed zero-output attempts. Disclose their burden assignment and include evidenced attributable failures in the service cohort's numerator when they serve it. | Order, attempt and acceptance IDs, open-work and resource ledgers | Traceable project-period numerator and denominator membership | ssf-dunstaffnage-eiar |
| c_shared | shared fuel, travel and utilities | Add exclusive use and the measured shared total times the job's fraction of a documented causal driver. Check that all assigned and unassigned shares reconcile to the total. | Direct readings, measured shared totals, job and total driver values, stated interval | Attributable resource or transport quantity A_i for each actual exchange | ssf-dunstaffnage-eiar |
| c_net_job_fuel | marine_diesel and independently evidenced engine fuel | For each grade reconcile opening stock and receipts against closing stock, unused returns or transfers, fuel actually burned and separately evidenced loss. For upstream fuel supply count attributed burn and attributed unburned loss once. Track actual loss fate separately, and keep unrelated duty, carryover and unassigned residuals explicit. Link purchased full-service coverage only to matching duties and exchanges. | cp_travel_fuel, dedicated and shared logs, actual loss and purchased scope | Raw kg of supplied and actually burned fuel by grade and duty | ipcc-mobile-combustion; epa-net-cleaning-mobile |
| c_net_job_exhaust | each attributable combustion species | Use measured raw species mass or actual matched activity times a source-specific factor, summed over disjoint engines and duty periods. For CO2 isolate actual burned fuel and verified carbon origin. Match propulsion and auxiliary engines, independent stationary generation or pumping, mobile equipment and road travel where observed to the applicable technology and activity units. Do not assume marine gas oil matches heavy-fuel-oil CH4 or N2O defaults. Verify load, burn, controls and engine duty, and use source-specific petroleum or biogenic coverage. Report missing species and unsupported source cases with no default zero. | cp_travel_fuel, cp_direct_flows and documented directly measured or matched combustion basis | Attributable raw emitted species kg before normalization by Q | ipcc-mobile-combustion; epa-net-cleaning-mobile; ipcc-net-cleaning-stationary |
| c_job_hydraulic_fates | synthetic_ester_hydraulic_fluid_in and spent_synthetic_ester_hydraulic_fluid | Reconcile store and equipment opening masses plus receipts to closing mass, returns, separate terminal waste and documented releases/losses. Internal transfer and retained recovery remain internal. Assign actual eligible sourced and issued fluid or attributable maintenance share once, and weigh verified separately sent waste on its own basis. Match actual material grade, recovered stock, distinct external services and actual loss fate. | cp_job_hydraulic, item/fill stock ledger and destination evidence | Independent attributable fluid supply and terminal waste kg before normalization by Q | ssf-dunstaffnage-eiar; epa-hydraulic-fluid-types |
| c_normalize | quantified exchanges | Convert the original quantity to the recorded native unit and divide A_i by positive Q once. The service output is 1 m2. Calculations for a missing numerator or unverified denominator remain unavailable. | Matched A_i, Q and verified conversion | Native exchange unit per 1 m2 of accepted service | ssf-dunstaffnage-eiar |
| c_residual_and_release | documented noncombustion waste and direct water flows | Compute wet solids as gross less measured tare and track independently measured transferred liquid volume. For separately verified source directly entering marine water, use attributable directly measured dry constituent mass, or released m3 × matched representative mg/L × 0.001 for each analyte and interval with compatible basis. Subtract only independently evidenced included ambient contribution where the same measured basis supports it. Keep captured material, retained stock, other inflows and actual open release disjoint. Do not use ambient sediment volume or condition change as loss mass or infer a discharge fraction from a test protocol. | Tare, weights, measured flows and source analyte samples or separately verified mass, receiver and capture evidence | Raw attributable handoff quantities and actual direct constituent loads before Q, separate unresolved components | scot-net-washing-2024; ec-netwash; sintef-net-condition-2012; elsheshtawy-net-cleaning-particles |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_service_scope | applicability and acceptance | Verify separately contracted scope, the identified existing attached non-biocidal section, observed pre-work state and the first acceptance of the contracted work. | Order and invoice or contract, farm register and net asset evidence, controlled map, work report and signed or electronically traceable acceptance |
| q_geometry | accepted net area | Verify area geometry, original unit and convention, match revision to the accepted area, and independently recompute at least the work-order total with overlap and rejected regions excluded. | Measured dimensions or verified plan, section-to-acceptance crosswalk, area worksheet and documented error limits |
| q_matched | resources and rework | Account for attempted, accepted, rejected and open work. Match resource intervals and allocation drivers to cohort membership and disclose significant data gaps. | Reconciled meter, work and fuel logs, allocation basis, linked exceptions and unmatched records |
| q_residual | waste custody and direct releases | Require site evidence for quantity, custody and receiving fate and constituent-specific evidence for direct releases. Document an unmeasured quantity or unconfirmed route as unresolved. | Tare and meter records, stock and receiving documents, validated direct measurement or applicable factor, route and evidence register |
| q_native | native model and downstream comparisons | Confirm that each native flow, property, unit and direction matches the evidenced exchange. For comparisons match area convention, service acceptance, starting condition, route and inventory coverage. | Native flow identity records, matched property and unit group, declared route and acceptance metadata and completeness review |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | each work order | Reject the scope if the contract is full farm operation, the section or non-biocidal status is unverified, nets are detached for land-based work, or excluded treatment is combined without independent separation. Check for an identifiable site, assigned net section and first acceptance. | unsd-cpc3-2025; scot-net-washing-2024; ssf-dunstaffnage-eiar |
| v_area | reference flow and cohort | Recompute positive Q from unique, measured, first accepted single-face area. Flag nominal dimensions, unsupported area and duplicate coverage. Withhold an area-normalized result when Q or the first acceptance cannot be verified. | ssf-dunstaffnage-eiar; sintef-net-condition-2012 |
| v_quantity | inputs, outputs and pending work | Confirm quantities are finite, nonnegative, matched to the cohort and converted once. Reconcile power and fuel, ensure rework resources remain accounted for, and prevent duplicate transport or combustion across subcontract boundaries. | ssf-dunstaffnage-eiar |
| v_residual | ordinary residuals and direct exchanges | Reconcile stream identity, unit, stocks, handoff and receiving fate. Flag missing measurements, unspecified discharge constituents or unresolved native identities. Keep unmeasured and not applicable distinct and require evidence for either a measured zero or an absent route. | scot-net-washing-2024; ec-netwash; sintef-net-condition-2012 |
| v_native | dataset qualification | Require verified service and exchange UUIDs and compatible properties and units for a complete native dataset. Disclose each unsupported inventory entry and its scope consequence. Route records may support methodology review while native dataset qualification is pending. | unsd-cpc3-2025 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific aquaculture maintenance service dataset after verification of measurement, exchange identity and applicable scientific review. |
| downstream_use | Apply to a documented matching maintenance order in the customer farm model by its accepted net area in m2. Join shared utilities, transport and treatment once at their established boundaries. |
| allowed_use | Environmental accounting for separately contracted in-place mechanical cleaning with matched existing net state, area convention, site route and customer acceptance. |
| excluded_use | Full farm operating inventory, net manufacture or repair, land-based washing, treatment performance, permit compliance, biological effects, avoided emissions and extrapolation to unrecorded net areas or routes. |
| required_metadata | Site, order and asset identifiers, section geometry and area convention, area and extent of first acceptance, net status, work and rework coverage, resource allocation, travel and residual custody. |
| required_quality_disclosure | Measurement and attribution coverage, meter and geometry uncertainty, missed intervals, unresolved quantities or identities, method and data boundaries, and separate treatment and transport links where evidenced. |
| update_trigger | Change in contract scope, net or area convention, acceptance method, site, resource and travel attribution, material custody or evidence of releases. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 464–465](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=465) | Aquaculture support subclass and distinction from operation of a hatchery or farm and support to capture fishing. |
| scot-net-washing-2024 | official_guidance | [Scottish Government, Salmon farming net washing, EIR/202400398306](https://www.gov.scot/publications/eir-202400398306/) | On-farm attached-net work versus land-based facilities and the site-specific nature of material flows and effluent. |
| ssf-dunstaffnage-eiar | literature | [Scottish Sea Farms, Dunstaffnage Fish Farm Environmental Impact Assessment Report, §§2.3.2 and 2.5.5](https://scottishseafarms.com/app/uploads/2021/11/Download-3-Dunstaffnage-EIA-Report.pdf) | Operator evidence for independently contracted in-place work, enclosure and net identity, and separate per-net maintenance logs. |
| ec-netwash | literature | [European Commission CORDIS, NETWASH final reporting, grant 32788](https://cordis.europa.eu/project/id/32788/reporting) | Evidence that retention of separately collected material can occur on a documented route. Supplies no default retention or discharge quantity. |
| sintef-net-condition-2012 | literature | [SINTEF, Biofouling and cleaning on EcoNet, Steigen preliminary field report](https://www.sintef.no/en/publications/publication/1268551/) | Field distinction between recorded before and after net conditions. Condition observations do not establish material recovery or release. |
| ec-pef-primary-data | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I, Product Environmental Footprint method](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELLAR%3A867f763f-01d7-11ed-acce-01aa75ed71a1) | Traceable meter, purchasing and supply records as a basis for site-specific utility and transport activity. |
| ipcc-mobile-combustion | method_factor | [IPCC 2006 Guidelines for National Greenhouse Gas Inventories, volume 2 chapter 3, §3.5](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | Basis for matching an applicable direct navigation combustion factor to evidenced fuel type and activity. This PCR supplies no default factor. |
| epa-hydraulic-fluid-types | handbook | [U.S. EPA, Environmentally Acceptable Lubricants, EPA 800-R-11-002, §§2 and 5](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100DCJI.TXT) | Identifies synthetic ester and other distinct hydraulic-fluid formulations and pathways. Actual label, device and fate evidence govern the job inventory. |
| ipcc-net-cleaning-stationary | method_factor | [IPCC 2006 Guidelines, Volume 2, Chapter 2, §§2.2.1–2.2.2, stationary combustion](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_2_Ch2_Stationary_Combustion.pdf) | Use only for an evidenced stationary generator or engine with compatible fuel and operating basis, independently from navigation or mobile equipment. |
| epa-net-cleaning-mobile | official_guidance | [U.S. EPA, Direct Emissions from Mobile Combustion Sources, §3 and §4](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | Distinguishes verified road and non-road fuel use, activity and applicable greenhouse gas factors and separately reported blend carbon origins. |
| elsheshtawy-net-cleaning-particles | literature | [Elsheshtawy et al., Net cleaning impacts Atlantic salmon gill health, 2023, Water quality and current measurement and Fig. 5](https://www.frontiersin.org/journals/aquaculture/articles/10.3389/faquc.2023.1125595/full) | Primary field sampling supports the presence of a time-varying waterborne particulate path. Measured sedimented-volume fractions and ambient observations are not attributable mineral or dry suspended solids mass. |
