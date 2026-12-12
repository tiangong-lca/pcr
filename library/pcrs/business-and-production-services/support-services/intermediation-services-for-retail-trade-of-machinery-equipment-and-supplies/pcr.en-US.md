---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-retail-trade-of-machinery-equipment-and-supplies
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Online retail intermediation for used passenger vehicles

## 1. Scope and Applicability

This PCR covers one completed fixed-price domestic retail mediation of a used ordinary passenger vehicle from an independent professional dealer to a consumer. The platform facilitates the order for a fee or under a documented compensated platform arrangement. The dealer remains the seller and the platform does not take economic ownership of the vehicle. A qualifying case requires the dealer and consumer to be in the same country. Link the platform action to an executed dealer-to-consumer sale, accepted handoff and a compensated mediation engagement attributable to that sale. Verify transfer to the buyer from handoff and acceptance records, such as delivery and registration evidence. The unit of output is the mediation service.

The Missouri Supreme Court recorded a 2011 transaction in which a consumer initiated a passenger vehicle purchase through eBay's fixed-price ordering function. Left Gate Property Holding, Inc., doing business as Texas Direct Auto, was the independent dealer. The vehicle history described in the opinion supports treating it as preowned. A separate court-filed Vroom declaration describes Texas Direct Auto as an established used-vehicle seller on eBay at the time of its 2015 acquisition. The 2011 record describes a separately executed sale contract, receipt of the vehicle and subsequent registration. The court decided jurisdiction. The record establishes performed mediation and handoff as historical facts and leaves the transaction's platform remuneration and later substantive disposition unresolved. The eBay 2011 Form 10-K and its dated 2010 Motors seller notice substantiate a compensated vehicle marketplace and distinguish listing and success charges. Their terms cannot establish a particular fee, payer, trigger or settlement for the dealer's transaction. A separate federal order concerns non-completion in a paid-listing dispute and illustrates the need for separate handoff evidence.

