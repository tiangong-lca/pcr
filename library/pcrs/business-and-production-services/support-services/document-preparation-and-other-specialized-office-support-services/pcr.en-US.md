---
pcr_id: pcr.business-and-production-services.support-services.document-preparation-and-other-specialized-office-support-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Recurring commercial rental of a physical private mailbox

## 1. Scope and Applicability

This PCR covers the paid, recurring provision of one assigned physical private mailbox by a U.S. commercial mailbox operator to a documented recipient. The operator reserves the box and supplies its agreed availability over a documented term. Where the same rental terms include ordinary onsite receipt, include the operator's actual acceptance, placement in the assigned box and associated work or short onsite holding integral to that handling. An active assignment can deliver availability in the absence of any received mail or customer visits. Record uptake separately as actual handling and occupancy as the time the box is actively reserved for the confirmed recipient. [Sources: `unsd-cpc3-mailbox-rental` `postal-connections-fy2005` `fl-second-district-mailbox-2024`]

CPC 3.0 subclass 85939 expressly includes mailbox rental alongside other specialized office support. This service is narrower than that subclass. The boundary excludes public postal boxes and other public postal services, carrier collection and transport, forwarding, outbound packing and shipping, standalone parcel or mailroom processing, document preparation, copying, stationery and office-supply retail, real estate rental, and separately priced virtual address or portal services. A mixed agreement qualifies only when the physical assignment and included handling can be isolated and the resources reconciled. Carrier delivery to the site establishes the handoff for any included receipt. The recipient's journey and use of the delivered contents are outside this service. [Sources: `unsd-cpc3-mailbox-rental` `postal-connections-fy2005` `ghgp-product-standard`]

