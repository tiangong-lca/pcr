---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.real-estate-services.non-residential-property-management-services-on-a-fee-or-contract-basis
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Non-residential property management services on a fee or contract basis


## 1. Scope and Applicability

This category is cross-provider fee/contract management of non-residential property, including industrial/commercial buildings, primarily non-residential mixed-use property and agricultural, forestry or similar land with or without buildings. It delivers declared management obligations, not a right to occupy or purchase the property. Keep strata for administration-only coordination, combined administrative/physical property care, built property, primarily non-residential mixed-use and land-only agricultural/forestry management. These are eligible strata, not interchangeable footprints. The presence of a large property under management is not evidence that all its activities belong to this output. Sources: unsd-cpc3-2025.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.real-estate-services.non-residential-property-management-services-on-a-fee-or-contract-basis |
| classification_refs | CPC 3.0 72212; exact scope correspondence. Mapping acceptance is governed separately by the canonical classification mapping and its recorded decision; it is not methodology approval. |
| covered_products | Fee/contract industrial, commercial, primarily non-residential mixed-use, agricultural, forestry and similar property management; administration and actual delivered physical-care component strata |
| excluded_products | Sports/recreation facility operation 96520; other recreation/amusement facility operation 96990; residential and timeshare management; own-account letting/trading, appraisal, brokerage, construction and financial leasing as independent products; independent tenant/crop/timber output |
| representative_product | One specified non-residential property-scope management obligation-hour at declared component package and quality |
| production_route | Contract responsibility and acceptance -> management/admin -> actual own/commissioned component delivery -> evidence handoff; supporting assets/digital/travel/waste |
| market_state | Delivered fee/contract management service; ongoing duties may remain during vacancy |


## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Fulfil one declared management package for one stable nonoverlapping non-residential property/parcel scope |
| How much | One accepted management obligation-hour, represented as 1 Item(s) of the defined service item. Q counts accepted elapsed seconds /3600 within one homogeneous stratum; not a generic property count. |
| How well | Document service component list, responsibility, inspection/response cadence, service quality and acceptance; distinguish active/reserved obligation from unserved failure |
| How long or cycle | 3600 elapsed seconds. UTC instants, half-open [start,end), actual Gregorian calendar; exact clipping to observation window, actual leap days; no 30-day month or 365-day year conversion. |
| reference_flow_link | `management_output` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Non-residential property management obligation-hour |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Property stratum and use; stable property/parcel/building extent and measured area/count where relevant; component-package version; coordination versus actual delivery; owner/user/performer and procurement principal; quality/acceptance; management coverage schedule and vacancy duty; UTC endpoints/window; mixed-use split and other outputs; supplier boundaries; native reference dimensions; capital phases; treatment owner; identity and completeness gaps |

The Item(s) support establishes countability only. The mapping from 3600 measured seconds to one defined service item is an authored collection convention; it establishes neither a Tiangong service identity nor a general time/area property conversion. No universal comparison across unlike property sizes or responsibility packages follows. Missing qualifiers or Q prohibit a usable normalized result. A wholly discrete assignment must document its delivered interval and package; task counts alone do not create duration.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `service_interval` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Collect Q with cp_reference and reference_q; 1 service item has exactly 3600 elapsed seconds for one declared scope/package. Keep size and quality qualifiers; Q>0 required. |
| `native_dimensions` | all inventory rows | Actual native property | Native unit then per reference item | Convert only with measured dimensional basis and supplier R. kWh*3.6=MJ; area, property count, event, passenger km and vehicle km remain distinct. Use native_attribution and normalize_once. |


## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Existing specified property and contract scope; provider asset history and inherited preparatory records declared, not presumed burden-free |
| starting_condition_role | Service inventory entry condition, not a physical zero cutoff |
| product_classification_scope | CPC72212 full eligible category with functional strata |
| recursive_input_rule | Same-category subcontract is a named separate service input with its own scope/R and responsibility; consume its supplier vector once, do not recursively duplicate local components |
| upstream_dataset_requirement | Unit-compatible lifecycle suppliers with source year/geography/technology and complete component boundaries; retain explicit inherited vectors and gaps |
| disclosure | Responsibility matrix, property extent/use, physical delivery versus coordination, all omitted independent activities, asset phases, period/scenario split, supplier overlaps and incompleteness |


### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `scope_class` | all processes | Cover the full CPC72212 category across providers: industrial, commercial, primarily non-residential mixed-use and agricultural/forestry/similar property management on fee/contract. Sports/recreation/amusement facility operation is excluded by UNSD; managing property is not automatically operating the venue. Independent tenant manufacturing, accommodation, crop/timber production and sales, property trading, own-account letting, brokerage, appraisal and financial leasing are separate outputs. Partition genuinely mixed contracts rather than drop agricultural/forestry land. Sources: unsd-cpc3-2025. | unsd-cpc3-2025 |
| `responsibility_matrix` | all processes | Before inventory, document each property/parcel/building/plant component, owner, user, contract obligation, quality, task, actual performer, procurement principal, physical flow owner, supplier coverage and evidence. Distinguish coordination-only from delivery of physical work; paying an invoice as agent is not by itself the delivery boundary. Include actual commissioned cleaning, maintenance, inspection, repair, grounds work or utilities delivered as this output; retain third-party independent outputs separately. Uncertain assignments are gaps. Government FM guidance motivates explicit roles and service decomposition in its limited public-estate context; this matrix is the PCR collection design, not a universally mandated legal allocation. Sources: uk-fms001-2022. | uk-fms001-2022 |
| `life_cycle` | all processes | Include upstream supply, provider asset manufacture/construction, maintenance/refurbishment, service operation, attributable procurement, travel, digital infrastructure and end-of-life. For owned/leased management premises use component lifecycle evidence. Do not assign all managed property construction, tenant consumption or forest carbon stock to the manager merely because management exists; assess each actually delivered asset-service component and its other beneficiaries. RICS separates built-asset embodied, operating, user and end-of-life stages; its office landlord/tenant example is not a universal manager allocation and does not cover bare agricultural land. Sources: rics-wlc-2024; ghg-product-2011. | rics-wlc-2024, ghg-product-2011 |
| `completeness` | all processes | Every included occurrence needs one specific card and one quantity owner. The listed cards are conditional starting exchanges, not an exhaustive zero inventory: add separate actual heating, fuel, refrigerant, paint, repair part, machinery, water source, waste and pollutant cards where identified. Directly operated combustion, refrigerant or land intervention requires its specific measured balance and species, supplier match and documented all-impact method before usable completion; never substitute a generic bundle or forest sink assumption. If subcontracted service vector contains these flows, do not also add them locally. Missing material pathways block a completeness claim. Sources: ghg-product-2011. | ghg-product-2011 |
| `source_scope` | all processes | Provider capital and overhead inclusion is an explicit PCR boundary choice. GHG Product Standard printed page36 lists capital goods and overhead among non-attributable processes that it does not require; their inclusion must be disclosed. RICS built-asset assessment does not itself assign a customer asset to this management service. |  |


## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `management` | Management obligations and administration | required | Every contract scope, including administration-only management | Foreground/supporting service production | Declared Q reference items |
| `assets` | Provider premises and computing assets | required | Examine owned, leased and supplier-covered assets; absence needs proof | Foreground/supporting service production | Conserved original asset equivalents |
| `digital` | Purchased computing and transmission | conditional | Actual separately procured digital service | Foreground/supporting service production | Native computing hours and transmitted GB |
| `travel` | Inspection and service-related travel | conditional | Actual provider or necessary incremental participant travel | Foreground/supporting service production | Passenger km with purpose record |
| `physical` | Commissioned or self-delivered property care | conditional | Responsibility matrix assigns actual delivered component; includes land-only property | Foreground/supporting service production | Native component quantity by task |
| `waste` | Provider waste custody and treatment handoff | conditional | Actual provider-generated or assigned waste; supplier-owned streams stay in supplier | Foreground/supporting service production | Dispatched and treated quantities kept distinct |


### Process: Management obligations and administration (`management`)

#### Inputs

##### Product flows

###### Alternating current (`admin_electricity`)

Mandatory quantity derivation: Convert measured kWh to MJ by 3.6; use native_attribution then normalize_once.

Original collection and normalization context: per reference flow


Include management office and directly metered on-site management electricity. Subtract no tenant electricity by assumption; isolate measured tenant circuits and supplier-contained electricity.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_admin`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_admin_electricity)
  - Upper: max(H_admin_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for admin_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Uncoated office printing paper (`paper`)

Mandatory quantity derivation: For each original lot preserve posted/inherited and unposted child quantities separately. U0+new_unposted_receipts = U_used+U_irrecoverable_unused_loss+U_unused_return+U_closing. New upstream B = attributable U_used + attributable U_irrecoverable_unused_loss before normalize_once and supplier expansion. Previously posted/inherited used/lost mass transfers its existing burden, never new upstream manufacture; unused unposted closing/returns retain their unposted status and receive no new expansion or extra return credit. Downstream waste fate is a separate ledger and does not replace upstream loss ownership. Apply native_attribution to separately owned native postings before normalize_once.

Original collection and normalization context: per reference flow


Conditional on physical printing; electronic-only delivery needs an evidenced absence record.

- Selected flow: Uncoated office printing paper
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_admin`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper)
  - Upper: max(H_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

###### Non-residential property management obligation-hour (`management_output`)

Mandatory quantity derivation: 1 Item(s) = one declared nonoverlapping property-scope management package delivered for 3600 elapsed seconds at the stated quality; normalize Q to 1 reference item.

Original collection and normalization context: per reference flow


Reference output only; excluded from upstream expansion. UUID unresolved; item-count support verifies no time conversion or service identity.

- Selected flow: Non-residential property management obligation-hour
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_reference`
- Sources: `ghg-product-2011`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Provider premises and computing assets (`assets`)

#### Inputs

##### Product flows

###### Laptop computer (`laptop_capital`)

Mandatory quantity derivation: Original device equivalent allocated with capital_phase, then normalize_once; supplier coverage includes manufacturing and evidenced end-of-life scenario.

Original collection and normalization context: per reference flow


Include provider-owned or leased device service consumption; do not add manufacture again if cloud or office supplier already includes that same device.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Management office building construction (`office_capital`)

Mandatory quantity derivation: Original building area times attributable conserved phase fraction; capital_phase and supplier_expansion use whole original building reference size.

Original collection and normalization context: per reference flow


Provider premises construction, maintenance/refurbishment and end-of-life components are separately identified in supplier coverage. This is not automatic assignment of the managed customer property.

- Selected flow: Management office building construction
- Flow property / unit: Area / m2 of original building
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

### Process: Purchased computing and transmission (`digital`)

#### Inputs

##### Product flows

###### Provisioned virtual-machine computing service (`vm_service`)

Mandatory quantity derivation: Integrate provisioned vCPU over elapsed seconds /3600; reserved idle remains; digital_partition then normalize_once.

Original collection and normalization context: per reference flow


Conditional on purchased cloud computing. Provider vector must state electricity, hardware, cooling, network and infrastructure coverage; disclose missing components.

- Selected flow: Provisioned virtual-machine computing service
- Flow property / unit: Service duration / vCPU h at declared memory and location
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_vm_service)
  - Upper: max(H_vm_service)
  - Unit: vCPU h at declared memory and location
  - Basis: Per reference flow, independently screened by qa_matched_records for vm_service
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Public internet data transmission service (`data_service`)

Mandatory quantity derivation: Nonoverlapping transferred bytes /10^9, excluding data transmission already in computing supplier; digital_partition then normalize_once.

Original collection and normalization context: per reference flow


Only the actual separately supplied transmission boundary; application requests are not assumed to equal GB.

- Selected flow: Public internet data transmission service
- Flow property / unit: Data volume / GB
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`
- Sources: `ghg-product-2011`

### Process: Inspection and service-related travel (`travel`)

#### Inputs

##### Product flows

###### Passenger transport by electric train (`rail_travel`)

Mandatory quantity derivation: Sum evidenced traveller km times nonoverlapping management purpose share; passenger distance is already occupancy attributed; normalize_once.

Original collection and normalization context: per reference flow


Conditional on actual journey. Other modes require their own specific atomic cards and supplier boundaries; necessary incremental client attendance is also examined.

- Selected flow: Passenger transport by electric train
- Flow property / unit: Passenger distance / passenger km
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_travel`
- Sources: `ghg-product-2011`

### Process: Commissioned or self-delivered property care (`physical`)

#### Inputs

##### Product flows

###### Alternating current (`onsite_electricity`)

Mandatory quantity derivation: Measured self-delivered pump or cleaning electricity kWh times 3.6; native_attribution then normalize_once.

Original collection and normalization context: per reference flow


Only equipment operation actually delivered within this management component, disjoint from admin_electricity and purchased service vectors.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_physical`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_onsite_electricity)
  - Upper: max(H_onsite_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for onsite_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Potable tap water (`tap_water`)

Mandatory quantity derivation: Metered self-delivered cleaning or management welfare supply; native_attribution then normalize_once.

Original collection and normalization context: per reference flow


Conditional on physical supply within the component; tenant production/process water is a separately justified boundary.

- Selected flow: Potable tap water
- Flow property / unit: Volume / m3
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_physical`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_tap_water)
  - Upper: max(H_tap_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for tap_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Sodium hypochlorite aqueous disinfectant (`hypochlorite`)

Mandatory quantity derivation: For each original lot preserve posted/inherited and unposted child quantities separately. U0+new_unposted_receipts = U_used+U_irrecoverable_unused_loss+U_unused_return+U_closing. New upstream B = attributable U_used + attributable U_irrecoverable_unused_loss before normalize_once and supplier expansion. Previously posted/inherited used/lost mass transfers its existing burden, never new upstream manufacture; unused unposted closing/returns retain their unposted status and receive no new expansion or extra return credit. Downstream waste fate is a separate ledger and does not replace upstream loss ownership. Apply native_attribution to separately owned native postings before normalize_once.

Original collection and normalization context: per reference flow


Conditional on actual self-delivered disinfection; no default dose or solution-to-active conversion without measured composition.

- Selected flow: Sodium hypochlorite aqueous disinfectant
- Flow property / unit: Mass / kg of declared concentration solution
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_physical`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hypochlorite)
  - Upper: max(H_hypochlorite)
  - Unit: kg of declared concentration solution
  - Basis: Per reference flow, independently screened by qa_matched_records for hypochlorite
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Electric centrifugal water pump (`pump_capital`)

