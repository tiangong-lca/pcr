---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.real-estate-services.residential-property-management-services-on-a-fee-or-contract-basis-except-of-time-shar-2c4a0293
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Residential property management on a fee or contract basis, excluding time-share ownership

## 1. Scope and Applicability

This cross-provider category covers fee/contract management of houses and other residential properties, apartment buildings, primarily residential mixed-use buildings, residential mobile-home sites, dwellings in joint ownership, and standalone rent collection. Time-share ownership management is excluded. UNSD defines the eligible functions; it does not prescribe this accounting model (un-cpc3-2025).

Keep three functional strata: collection-only mandates; administrative/coordination management; and management that actually provides or commissions physical property operations. A collection-only mandate does not become full facilities management. A site, whole building, dwelling, joint-ownership common estate and collection mandate are distinct declared management objects; preserve their number, dimensions and component responsibilities. Joint ownership does not multiply one delivered common service by every co-owner. A mobile-home site need not include manufacture or ownership of residents' mobile homes. Comparisons require the same stratum, object definition, obligations, quality and duration; never pool unlike packages solely because both carry this CPC code.

This PCR specifies a service inventory architecture. GHG Protocol supports functional definition, lifecycle attribution and allocation principles; RICS supplies a built-asset lifecycle-stage checklist. Both address climate accounting and do not establish all-impact LCA completeness, residential legal responsibilities, empirical quantities or universal numerical allocation formulas. The equations below are authored accounting requirements, verified with actual foreground records; missing impact coverage remains disclosed.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.real-estate-services.residential-property-management-services-on-a-fee-or-contract-basis-except-of-time-shar-2c4a0293 |
| classification_refs | CPC 3.0 72211; exact scope correspondence. Mapping acceptance is governed separately by the canonical classification mapping and its recorded decision; it is not methodology approval. |
| covered_products | Collection-only mandates and administrative/physical management of houses, apartments, primarily residential mixed-use property, residential mobile-home sites and jointly owned dwellings |
| excluded_products | Time-share ownership management; own-account property rental or trade; property appraisal or brokerage as independent outputs; construction as an independent output; tenant independent household activity |
| representative_product | One declared residential management service package for one identified object and obligation specification |
| production_route | Contract and component responsibility review; mandate delivery; actual coordination or physical operation; procurement; close-out and waste chain |
| market_state | Delivered fee/contract service; observed period inventory with explicit future obligation scenarios |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the specified residential management obligations for one defined management object; declare collection-only, coordination or physical-operation stratum |
| How much | One service package; homogeneous continuous mandates use one object for declared duration D_ref; discrete collection mandates use one completed contractual collection workflow independent of money recovered |
| How well | Contract-specific deliverables, response/inspection requirements, common-area scope and completion evidence; classify unfulfilled work and disclose quality failures |
| How long or cycle | Declare D_ref in elapsed seconds and calendar start/end with time zone; discrete mode declares workflow start/end and completed scope |
| reference_flow_link | managed_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Residential property management service package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | management stratum; object type/IDs/count/dimensions; joint/common ownership component boundary; service responsibility matrix; continuous or discrete mode; D_ref or workflow specification; observation window/time zone; quality/deliverables; vacancy/idle obligations; actual physical service and supplier boundaries; geography/year; asset remaining-capacity and prior-posting basis; impact coverage/gaps |

