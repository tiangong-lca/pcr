---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.landscape-architectural-advisory-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Landscape architectural advisory services

## 1. Scope and Applicability

This category covers standalone advice, studies and reports on landscape architecture and qualified expert-witness testimony before a court or administrative body, across providers, residential/non-residential/open-space contexts and investigation techniques. The functional strata include site/ecological evidence review, landscape assessment and alternatives advice, specialist studies/reports and qualified testimony. They are not interchangeable without matching scope, quality and duration. UN CPC 3.0 subclass 83231 controls this classification meaning; parent 8323 describes wider design/construction-document work but does not broaden this standalone scope. Advice bundled with landscape architectural services for a specific project belongs to 83232 and is excluded. [un-cpc3-2025]

The foreground concerns actual commissioned service production, including contracted site investigations, ecology observations, tests and testimony resources where performed. It does not automatically include landscape construction, planting, maintenance, client land occupation, ecosystem consequences or the whole client project. Area, planning horizon and ecological outcomes are qualifiers or justified allocation drivers, not automatic exchanges. Client-project environmental studies require a separately justified goal/scope and method; avoided-impact/intervention claims require a justified counterfactual/consequence assessment. No automatic consequential interpretation applies. The inventory cards are conditional exemplars, not a provider or technology restriction; missing actual fuels, water grades, reagents, equipment, disturbance, emissions or treatment routes must be added as specific cards or disclosed as blocking gaps. The authored stock, asset and event bookkeeping below is candidate methodology, not a claim that external sources prescribe it.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.landscape-architectural-advisory-services |
| classification_refs | CPC 3.0 83231 |
| covered_products | Standalone landscape architectural advice/studies/reports; qualified landscape expert testimony |
| excluded_products | Advice bundled in landscape projects83232; building architecture; urban/rural/site master planning; construction and maintenance themselves |
| representative_product | One accepted standalone landscape assessment engagement, with actual sitework and finite follow-up as contracted |
| production_route | Brief and evidence review → actual investigation/tests → analysis/report or testimony → acceptance → finite contracted follow-up and attributable waste settlement |
| market_state | Contract-specific professional service; no brand or universal recipe |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide specified standalone landscape architectural advice/study/report or qualified expert testimony |
| How much | One accepted complete engagement, reference output 1 Item(s) |
| How well | Declared brief, spatial/ecological evidence coverage, expert qualification where relevant, delivery and acceptance criteria; no claim of automatic legal approval |
| How long or cycle | Declared start, delivery/acceptance and finite follow-up/retention end; hearing dates where applicable |
| reference_flow_link | reference_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Landscape architectural advisory engagement |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | standalone contract and service stratum; location and site/ecology scope; client deliverables and acceptance; expert qualification/hearing if applicable; actual investigation/test methods; start/end and finite follow-up/retention duties; Q/cohort; provider/time/region; supplier boundaries; asset/stock histories; waste custody/status; exclusions and unresolved identities |

Count support does not establish a service-flow UUID. The service identity remains unresolved. Each dataset must declare every qualifier; a missing qualifier leaves the reference incomplete. Q is the original finite positive number of compatible accepted engagements; do not pool materially different strata merely because they share count units. [ghg-product-2011]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| mu_reference | reference_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Only the reference output and compatible accepted cohort count Q use Number of items; reference output is fixed1 Item(s), Q finite positive, and unknown/zero Q blocks. This count requirement does not change any other inventory numerator property or unit. |
| mu_power | Electricity rows | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | kWh=(sum W*h)/1000 only for measured disjoint intervals; MJ=3.6*kWh. Preserve meter boundary and prevent double-counting supplier energy |
| mu_native | Inputs, stock and supplier references | Declared compatible physical property | Native unit per card | kg requires measured declared moisture/tare basis; passenger-km is passenger times km; GB*h declares decimal/binary conversion; supplier S finite positive in same native property/boundary; no count-to-mass assumption |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Accepted brief and existing evidence/physical asset/stock state with retained historical burden and duties |
| starting_condition_role | Documented starting information and histories, never burden-free reset |
| product_classification_scope | Standalone landscape architectural advice and qualified testimony only |
| recursive_input_rule | Record purchased same-category advice as one bounded input with verified supplier scope; expand its supplier once, do not copy supplier foreground; add actual excluded resources separately |
| upstream_dataset_requirement | Compatible verified native input reference S, geography/time/technology and inclusions; unresolved supplier is a disclosed gap |
| disclosure | Service gate and finite duties; site resources; stock/asset/event states; supplier overlaps; direct disturbances/emissions; generated/pending/completed waste; scenario versions and omissions |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| sb_scope | Include actual contract-attributable preparation, investigation, ecology/test resources, report/testimony delivery and finite follow-up. Do not import whole landscape project construction/operation or ecological benefits. No fictitious perpetual intellectual-property or waste lifetime share. | un-cpc3-2025; ghg-product-2011 |
| sb_extend | Inspect every actual process, including remote/hybrid office, site disturbance, travel, heat/water, fuels/chemicals and waste. Add each actual missing atomic flow with owned protocol; record unquantified materiality/route gaps. Known absence needs evidence; unknown is not zero. Supplier package overlaps are removed. | ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| advice | Brief, study, report and testimony preparation | required | Actual attributable work only; retain evidence for absence | Service production | 1 Item(s) |
| field | Contracted site/ecology investigation and tests | conditional | Actual attributable work only; retain evidence for absence | Service production | 1 Item(s) |
| travel | Actual site/hearing travel and accommodation | conditional | Actual attributable work only; retain evidence for absence | Service production | 1 Item(s) |
| followup | Finite contracted internal follow-up and retention | conditional | Actual attributable work only; retain evidence for absence | Service production | 1 Item(s) |
| treatment | Actually completed attributable waste treatment | conditional | Actual attributable work only; retain evidence for absence | Service production | 1 Item(s) |

