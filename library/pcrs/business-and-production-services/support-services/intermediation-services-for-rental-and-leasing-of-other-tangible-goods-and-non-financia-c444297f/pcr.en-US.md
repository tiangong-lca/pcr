---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-rental-and-leasing-of-other-tangible-goods-and-non-financia-c444297f
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# UK digital intermediation for household lawn mower rentals

## 1. Scope and Applicability

This PCR applies to one paid digital marketplace intermediation for the rental of one ordinary household lawn mower between households in the UK. An independent household lender provides the mower to a household renter for ordinary domestic use. The digital marketplace brings the parties together and processes the booking and closeout. Confirm actual handover, lender-accepted return, and cleared rental payment and positive retained platform remuneration for the same booking before declaring the reference flow. CPC 3.0 subclass 85660 covers paid intermediation of rentals supplied by a separate party and explicitly includes household equipment rental between households. This PCR narrows the scope to the completed paid UK household mower route.

An item-specific borrower review under Reviews on Hygglo UK listing ddc-petrol-lawn-mower documents actual borrowing and receipt of the listed mower. The review is consistent with the provider's published route in which a lender confirms return before completion, a review prompt follows completion and payout follows the return confirmation. The provider publicly documents that an erroneous status can also trigger payout. The public material supports an operated service route but cannot verify the particular booking's parties acting as households, exact terms, physical return records, payment or fees. Verify those facts independently from matched records. Earlier published workflow and current help material describe the route. Use the terms and payment records applicable to the actual booking.

Keep the household rental and its physical activities outside the marketplace process. Exclude platform-owned or principal equipment rental, commercial or mixed-use borrowing, motor vehicle rental intermediation, sale of equipment, standalone listings, and separate logistics, insurance and payment processing. Account for only demonstrably attributable marketplace work and its contracted technology inputs. The inventory does not require equipment operating instructions, exact handover or return locations, user travel, or personally identifying records.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-rental-and-leasing-of-other-tangible-goods-and-non-financia-c444297f |
| classification_refs | CPC 3.0 85660 Intermediation services for rental and leasing of other tangible goods and non-financial intangible assets, narrower scope |
| covered_products | Paid UK digital marketplace intermediation of one completed rental of an ordinary household lawn mower between independent households |
| excluded_products | Principal rental, commercial or mixed household and business rental, vehicles, listings without completed mediation, physical equipment provision and separately supplied logistics, insurance or financial operations |
| representative_product | One distinct eligible booking with recorded handover, accepted return and final commercial closeout |
| production_route | Establish independent household roles, mediate booking, collect evidence of handover and return, then reconcile the settlement and documented adjustments |
| market_state | A performed marketplace service with completed rental and settled compensation at the declared cut-off |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Broker and close a paid digital rental transaction for one ordinary household lawn mower within the declared UK household route |
| How much | One distinct completed, accepted and financially closed intermediation episode |
| How well | Match the same eligible mower rental and independent household roles to actual marketplace action, physical handover and confirmed accepted return, final rental payment and cleared positive marketplace remuneration |
| How long or cycle | From attributable platform listing and booking work through confirmed return, settlement and actual exception processing at the declared cut-off |
| reference_flow_link | `closed_mower_mediation` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Closed paid digital intermediation for household lawn mower rental |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | De-identified booking key and UK market; ordinary household mower and verified domestic use; independent household lender and renter and platform roles; actual marketplace booking work; matched handover and accepted return; applicable terms and payer role and cleared platform remuneration; settlement and exception cut-off; resource and supplier boundaries and material gaps |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_episode` | closed_mower_mediation | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one eligible distinct episode. Duplicate bookings, invoices, charge or refund entries, reminders, reviews and ordinary extensions of one continuous rental add no outputs. |
| `measure_electricity` | booking_electricity, closeout_electricity | Energy | kWh | Measure the attributable electricity or calculate measured kW times matching operating hours. Reconcile meters, resource scopes, periods and overlaps before aggregation. |
| `measure_hosted_compute` | booking_compute | Service time | h | Use actual attributable instance hours within an evidenced supplier capacity class. Rental days and time of possession are contextual and do not measure platform workload. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An evidenced digital marketplace engagement in the UK for one ordinary household mower and two eligible independent households |
| starting_condition_role | foreground_start |
| product_classification_scope | Attributable listing, item and date matching, digital handover or return coordination, payment administration, document retention through the stated coverage and actual closeout or exception work |
| recursive_input_rule | Link each actual purchased service at its verified boundary once. Reconcile direct operation and technology supplier coverage before adding exchanges. |
| upstream_dataset_requirement | Match region, resource class, time and unit for electricity and contracted technology inputs. Document coverage for electricity and provider assets already included by another supplier. |
| disclosure | Record de-identified eligibility, provider roles, evidenced booking, acceptance, payment disposition, cut-off, actual resource coverage and uncertainty. Publish no precise transaction locations, personal data, individual financial values or equipment activities. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_roles` | book_household_rental | Include documented independent marketplace matching and booking of one household mower. Separate the household lender's provision of the equipment and the renter's physical use from the platform process. Verify the actual roles, including any separately supplied marketplace technology. | `unsd-cpc3-85660` `hygglo-uk-terms` `hygglo-mower-review` |
| `boundary_booking` | book_household_rental | Include attributable platform catalog, availability matching, booking and recorded digital coordination for handover or return. Physical collection, transport and handover have separate boundaries, even when the platform keeps their records. | `hygglo-workflow` `hygglo-uk-terms` `ghgp-product-standard` |
| `boundary_closeout` | reconcile_return | Include actual platform processing for accepted return, payment reconciliation, durable receipts and applicable digital document storage, and any provider-performed case work. Keep rental payment, platform fees, refunds and taxes as contextual evidence. Separate independent payment transfer, insurance and other distinct services. | `hygglo-return-closure` `hygglo-lender-payout` `hygglo-uk-terms` `ghgp-product-standard` |
| `boundary_status` | reconcile_return | Reconcile handover and accepted return independently of automated status, then match the rental payment, payout and positive retained marketplace fee to the booking. An early status flag, rating or booking charge alone cannot establish eligibility. | `hygglo-return-closure` `hygglo-lender-payout` `hygglo-status-correction` |