The count support identifies a counted package only. It does not verify the unresolved service UUID or convert items into area, time or rent. Required qualifiers must accompany any concrete dataset.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_basis | managed_service | Number of items | Item(s) | Continuous Q=sum_j validated contractual-obligation coverage seconds for object j inside the observation window / D_ref, with finite positive D_ref; divide once. The clock measures actually maintained contracted availability, including vacant/no-incident intervals, not employee labour seconds or occupant presence. For the same object and obligation specification take the union of overlapping coverage intervals, then exclude unfulfilled/suspended intervals; do not multiply simultaneous obligations within one package. Count only homogeneous objects and obligations. Discrete Q counts completed specified workflows after removal of duplicates/reversals; keep modes separate. Q must be finite and positive before normalization. |
| time_boundary | managed_service | Elapsed time | s | Use half-open [start,end) clipped to the observation window, actual Gregorian calendar including leap days and actual timezone offsets; 1 h=3600 s and 1 day=86400 elapsed s. Calendar months/years use actual endpoints, no automatic 30-day or 365-day substitution. Declare finite positive D_ref. Validate coverage availability and suspension/nonfulfilment/cancellation endpoints separately from staff attendance; union overlapping same-object/same-obligation intervals and subtract excluded intervals before measuring covered seconds. |
| energy_conversion | management_power,common_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Read kWh and convert once using 1 kWh=3.6 MJ; the official property name is retained for the electricity energy reference and does not imply combustion. |
| native_basis | all inventory rows | Native supplier reference | native unit | Keep m2 floor area, m2-pass cleaning, asset item, vCPU h, GB-month, passenger km, kg, m3 and service package distinct. Any conversion requires original dimensions and positive supplier reference R; money, fees, rent and property value are not physical denominators. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified management mandate, observed obligations, inherited asset/component register and opening material/waste stocks with prior-posting flags |
| starting_condition_role | Service lifecycle accounting boundary; no zero-burden assumption for inherited assets or opening stocks |
| product_classification_scope | All UN-eligible residential fee/contract management functions with separate strata |
| recursive_input_rule | Same-category subcontract is a separate actual native service input with one supplier boundary; do not recursively duplicate its internal resources |
| upstream_dataset_requirement | Supplier inventory vectors for actual utilities, capital manufacture/construction, maintenance, premises, digital services, travel and treatment, matched to declared reference amount, lifecycle stages, geography and time |
| disclosure | Responsibility/component matrix assigns each physical service, asset stage and disposal to one inventory owner; disclose omitted/unknown components and future scenario obligations separately |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_responsibility | Before collection, map each contract component to provider-coordination, provider-operated, provider-commissioned or owner/tenant-independent scope, with actual delivery records and supplier inclusions. Contract payment routing alone does not assign physical burdens. Management provider premises, equipment and digital/travel resources are included by attributed use. | ghg-product-2011 |
| physical_lifecycle | Include actual commissioned/operated common-area energy/water, cleaning, repair, replacement, infrastructure capacity and waste. For common structures/site roads/equipment used to deliver physical operations, include evidenced attributable construction/manufacture, maintenance and end-of-life portions; coordination-only service includes coordination resources, not automatically the maintained asset. Whole dwelling construction and tenant household consumption are not automatically manager inputs. Include any further component actually delivered under the mandate via new atomic cards. | rics-wlc-2024,ghg-product-2011 |
| supplier_ownership | For each component choose supplier-complete service or disaggregated own delivery; never both. Record overlapping stage boundaries and subtract no hypothetical avoided building consumption. Tenant/owner independent activities excluded from this management product remain visible in the matrix, not zero-impact claims about the property. | ghg-product-2011,rics-wlc-2024 |
| occurrence_boundary | Cards below are specific collection candidates, not an exhaustive bill. Record occurrence/absence for every card; add separate specific cards for real unlisted heat, fuels, chemicals, replacement parts, refrigerants, waste and direct emissions. An unmeasured occurrence is a gap, never not_applicable. No generic residual flow replaces missing atomic identities. | ghg-product-2011 |
| period_future | Observed period postings and prospective unfulfilled/future obligations stay separate. A completed-lifetime model uses its own coherent lifetime Q and inventory; do not add an entire future asset/treatment scenario on top of already posted lifecycle fractions. | ghg-product-2011,rics-wlc-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| management | Mandate delivery and coordination | required | Every stratum | Contract service, administration and provider resources | Homogeneous observed service packages Q |
| physical | Contracted physical operations | conditional | Actual operation/procurement under responsibility matrix | Common facilities/site and physical maintenance | Native records attributed to same Q |
| treatment | Downstream treatment | conditional | Attributable waste actually treated | One treatment owner | Actual treated mass/volume assigned to same Q |

### Process: Mandate delivery and coordination (`management`)

#### Inputs

##### Product flows

###### Management power (`management_power`)

Mandatory quantity derivation: Metered office/equipment electricity after disjoint attribution; exclude supplier-contained electricity. Use native B from native_posting and B/Q once via normalize_service.

Original collection and normalization context: per reference flow


Metered office/equipment electricity after disjoint attribution; exclude supplier-contained electricity. Use native B from native_posting and B/Q once via normalize_service.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_management
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_management_power)
  - Upper: max(H_management_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for management_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Office capacity (`office_capacity`)

Mandatory quantity derivation: Actual occupied/reserved office capacity service with original supplier basis; separate electricity only when excluded from this service vector. Use native B from native_posting and B/Q once via normalize_service.

Original collection and normalization context: per reference flow


Actual occupied/reserved office capacity service with original supplier basis; separate electricity only when excluded from this service vector. Use native B from native_posting and B/Q once via normalize_service.

- Selected flow: Management office accommodation service
- Flow property / unit: Occupied floor-area time / m2 h
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_management
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_office_capacity)
  - Upper: max(H_office_capacity)
  - Unit: m2 h
  - Basis: Per reference flow, independently screened by qa_matched_records for office_capacity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Laptop capacity (`laptop_capacity`)

Mandatory quantity derivation: Capital item fraction from original manufacture and end-of-life vector, conserving prior allocations; supplier laptop-service alternative replaces this card. Use native B from native_posting and B/Q once via normalize_service.

Original collection and normalization context: per reference flow


Capital item fraction from original manufacture and end-of-life vector, conserving prior allocations; supplier laptop-service alternative replaces this card. Use native B from native_posting and B/Q once via normalize_service.

