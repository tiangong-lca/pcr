---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.supply-chain-and-other-management-consulting-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Supply chain and other management consulting services

## 1. Scope and Applicability

This cross-provider category covers advice, guidance and operational assistance for integrated supply-chain management: a bundled consulting product covering inventory management, warehousing/storage and distribution; inventory logistics, distribution/transportation logistics, receiving-storage-issuing logistics, maintenance logistics; and other management consulting n.e.c. [un-cpc3]. It is not restricted to one sector, software platform, mode of transport or consultancy size.

| stratum | Function and collection path |
| --- | --- |
| integrated_supply_chain | Bundle each promised inventory, warehousing and distribution component; contract responsibility matrix, data lineage, SKU/location/time coverage and acceptance for their combined analysis. |
| inventory_logistics | Reconcile sampled stock counts, demand and replenishment records, optimization assumptions and exception review; client stock is contextual data. |
| distribution_transport | Read lane, consignment, loading, handling and route data to evaluate client internal and outbound movements; collect actual consultant travel and any controlled trial separately. |
| warehousing_storage | Map receiving, storage and issuing, slotting, space and dwell-time observations; collect walk-throughs, instruments and any real experiments without treating all warehouse energy as consultant use. |
| maintenance_logistics | Inspect spare-part demand, service-level constraints, equipment criticality and repair/supply records; actual survey, training or test duties require their own resources. |
| other_management_nec | Residual management advice only after documented comparison with named strategic, financial, HR, marketing and operations management subclasses, head-office and other business consulting. Declare the actual management function, evidence, deliverables and gaps; add its actual research, field, training or prototype rows. Residual is not a universal miscellaneous office service. |

Advice may include hands-on assistance and actual trials; their causal resources are included. Assuming ongoing responsibility to support, host and manage the client process in an IT-intensive bundled operation is business process management (83117), not ordinary consulting. Actual carriage, storage, repair, standalone IT implementation and client manufacturing are separately scoped specialist operations. Recommendations, client revenue, tonnes, inventory values and predicted savings are neither consulting output nor automatic inventory/avoided-emission credits. A study of implementation consequences requires a separately declared system. The core cards below are conditional examples, not a limit on the full category or permission to omit actual duties.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.supply-chain-and-other-management-consulting-services |
| classification_refs | CPC 3.0 83116 |
| covered_products | Integrated supply-chain, four logistics functions and other management consulting n.e.c. as section 1 |
| excluded_products | Outsourced business-process operation; actual specialist transport/storage; other named consulting functions unless a separately identified component |
| representative_product | One contract-qualified accepted management consulting assignment |
| production_route | Commission and qualify → gather/verify evidence → analyze/design advice → assist/validate → accept → settle finite support and generated waste |
| market_state | Professional service; remote/on-site/mixed; no physical stock output implied |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the specified management advice, guidance and operational assistance, including all accepted bundled functions |
| How much | One accepted consulting assignment of explicitly qualified scope |
| How well | Contract specifies data/functional coverage, analytical checks, deliverable version, acceptance tests and unresolved limitations; signed acceptance does not prove realized client savings |
| How long or cycle | Declared assignment start/end and finite contractual support/duty dates; client recommendation life is not consultant asset life |
| reference_flow_link | accepted_assignment |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Supply chain and other management consulting service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | management function stratum; contract and deliverable version; bundled scope; sites/SKU/lanes and coverage; study period; quality/acceptance criteria; support dates; responsible versus client operations; data/model limitations; allocation cohort Q; supplier boundaries |

Q is the positive number of compatible accepted assignments represented by the collection cohort; native inventory is divided once by Q. All work producing those outputs, including failed/reworked analysis, is retained. Non-comparable functions remain separate datasets or explicit components. Count property/unit support does not establish the unresolved service flow identity. Required qualifiers must be declared in the foreground data package.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference amount = 1 Item(s); collect Q Item(s) compatible accepted assignments, inventory per 1 Item(s) = allocated cohort inventory / Q. |
| electricity_conversion | office_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Convert collected kWh to MJ using 3.6 MJ/kWh before normalization; supplier reference R_s must use a compatible energy basis. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Contract-qualified advice task with inherited data, resource stock, asset history and outstanding obligations explicitly declared |
| starting_condition_role | Foreground collection entry, not a zero-burden claim |
| product_classification_scope | All section 1 strata, with actual functional qualification |
| recursive_input_rule | Purchased same-category advice is an input service with compatible scope/R_s and supplier boundary; stop recursion at verified supplier dataset and prevent duplicates |
| upstream_dataset_requirement | Record supplier version, reference quantity/unit, environmental vector, geography/time/technology and coverage gaps for each expanded product/service |
| disclosure | Actual responsibility and inclusion matrix, strata gaps, support horizon, asset/stock histories, unresolved identities and allocation uncertainty |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_responsibility | all | Include causal acquisition, office/digital support, subcontract advice, fieldwork, real tests/training, finite support and generated-waste settlement. Extend with atomic resources for duties not covered by cards; justify exclusions and supplier overlap. | ghg-product-2011 |
| boundary_client | client operations | Client operational data describe the advisory function; include an actual client-site resource only where causal responsibility/use is evidenced, allocated and not already supplier-covered. No automatic whole-client inventory or forecast savings credit. | un-cpc3; ghg-product-2011 |
| boundary_temporal | support and waste | Do not give current treatment operations a share of an asset lifetime. Non-waste finite support/follow-up/rework/data-retention duties belong to p_consult/cp_support_event and link to their actual performing process protocols and atomic rows; waste events belong to p_waste/cp_treatment. Every event retains original cohort/Q, owner, interval, due date, scenario/status/version, prior posting, actual, unique replacement-or-delta and remaining duty. Registers create no extra exchange and do not duplicate actual operational resources. Storage/receipt is not treatment completion. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_consult | Advice, analysis and accepted delivery | required | All assignments | Diagnostic and management assistance | Q compatible accepted assignments |
| p_office | Office, digital endpoint and support | required | Actual responsible support | Supporting resource accounting | Q compatible accepted assignments |
| p_field | Site investigation and controlled pilots | conditional | Actual field or pilot duties | Observe, validate and test advice | Q compatible accepted assignments |
| p_workshop | Implementation workshops and training | conditional | Real contractual workshop/training duty | Assistance delivery | Q compatible accepted assignments |
| p_waste | Waste custody and treatment settlement | conditional | Waste generated by responsible consulting activity | Original-cohort event settlement | Q compatible accepted assignments |

