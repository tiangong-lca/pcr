---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-retail-trade-of-other-products
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Fixed-price online retail intermediation for loose rough rose quartz specimens

## 1. Scope and Applicability

This PCR covers one compensated fixed-price online retail mediation of a single order line for loose, unworked, unmounted natural rose quartz specimens from an independent professional seller to an end consumer. The marketplace facilitates the order while the goods sale remains between the seller and buyer. The reference output requires evidence of the platform's actual service, applicable remuneration, cleared goods payment and completed, retained fulfillment of the final agreed line quantity. Include the actual marketplace resources attributable to that service.

On eBay UK item 253090752563, Craftmoor Limited presented natural unpolished rose quartz as a fixed-price specimen listing. The listing names a registered business seller and the company number matches the Companies House record. In the listing's item-specific feedback a verified purchaser reports ordering two specimens, receiving one initially and receiving the second after the merchant corrected the shortage. The separate automated delivery marker on the same item is distinct evidence of fulfillment activity. The verified report establishes the merchant's correction and buyer receipt; the final retention cut-off, exact payment and platform fee records, and any platform involvement in the correction require independent evidence. The platform's published business terms and original issuer filing establish its compensated marketplace business and its distinct relationship to the goods sale. Consult the terms actually applicable to a qualifying case and match them to transaction records.

CPC 3.0 subclass 85529 covers intermediation for retail trade of other products. Eligibility is limited to the unworked semiprecious family in subclass 16310 within group 163, which subclass 62399 explicitly covers for Internet retail. This PCR applies only to natural, loose and unworked rose quartz specimens supplied for end-consumer retail within that family. Exclude worked jewelry, finished manufactured display articles, hardware, bulk supply for business use, auction-only services and marketplace principal sales. Separate physical goods, merchant packing and shipment, carrier service, independent payment processing and other services from the platform intermediation inventory.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-retail-trade-of-other-products |
| classification_refs | CPC 3.0 85529 Intermediation services for retail trade of other products, narrower scope |
| covered_products | Compensated fixed-price marketplace mediation of one retained and cleared retail order line of loose unworked natural rose quartz specimens |
| excluded_products | Worked or mounted goods, manufactured display articles, hardware, wholesale, auction-only or listing-only work, own-goods sales, and independently supplied fulfillment and financial services |
| representative_product | One distinct paid marketplace intermediation line with evidenced final ordered, retained and cleared quantity |
| production_route | Document marketplace and goods roles, perform fixed-price retail facilitation, reconcile goods clearance and retained fulfillment and record evidenced corrections |
| market_state | Platform service supplied and case closed with matched commercial and accepted delivery records |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply and reconcile an independent paid fixed-price marketplace mediation for one retail line of eligible loose rose quartz specimens |
| How much | One distinct eligible cleared and retained order line, regardless of the number of specimens on that line |
| How well | Match the marketplace role and actual paid service to the same line's final agreed eligible quantity, goods payment and accepted retained delivery |
| How long or cycle | From attributable marketplace listing work through order facilitation and reconciled retained fulfillment, including actual platform corrections through the declared cut-off |
| reference_flow_link | `retained_marketplace_line` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Retained and cleared retail intermediation line for loose rough rose quartz specimens |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | De-identified order line key and market; eligible unworked specimen class; professional seller and end consumer and non-owning platform roles; evidence of fixed-price order facilitation; actual remuneration and payer role; final agreed and net retained and cleared specimen quantities; correction and acceptance status at declared cut-off; resource supplier boundaries and material gaps |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_line` | retained_marketplace_line | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one eligible reconciled line. Multiple specimens, multiple parcels, replacement pieces, corrected listings and repeated financial entries within the same line add no outputs. |
| `measure_specimen_quantities` | retained_marketplace_line | Number of items | Item(s) | Track the original count and the agreed, retained and cleared specimen counts separately from the service reference. Verify nonnegative whole counts and require a positive match between final agreed, net retained and cleared specimen counts. |
| `measure_power` | marketplace_electricity, reconciliation_electricity | Energy | kWh | Measure electricity or multiply measured operating load by matching logged hours. Ensure the physical resource, period and provider scope match the attributable workload. |
| `measure_hosting` | hosted_compute | Service time | h | Use actual attributable hosted compute hours with compatible service class, time and supplier boundary. Keep hosted hours separate from the count of compensated lines or physical specimens. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Documented eligibility for fixed-price retail mediation of an unworked loose natural rose quartz line, with a professional seller, end-consumer role and independently compensated platform |
| starting_condition_role | foreground_start |
| product_classification_scope | Attributable platform catalog and order work, acceptance and commercial reconciliation, and any actual platform-side correction work |
| recursive_input_rule | Link a purchased component once at its evidenced boundary. A complete marketplace service cannot substitute for a bounded purchased input. |
| upstream_dataset_requirement | Match the attributable site or supplier, period, physical unit and resource coverage for electricity or purchased services. Reconcile loads already covered by a supplier. |
| disclosure | Disclose the de-identified service route, agreed and final line status, compensation basis, actual supplier scope, allocation, cut-offs and material gaps. Publish only information needed for environmental accounting. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_roles` | provide_mediation | Include attributable non-owning marketplace work for fixed-price end-consumer orders of loose rough rose quartz. Separate retail principal sales, business supply, advertising and auction-only activities. | `unsd-cpc3-85529` `unsd-cpc3-intermediation` `ebay-item-253090752563` `ebay-uk-user-agreement` |
| `boundary_catalog` | provide_mediation | Include marketplace-side eligible catalog work and order facilitation and actual purchased services. Separate merchant listing preparation and independent seller-owned or buyer-owned operations. | `ebay-item-253090752563` `ebay-2025-10k` `ghgp-product-standard` |
| `boundary_reconciliation` | reconcile_line | Include attributable provider-side line reconciliation and only documented provider-performed correction, shortfall or exception work. Use independent merchant and receipt records as evidence of physical fulfillment. Keep merchant packing, replacement supply, carrier transport and independent financial clearing outside the platform inventory. | `ebay-item-253090752563` `ebay-uk-user-agreement` `ghgp-product-standard` |
| `boundary_financial` | reconcile_line | Use the matched goods and platform payment evidence to establish clearance and remuneration under the applicable dated terms. Subdivide other contracted features by actual scope. Monetary amounts, taxes and fees cannot quantify physical exchanges or serve as physical drivers. | `ebay-uk-business-fees` `ebay-2025-10k` `ghgp-product-standard` |

