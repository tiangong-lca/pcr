---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-retail-trade-of-raw-agricultural-products-and-live-animals
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Marketplace intermediation for fresh table-potato retail orders

## 1. Scope and Applicability

This PCR covers the compensated digital marketplace mediation of one retained domestic household order line for raw, whole, fresh table potatoes. An independent professional produce retailer offers the specified pack variant and sells directly to the household customer. The platform presents the offer, connects and processes the paid order, and supports closure without taking title to the potatoes. CPC 3.0 subclass 85521 covers intermediation for retail trade of raw agricultural products and live animals. Whole fresh table potatoes are in CPC 01510, and Internet retail of group 015 goods is explicitly included in CPC 62311. Keep processed food intermediation under 85522, seed stock or other planting material, wholesale transactions and the retailer's own direct store outside this scope. [Source: `unsd-cpc-potato-retail-2025`]

eBay UK item 366277662506 lists House of Horticulture's whole raw fresh potatoes in consumer pack-weight variants. The item's `This item` verified feedback includes a buyer reporting receipt and weighing the potatoes. Other feedback for that same listing describes household food experience. These observations support delivery on this exact marketplace route and table use, without establishing the observed buyer's selected pack, destination, retained status, exact receipt time, historical service fee or payout. The listing's company number 06906677 matches BEGGARS BELIEF DISTRIBUTION LIMITED. Its own website identifies House of Horticulture as its independent fresh produce retailer. Companies House records both wholesale and Internet retail activities. Use the actual order facts to establish household retail eligibility. Keep the crop's origin separate from the transaction's verified dispatch and delivery countries. [Sources: `ebay-uk-fresh-potato-item-366277662506`, `uk-house-of-horticulture-06906677`, `house-of-horticulture-retail-identity`]

The retailer's own website terms apply to purchases through that website and describe seasonal availability and separate courier fulfilment. They corroborate the retailer's independent commercial role. eBay's UK agreement identifies a direct buyer–seller contract. Its business fees and FY2025 Form 10-K distinguish the marketplace connection, consideration and payout from the underlying sale and from shipping. Verify the applicable marketplace terms on the transaction date and match the actual ledger. Neither the merchant's own website terms nor a current fee schedule supplies historical settlement or closure evidence. The inventory ends at verified retained closure. The issuer describes recognizing connection-service revenue at payment. [Sources: `house-of-horticulture-direct-terms`, `ebay-uk-marketplace-agreement`, `ebay-uk-business-fees`, `ebay-2025-connection-service`]

Include intermediary work actually performed for fresh lot or pack availability, variant and condition records, and any digitally handled cancellation, short-weight claim, damage or other condition correction tied to the line. Preserve the reported issue and resolution without inferring safety, suitability or a general produce tolerance. Cultivation, merchant preparation and storage, physical carriage and handling, and household use or waste have separate boundaries.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-retail-trade-of-raw-agricultural-products-and-live-animals |
| classification_refs | CPC 3.0 85521, narrower than the full subclass |
| covered_products | Compensated marketplace intermediation for a domestic independent retailer's retained household line of fresh whole raw table potatoes with specified pack variant |
| excluded_products | Wholesale and grower procurement, planting stock, processed foods, merchant direct sales, separate advertising, goods production and handling, physical fulfilment and household use |
| representative_product | One exact table-potato pack-variant line with paid order, actual receipt and reconciled retained goods and intermediary service closure |
| production_route | Record fresh offer and pack availability → connect and process the household order line → reconcile receipt and digital corrections → verify retained closure |
| market_state | Paid and received eligible fresh table-potato order line, retained and financially cleared on the marketplace |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Mediate one eligible marketplace order line of fresh whole raw table potatoes between a professional retailer and a domestic household customer |
| How much | One paid and retained order line tied to a declared offer revision and pack variant |
| How well | Confirm the fresh table-use category and actual delivered variant, paid platform service and observed receipt, and clear any line adjustments and remaining compensation and payout |
| How long or cycle | From the first attributable fresh offer or line preparation to verified receipt and the completed applicable issue period and settlement clearance |
| reference_flow_link | `cleared_potato_line` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Cleared retained fresh table-potato retail intermediation line |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Marketplace and retailer roles and household use; dated offer revision and order-line keys; whole raw fresh table-potato identity and actual pack variant; domestic dispatch and receipt status separated from crop origin; verified receipt and fresh-condition case status; applicable issue cutoff and final retention or adjustment; compensation and merchant settlement closure; intermediary activity and provider boundaries |