### Process: Brief, study, report and testimony preparation (`advice`)

#### Inputs

##### Product flows

###### Alternating current (`office_electricity`)

Desk studies, ecological records analysis, modelling, report preparation or testimony preparation uses electricity.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 times metered attributable kWh divided by Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_office_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_office_electricity)
  - Upper: max(H_office_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for office_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Desktop computer, complete system unit (`desktop_asset`)

Owned reusable desktop actually supports engagement; purchased computing package excludes its manufacture.

- Selected flow: Desktop computer, complete system unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Eligible unexpanded original-stage manufacture share from the conserved asset rule divided by Q; already-posted physical use makes zero new supplier calls
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_desktop_asset`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_desktop_asset)
  - Upper: max(H_desktop_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for desktop_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Uncoated woodfree graphic paper (`paper`)

Paper reports or court exhibits actually printed.

- Selected flow: Uncoated woodfree graphic paper
- Flow property / unit: Mass / kg
- Amount rule: Manufacture-eligible consumed/lost stock portions from the conserved stock rule divided by Q; carried vector posted separately once
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper`
- Sources: `ghg-product-2011`

###### Black laser-printer toner formulation (`black_toner`)

In-house monochrome laser printing is used; hardware and waste toner need separate actual cards if present.

- Selected flow: Black laser-printer toner formulation
- Flow property / unit: Mass / kg
- Amount rule: Net formulation consumed plus irreversible unused loss, stage-separated by the conserved stock rule, divided by Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_black_toner`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_black_toner)
  - Upper: max(H_black_toner)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for black_toner
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

###### Landscape architectural advisory engagement (`reference_service`)

Accepted standalone landscape advice/study/report or qualified landscape expert testimony.

- Selected flow: Landscape architectural advisory engagement
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_reference_service`
- Sources: `ghg-product-2011`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Discarded uncoated woodfree graphic paper (`paper_waste`)

Paper discarded from actual reports, exhibits or unused paper losses.

- Selected flow: Discarded uncoated woodfree graphic paper
- Flow property / unit: Mass / kg
- Amount rule: Actual generated dry waste mass divided by original Q; zero supplier calls
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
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

### Process: Contracted site/ecology investigation and tests (`field`)

#### Inputs

##### Product flows

###### Electronic total station surveying instrument (`survey_asset`)

Actual contracted site/landscape investigation uses this instrument; not an automatic project construction asset.

Mandatory asset derivation and state restrictions: Eligible unexpanded manufacture share by the conserved asset rule divided by Q; carried vector direct once

- Selected flow: Electronic total station surveying instrument
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Eligible unexpanded native manufacturing equivalent N_draw divided once by original finite positive homogeneous Q, in the declared item-count unit. Derive N_draw under every mandatory asset-phase/history rule; N_draw=0 for finalized or carried-vector-only portions. Post carried vectors separately by coordinate/original Q, never as this scalar exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_survey_asset`
- Sources: `ghg-product-2011`

###### Low-density polyethylene sampling bag (`sample_bag`)

Actual contracted soil/ecology investigation uses LDPE bags.

- Selected flow: Low-density polyethylene sampling bag
- Flow property / unit: Mass / kg
- Amount rule: Actual eligible polymer stock consumed/lost by the conserved stock rule divided by Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_sample_bag`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_sample_bag)
  - Upper: max(H_sample_bag)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for sample_bag
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Soil pH measurement by glass electrode, laboratory service (`soil_ph_test`)