## 6. Process Inventory Structure

For any other material platform exchange, separately document the actual hosting, storage, data transfer, asset use, workplace utility or waste treatment along with its compatible physical basis and collection record. Reconcile supplier-covered resources before adding direct exchanges. Seller inventory, the specimen itself, packaging and transport do not enter this marketplace inventory. Administrative proof of scope, payment and settlement is retained as evidence, with only its resource-side processing attributed where supported.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| provide_mediation | Provide fixed-price marketplace mediation | required | From attributable catalog work through documented eligible platform order facilitation | Enable retail purchase for an independent seller and end consumer | Per retained_marketplace_line |
| reconcile_line | Reconcile paid and retained order line | required | Through actual platform reconciliation and evidenced final line disposition | Verify fulfillment and clearance and count one distinct closed line | retained_marketplace_line |

### Process: Provide fixed-price marketplace mediation (`provide_mediation`)

#### Inputs

##### Product flows

###### Platform marketplace electricity (`marketplace_electricity`)

Include attributable metered or measured electricity for catalog processing and fixed-price facilitation by platform-operated resources. Reconcile common loads and purchased computing.

- Selected flow: Grid electricity delivered to the marketplace operation site
- Flow property / unit: Energy / kWh
- Amount rule: Use attributable metered electricity or measured power multiplied by matching logged hours from cp_marketplace_power.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_marketplace_power`
- Sources: `ghgp-product-standard`

###### Separately supplied marketplace computing (`hosted_compute`)

Include a purchased virtual compute service when records establish actual attributable supply and an inventory for the matching service class. Reconcile embedded electricity, equipment and other supplier resources.

- Selected flow: Purchased virtual computing service for marketplace operations
- Flow property / unit: Service time / h
- Amount rule: Use actual attributable instance hours under the matching supplier class and service scope from cp_hosted_compute.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_hosted_compute`
- Sources: `ghgp-product-standard`

### Process: Reconcile paid and retained order line (`reconcile_line`)

#### Inputs

##### Product flows

###### Platform closeout electricity (`reconciliation_electricity`)

Include separately attributable electricity for platform-performed line closeout and verified digital correction work. Omit merchant communications or activities outside the provider boundary. Reconcile equipment, meter and supplier coverage with earlier platform work.