Three historical records establish different parts of the commercial route. The Postal Connections issuer filing describes physical boxes on recurring rental agreements, commercial mail receiving and separate shipping and retail lines. The Florida Second District's 2024 opinion recounts an earlier instance of an operator maintaining a physical private mailbox for a business recipient and accepting and placing an item. A separate official record reports review of signed private rental agreements and records an operator confirming a paid opening. The records concern distinct engagements. Use them to support the service boundary and obtain matched terms, delivery and physical resource data for the period studied. [Sources: `postal-connections-fy2005` `fl-second-district-mailbox-2024` `usdoj-paid-private-mailbox-2019`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.document-preparation-and-other-specialized-office-support-services |
| classification_refs | CPC 3.0 85939, narrower |
| covered_products | Paid commercial availability of one assigned U.S. physical private mailbox for the documented term, including ordinary onsite receipt only where included and actually performed |
| excluded_products | Public postal boxes, carrier collection and transport, mail forwarding, outbound packing and shipping, standalone parcel or mailroom processing, virtual address or portal sold separately, real estate rental, document preparation, copying and stationery or office-supply retail |
| representative_product | One fulfilled calendar-month equivalent of an assigned private mailbox in a comparable box size and contracted receipt scope |
| production_route | Reconcile paid terms and physical assignment → supply availability → perform included onsite receipt when it occurs → reconcile delivered time, handling and scope |
| market_state | Commercial third-party rental delivered to a documented recipient, with active availability and charges reconciled to the same assignment |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply availability of one assigned physical private mailbox to a documented recipient, including the agreed ordinary onsite receipt performed during the term |
| How much | One calendar-month equivalent of qualifying delivered assignment time for one box and declared service class |
| How well | Reconcile the paid agreement and provider's actual assignment and status to recipient confirmation or equivalent recipient evidence of availability. Verify any included handling from actual service records. Document scope, ordinary time commitments, interruptions and changes. |
| How long or cycle | One local calendar month for a full active assignment. Normalize qualifying parts of that month by its actual number of calendar days and split longer terms at calendar-month boundaries. |
| reference_flow_link | `mailbox_month` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Delivered physical private mailbox rental for one calendar-month equivalent |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | commercial operator and pseudonymous site and recipient-assignment keys, box size class, service and included receipt scope, local calendar basis and actual term, delivered active days and interruptions, commercial reconciliation, actual receipt workload, capacity, resource and supplier coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_mailbox_month` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count a complete qualifying calendar month as 1 Item(s) from cp_assignment. For partial periods apply normalize_assignment_time within each local calendar month. Maintain occupancy, resources and uptake on matching boundaries. |
| `measure_capacity_and_uptake` | all inventory rows | Time and event count | day and Item(s) | Retain installed, rentable and actively assigned box-days separately. Record receipt events and work time independently of box-days. Neither the number of items received nor the number of installed boxes measures delivered assignment time. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Executed paid agreement and verified physical assignment defining availability and any included onsite receipt |
| starting_condition_role | foreground_start |
| product_classification_scope | Recurring commercial rental of a physical private mailbox operated in the U.S., limited to one evidenced assigned box for a defined term and any ordinary onsite receipt included and performed |
| recursive_input_rule | When the contracted operator buys in-scope onsite handling from a subcontractor, reconcile the same assignment, interval and work activities to the supplier's coverage. Retain the foreground service output once. Use either the matched integrated supplier inventory or its documented components and add only uncovered inputs. |
| upstream_dataset_requirement | Match the actual electricity supply, fixture manufacture and maintenance, material inputs and waste treatment to the applicable supply region, technology, period and treatment scope. Match or model materially used site space and infrastructure with documented provision and lifetime where applicable. |
| disclosure | Declare service class, study term, recipient reconciliation, included receipt activity, unused reserved time, capacity and vacancy, physical space and allocation, excluded service lines, asset and treatment evidence, and supplier overlap. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `include_rental_availability` | Include attributable assignment, availability, end-of-term reconciliation, cabinet and attributable site space, maintenance, resource and records work, and matched lifecycle inputs and treatment. Attribute setup and closeout to the documented supplied term and account for comparable unfulfilled assignments and vacancy in the applicable resource pool. | `unsd-cpc3-mailbox-rental` `postal-connections-fy2005` `usdoj-paid-private-mailbox-2019` `ghgp-product-standard` |
| `bound_onsite_receipt` | Include ordinary onsite receipt only when it is part of the agreement and performed. Keep included intake, placement and any integral short holding attributable to that service. Separate carrier transport, separately purchased services, customer travel and use or disposal of customer mail. Track actual purchased in-scope support once, with the operator and subcontractor component boundaries. | `postal-connections-fy2005` `fl-second-district-mailbox-2024` `ghgp-product-standard` |
| `verify_delivered_term` | Match the provider's actual assignment history to recipient evidence over the agreed term and the same commercial account. Count documented periods of active availability, including periods with no received mail when records substantiate availability. Exclude unassigned, out-of-service, cancelled or otherwise undelivered intervals from output and keep any associated resources visible. A booking, invoice, fee or renewal entry alone establishes no service output. | `postal-connections-fy2005` `usdoj-paid-private-mailbox-2019` `ghgp-product-standard` |

## 6. Process Inventory Structure

Keep separate records of assignment and closeout, cabinet and space provision, handling and recordkeeping, maintenance, and treatment. Record all actual material exchanges, with one flow per exchange and evidence of units, site, interval and applicability. In addition to the cards below, identify any material electricity, heat, fuel, water, refrigerant loss, fixture or spare component, digital records service, supplier handling, maintenance purchase, material, waste or direct release not already represented. Apply the same reference normalization and add applicable exchanges from evidence. Cabinet space and work time are allocation or activity drivers. Record pay, rental charges, credits, taxes and deposits as commercial or contextual information. Exclude incoming mail and parcels held in custody for recipients from the rental service’s material inventory. Use evidence of absent exchanges or disclose missing measurements.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| private_mailbox_rental | Supply and reconcile contracted physical mailbox availability | required | Eligible and evidenced active assignment, with actual included handling identified separately | foreground_production | per reference flow |

### Process: Supply and reconcile contracted physical mailbox availability (`private_mailbox_rental`)

#### Inputs

##### Product flows

###### Purchased grid electricity (`site_electricity`)

Reconcile dedicated readings, the cabinet zone and records or handling loads against the shared site meter. Deduct nested readings and supplier-covered loads before allocating the remainder.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributed grid kWh per reference flow from cp_electricity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Source ids: `ghgp-product-standard`

###### Reusable mailbox cabinet production share (`cabinet_production`)

Model the cabinet actually used and reconcile its manufacture, installation and maintenance coverage. Allocate its production over the documented lifetime service provision and then within comparable delivered pools. Retain separately purchased spare parts and ancillary fixtures if material.

- Selected flow: Reusable private mailbox cabinet
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed cabinet production fraction per reference flow from cp_fixtures.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_fixtures`
- Source ids: `ghgp-product-standard`

