---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.foreign-exchange-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Retail travel-money exchange with staffed bureau collection

## 1. Scope and Applicability

This PCR covers a UK retail foreign-exchange operator taking an online order paid in GBP for physical travel banknotes in one foreign currency, preparing the notes and handing over the complete order at a staffed UK bureau. The operator is the seller responsible for fulfilling the exchange. Include resources from receipt of the eligible online order attempt to the evidenced handover and the operational support attributable to that service. Apply the method only when records can distinguish the qualifying route and separate any ancillary service. The UNSD subclass includes bureau foreign exchange generally. This PCR covers the specified prepaid and staffed collection route. `unsd-cpc3-71592`, `travelex-uk-online-terms`.

Travelex Foreign Coin Services Limited (UK company 02884875) reports actual sales of currency and related travel products and services through its bureau and ATM network in the year ended 31 December 2025. Its accounts describe foreign-exchange margin on currency sales and purchases, recognized at transaction settlement. The same entity's published online terms identify physical banknotes, online payment acceptance and staffed store collection as a distinct route. The accounts aggregate routes and products. The terms describe service conditions. Neither source provides a particular completed staffed collection, its resource quantities, or a per-order inventory. Establish these facts from linked foreground records for the study. `travelex-tfcs-accounts-2025`, `travelex-uk-online-terms`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.foreign-exchange-services |
| classification_refs | CPC 3.0 71592, Foreign exchange services (narrower scope). |
| covered_products | Prepaid GBP online retail purchase of physical travel banknotes in one foreign currency, collected from staff at a UK bureau |
| excluded_products | Walk-up or pay-on-collection exchange, buy-back, standalone banknote packing, orders for several foreign currencies, prepaid travel-card issuance or top-up, ATM collection, home delivery, separately supplied ancillary products, remittances, digital FX transfers, speculative FX trading and subsequent use of banknotes |
| representative_product | One online order in GBP by an adult UK-resident traveller for physical banknotes in one foreign currency, fully handed over at a staffed UK bureau after payment acceptance |
| production_route | Online order and payment acceptance → bureau preparation from banknote stock → staffed handover of the complete order |
| market_state | Prepaid physical foreign travel banknotes handed over at the declared UK bureau with completion recorded |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the retail conversion of GBP to physical travel banknotes in one foreign currency, including staffed UK bureau collection |
| How much | One distinct eligible paid order with complete evidenced handover |
| How well | Match the accepted GBP order and its one foreign currency to the complete handover recorded by the staffed bureau under the declared terms |
| How long or cycle | From receipt of the online order attempt for the scoped route to the evidenced complete handover. Close unsuccessful attempts separately for numerator accounting. |
| reference_flow_link | `collected_exchange` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed retail foreign banknote exchange with staffed bureau collection |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Seller and staffed bureau role; UK jurisdiction and applicable terms; travel purpose and adult UK-resident customer scope; online prepayment in GBP and one foreign currency; order and complete handover criteria; declared period and time zone; boundaries for sites and IT and for stock supply and ancillary services; treatment of abandoned or cancelled or returned orders; shared-resource and missing-data disclosures |

