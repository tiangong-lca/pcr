---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-construction-materials-and-hardware
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Wholesale brokerage of reclaimed raised-floor service boxes

## 1. Scope and Applicability

Apply to a UK online broker matching one business Site Seller and one verified business Trade Partner buying for resale. Cover one order for one homogeneous lot of reclaimed Britmac three-compartment service boxes for raised floors, offered as a Site Item for collection from one UK commercial strip-out site. The Site Seller lists the lot and retains title until collection. The Trade Partner documents resale intent and checks conformity. The platform arranges the match, administers payment and earns a transaction commission without acquiring title, assuming stock risk or reselling the boxes. Exclude separately contracted stock sourcing, audits and on-site brokerage. Sources `mi-marketplace-terms`, `mi-trade-partner-faq`, `mi-trade-partner-sell` and `mi-britmac-site-listing`.

CPC 3.0 places subclass 85516 within wholesale intermediation class 8551 and distinguishes retail intermediation under 8552, including construction materials and hardware under 85526. The 30 June 2025 notes show headings for 8551 and 85516 without product-specific explanatory text for this subclass. This method proposes a narrower relation. Determine wholesale status from the actual transaction parties and resale purpose, independently of order size or access to a business account. Keep guest or consumer sales, own-account merchant distribution, commodity exchange and derivatives trading, stand-alone advertising or lead listings, freight and customs brokerage outside this service. Sources `unsd-cpc3-wholesale-intermediation-2025` and `mi-marketplace-terms`. The U.S. Census industry definition corroborates the fee-versus-title distinction and supplies no additional classification mapping. Source `us-census-wholesale-brokers-2022`.

The named Site Item listing documents the hardware design and offer channel under SKU-VTCDJZ45. It supplies no closed transaction, per-order resource data or evidence of the buyer's resale purpose. Apply the eligibility and acceptance gates to the actual marketplace order, fee and collection records. Sources `mi-britmac-site-listing` and `mi-marketplace-terms`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-construction-materials-and-hardware |
| classification_refs | CPC 3.0 85516 (narrower scope) |
| covered_products | Fee-based online matching of a UK business Site Seller and verified business Trade Partner for one homogeneous lot of reclaimed Britmac three-compartment raised-floor service boxes for resale, collected at one site |
| excluded_products | Stock checkout, mixed or multi-site orders, purchases for own use, title-taking or resale by the intermediary, audits and separately contracted on-site brokerage, dismantling, refurbishment, physical goods and freight services, commodity trading and standalone advertising |
| representative_product | Accepted wholesale brokerage order for reclaimed raised-floor service boxes |
| production_route | Verified accounts and seller listing → offer, exception handling and seller acceptance → payment administration and evidenced collection and acceptance → commission reconciliation and close |
| market_state | One binding seller-accepted order with buyer collection and conformity acceptance, no open dispute and a reconciled commission record |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the completed brokerage service evidenced by the accepted order between one Site Seller and one resale Trade Partner for one eligible lot collected from one UK site. |
| How much | One accepted order. Report the actual number of service boxes in the accepted lot as a qualifier. |
| How well | Link verified party roles, resale evidence and lot specification to the final seller acceptance record. Match buyer collection and conformity acceptance and the actual commission record to that same order. An order with an unresolved dispute or a reversed sale cannot be counted. |
| How long or cycle | Follow the same case from eligible offer intake through the final accepted order with documented collection and settlement. Assign preparatory account and listing work, follow-up, failed attempts, retry and resolution activity as attributable resources. Use the governing terms and real event times to establish closure. |
| reference_flow_link | `accepted_order` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted wholesale brokerage order for reclaimed raised-floor service boxes |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Platform role and terms version; business seller and verified Trade Partner roles; evidence of resale intent and no platform ownership; one listing, lot and collection site; product model, configuration, condition and quantity; order key and accepted version; offer, acceptance, collection, conformity, settlement and closure status; fee scope; observation interval and episode selection; actual operator premises, ICT regions and supplier boundaries; failure coverage and exclusions |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| order_count | reference product | Number of items | item | Count each eligible final accepted order key once using cp_order. Count duplicate, superseded, declined, expired, cancelled, refunded or unresolved order records as zero accepted output. Use the same per reference flow basis for inventory. |
| electricity_unit | office_electricity; hosting_electricity | Net calorific value | MJ | Convert metered electricity using 1 kWh = 3.6 MJ. Preserve site, supply technology, voltage and meter boundary. |

