---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-raw-agricultural-products-and-live-animals
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Spot wholesale auction intermediation for feeder cattle

## 1. Scope and Applicability

Apply to a commission-based spot wholesale auction of live feeder cattle physically received at one US public stockyard. The market agency sells one identifiable auction lot on behalf of the consignor to a verified commercial feeder or livestock trader. Verify from the consignment, ownership and sale records that the agency never takes title, title passes directly from the consignor to the buyer and the agency earns a selling commission. The service includes the market's ordinary receiving, temporary pen occupancy, weighing, bidding, on-site release and settlement work. Count the service only after the physical transfer and financial reconciliation both close. Sources `green-city-tariff-6` and `usda-ams-market-agency`.

Green City Livestock Marketing, LLC's filed Tariff No. 6 identifies its competitive auction for consigned livestock, distinguishes selling commission and yardage, and says that the consignor retains title until sale. The tariff defines the sale at bid acceptance except for conditions or failed proof of title. The regular-sale tariff applies commission tiers to the consignment and sets cattle yardage by head. Apply the actual terms and transaction records. Treat legal sale, physical handover and financial closure as distinct events. The USDA AMS and Missouri Department of Agriculture final report of 18 March 2026 documents actual feeder cattle sales at this auction. It reports 691 feeder cattle within 741 total receipts and publishes grouped head, weight and price rows. Receipts are head counts. The groups supply neither lot-level identities nor evidence of individual buyer receipt, ownership, settlement or resource use. The report also omits some sales under its reporting criteria. Use the primary lot records for each modeled service. Sources `green-city-tariff-6`, `green-city-final-20260318` and `usda-ams-market-agency`.