An item is one completed exchange service. Count neither individual notes nor GBP or foreign-currency units. A later separate buy-back is outside the route.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `order_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reconcile the order, accepted payment and full handover using cp_order. Deduplicate linked retries, corrections and partial releases, and assign the order to the period of complete handover in the declared time zone. |
| `electricity_basis` | electricity exchanges | Energy | kWh | Preserve the original physical meter quantity and meter hierarchy. Convert recorded MJ to kWh by dividing by 3.6 where necessary. Keep grid factors and supplier emissions estimates separate from measured electricity. |
| `note_stock_basis` | physical stock reconciliation | Number of notes | note | Reconcile actual note counts by currency, series or substrate where known, and stock condition. For applicable mass-based supply or freight data use measured mass or documented matching unit masses. Keep face values and FX rates as transaction attributes only. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The operator receives an online order attempt specifying a staffed UK bureau and the eligible GBP-for-single-foreign-currency banknote product. Actual stock supply enters through the declared receipt or recirculation gate. |
| starting_condition_role | Separates operator activity from customer-device use and travel, the issuer-side payment network, and unrelated upstream operations. It sets a physical gate for stock reconciliation. |
| product_classification_scope | UK online prepayment in GBP and full staffed handover of physical travel banknotes in one foreign currency |
| recursive_input_rule | Partition each owned or outsourced function by physical boundary. Link externally delivered attributable exchanges once. Reconcile internal stock transfers, packing and utilities with supplier inventories before adding them. |
| upstream_dataset_requirement | Match each actual grid, site supply, supplier configuration, material and treatment route. For note stock, match the issuing currency, series or substrate, stock condition, and the actual covered life-cycle stages. |
| disclosure | Declare the qualifying gate, site and time coverage, open-order treatment, physical stock provenance and routes, duplicated or missing coverage, and what is measured or estimated. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_service` | order intake and staffed fulfilment | Include operator-side order receipt, payment acceptance, bureau preparation, applicable eligibility checks, handover and attributable retries, cancellations, non-collections and reopening work up to final disposition before handover. The successful output ends at full handover. Keep later refunds, returns or buy-back service outside this route and disclose any material resource overlap. Retain operator-side payment interface resources and exclude the separate acquiring, payment clearing and issuer account service inventories. | `travelex-uk-online-terms`; `unsd-cpc3-71592` |
| `boundary_facility` | bureaux, online systems and contracted operations | Include measured attributable electricity, workspace operation, order systems, counter equipment, actual packaging and receipts, maintenance and material waste. Include order-platform hosting and physical stock handling or transport where used. Verify whether a bureau, landlord, IT or supply contract already covers these resources. Partition shared airport or other premises by actual use. | `ghgp-product-2011` |
| `boundary_stock` | physical banknotes and upstream supply | Reconcile new and recirculated notes, incoming supply, on-site transfers, withdrawals and physical handover from actual records. Screen attributable transport, sorting, storage and replacement supply as distinct components. Include documented material components once, by matching supplier coverage or by modelling only uncovered operations. Attribute upstream note manufacture or replacement using documented stock mix, lifetimes or replacement and matching currency-specific inventory; an ordinary recirculated note handover does not consume a newly manufactured note. Disclose every material gap. | `ecb-euro-banknote-pef-2023`; `ghgp-product-2011` |
| `boundary_money` | settlement and reporting | Use payment and handover statuses to confirm performance. Use GBP consideration, foreign-currency face value, rates, margins and fees for financial reconciliation only. Physical paper or polymer notes, packaging, fuel and electricity require their own supported physical quantities when included. The accounts' combined margin or commission records cannot quantify this route or its physical inventory. | `travelex-tfcs-accounts-2025`; `travelex-uk-online-terms` |

## 6. Process Inventory Structure

The cards specify individual exchanges for testing against the foreground records. Add each additional material verified exchange as its own row with observed units and evidence. Cover the actual bureau's lighting, workspace heating and cooling, equipment, water, packaging and treatment where attributable. Metered building electricity may already include electric heating, cooling and counter equipment. Separate any other heat supply, direct fuel, refrigerant emission, water input or waste stream supported by the actual operation. Account for outsourced handling or transport and replacement note supply through compatible disjoint inventories. Match paper and polymer stock separately where material and evidenced. Stock transfers within one inventory boundary are reconciliation entries. Exclude underlying foreign-currency financial positions from exchange quantities.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `online_order` | Operator online order and payment intake | required | Eligible route attempts reaching the operator's order system | order and acceptance foreground | per reference flow |
| `bureau_collection` | Bureau preparation and staffed handover | required | Physical banknotes prepared and collected through the staffed route, including attributable unsuccessful fulfilment work | fulfilment foreground | per reference flow |
| `stock_supply` | Banknote stock supply to bureau | conditional | Attributable physical stock distribution or replacement outside the already accounted bureau operations | stock supply linkage | per reference flow |

### Process: Operator online order and payment intake (`online_order`)

#### Inputs

##### Product flows

###### Electricity for internally operated order systems (`order_electricity`)

Include the attributable energy of order processing, payment interface and related work in directly metered or decomposed systems. Reconcile electricity included in an independently linked hosting inventory.

- Selected flow: Alternating current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Use disjoint direct and allocated site electricity through `cp_electricity`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_electricity`
- Sources: `ghgp-product-2011`

###### Hosted virtual server operation (`order_hosting`)

Include this exchange when the observed operator acquires virtual server capacity for covered online workloads and the supplier's linked inventory uses matching instance-hours. Confirm configuration, region and coverage of electricity, cooling, network and equipment.

- Selected flow: Hosted virtual server operation
- Flow property / unit: Service time / instance-hour
- Amount rule: Use provider-recorded instance-hours attributed through `cp_hosting`. Reconcile each covered resource before adding separate supplier or direct exchanges.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_hosting`
- Sources: `ghgp-product-2011`

