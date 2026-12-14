---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.other-specialty-design-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Other specialty design services

## 1. Scope and Applicability

Applies across brands and providers to commissioned specialty designs and patterns harmonizing aesthetic, technical and other requirements: furniture and other consumer-product aesthetic designs, package design, production of physical three-dimensional models and graphic design including separate advertising graphics. Stratify by actual brief, quality, magnitude, delivery period and finite follow-up duties; CAD, desk work and the PLA model example do not limit the category. UN classification supports identity only (`un-cpc-3-2025`). Exclude design integral to a full advertising campaign (83611) and own-account design originals intended for sale/licensing (83920); industrial, engineering and architectural design require actual functional classification rather than provider-name selection.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.other-specialty-design-services |
| classification_refs | CPC 3.0:83919 |
| covered_products | Furniture/consumer-product aesthetic designs and patterns; packaging; physical 3D model production; graphic and separate advertising design |
| excluded_products | Full campaign 83611; own-account originals 83920; actual other industrial/engineering/architectural design functions |
| representative_product | Accepted specialty design package against a named brief, with contracted digital or physical deliverables |
| production_route | Brief, designs/patterns, contracted model production, review, delivery and finite correction; actual technologies conditional |
| market_state | Commissioned function/quality-compatible service; no universal average technology or yield |


## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Fulfil the named functional specialty design stratum |
| How much | One accepted compatible package of declared magnitude |
| How well | Acceptance against brief-specific technical/aesthetic/delivery criteria, declared iterations and physical-model scope |
| How long or cycle | Declared production/delivery period and finite follow-up performance/settlement deadline |
| reference_flow_link | reference_design |


| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted specialty design service package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | commission and client IDs; design subject and intended use; functional stratum and service magnitude; aesthetic and technical quality criteria; design/pattern deliverable formats and rights; actual packaging/graphic/physical-model scope; model materials and technology and custody; included iterations and rework responsibility; original compatible reporting cohort ID and Q; geography and delivery period; finite follow-up duties and deadline and settlement version |


Declare every qualifier in the data package. Count property/unitgroup support does not establish service identity; the unverified reference-product UUID remains absent.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | Reference output and compatible subcontract | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Q finite positive; compatible accepted packages only; normalize only once at final result. |
| electricity_conversion | All electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | kWh*3.6=MJ; W*h/1000=kWh; compatible supplier S in MJ, energy is not service extent. |
| physical_bases | Materials/assets/compute | Matched physical property | kg; Item(s); h; vCPU*h; GB | No default mass/life conversion; conserve physical histories separately from signed environmental vectors. |


## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Accepted brief and original resource/stock/asset/waste histories at declared opening |
| starting_condition_role | Service production account with verified upstream inputs, no zero-burden opening assumption |
| product_classification_scope | Full other-specialty-design strata including physical three-dimensional models |
| recursive_input_rule | Bound same-category subcontract at function-compatible verified supplier reference, prevent overlap |
| upstream_dataset_requirement | Actual function/configuration; S and property and unit; geography and time; actual process and supplier inclusions; ordered vector component identities/units |
| disclosure | PLA FFF model and dry shredding/sieving are conditional candidate routes requiring actual grade/equipment/operator evidence; not default recipe, treatment or industry values. |


| rule_id | Rule | source_ids |
| --- | --- | --- |
| service_boundary | Include actual attributable brief interpretation, aesthetic/technical designs and patterns, review, physical three-dimensional model production, controlled delivery and finite contract corrections. The conditional PLA route is not the category boundary. Client product manufacture/use/disposal is a separately scoped study; no automatic avoided-impact credit. | ghg-product-2011 |
| coverage_gaps | Record actual absence, supplier inclusion, finalized zero-remaining manufacture and unknown attribution separately. Actual paper/cardboard proofs, inks, adhesives, coatings, packaging, wood/metal/foam/resin models, CNC or moulding, water, solvents, filters, heat, refrigerants, passenger/freight travel and facility services need individual atomic cards, process-owned protocols and compatible references. This draft has no verified route/factor for them or for FFF particle/species emissions and downstream PLA flake/fines treatment; unknown is not zero. | ghg-product-2011 |


## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| design | Brief, design, review and delivery | required | Actual commission | foreground production | reference_design |
| model | Conditional physical model production | conditional | When actual and attributable; distinguish absence/gap | foreground production | reference_design |
| treatment | Actual separately completed PLA treatment | conditional | When actual and attributable; distinguish absence/gap | foreground production | reference_design |


### Process: Brief, design, review and delivery (`design`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`design_electricity`)