## 6. Process Inventory Structure

For other material platform exchanges, document each separately with an actual quantity, physical basis and compatible upstream boundary. This includes additional digital storage, retained receipt records, data transfer, equipment service, workplace resources and waste treatment where material and attributable. For receipt retention, reconcile actual stored data and covered retention time with any provider inventory already included. Link purchased technology to the contracted scope and observed service class. Equipment manufacture, use and all household physical rental activity remain outside this inventory.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| book_household_rental | Match and book household mower rental | required | From attributable listing and availability work through actual booking and documented digital coordination | Connect an independent household lender and renter for the eligible rental | Per closed_mower_mediation |
| reconcile_return | Reconcile accepted return and settled remuneration | required | Through evidenced final disposition at the declared cut-off | Verify eligible handover, return and settlement and record platform closeout and exceptions actually performed | closed_mower_mediation |

### Process: Match and book household mower rental (`book_household_rental`)

#### Inputs

##### Product flows

###### Marketplace booking electricity (`booking_electricity`)

Include attributable electricity of platform-operated catalog, matching and booking resources. Reconcile common meter loads and supplier-covered technology.

- Selected flow: Grid electricity delivered to the marketplace booking site
- Flow property / unit: Energy / kWh
- Amount rule: Use attributable meter kWh or measured kW multiplied by matching operating hours from cp_booking_power.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_booking_power`
- Sources: `ghgp-product-standard`

###### Purchased booking compute (`booking_compute`)

Use a purchased computing exchange when actual attributable provision and a compatible supplier inventory are documented. Separate workloads for other item categories, and reconcile embedded electricity and technology resources.

- Selected flow: Purchased virtual computing service for marketplace booking
- Flow property / unit: Service time / h
- Amount rule: Use attributable operating instance hours from cp_booking_compute with matching capacity class and supplier coverage.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_booking_compute`
- Sources: `hygglo-uk-terms` `ghgp-product-standard`

### Process: Reconcile accepted return and settled remuneration (`reconcile_return`)

#### Inputs

##### Product flows

###### Marketplace closeout electricity (`closeout_electricity`)

Include separately attributable electricity for return and financial reconciliation, electronic record handling and documented correction work. Reconcile any resources already included at booking or with supplier coverage.