###### Office paper for attributable records (`office_paper`)

Include actual separately identifiable paper consumed in in-scope administration or included handling. Paper received in the customer's mail remains outside this exchange.

- Selected flow: Office printer paper
- Flow property / unit: Mass / kg
- Amount rule: Attributed paper kg per reference flow from cp_materials.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Source ids: `ghgp-product-standard`

#### Outputs

##### Product flows

###### Delivered physical mailbox month (`mailbox_month`)

Use reconciled delivered assignment time for the declared service class. A recorded receipt event substantiates uptake, and a paid invoice substantiates commercial scope. Use matched provider and recipient records for the actual delivered interval.

- Selected flow: Delivered physical private mailbox rental for one calendar-month equivalent
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assignment`
- Source ids: `unsd-cpc3-mailbox-rental` `postal-connections-fy2005` `usdoj-paid-private-mailbox-2019`

##### Waste flows

###### Retired intact steel mailbox cabinet (`retired_steel_cabinet`)

Use this card where the retired fixture is a steel cabinet and leaves intact for waste treatment. Trace reuse or relocation through the asset register. Use distinct flows for different materials or streams released after onsite dismantling.

- Selected flow: Discarded intact steel mailbox cabinet
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or documented cabinet waste kg per reference flow from cp_fixtures.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_fixtures`
- Source ids: `ghgp-product-standard`

###### Separately collected office paper waste (`discarded_office_paper`)

Use this card for separately collected office paper generated by in-scope work and transferred for treatment. Reconcile the treatment and any earlier inventory boundary. Document other actual waste streams separately.