This scope is a narrower use of CPC 3.0 subclass 85511, whose heading in the explanatory notes sits within class 8551 for wholesale intermediation. Classify the actual activity from the consignor, buyer, agency and physical release records. Exclude commodity-contract and forward brokerage, including physically deliverable forward contracts, futures and derivatives. CPC 71522 covers commodity brokerage and financial derivatives other than options. Also exclude merchant trade where the operator takes title, retail sale, replacement or slaughter cattle, cattle production and feeding after handover, slaughter or meat processing, independently supplied transport, stockyard-only handling or storage, and stand-alone listing or online matching without receipt at the auction site. Sources `unsd-cpc3-auction-scope-2025`, `green-city-tariff-6` and `usda-ams-market-agency`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-raw-agricultural-products-and-live-animals |
| classification_refs | CPC 3.0 85511 (narrower scope) |
| covered_products | Commission-based spot wholesale auction of one traceable received feeder cattle lot for a consignor at a US public stockyard, with a commercial buyer, physical release and reconciled settlement |
| excluded_products | Forward and financial brokerage, title-taking, retail, other cattle categories, cattle production and slaughter, independently supplied livestock hauling, stand-alone stockyard services and offers without completed physical transfer and settlement |
| representative_product | Completed spot wholesale auction intermediation service for one feeder cattle lot |
| production_route | Consignment and physical receipt → holding and weighing → auction and accepted bid → documented buyer handover and financial reconciliation |
| market_state | One final eligible lot sold on commission, with verified direct sale, buyer handover, settled proceeds and resolved exceptions |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | The market agency's completed spot wholesale auction intermediation service for one feeder cattle lot of a consignor at a public stockyard. |
| How much | One final eligible auction lot counted once after physical handover and financial closure. |
| How well | Use the same receipt lineage, final lot and buyer across sale, authorization, actual release and settlement evidence. Verify commercial purpose, direct title transfer, the commission and separately itemized charges. |
| How long or cycle | From consignment intake and physical receipt through ordinary yard activity, auction and the later of physical handover or proceeds reconciliation and final exception disposition. Attribute demonstrably linked preparatory, repeat and closeout work. |
| reference_flow_link | `completed_auction` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed spot wholesale auction intermediation service for one feeder cattle lot |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Stockyard site and sale session or channel; consignor and verified commercial buyer roles; agency authority and title chain; category and feeder purpose; receipt and final lot keys and split or relisting lineage; head count along with weighing basis and pen occupation; sale and release times; evidence keys for commission and yardage and settlement; exceptions and closure cutoff; modeled resource boundaries and service cohort |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_closed_lot | reference product | Number of items | Item(s) | Count a unique final auction lot once after the eligibility, physical handover and settlement checks in cp_case. Use the same per reference flow basis for inventory. |
| retain_activity_basis | physical activity records | Number of animals, time, and separately measured mass | head, h, head·h, and original scale unit | Reconcile counts and occupancy to timestamped site records. Keep scale weights and quoted prices in their original units and retain any documented conversions and adjustments. Occupancy, weight and commercial values serve as activity or audit information. |
| electricity_conversion | site_electricity | Net calorific value | MJ | Use 1 kWh = 3.6 MJ for electricity. Preserve the meter boundary, voltage, electricity supply and time interval. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Live feeder cattle under the consignor's ownership are available at receipt at the declared public stockyard for spot sale on commission. |
| starting_condition_role | The receipt and custody events start the physical episode. The agency's demonstrably linked booking and administration belong to the same service when attributable. Track cattle through the operator's custody and buyer release as associated physical quantities. The consignor's goods supply remains in the product chain. |
| product_classification_scope | Spot wholesale auction intermediation of physically received and delivered live feeder cattle in the commission-selling role of a US public livestock market. |
| recursive_input_rule | Represent each actual in-scope utility, material or supplied support activity once. Use the supplier's verified delivered exchange or disaggregate the attributable physical inventory. Preserve the same site, period and responsibility boundary. |
| upstream_dataset_requirement | Match geography, technology, time and exchange basis to the actual supplier or physical flow. Match distinct routed wastes and treatment separately. Record material missing identities, factors, quantities, treatment and supplier coverage. |
| disclosure | Declare the site and stage boundaries, omitted or independently contracted activity, failed and open cases, utilities, pens and scales, handling and waste routes, resource coverage, allocation and uncertainty. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_custody | receiving through release | Include ordinary in-yard receiving, pen occupation, movement, weighing, auction support and buyer release for the covered route. Tie receipt and transfer to actual head records. Physical possession by the agent establishes custody for modeling. Verify ownership separately. Model off-site livestock haulage and stand-alone yard services under their actual providers and keep them outside the defined output. | green-city-tariff-6; usda-ams-market-agency |
| b_close | auction and settlement | Include lot registration, bids, accounts of sale, payment administration, corrections, reversals and release records attributable to the route. Maintain commissions, yardage, pass-through charges, proceeds and refunds in a financial reconciliation outside the physical inventory. Model evidenced resources of material purchased support once and distinguish them from the amounts paid or held. | green-city-tariff-6; usda-ams-market-agency; ghg-product-standard-2011 |
| b_site_resources | stockyard and support | Include attributable site utilities, scale and equipment use, occupied pen facilities, and observed operating materials. Record open or covered pen area and use when relevant to the measured resource or waste stream. Include documented management of manure and yard wastewater generated during the on-site episode as separate activities and screen other material site exchanges, including direct releases. Require site-specific measurement or applicable evidence for material releases and report gaps. Exclude upstream herd or feedlot impacts from the service inventory. | green-city-tariff-6; ghg-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| yard | Receipt, pens, weighing and release | required | Actual custody and handover for the declared service and attributable unsuccessful cases | Physical work and site operations | Recorded head per event, occupied intervals, scale use and delivered head by final lot |
| auction | Auction and settlement | required | Spot sale and attributable work under the agency mandate | Commission sale, records, buyer and consignor reconciliation and final service output | One completed final lot, with separate event and fee evidence |
| facilities | Stockyard resources and support | required | In-scope resource pools supporting the eligible route. Include each conditional exchange only when established. | Metered and evidenced site inputs, assets and managed residuals | Attributable physical quantities per reference flow |

### Process: Receipt, pens, weighing and release (`yard`)

