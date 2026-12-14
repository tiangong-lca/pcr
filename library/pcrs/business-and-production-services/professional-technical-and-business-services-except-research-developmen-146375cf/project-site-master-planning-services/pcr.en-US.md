---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.project-site-master-planning-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Project site master planning services

## 1. Scope and Applicability

This PCR covers the full cross-provider category of construction-site plans locating buildings, roads, parking and other features, across residential, non-residential and recreational/open-space projects. Provider brand, site size and planning technology do not define category identity. Distinguish each stratum and actual contract scope; a plan for a recreational/open-space site need not be a building architectural commission. `un-cpc3-2025` establishes this classification meaning, including parent 8322 and adjacent 8321/8323 boundaries. It is not current legal permission.

The reference is the planning service, not the proposed buildings or hectares of land. Inventory actual investigation, coordination, alternatives, modelling, review, issue and finite contracted follow-up/retention resources. A digital-only route may have no printing; a purchased survey route must not duplicate provider-included instruments and energy. The authored collection/ledger choices below are candidate methodology requiring study evidence; the cited historical GHG standard supports only general functional definition, boundary disclosure and allocation principles, not these particular resource rates or a universal all-impact certification. No default service mass, consumption rate, lifetime, yield or emission factor is supplied.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.project-site-master-planning-services |
| classification_refs | CPC 3.0:83223 |
| covered_products | Cross-provider site master plans locating proposed buildings, roads, parking lots and other features for residential, non-residential, and recreational/open-space projects. |
| excluded_products | Whole-building architectural design, comprehensive urban or rural regional plans, standalone landscape architecture, construction execution, and client construction/operation inventories as automatic consultant exchanges. Split bundled contracts by actual responsibility. |
| representative_product | One specified accepted construction-site master planning commission; an illustrative commission is not a category limit. |
| production_route | Brief and scope agreement; existing information and site investigation; spatial alternatives and coordination; proposed site master plan; review and issue; finite contracted follow-up, retention and resource/waste settlement. Actual supplier and own-account routes are distinguished. |
| market_state | Professional planning service supplied to a client, with documented deliverables and acceptance; planning horizon is a qualifier, not an inventory lifetime denominator. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Locate proposed buildings, roads, parking and other site features through an agreed site master plan. |
| How much | One specified accepted planning commission; 1 Item(s). |
| How well | Meet documented brief, site extent, scale/accuracy, coordination and acceptance criteria; not a guarantee of construction approval or environmental benefit. |
| How long or cycle | From defined commission start to acceptance plus explicitly finite follow-up and retention dates; planning horizon disclosed separately. |
| reference_flow_link | site_plan |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Project site master planning service, specified accepted commission |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | site ID and polygon/area; residential/non-residential/recreation-open-space stratum; included buildings/roads/parking/other features; brief and exclusions; new/existing site condition; planning stage/drawing scale/accuracy; provider/region/date; acceptance and revision scope; own versus purchased survey/model/printing resources; finite follow-up and retention start/end; allocation population and original Q; actual/pending waste routes and source boundaries |

Declare every qualifier in the foreground package. The service flow UUID is unresolved; count property/unit support does not identify the service.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| commission_basis | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference output is 1 Item(s); aggregate accepted commissions Q only after unit compatibility. All native inventory rows are per reference flow, with allocation and division by original Q once. |
| electricity_conversion | design_power; print_power; follow_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Meter kWh*3.6=MJ. Measured W*h/1000 gives kWh, not MJ; then multiply 3.6. Preserve supply boundaries; no electricity factor is inferred. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Agreed site brief with source site information, existing constraints and responsibility split; include upstream eligible input production or carried burden. |
| starting_condition_role | Service study boundary declaration, not a burden-free reset of stock/assets/history. |
| product_classification_scope | All residential/non-residential/recreational-open-space site master planning strata; CPC context only. |
| recursive_input_rule | Purchased same-category planning is an input only for the actual distinct contracted subtask, matched scope and supplier S; remove own duplicated work. Never recurse indefinitely or treat input as a second reference output. |
| upstream_dataset_requirement | Verify actual flow, provider configuration/region/date, finite positive native S and included stages; reject incompatible provider references; retain missing supply gaps. |
| disclosure | Report actual versus scenario, exclusions, all-impact gaps, asset/stock origins, finite duties, allocation and client-study separation. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_scope | all service processes | Include actual resources under the planning provider's contractual responsibility from brief through accepted delivery and finite agreed duties; inventory strata cover all three project types. Actual site ecology/traffic/survey/model work is included when contracted. Client land area alone is neither material consumption nor delivered output quantity. | `un-cpc3-2025` |
| b_client | client intervention and suppliers | Separate consultant service footprint from the client construction/operation study. A separate study uses its own goal/scope-appropriate method; avoided-impact or intervention claims require a justified counterfactual/consequence assessment. Do not subtract hypothetical future building or traffic savings. Purchased survey/cloud/transport includes only compatible supplier boundaries; do not repeat their included operation or assets. | `ghg-product-2011` |
| b_complete | all actual routes | Candidate rows are conditional atomic examples, never a closed universal bill of materials. Reconcile work orders, meters, stock/asset/event registers and invoices. Add separate actual fuel, chemical, refrigerant, component, travel, model-material, water/wastewater and waste-route cards when present; unknown is a gap, not zero. Direct elementary outputs require species, compartment and measured/model basis and never supplier expansion; no direct CO2 is inferred from purchased electricity. | `ghg-product-2011` |
| b_treatment | paper_waste; paper_sorting | Preserve generation, storage, dispatch, receipt and actual completion as distinct states. Dry sorting/baling is a conditional pre-treatment only, including weighing/inspection, dry mechanical separation and baling; no pulping, transport or final reject disposal unless matching supplier evidence explicitly includes it. Require bale/reject destinations and separate downstream routes or retain gaps. No assumed yields or credits. | `ghg-product-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_site | Site investigation and travel | conditional | Contracted own or purchased investigation; actual visits only | foreground service stage | per reference flow |
| p_design | Site master planning and coordination | required | Applicable planning tasks and shared consultant operation | foreground service stage | per reference flow |
| p_print | Physical plan production | conditional | Only when actual physical drawings are produced | foreground service stage | per reference flow |
| p_follow | Finite internal follow-up and retention | conditional | Explicit finite contractual obligations, actual or separately pending | foreground service stage | per reference flow |
| p_close | Waste route accounting | conditional | Actual waste generation and route evidence; no assumed final recycling | foreground service stage | per reference flow |
| p_delivery | Accepted planning commission | required | Signed acceptance of the specified site master plan | foreground service stage | per reference flow |

### Process: Site investigation and travel (`p_site`)

#### Inputs

##### Product flows

###### Topographic survey of one specified construction site (`topographic_survey`)

Reconcile signed survey acceptance to provider activity records and georeferenced deliverables; a fee or site area alone is not a campaign count.

- Selected flow: Topographic survey of one specified construction site
- Flow property / unit: Number of items / Item(s)
- Amount rule: Accepted subcontracted survey campaigns allocated to the cohort / Q; a campaign has the specified area, accuracy, coordinate system and deliverables. Exclude work separately recorded as own surveying.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_topographic_survey`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_topographic_survey)
  - Upper: max(H_topographic_survey)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for topographic_survey
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Passenger transport by intercity electric railway (`rail_travel`)