Only actually contracted landscape investigation with this specified assay; other assays require separate atomic cards.

- Selected flow: Soil pH measurement by glass electrode, laboratory service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Completed specified soil assays divided by Q; q_native/S only for compatible assay reference
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_soil_ph_test`
- Sources: `ghg-product-2011`

#### Outputs

##### Waste flows

###### Discarded low-density polyethylene sampling bag (`bag_waste`)

Used bags actually discarded; contaminated fraction needs separate actual compatible route.

- Selected flow: Discarded low-density polyethylene sampling bag
- Flow property / unit: Mass / kg
- Amount rule: Generated polymer waste mass excluding soil divided by original Q; zero supplier calls
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_bag_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_bag_waste)
  - Upper: max(H_bag_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for bag_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded non-hazardous mineral soil sample (`soil_waste`)

Actual removed sample is discarded and classified non-hazardous; hazardous soil requires separate identity and route.

- Selected flow: Discarded non-hazardous mineral soil sample
- Flow property / unit: Mass / kg
- Amount rule: Measured discarded soil sample mass on declared moisture basis divided by original Q; zero supplier calls
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_soil_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_soil_waste)
  - Upper: max(H_soil_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for soil_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Actual site/hearing travel and accommodation (`travel`)

#### Inputs

##### Product flows

###### Intercity passenger transport by electric railway (`rail`)

Actual site visit or hearing journey uses this mode; other modes require separate cards.

- Selected flow: Intercity passenger transport by electric railway
- Flow property / unit: Passenger transport / passenger-km
- Amount rule: Actual occupied passenger journeys times route distance divided by Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rail`
- Sources: `ghg-product-2011`

###### Occupied hotel room-night accommodation service (`hotel`)

Actually occupied accommodation for commissioned sitework or expert testimony.

- Selected flow: Occupied hotel room-night accommodation service
- Flow property / unit: Accommodation service activity / room-night
- Amount rule: Actual occupied rooms times nights divided by Q; cancellation fees alone are not physical occupation
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hotel`
- Sources: `ghg-product-2011`

### Process: Finite contracted internal follow-up and retention (`followup`)

#### Inputs

##### Product flows

###### Alternating current (`followup_electricity`)

Finite contracted corrections, hearing follow-up or actual evidence retention uses electricity.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual event metered kWh times 3.6 divided by original engagement Q, replacing matched scenario once
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_followup_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_followup_electricity)
  - Upper: max(H_followup_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for followup_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Managed cloud data storage service (`storage`)

Actual finite contractual electronic evidence/report retention is purchased.

- Selected flow: Managed cloud data storage service
- Flow property / unit: Storage service activity / GB*h
- Amount rule: Measured allocated stored GB integrated over contractual hours divided by original Q
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_storage`
- Sources: `ghg-product-2011`

### Process: Actually completed attributable waste treatment (`treatment`)

#### Inputs

##### Product flows

###### Hydropulping and screening treatment of sorted uncoated graphic waste paper (`treatment_paper`)

Only verified completed hydropulping plus screening at actual operator; collection/transport excluded unless documented in supplier scope; rejects and wastewater require evidenced downstream routes, no automatic recycling credit.

- Selected flow: Hydropulping and screening treatment of sorted uncoated graphic waste paper
- Flow property / unit: Mass / kg
- Amount rule: Completed compatible input mass divided by original Q; supplier reference S must also be completed-input mass; the completed treatment rule applies
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment_paper`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treatment_paper)
  - Upper: max(H_treatment_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treatment_paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Washing and mechanical granulation treatment of accepted LDPE sampling-bag waste (`treatment_polymer`)

Only actual LDPE sorting/washing/mechanical granulation completion; no default yield; rejects/effluent need separate actual routes; contaminated rejected bags remain unresolved until compatible route evidence.

- Selected flow: Washing and mechanical granulation treatment of accepted LDPE sampling-bag waste
- Flow property / unit: Mass / kg
- Amount rule: Completed compatible input mass divided by original Q; supplier reference S must also be completed-input mass; the completed treatment rule applies
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment_polymer`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treatment_polymer)
  - Upper: max(H_treatment_polymer)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treatment_polymer
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Engineered inert landfill disposal of accepted non-hazardous mineral soil sample (`treatment_soil`)

Only authorized actual inert-landfill completed placement with compatible tested soil; supplier explicitly states cell operation/leachate/finite aftercare scope; exclusions become named gaps or separate actual routes, no invented lifetime share.

