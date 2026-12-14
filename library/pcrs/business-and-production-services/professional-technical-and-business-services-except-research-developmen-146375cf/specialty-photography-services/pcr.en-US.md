---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.specialty-photography-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Specialty photography services

## 1. Scope and Applicability

This category covers aerial photography of landscapes, structures and surfaces, underwater photography, medical and biological photography, photomicrography and other photography using special apparatus or techniques across suppliers and brands. Digital capture and physical film, processing, physical prints and digital delivery are conditional routes. The listed inventory examples do not limit the category. Survey photogrammetry and satellite data collection (83421), press photographers/photojournalists (844), and x-rays, scans and other diagnostic imaging (93196) are excluded. Medical photography here is documentation photography; this PCR gives no clinical procedure or patient-care guidance. Separately supplied restoration/retouching (83815), other photography/microfilming (83819) and processing for others (83820) retain their own service identities. Bundled processing needed for the accepted special-photography output stays visible without relabelling the other services. Classification supports identity only.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.specialty-photography-services |
| classification_refs | CPC 3.0 83814 |
| covered_products | Aerial, underwater, medical/biological, photomicrographic and other specialty photography |
| excluded_products | Survey, satellite, press and diagnostic imaging exclusions in scope |
| representative_product | One technology/imagery/delivery-qualified commission, no fixed brand |
| production_route | Actual special-apparatus capture; conditional processing and physical/digital delivery |
| market_state | Accepted service output with declared finite follow-up scope |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide qualified specialty photographic output |
| How much | One accepted commission |
| How well | Declare subject and use, captured/delivered image quantity, resolution/scale/colour/readability and acceptance criteria; no clinical diagnostic performance substitution |
| How long or cycle | Actual mission interval, delivery time and finite-duty deadline |
| reference_flow_link | service_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Specialty photography commission |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | subject and use; special apparatus and technique; image quantity and quality acceptance; geography and time; processing and delivery scope; finite duties and deadline; original cohort ID and Q; customer artifact and specimen custody |

Count support does not establish service-flow identity. Declare every required qualifier individually; do not replace an unresolved service UUID with another service or the count-property UUID.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_basis | service_output | Number of items | Item(s) | Q is finite positive original accepted cohort count; divide by Q once at final expansion. |
| electricity_conversion | capture_electricity; finish_electricity | Net calorific value | MJ | kWh*3.6=MJ; W*h/1000=kWh; use calibrated meter or evidenced power-time model. |
| supplier_compatibility | all inputs | row-specific property | row-specific unit | S must match property/unit and scope; vector V cannot replace S. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Declared site/suppliers, subject custody and native/carried/finalized resource stages |
| starting_condition_role | Foreground starting point and supplier responsibility disclosure |
| product_classification_scope | Full specialty-photography category, functionally stratified |
| recursive_input_rule | Record accepted specific same-category outsourced task and compatible supplier reference; inspect overlap, do not recursively copy self. |
| upstream_dataset_requirement | Each actual input requires an independently qualified supplier scope and S; missing evidence remains a gap. |
| disclosure | Disclose inclusions, exclusions, responsibility intervals, original-artifact custody and unverified routes individually. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_resources | Declare actual apparatus, serial and model, components and supplier inclusions; lighting, mounts, protective housings, microscope optics, cameras, aircraft/boat operations, positioning and repeat attempts, travel, accommodation, computing hardware, storage, network, site utilities and operational wastes are assessed individually. Aircraft operations are not inferred from camera electricity. Purchased flight or boat support requires actual technology, mission/occupied time, route and supplier boundary including fuel, emissions and equipment responsibility; add distinct atomic inputs for actual omissions. Own aircraft/boat routes require each actual fuel, chemical, equipment and species-specific emission card and evidence before quantification. Do not force them through purchased service cards. Clinical care, specimen production and downstream client activities require their own goal/scope-appropriate methods; customer-owned specimens/artifacts are custody, not newly manufactured products by default. | `ghg-product-2011` |
| candidate_limits | The reference definition, inclusion of attributable capital/overheads, conserved accounts and event/custody rules below are authored candidate policy requiring scientific review. ghg-product-2011 supplies general scope, disclosure and allocation principles (PDF29–33,38,44,64–65), not universal mandatory capital inclusion, a specialty-photography recipe, empirical capacity, inventory factor, clinical protocol or proof of full non-GHG LCA coverage. un-cpc3-2025 supplies classification only. No empirical amount ranges or lifetimes are prescribed. | `ghg-product-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| capture | Special capture and mission support | required | Actual commission | Foreground | Original cohort Q |
| finish | Processing and delivery | required | Agreed delivery and finite duties | Foreground | service_output |
| waste | Completed spent-fixer treatment | conditional | Actual specified chemistry and technology | Operational treatment | Original generating cohort Q |

### Process: Special capture and mission support (`capture`)

#### Inputs

##### Product flows

###### Capture electricity (`capture_electricity`)

Actual capture lighting, camera charging and microscopy electricity; disjoint meter intervals, excluding supplier-included operation.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Meter end-start in kWh times 3.6; or logged W*h/1000 times 3.6; allocate cohort MJ before expansion.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capture_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_capture_electricity)
  - Upper: max(H_capture_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for capture_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Digital camera manufacture draw (`camera_asset`)

Conditional actual digital camera; lens and sensor component inclusions must match supplier.

- Selected flow: Digital still camera
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Apply asset_accounts to native D in Item(s), or post D_V directly; never expand a carried draw.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_camera_asset`
- Sources: `ghg-product-2011`

###### Microscope manufacture draw (`microscope_asset`)