Use travelled tickets and itinerary evidence, excluding cancellations; reconcile shared journeys against all beneficiaries before expansion.

- Selected flow: Passenger transport by intercity electric railway
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Sum actual passengers multiplied by travelled route kilometres assigned to site visits and client meetings / Q. This card covers electric intercity rail only.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rail_travel`
- Sources: `ghg-product-2011`

###### Occupied standard hotel room-night (`occupied_room`)

Reconcile hotel folio with actual occupancy; identify separately evidenced reserved standby resources using a different compatible card if relevant.

- Selected flow: Occupied standard hotel room-night
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual occupied standard room-nights for consultant site work / Q; one item is one occupied room for one night with declared inclusions and occupancy. No automatic room-night for a cancelled booking.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_occupied_room`
- Sources: `ghg-product-2011`

###### Survey-grade GNSS receiver, complete declared configuration (`gnss_manufacture`)

Use acquisition/component records and receiver use logs; reconstruct original manufacture history without resetting at study start; reconcile asset_ledger and avoid subcontract survey inclusion overlap.

Mandatory quantity derivation and state restrictions: Only unexpanded eligible manufacturing equivalent R*d/C assigned to own site surveys / Q under asset_ledger. Previously posted or carried manufacture means zero new supplier calls; carried vector is posted directly once.

- Selected flow: Survey-grade GNSS receiver, complete declared configuration
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_gnss_manufacture`
- Sources: `ghg-product-2011`

### Process: Site master planning and coordination (`p_design`)

#### Inputs

##### Product flows

###### Alternating current (`design_power`)

Use calibrated submeter interval readings; if power-time integration is used retain measured W and h, calculate W*h/1000 kWh, then multiply 3.6 MJ/kWh; reconcile the parent meter.

Mandatory quantity derivation and state restrictions: Allocated measured design/coordination electricity, converted from kWh by multiplying 3.6, / Q; exclude separately metered printing and follow-up power. Apply native_expand only after allocation.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_design_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_design_power)
  - Upper: max(H_design_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for design_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### District hot-water heat delivered at the consultant building heat meter (`district_heat`)

Read calibrated heat meters and supplier delivery statements; convert GJ*1000 or kWh_th*3.6 to MJ; heat energy is not a consulting-service activity count.

- Selected flow: District hot-water heat delivered at the consultant building heat meter
- Flow property / unit: Energy / MJ
- Amount rule: Allocated metered delivered heat / Q where purchased hot-water heating is used; supplier must match physical heat-network conveyance/distribution scope and meter location, with no invented loss factor.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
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

###### Municipally supplied potable tap water (`drinking_water`)

Use a calibrated water meter and potable utility records; reconcile leakage and all beneficiaries; missing actual sewer/treatment route remains a separate wastewater card gap.

- Selected flow: Municipally supplied potable tap water
- Flow property / unit: Volume / m3
- Amount rule: Metered potable tap-water volume attributable to consultant operation / Q; distinguish potable supply from process/reclaimed water and wastewater outputs.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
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

###### Desktop computer, complete declared configuration (`desktop_manufacture`)

Reconcile procurement specification, historic manufacturer burden postings and logged component-matched use; no assumed machine mass or generic lifetime; preserve asset_ledger original histories.

Mandatory quantity derivation and state restrictions: Unexpanded eligible manufacture equivalent R*d/C / Q only; include actual planning, rework, finite follow-up and assigned idle burdens in asset_ledger; operating electricity is separate.

- Selected flow: Desktop computer, complete declared configuration
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_desktop_manufacture`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_desktop_manufacture)
  - Upper: max(H_desktop_manufacture)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for desktop_manufacture
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### CPU virtual-machine computing service, declared configuration (`cloud_compute`)

Reconcile provider usage exports to actual model/simulation jobs including failed jobs with assigned responsibility; distinguish instance-hour from CPU-hour and storage service.

- Selected flow: CPU virtual-machine computing service, declared configuration
- Flow property / unit: Time / h
- Amount rule: Actual compatible virtual-machine instance-hours allocated to site planning / Q; declare vCPU, memory and included storage/network; do not also record provider-included electricity or hardware manufacture.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_cloud_compute`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cloud_compute)
  - Upper: max(H_cloud_compute)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for cloud_compute
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Physical plan production (`p_print`)

#### Inputs

##### Product flows

###### Uncoated woodfree printing paper, chemical-pulp-based, declared grade (`paper_input`)

Weigh or verify sheet count*area*measured grammage with unit conversion; reconcile stock_ledger by lot; woodfree means chemical-pulp-based, not a default zero-mechanical-pulp composition.

Mandatory quantity derivation and state restrictions: Eligible unexpanded paper manufacture consumed or irreversibly lost for this cohort / Q under stock_ledger; already-posted physical issues call no manufacture supplier; carried vector is posted once directly.

- Selected flow: Uncoated woodfree printing paper, chemical-pulp-based, declared grade
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper_input`
- Sources: `ghg-product-2011`

###### Black electrophotographic toner powder, declared formulation (`black_toner`)

Use supplier powder fill records and calibrated cartridge mass balance; keep hardware separate and require exact actual waste chemistry/route cards when waste exists; imbalance is not an air emission.

