---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.rural-land-planning-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Rural land planning services

## 1. Scope and Applicability

This candidate methodology covers cross-provider rural land planning: long-term objectives for rural infrastructure, housing, industry, commercial, recreational and other facilities, including comprehensive plans over large areas and lengthy periods. These functional strata are not limited to the example inventory. UN CPC3.0 defines classification scope only (`un-cpc-2025`). A planning horizon describes the plan; it creates neither perpetual consultant service nor automatic attribution of all future regional construction and operation. Study actual contracted investigation, options, stakeholder consultation, models, plan documents, delivery, and finite follow-up. Standalone urban planning, construction-site master plans, building architecture and landscape services have distinct product boundaries. Client construction/operation needs its own goal/scope-appropriate assessment; avoided impacts require a separately justified counterfactual assessment.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.rural-land-planning-services |
| classification_refs | CPC:3.0:83222 |
| covered_products | All above rural functional strata and comprehensive large-area plans |
| excluded_products | Construction and operation of proposed facilities; distinct urban/site/landscape/building service packages |
| representative_product | One accepted rural land planning engagement |
| production_route | Brief → field/data → objectives/options/model → consultation → accepted plan → finite contracted follow-up |
| market_state | Delivered professional service with declared scope and dated acceptance |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Develop a rural land plan with contracted objectives and deliverables |
| How much | One accepted engagement; Q compatible accepted engagements in collection cohort |
| How well | Declared geography, scale, accuracy, deliverable stages and acceptance criteria met |
| How long or cycle | Actual preparation dates and finite support/retention end; separate plan horizon |
| reference_flow_link | rural_plan_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted rural land planning engagement |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | rural geography and actual plan area; facility/objective strata; comprehensive/element scope; plan horizon; contract stages; scale and accuracy; data/model vintage; consultation; accepted outputs; Q; production dates; finite follow-up/retention obligations; supplier boundaries; exclusions and uncertainty |

Count support does not verify service identity. Never add heterogeneous engagements without a documented equivalence class; area and horizon are qualifiers or demonstrated drivers, not universal exchanges. Required qualifiers are mandatory in each dataset.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | Service output | Number of items | Item(s) | Q finite positive; reference output fixed one; all allocated totals divide by Q once |
| energy_conversion | Electricity and heat | Net calorific value | MJ | Electricity kWh*3.6; W*h/1000 then *3.6; heat uses delivered meter MJ, never hours as heat |
| native_units | Each input | Actual row property | Row unit | Mass kg, water m3, passenger-km, occupied guest-night, surveyed ha and vCPU*h remain distinct; supplier S must match |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Contracted brief and existing data/asset/stock histories before service; no zero-burden assumption |
| starting_condition_role | Transparent collection boundary for an attributable service inventory |
| product_classification_scope | CPC:3.0:83222 |
| recursive_input_rule | Purchased same-category planning component is an explicit input with compatible accepted scope; choose supplier vector or its underlying resources once |
| upstream_dataset_requirement | Match region time grade technology delivery boundary and finite positive supplier S; disclose missing stages |
| disclosure | Historical GHG standard supports reference/allocation architecture only; detailed conservation rules are authored candidate extensions, not empirical defaults or legal requirements |

