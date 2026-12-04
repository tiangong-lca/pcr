---
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.support-services-to-fishing
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract sorting and grading of whole wild marine finfish at first landing

## 1. Scope and Applicability

Use this PCR for separately paid physical sorting and grading of an identified whole wild-caught marine finfish lot at one shore-based first-landing station. The fishery owner retains title. The provider accepts custody at the sorting station after unloading and returns the same identified material to the owner or named delegate. Completion requires both a signed commercial grade and net-weight record and physical handback of the accepted portions before auction, outbound carriage or transformation. Declare the species or agreed species grouping, the delivered raw whole-fish state and the commercial grade specification. Mixed species or grades require traceable sublots under the same eligible job and a declared grade mix.

CPC 3.0 includes support services related to fishery under its fishing-support subclass. Indonesian KBLI 03133 explicitly lists fee or contract sorting and grading directly associated with marine catch after harvest. The Indonesian classification corroborates that activity meaning. The English trial records paid quay and market handling separately from fishing expenses and subsequent transport, with charges specific to its participating ports. Use those records to distinguish stages and payment roles. Eligibility of any commercial lot depends on its own fee agreement, retained ownership and accepted release.

Exclude operation of a fishing unit, aquaculture operation or support, unloading and independent cargo handling, hired storage, auction or brokerage, purchase for resale, outbound transport, filleting and other fish processing, regulatory inspection, research observation, and standalone laboratory testing. A grading entry required under the paid service is commercial acceptance evidence. A separate inspection or test is a different activity.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.support-services-to-fishing |
| classification_refs | CPC 3.0 support services to fishing. This PCR covers the narrower paid first-landing sorting and grading route. |
| covered_products | Physical sorting and commercial grading service for an identified, owner-retained lot of whole wild marine finfish, through accepted handback |
| excluded_products | Fishing-unit operation, aquaculture, independent unloading and cargo handling, storage, trade and auction, transport, processing, official inspection, research and standalone laboratory testing |
| representative_product | Completed sorting and grading service for a single whole raw finfish lot with signed accepted grade and net mass |
| production_route | First-landing sorting-station receipt, physical sorting and grading, documented release and owner handback |
| market_state | Independently contracted service supplied upstream of sale or transformation. The accepted fish remain the owner's goods. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete first-landing sorting and grading service for identified owner-retained whole wild marine finfish |
| How much | Service for 1 kg of accepted net whole fish mass in the declared cohort |
| How well | Agreed commercial grade specification met and recorded for the accepted portion, with signed net weight and physical custody returned to the owner or named delegate |
| How long or cycle | From first-landing sorting station intake to accepted handback of the declared lot, with attributable job closeout included in the inventory |
| reference_flow_link | `accepted_grading_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted first-landing whole marine finfish sorting and grading service |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | service order and fee evidence; retained owner and authorized receiver; site and observation period; landing and lot IDs; species or declared species grouping and raw whole-fish state; grade specification version and accepted grade mix; signed release and handback timestamps; accepted net mass and tare basis; lot closure status and documented rejected portion destinations |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_net_mass | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Reconcile observed net weights for each unique accepted sublot to the signed grade and handback record. Keep scale verification, gross weight, tare and any separately measured ice or free water needed to derive fish-only net mass, with each deduction taken once. Keep received mass, any rejected or held mass and estimated values distinct from signed accepted mass. |
| purchased_power | `purchased_grid_electricity` | Energy | kWh | Use measured electrical consumption attributable to the contracted job. If the selected dataset requires MJ, apply 1 kWh = 3.6 MJ and report a single energy amount. |
| separate_water_volume | `piped_potable_water`, `grading_washdown_wastewater` | Volume | m3 | Keep water supply and wastewater transfer as separate measured or traceably derived volumes. If recorded in litres, convert by dividing by 1,000. Never use a supply reading as a proxy for sewer volume without a verified facility water balance. |
| separate_wet_masses | `purchased_water_ice`, `rejected_whole_fish_waste`, `screened_fish_solids` | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Record net as-supplied ice mass and as-transferred wet waste masses on separate lines. Document tare and the receiving record for each waste stream. Maintain the stated mass state when comparing records. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One identified owner-retained wild marine finfish lot, already unloaded and received in raw whole form at the stated sorting station under a separate paid service order |
| starting_condition_role | Commercial custody and observed condition establish applicability and quantity reconciliation. The incoming and returned fish are owner material on the custody ledger. |
| product_classification_scope | First-landing fee-based physical sorting and grading ending in signed acceptance and physical return of the owner's whole fish |
| recursive_input_rule | A verified subcontract inventory for part of the same job may replace the corresponding primary inventory when period, task, load and gate match. Count the activity once. |
| upstream_dataset_requirement | Link operational supplies to actual geography, supply form and period and external treatment to evidenced receiving routes. For a fish product study, link fishing and subsequent stages at their separate gates and include the service once. |
| disclosure | State actor and gate responsibilities, whether existing facility capital is covered elsewhere, lot and meter coverage, shared loads and allocation drivers, retained-title material disposition, upstream links and unresolved exchange identities. |

### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| prove_fee_custody | `landing_grading` | Match the order or obligation to pay, the intake lot, continuous fishery ownership and the grading activity. Verify the authorized receiver and match the signed grade record to actual physical handback. A fish sale, auction fee or undifferentiated port invoice cannot establish the separate service. | `unsd-cpc3-2025`; `id-oss-kbli03133`; `id-kkp-marine-postharvest`; `cefas-discard-trial-2014` |
| fix_station_gate | `landing_grading` | Include attributable preparation, custody intake, physical sorting and grading, weighing, inspection of commercial grade records, documented handback and associated station cleanup and residual management. Start after unloading and stop the service output at accepted handback. Retain attributable cleanup and waste management even when they occur after release. | `id-kkp-marine-postharvest`; `cefas-discard-trial-2014` |
| separate_concurrent_work | `landing_grading` | Keep catch and vessel operations, auction, port cargo handling, storage, transport and transformation outside the service inventory. Separate their actual quantities and loads when they share facilities, people, contracts or meters with the service. Disclose inseparable scope as incomplete. | `unsd-cpc3-2025`; `id-kkp-marine-postharvest`; `cefas-discard-trial-2014` |
| establish_actual_fate | `landing_grading` | Distinguish owner returns, held material, waste transfers, sewer routing and direct releases using actual records. Document the destination and receiving party. An intermediate bin or drain identifies a collection point only. Characterize any actual direct release by substance, receiving compartment and defensible quantity before adding separate elementary exchanges. | `cefas-discard-trial-2014` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| landing_grading | First-landing station sorting, commercial grading and handback | required | Separate paid service for one traceable owner-retained lot with a signed grade record and verified accepted handback | Operating service and attributable closeout. Track sublots, rework, metering and dispositions separately on their source records. | `accepted_grading_service` |

Use separate custody records for the received whole lot, accepted sublots and owner-returned rejects. These records reconcile owner material without creating a burden-bearing input or additional product output in this service inventory. Add individually identified physical exchanges for other actual, material supplies, wastes or direct releases if the site evidence shows they are in scope. Report evidence gaps for unverified quantities and use zero only when absence is substantiated.

### Process: First-landing station sorting, commercial grading and handback (`landing_grading`)

#### Inputs

##### Product flows

###### Purchased grid electricity (`purchased_grid_electricity`)

Use electricity measured for the sorting station where supplied from the grid. Include only the share attributable to the covered job and its closeout.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Divide attributable metered kWh for the matched cohort by its accepted net fish mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)

###### Piped potable freshwater (`piped_potable_water`)

Record utility-supplied drinking-quality freshwater when the station uses it for in-scope cleaning. Identify any other actual supply as a distinct exchange.

- Selected flow: Piped potable freshwater
- Flow property / unit: Volume / m3
- Amount rule: Divide the metered or measured job-attributable supply volume by accepted net fish mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)

###### Purchased water ice (`purchased_water_ice`)

Record purchased water ice issued to this job during the service when actually used. Ice already present at intake belongs to the incoming custody state. Separately accounted stock and downstream storage belong outside this line.

- Selected flow: Purchased water ice
- Flow property / unit: Mass / kg
- Amount rule: Divide observed net ice issued and consumed for the cohort by accepted net fish mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)

###### Sodium hypochlorite solution for station sanitation (`station_sodium_hypochlorite_solution`)

Use only the documented actual grade and concentration of solution issued for cleaning or sanitation of the included job's equipment and surfaces. Verify supplier identity and supplied solution basis. Exclude unused stock, unrelated areas and supplier burdens already covered. Record any other confirmed formulation by its actual identity and evidence.

- Selected flow: Sodium hypochlorite solution for station sanitation
- Flow property / unit: Mass / kg
- Amount rule: Attributed supplied solution kg divided by positive accepted net fish kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_station_sanitation`
- Sources: `codex-fish-cleaning-cxc52`; `fao-fish-sodium-hypochlorite`