- Selected flow: Grid electricity delivered to the marketplace closeout site
- Flow property / unit: Energy / kWh
- Amount rule: Use attributable metered electricity, or measured kW multiplied by matching operating hours, from cp_closeout_power.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_closeout_power`
- Sources: `hygglo-status-correction` `ghgp-product-standard`

#### Outputs

##### Product flows

###### Closed paid mower rental intermediation (`closed_mower_mediation`)

Record the distinct episode when marketplace work, household roles, physical handover, accepted return and cleared final compensation are supported by matched records.

- Selected flow: Closed paid digital intermediation for household lawn mower rental
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_closed_rental`
- Sources: `unsd-cpc3-85660` `hygglo-uk-terms` `hygglo-return-closure` `hygglo-lender-payout`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct` | direct and purchased platform resources | Subdivide by actual provider, activity and resource coverage. Attribute exclusive workload directly and reconcile platform-operated and separately supplied technology resources once. | `hygglo-uk-terms` `ghgp-product-standard` |
| `allocate_shared` | common catalog, booking and closeout resources | Allocate an indivisible physical total with a documented causal driver such as measured workload for comparable compute classes or measured staff-system time at comparable loads. Include all relevant uses in a positive denominator and reconcile attributable and residual quantities. Fees, rental duration and counts of digital status entries cannot substitute for resource measurements. | `ghgp-product-standard` |
| `allocate_exceptions` | corrections, failure and closed cohort | Associate actual provider-side return corrections, extensions and refund or cancellation work with the original episode and deduplicate it. Keep attributable work for comparable failed or canceled attempts in the closed cohort, with zero output. Separate actual household and third-party work. | `hygglo-uk-terms` `hygglo-status-correction` `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Use persistent de-identified commercial and handover and return records for the same episode. If a status was corrected or a booking reissued, retain record lineage and reconcile the latest confirmed state to physical evidence. An extension of a continuous rental is part of the same output. A separate later rental qualifies only with its own actual handover, return and financial closeout. A partial refund can preserve one output if performance and accepted return remain evidenced and final rental and positive marketplace remuneration are cleared. Confirmed failed handover, cancellation or full reversal yields zero. Unresolved handover, return or financial status is pending rather than zero. For representative normalization, use a closed set of comparable starts with a positive closure count and accounted failed work. Disclose gaps and withhold representative normalization when material status or resources remain unresolved.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_booking_power | book_household_rental | booking_electricity | Meter and scoped booking activity record | Meter and supply scope, measured kWh or measured kW and matching operating hours, attributable workload, coverage overlap | Reconcile measured resource use with catalog and actual booking activity and document shared attribution | kWh | Each relevant resource period | Actual marketplace catalog and booking work | Platform electricity supply region | per reference flow | Meter or measured load, matching workload and allocation evidence |
| cp_booking_compute | book_household_rental | booking_compute | Purchased compute activity and supplier record | Supplier scope, resource class, instance hours, attributed workload and covered resources | Match actual compute use by capacity class and period and reconcile linked supplier resources with other exchanges | h | Each applicable supplier period | Actual purchased activity for eligible booking work | Supplier operating region and boundary | per reference flow | Actual utilization record and compatible supplier inventory |
| cp_closeout_power | reconcile_return | closeout_electricity | Meter and provider closeout work record | De-identified episode or cohort, measured kWh or measured kW and operating hours, provider closeout work, retained record coverage and overlap | Reconcile electricity used for evidenced processing or support and remove supplier and earlier-scope overlap | kWh | Each applicable closeout period | Actual provider closure and exception work through declared cut-off | Platform closeout supply region | per reference flow | Meter or matched measured load and provider workload records |
| cp_closed_rental | reconcile_return | closed_mower_mediation | Matched booking, fulfillment and commercial records | De-identified booking key, household and intended-use eligibility, item class, provider roles, booking and physical handover and accepted return, applicable terms and payer, durable receipts and cleared remuneration, correction and cut-off | Reconcile the same episode across actual booking, transfer and return evidence and settled rental and platform payment records. Deduplicate reissued and corrected records. | Item(s) | Each final closure or documented correction | Actual booking through declared final disposition | UK market and documented household and marketplace roles | per reference flow | Versioned marketplace record, handover and accepted return evidence and matching settled fee and rental records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_closed` | closed_mower_mediation | Count 1 Item(s) for each distinct eligible episode with documented actual platform mediation, physical handover, accepted return, cleared rental payment and cleared positive marketplace remuneration at the cut-off. Count verified canceled or reversed cases as zero and track unresolved cases separately. | cp_closed_rental and same-episode eligibility, delivered service, return and payment records | Distinct eligible closed intermediation count | `hygglo-uk-terms` `hygglo-return-closure` `hygglo-lender-payout` `hygglo-status-correction` |
| `calculate_power` | booking_electricity, closeout_electricity | Sum attributable meter kWh, or measured kW times matching operating hours. Apply measured-resource attribution and remove overlap before summation. | cp_booking_power, cp_closeout_power and documented physical allocation | Attributable kWh by resource and stage | `ghgp-product-standard` |
| `normalize_inventory` | all inventory rows | Divide each reconciled physical exchange total once by the matching positive count of distinct eligible closed episodes for the same case or cohort. Preserve separate nonoverlapping supply scopes. | Verified and allocated physical quantities and eligible count from cp_closed_rental | Environmental inventory per declared reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_roles` | book_household_rental | Verify household roles and domestic purpose, equipment eligibility, UK marketplace and separate supplier responsibility. | De-identified scoped eligibility and booking records |
| `quality_closeout` | closed_mower_mediation | Confirm physical handover and accepted return, rental clearing and positive marketplace remuneration for the same booking. Verify corrections and do not publish personal details, handover location or commercial amounts. | cp_closed_rental, matched digital receipts and status history with independent fulfillment evidence |
| `quality_resources` | all inventory rows | Verify physical units, process and supplier boundary, operating period and allocation basis. Distinguish confirmed absence of use from an unresolved resource. | Site, supplier and observed workload records |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | book_household_rental | Require an actual independent UK platform intermediary, eligible mower and household rental between verified household parties for domestic use. Exclude principal supply and unfinished listings. | `unsd-cpc3-85660` `hygglo-uk-terms` `hygglo-mower-review` |
| `validate_closeout` | closed_mower_mediation | Require 1 Item(s) only for actual performed mediation with evidenced handover, accepted return and commercial closure. Flag unresolved return, unverified payout, cancellation-only fees and duplicate status or booking records. | `hygglo-return-closure` `hygglo-lender-payout` `hygglo-status-correction` |
| `validate_inventory` | all inventory rows | Require actual attributable mediated resources, verified supplier coverage, compatible units and positive eligible episode denominator. Flag quantities based on payments, charges, rental days or unverified digital activity. | `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Environmental inventory for one closed paid UK household lawn mower rental intermediation |
| downstream_use | background_dataset |
| allowed_use | Environmental accounting of comparable digital household mower rental intermediation with matched fulfillment, payment and platform boundaries |
| excluded_use | Household equipment production, rental principal service, equipment use, private travel, logistics, finance, insurance or rental advice |
| required_metadata | De-identified eligibility and roles, selected market, cut-offs, fulfillment and settlement status and supplier scope |
| required_quality_disclosure | Resource evidence gaps, shared allocations, documented corrections, cancelled episodes and third-party overlap |
| update_trigger | Change in supplier roles, booking and closeout evidence, product or household eligibility, scope of actual marketplace work or resource attribution |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85660 | `official_guidance` | United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, p.453, subclass 85660. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=453 | Paid intermediation separate from rental supply, including household equipment between households |
| hygglo-mower-review | `literature` | Hygglo UK listing ddc-petrol-lawn-mower, exact item Reviews and borrower entry, accessed 3 December 2026. https://hygglo.com/uk/i/ddc-petrol-lawn-mower | First-person actual borrowing of the listed equipment, independent of reviews for other items |
| hygglo-uk-terms | `literature` | Hygglo UK Terms of use effective 24 November 2025, section 1 and sections 4–8, accessed 3 December 2026. https://hygglo.com/uk/tos | UK party and supplier roles, booking and separate financial and fee scopes |
| hygglo-workflow | `literature` | Hygglo Help Center, How Hygglo works, borrower and lender handover, return, payment and review passages, accessed 3 December 2026. https://help.hygglo.info/en/articles/10415333-how-hygglo-works | First-party workflow connecting platform booking with physical handover and return, and payment and review milestones |
| hygglo-return-closure | `literature` | Hygglo Help Center, How to complete a rental period, borrower and lender sections, current revision 22 October 2026, accessed 3 December 2026. https://help.hygglo.info/en/articles/10566831-how-to-complete-a-rental-period | Lender confirmation of return, closure before a review prompt and payout eligibility |
| hygglo-lender-payout | `literature` | Hygglo Help Center, How and when do lenders get paid, payout timing and fee breakdown sections, accessed 3 December 2026. https://help.hygglo.info/en/articles/10439823-how-and-when-do-lenders-get-paid | Separate return, payout status, third-party payment scope and rental invoice evidence |
| hygglo-status-correction | `literature` | Hygglo Help Center, What if a rental was marked as picked up or returned by mistake?, lender and status correction sections, accessed 3 December 2026. https://help.hygglo.info/en/articles/11532267-what-if-a-rental-was-marked-as-picked-up-or-returned-by-mistake | Erroneous status and payout trigger, provider-performed correction distinguished from physical disposition |
| ghgp-product-standard | `standard` | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Physical attribution, boundary, allocation and data quality |
