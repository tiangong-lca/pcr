---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.financial-leasing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Business equipment finance leasing at initial availability

## 1. Scope and Applicability

This PCR covers the initial delivery of a business equipment finance lease. A business customer selects commercial equipment from a separate seller. The finance lessor pays the seller, acquires title to the identified equipment and makes the equipment available to that customer under a finance lease while retaining limited ownership responsibilities. The initial delivery ends when documented title, customer receipt and lease commencement can be reconciled for the same equipment schedule. Several items on one schedule can support one delivery. The equipment and its life cycle are modelled separately.

In the Lyon Financial Services transaction documented by the U.S. District Court for the District of Minnesota, the business customer selected the equipment from Syneron and received it. Lyon paid Syneron and held title. The court treated Lyon's separate agreement as a finance lease and distinguished the seller's disputed support from Lyon's service and the customer's later missed payments. The decision records receipt and a dispute about legal acceptance. It does not reproduce a stand-alone acceptance certificate, an exact activation date or physical resource quantities. Dataset producers must use the actual records of the delivery being modelled.

Exclude direct sale, a loan secured against an asset the customer already holds, sale and leaseback, and operating leasing. Exclude equipment manufacture, ordinary equipment delivery and installation owned by the seller or customer, asset depreciation, customer energy and maintenance, and later lease administration, instalments, default, collection, repossession, or end-of-term work. Caterpillar's FY2025 disclosure distinguishes actual direct finance and operating lease portfolios. It provides market context only.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.financial-leasing-services |
| classification_refs | cpc:3.0:71152, Financial leasing services. This PCR covers the narrower initial delivery of finance leasing for customer-selected commercial equipment bought from a separate seller. |
| covered_products | One completed initial availability event under a business equipment finance lease with separate seller and verified lessor purchase and title |
| excluded_products | Operating leasing under CPC division 73, direct sales, loans against existing customer assets, sale and leaseback, customer equipment life cycle and later lease servicing |
| representative_product | Initial availability of identified commercial equipment to a business customer under a separate title-holding lessor's finance lease |
| production_route | Review supplier and equipment schedule, reconcile lessor purchase and title, corroborate customer receipt, and reconcile the recorded commencement |
| market_state | Equipment first available to the lessee with the lease in effect and the initial delivery evidenced |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One initial availability and commencement of a business equipment finance lease |
| How much | One completed commencement for one unique lease and its evidenced initial equipment schedule |
| How well | Seller, lessor and business customer roles evidenced. Match the same equipment to lessor payment and title, customer receipt and lease commencement. |
| How long or cycle | From the lessor's documented intake for the selected equipment to the documented initial availability and effective lease commencement, with attributable pre-commencement corrections included |
| reference_flow_link | `activated_equipment_lease` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Initial availability under an activated business equipment finance lease |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | coded party roles (lessor / seller / lessee); stable lease and equipment schedule identifiers; equipment category and quantity; jurisdiction and service locations; lessor payment and title evidence; customer receipt evidence; effective commencement date and status; collection period and reporting cutoff; responsible parties for delivery / installation / operations |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `lease_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count each eligible lease's initial commencement once. Treat multi-item schedules, split shipments, amendments and duplicate records as one reference where they support one commencement. |
| `office_power_unit` | office_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Preserve metered kWh and its delivery point. Convert documented attributable kWh to MJ at 3.6 MJ/kWh. |
| `paper_mass_unit` | office_copy_paper, waste_office_paper | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Preserve distinct input consumption and waste dispatch measurements. Measured or documented mass per sheet can convert a paper count to input mass. Waste requires its own evidence of mass and fate. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An identified business customer has selected commercial equipment and a separate seller and the finance lessor has a traceable intake case. |
| starting_condition_role | Establish the first case-specific point and the parties responsible for the equipment supply and the financing service. |
| product_classification_scope | Initial business equipment finance lease delivery involving lessor purchase and title and customer receipt, through reconciled commencement. |
| recursive_input_rule | Treat prior case records as context. For delegated work in this delivery, use a matched supplier service inventory or its disaggregated exchanges for the same work. A completed lease delivery cannot be an input to its own reference flow. |
| upstream_dataset_requirement | Link each actual physical exchange or commissioned service to scope-, site-, period-, technology- and unit-matched data. Document included supplier stages and remove overlapping exchanges. |
| disclosure | Declare opening and closing state, role and receipt coverage, dates, attributable sites and suppliers, inventory exclusions, allocation drivers, record limitations and separately modelled equipment coverage. |

### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_start` | case intake and commencement | Include attributable intake, review, equipment schedule and title administration, customer receipt verification, lease commencement and any correction needed to reach that gate. Capture attributable resources at the lessor or its commissioned providers. Use matched completion records for the reference gate. | `unsd-cpc3-finance-leasing-2025`, `us-mnd-lyon-finance-lease-2010`, `ghg-protocol-product-2011` |
| `boundary_roles` | seller, lessor and lessee activities | Keep the hardware supply, seller- or customer-owned delivery, installation and supplier support, hardware life cycle and ordinary lessee operations in their own boundaries. Include solely lessor-commissioned verification or coordination for initial availability when actually performed. If one supplier performs both roles, document each evidenced scope and include only the lease delivery share here. | `unsd-cpc3-finance-leasing-2025`, `us-mnd-lyon-finance-lease-2010`, `ghg-protocol-product-2011` |
| `boundary_end` | financial events and time cutoff | Use payment, title, receipt and commencement records to confirm the initial delivery. Exclude principal, instalments, interest, fees and asset values as inventory exchanges. Exclude subsequent payment administration, default, collection and end-of-term activity from this stage. | `us-mnd-lyon-finance-lease-2010` |
| `boundary_adjacent` | service route screening | Require title held by the lessor through the documented purchase from a distinct seller for a customer-selected asset. Check the project records for the actual service route and responsibility. A portfolio label alone does not establish an eligible lease. Exclude operating leases, direct sales, sale and leaseback, and pre-existing asset loans. | `unsd-cpc3-finance-leasing-2025`, `cat-financial-leases-2025` |

