---
pcr_id: pcr.business-and-production-services.support-services.security-consulting-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# External physical security needs consulting for public cultural venues

## 1. Scope and Applicability

This PCR covers one separately identifiable physical security needs consultation for a U.S. public cultural venue supplied by an external consultant. The service starts with a commissioned advisory brief and ends with the client's documented receipt and acceptance of the matched final deliverable and closure of the commissioned work. Include actual work of the consultant and verified integral procured support. Model only the environmental resources used to supply the advice. [Sources: `unsd-cpc3-physical-security-consulting` `gao-17-679-consulting`]

CPC 3.0 subclass 85220 includes identifying a client's security needs and providing advice. This PCR covers the narrower external advisory route for a public cultural venue. Exclude organizational investigations, in-house venue services, computer and network security consulting, system design and engineering, systems supply and operation, construction, installation, guarding and other protective operations. In a mixed engagement isolate the advisory commission, accepted deliverable and physically attributable resources before applying this method. [Sources: `unsd-cpc3-physical-security-consulting` `gao-17-679-consulting`]

The U.S. Government Accountability Office reports a historical example in which an external contractor performed physical security needs consulting for a public museum and the recipient confirmed use of the supplied advice. That account supports actual delivery and recipient use. For a study, obtain independent evidence of the scoped engagement, matched accepted deliverable and closeout, as well as resource records. Store only coded references to the evidence in the environmental dataset. [Sources: `gao-17-679-consulting`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.security-consulting-services |
| classification_refs | CPC 3.0 85220, narrower |
| covered_products | One external standalone or independently segregated physical security needs consultation for a U.S. public cultural venue with a final deliverable received and accepted by the client |
| excluded_products | Internal security work, investigations, cyber services, system engineering and operation, construction and installation, equipment provision and protective operations |
| representative_product | One completed external venue consultation with a client-accepted final deliverable and matched closeout |
| production_route | Establish advisory assignment → supply commissioned advisory work → submit matched final deliverable → reconcile client receipt, acceptance and closure |
| market_state | Commissioned advisory service performed, delivered and accepted |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the commissioned external physical security needs consultation for a U.S. public cultural venue |
| How much | One completed and accepted consultation for one distinct coded client assignment and final deliverable |
| How well | Match the external supplier, commissioning recipient, advisory-only remit, performed work, delivered final version, client acceptance and service closure using non-content records. |
| How long or cycle | From commissioned advisory brief through receipt, acceptance and closeout, including in-scope correction effort. Report accounting periods at coarse resolution. |
| reference_flow_link | `accepted_consultation` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Client-accepted external physical security needs consultation for one public cultural venue |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | coded advisory assignment, external supplier and commissioning recipient roles, coarse venue type and reporting geography, segregated advisory scope, coded delivered version, receipt and acceptance status, service closeout and correction state, accounting period, resource and supplier coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_consultation` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count 1 Item(s) per unique commissioned advisory assignment with matched received final deliverable, acceptance and completed service under cp_consultation. Copies, visits and revisions add no output. |
| `measure_aggregate_travel` | passenger_car_travel | Passenger distance | pkm | Use actual attributable aggregate passenger distance. When converting from vehicle distance apply evidenced occupancy, retaining only summed passenger-distance totals at the model reporting resolution. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified commissioned external physical security needs consultation with client and provider roles established |
| starting_condition_role | foreground_start |
| product_classification_scope | Completed external physical security needs advisory delivery for a U.S. public cultural venue, reconciled through client acceptance |
| recursive_input_rule | Treat the venue and commissioning brief as starting conditions. Trace the consultant's attributable office work, travel, verified procured support, preparation, delivery and closeout resources. |
| upstream_dataset_requirement | Match observed power, device production or treatment, travel, procured services, consumables and waste processing by activity scope, compatible physical unit, coarse geography and accounting period. |
| disclosure | State service and supplier boundaries, version and acceptance status, coarse accounting period, allocation and physical data gaps using de-identified environmental metadata. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `include_performed_advice` | Include resource use for commissioned advisory work, preparation and delivery and required revisions and closure. Include actual attributable travel and integral purchased support where evidenced. Keep client processes, contents of advice, and systems or facility operations outside the inventory. | `gao-17-679-consulting` `ghgp-product-standard` |
| `separate_adjacent_supply` | Segregate advice from implementation, engineering, procurement of protective systems, construction, ongoing protective operations, computer security, unrelated consultant contracts and the client's independent activities. No avoided impacts of implementing the advice are assigned to this service. | `unsd-cpc3-physical-security-consulting` `gao-17-679-consulting` `ghgp-product-standard` |
| `link_delivery_and_closeout` | Match the case, authorized advisory scope, actual work, issue and receipt, acceptance and closure. Keep rework and corrections linked to the original service. For canceled, incomplete or unresolved assignments count zero eligible outputs. Use separately reconciled records for actual work on comparable closed unsuccessful assignments where included in a representative resource pool. | `gao-17-679-consulting` `ghgp-product-standard` |

## 6. Process Inventory Structure

Record only resource accounting for the service. Distinguish actual attributed office consumption, endpoint production, travel by mode, purchased support and material use and treatment. Add a distinct exchange for other measured material resources where the evidence supports it. Foreground elementary flows require a separately documented physical exchange and compartment. Collect work and travel only as de-identified aggregates for allocation. Keep venue identity, sensitive location and operational data, advisory findings and processes, identities of individuals, and the client's own operations outside the environmental model.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| external_venue_consultation | Perform and deliver commissioned venue needs consultation | required | Actual external advisory work with client-accepted final deliverable and scoped closeout | foreground_production | per reference flow |

### Process: Perform and deliver commissioned venue needs consultation (`external_venue_consultation`)

#### Inputs

##### Product flows

###### Attributable office electricity (`consulting_electricity`)

Include actual measured office and terminal electricity attributable to this advisory work. Reconcile overlapping meter and supplier coverage.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable metered electricity per reference flow from cp_electricity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Source ids: `ghgp-product-standard`

###### Attributable laptop production (`laptop_production`)

Include the production share of actual work equipment used for this service. Account for actual end-of-life treatment separately.

- Selected flow: Laptop computer production
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable laptop production-equivalent quantity per reference flow from cp_devices.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_devices`
- Source ids: `ghgp-product-standard`

###### Attributable passenger car travel (`passenger_car_travel`)

Include actual completed attributable business travel by passenger car where material. Use aggregate mode and distance evidence only.

- Selected flow: Passenger car transport service
- Flow property / unit: Passenger distance / pkm
- Amount rule: Attributable passenger car passenger-kilometres per reference flow from cp_travel.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_travel`
- Source ids: `ghgp-product-standard`

###### Purchased advisory support (`outsourced_advisory_support`)

Include actual purchased support attributable to the assigned consultation where the supplier provides compatible worked service-hours and coverage, separately from direct consultant resources.

- Selected flow: Contracted support for the commissioned advisory service
- Flow property / unit: Time / h
- Amount rule: Verified supplier service-hours per reference flow from cp_suppliers, for the matched purchased support.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_suppliers`
- Source ids: `ghgp-product-standard`

###### Attributed office paper (`office_paper`)

Include actual office paper used for the advisory service. Distinguish use from general procurement.

- Selected flow: Office paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable used office paper mass per reference flow from cp_materials.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Source ids: `ghgp-product-standard`

#### Outputs

##### Product flows

###### Completed venue consultation (`accepted_consultation`)

Count one unique eligible external advisory assignment when the matched final deliverable is received, accepted and closed.

- Selected flow: Client-accepted external physical security needs consultation for one public cultural venue
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_consultation`
- Source ids: `unsd-cpc3-physical-security-consulting` `gao-17-679-consulting`

##### Waste flows

###### Separately collected office paper waste (`office_paper_waste`)

Include attributable separately collected paper waste with evidence of transfer and treatment. Trace other actual waste separately.

- Selected flow: Separately collected office paper waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable office paper waste mass per reference flow from cp_materials.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Source ids: `ghgp-product-standard`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `subdivide_consulting_scope` | Assign measured direct exchanges to the advisory scope first. Separate other customer or venue operations and the supplier's other contracts, implementation and standalone services. Use evidenced work time, equipment use or area-time to allocate the remaining shared quantities where those drivers represent the relevant exchange. Reconcile direct and assigned totals. | `ghgp-product-standard` |
| `deduplicate_support` | Include only attributable procured support verified for this assignment. Compare what the supplier already covers with consultant devices and electricity, staff transport and other purchases. Include overlapping resources only once. Receipts, corrections and repeated deliveries of the same output stay with the original service. | `gao-17-679-consulting` `ghgp-product-standard` |
| `align_resource_cohort` | Align the output count and resource population by defined advisory scope, reporting period and supplier coverage. Retain the work for qualifying corrections and any included unsuccessful closed work once. Record purchased coverage without using fees or advice outcomes as proxies for physical quantities. | `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_consultation | external_venue_consultation | accepted_consultation | Commission, deliverable receipt and service closeout metadata | Coded assignment and parties, external provider and recipient roles, coded advisory scope, final version and receipt status, acceptance, closeout and correction status | Match authorized work to performed advice and client receipt, acceptance and closure of the final version. Retain restricted evidence links and use only coded status and coarse period in the environmental record. | Item(s) | Per assignment and closeout state change | Accounting period for commissioned work and applicable corrections | U.S. public cultural venue class and coarse reporting region | per reference flow | Coded commission, delivery and matched client acknowledgment or equivalent acceptance and closeout evidence |
| cp_electricity | external_venue_consultation | consulting_electricity | Metered electricity and aggregate office work | Region and voltage as needed for the inventory, interval, kWh, dedicated share and compatible pool driver | Match measured electricity to the included work. Reconcile devices, submeters and supplier coverage before assigning the remaining pool. | kWh | Per reading or accounting period | Actual attributable advisory and closeout work | Coarse included office and remote work regions | per reference flow | Meter record, coverage reconciliation and physical attribution |
| cp_devices | external_venue_consultation | laptop_production | Device use and production allocation | Device type, eligible and total matched use, production boundary, supported lifetime and treatment coverage | Apportion actual device production by documented effective use over its service life. Reconcile total allocation and supplier overlap. | Item(s) | Per asset and reporting interval | Included work and documented asset life | Coarse device supply and work regions | per reference flow | Device and use records, documented life and allocation coverage |
| cp_travel | external_venue_consultation | passenger_car_travel | Aggregate mode-specific completed business travel | Aggregate passenger-kilometres by mode, or evidenced vehicle-distance and occupancy totals sufficient for the conversion, coverage and period | Verify aggregate completed attributable travel and convert to passenger distance as necessary. Remove overlap with supplier-covered travel. Keep mode and distance aggregates only. | pkm | Per accounting period | Actual completed attributable travel | Coarse region appropriate to the transport inventory | per reference flow | Aggregate distance, conversion basis and coverage records |
| cp_suppliers | external_venue_consultation | outsourced_advisory_support | Purchased support and activity coverage records | Coded supplier link, actual attributable service-hours, matched shared workload where relevant, and covered resources | Match verified support activity to the procured scope. Confirm the addressed supplier unit and overlap with consultant and other purchased work. Use separate compatible physical units for materially different services. | h | Per supplier reporting interval | Covered service and actual closeout work | Coarse consultant and supplier regions | per reference flow | Procurement scope, actual activity evidence and disjoint coverage reconciliation |
| cp_materials | external_venue_consultation | office_paper, office_paper_waste | Materials use and waste transfer records | Paper grade and used mass, waste mass and recorded treatment | Collect actual use and separately transferred mass. Use measured or verified unit mass and reconcile with documented treatment coverage. | kg | Per issue and transfer accounting period | Actual use and treatment periods | Coarse supply, operating and treatment regions | per reference flow | Use record, mass basis and transfer or treatment record |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_unique_accepted_consultations` | accepted_consultation | Count each unique external advisory assignment once after the matched final deliverable is received and accepted and the service is closed. Count zero for an unresolved, canceled or unaccepted assignment. Reconcile revised issues under the same assignment. | cp_consultation | Eligible consultation count in Item(s) | `gao-17-679-consulting` |
| `assign_physical_use` | consulting_electricity, laptop_production, passenger_car_travel, outsourced_advisory_support, office_paper, office_paper_waste | Add the directly traced quantity and the allocated remainder. Calculate the allocated remainder by multiplying the remaining pool quantity by the documented attributable driver divided by the positive matching pool driver total. For device production apply eligible use over evidenced total lifetime use. For passenger distance sum actual mode-specific passenger-kilometres, or calculate vehicle kilometres times matched occupancy before aggregating. | cp_electricity, cp_devices, cp_travel, cp_suppliers, cp_materials | Attributed quantities in each exchange unit | `ghgp-product-standard` |
| `normalize_per_consultation` | all inventory flows | Divide attributable exchange totals by the positive count of eligible consultations in the same resource and service population. For one accepted directly traced service use its actual attributable totals. Validate pool membership, same-period coverage and any linked later correction effort before aggregation. | cp_consultation, attributable exchange totals | Exchanges per reference flow in their own units | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_matched_acceptance` | accepted_consultation | Verify the external relationship, separately scoped advice, performed work, matching final delivery and documented client acceptance and completion. Scope and status evidence must be readable without consulting content. | cp_consultation and matched non-content supporting records |
| `quality_physical_coverage` | all inventory flows | Match physical units, relevant coverage, dates and broad geographic scope. Distinguish documented non-use from inaccessible or unmeasured resources. Confirm aggregate travel conversion and supplier coverage. Disclose material gaps and allocation sensitivity. | cp_electricity, cp_devices, cp_travel, cp_suppliers and cp_materials |
| `quality_minimal_disclosure` | all inventory flows | Keep coded traceability, aggregate activity and appropriate reporting periods. Do not reproduce personal details, exact facility information, advisory content, operational techniques, routes or visit timing. | Coded evidence register and review of released model fields |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_advisory_boundary` | Confirm identifiable external physical security needs advice commissioned for one U.S. public cultural venue. Verify separation of advice from technical design, construction, equipment supply, operating services and computer security consulting. | `unsd-cpc3-physical-security-consulting` `gao-17-679-consulting` |
| `validate_reference_output` | Confirm 1 Item(s) for the unique accepted consultation with matched authorized remit, performance, final delivery, receipt, acceptance and closeout. Verify closure and version lineage without consulting contents. | `gao-17-679-consulting` |
| `validate_inventory` | Require a positive matched denominator, attributable physical exchanges, evidenced aggregate activity and disjoint supplier coverage. Verify separate handling of non-use, missing data and earlier or later work. Review public inventory fields for minimal disclosure. | `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Environmental background service for one client-accepted and closed external physical security needs consultation for a public cultural venue |
| downstream_use | Reference the environmental resources of an equivalent service with comparable remit, work coverage and operating region. |
| allowed_use | Actual outsourced advisory delivery with matched receipt, acceptance and closeout and documented resources |
| excluded_use | Recommendations or security procedures, engineering and construction, operating or guarding services, venue or portfolio footprint and assumed impact reductions |
| required_metadata | Coded scope and external roles, version and acceptance status, closure and correction status, coarse periods and geography, physical coverage and supplier boundaries |
| required_quality_disclosure | Service scope, aggregation and allocations, actual coverage, overlap controls, data gaps and sensitivity within the public environmental fields |
| update_trigger | Material change in service remit, delivery or acceptance model, work regions, resource drivers or supplier boundary |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- |
| unsd-cpc3-physical-security-consulting | official_guidance | United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 447–448, subclasses 85220, 85230 and 85250, and the 83131 cross-reference. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=447 | Identifying needs and providing advice, separate from systems services, guarding and computer security consulting. |
| gao-17-679-consulting | literature | U.S. Government Accountability Office, GAO-17-679, July 2017, printed p. 13, PDF p. 17, paragraph describing contractor performance and client use. https://www.gao.gov/assets/690/687039.pdf#page=17 | Historical evidence of actual external consulting delivery and reported client use. A study needs separate matched appointment, acceptance, closeout and physical resource records. No case quantities supplied. |
| ghgp-product-standard | standard | World Resources Institute and World Business Council for Sustainable Development, Product Life Cycle Accounting and Reporting Standard, chapters 6–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Unit of analysis, system boundary, inventory quality and physical attribution. No historical or study-specific amounts. |