The service count does not scale by the lot's box count, mass, turnover, commission value, quote count or platform visits. Retain those quantities only in their appropriate commercial, technical or audit fields.

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The Site Seller controls an available, identifiable lot of reclaimed service boxes at the declared collection site. Verified business account and listing data and the eligible resale offer identify the case. |
| starting_condition_role | The order episode starts with eligible offer intake. Attribute order-facing eligibility checks, listing maintenance and other preparatory service used by the case. Procurement, ownership, dismantling and preparation of the hardware remain with the trading parties. |
| product_classification_scope | Online intermediation of a commission-bearing wholesale Site Item order between businesses for resale of one homogeneous reclaimed service-box lot within the UK |
| recursive_input_rule | For separately purchased hosting, payment processing or another contracted service attributable to the brokerage, include each verified upstream service once or replace it with its attributable physical inventory. Retain a common order/resource key and reconcile overlap with the operator's inventory. |
| upstream_dataset_requirement | Match each electricity interface, equipment item, hosted workload and purchased service to its actual geography, technology, operating period and covered activities. Record missing or confidential supplier layers and associated coverage. |
| disclosure | Declare the site and channel, seller/buyer/platform roles, failed and open cases, acceptance and record-retention cutoff, lot and freight responsibility, operator and supplier regions, residual loads, physical visits and omitted layers. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_order_work | brokerage foreground | Include business account checks and checks of the seller lot listing attributable to this lane, offer handling, confirmation, electronic messaging, payment administration, collection coordination, dispute handling, settlement and in-scope record retention. Include attributable rejected, expired, cancelled and reworked cases and failed collection coordination. Treat the 48-hour seller response window as applicable under the cited terms. Use actual closure and settlement timestamps under the governing order terms. | mi-marketplace-terms; mi-trade-partner-faq; ghg-product-standard-2011 |
| b_goods_and_freight | transfer and collection | Use the collection record as evidence of direct title and risk transfer from Site Seller to Trade Partner. Include the broker's order-specific scheduling, communications and actual broker-controlled visits solely for this matching service. Exclude the goods themselves, dismantling, tests or preparation by the parties, seller packaging and handling, third-party or buyer carriage and returns transport, buyer refurbishment, downstream resale, installation and use. Screen separately contracted site inspections, audits and physical logistics for a separate service boundary. | mi-marketplace-terms; ghg-product-standard-2011 |
| b_ict_and_sites | operator and supplier infrastructure | Include attributable office equipment and energy, compute, storage, backups, reserved capacity, network and facility overhead at actual operating sites and supplier regions. Attribute shared identity checks and platform resources for other channels only by their evidenced share. Scope transaction listings separately from advertising or audit products. Record attributable premises or travel at actual locations and keep supplier-specific physical boundaries. | gsf-sci-1-1-0; ghg-product-standard-2011 |
| b_separate_exchanges | applicable ancillary exchanges | Screen for attributable network services, office or server equipment production and retirement, cooling water, backup diesel, refrigerant loss, building heat and travel. Record each applicable exchange separately using an observed amount and verified interface or document the unresolved inventory layer. Screen each supplier's coverage before adding an overlapping exchange. | gsf-sci-1-1-0; ghg-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| qualify | Verify accounts and offered site lot | required | Include attributable registration, eligibility and listing work | supporting | per reference flow |
| match | Reconcile offer and seller acceptance | required | Retain declined, expired, cancelled and revised attempts with outcomes | foreground | per reference flow |
| close | Reconcile collection, acceptance and commission | required | Check acceptance, collection, settlement, disputes and closure under the same key | foreground | per reference flow |
| support | Operate brokerage resources | required | Record measured or otherwise substantiated pools and actual supplier services | supporting | per reference flow |