- Selected flow: Black electrophotographic toner powder, declared formulation
- Flow property / unit: Mass / kg
- Amount rule: Actual net black toner powder depletion allocated to this cohort / Q; separate cartridge hardware, recovered toner, unused stock loss and powder waste. No generic colour-ink proxy.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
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

###### Alternating current (`print_power`)

Use a calibrated plug meter including evidenced standby allocation; reconcile draft/failed/accepted jobs and exclude energy already included in an outsourced printing service.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Printer measured electricity attributable to all draft, failed and accepted printing / Q after overlap deduction, kWh*3.6 MJ/kWh.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_print_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_print_power)
  - Upper: max(H_print_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for print_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Segregated uncoated printing-paper waste (`paper_waste`)

Weigh segregated paper waste on calibrated scales at generation; conserve custody stages with paired IDs and preserve original responsibility, not the current waste-dispatch cohort.

- Selected flow: Segregated uncoated printing-paper waste
- Flow property / unit: Mass / kg
- Amount rule: Generated compatible paper waste mass assigned to original cohort / original Q, including print spoilage and irreversible unused stock loss. Zero supplier calls for this output; no recycling credit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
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

### Process: Finite internal follow-up and retention (`p_follow`)

#### Inputs

##### Product flows

###### Alternating current (`follow_power`)

Link event register to actual performing workstation logs and calibrated power records; allocate shared sessions and preserve pending versus completed status; asset draw also reaches its original asset protocol.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual internal clarification/correction electricity linked to finite event IDs / original Q, converted kWh*3.6, replacing matched scenarios once; internal labour is not purchased support-session activity.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_follow_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_follow_power)
  - Upper: max(H_follow_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for follow_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Managed digital file storage, declared redundancy and region (`archive_storage`)

Use provider daily usage and retention policy records; integrate with declared day/month convention; no automatic perpetual IP-original lifetime amortization or client asset lifetime.

- Selected flow: Managed digital file storage, declared redundancy and region
- Flow property / unit: Storage duration / GB-month
- Amount rule: Actual attributable stored GB integrated over the finite contractual retention months / original Q; document GB definition, calendar proration, replicas and supplier inclusions; replace future forecast with actual once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_archive_storage`
- Sources: `ghg-product-2011`

### Process: Waste route accounting (`p_close`)

#### Inputs

##### Product flows

###### Dry mechanical sorting and baling of segregated uncoated printing-paper waste (`paper_sorting`)

Reconcile operator completed-batch weighing and dry sorting/baling production records; entry is compatible waste at sorting line, exit is baled paper and segregated rejects; transport, downstream pulping/reject disposal are excluded unless explicitly included in a matching supplier. Require separate evidenced routes or disclose gaps; no assumed yield or avoided-production credit.

- Selected flow: Dry mechanical sorting and baling of segregated uncoated printing-paper waste
- Flow property / unit: Mass of completed input / kg
- Amount rule: Only mass for which the specified dry sorting and baling operation is actually completed / original generating Q; match completed-input supplier S. Receipt alone gives no completed quantity. This is pre-treatment, not proof of downstream recycling completion.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper_sorting`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_sorting)
  - Upper: max(H_paper_sorting)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_sorting
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Accepted planning commission (`p_delivery`)

#### Outputs

##### Product flows

###### Project site master planning service, specified accepted commission (`site_plan`)

Use signed contract, plan issue register and acceptance evidence; define Q as finite positive count of the identical documented commission unit in the original cohort; drawing revisions are not extra outputs.

Reference-output qualifications: 1 Item(s) per reference flow. One item is one accepted commission with specified site, plans, quality, phase scope and finite follow-up/retention; not each drawing sheet or hectare.

