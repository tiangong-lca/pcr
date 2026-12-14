---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.sale-of-other-advertising-space-or-time-except-on-commission
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Sale of other advertising space or time (except on commission)

## 1. Scope and Applicability

This cross-brand, cross-provider category covers direct sale of other advertising space or time: billboards, buildings and vehicles; electronic media other than online; product placement in video and motion pictures; naming rights for tournaments, stadiums and similar subjects. A purchased right and the resources actually attributable to fulfilling it are separate accounts. The candidate method below requires a qualified service package, rather than assuming equivalent environmental performance from a price, impression, exposure or sponsor name. `un-cpc-3-2025` establishes classification only.

The retained scaffold identity is preserved. Exclude on-commission media transactions (83620), print-media space (83631), TV/radio time (83632), Internet space (83633), full-service advertising (83611), separate film production, design, photography, property/vehicle operation and trademark originals/licensing as independent outputs. An incidental activity actually required by the sold package remains attributable with explicit scope; classification is not an automatic environmental cut-off. No uplift in sales, avoided advertising, avoided travel or avoided production credit is inferred.

Use separate functional strata: (a) static surface: location, visible area, material construction, orientation, visibility and displayed period; (b) offline electronic: screen/media identity, area/resolution, luminance setting, operating/standby schedule, share of loop and accepted display quality; (c) product placement: named work/version, scene, placement form, accepted appearances/duration and agreed release rights; (d) naming rights: named tournament/stadium, exclusivity, territory, validity period and exact activation/signage/verification duties. Declare actual package evidence for every stratum. Do not average incomparable strata or impose the illustrative LCD route on buildings, vehicles, films or naming rights.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.sale-of-other-advertising-space-or-time-except-on-commission |
| classification_refs | CPC 3.0 83639 |
| covered_products | Direct sale of billboards/building/vehicle space, offline electronic space, product placement and naming rights |
| excluded_products | Commission media dealing; print/TV/radio/Internet space; independent originals/production/operation |
| representative_product | One qualified direct-sale package of other advertising space/time, any covered stratum |
| production_route | Contract qualification, attributable activation/display/placement resources, delivery verification and finite settlement |
| market_state | Direct sale by the principal controlling the specified advertising right |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Grant and fulfill specified direct-sale other advertising right |
| How much | One qualified package |
| How well | Actual extent, location/content/event, exclusivity and acceptance as declared; no implied sales efficacy |
| How long or cycle | Declared start/end and display/placement/rights term plus finite contracted follow-up deadline |
| reference_flow_link | ad_package |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Direct-sale other advertising space/time package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | contract and output cohort ID with original Q; direct-sale role and functional stratum; location or named work/event/venue and version; extent capacity format and accepted quality; start end and delivery/availability schedule; exclusivity territory and counterparty boundary; physical activation and resource inclusions; finite follow-up duties and settlement status |

All qualifiers are mandatory metadata. Count support does not verify this service identity. A sale/fee alone cannot establish delivered extent; record rights availability, actual fulfillment and cancellations separately.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_count | ad_package | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | One Item(s) is one package meeting all declared qualifiers. Q is the finite positive accepted number of identical qualified packages in the original cohort. Revenue, exposure counts and rights fees cannot replace Q. |
| energy_basis | contract_electricity,display_electricity,followup_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Record calibrated kWh differences or measured power by state times h: sum(W*h)/1000 kWh, then multiply by 3.6 for MJ. No rated-power default or MJ-to-service equivalence. |
| physical_basis | lightguide_input,lightguide_waste,display_waste,display_dismantling | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use calibrated scales, tare, moisture/attached-parts scope and same serial/batch identity. Whole-display gross kg and component-only kg are different bases; never sum the same part twice. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Qualified principal-controlled right; explicit upstream material/asset stages and counterparty scope |
| starting_condition_role | Accounting starting point, not burden-free assumption |
| product_classification_scope | CPC 3.0 83639 |
| recursive_input_rule | No automatic recursive ad-service substitution; verify different supplier role and inclusions or model original resources |
| upstream_dataset_requirement | Compatible native input S with verified identity/boundary; carried vectors separate |
| disclosure | Original cohort ID and Q, strata, histories, duties, included counterpart work and unresolved scope |

- **`boundary_function`**: Account for the specified right from contract qualification through actual attributable activation, display/placement, verification, removal and finite agreed follow-up. Declare supplier and counterparty inclusions before drawing the process map; do not add a supplier-inclusive resource again. General principles: `ghg-product-2011`; the service-specific policy is an authored candidate.

- **`boundary_strata`**: A right itself neither recreates a whole building/vehicle/stadium nor produces an entire film. Identify physical resources with a causal or evidenced shared relationship to the advertised function: installed graphics/display, attributable venue/vehicle surface and infrastructure capacity, placement production increments or shared production, proof/monitoring and removal. A zero attributable share requires actual separation evidence; otherwise retain an unresolved boundary, not a zero. Include counterpart performance when included in the sold function, or disclose a linked complementary dataset and gap.