Count the cleared retained line once. Multiple packs, fresh-offer revisions, support messages or corrections within the same retained line add no service outputs. An agreed change in pack or eligible like-for-like replacement requires matched revised line and receipt records. The record must show the final retained item. A cancelled, fully refunded, wholly returned or fully reversed line yields zero accepted outputs. Pack weights, amounts claimed and payment values describe the closed transaction. They cannot serve as the study denominator or proxy platform resource quantities.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_cleared_line` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Use cp_clearance to match the actually delivered variant to retained paid status, receipt, and closed claims and settlement for this line. |
| `physical_energy_basis` | offer_electricity, order_electricity, case_electricity | Energy | kWh | Use measured electricity attributable to the activity period and supply geography. Use a traceable conversion if the record uses another unit. Keep the same accepted line denominator. |
| `support_service_basis` | option_hosting, payment_adjustment, case_evidence_storage | Time or number of items | h or Item(s) | Match actual hosting resource hours at a declared capacity and supplier scope. Count delivered electronic adjustment events by the provider service basis. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | First recorded attributable marketplace work presenting or updating the fresh table-potato offer or connecting the declared buyer and retailer |
| starting_condition_role | foreground_start |
| product_classification_scope | Domestic professional-to-household marketplace connection and completion of a paid retained fresh table-potato order line |
| recursive_input_rule | Count attributable marketplace offer and availability work, order and settlement operations and digital issue handling once. Identify boundaries of purchased services. Keep the goods and any grower, merchant, transport and household footprint separate. |
| upstream_dataset_requirement | Match real electricity supply, computing capacity-time, and electronic adjustment service evidence to compatible upstream data. Specify provider boundaries and uncovered resource needs. |
| disclosure | Declared raw product and pack, household and seller role, crop origin versus domestic dispatch and receipt, settlement, line retention, seasonal or fresh issue records, observed work and coverage gaps |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `boundary_fresh_offer` | Include actual marketplace work for offer presentation, pack selector, eligibility and fresh availability updates attributable to the defined line. Use the listing revision at the time of the order. Catalogue attributes and reported seasonal changes support scope identification. They do not evidence a grower or merchant production operation in this inventory. | unsd-cpc-potato-retail-2025, ebay-uk-fresh-potato-item-366277662506, house-of-horticulture-direct-terms |
| `boundary_roles_route` | Require the professional retailer and household customer to transact through the separate marketplace, within the same country for actual retail dispatch and receipt. The retailer's registration is supporting evidence only. Grower supply, wholesale, and the retailer's separate direct store remain outside this route. | uk-house-of-horticulture-06906677, house-of-horticulture-retail-identity, house-of-horticulture-direct-terms, ebay-uk-marketplace-agreement |
| `boundary_issue_handling` | Include actual marketplace coordination of a pack change, fresh condition report, weight discrepancy, missing goods claim, cancellation or correction when linked to the line. Link a reported discrepancy and its actual accepted resolution. A buyer's weighing or description confirms an observation, without setting a grading or tolerance rule. Physical handling and merchant-only support remain separate. | ebay-uk-fresh-potato-item-366277662506, ebay-uk-marketplace-agreement |
| `boundary_clearance` | Verify documented receipt, final retained quantity status, marketplace compensation and payout, and resolution or closure of applicable issues. Determine the cutoff from records and terms applying to that order. A no-returns listing or a payment event is insufficient on its own. Keep later reviews, unrelated refunds and marketing activity separately scoped. | ebay-uk-fresh-potato-item-366277662506, ebay-uk-business-fees, ebay-2025-connection-service |

## 6. Process Inventory Structure

Screen actual offer and transaction computing, facility and support energy, network or server equipment manufacture, outsourced processing or digital storage, and attributable office resources, travel, waste and releases. Add an atomic exchange for every actual material activity within the marketplace boundary. Use actual documented resource quantities. Distinguish zero, separate provider work and unknown quantities. Parcel weight, physical packaging, storage, carriage and the buyer's response to the product are outside this foreground. If a platform stores digital evidence of a claim, count its actual work and scoped resource load once.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| offer | Present fresh pack variants and record availability | required | Identify the dated offered pack and attributable platform work | foreground_production | per reference flow |
| order | Connect the household buyer and process the specific paid line | required | Scope and order connection are verified from actual records | foreground_production | per reference flow |
| clear | Verify receipt and reconcile fresh-goods issues and retained closure | required | Match receipt, final adjusted line when relevant and clearance evidence | foreground_production | per reference flow |

### Process: Present fresh pack variants and record availability (`offer`)

#### Inputs

##### Product flows

###### Offer and availability alternating-current electricity (`offer_electricity`)

Allocate measured marketplace power to actual fresh offer and pack option maintenance. Reconcile shared catalogue activity to the listing version and other simultaneously served orders or classes.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured offer electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_offer_power`