- Selected flow: Project site master planning service, specified accepted commission
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_site_plan`
- Sources: `un-cpc3-2025`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

Apply these authored ledger conventions after reviewing evidence; `ghg-product-2011` supports the hierarchy and disclosure only. No automatic credits for drawings, data originals, land value, sorted paper or forecast client savings. Define genuine co-functions before any justified allocation; contract deliverables and drawing versions are not automatically extra co-products.

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_responsibility | all inventory rows | Subdivide and directly assign first. For an inseparable positive pool P use finite nonnegative evidenced drivers w_j over every beneficiary, with D=sum(w_j)>0; share_j=P*w_j/D. Reconcile shares to P. Known zero pool bypasses division only after invalid-state checks; unknown/negative/nonfinite physical inputs block. Failed, cancelled, rework and idle accounts must terminate at responsible actual output cohorts (with their Q), or remain an explicit unresolved allocation gap. They cannot be a zero-output final sink. Floor area, fee or time is not an automatic proxy; justify causal compatibility and sensitivity if used. | `ghg-product-2011` |
| a_stock | paper_input; black_toner | stock_ledger preserves original lot N0, prior consumption/loss, physical remaining R and original manufacturing stage portions. Each manufacture portion is exclusively finalized, eligible unexpanded native, or expanded carried vector. Validate finite N0>=0 and 0<=R<=N0 plus full physical balance before zero bypass. Allocate current consumption and irreversible unused loss to original responsible cohorts; never omit unused loss or repeat previously finalized manufacture. Eligible unexpanded native manufacture calls its compatible supplier once; finalized/carried physical movements are nonexpandable. Carried signed finite vector is posted directly once with its original unit and components; no second supplier. Closing physical stock and manufacture responsibility reconcile separately. Unused supplier returns and outward reallocations use the complete transfer ledger, not actual consumption/loss. Local closing R denotes this lot's holdings inside the declared control volume; separately trace external holdings and their manufacturing balances with evidence instead of discarding them. | `ghg-product-2011` |
| a_asset | gnss_manufacture; desktop_manufacture | asset_ledger retains original N0, manufacturer boundary, prior postings, remaining native eligible R or carried vector V, phase starting remaining capacity C and draw d. Validate finite nonnegative N0,R,C,d; 0<=R<=N0; d<=C, before zero bypass. Nonzero draw requires C>0. For a valid zero remaining burden (R=0 or all V components zero), post zero burden without division; physical d still obeys 0<=d<=C. Unknown is never a zero bypass. Eligible native draw R*d/C and carried draw V*d/C are mutually exclusive for the same manufacture portion; finite signed vector components conserve independently. Decrement remaining capacity and burden after each draw. Include all beneficiaries, actual failed/rework/idle responsibilities, previous cohorts and finite follow-up. Evidence may revise only prospective remaining C while conserving remaining burden/history. C=0 with burden remaining blocks drawing until evidenced prospective revision or retirement settlement. Retirement residual is assigned once to evidenced original beneficiaries and their Q, or is a gap; do not erase it or assign an arbitrary lifetime. | `ghg-product-2011` |
| a_events | follow_power; archive_storage; paper_sorting | Finite follow-up/retention/treatment are event obligations, not generic durable asset-lifetime fractions. Nonexchange event register binds original cohort and finite positive original Q, duty/route, due date, actual performing resource rows, actual/pending/scenario versions and prior postings. Actual completion replaces matched forecast or posts a versioned delta once. Historical waste retains generating Q even when treated now; current operational treatment acquires no automatic lifetime share. Never substitute purchased support sessions for internal work. | `ghg-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_topographic_survey | p_site | Topographic survey of one specified construction site | primary activity and reconciliation record | site polygon; survey extent and accuracy; instrument/method; coordinate system; campaign ID; provider; accepted deliverables; campaign count; S and supplier boundary; own-work exclusion; cohort Q | Reconcile signed survey acceptance to provider activity records and georeferenced deliverables; a fee or site area alone is not a campaign count. | Item(s) | each event/lot/meter interval | whole original cohort plus finite pending duties and original histories | actual consultant site/provider boundary declared | per reference flow | Retain signed primary records, calibrated measurements, exact supplier basis, original history and reconciliation/version evidence. |
| cp_rail_travel | p_site | Passenger transport by intercity electric railway | primary activity and reconciliation record | event ID; origin/destination; rail mode; journey date; passengers; actual route km; cancelled/refunded tickets; shared-trip purpose and driver; provider S; cohort Q | Use travelled tickets and itinerary evidence, excluding cancellations; reconcile shared journeys against all beneficiaries before expansion. | passenger-km | each event/lot/meter interval | whole original cohort plus finite pending duties and original histories | actual consultant site/provider boundary declared | per reference flow | Retain signed primary records, calibrated measurements, exact supplier basis, original history and reconciliation/version evidence. |
| cp_occupied_room | p_site | Occupied standard hotel room-night | primary activity and reconciliation record | guest roster; check-in/out; occupied room count; actual nights; room class; meals/laundry/heating inclusions; cancellation record; supplier S; cohort Q | Reconcile hotel folio with actual occupancy; identify separately evidenced reserved standby resources using a different compatible card if relevant. | Item(s) | each event/lot/meter interval | whole original cohort plus finite pending duties and original histories | actual consultant site/provider boundary declared | per reference flow | Retain signed primary records, calibrated measurements, exact supplier basis, original history and reconciliation/version evidence. |
| cp_gnss_manufacture | p_site | Survey-grade GNSS receiver, complete declared configuration | primary activity and reconciliation record | asset serial; receiver/antenna/controller/battery included components; original N0; original manufacture portions and postings; remaining R or vector V; phase C; draw d in receiver-hours; all past/current/future beneficiaries; failed/idle responsibility; phase revisions; retirement; supplier S; cohort Q | Use acquisition/component records and receiver use logs; reconstruct original manufacture history without resetting at study start; reconcile asset_ledger and avoid subcontract survey inclusion overlap. | Item(s) | each event/lot/meter interval | whole original cohort plus finite pending duties and original histories | actual consultant site/provider boundary declared | per reference flow | Retain signed primary records, calibrated measurements, exact supplier basis, original history and reconciliation/version evidence. |
| cp_design_power | p_design | Alternating current | primary activity and reconciliation record | meter ID; start/end kWh; dates; design work logs; workstation/server/socket boundary; shared interval; all-cohort driver values; printer/follow-up overlap; supply region/voltage; supplier S; cohort Q | Use calibrated submeter interval readings; if power-time integration is used retain measured W and h, calculate W*h/1000 kWh, then multiply 3.6 MJ/kWh; reconcile the parent meter. | MJ | each event/lot/meter interval | whole original cohort plus finite pending duties and original histories | actual consultant site/provider boundary declared | per reference flow | Retain signed primary records, calibrated measurements, exact supplier basis, original history and reconciliation/version evidence. |
| cp_district_heat | p_design | District hot-water heat delivered at the consultant building heat meter | primary activity and reconciliation record | heat meter ID; interval GJ/kWh_th/MJ; source units; building heated zone; delivery/return scope; physical distribution inclusions; cohort occupancy-hours and all beneficiaries; supplier S; Q | Read calibrated heat meters and supplier delivery statements; convert GJ*1000 or kWh_th*3.6 to MJ; heat energy is not a consulting-service activity count. | MJ | each event/lot/meter interval | whole original cohort plus finite pending duties and original histories | actual consultant site/provider boundary declared | per reference flow | Retain signed primary records, calibrated measurements, exact supplier basis, original history and reconciliation/version evidence. |
| cp_drinking_water | p_design | Municipally supplied potable tap water | primary activity and reconciliation record | water meter ID; start/end m3; supply drinking-water grade; office zone; occupancy interval; leak record; allocation driver and denominator; wastewater route evidence; supplier S; Q | Use a calibrated water meter and potable utility records; reconcile leakage and all beneficiaries; missing actual sewer/treatment route remains a separate wastewater card gap. | m3 | each event/lot/meter interval | whole original cohort plus finite pending duties and original histories | actual consultant site/provider boundary declared | per reference flow | Retain signed primary records, calibrated measurements, exact supplier basis, original history and reconciliation/version evidence. |
| cp_desktop_manufacture | p_design | Desktop computer, complete declared configuration | primary activity and reconciliation record | asset serial; CPU; RAM; storage; GPU; monitor/peripheral/component inclusions; original N0; manufacture stage portions posted/unexpanded/carried; remaining R or V; phase C; draw d computer-hours; beneficiaries including failed/idle; revisions; retirement; compatible S; Q | Reconcile procurement specification, historic manufacturer burden postings and logged component-matched use; no assumed machine mass or generic lifetime; preserve asset_ledger original histories. | Item(s) | each event/lot/meter interval | whole original cohort plus finite pending duties and original histories | actual consultant site/provider boundary declared | per reference flow | Retain signed primary records, calibrated measurements, exact supplier basis, original history and reconciliation/version evidence. |
| cp_cloud_compute | p_design | CPU virtual-machine computing service, declared configuration | primary activity and reconciliation record | job ID; instance type; vCPU; RAM GiB; GPU absence/presence; region; start/end; billed instance-hours; included storage/network/hardware/electricity; failed jobs; provider S and reference configuration; Q | Reconcile provider usage exports to actual model/simulation jobs including failed jobs with assigned responsibility; distinguish instance-hour from CPU-hour and storage service. | h | each event/lot/meter interval | whole original cohort plus finite pending duties and original histories | actual consultant site/provider boundary declared | per reference flow | Retain signed primary records, calibrated measurements, exact supplier basis, original history and reconciliation/version evidence. |
| cp_paper_input | p_print | Uncoated woodfree printing paper, chemical-pulp-based, declared grade | primary activity and reconciliation record | lot and supplier grade; chemical-pulp description; grammage; sheet dimensions/count; calibrated net mass; original N0; prior physical issues/loss; manufacture portions posted/unexpanded/carried; remaining R or V; current issue/spoilage/unused loss/closing stock; Q; S; declared stock boundary/interval; actual consumption and irreversible loss; gross purchase receipts; unused transfer_in/out including supplier returns; paired event/counterparty receipts; all local closing stocks and traced external holdings; transferred native-equivalent/vector portions with original status/history/units/Q | Weigh or verify sheet count*area*measured grammage with unit conversion; reconcile stock_ledger by lot; woodfree means chemical-pulp-based, not a default zero-mechanical-pulp composition. Reconcile the complete declared-boundary transfer equation; unused outflow is not consumption/loss or current manufacture release, and receiving physical/burden evidence is retained. | kg | each event/lot/meter interval | whole original cohort plus finite pending duties and original histories | actual consultant site/provider boundary declared | per reference flow | Retain signed primary records, calibrated measurements, exact supplier basis, original history and reconciliation/version evidence. |
| cp_black_toner | p_print | Black electrophotographic toner powder, declared formulation | primary activity and reconciliation record | formulation/product ID; cartridge gross/tare; incoming powder; return/recovered powder; powder remaining; unused loss; waste compartment and actual fate; lot manufacturing history; black print jobs; Q; S; declared stock boundary/interval; actual consumption and irreversible loss; gross purchase receipts; unused transfer_in/out including supplier returns; paired event/counterparty receipts; all local closing stocks and traced external holdings; transferred native-equivalent/vector portions with original status/history/units/Q | Use supplier powder fill records and calibrated cartridge mass balance; keep hardware separate and require exact actual waste chemistry/route cards when waste exists; imbalance is not an air emission. Reconcile the complete declared-boundary transfer equation; unused outflow is not consumption/loss or current manufacture release, and receiving physical/burden evidence is retained. | kg | each event/lot/meter interval | whole original cohort plus finite pending duties and original histories | actual consultant site/provider boundary declared | per reference flow | Retain signed primary records, calibrated measurements, exact supplier basis, original history and reconciliation/version evidence. |
| cp_print_power | p_print | Alternating current | primary activity and reconciliation record | printer meter; interval kWh; active/standby measurements; print job IDs; failed/reprinted pages; other job drivers; design meter overlap; supplier S; Q | Use a calibrated plug meter including evidenced standby allocation; reconcile draft/failed/accepted jobs and exclude energy already included in an outsourced printing service. | MJ | each event/lot/meter interval | whole original cohort plus finite pending duties and original histories | actual consultant site/provider boundary declared | per reference flow | Retain signed primary records, calibrated measurements, exact supplier basis, original history and reconciliation/version evidence. |
| cp_paper_waste | p_print | Segregated uncoated printing-paper waste | primary activity and reconciliation record | generation batch/date; paper grade; ink/contaminants; tare/net kg; original generating cohort and Q; spoilage versus unused loss; storage; dispatch; receipt; completed route; pending mass; scenario/version; common interval start/end; same original input/moisture basis; G/T/O opening and closing; generation; dispatch_G; receipt_O; return_received_G; each other_in/other_out with paired IDs; internal versus external transfers; pre-completion loss amount and evidenced fate; process stock/auxiliary inputs and outputs if relevant; signed unresolved residual; immutable original Q | Weigh segregated paper waste on calibrated scales at generation; conserve custody stages with paired IDs and preserve original responsibility, not the current waste-dispatch cohort. Reconcile each dated custody leg using the complete generator/transit/operator equations; pair returns exactly once and retain external transfers and pre-completion losses separately from completed input. Do not infer a species or compartment from a residual, and do not reset original Q when custody or accounting period changes. | kg | each event/lot/meter interval | whole original cohort plus finite pending duties and original histories | actual consultant site/provider boundary declared | per reference flow | Retain signed primary records, calibrated measurements, exact supplier basis, original history and reconciliation/version evidence. |
| cp_follow_power | p_follow | Alternating current | primary activity and reconciliation record | original contract/cohort/Q; event ID; finite duty and due date; actual staff/computer work; meter start/end kWh; pending scope; matched forecast ID; prior actual postings; final closure; supplier S | Link event register to actual performing workstation logs and calibrated power records; allocate shared sessions and preserve pending versus completed status; asset draw also reaches its original asset protocol. | MJ | each event/lot/meter interval | whole original cohort plus finite pending duties and original histories | actual consultant site/provider boundary declared | per reference flow | Retain signed primary records, calibrated measurements, exact supplier basis, original history and reconciliation/version evidence. |
| cp_archive_storage | p_follow | Managed digital file storage, declared redundancy and region | primary activity and reconciliation record | original cohort/Q; contract end date; object/version IDs; daily GB; GB bytes definition; replica count; included transfer/backup; region; deletion evidence; actual/pending/scenario IDs; supplier S | Use provider daily usage and retention policy records; integrate with declared day/month convention; no automatic perpetual IP-original lifetime amortization or client asset lifetime. | GB-month | each event/lot/meter interval | whole original cohort plus finite pending duties and original histories | actual consultant site/provider boundary declared | per reference flow | Retain signed primary records, calibrated measurements, exact supplier basis, original history and reconciliation/version evidence. |
| cp_paper_sorting | p_close | Dry mechanical sorting and baling of segregated uncoated printing-paper waste | primary activity and reconciliation record | original generator and Q; batch paper grade/contaminants; stored/dispatched/received kg and dates; operator/technology; operation completion evidence; completed input kg; bale/reject masses; downstream destinations/evidence; S completed-input; pending/scenario/version/postings; common interval start/end; same original input/moisture basis; G/T/O opening and closing; generation; dispatch_G; receipt_O; return_received_G; each other_in/other_out with paired IDs; internal versus external transfers; pre-completion loss amount and evidenced fate; process stock/auxiliary inputs and outputs if relevant; signed unresolved residual; immutable original Q | Reconcile operator completed-batch weighing and dry sorting/baling production records; entry is compatible waste at sorting line, exit is baled paper and segregated rejects; transport, downstream pulping/reject disposal are excluded unless explicitly included in a matching supplier. Require separate evidenced routes or disclose gaps; no assumed yield or avoided-production credit. Reconcile each dated custody leg using the complete generator/transit/operator equations; pair returns exactly once and retain external transfers and pre-completion losses separately from completed input. Do not infer a species or compartment from a residual, and do not reset original Q when custody or accounting period changes. | kg | each event/lot/meter interval | whole original cohort plus finite pending duties and original histories | actual consultant site/provider boundary declared | per reference flow | Retain signed primary records, calibrated measurements, exact supplier basis, original history and reconciliation/version evidence. |
| cp_site_plan | p_delivery | Project site master planning service, specified accepted commission | primary activity and reconciliation record | contract ID; site polygon/area; residential/nonresidential/recreation-open-space stratum; agreed phase/deliverables; buildings/roads/parking/features; quality/acceptance; all accepted commissions Q; cancelled/failed work responsibility; finite duty/retention dates | Use signed contract, plan issue register and acceptance evidence; define Q as finite positive count of the identical documented commission unit in the original cohort; drawing revisions are not extra outputs. | Item(s) | each event/lot/meter interval | whole original cohort plus finite pending duties and original histories | actual consultant site/provider boundary declared | per reference flow | Retain signed primary records, calibrated measurements, exact supplier basis, original history and reconciliation/version evidence. |
| cp_events | p_follow | finite obligation register; not an exchange | nonexchange linked event register | original cohort and Q; duty ID/scope/deadline; actual performer; linked follow_power/archive_storage/desktop_manufacture resources; actual start/end; pending scope; forecast/version ID; prior actual posting; closure | Reconcile finite contract to actual resource protocols, preserving original cohort and replacements; internal effort is recorded through real resource rows, not a purchased session proxy. | event register; resource units unchanged | each obligation/version | finite contracted interval through final closure | original performing team and actual suppliers | No event-register supplier expansion; actual resources allocated to original Q; pending and scenarios separately versioned. | contract; linked meters/jobs; versioned forecast replacement; final sign-off |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_once | all inventory rows | q_native_ref = allocated eligible native quantity / original Q. Q is finite positive accepted commission count. Allocate by responsibility before normalization; output site_plan remains 1 Item(s). Already normalized values are never divided again. | allocated native quantity; original Q | per-reference native quantity | `ghg-product-2011` |
| native_expand | all eligible upstream product/service INPUTS | Only eligible unexpanded upstream product/service inputs call a compatible supplier: calls=q_native_ref/S, where S is finite positive supplier native reference amount, in compatible units/configuration/boundary. S is not a carried vector. Direct elementary emissions, waste generation outputs, reference output, finalized physical movements and carried vectors make zero calls; actual specific treatment is a separate INPUT. | q_native_ref; S; supplier scope | supplier calls | `ghg-product-2011` |
| asset_ledger | gnss_manufacture; desktop_manufacture | Use a_asset; physical asset use is a driver, never an additional manufactured item input. Keep original-stage manufacture totals = prior finalized + current draw + remaining/settled residual, separately for each native portion and signed environmental component. | original N0; original-stage postings; R or V; C; d; beneficiaries | native draw or directly posted vector | `ghg-product-2011` |
| stock_ledger | paper_input; black_toner | Use the complete transfer equation below for each original lot, declared local control volume and interval; original physical N0 and actual consumption/loss histories remain immutable. Across the original lot lifecycle, reconcile N0 against cumulative actual consumption/loss and current holdings at every traced location; paired external returns move holdings, never create another N0. Manufacturing states conserve separately from physical stock. Declare the stock control volume, covered stores/users/transit, lot and common interval, with one compatible physical unit. Usable material still held within that boundary is closing stock, not consumed. Use mutually exclusive gross categories: opening+purchase_receipts+unused_transfer_in=actual_consumption+irreversible_unused_loss+unused_transfer_out+closing. unused_transfer_in includes unused returns from outside; unused_transfer_out includes unused supplier returns and outward reallocations. Neither is consumption, irreversible loss, waste generation or a new manufacture call. Do not also include those same events in purchase_receipts or in netted issues. For work-area issue/return records derive actual consumption from traced use and all ending stock; internal movements cancel once, and gross withdrawals minus returns alone cannot count external unused transfers as consumption. Retain dated paired counterparty/event IDs and each portion's original manufacturing status, history, units and responsible cohort/Q. Transfer unposted native equivalents and carried-vector coordinates with the unused portion rather than releasing them to current service. For each unposted native or vector coordinate separately: opening+receipts+transfer_in=posted_for_consumption_or_loss+transfer_out+closing; posted history stays immutable. Original remaining balances include traced transferred balances as well as locally held balances. This does not authorize new supplier expansion, an automatic credit/refund, or silent loss of responsibility. Unknown transfer status or signed reconciliation residual is an explicit blocking gap, never an inferred consumption or loss. | original lot; prior history; current issues/loss; closing R; manufacture state; declared stock boundary/interval; actual consumption and irreversible loss; gross purchase receipts; unused transfer_in/out including supplier returns; paired event/counterparty receipts; all local closing stocks and traced external holdings; transferred native-equivalent/vector portions with original status/history/units/Q | reconciled lot quantity and burden | `ghg-product-2011` |
| event_settlement | follow_power; archive_storage; paper_sorting | Use a_events and cp_events; disclose actual results and unresolved pending scope separately. Label any scenario total; actual increments replace matched forecasts, never add to them. For every original waste lot retain its generating cohort and original finite positive Q. Use the same interval [t0,t1) and the same declared material, moisture/composition and input basis throughout the custody ledger. G, T and O denote mutually exclusive generator storage, transit and operator-pending states. dispatch_G counts only G-to-T transfers, receipt_O only T-to-O receipts, and return_received_G only actual T-to-G returns. Direct G-to-O or O-to-G legs use only the paired other_in/other_out terms and never these three dedicated counters. Reconcile G_open+generation+return_received_G+other_in_G=G_close+dispatch_G+other_out_G; T_open+dispatch_G+other_in_T=T_close+receipt_O+return_received_G+other_out_T; O_open+receipt_O+other_in_O=O_close+completed_input+other_out_O. Record each direct receipt, return, reject, cross-custodian transfer and evidenced pre-completion loss explicitly in the appropriate other_in/other_out term, with paired event IDs: an operator return via transit is O other_out/T other_in and then T return_received_G/G return_received_G, not an additional generation or a duplicated direct return. Direct generator-to-operator transfers use paired G other_out/O other_in. Each other_out term distinguishes internal transfers from actual boundary exits and pre-completion losses; retain the specific evidenced fate and continuing original-cohort responsibility for each exit. Sum the three ledgers only after cancelling paired internal transfers: total_open+generation+external_in=total_close+completed_input+external_out+pre_completion_loss. Dispatch/receipt logs are not additional final quantities, returned material is not generated twice, and processing a lot through successive downstream stages does not multiply this ledger completion. All measured stocks/flows must be finite nonnegative; retain each signed unresolved residual separately as a blocking reconciliation gap, never as inferred air, completed treatment or a balancing quantity. completed_input is the actual original input whose specifically named operation completed during this interval, not received quantity, pre-completion loss, or recovered-product yield. Keep treatment-stage physical inputs, water/reagents, process stocks, products, residues and species-specific losses in a separate actual process balance; if partial processing changes the material, retain original-input status equivalents separately from measured physical masses and disclose unresolved conversion. Only cumulative quantities measured from the same evidenced zero-opening lot origin may omit total_open. All custody, completion, scenario replacements and any transferred follow-on duties retain original Q; no unsupported credit or disappearance of burden is allowed.  Waste-generation output remains generation/original Q; only evidenced actual completion invokes a compatible completed-input supplier. Keep treatment products, residues and downstream routes separate; unknown is not zero. | original lot/Q; common interval; G/T/O openings and closings; generation/dispatch/receipt/returns; other inputs/outputs; pre-completion losses and fates; completed input; paired event/version; actual/pending resources | versioned actual and pending ledger | `ghg-product-2011` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | service identity and scope | Disaggregate all project strata and supplier/own responsibilities; report genuine omissions and no unsupported category averages. | contract, site plans, acceptance and provider statements |
| dq_identity | flows and supplier bases | Resolve exact service/flow UUIDs separately from properties; verify provider unit S, chemistry/configuration and inclusions. No inference from name or unit alone. | full official identity objects and actual supplier documentation |
| dq_histories | asset/stock/events and waste | Preserve original records, signed finite components and balances; all pending original responsibilities must remain visible. Missing downstream routes prevent complete claims. | original ledgers; meters; route completion and residual reconciliation |
| dq_sources | source roles | UN defines historical classification; GHG2011 supports functional/boundary/allocation principles. Foreground protocols supply actual quantities; neither source supplies a site-planning recipe or current approval. | source role and limitation disclosure |