- Selected flow: Laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_management
- Sources: ghg-product-2011

###### Cloud compute (`cloud_compute`)

Mandatory quantity derivation: Actual reservation integral, including attributed idle reserved capacity; one compute vector whose hardware/electricity boundary is declared. Use native B from native_posting and B/Q once via normalize_service.

Original collection and normalization context: per reference flow


Actual reservation integral, including attributed idle reserved capacity; one compute vector whose hardware/electricity boundary is declared. Use native B from native_posting and B/Q once via normalize_service.

- Selected flow: Reserved virtual CPU computing service
- Flow property / unit: Reserved computing capacity time / vCPU h
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_management
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cloud_compute)
  - Upper: max(H_cloud_compute)
  - Unit: vCPU h
  - Basis: Per reference flow, independently screened by qa_matched_records for cloud_compute
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cloud storage (`cloud_storage`)

Mandatory quantity derivation: Actual bytes over calendar billing interval divided by 10^9; GiB=2^30 bytes. Use actual billing duration and declared supplier capacity basis. Use native B from native_posting and B/Q once via normalize_service.

Original collection and normalization context: per reference flow


Actual bytes over calendar billing interval divided by 10^9; GiB=2^30 bytes. Use actual billing duration and declared supplier capacity basis. Use native B from native_posting and B/Q once via normalize_service.

- Selected flow: Cloud data storage service
- Flow property / unit: Stored capacity time / GB-month
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_management
- Sources: ghg-product-2011

###### Bus travel (`bus_travel`)

Mandatory quantity derivation: Actual attributable staff/necessary participant bus journeys; vehicle km require occupancy conversion once, never applied again to passenger km. Use native B from native_posting and B/Q once via normalize_service.

Original collection and normalization context: per reference flow


Actual attributable staff/necessary participant bus journeys; vehicle km require occupancy conversion once, never applied again to passenger km. Use native B from native_posting and B/Q once via normalize_service.

- Selected flow: Bus passenger transport service
- Flow property / unit: Passenger distance / passenger km
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_management
- Sources: ghg-product-2011

###### Office paper (`office_paper`)

Mandatory quantity derivation: For each paper lot reconcile opening + receipts + transfers_in = document_use + irreversible_unused_damage + unused_returns + transfers_out + closing, in kg with disjoint child quantities. Split posted/unposted status before arithmetic. New upstream native quantity U_new = unposted document_use + unposted irreversible_unused_damage; attribute once into pre-normalization B; only normalize_service divides by Q, once. Previously posted used/damaged child mass carries only its conserved original expanded vector H, with explicit origin/owner and removal from its previous stock/ownership account; never expand manufacture again. Unused closing/returns/transfers retain their posting state and remaining vector; no extra return credit. Directly measured use is not reduced again by unused returns and does not replace the separate damage quantity. Waste dispatch and actual treatment have their own quantities and owner; neither substitutes for paper manufacture. Unknown history, negative quantities or unexplained residual block completeness.

Original collection and normalization context: per reference flow


Consumed paper mass including failed/reprinted administration; opening lot prior-posting status prevents upstream double counting. Use native B from native_posting and B/Q once via normalize_service.

- Selected flow: Uncoated woodfree printing paper
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_management
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_office_paper)
  - Upper: max(H_office_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for office_paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Managed service (`managed_service`)

Mandatory quantity derivation: 1 Item(s) reference output; Q collected by cp_service and service_basis; no supplier expansion of this output.

Original collection and normalization context: per reference flow


1 Item(s) reference output; Q collected by cp_service and service_basis; no supplier expansion of this output.

- Selected flow: Residential property management service package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_service
- Sources: un-cpc3-2025
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Waste paper (`waste_paper`)

Mandatory quantity derivation: Measured attributable dispatched paper waste; generation and temporary stock reconciled separately; treatment only in treatment process. Use native B from native_posting and B/Q once via normalize_service.

Original collection and normalization context: per reference flow


Measured attributable dispatched paper waste; generation and temporary stock reconciled separately; treatment only in treatment process. Use native B from native_posting and B/Q once via normalize_service.

- Selected flow: Waste office printing paper
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_management
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_paper)
  - Upper: max(H_waste_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

### Process: Contracted physical operations (`physical`)

#### Inputs

##### Product flows

###### Common power (`common_power`)

Mandatory quantity derivation: Metered actual provider-operated common lighting/pump electricity; separate tenant meters and cleaning-supplier electricity already included in purchased service. Use native B from native_posting and B/Q once via normalize_service.

Original collection and normalization context: per reference flow


Metered actual provider-operated common lighting/pump electricity; separate tenant meters and cleaning-supplier electricity already included in purchased service. Use native B from native_posting and B/Q once via normalize_service.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_physical
- Sources: rics-wlc-2024
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_common_power)
  - Upper: max(H_common_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for common_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Common water (`common_water`)

Mandatory quantity derivation: Actual supplied common-operation water, excluding tenant independent use and water already inside cleaning service. Use native B from native_posting and B/Q once via normalize_service.

Original collection and normalization context: per reference flow


Actual supplied common-operation water, excluding tenant independent use and water already inside cleaning service. Use native B from native_posting and B/Q once via normalize_service.

- Selected flow: Mains potable water
- Flow property / unit: Volume / m3
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_physical
- Sources: rics-wlc-2024
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_common_water)
  - Upper: max(H_common_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for common_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cleaning service (`cleaning_service`)

Mandatory quantity derivation: Completed actual cleaning area times passes; supplier vector must cover specified method and soils; do not assume all common area is cleaned at each visit. Use native B from native_posting and B/Q once via normalize_service.

Original collection and normalization context: per reference flow


Completed actual cleaning area times passes; supplier vector must cover specified method and soils; do not assume all common area is cleaned at each visit. Use native B from native_posting and B/Q once via normalize_service.

- Selected flow: Residential common-area floor cleaning service
- Flow property / unit: Cleaned floor area per pass / m2-pass
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_physical
- Sources: rics-wlc-2024
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cleaning_service)
  - Upper: max(H_cleaning_service)
  - Unit: m2-pass
  - Basis: Per reference flow, independently screened by qa_matched_records for cleaning_service
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Common hall capacity (`common_hall_capacity`)