Reconcile cattle receipt, yard occupancy, scale tickets and custody release through `cp_yard`. Link every received head to a documented sale, return, transfer or other final disposition, including each child lot. Track the live cattle in the custody ledger as the consignor's goods. Use case records for pen, scale and handling activity.

### Process: Auction and settlement (`auction`)

#### Outputs

##### Product flows

###### Completed auction intermediation service (`completed_auction`)

Use the final lot after the documented buyer release and settlement have both closed. Preserve the consignment, buyer and sale records that anchor the service.

- Selected flow: Completed spot wholesale auction intermediation service for one feeder cattle lot
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_case`
- Sources: `green-city-tariff-6`; `usda-ams-market-agency`

### Process: Stockyard resources and support (`facilities`)

#### Inputs

##### Product flows

###### Site electricity (`site_electricity`)

Match the actual supply to metered lighting, scale, auction equipment and administrative use. Use disjoint meter pools and include shared infrastructure serving several lots when attributable.

- Selected flow: Grid electricity at the stockyard
- Flow property / unit: Net calorific value / MJ
- Amount rule: Attributable site electricity converted from meter kWh per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ghg-product-standard-2011`

###### Municipal water (`municipal_water`)

Apply where the stockyard receives municipal water. Check supply-specific meters and the uses attributable to the site episode. If the site draws directly from another source, identify its own abstraction and treatment exchanges.

- Selected flow: Municipally supplied potable water
- Flow property / unit: Volume / m³
- Amount rule: Attributable metered municipal water per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ghg-product-standard-2011`

###### Natural gas at the stockyard (`site_natural_gas`)

Use only for an attributable, documented site supply. Establish the metered amount and actual heating-value basis. Account separately for material on-site releases from use.

- Selected flow: Piped natural gas at the stockyard
- Flow property / unit: Net calorific value / MJ
- Amount rule: Attributable delivered natural gas per reference flow from observed consumption and the documented net calorific value.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ghg-product-standard-2011`

###### On-site equipment diesel (`yard_diesel`)

Use only for recorded diesel consumption by the operator's in-scope yard equipment. Account separately for material on-site combustion releases.

- Selected flow: Diesel fuel for stockyard equipment
- Flow property / unit: Volume / L
- Amount rule: Attributable equipment diesel per reference flow based on documented actual consumption.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_materials`
- Sources: `ghg-product-standard-2011`

###### Grass hay supplied in the yard (`grass_hay`)

If grass hay was provided during the yard episode, check its identity and actual issued mass. The filed tariff lists hay as a charge type. It supplies no evidence of grass hay delivered to any given lot. Add each other proven feed or material separately when material.

- Selected flow: Grass hay
- Flow property / unit: Mass / kg
- Amount rule: Attributable grass hay issued during on-site holding in received condition per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_materials`
- Sources: `green-city-tariff-6`; `ghg-product-standard-2011`

#### Outputs

##### Waste flows

###### Collected cattle manure to treatment (`collected_manure`)

Use for collected solid cattle manure entering a documented waste route from the site. Verify actual mass in the recorded condition, routing and receiving party. Investigate separately any documented material recovery product or direct release with its own basis and classification.

- Selected flow: Collected solid cattle manure for waste treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable net collected manure mass at the documented waste handoff per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residuals`
- Sources: `ghg-product-standard-2011`

###### Collected yard wastewater to treatment (`yard_wastewater`)

Use for a separately evidenced yard wastewater stream collected for treatment. Determine the actual route and volume independently of the water input. Track direct discharge by pollutant and receiving compartment when applicable and material.

- Selected flow: Collected stockyard wastewater for treatment
- Flow property / unit: Volume / m³
- Amount rule: Attributable collected yard wastewater at the treatment interface per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residuals`
- Sources: `ghg-product-standard-2011`