### Synthetic reconciliation example — no default factors

All numbers below are synthetic, positive, non-unit accounting examples for cohort A, two comparable accepted commissions (Q_A=2). Cohort B has Q_B=3. Only the explicitly stated quantities are illustrated; unspecified rows are unknown, not zero, and this is not a complete environmental result. U_X is a declared abstract signed environmental-vector component unit, not a measured emission or impact factor.

Design power pool is 100 kWh, with evidenced drivers A=6, B=3 and failed-job account F=1, D=10. Initial shares 60+30+10=100 kWh. Final responsibility of F is A:4 and B:6 kWh, so final A=64, B=36 kWh; no zero-output sink remains. A design input is 64/2=32 kWh=115.2 MJ per reference; printing adds actual 4/2=2 kWh=7.2 MJ. Main A electricity is 68 kWh total, 122.4 MJ/reference. With supplier S=10 MJ/call, main calls are 12.24/reference, not 122.4 calls. Final reference output stays 1 Item(s).

Desktop original eligible manufacture N0=1 item has prior finalized 0.4 item and remaining R=0.6 item, phase capacity C=60 computer-hours. Main work 25 h plus first follow-up 2 h gives d=27 h, native draw 0.27 item, remaining R=0.33 and C=33 h. Later follow-up 3 h draws 0.33*3/33=0.03 item. Total current draw=0.30, closing R=0.30, C=30 h; 1=0.4+0.3+0.3. At Q_A=2 this is 0.15 item/reference, supplier S=2 matched computers/call gives 0.075 calls/reference. A prospective evidence-based revision C:30->45 h keeps R=0.30 and all history fixed.