Mandatory quantity derivation: Conditional apartment/joint-estate physical scope: attributed original structure capacity fraction, using whole original floor area with its original asset vector, not allocated area as supplier denominator. Use native B from native_posting and B/Q once via normalize_service.

Original collection and normalization context: per reference flow


Conditional apartment/joint-estate physical scope: attributed original structure capacity fraction, using whole original floor area with its original asset vector, not allocated area as supplier denominator. Use native B from native_posting and B/Q once via normalize_service.

- Selected flow: Residential common entrance hall structure
- Flow property / unit: Original floor area / m2
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_physical
- Sources: rics-wlc-2024

###### Site road capacity (`site_road_capacity`)

Mandatory quantity derivation: Conditional site-operation scope: attributable original road fraction with actual construction/repair/end-of-life stages and common beneficiaries, no assumed mobile-home manufacture. Use native B from native_posting and B/Q once via normalize_service.

Original collection and normalization context: per reference flow


Conditional site-operation scope: attributable original road fraction with actual construction/repair/end-of-life stages and common beneficiaries, no assumed mobile-home manufacture. Use native B from native_posting and B/Q once via normalize_service.

- Selected flow: Residential mobile-home site access road
- Flow property / unit: Original paved surface area / m2
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_physical
- Sources: rics-wlc-2024

###### Pump capacity (`pump_capacity`)

Mandatory quantity derivation: Conditional owned/common pump operation: capital fraction and actual maintenance/replacement separately; no default pump mass, life or duty. Use native B from native_posting and B/Q once via normalize_service.

Original collection and normalization context: per reference flow


Conditional owned/common pump operation: capital fraction and actual maintenance/replacement separately; no default pump mass, life or duty. Use native B from native_posting and B/Q once via normalize_service.

- Selected flow: Centrifugal water pump
- Flow property / unit: Number of items / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_physical
- Sources: rics-wlc-2024
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pump_capacity)
  - Upper: max(H_pump_capacity)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for pump_capacity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Common wastewater (`common_wastewater`)

Mandatory quantity derivation: Measured wastewater dispatch to treatment; not equal to all purchased water, and exclude cleaning-supplier wastewater already in purchased service. Use native B from native_posting and B/Q once via normalize_service.

Original collection and normalization context: per reference flow


Measured wastewater dispatch to treatment; not equal to all purchased water, and exclude cleaning-supplier wastewater already in purchased service. Use native B from native_posting and B/Q once via normalize_service.

- Selected flow: Residential common-area cleaning wastewater
- Flow property / unit: Volume / m3
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_physical
- Sources: rics-wlc-2024
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_common_wastewater)
  - Upper: max(H_common_wastewater)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for common_wastewater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

### Process: Downstream treatment (`treatment`)

#### Inputs

##### Product flows

###### Paper recovery (`paper_recovery`)

Mandatory quantity derivation: Actual confirmed recovered waste paper; match waste_paper IDs and provider scope, dispatch not yet treated remains a gap/scenario. Use native B from native_posting and B/Q once via normalize_service.

Original collection and normalization context: per reference flow


Actual confirmed recovered waste paper; match waste_paper IDs and provider scope, dispatch not yet treated remains a gap/scenario. Use native B from native_posting and B/Q once via normalize_service.