### Process: Bureau preparation and staffed handover (`bureau_collection`)

#### Inputs

##### Product flows

###### Electricity at the staffed bureau (`bureau_electricity`)

Measure bureau lights, electric climate control, counter equipment and standby where included by its physical meter or documented shared building account. Match each supply location and voltage.

- Selected flow: Alternating current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Use the attributable reconciled consumption through `cp_electricity`. Count bureau submeters inside their parent meter once.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_electricity`
- Sources: `ghgp-product-2011`

###### Counter terminal manufacture share (`bureau_terminal`)

Link a matching upstream manufacture inventory where counter terminals are material and separately modelled. Attribute the actual installed device's service-life and physical-use share.

- Selected flow: Point-of-sale terminal
- Flow property / unit: Number of items / Item(s)
- Amount rule: Calculate the actual equipment's attributable manufacture from installed time, service life and physical-use share using `cp_terminal`. Verify supplier and premises coverage before adding the exchange.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_terminal`
- Sources: `ghgp-product-2011`

###### Paper envelope for foreign banknotes (`bureau_envelope`)

Include paper envelopes if actually consumed by the bureau while preparing eligible orders. Record the exact envelope construction, and separately account for any material other packaging.

- Selected flow: Paper envelope
- Flow property / unit: Mass / kg
- Amount rule: Measure net material use through `cp_envelope`. Include consumed envelopes attributed to void or cancelled work and account for unused returns to stock.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_envelope`
- Sources: `ghgp-product-2011`

###### Thermal receipt paper (`bureau_receipt_paper`)

Include this exchange when a thermal printer issues receipts at the bureau. An electronic receipt uses the included digital workflow and does not consume paper.

- Selected flow: Thermal receipt paper
- Flow property / unit: Mass / kg
- Amount rule: Use actual paper depletion and attributable print workload through `cp_receipt`, including qualifying void or reprint activity.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_receipt`
- Sources: `ghgp-product-2011`

#### Outputs

##### Product flows

###### Completed bureau foreign-exchange service (`collected_exchange`)

The entire prepaid banknote order is evidenced as handed over at the staffed bureau. The completion record links this service item to the corresponding order and accepted payment.

- Selected flow: Completed retail foreign banknote exchange with staffed bureau collection
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_order`
- Sources: `travelex-uk-online-terms`; `unsd-cpc3-71592`

##### Waste flows

###### Discarded paper note envelopes (`waste_envelope`)

Include the actual waste stream if paper note envelopes are discarded by the operator. Account for thermal receipt waste in its own exchange where present. Customer-managed disposal falls outside the gate.

- Selected flow: Waste paper envelopes
- Flow property / unit: Mass / kg
- Amount rule: Use measured attributable waste and receiving treatment through `cp_waste_envelope`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste_envelope`
- Sources: `ghgp-product-2011`

### Process: Banknote stock supply to bureau (`stock_supply`)

#### Inputs

##### Product flows

###### Outsourced road transport of banknote stock (`stock_road_transport`)

Use this exchange for an evidenced contracted road freight leg whose supplier inventory uses tonne-kilometres. Keep other modes and operator-owned transport exchanges separate. Reconcile the leg with any bundled supply inventory.