Log the account, lot and offer checks in `qualify` and the offer versions and messages in `match`. These intermediate records carry work keys for attributing resources. Book the resources once in `support`. Transaction-specific payment and delivery documents remain audit evidence under `close`.

### Process: Verify accounts and offered site lot (`qualify`)

#### Inputs

##### Product flows

Use verified seller and Trade Partner account records, the site listing and lot evidence as information inputs. Record staff and platform activity supporting qualification, including unsuccessful cases.

### Process: Reconcile offer and seller acceptance (`match`)

#### Outputs

##### Product flows

Retain versioned offers, responses and cancellation or lapse records as intermediate evidence. Confirm the buyer's last offer and seller acceptance under the same case key before handing it to closure.

### Process: Reconcile collection, acceptance and commission (`close`)

#### Outputs

##### Product flows

###### Accepted wholesale brokerage order for reclaimed raised-floor service boxes (`accepted_order`)

The accepted and fulfilled brokerage episode produces one service unit. Preserve the order linkage across the signed or system-authenticated acceptance, collection and conformity record, and commission reconciliation.

- Selected flow: Accepted wholesale brokerage order for reclaimed raised-floor service boxes
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_order`
- Sources: `mi-marketplace-terms`; `mi-britmac-site-listing`
- Range: Defined reference count per completed eligible order
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: item
  - Basis: per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `mi-marketplace-terms`

### Process: Operate brokerage resources (`support`)

#### Inputs

##### Product flows

###### Operator office electricity (`office_electricity`)

Use one row per matched supply interface. Include metered workstation loads and the attributable share of common office loads within the same meter boundary. Verify the office country, grid or separate supply and voltage before selecting the inventory identity.

- Selected flow: Office electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable metered office electricity in MJ per reference flow from cp_office.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office`
- Sources: `ghg-product-standard-2011`

###### Operator-managed hosting electricity (`hosting_electricity`)

Apply to separately measured or disaggregated hosting electricity. Match the actual hosting interface. Reconcile ICT and facility overhead and retain the distinction between workload logs and meter evidence. Use the purchased service route where its verified inventory already covers this layer.

