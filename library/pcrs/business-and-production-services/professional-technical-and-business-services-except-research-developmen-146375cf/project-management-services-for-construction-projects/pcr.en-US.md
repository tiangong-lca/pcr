---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.project-management-services-for-construction-projects
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Project management services for construction projects

## 1. Scope and Applicability

Applies across providers, including engineers and architects, to assuming overall responsibility on a client’s behalf for successful construction-project completion: organizing financing and design, requesting tenders, management and control. Include actual project initiation, design/procurement coordination, schedule/cost/quality control, site supervision/coordination, handover and finite contractual closeout work. This is a management service, not a success credit. An office example does not limit on-site, civil-infrastructure, industrial or building project management. [un-cpc-2025]

Exclude general construction 541/542 as this service output, standalone nonconstruction management 83190, and standalone design/advice classified by its actual function. Managing a project does not automatically acquire all building materials, construction emissions, operation or demolition. Retain actual management-controlled interventions/resources; separately identify construction work, dedicated technical testing, finance products and designs when independently supplied, subdividing mixed contracts. Client construction/operation studies require their own goal/scope-appropriate method; avoided-impact claims require an independently justified counterfactual. [un-cpc-2025; ghg-product-2011]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.project-management-services-for-construction-projects |
| classification_refs | CPC 3.0 83330 |
| covered_products | Full construction management mandate across planning, finance/design coordination, tendering, management/control and actual site/closeout functions |
| excluded_products | General construction; independently supplied nonconstruction management, design, finance or testing |
| representative_product | One qualified client construction management contract |
| production_route | Client mandate → organization/tenders/control → actual site coordination → handover/finite follow-up |
| market_state | Professional service delivered against documented contractual functions, duration and quality |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Client-representative overall construction project management |
| How much | One documented compatible managed-project service package |
| How well | Contracted functions, authority, deliverables, verification/acceptance criteria and quality requirements met or failures explicitly disclosed |
| How long or cycle | Actual contract start through specified management handover and finite closeout duty end dates; no assumed building life |
| reference_flow_link | managed_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Construction project-management service for one qualified project |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | client mandate and authority; project type and size; included functions and interfaces; site and geography; start/end and finite closeout dates; quality and acceptance; original cohort and Q; failure/rework and pending duties; supplier inclusions and exclusions |

Count support does not establish a service-flow UUID. Missing qualifiers make a package incomplete. Q is the finite positive count of compatible completed contractual packages in the original output cohort; fees, building area, project value, staff-hours or successful physical buildings are not substitute service counts. Segment materially unlike mandates before aggregation. [ghg-product-2011]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | managed_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Completed output 1 Item(s); aggregate original compatible cohort Q Item(s), reference output remains one. |
| electricity_energy | office_electricity; site_electricity; closeout_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 1 kWh=3.6 MJ; W*h/1000=kWh. Keep meter intervals disjoint; heat MJ is energy, not service count. |
| native_basis | All rows | Row-specific property | Row unit | Native quantities, signed expanded vectors and supplier reference S are distinct. No universal count-to-mass, cost-to-impact, hotel-to-person-night or heat-to-service conversion. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Accepted client mandate plus inherited stock/assets/waste and finite duty registers with original histories |
| starting_condition_role | Collection baseline, never a burden-free cut |
| product_classification_scope | Construction project management, CPC3.0 83330, including engineers/architects; excludes general construction541/542 |
| recursive_input_rule | Purchased management package recurses only at compatible disjoint supplied scope, never the same foreground work |
| upstream_dataset_requirement | Verified compatible supplier function, geography/time/configuration, inclusions and finite positive native reference S; missing supplier remains a gap |
| disclosure | State attributable office/site/capital/travel/cloud/closeout resources, exclusions, inherited burdens, pending treatment/duties and uncertainty |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_scope | Management mandate | Collect the actual resources of all contracted functional strata; client-paid resources still count once when attributable. The exemplars do not exhaust category scope. Actual sampling/testing, fuel-burning visits, refrigerants, chemicals, instruments and other modes require specific atomic cards, species/fate evidence and compatible suppliers; unresolved actual routes block completeness. |  |
| b_extent | LCA boundary | Include attributable upstream inputs, actual management delivery, allocated shared resources and attributable waste/finite follow-up. Do not claim whole-building life-cycle or outcome credits. General service unit/boundary principles inform this authored candidate policy; optional overhead/capital scope is explicitly declared, not attributed as a GHG universal mandate. | ghg-product-2011 |
| b_events | Finite closeout and treatment | A nonexchange event register records original output cohort/Q, finite promised scope/end date, performing internal/external resources, actual/pending/scenario version and once-only settlement. Internal work uses actual electricity, assets, travel and materials; never replace it with fictitious purchased support. Treatment generation/storage/dispatch/receipt/completion remain separate; receipt is not completion. Historical waste retains its original generating Q and may be actually treated now. Current treatment cannot acquire asset lifetime fractions. |  |