###### Purchased pack-variant application hosting (`option_hosting`)

When purchased and attributable, record the actual externally hosted application resource activity supporting pack variants and availability. Link the platform's affected listing work to measured resource hours at the applicable capacity. Retain the supplier inventory boundary for actual hosted power and equipment.

- Selected flow: Marketplace offer application hosting service
- Flow property / unit: Time / h
- Amount rule: Attributable hosted application resource hours per reference flow.
- Value mode: `foreground_record`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_option_host`

### Process: Connect the household buyer and process the specific paid line (`order`)

#### Inputs

##### Product flows

###### Order processing alternating-current electricity (`order_electricity`)

Record actual marketplace electricity for order creation and paid checkout, linking the pack variant and line records to the measured workload. Subdivide basket operations when shared across multiple lines or adjacent paid services.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured order processing electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_order_power`

### Process: Verify receipt and reconcile fresh-goods issues and retained closure (`clear`)

#### Inputs

##### Product flows

###### Fresh-goods case and closure alternating-current electricity (`case_electricity`)

Record actual power for receipt checks and platform closure work. If the platform handles a fresh-goods claim, include its verified work to record, review and close the digital case. Reconcile meter allocation with other casework and purchased support.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured case and closure electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_case_power`

###### Purchased electronic payment adjustment processing (`payment_adjustment`)

When a retained fresh line has a processed credit or payment adjustment that the marketplace separately procures, reconcile its observed service events to the supporting provider records. Include eligible corrections only in their actual scope. The adjustment value and payout belong to the settlement evidence.

- Selected flow: Electronic payment adjustment processing service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable processed payment adjustment events per reference flow.
- Value mode: `foreground_record`
- Specificity: `route_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_adjustment`

###### Purchased case evidence hosting (`case_evidence_storage`)

Include a separately purchased digital storage service only when actually used to retain the scoped case evidence through clearance. Match the measured storage hours at a defined resource footprint and omit overlaps with the offer or platform hosting inventories. Keep the evidence itself under the appropriate access controls.

- Selected flow: Digital case-file storage hosting service
- Flow property / unit: Time / h
- Amount rule: Attributable measured case storage resource hours per reference flow.
- Value mode: `foreground_record`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_case_host`

#### Outputs

##### Product flows

###### Cleared retained fresh table-potato retail intermediation line (`cleared_potato_line`)

Produce one counted service after actual receipt, the eligible pack variant, final retained and paid status and compensated commercial intermediation reconcile. Keep a separate record of any actual post-order adjustments and remaining payout.