For each actual and material additional exchange, add a separate inventory row, including relevant facility equipment and infrastructure, other operating materials such as evidenced bedding, purchased auction-system workload or waste treatment, or individual elementary releases. Verify the identity, responsibility, period and quantity before building a dataset.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct_then_driver | shared physical resources | Subdivide metered and recorded activity first. Use occupation over time for resources driven by holding, actual scale time or cycles for scale use, recorded task time or transaction workload for auction and office resources, and documented equipment use and life for material assets. Use a driver only when it explains the resource at the same site and interval, and include all beneficiaries in the driver total. Keep idle quantities in the pool when they support the site service. Document and reconcile residual and unassigned quantities. | green-city-tariff-6; ghg-product-standard-2011 |
| a_receipt_lineage | split, reoffered and unsuccessful lots | Follow each receipt through its final lineages. Allocate shared receipt work among all physical dispositions with an evidenced driver such as head handled or head-hours where causal. Only a distinct, fully closed, traceable final sale lot counts once. Retain attributable work for rejected, withdrawn, unsold, cancelled or reoffered cases in the eligible cohort's numerator and exclude unresolved or reversed orders from completed output. | usda-ams-market-agency; ghg-product-standard-2011 |
| a_fees | proceeds, charges and products | Record commission and appropriately classify each yardage, pass-through, refund or other fee line separately. If the commission is calculated once for a whole consignment, use the actual statement and fee basis to reconcile any lot splits. Prices, charges and cattle weights are neither environmental credits nor default substitutes for physical drivers. Match each separately modeled purchased service and waste treatment layer once. | green-city-tariff-6; usda-ams-market-agency; ghg-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_case | auction | lot closure and denominator | consignment, auction, release and settlement records | cohort, receipt and final lot IDs; lineage and head count; authority and title proof; buyer role and purpose; bid, release and reversal status and times; gross proceeds, fee lines, corrections, refunds, remittance and restrictions | Cross-match signed or auditable receipt, accepted bid, buyer delivery acknowledgement or actual authorized release record, sale account and proceeds ledger. Verify actual buyer payment and seller remittance or equivalent settlement evidence, and reconcile open balances or differences through final disposition. | Item(s) | every case and adjustment | first receipt to later of release or financial close, including subsequent reversals through declared cutoff | declared market, each covered sale session and linked settlement operation | per reference flow | matching redacted business-role, physical release, auction and paid or reconciled records |
| cp_yard | yard | receipt, weighing and occupancy | receiving, pen, scale and dispatch records | parent receipt, child lot and movement keys; head received and released or otherwise disposed; pen type and area and occupied intervals; scale tickets, actual and settlement weight basis; timestamps and operators | Reconcile head balances and recorded intervals by physical location. Preserve adjustments and exclude duplicate presence during transfers. Record weighing and pen activity separately. | head; h; head·h; scale ticket unit | every lot movement, weigh event and release | physical receipt to physical disposition and attributable yard work | actual pens, scales and site boundary | per reference flow | time-stamped pen and custody log, calibrated scale evidence, per-draft ticket and receipt/release reconciliation |
| cp_utilities | facilities | utilities and shared meter loads | meter, billing and activity records | utility interface, region, voltage where applicable, opening and closing reads, service dates, submeter and shared-scope topology, gas calorific basis, task or occupancy drivers | Reconcile matched meter and bill intervals. Subdivide direct uses and assign shared physical pools once using recorded activity. Retain separate utilities and unmatched uses. | kWh; m³; documented energy or gas volume unit | each matched meter interval | full matched resource intervals and closure activity | actual supply region, site and submeter boundaries | per reference flow | meter trace, supplier evidence, operator activity and pool reconciliation |
| cp_materials | facilities | materials, equipment and purchased support activity | issue, equipment and supplier records | actual type, quantity, condition and origin; purchases and issues; operating equipment time and task; service provider, covered resource layer and actual service units; asset attributes, life and use | Verify consumption or service delivery using matched logs and bills. Disaggregate fuels, feed, other materials, capital assets and support by actual scope, unit and geography. | source-specific physical unit or verified supplied service unit | each documented issue, equipment interval or supplier delivery | matched receipt, yard and administration episode and justified asset lifetime | operator site, equipment or verified support provider | per reference flow | stock and supplier records, delivery evidence and overlap reconciliation |
| cp_residuals | facilities | managed waste and on-site releases | transfer, treatment, meter or source-specific emission records | site and period, stream or substance identity, measured mass or volume, condition, outlet, recipient and fate; facility measurement or applicable evidence for direct releases | Verify weighed or metered quantities with destination and treatment records. Reconcile shared waste without counting both the contained amount and the treated stream. Separate observed direct releases from off-site treatment inventory. | kg; m³; matched source-specific release unit | each transfer or measured reporting interval | matched custody and utility intervals plus documented waste handoff | actual on-site source, outlet and downstream treatment interface | per reference flow | weight ticket or meter log, custody or treatment documentation and source-specific release basis |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| close_receipt | custody and lot closure | For each receipt, reconcile head received with all nonoverlapping physical dispositions. Assign split children stable final lot keys and verify independently their bids, actual handovers and cleared fees or proceeds. Distinguish relisting and superseding transactions from a new physical lot. Check each correction, return, cancelled sale and reversal through the declared cutoff. Count only final eligible closed lots. | cp_case; cp_yard | reconciled receipt lineage and count of distinct closed lots | green-city-tariff-6; usda-ams-market-agency |
| reconcile_proceeds | settlement audit | Reconcile independently evidenced gross sale amounts to proceeds paid or cleared to the consignor and each actual signed adjustment and deduction, including commission, yardage and separately justified pass-through items. Use the effective terms and the actual account-of-sale ledger. Trace charges spanning several lots to their consignment once without multiplying the commission threshold or charging rule by split count. | cp_case | auditable financial closure for a lot or its linked settlement batch | green-city-tariff-6; usda-ams-market-agency |
| allocate_site_resources | actual inventory resources | For each resource and matched interval, assign directly attributable amounts once, then apportion the remaining measured pool by the eligible activity share of the evidence-backed physical driver total for all beneficiaries. Identify unused and unsupported residual amounts and reconcile the pool to documented quantities. | cp_case; cp_yard; cp_utilities; cp_materials; cp_residuals | attributable physical quantities by flow and site | ghg-product-standard-2011 |
| normalize_auction | all inventory rows | Select the cohort by physical receipt during the declared window and follow its members through final disposition. For each exchange divide total attributable cohort quantity, including unsuccessful and repeat work, by the positive count of eligible completed lots from that cohort. Zero completed lots or materially incomplete closure or quantities prevent a complete foreground estimate. | cp_case; cp_yard; cp_utilities; cp_materials; cp_residuals | each attributable exchange amount per reference flow | usda-ams-market-agency; ghg-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_period | service output and exchanges | Disclose the observation period and cutoff, receipt and final lot counts, cohort restrictions, head-count and occupancy distributions, outcome coverage and lot or resource exclusions. Use case records for the service denominator. | cp_case; cp_yard |
| dq_site | physical exchanges | Report measured, supplier-reported and allocated evidence, missing resources and independently supplied layers. Identify the causal driver, site scope, supply region, unit, coverage and uncertainty for each material pool. | cp_utilities; cp_materials; cp_residuals |
| dq_disposition | closure and environmental handoff | Preserve auditable redacted evidence of matched custody, buyer transfer, remittance or reconciliation and charge separation. Distinguish covered site treatment interfaces and potential direct releases. Record gaps without assuming zero. | cp_case; cp_yard; cp_residuals |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_scope | service eligibility | Verify actual US market agency and commercial buyer roles, spot terms, eligible feeder cattle, physical intake at one stockyard and direct consignor-to-buyer title. Exclude cases outside the declared route even if they appear in a shared market report or tariff. | unsd-cpc3-auction-scope-2025; green-city-tariff-6; green-city-final-20260318; usda-ams-market-agency |
| v_complete | reference flow | Require a unique final lot and fully reconciled physical receipt lineage, matched auction result, actual handover and fee and proceeds closure. Ensure no unresolved condition, dispute, cancellation or reversal invalidates the output. An estimated lot count from market head, price or weight groups is invalid. | green-city-tariff-6; green-city-final-20260318; usda-ams-market-agency |
| v_resources | inventory amounts and allocation | Check causal drivers and aligned resource intervals. Verify measured units, single attribution and material scope of utilities, occupied site resources, purchased support, managed wastes and direct releases. Unverified material coverage makes the foreground incomplete. | ghg-product-standard-2011 |
| v_separation | system model | Link the service once. Keep cattle production and subsequent feeding, independent freight, slaughter and separately delivered services outside the service balance. Verify that financial amounts and pass-through goods do not enter physical inventory or generate credits. | green-city-tariff-6; usda-ams-market-agency; ghg-product-standard-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | One completed feeder cattle spot auction intermediation service at the declared stockyard. Link cattle production and logistics to the actual commodity chain separately. |
| allowed_use | Upstream use or comparison with equivalent lot closure, agency role, physical operations, measured site resource scope and cohort boundaries. |
| excluded_use | Standalone cattle, freight or stockyard-service inventory; financial brokerage; average for the complete wholesale subclass; sale-day receipt count proxy; emissions estimate based on cattle production or sale value. |
| required_metadata | Site, agent/consignor/buyer roles, actual transfer and settlement scope, cohort and date window, lot and occupancy distributions, resource boundaries, supply geography, and allocation method. |
| required_quality_disclosure | Material omissions, outcome and evidence coverage, unmatched meter periods, treatment and release boundaries, uncertainty and selected physical drivers. |
| update_trigger | Change to site or utility conditions, auction terms or role, closure evidence, operating activities, resource pool design or waste routing. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-auction-scope-2025 | official_guidance | UNSD CPC 3.0 Explanatory Notes, 30 June 2025, p. 450 (855/8551/85511) and p. 389 (71522). https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=450 | Heading for wholesale intermediation of raw agricultural products and live animals, and the distinct commodity brokerage subclass. The wholesale heading gives no individual route or lifecycle inventory design. |
| green-city-tariff-6 | official_guidance | Green City Livestock Marketing, LLC Tariff No. 6, effective 30 June 2025, as filed with USDA AMS. P. 1 Item I §§1–2, 5–6 and Item II §§1–2, p. 2 Item II §§4–6 and Item III §§2–3. https://www.ams.usda.gov/sites/default/files/2026-11/Green%20City%20Live_Redacted.pdf#page=1 | Commission and yardage distinction, special charge scope, operator-assigned pens, consignment title and sale conditions. Filed rates do not prove actual fees or physical activity in an individual transaction. |
| green-city-final-20260318 | dataset | USDA AMS and Missouri Department of Agriculture Livestock Weighted Average Report, Green City Livestock Auction, 18 March 2026, Final, report 1254. P. 1 auction receipts and feeder cattle rows, p. 2 feeder cattle continuation and reporting note. https://mymarketnews.ams.usda.gov/filerepo/sites/default/files/1254/2026-03-18/1311726/ams_1254_00150.pdf | Observed feeder cattle at a completed auction event, with receipts and price/weight aggregates. Lot settlement, buyer handover, counts of completed services and inventories require separate primary evidence. |
| usda-ams-market-agency | official_guidance | USDA AMS Market Agency Selling on Commission (SOC) or Stockyard Owner. Definition and headings on custodial accounts, remittance, scales, weighing and records. https://www.ams.usda.gov/rules-regulations/packers-and-stockyards-act/regulated-entities/market-agency | Market agency and stockyard roles, custodial separation, account-of-sale fields, scale tickets and actual ownership records. |
| ghg-product-standard-2011 | standard | WRI and WBCSD Product Life Cycle Accounting and Reporting Standard, chapters 7–9. https://ghgprotocol.org/product-standard | Boundary, foreground data quality and allocation principles. Provides no exchange quantities, allocation coefficients or emission factors for the case. |