Mandatory quantity derivation: Original pump equivalents assigned by capital_phase then normalize_once; operating electricity stays separate.

Original collection and normalization context: per reference flow


Conditional on self-delivered physical pumping. Customer-owned pump construction is assigned only where the responsibility matrix and service component justify it, with remaining beneficiaries retained.

- Selected flow: Electric centrifugal water pump
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_physical_assets`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pump_capital)
  - Upper: max(H_pump_capital)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for pump_capital
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Window cleaning service (`cleaning_service`)

Mandatory quantity derivation: Collect accepted native service quantity B for the evidenced event and property, with attributable failed/rework burdens retained. Apply normalize_once to native B: q=B/Q once; then supplier_expansion contributes (q/R)*V with positive unit-compatible supplier R. Expanded I is final per-reference output and is never normalized again.

Original collection and normalization context: per reference flow


Only if commissioned as delivered component of this management output; pure coordination records manager inputs, not arbitrary third-party work. Supplier-contained water, chemicals, access equipment and travel are not added again.

- Selected flow: Window cleaning service
- Flow property / unit: Cleaned surface area / m2 per documented cleaning event
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_procurement`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cleaning_service)
  - Upper: max(H_cleaning_service)
  - Unit: m2 per documented cleaning event
  - Basis: Per reference flow, independently screened by qa_matched_records for cleaning_service
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Land-parcel boundary inspection service (`boundary_inspection`)

Mandatory quantity derivation: Collect accepted native service quantity B for the evidenced event and property, with attributable failed/rework burdens retained. Apply normalize_once to native B: q=B/Q once; then supplier_expansion contributes (q/R)*V with positive unit-compatible supplier R. Expanded I is final per-reference output and is never normalized again.

Original collection and normalization context: per reference flow


Conditional for agricultural, forestry, industrial or other properties, including land without buildings. Does not include the independent production of crops or timber.

- Selected flow: Land-parcel boundary inspection service
- Flow property / unit: Inspected boundary length / km per documented inspection event
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_procurement`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_boundary_inspection)
  - Upper: max(H_boundary_inspection)
  - Unit: km per documented inspection event
  - Basis: Per reference flow, independently screened by qa_matched_records for boundary_inspection
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Standing-tree pruning service (`tree_pruning`)

Mandatory quantity derivation: Collect accepted native service quantity B for the evidenced event and property, with attributable failed/rework burdens retained. Apply normalize_once to native B: q=B/Q once; then supplier_expansion contributes (q/R)*V with positive unit-compatible supplier R. Expanded I is final per-reference output and is never normalized again.

Original collection and normalization context: per reference flow


Conditional on commissioned property-care component. Harvesting timber as another product requires separate product methodology and disjoint shared operations; no forest carbon sink credit is inferred.

- Selected flow: Standing-tree pruning service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s) of accepted tree-event at declared tree class
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_procurement`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_tree_pruning)
  - Upper: max(H_tree_pruning)
  - Unit: Item(s) of accepted tree-event at declared tree class
  - Basis: Per reference flow, independently screened by qa_matched_records for tree_pruning
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Activated-sludge treatment service for domestic wastewater (`sewage_treatment`)

Mandatory quantity derivation: T is separately receipted native actual treated quantity attributable to this service, excluding supplier-contained treatment. qT=T/Q once; then (qT/R)*W with positive compatible R. This treatment product belongs only to treatment set k, never also purchased-product set j; expanded I is never normalized again. Pending scenario quantities are separately tagged and replaced, not added, when actual treatment arrives.

Original collection and normalization context: per reference flow


Only the matched actual activated-sludge route for sewage, confirmed by treatment receipt and supplier boundary. Dispatch or pending volume is not treated volume; another or unknown route requires a separate specific card or explicit unresolved gap.

- Selected flow: Activated-sludge treatment service for domestic wastewater
- Flow property / unit: Volume / m3 of wastewater actually treated
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_sewage_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_sewage_treatment)
  - Upper: max(H_sewage_treatment)
  - Unit: m3 of wastewater actually treated
  - Basis: Per reference flow, independently screened by qa_matched_records for sewage_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Domestic wastewater from management cleaning (`sewage`)

Mandatory quantity derivation: Dispatch volume is primary; reconcile generation/storage independently with waste_ledger; normalize_once; treatment expanded by one treatment owner only. Actual matching treatment is represented by conditional sewage_treatment only once in set k; unknown/other route requires its own specific card or explicit gap.

Original collection and normalization context: per reference flow


Conditional on actual discharge, separately characterize pollutants where required. Tap supply is not automatically equal to wastewater dispatch.

- Selected flow: Domestic wastewater from management cleaning
- Flow property / unit: Volume / m3 at measured dispatch
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_physical_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_sewage)
  - Upper: max(H_sewage)
  - Unit: m3 at measured dispatch
  - Basis: Per reference flow, independently screened by qa_matched_records for sewage
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Provider waste custody and treatment handoff (`waste`)