### Process: Advice, analysis and accepted delivery (`p_consult`)

#### Inputs

##### Product flows

###### Supply-chain diagnostic consulting service (`specialist_advice`)

Apply only when this specific exchange occurs within the declared responsibility; retain native activity and supplier coverage separately.

- Selected flow: Supply-chain diagnostic consulting service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Allocated accepted purchased diagnostic assignments / Q; compatible task scope and supplier reference required
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_advice`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_specialist_advice)
  - Upper: max(H_specialist_advice)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for specialist_advice
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cloud computation service (`cloud_compute`)

Apply only when this specific exchange occurs within the declared responsibility; retain native activity and supplier coverage separately.

- Selected flow: Cloud computation service
- Flow property / unit: Computation time / h
- Amount rule: Measured allocated computation hours for inventory optimization, network modelling and maintenance analysis / Q; preserve CPU/GPU class and boundary
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_compute`
- Sources: `ghg-product-2011`

##### Waste flows

No generic exchange prescribed; add actual atomic exchanges where responsibility requires them.

##### Elementary flows

No generic exchange prescribed; add actual atomic exchanges where responsibility requires them.

#### Outputs

##### Product flows

###### Supply chain and other management consulting service (`accepted_assignment`)

Apply only when this specific exchange occurs within the declared responsibility; retain native activity and supplier coverage separately.