- Selected flow: Cleared retained fresh table-potato retail intermediation line
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_clearance`
- Sources: `ebay-uk-fresh-potato-item-366277662506`, `ebay-2025-connection-service`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `allocate_first_direct` | Assign measured resources to the offer, order or case directly where supported. Use distinct lifetime and period boundaries for shared sites or supplier workloads. Keep the resources serving unpurchased variants, other produce and unrelated orders visible in common totals. | ghg-product-standard-2011 |
| `allocate_resource_use` | Subdivide shared workloads, then allocate remaining measured resources using demonstrated processor, storage or occupied-resource use. Use measured denominators with matching scope and times. The number of option views can only act as a driver if tests establish its relationship to actual resource use. Pack mass, revenue or credit amounts cannot allocate the marketplace services. | ghg-product-standard-2011 |
| `allocate_corrections` | Link actual rework to its original order line and distinguish eligible items from cancelled, wholly refunded and unresolved cases. Keep unrelated and unsuccessful operations in separate records for transparency. Reconcile supplier bundles and avoid counting one evidence workload twice. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_offer_power` | offer | offer_electricity | Meter or bill and offer activity log | Site, kWh, supply and period, offer version, measured resource driver and total | Reconcile actual energy attributable to fresh offer maintenance with corresponding workloads | kWh | Each measured or billed interval | Attributable offer activity period | Verified platform locations | per reference flow | Meter or bill, version and matched workload evidence |
| `cp_option_host` | offer | option_hosting | Supplier resource and service scope log | Provider location, capacity and hours, applicable option workload, bundled resource coverage | Match attributable hosting use to documented option and availability workloads and remove overlaps | h | Each measured provider interval | Attributable offer period | Actual hosting resource locations | per reference flow | Provider resource proof and matching service inventory |
| `cp_order_power` | order | order_electricity | Meter or bill and order workload log | Site, supply, period, kWh, line and basket driver and corresponding total | Reconcile actual order workload with attributable energy and verify other line and service shares | kWh | Each measured or billed interval | Marketplace checkout and payment work | Covered order processing locations | per reference flow | Meter and line workload records with allocation evidence |
| `cp_case_power` | clear | case_electricity | Meter, utility and closure or case log | Site, supply, period, kWh, receipt and case activity and total driver, prior assignments | Match eligible order-line work to meters and partition actual work shared by multiple cases | kWh | Each measured or billed interval | Receipt through applicable clearance | Actual marketplace support sites | per reference flow | Meter proof and redacted case workload or closure records |
| `cp_adjustment` | clear | payment_adjustment | Purchased payment service event records | Provider scope, line and event references, completion status, credit and resulting settlement | Match observed eligible delivered events to the adjusted line and distinguish support already included elsewhere | Item(s) | Each delivered eligible provider event | Adjustments through final closure | Purchased payment provider coverage | per reference flow | Redacted event and closure evidence and verified provider inventory |
| `cp_case_host` | clear | case_evidence_storage | Supplier case storage and retention records | Provider region, measured storage capacity-time, attributable case share and bundle coverage | Reconcile storage in the clear phase to measured resource hours and remove other service overlaps | h | Each measured provider interval | Observed case resource use through clearance | Actual provider storage locations | per reference flow | Scoped redacted record, usage evidence and compatible provider inventory |
| `cp_clearance` | clear | cleared_potato_line | Dated offer, order, tracking or receipt and financial close records | Exact listing and pack keys, merchant and buyer type, domestic route, receipt, case status, actual compensation and payout trace | Match bought and received variant, then reconcile paid and retained outcome including actual adjustments. Apply the dated line's policy and verify close evidence. | Item(s) | Once per eligible cleared retained line | First attributable offer activity through final closure | Intermediary, merchant and household records | per reference flow | Matched dated line and receipt, redacted case and settled and retained evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- |
| `count_clearance` | cleared_potato_line | Count one when cp_clearance confirms the actual eligible retained paid line. Same-line replacements and partial credits do not generate extra outputs. | cp_clearance | Eligible cleared line count in Item(s) |  |
| `allocate_actual_use` | offer_electricity, option_hosting, order_electricity, case_electricity, payment_adjustment, case_evidence_storage | Sum attributable direct measurements and disjoint assigned shares. Multiply each shared amount by the verified usage driver share based on total corresponding use in the same period. Divide the attributed amount by the count of eligible cleared lines, retaining each exchange unit. | cp_offer_power, cp_option_host, cp_order_power, cp_case_power, cp_adjustment, cp_case_host, cp_clearance | Recorded resource amount per reference flow in its original unit | ghg-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_variant_and_receipt` | cleared_potato_line | Verify a consumer table-potato offer, selected weight variant, independent receipt and domestic household route. Distinguish a contemporaneous receipt or weight report from an assumed ordered variant or a new unrelated purchase. Suppress private buyer identity and payment details. | Matched dated order-line and variant record, redacted delivery and independent receipt proof |
| `quality_clearance` | cleared_potato_line | Verify the applicable issue period, any documented platform intervention, amounts applied only as settlement evidence and the final retained and cleared line. Do not infer closure or advice from public comments about freshness or appearance. | Redacted scope and issue records, reconciled closure evidence and matching provider records |
| `quality_resource_evidence` | all inventory rows | Match actual period and activities and each resource or service unit. Disclose materially missing resources, assumptions, coverage and inaccessible supplier links separately. | Actual meter or supplier records, scope and allocation ledger and uncertainty disclosure |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_product_route` | Verify raw whole fresh table potatoes in the dated pack offering and at receipt. Require an independent professional seller and a household buyer on the same domestic marketplace route. Exclude planting material, processed product replacement, resale or wholesale, and merchant direct retail. | unsd-cpc-potato-retail-2025, ebay-uk-fresh-potato-item-366277662506, uk-house-of-horticulture-06906677 |
| `validate_cleared` | Confirm paid and retained closure with exact dated line, receipt, applicable issue and adjustment records, actual platform consideration and merchant payout trace. No public review or current tariff alone establishes these facts. Reject entirely reversed and unresolved lines. | ebay-uk-fresh-potato-item-366277662506, ebay-uk-business-fees, ebay-2025-connection-service |
| `validate_resource_units` | Reconcile physical and service numerator amounts to actual attributable marketplace work per one accepted Item(s). Check provider and digital support allocation without including the physical product or seller and carrier operations. | ghg-product-standard-2011, ebay-uk-marketplace-agreement |
| `validate_limits` | Report unsupported amounts, unavailable receipt and clearance evidence, and gaps versus measured absence. Withhold a complete footprint conclusion when material resources or eligible closure cannot be substantiated. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Unit process or linked foreground model of one cleared and retained domestic marketplace line for fresh table potatoes |
| downstream_use | Environmental inventory of comparable marketplace offer, order and documented closure services |
| allowed_use | Compare equivalent product and retailer roles, fresh variant and territory scope, issue treatment and acceptance boundaries |
| excluded_use | Crop cultivation or treatment, food production and use, produce safety or suitability, carrier and retailer fulfilment footprints and wholesale |
| required_metadata | Reference qualifier set, dated pack and line records, raw product category and route, compensation and closure evidence, actual resource and supplier scope |
| required_quality_disclosure | Issue coverage, data and allocation limitations, omitted commercial or merchant activities, measured and estimated use, and missing sources |
| update_trigger | Change to eligible fresh product or pack scope, domestic route, platform and retailer roles, applicable closure handling or resource coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-potato-retail-2025 | official_guidance | [UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=451), pp. 18, 332 and 451, CPC 01510, 62311 and 85521–85522 | Separates the potato goods, Internet retail scope for group 015, raw-product intermediation and food intermediation |
| ebay-uk-fresh-potato-item-366277662506 | dataset | [eBay UK item 366277662506](https://www.ebay.co.uk/itm/366277662506), Item specifics, Item Weight selector, Seller business information and Seller Feedback under This item | Exact whole fresh potato offer variants, company number and verified buyer receipt and weight observation, without order ledger or measured platform resources |
| uk-house-of-horticulture-06906677 | official_guidance | [UK Companies House, BEGGARS BELIEF DISTRIBUTION LIMITED, 06906677](https://find-and-update.company-information.service.gov.uk/company/06906677), Company overview and Nature of business | Registration and distinct wholesale and Internet retail activities |
| house-of-horticulture-retail-identity | literature | [House of Horticulture, About us](https://www.houseofhorticulture.com/about-us), retailer identity and fresh produce sections | Trading identity, legal operator and seasonal fresh produce retail activity |
| house-of-horticulture-direct-terms | official_guidance | [House of Horticulture, Terms & Conditions](https://www.houseofhorticulture.com/terms), introductory scope, Products & Availability and Delivery | Independent retailer's direct-site seller scope, seasonal availability and separate courier role |
| ebay-uk-marketplace-agreement | official_guidance | [eBay UK User Agreement](https://www.ebay.co.uk/help/policies/member-behaviour-policies/user-agreement?id=4259), About eBay | Separate marketplace and direct retailer–buyer sale roles |
| ebay-uk-business-fees | official_guidance | [eBay UK Fees for business sellers](https://www.ebay.co.uk/help/selling/fees-credits-invoices/store-selling-fees?id=4809), Final value fees | Current marketplace compensation and payout distinction without historic transaction amounts |
| ebay-2025-connection-service | literature | [eBay Inc., FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1065088/000106508826000027/ebay-20251231.htm), Note 1, Marketplace revenues and Revenue recognition | Connection service at paid checkout, separate obligations and scope of fee accounting |
| ghg-product-standard-2011 | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf#page=65), Ch. 9, tables 9.1–9.2 | Resource subdivision and causal allocation of remaining shared work |