- Selected flow: Grid electricity delivered to the marketplace reconciliation site
- Flow property / unit: Energy / kWh
- Amount rule: Use attributable metered electricity or measured power and matching logged hours from cp_closeout_power for evidenced provider work.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_closeout_power`
- Sources: `ebay-item-253090752563` `ghgp-product-standard`

#### Outputs

##### Product flows

###### Retained and cleared marketplace line (`retained_marketplace_line`)

Record an eligible line only after reconciling its actual compensated marketplace mediation and matching final agreed, retained and cleared specimen quantities. Keep the latest documented disposition of the same line at the cut-off.

- Selected flow: Retained and cleared retail intermediation line for loose rough rose quartz specimens
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_line`
- Sources: `unsd-cpc3-intermediation` `ebay-item-253090752563` `ebay-uk-business-fees`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_exclusive` | direct and purchased platform resources | Subdivide by provider and actual service. Directly attribute exclusive resources and account for each purchased component or supplier load once. Separate promotion, merchant fulfillment and other services. | `ebay-2025-10k` `ghgp-product-standard` |
| `allocate_shared` | common catalog, computation and reconciliation | Allocate indivisible measured resource totals with a documented causal driver such as matching compute usage for comparable work. Determine the positive denominator across all actual uses and reconcile attributed and residual totals. Count no quantity from price or fee shares. | `ghgp-product-standard` |
| `allocate_corrections` | shortfalls, cancellations and closed cohort | Assign actual provider corrections to the original line and charge only the recorded provider contribution. Keep accounted work for in-scope unsuccessful or cancelled lines in the defined closed cohort and record them with zero output. Keep the inventory of separately supplied physical replacements, returns or shipment outside this platform boundary. | `ebay-item-253090752563` `ebay-2025-10k` `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Keep the original ordered count and document every authorized quantity change, partial delivery, replacement, cancellation or return affecting the final quantity. A cleared line with a formally reconciled lower quantity can qualify when the buyer retains and pays for the confirmed amended quantity. Missing or unmatched units leave the line unresolved. A price-only correction can leave the final physical quantity unchanged. Count zero for a verified fully cancelled or fully reversed line. Deduplicate replaced specimens in the net retained quantity and preserve actual provider work in the inventory where applicable.