#### Inputs

##### Product flows

###### Repulping service for discarded uncoated office paper (`paper_repulping`)

Mandatory quantity derivation: T is separately receipted native actual treated quantity attributable to this service, excluding supplier-contained treatment. qT=T/Q once; then (qT/R)*W with positive compatible R. This treatment product belongs only to treatment set k, never also purchased-product set j; expanded I is never normalized again. Pending scenario quantities are separately tagged and replaced, not added, when actual treatment arrives.

Original collection and normalization context: per reference flow


Only actual repulping of paper_waste with route and accepted-treatment evidence. Recovery yields/residues and their downstream treatment must be covered by the supplier or separately specific cards; no automatic recovered-paper credit. Other routes and unknown fates remain separately modeled or unresolved.

- Selected flow: Repulping service for discarded uncoated office paper
- Flow property / unit: Mass / kg of waste paper actually repulped
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_repulping)
  - Upper: max(H_paper_repulping)
  - Unit: kg of waste paper actually repulped
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_repulping
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Dismantling and material-separation service for discarded laptop computers (`laptop_dismantling`)

Mandatory quantity derivation: T is separately receipted native actual treated quantity attributable to this service, excluding supplier-contained treatment. qT=T/Q once; then (qT/R)*W with positive compatible R. This treatment product belongs only to treatment set k, never also purchased-product set j; expanded I is never normalized again. Pending scenario quantities are separately tagged and replaced, not added, when actual treatment arrives.

Original collection and normalization context: per reference flow


Only matched actual dismantling/material-separation of laptop_waste not already included in laptop_capital end-of-life. Establish whether hazardous/residual fraction downstream treatment is covered; missing subsequent routes require specific cards or explicit gaps, not an assumed complete recycling vector.