- **`boundary_extensions`**: The complete category is not limited by the cards below. Before a concrete dataset uses printed surfaces, large LED walls, travel, cooling, cleaning, printing, mounting, hosting, staging, filming or event activation, establish exact whole-product/component and chemical grades, qualified suppliers and additional atomic input/waste/species cards with owned protocols. Unknown graphic substrate/ink/adhesive/liner/laminate, fixings, fuels, refrigerants, water grade and emissions remain named gaps; no generic material basket, presumed chemistry or emissions inferred from a missing mass.

- **`boundary_waste`**: Waste designation is newly discarded mass, not every returned component. Keep generation, onsite storage, dispatch, transit, receipt and completed treatment distinct. Old stored waste retains original generating cohort ID and original positive Q; do not regenerate it. Actual treatment can occur later against that original responsibility. No general lifetime fraction of current waste treatment is assigned to durable assets. A finite contractual removal/treatment duty is an original-cohort event obligation. Scenario, pending and actual are separate versions; replace a matched forecast with incremental actual completion once.

- **`boundary_inputs`**: Only eligible unexpanded upstream product/service INPUT native quantity may call a compatible supplier inventory using q_native/S, S finite positive with the same property, unit, grade, technology, inclusions, geography and entry/exit basis. Allocate before expansion. Direct elementary emissions and waste generation OUTPUTS make zero supplier calls. Already-expanded carried vectors post directly once; physical transfers of already-posted/carried manufacture make zero new calls. Normalize the cohort total once by original Q.

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| contract | Contract qualification and verification | required |  | foreground production | qualified cohort Q |
| display | Actual display and component maintenance | conditional | Actual seller-attributable electronic display/component work | foreground delivery | qualified cohort Q |
| followup | Finite internal follow-up | conditional | Finite contracted duty exists | foreground settlement | original cohort Q |
| treatment | Completed display dismantling | conditional | Actual compatible manual dismantling completed | waste treatment | original generating cohort Q |

### Process: Contract qualification and verification (`contract`)

#### Inputs

##### Product flows

###### Alternating current (`contract_electricity`)

Mandatory quantity determination: Allocate actual qualification/verification electricity, excluding cp_followup intervals; apply cohort_total.

Allocate actual qualification/verification electricity, excluding cp_followup intervals; apply cohort_total.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_contract_electricity`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_contract_electricity)
  - Upper: max(H_contract_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for contract_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Desktop computer (`desktop_manufacture`)

Mandatory quantity determination: Eligible native manufacturing draw only from cp_desktop; carried vectors post separately, never expand physical movements; apply asset_draw then cohort_total.

Eligible native manufacturing draw only from cp_desktop; carried vectors post separately, never expand physical movements; apply asset_draw then cohort_total.

- Selected flow: Desktop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_desktop`
- Sources: `itu-l1410-2024`

#### Outputs

##### Product flows

###### Direct-sale other advertising space/time package (`ad_package`)

1 Item(s) per reference flow; qualify and reconcile original accepted cohort Q with cp_package.