CPC 3.0 subclass 85528 covers retail intermediation for machinery, equipment and supplies. Group 622 includes specialized retail services for related new or second-hand goods and 62281 covers the vehicle product family in group 491, including ordinary passenger vehicles in class 4911. These notes identify the retail product family. The platform's role is classified separately from the principal dealer's retail supply under the non-financial intermediation definition. The narrower scope here excludes wholesale intermediation, direct sales by a platform acting as principal, and standalone advertising or listing without completed mediation. Separate carrier transport, financing, payment services, inspection, repair, vehicle manufacture, use and end-of-life remain outside the declared mediation boundary.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-retail-trade-of-machinery-equipment-and-supplies |
| classification_refs | CPC 3.0 85528 Intermediation services for retail trade of machinery, equipment and supplies, narrower scope |
| covered_products | Compensated fixed-price online intermediation of one completed domestic retail sale of a used passenger vehicle by an independent professional dealer to a consumer |
| excluded_products | Principal retail sale, wholesale, standalone advertising or listing, financing, separately supplied payment and delivery services, inspection, repair and the vehicle lifecycle |
| representative_product | One completed and reconciled compensated dealer-to-consumer retail mediation with documented order, sale and accepted handoff |
| production_route | Activate eligible platform engagement, facilitate the retail order, reconcile separate sale and handoff, close corrections at the declared evidence cut-off |
| market_state | Completed mediation with evidenced buyer handoff and reconciled compensated platform engagement |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete and reconcile an independently supplied compensated fixed-price online mediation of a used passenger vehicle retail sale |
| How much | One distinct completed mediation for one vehicle transfer from a professional dealer to a domestic consumer |
| How well | Link the eligible platform engagement and action to the executed sale and accepted handoff, verify the payer role and remuneration basis, and reconcile any documented correction |
| How long or cycle | From the eligible mediation engagement through verified sale and handoff and attributable reconciliation at a declared evidence cut-off |
| reference_flow_link | `completed_mediation` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed compensated used passenger vehicle retail mediation |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | De-identified case key and domestic market; independent professional dealer and consumer and platform roles; used ordinary passenger vehicle class; fixed-price platform ordering action; actual remuneration basis and payer role; separate retail contract and accepted handoff evidence; completion and correction status at the declared evidence cut-off; direct and upstream supplier boundaries and material inventory gaps |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_completed_case` | completed_mediation | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count each distinct eligible platform-mediated sale and accepted handoff once. A listing, order click, subscription, invoice or vehicle movement alone adds no output. |
| `measure_electricity` | platform_electricity, closeout_electricity | Energy | kWh | Use attributable metered electricity or measured load multiplied by matching logged operating hours. Match period, provider and resource scope before aggregating or attributing shared electricity. |
| `measure_hosted_service` | hosted_compute | Service time | h | Use the supply's actual attributable compute-instance hours only with a supplier inventory for the same service unit and resource scope. Keep a purchased service hour separate from environmental allocation and output counts. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Documented engagement of a non-owning platform to facilitate an eligible fixed-price domestic used passenger vehicle sale under applicable compensated terms |
| starting_condition_role | foreground_start |
| product_classification_scope | Platform-side ordering and transaction work attributable to the mediation and reconciliation of dealer sale, handoff and compensation evidence |
| recursive_input_rule | Link each bounded supplier component once. Subdivide the platform's own workload and purchased operations before linking compatible upstream inventories. Avoid representing an input by a complete mediation service. |
| upstream_dataset_requirement | Align direct electricity and any purchased resource inventory to actual geography, service unit, time and allocation scope. Reconcile supplier-covered energy, assets and support. |
| disclosure | Preserve role and remuneration evidence in authorized records. Disclose non-identifying route, case or cohort boundary, accepted output counts, relevant corrections, geographic inventory scope, allocation and material gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_roles` | facilitate_order | Include the work of the platform for the eligible direct dealer-consumer sale. Verify the provider's non-owning role and the independent dealer's principal role. Separate wholesale, direct platform sales and standalone advertising. | `unsd-cpc3-intermediation` `unsd-cpc3-85528` `mo-sc93984` |
| `boundary_order` | facilitate_order | Include attributable digital listing work within the mediation engagement, fixed-price order facilitation, and compatible purchased hosting. Separate independently supplied listings or media impressions and generic platform operations outside the declared scope. | `ebay-10k-2011` `ebay-motors-2010` `ghgp-product-standard` |
| `boundary_closeout` | reconcile_mediation | Include attributable platform reconciliation of the executed sale and accepted handoff, compensated basis and documented corrections within the evidence cut-off. Use dealer and handoff records to verify completion and leave the dealer vehicle inventory, carrier transport, lending or payment services, and vehicle use outside the platform supply boundary. | `mo-sc93984` `ebay-10k-2011` `ghgp-product-standard` |
| `boundary_data` | all stages | Use authorized underlying records to substantiate the service. Publish de-identified counts, attribution and evidence scope. Keep buyer identifiers, vehicle-specific details and financial values out of the published inventory. | `mo-sc93984` `ghgp-product-standard` |

## 6. Process Inventory Structure

If material, record other separately evidenced hosting or storage, data transfer, provider equipment manufacture and maintenance, workspace utilities, supplies and waste treatment as distinct compatible exchanges. Attribute the appropriate physical share and retain life cycle and supplier boundaries. Use provider-side resource records. Independently attributed dealer, consumer and vehicle activities belong to their own inventories. Prices, vehicle sale values, platform fees and underlying loan amounts supply no physical flow quantities.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| facilitate_order | Provide fixed-price marketplace mediation | required | Documented compensated platform engagement and attributable eligible work from activation through order facilitation | Facilitate the eligible dealer-to-consumer order without economic ownership | Per completed_mediation |
| reconcile_mediation | Reconcile completion and disposition | required | Verify the separate sale and handoff and reconcile evidence through the declared cut-off | Verify and count completed mediation, including evidenced corrections | completed_mediation |

### Process: Provide fixed-price marketplace mediation (`facilitate_order`)