- Selected flow: Engineered inert landfill disposal of accepted non-hazardous mineral soil sample
- Flow property / unit: Mass / kg
- Amount rule: Completed compatible input mass divided by original Q; supplier reference S must also be completed-input mass; the completed treatment rule applies
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment_soil`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treatment_soil)
  - Upper: max(H_treatment_soil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treatment_soil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

No direct elementary emissions are pre-assumed for these exemplar purchased/office activities. If actual fuel combustion, habitat disturbance, chemical release or sampling discharge occurs, collect species/compartment-specific data and add separate direct rows; never infer a fate from missing stock. Direct elementary emissions and waste-generation outputs make zero supplier calls.

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| al_pool | Prefer subdivision/direct attribution. For an unavoidable positive pool A, finite nonnegative causal drivers d_i for all beneficiaries including successful, failed/reworked and idle/reserved work give a_i=A*d_i/sum(d); denominator finite positive. A known zero pool bypasses division after state validation. Unknown/negative/nonfinite data blocks. Failed/idle accounts must settle to evidenced responsible accepted-output cohorts or remain explicit unresolved responsibility, never a terminal zero-output sink. Nonphysical fallback requires justification and sensitivity. | ghg-product-2011 |
| al_once | Allocate native physical resources before eligible supplier expansion q_native/S, only for upstream product/service INPUTS. S is a finite positive compatible supplier reference quantity, never a carried-vector symbol. Native manufacture-eligible, already-posted manufacture and already-expanded carried vectors are mutually exclusive stages/portions. Physical transfers of posted/carried stock or assets are nonexpandable; carried environmental vectors post directly once with no new supplier call. Normalize aggregate allocated result by original Q once. Waste generation and direct emissions make zero supplier calls; actual specific treatment is a separate input. Reference output stays one. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_office_electricity | advice | office_electricity | Activity and history record | meter ID; interval start/end; opening/closing kWh; office activity; all beneficiary drivers; excluded loads; supply voltage/geography; Q | Calibrated submeter; reconcile bill and nonoverlapping activity intervals; use cr_pool only for inseparable loads | MJ | Every event and closing interval | Original cohort through finite duty/treatment closure; pending versions retained | Actual performing site/provider and linked engagement | per declared reference flow | Source documents, calibration, reconciliation, boundary and version audit; unresolved identity disclosed |
| cp_desktop_asset | advice | desktop_asset | Activity and history record | asset serial; CPU; memory; storage capacity; included components; N0; R; historical draws; phase capacity C; all beneficiary occupied/idle hours; stage eligibility; supplier reference S; retirement | Asset registry and measured operating/standby logs; separate monitor and network equipment if outside supplier boundary; no assumed mass/lifetime | Item(s) | Every event and closing interval | Original cohort through finite duty/treatment closure; pending versions retained | Actual performing site/provider and linked engagement | per declared reference flow | Source documents, calibration, reconciliation, boundary and version audit; unresolved identity disclosed |
| cp_paper | advice | paper | Activity and history record | batch; paper grade; grammage; sheet area/count; measured dry mass; chemical-pulp identity; N0; R; issued; returned; unused loss; prior posted portion; carried vector; waste lots | Weigh and reconcile stores and print records; woodfree does not establish a zero mechanical-pulp composition default | kg | Every event and closing interval | Original cohort through finite duty/treatment closure; pending versions retained | Actual performing site/provider and linked engagement | per declared reference flow | Source documents, calibration, reconciliation, boundary and version audit; unresolved identity disclosed |
| cp_black_toner | advice | black_toner | Activity and history record | cartridge serial; exact toner formulation; full/empty tare masses; residual; spillage fate; opening/closing stock; N0; R; posted/carried history; print jobs | Weigh formulation without cartridge hardware; reconcile job attribution; recovered residue is not new manufacture; unknown fate remains gap | kg | Every event and closing interval | Original cohort through finite duty/treatment closure; pending versions retained | Actual performing site/provider and linked engagement | per declared reference flow | Source documents, calibration, reconciliation, boundary and version audit; unresolved identity disclosed |
| cp_paper_waste | advice | paper_waste | Activity and history record | waste lot; generating engagement; original Q; generation date; dry mass; stored; dispatched; received; completed treatment; residual fate; scenario version | Weigh segregated paper bin; link custody and completion to treatment_paper; do not equate dispatch with treatment | kg | Every event and closing interval | Original cohort through finite duty/treatment closure; pending versions retained | Actual performing site/provider and linked engagement | per declared reference flow | Source documents, calibration, reconciliation, boundary and version audit; unresolved identity disclosed |
| cp_reference_service | advice | reference_service | Activity and history record | engagement ID; standalone contract; advice/study/report or qualified testimony stratum; accepted delivery; Q; quality; study location; duration; finite follow-up end; exclusion of bundled project | Contract, deliverable register and acceptance/court attendance evidence; duplicates are not additional output | Item(s) | Every event and closing interval | Original cohort through finite duty/treatment closure; pending versions retained | Actual performing site/provider and linked engagement | per declared reference flow | Source documents, calibration, reconciliation, boundary and version audit; unresolved identity disclosed |
| cp_survey_asset | field | survey_asset | Activity and history record | instrument serial; accuracy specification; included battery/tripod; calibration; N0; R; capacity C; productive/failed/idle survey hours; history; S; retirement | Equipment and field log reconciliation; supplier boundary must match complete or bare instrument exactly | Item(s) | Every event and closing interval | Original cohort through finite duty/treatment closure; pending versions retained | Actual performing site/provider and linked engagement | per declared reference flow | Source documents, calibration, reconciliation, boundary and version audit; unresolved identity disclosed |
| cp_sample_bag | field | sample_bag | Activity and history record | batch; LDPE grade; bag tare mass; opening; purchase; used; returned; loss; contamination; prior posted/carried portions; sample IDs; waste destination | Weigh bags excluding sample soil; store ledger plus chain of custody; do not assume bags are recyclable | kg | Every event and closing interval | Original cohort through finite duty/treatment closure; pending versions retained | Actual performing site/provider and linked engagement | per declared reference flow | Source documents, calibration, reconciliation, boundary and version audit; unresolved identity disclosed |
| cp_soil_ph_test | field | soil_ph_test | Activity and history record | sample IDs; actual preparation/extractant method; electrode calibration; completed assays; laboratory scope; reagent/energy/waste inclusions; returned samples; S | Supplier completed-test report and scope; add separate actual reagents/energy/wastes only if excluded, never generic test recipe | Item(s) | Every event and closing interval | Original cohort through finite duty/treatment closure; pending versions retained | Actual performing site/provider and linked engagement | per declared reference flow | Source documents, calibration, reconciliation, boundary and version audit; unresolved identity disclosed |
| cp_bag_waste | field | bag_waste | Activity and history record | bag waste lot; original Q; polymer mass; adhered soil; contamination analysis; storage; dispatch; receipt; completed route; unresolved fate | Segregated weighing and contamination/custody records; treatment_polymer applies only to evidenced accepted clean fraction | kg | Every event and closing interval | Original cohort through finite duty/treatment closure; pending versions retained | Actual performing site/provider and linked engagement | per declared reference flow | Source documents, calibration, reconciliation, boundary and version audit; unresolved identity disclosed |
| cp_soil_waste | field | soil_waste | Activity and history record | sample ID; collection/removal mass; moisture; archive/return mass; laboratory custody; waste classification; generating cohort Q; dispatch/receipt/completion | Weigh sampled, returned, archived and discarded compartments; no soil emission or disposal inferred from missing mass | kg | Every event and closing interval | Original cohort through finite duty/treatment closure; pending versions retained | Actual performing site/provider and linked engagement | per declared reference flow | Source documents, calibration, reconciliation, boundary and version audit; unresolved identity disclosed |
| cp_rail | travel | rail | Activity and history record | traveller; ticket; occupancy; actual route distance; trip dates; site/hearing engagement shares; supplier inclusions; S | Travel claim and attendance logs; multi-purpose journeys use evidenced causal split before expansion | passenger-km | Every event and closing interval | Original cohort through finite duty/treatment closure; pending versions retained | Actual performing site/provider and linked engagement | per declared reference flow | Source documents, calibration, reconciliation, boundary and version audit; unresolved identity disclosed |
| cp_hotel | travel | hotel | Activity and history record | hotel; guest; occupied room; check-in/out; nights; site/hearing ID; shared room split; supplier cleaning/energy/meals scope; S | Occupied-room folio and attendance evidence; meals not included need their own actual flows | room-night | Every event and closing interval | Original cohort through finite duty/treatment closure; pending versions retained | Actual performing site/provider and linked engagement | per declared reference flow | Source documents, calibration, reconciliation, boundary and version audit; unresolved identity disclosed |
| cp_followup_electricity | followup | followup_electricity | Activity and history record | event ID; original engagement/Q; duty start/end; event version; pending/actual status; performing staff/activity; meter interval; kWh; replaced scenario ID | Internal follow-up/retention resource logs and meter; never replace internal work with purchased support-session count | MJ | Every event and closing interval | Original cohort through finite duty/treatment closure; pending versions retained | Actual performing site/provider and linked engagement | per declared reference flow | Source documents, calibration, reconciliation, boundary and version audit; unresolved identity disclosed |
| cp_storage | followup | storage | Activity and history record | event; original Q; provider/region; storage tier; byte definition; GB-time intervals; replication; retention end; provider energy/hardware scope; S; scenario replacement | Provider byte-time logs; avoid separate electricity/hardware already included in storage package | GB*h | Every event and closing interval | Original cohort through finite duty/treatment closure; pending versions retained | Actual performing site/provider and linked engagement | per declared reference flow | Source documents, calibration, reconciliation, boundary and version audit; unresolved identity disclosed |
| cp_treatment_paper | treatment | treatment_paper | Activity and history record | waste lot; original Q; dry paper mass generated/stored/dispatched/received/completed; pulper batch; screening reject; pulp output; wastewater route; supplier completed-input S; matched scenario | Operator completion certificate, custody tickets and output/fate reconciliation, separate from booking/payment or receipt | kg | Every event and closing interval | Original cohort through finite duty/treatment closure; pending versions retained | Actual performing site/provider and linked engagement | per declared reference flow | Source documents, calibration, reconciliation, boundary and version audit; unresolved identity disclosed |
| cp_treatment_polymer | treatment | treatment_polymer | Activity and history record | waste lot; original Q; accepted clean polymer mass; contamination; generated/stored/dispatched/received/completed; wash/granulation batch; pellet/reject/wastewater quantities; S; scenario version | Operator completion certificate, custody tickets and output/fate reconciliation, separate from booking/payment or receipt | kg | Every event and closing interval | Original cohort through finite duty/treatment closure; pending versions retained | Actual performing site/provider and linked engagement | per declared reference flow | Source documents, calibration, reconciliation, boundary and version audit; unresolved identity disclosed |
| cp_treatment_soil | treatment | treatment_soil | Activity and history record | sample waste lot; original Q; moisture basis; acceptance test; generated/stored/dispatched/received/placed mass; landfill cell/date; completed placement; supplier S; excluded transport/leachate/aftercare; scenario | Operator completion certificate, custody tickets and output/fate reconciliation, separate from booking/payment or receipt | kg | Every event and closing interval | Original cohort through finite duty/treatment closure; pending versions retained | Actual performing site/provider and linked engagement | per declared reference flow | Source documents, calibration, reconciliation, boundary and version audit; unresolved identity disclosed |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| cr_normalize | All rows | For each compatible original cohort Q>0 finite, q_norm=q_allocated/Q once; reference_service=1. No second normalization after expansion. Supplier is called with q_allocated/S then its environmental result/Q. Each inventory numerator retains its declared native flow property and unit, such as MJ, kg or m3. Q is only the shared reference-output denominator; it does not convert those numerators to Item(s). Normalize already-expanded environmental vectors separately by coordinate in their own units. | q_allocated; Q; S | Per-engagement inventory | ghg-product-2011 |
| cr_pool | Shared resources | Use al_pool over complete beneficiary register; conserve sum a_i=A. Attribute failed/rework and idle shares by actual responsibility to final accepted cohorts; unresolved allocation blocks completeness. | A; d_i; beneficiary/cohort map | Allocated native quantities | ghg-product-2011 |
| cr_asset | Reusable desktop and survey instrument | For each distinct original manufacture stage retain N0 and R with finite 0<=R<=N0, prior native draws/posted portions and environmental vectors separately. Validate physical capacity/history first. Require finite C>0 and finite 0<=d<=C for any draw; native-eligible draw n=R*d/C; R_next=R-n, C_next=C-d. Already-posted asset physical use makes no new manufacture; carried-vector draw V*d/C is directly posted once, with V_next=V-V*d/C. V components are finite signed environmental quantities, not nonnegative physical counts. All beneficiaries including failed/idle consume evidenced capacity. Zero exhausted burden bypasses division only after valid history; C=0 with remaining R or V blocks until evidenced prospective capacity revision or retirement. Revision preserves all prior entries, changes only future C and records rationale. At retirement allocate remaining R/V to evidenced responsible cohorts, zero-output sink prohibited; unassigned residual remains unresolved. No universal life or machine mass. | N0; R; V; C; d; eligibility; histories; cohort map | Conserved stage-specific native or carried shares | ghg-product-2011 |
| cr_stock | Paper, toner and sampling-bag stock | Physical opening+purchases+returns=consumption+irreversible unused loss+closing+outward transfers with unique lot/portion IDs. Track original N0/R and mutually exclusive unexpanded eligible, previously finalized and carried-vector portions. Actual eligible consumption/loss calls compatible supplier once; previously posted manufacture stays in its historical cohort with zero new calls; carried vector posts directly once. Retain unused-loss responsibility and actual fate, not automatically air. Preserve remaining stock/vectors and all historical quantities; no reset on interperiod transfer. | N0; R; lots; receipt/issue/return/loss; stage; vectors; original cohorts | Stock reconciliation and manufacture eligibility | ghg-product-2011 |
| cr_event | Finite follow-up and retention | Maintain nonexchange event register with duty ID, original cohort Q, finite scope/dates, performing process/protocol, version and pending/actual resource amounts. Internal work links cp_followup_electricity and actual desktop draw, not purchased support sessions. Pending scenario remains explicitly uncertain; matched actual replaces scenario once or a versioned actual-minus-scenario delta posts once. Never add actual to unchanged forecast; keep unrelated pending events. Future actual finite treatment obligations use original event/cohort, not lifetime fractions. | event; original Q; resource rows; scenario/actual version | Once-only resource settlement and pending scope | ghg-product-2011 |
| cr_treatment | Waste generation, custody and completed route | For each historical lot retain generating cohort/Q and separate generation, stored, dispatch, custody receipt and actual completed-input mass. Receipt is not completion. Pending mass/scenario is disclosed; compatible actual route input q_native/S uses completed-input S, never received-input dataset without justified conversion. Actual replaces matched scenario or posts versioned delta once, preserving original Q and future unmatched pending mass. Treatment supplier exclusions/rejects/effluent/downstream duties require actual separate routes or explicit gaps. Actual current treatment may process previously stored historical waste: retain that lot's original generating cohort/Q, and replace its matched scenario or post a versioned delta once. Do not transfer its responsibility to unrelated current output. Treatment service quantities and responsibility must not be redistributed through asset lifetime or manufacture shares; no default yields, credits or unspecified disposal. | waste lot; original Q; staged masses; route; S; versions; outputs/fates | Historical responsibility and actual/pending route inventory | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | All exchanges | Verify actual physical/chemical grade, service scope, native unit and supplier S; unresolved UUID/support is a gap, not authority from dimensional compatibility | Original records and official objects |
| dq_completeness | Scope and histories | Complete beneficiary, stock/asset, event and waste-fate histories; quantify missingness and uncertainty; all-impact claims require appropriate methods beyond carbon guidance | Reconciled logs; version audit; sensitivity; source scope |

### Synthetic non-unit examples, not defaults

All numbers below are synthetic. Q=2 compatible accepted independent landscape-study engagements. A shared 30 kWh office interval has drivers 12 h for this cohort, 4 h other accepted work, 2 h failed rework attributable to this cohort and 2 h idle reserved for the other cohort. The finite positive denominator is20 h. Direct shares18,6,3,3 kWh settle to21 kWh for Q=2 and9 kWh to the other cohort; no zero-output sink remains. Office normalized input=37.8 MJ/engagement. Supplier reference S=5 MJ requires75.6/5=15.12 supplier units for the cohort, then divide its environmental result by2. No supplier call is made for the reference output.

Reusable desktop: original native manufacture N0=1 Item(s), prior eligible draws0.4 already expanded and finalized in historical cohorts, R=0.6, remaining C=600 h. Current d=150 h comprises120 productive+20 failed rework+10 idle hours all evidenced to this Q=2 cohort. Current eligible n=0.15 Item(s), remaining R=0.45, C=450 h. S=2 complete desktop Item(s) gives0.075 manufacture supplier units for this cohort; per engagement eligible quantity0.075 Item(s). A subsequent evidenced prospective revision changes future C450→300 h, preserving N0/prior0.4/current0.15/R0.45. Retirement residual0.45 is assigned0.30 to this cohort and0.15 to another identified responsible accepted cohort, leaving R=0; original manufacture closes0.4+0.15+0.30+0.15=1. The retirement eligible draws call the same S=2 supplier0.15 units for this cohort and0.075 for the other; final additional manufacture for this cohort is0.15+0.30=0.45 Item(s), or0.225 Item(s)/engagement. Retirement generates its own physical equipment-waste route, which remains an explicit route gap until documented; no treatment is inferred.

Carried-vector alternative for a different instrument, not additive to that desktop: original N0=1 Item(s), historical physical manufacture fraction0.4 finalized with abstract environmental component4 U; remaining fraction0.6 carries V=6 U. U is a declared synthetic signed environmental accounting component unit with no real substance/compartment claim. C=600 h, d=150 h gives direct carried posting1.5 U, remaining4.5 U and C450 h, zero manufacture supplier calls; prior4 U is retained. Retirement assigns3 U to this cohort and1.5 U to another responsible cohort; total4+1.5+3+1.5=10 U. Physical equipment transfer/use is nonexpandable. No net impact/air claim follows from U.

Paper stock original acquired N0=10 kg: before the current interval,4 kg was physically issued, printed into reports and handed over to an identified earlier accepted engagement cohort. Those4 kg are no longer in this stock; their manufacture was already finalized with8 U in that historical cohort, which remains unchanged. The earlier client holds those reports; their future end-of-life fate is unresolved and no present treatment is inferred. Thus original physical history10=4 kg prior outward delivery+6 kg current physical opening, independently of manufacturing status. Current opening6 kg has remaining R=6 kg with already-expanded V=12 U, no new purchases. Current3 kg consumed plus1 kg irreversible unused loss leaves2 kg, closing the current physical interval6=3+1+2 kg; V posts6+2=8 U directly to this Q=2 cohort, remaining4 U; original20 U closes8 historical+8 current+4 remaining. Zero new manufacture calls; historical4 kg is not erased. Actual evidence states3 kg consumed paper and1 kg unused loss both enter the segregated paper-waste lot, so generation4 kg is explained; no air loss is inferred. At closing1 kg remains stored and3 kg is dispatched/received, of which2 kg actually completed hydropulping and1 kg awaits completion. Completed supplier S=5 kg requires0.4 supplier units for Q=2, equivalent treatment input1 kg/engagement; received-input S is incompatible. Pending2 kg=1 stored+1 received-not-completed remains separately scenario-labelled. An initial4 kg scenario is replaced by actual2 plus pending2, never actual2+old4. Later completion of both pending kg produces final actual4 kg, pending0; final0.8 supplier units, divided byQ once. Synthetic operator balance for all4 kg dry-paper input is3 kg dry pulp+1 kg dry reject, with reported wash-water boundary; reject and wastewater downstream routes are explicit unresolved gaps, not assumed disposal or credits.

Finite internal follow-up event F belongs to original Q=2, with actual performing resources linked to cp_followup_electricity and cp_desktop_asset. Forecast total10 kWh and20 desktop h covers two matched event parts5+5 kWh and10+10 h. Part1 actual6 kWh/12 h replaces its5 kWh/10 h, leaving actual6/12 plus pending5/10; no addition to unchanged forecast. Part2 actual4 kWh/8 h replaces its pending5/10: final actual10 kWh/20 h, pending0, event closed. At final this is36 MJ for cohort and18 MJ/engagement; S=5 MJ yields7.2 supplier units/cohort. A separately identified remaining native desktop stage has N0=1, prior0.9, R=0.1 and C=200 h before this event, so20 h draws0.01 Item(s), remainderR0.09/C180; S=2 Item(s) gives0.005 supplier units/cohort, per engagement0.005 Item(s). Part1 draw0.006 leavesR0.094/C188; part2 draw0.004 closes to the same final state; matched forecasts never draw capacity in addition to actual. These are finite internal resource events, not purchased support sessions or a lifetime obligation. Other actual resources/retirement/treatment gaps remain disclosed.

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| vr_scope | Verify standalone scope versus83232 bundle; accepted output and all qualifiers, Q finite positive, one normalized reference; service strata not falsely equated | un-cpc3-2025; ghg-product-2011 |
| vr_balance | Audit atomic actual flows, process-owned protocol/units, all-beneficiary responsibility, supplier input eligibility and S, conserved stock/asset stages, signed vectors and finite event versions; unknown is not zero | ghg-product-2011 |
| vr_waste | Verify generated/stored/dispatched/received/completed/pending states, original Q and single scenario replacement. Actual route chemistry/technology and completed-input S must match; missing identity, downstream fate or supplier boundary remains explicit incomplete scope and requires review | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | foreground_dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Qualified standalone landscape advisory engagement with matching function/quality/duration and transparent service gate |
| excluded_use | Unqualified cross-service comparison, automatic client-project footprint or ecosystem credit, claim of current legal/scientific approval |
| required_metadata | All reference qualifiers, service boundary, actual processes, original Q, allocation/stock/asset/event/waste histories, supplier native references and versions |
| required_quality_disclosure | Unresolved identities/support/suppliers, missing direct resources/fates, pending scenarios, source limitations and uncertainty; not all-impact approval |
| update_trigger | Changed contract/method/provider/region; new actual events or treatment; corrected history; prospective asset revision; resolved identity/gap |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD CPC Ver.3.0 Explanatory Notes, 30 June 2025, PDF pp.419–422. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 8323/83231 standalone advice and qualified testimony, exclusion83232; classification only, not quantities, current law or landscape practice recipe |
| ghg-product-2011 | standard | WRI/WBCSD (2011), Product Life Cycle Accounting and Reporting Standard, PDF pp.30,33,38,44,64–65 (printed28,31,36,42,62–63). https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Service functional reference, transparent boundary/exclusions and allocation principles only. Carbon framework; no universal asset life, service recipe, treatment yield or all-impact certification. Detailed stock/asset/event rules are candidate authored implementation with foreground records |