Actual photomicrography optics; exclude camera already counted in camera_asset.

- Selected flow: Optical microscope
- Flow property / unit: Number of items / Item(s)
- Amount rule: Native D or carried D_V under asset_accounts; measured hours/cycles capacity on one consistent stage basis.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_microscope_asset`
- Sources: `ghg-product-2011`

###### Underwater housing manufacture draw (`housing_asset`)

Actual underwater housing as a distinct asset; rinsing, seals and maintenance need actual separate resources or gaps.

- Selected flow: Underwater camera housing
- Flow property / unit: Number of items / Item(s)
- Amount rule: Native D or carried D_V under asset_accounts.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_housing_asset`
- Sources: `ghg-product-2011`

###### Purchased helicopter mission operation (`helicopter_support`)

Conditional actual purchased crewed helicopter operation, departure through landing; supplier includes actual fuel, aircraft manufacture/maintenance shares and direct emissions. Missing inclusions block a complete route.

- Selected flow: Crewed helicopter photographic flight operation
- Flow property / unit: Time / h
- Amount rule: Allocate actual occupied mission hours including positioning, aborted attempts and standby evidenced in supplier scope; q_native/S for compatible h.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_helicopter_support`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_helicopter_support)
  - Upper: max(H_helicopter_support)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for helicopter_support
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased boat mission operation (`boat_support`)

Conditional actual purchased diesel workboat support; compatible departure-to-return scope including fuel, manufacture/maintenance shares and direct emissions. Diving gas, life support and other actual resources need individual evidence/cards.

- Selected flow: Crewed diesel workboat photographic support operation
- Flow property / unit: Time / h
- Amount rule: Allocate occupied mission hours including positioning, failed attempts and actual standby; expand eligible h once.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_boat_support`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_boat_support)
  - Upper: max(H_boat_support)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for boat_support
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Actual rail travel (`rail_travel`)

Conditional actual staff passenger rail travel; other travel/accommodation routes need distinct cards and supplier evidence.

- Selected flow: Electric passenger rail transport
- Flow property / unit: Passenger-distance / person*km
- Amount rule: Actual passengers times route km; allocate original cohort shares before q_native/S.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_rail_travel`
- Sources: `ghg-product-2011`

###### Actual film stock consumption and loss (`film_stock`)

Conditional declared silver-halide polyester film product; no inferred silver fraction. Other actual film products need distinct cards.

- Selected flow: Silver-halide polyester-base photographic film
- Flow property / unit: Mass / kg
- Amount rule: Eligible native useful use+spoilage+irreversible unused loss under stock_accounts; intact closing film excluded; actual physical waste separately identified.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_film_stock`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_film_stock)
  - Upper: max(H_film_stock)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for film_stock
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Processing and delivery (`finish`)

#### Inputs

##### Product flows

###### Processing and delivery electricity (`finish_electricity`)