#### Outputs

##### Product flows

###### Accepted first-landing whole marine finfish sorting and grading service (`accepted_grading_service`)

This product output represents the delivered sorting and grading service. The grade and net weigh record plus physical handback establish what was accepted.

- Selected flow: Accepted first-landing whole marine finfish sorting and grading service
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)

##### Waste flows

###### Discarded whole marine finfish (`rejected_whole_fish_waste`)

Use only when a rejected whole-fish portion is documented as waste in the service boundary and its transfer is verified. Fish returned to the owner and pending holds remain distinct custody entries.

- Selected flow: Discarded whole marine finfish
- Flow property / unit: Mass / kg
- Amount rule: Divide measured net transferred waste mass of the matched cohort by its accepted net fish mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)

###### Screened fish solids from station washdown (`screened_fish_solids`)

Use only for separately recovered fish solids sent to a verified waste receiver. Distinguish net wet solids removed from the drain stream from any remaining suspended material in the wastewater.

- Selected flow: Screened fish solids from station washdown
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified transferred wet mass of screened solids by accepted net fish mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)

###### Sorting station washdown wastewater sent to sewer (`grading_washdown_wastewater`)

Use only when on-site collection and discharge to an identified sewer are supported by site records. Off-site collection or a verified direct discharge requires its own exchanges and receiving route.