- `boundary_service`: Include actual contracted work, failed/repeated work, attributable office/site resources, upstream acquisition and finite event settlement. Assess purchased/internal survey, ecology, trials, transport, heating, water, printing and digital services explicitly. Add exact route-specific cards/protocols for actual activities beyond the examples; unknown is a gap, not zero (`un-cpc-2025`; `ghg-product-2011`).
- `boundary_supplier`: Allocate native inputs first. Only eligible upstream product/service INPUT quantities q_native call a compatible supplier vector U at finite positive reference S: (q_native/S)*U. Direct elementary emissions and waste generation outputs make zero supplier calls; actual treatment is a separate route INPUT. Do not expand internal reference output. Already-expanded carried vectors post directly once.
- `boundary_treatment`: Generation, storage, dispatch, receipt and actual completed treatment are distinct. Current treatment uses the original generating cohort/Q, not asset-lifetime fractions. Pending/scenario is separately identified; actual replaces the matching scenario or posts its versioned delta once. Do not treat receipt as completion; alternatives require distinct technology cards. No unproved recycling yields/credits or generic lifetime waste obligation.

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| plan | Rural objectives and comprehensive-plan preparation | required | Actual contract/resource occurrence | foreground | Q accepted compatible engagements |
| field | Field investigation and consultation | conditional | Actual contract/resource occurrence | foreground | Q accepted compatible engagements |
| deliver | Plan delivery and operational waste management | conditional | Actual contract/resource occurrence | foreground | Q accepted compatible engagements |
| follow | Finite contracted follow-up and retention | conditional | Actual contract/resource occurrence | foreground | Q accepted compatible engagements |

### Process: Rural objectives and comprehensive-plan preparation (`plan`)

#### Inputs

##### Product flows

###### Alternating current (`electricity`)

Conditional on documented occurrence in this process; absence requires evidence, not inference.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 times allocated metered kWh; equipment power-time uses W*h/1000 kWh before multiplying 3.6
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_electricity)
  - Upper: max(H_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### District hot-water heat delivered (`heat`)

Conditional on documented occurrence in this process; absence requires evidence, not inference.

- Selected flow: District hot-water heat delivered
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Allocated delivered heat-meter MJ; match physical network distribution boundary; no invented loss factor
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_heat`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_heat)
  - Upper: max(H_heat)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for heat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Potable mains water (`water`)

Conditional on documented occurrence in this process; absence requires evidence, not inference.

- Selected flow: Potable mains water
- Flow property / unit: Volume / m3
- Amount rule: Allocated supplied volume; do not infer discharge volume or treatment from intake
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_water`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water)
  - Upper: max(H_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Desktop computer with included monitor (`desktop`)

Conditional on documented occurrence in this process; absence requires evidence, not inference.

- Selected flow: Desktop computer with included monitor
- Flow property / unit: Number of items / Item(s)
- Amount rule: Only eligible unexpanded manufacturing draw R*d/C; carried/post-finalized physical movements create zero supplier calls
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_desktop`
- Sources: `ghg-product-2011`

###### Reserved virtual CPU computation service (`cloud`)

Conditional on documented occurrence in this process; absence requires evidence, not inference.

- Selected flow: Reserved virtual CPU computation service
- Flow property / unit: Service activity / vCPU*h
- Amount rule: Allocated actual reserved vCPU-hours with matching memory/storage/service boundary; do not substitute electricity or multiply performance indices
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_cloud`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cloud)
  - Upper: max(H_cloud)
  - Unit: vCPU*h
  - Basis: Per reference flow, independently screened by qa_matched_records for cloud
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

###### Accepted planning output (`rural_plan_output`)

This is the sole quantitative reference output: Q/Q=1; acceptance roster excludes duplicates, partial and failed deliverables.

- Selected flow: Accepted rural land planning engagement
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_output`
- Sources: `un-cpc-2025`; `ghg-product-2011`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Field investigation and consultation (`field`)

#### Inputs

##### Product flows

###### Passenger transport by intercity electric rail (`rail`)

Conditional on documented occurrence in this process; absence requires evidence, not inference.

- Selected flow: Passenger transport by intercity electric rail
- Flow property / unit: Service activity / person*km
- Amount rule: Actual project passenger-km including attributable aborted/repeated trips; supplier train and occupancy basis compatible
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_rail`
- Sources: `ghg-product-2011`

###### Occupied hotel guest-night (`hotel`)

Conditional on documented occurrence in this process; absence requires evidence, not inference.