- Selected flow: Road freight transport
- Flow property / unit: Freight transport work / t·km
- Amount rule: Use the eligible allocated actual tonne-kilometres through `cp_road`. Include evidenced empty movement or other shared-trip burdens only under a compatible supplier model without adding them twice.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_road`
- Sources: `ecb-euro-banknote-pef-2023`; `ghgp-product-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_exclusive` | directly traceable service resources | Assign exclusive inputs and physical outputs directly. Split separately supplied ancillary services and other delivery channels by observed activities. Attribute resources of failed eligible attempts to their scoped service, without counting them as output. Include fulfilment support used by the scoped route even when provided under a separate supplier contract. | `travelex-uk-online-terms`; `ghgp-product-2011` |
| `allocate_shared` | shared premises, devices and order platform | Subdivide by meter or workload observation first. For common active loads use evidenced equipment activity time or compute use tied to resource demand. For common workspace baseline use serviced floor-area-hours only if comparable intensity and covered space are demonstrated. Allocate standby and reserved resources over their served activities or available capacity with a documented physical driver. Include all served channels in each pool denominator. Reconcile shares to the measured total and retain residuals. Order counts are a driver only after showing comparable activity per order across served routes, including their unsuccessful work. Reject allocation by money exchanged, rate, spread, revenue, or fee. | `ghgp-product-2011` |
| `allocate_stock` | shared sorting, storage, transport and replacement | For each scope-consistent stock pool use recorded physical workload, occupied capacity or mass and distance as appropriate. Document allocation across all served routes and keep the circulation and replacement attribution separate. Separate paid ancillary supply and separately modelled stock processes from the bureau's reference output. Where a material joint input lacks a defensible share, report coverage as incomplete. | `ecb-euro-banknote-pef-2023`; `ghgp-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order` | online_order; bureau_collection | collected_exchange | order_payment_handover_record | pseudonymous order and linked attempt IDs; channel; GBP payment acceptance and reversal status; foreign currency and banknote product; bureau and handover status; timestamps and time zone; split, cancellation, non-collection and ancillary-service flags | Join the operator's order, payment and bureau fulfilment records. Confirm the final operative complete handover and eligibility under the declared terms. Reconcile open orders and exceptions using protected records and retain only non-sensitive reporting fields. | Item(s) | each order attempt and handover | full study period with opening and closing cohort reconciliation | order platform and participating staffed UK bureaux | per reference flow | linked order, accepted payment and handover records; exception and timestamp reconciliation |
| `cp_electricity` | online_order; bureau_collection | order_electricity; bureau_electricity | meter_record | meter and parent meter; interval; kWh or convertible energy; grid region and voltage; service/activity use; baseline and standby; facility and provider coverage | Read meters, landlord metering evidence or reconciled supplier physical data. Assign disjoint direct and shared pools. Substantiate drivers with observation and verify total energy and residuals. | kWh | each meter interval | consistent study period with carry-over reconciliation | operator, bureau, building or decomposed service sites | per reference flow | readings, meter map and calibration evidence; service-use and supplier boundaries |
| `cp_hosting` | online_order | order_hosting | provider_usage_record | contracted configuration, region and unit; delivered and attributed instance time; active and reserve workloads; coverage of energy, equipment, cooling and network | Reconcile observed usage to invoices or provisioning records and inspect compatible supplier inventory boundaries before linking. | instance-hour | each use or provisioning interval | matching study period | actual provider deployment regions | per reference flow | provider usage, configuration and coverage records; attribution and overlap check |
| `cp_terminal` | bureau_collection | bureau_terminal | equipment_record | device type and installation period; evidenced service life; location; active and common capacity or hours; retained reserve; supplier inventory coverage | Reconcile the installed asset and service-life evidence with observed use. Distinguish separately modelled equipment from any included in a supplier inventory. | Item(s) | on installation, reassignment or retirement, with periodic use checks | study period and evidenced installed life | actual bureau and shared equipment serving it | per reference flow | asset register, configuration, life, allocation and compatible manufacture evidence |
| `cp_envelope` | bureau_collection | bureau_envelope | material_issue_record | actual envelope grade or configuration; issued and returned unused count; measured unit mass or net kg; usage class including void work | Reconcile used input to stocks and order preparation. Weigh documented items or use actual configuration-specific unit mass. | kg | each material issue or reconciled stock interval | matching study period | covered bureaux and supplier where relevant | per reference flow | purchase or issue logs, weighing and stock reconciliation |
| `cp_receipt` | bureau_collection | bureau_receipt_paper | material_usage_record | roll and grade; net material depletion; corresponding print workload by service, including reprints and voids; print versus electronic receipt | Reconcile physical paper depletion with applicable printer and site records. Weigh depleted material or verify equivalent manufacturer dimensions and grammage. | kg | each roll or reconciled stock interval | matching study period | printers serving included bureaux | per reference flow | printer records, mass evidence and depletion reconciliation |
| `cp_waste_envelope` | bureau_collection | waste_envelope | waste_transfer_record | paper envelope waste mass; recipient and treatment; operator waste and customer handover distinction; applicable fraction of shared stream | Weigh the identified material stream or reconcile documented composition and mass for a shared collection. Verify actual treatment scope. | kg | each waste transfer or reconciled interval | matching study period | included bureau waste and receiving treatment | per reference flow | waste transfer and mass records; verified stream and treatment boundary |
| `cp_stock` | stock_supply; bureau_collection | stock provenance and reconciliation | inventory_and_supplier_record | opening and closing note counts; receipts, releases, returns, losses and supplier handoffs; currency, series or substrate where known; new, circulated or retired state; mass if needed; attributable supplier activities and coverage | Reconcile stock by physical unit, remove internal transfer duplication and review consistent upstream coverage. Cross-check with delivery and retirement records. Assess material replacement burdens using relevant evidence for the actual stock and boundary. | note | each stock movement and reconciliation interval | matching study period with opening and closing balances | bureau stock and actual covered suppliers or transfer points | per reference flow | stock reconciliation, compatible supplier boundary and evidence for note condition and replacement |
| `cp_road` | stock_supply | stock_road_transport | freight_supplier_record | transport mode; tonne mass, distances, operating scope and load share; shipments and served routes; supplier treatment of empty movement and included facilities | Reconcile supplier transport activity with actual stock receipts at an aggregate study level. Match delivered freight and share within each trip or pool. Protect detailed operational records. | t·km | each applicable leg or provider activity interval | matching stock and study period | actual supplier legs serving included bureaux | per reference flow | compatible freight inventory, dispatch reconciliation and disjoint boundary proof |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `completed_orders` | collected_exchange | N = count of distinct eligible GBP-prepaid single-foreign-currency banknote orders with a recorded complete handover at a staffed bureau in the declared period. Deduplicate attempts and split handovers. Pre-handover cancellation, refund without completion and non-collection yield zero output. A later separate return or buy-back yields no additional output and does not itself erase an evidenced handover. | cp_order | N (Item(s)) | `travelex-uk-online-terms` |
| `allocate_pool` | shared resources and logistics | Attributed period quantity = exclusive covered quantity + sum of each disjoint shared pool quantity × its covered physically evidenced driver share. The driver share is covered use divided by all use of that pool over the same interval and configuration. Use compatible units and a positive pool denominator. Reconcile attributed and residual amounts to the observed pool. | cp_electricity; cp_hosting; cp_terminal; cp_envelope; cp_receipt; cp_waste_envelope; cp_stock; cp_road | attributable period quantity of each exchange | `ghgp-product-2011` |
| `terminal_share` | bureau_terminal | Period devices attributed = sum of each covered device count × its installed portion of the observed period divided by the evidenced service life × its applicable physical-use share. Use the same time unit for period and life. Check each device's lifetime fractions and avoid duplicate equipment coverage. | cp_terminal | attributable period manufacture quantity (Item(s)) | `ghgp-product-2011` |
| `stock_freight` | stock_road_transport | Allocated tonne-kilometres = sum of eligible load tonnes × actual distance for each consistent leg or an equivalent verified supplier allocation. Use actual mass and transport evidence. Reconcile shared vehicle or facility coverage against the selected supplier inventory. | cp_stock; cp_road | attributable freight work (t·km) | `ecb-euro-banknote-pef-2023`; `ghgp-product-2011` |
| `normalize_period` | all inventory rows | Divide each attributable exchange's period quantity by N. Align order, resource and stock windows. Include attributable resources of unsuccessful orders and standby supporting the scoped route. Use reconciled carry-in and carry-out workload for cross-period orders or use complete matched cohorts. When N is zero or material timing attribution remains unresolved, disclose supported resource totals and leave the intensity undefined. | cp_order; cp_electricity; cp_hosting; cp_terminal; cp_envelope; cp_receipt; cp_waste_envelope; cp_stock; cp_road | physical exchange quantity per reference flow | `travelex-uk-online-terms`; `ghgp-product-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_completion` | counts and service scope | Reconcile order, payment, handover, exclusions and incomplete cohorts. Report included sites, observed period, completed counts and aggregate exception categories. Avoid exposing customer identifiers, payment identifiers, or confidential stock movement details. | cp_order and protected audit records |
| `quality_coverage` | physical inventory | Declare observed, estimated and missing components, uptime, throughput mix, cash stock route, supplier boundaries, physical allocation drivers, material gaps and exceptions. Verify whether apparently absent flows were checked and distinguish evidence-backed absence from missing observations. | meter, procurement, asset, stock, freight and waste records |
| `quality_comparison` | route datasets and downstream comparison | Compare only like-for-like staffed routes with compatible service gate, payment and currencies, time and site coverage, stock supply, failed-workload treatment and shared-resource rules. Test sensitivity to allocation or throughput assumptions when these materially affect results. | reported qualifiers, reconciliation, robust alternative drivers and observed volume |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_eligible` | completed exchange | Require the Section 3 qualifiers and one reference item. Require a linked accepted GBP payment and complete staffed handover for each distinct qualifying order. Reject currency amounts, individual note count, order confirmation alone and excluded channels from the reference count. | `unsd-cpc3-71592`; `travelex-uk-online-terms` |
| `validate_period` | intensity and allocation | Check that the numerator and positive N cover matched service and time boundaries with carry-over, relevant failed workload and standby included. Reconcile each direct and shared physical resource pool, its full driver denominator and residuals. Refuse a complete per-order result when a material pool or period remains unresolved. | `ghgp-product-2011` |
| `validate_physical` | banknotes, equipment and site resources | Check that monetary positions are transaction metadata, not physical inventory. Reconcile new and recirculated stock with actual stock movements, matching currency and physical supply evidence, and a single inclusion of each handling, transport or replacement stage. Require actual quantities, flow identities and compatible inventories for material exchanges. Keep unsupported zeros, overlap and missing upstream data explicit. | `travelex-tfcs-accounts-2025`; `ecb-euro-banknote-pef-2023`; `ghgp-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Retail foreign-exchange operator foreground per completed prepaid staffed-bureau collection of physical travel banknotes |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Use as a scoped operator service input with matching payment and handover gate, or to compare otherwise comparable staffed collection routes |
| excluded_use | Entire corporate or banking footprint, full cash cycle, ATM or delivery channel, currency-unit footprint, travel-card or payment-processing service, customer travel, speculative FX, or a regulatory or service approval |
| required_metadata | Section 3 qualifiers and observed order cohort, operating locations and period, attributed resource and supplier scope, stock provenance and handling boundary, and linked background coverage |
| required_quality_disclosure | Direct and modelled coverage, basis of stock treatment, throughput and exception mix, allocation and residuals, material gaps, overlap checks and any sensitivity results |
| update_trigger | Material change in order or collection channel, duration or workload, sites or energy supply, IT provision, stock supply or replenishment, or a consequential change in evidence or allocation |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-71592` | official_guidance | UN Statistics Division, CPC Version 3.0, subclass 71592 and its explanatory note. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/71592 | Bureau currency exchange is included in the subclass. The chosen prepaid staffed route is one subset. |
| `travelex-tfcs-accounts-2025` | literature | Travelex Foreign Coin Services Limited (02884875), Strategic report and audited financial statements for the year ended 31 December 2025, filed 17 August 2026. Printed p. 1, Principal activities and Review of business (PDF p. 4), and printed p. 20, Revenue recognition (PDF p. 23). https://find-and-update.company-information.service.gov.uk/company/02884875/filing-history/MzUzODUwNDE3OWFkaXF6a2N4/document | Actual bureau and ATM sales in the reporting year and the accounting treatment of foreign-exchange margin and commissions. Aggregate reporting supplies neither a staffed-order record nor physical intensities. |
| `travelex-uk-online-terms` | literature | Travelex Foreign Coin Services Limited, Travelex Online Services Terms and Conditions, updated 22 June 2022, §§1.1, 3, 4.1–4.11 and 7. https://www.travelex.co.uk/legal/terms-and-conditions | Same legal operator and route conditions for online banknote orders, accepted payment and a staffed handover. Separate pay-on-collection, ATM, delivery, prepaid card and related services. No unit-level completed exchange or generic price/fee is inferred. |
| `ecb-euro-banknote-pef-2023` | literature | European Central Bank, Product Environmental Footprint study of euro banknotes as a payment instrument, December 2023, §§2, 3.1–3.4 and 4.3. https://www.ecb.europa.eu/press/pubbydate/2023/html/ecb.pefreport202312~81e945e7aa.en.html | Physical distinctions among production, transport and circulation, recirculation and replacement. Its 2019 euro-area cash-cycle results and denominators do not supply this UK exchange route's per-order data. |
| `ghgp-product-2011` | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9. https://ghgprotocol.org/product-standard | Boundary, activity data, data quality and allocation principles. Applied here to the banknote exchange service using actual site, supplier and order records. |