- Selected flow: Waste printing-paper material recovery service
- Flow property / unit: Actually treated waste mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_treatment
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_recovery)
  - Upper: max(H_paper_recovery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_recovery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Wastewater treatment (`wastewater_treatment`)

Mandatory quantity derivation: Actual confirmed wastewater treatment matched to common_wastewater; choose purchased treatment vector or own treatment disaggregation once. Use native B from native_posting and B/Q once via normalize_service.

Original collection and normalization context: per reference flow


Actual confirmed wastewater treatment matched to common_wastewater; choose purchased treatment vector or own treatment disaggregation once. Use native B from native_posting and B/Q once via normalize_service.

- Selected flow: Residential common-area cleaning wastewater treatment service
- Flow property / unit: Actually treated wastewater volume / m3
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: cp_treatment
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wastewater_treatment)
  - Upper: max(H_wastewater_treatment)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for wastewater_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| disjoint_driver | Subdivide first. For genuinely shared native quantity b use B_c=b*d_c/D, where D includes all disjoint beneficiaries, other products, failed work and idle capacity; retain their allocations in an auditable conservation ledger. d and D must be finite nonnegative physical/time drivers, D positive and not above evidenced capacity. Direct/already-attributed B bypasses another share. No automatic fee, rent or property-value share. | ghg-product-2011 |