- Selected flow: Supply chain and other management consulting service
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_delivery`
- Sources: `ghg-product-2011`

##### Waste flows

No generic exchange prescribed; add actual atomic exchanges where responsibility requires them.

##### Elementary flows

No generic exchange prescribed; add actual atomic exchanges where responsibility requires them.

### Process: Office, digital endpoint and support (`p_office`)

#### Inputs

##### Product flows

###### Alternating current (`office_electricity`)

Apply only when this specific exchange occurs within the declared responsibility; retain native activity and supplier coverage separately.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Allocated measured kWh × 3.6 / Q; exclude supplier-covered cloud electricity
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_office`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_office_electricity)
  - Upper: max(H_office_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for office_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Notebook computer (`notebook_capital`)

Apply only when this specific exchange occurs within the declared responsibility; retain native activity and supplier coverage separately.

- Selected flow: Notebook computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Current notebook manufacture-equivalent = N_rem × u/C_rem / original beneficiary Q, where N_rem is the remaining unassigned native equivalent of the original manufacture event; physical owned/retired units are separate
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_notebook`
- Sources: `ghg-product-2011`

###### Uncoated woodfree copy paper (`copy_paper`)

Apply only when this specific exchange occurs within the declared responsibility; retain native activity and supplier coverage separately.

- Selected flow: Uncoated woodfree copy paper
- Flow property / unit: Mass / kg
- Amount rule: Nonexpandable physical paper consumed or irreversibly lost / Q, including final-beneficiary-posted, carried-unallocated and unexpanded lots; supplier expansion is prohibited on this physical total. Use copy_paper_manufacture only for unexpanded manufacture equivalents; carried vectors and historical postings stay separate
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper`
- Sources: `ghg-product-2011`

###### Uncoated woodfree copy paper manufacture-equivalent (`copy_paper_manufacture`)

Only the U-state unexpanded manufacture-equivalent of this single product, not another physical delivery; final-posted F and carried-vector C are excluded.

- Selected flow: Uncoated woodfree copy paper
- Flow property / unit: Mass / kg
- Amount rule: U-state unexpanded manufacture-equivalents in actual withdrawals and irreversible loss / original beneficiary Q; allocate then expand once using compatible R_s and V_s; physical row is nonexpandable
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper`
- Sources: `ghg-product-2011`

###### Tap water (`tap_water`)

Apply only when this specific exchange occurs within the declared responsibility; retain native activity and supplier coverage separately.

- Selected flow: Tap water
- Flow property / unit: Volume / m3
- Amount rule: Allocated metered office and workshop water / Q; retain volume-to-mass evidence if needed
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_office`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_tap_water)
  - Upper: max(H_tap_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for tap_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

No generic exchange prescribed; add actual atomic exchanges where responsibility requires them.

##### Elementary flows

No generic exchange prescribed; add actual atomic exchanges where responsibility requires them.

#### Outputs

##### Product flows

No generic exchange prescribed; add actual atomic exchanges where responsibility requires them.

##### Waste flows

###### Waste uncoated copy paper (`paper_waste`)

Apply only when this specific exchange occurs within the declared responsibility; retain native activity and supplier coverage separately.

- Selected flow: Waste uncoated copy paper
- Flow property / unit: Mass / kg
- Amount rule: Generated paper waste / Q of original generating cohort; dispatch and treatment tracked separately
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_office_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_waste)
  - Upper: max(H_paper_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste notebook computer (`notebook_waste`)

Apply only when this specific exchange occurs within the declared responsibility; retain native activity and supplier coverage separately.

- Selected flow: Waste notebook computer
- Flow property / unit: Mass / kg
- Amount rule: Actual weighed retired notebook waste allocated once to original beneficiaries / their original Q, without repeating manufacture
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_notebook`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_notebook_waste)
  - Upper: max(H_notebook_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for notebook_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

No generic exchange prescribed; add actual atomic exchanges where responsibility requires them.

### Process: Site investigation and controlled pilots (`p_field`)

#### Inputs

##### Product flows

###### Passenger transport by intercity rail (`rail_travel`)

Apply only when this specific exchange occurs within the declared responsibility; retain native activity and supplier coverage separately.

- Selected flow: Passenger transport by intercity rail
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Actual consultant passenger-km for inventory verification, warehouse walks and maintenance interviews / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_field`
- Sources: `ghg-product-2011`

###### Diesel fuel (`field_diesel`)

Apply only when this specific exchange occurs within the declared responsibility; retain native activity and supplier coverage separately.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Measured consultant-controlled vehicle diesel consumed on causal site visits / Q; litres require actual lot density
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_field`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_field_diesel)
  - Upper: max(H_field_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for field_diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Handheld barcode reader (`barcode_reader`)

Apply only when this specific exchange occurs within the declared responsibility; retain native activity and supplier coverage separately.

- Selected flow: Handheld barcode reader
- Flow property / unit: Number of items / Item(s)
- Amount rule: Current reader manufacture-equivalent N_rem × u/C_rem / original beneficiary Q, with independent remaining vector B_rem × u/C_rem; only actual reusable survey equipment; physical readers are separate
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_reader`
- Sources: `ghg-product-2011`

###### Corrugated cardboard box (`pilot_cardboard`)

Apply only when this specific exchange occurs within the declared responsibility; retain native activity and supplier coverage separately.

- Selected flow: Corrugated cardboard box
- Flow property / unit: Mass / kg
- Amount rule: Nonexpandable physical dummy-shipment box mass consumed/lost in an actual consultant-responsible trial / Q; preserve final-posted, carried-unallocated and unexpanded status. Use pilot_cardboard_manufacture only for unexpanded manufacture equivalents; no client goods throughput
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_pilot`
- Sources: `ghg-product-2011`

###### Corrugated cardboard box manufacture-equivalent (`pilot_cardboard_manufacture`)

Only the U-state unexpanded manufacture-equivalent of this single product, not another physical delivery; final-posted F and carried-vector C are excluded.

- Selected flow: Corrugated cardboard box
- Flow property / unit: Mass / kg
- Amount rule: U-state unexpanded manufacture-equivalents in actual withdrawals and irreversible loss / original beneficiary Q; allocate then expand once using compatible R_s and V_s; physical row is nonexpandable
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_pilot`
- Sources: `ghg-product-2011`

##### Waste flows

No generic exchange prescribed; add actual atomic exchanges where responsibility requires them.

##### Elementary flows

No generic exchange prescribed; add actual atomic exchanges where responsibility requires them.

#### Outputs

##### Product flows

No generic exchange prescribed; add actual atomic exchanges where responsibility requires them.

##### Waste flows

###### Waste corrugated cardboard (`pilot_cardboard_waste`)

Apply only when this specific exchange occurs within the declared responsibility; retain native activity and supplier coverage separately.

- Selected flow: Waste corrugated cardboard
- Flow property / unit: Mass / kg
- Amount rule: Actual trial cardboard waste generated / original cohort Q; reusable boxes remain stock
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_pilot`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pilot_cardboard_waste)
  - Upper: max(H_pilot_cardboard_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pilot_cardboard_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Carbon dioxide, fossil, to air (`diesel_co2`)

Apply only when this specific exchange occurs within the declared responsibility; retain native activity and supplier coverage separately.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Allocated consumed fossil fuel mass × fossil carbon mass fraction (kg fossil C/kg consumed fuel) × oxidation fraction × 44/12 / Q; upstream-only diesel supply, not combustion-inclusive transport
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_field`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel_co2)
  - Upper: max(H_diesel_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Implementation workshops and training (`p_workshop`)

#### Inputs

##### Product flows

###### Supply-chain implementation training service (`training_delivery`)

Apply only when this specific exchange occurs within the declared responsibility; retain native activity and supplier coverage separately.

- Selected flow: Supply-chain implementation training service
- Flow property / unit: Training session / session
- Amount rule: Purchased accepted training sessions only when contract includes real training; quality, duration and attendees qualified / Q
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_workshop`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_training_delivery)
  - Upper: max(H_training_delivery)
  - Unit: session
  - Basis: Per reference flow, independently screened by qa_matched_records for training_delivery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

No generic exchange prescribed; add actual atomic exchanges where responsibility requires them.

##### Elementary flows

No generic exchange prescribed; add actual atomic exchanges where responsibility requires them.

#### Outputs

##### Product flows

No generic exchange prescribed; add actual atomic exchanges where responsibility requires them.

##### Waste flows

No generic exchange prescribed; add actual atomic exchanges where responsibility requires them.

##### Elementary flows

No generic exchange prescribed; add actual atomic exchanges where responsibility requires them.

### Process: Waste custody and treatment settlement (`p_waste`)

#### Inputs

##### Product flows

###### Waste copy-paper treatment service (`paper_treatment`)

Apply only when this specific exchange occurs within the declared responsibility; retain native activity and supplier coverage separately.

- Selected flow: Waste copy-paper treatment service
- Flow property / unit: Mass of waste treated / kg
- Amount rule: Actual completed treatment kg attributed to the original generating cohort / its original Q; accepted receipt alone is not completion; supplier R only for compatible treatment service
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_treatment)
  - Upper: max(H_paper_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

No generic exchange prescribed; add actual atomic exchanges where responsibility requires them.

##### Elementary flows

No generic exchange prescribed; add actual atomic exchanges where responsibility requires them.

#### Outputs

##### Product flows

No generic exchange prescribed; add actual atomic exchanges where responsibility requires them.

##### Waste flows

No generic exchange prescribed; add actual atomic exchanges where responsibility requires them.

##### Elementary flows

No generic exchange prescribed; add actual atomic exchanges where responsibility requires them.

## 7. Allocation and Co-product Handling

The conservation formulas below are authored candidate implementations of general boundary/allocation principles; the cited GHG standard does not prescribe these detailed ledgers or universal asset lives. No industry default values or cut-off threshold are supplied.

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocation_native | common resources | Subdivide by measured duty first; otherwise use evidenced causal physical drivers across all beneficiaries (including failed work, idle/reserved capacity and other clients). Only if infeasible use justified alternative with sensitivity. Shares sum to one; client tonnes may be a driver only with demonstrated relationship. | ghg-product-2011 |
| allocation_supplier | compatible product/service only | Keep eligible native allocated supplier requirement A_s, supplier reference R_s>0 and vector V_s per R_s distinct. Expanded contribution is (A_s/R_s)×V_s, then /Q once. Eligibility requires compatible units/functions/boundaries and an unexpanded supplier requirement; physical copy_paper/pilot_cardboard totals, carried vectors, final-posted history, accepted output, custody waste and direct elementary flows are ineligible. Asset phase native equivalents are newly assigned portions of one original source event; use its bound vector once, not a new independent acquisition. |  |
| allocation_assets | actual reusable assets | Original manufacture event has native equivalent N0 and vector B0=(N0/R_s)×V_s; physical units owned/retired are a different ledger. Every phase independently conserves N0=H_N+N_rem and B0=H_B+B_rem. Current native equivalent=N_rem×u/C_rem and vector=B_rem×u/C_rem, never original N0×u/C_rem after prior use. Prospective capacity revisions preserve both historical ledgers and both remaining quantities and change only future C_rem. Include evidenced successful, failed and reserved/idle beneficiaries; no Q=0 division: retain the unresolved cohort and transfer only to documented beneficiaries with positive original Q, never invent output. Retire both remaining quantities once to evidenced original beneficiaries/original Q. Component and repair manufacture events remain separate. |  |
| allocation_stock | physical consumables | Use the complete physical stock/transfer equation below, with mutually exclusive lot burden states: (F) already assigned to final beneficiaries, preserving their immutable historical cohort/Q; (C) manufacture recognized into stock but carried unallocated, transferred once to evidenced beneficiaries without new supplier expansion; (U) manufacture still unexpanded, the only eligible new manufacturing-equivalent requirement. Physical withdrawal/loss rows are nonexpandable. Dedicated copy_paper_manufacture and pilot_cardboard_manufacture rows contain U only. Never recharge F; never both expand and transfer C; never omit irreversible unused loss. Reconcile native kg, U equivalents, C vectors and F historical postings independently. |  |
| allocation_waste_events | waste and finite duties | For each original waste lot keep its generating cohort and original finite positive Q, one common interval [t0,t1) and a declared compatible material/moisture/input basis. G_store, T_transit and O_pending are mutually exclusive generator, transit and operator-pending states. Reconcile G_open+generation+return_received_G+other_in_G=G_close+dispatch_G+other_out_G; T_open+dispatch_G+other_in_T=T_close+receipt_O+return_received_G+other_out_T; O_open+receipt_O+other_in_O=O_close+completed_input+other_out_O. Every direct transfer, rejection, return and pre-completion loss has dated event IDs and an explicit direction: an operator return via transit is O other_out/T other_in, then T return_received_G/G return_received_G. A direct operator-to-generator return uses O other_out/G other_in instead; direct generator-to-operator delivery uses G other_out/O other_in. A dedicated dispatch, receipt or return_received_G event is never repeated in other_in/other_out. Split other_out into paired internal transfers, actual boundary exits and independently evidenced pre-completion losses with specific fate and continuing responsibility. Cancel paired internal legs only once before summing: total_open+generation+external_in=total_close+completed_input+external_out+pre_completion_loss. Gross repeated dispatch/receipt is not new generation or completion. Stocks and actual flows are finite nonnegative; retain signed unexplained residuals as blocking gaps, not inferred air, completed input or balancing quantities. completed_input is actual original input whose specifically named operation completed, not receipt, pretreatment loss or recovered-product yield. If partial processing changes physical composition, keep O_pending in evidenced original-input status equivalents including unfinished process portions, separately from measured physical stocks; an unresolved conversion blocks reconciliation. Separately reconcile the actual treatment process: physical opening stock+actual feed+auxiliary water+each other material input=physical closing stock+products+residues+species-specific releases/losses, on matched mass/constituent/moisture bases; energy retains its own units. Process feed can differ from completed input during the interval. Treatment products, residues and releases are not additional pre-completion losses or second deductions from pending status, and supplier-covered releases are not posted twice. Omitting openings requires an evidenced zero-opening lot origin over the whole cumulative interval; simple forward-only equations additionally require no reverse/other flows. Retain original Q through custody, scenario replacement and any transferred follow-on duties; successive downstream stages cannot multiply completion of the same named operation. Keep actual and pending/scenario states separate; actual evidence replaces its matched forecast or posts one delta, never adds both. Only evidenced completion calls a compatible treatment supplier using its own positive compatible reference quantity, then normalizes once by original Q. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Every protocol records source-event ID, owner, actual function/responsibility, interval/cohort membership, original Q, prior posting, opening/current/closing quantities and units, allocation shares across all beneficiaries, supplier coverage and unresolved fields. Missing activity is unknown until evidenced absent. Actual research/prototyping/industry-specific duties require their own atomic process-owned records before use; generic office factors cannot substitute.

Woodfree copy paper denotes a chemical-pulp-based paper category; it does not mean tree-free or absolute zero mechanical pulp. Qualify actual furnish and lot composition by supplier evidence; no numeric composition default is supplied.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_advice | p_consult | specialist_advice | Supplier acceptance | task ID; supplier; scope; accepted units; R_s; unit; boundary; prior postings | Match invoice, work product and acceptance; verify compatible diagnostic function; Aggregation procedure: Attribute native assignments to beneficiaries before expansion | Item(s) | Per purchase | Original task and current cohort | Responsible specialist supplier | per declared reference flow | Acceptance and supplier evidence |
| cp_compute | p_consult | cloud_compute | Job telemetry | job ID; model version; CPU/GPU; start/end; hours; failed runs; provider coverage; R_s | Export cloud job telemetry; reconcile billing and modelling run registry; Aggregation procedure: Causal compute hours to assignments; exclude separately covered server power | h | Per job | All jobs including rework and failed runs | Own and subcontracted optimization jobs | per declared reference flow | Telemetry, model validation and supplier boundary |
| cp_delivery | p_consult | accepted_assignment | Acceptance register | contract; function stratum; sites; SKU lanes; scenarios; study period; acceptance criteria; Q; rejected/rework IDs; unresolved gaps; residual classification rationale | Reconcile signed acceptance with contract and versioned deliverables; validate data and optimization constraints; Aggregation procedure: Count only comparable accepted assignments; allocate failed work and shared support to evidenced beneficiaries | Item(s) | Per milestone | Full assignment and explicit support interval | All responsible sites and subcontractors | per declared reference flow | Contract, validation tests and client acceptance |
| cp_office | p_office | office_electricity; tap_water | Meters and occupancy | meter ID; interval; opening/closing readings; kWh; m3; submeter overlap; sites; occupancy hours; all users; calibration; supplier coverage | Read meters and reconcile bills; allocate unmetered remainder by documented causal occupied-time/area model; Aggregation procedure: Subtract separately metered subsets; allocate across all users then convert each unit and divide by Q | kWh; MJ; m3 | Monthly plus campaign | Matching meter and cohort intervals | Own, remote and client-site responsible office/workshop areas | per declared reference flow | Meters, occupancy logs, leases and inclusion reasoning |
| cp_notebook | p_office | notebook_capital; notebook_waste | Asset and retirement history | serial; manufacture event; N0; R_s; V_s; original capacity C0; prior capacity/use/postings; opening remaining burden/capacity; current phase use; revisions; failed/idle use; all beneficiaries; original Q; closing balances; retirement kg; residual settlement; native history H_N/opening N_rem/current n/closing N_close; vector history H_B/opening B_rem/current b/closing B_close; separate physical owned/retired units; failed/idle beneficiary assignment; Q=0 retained without division; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Inspect procurement, asset configuration/use logs, component replacement and certified retirement weighbridge records; Aggregation procedure: Carry original unposted burden; allocate within phase; replacements separate source events; retire residual to evidenced original beneficiaries once For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | Item(s); device-h; kg | Per use phase/revision/retirement | Original acquisition through retirement with immutable historical phases | Owned/shared notebook fleet, including outside assignments | per declared reference flow | Invoices, lifecycle logs and reconciled prior/closing ledgers |
| cp_paper | p_office | copy_paper; copy_paper_manufacture | Lot inventory | lot; original mass; receipts; F final-beneficiary posting history; opening F/C/U kg; withdrawals; irreversible loss; closing kg; carried vectors; event/cohort Q; per-lot F final-assigned historical event/Q/amount; C carried-unallocated vector and remainder; U unexpanded manufacture equivalents and remainder; expansion eligibility; mutually exclusive status; separate historical/opening/current/closing reconciliation; declared stock boundary and interval; purchase_receipts; unused_transfer_in/out; actual_consumption; irreversible_unused_loss; all covered closing stocks; paired counterparty/event IDs; original portion/status/Q; native-equivalent and vector-coordinate transfer amounts and units; counterparty receipt; unresolved residual | Weigh paper lots and reconcile storeroom issues, purchases, print counts and waste; Aggregation procedure: Physical withdrawal is nonexpandable; expand only U into copy_paper_manufacture; transfer C unallocated carried vector once; preserve F final-beneficiary history without recharge For applicable consumable lots apply the complete stock transfer equation; unused outbound material is not current consumption/loss and retains its original burden state with counterparty receipt. | kg | Per withdrawal/loss | Original lot and matching opening/current/closing interval | Responsible offices/workshops | per declared reference flow | Lot ledger, scale and prior-posting evidence |
| cp_office_waste | p_office | paper_waste | Generation and custody | waste event; lot; original cohort Q; generated kg; producer/transit/operator opening and closing kg; dispatch; receipt; completion; prior settlement; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Weigh separated paper waste and link consignment to treatment event; Aggregation procedure: Generation is output; reconcile custody by event, preserve original Q, no supplier expansion on waste mass For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg | Per event and interval | Original generation through closing custody | Office producer and downstream holders | per declared reference flow | Waste weights, manifests and completion evidence |
| cp_field | p_field | rail_travel; field_diesel; diesel_co2 | Travel and combustion | visit purpose; site/lane; travellers; route km; fuel lot; opening/receipt/closing kg or L; density; carbon fraction; oxidation; control; supplier combustion coverage; species-specific CH4/N2O method if relevant | Match tickets/GPS to field visits; reconcile tank/fuel logs; derive fossil CO2 only from evidenced carbon; other species need independent measured/model basis; Aggregation procedure: Attribute native passenger-km or fuel kg by causal visit; fuel stock balance; avoid service/direct-combustion overlap; normalize once | passenger-km; kg; L; kg/L | Per visit/fuel event | Full investigation period | Responsible consultant travel and vehicles | per declared reference flow | Tickets, fuel reconciliation, density/carbon certificates and validated emission model |
| cp_reader | p_field | barcode_reader | Reusable survey asset | serial; original N0; R_s; V_s; C0 scan-h; all historical beneficiaries/Q; prior/opening burden; current scans/time; idle/failed time; revised remaining capacity; closing burden; retirement settlement; native history H_N/opening N_rem/current n/closing N_close; vector history H_B/opening B_rem/current b/closing B_close; separate physical owned/retired units; failed/idle beneficiary assignment; Q=0 retained without division | Inspect scan logs, procurement, calibration, downtime and component history; reconcile every phase; Aggregation procedure: Same conserved source-event method as cp_notebook; separate repair events, no invented universal life | Item(s); scan-h | Per phase | Original acquisition through retirement | Responsible shared barcode readers | per declared reference flow | Asset log, calibration and residual reconciliation |
| cp_pilot | p_field | pilot_cardboard; pilot_cardboard_waste; pilot_cardboard_manufacture | Controlled trial and stock | trial ID; actual responsibility; box lot; original/received/opening mass; reuse; prior manufacturing posts; consumed/lost; waste generation; dispatch/receipt; closing stock; original Q; per-lot F final-assigned historical event/Q/amount; C carried-unallocated vector and remainder; U unexpanded manufacture equivalents and remainder; expansion eligibility; mutually exclusive status; separate historical/opening/current/closing reconciliation; declared stock boundary and interval; purchase_receipts; unused_transfer_in/out; actual_consumption; irreversible_unused_loss; all covered closing stocks; paired counterparty/event IDs; original portion/status/Q; native-equivalent and vector-coordinate transfer amounts and units; counterparty receipt; unresolved residual; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Weigh trial boxes and document handling experiment protocol; match movement/waste records; Aggregation procedure: Preserve material stock, posted/unposted manufacture and custody; client throughput stays context For applicable consumable lots apply the complete stock transfer equation; unused outbound material is not current consumption/loss and retains its original burden state with counterparty receipt. For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg | Per trial | Original lot, full trial and waste follow-up | Only actual consultant-responsible trials | per declared reference flow | Trial design, scale records, trial acceptance and loss evidence |
| cp_workshop | p_workshop | training_delivery | Training acceptance | contract duty; session ID; duration; attendance; site; supplier R_s/boundary; actual equipment; materials; travel; catering if supplied; prior/current support posting | Verify session acceptance, attendance and actual supplier/in-house responsibilities; Aggregation procedure: Expand accepted supplier service only once; in-house materials/resources added as atomic local rows, no duplicate supplier-covered inputs | session; h; person | Per session | Full workshop and finite support window | Responsible training provider and host | per declared reference flow | Attendance, acceptance, invoices and scope matrix |
| cp_treatment | p_waste | paper_treatment | Treatment and obligation events | generating event/cohort Q; owner; matched interval; producer/transit/operator opening/current/closing kg; generation; dispatch; receipt; completion; auxiliary inputs; process stock change; transformed outputs/releases; technology; R_s; V_s; finite contractual duty; due date; status; scenario/version; prior posting; replacement/delta; remaining obligation; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Reconcile original waste events, weighbridge, operator completion certificates and technology-specific mass balance; verify finite contractual support obligations individually; Aggregation procedure: No automatic lifetime shares; settle completed event once against original Q; actual replaces scenario or posts a uniquely linked delta For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg; native supplier unit; environmental vector | Per event/version and interval | Original generation, every custody interval and finite duty completion | Producer, carrier, operator and original beneficiary | per declared reference flow | Consignment, completion, operator balance and versioned duty/posting ledger |
| cp_support_event | p_consult | finite_support_register | Finite support event register | event ID; original task/cohort/Q; owner; function; start/end/due; pending/completed status; version; scenario activity/vector; prior posting; actual activity/vector; replacement or unique delta; remaining duty; performing process/protocol/atomic-row IDs; supplier coverage and deduplication key | Reconcile contract, follow-up/rework/data-retention records and acceptance; link each event to actual p_consult/cp_compute, p_office/cp_office, p_workshop/cp_workshop or added real performing protocols/atomic rows; ordinary support is not paper_treatment; future plans and actual resource postings are mutually exclusive; register is not a quantity exchange | native unit; environmental vector | Per event/version and performance record | Original assignment through finite duty completion, original Q preserved | Responsible consulting and actual performing support processes | per declared reference flow | Contract, version ledger, original performance records, acceptance and deduplication reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize | all | First allocate native activity and record expansion eligibility/state. Native a=A/Q; for eligible unexpanded product/service requirements only, environmental b=(A/R_s)×V_s/Q. Nonexpandable physical stock rows retain a only; C transfers its carried vector once; F remains in historical cohorts. Asset source-event native/vector ledgers are linked but conserved separately. Sum only identical environmental identities/units, not unrelated native activity. | A; Q; R_s; V_s | separate native and environmental results | ghg-product-2011 |
| asset_phase | notebook_capital; barcode_reader | N0=H_N+N_rem; B0=H_B+B_rem. Use posts n=N_rem×u/C_rem and b=B_rem×u/C_rem; N_close=N_rem-n, B_close=B_rem-b, C_close=C_rem-u. Update H_N and H_B independently. Revision freezes both histories and both remainders; retirement posts N_close and B_close once without re-expanding previously posted native equivalents. | N0; R_s; V_s; H_N; N_rem; H_B; B_rem; C_rem; u | phase postings and closed source event |  |
| stock_lot | copy_paper; copy_paper_manufacture; pilot_cardboard; pilot_cardboard_manufacture | Resolve mutually exclusive F/C/U lot status for every withdrawal/loss; retain final-posted history F without current recharge, transfer C once, and post only U into dedicated manufacturing-equivalent supplier rows. Physical kg are nonexpandable; native, equivalent and vector balances are separate. Declare the stock control volume, covered stores/users/transit, lot and common interval, with one compatible physical unit. Usable material still held within that boundary is closing stock, not consumed. Use mutually exclusive gross categories: opening+purchase_receipts+unused_transfer_in=actual_consumption+irreversible_unused_loss+unused_transfer_out+closing. unused_transfer_in includes unused returns from outside; unused_transfer_out includes unused supplier returns and outward reallocations. Neither is consumption, irreversible loss, waste generation or a new manufacture call. Do not also include those same events in purchase_receipts or in netted issues. For work-area issue/return records derive actual consumption from traced use and all ending stock; internal movements cancel once, and gross withdrawals minus returns alone cannot count external unused transfers as consumption. Retain dated paired counterparty/event IDs and each portion's original manufacturing status, history, units and responsible cohort/Q. Transfer unposted native equivalents and carried-vector coordinates with the unused portion rather than releasing them to current service. For each unposted native or vector coordinate separately: opening+receipts+transfer_in=posted_for_consumption_or_loss+transfer_out+closing; posted history stays immutable. Original remaining balances include traced transferred balances as well as locally held balances. This does not authorize new supplier expansion, an automatic credit/refund, or silent loss of responsibility. Unknown transfer status or signed reconciliation residual is an explicit blocking gap, never an inferred consumption or loss. | opening; receipts; consumption; loss; closing; prior vector; declared stock boundary and interval; purchase_receipts; unused_transfer_in/out; actual_consumption; irreversible_unused_loss; all covered closing stocks; paired counterparty/event IDs; original portion/status/Q; native-equivalent and vector-coordinate transfer amounts and units; counterparty receipt; unresolved residual | balanced native stock and burden |  |
| duty_delta | finite event | If prior scenario B_est was posted, post (B_actual-B_est)/Q_original once or replace it by B_actual/Q_original; clear remaining duty only with completion evidence. | event; owner; version; B_est; B_actual; Q_original | unique event settlement |  |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Synthetic conservation examples — not defaults

1. Supplier: A=30 computation h, R_s=5 h, V_s=10 kg of one identified environmental component per R_s, Q=4 assignments. Native input=7.5 h/assignment; supplier multiplier=6 for the cohort; expanded vector=60 kg/cohort=15 kg/assignment. The 30 h and 60 kg cannot be added.

2. Reusable survey asset (synthetic): N0=2 manufacture-equivalent readers, R_s=5 readers, V_s=50 environmental units, B0=20; C0=100 scan-h. Historical20 h posts native0.4 equivalents and vector4 (original Q2:0.2 equivalents and2 environmental units/assignment); remaining N_rem1.6, B_rem16, C_rem80. Current30 h=successful20+failed5+reserved/idle5, all documented for current Q4: native0.4/0.1/0.1 and vector4/1/1 respectively, total native0.6/vector6 (0.15/1.5 per assignment), leaving1.0/10/50 h. An evidenced prospective revision changes remaining capacity to40 h, preserving H_N1, H_B10 and remainders N_rem1/B_rem10. Later25 h posts0.625 and6.25 (later Q5:0.125 and1.25/assignment), leaving0.375 and3.75/15 h. Retirement uses evidenced old/current/later beneficiary shares0.2/0.3/0.5: native residual0.075/0.1125/0.1875 and vector0.75/1.125/1.875, using original Q2/4/5 gives native0.0375/0.028125/0.0375 and vector0.375/0.28125/0.375 per respective assignment. Native0.4+0.6+0.625+0.375=2; vector4+6+6.25+3.75=20; capacity20+30+25+revision-removed10+retirement-unused15=100. Physical2 readers owned and measured retired mass are separate from phase manufacture equivalents. A failed-only cohort with Q=0 stays pending or transfers to evidenced beneficiaries with positive original Q; no invented accepted output or division by zero.

3. Paper stock (synthetic, mutually exclusive F/C/U): opening12 kg=F4+C4+U4; receiptU2 kg, total14. Consumption8 kg=F3+C3+U2; irreversible loss3 kg=F1+C1+U1; closingU3 kg. Physical12+2=8+3+3; F4=3+1; C4=3+1; U6=2+1+3. R_s=2 kg and V_s=8 environmental units. F4 kg has16 environmental units already assigned to historical Q2=8/historical assignment, preserved historically and never recharged currently. C4 kg has manufacture recognized into stock carrying16 units, not yet assigned; transfer it once to evidenced current Q4=4/assignment, without expanding C again. Only U consumption/loss2+1=3 kg enters copy_paper_manufacture, native equivalent3/Q4=0.75 kg/assignment, expanded3/2×8=12 units=3/assignment. Current burden16+12=28, /Q4=7; do not add historical16. Physical copy_paper row(8+3)/Q4=2.75 kg/assignment is nonexpandable; consumption2 and loss0.75 kg/assignment remain separately visible. ClosingU3 kg retains unexpanded equivalent12 units; historical16+current28+closing12=56=14/2×8. C-vector transfer and U new supplier requirements are mutually exclusive; F historical assignment stays unchanged.

4. Matched interval waste custody: producer opening4 kg(old cohort)+generation6 kg(current Q4)-dispatch5 kg(4 old+1 current)=closing5 kg current; transit opening1 kg old+dispatch5-receipt4 kg(3 old+1 current)=closing2 kg old; operator opening2 kg old+receipt4-completion3 kg old=untreated closing3 kg(2 old+1 current). Combined opening7+generation6-completion3=closing10 (producer5+transit2+operator3). Completion3 kg belongs to original old Q2, not current Q4. Restricted synthetic dry treatment adds1 kg auxiliary, yields1 kg residue+3 kg specified measured/modelled releases, zero internal process stock change:3+1=1+3. These symbolic releases require actual species/technology evidence before inventory; no real emission factor is supplied. Residue receives a new custody event; do not subtract it from untreated stock a second time.

5. Finite events (synthetic): in cp_support_event, S-pending is a contractual follow-up for original Q4, with owner/due date/version registered, posted scenario8 environmental units=2/assignment, still pending with remaining duty. No actual performance yet means no additional actual-resource posting. Separate S-done is finite data-review duty for original Q4: prior scenario6, actual cloud_compute under cp_compute is1.5 h at R_s5 h/V_s10 units=3 units, and office_electricity under cp_office is1 MJ at R_s2 MJ/V_s2 units=1 unit, uniquely recorded total4 of the same identified environmental component. Replace by4/4=1/assignment OR post unique delta(4-6)/4=-0.5;6-2=4, remaining duty0 only after acceptance. Do not add another “support4” exchange on top of actual resources. Waste event W-old belongs to cp_treatment, original old Q2, prior scenario9, completion evidence binds actual paper_treatment completed3 kg at R_s3 kg/V_s7 units=7: replace by7/2=3.5 OR unique delta(7-9)/2=-1;9-2=7. Unfinished custody still follows example4; receipt is not completion. All three events have unique IDs/versions and actual process ownership; other current Q never receives old events.

6. Combustion dimensional check (synthetic, not empirical factors): allocated consumed fuel3 kg × fossil carbon mass fraction0.8 kg C/kg fuel × oxidation fraction0.9 × (44 kg CO2/12 kg C)=7.92 kg fossil CO2; normalized by original Q4=1.98 kg/assignment. Values0.8 and0.9 are arithmetic inputs, not recommended measurements; actual lot carbon basis and oxidation evidence are required. If starting with kg fossil C, do not multiply carbon fraction again. CH4/N2O require separate species evidence, not the CO2 equation; do not repeat supplier-covered combustion.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| functional_quality | all | Trace source data, sample coverage, model assumptions, feasibility constraints and reviewed exceptions to accepted deliverables; retain confidentiality-safe evidence | Versioned data/model register and acceptance |
| complete_responsibility | all | No missing research, field, pilot, training or finite duties; residual functions explicitly assessed; missing data and identity gaps remain open | Responsibility and gap register |
| temporal_conservation | all histories | All source-event stock, burden, custody, capacity and scenario histories reconcile across matched intervals and original Q; no invented defaults | Protocol ledgers and actual records |

### Transfer and return arithmetic illustrations

These are synthetic bookkeeping cases, not measured defaults. For a waste period with operator opening2 kg, no generation/receipt/completion, and an operator return2 kg still in transit: O 2=0+other_out2; T other_in2=closing2. If received back by the generator, T other_in2=return_received_G2 and G return_received_G2=closing2. A direct return instead pairs O other_out2 with G other_in2 and leaves transit zero.

A separate zero-opening waste lot generates10 kg, is dispatched/received10, returns2 through transit to its generator, and is dispatched/received2 again before the same operation completes10. Gross dispatch and receipt are12, but G: 10+return2=dispatch12; T: dispatch12+return-leg-in2=receipt12+return-leg-out2; O: receipt12=completed10+return-leg-out2. Overall10=completed10, not12. An independent lot with generation10, evidenced pre-completion loss1 and completion9, all closing stocks0, closes10=9+1. A historical opening2 completed this period closes2=2 with its original Q and no new generation.

### Unused stock transfer arithmetic illustration

This is a synthetic case, not an empirical default. A paper lot with already-finalized manufacture opens10 kg, has no receipts, consumption or irreversible loss, returns2 kg unused to its supplier and closes8 kg. The physical equation is10=transfer_out2+closing8, not consumption2. Its finalized manufacture stays historical with no new manufacture or automatic credit. In a separate lot the same transfer could carry native-equivalent2 kg or an already-expanded vector (4,-0.4) in its own coordinate units: transfer that representation once with the portion and record receiving evidence; current consumption/loss postings remain0. The original remainder is the traced transferred portion plus local closing, not local closing alone.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_function | reference | Require full functional qualifiers, positive Q, comparable accepted outputs and justified residual classification. Neither hours nor client goods replace consulting output. | un-cpc3; ghg-product-2011 |
| validate_inventory | all rows | Each atomic native row has process owner, protocol, applicable unit/conversion, source evidence and responsibility; preserve unresolved UUIDs and actual duties outside example cards. Electricity/count IDs establish only identity/support, not supplier factors or service identity. |  |
| validate_conservation | all source events | Check native and supplier-expanded units separately, allocation before expansion, one Q normalization, all asset/stock/custody/completion balances, prospective revisions and retirement residual; actual replaces scenario or unique delta using original Q. No duplicate combustion/supplier releases or automatic avoided emissions. Missing evidence yields inconclusive/manual review. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Qualified management consulting input to a declared receiving system |
| allowed_use | Compatible functional scope, quality, period and supplier boundary only |
| excluded_use | Generic consultant-hour factor, whole-client operation, business-process outsourcing, predicted savings credit or interchangeable residual advice |
| required_metadata | Reference qualifiers; strata; Q; responsibility; source/event/asset histories; supplier R_s and scope; data versions |
| required_quality_disclosure | Identity gaps; exclusions; failed/rework allocation; scenario duties; unresolved residual function resources; geographic/time uncertainty |
| update_trigger | Changed function, contract support, model or technology, supplier boundary, capacity/history, completion evidence or new resolved identity |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3 | official_guidance | United Nations Statistics Division, CPC Version 3.0, explanatory notes, PDF pp. 413–416, https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full scope/parent/neighbour boundaries only; no environmental inventory factors |
| ghg-product-2011 | standard | WRI/WBCSD (2011), Product Life Cycle Accounting and Reporting Standard, PDF pp. 30,33,38,44,64–65, https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General service magnitude/duration/quality, boundary disclosure and allocation principles; GHG-specific, not complete LCA compliance, empirical consulting recipe, universal asset life or source of detailed candidate ledgers |