- Selected flow: Dismantling and material-separation service for discarded laptop computers
- Flow property / unit: Mass / kg of discarded laptop actually dismantled
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_laptop_treatment`
- Sources: `ghg-product-2011`

#### Outputs

##### Waste flows

###### Discarded uncoated office paper (`paper_waste`)

Mandatory quantity derivation: Measured dispatched mass; waste_ledger then normalize_once; exactly one downstream treatment expansion. Actual matching treatment is represented by conditional paper_repulping only once in set k; unknown/other route requires its own specific card or explicit gap.

Original collection and normalization context: per reference flow


Keep generation, retained stock and dispatch separate; recovery benefit scenarios do not become negative management inputs.

- Selected flow: Discarded uncoated office paper
- Flow property / unit: Mass / kg at dispatch
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_waste)
  - Upper: max(H_paper_waste)
  - Unit: kg at dispatch
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded laptop computer (`laptop_waste`)

Mandatory quantity derivation: Measured dispatched device mass with asset ID; waste_ledger then normalize_once; do not expand treatment already included in laptop_capital. Actual matching treatment is represented by conditional laptop_dismantling only once in set k; unknown/other route requires its own specific card or explicit gap.

Original collection and normalization context: per reference flow


Conditional on actual disposal; reuse transfers and disposal routes have separate statuses and original burden continuity.

- Selected flow: Discarded laptop computer
- Flow property / unit: Mass / kg at dispatch
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_laptop_waste)
  - Upper: max(H_laptop_waste)
  - Unit: kg at dispatch
  - Basis: Per reference flow, independently screened by qa_matched_records for laptop_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `native_attribution` | all processes | Stage owners are raw record -> native unit conversion -> disjoint attribution -> native B -> B/Q once. Tag direct/already-attributed records to bypass another share. Shared resources use separately measured activity drivers and denominators containing all beneficiaries, failed/rework tasks and idle capacity. Driver units must match; no fees, rents, property values or collected rent as universal physical allocation. Subdivide services first; justify residual causal or other relationship and disclose sensitivity. Sources: ghg-product-2011. Before division, require known finite nonnegative direct and shared quantities. If shared_j=0, B_j=direct_j and do not evaluate d/D (D may be zero or absent). If shared_j>0, require finite nonnegative target and complete beneficiary/failed/idle drivers, finite D_all=sum(all drivers)>0 and 0<=d_target<=D_all; then B_j=direct_j+shared_j*d_target/D_all. Unknown or invalid shared quantity/driver pool blocks attribution and is not zero. Native conversion precedes this branch; direct/already-attributed quantities bypass another share. | ghg-product-2011 |
| `capital_phase` | all processes | Use original asset-equivalent fractions, not assumed mass/life. Each phase freezes the remaining original burden fraction F and evidenced remaining capacity C together. Allocate F*d/C to disjoint finite nonnegative drivers d, each capped by capacity and sum d <= C, retaining idle, other services and failed work. Phase closure residual Fnext = F - sum(all phase postings), including current-phase allocations. A life revision either restates every affected prior posting consistently or opens a new phase with conserved residual and revised remaining capacity; never reset full original burden. Original whole-asset supplier vectors use original size R, not attributed floor area. Refurbishment is a separate dated addition, with prior/phase ledgers and final residual retirement reconciliation. Sources: rics-wlc-2024; ghg-product-2011. | rics-wlc-2024, ghg-product-2011 |
| `supplier_expansion` | all processes | Keep native B_j and expanded vector I distinct. Choose post-Q expansion: q_j=B_j/Q and expand each disjoint purchased-product supplier vector V_j as (q_j/R_j)*V_j, R_j positive and unit compatible. Treatment owner expands only actually treated native T_k/Q with its own positive R_k. Add directly collected elementary E_e/Q without supplier expansion, and inherited already-expanded vector H/Q without expansion again. Thus I = sum_j(B_j/(Q*R_j))*V_j + sum_k(T_k/(Q*R_k))*W_k + E/Q + H/Q; sets are disjoint, reference output excluded. Never feed I back into B or divide twice. Pending dispatch without treatment remains explicit gap or tagged scenario, replaced when actual treatment arrives. Sources: ghg-product-2011. The three explicit route-specific treatment product cards belong solely to set k, excluded from j; dispatch waste rows themselves trigger no expansion. Unmatched/unknown route or missing downstream supplier coverage remains unresolved. | ghg-product-2011 |


## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final exchange quantity at the declared reference flow. The mandatory quantity derivation on each flow card and each protocol collection method remain normative, including every condition, calculation-rule link, raw quantity, stock balance and Q normalization. Aggregation rule identifies the delivered result basis, not the raw observation basis. Measurement-basis checks do not verify the arithmetic, empirical inputs, applicability or scientific approval of these derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_reference` | `management` | management_output | Contract scope and accepted interval register | property_id; parcel/building boundaries; contract_component_version; quality; stratum; UTC_start; UTC_end; window; acceptance; failed_seconds; obligations_during_vacancy | Reconcile contracts and completion/availability evidence; split when scope or quality changes; merge overlapping intervals of the SAME property scope/package before counting; clip to observation window. Retain all failed, cancelled and suspended intervals with burdens. | seconds; Item(s) | Per change and interval close | Whole observation window, UTC; Gregorian calendar and actual leap days | Each nonoverlapping property scope and one functionally equivalent stratum | Q = sum accepted disjoint elapsed seconds /3600; only actually delivered obligations qualify. Partial intervals count exact seconds; no remaining contract future Q. Burdens of failed/idle work retained in same service pool. Q unknown/zero blocks normalization. | Signed scope matrix; acceptance logs; timestamps; overlap and vacancy audit |
| `cp_admin` | `management` | admin_electricity; paper | Meter and consumption lot ledger | meter_start; meter_end; kWh; printing_mass; lot_id; opening_mass; opening_posted; receipts; returns; closing_mass; beneficiary_driver; all_driver; direct_flag; unposted_opening; new_unposted_receipts; U_used; U_irrecoverable_unused_loss; U_unused_return; U_closing; inherited_used_loss residual account ID/native unit or vector; complete beneficiary pool IDs; reserved-capacity/causal w; transfer posting IDs; unallocated remainder | Read meters, inventory and purchase/return records; separately identify already included supplier electricity; weigh paper or use verified sheet mass and count. Mandatory derivation and reconciliation before delivery: Consumed physical mass = opening + receipts - unused returns - closing - separately measured unused loss; retain whole-lot mass balance. For each original lot preserve posted/inherited and unposted child quantities separately. U0+new_unposted_receipts = U_used+U_irrecoverable_unused_loss+U_unused_return+U_closing. New upstream B = attributable U_used + attributable U_irrecoverable_unused_loss before normalize_once and supplier expansion. Previously posted/inherited used/lost mass transfers its existing burden, never new upstream manufacture; unused unposted closing/returns retain their unposted status and receive no new expansion or extra return credit. Downstream waste fate is a separate ledger and does not replace upstream loss ownership. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kWh; kg; causal driver units | Monthly and lot change | Same window and attributable earlier preparation | Provider administration circuits and stock lots | per reference flow | Meter calibration; invoices; lot reconciliation; supplier overlap map |
| `cp_assets` | `assets` | laptop_capital; office_capital | Original asset and capacity-phase register | asset_id; original_size; supplier_R; initial_vector_boundary; original_fraction; prior_postings; phase_start; F; C; capacity_rate; remaining_seconds; drivers_all; idle; revision; retirements | Obtain construction/manufacture and maintenance records; verify original physical size and covered components; derive evidenced remaining capacity from actual schedule or usage limits; freeze phase F and C together; record all postings. Mandatory derivation and reconciliation before delivery: Apply capital_phase in original asset equivalents; separate maintenance/refurbishment additions; retain unassigned residual and document end-of-life owner; multiply by original size only once for m2 suppliers. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | Item(s); original m2; capacity hours | At acquisition, phase change, refurbishment and retirement | Prior history plus selected window and declared future scenario separately | Whole original provider asset and all beneficiaries | per reference flow | Asset original-size proofs; lifetime/capacity rationale; immutable phase ledger; supplier coverage |
| `cp_digital` | `digital` | vm_service; data_service | Provision and traffic interval records | resource_id; vCPU; memory; provision_start; provision_end; busy_seconds; idle_seconds; bytes_sent; bytes_received; reservation; all_beneficiaries; supplier_coverage | Collect billing intervals and provision logs including reserved idle; identify network endpoints and directional byte ownership; reconcile supplier data boundaries. Mandatory derivation and reconciliation before delivery: digital_partition; ownership partitions reserved/other/unassigned are disjoint; within each, busy + idle = provisioned. Never add provisioned and busy or reserved and busy. Seconds /3600 -> h; bytes /10^9 -> GB; GiB=2^30 bytes. A price discount is not capacity reservation. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | vCPU h; bytes; GB | Per actual billing interval | Clipped to window with calendar billing dates retained | Actual provider digital tenants and shared capacity | per reference flow | Provision logs; bill reconciliation; unit and boundary declarations |
| `cp_travel` | `travel` | rail_travel | Journey purpose and passenger register | trip_id; person; mode; origin; destination; km; management_purpose_share; incremental_client_trip; supplier_occupancy_boundary | Collect tickets, route distances and purpose logs; separate ordinary independent tenant travel from attendance caused by this service. Mandatory derivation and reconciliation before delivery: Passenger km times purpose share once; if starting in vehicle km instead, use evidenced occupancy to obtain passenger service with compatible supplier, never apply occupancy twice. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | passenger km; dimensionless purpose share | Per journey | All attributable journeys including failed visits | Provider and necessary incremental participants | per reference flow | Tickets; trip purpose; occupancy/native unit audit |
| `cp_physical` | `physical` | onsite_electricity; tap_water; hypochlorite | Self-delivered task meters and lot ledger | task_id; component_id; responsibility_owner; kWh; water_m3; solution_kg; concentration; lot_opening; prior_posting; unused_return; closing; losses; direct_flag; all_drivers; unposted_opening; new_unposted_receipts; U_used; U_irrecoverable_unused_loss; U_unused_return; U_closing; inherited_used_loss | Match work order to responsibility matrix; read task meters and weighed chemical issues; obtain supplier coverage to exclude duplicate purchased-service resources. Mandatory derivation and reconciliation before delivery: Chemical physically consumed = opening + receipts - unused returns - closing - separately measured unused loss; retain concentration and loss/waste fate. For each original lot preserve posted/inherited and unposted child quantities separately. U0+new_unposted_receipts = U_used+U_irrecoverable_unused_loss+U_unused_return+U_closing. New upstream B = attributable U_used + attributable U_irrecoverable_unused_loss before normalize_once and supplier expansion. Previously posted/inherited used/lost mass transfers its existing burden, never new upstream manufacture; unused unposted closing/returns retain their unposted status and receive no new expansion or extra return credit. Downstream waste fate is a separate ledger and does not replace upstream loss ownership. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kWh; m3; kg solution | Per task and stock interval | All completed/failed tasks within window | Actual self-delivered care on built or land-only properties | per reference flow | Task acceptance; calibrated meters; concentration certificate; lot and component ownership |
| `cp_physical_assets` | `physical` | pump_capital | Delivered equipment capacity-phase register | pump_id; original_count; original_R; supplier_boundary; prior_postings; phase_F; phase_C; capacity_rate; remaining_seconds; task_drivers_all; idle; retirement | Verify original equipment and all uses; derive remaining capacity and record conserved remaining fraction together; separate customer production pumping from this delivered component. Mandatory derivation and reconciliation before delivery: capital_phase then normalize_once; no assumed pump mass or useful life and no full reallocation after ownership change. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | Item(s); capacity hours | Per phase and task | History and window; future scenario separate | All beneficiaries of same original pump | per reference flow | Equipment identity; capacity evidence; phase balance; responsibility agreement |
| `cp_procurement` | `physical` | cleaning_service; boundary_inspection; tree_pruning | Accepted component-service procurement record | work_order; principal; actual_performer; property_scope; service_type; event_id; accepted_quantity; native_unit; tree_class; supplier_R; covered_resources; overlap; failed_work | Check delivery, procurement and acceptance against responsibility matrix; obtain supplier lifecycle vector and reference dimension; distinguish paying agent from supplier of this output. Mandatory derivation and reconciliation before delivery: Collect native B by separate atomic service and matching dimension. Native q=B/Q once via normalize_once, then (q/R)*V via supplier_expansion; never pass expanded I through normalize_once. Retain failed/rework burdens and direct/shared guards; no area/length/tree-count conversion. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | m2 cleaned-event; km inspected-event; tree-event | Per commissioned task | All attributable accepted and failed work in window | Contract-delivered physical components; bare land included | per reference flow | Work acceptance; supplier inventories and R; nonduplication register |
| `cp_physical_waste` | `physical` | sewage | Cleaning wastewater dispatch and treatment record | stream_id; generated; opening_storage; dispatch; closing_storage; other_outflow; treated; treatment_owner; supplier_coverage; pending | Measure discharge or trace actual sewer meter relation; retain characterization and treatment receipts. Distinguish supplier-contained waste. Mandatory derivation and reconciliation before delivery: waste_ledger; dispatch primary, storage balance reconciliation only; actual treated volume has one expansion owner, pending separately. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | m3 | Per dispatch and treatment | Generation/dispatch/treatment dates separately | Self-delivered physical component | per reference flow | Meters; dispatch and treatment receipts; pollutant evidence |
| `cp_waste` | `waste` | paper_waste; laptop_waste | Waste stock, dispatch and treatment ledger | stream_id; asset_or_lot_id; generated_kg; opening_storage; dispatch_kg; closing_storage; other_outflow; treated_kg; treatment_owner; pending; supplier_coverage | Weigh each specific stream at dispatch; reconcile stored mass and receive actual treatment record; identify existing asset end-of-life coverage. Mandatory derivation and reconciliation before delivery: waste_ledger; do not alter measured dispatch by applying stock balance a second time. Expand treatment exactly once; no automatic avoided-production credit. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kg per specific stream | Per dispatch and treatment | Retain generation/dispatch/treatment periods and opening stock | Provider-controlled streams, supplier components separated | per reference flow | Weigh tickets; storage ledger; treatment receipt; original coverage map |
| `cp_sewage_treatment` | `physical` | sewage_treatment | Route-specific actual treatment and coverage register | stream_id; waste_row_id; route; receipt_id; treatment_date; actual_T; native_unit; supplier_R; treatment_owner; already_in_supplier; pending; downstream_fraction_coverage | Read actual treatment acceptance and supplier lifecycle boundaries; match the specific route/card and original stream; separate dispatch/storage records and pending scenarios. Verify no asset/service supplier already includes the same treatment. Mandatory derivation and reconciliation before delivery: T comes only from actual route-matched treated quantity with one owner; qT=T/Q once then (qT/R)*W only in k. Exclude supplier-contained treatment, never use dispatch as T; retain unknown route/coverage and pending gaps. When actual treatment arrives, replace the pending scenario with the actual receipt; never add both. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | m3 | Per treatment receipt and scenario replacement | Treatment date and originating dispatch/window separately retained | Matched actual waste stream and all supplier-contained fractions | per reference flow | Route-matched treatment receipt; supplier scope/R; original asset/service end-of-life coverage; downstream fate evidence |
| `cp_paper_treatment` | `waste` | paper_repulping | Route-specific actual treatment and coverage register | stream_id; waste_row_id; route; receipt_id; treatment_date; actual_T; native_unit; supplier_R; treatment_owner; already_in_supplier; pending; downstream_fraction_coverage | Read actual treatment acceptance and supplier lifecycle boundaries; match the specific route/card and original stream; separate dispatch/storage records and pending scenarios. Verify no asset/service supplier already includes the same treatment. Mandatory derivation and reconciliation before delivery: T comes only from actual route-matched treated quantity with one owner; qT=T/Q once then (qT/R)*W only in k. Exclude supplier-contained treatment, never use dispatch as T; retain unknown route/coverage and pending gaps. When actual treatment arrives, replace the pending scenario with the actual receipt; never add both. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kg | Per treatment receipt and scenario replacement | Treatment date and originating dispatch/window separately retained | Matched actual waste stream and all supplier-contained fractions | per reference flow | Route-matched treatment receipt; supplier scope/R; original asset/service end-of-life coverage; downstream fate evidence |
| `cp_laptop_treatment` | `waste` | laptop_dismantling | Route-specific actual treatment and coverage register | stream_id; waste_row_id; route; receipt_id; treatment_date; actual_T; native_unit; supplier_R; treatment_owner; already_in_supplier; pending; downstream_fraction_coverage | Read actual treatment acceptance and supplier lifecycle boundaries; match the specific route/card and original stream; separate dispatch/storage records and pending scenarios. Verify no asset/service supplier already includes the same treatment. Mandatory derivation and reconciliation before delivery: T comes only from actual route-matched treated quantity with one owner; qT=T/Q once then (qT/R)*W only in k. Exclude supplier-contained treatment, never use dispatch as T; retain unknown route/coverage and pending gaps. When actual treatment arrives, replace the pending scenario with the actual receipt; never add both. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kg | Per treatment receipt and scenario replacement | Treatment date and originating dispatch/window separately retained | Matched actual waste stream and all supplier-contained fractions | per reference flow | Route-matched treatment receipt; supplier scope/R; original asset/service end-of-life coverage; downstream fate evidence |


### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `reference_q` | management_output | Q = sum_s elapsed_seconds_s/3600 for accepted, unioned intervals clipped to window within one unchanged property scope, component package, quality and stratum; item is the authored 1-hour service convention. Never add overlapping components as additional property output. | elapsed_seconds_s; cp_reference | Q in reference Item(s) | ghg-product-2011 |
| `native_attribution` | all inventory rows | Before division, require known finite nonnegative direct and shared quantities. If shared_j=0, B_j=direct_j and do not evaluate d/D (D may be zero or absent). If shared_j>0, require finite nonnegative target and complete beneficiary/failed/idle drivers, finite D_all=sum(all drivers)>0 and 0<=d_target<=D_all; then B_j=direct_j+shared_j*d_target/D_all. Unknown or invalid shared quantity/driver pool blocks attribution and is not zero. Native conversion precedes this branch; direct/already-attributed quantities bypass another share. | direct_j; shared_j; direct_flag; d_target; all_driver_records; D_all; cp_admin; cp_assets; cp_digital; cp_travel; cp_physical; cp_physical_assets; cp_procurement; cp_physical_waste; cp_waste | Native B_j before Q | ghg-product-2011 |
| `normalize_once` | all inventory rows | q_j = B_j/Q for Q>0; B_j is attributed native quantity, not expanded environmental vector; reference output fixed at 1 Item(s). Unknown/zero Q stops division; retain pool and unresolved output status. Run residual_assignment before normalization; include assigned failed/idle shares once. Unallocated nonzero residual blocks a complete result even if Q is positive. | B_j; Q; cp_reference | q_j native units per reference item | ghg-product-2011 |
| `capital_phase` | laptop_capital; office_capital; pump_capital | alpha_target = F*d_target/C; next F = F - sum(all current phase postings). Capacity C = evidenced remaining scheduled seconds/3600 times usable capacity rate. F and C frozen together until phase close; use original physical reference, not attributed size. | F; C; d_target; all_phase_postings; cp_assets; cp_physical_assets | Conserved original asset-equivalent B | ghg-product-2011 |
| `digital_partition` | vm_service; data_service | B_vm = integral provisioned_vCPU*dt_seconds/3600, attributed once over disjoint reserved/other/idle capacity; B_net = owned nonoverlapping bytes/10^9. Deduct only evidenced supplier-contained transmission; zero traffic does not remove real reservation. | provisioned_vCPU; dt_seconds; bytes; reservation; cp_digital | Native vCPU h and GB kept separate | ghg-product-2011 |
| `waste_ledger` | sewage; paper_waste; laptop_waste | opening + generated = measured_dispatch + closing + other_outflow. Keep measured_dispatch primary; treated is separately receipted with owner. Pending = dispatched not yet treatment-confirmed, reconciled by stream and period; replace scenario when actual arrives, never add both. | opening; generated; measured_dispatch; closing; other_outflow; treated; cp_waste; cp_physical_waste | Disjoint dispatch and treatment ledgers | ghg-product-2011 |
| residual_assignment | failed, idle and retirement residual accounts | After the first all-beneficiary split, retain failed/idle/retirement residual accounts separately from final delivered-service numerators. For each residual native quantity or inherited vector A, identify the benefiting compatible service pools with evidenced reserved capacity or causal workload w_s. If A is nonzero require complete finite nonnegative w_s and positive sum(w_all); transfer A*w_s/sum(w_all) once into those pools and remove the same amount from the residual account, conserving the original total. Do not exclude other products or incompatible strata, allocate an entire facility to one management output, or allocate by successful output count alone. Zero residual bypasses division. If no justified assignment exists, retain unallocated A and block a complete normalized result. Q=0 pools retain absolute burdens for a documented later cohort or remain unresolved; no zero intensity. Already assigned B or H bypasses this transfer. Asset original fractions are not reposted by residual reassignment. | residual A; complete causal w; service pool and posting IDs; Q | Conserved final B/H and explicit unallocated remainder | ghg-product-2011 |
| `supplier_expansion` | all inventory rows | I = sum_j(B_j/(Q*R_j))*V_j + sum_k(T_k/(Q*R_k))*W_k + E/Q + H/Q; j purchased product, k owned treatment, E directly collected elementary vector, H inherited expanded vector; sets disjoint, R positive and dimension compatible; reference output excluded. Route-specific sewage_treatment, paper_repulping and laptop_dismantling are only in k; j excludes them. qT=T/Q precedes qT/R expansion; dispatch alone triggers no expansion. | B_j; T_k; Q; R_j; R_k; V_j; W_k; E; H; cp_reference; cp_admin; cp_assets; cp_digital; cp_travel; cp_physical; cp_physical_assets; cp_procurement; cp_physical_waste; cp_waste; cp_sewage_treatment; cp_paper_treatment; cp_laptop_treatment | Expanded I per reference item | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |


### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_scope` | all processes | Retain signed responsibility matrix for each component and functional stratum, including agricultural/forestry parcels without buildings; independent facility operation stays separate. | Contracts; component ownership; actual delivery acceptance |
| `dq_quantity` | all inventory rows | Use traceable positive native reference scales and exact conversion; no assumed property size, default useful life, unmeasured mass or zero missing inputs. Occurrence/absence evidence is mandatory for conditional cards. | Meters; stock and supplier records; absence proof |
| `dq_time` | management_output | Separate completed service intervals, period resource records, inherited preparation, future obligations and end-of-life scenarios; disclose geography, calendar, timestamps, acceptance and quality. | Window reconciliation; protocol versions; service complaints and rectification |
| `dq_lifecycle` | assets; physical; digital; waste | Document supplier geography/technology/year and coverage of construction/manufacture, operation, maintenance and end-of-life; source substitutions remain explicit. Unknown agricultural/forestry emissions or interventions cannot be inferred from a building method. | Supplier vector boundaries; gap and uncertainty register |


### Synthetic consistency examples

These invented numbers test dimensions and conservation only; none is an empirical coefficient. (1) The same scope has accepted intervals [00:00,02:00) and [01:00,03:00): union Q=3, not 4 service items. A failed later 1-hour visit has no accepted Q but retains its inputs. Shared 24 kWh with 2 target, 3 other and 1 idle driver-hours gives target 8 kWh=28.8 MJ; direct 1.5 kWh adds 5.4 MJ without another share; B=34.2 MJ, B/Q=11.4 MJ/item. For a supplier vector per R=3.6 MJ, expand 11.4/3.6 times V, with no further Q division. (2) A whole original 1200 m2 office vector has earlier total postings 0.30. Open revised phase F=0.70 and remaining C=4 h/day*200 actual scheduled days=800 capacity-hours; target 120 h, other 180 h and idle 100 h produce shares 0.105,0.1575,0.0875. Current postings sum0.35, phase residual0.35. Revised remaining capacity next phase must use residual0.35 and its evidenced remaining schedule, never F0.70 again. Retirement after current postings closes prior0.30+current0.35+residual0.35=1. If supplier V is for the whole original building, target contribution before Q is0.105V; if V is per1m2, use1200*0.105V=126V, not126*0.105V. (3) A reserved2vCPU over5400s gives3vCPU h even with zero traffic; independent2500000000 bytes=2.5GB. A stock with opening2kg+generation7kg, dispatch6kg, closing3kg balances; only4kg confirmed treated receives actual treatment expansion and2kg is pending. Dispatch remains6kg.
Additional synthetic repair checks: (R1) Native window-cleaning B=18m2, Q=3 service items and supplier R=2m2 give q=6m2/item, then3V/item; dividing expanded3V by Q again is prohibited. (R2) Direct4MJ with known shared0 and D0 gives B4MJ without d/D. Positive shared6MJ, target1h, other1h and idle1h give D3h, B=4+6*1/3=6MJ; Q3 gives2MJ/item. The same positive shared pool with D0, unknown D, negative/nonfinite driver, omitted beneficiary or target>D is rejected without a zero result. (R3) Unposted opening4kg+new receipts8kg=used5+irreversible unused loss2+unused return1+closing4=12kg. New upstream B=7kg, including the loss; return1 and closing4 remain unposted. A separate previously posted2kg lot has used1, lost0.5 and unused closing0.5kg: its used/lost1.5kg carries existing burden and adds no new manufacture. Total14kg=used6+loss2.5+return1+closing4.5. Downstream loss treatment is separate from that upstream posting. (R4) For paper dispatch6kg with4kg actually repulped and2kg pending, Q3 and route supplier R2kg give qT=4/3kg/item then(2/3)W/item in k only; do not expand dispatch6kg, add a second j entry or duplicate a pending scenario. If laptop treatment is already in the capital supplier, its local k contribution is excluded despite a real dispatch receipt.