- Selected flow: Sorting station washdown wastewater sent to sewer
- Flow property / unit: Volume / m3
- Amount rule: Divide attributable measured sewer volume, or volume derived from a verified site water balance, by accepted net fish mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)

##### Elementary flows

###### Total suspended solids from a verified station water outlet (`station_direct_tss`)

Use only the documented ambient outlet and a representative direct-outlet TSS test on its filtration and dry mass basis. Separate screened solids and sewer or waste transfers. Verify the actual freshwater or marine receiving compartment.

- Selected flow: Total suspended solids from a verified station water outlet
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct discharge total suspended solids kg divided by positive accepted net fish kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_station_direct_outlet`
- Sources: `fao-fishing-harbour-washwater`; `epa-station-water-method-bases`

###### Five-day biochemical oxygen demand from a verified station water outlet (`station_direct_bod5`)

Use only representative matched actual direct-outfall BOD5 in oxygen-equivalent terms with recorded protocol and inhibition basis. Distinguish treatment transfers, other duration tests and overlapping COD. Do not infer oxygen demand from washed fish mass.

- Selected flow: Five-day biochemical oxygen demand from a verified station water outlet
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct outlet BOD5 kg as O2 divided by positive accepted net fish kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_station_direct_outlet`
- Sources: `fao-fishing-harbour-washwater`; `epa-station-water-method-bases`

###### Total residual chlorine expressed as chlorine from a verified station water outlet (`station_direct_total_residual_chlorine`)

Use only a time- and matrix-compatible direct-outlet total residual chlorine assay reported as Cl2 and a matching native indicator. Keep free residual chlorine, total residual oxidants and individual molecular substances distinct. Assign no residual concentration from sodium hypochlorite purchased or issued.