## 6. Process Inventory Structure

The following cards are an authored candidate inventory selected by actual functions and records, not a universal service recipe. Card source ghg-product-2011 supports general service boundary/reference principles only, not the specific material, technology, intensity or lifetime. Actual unlisted resources require additional specific cards rather than omission by example.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| management | Mandate, finance/design organization, tenders and control | required | Actual contracted/attributable activities, record absence with evidence | Foreground component | Allocated to original Q Item(s); not another output |
| site_control | Actual site supervision and coordination | conditional | Actual contracted/attributable activities, record absence with evidence | Foreground component | Allocated to original Q Item(s); not another output |
| shared_resources | Office/site shared resource and asset management | required | Actual contracted/attributable activities, record absence with evidence | Foreground component | Allocated to original Q Item(s); not another output |
| waste_control | Management waste custody and actual treatment | conditional | Actual contracted/attributable activities, record absence with evidence | Foreground component | Allocated to original Q Item(s); not another output |
| closeout | Handover and finite follow-up | required | Actual contracted/attributable activities, record absence with evidence | Foreground component | Allocated to original Q Item(s); not another output |

### Process: Mandate, finance/design organization, tenders and control (`management`)

#### Inputs

##### Product flows

###### Alternating current (`office_electricity`)

Normalization applicability: Per 1 Item(s) completed management service; cohort assigned amounts divided by original Q once

Office management, finance/design coordination and tender-control electricity; separate client-site and cloud supplier inclusions.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`

- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ

- Amount rule: q=3.6 times attributable kWh; include failed and idle responsibility.

- Value mode: Foreground record (`foreground_record`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per declared reference flow

- Basis kind: reference_flow

- Evidence kind: collected_record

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



###### Purchased virtual CPU computing service (`cloud_compute`)

Normalization applicability: Per 1 Item(s) completed management service; cohort assigned amounts divided by original Q once

Actual scheduling/document-control computation; storage and network must have distinct cards when not in the verified provider boundary.

- Selected flow: Purchased virtual CPU computing service

- Flow property / unit: Allocated virtual CPU time / vCPU*h

- Amount rule: q=attributable compatible vCPU*h, no second local server manufacture or supplier electricity.

- Value mode: Foreground record (`foreground_record`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per declared reference flow

- Basis kind: reference_flow

- Evidence kind: collected_record

- Collection protocol: `cp_cloud_compute`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cloud_compute)
  - Upper: max(H_cloud_compute)
  - Unit: vCPU*h
  - Basis: Per reference flow, independently screened by qa_matched_records for cloud_compute
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)



###### Purchased construction project-management service package (`subcontract_management`)

Normalization applicability: Per 1 Item(s) completed management service; cohort assigned amounts divided by original Q once

Only actual purchased compatible management scope; internal closeout work is never represented by this input.

- Selected flow: Purchased construction project-management service package

- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)

- Amount rule: q=actual accepted compatible packages.

- Value mode: Foreground record (`foreground_record`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per declared reference flow

- Basis kind: reference_flow

- Evidence kind: collected_record

- Collection protocol: `cp_subcontract_management`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_subcontract_management)
  - Upper: max(H_subcontract_management)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for subcontract_management
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)



### Process: Actual site supervision and coordination (`site_control`)

#### Inputs

##### Product flows

###### Alternating current (`site_electricity`)

Normalization applicability: Per 1 Item(s) completed management service; cohort assigned amounts divided by original Q once

Actual management cabin/inspection-device use; exclude contractor construction plant supply already assigned to general construction.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`

- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ

- Amount rule: q=3.6 times measured attributable site kWh.

- Value mode: Foreground record (`foreground_record`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per declared reference flow

- Basis kind: reference_flow

- Evidence kind: collected_record

- Collection protocol: `cp_site_electricity`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_site_electricity)
  - Upper: max(H_site_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for site_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)



###### Passenger transport by electric intercity rail (`rail_travel`)

Normalization applicability: Per 1 Item(s) completed management service; cohort assigned amounts divided by original Q once

Conditional on actual finance/tender/site/closeout rail journeys; other actual modes need distinct cards, not a rail proxy.

- Selected flow: Passenger transport by electric intercity rail

- Flow property / unit: Passenger transport / passenger*km