- Selected flow: Occupied hotel guest-night
- Flow property / unit: Service activity / guest*night
- Amount rule: Actual occupied guest-nights; cancelled reservation fee is not occupancy; standby capacity needs distinct supplier boundary
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_hotel`
- Sources: `ghg-product-2011`

###### Topographic field survey service (`survey`)

Conditional on documented occurrence in this process; absence requires evidence, not inference.

- Selected flow: Topographic field survey service
- Flow property / unit: Service activity / ha
- Amount rule: Actual commissioned surveyed hectares on same resolution terrain deliverable boundary as supplier S; rural plan area alone is no exchange
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_survey`
- Sources: `ghg-product-2011`

### Process: Plan delivery and operational waste management (`deliver`)

#### Inputs

##### Product flows

###### Uncoated woodfree A4 printing paper (`paper`)

Conditional on documented occurrence in this process; absence requires evidence, not inference.

- Selected flow: Uncoated woodfree A4 printing paper
- Flow property / unit: Mass / kg
- Amount rule: Consumed plus irreversible lost stock manufacture portion, subject to original stage status; measure sheet mass or certified g/m2*area*count/1000
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_paper`
- Sources: `ghg-product-2011`

###### Hydropulping and screening of sorted office paper waste (`repulp`)

Conditional on documented occurrence in this process; absence requires evidence, not inference.

- Selected flow: Hydropulping and screening of sorted office paper waste
- Flow property / unit: Mass / kg
- Amount rule: Actual completed-input dry kg only where operator confirms hydropulping/screening; S must be completed-input kg, not received kg
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_repulp`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_repulp)
  - Upper: max(H_repulp)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for repulp
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Discarded uncoated woodfree office paper (`paper_waste`)

Conditional on documented occurrence in this process; absence requires evidence, not inference.