## 6. Process Inventory Structure

The case and resource ledgers must cover attributable premises and IT resources, commissioned verification, document handling, and any material travel, equipment service, utilities, waste treatment or direct releases. Add separate atomic exchanges for actual material flows identified by the producer. Document individually any office heat, cooling, water, equipment capital service, supplier computing or other resources included in another measured or supplier-supplied dataset. Software, information and staff time can substantiate activity attribution. Physical exchanges and identified supplier service units carry the inventory amounts. Evidence of absence, included supply and unknown amounts are separate quality states.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| lease_initiation | Originate the equipment lease and establish initial availability | required | Business customer selects equipment from a separate seller and a documented finance lessor purchases it and holds title | Trace purchase and title, match customer receipt and reconcile the commencement and its attributable resources | 1 Item(s) initial availability under an activated business equipment finance lease |

### Process: Originate the equipment lease and establish initial availability (`lease_initiation`)

#### Inputs

##### Product flows

###### Delivered grid electricity for office work (`office_electricity`)

Include site electricity attributable to the completed stage when evidenced. Resolve the actual delivery point, geography and voltage. Identify the office and local computing components covered by the meter.

- Selected flow: Grid electricity delivered to the office
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Use attributable metered consumption converted to MJ. Allocate shared supply only with a verified driver for the same meter and period.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `ghg-protocol-product-2011`

###### Office copy paper consumed during origination (`office_copy_paper`)

Include copy paper consumed in scoped work if paper records or document workflows establish its use. Resolve actual grade and usage and account for unused stock separately.

- Selected flow: Office copy paper
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use traceable consumption mass. Convert sheet counts only with matching sheet mass evidence.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `ghg-protocol-product-2011`

###### Purchased electronic document signature service (`provider_e_signature`)

Include this exchange only for separately supplied electronic signature delivery evidenced by the provider and used by this service. Establish provider workload coverage and which computing resources the supplied service includes.

- Selected flow: Electronic document signature service per completed signature request
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Count attributable completed requests from a matched provider record. Record material workload from retries or abandoned requests in the matching supplier footprint or as separately evidenced exchanges.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `ghg-protocol-product-2011`

#### Outputs

##### Product flows

###### Initial availability under an activated finance lease (`activated_equipment_lease`)

Evidence one completed availability event with a reconciled lease, equipment schedule, lessor purchase and title, customer receipt and commencement record.