Actual local processing, delivery and finite follow-up intervals; hosting and network outside this meter require separate supplier evidence or named gaps.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Disjoint kWh times 3.6 including cp_followup actual intervals; retain each forecast/actual version separately.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_finish_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_finish_electricity)
  - Upper: max(H_finish_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for finish_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Workstation manufacture draw (`workstation_asset`)

Actual local processing/delivery hardware, including finite follow-up; record processor, memory, storage, display and network-device inclusions.

- Selected flow: Desktop computer workstation
- Flow property / unit: Number of items / Item(s)
- Amount rule: Native D or carried D_V under asset_accounts; include cp_followup actual hardware draw once.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_workstation_asset`
- Sources: `ghg-product-2011`

###### Measured fixer salt (`fixer_salt`)

Only where actual formulation uses this specific salt; never substitute active salt kg for gross solution kg. Developer, stop bath and other actual ingredients remain distinct required route cards or gaps.

- Selected flow: Sodium thiosulfate pentahydrate
- Flow property / unit: Mass / kg
- Amount rule: Eligible salt useful use+spoilage+irreversible unused loss on the same chemical basis under stock_accounts.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_fixer_salt`
- Sources: `ghg-product-2011`

###### Actual potable water (`water_supply`)

Conditional actual potable grade for preparation/rinsing; alternate grades require separate identity.

- Selected flow: Supplied potable tap water
- Flow property / unit: Volume / m3
- Amount rule: Calibrated water meter difference in m3; allocate physical use without electricity-meter substitution.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water_supply`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_supply)
  - Upper: max(H_water_supply)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for water_supply
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Accepted specialty photography commission (`service_output`)

One qualified accepted commission; raw shot count and failed attempts are not extra reference services.

- Selected flow: Specialty photography commission
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_service_output`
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

###### New spent fixer designation (`spent_fixer`)

Conditional measured gross liquid of actual chemistry; retained nonwaste material is custody only. Film solid waste and rinse effluent need separate cards and routes.

- Selected flow: Silver-bearing spent aqueous photographic fixer
- Flow property / unit: Mass / kg
- Amount rule: Newly waste-designated gross G only under waste_custody; no supplier expansion of waste generation.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_spent_fixer`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_spent_fixer)
  - Upper: max(H_spent_fixer)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for spent_fixer
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

### Process: Completed spent-fixer treatment (`waste`)

#### Inputs

##### Product flows

###### Completed physicochemical fixer treatment (`fixer_treatment`)

Conditional actual operator precipitation and filtration, intake through separated sludge/liquid at operator outlet; included energy/chemicals and output fates require supplier evidence. Separated sludge/liquid downstream routes remain gaps until individually evidenced; no recovery credit.

- Selected flow: Physicochemical precipitation and filtration treatment of silver-bearing aqueous photographic fixer
- Flow property / unit: Mass of completed input / kg
- Amount rule: Only actual completed gross input kg divided by compatible completed-input S; pending receipt is not completion.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_fixer_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_fixer_treatment)
  - Upper: max(H_fixer_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for fixer_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

Cohort amounts in these cards divide by Q only in the final expansion algorithm. “Per declared reference flow” states final reporting basis, not a prior scaling of cohort draws. Add atomic cards for other actual resources: especially developer/stop chemicals, photographic paper, print colourants, solid waste film, wastewater, outsourced hosting/network and other aerial/underwater equipment are unquantified route gaps here, never zero.

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocation_expand | Subdivide operations first. If a shared pool cannot be separated, require an evidenced physical driver across all beneficiaries, including failed work, idle/standby and rework; redistribute zero-output intermediate accounts to evidenced responsible accepted cohorts or retain a gap. Validate finite nonnegative pool and drivers, positive driver sum for a positive pool; known zero bypasses division, unknown never equals zero. Allocate cohort-native amounts first. Only eligible unexpanded upstream product/service INPUT q_native is expanded once as q_native/S with finite compatible S>0, matching property and unit and actual supplier inclusions. S is not carried vector V. Sum expanded supplier vectors, direct elementary vectors, carried vectors and original reporting-cohort prior vectors once; divide original finite Q>0 once. Amount rows retain cohort amounts until this operation. Physical transfers, reference output, waste generation, direct emissions and already-posted manufacture make zero supplier calls. Treatment is a separate completed-input service. | `ghg-product-2011` |
| asset_accounts | Every reusable asset stage records parent stage and serial lineage, original native N0, remaining eligible native R or mutually exclusive already-expanded signed vector V, capacity C, actual draw d, all original beneficiary cohort IDs and Q, finalized posting keys and quantities/vectors. Before every branch require finite nonnegative N0,R,C,d, R<=N0, d<=C and reconciled histories, and finite signed V. For valid d=0 preserve all states without division even C=0. For d>0 require C>0: native D=R*d/C and R_next=R-D; carried D_V=V*d/C and V_next=V-D_V; C_next=C-d. Known-zero R/V skips division after validation while capacity still falls for positive use. Warehouse withdrawal/commissioning preserves linked stage quantity, does not consume the entire manufacture or clone R. Stock spoilage and irreversible unused loss settle distinct once-only manufacture portions. Prospective capacity revision changes only C with dated evidence, preserving N0,R,V and history; never restore finalized burden. At actual retirement settle remaining R/V to evidenced responsible cohorts, not a zero-output sink. Retirement and continued-use revisions are alternative branches. | `ghg-product-2011` |
| stock_accounts | For each compatible physical stock basis: opening+new supply+paired receipts=useful use+process spoilage+irreversible unused loss+paired dispatches+closing. Film used in rejected images still consumes film; intact stored film does not. Distinguish gross spent solution, active component mass and whole container/film product. Upstream eligible use+spoilage+irreversible loss is drawn from native stages or conserved carried vectors, never both; previously finalized physical movements make zero new manufacture calls. Full cohort totals retain its unique prior posting once with actual original beneficiary ID,Q and quantity/vector basis. Unknown history leaves the cumulative total unavailable. Loss does not establish air emission. | `ghg-product-2011` |
| waste_custody | For each actual waste chemistry and original generating cohort ID,Q, distinguish new designation as waste, opening waste, on-site custody, dispatch, operator receipt, completed treatment and pending obligation. Per period O_close=O_open+G-dispatch+A_o; T_close=T_open+dispatch-receipt+A_t; P_close=P_open+receipt-completed+A_p. Signed adjustments require source,destination,direction,time,parent AND segment IDs and exclusive base-versus-adjustment classification; paired internal debits/credits cancel. Verify each intermediate compartment is nonnegative; unknown fate is explicit. Returns/transfers/opening waste create no new generation/manufacture/treatment. Actual completion replaces only its matched scenario scope/version or posts an evidenced delta once; never retain the matched forecast as well. Final completion needs no redispatch of already received material. Match supplier S to completed gross input and the actual technology; no generic recovery credits. Actual old-waste treatment retains historical generating ID,Q, never current asset-lifetime fractions. | `ghg-product-2011` |
| finite_event | A finite contractual correction, retrieval or support duty remains with its original commission cohort ID,Q and deadline. cp_followup is a nonexchange event register, not a purchased session. Record versions, completed and pending scopes, matched forecast, actual intervals, performing resource protocols and unique settlement key. Actual internal hardware, electricity, hosting and network must be present, genuinely absent with evidence, already included with an exclusive link, finalized/zero-remaining with conserved history, or a named gap. No new equipment purchase does not imply no hardware. Register actual resource draw in its performing process; replace only matching incremental completion once, preserving earlier actuals. Any remainder is an explicit bounded scenario with resources and uncertainty, not an asset lifetime waste fraction. | `ghg-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_capture_electricity | capture | Capture electricity | Acceptance and physical original records | meter start/end; camera/lighting/microscope circuit; W; h; charger losses boundary; provider geography and time; voltage; supplier S and inclusions; current reporting cohort ID and original Q; original physical record source and register/transaction IDs and timestamps; actual disjoint start/end intervals and specific circuit and meter/power-time reading links; measured complete pool quantity and boundary; all actual beneficiary cohort IDs and original Q; measured physical allocation driver values and units for every beneficiary and their complete total; failed/idle/standby/rework responsibility and final responsible accepted-cohort links; exclusive-use bypass evidence and nonoverlap links | Reconcile calibrated meters, actual mission/asset registers, acceptance and original supplier records; money is not physical quantity. | MJ | Each event and period | Original mission through finite-duty deadline and actual treatment | Actual performing site and supplier | per declared reference flow | Calibration, lineage, original timestamps and overlap checks |
| cp_camera_asset | capture | Digital camera manufacture draw | Acceptance and physical original records | serial and model; included lens/sensor; parent stock-to-asset quantity mapping; N0; R; V; C; d; original beneficiary IDs and Q; prior posting keys; supplier S and inclusions; current reporting cohort ID and original Q; original physical record source and register/transaction IDs and timestamps; original manufacture stage ID and serial-linked parent stage; quantity/property/unit mapping from parent stock to this asset without cloned remaining burden; capacity C unit and physical basis and current remaining-capacity record; measured actual draw d and start/end interval linked to current reporting cohort; mutually exclusive native/carried/finalized manufacture state and eligible native quantity or carried vector basis; N0 and R physical quantity basis; finite signed V component identities and units; actual finalized quantities and vectors with their original beneficiary cohort IDs and original Q and unique prior posting keys; reconciled original stage history and once-only posting links | Reconcile calibrated meters, actual mission/asset registers, acceptance and original supplier records; money is not physical quantity. | Item(s) | Each event and period | Original mission through finite-duty deadline and actual treatment | Actual performing site and supplier | per declared reference flow | Calibration, lineage, original timestamps and overlap checks |
| cp_microscope_asset | capture | Microscope manufacture draw | Acceptance and physical original records | serial and model; optics/components; parent quantity mapping; N0; R; V; C; d; capacity unit; beneficiaries and Q; history; supplier S and inclusions; current reporting cohort ID and original Q; original physical record source and register/transaction IDs and timestamps; original manufacture stage ID and serial-linked parent stage; quantity/property/unit mapping from parent stock to this asset without cloned remaining burden; capacity C unit and physical basis and current remaining-capacity record; measured actual draw d and start/end interval linked to current reporting cohort; mutually exclusive native/carried/finalized manufacture state and eligible native quantity or carried vector basis; N0 and R physical quantity basis; finite signed V component identities and units; actual finalized quantities and vectors with their original beneficiary cohort IDs and original Q and unique prior posting keys; reconciled original stage history and once-only posting links | Reconcile calibrated meters, actual mission/asset registers, acceptance and original supplier records; money is not physical quantity. | Item(s) | Each event and period | Original mission through finite-duty deadline and actual treatment | Actual performing site and supplier | per declared reference flow | Calibration, lineage, original timestamps and overlap checks |
| cp_housing_asset | capture | Underwater housing manufacture draw | Acceptance and physical original records | serial and model; materials/components; parent mapping; N0; R; V; C; d; capacity unit; beneficiaries and Q; history; supplier S and inclusions; current reporting cohort ID and original Q; original physical record source and register/transaction IDs and timestamps; original manufacture stage ID and serial-linked parent stage; quantity/property/unit mapping from parent stock to this asset without cloned remaining burden; capacity C unit and physical basis and current remaining-capacity record; measured actual draw d and start/end interval linked to current reporting cohort; mutually exclusive native/carried/finalized manufacture state and eligible native quantity or carried vector basis; N0 and R physical quantity basis; finite signed V component identities and units; actual finalized quantities and vectors with their original beneficiary cohort IDs and original Q and unique prior posting keys; reconciled original stage history and once-only posting links | Reconcile calibrated meters, actual mission/asset registers, acceptance and original supplier records; money is not physical quantity. | Item(s) | Each event and period | Original mission through finite-duty deadline and actual treatment | Actual performing site and supplier | per declared reference flow | Calibration, lineage, original timestamps and overlap checks |
| cp_helicopter_support | capture | Purchased helicopter mission operation | Acceptance and physical original records | aircraft type; route; mission ID; departure/landing; positioning; standby; failed attempts; shared beneficiaries; original cohort ID and Q; supplier S and inclusions; current reporting cohort ID and original Q; original physical record source and register/transaction IDs and timestamps; actual mission/journey physical quantity and current cohort attribution; measured shared mission/journey drivers and cohort shares; measured complete pool quantity and boundary; all actual beneficiary cohort IDs and original Q; measured physical allocation driver values and units for every beneficiary and their complete total; failed/idle/standby/rework responsibility and final responsible accepted-cohort links; exclusive-use bypass evidence and nonoverlap links | Reconcile calibrated meters, actual mission/asset registers, acceptance and original supplier records; money is not physical quantity. | h | Each event and period | Original mission through finite-duty deadline and actual treatment | Actual performing site and supplier | per declared reference flow | Calibration, lineage, original timestamps and overlap checks |
| cp_boat_support | capture | Purchased boat mission operation | Acceptance and physical original records | vessel technology; route; departure/return; mission and dive support boundary; failed/idle duties; original cohort ID and Q; supplier S and inclusions; current reporting cohort ID and original Q; original physical record source and register/transaction IDs and timestamps; actual mission/journey physical quantity and current cohort attribution; measured shared mission/journey drivers and cohort shares; measured complete pool quantity and boundary; all actual beneficiary cohort IDs and original Q; measured physical allocation driver values and units for every beneficiary and their complete total; failed/idle/standby/rework responsibility and final responsible accepted-cohort links; exclusive-use bypass evidence and nonoverlap links | Reconcile calibrated meters, actual mission/asset registers, acceptance and original supplier records; money is not physical quantity. | h | Each event and period | Original mission through finite-duty deadline and actual treatment | Actual performing site and supplier | per declared reference flow | Calibration, lineage, original timestamps and overlap checks |
| cp_rail_travel | capture | Actual rail travel | Acceptance and physical original records | passengers; route km; journey time; purpose; shared cohort driver; geography and time; supplier S and inclusions; current reporting cohort ID and original Q; original physical record source and register/transaction IDs and timestamps; actual mission/journey physical quantity and current cohort attribution; measured shared mission/journey drivers and cohort shares; measured complete pool quantity and boundary; all actual beneficiary cohort IDs and original Q; measured physical allocation driver values and units for every beneficiary and their complete total; failed/idle/standby/rework responsibility and final responsible accepted-cohort links; exclusive-use bypass evidence and nonoverlap links | Reconcile calibrated meters, actual mission/asset registers, acceptance and original supplier records; money is not physical quantity. | person*km | Each event and period | Original mission through finite-duty deadline and actual treatment | Actual performing site and supplier | per declared reference flow | Calibration, lineage, original timestamps and overlap checks |
| cp_film_stock | capture | Actual film stock consumption and loss | Acceptance and physical original records | grade; batch; gross film mass; opening; new supply; useful use; spoiled film; irreversible unused loss; paired transfers; closing; parent stage history and beneficiaries/Q; supplier S and inclusions; current reporting cohort ID and original Q; original physical record source and register/transaction IDs and timestamps; original physical stock lot and manufacture stage IDs and compatible chemical/product mass basis; measured physical opening and new supply and useful use and process spoilage and irreversible unused loss and paired receipts and dispatches and closing; paired transfer key and source and destination and direction and time and parent ID and segment ID; mutually exclusive native/carried/finalized manufacture eligibility/state; original native N0 and remaining eligible R and carried signed vector V with component identities and units; actual finalized manufacture quantities and vectors with original beneficiary cohort IDs and original Q and unique prior posting keys; quantitative parent-stage history reconciliation and once-only posting links | Reconcile calibrated meters, actual mission/asset registers, acceptance and original supplier records; money is not physical quantity. | kg | Each event and period | Original mission through finite-duty deadline and actual treatment | Actual performing site and supplier | per declared reference flow | Calibration, lineage, original timestamps and overlap checks |
| cp_finish_electricity | finish | Processing and delivery electricity | Acceptance and physical original records | meter start/end; W; h; job and event IDs; intervals; local CPU/memory/storage configuration; provider geography and time; supplier S and inclusions; current reporting cohort ID and original Q; original physical record source and register/transaction IDs and timestamps; actual disjoint start/end intervals and specific circuit and meter/power-time reading links; measured complete pool quantity and boundary; all actual beneficiary cohort IDs and original Q; measured physical allocation driver values and units for every beneficiary and their complete total; failed/idle/standby/rework responsibility and final responsible accepted-cohort links; exclusive-use bypass evidence and nonoverlap links | Reconcile calibrated meters, actual mission/asset registers, acceptance and original supplier records; money is not physical quantity. | MJ | Each event and period | Original mission through finite-duty deadline and actual treatment | Actual performing site and supplier | per declared reference flow | Calibration, lineage, original timestamps and overlap checks |
| cp_workstation_asset | finish | Workstation manufacture draw | Acceptance and physical original records | serial and model; CPU; memory; storage capacity; display; network components; parent stage mapping; N0; R; V; C; d; original beneficiaries and Q; history; performing event intervals; supplier S and inclusions; current reporting cohort ID and original Q; original physical record source and register/transaction IDs and timestamps; original manufacture stage ID and serial-linked parent stage; quantity/property/unit mapping from parent stock to this asset without cloned remaining burden; capacity C unit and physical basis and current remaining-capacity record; measured actual draw d and start/end interval linked to current reporting cohort; mutually exclusive native/carried/finalized manufacture state and eligible native quantity or carried vector basis; N0 and R physical quantity basis; finite signed V component identities and units; actual finalized quantities and vectors with their original beneficiary cohort IDs and original Q and unique prior posting keys; reconciled original stage history and once-only posting links | Reconcile calibrated meters, actual mission/asset registers, acceptance and original supplier records; money is not physical quantity. | Item(s) | Each event and period | Original mission through finite-duty deadline and actual treatment | Actual performing site and supplier | per declared reference flow | Calibration, lineage, original timestamps and overlap checks |
| cp_fixer_salt | finish | Measured fixer salt | Acceptance and physical original records | chemical grade; hydrate identity; component mass; opening; supply; useful use; spoilage; unused loss; closing; batch history; supplier S and inclusions; solution water mass separately; current reporting cohort ID and original Q; original physical record source and register/transaction IDs and timestamps; original physical stock lot and manufacture stage IDs and compatible chemical/product mass basis; measured physical opening and new supply and useful use and process spoilage and irreversible unused loss and paired receipts and dispatches and closing; paired transfer key and source and destination and direction and time and parent ID and segment ID; mutually exclusive native/carried/finalized manufacture eligibility/state; original native N0 and remaining eligible R and carried signed vector V with component identities and units; actual finalized manufacture quantities and vectors with original beneficiary cohort IDs and original Q and unique prior posting keys; quantitative parent-stage history reconciliation and once-only posting links | Reconcile calibrated meters, actual mission/asset registers, acceptance and original supplier records; money is not physical quantity. | kg | Each event and period | Original mission through finite-duty deadline and actual treatment | Actual performing site and supplier | per declared reference flow | Calibration, lineage, original timestamps and overlap checks |
| cp_water_supply | finish | Actual potable water | Acceptance and physical original records | water grade; water meter start/end; calibration; preparation/rinsing circuit; supply and discharge boundaries; supplier S and inclusions; current reporting cohort ID and original Q; original physical record source and register/transaction IDs and timestamps; actual disjoint start/end intervals and specific circuit and meter/power-time reading links; measured complete pool quantity and boundary; all actual beneficiary cohort IDs and original Q; measured physical allocation driver values and units for every beneficiary and their complete total; failed/idle/standby/rework responsibility and final responsible accepted-cohort links; exclusive-use bypass evidence and nonoverlap links | Read calibrated water meters by circuit and reconcile boundary. | m3 | Each event and period | Original mission through finite-duty deadline and actual treatment | Actual performing site and supplier | per declared reference flow | Calibration, lineage, original timestamps and overlap checks |
| cp_service_output | finish | Accepted specialty photography commission | Acceptance and physical original records | cohort ID; Q; accepted commission IDs; subject and use; image quantity/quality acceptance; technique; geography and time; processing/delivery scope; finite duty deadline; customer artifact custody | Reconcile calibrated meters, actual mission/asset registers, acceptance and original supplier records; money is not physical quantity. | Item(s) | Each event and period | Original mission through finite-duty deadline and actual treatment | Actual performing site and supplier | per declared reference flow | Calibration, lineage, original timestamps and overlap checks |
| cp_spent_fixer | finish | New spent fixer designation | Acceptance and physical original records | gross liquid mass; tare; chemical/silver characterization; generation time; original cohort ID and Q; all custody openings; dispatch; receipt; completion; adjustment source and destination and direction and time and parent/segment IDs; common measured gross-liquid mass basis in kg for all custody quantities and signed adjustments; measured new gross waste G; onsite opening O_open and transit opening T_open and operator-pending opening P_open; measured physical dispatch and operator receipt and actual completed-input quantities; measured signed A_o and A_t and A_p adjustment amounts with the same gross-mass basis; exclusive base-transfer versus adjustment posting classification for each movement; paired adjustment key; adjustment source and destination and direction and time and parent ID and segment ID; original chemical identity and generating cohort ID and original Q; actual completion evidence and matched forecast version and scope and unique once-only settlement key | Reconcile calibrated meters, actual mission/asset registers, acceptance and original supplier records; money is not physical quantity. | kg | Each event and period | Original mission through finite-duty deadline and actual treatment | Actual performing site and supplier | per declared reference flow | Calibration, lineage, original timestamps and overlap checks |
| cp_fixer_treatment | waste | Completed physicochemical fixer treatment | Acceptance and physical original records | operator and technology; batch chemistry; completed gross input; completion certificate; original generating cohort ID and Q; matched forecast version and scope; unique settlement key; supplier S and inclusions; separated outlet masses and destinations | Reconcile calibrated meters, actual mission/asset registers, acceptance and original supplier records; money is not physical quantity. | kg | Each event and period | Original mission through finite-duty deadline and actual treatment | Actual performing site and supplier | per declared reference flow | Calibration, lineage, original timestamps and overlap checks |
| cp_followup | finish | Finite internal follow-up event (nonexchange) | Nonexchange event register | original cohort ID and Q; contract deadline; versions; completed and pending scopes; matched forecast; actual intervals; cp_finish_electricity; cp_workstation_asset; hosting and network inclusion links or gaps; resource C and d and history; unique settlement key | Reconcile contract and actual tasks, matched increments and resource meters | event register (nonexchange); h for linked resource interval | Every event version | Original commission to explicit deadline | Actual finish performing resources | per declared reference flow | Contract, settlement key and exclusive resource links |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_energy | capture_electricity; finish_electricity | Meter difference or W*h/1000 kWh times3.6; intervals disjoint; retain cohort amount. | start/end kWh; W; h; circuit and job linkage | cohort MJ | `ghg-product-2011` |
| calc_asset | camera_asset; microscope_asset; housing_asset; workstation_asset | Every reusable asset stage records parent stage and serial lineage, original native N0, remaining eligible native R or mutually exclusive already-expanded signed vector V, capacity C, actual draw d, all original beneficiary cohort IDs and Q, finalized posting keys and quantities/vectors. Before every branch require finite nonnegative N0,R,C,d, R<=N0, d<=C and reconciled histories, and finite signed V. For valid d=0 preserve all states without division even C=0. For d>0 require C>0: native D=R*d/C and R_next=R-D; carried D_V=V*d/C and V_next=V-D_V; C_next=C-d. Known-zero R/V skips division after validation while capacity still falls for positive use. Warehouse withdrawal/commissioning preserves linked stage quantity, does not consume the entire manufacture or clone R. Stock spoilage and irreversible unused loss settle distinct once-only manufacture portions. Prospective capacity revision changes only C with dated evidence, preserving N0,R,V and history; never restore finalized burden. At actual retirement settle remaining R/V to evidenced responsible cohorts, not a zero-output sink. Retirement and continued-use revisions are alternative branches. | N0; R; V; C; d; original stage history and cohort IDs and Q; supplier S and inclusions | D; D_V; R_next; V_next; C_next | `ghg-product-2011` |
| calc_stock | film_stock; fixer_salt | For each compatible physical stock basis: opening+new supply+paired receipts=useful use+process spoilage+irreversible unused loss+paired dispatches+closing. Film used in rejected images still consumes film; intact stored film does not. Distinguish gross spent solution, active component mass and whole container/film product. Upstream eligible use+spoilage+irreversible loss is drawn from native stages or conserved carried vectors, never both; previously finalized physical movements make zero new manufacture calls. Full cohort totals retain its unique prior posting once with actual original beneficiary ID,Q and quantity/vector basis. Unknown history leaves the cumulative total unavailable. Loss does not establish air emission. | opening; supply; useful use; spoilage; irreversible loss; paired transfers; closing; original stage and history | eligible native quantity or direct carried vector | `ghg-product-2011` |
| calc_custody | spent_fixer; fixer_treatment | For each actual waste chemistry and original generating cohort ID,Q, distinguish new designation as waste, opening waste, on-site custody, dispatch, operator receipt, completed treatment and pending obligation. Per period O_close=O_open+G-dispatch+A_o; T_close=T_open+dispatch-receipt+A_t; P_close=P_open+receipt-completed+A_p. Signed adjustments require source,destination,direction,time,parent AND segment IDs and exclusive base-versus-adjustment classification; paired internal debits/credits cancel. Verify each intermediate compartment is nonnegative; unknown fate is explicit. Returns/transfers/opening waste create no new generation/manufacture/treatment. Actual completion replaces only its matched scenario scope/version or posts an evidenced delta once; never retain the matched forecast as well. Final completion needs no redispatch of already received material. Match supplier S to completed gross input and the actual technology; no generic recovery credits. Actual old-waste treatment retains historical generating ID,Q, never current asset-lifetime fractions. | O_open; T_open; P_open; G; dispatch; receipt; completed; A_o; A_t; A_p; original generating ID and Q; settlement key and version | O_close; T_close; P_close; completed input kg | `ghg-product-2011` |
| calc_expand | all eligible input rows | B=(sum(q_native_j/S_j*E_supplier_j)+B_direct+B_carried+B_prior)/Q; validate and allocate cohort amounts first; supplier calls only for eligible inputs; vectors added componentwise. | q_native_j; S_j; E_supplier_j; B_direct; B_carried; B_prior; Q | vector per one qualified commission | `ghg-product-2011` |
| calc_event | cp_followup | A finite contractual correction, retrieval or support duty remains with its original commission cohort ID,Q and deadline. cp_followup is a nonexchange event register, not a purchased session. Record versions, completed and pending scopes, matched forecast, actual intervals, performing resource protocols and unique settlement key. Actual internal hardware, electricity, hosting and network must be present, genuinely absent with evidence, already included with an exclusive link, finalized/zero-remaining with conserved history, or a named gap. No new equipment purchase does not imply no hardware. Register actual resource draw in its performing process; replace only matching incremental completion once, preserving earlier actuals. Any remainder is an explicit bounded scenario with resources and uncertainty, not an asset lifetime waste fraction. | original cohort ID and Q; deadline; incremental completion; matched forecast and version; performing resource protocols; unique settlement key | completed and pending resource contributions without overlap | `ghg-product-2011` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Synthetic arithmetic and responsibility challenges

All following numbers, supplier references, vectors and lineage keys are synthetic, independent of empirical performance. The vector component order is (kg fossil CO2 to air, kg CH4 to air); species/fates here are explicitly defined by synthetic supplier vectors, never inferred from material losses. Signed vector components remain valid finite accounting components; physical guards remain nonnegative. These challenges are separate branches unless explicitly linked.

Digital photomicrography cohort A has original Q=4 equally qualified accepted commissions, local physical delivery and a finite correction duty. Capture electricity is3kWh=10.8MJ; initial finishing1kWh=3.6MJ; correction0.5kWh=1.8MJ. No hosting is used in this synthetic local-delivery route. The actual local network adapter and storage are included exclusively in workstation supply; no external network transfer occurs. Other real routes must evidence those facts or retain gaps. The camera parent manufacture N0=1 Item(s) has0.4 already finalized: original cohort A posting HA uses0.1 Item(s) and original A Q=4, vector(5,0.01); cohort B posting HB uses0.3 Item(s), original B Q=2, vector(15,0.03). These histories use the same synthetic camera supplier S=2 Item(s), E_supplier_camera=(100,0.2). Remaining R=0.6,C=60h,d=12h produces native D=0.12 Item(s), R_next=0.48,C_next=48h and newly expanded vector(6,0.012). Physical commissioning previously moved one camera from the parent stock into this same serial-linked account without cloning N0 or R. HA is added once to the cumulative A total without a new supplier call; HB belongs to B and is not added to A.

The microscope parent N0=1 Item(s) is fully expanded with native R=0; remaining carried V=(12,0.06), C=20h,d=4h posts D_V=(2.4,0.012) directly, leaving V_next=(9.6,0.048),C_next=16h. Its original0.6 manufactured portion is finalized for cohort M,Q=3, posting HM=(18,0.09); original full manufacture vector was(30,0.15), so history+remaining reconciles. A has no prior microscope posting. The workstation parent N0=1 has finalized0.5 Item(s) for cohort C,Q=2, posting HC=(5,0.05), leaving R=0.5,C=10h. Initial A work d=1.5h draws0.075, leaving0.425 and8.5h; finite correction d=0.5h draws0.025, leaving0.4 and8h. Total new native0.1 Item(s) expands at S=5 Item(s), E_supplier_workstation=(50,0.5), producing(1,0.01). HC is not A history. Camera/optics, processing, failed/idle allocations and task intervals in this synthetic case are exclusive and all assigned; no other asset is silently implied absent by no new purchase.

Electricity uses S=10MJ,E_supplier_electricity=(2,0.002). A total16.2MJ expands to(3.24,0.00324). cp_followup event EA for A,Q=4 has declared synthetic deadline T2. At T1 initial work is actual, correction remains forecast version F1 for0.5kWh and0.5 workstation h. At T2 exact incremental completion IA replaces all of F1 under key A/EA/F1/IA; electricity and hardware occur in cp_finish_electricity and cp_workstation_asset. No purchased support session is created. Initial newly represented vector=(12.03,0.03438); matched correction forecast=(0.61,0.00286). At T2 actual incremental correction=(0.61,0.00286), pending=0; retain initial actual, remove only matched forecast. New contribution=(12.64,0.03724); add HA=(5,0.01) once for cumulative A cohort=(17.64,0.04724), then divide original4 once giving(4.41,0.01181) per qualified commission. This is only the represented synthetic resources, not an empirical or complete category footprint.

At the camera post-draw stage, an alternative prospective capacity revision changes48h to72h, preserving N0=1,R=0.48,all history; later d=18h draws0.12, leaves0.36 and54h. A mutually exclusive immediate retirement instead settles0.48 once to evidenced responsible cohorts; it cannot then be reused. For the microscope, revise16h to24h while R stays0 and V stays(9.6,0.048); d=6h posts(2.4,0.012), leaving(7.2,0.036),18h. No R is copied from the camera. Valid d=0,C=0,R=0.2 preserves everything without division; positive d with C=0, negative/nonfinite operands, d>C or R>N0 block. Known-zero native R=0,C=5h,d=2h makes no manufacture call but leaves3h. A finite carried V=(-2,0.4),C=4h,d=1h posts(-0.5,0.1), leaves(-1.5,0.3),3h; it is not a negative physical stock.

Independent film-stock challenge F,Q=3: opening8kg+new2kg=useful4kg+spoilage1kg+irreversible unused loss1kg+closing4kg, all on gross film-product basis. The linked synthetic native manufacture stage N0=10kg,R=10kg has no prior finalized portion; six eligible kg expand at S=2kg,E_supplier_film=(6,0.06), giving(18,0.18), or(6,0.06) after dividing original3 once; remaining native4kg stays linked to closing stock. These are not gross waste-film quantities, silver emissions or a chemistry recipe. An already-posted alternative stock stage has no eligible native draw: physical use/loss makes zero new calls, while known F history must be retained once; unknown F beneficiary/vector makes the cumulative total unavailable.

Independent spent-fixer cohort W,Q=3 has new gross G=6kg, O_open=T_open=P_open=0. Dispatch5,receipt4,completion3kg yields O=1,T=1,P=1kg. Actual completed3kg at compatible completed-input S=2kg,E_supplier_treatment=(4,0.04) gives(6,0.06); pending3kg forecast Fw gives a separate(6,0.06). Later dispatch1,receipt2,incremental completion3kg yields O=T=P=0, cumulative completion6kg. Replace Fw with incremental actual once; total(12,0.12), per original W Q3=(4,0.04). No second dispatch of operator-received waste. Separated sludge/liquid downstream and their fate remain explicit unquantified gaps; this is only the named intake-to-separated-outlet treatment subtotal. Old waste H,Q=2,opening onsite1kg,G=0,dispatch=receipt=completion=1kg ends each compartment at zero and posts actual treatment(2,0.02) to original H, or(1,0.01) per original2; no new waste/manufacture. Separate paired-return challenge R,Q=5 has operator opening2kg: operator departure0.5kg is A_p=-0.5,A_t=+0.5, giving O=0,T=0.5,P=1.5; arrival is A_t=-0.5,A_o=+0.5, giving O=0.5,T=0,P=1.5. Same parent/segment IDs, source,destination,direction,time link both legs; generation and completion remain zero. Do not silently pool this return into W.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_function | service_output | Every qualifier complete; compare only matching technology/function and acceptance. | Contract and acceptance |
| quality_completeness | all processes | List each actual resource inclusion and gap; unverified identities, amounts, fates, suppliers and history are neither zero nor a complete footprint. | Row-level originals and coverage audit |
| quality_ownership | all protocols | Every row/event has performing process, property and unit, original cohort ID and Q, original source chain; component and gross masses do not substitute. | Measurement and responsibility lineage |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validate_scope | Recheck full scope/exclusions, every qualifier, fixed reference output1 Item(s). | `un-cpc3-2025` |
| validate_accounts | Check finite domains, original history, capacity, positive S/Q, zero branches, once-only expansion/normalization; check every custody compartment and paired transfer; unknown/out-of-domain blocks. | `ghg-product-2011` |
| validate_evidence | Verify UUID full objects and property/unit chains, actual protocols, nonempty aligned bilingual projection and source roles; gaps/manual_review are not a pass or methodology approval. | `ghg-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Traceable specialty-photography service inventory |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Foreground modelling within declared scope and qualified function |
| excluded_use | Clinical decisions, unconditional cross-function comparisons, unsupported avoided impacts, subtotal represented as complete footprint |
| required_metadata | Original cohort ID and Q, each qualifier, performing process and supplier scopes, asset/stock/custody/event lineage |
| required_quality_disclosure | UUID/route/quantity/supplier/fate/history gaps, partial subtotals, pending scenarios and uncertainty |
| update_trigger | Actual equipment, technique, supply, resource scope, capacity, contractual duty or treatment version changes |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, CPC Version3.0 Explanatory Notes,30Jun2025. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | PDF427,432–433,443,508: parent/leaf/neighbour and exclusion identities only; no LCA quantities. |
| ghg-product-2011 | official_guidance | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard,2011. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | PDF29–33,38,44,64–65: general functional-unit, boundary disclosure and allocation principles; candidate conserved-account rules authored policy; no photographic recipe/lifetime/factor. |