GNSS has N0=1 physical receiver; its manufacturing vector original 20 U_X was already expanded. Prior allocation is 8 U_X, remaining V=12 U_X at C=60 receiver-hours. Current A use d=15 h draws 3 U_X, leaving 9 U_X and 45 h. Upon actual retirement, evidenced original responsibility drivers A:B=2:1 settle residual 9 as A:6 and B:3 U_X. Vector closes 20=8+3+6+3; A receives (3+6)/2=4.5 U_X/reference directly, and native GNSS manufacture calls remain zero. Physical retirement of the receiver needs a separate actual electronic-waste route; it is an explicit unresolved gap here, not a claimed air emission or closed full-life-cycle result.

Paper original lot N0=10 kg has prior consumed 4 kg with its manufacture already finalized; closing opening stock is 6 kg eligible unexpanded manufacture, not a fresh 10 kg purchase. A uses 1.5 kg in issued plans, spoils 0.5 kg and irreversibly loses 1 kg unused stock, leaving 3 kg. Physical closure: 10=4+1.5+0.5+1+3 kg. A eligible manufacture=3 kg, per reference 1.5 kg; supplier S=5 kg/call gives 0.30 calls/reference. Historical 4 kg makes no new call; closing 3 kg remains eligible with original history. Generated paper waste=1.5 kg, not merely 0.5 kg.