q_native=3.6*allocated design kWh; base and finite correction intervals are disjoint; retain raw cohort MJ before the final Q normalization.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`

- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ

- Amount rule: q_native=3.6*allocated design kWh; base and finite correction intervals are disjoint; retain raw cohort MJ before the final Q normalization.

- Value mode: Calculated value (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: Reference flow (`reference_flow`)

- Evidence kind: Collected record (`collected_record`)

- Collection protocol: `cp_design_electricity`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_design_electricity)
  - Upper: max(H_design_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for design_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Desktop computer workstation with display (`workstation`)

Eligible manufacturing q_native=D under guarded_asset; physical use of finalized/carried equipment makes zero new manufacturing supplier calls.

- Selected flow: Desktop computer workstation with display

- Flow property / unit: Number of items / Item(s)

- Amount rule: Eligible manufacturing q_native=D under guarded_asset; physical use of finalized/carried equipment makes zero new manufacturing supplier calls.

- Value mode: Calculated value (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: Reference flow (`reference_flow`)

- Evidence kind: Collected record (`collected_record`)

- Collection protocol: `cp_workstation`

- Sources: `ghg-product-2011`

###### Reserved virtual CPU compute service (`hosting`)

q_native is attributable vCPU count*occupied hours including assigned failed/idle/rework, excluding resources already included elsewhere.

- Selected flow: Reserved virtual CPU compute service

- Flow property / unit: Compute time / vCPU*h

- Amount rule: q_native is attributable vCPU count*occupied hours including assigned failed/idle/rework, excluding resources already included elsewhere.

- Value mode: Calculated value (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: Reference flow (`reference_flow`)

- Evidence kind: Collected record (`collected_record`)

- Collection protocol: `cp_hosting`

- Sources: `ghg-product-2011`

###### Fixed broadband data transfer service (`network`)

q_native=attributable bytes/1000000000, with supplier-included traffic removed; collect actual route and boundary.

- Selected flow: Fixed broadband data transfer service

- Flow property / unit: Data volume / GB

- Amount rule: q_native=attributable bytes/1000000000, with supplier-included traffic removed; collect actual route and boundary.

- Value mode: Calculated value (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: Reference flow (`reference_flow`)

- Evidence kind: Collected record (`collected_record`)

- Collection protocol: `cp_network`

- Sources: `ghg-product-2011`

###### Commissioned graphic design service package (`subcontract_design`)

q_native is the accepted compatible graphic-design subcontract package count; bound recursion at a verified supplier reference and exclude its resources from own records.

- Selected flow: Commissioned graphic design service package

- Flow property / unit: Number of items / Item(s)

- Amount rule: q_native is the accepted compatible graphic-design subcontract package count; bound recursion at a verified supplier reference and exclude its resources from own records.

- Value mode: Calculated value (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: Reference flow (`reference_flow`)

- Evidence kind: Collected record (`collected_record`)

- Collection protocol: `cp_subcontract_design`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_subcontract_design)
  - Upper: max(H_subcontract_design)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for subcontract_design
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

###### Accepted specialty design service package (`reference_design`)

Fixed reference output=1 Item(s). Q is the original finite positive compatible accepted cohort count, not fee, hours or model mass.

- Selected flow: Accepted specialty design service package

- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)

- Amount rule: 1 Item(s)

- Value mode: Fixed value (`fixed_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: Reference flow (`reference_flow`)

- Evidence kind: Collected record (`collected_record`)

- Collection protocol: `cp_reference_design`

- Sources: `ghg-product-2011`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Conditional physical model production (`model`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`model_electricity`)