- Selected flow: Direct-sale other advertising space/time package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_package`
- Sources: `un-cpc-3-2025`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Actual display and component maintenance (`display`)

#### Inputs

##### Product flows

###### Alternating current (`display_electricity`)

Mandatory quantity determination: Actual display on/standby/testing/failed/idle attributable electricity under cp_display_electricity; no duplication of purchased display service; apply cohort_total.

Actual display on/standby/testing/failed/idle attributable electricity under cp_display_electricity; no duplication of purchased display service; apply cohort_total.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_display_electricity`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_display_electricity)
  - Upper: max(H_display_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for display_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### LED-backlit LCD monitor (`lcd_manufacture`)

Mandatory quantity determination: Only actual applicable monitor configuration eligible native manufacturing draw under cp_lcd; no large LED-wall proxy; apply asset_draw then cohort_total.

Only actual applicable monitor configuration eligible native manufacturing draw under cp_lcd; no large LED-wall proxy; apply asset_draw then cohort_total.

- Selected flow: LED-backlit LCD monitor
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_lcd`
- Sources: `jrc-displays-2020`

###### PMMA board light guide (`lightguide_input`)

Mandatory quantity determination: Actual same-grade replacement board eligible manufacture from useful incorporation plus spoilage plus irreversible unused loss in cp_lightguide_input; finalized/carried portions excluded from new expansion; apply stock_balance then cohort_total.

Actual same-grade replacement board eligible manufacture from useful incorporation plus spoilage plus irreversible unused loss in cp_lightguide_input; finalized/carried portions excluded from new expansion; apply stock_balance then cohort_total.

- Selected flow: PMMA board light guide
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_lightguide_input`
- Sources: `jrc-displays-2020`

#### Outputs

##### Waste flows

###### Discarded PMMA board light guide (`lightguide_waste`)

Mandatory quantity determination: Newly waste-designated separated board gross kg under cp_lightguide_waste, including actual spoilage/loss designated as waste; no supplier call; apply waste_custody then cohort_total.

Newly waste-designated separated board gross kg under cp_lightguide_waste, including actual spoilage/loss designated as waste; no supplier call; apply waste_custody then cohort_total.

- Selected flow: Discarded PMMA board light guide
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_lightguide_waste`
- Sources: `jrc-displays-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_lightguide_waste)
  - Upper: max(H_lightguide_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for lightguide_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded LED-backlit LCD monitor (`display_waste`)

Mandatory quantity determination: Newly discarded actual whole monitor gross kg and included components under cp_display_waste; exclude already separately removed board; no supplier call; apply waste_custody then cohort_total.

Newly discarded actual whole monitor gross kg and included components under cp_display_waste; exclude already separately removed board; no supplier call; apply waste_custody then cohort_total.

- Selected flow: Discarded LED-backlit LCD monitor
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_display_waste`
- Sources: `jrc-displays-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_display_waste)
  - Upper: max(H_display_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for display_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Finite internal follow-up (`followup`)

#### Inputs

##### Product flows

###### Alternating current (`followup_electricity`)

Mandatory quantity determination: Only actual finite internal follow-up resource interval in cp_followup_electricity linked to cp_followup, original ID and Q; apply followup_settlement then cohort_total.

Only actual finite internal follow-up resource interval in cp_followup_electricity linked to cp_followup, original ID and Q; apply followup_settlement then cohort_total.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_followup_electricity`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_followup_electricity)
  - Upper: max(H_followup_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for followup_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Completed display dismantling (`treatment`)

#### Inputs

##### Product flows

###### Completed manual dismantling of LED-backlit LCD monitor (`display_dismantling`)

Mandatory quantity determination: Actual completed input gross kg only, operator entry after receipt through documented manual separation of boards/display/light guide/backlight and segregated outputs; compatible completed-input S required; exclude transport and downstream refining/incineration/landfill unless explicitly included. Pending receipt is not completion; apply waste_custody then cohort_total.

Actual completed input gross kg only, operator entry after receipt through documented manual separation of boards/display/light guide/backlight and segregated outputs; compatible completed-input S required; exclude transport and downstream refining/incineration/landfill unless explicitly included. Pending receipt is not completion; apply waste_custody then cohort_total.

- Selected flow: Completed manual dismantling of LED-backlit LCD monitor
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_display_dismantling`
- Sources: `jrc-displays-2020`

## 7. Allocation and Co-product Handling

- **`allocation_pool`**: Subdivide direct work first. For each positive shared pool P, use finite nonnegative causal drivers w for ALL beneficiary cohorts including failures, rework and reserved/idle capacity; denominator sum(w)>0. Assign P*w/sum(w). Known zero P bypasses division after validating records; unknown P/w is not zero. Trace final failed/idle responsibility to actual output cohorts or retain an unresolved gap; a zero-output holding account is not a final sink. Use physical relationships where established; otherwise justify another relationship and sensitivity. Rights price, audience and exposure alone are not universal physical drivers. `ghg-product-2011`; ICT-only context `itu-l1410-2024`.

- **`allocation_assets`**: For each original manufacture stage record original physical N0, finalized beneficiary cohort IDs and original Q, native quantity and/or known vector basis, unique prior posting links, and residual R or carried signed vector V. Stage portions are mutually exclusive: finalized, eligible unexpanded native, or already-expanded carried. Validate finite nonnegative N0,R,C,d; 0<=R<=N0; 0<=d<=C; reconciled original histories; finite signed V components BEFORE every branch. d=0 preserves R,V,C/history without division even if C=0 with remaining burden. Positive d requires C>0. For native D=R*d/C and R_next=R-D; for carried D_V=V*d/C and V_next=V-D_V; both C_next=C-d. A carried stage with all manufacture expanded has no native R. Known zero remaining burden bypasses division but valid positive use reduces capacity. Environmental vectors can be signed; physical quantities cannot.

- **`allocation_revision`**: A prospective evidenced capacity revision changes C only and preserves N0, finalized history, remaining R and every component of V. No retrospective denominator rewrite. If positive use would exceed C, revise prospectively with evidence or stop. At retirement assign conserved residual to evidenced responsible cohorts, not to a new phantom service. Finalized history is never deleted because no new supplier call occurs: report incremental newly represented contribution and cumulative cohort total separately, retaining the reporting cohort historical posting once. Unknown beneficiary/vector makes the full total unavailable.

- **`allocation_stock`**: For every actual component/consumable lot on one compatible physical basis: opening+receipts=useful incorporation+process spoilage+irreversible unused loss+closing+outgoing transfers, with paired measured returns/adjustments. Manufacture of consumed, spoiled and irreversibly lost unused stock is assigned once. Separate finalized manufacture from still eligible native and carried vector portions; payment status is irrelevant. A physical use or loss carrying prior manufacture makes zero new supplier calls but retains that known vector/history. Actual loss fate needs evidence; loss is not automatically air. Gross waste containing attached material/ink cannot be replaced by substrate-only mass.

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Raw collection records retain unnormalized totals for each original cohort. The aggregation-rule column declares the final reporting basis; mandatory aggregation calculations in collection methods and all quantity, allocation, stock, asset and event rules still apply. First assign cohort-native quantities, expand only eligible supplier inputs, add direct and carried vectors, and normalize by that original cohort's finite positive Q once. Per-reference displays report this same normalization; never divide by Q again or treat a collected cohort total as a per-reference quantity.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_package | contract | qualified output | contract_acceptance | cohort ID; original Q; contract; direct principal; functional stratum; physical/named subject identity and version; extent; quality; schedule; exclusivity; territory; inclusions; counterpart exclusions; acceptance; cancellations; duty IDs | Reconcile signed rights schedule and accepted performance proof: dated surface photographs/site records, offline play logs, approved film scene/version, or naming grant and activation evidence as applicable. | Item(s) | each contract | complete declared term and finite duties | seller and named counterpart | Accepted identical qualified outputs Q; output 1 Item(s) per reference flow. | Rights-control and acceptance records; unknown extent blocks equivalence. |
| cp_contract_electricity | contract | contract electricity | meter_or_measured_model | meter ID and calibration; opening closing kWh and times; interval/state measured W and h; owned device/space; event ID; original cohort ID and Q; direct pool; all beneficiary drivers; supplier S and inclusions; matched resource interval exclusions | Submeter actual office/device qualification and verification work; remove display and finite follow-up intervals. Mandatory aggregation calculation: Allocate cohort-native MJ before supplier expansion; per reference flow via cohort_total. | kWh; W; h; MJ | each nonoverlapping interval | whole work period including standby/failure | actual performing resource | per declared reference flow | Calibration, meter reconciliation, finite nonnegative drivers and interval nonoverlap. |
| cp_display_electricity | display | display electricity | meter_or_measured_model | meter ID and calibration; opening closing kWh and times; interval/state measured W and h; owned device/space; event ID; original cohort ID and Q; direct pool; all beneficiary drivers; supplier S and inclusions; matched resource interval exclusions | Submeter actual screen, controller and attributable support on/standby/failure/idle intervals; separate other users; retain brightness and loop allocation. Mandatory aggregation calculation: Allocate cohort-native MJ before supplier expansion; per reference flow via cohort_total. | kWh; W; h; MJ | each nonoverlapping interval | whole work period including standby/failure | actual performing resource | per declared reference flow | Calibration, meter reconciliation, finite nonnegative drivers and interval nonoverlap. |
| cp_followup_electricity | followup | followup electricity | meter_or_measured_model | meter ID and calibration; opening closing kWh and times; interval/state measured W and h; owned device/space; event ID; original cohort ID and Q; direct pool; all beneficiary drivers; supplier S and inclusions; matched resource interval exclusions | Submeter actual performing office/device correction or proof work linked to cp_followup; exclude initial contract/display intervals and purchased support. Mandatory aggregation calculation: Allocate cohort-native MJ before supplier expansion; per reference flow via cohort_total. | kWh; W; h; MJ | each nonoverlapping interval | whole work period including standby/failure | actual performing resource | per declared reference flow | Calibration, meter reconciliation, finite nonnegative drivers and interval nonoverlap. |
| cp_desktop | contract | manufacture stage | asset_stage_register | serial number and model; configuration and included components; original manufacture stage ID; N0; finalized beneficiary IDs and original Q; original quantities and vector units; unique prior posting links; native R or carried V; phase capacity C; draw d; all beneficiaries and failed/idle duty; prospective revision evidence; retirement responsibility; supplier S and inclusions | Reconcile desktop computer acquisition, serial-level use history and stage postings; measure capacity in declared compatible duty-hours, not a default lifetime or mass. Mandatory aggregation calculation: Apply asset_draw to eligible native quantity or carried vector separately; retain finalized history; per reference flow via cohort_total. | Item(s); h | each phase/draw/revision | original stage through retirement | same serial/model and configuration | per declared reference flow | Original serial documents; matched historical beneficiaries and posting receipts; no guessed manufacture. |
| cp_lcd | display | manufacture stage | asset_stage_register | serial number and model; configuration and included components; original manufacture stage ID; N0; finalized beneficiary IDs and original Q; original quantities and vector units; unique prior posting links; native R or carried V; phase capacity C; draw d; all beneficiaries and failed/idle duty; prospective revision evidence; retirement responsibility; supplier S and inclusions | Reconcile LED-backlit LCD monitor acquisition, serial-level use history and stage postings; measure capacity in declared compatible duty-hours, not a default lifetime or mass. Mandatory aggregation calculation: Apply asset_draw to eligible native quantity or carried vector separately; retain finalized history; per reference flow via cohort_total. | Item(s); h | each phase/draw/revision | original stage through retirement | same serial/model and configuration | per declared reference flow | Original serial documents; matched historical beneficiaries and posting receipts; no guessed manufacture. |
| cp_lightguide_input | display | PMMA replacement stock | lot_balance | grade and board dimensions; serial/model compatibility; lot ID; opening physical stock; receipts; useful incorporation; process spoilage; irreversible unused loss; closing; outgoing transfer; paired returns; original manufacture stage; finalized beneficiary ID and Q and posting link; eligible native versus carried vector; attached-material basis; supplier S and inclusions; loss fate and uncertainty | Calibrated tare-corrected board/lot weighing and serial-level maintenance record; preserve chemical grade; do not convert gross assembled monitor to board kg. Mandatory aggregation calculation: stock_balance on physical stock; eligible manufacture includes incorporation+spoilage+unused loss; per reference flow via cohort_total. | kg | each movement and discard | opening to closing lot | same board and lot | per declared reference flow | Scale calibration, actual chemistry/supplier compatibility and separate historical posting evidence. |
| cp_lightguide_waste | display | separated PMMA board | waste_custody_completion | original generating cohort ID and Q; material chemistry/component scope and serial/model; gross mass and tare; opening onsite transit operator balances; new generation; dispatch; receipt; actual completed input; event times; base versus adjustment class; derived signed adjustment A from measured m and source/destination incidence with direction/time; paired parent/segment IDs; closing compartments; output fractions and remaining route IDs; matched forecast/version; unique completion key; supplier S and inclusions; finite nonnegative measured movement m on the same compatible kg basis; measured source and destination; separately derived source -m and destination +m incidence; unique original-ID/parent-ID/segment-ID key; one exclusive base or adjustment class; paired incidence legs posted once with no segment reuse across classes or actual versions; chronological per-event compartment balances; unmatched transit; measured external-boundary crossing and unresolved destination/fate | Use calibrated gross weighing, waste-designation record, paired custody tickets and actual operator completion record; separated board routes remain unresolved until chemistry/operator evidence, not the whole-display route. For each chronological movement event, measure finite nonnegative m on the same material/gross-component basis and derive signs from source/destination incidence, never from a freely signed measurement. Record departure into transit separately from later arrival; retain unmatched transit and measured external crossings with unknown fate explicit. Post the paired legs once under one exclusive base or adjustment classification, with no duplicated or reused segment. Validate each onsite/transit/operator compartment nonnegative after every event, not just the closing total. A movement alone creates no new manufacture, waste generation G, air emission or actual completed treatment F. Mandatory aggregation calculation: For each finite nonnegative measured m, derive source debit/destination credit by incidence and record both legs once under the unique original-ID/parent-ID/segment-ID key, exclusively base or adjustment; prohibit duplicate/reused segments. Check all physical custody compartments after each time-ordered event; unmatched transit and measured external-boundary/unknown-fate gaps remain explicit. Movement alone creates no manufacture, G, air or F. Retain original ID AND Q and compatible actual completed-input S; per reference flow via cohort_total. | kg | each custody/completion event | original opening through final completion | actual custodian and operator | per declared reference flow | Signed paired tickets, scale calibration, unique completion and technology/boundary compatibility; unknown fates remain gaps. |
| cp_display_waste | display | whole LED-backlit LCD monitor | waste_custody_completion | original generating cohort ID and Q; material chemistry/component scope and serial/model; gross mass and tare; opening onsite transit operator balances; new generation; dispatch; receipt; actual completed input; event times; base versus adjustment class; derived signed adjustment A from measured m and source/destination incidence with direction/time; paired parent/segment IDs; closing compartments; output fractions and remaining route IDs; matched forecast/version; unique completion key; supplier S and inclusions; finite nonnegative measured movement m on the same compatible kg basis; measured source and destination; separately derived source -m and destination +m incidence; unique original-ID/parent-ID/segment-ID key; one exclusive base or adjustment class; paired incidence legs posted once with no segment reuse across classes or actual versions; chronological per-event compartment balances; unmatched transit; measured external-boundary crossing and unresolved destination/fate | Use calibrated gross weighing, waste-designation record, paired custody tickets and actual operator completion record; manual dismantling requires actual operator evidence; separated board already removed is excluded from whole monitor gross basis. For each chronological movement event, measure finite nonnegative m on the same material/gross-component basis and derive signs from source/destination incidence, never from a freely signed measurement. Record departure into transit separately from later arrival; retain unmatched transit and measured external crossings with unknown fate explicit. Post the paired legs once under one exclusive base or adjustment classification, with no duplicated or reused segment. Validate each onsite/transit/operator compartment nonnegative after every event, not just the closing total. A movement alone creates no new manufacture, waste generation G, air emission or actual completed treatment F. Mandatory aggregation calculation: For each finite nonnegative measured m, derive source debit/destination credit by incidence and record both legs once under the unique original-ID/parent-ID/segment-ID key, exclusively base or adjustment; prohibit duplicate/reused segments. Check all physical custody compartments after each time-ordered event; unmatched transit and measured external-boundary/unknown-fate gaps remain explicit. Movement alone creates no manufacture, G, air or F. Retain original ID AND Q and compatible actual completed-input S; per reference flow via cohort_total. | kg | each custody/completion event | original opening through final completion | actual custodian and operator | per declared reference flow | Signed paired tickets, scale calibration, unique completion and technology/boundary compatibility; unknown fates remain gaps. |
| cp_display_dismantling | treatment | manual monitor dismantling completed input | waste_custody_completion | original generating cohort ID and Q; material chemistry/component scope and serial/model; gross mass and tare; opening onsite transit operator balances; new generation; dispatch; receipt; actual completed input; event times; base versus adjustment class; derived signed adjustment A from measured m and source/destination incidence with direction/time; paired parent/segment IDs; closing compartments; output fractions and remaining route IDs; matched forecast/version; unique completion key; supplier S and inclusions; finite nonnegative measured movement m on the same compatible kg basis; measured source and destination; separately derived source -m and destination +m incidence; unique original-ID/parent-ID/segment-ID key; one exclusive base or adjustment class; paired incidence legs posted once with no segment reuse across classes or actual versions; chronological per-event compartment balances; unmatched transit; measured external-boundary crossing and unresolved destination/fate; actual dismantling operator and site; work-order ID and manual-separation technology; same-serial model/configuration; calibrated entry gross kg and tare after exclusion of previously removed components with removal-link IDs; declared applicable manual sequence and step times/completion proof; individual actual circuit-board outgoing fraction kg and status; individual actual display-unit outgoing fraction kg and status; individual actual light-guide outgoing fraction kg and status; individual actual backlight outgoing fraction kg and status; every other applicable outgoing fraction identity and kg; each fraction included/present/absent/already-removed status with evidence; fraction-specific custody segment and downstream-link IDs; measured remaining onsite fractions and unresolved mass/fate gap; completed-input S with explicit entry/exit inclusions | Use calibrated gross weighing, waste-designation record, paired custody tickets and actual operator completion record; manual dismantling requires actual operator evidence; separated board already removed is excluded from whole monitor gross basis. For each chronological movement event, measure finite nonnegative m on the same material/gross-component basis and derive signs from source/destination incidence, never from a freely signed measurement. Record departure into transit separately from later arrival; retain unmatched transit and measured external crossings with unknown fate explicit. Post the paired legs once under one exclusive base or adjustment classification, with no duplicated or reused segment. Validate each onsite/transit/operator compartment nonnegative after every event, not just the closing total. A movement alone creates no new manufacture, waste generation G, air emission or actual completed treatment F. Use the actual operator/site work order to verify the same-serial model/configuration at entry; calibrated entry gross kg must exclude components already removed, with paired removal links. Verify each declared applicable manual separation step and completion time against signed step records or equivalent traceable operator evidence. Weigh and identify each actual circuit-board, display-unit, light-guide, backlight and other applicable outgoing fraction separately in kg; collect its included/present/absent/already-removed status and evidence, and matching custody/downstream links or measured onsite retention. Do not require absent configuration components, invent component masses/yields, assume unmeasured fractions are absent, or infer downstream refining/recovery. Reconcile completed input against actual fractions and retained material; any unexplained mass or unknown fate stays a gap, never fabricated closure. A generic receipt or waste-transfer certificate alone cannot establish completion of this selected manual-separation service. Only evidenced completed gross input matching supplier S and the declared entry/exit inclusions is eligible for the service call. Mandatory aggregation calculation: For each finite nonnegative measured m, derive source debit/destination credit by incidence and record both legs once under the unique original-ID/parent-ID/segment-ID key, exclusively base or adjustment; prohibit duplicate/reused segments. Check all physical custody compartments after each time-ordered event; unmatched transit and measured external-boundary/unknown-fate gaps remain explicit. Movement alone creates no manufacture, G, air or F. Retain original ID AND Q and compatible actual completed-input S; per reference flow via cohort_total. | kg | each custody/completion event | original opening through final completion | actual custodian and operator | per declared reference flow | Signed paired tickets, scale calibration, unique completion and technology/boundary compatibility; unknown fates remain gaps. |
| cp_followup | followup | finite internal event, nonexchange | nonexchange_event_register | event ID; original cohort ID and Q; contract duty and deadline; actual performing process; resource protocol cp_followup_electricity and asset stage; planned resource; actual incremental completion; pending scope; matched forecast/version; unique once-only settlement key; completion proof | Read signed finite verification/correction/removal obligation and reconcile actual internal work to owned resource intervals; this register is not a purchased support session. | event; MJ; Item(s) | each version and completion | original duty to contractual deadline/settlement | actual performing team/resources | Replace matched remaining forecast with incremental actual once; pending stays explicit; original Q and cohort_total. | Contract deadline, task proof, interval exclusions, resource readings and unique settlement receipt. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| cohort_total | all inventory rows | Allocate cohort-native quantities first; eligible inputs expand q_native/S with compatible finite positive S; add direct and carried vectors and matched historical cohort postings once; divide total by original finite positive Q once. Output remains 1 Item(s). | original cohort ID; Q; eligible native quantities; S; direct vectors; carried V; historical postings | per reference flow | ghg-product-2011 |
| asset_draw | desktop_manufacture,lcd_manufacture | Validate N0,R,C,d,histories,V first; d=0 preserves state; positive d requires C>0; native D=R*d/C or carried D_V=V*d/C; decrement C by d; zero remaining burden bypasses division after validation. C-only prospective revision and retirement retain history and residual responsibility. | N0; R; C; d; V; beneficiary ID; original Q; posting link | eligible native D or direct carried D_V | ghg-product-2011; itu-l1410-2024 |
| stock_balance | lightguide_input | opening+receipts=useful incorporation+process spoilage+irreversible unused loss+closing+outgoing transfers, including paired actual adjustments on one basis; segregate finalized/native/carried manufacture. | opening; receipts; useful incorporation; spoilage; unused loss; closing; transfers; stage history | stock closure and eligible manufacture | ghg-product-2011 |
| waste_custody | lightguide_waste,display_waste,display_dismantling | onsite_close=onsite_open+generation-dispatch+A_onsite; transit_close=transit_open+dispatch-receipt+A_transit; operator_close=operator_open+receipt-completion+A_operator. G=generation and F=actual completed treatment are independently evidenced events. Every movement uses finite nonnegative measured compatible mass m; derive incidence I_c=-1 for its source, +1 for its destination and 0 for other custody compartments, so its adjustment contribution is A_c=I_c*m. Base dispatch/receipt and adjustments are mutually exclusive representations of a segment: post both incidence legs once under the unique original-ID/parent-ID/segment-ID key and never duplicate or reuse the segment across classes or actual versions. Sort actual events chronologically and check nonnegative intermediate onsite/transit/operator balances after each event, including separate departure and arrival; retain unmatched transit. Record measured external-boundary crossings separately with destination/fate evidence or an explicit unknown-fate gap; an unknown is not a balancing adjustment. Movement alone creates no manufacture, new G, air emission or actual F. Receipt never substitutes the selected treatment completion evidence. Retain original generating ID AND positive Q and compatible actual completed-input supplier S. | original generating ID; original Q; openings; generation; dispatch; receipt; completion; signed paired adjustments; version key; measured m; source/destination incidence; exclusive segment key/class; chronological event times; external-boundary evidence | separate custody and completed-input amounts | ghg-product-2011; jrc-displays-2020 |
| followup_settlement | followup_electricity | Keep actual increments, pending remainder and original cohort ID/Q; remove only the matched remaining forecast when actual incremental work completes, using unique settlement key; performing electricity/assets remain own resource records. | event ID; original cohort ID; original Q; actual increments; pending; forecast version; resource protocols; settlement key | once-only actual resource contribution and pending scope | ghg-product-2011; itu-l1410-2024 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_identity | all inventory rows | Require verified physical/service identity and property AND unit. Blank UUID is unresolved, never a unit-compatible substitute. | Direct official objects and qualified supplier records |
| quality_completeness | all processes | Disclose every functional stratum, counterpart inclusion, missing resource/route/range and pending duty; no invented numeric range or zero for unknown. | Contract/process completeness register |
| quality_history | asset and stock stages | Preserve original beneficiary ID AND Q, posting link, native/carry exclusivity and finite domains; distinguish incremental and cumulative totals. | Stage ledger and historical receipts |
| quality_treatment | waste and treatment | Technology and chemical compatibility, signed directed custody and completed-input supplier basis are mandatory; no claim of completed downstream recovery from dismantling alone. | Calibrated weights, paired tickets and operator completion |

### Synthetic non-unit arithmetic challenges

All numbers below are synthetic arithmetic tests, not empirical factors or default intervals. Abstract signed environmental component z has declared unit u_z; it is not a measured emission or CO2-equivalent.

Cohort A has Q=4 identical qualified offline LCD-display packages. Original desktop stage N0=2 Item(s): finalized 0.5 to A under synthetic posting H-A with original Q=4 and known historical vector 10 u_z, finalized 0.5 to B under H-B/Q_B=5 with 10 u_z, residual native R=1, C=200 h. Actual d=40 h comprises 30 direct A h and 10 failed verification h traced to A: D=0.2 Item(s), R_next=0.8, C_next=160. Compatible manufacture S=2 Item(s) with synthetic vector 40 u_z yields new 0.2/2*40=4 u_z; H-A remains 10, so A desktop cumulative=14, not 4. Separately original LCD stage N0=1 has ALL manufacture expanded: finalized H-C to C/Q_C=2 is 20 u_z; carried V=60 u_z, no native R, C=300 h. A draw d=60 gives direct 12 u_z, remaining 48 and C=240, zero new manufacture calls. Its 20+12+48=80 original vector is conserved. A prospective alternative C=400 before that draw preserves H-C=20,V=60 and gives 9, remaining51,C=340; this is an alternative, not another posting. Retirement instead of continued use must settle residual 48 to evidenced responsible cohorts once; it is not added in the continued-use totals. d=0,C=0,R=0.8 is valid unchanged no-division; positive d with C=0 is blocked; known zero burden with C=10,d=2 gives zero draw and C_next=8 after validation.

Measured synthetic A contract electricity 20 MJ, display electricity60 MJ (including its assigned failed/idle load) and finite follow-up2+4=6 MJ give86 MJ. Supplier S=10 MJ has3 u_z, so86/10*3=25.8. Follow-up duty E1 has original A/Q=4, deadline t3: at t1 actual2 MJ and matched remaining forecast4 MJ; at t3 actual incremental4 MJ replaces that forecast once. Final6 MJ, not2+6 or2+4+4. Initial work and follow-up meter intervals are disjoint. Duty E1 uses the same desktop40 h already counted above; it creates no second asset draw. Unknown additional duties remain pending. Incremental newly represented base A vector=4+12+25.8=41.8 u_z; cumulative A includes H-A10 once=51.8 u_z, divided by Q4=12.95 u_z per package. No C or B historical posting belongs to A. Incomplete other resources mean this is a declared partial synthetic subtotal.

Separate board lot challenge L, original cohort A/Q4: opening10 kg, new receipt5, useful incorporation8, process spoilage1, irreversible unused loss2, closing4:15=8+1+2+4. Of the11 consumed/spoiled/lost kg,3 already carried manufacture V_L=6 u_z (original lot5 kg: previously physically consumed2 kg for B/Q_B5 under H-LB vector4, remaining physical3 carried6); eligible native8 kg calls compatible S=4 kg with8 u_z to give16; total new representation22. No new call for carried3; B history4 is preserved but not assigned A. All loss2 kg is weighed solid PMMA recovered into a waste bin here, not air; absent fate evidence it would remain an explicit gap. Separately removed old board8 kg plus spoiled1 and unused-loss2 generate11 kg board waste, with actual gross board weighing and no inference from an ink-bearing product. Board treatment is unresolved, so its total remains incomplete. No board subtotal is silently included in the base A41.8/51.8 totals.

Separate whole-display waste cohort W/Q=5, original ID W: onsite_open1 kg, transit_open0.5, operator_open2; generation4, dispatch3, receipt2.5, actual completion3. Onsite_close2, transit_close1, operator_close1.5; openings3.5+generation4=completed3+closing4.5. At final completion, dispatch remaining onsite2 and existing transit1 reaches operator together with new dispatch2: incremental receipt3, incremental completion4.5, ending all0; new generation0. Compatible completed-input S=2 kg with5 u_z gives first7.5 plus final11.25=18.75, divided by original Q5=3.75. Previously received operator1.5 is not redispatched. There is no recovery yield or disposal credit. Separated PMMA is excluded from this whole-display gross mass.

Isolated return challenge W2/Q=3, operator pending opening1 kg, other openings0: return departure parentR/segmentR1 is a classified adjustment A_operator=-0.4,A_transit=+0.4; intermediate operator0.6,transit0.4,onsite0. Arrival R/R2 gives A_transit=-0.4,A_onsite=+0.4; final operator0.6,transit0,onsite0.4. Base receipt/dispatch/generation/completion all0. Internal signed adjustments sum0 at each paired transfer; no new manufacture or completed treatment occurs. Future completion needs its own evidence and original W2/Q3. Both R1 departure and R2 arrival use independently measured finite nonnegative m=0.4 kg on the same basis; the source/destination incidences generate the displayed signs. Departure precedes arrival; each listed intermediate balance is checked at that event. R1 and R2 are distinct unique segments under parent R, their paired legs each post once as adjustments and are never also base dispatch/receipt. A departure without a matched later arrival leaves transit pending; neither segment creates G or air or proves F.

## 9. Validation Rules

- **`validate_reference`**: Reject missing required qualifiers, nonpositive/unknown original Q or incomparable strata pooled as equivalent; output must be exactly one qualified package.

- **`validate_accounts`**: Reject invalid physical domains or nonfinite vectors before all branches, duplicate historical/forecast/actual keys, supplier calls on waste/emissions, carry/native double expansion or lost failure/idle responsibility. Retain unknown totals as incomplete.

- **`validate_routes`**: Require each row to have its own process protocol, actual collection and compatible units. Reject receipt-only treatment, double-counted whole/component mass and default waste/chemical routes. Unknown route/fate/UUID/range remains review-required; structural check cannot establish scientific approval.

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributed qualified advertising service inventory |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched stratum and quality/duration with actual included resources |
| excluded_use | Unqualified cross-media ranking, avoided sales/production, whole venue/film recreation or unverified treatment |
| required_metadata | Original cohort ID and Q, location/work/event/version, periods, supplier S and inclusions, histories and posting keys, method versions |
| required_quality_disclosure | Pending duties, unknown routes/fates, UUID gaps, absent empirical ranges, partial totals and scenario uncertainty |
| update_trigger | Contract/function/technology/chemical grade/capacity revision or new actual completion evidence |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-3-2025 | official_guidance | UNSD CPC3.0 Explanatory Notes, 30 June2025, https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Complete parent/leaf/neighbour scope only; no LCA method/factor |
| ghg-product-2011 | standard | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General service unit, boundary disclosure, allocation hierarchy; explicit conservation ledgers and category policy are authored candidates, not source-prescribed or full compliance |
| itu-l1410-2024 | standard | ITU-T L.1410 (11/2024), https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Only actual ICT lifecycle/resources/shared support and actual-use evidence; no universal ad-service unit, lifetime or factor |
| jrc-displays-2020 | official_guidance | JRC121693, Final Technical Report: Final criteria, Revision of EU Ecolabel Criteria for Electronic Displays, September2020, https://publications.jrc.ec.europa.eu/repository/bitstream/JRC121693/jrc121693_final_tr_displays_with_identifiers.pdf | Historical monitor component/PMMA guide/repair/manual dismantling distinctions; no current law, empirical lifetime, BOM share, recovery yield, default disposal or credit |