- Selected flow: Discarded uncoated woodfree office paper
- Flow property / unit: Mass / kg
- Amount rule: Weighed generation assigned to original service cohort; no supplier expansion for waste output
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_paper_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_waste)
  - Upper: max(H_paper_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Discarded desktop computer including monitor (`desktop_waste`)

Include only on actual retirement and this route occurrence; original manufacture portions and current operational treatment remain separate, with no lifetime fractions for treatment.

- Selected flow: Discarded desktop computer including monitor
- Flow property / unit: Mass / kg
- Amount rule: Measured discarded equipment kg at retirement event, original asset/cohort/Q; no supplier call for output
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_desktop_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_desktop_waste)
  - Upper: max(H_desktop_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for desktop_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Inputs

##### Product flows

###### Manual dismantling of discarded desktop computer including monitor (`desktop_dismantle`)

Include only on actual retirement and this route occurrence; original manufacture portions and current operational treatment remain separate, with no lifetime fractions for treatment.

- Selected flow: Manual dismantling of discarded desktop computer including monitor
- Flow property / unit: Mass / kg
- Amount rule: Actual completed-input kg confirmed by operator; one conditional manual separation route only, from received whole equipment to separated monitor, circuit board, casing and cable exits; exclude later shredding/recovery/disposal pending exact routes
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_desktop_dismantle`
- Sources: `ghg-product-2011`

### Process: Finite contracted follow-up and retention (`follow`)

#### Inputs

##### Product flows

###### Alternating current (`follow_electricity`)

Conditional on documented occurrence in this process; absence requires evidence, not inference.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual finite internal correction/retention electricity, 3.6*allocated kWh, linked once to original cohort Q
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_follow_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_follow_electricity)
  - Upper: max(H_follow_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for follow_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

- `allocation_native`: Subdivide direct work first. For an inseparable positive pool use documented causal drivers a_j finite nonnegative across ALL beneficiaries including other clients, failure, rework and idle responsibility; require sum(a)>0, share=a_j/sum(a). Known zero bypasses division; unknown/negative/nonfinite blocks. Failed/idle accounts must reach the responsible accepted cohorts or remain explicit unresolved gaps; zero-output accounts are not terminal sinks. Economic fallback requires justified relationship and sensitivity (`ghg-product-2011`).
- `allocation_assets`: Retain original manufactured N0, finalized allocations and remaining native-eligible R, with finite physical 0<=R<=N0. Each stage is mutually exclusive: finalized, eligible unexpanded native or carried expanded vector V. Physical movement of finalized/carried assets is nonexpandable. For each prospective phase retain positive capacity C and actual d with 0<=d<=C, allocate R*d/C native (supplier once) OR V*d/C vector directly once, decrement capacity and remaining balance. Validate states before zero-burden bypass; exhausted zero burden makes zero call, not 0/0. C=0 with residual requires evidenced prospective revision or retirement settlement. Never rewrite original history; allocate all retirement residual to responsible beneficiaries with positive drivers. Signed finite environmental vectors conserve each component separately; physical counts/capacities stay nonnegative.
- `allocation_stock`: Opening+receipts=consumed+irreversible loss+transfers+closing for each grade/lot. A consumed/lost native-eligible manufacturing portion expands once; previously posted portions cause zero new manufacture and retained carried vectors post their matching portions directly. Track original stages and remaining vectors; do not lose unused irreversible loss, classify loss fate separately from air.

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_electricity | plan | electricity | Primary ledger | meter ID; start/end kWh; timestamps; GIS workstation and office circuits; server exclusions; all project and idle drivers; supplier geography voltage delivery boundary | Read calibrated submeters and reconcile utility bill; separate cloud/server electricity included in purchased service | MJ | Per event and interval close | Actual cohort dates plus historical carry and finite settlement | Named process, office/site and suppliers | per declared reference flow | Original record; calibration/supplier scope; all operands; owner sign-off; gap list |
| cp_heat | plan | heat | Primary ledger | heat-meter ID; start/end MJ; heat-network supplier; supply/return temperatures; delivery boundary; occupied area-time; other users; separate fuel | Read calibrated heat meter and supplier statement only where supplied; distinguish office heating from electricity | MJ | Per event and interval close | Actual cohort dates plus historical carry and finite settlement | Named process, office/site and suppliers | per declared reference flow | Original record; calibration/supplier scope; all operands; owner sign-off; gap list |
| cp_water | plan | water | Primary ledger | water-meter ID; start/end m3; potable supply grade; office users; billing dates; separately evidenced sewer volume route | Use calibrated water meter and potable supply specification; if wastewater occurs add exact sewer/treatment cards before completion | m3 | Per event and interval close | Actual cohort dates plus historical carry and finite settlement | Named process, office/site and suppliers | per declared reference flow | Original record; calibration/supplier scope; all operands; owner sign-off; gap list |
| cp_desktop | plan | desktop | Primary ledger | asset ID; CPU; memory; storage; monitor; included accessories; acquisition N0; original supplier stages; finalized history; remaining R; phase capacity C; all project failed idle d; retirement | Inspect asset invoice/specification and original manufacture ledger; record serial-linked hours; no default computer mass or life | Item(s) | Per event and interval close | Actual cohort dates plus historical carry and finite settlement | Named process, office/site and suppliers | per declared reference flow | Original record; calibration/supplier scope; all operands; owner sign-off; gap list |
| cp_cloud | plan | cloud | Primary ledger | job ID; region; vCPU count; elapsed reserved hours; memory GB; storage GB*h; backup included; failed jobs; idle reservation; supplier S and hardware/electricity inclusions | Export billed reservation and job logs; verify supplier reference scope; add separate storage/network cards for services outside that scope | vCPU*h | Per event and interval close | Actual cohort dates plus historical carry and finite settlement | Named process, office/site and suppliers | per declared reference flow | Original record; calibration/supplier scope; all operands; owner sign-off; gap list |
| cp_rail | field | rail | Primary ledger | trip ID; traveller; ticket; origin/destination; rail distance km; passengers; purpose; failed visit; employer/client paid overlap | Reconcile tickets and route distances with field itinerary; client payment does not erase actual trip responsibility | person*km | Per event and interval close | Actual cohort dates plus historical carry and finite settlement | Named process, office/site and suppliers | per declared reference flow | Original record; calibration/supplier scope; all operands; owner sign-off; gap list |
| cp_hotel | field | hotel | Primary ledger | stay ID; hotel location; arrival/departure; guests; occupied nights; cancellation; meals/laundry inclusions; invoice allocation | Read actual check-in evidence and invoice; separate meals and other excluded services as exact cards when present | guest*night | Per event and interval close | Actual cohort dates plus historical carry and finite settlement | Named process, office/site and suppliers | per declared reference flow | Original record; calibration/supplier scope; all operands; owner sign-off; gap list |
| cp_survey | field | survey | Primary ledger | survey order; hectares actually surveyed; map scale; elevation accuracy; terrain; dates; UAV/ground method; travel/equipment/data processing inclusions; subcontract overlap | Read supplier survey acceptance and methods; split different methods; internal survey instead inventories its actual instruments fuel electricity travel | ha | Per event and interval close | Actual cohort dates plus historical carry and finite settlement | Named process, office/site and suppliers | per declared reference flow | Original record; calibration/supplier scope; all operands; owner sign-off; gap list |
| cp_paper | deliver | paper | Primary ledger | lot ID; grade; chemical-pulp identity; basis weight g/m2; dimensions m; sheet count; opening receipts closing transfers waste; previously posted portion; carried vector | Weigh calibrated samples and reconcile purchasing/print/waste stock ledger; woodfree means chemical-pulp-based with actual composition specification, not an assumed zero mechanical-pulp content | kg | Per event and interval close | Actual cohort dates plus historical carry and finite settlement | Named process, office/site and suppliers | per declared reference flow | Original record; calibration/supplier scope; all operands; owner sign-off; gap list |
| cp_paper_waste | deliver | paper_waste | Primary ledger | waste lot ID; original paper lot; generating project; Q; generation date; generated kg; stored kg; dispatched kg; received kg; completed kg; transfer losses and fates | Weigh separated dry paper with tare/moisture basis, preserve chain of custody; book generation storage transport receipt completion separately | kg | Per event and interval close | Actual cohort dates plus historical carry and finite settlement | Named process, office/site and suppliers | per declared reference flow | Original record; calibration/supplier scope; all operands; owner sign-off; gap list |
| cp_repulp | deliver | repulp | Primary ledger | treatment event ID; original generating lot/Q; operator; entry sorted dry paper; completed date/kg; hydropulper and screens; transport sorting inclusions; pulp rejects effluent exit scope; pending records | Read operator completion certificate with weighed input and process evidence; pulp/reject/effluent downstream routes unresolved until supplied; no assumed yield/credit | kg | Per event and interval close | Actual cohort dates plus historical carry and finite settlement | Named process, office/site and suppliers | per declared reference flow | Original record; calibration/supplier scope; all operands; owner sign-off; gap list |
| cp_follow_electricity | follow | follow_electricity | Primary ledger | obligation ID; original cohort Q; contract end; promised correction/retention task; actual meter/job kWh; dates; scenario record version; partial/final settlement; operator | Link finite event register to actual internal performing resource logs; not a purchased support session; other resource use gets its exact card and owned protocol | MJ | Per event and interval close | Actual cohort dates plus historical carry and finite settlement | Named process, office/site and suppliers | per declared reference flow | Original record; calibration/supplier scope; all operands; owner sign-off; gap list |
| cp_output | plan | rural_plan_output | Acceptance roster | contract ID; geography; strata; horizon; dated stages; accepted engagement IDs; Q; duplicates/partial/failure; follow-up end | Reconcile signed acceptance against brief and deliverables; retain failed resources under responsible Q | Item(s) | Per acceptance | Whole contracted cohort | Contracted provider and subcontract scope | per declared reference flow | Acceptance evidence and equivalence audit |
| cp_desktop_waste | deliver | desktop_waste | Primary records | asset serial; original manufacture N0/history; retirement event; original responsible cohort Q; generated stored dispatched received completed dates/kg; tare weight; separated monitor board casing cable fates; operator; technology; supplier S and entry/exit boundary; pending scenario version | Weigh and reconcile asset decommission/custody ledger; generation is not completion and unknown fate is a gap | kg | Per event | Retirement through completion | Named asset and operator | per declared reference flow | Weighing custody and completion evidence |
| cp_desktop_dismantle | deliver | desktop_dismantle | Primary records | asset serial; original manufacture N0/history; retirement event; original responsible cohort Q; generated stored dispatched received completed dates/kg; tare weight; separated monitor board casing cable fates; operator; technology; supplier S and entry/exit boundary; pending scenario version | Verify operator manual-dismantling work orders and completed weight; S uses completed input, pending and downstream routes separate | kg | Per event | Retirement through completion | Named asset and operator | per declared reference flow | Weighing custody and completion evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_normalize | All rows | Allocate cohort physical/native quantities, expand eligible inputs q_native/S only, add carried vectors/direct emissions, then divide Q once; reference output=1 | q_native; S; U; V; Q | Per-engagement vector and native ledger | ghg-product-2011 |
| calc_events | Treatment and finite follow-up | Match original event/cohort/Q and version; actual cumulative minus previously settled actual replaces matched forecast; never add both. Internal follow-up is a nonexchange obligation register linked to actual performing cards, not purchased support. Remaining pending scope is explicit. | Contract task/end; original Q; actual resource logs; prior settled/version; pending tasks | Once-only actual plus separately disclosed pending scenario | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | All rows | Verify exact flow grade/technology and property/unit chain; blanks block identity readiness, no guessed UUID | Full official objects and supplier specifications |
| dq_complete | Whole service | Screen all functional strata/activities; disclose missing resources routes species and historical balances. Direct emissions require species-specific measured/model basis; no CO2 formula copied to non-CO2 | Contract inventory/site logs and reconciliation |

### Synthetic reconciliation (not defaults)

All following numbers are synthetic. Let Q_A=2 accepted engagements. A 120 kWh office pool has causal hours A=30 (24 success+6 attributable failed/rework), B=20, responsible idle=10. Document idle ownership A:B=2:1; A receives 30+20/3=110/3 h, B=70/3 h, denominator 60 h. Electricity closes A=220/3 kWh, B=140/3 kWh, total120; A=264 MJ then132 MJ/engagement. Eligible electricity supplier S=12 MJ, U=(0.6,-0.12) gives A=22U=(13.2,-2.64), then (6.6,-1.32)/engagement. Components throughout this example are explicitly abstract environmental ledger units x and y (y may be signed); they are not claimed emissions or LCIA factors.

Desktop original N0=1 Item(s), finalized historical manufacture=0.25, eligible R=0.75. Remaining phase C=3000 h; A uses600, B300 including responsible failure, idle300 assigned A200/B100. Thus d_A=800,d_B=400,total1200<=3000; native A=0.2,B=0.1, residual0.45,C=1800. Compatible supplier S=2 computers, U=(200,40): A=0.1U=(20,4), B=(10,2), original finalized history=(25,5), residual=(45,9), total=(100,20). History remains intact. At evidenced early retirement distribute residual A:B=2:1: A adds(30,6), B(15,3), no new purchase; total final A(50,10)+B(25,5)+history(25,5)=(100,20). If R was already expanded into V=(75,15), use V shares directly and zero supplier calls, not a second native expansion.

Paper opening10 kg consists of 4 kg previously posted and 6 kg carried vector V=(12,3); receipts5 kg eligible unexpanded. Document consumed8 (posted3, carried3, new2), irreversible unused loss2 (posted1, carried0.5, new0.5), closing5 (carried2.5,new2.5), no transfers:15=8+2+5. New input draw2.5 kg at supplier S=5 kg,U=(10,2.5) posts(5,1.25); carried3.5/6 posts(7,1.75), retained2.5/6=(5,1.25); historical posted4 kg retains(8,2), no new manufacture. Total original+receipt vector(30,7.5)=history(8,2)+current(12,3)+closing(10,2.5). Consumed paper distribution is 6 kg delivered retained documents and 2 kg discarded; plus2 kg unused loss enters sorted waste, not air. Generated4=stored1+dispatched3; received3=completed2+pending1. Completed-input supplier S=4 kg,U=(8,2) posts(4,1), A per engagement(2,0.5). Pending scenario2 kg (stored1+received pending1) forecasts(4,1), disclosed separately. Later actual completion2 replaces that matched forecast, cumulative actual4 kg=(8,2), per engagement(4,1); do not sum forecast again. Operator output-route gaps stay explicit; no inferred pulp yield or unknown-fate closure.

In a synthetic retirement equipment example, weighed discarded equipment is15 kg (example measurement only, not per-machine default mass): generated15=stored3+dispatched12; received12=completed10+pending2. Manual dismantling completed-input supplier S=20 kg,U=(4,2) gives initial actual(2,1), separately pending5 kg scenario(1,0.5). Later completion5 kg replaces that scenario; cumulative actual(3,1.5), original A per engagement(1.5,0.75). Actual separated monitor/board/casing/cable weights and downstream fates are missing and explicitly block full-route completeness; this is not physical-fate closure.

Finite internal follow-up obligation F for original A,Q_A=2 expires on the contractual date. Initial task-specific forecast6 kWh=(12,-1.2) using electricity supplier S=3 kWh,U=(6,-0.6); actual partial4 kWh=(8,-0.8) replaces matched4 forecast, remaining2 forecast=(4,-0.4). Final actual7 kWh=(14,-1.4), delta from partial=(6,-0.6), remaining forecast cleared, final per engagement(7,-0.7). Native cp_follow_electricity records3.6*7=25.2 MJ; supplier S converts to10.8 MJ, same7/3 calls. Actual internal follow-up uses a separate already-finalized desktop D2: N0=1,R=0, finalized historical vector(4,1) retained, C=10 h,d=7 h, remaining C=3 h; validation precedes zero-burden bypass, manufacture draw0 and zero new supplier calls. cp_desktop records D2 separately from the retired asset. No other resources occur in this deliberately narrow synthetic event; actual broader events must add their resources. These are separate follow-up resources, outside the earlier office interval, with actual task logs; no perpetual duty or purchased support exchange.

## 9. Validation Rules

- `validation_scope`: Require all qualifiers, accepted Q, complete contract stages and actual route screening; preserve unresolved evidence/identity as review gaps.
- `validation_balance`: Reject nonfinite/negative physical states, Q<=0, supplier S<=0, overdraw, missing beneficiaries, stale scenario versions and stock/event double counting. Conserve native amounts, histories and finite signed vectors separately.
- `validation_identity`: Do not claim methodology approval, full coverage or final semantic validation from parser/check success. Confirm bilingual row/protocol/unit and source alignment before use.

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground service inventory with explicit supplier expansion and residual gaps |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Comparable declared rural planning function and contracted scope |
| excluded_use | Automatic whole-region impacts, perpetual consulting, avoided-impact claims or unqualified comparison |
| required_metadata | All reference qualifiers, native/supplier boundaries, histories, event versions and method choices |
| required_quality_disclosure | Missing identities, routes, foreground coverage, uncertainty, forecast/actual separation and candidate limitations |
| update_trigger | Contract, deliverable, supplier, physical route, history/capacity revision, actual settlement or evidence change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD, CPC3.0 Explanatory Notes, 30June2025, pp.419–421. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full rural category and adjacent service classification boundaries only; not current legal approval or activity defaults |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), printed pp.28,31,36,42,62–63. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Service unit architecture; transparent boundary and allocation hierarchy, carbon scope only. Specific stock/asset/event methods are authored conservation extensions, not empirical recipes |