- Amount rule: q=sum(actual passengers times actual km times attributable share).

- Value mode: Foreground record (`foreground_record`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per declared reference flow

- Basis kind: reference_flow

- Evidence kind: collected_record

- Collection protocol: `cp_rail_travel`

- Sources: `ghg-product-2011`



###### Occupied hotel room-night service (`hotel_stay`)

Normalization applicability: Per 1 Item(s) completed management service; cohort assigned amounts divided by original Q once

Actual management travel accommodation; cancelled bookings are not occupied nights.

- Selected flow: Occupied hotel room-night service

- Flow property / unit: Occupied room time / room*night

- Amount rule: q=actual attributable occupied room*night.

- Value mode: Foreground record (`foreground_record`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per declared reference flow

- Basis kind: reference_flow

- Evidence kind: collected_record

- Collection protocol: `cp_hotel_stay`

- Sources: `ghg-product-2011`



### Process: Office/site shared resource and asset management (`shared_resources`)

#### Inputs

##### Product flows

###### Laptop computer manufacture (`laptop_draw`)

Normalization applicability: Per 1 Item(s) completed management service; cohort assigned amounts divided by original Q once

Eligible unexpanded native manufacturing draw only, not physical movement of a previously posted or carried laptop.

- Selected flow: Laptop computer manufacture

- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)

- Amount rule: q=D=R*d/C only in valid native branch; carried V posts directly once under allocation rules.

- Value mode: Foreground record (`foreground_record`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per declared reference flow

- Basis kind: reference_flow

- Evidence kind: collected_record

- Collection protocol: `cp_laptop_draw`

- Sources: `ghg-product-2011`



###### Uncoated woodfree printing paper (`paper_supply`)

Identity applicability: this UUID identifies the actual declared material on its native mass basis; it does not select a supplier process, empirical factor or geographical applicability. Verify actual grade, moisture state, specification, supplier S, delivery transport and packaging boundaries under the original protocols; use a separate atomic row or retain unresolved identity for an incompatible variant. This binding applies only to uncoated woodfree graphic paper confirmed by actual specification, never waste paper, packaging or a printed product. Preserve originally declared grammage (including 80 g/m2 where applicable), measured area, sheet count and mass; the UUID does not establish a particular grammage or finished cut-size specification.

Normalization applicability: Per 1 Item(s) completed management service; cohort assigned amounts divided by original Q once

Actual management printing; woodfree is chemical-pulp-based, not an assumed composition percentage.

- Selected flow: paper, woodfree, uncoated `58075527-56bb-4c6a-a78a-7d1a3f1db2da`

- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg

- Amount rule: q=eligible unexpanded manufacturing quantity consumed or irreversibly lost; posted movements call no supplier, carried vector posts once.

- Value mode: Foreground record (`foreground_record`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per declared reference flow

- Basis kind: reference_flow

- Evidence kind: collected_record

- Collection protocol: `cp_paper_supply`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_supply)
  - Upper: max(H_paper_supply)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_supply
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)



###### Municipal potable tap water (`drinking_water`)

Normalization applicability: Per 1 Item(s) completed management service; cohort assigned amounts divided by original Q once

Conditional on separately collected office or management-cabin supplied potable grade; do not duplicate hotel/provider water.

- Selected flow: Municipal potable tap water

- Flow property / unit: Volume / m3

- Amount rule: q=attributable metered potable m3.

- Value mode: Foreground record (`foreground_record`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per declared reference flow

- Basis kind: reference_flow

- Evidence kind: collected_record

- Collection protocol: `cp_drinking_water`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_drinking_water)
  - Upper: max(H_drinking_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for drinking_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)



###### Purchased district heating water-delivered heat (`district_heat`)

Normalization applicability: Per 1 Item(s) completed management service; cohort assigned amounts divided by original Q once

Conditional on actual metered purchased hot-water heat; physical heat-network conveyance boundary must match supplier.

- Selected flow: Purchased district heating water-delivered heat

- Flow property / unit: Energy / MJ

- Amount rule: q=attributable metered delivered MJ.

- Value mode: Foreground record (`foreground_record`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per declared reference flow

- Basis kind: reference_flow

- Evidence kind: collected_record

- Collection protocol: `cp_district_heat`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_district_heat)
  - Upper: max(H_district_heat)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for district_heat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)



### Process: Management waste custody and actual treatment (`waste_control`)

#### Inputs

##### Product flows

###### Mechanical repulping of sorted uncoated woodfree waste paper (`paper_pulping`)

Normalization applicability: Per 1 Item(s) completed management service; cohort assigned amounts divided by original Q once