- Selected flow: Hosting facility electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable hosting electricity in MJ per reference flow from cp_host.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_host`
- Sources: `gsf-sci-1-1-0`; `ghg-product-standard-2011`

###### Purchased order application hosting (`purchased_hosting`)

Use when a matched hosting supplier provides the brokerage application as a discrete contracted service unit. Confirm the supplier's unit, boundary, included resources and attribution. When the supplier uses another unit, record its verified exchange and unit basis or disaggregate the attributable physical resources with evidence.

- Selected flow: Managed brokerage application hosting service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Attributable delivered hosting service units per reference flow from cp_supplier.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `gsf-sci-1-1-0`; `ghg-product-standard-2011`

###### Purchased order payment processing (`payment_processing`)

Use when the contracted provider supplies an identifiable count-based payment processing service for the order. Document covered processing, retries, refunds and settlement, provider unit and region. Distinguish third-party service activity from escrow balances, proceeds, fees and taxes. Where a different supplier unit applies, select its verified exchange and basis or represent each evidenced component separately.

- Selected flow: Electronic order payment processing service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Attributable delivered payment processing units per reference flow from cp_supplier.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `mi-marketplace-terms`; `ghg-product-standard-2011`

###### Manufacture of an operator laptop (`laptop_manufacture`)

Apply when an attributable operator-owned laptop serves the eligible brokerage work. Select the actual device configuration and include its attributable manufacture. Model any supplier-owned device through the matching service inventory if that inventory already includes its production.

- Selected flow: Portable laptop computer
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable configured net device mass per reference flow from cp_asset.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `gsf-sci-1-1-0`; `ghg-product-standard-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct_and_shared | brokerage resources | Directly assign measured resources where separable. For shared pools use a causal physical driver for the same site, period and technology, such as logged operator device time weighted by measured power for office loads, attributable usage and reservations for compute, or storage capacity-time for storage. Include other beneficiaries in pool totals and reconcile recorded idle, reserve and residual loads. Disclose unresolved allocation and material sensitivity to alternative drivers. | ghg-product-standard-2011; gsf-sci-1-1-0 |
| a_failed_work | incomplete episodes | Attach attributable revision, repeat offer, retry, dispute and closure work to the original order episode. Include attributable closed unsuccessful cases in the same eligible channel, service implementation and observation cohort with zero output. Preserve pending case work and follow pending cases to final disposition before claiming a complete cohort. Document unmatched or unassignable work and any related incompleteness. | mi-marketplace-terms; ghg-product-standard-2011 |
| a_distinct_services | exclusions and overlap | Assign only the brokerage share of shared platform and on-site work to the declared product. Segregate advertising, audits, freight, merchant services and unrelated channels. One accepted order and its settlement are one service. Monetary values and the material lot are commercial records without brokerage inventory quantities, allocation shares or avoided-material credits. | mi-marketplace-terms; ghg-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | close | accepted_order | order, listing, registration, collection and settlement ledger | pseudonymous case, seller and buyer keys; business and resale evidence; contract version and title/risk chain; site, lot, model, condition, quantity and accepted version; offer and status times; collection outcome, buyer acceptance and dispute result; merchant and broker payment roles, commission and actual settlement time | Cross-check eligible roles and the order event log against seller acceptance, buyer collection and conformity evidence and commission reconciliation. Store cancelled, expired, rejected, refunded, pending and superseded cases and their activity links. Check records under controlled access. | item | each episode and event | first eligible offer in observation interval, tracked through final disposition | marketplace, one UK collection site per case, business buyer and seller acceptance interfaces | per reference flow | dated terms, business and resale records, accepted order, buyer collection and conformity acknowledgement, commission reconciliation and exception history |
| cp_office | support | office_electricity | electricity meter and activity records | premises and supply interface; meter interval and kWh; submeter and common-boundary records; operator work tags and shared driver | Reconcile directly measured loads and allocations of the remaining measured pool once. Preserve the activity contributions from unsuccessful and revised episodes. | kWh | each measured interval and relevant workload block | matched service cohort and actual attributable preparatory and close work | actual office premises and metered supply | per reference flow | meter trace and calibration, work keys, common-pool reconciliation |
| cp_host | support | hosting_electricity | hosting and resource usage logs | actual site, power interface, meter kWh and period; provisioned and used compute; storage and backups; network resources; separately evidenced site overhead and responsibility | Reconcile disjoint metering and real resource use. When reporting ICT-only metering, use a measured same-site, same-period ratio of facility energy to ICT energy only if overhead is otherwise absent. Reconcile storage and retention scope and do not infer a meter reading from a workload count. | kWh | each matched meter and resource interval | provisioned shares and actual activity through closure and attributable record retention | actual region and operated or evidenced disaggregated hosting boundary | per reference flow | energy and usage records, region and overhead boundary, idle and shared-pool reconciliation |
| cp_supplier | support | purchased_hosting; payment_processing | supplier service and activity records | supplier, region, delivered unit and quantities by resource/action, period, linked order/workload, included physical layers, exclusions and uncertainty | Reconcile contracted service units and received activity records with supplier inventory, retaining attempts and reversals within the applicable provider scope. Detect and remove overlap with in-house or separately supplied layers. Add separate atomic rows for other verified service or physical exchanges if required. | item | each delivered unit or reporting interval | actual delivery and processing intervals for the selected episodes | each provider and operating region | per reference flow | contract, usage evidence, supplier inventory and boundary reconciliation |
| cp_asset | support | laptop_manufacture | asset configuration and use ledger | site and device configuration, actual net kg, documented service life, productive, reserved and other use, eligible work keys | Verify actual mass against device records or weighing without packaging. Attribute manufacture by linked device-use share and justified service life. Reconcile all device beneficiaries and record uncertainty. | kg | each hardware change and usage period | actual or justified projected device life and matched work periods | actual operator premises and equipment | per reference flow | asset record, mass evidence, workload and hardware lifetime reconciliation |
| cp_visit | support | broker-controlled visits | activity and travel records | trip purpose and case key, date, origin and destination, travel mode and distance, occupancy where applicable, who operated and paid, separate freight and audit scope | Reconcile appointment and journey evidence to the order episode and separate audit or freight movements. Select a distinct matching exchange and primary activity unit for each applicable mode. Declare whether actual broker visits occurred and disclose unverified coverage. | matched exchange unit | each journey | attributable work for the selected order cohort | actual journey geography | per reference flow | redacted visit records plus travel and invoice evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| shared_quantity | shared inventory | For each measured resource pool and matching interval multiply the total remaining after direct assignments by the eligible cohort's evidenced physical driver divided by the driver total for all beneficiaries. Add direct quantities once and track idle and unsupported residual separately. Keep exchanges separate by supply, site and unit. | cp_order; cp_office; cp_host; cp_supplier; cp_asset; cp_visit | attributable native quantity by exchange and cohort | ghg-product-standard-2011; gsf-sci-1-1-0 |
| energy_conversion | office_electricity; hosting_electricity | Convert attributable kWh using 3.6 MJ/kWh. If justified under cp_host, apply the same-site and same-period metered facility-to-ICT ratio to ICT electricity once before conversion. | cp_office; cp_host | MJ per reference flow after order normalization | gsf-sci-1-1-0 |
| asset_manufacture | laptop_manufacture | Multiply configured device mass by the measured or documented eligible device-use fraction of its lifetime allocation pool. Reconcile the total shares to the actual or projected lifetime, and apply no duplicate manufacture share from a linked supplier inventory. | cp_asset | attributed kg per reference flow after order normalization | gsf-sci-1-1-0 |
| accepted_order_normalization | all inventory rows | Select an episode cohort by first eligible offer in the observation interval and follow each eligible case to final disposition. Sum attributable exchange amounts for those cases, including failed cases and retry and closure work. Divide each sum by the positive count of distinct accepted order keys for that same cohort. An empty denominator or materially unresolved cohort produces no complete dataset. | cp_order; cp_office; cp_host; cp_supplier; cp_asset; cp_visit | native exchange quantity per reference flow | mi-marketplace-terms; ghg-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_eligible_order | accepted_order | Verify the business and resale scope independently of account registration. Reconcile the final lot and acceptance chain without exposing personal information, contracts or financial records in the dataset. | cp_order |
| dq_cohort | comparable orders | Disclose number of accepted and unsuccessful cases, open cases and handling, lot-size and condition distribution, site and ICT boundaries and known selection effects. Report material missing activity and uncertainty. | cp_order; cp_office; cp_host; cp_supplier; cp_asset; cp_visit |
| dq_shared_resources | supporting exchanges | State measured, supplier-backed and estimated layers separately. Reconcile each pool with supporting site and technology evidence, and disclose uncertainty from unmatched hardware, regions, allocation drivers or coverage. | cp_office; cp_host; cp_supplier; cp_asset; cp_visit |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_wholesale | scope | Confirm one UK business Site Seller, a verified business Trade Partner buying for resale, one eligible site lot and a direct seller-buyer sale. Verify the platform's fee and service role and absence of goods title or resale by the platform. Reject own-use, mixed-lot, retail, own-account and separately delivered marketing or transport cases from this scope. | unsd-cpc3-wholesale-intermediation-2025; mi-marketplace-terms; mi-trade-partner-faq; mi-britmac-site-listing |
| v_order_close | output | Verify the final seller-accepted order, buyer collection and conformity acceptance, reconciled commission and closed dispute status against the same key. Reject incomplete or reversed outputs. Deduplicate replacements and order revisions and keep unsuccessful work in the numerator. | mi-marketplace-terms; ghg-product-standard-2011 |
| v_inventory | inventory | Reconcile denominator and measured, supplier and allocated quantities to the same observation cohort. Check units, scope and region for each support exchange and prevent duplicate hosting or payment layers. Require direct evidence or explicit incompleteness for material missing quantities or geography. | ghg-product-standard-2011; gsf-sci-1-1-0 |
| v_no_goods_credit | downstream dataset | Verify that the inventory represents brokerage, with the physical hardware system and transport outside its scope. Count no material substitution or avoided disposal credit in the brokerage dataset. | mi-marketplace-terms; ghg-product-standard-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | One accepted wholesale brokerage service input for the matched declared route. Link the actual goods, logistics and other services independently. |
| allowed_use | Comparisons or upstream use with equivalent order acceptance, construction hardware scope, business roles, channel, cohort and geographic ICT and office boundaries. |
| excluded_use | Hardware manufacturing or reuse dataset, avoided-carbon assertion, logistics or inventory-holding wholesaler proxy, general retail or advertising proxy, or an average for the complete wholesale subclass |
| required_metadata | Functional unit and qualifying role/scope, count, inclusion criteria, actual lot/profile range, cohort dates, site/supplier geography, acceptance and settlement evidence, observation and retention windows, responsibility and inventory boundaries |
| required_quality_disclosure | Cohort counts and exclusions, material unresolved activity, resource coverage, uncertainty, allocation choice, cutoffs and comparison limitations |
| update_trigger | Change in terms, commission or title chain, order and settlement profile, lot or channel scope, cloud or other supplier geography, physical service boundary, or material workload and collection coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-wholesale-intermediation-2025 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 450–451; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=450 | CPC class and subclass identity and wholesale versus retail hierarchy |
| mi-marketplace-terms | standard | Material Index Marketplace Terms and Conditions, §§1, 3–6, 9–13, 17–18, accessed 2026-12-02; https://material-index.co.uk/terms-and-conditions | Primary agreement for eligibility, no intermediary title, seller acceptance, contract, escrow and fee, direct collection/title transfer, disputes and amendments. Verify current terms on the individual order. |
| mi-trade-partner-faq | handbook | Material Index Marketplace FAQ, site and stock items, ordering and Trade Partner registration, accessed 2026-12-02; https://material-index.co.uk/faq | Verified company accounts, Site Item access and offers, distinction from stock guest checkout |
| mi-trade-partner-sell | handbook | Material Index, Sell reclaimed and surplus building materials, accessed 2026-12-02; https://material-index.co.uk/sell | Trade Partner reseller role, buying from strip-out sites, fee upon ordering and separate listing activity |
| mi-britmac-site-listing | dataset | Material Index, Britmac Floor Box - 3 Compartment, Site Item listing, accessed 2026-12-02; https://material-index.co.uk/products/britmac-floor-box-3-4puhgi0p | Named reclaimed building hardware and offer channel. An individual completed order or empirical range requires separate primary records. |
| us-census-wholesale-brokers-2022 | official_guidance | U.S. Census Bureau, NAICS 2022, 425120 Wholesale Trade Agents and Brokers; https://www.census.gov/naics/?details=425120&input=425120&year=2022 | Corroborates commission and no-title brokerage distinction from own-account merchant trade |
| gsf-sci-1-1-0 | standard | Green Software Foundation, Software Carbon Intensity Specification, v1.1.0; https://sci.greensoftware.foundation/ | ICT software boundary, actual resource allocation, region, facility energy and equipment screening |
| ghg-product-standard-2011 | standard | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 7–9; https://ghgprotocol.org/product-standard | System boundary, data collection and allocation principles |