#### Inputs

##### Product flows

###### Platform operation electricity (`platform_electricity`)

Include attributable electricity from platform-operated equipment and premises supplying the declared work. Reconcile common electricity and purchased hosting boundaries before adding exchanges.

- Selected flow: Grid electricity delivered to the platform-operated site
- Flow property / unit: Energy / kWh
- Amount rule: Use attributable metered consumption or measured power multiplied by matching logged hours according to cp_platform_power.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_platform_power`
- Sources: `ghgp-product-standard`

###### Purchased virtual computing (`hosted_compute`)

Include actual documented purchased virtual compute-instance time associated with marketplace work. Link a matching supplier inventory and account separately for material services outside its boundary.

- Selected flow: Purchased virtual computing service
- Flow property / unit: Service time / h
- Amount rule: Measure the attributable supplier instance hours on the same capacity and service basis as the linked inventory according to cp_hosted_compute.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_hosted_compute`
- Sources: `ghgp-product-standard`

### Process: Reconcile completion and disposition (`reconcile_mediation`)

#### Inputs

##### Product flows

###### Closeout electricity (`closeout_electricity`)

Include separately attributable platform electricity for verifying completion, compensation evidence and corrections. Reconcile electricity already allocated to the active platform workload.

- Selected flow: Grid electricity delivered to the platform reconciliation site
- Flow property / unit: Energy / kWh
- Amount rule: Use attributable metered consumption or measured power multiplied by matching logged hours according to cp_closeout_power.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_closeout_power`
- Sources: `ghgp-product-standard`

#### Outputs

##### Product flows

###### Completed compensated intermediation (`completed_mediation`)

Count the independently supplied mediation when its actual role and compensation are evidenced, the separate retail sale and accepted handoff reconcile, and the final status at the evidence cut-off is eligible. Preserve the latest verified disposition of the same case.

- Selected flow: Completed compensated used passenger vehicle retail mediation
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_completion`
- Sources: `unsd-cpc3-intermediation` `mo-sc93984` `ebay-10k-2011`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct` | provider and upstream supply | Subdivide by supplier, marketplace scope and actual work. Assign exclusive resources directly and reconcile embedded supplier resources. Keep independent advertising, principal sales, carrier transport and related service inventories separate. | `unsd-cpc3-intermediation` `mo-sc93984` `ebay-10k-2011` `ghgp-product-standard` |
| `allocate_shared` | shared compute, energy and support | Allocate measured shared resources on documented causal physical drivers such as matched compute-instance use or time attributable to comparable resource use. Use a positive total over all uses of the measured resource and reconcile assigned and unassigned portions. Report uncertainty for material shared resources. Sale value and fees supply no physical allocation factors. | `ghgp-product-standard` |
| `allocate_cohort` | closed eligible cohort and corrections | Include the attributable work of unsuccessful or reversed attempts from the same in-scope cohort and keep their output count at zero. Charge each revision or relisting to its verified origin, including work in the same cohort only once. Separate independently supplied returns and repair and keep verified excluded cases outside the cohort boundary. | `ebay-10k-2011` `usndca-doc70-2014` `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Define the eligible route at engagement. Use the current documented disposition at the declared evidence cut-off. A cancelled case or a documented reversal of a previously qualifying handoff carries zero qualifying outputs in that reconciled cohort. A complaint, charge correction or dispute alone does not establish reversal. An open or unverifiable case remains unresolved. For a cohort, reconcile all eligible starts to completed, confirmed non-completed or unresolved status. Use a complete closed cohort for representative normalization and disclose material differences in service route or supplier coverage. Keep fee evidence confidential. An attributable compensated contract supports the scope when a separate per-case success fee is absent, only if the terms and their application are evidenced.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_platform_power | facilitate_order | platform_electricity | Platform meter and workload records | Meter and workload references, measured electricity or measured load and matched time, provider and supplier boundaries, shared load | Reconcile platform operation to actual eligible work and attribute the exclusive and shared electricity once | kWh | Each resource reporting period | Actual periods of attributable platform operation | Platform electricity supply region | per reference flow | Meter or measured load record and documented workload or other physical driver |
| cp_hosted_compute | facilitate_order | hosted_compute | Supplier workload and resource boundary records | Supplier and workload keys, same-class attributable running instance hours, resource coverage, allocation and overlaps | Reconcile resource use to supplier data for the actual service class and aggregate only matching units and resource coverage | h | Each relevant supplier period | Actual hosting window included in the case or cohort | Supplier region and service scope | per reference flow | Actual usage record and linked upstream inventory using the same basis |
| cp_closeout_power | reconcile_mediation | closeout_electricity | Closeout work and meter records | De-identified case or cohort key, electricity or measured load and time, closeout work coverage, overlaps | Attribute evidenced closeout electricity and cross-check the platform operation and supplier resource boundaries | kWh | Each relevant closeout reporting period | Actual closeout work through the declared evidence cut-off | Platform electricity supply region | per reference flow | Meter or measured load and attribution records |
| cp_completion | reconcile_mediation | completed_mediation | Linked platform, dealer, handoff and compensation records | De-identified case key, eligible roles and used vehicle class evidence, evidence of ordering action, independent sale and handoff, payer role and applicable fee or compensated agreement, correction status and evidence cut-off | Reconcile independently traceable platform action, separate sale and accepted handoff to the compensated engagement and latest eligible disposition. Deduplicate actions and corrections. | Item(s) | Each closure or evidenced correction | Engagement through the declared reconciliation cut-off | Domestic market and scoped provider roles | per reference flow | Matched engagement, dealer and handoff evidence and compensated service record |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_completed_mediation` | completed_mediation | Count 1 for each distinct eligible completed case at the evidence cut-off. Count zero for known non-completions and confirmed reversals. Retain unresolved cases as unknown and reconcile any later evidenced change to the original cohort. | cp_completion and evidence of compensated scope, ordering, sale and accepted handoff | Distinct eligible completed output count in Item(s) | `mo-sc93984` `ebay-10k-2011` `usndca-doc70-2014` |
| `calculate_electricity` | platform_electricity, closeout_electricity | Sum compatible non-overlapping attributable meter totals, or measured kW multiplied by corresponding logged hours. For shared electricity multiply exclusive common consumption by the evidenced causal driver share. | cp_platform_power, cp_closeout_power and physical allocation records | Attributable kWh by exchange and supply | `ghgp-product-standard` |
| `normalize_inventory` | all inventory rows | Sum the evidenced quantities for each separate flow and supply scope. Divide each total once by the positive number of distinct completed mediations for the matching case or closed cohort. | Validated physical inventory totals, allocation records and cp_completion | Each exchange quantity per declared reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_transaction` | completed_mediation | Confirm independent platform and dealer roles, eligibility and same-case links across order, contract, handoff and disposition. A sale listing or gross marketplace completion marker alone is insufficient. | cp_completion and independently matched platform, dealer and handoff records |
| `quality_remuneration` | completed_mediation | Record the actual applicable fee or compensated agreement and evidenced payer role. Reconcile waived charges and credits and verify continuing contract coverage where applicable. | Period-specific fee, invoice or compensated agreement and case attribution |
| `quality_inventory` | all inventory rows | Verify measurement period, geography, physical basis and supplier overlap. Distinguish measured values, permitted estimates, confirmed absence and unresolved quantities. Report material incomplete inventory. | Physical records, compatible supply and allocation reconciliation |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | facilitate_order | Require fixed-price domestic professional-dealer-to-consumer retail mediation of a used ordinary passenger vehicle. Verify independent compensated platform supply, the platform's role in placing the order and the dealer's principal status. | `unsd-cpc3-85528` `unsd-cpc3-intermediation` `mo-sc93984` `ebay-motors-2010` |
| `validate_completed_count` | completed_mediation | Require 1 Item(s) for one eligible reconciled mediation and link the executed sale, final handoff, remuneration basis and correction state. An unresolved case cannot be counted. Disclose any unclosed eligible attempts and use a positive reconciled denominator. | `mo-sc93984` `ebay-10k-2011` `usndca-doc70-2014` |
| `validate_inventory` | all inventory rows | Verify separate resource coverage, compatible units and a documented physical allocation driver for shared use. Flag duplicated supplier burdens, financial substitutions and unresolved material quantities. | `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Environmental inventory for one completed compensated fixed-price used passenger vehicle retail mediation |
| downstream_use | background_dataset |
| allowed_use | Model comparable third-party dealer-to-consumer passenger vehicle mediation with matched marketplace route, closure evidence, supply and geography |
| excluded_use | Vehicle or dealer lifecycle, wholesale or principal sales, standalone listing, financing, transport, claims about vehicle condition, and attribution of consumer identifiers |
| required_metadata | De-identified reference qualifiers, eligibility and compensation basis, aggregate disposition and corrections, actual resource scope and supplier boundary |
| required_quality_disclosure | Missing physical data, flow identities, allocation, cut-offs and supplier overlap, and whether the result represents one case or a comparable closed cohort |
| update_trigger | Change in compensated terms, platform or dealer role, closure evidence, supplier resource coverage or allocation drivers |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85528 | `official_guidance` | United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 271, 322, 329, 332 and 451, classes 4911, 6228 and 8552 and subclasses 49113, 62281 and 85528. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=451 | Passenger vehicle category, specialized retail product scope for used goods, and distinct goods intermediation |
| unsd-cpc3-intermediation | `official_guidance` | United Nations Statistics Division, CPC 3.0 Introduction, paragraphs 33 and 96, PDF pp. 19 and 40. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Introduction.pdf#page=40 | Compensated transaction facilitation and intermediary's separate economic role |
| mo-sc93984 | `literature` | Supreme Court of Missouri, SC93984, 24 February 2015, Factual and Procedural Background, pp. 2–4, original opinion reproduced by Justia. https://law.justia.com/cases/missouri/supreme-court/2015/sc93984.html | Historical fixed-price ordering, independent dealer sale, handoff and registration |
| ebay-10k-2011 | `literature` | eBay Inc., FY2011 Form 10-K, Part I Item 1 Marketplaces and Part II Item 7 Net Revenues. https://www.sec.gov/Archives/edgar/data/1065088/000106508812000006/ebay2011q4_10k.htm | Historical marketplace, motors category, fee types and difference between successfully closed listings and consummated transactions |
| ebay-motors-2010 | `literature` | eBay, 2010 Spring Seller Update, eBay Motors Vehicles Fee Update, Highlights and Frequently Asked Questions, effective 30 March 2010. https://pages.ebay.com/sellerinformation/news/VehiclesFeeUpdate2010.html | Historical independent vehicle marketplace and distinction between insertion and successful listing fees |
| usndca-doc70-2014 | `literature` | U.S. District Court for the Northern District of California, No. 5:12-cv-04005-EJD, Docket 70, 30 June 2014, pp. 2–3, order on motion to dismiss reproduced by Justia. https://law.justia.com/cases/federal/district-courts/california/candce/5%3A2012cv04005/257606/70/ | Procedural account of a separate paid listing dispute in which a marketplace action was alleged to have occurred without a sale |
| vroom-declaration-2024 | `literature` | Vroom chief restructuring officer declaration filed in U.S. Bankruptcy Court for the Southern District of Texas, No. 24-90571, Docket 10, 13 November 2024, p. 8, paragraph 14. https://bankruptcy-proxy-api.dowjones.ai/cases/Texas_Southern_Bankruptcy_Court/9--24-bk-90571/Vroom_Inc/docs/10.pdf#page=8 | Separately corroborates Texas Direct Auto's used-vehicle dealer activity on eBay at its 2015 acquisition, with no case-specific remuneration or ownership inference |
| ghgp-product-standard | `standard` | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Resource coverage, data collection, physical allocation and disclosure |