- Selected flow: Initial availability under an activated business equipment finance lease
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `product_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `unsd-cpc3-finance-leasing-2025`, `us-mnd-lyon-finance-lease-2010`

##### Waste flows

###### Waste office copy paper (`waste_office_paper`)

Include discard from scoped work when transferred to a documented waste route. Track retained records and paper kept for reuse separately.

- Selected flow: Waste office copy paper
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use measured or traceably attributed dispatch mass for this stream and retain actual treatment evidence.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `ghg-protocol-product-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocation_direct_first` | lease cases and shared meters, staff work and computing | Assign directly measured or case-traced resources first. Subdivide residual shared activities by site, provider and period. Use evidenced resource drivers such as same-meter occupied workstation hours when representative or measured compute workload for the same platform. Reconcile all included and excluded shares to one total. Keep rent, principal or asset value outside the driver. | `ghg-protocol-product-2011` |
| `allocation_cohort` | completed and incomplete origination cases | Use directly traced resources for the single case or a matched cohort with equivalent scope. For a cohort, retain failed or abandoned work attributable to the route in a separately disclosed numerator subtotal and keep those cases out of the count. Track work on still-open cases separately and reconcile opening and closing work so their burdens follow the case once. If completion count is zero, retain the evidence without publishing a per-delivery result. | `ghg-protocol-product-2011` |
| `allocation_once` | seller, lessor, upstream supplier and subsequent lease stage | Match owner, case, time, work scope and supplier coverage. Represent the provider's matching service or its disaggregated exchanges once. Purchase and title records, receipt confirmations and partial shipments are evidence for the same delivery. Equipment output and later lease work are separate from this reference output. | `us-mnd-lyon-finance-lease-2010`, `ghg-protocol-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_case_gate` | lease_initiation | eligibility and commencement evidence | coded_case_reconciliation | case, lease and equipment schedule keys, parties and roles, asset category and quantity, purchase and title record keys, receipt evidence, commencement date and status, site, exclusions and cutoff | Reconcile the executed lease and actual lessor purchase and title records with customer acknowledgement or equivalent receipt and a dated activation record. Resolve scope inconsistencies and track disputes separately. | case status and event dates | each case, receipt event or status change | intake through commencement or case disposition at cutoff | lessor records matched to seller and business-customer evidence | Deduplicate by eligible lease and initial commencement. Retain pending, failed and corrected records with statuses. | Linked source records, date and scope check, case-level reconciliation |
| `cp_resource_coverage` | lease_initiation | site and supplier resource evidence for screening | activity_and_coverage_ledger | site, provider, period, unique activity ID, task role, source record, actual physical quantity and unit if known, ownership, driver, same-period total, overlap and gap state | Review meter, supply, material, waste and provider logs against tasks and periods. Distinguish direct records, jointly used resources, matched supplier cover, nonoccurrence and unknown cases. Match actual local flow identity and unit before final dataset instantiation. | native record units with driver units separately identified | each resource period and commissioned delivery | attributable stage work, opening and closing balances and documented cutoff | actual lessor and commissioned supplier sites | Reconcile direct and allocated totals by resource and stage. Normalize completed scope at the declared reference flow only after confirmation of driver and eligibility. | Traceable readings, supplier scope documents, task logs, site and period totals and overlap reconciliation |
| `cp_cohort` | lease_initiation | workload and cohort reconciliation | activity_cohort_record | case key and status, work period, included driver quantities, completed cohort size, failed work subtotal, opening and closing work, exclusions | Compare unique cases and task records across complete and incomplete origination work. Reconcile the same route, sites and periods before allocating the remaining shared resources. | case count and measured driver units | each reconciliation period | aligned activity and cohort periods through cutoff | lessor and scoped providers | Reconcile opening and closing work and case dispositions. Count only completed qualifying deliveries in the denominator. | Matched case and activity ledgers and documented sensitivity for material driver choice |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_commencements` | activated_equipment_lease | Count each unique qualifying initial commencement once when title, receipt and dated activation match the same lease and equipment schedule. | `cp_case_gate`, `cp_cohort` | qualifying commencement count in Item(s) | `unsd-cpc3-finance-leasing-2025`, `us-mnd-lyon-finance-lease-2010` |
| `attribute_resources` | attributable physical exchanges and purchased services | Attribute shared quantity by multiplying each reconciled residual shared total by the qualifying driver divided by the total driver for the same resource, location and period. Add directly attributed quantities without overlap. Convert attributable office kWh to MJ with 3.6 MJ/kWh. Where cohort averaging applies, divide attributable exchange amounts by the number of qualifying initial commencements. Retain each exchange's own numerator unit. | `cp_resource_coverage`, `cp_cohort`, qualifying commencement count | physical or supplier service quantity per reference flow | `ghg-protocol-product-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_join` | lease eligibility and first availability | Trace lessor purchase and title, matching equipment receipt and recorded commencement to the same lease and schedule. Capture disagreement or missing key dates as unresolved. | Linked purchase and title evidence, customer receipt and recorded activation |
| `quality_resource` | physical and provider quantities | Report actual geography, site, dates, units, ownership, driver evidence, included supplier resources and uncertainty. Describe individually any unresolved material physical inventory, missing identity or unverified absence. | Site or supplier activity records, verified native identity and reconciliation of periods and driver totals |
| `quality_scope` | case and cohort consistency | Document eligible cohort equivalence, split or corrected events, failed work, open work, and exclusion of subsequent servicing and underlying hardware. | Coded case census and matching activity accounts including opening and closing work |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_service` | reference scope eligibility | Require evidenced separate seller, title-holding finance lessor and business customer, matched equipment schedule and recorded receipt and commencement. Confirm the lessor retains limited ownership responsibilities and record the responsible parties. Reject an out-of-scope sale, operating lease, loan against an existing asset or sale and leaseback. Mark unresolved gating evidence incomplete. | `unsd-cpc3-finance-leasing-2025`, `us-mnd-lyon-finance-lease-2010` |
| `validate_count` | reference amount and shared allocation | Verify unique count at one initial commencement per eligible lease, matching output row and positive cohort denominator. Check units, same-period drivers, exclusions, open work reconciliation and duplication across suppliers and stages. | `ghg-protocol-product-2011` |
| `validate_inventory` | attributed inventory | Verify each recorded amount has a matching physical or supplier service quantity, unit and scope. Record missing quantities, identities and material coverage as incomplete. Public transaction or portfolio examples establish no foreground quantities. | `us-mnd-lyon-finance-lease-2010`, `cat-financial-leases-2025`, `ghg-protocol-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Initial finance lease delivery input for a model that represents the underlying equipment and later life cycle separately. Use geography, workflow and supplier coverage that match the receiving study. |
| allowed_use | Attributable resource inventory through initial availability for the specified business equipment finance lease route |
| excluded_use | Full-term equipment leasing, loans, operating rentals, product supply, installation, equipment operation, financed-emissions portfolio totals and later servicing |
| required_metadata | All reference qualifiers, declared sites and suppliers, cutoff, equipment-versus-service coverage, collection and driver evidence, and cohort treatment if applied |
| required_quality_disclosure | Unmatched receipt or commencement evidence, unresolved native identity or amounts, supplier data gaps and overlap, cohort or driver uncertainty and exclusions |
| update_trigger | Change to the service route, start or end gate, supplier coverage, allocation basis, operating geography or material evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-finance-leasing-2025 | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, printed and PDF page 383, subclass 71152](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=383) | Lessor purchase and title, asset availability for the customer with limited ownership responsibilities, and exclusion of operating leasing under division 73 |
| us-mnd-lyon-finance-lease-2010 | official_guidance | [U.S. District Court, District of Minnesota, Civil No. 08-5523, D.E. 56, 19 March 2010, pp. 2–4 and 6–11](https://www.govinfo.gov/content/pkg/USCOURTS-mnd-0_08-cv-05523/pdf/USCOURTS-mnd-0_08-cv-05523-1.pdf#page=6) | Customer selection and receipt in pp. 2–4 and 9, supplier invoice and full lessor payment supporting the title finding in p. 6, distinct finance lease and limited lessor responsibility in pp. 7–8, disputed seller support and later default in pp. 8–11. No stand-alone receipt acceptance certificate, exact activation date or physical inventory is reproduced. |
| cat-financial-leases-2025 | literature | [Caterpillar Inc., FY2025 Form 10-K, Item 8, Note 20.B, Lessor arrangements, pp. 112–113](https://www.sec.gov/Archives/edgar/data/18230/000001823026000008/cat-20251231.htm) | First-party evidence of direct finance and operating lease activity as distinct portfolio categories. No corresponding initial delivery or resource quantities for the Lyon transaction. |
| ghg-protocol-product-2011 | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–10](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | General process coverage, activity data quality, physical allocation and uncertainty principles. The PCR defines the narrower service stage and its completion and collection rules. |