| asset_phase | Freeze together each phase's remaining original burden fraction F_p and remaining capacity C_p. For each beneficiary/idle slot post F_p*d/C_p of the original asset vector; all d summed over phase must not exceed C_p. A later revision starts from conserved remaining fraction after ALL completed-phase and current-phase postings, with a new frozen remaining capacity. Alternatively versioned retrospective restatement replaces prior versions, never adds them. Early retirement posts remaining fraction explicitly; no assumed life, mass or burden-free inheritance. | ghg-product-2011,rics-wlc-2024 |
| no_duplication | Owned asset fraction and supplier accommodation/cleaning/cloud service containing that asset cannot both own its burden. Record scope exclusions. Joint ownership beneficiaries share common delivered service once. No avoided-consumption, recycling or property appreciation credit is inferred. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final exchange quantity at the declared reference flow. The mandatory quantity derivation on each flow card and each protocol collection method remain normative, including every condition, calculation-rule link, raw quantity, stock balance and Q normalization. Aggregation rule identifies the delivered result basis, not the raw observation basis. Measurement-basis checks do not verify the arithmetic, empirical inputs, applicability or scientific approval of these derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service | management | Reference output | Contract mandate and delivery ledger | object_ID/type/count/dimensions; stratum; mode; contract/delivery start/end/timezone; finite positive D_ref; deliverables/obligation specification; coverage-availability intervals; vacancy/no-incident flags; separate staff activity times; suspension/nonfulfilment/interruption/cancellation/reversal IDs and effective endpoints; completed workflow IDs | Reconcile signed scope, maintained contractual availability and actual delivery/acceptance; retain vacancy/no-incident coverage when supplied; distinguish staff attendance and occupancy from coverage; validate exclusions; record rent defaults separately from service completion | s; Item(s) | Each change and close | Complete observation window and opening/closing mandates | Each homogeneous object/mandate cohort | Clip coverage to window; union overlapping same-object/same-obligation coverage spans and subtract validated unfulfilled/suspended intervals; continuous Q=sum resulting covered object-seconds/D_ref; no repeated count of simultaneous package obligations; discrete Q=count unique completed specified workflows; separate modes and different objects; keep failed/suspended work resources in B | Signed contracts, availability/duty cover logs, service/incident and vacancy records, inspection/collection attempt records, complaints, suspension/nonfulfilment and cancellation audit |
| cp_management | management | Provider input and paper waste | Meter, procurement, asset, digital, journey and waste records | row_ID; raw quantity/unit; meter endpoints; supplier R/vector boundary; asset original dimensions; F_p/C_p and prior postings; beneficiary/idle drivers; reservation timestamps/vCPU; bytes/billing endpoints; distance/occupancy; paper opening/in/closing/dispatch; prior-posting flags paper lot/child IDs; opening; receipts; transfers_in/out; document_use; irreversible_unused_damage; unused_returns; closing; posted/unposted flag; original vector/owner; H; explicit residual residual account ID/native unit or vector; complete beneficiary pool IDs; reserved-capacity/causal w; transfer posting IDs; unallocated remainder | Trace invoices and meter logs to actual resource; separate direct/shared and supplier-contained quantities; inspect original capacity, waste tickets and digital reservations Mandatory derivation and reconciliation before delivery: Preserve raw to native conversion to disjoint attribution to B; no Q in upstream stages; reconcile waste stock with measured dispatch without adjusting dispatch twice For each paper lot reconcile opening + receipts + transfers_in = document_use + irreversible_unused_damage + unused_returns + transfers_out + closing, in kg with disjoint child quantities. Split posted/unposted status before arithmetic. New upstream native quantity U_new = unposted document_use + unposted irreversible_unused_damage; attribute once into pre-normalization B; only normalize_service divides by Q, once. Previously posted used/damaged child mass carries only its conserved original expanded vector H, with explicit origin/owner and removal from its previous stock/ownership account; never expand manufacture again. Unused closing/returns/transfers retain their posting state and remaining vector; no extra return credit. Directly measured use is not reduced again by unused returns and does not replace the separate damage quantity. Waste dispatch and actual treatment have their own quantities and owner; neither substitutes for paper manufacture. Unknown history, negative quantities or unexplained residual block completeness. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kWh; MJ; m2 h; Item(s); vCPU h; GB-month; passenger km; kg | Each event plus period reconciliation | Complete window including failed work and idle resources | Provider sites and attributed journeys/resources | per reference flow | Meter calibration, supplier declarations, asset register, reservation exports, journey records, stock and waste tickets |
| cp_physical | physical | Common operation and wastewater | Responsibility matrix, meter, service completion and component register | row_ID; occurrence/absence; operator/commissioner; supplier boundary/R; raw units; cleaning area/passes; original hall/road size; pump IDs; F_p/C_p; drivers; opening/closing waste; dispatch/treatment IDs | Inspect actual managed components; collect meters, verified work completion and original asset records; distinguish coordinator from physical provider Mandatory derivation and reconciliation before delivery: Native conversion and attribution produce B once; original asset reference remains original size; measured wastewater dispatch primary, stock reconciles independently Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kWh; MJ; m3; m2-pass; m2; Item(s) | Each work/change and period close | Full observed physical mandate, with prior history and future scenario tags | Actual building/site components, all beneficiaries and idle scope | per reference flow | Scope matrix, component inspection, meter evidence, as-built quantities, supplier lifecycle-stage coverage and dispatch tickets |
| cp_treatment | treatment | Actual downstream services | Treatment acceptance ledger | source waste row/dispatch ID; opening pending quantity; actual treated quantity/date; treatment method; supplier R/vector; closing pending quantity; scenario replacement ID | Reconcile dispatches and actual treatment receipts by waste stream; purchased vector or own-disaggregated route; investigate unmatched records Mandatory derivation and reconciliation before delivery: Pending_open+dispatch-treated=Pending_close after documented losses/transfers; no automatic dispatch=treated; no second treatment expansion in generating process Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kg; m3 | Each treatment and close | Actual treatment dates tagged to originating cohort | Named treatment facilities with transport boundary | per reference flow | Acceptance receipts, treated quantity records, pending balances and supplier inventories |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_quantity | managed_service | Apply service_basis with cp_service: count maintained contractual availability during vacant/no-incident periods; union same-object/same-obligation intervals and exclude suspended/unfulfilled periods. This is not staff labour time or occupant presence. Require finite positive D_ref; separate homogeneous strata and continuous/discrete modes; no conversion from rent, area or co-owner count to packages. Unfulfilled/failed work remains in B; missing or zero Q prevents normalized results. | validated coverage intervals; exclusion endpoints; D_ref; workflow IDs; cp_service | Q Item(s) and unresolved service failures | ghg-product-2011 |
| native_posting | all inventory rows | Raw records convert once into native stock/use quantities, then disjoint attribution yields B in the named row's native unit; direct/already-attributed B bypasses shared allocation. Opening material lots retain prior-posting state; consumption of unposted child quantity posts only that child burden and leaves unused remainder conserved. Waste measured dispatch is not modified again by stock balance. For each paper lot reconcile opening + receipts + transfers_in = document_use + irreversible_unused_damage + unused_returns + transfers_out + closing, in kg with disjoint child quantities. Split posted/unposted status before arithmetic. New upstream native quantity U_new = unposted document_use + unposted irreversible_unused_damage; attribute once into pre-normalization B; only normalize_service divides by Q, once. Previously posted used/damaged child mass carries only its conserved original expanded vector H, with explicit origin/owner and removal from its previous stock/ownership account; never expand manufacture again. Unused closing/returns/transfers retain their posting state and remaining vector; no extra return credit. Directly measured use is not reduced again by unused returns and does not replace the separate damage quantity. Waste dispatch and actual treatment have their own quantities and owner; neither substitutes for paper manufacture. Unknown history, negative quantities or unexplained residual block completeness. | cp_management; cp_physical; cp_treatment; scope matrix; raw units; drivers | Native B ledger, distinct from expanded inventory vector I | ghg-product-2011 |
| digital_integrals | cloud_compute,cloud_storage | H=sum reserved vCPU*elapsed_seconds/3600; GB-month uses bytes/10^9 and actual calendar billing interval fraction, with GiB converted from 2^30 bytes. Reservation, busy/idle use and traffic drivers have separate ledgers; zero traffic can retain real reserved burden. A discount does not establish reserved capacity. | reservation records; timestamps; bytes; billing endpoints; cp_management | Native computing/storage B after one attribution | ghg-product-2011 |
| capital_posting | laptop_capacity,common_hall_capacity,site_road_capacity,pump_capacity | Native B=original asset reference quantity*phase fraction F_p*d/C_p. Original supplier reference R is full original asset size/count, not allocated B. Retirement residual=1 minus every posted fraction including current phase; no negative residual. Record manufacture/construction, maintenance and end-of-life coverage once with separate actual replacement events. | original asset dimensions; original vector; F_p; C_p; all current/prior drivers; cp_management; cp_physical | Conserved native asset B and residual ledger | ghg-product-2011,rics-wlc-2024 |
| normalize_service | all inventory rows | x=B/Q once for each non-reference native row; supplier-complete purchased product set P and downstream treatment set T are disjoint. I=sum_P x_k*V_k/R_k + sum_T x_t*V_t/R_t + E/Q + H_inherited/Q. R>0 has compatible native units, V is supplier expanded inventory, E directly collected elementary quantities, H_inherited already-expanded vectors not yet divided by Q. Already normalized inherited vectors remain separately tagged and are not divided again. Reference output and waste dispatch are not supplier-expanded; actual treatment only in T. Run residual_assignment before normalization; include assigned failed/idle shares once. Unallocated nonzero residual blocks a complete result even if Q is positive. | B; Q; supplier V/R; direct E; inherited H; cp_treatment | Expanded inventory vector I per service package; unresolved treatment/impact gaps | ghg-product-2011 |
| future_replacement | all inventory rows | Pending treatment/future asset obligations use separately tagged scenarios until actual records replace the same scenario IDs. Never add actual and scenario for the same obligation, or add lifetime asset burdens to period fractions. | pending ledger; scenario/actual IDs; posting history | Separate actual and prospective inventories | ghg-product-2011,rics-wlc-2024 |
| residual_assignment | failed, idle and retirement residual accounts | After the first all-beneficiary split, retain failed/idle/retirement residual accounts separately from final delivered-service numerators. For each residual native quantity or inherited vector A, identify the benefiting compatible service pools with evidenced reserved capacity or causal workload w_s. If A is nonzero require complete finite nonnegative w_s and positive sum(w_all); transfer A*w_s/sum(w_all) once into those pools and remove the same amount from the residual account, conserving the original total. Do not exclude other products or incompatible strata, allocate an entire facility to one management output, or allocate by successful output count alone. Zero residual bypasses division. If no justified assignment exists, retain unallocated A and block a complete normalized result. Q=0 pools retain absolute burdens for a documented later cohort or remain unresolved; no zero intensity. Already assigned B or H bypasses this transfer. Asset original fractions are not reposted by residual reassignment. | residual A; complete causal w; service pool and posting IDs; Q | Conserved final B/H and explicit unallocated remainder | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_function | managed_service | Preserve all UN functions and distinguish quality, objects, strata, modes and responsibility. Collection-only output depends on contracted delivered collection workflow, not successful monetary recovery. | UN definition, contracts, actual delivery evidence |
| q_boundary | all inventory rows | Each real resource/component must be present in an atomic card or named gap; absent conditional row needs evidence. Supplier lifecycle stage coverage and inventory ownership must be explicit. | Occurrence matrix, resource register and supplier stage declarations |
| q_identity | all inventory rows | Confirm each selected flow and property/unit chain before dataset use; unresolved service/other flow identity blocks automatic Tiangong construction. Count support does not confirm service identity. | Official direct object evidence and exact row gap list |
| q_data | all inventory rows | Require measured/procurement/actual work records, finite units, full period incl failure/idle, original asset size and conserved phase histories. No empirical default quantity or service life is specified here. | Raw records, calibration, balances, non-overlap and source applicability checks |
| q_impact | all inventory rows | Disclose missing supplier stage, geography/year and impact coverage. Carbon-only method sources do not validate all-impact studies. | Source-specific scope and uncertainty statement |