At the first cutoff the 1.5 kg waste is stored 0.3, in transit 0.1, received but unprocessed 0.2, and actually dry sorted/baled 0.9 kg: 1.5=0.3+0.1+0.2+0.9. Receipt was 1.1 kg, which does not permit 1.1 kg completed treatment. Completed 0.9 yields evidenced bales 0.8 plus rejects 0.1 kg; downstream destinations are not yet verified. Actual pre-treatment input is 0.9/2=0.45 kg/reference; supplier S=3 kg completed-input/call gives 0.15 calls/reference. Pending 0.6 kg is separately scenario-labelled. Later actual completion of the remaining 0.6 yields bales 0.5 and rejects 0.1 kg: final bales 1.3 + rejects 0.2 = generated 1.5 kg. Final actual input 1.5/2=0.75 kg/reference, 0.25 calls/reference; replace pending 0.6 once, not 0.9+0.6+forecast0.6. Downstream pulping and reject disposal remain separate unresolved routes, so this example closes pre-treatment mass only. If a historical 1 kg waste batch with original Q=5 is also sorted now, its 1/5=0.2 kg/reference remains in its historical cohort, never divided by Q_A=2.

A finite internal clarification event has scenario 5 kWh power. First actual 2 kWh plus pending forecast 3 is reported separately; later actual 3 replaces that pending record. Final follow_power is 5/2*3.6=9 MJ/reference and supplier S=10 MJ/call gives 0.9 calls/reference. Its actual workstation use was included in the desktop 27+3 h history above, never purchased support sessions. Final main+follow electricity is (68+5)/2*3.6=131.4 MJ/reference, 13.14 calls/reference. A finite two-month archive of 10 GB gives first actual 10 GB-month plus pending 10, then final actual 20 GB-month; per reference 10 GB-month, S=5 GB-month/call gives 2 calls. Forecast and actual are not added twice; the original commission Q remains 2.