For representative normalization, close the stated cohort of comparable eligible starts and disclose material differences in specimen quantity and provider support. Keep unresolved lines out of the eligible count and withhold representative normalization while their disposition remains unresolved. Verify actual remuneration and goods clearance from the applicable records. Aggregate platform metrics, automated status labels and review comments alone cannot certify a cleared retained line.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_marketplace_power | provide_mediation | marketplace_electricity | Meter and workload evidence | Resource scope, measured electricity or measured load and matching hours, workload and overlapping supplier scope | Reconcile recorded electricity with attributable catalog and order work and document shared attribution | kWh | Each relevant resource period | Actual attributable marketplace work | Platform electricity supply region | per reference flow | Meter or measured load record and matching workload evidence |
| cp_hosted_compute | provide_mediation | hosted_compute | Supplier resource and coverage record | Supplier scope, service class, actual attributable compute hours, coverage and overlap | Match provider activity and upstream inventory to documented supplier scope and the same physical basis | h | Each applicable supplier period | Actual purchased compute period | Supplier region and resource boundary | per reference flow | Activity evidence and compatible linked supplier inventory |
| cp_closeout_power | reconcile_line | reconciliation_electricity | Platform meter and case work evidence | De-identified case or cohort key, measured electricity or measured load and time, evidenced provider closure or correction, overlaps | Attribute confirmed provider resource work and reconcile common loads and prior-stage or supplier electricity | kWh | Each applicable closeout period | Actual work up to the declared cut-off | Platform electricity supply region | per reference flow | Meter or matched measured load and provider work records |
| cp_line | reconcile_line | retained_marketplace_line | Matched marketplace, goods and remuneration records | De-identified line key, product and participant roles, applicable dated paid terms and payer, order and amendments, accepted and retained goods and confirmed cleared quantity, closure and cut-off | Reconcile the same eligible line against actual platform performance, accepted quantity, goods clearance and remuneration. Deduplicate the line and record evidenced changes. | Item(s) | Each closure or evidenced correction | Engagement through reconciled cut-off | Eligible retail market and scoped provider boundary | per reference flow | Matched line and provider record, dated payment coverage, retained delivery and correction evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calculate_line_count` | retained_marketplace_line | Compare final agreed quantity Qf, net retained quantity Qr and cleared goods quantity Qc for the same line at the declared cut-off. Count 1 Item(s) when Qf = Qr = Qc > 0 and remuneration and provider mediation are evidenced. Keep unresolved cases distinct from confirmed zero outputs. | cp_line and matched quantities, compensation and provider record | Eligible count of distinct closed marketplace lines | `ebay-item-253090752563` `ebay-uk-business-fees` `ebay-2025-10k` |
| `calculate_power` | marketplace_electricity, reconciliation_electricity | Sum attributable meter kWh or measured kW times matching logged hours. Attribute common nonduplicated electricity according to the supported causal driver share. | cp_marketplace_power, cp_closeout_power and physical allocation evidence | Attributable kWh by exchange and supply | `ghgp-product-standard` |
| `normalize_inventory` | all inventory rows | Divide each reconciled physical exchange total once by the matching positive count of distinct retained and cleared lines for the same case or closed cohort. Reconcile different supply scopes individually. | Verified physical quantities and eligible line count from cp_line | Environmental inventory per declared reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_item_role` | provide_mediation | Verify the natural unworked specimen, professional seller and end-consumer route, fixed-price marketplace action and distinct non-owning supplier with actual compensation. | Same-line scope and supply records and applicable dated terms |
| `quality_line_status` | retained_marketplace_line | Match receipt, retention and goods clearing to the final agreed quantity. Treat partial receipt, corrections, changes to price and duplicate records on the same line consistently. Keep private party details and financial values outside published inventory. | cp_line and recipient, merchant and platform evidence with verified versions |
| `quality_resources` | all inventory rows | Verify physical units, data period and supplier overlap. Separate evidenced absence from unresolved resource consumption and distinguish actual provider work from correction performed by another party. | Site, supplier and confirmed provider work records with documented allocation |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | provide_mediation | Require fixed-price retail mediation of loose unworked natural rose quartz, separate professional seller and consumer roles, no economic ownership by the platform, and attributable compensated service. | `unsd-cpc3-85529` `unsd-cpc3-intermediation` `ebay-item-253090752563` `craftmoor-register` |
| `validate_line` | retained_marketplace_line | Require 1 Item(s) only for a distinct and reconciled final retained and cleared line and verify the matched positive specimen quantities, compensation and final disposition. Treat aggregate totals and unverified closure as insufficient. | `ebay-item-253090752563` `ebay-uk-business-fees` `ebay-2025-10k` |
| `validate_inventory` | all inventory rows | Verify measurement basis, actual provider and supplier coverage, physical allocation and positive eligible line denominator. Flag unsupported market proxy quantities, duplicated resources and material unknowns. | `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Environmental inventory for one retained and cleared fixed-price marketplace mediation line of loose rough rose quartz |
| downstream_use | background_dataset |
| allowed_use | Environmental accounting of comparable compensated retail intermediation with eligible goods, comparable order scope, fulfillment status and supplier boundaries |
| excluded_use | Physical specimen production or use, provenance or product efficacy claims, wholesale, financial assessment, own-goods retail, auctions and merchant fulfillment footprints |
| required_metadata | De-identified reference qualifiers, commercial service scope, final quantity reconciliation, provider resource coverage and supplier overlap |
| required_quality_disclosure | Material quantity and identity gaps, shared allocation basis, closed cohort or single case, disclosures on corrections and supply coverage |
| update_trigger | Change in market route, goods eligibility, retention or clearance evidence, scope of actual platform work or resource attribution |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85529 | `official_guidance` | United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 61, 342 and 451, subclasses 16310, 62399 and 85529. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=451 | Unworked semiprecious family, corresponding Internet retail goods and intermediation for other products |
| unsd-cpc3-intermediation | `official_guidance` | United Nations Statistics Division, CPC 3.0 Introduction, paragraphs 33 and 96, PDF pp. 19 and 40. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Introduction.pdf#page=40 | Compensated facilitation and economic ownership boundary |
| ebay-item-253090752563 | `literature` | eBay UK item 253090752563, Purchase options, Item specifics, Seller business information and Seller Feedback restricted to This item, verified buyer correction and separately displayed automated marker, accessed 3 December 2026. https://www.ebay.co.uk/itm/253090752563 | Listing, professional seller and actual received quantity after a merchant correction |
| craftmoor-register | `dataset` | Companies House, Craftmoor Limited, company 10160805, Company Overview and Nature of business. https://find-and-update.company-information.service.gov.uk/company/10160805 | Matching registered seller and Internet retail business role |
| ebay-uk-user-agreement | `literature` | eBay UK User Agreement, section 2 About eBay, accessed 3 December 2026. https://www.ebay.co.uk/help/policies/member-behaviour-policies/user-agreement?id=4259 | Current marketplace and underlying buyer-seller contract boundaries |
| ebay-uk-business-fees | `literature` | eBay UK, Fees for business sellers, listing and transaction fee sections, accessed 3 December 2026. https://www.ebay.co.uk/help/selling/selling-fees/store-fees?id=4809 | Current seller compensation categories and difference between listing activity and transaction charges |
| ebay-2025-10k | `literature` | eBay Inc., FY2025 Form 10-K, Part I Item 1 Business, and Part II Item 7 Net Revenues. https://www.sec.gov/Archives/edgar/data/1065088/000106508826000027/ebay-20251231.htm | Actual compensated marketplace activity and separation from advertising; aggregate paid transaction values do not reconcile case returns or cancellations |
| ghgp-product-standard | `standard` | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Physical boundary, evidence, allocation and reporting |