### Synthetic accounting checks

These invented numbers test dimensional and conservation logic only. For one homogeneous continuous package with D_ref=10 elapsed days, delivered obligations for one object for 10 days and another for 5 days give Q=1.5 Item(s); a cancelled third mandate with no delivered obligation contributes zero Q while its failed preparation resources remain in B. A completed collection attempt workflow may count even if no rent is recovered; a reversed duplicate never counts twice. Do not combine this discrete workflow Q with continuous Q.

For one vacant object with the same obligation specification and D_ref=10 elapsed days, recorded coverage spans [0,6) and [4,9) days union to [0,9), not 11 days. A validated suspension [6,7) leaves 8 days of actually maintained coverage, so Q=8/10=0.8 Item(s). The remaining covered time counts even with no incidents and only 2 h of staff work; labour hours and resident presence do not replace coverage time. The suspension contributes no continuous output, while its attributable resources remain in B. These day offsets use 86400 elapsed seconds/day; discrete workflow counts remain separate.

For shared 50 kWh, drivers 6 h target, 2 h other mandates and 2 h idle give 50*3.6*6/10=108 MJ native B; x=108/1.5=72 MJ/package. Already attributed 9 MJ enters B directly, not another 6/10 share. A 1200 m2 original hall vector has reference R=1200 m2. Phase 1 posts 0.25 of original burden. Phase 2 begins with F_2=0.75 and C_2=6000 m2 h, frozen together. Target use 200 m2*6 h gives d=1200 m2 h and fraction 0.75*1200/6000=0.15, so native B=180 m2 and supplier expansion is (180/1.5)/1200 of the original hall vector. Other beneficiaries 0.20 and idle 0.10 posted in phase 2 leave 1-0.25-0.15-0.20-0.10=0.30 at early retirement; do not subtract phase 1 alone. No life or material mass is inferred.