Only with actual operator evidence: entry sorted accepted paper, pulping and screening through wet recovered pulp plus screen rejects; no default yield/credit, no downstream reject disposal included without evidence.

- Selected flow: Mechanical repulping of sorted uncoated woodfree waste paper

- Flow property / unit: Completed treatment input mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg

- Amount rule: q=actually completed compatible dry input kg; scenarios remain pending and replace matched estimates once.

- Value mode: Foreground record (`foreground_record`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per declared reference flow

- Basis kind: reference_flow

- Evidence kind: collected_record

- Collection protocol: `cp_paper_pulping`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_pulping)
  - Upper: max(H_paper_pulping)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_pulping
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)



#### Outputs

##### Waste flows

###### Discarded uncoated woodfree printing paper (`paper_waste`)

Normalization applicability: Per 1 Item(s) completed management service; cohort assigned amounts divided by original Q once

Generation output only: no supplier expansion; separate onsite, dispatched, received and completed compartments.

- Selected flow: Discarded uncoated woodfree printing paper

- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg

- Amount rule: q=actual generated kg assigned to original cohort; storage/dispatch do not prove completed treatment.

- Value mode: Foreground record (`foreground_record`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per declared reference flow

- Basis kind: reference_flow

- Evidence kind: collected_record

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



### Process: Handover and finite follow-up (`closeout`)

#### Inputs

##### Product flows

###### Alternating current (`closeout_electricity`)

Normalization applicability: Per 1 Item(s) completed management service; cohort assigned amounts divided by original Q once

Actual internal defect-log, handover and finite contractual follow-up work; event register itself is not an exchange.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`

- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ

- Amount rule: q=3.6 times attributable actual closeout kWh; retain pending resource estimates separately.

- Value mode: Foreground record (`foreground_record`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per declared reference flow

- Basis kind: reference_flow

- Evidence kind: collected_record

- Collection protocol: `cp_closeout_electricity`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_closeout_electricity)
  - Upper: max(H_closeout_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for closeout_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)



#### Outputs

##### Product flows

###### Construction project-management service for one qualified project (`managed_service`)

Normalization applicability: Per 1 Item(s) completed management service; cohort assigned amounts divided by original Q once

Completed contractual management output, not a claim that the physical project has an avoided impact or guaranteed success. Reference output is fixed 1 Item(s); normalize attributable cohort inventory by finite positive original Q once.

- Selected flow: Construction project-management service for one qualified project

- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)

- Amount rule: 1 Item(s)

- Value mode: Foreground record (`foreground_record`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per declared reference flow

- Basis kind: reference_flow

- Evidence kind: collected_record

- Collection protocol: `cp_managed_service`

- Sources: `ghg-product-2011`



## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_subdivide | Shared pools | First subdivide/meter direct tasks. For a positive shared native pool P use finite nonnegative causal drivers h_i for ALL beneficiaries, with finite positive H=sum h_i; assign P_i=P*h_i/H before expansion. Failed, aborted, rework, idle and reserved resources must reach documented responsible output cohorts; a zero-output intermediate is never a final sink. Unknown drivers are not zero; known P=0 bypasses division after validation. Fees/building area are not automatic drivers. | ghg-product-2011 |
| a_assets | Reusable manufacture | Before every branch validate finite nonnegative original N0, remaining native R, remaining phase capacity C and draw d, 0<=R<=N0, 0<=d<=C, reconciled original-stage histories and finite signed carried vector V. Each original manufacture portion is mutually exclusively finalized, eligible unexpanded native R, or expanded carried V; physical transfers of finalized/carried stock make zero manufacture supplier calls. Valid d=0 preserves R,V,C/history without division even C=0 and remaining burden. Positive d requires C>0. Native branch D=R*d/C, R_next=R-D; carried branch D_V=V*d/C, V_next=V-D_V with direct componentwise posting and no supplier call; both C_next=C-d. Known zero R/V bypasses division only after validation and still decrements capacity for positive use. Prospective evidenced revision changes C only, preserving N0, finalized history,R and every V component; it cannot erase remaining burden. Retirement allocates all remaining R/V to documented original responsible beneficiary cohorts, including idle/failure, before closure. No default lifetime or one-machine mass. |  |
| a_expand | Expansion and reporting | One operation: allocate native quantities to cohorts, expand only eligible upstream product/service INPUT q_native/S using finite positive compatible supplier S and its environmental vector, add direct elementary and already-expanded carried vectors once, then divide total cohort vector by original finite positive Q once. S is not V. Direct elementary emission and waste-generation OUTPUTS make zero supplier calls; actual specific treatment INPUT expands separately. Reference output remains one; per-reference displayed arithmetic is equivalent reporting, never another normalization. Same-scope bundled supplier resources cannot be added locally again. |  |
| a_stock | Stock and waste | Reconcile physical opening stock after historical physical consumption separately from manufacture already posted. Opening+receipts=use+irreversible loss+closing on the same grade/mass basis. Retain previously posted manufacture and carried vectors; do not manufacture again or omit unused irreversible loss. Waste generation stays with generating original Q. Use a common reporting period, original generating cohort and compatible mass basis: onsite closing=onsite opening+current generation-current dispatch; transit closing=transit opening+current dispatch-current operator receipt; operator pending closing=operator pending opening+current receipt-current actual completion. Record every other evidenced return, transfer or loss separately in its actual compartment; require finite nonnegative physical balances. Opening waste is not newly generated. The simplified pending=received-completed expression is valid only cumulatively from an explicitly zero-opening origin with matching periods and no unrecorded movements. No invented recycling credit; actual matched completion replaces scenario once or posts a versioned delta once, never actual+forecast together. No generic durable lifetime waste obligation. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Raw collection records retain unnormalized totals for each original cohort. The aggregation-rule column declares the final reporting basis; mandatory aggregation calculations in collection methods and all quantity, allocation, stock, asset and event rules still apply. First assign cohort-native quantities, expand only eligible supplier inputs, add direct and carried vectors, and normalize by that original cohort's finite positive Q once. Per-reference displays report this same normalization; never divide by Q again or treat a collected cohort total as a per-reference quantity.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_office_electricity | management | office_electricity | Measured/contract ledger | meter IDs, initial/final kWh, timestamps, occupied task-hours, all beneficiary hours, cloud exclusions, original Q | Read calibrated submeter; reconcile bill and allocate only residual unmetered office pool by evidenced occupied task-hours. Mandatory aggregation calculation: q=3.6 times attributable kWh; include failed and idle responsibility. | MJ | Each event and billing interval | Original cohort plus dated inherited and final settlement records | Named client project, provider and actual site | per declared reference flow | Retain original signed/meter records, calibration, full beneficiary reconciliation, supplier boundary/reference and uncertainty |
| cp_site_electricity | site_control | site_electricity | Measured/contract ledger | management circuit meter, interval kWh, cabin/device IDs, site dates, client reimbursements, contractor exclusions, cohort | Meter isolated management circuits; if integrating measured W and h use W*h/1000 kWh then times3.6 MJ; retain uncertainty and avoid bill duplicates. Mandatory aggregation calculation: q=3.6 times measured attributable site kWh. | MJ | Each event and billing interval | Original cohort plus dated inherited and final settlement records | Named client project, provider and actual site | per declared reference flow | Retain original signed/meter records, calibration, full beneficiary reconciliation, supplier boundary/reference and uncertainty |
| cp_cloud_compute | management | cloud_compute | Measured/contract ledger | provider, region, vCPU configuration, reserved/active vCPU-hours, account/project tags, billing interval, included storage/network/energy/hardware | Reconcile usage export with invoice and project tags; verify supplier reference configuration and reserve/idle inclusion. Mandatory aggregation calculation: q=attributable compatible vCPU*h, no second local server manufacture or supplier electricity. | vCPU*h | Each event and billing interval | Original cohort plus dated inherited and final settlement records | Named client project, provider and actual site | per declared reference flow | Retain original signed/meter records, calibration, full beneficiary reconciliation, supplier boundary/reference and uncertainty |
| cp_subcontract_management | management | subcontract_management | Measured/contract ledger | purchase contract, package scope/function, duration, quality, delivered count, acceptance date, provider resources included, original cohort | Match accepted subcontract package to scope and supplier denominator; prevent own staff or travel inclusion twice. Mandatory aggregation calculation: q=actual accepted compatible packages. | Item(s) | Each event and billing interval | Original cohort plus dated inherited and final settlement records | Named client project, provider and actual site | per declared reference flow | Retain original signed/meter records, calibration, full beneficiary reconciliation, supplier boundary/reference and uncertainty |
| cp_rail_travel | site_control | rail_travel | Measured/contract ledger | traveller, ticket used, route, rail traction, passenger count, actual km, shared trip purposes, cancellation, supplier inclusions | Check travelled ticket and route distance; split shared trip by documented causal purpose; cancellation fee alone is not passenger travel. Mandatory aggregation calculation: q=sum(actual passengers times actual km times attributable share). | passenger*km | Each event and billing interval | Original cohort plus dated inherited and final settlement records | Named client project, provider and actual site | per declared reference flow | Retain original signed/meter records, calibration, full beneficiary reconciliation, supplier boundary/reference and uncertainty |
| cp_hotel_stay | site_control | hotel_stay | Measured/contract ledger | hotel, dates, occupied rooms and nights, guest sharing, supplier included energy/water/laundry, cancellations, project tags | Reconcile check-in/out and invoice; any separately evidenced reserved-capacity standby needs its own boundary/card. Mandatory aggregation calculation: q=actual attributable occupied room*night. | room*night | Each event and billing interval | Original cohort plus dated inherited and final settlement records | Named client project, provider and actual site | per declared reference flow | Retain original signed/meter records, calibration, full beneficiary reconciliation, supplier boundary/reference and uncertainty |
| cp_laptop_draw | shared_resources | laptop_draw | Measured/contract ledger | asset ID, configuration/mass when supplier requires, original N0, finalized original-stage portions, remaining R, signed V, C, d, phase dates, beneficiaries, revisions, retirement owner | Audit original manufacture ledger and measured use-hours; distinguish native versus carried branches and preserve histories through prospective capacity revisions. Mandatory aggregation calculation: q=D=R*d/C only in valid native branch; carried V posts directly once under allocation rules. | Item(s) | Each event and billing interval | Original cohort plus dated inherited and final settlement records | Named client project, provider and actual site | per declared reference flow | Retain original signed/meter records, calibration, full beneficiary reconciliation, supplier boundary/reference and uncertainty |
| cp_paper_supply | shared_resources | paper_supply | Measured/contract ledger | paper grade, purchases kg, opening physical stock, previously consumed kg, manufacture posted/carried/unexpanded portions, sheet area/gsm/count, closing stock, losses, cohort | Weigh stock and print/loss batches; convert count*area*g/m2/1000 only from actual grade records; reconcile physical stock separately from manufacturing burden. Mandatory aggregation calculation: q=eligible unexpanded manufacturing quantity consumed or irreversibly lost; posted movements call no supplier, carried vector posts once. | kg | Each event and billing interval | Original cohort plus dated inherited and final settlement records | Named client project, provider and actual site | per declared reference flow | Retain original signed/meter records, calibration, full beneficiary reconciliation, supplier boundary/reference and uncertainty |
| cp_drinking_water | shared_resources | drinking_water | Measured/contract ledger | water grade, calibrated water meter, start/end m3, dates, all occupants, leaks, potable network delivery boundary, hotel exclusions | Read water meter and reconcile supplier bill, allocate remaining shared consumption by evidenced use/occupancy. Mandatory aggregation calculation: q=attributable metered potable m3. | m3 | Each event and billing interval | Original cohort plus dated inherited and final settlement records | Named client project, provider and actual site | per declared reference flow | Retain original signed/meter records, calibration, full beneficiary reconciliation, supplier boundary/reference and uncertainty |
| cp_district_heat | shared_resources | district_heat | Measured/contract ledger | heat meter MJ, building/cabin zones, interval, temperature/flow calibration, weather, all beneficiary occupancy, supplier generation/conveyance inclusions | Collect heat-meter bill; subtract separable nonmanagement uses; no assumed heat loss factor. Mandatory aggregation calculation: q=attributable metered delivered MJ. | MJ | Each event and billing interval | Original cohort plus dated inherited and final settlement records | Named client project, provider and actual site | per declared reference flow | Retain original signed/meter records, calibration, full beneficiary reconciliation, supplier boundary/reference and uncertainty |
| cp_paper_waste | waste_control | paper_waste | Measured/contract ledger | paper waste batch, original generating cohort/Q, current generated kg, onsite opening/closing, transit opening/closing, operator pending opening/closing, current dispatch kg, current operator receipt kg, current actual completion kg, paired returns/transfers, losses and unresolved fates, rejects, destination, common reporting dates | Weigh generation and dispatch, match custody receipts and operator completion independently; old waste keeps original Q. Mandatory aggregation calculation: q=actual generated kg assigned to original cohort; storage/dispatch do not prove completed treatment. | kg | Each event and billing interval | Original cohort plus dated inherited and final settlement records | Named client project, provider and actual site | per declared reference flow | Retain original signed/meter records, calibration, full beneficiary reconciliation, supplier boundary/reference and uncertainty |
| cp_paper_pulping | waste_control | paper_pulping | Measured/contract ledger | original waste batch/Q, operator technology, completion record, completed dry input kg, moisture basis, wet pulp kg/solids, rejects kg, water transfer, pending kg, supplier completed-input S, versions | Verify technology and completion certificate, reconcile dry solids and gross water separately; custody receipt is insufficient and other routes require separate cards. Mandatory aggregation calculation: q=actually completed compatible dry input kg; scenarios remain pending and replace matched estimates once. | kg | Each event and billing interval | Original cohort plus dated inherited and final settlement records | Named client project, provider and actual site | per declared reference flow | Retain original signed/meter records, calibration, full beneficiary reconciliation, supplier boundary/reference and uncertainty |
| cp_closeout_electricity | closeout | closeout_electricity | Measured/contract ledger | duty/event ID, original cohort/Q, promised end date, staff task-hours, device measured W/h or meter kWh, resource row links, actual/pending version, settlement ID | Use time sheets plus actual device/submeter records; subtract overlap with office/site electricity; link other actual follow-up resources to their own rows. Mandatory aggregation calculation: q=3.6 times attributable actual closeout kWh; retain pending resource estimates separately. | MJ | Each event and billing interval | Original cohort plus dated inherited and final settlement records | Named client project, provider and actual site | per declared reference flow | Retain original signed/meter records, calibration, full beneficiary reconciliation, supplier boundary/reference and uncertainty |
| cp_managed_service | closeout | managed_service | Measured/contract ledger | project/contract ID, client mandate, included functions, phase dates, acceptance evidence, original Q, failure/rework responsibility, closeout duties/end dates | Count only compatible documented completed management packages, retain failures and finite obligations under their responsible output cohorts. | Item(s) | Each event and billing interval | Original cohort plus dated inherited and final settlement records | Named client project, provider and actual site | 1 Item(s) | Retain original signed/meter records, calibration, full beneficiary reconciliation, supplier boundary/reference and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_normalize | All inventory | Use a_expand: cohort-native allocation → eligible supplier expansion → add direct/carried vectors → divide original Q once; input units remain distinct. | Native records; h_i/H; compatible S/vector; Q | Per 1 Item(s) inventory/vector |  |
| c_electricity | Electricity rows | kWh=(end-start) or sum(W*h/1000), then MJ=3.6*kWh. A non-unit supplier with S=36 MJ receives q/36 calls; never divide energy by staff-hours as reference output. | Disjoint meter/power-time and shares | Cohort electricity MJ |  |
| c_events | Finite internal follow-up | Bind actual resources to original Q via duty ID; keep pending estimates by version. Replace matched estimate or post actual-minus-estimate once. No manufactured purchased support count. | Duty/resource links; actual/pending versions; end date | Settled duty and explicit pending scope |  |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | All rows | Verify exact flow/property/group and localized identity; a unit match is insufficient. Unsupported UUIDs stay blank. | Full official objects and original integrity chain |
| dq_complete | Each functional stratum | Reconcile client, provider and own resources; record any actual chemistry/species/treatment gap rather than zero. Staff-hours are drivers, not purchased service identity. | Contracts, site diaries, resource and obligation ledgers |
| dq_versions | Assets, stock, duties and treatment | Preserve original dates, Q, finalized histories, compartments and signed vectors. Unknowns remain explicit with sensitivity; no universal source intensity or lifetime. | Versioned reconciliations and primary evidence |

### Synthetic worked example — arithmetic only

Synthetic compatible management cohort A has original Q=2 Item(s), two equivalent project mandates; failed/rework/idle tasks have documented responsibility to A, not a zero-output sink. Office electricity pool=100 kWh, all beneficiaries A/B have causal hours60/40: A60+B40=100 kWh. Site A20 kWh; internal finite handover duty e1 initially pending8 kWh and e2 pending4 kWh. Partial state e1 actual6 replaces8 once; e2 remains4 pending, giving A actual86 kWh=309.6 MJ and pending14.4 MJ separately (not completed). Final e2 actual5 replaces4; actual A=60+20+6+5=91 kWh=327.6 MJ, pending0, B40 kWh; total actual131 kWh=100+20+6+5. e1/e2 actual time sheets 3h/2h link their measured6/5 kWh, resource row closeout_electricity and original A/Q=2; no subcontract support is invented. With compatible supplier S=36 MJ and vector18 kg fossil CO2 to air per S, A calls9.1, yielding163.8 kg, then /Q=81.9 kg per service. Partial actual calls8.6 yield154.8 kg (/2=77.4), while pending scope is reported separately. This supplier component is synthetic, not a direct emission measurement or factor.

Synthetic native laptop lot N0=10 Item(s): finalized history4, unexpanded R=6, C=600 h. A draw120 and B180 from the same phase allocate1.2 and1.8, leaving R3,C300; history4+1.2+1.8+3=10. An evidenced revision C300→200 preserves N0=10, history7 and R3; subsequent A50/B50 h draw0.75 each, leaving R1.5,C100. Retirement allocates remaining1.5 to responsible A/B0.75 each: total A2.7+B3.3+previous4=10. At compatible manufacture supplier S=2 Item(s), A2.7 invokes1.35, not2.7 calls; already posted history4 is never erased or remanufactured. A separate carried lot has original physical N0=2, finalized1 and remaining physical1 with V=(12,-2) U, C100h; U is a declared abstract synthetic environmental component unit, both components signed and separately conserved. A25/B25 h draw vectors(3,-0.5) each, remaining(6,-1),C50. Revision C50→40 preserves V(6,-1), N0 and history; A10/B10 draw(1.5,-0.25) each, remaining(3,-0.5),C20. Retirement splits remaining equally: final A(6,-1)+B(6,-1)=(12,-2); physical stock transfer creates no new manufacture call. Each vector is divided by its original cohort Q only in final reporting. Valid d=0,C=0 with R3 preserves state; d>0 at C0 blocks pending evidenced capacity revision or retirement.

Synthetic paper original purchase10 kg: historically physically consumed2 kg, leaving opening physical8 kg, all manufacture previously posted. A uses3 kg, irreversibly loses1 kg into the same measured paper-waste stream, closing4 kg: 8=3+1+4; original10=historical2+A4+closing4. No new manufacture calls; any carried burden would post separately once. Waste generated4 kg, dispatched3, received3, completed2: onsite1=4-3, in-transit0=3-3, operator pending1=3-2; total4=onsite1+pending1+completed2. Actual compatible repulping S=5 kg completed dry input gives0.4 calls for2 kg; assumed pending estimate2 kg is not added. Final dispatch/receipt/completion each reach4, onsite0 and pending0, final calls0.8; replace forecast2 kg for matched pending with actual2 once. On a dry-solids basis actual synthetic operator output is3.6 kg pulp solids plus0.4 kg screen rejects=4 kg input; water transfers are a separate measured gross balance. Screen-reject downstream fate and actual technology evidence remain explicit gaps in this arithmetic example; no claim of environmental completeness, yield default or avoided virgin paper. No air emission is inferred from a stock loss.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_reference | Reference and bilateral data | Require all nine qualifiers, compatible original Q>0 and fixed reference output1; align all process/row/rule/protocol IDs and unit conversions. Missing service UUID is a declared identity gap, not a count-supported identity. |  |
| v_conservation | Every asset/pool/stock row | Enforce a_subdivide/a_assets/a_stock including finite states before zero branches, C-only revisions, all failed/idle beneficiaries, no new manufacture for posted/carried transfers, and explicit retirement residual responsibility. Negative/nonfinite/unknown physical counts cannot pass; signed vectors need componentwise conservation. |  |
| v_scope | Completeness and final settlement | Reconcile every actual management function and client-paid resource, native supplier compatibility and one normalization. Require original-cohort finite duty resource links, disjoint actual/pending versions, onsite/in-transit/operator-pending balances and completed-input treatment evidence. Unknown routes, species/fates and unresolved UUID/support fields remain gaps; waste generation makes no supplier call. Report measured, modelled, skipped and uncertain scope separately. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Supply one compatible qualified construction management service to a separately scoped client study |
| allowed_use | Disclosed attributional service resource inventory with explicit inherited burdens and settled/pending scope |
| excluded_use | Automatic whole construction/operation inventory, success/avoided-impact claims, unqualified contract comparisons, assumed service-flow identity |
| required_metadata | client mandate and authority; project type and size; included functions and interfaces; site and geography; start/end and finite closeout dates; quality and acceptance; original cohort and Q; failure/rework and pending duties; supplier inclusions and exclusions |
| required_quality_disclosure | Source dates, primary coverage, allocation drivers, supplier boundaries/S, asset and stock histories, treatment completion, pending duties, gaps and uncertainty |
| update_trigger | Material mandate, function, site, supplier, technology, quality, capacity evidence, settlement or original-record correction |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD, CPC3.0 explanatory notes,30June2025, complete PDF pages419–428; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Category identity, parent/neighbor boundaries only; no LCA coefficients, asset lives or recipes |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), PDF pages30,33,38,44,64–65; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General service magnitude/duration/quality, disclosed boundary/exclusions and subdivision/physical-relationship allocation principles only. Detailed inventory, stock/asset/event conservation and treatment rules are authored candidate policy, not source-specific quantitative evidence or an assertion of whole-standard compliance. |