- Selected flow: Total residual chlorine expressed as chlorine from a verified station water outlet
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct outlet total residual chlorine kg as Cl2 divided by positive accepted net fish kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_station_direct_outlet`
- Sources: `epa-residual-chlorine-method`; `fao-fishing-harbour-washwater`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| assign_attributable_loads | `landing_grading` | Assign separately measured station resources and waste to the work that incurred them, regardless of payer. For an inseparable measured common pool use a causal documented driver. Use monitored circuit demand and energized time for shared power, or measured event volumes for shared water. Reconcile the allocated amounts and any remainder to the original pool. An unsupported allocation leaves the inventory incomplete. | |
| reconcile_matched_cohort | `landing_grading` | Close the declared set of job IDs and date range before dividing. Include eligible lots with zero accepted output and their attributable resources, rejects and rework. Credit positive accepted net kg once per uniquely released sublot. Reopen the cohort if a hold later changes accepted output, and update both numerator and denominator together. Keep periods or grade routes separate when attribution or acceptance conditions differ materially. | |
| retain_title_separation | `accepted_grading_service` | Assign the covered operating inventory to the service. Owner-retained accepted fish and usable rejects are custody transfers throughout this service. Their grade, mass and sales values do not cause co-product allocation. Report verified treatment burdens for actual service waste and apply no credits for a return or presumed reuse. A linked fish study accounts for the common service once across its fish product routes under its own allocation rules. | `id-oss-kbli03133`; `cefas-discard-trial-2014` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_and_custody | landing_grading | Scope, ownership and handback | Signed order, fee record and custody ledger | Service scope and order ID; fee or payment obligation; owner and receiver; station; landing, lot and sublot IDs; species or grouping; received raw whole-fish state; time and destination of each custody transfer | Reconcile order, payable fee or paid invoice, landing record and signed receipt or handback. Follow unchanged title and continuous lot identity through release. | record | Each order, intake and handback | From intake through handback and job closeout | Named shore station | Link each eligible job to unique custody events and contemporaneous evidence of held or returned material | Signed records naming the owner and authorized recipient, plus separate evidence of paid-service obligation |
| cp_grade_mass | landing_grading | Denominator and lot closure | Scale tickets and signed grade and net-weight release register | Job, lot and sublot IDs; raw condition; grade spec and result; scale ID and check date; gross, tare and separately weighed non-fish material; accepted net weight; rejects and holds; signature and physical handback time | Use actual recorded weighings from a verified scale. Reconcile them with signed acceptance and handback. Track every exception and regrade by original sublot ID. | kg | Each intake, disposition and accepted release | Complete matched cohort including jobs with no accepted output | Named station and matching weighing points | Total each accepted net sublot once for the cohort. Reconcile intake and all disposition weights on the same as-handled net fish basis. | Scale verification and weigh tickets linked to grade, exception and authorized handback records |
| cp_station_electricity | landing_grading | Attributable purchased electricity | Submeter register and concurrent activity log | Meter ID, circuit or equipment, supply region and voltage; timestamps and readings; kWh; simultaneous uses; measured demand and energized time for each common use | Read dedicated meters first. Reconcile any shared meter pool to measured demand and energized time or independent submeter records. Exclude separately evidenced non-service work. | kWh | Each eligible run or complete shared-meter interval | Same cohort including rework and attributable closeout | Service circuits and identified shared supply | Sum nonoverlapping job totals and attributable shares for the cohort and divide by its accepted net kg | Meter identifiers, interval reconciliation, allocation logs and residual unassigned quantity |
| cp_station_water | landing_grading | Attributable supplied water | Water meter and site supply record | Supply type; meter ID and reading or measured draw; unit; timestamps and jobs; shared uses and measured draw by event | Use dedicated readings or traceable event measurements. Reconcile shared quantities with the matching measured pool. Identify fresh supply independently from effluent. | m3 | Each relevant use or matched meter interval | Matched cohort and associated cleaning | Named station supplies and any bounded common station utility | Sum attributable supply quantities and divide by the same cohort's accepted net kg | Meter readings, measurement method, traceable allocation and corroborating supply records |
| cp_ice_issue | landing_grading | Job-specific ice where used | Ice supply and issue register | Lot and time; ice supplier or stock reference; measured amount issued and returned; tare and outstanding stock | Reconcile issues, returns and stock independently from the fish scale tickets. Link on-site ice production to measured inputs separately where applicable. | kg | Each recorded issue and return | Cohort and relevant stock closeout | Only stock issued to the service station | Sum verified consumed in-scope purchased ice and divide by the matched accepted net kg | Stock and weigh records supporting net ice draw and owner-material separation |
| cp_solid_disposition | landing_grading | Rejected fish and separated solids | Disposition, stock and receiving records | Job, lot and event; waste stream and condition; actual net mass; owner-return or waste status; receiver, treatment and dates; stock changes | Match weighed transfers and owner returns to corresponding receiving evidence. Reconcile earlier generation and held stock independently. | kg | Each disposition and stock close | Matched cohort including later evidenced transfer of its residues | Service station custody points and actual receiving routes | Aggregate each verified waste stream on its own basis and divide by matched accepted net kg | Tare and weight records, signed receipts or transfer notes and documented remaining stock |
| cp_sewer_disposition | landing_grading | Attributable washdown wastewater | Discharge or water balance record | Job or attributable interval; receiving route; meter or verified balance inputs; actual drain-to-sewer connection; known other losses or transfers; volume | Trace the receiving route and use a measured wastewater volume or a documented mass-balance derivation. Disclose unsupported volumes or treatment. | m3 | Each attributable washdown or verified shared interval | Matched cohort and closeout | Named station and verified receiving point | Sum job-attributable volumes by destination and divide by matched accepted net kg | Drainage record and receiving evidence with metering or reproducible water-balance data |
| cp_station_sanitation | landing_grading | Attributable cleaning product and fixture use | Supply, stock, service and shared work logs | Product identity, grade and concentration, mass or volume and density, open and closed stock, actual issue or return, event, area and equipment served, supplier scope and station/lot use | Record supplier formulation and weigh net issues or use compatible volume and density. Attribute dedicated wash work directly; use a validated causal driver for shared intervals. Document verified fixture or tote shares only where within scope and separately covered. | kg product, equipment use and stock records | Per issue, job and shared interval | Matched jobs and closeout, including rework | Actual sorting/grade station only | per 1 kg reference flow | Confirm actual product and measured attribution, retained or returned stock and covered contractor burdens. |
| cp_station_direct_outlet | landing_grading | Direct station releases with actual receiving and measured basis | Drainage, verified endpoint, discharge meter and lab records | Outlet ID, job and time, routing, upstream solids/controls, actual freshwater or marine compartment, volume and discrete discharges, analyte and method, range, report limit and sample timing | Match actual outlet proof and representative analyte test to documented discharge intervals, and segregate externally routed wastewater and retained solids. | m3, mg/L and kg by compatible analytical reporting basis | Each documented outfall interval and corresponding representative sample | Same accepted/rework cohort and attributable station duty | Verified direct ambient endpoint only | per 1 kg reference flow | Confirm compatible unit, medium and endpoint, and separate missing, non-detect and verified inapplicable cases. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| net_accepted_mass | accepted_grading_service | Sum the fish-only kg in unique sublots with both signed accepted grade and verified handback. Fish-only kg equals gross kg less tare and separately measured ice or free water only to the extent still included in gross and not covered by tare. Reconcile observed received net kg to accepted, returned rejected, verified waste and retained net fish kg plus a signed measured difference. Record fish solids only on a documented compatible fish-mass basis for this balance, with wet waste and wastewater retained on their distinct inventory bases. | cp_order_and_custody; cp_grade_mass; cp_solid_disposition | Positive accepted net kg for a closed cohort, or an unresolved closure and no intensity | |
| allocate_common_pool | shared station utilities | Multiply the nonduplicated measured common pool by the eligible job's driver share of all users over that same interval. Subtract dedicated measurements already in the pool before applying shares to the remainder. Keep any unassigned amount visible and treat materially incomplete attribution as an evidence gap. | cp_station_electricity; cp_station_water; cp_sewer_disposition | Attributable pool share per job and utility with a reconciled remainder | |
| calc_station_cleaning | station_sodium_hypochlorite_solution and verified cleaning provision | Reconcile opening stock and receipts with closing, unused returns, actual issued product, independently evidenced losses and unrelated use. Use product mass as supplied or measured volume times compatible grade density. Assign measured dedicated work first, then evidenced shares across coincident uses. Keep independently measured purchased water and ice separate, and count wash carrier water only once. Track losses by fate, with no chemical discharge inferred from dosage. | cp_station_sanitation, supplier and stock records, actual usage and service scope | Attributed raw supplied product kg before normalization | codex-fish-cleaning-cxc52, fao-fish-sodium-hypochlorite |
| calc_station_direct_outlet | actual direct station water releases | Link compatible measured or defensibly reconciled volume V in m3 and representative discharge concentration C in mg/L from the same outlet and interval. Sum V × C × 0.001 as raw kg by analyte and exact analytical basis. Keep direct, sewer, retained, screened and separately transferred parcels disjoint. Preserve QA, sampling representativeness, reporting limits, method coverage and any compatible non-detect convention. Leave unobserved or unsupported discharge unresolved. Record combustion as inapplicable only where actual equipment and duty demonstrate no included fuel burning. | cp_station_direct_outlet, matched water routing, meter, analytical results and equipment evidence | Direct raw constituent load on compatible measured basis before normalization | fao-fishing-harbour-washwater, epa-residual-chlorine-method |
| cohort_intensity | All evidenced in-scope inventory rows | Divide each raw attributable amount by matched positive accepted net fish kg from net_accepted_mass. Match captured and directly released amounts to the same cohort, including attributable failed work and rework. Count each independently established event and constituent once, and withhold normalized output where the denominator is zero or unknown. | net_accepted_mass; allocate_common_pool; cp_station_electricity; cp_station_water; cp_ice_issue; cp_solid_disposition; cp_sewer_disposition; calc_station_cleaning; calc_station_direct_outlet | Each compatible exchange quantity per 1 kg reference flow with coverage disclosed | |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_route | landing_grading | Establish the paid activity, actual owner and whole raw state at receipt and handback with both independent commercial and custody records. Separate the service from trading and other overlapping work. | Service order and fee evidence, lot intake and signed grade and handback |
| dq_mass_close | accepted_grading_service | Justify reconciliation against documented scale resolution and observed state changes. Preserve traceability of split or regraded portions. Flag material unexplained mass differences or any estimated acceptance as incomplete. | Scale verification, gross and tare values, exclusions and signed exception closure |
| dq_utility_scope | purchased_grid_electricity, piped_potable_water, grading_washdown_wastewater | Match periods, activity coverage and shared-load drivers. Keep water intake and measured or traceably derived sewer volume distinct. Treat unobserved use as missing. | Meter logs, allocation and coverage checks, site water balance and sewer evidence |
| dq_fate | rejected_whole_fish_waste, screened_fish_solids, grading_washdown_wastewater | Distinguish held material, owner returns, verified waste transfer and release. Document receiver and route before selecting treatment data or separately modelling an actual direct release. | Custody reconciliation, dated waste receipts, discharge evidence and any direct-release characterization |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_route | landing_grading | Check paid sorting and grading scope, continuous owner title, identified raw whole wild marine fish and authorized accepted physical handback. A job outside the boundary is ineligible. An unauthenticated fee, grade or handback leaves qualification incomplete. | `unsd-cpc3-2025`; `id-oss-kbli03133`; `id-kkp-marine-postharvest` |
| validate_denominator | accepted_grading_service | Verify 1 kg reference amount, signed net kg and a positive cohort total. Match every counted sublot to a single release and reconcile the numerator cohort to the same job set. Flag received, estimated or multiply counted mass used as accepted output. | |
| validate_utilities | landing_grading | Trace measured purchased electricity and water across actual site periods and duties. Check units, allocation closure and separately evidenced exclusions. A missing reading, unverified allocation or inseparable non-service load leaves material inventory incomplete. | |
| validate_streams | landing_grading | Check that owner custody movements are separate from waste and that actual transfers, stock and any direct releases are characterized at their appropriate gates without duplication. Verify each native flow and unit compatibility before claiming a linked dataset. Record unverified fate and exchange identities explicitly. | `cefas-discard-trial-2014` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground operating inventory for an independently paid first-landing sorting and grading service, per kg accepted net fish |
| downstream_use | Supply the service once to a fishery lot study or compare equivalent first-landing service routes on matched conditions |
| allowed_use | Comparable work at a documented first-landing station with matched grade and raw state, custody, utility and treatment coverage |
| excluded_use | Whole fish production footprint, estimates for other ports, vessel operations, aquaculture, commercial sale, processing or regulatory or food safety certification |
| required_metadata | Site, period, parties and fee evidence, landing and cohort IDs, raw state, species and grade mix, signed gate, scale and denominator details, meter and supply fields, scope splits, fates and linked dataset evidence |
| required_quality_disclosure | Measurement and receiver coverage, uncertainty and unresolved exceptions, attribution and held loads, existing capital and environmental stream coverage, absent or unresolved flows and quantitative range limits |
| update_trigger | Change to owner or fee structure, accepted grade or handback gate, physical input state, meter attribution, site supplies, actual receiver route or flow identity evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, pp. 464–465 and 473](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=465) | Fishing support scope and distinction from fishing operation, aquaculture support and fish processing |
| id-oss-kbli03133 | official_guidance | [Indonesia Online Single Submission, KBLI 2020 class 03133, Marine Fishing Post-Harvest Services](https://oss.go.id/en/kbli/detail/875802ed-c576-4bd8-a4ea-be5f05b3e975) | Indonesian activity scope explicitly includes fee or contract sorting and grading after marine fishing |
| id-kkp-marine-postharvest | official_guidance | [Indonesian Ministry of Marine Affairs and Fisheries, post-harvest marine fishing business standard, KBLI 03133, p. 608](https://ppid.kkp.go.id/media/uploads/document_information_public/Persyaratan_perizinan._1xCPibA.pdf) | Distinguishes sorting and weighing from other market preparation, testing, storage and distribution activities |
| cefas-discard-trial-2014 | literature | [Cefas, Final Report: The English Discard Ban Trial, 2014, § 2.3 and § 3.4, Table 7](https://assets.publishing.service.gov.uk/media/5a7de62aed915d74e6222c97/Discard_Ban_Trial_Report_v11.pdf#page=32) | Separately charged onshore handling and distinct custody and transport stages in an observed government-funded trial |
| codex-fish-cleaning-cxc52 | official_guidance | [Codex Alimentarius CXC 52-2003, §§3.2.2 and 3.4.1](https://www.fao.org/fao-who-codexalimentarius/sh-proxy/en/?lnk=1&url=https%3A%2F%2Fworkspace.fao.org%2Fsites%2Fcodex%2FStandards%2FCXC+52-2003%2FCXC_052e.pdf#page=58) | Supports job-attributable cleaning, rinse and disinfection material evidence. Does not determine actual station chemistry or amount. |
| fao-fish-sodium-hypochlorite | official_guidance | [FAO, Assessment and Management of Seafood Safety and Quality, Chapter 7, cleaning chemicals and disinfectants](https://www.fao.org/4/y4743e/y4743e0h.htm) | Documents a specific sodium hypochlorite supply option. Verify actual product from procurement and service records; do not use source examples as a dose or release. |
| fao-fishing-harbour-washwater | official_guidance | [FAO Bay of Bengal Programme, Cleaner Fishery Harbours, Chapter 4, Table 4-1 and Fish Handling Areas](https://www.fao.org/4/x5624e/x5624e07.htm) | Identifies separately managed harbour wash water and material in fish handling floor washes. Does not establish this station's endpoint or actual pollutant mass. |
| epa-residual-chlorine-method | method_factor | [U.S. EPA, Methods for Aquatic Toxicity Identification Evaluations, Phase II, total residual chlorine discussion](https://www.epa.gov/sites/default/files/2015-09/documents/owm0343.pdf#page=55) | Method reference for separately measured total residual chlorine in effluent, distinct from solution use. Method and matrix compatibility and actual native contrast remain project evidence. |
| epa-station-water-method-bases | method_factor | [U.S. EPA, 40 CFR 136.3, Table IB, BOD5, CBOD5 and total suspended solids analytical distinctions](https://www.ecfr.gov/current/title-40/chapter-I/subchapter-D/part-136/section-136.3) | Method definitions distinguish five-day and inhibited oxygen-demand assays and measured suspended solids. Verify the actual recorded method and water matrix. |


These sources establish classification and activity context. Transferable per-kg electricity, water, waste, effluent, yield and fee ranges are unavailable for this defined service. Derive actual quantities from eligible site records. The trial's spending and material quantities belong to its particular jobs, gates and destinations.