A confirmed dispatch of 7 kg waste paper with 1 kg opening temporary stock and 2 kg closing stock implies 8 kg generated; it does not change measured dispatch 7 kg. If 5 kg was actually treated, 2 kg remains pending for this dispatch. Expand 5/Q treatment only; a pending scenario for 2 kg is separate and replaced by later actual treatment. A cleaning supplier vector already containing water cannot be added to a separate copy of that same water.

Residual-assignment example (synthetic): the 50 kWh example above has first-stage target/other/idle quantities 30/10/10 kWh. With evidenced residual drivers target6/other2, transfer the idle10 as7.5/2.5 kWh; final target37.5 kWh=135 MJ and Q1.5 gives90 MJ/package, not the first-stage72. Both final functions sum50 kWh and idle closes to zero. Unposted paper10kg=use6+unused damage2+closing2 gives fresh supply8kg, independently of damage treatment.

All numerical shared-resource examples above first show the allocation before residual_assignment. Those partial target values are not complete service intensities: finish evidenced residual transfers, or retain an incomplete result. An already final-attributed share must not be transferred again.

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validate_scope | Reject missing strata/object, obligations, quality, duration/mode, responsibility or occurrence matrix; prevent comparisons of incompatible packages. Retain mobile-home-site, joint-ownership and collection-only scope. | un-cpc3-2025,ghg-product-2011 |
| validate_measurement | Require one unique managed_service product output, finite positive homogeneous Q and unit-compatible native R. Missing Q or incomplete failed/idle coverage cannot yield zero burden or a complete result. | ghg-product-2011 |
| validate_conservation | Check single ownership, raw/native/attribution/B/Q/vector stage types, all-beneficiary denominators, phase residual/capacity pair, prior material postings and treatment balances. Add real atomic flows; missing identity/data remains explicit. Check residual_assignment: all failed/idle/retirement transfers remove the original residual posting and enter final compatible service B/H once; unresolved nonzero remainder blocks completeness. Reconcile paper use, unused damage, returns/transfers and closing by child posting status; manufacture quantity includes unposted damage, independently of waste treatment. | ghg-product-2011,rics-wlc-2024 |
| validate_limits | Report checks performed, skipped, errors, warnings and unresolved methodology/impact coverage. Synthetic examples and finite structural checks do not approve methodological choices or measure actual property performance. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Secondary inventory of one qualified residential management service package |
| downstream_use | secondary_dataset; background_dataset only with matching service scope and measured reference basis |
| allowed_use | Provider-specific management service inventory and like-for-like qualified study comparison after applicable review |
| excluded_use | Unqualified whole-building/tenant footprint; universal property management factors; fee/rent/asset-value normalization; legal compliance or scientific approval claims |
| required_metadata | All reference qualifiers, actual Q/window/mode, inventory owners, source/native references, original assets/phases, supplier and impact coverage, scenario/actual tags and unresolved identities |
| required_quality_disclosure | Missing activities, native data, UUIDs, impact categories, lifecycle stages, geography/year and uncertainty; separate performed/skipped checks |
| update_trigger | Contract/component/quality or mode change; corrected Q; new actual treatment replacing scenario; asset life/capacity revision; supplier/source changes |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, original PDF pp.394–396; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Exact eligible residential functions and time-share exclusion, not environmental equations |
| ghg-product-2011 | standard | GHG Protocol, Product Life Cycle Accounting and Reporting Standard, 2011, original PDF pp.29–31,33,38,44,64–65; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Function/duration/quality/reference and attribution/allocation principles; GHG scope only, no empirical service data or source-mandated authored equations |
| rics-wlc-2024 | standard | RICS, Whole life carbon assessment for the built environment, 2nd edition, version 3 August 2024, original PDF pp.26–29,35,44–45,210; https://www.rics.org/content/dam/ricsglobal/documents/standards/Whole_life_carbon_assessment_PS_Sept23.pdf | Built-asset lifecycle stage and component boundary checklist; office appendix illustrates differing responsibilities only, does not prescribe residential manager attribution; no all-impact approval or default lives |