q_native=3.6*allocated model-production kWh including warm-up, failed models, finishing and attributable idle use; do not duplicate design intervals.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`

- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ

- Amount rule: q_native=3.6*allocated model-production kWh including warm-up, failed models, finishing and attributable idle use; do not duplicate design intervals.

- Value mode: Calculated value (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: Reference flow (`reference_flow`)

- Evidence kind: Collected record (`collected_record`)

- Collection protocol: `cp_model_electricity`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_model_electricity)
  - Upper: max(H_model_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for model_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Fused filament fabrication desktop 3D printer (`fff_printer`)

Eligible manufacturing q_native=D under guarded_asset; match exact printer assembly and separately identify excluded components.

- Selected flow: Fused filament fabrication desktop 3D printer

- Flow property / unit: Number of items / Item(s)

- Amount rule: Eligible manufacturing q_native=D under guarded_asset; match exact printer assembly and separately identify excluded components.

- Value mode: Calculated value (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: Reference flow (`reference_flow`)

- Evidence kind: Collected record (`collected_record`)

- Collection protocol: `cp_fff_printer`

- Sources: `ghg-product-2011`

###### Unfilled polylactic acid filament (`pla_filament`)

Conditional uncoated unfilled PLA FFF route only. q_native=eligible native useful use+process spoilage+irreversible unused loss from stock_balance. Carried vectors post directly; finalized physical stock makes no new calls.

Mandatory material calculation linkage: pla_filament shall execute material_amount and stock_balance through cp_pla_filament, retaining actual original-portion attribution, physical/vector residuals and all review guards; current carried D_V posts directly through cohort_result.

- Selected flow: Unfilled polylactic acid filament

- Flow property / unit: Mass / kg

- Amount rule: Conditional uncoated unfilled PLA FFF route only. q_native=eligible native useful use+process spoilage+irreversible unused loss from stock_balance. Carried vectors post directly; finalized physical stock makes no new calls. Current carried D_V is only the actual consumed/lost original portion's attributable vector under this row's owned material protocol, retaining unused physical/vector remainder without new supplier calls.

- Value mode: Calculated value (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: Reference flow (`reference_flow`)

- Evidence kind: Collected record (`collected_record`)

- Collection protocol: `cp_pla_filament`

- Sources: `ghg-product-2011`

#### Outputs

##### Waste flows

###### Clean unfilled PLA scrap (`pla_waste`)

G is newly waste-designated clean PLA scrap from failed models/supports and actual discarded stock; retained nonwaste models are custody only. Waste generation is an output with zero supplier calls; treatment is a separate input.

- Selected flow: Clean unfilled PLA scrap

- Flow property / unit: Mass / kg

- Amount rule: G is newly waste-designated clean PLA scrap from failed models/supports and actual discarded stock; retained nonwaste models are custody only. Waste generation is an output with zero supplier calls; treatment is a separate input.

- Value mode: Calculated value (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: Reference flow (`reference_flow`)

- Evidence kind: Collected record (`collected_record`)

- Collection protocol: `cp_pla_waste`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pla_waste)
  - Upper: max(H_pla_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pla_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Actual separately completed PLA treatment (`treatment`)

#### Inputs

##### Product flows

###### Dry mechanical shredding and sieving of clean unfilled PLA scrap (`pla_treatment`)

Use only actual separately purchased batch completion K of clean uncoated unfilled PLA, entry weighed scrap to exit flakes/fines. Includes operator dry shredding and sieving and attributable energy/equipment; excludes collection, transport, washing, remelting and downstream flake/fines routes. q_native=incremental actual K, with compatible completed-input supplier S; receipt alone is not completion.

- Selected flow: Dry mechanical shredding and sieving of clean unfilled PLA scrap

- Flow property / unit: Completed input mass / kg

- Amount rule: Use only actual separately purchased batch completion K of clean uncoated unfilled PLA, entry weighed scrap to exit flakes/fines. Includes operator dry shredding and sieving and attributable energy/equipment; excludes collection, transport, washing, remelting and downstream flake/fines routes. q_native=incremental actual K, with compatible completed-input supplier S; receipt alone is not completion.

- Value mode: Calculated value (`calculated_value`)

- Specificity: Site-specific (`site_specific`)

- Normalization basis: per reference flow

- Basis kind: Reference flow (`reference_flow`)

- Evidence kind: Collected record (`collected_record`)

- Collection protocol: `cp_pla_treatment`

- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pla_treatment)
  - Upper: max(H_pla_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pla_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

The following specific ledger/capacity/event/settlement algorithms are candidate authored policy constrained by declared foreground protocols. GHG evidence supports only general reference, transparent-boundary and physical-relationship allocation principles; it does not prescribe these algorithms or constitute full LCA scientific approval.

| rule_id | Rule | source_ids |
| --- | --- | --- |
| pool_allocation | Subdivide first. Positive resource pool P requires complete finite nonnegative measured all-beneficiary drivers and finite positive total; q_native=P*d/sum(d_all). Known zero bypasses division; unknown/negative/nonfinite blocks. Final failed/idle/rework responsibility reaches actual output cohorts or remains a gap, never a zero-output sink. | ghg-product-2011 |
| guarded_asset | Before every branch validate finite nonnegative N0,R,C,d, 0<=R<=N0, 0<=d<=C, reconciled original finalized histories and finite signed carried V. Native R and already-expanded carried V are mutually exclusive for the same manufacturing portion. Valid d=0 preserves R,V,C/history without division even C=0. Positive d requires C>0: native D=R*d/C,R_next=R-D OR carried D_V=V*d/C,V_next=V-D_V; C_next=C-d. Known-zero burden bypasses division after guards but positive use still decrements C. Prospective evidenced revision changes C only, never N0,R,V or original history. Retirement settles residual once to actual responsible cohorts; preserve unknown responsibility as a gap. Stock commissioning transfers a linked parent stage with quantity mapping, not a full draw or cloned R. | ghg-product-2011 |
| manufacture_lineage | Each original manufacturing portion is finalized, unexpanded native-eligible, or already-expanded carried; never two states simultaneously. Only eligible native resource INPUT q_native can call a compatible supplier via q_native/S, with finite positive S in matching property/unit and inclusions. Carried draws post their finite signed vectors directly once. Finalized physical movements make zero new calls; retain prior reporting-cohort beneficiary ID,Q,posting key,quantity/vector basis and supplier version once in cumulative totals. Another cohort history stays there; unknown historical basis prevents a full total. Payment does not determine manufacture state. | ghg-product-2011 |
| stock_balance | On a single actual mass/component basis, opening+receipts+measured returns=closing+useful_use+process_spoilage+irreversible_unused_loss+other_evidenced_exits. Expand only eligible native use+spoilage+irreversible loss once; carried manufacturing portions post conserved vectors. Unknown physical loss fate is not air. Do not substitute substrate/component mass for gross contaminated waste mass. Execute material_amount through cp_pla_filament for actual original-portion carried attribution, retained physical/vector balances, homogeneous or specific-portion evidence, transfer lineage and review guards; never newly finalize unused closing stock. | ghg-product-2011 |
| waste_custody | For each original generating cohort ID and Q and interval: onsite_close=onsite_open+G-D+A_on; transit_close=transit_open+D-T+A_transit; operator_close=operator_open+T-K+A_operator. All intermediate compartments must be nonnegative. G is new designation only; openings/returns/transfers do not regenerate waste/manufacture. Signed measured adjustments record source AND destination AND direction AND time AND paired parent/segment IDs AND original cohort ID/Q, exclusive from base movements; internal debits/credits cancel and unknown external fates stay gaps. Actual K replaces only matched remaining forecast scope once with unique incremental settlement key; receipt does not prove K and received waste is not redispatched at final completion. Historical waste retains original Q. Treatment is an event obligation, not a durable lifetime fraction; no unproved credit or default yield. | ghg-product-2011 |
| finite_event | Own finite correction/support is a nonexchange event register cp_internal_event with original commission/cohort ID,Q,event ID,deadline,versions,matched pending scope,incremental completion and unique settlement key. Link actual performing design/model electricity, workstation, printer, hosting and network protocols and disjoint task intervals even with no new purchase. Distinguish actual absence, inclusion elsewhere, finalized manufacturing stage and unresolved resource attribution. Replace matching remaining forecast with actual increment, keep earlier actuals once; deadline alone does not prove completion. | ghg-product-2011 |


## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

All protocols retain raw cohort quantities; allocate before supplier expansion, combine cohort vectors and divide original Q once. Normalization fields declare only the final reporting basis.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_design_electricity | design | Electricity, alternating current | Process-owned primary record | current reporting cohort ID and original Q; source record IDs and interval start/end; actual performing process and site; geography and time; original parent stage and segment IDs; unique posting key; original beneficiary cohort IDs and Q and prior posting keys and quantity/vector bases; native/finalized/carried state; design meter opening and closing kWh; interval-resolved workstation/facility use; measured W and hours where integration is used; base/correction intervals; compatible supplier S and property and unit; supplier geography and time; actual process and supplier inclusions; E_supplier_j with ordered component identities and units; upstream version and overlap map; all-beneficiary physical driver values and units and total or exclusive-use evidence; failed/idle/rework final-cohort responsibility | Calibrated submeter; otherwise measured power-time integration, reconciled to parent meter. | MJ | Each actual interval/batch/event | Opening through delivery and finite pending scope | Named actual performing site and supplier | per reference flow | Original signed records, calibration, scope matching, uncertainty and version/key audit |
| cp_workstation | design | Desktop computer workstation with display | Process-owned primary record | current reporting cohort ID and original Q; source record IDs and interval start/end; actual performing process and site; geography and time; original parent stage and segment IDs; unique posting key; original beneficiary cohort IDs and Q and prior posting keys and quantity/vector bases; native/finalized/carried state; serial and model; CPU and memory and storage and graphics and display configuration and included components; stock-to-asset parent quantity mapping; original N0 and finalized histories; remaining native R or carried V; original capacity C0 and its evidenced basis and unit; current remaining C and actual d and capacity unit and prospective-revision evidence; all-beneficiary use; prospective revision and retirement responsibility; compatible supplier S and property and unit; supplier geography and time; actual process and supplier inclusions; E_supplier_j with ordered component identities and units; upstream version and overlap map; all-beneficiary physical driver values and units and total or exclusive-use evidence; failed/idle/rework final-cohort responsibility | Serial asset ledger and task-linked occupied hours; verify matching complete supplier configuration without invented mass/lifetime. | Item(s) | Each actual interval/batch/event | Opening through delivery and finite pending scope | Named actual performing site and supplier | per reference flow | Original signed records, calibration, scope matching, uncertainty and version/key audit |
| cp_hosting | design | Reserved virtual CPU compute service | Process-owned primary record | current reporting cohort ID and original Q; source record IDs and interval start/end; actual performing process and site; geography and time; original parent stage and segment IDs; unique posting key; original beneficiary cohort IDs and Q and prior posting keys and quantity/vector bases; native/finalized/carried state; job and task IDs; vCPU count and occupied hours; CPU model and memory and storage and region; failed/idle jobs; hardware/electricity/cooling/network inclusions; base/correction intervals; compatible supplier S and property and unit; supplier geography and time; actual process and supplier inclusions; E_supplier_j with ordered component identities and units; upstream version and overlap map; all-beneficiary physical driver values and units and total or exclusive-use evidence; failed/idle/rework final-cohort responsibility | Provider job exports and boundary statement, matched to task intervals; storage not included remains a specific gap. | vCPU*h | Each actual interval/batch/event | Opening through delivery and finite pending scope | Named actual performing site and supplier | per reference flow | Original signed records, calibration, scope matching, uncertainty and version/key audit |
| cp_network | design | Fixed broadband data transfer service | Process-owned primary record | current reporting cohort ID and original Q; source record IDs and interval start/end; actual performing process and site; geography and time; original parent stage and segment IDs; unique posting key; original beneficiary cohort IDs and Q and prior posting keys and quantity/vector bases; native/finalized/carried state; session and task IDs; byte counters; byte-to-GB conversion; local router/access/core/datacentre boundary; supplier-included traffic; base/correction intervals; compatible supplier S and property and unit; supplier geography and time; actual process and supplier inclusions; E_supplier_j with ordered component identities and units; upstream version and overlap map; all-beneficiary physical driver values and units and total or exclusive-use evidence; failed/idle/rework final-cohort responsibility | Matched transfer logs; no universal energy-per-GB factor. | GB | Each actual interval/batch/event | Opening through delivery and finite pending scope | Named actual performing site and supplier | per reference flow | Original signed records, calibration, scope matching, uncertainty and version/key audit |
| cp_subcontract_design | design | Commissioned graphic design service package | Process-owned primary record | current reporting cohort ID and original Q; source record IDs and interval start/end; actual performing process and site; geography and time; original parent stage and segment IDs; unique posting key; original beneficiary cohort IDs and Q and prior posting keys and quantity/vector bases; native/finalized/carried state; subcontract brief and accepted deliverable IDs; graphic function and extent and quality and period; compatible accepted package count; rights and iterations; actual supplier scope; own-meter overlap; compatible supplier S and property and unit; supplier geography and time; actual process and supplier inclusions; E_supplier_j with ordered component identities and units; upstream version and overlap map; all-beneficiary physical driver values and units and total or exclusive-use evidence; failed/idle/rework final-cohort responsibility | Contract, acceptance and supplier dataset matched by function; this card does not represent other specialty design subcontracts. | Item(s) | Each actual interval/batch/event | Opening through delivery and finite pending scope | Named actual performing site and supplier | per reference flow | Original signed records, calibration, scope matching, uncertainty and version/key audit |
| cp_model_electricity | model | Electricity, alternating current | Process-owned primary record | current reporting cohort ID and original Q; source record IDs and interval start/end; actual performing process and site; geography and time; original parent stage and segment IDs; unique posting key; original beneficiary cohort IDs and Q and prior posting keys and quantity/vector bases; native/finalized/carried state; model meter opening and closing kWh; printer warm-up/build/failed/idle/finishing intervals; measured W and hours where used; overlap map; compatible supplier S and property and unit; supplier geography and time; actual process and supplier inclusions; E_supplier_j with ordered component identities and units; upstream version and overlap map; all-beneficiary physical driver values and units and total or exclusive-use evidence; failed/idle/rework final-cohort responsibility | Calibrated machine/subprocess meter or validated measured W*h/1000, reconciled to facility electricity. | MJ | Each actual interval/batch/event | Opening through delivery and finite pending scope | Named actual performing site and supplier | per reference flow | Original signed records, calibration, scope matching, uncertainty and version/key audit |
| cp_fff_printer | model | Fused filament fabrication desktop 3D printer | Process-owned primary record | current reporting cohort ID and original Q; source record IDs and interval start/end; actual performing process and site; geography and time; original parent stage and segment IDs; unique posting key; original beneficiary cohort IDs and Q and prior posting keys and quantity/vector bases; native/finalized/carried state; serial and model; printer assembly and build configuration and included components; stock-to-asset parent quantity mapping; original N0 and finalized histories; remaining native R or carried V; original capacity C0 and its evidenced basis and unit; current remaining C and actual d and capacity unit and prospective-revision evidence; all-beneficiary actual build/failed/idle use; prospective revision and retirement responsibility; compatible supplier S and property and unit; supplier geography and time; actual process and supplier inclusions; E_supplier_j with ordered component identities and units; upstream version and overlap map; all-beneficiary physical driver values and units and total or exclusive-use evidence; failed/idle/rework final-cohort responsibility | Serial equipment ledger and measured attributable use; commissioning transfers remaining burden, never consumes the whole machine automatically. | Item(s) | Each actual interval/batch/event | Opening through delivery and finite pending scope | Named actual performing site and supplier | per reference flow | Original signed records, calibration, scope matching, uncertainty and version/key audit |
| cp_pla_filament | model | Unfilled polylactic acid filament | Process-owned primary record | current reporting cohort ID and original Q; source record IDs and interval start/end; actual performing process and site; geography and time; original parent stage and segment IDs; unique posting key; original beneficiary cohort IDs and Q and prior posting keys and quantity/vector bases; native/finalized/carried state; polymer/grade and supplier batch; measured opening mass and receipts and returns and closing mass; useful incorporated mass; supports/failed model process spoilage; irreversible unused loss and measured fate; other actual exits; mutually exclusive native/finalized/carried stage quantities; original beneficiary cohort IDs and Q and posting keys and original supplier/vector bases; accepted/retained/returned model custody; no inferred air fate; compatible supplier S and property and unit; supplier geography and time; actual process and supplier inclusions; E_supplier_j with ordered component identities and units; upstream version and overlap map; all-beneficiary physical driver values and units and total or exclusive-use evidence; failed/idle/rework final-cohort responsibility; original lot/manufacturing subportion and exclusive state map; carried source remaining physical M and actual kg/component basis; corresponding finite signed ordered V with component identities/units and immutable original quantity/vector basis; evidenced homogeneity or exact heterogeneous subportion-to-vector map; each actual beneficiary draw m split into disjoint useful use/spoilage/irreversible unused loss; complete all-beneficiary draw and transfer coverage; original beneficiary/current cohort/Q and unique posting/segment/time keys; current D_V and retained M_next/V_next; paired source/destination physical/vector debits/credits and event order; unresolved mapping/history review gaps | Calibrated scale and batch stock ledger, supported by actual grade specification and component-consistent mass reconciliation. Execute material_amount and stock_balance on actual original portions before cohort_result; reconcile physical and ordered-vector balances, retain unused closing/transfer portions, and flag missing trustworthy maps for methodology review. | kg | Each actual interval/batch/event | Opening through delivery and finite pending scope | Named actual performing site and supplier | per reference flow | Original signed records, calibration, scope matching, uncertainty and version/key audit |
| cp_pla_treatment | treatment | Dry mechanical shredding and sieving of clean unfilled PLA scrap | Process-owned primary record | current reporting cohort ID and original Q; source record IDs and interval start/end; actual performing process and site; geography and time; original parent stage and segment IDs; unique posting key; original beneficiary cohort IDs and Q and prior posting keys and quantity/vector bases; native/finalized/carried state; operator and actual technology; batch entry/exit weights and dates; clean PLA acceptance and contamination; all three custody openings and their original generating cohort ID and Q; original generating cohort ID and Q for G,D,T,K; G,D,T,K; measured signed compartment adjustments with source and destination and direction and time and paired parent and segment IDs and original cohort ID and Q; exclusive base-versus-adjustment classification; matched pending version/scope; unique incremental settlement key; flakes/fines/residual weights and actual downstream destinations and unknown fates; compatible completed-input supplier S; compatible supplier S and property and unit; supplier geography and time; actual process and supplier inclusions; E_supplier_j with ordered component identities and units; upstream version and overlap map; all-beneficiary physical driver values and units and total or exclusive-use evidence; failed/idle/rework final-cohort responsibility | Actual operator batch completion certificate and measured input/output mass balance, separate from dispatch/receipt invoices. | kg | Each actual interval/batch/event | Opening through delivery and finite pending scope | Named actual performing site and supplier | per reference flow | Original signed records, calibration, scope matching, uncertainty and version/key audit |
| cp_reference_design | design | Accepted specialty design service package | Process-owned primary record | current reporting cohort ID and original Q; source record IDs and interval start/end; actual performing process and site; geography and time; original parent stage and segment IDs; unique posting key; original beneficiary cohort IDs and Q and prior posting keys and quantity/vector bases; native/finalized/carried state; commission and client and accepted deliverable IDs; actual functional stratum; magnitude and quality criteria and acceptance evidence; delivery period; compatible accepted Q; finite follow-up duty and deadline; material/physical-model custody; original reporting cohort ID and Q | Signed brief and acceptance register; require all reference qualifiers; rejected work retains actual responsible final-cohort attribution. | Item(s) | Each actual interval/batch/event | Opening through delivery and finite pending scope | Named actual performing site and supplier | per reference flow | Original signed records, calibration, scope matching, uncertainty and version/key audit |
| cp_pla_waste | model | Clean unfilled PLA scrap | Process-owned primary record | current reporting cohort ID and original Q; source record IDs and interval start/end; actual performing process and site; geography and time; original parent stage and segment IDs; unique posting key; original beneficiary cohort IDs and Q and prior posting keys and quantity/vector bases; native/finalized/carried state; new discard designation and gross clean PLA mass; parent material batch and original generating cohort ID and Q; onsite/transit/operator opening with each original generating cohort ID and Q; dispatch D and receipt T and incremental actual completion K; measured signed adjustments with source and destination and direction and time and paired parent and segment IDs; exclusive base/adjustment classification; retained/returned nonwaste models; measured unknown fate and contamination | Weighed waste-designation register and matched segment custody records; no fixed waste yield. | kg | Each actual interval/batch/event | Opening through delivery and finite pending scope | Named actual performing site and supplier | per reference flow | Original signed records, calibration, scope matching, uncertainty and version/key audit |
| cp_internal_event | design | Finite own correction event register | Nonexchange event register | current reporting cohort ID and original Q; source record IDs and interval start/end; actual performing process and site; geography and time; original parent stage and segment IDs; unique posting key; original beneficiary cohort IDs and Q and prior posting keys and quantity/vector bases; native/finalized/carried state; original commission ID; event ID and actual performing process; contract deadline; task intervals; forecast version and matched remaining scope; incremental actual completion version; pending/completed scope; unique once-only settlement key; links cp_design_electricity cp_workstation cp_hosting cp_network and actual model task cp_model_electricity cp_fff_printer cp_pla_filament; evidence of actual absence/inclusion/finalized stage/exact attribution gap for each resource | Match contract, task, actual resource and completion records version-by-version; own work is not purchased support. | event register; resources remain in owned protocols | Each version and actual increment | Original duty through completion and remaining pending scope | Actual performing process and site | Actual increment replaces matching remaining forecast once; previous actuals retained once, never sum versions | Contract, resource logs, version scopes and unique-key reconciliation |


### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| pool_amount | All shared pools | q_native=P*d/sum(d_all), subdivide and apply pool_allocation guards; never pre-divide Q. | Pool P and unit; current cohort d and unit; all-beneficiary drivers and total; failed/idle/rework final responsibility; current cohort ID and original Q | Raw cohort quantity | ghg-product-2011 |
| electricity_amount | design_electricity model_electricity | E_kWh=closing_kWh-opening_kWh or sum(measured_W*hours)/1000; after allocation q_native=3.6*E_kWh. | opening_kWh; closing_kWh; measured_W; measured_hours; interval and process ownership; all-beneficiary drivers and units and total; supplier S and property and unit and inclusions; current cohort ID and original Q | Raw cohort MJ | ghg-product-2011 |
| asset_amount | workstation fff_printer | Apply guarded_asset, native D=R*d/C OR carried D_V=V*d/C; zero draw/known zero burden follow guarded branches, preserve histories. | original N0; remaining R or signed V; C and capacity basis and unit; actual d; serial and model; parent stage and stock-to-asset mapping; finalized histories and original beneficiary IDs and Q and keys and vector basis; current cohort ID and original Q; supplier S and property and unit and inclusions; retirement responsibility | Native D or direct D_V and conserved residual | ghg-product-2011 |
| material_amount | pla_filament | Apply stock_balance; q_native includes only eligible native useful use, process spoilage and irreversible unused loss; carried posts directly, finalized makes no new call. Classify actual useful_use, process_spoilage and irreversible_unused_loss into disjoint original lot/manufacturing portions and mutually exclusive native/carried/finalized states. Only the pre-existing vector attributable to the actual consumed/lost carried original portion enters the current beneficiary/cohort; a new posting shall not finalize unused closing or transferred stock by relabeling it. Preserve already-finalized still-stocked history, original beneficiary ID/Q/key and quantity/vector basis. For each carried source portion retain remaining physical M on the actual PLA kg/component basis, corresponding finite signed ordered V with component identities/units and immutable original quantity/vector basis, each actual beneficiary draw m split into nonoverlapping use/spoil/loss, and complete all-beneficiary draw/transfer coverage. An evidenced homogeneous original portion whose unchanged quantity/vector basis supports proportional draws uses finite M,m>=0 and m<=M, validated before branching: m=0 preserves M,V without division even M=0; positive m requires M>0, D_V=(m/M)*V componentwise, M_next=M-m, V_next=V-D_V. Signed environmental V is not a nonnegative physical quantity; valid positive m decrements M even with zero V. Sequential beneficiary draws and transfers cannot exceed the physical source quantity or duplicate V. For an evidenced heterogeneous/specific-portion map, draw exactly the existing vector mapped to the actual consumed/lost original subportion and retain its physical/vector remainder; do not impose homogeneous averaging on heterogeneous grades/segments or substitute gross contaminated waste for original filament/component mass. Missing trustworthy split/map, incompatible units, inconsistent histories or M=0 with unexplained residual V requires methodology review and prevents a complete result for this branch, never a zero result or invented factor. Paired returns/transfers preserve original portion lineage and basis and move matched quantity/vector by source debit/destination credit with unique segment/time keys; execute draws and transfer movements on disjoint actual portions in event order, without manufacturing calls or cloned V. Never supplier-expand V. Consumable physical M cannot be prospectively revised as asset service capacity C; guarded_asset/asset_amount remain unchanged. Post current D_V directly in cohort_result and divide original Q only once. | opening kg; receipts kg; returns kg; closing kg; useful use kg; process spoilage kg; irreversible unused loss kg; other measured exits; stage states and original history; original cohort IDs and Q and keys; supplier S and property and unit and inclusions; original lot/manufacturing subportion and exclusive state map; carried source remaining physical M and actual kg/component basis; corresponding finite signed ordered V with component identities/units and immutable original quantity/vector basis; evidenced homogeneity or exact heterogeneous subportion-to-vector map; each actual beneficiary draw m split into disjoint useful use/spoilage/irreversible unused loss; complete all-beneficiary draw and transfer coverage; original beneficiary/current cohort/Q and unique posting/segment/time keys; current D_V and retained M_next/V_next; paired source/destination physical/vector debits/credits and event order; unresolved mapping/history review gaps | Raw native cohort kg, current carried D_V and conserved physical/vector remainder | ghg-product-2011 |
| digital_amount | hosting network subcontract_design | Hosting is allocated vCPU count*hours; network allocated bytes/1000000000; subcontract compatible accepted packages; remove overlap separately. | vCPU count; occupied hours; measured bytes; byte conversion; compatible accepted package count; original cohort ID and Q; all-beneficiary drivers and units and total; supplier S and property and unit and geography and time and inclusions; overlap map | Raw cohort vCPU*h or GB or Item(s) respectively | ghg-product-2011 |
| custody_amount | pla_waste pla_treatment | Apply waste_custody and check each compartment; G makes no calls; q_native=incremental actual K, replaces matched pending scope once. | onsite_open; transit_open; operator_open; G; D; T; K; A_on; A_transit; A_operator; adjustment source and destination and direction and time and paired parent and segment IDs; exclusive base or adjustment classification; original generating cohort ID and Q; completed-input supplier S and property and unit and geography and time and inclusions; matched pending version and scope; unique incremental settlement key | Each nonnegative closing and actual completed input kg | ghg-product-2011 |
| cohort_result | Final reference flow result | B_new=sum((q_native_j/S_j)*E_supplier_j)+sum(direct_vectors)+sum(carried_draws); B_total=B_new+sum(unique prior vectors of original reporting cohort); result=B_total/Q once. S_j finite positive and compatible, V is not S. Unknown prior basis limits reporting to incremental subtotal. | allocated raw cohort q_native_j; compatible S_j and property and unit; E_supplier_j and ordered component identities and units; direct vectors; carried draws; reporting-cohort prior vectors and original IDs and Q and posting keys and bases; original Q; matched actual/forecast versions | Result per 1 Item(s) reference service and subtotal limits | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |


### Synthetic arithmetic demonstration

All numbers, histories, supplier versions and capacities are synthetic demonstrations, not measured factors or default lives. Reporting cohort A has original Q=4 compatible accepted packages; H/Q2 is another cohort. Every environmental vector is ordered (abstract component alpha, abstract component beta), with units u_alpha and u_beta respectively, not physical mass or characterized impacts. Suppliers are synthetic versions declared below; identity of historical/current versions is an explicit synthetic assumption, not retrospective revaluation.

| Account | Synthetic raw cohort quantity/state | Synthetic supplier reference/boundary | Contribution before Q |
| --- | --- | --- | --- |
| Design electricity | 60kWh pool; measured A driver12h and other final cohorts8h, total20h including assigned failed/idle; A=36kWh=129.6MJ, excludes event | elec-v1, S=12MJ, E=(6,2), point-of-use supply | (64.8,21.6) |
| Model electricity | Exclusive model production10kWh=36MJ including failed builds | elec-v1, S=12MJ, E=(6,2) | (18,6) |
| Event F electricity | Final actual2kWh=7.2MJ; matched remaining forecast3kWh replaced | elec-v1, S=12MJ, E=(6,2) | (3.6,1.2) |
| Workstation W | Original N0=1, original capacity100h; historical d20h finalized .2 Item(s) belongs A/Q4/key W-prior, original vector(4,1). Opening R=.8,C=80h; current d20h=18base+2event F; D=.2,R_next=.6,C_next=60h | W-v1 complete workstation manufacture, S=2 Item(s), E=(40,10); same explicit synthetic original basis | New(4,1), retain prior(4,1) once |
| Printer P | Stock1 Item(s) commissioned into linked original P stage, R=1 unchanged by commissioning; N0=1,C=100h, actual d10h,D=.1,R_next=.9,C_next=90h | P-v1 complete printer manufacture, S=2 Item(s), E=(60,20) | (3,1) |
| Hosting and network | Hosting6vCPU*h including F1; network2GB including F.5; each allocated with overlap removed | host-v1 S=3vCPU*h,E=(3,1), remote hardware/electricity/cooling included, separate network excluded; net-v1 S=4GB,E=(8,4), matching transfer hardware/electricity included | Respectively(6,2) and(4,2) |
| Native PLA stage L | Opening2kg+receipt1kg=closing1kg+useful1.5kg+spoilage.3kg+irreversible unused discard.2kg; q_native=2kg. Measured .2kg remains solid waste, not air | L-v1 filament manufacture, S=5kg,E=(10,5) | (4,2) |
| Finalized PLA stage L0 | Opening.4kg is physical stock with already finalized manufacture; current useful.3kg+spoilage.1kg, closing0. Original vector(.8,.4) belongs A/Q4/key L0-prior, original S=5kg,E=(10,5),L-v1; zero new calls | Original .4kg/vector basis frozen, not revalued by physical use | New(0,0), retain prior(.8,.4) once |
| Actual PLA treatment | A new G=.6kg=.3+.2+.1; final actual K=.6kg | treat-v1, S=2kg completed input, E=(4,2), listed dry shred/sieve boundary only | (1.2,.6) |


A useful model PLA totals1.8kg retained as nonwaste physical models, not G. Listed new B_new=(108.6,37.4); only A prior history(4,1)+(.8,.4)=(4.8,1.4). Cumulative B_total=(113.4,38.8), divided original Q4 once gives(28.35,9.7). This is a represented subtotal: particle/species emissions, actual other materials/facility resources and downstream flake/fines treatment remain unverified, never zero or a complete total impact. Synthetic subcontract register is zero, proving no graphic subcontract in this example, not absence throughout the category.

F is an own correction event of A/Q4 and original commission A-brief, deadline tF, unique key F-final-v2. v1 remaining electricity forecast3kWh is completely replaced by v2 final actual2kWh. Actual resources also include workstation2h, hosting1vCPU*h and network.5GB already in the table; actual no-job evidence supports no model production. F contribution=(3.6,1.2)+(.4,.1)+(1,1/3)+(1,.5)=(6,32/15), included above, never added again. With unchanged non-electric resource assumptions forecast was(7.8,41/15), not added to actual. Hardware/hosting/network exist and have owned records, not erased by absence of new purchase. Final pending scope is empty.

A waste custody opens at0 in each compartment: G=.6,D=.5,T=.4,K=.2kg leaves onsite.1,transit.1,operator pending.2kg, all nonnegative. Actual K=.2 posts(.4,.2); remaining forecast.4kg vector(.8,.4) is disclosed separately, not actual. Final increments only D=.1,T=.2,K=.4kg close all three at0. Cumulative actual K=.6/vector(1.2,.6), only incremental(.8,.4) replaces remaining forecast; never redispatch the earlier received.4kg. Completed batch synthetic measured outputs are flakes.54kg and fines.06kg; downstream routes remain gaps, no recycling credit. Another generating cohort H/Q2 has historical onsite opening.2kg; actual D=T=K=.2 closes it, treatment vector(.4,.2) stays H, not A and no regeneration.

Isolated paired-return challenge, not added to base totals: original cohort R/Q1,parent R-parent,segment R-seg,operator opening.1kg. Departure A_operator=-.1,A_transit=+.1 leaves onsite0,transit.1,operator0; arrival same segment A_transit=-.1,A_on=+.1 leaves onsite.1,transit0,operator0. Record source operator,destination site,actual direction and departure/arrival times. G=D=T=K=0; internal adjustments cancel, no new generation/manufacture/completed treatment.

Separate carried alternative, replacing table W, never adding: original whole W manufacture was expanded on S=2 Item(s),E=(40,10),W-v1 into(20,5),original N0=1,capacity100h. Historical d20h vector(4,1) belongs A/Q4/key W-prior. Thus R=0,remaining V=(16,4),C=80h; current d20h directly draws D_V=(4,1),V_next=(12,3),C_next=60h,zero new manufacture calls,retain A prior once. Ordered components/units remain(alpha/u_alpha,beta/u_beta); never copy R from another account.

Separate future branches after base native W draw: evidenced prospective revision C60h to120h preserves N0=1,R=.6 and original history; later actual d30h yields D=.15,R_next=.45,C_next=90h,vector(3,.75) on the same compatible synthetic reference. OR immediate retirement with evidenced actual A responsibility settles residual R=.6 to(12,3), then no reuse of that settled stage. Branches are alternatives, neither added to current totals. Valid d0,C0,R>0 preserves state without division; unknown/negative states block first. Known R0 with valid positive d still reduces C, no0/0.

Independent explicitly synthetic carried-PLA challenge, not added to A or its (28.35,9.7) result: original source portion L-C is evidenced homogeneous unfilled PLA filament with unchanged original 1 kg/vector basis, remaining M=1 kg, native R=0 and pre-existing V=(10 xU,-2 yU), ordered abstract components abstract_x/xU and abstract_y/yU. Cohort C/original Q=2/key L-C/draw1 actually consumes useful0.25 kg, spoilage=irreversible unused loss=0, with no other beneficiary or transfer. material_amount gives D_V=(2.5 xU,-0.5 yU), M_next=0.75 kg, V_next=(7.5 xU,-1.5 yU), zero supplier calls; 1=0.25+0.75 and both vector components conserve. Posting the whole V now and marking unused0.75 kg finalized is inadmissible even if aggregate vector conservation holds. A later paired transfer of retained0.75 kg moves exactly its retained vector/basis, not another current draw. m=0 preserves valid state; positive m with zero V still decrements M; a heterogeneous portion without a trustworthy specific map or M=0 with unexplained V requires methodology review instead of this homogeneous formula. No actual factor, grade recipe or study quantity is implied.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| scope_quality | Service and models | Match function,magnitude,technical/aesthetic quality,period and physical deliverables; fee alone is not FU. | Signed brief,acceptance,rights |
| complete_resources | Actual performing resources | For each resource prove inclusion,actual absence,inclusion elsewhere,finalized history or exact gap; calibrated measurement,scope/period complete. | Resource logs,meters,supplier boundaries |
| histories | All stages and duties | Immutable original ID/Q/bases/keys; carried vectors/native quantities exclusive; reconcile each compartment/version. | Original ledgers,receipts,matched versions,keys |


## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| reference_complete | Require all ordered qualifiers, finite positive original Q, compatible accepted scope and fixed reference output one; count support is not service flow identity. | ghg-product-2011 |
| ledger_complete | Check every raw protocol operand and original ID/Q, native/carried/finalized exclusivity, finite guards, all-beneficiary responsibility, supplier S/property/unit/geography/time/inclusions, physical stock and every custody compartment, unique prior keys and incremental settlement/version matching. Unknowns stay explicit and block full coverage claims. Enforce material_amount carried-portion guards; reject premature finalization of unused stock and duplicated vector draws/transfers; unknown heterogeneous mapping or unexplained zero-M residual V prevents a complete branch result. | ghg-product-2011 |
| one_normalization | Allocate raw cohort resources, expand eligible upstream INPUT q_native/S once, add direct species/carried/prior reporting-cohort vectors once, then divide original Q once. Waste/direct elementary/reference outputs and finalized physical movements make no supplier calls. Direct emissions require actual species/compartment and measured/model-specific basis; no CO2 shortcut for non-CO2 species. | ghg-product-2011 |


## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Reusable secondary dataset for declared reference service production |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Function/quality/period-compatible downstream study with boundaries,histories and coverage limits |
| excluded_use | Unsupported cross-function comparison,full advertising,own-account originals,automatic avoided-impact or legal compliance claims |
| required_metadata | All reference qualifiers; original cohort ID/Q; supplier S/property/unit/geography/time/inclusions; original stages/history keys; actual/forecast versions |
| required_quality_disclosure | Represented resources/exact gaps; unverified UUIDs; incremental/cumulative limits; pending performance/settlement duties; candidate policy and source-use limits |
| update_trigger | Actual technology,material,supplier boundary,quality,capacity basis,historical evidence or duty completion changes |


## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-3-2025 | official_guidance | UNSD, Central Product Classification Version 3.0 Explanatory Notes, 30 June 2025. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Complete relevant pages429–436,parent839,leaf83919,neighbours and83611; classification identity only,not environmental factors/ledger methodology. |
| ghg-product-2011 | official_guidance | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011). https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Complete PDF pages30,33,38,44,64,65: general GHG principles for service reference,boundary disclosure and allocation. Specific algorithms are explicitly candidate authored policy,not full LCA approval,empirical technology,default life or industry average. |