- Selected flow: Separately collected waste office paper
- Flow property / unit: Mass / kg
- Amount rule: Attributed waste office paper kg per reference flow from cp_materials.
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
| `separate_shared_service_pools` | Assign direct work and purchases to the evidenced assignment or service line first. Subdivide the mixed site by service and resource pool. Attribute residual space-driven loads by measured cabinet-zone floor area-time and relevant measured building load where available. Attribute shared handling and records work by logged minutes or a measured workload calibrated to resource use. Keep other service lines and integral suppliers identifiable and reconcile allocated plus residual quantities to each pool total. | `postal-connections-fy2005` `ghgp-product-standard` |
| `attribute_availability_resources` | Attribute fixed availability resources, including the cabinet-zone share and service-ready vacancy supporting the comparable rental class, to delivered occupied box-time in that pool. Include material standby for installed capacity that supports the service and identify permanently unavailable or other-use capacity separately. Use physical capacity weights where actual compartments differ materially and document the driver and pooling. Directly attribute variable receipt resources to actual work. Reconcile all shares, disclose unallocated amounts and test the sensitivity to occupancy, cabinet size and significant allocation choices. | `postal-connections-fy2005` `ghgp-product-standard` |
| `trace_assets_and_suppliers_once` | Follow fixture production, operation, repair and end-of-life across periods and sites. Track remaining lifetime shares after reuse or relocation. Include ordered integral work across suppliers once by matching activity and coverage. Charges and mail counts do not allocate standing capacity. An included receipt event is part of the combined service, while a separately supplied service is classified and inventoried separately. | `postal-connections-fy2005` `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_assignment | private_mailbox_rental | mailbox_month | Agreement, assignment and recipient reconciliation | pseudonymous site, assignment and recipient keys, physical box class, agreed availability and handling, actual onset and end, interruptions and transfers, recipient confirmation, charges, settled payments and adjustments | Reconcile execution, provider status and recipient evidence, with matching commercial evidence. Resolve overlaps and exclude undelivered time before counting. | Item(s) | each assignment change and calendar month | agreed term and delivered parts, reconciled across study boundaries | included operator sites and recipient interface | per reference flow | matched agreement, actual assignment history, recipient evidence and commercial ledger |
| cp_site_work | private_mailbox_rental | resource drivers | Site, capacity and work logs | installed, rentable, active and vacant days by class, measured cabinet-zone and shared floor area, operating intervals, assignment and records task minutes, actual receipt events and included handling minutes, supplier resources and matched pool totals | Reconcile capacity against assignment history. Tag the work by service and allocate only within the same measured pool, unit and interval. Match included subcontract resources and coverage to the operator inventory. | m2 day, day, min and Item(s) | each state change, work log and resource interval | actual operating, vacancy and work periods | operator space, relevant shared areas and included supplier interfaces | per reference flow | floor-area measurement, fixture and assignment registers, work sampling or logs and supplier scope |
| cp_electricity | private_mailbox_rental | site_electricity | Meter and electricity supply records | supply region and voltage, meter hierarchy, dedicated and residual kWh, dates, shared driver and corresponding total | Match readings and invoices to the same interval. Remove overlap and align the residual with measured cabinet-zone, workload or facility drivers. | kWh | each meter interval | included electricity periods and reconciled overlaps | operator and any included site supply | per reference flow | dated readings, supply evidence and reconciled meter balance |
| cp_fixtures | private_mailbox_rental | cabinet_production, retired_steel_cabinet | Fixture, supplier, maintenance and treatment records | asset type, material and measured mass, installation and service dates, capacity, intended and evidenced total life, period utilization, repairs, relocations, disposal mass and receiving route | Match the installed asset to production and support inventories. Trace successive use and allocate evidenced shares across life. Match any retired asset to the actual treatment transfer or disclose unavailable end-of-life evidence. | Item(s) and kg | per asset event and period | manufacturing through actual use, reuse and documented treatment | cabinet sites and matched supply and treatment geography | per reference flow | asset register, material or purchase evidence, use history and treatment receipt where applicable |
| cp_materials | private_mailbox_rental | office_paper, discarded_office_paper | Material purchase, issue, use and waste records | actual paper grade, amount and measurement units, stock movement, activity tags, selective waste mass and treatment route | Use issue records or stock balance with applicable measured mass. Match separately collected waste to treatment and remove double counting with supplier coverage. | kg | each issue, stock period and transfer | actual material use and waste event, reconciled to the same study scope | operator sites and applicable treatment locations | per reference flow | purchase and local use records, weighing evidence and treatment records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_assignment_time` | mailbox_month | Sum the qualifying active box-days for each unique assignment segment divided by the actual calendar days in that local calendar month. Use the same documented boundary convention for all days and disallow overlapping claims. Reconcile transfers and interruptions. Count ordinary closures under the agreed availability terms; exclude periods when agreed availability was undelivered. A whole qualifying month is one. | cp_assignment, cp_site_work | delivered calendar-month equivalents, Item(s) | `postal-connections-fy2005` `ghgp-product-standard` |
| `attribute_capacity_and_use` | site_electricity, cabinet_production, retired_steel_cabinet | Match cumulative fixture production and treatment quantities to the supported lifetime and space pool. Determine the share for the study period from the documented availability basis over that life, with reuse and relocation reconciled. Split shared site resources with matched physical drivers. Allocate the fixed rental pool including its vacancy by occupied box-days or capacity-weighted occupied box-days within the pool. Allocate variable handling and records overhead by measured driver shares. Match quantities, components and interval before summing attributable exchanges. | cp_site_work, cp_electricity, cp_fixtures | attributed kWh, cabinet production fractions and cabinet waste kg by service class and study pool | `ghgp-product-standard` |
| `normalize_resources` | all inventory rows | For each included exchange divide the directly measured and allocated quantity in the reconciled pool by the positive delivered calendar-month equivalents for that same class, boundary and period. Retain attributable unfulfilled and vacancy resources in the matched service pool. In a fully inactive period with no positive denominator, report resources separately and carry them to a longer documented comparable pool only with explicit reconciliation. | cp_assignment, cp_site_work, cp_electricity, cp_fixtures, cp_materials | exchange quantity per reference flow in its own numerator unit | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_assignment` | mailbox_month | Verify an actual assigned physical box, the same recipient, contract scope and paid term, and supplied active time. Distinguish commercial reservation, physical availability and mail uptake. Use agreed service conditions and interruption evidence. Preserve only pseudonymous references and totals in analytic records. | cp_assignment and cp_site_work, matching recipient evidence |
| `quality_resource_coverage` | all inventory rows | Match actual meters, operating intervals, space, work, fixtures, materials and waste to the same rental boundary. Disclose variable handling and vacancy, reconcile mixed services and suppliers, and report resource coverage and material gaps. Use no historical fee, uptake record, capacity count or brochure to infer physical quantities or ranges. | cp_site_work, cp_electricity, cp_fixtures, cp_materials, supplier coverage and allocation balances |
| `quality_lifetime` | cabinet_production, retired_steel_cabinet | Distinguish verified fixture facts from scenario assumptions, disclose any unverified useful life or treatment and test material sensitivities. Carry asset and route evidence across transfers and verify cumulative allocated shares. | cp_fixtures, asset and treatment evidence |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_scope` | Confirm independent commercial provision, paid recurring physical assignment and matched recipient evidence. Confirm the exact included handling and its occurrence. Exclude public postal boxes, downstream transport and forwarding, and separately sold products or services. Treat mixed bundles with unresolvable scope as inapplicable. | `unsd-cpc3-mailbox-rental` `postal-connections-fy2005` `fl-second-district-mailbox-2024` `usdoj-paid-private-mailbox-2019` |
| `validate_reference` | Verify that mailbox_month is 1 Item(s) on the specified calendar basis. Recompute each qualifying segment, detect overlapping assignments, and check that active time does not exceed rentable capacity or the contracted service term. Check that no receipt, access, invoice or renewal event was counted as a separate output. | `postal-connections-fy2005` `ghgp-product-standard` |
| `validate_allocation_and_coverage` | Require positive matched denominators, actual workload and space drivers, aligned numerator units and evidence of all material exchanges. Reconcile rental vacancy and remaining shared amounts, fixture lifecycle shares and supplier or meter overlaps. Disclose unavailable amounts and unsupported flow identities explicitly. Claim completeness only after resolving material gaps. | `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Purchased recurring commercial private mailbox rental per delivered calendar-month equivalent |
| downstream_use | Service input for a matching U.S. commercial mailbox operator, box size class, geography, period and included onsite handling scope |
| allowed_use | Actual fulfilled commercial physical assignment with evidenced active time, comparable capacity and attributable physical inventory |
| excluded_use | Generic CPC 85939 averages, public postal services, standby capacity offered for sale, virtual-only address service, separately bought forwarding or delivery, or price-based inventories |
| required_metadata | Pseudonymous operator-site and recipient-assignment references, service class, local calendar convention, paid term and fulfillment evidence, included receipt work, installed and rentable capacity, occupancy, meters and asset, material, waste and supplier coverage |
| required_quality_disclosure | Partial months, interruptions and unresolved assignments, occupancy and uptake, fixed and variable allocation drivers, vacancy, life and treatment evidence, supplier overlap, coverage gaps and sensitivity |
| update_trigger | Physical service class, rental or receipt scope, geography, calendar basis, capacity and occupancy, electricity supply, fixture or treatment route and any material change in site or supplier boundaries |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-mailbox-rental | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, subclass 85939, printed pp. 458–459, and subclass 68019, printed p. 378. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=459 | Explicit inclusion of mailbox rental and the distinction from public postal services. |
| postal-connections-fy2005 | literature | Global Business Services Inc., Form 10-KSB for fiscal year ended June 30, 2005, Part I, Items 1 and 2, Postal Connections Stores and Products and Services Provided. https://www.sec.gov/Archives/edgar/data/1082431/000101968707000178/globalbusiness_10ksb-063005.htm | First-party description of physical recurring mailbox agreements and private receiving at commercial operators, distinct from separately described forwarding, shipping, and retail support. Establishes a historical operator offering without linked recipient or inventory figures. |
| fl-second-district-mailbox-2024 | literature | Florida Second District Court of Appeal, opinion 2D2023-1742, September 18, 2024, p. 5, discussion of the 2010 reported precedent. https://flcourts-media.flcourts.gov/content/download/2440795/opinion/Opinion_2023-1742.pdf#page=5 | Historical physical mailbox actually maintained by a business recipient and onsite acceptance and placement by the independent operator. No verified rental term, ordinary handling entitlement or resource data for that engagement. |
| usdoj-paid-private-mailbox-2019 | literature | U.S. Department of Justice, historical public record, Attachment B, paras. 19–21, PDF p. 17. https://www.justice.gov/usao-nj/press-release/file/1175346/dl#page=17 | Reports reviewed signed physical mailbox rental agreements and the operator's confirmation of a paid opening in one instance. Corroborates the historical paid provider–recipient relationship. Supplies no full study period, rates or physical inventory. |
| ghgp-product-standard | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 6–9. https://ghgprotocol.org/product-standard | Function and boundary, physical activity records, subdivision and allocation, and evidence disclosure. No resource defaults. |