For other compatible positive input examples: one accepted survey campaign with S=2 campaigns/call gives (1/2)/2=0.25 calls/reference; 240 passenger-km electric rail with S=100 passenger-km gives 1.2; four occupied room-nights with S=2 room-nights gives 1; metered heat 50 MJ shared A:B=3:2 gives A=30 MJ, 15 MJ/reference and S=10 MJ gives 1.5 calls; A potable water 0.1 m3 gives 0.05 m3/reference and S=1 m3 gives 0.05 calls; A six matched virtual-instance hours gives 3 h/reference and S=2 h gives 1.5 calls. Their exact suppliers, wastewater fate and missing actual toner/component routes remain evidence requirements; numerical compatibility does not establish identity or environmental completeness.

### Custody branch arithmetic illustrations

These are synthetic branch tests, not empirical defaults. In a zero-opening lot, generation10 kg is dispatched10 and received10; the operator completes8 and returns2 through transit to generator storage. Generator: 0+10+2=2+10; transit: 0+10+2=0+10+2; operator: 0+10=0+8+2. Internal legs cancel, giving10=stored2+completed8, not generation12. If the return is still in transit at cutoff, transit closing2 replaces generator closing2, with the same overall10=2+8.

For a separate zero-opening lot, generation10 kg has an independently evidenced pre-completion handling loss1 kg and completed input9 kg, with all pending stocks0: 10=9+1. The loss is not part of the9 kg treatment input or its treatment outputs; retain its specific fate and any unresolved downstream responsibility without claiming an air release or a credit. A separate period with opening pending2 kg and completed2 kg, no new generation and closing0 closes2=2 and keeps its historical original Q.

### Unused outward-stock arithmetic

Synthetic paper lot: original10 kg, no prior/current consumption or loss, supplier return2 kg unused, local closing8 kg. With manufacture already finalized,10=outward2+local8 creates neither consumption nor new manufacture/credit. If an unused native-equivalent2 kg or signed carried vector(4,-0.4) instead accompanies the transferred portion, move that exact representation once with paired receiving evidence; current consumed/lost manufacture is0, and the original unposted remainder includes both transferred and locally held portions. A later return uses the reverse leg, not a second acquisition or a second original10 kg.

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_reference | all datasets | Verify all required qualifiers, original finite positive Q, comparable commission unit and unique output link site_plan; blank service UUID stays unresolved despite valid count support. Hectares/sheets/staff-hours do not silently replace commissions. | `ghg-product-2011` |
| v_native | all exchanges | Every actual row has one specific flow, process-owned raw operands, unit conversion, applicable supplier S/boundary and collection protocol; check pools, original histories and no duplicate manufacture/operation. Unknown, nonfinite, negative physical quantities or unsupported suppliers block conclusions; signed environmental vectors are checked separately. | `ghg-product-2011` |
| v_completion | waste and finite duties | Custody receipt is not actual operation completion. Reconcile all pending versions and original Q, bale/reject destinations, wastewater/toner/component/e-waste gaps and final responsibility. Do not report a complete life-cycle result while downstream fates or finite obligations remain unmodelled. Physical imbalances do not establish emission species or compartments. | `ghg-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Planning-service foreground inventory, qualified by actual commission and boundary. |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Compatible supplier-input use after applicability/identity and completeness review; separate actual and scenario results. |
| excluded_use | Universal site/building footprint; automatic client-impact savings; legal approval; complete claim with unresolved identities or routes. |
| required_metadata | site ID and polygon/area; residential/non-residential/recreation-open-space stratum; included buildings/roads/parking/other features; brief and exclusions; new/existing site condition; planning stage/drawing scale/accuracy; provider/region/date; acceptance and revision scope; own versus purchased survey/model/printing resources; finite follow-up and retention start/end; allocation population and original Q; actual/pending waste routes and source boundaries |
| required_quality_disclosure | Actual source dates, unresolved UUIDs/suppliers/routes, original histories, pending obligations, excluded scope and sensitivity. |
| update_trigger | Changed contract/site scope, supplier configuration, asset phase estimate, actual completion or evidence resolving a gap; preserve original versions. |

## 11. Data Sources

| source_id | type | reference | Used for |
| --- | --- | --- | --- |
| `un-cpc3-2025` | official_guidance | United Nations Statistics Division. CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp.419–421. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full category, parent and adjacent classification boundaries only; no legal or quantitative authority. |
| `ghg-product-2011` | standard | WRI/WBCSD. Product Life Cycle Accounting and Reporting Standard (2011), printed pp.28,31,36,42,62–63 (PDF pp.30,33,38,44,64–65). https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Functional service reference, disclosed boundary/exclusions and allocation hierarchy. Historical GHG scope only; ledger/event/resource specifications are authored collection methodology, not externally supplied factors. |