Residual-assignment example (synthetic): the 24 kWh shared example above initially assigns target8, other12, idle4 kWh. With evidenced residual drivers2/3, transfer idle1.6/2.4 kWh; final target9.6 plus direct1.5 =11.1 kWh=39.96 MJ. Q3 gives13.32 MJ/item; 11.4 was only the pre-residual component, not the complete service intensity. Final shared totals remain24 kWh.

All numerical shared-resource examples above first show the allocation before residual_assignment. Those partial target values are not complete service intensities: finish evidenced residual transfers, or retain an incomplete result. An already final-attributed share must not be transferred again.

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `scope_and_identity` | all processes | Verify eligible CPC stratum and exclusions, original PCR identity, all reference qualifiers and exact output row. Reference service UUID remains unresolved; count support is not service identity. Missing identity blocks approved downstream matching. |  |
| `reference_and_time` | all processes | Check interval union, window clipping, acceptance and scope changes. Q must be positive and known; failed/idle preparation burdens remain. Compare only functionally equivalent property scope, duration, component quality and responsibility; hectares, m2, property counts, rent and completed tasks do not become equivalent by arithmetic. |  |
| `stage_conservation` | all processes | Check every raw/native/attribution/B/Q owner, every protocol process binding and every supplier R. Reconcile shared totals including failed and idle, conserved capital phase residuals, lot prior-postings, waste dispatch versus treated records, and supplier overlaps; prohibit double Q and duplicate expansion. Check zero-shared bypass, reject positive-shared zero/unknown/negative/nonfinite/incomplete D or drivers, and require d<=D. Reconcile unposted used+irreversible unused loss with remainder/returns and inherited postings. Each treatment card is exclusively k, is receipt/route matched and disjoint from dispatch, pending and existing supplier end-of-life. Check residual_assignment: all failed/idle/retirement transfers remove the original residual posting and enter final compatible service B/H once; unresolved nonzero remainder blocks completeness. |  |
| `coverage_and_uncertainty` | all processes | Report checks performed/skipped, missing pathways, source scope, UUID gaps, uncertainty and pending treatment distinctly. These rules specify LCI collection, not all-impact or scientific approval. Complex time/capital algebra can exceed finite checker coverage and needs human review; a structural pass does not validate empirical activity. |  |


## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Contract-scoped foreground management-service LCI |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | After independent review and identity resolution, matching equivalent management component/quality/property scope with compatible native units; climate assessment only under explicit selected characterization |
| excluded_use | Universal fee/value/rent factor; whole-property or agricultural/forest production footprint; facility operation substitute; approval or comparative superiority claim from this draft |
| required_metadata | All reference qualifiers; scope/quality version; Q/window; accepted/failed/idle outputs; actual responsibility matrix; source and supplier references/R; staged quantity ownership |
| required_quality_disclosure | Missing UUIDs, source limitations, conditional absences, physical intervention gaps, supplier coverage, phase/stock/treatment residuals and performed/skipped checks |
| update_trigger | Contract scope/quality change, asset capacity or life revision, changed supplier boundary, new physical activity or updated identity and evidence |


## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, original PDF394–396. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full72212 scope and neighboring category exclusions only; no quantities, factors or lifecycle allocation |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard,2011, PDF29–31,37–40,60–66 (printed27–29,35–38,58–64). https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Function/reference flow, attributable lifecycle processes, allocation and transparent data gaps; GHG method, not all-impact LCA. Equations and examples here are authored bookkeeping, not source-prescribed category coefficients. |
| rics-wlc-2024 | standard | RICS, Whole life carbon assessment for the built environment,2nd edition, Version3 August2024; PDF17–20,25–29,210–213; Figure2 and AppendixP. https://www.rics.org/content/dam/ricsglobal/documents/standards/Whole_life_carbon_assessment_PS_Sept23.pdf | Built-asset lifecycle component distinctions and office responsibility illustration only. Climate-only; no universal manager allocation, bare-land coverage, empirical useful life or capital-phase coefficient. |
| uk-fms001-2022 | official_guidance | UK Government Property Function, Facilities Management Standard001: Management and Services,16March2022; §§1.1–1.2,3.2,7.12–7.17,7.21. https://www.gov.uk/government/publications/facilities-management-standards-for-govs-004-property/facilities-management-standard-001-management-and-services | Limited public-estate FM role, responsibility and delivered-service examples. Section3.2 excludes property held purely for commercial return. Not universal commercial/agricultural/forestry management coverage, current-law assertion, LCA boundary or numerical factor. |
