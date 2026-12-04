---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.footwear-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract adhesive assembly of adult casual shoes

## 1. Scope and Applicability

Apply this rule to fee-based assembly of one specified style of new, nonprotective adult casual shoe on a fixed factory line. The provider receives customer-owned finished textile uppers with their interior components fitted and preformed, bond-ready rubber outsoles. The provider applies a water-based polyurethane footwear adhesive, joins and presses the components, allows the bond to set and releases accepted left–right pairs. Customer title to the components and shoes continues through documented release to the customer or its designated receiver. Confirm the fee, title and custody from the agreement and the batch records. Procurement of adhesive by the provider does not transfer title to the customer components or the resulting shoes.

The CPC 3.0 subclass 88233 covers footwear manufacturing services under the Division 88 ownership and fee conditions. The chosen assembly route is one subset. Leather tanning services (88231), separate manufacture of shoe parts, own-account footwear goods (group 293 for the scoped construction) and used-shoe repair (87210) have distinct scopes. Parts of footwear as goods are classified separately in group 296. Exclude direct sole injection, vulcanization during assembly, stitched or welted sole attachment, solvent-based bonding, in-factory chemical pretreatment, orthopedic, protective and sports footwear, separate retail packing, external transport, use, repair and end of life.

Article 2 of Commission Decision (EU) 2016/1349 separates the upper, outsole and final assembly in the EU Ecolabel product scope, which also includes final product packaging. This service ends at accepted factory release before any separate retail packing. The Article 2 terminology and Annex evidence categories help specify data collection. Acceptance against a buyer's release specification provides evidence of service completion only. Safety performance, durability in use, restricted-substance compliance, and EU Ecolabel qualification require their own evidence.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.footwear-manufacturing-services |
| classification_refs | CPC 3.0 Footwear manufacturing services, narrower assembly route under subclass 88233 |
| covered_products | Fee-based water-based polyurethane adhesive assembly of new adult nonprotective casual shoes from customer-owned finished textile uppers and preformed rubber outsoles |
| excluded_products | Separate component production, own-account goods, used-shoe repair, other bonding or sole-forming routes, specialized footwear and separate packing or downstream activity |
| representative_product | Contract assembly service for one accepted matching pair |
| production_route | Receive and match components, fit on lasts, apply the approved water-based adhesive, dry or reactivate as specified for that formulation, mate and press, set, inspect, match and release |
| market_state | Unpacked accepted matching pair at the factory gate under continued customer title with a documented service fee and release |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Assemble, inspect and release customer-owned casual shoes by adhesively attaching preformed rubber outsoles to finished textile uppers |
| How much | Service for one unique accepted pair comprising one left and one right shoe of the same approved style, size, width and colourway |
| How well | Both shoes and their matching satisfy the order's documented bond, assembly, appearance and identification release checks, including the specified sample disposition where applicable |
| How long or cycle | A matched site, line, style and order cohort over the declared reporting period through recorded release and closure of related stock, rework and reject dispositions |
| reference_flow_link | `footwear_assembly_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract adhesive assembly service for adult casual shoes |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | customer title and service fee; fixed site and line; order and reporting period; declared style and matching criteria; finished upper and preformed outsole specifications and batch IDs; adhesive specification; process and release records; accepted pair count; custody and residual routes; allocation and utility coverage |

One item of the declared service corresponds to the assembly and release of one accepted pair. The customer-owned shoes returned in custody are tracked as a separate physical transfer. The pair count measures completion of the service.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_pair_basis` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count unique paired release records or reconciled traceable lot-pair counts. Match left and right at the declared style, size, width and colourway. Record substitutions, pair breaks and re-pairing by original shoe or controlled lot and side. Exclude single shoes, unmatched stock, duplicate releases, retained or destroyed samples, rejects and holds. |
| `matched_service_denominator` | all inventory rows | Number of items | Item(s) | Divide attributable exchange totals by accepted pairs in the same cohort. Keep footwear count and net footwear mass as separate measurements. Use actual count and mass records for the same lot and item configuration, with tare excluded. |
| `energy_conversion` | metered electricity | Energy `f6811440-ee37-11de-8a39-0800200c9a66` | kWh | Preserve actual meter readings in kWh and convert to MJ by multiplying by 3.6 when needed. Record line and support loads once across the same metered footprint. |
| `adhesive_basis` | adhesive, residues and volatiles | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Track the adhesive as supplied and actual wet product used separately from solids remaining in the bond. Use lot-specific composition, net weighed issues and returns. Record waste and evaporated water or organic constituents at the applicable measured state and report the unresolved difference. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Customer-owned finished textile uppers with fitted interior components and preformed ready-to-bond rubber outsoles received in identifiable matching lots at the provider site's custody interface |
| starting_condition_role | Custody receipt of prepared components and entry to assembly service foreground |
| product_classification_scope | Fee-based manufacture on customer-owned physical inputs with continuing customer title to the assembled shoes |
| recursive_input_rule | Track the physical components and footwear custody movements separately from the service; keep in-plant staging, transfers and authorized rework internal and avoid linking the service to itself. |
| upstream_dataset_requirement | Link actual provider-supplied utilities, assembly materials and attributable external residue treatment. Supply the customer with the component custody inventory and measured losses for one upstream linkage in a separate footwear goods model. |
| disclosure | Record contract roles, start and release gates, metered utility coverage, treatment responsibility, customer material linkage and the location of any separately modelled packing and downstream activities. |

### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `scope_ownership` | contract eligibility | Verify ownership of finished uppers, outsoles and shoes through the factory release and separately identify the service fee. Verify the site, line, component condition and adhesive route. | `unsd-cpc-3-2025`, `eu-footwear-decision-2016`, `jrc-footwear-background-2013` |
| `scope_related_activities` | related services and goods | Assess own-account footwear goods, standalone component manufacture, tanning and used-footwear repair under their distinct scopes. A custody transfer of customer goods retains the physical classification of the article while the fee-based assembly remains the service. | `unsd-cpc-3-2025`, `unsd-cpc-footwear-goods-2025` |
| `scope_assembly_gate` | provider foreground | Include component receipt verification, staging and matching, lasting support, adhesive application, necessary drying or activation, pressing, setting, quality checks and documented gate release. Include attributable starts, waiting and setting loads, cleaning, rework and reject handling. Record actual steps from site logs and distinguish them from the external manufacture or pretreatment of components. | `eu-footwear-decision-2016`, `jrc-footwear-background-2013` |
| `scope_linkage` | physical transfers and supply burdens | Account for the provider's supplies and residue handling. Retain the quantities of received and returned customer materials and tags for title and custody. Attribute owner-side upstream component production once in any integrated product system, including extra components consumed through the provider's losses. Keep the physical return as a separate custody record. | `unsd-cpc-3-2025`, `jrc-footwear-background-2013` |
| `scope_emissions` | adhesive drying and cleaning | Identify any actual volatile organic constituents from formulation and usage evidence, and record their actual route and release evidence. Distinguish ventilation exhaust from captured residues, wastewater sent to treatment and any direct discharge. Use adhesive_vapour_load for evidenced adhesive carrier water reaching outdoor air. Water-based adhesive can contain organic constituents. No generic solvent or release factor applies. | `eu-footwear-decision-2016`, `jrc-footwear-background-2013` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `bond_press_release` | Textile-upper and rubber-outsole bonding, inspection and release | `required` | Every scoped order on the declared line | Provider foreground including attributable ancillary operations and release | 1 Item(s) of the assembly service |

Use separate exchange records for additional actual materials or residues, including, where present, each adhesive additive and each identified elementary release. Report evidence for a confirmed absence separately from missing data. Each flow's evidence below must be collected for the matched cohort in section 8. Material issue, custody and disposition records support the method before native exchange identities are assigned.

### Process: Textile-upper and rubber-outsole bonding, inspection and release (`bond_press_release`)

#### Inputs

##### Product flows

###### Finished textile shoe upper (`textile_upper_input`)

Record net mass, count by side, size and lot of finished uppers issued to the cohort. Reconcile the receipt, stock, return and rejection records to capture every customer-owned upper used or lost.

- Selected flow: Finished textile shoe upper
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted pairs
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `eu-footwear-decision-2016`

###### Preformed bond-ready rubber outsole (`rubber_outsole_input`)

Record net mass, count by side, size and lot of issued outsoles. Confirm the received bonding-surface specification and reconcile unused and lost pieces.

- Selected flow: Preformed bond-ready rubber outsole
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted pairs
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `eu-footwear-decision-2016`

###### Water-based polyurethane footwear adhesive (`aqueous_pu_adhesive`)

Record lot-specific mass as supplied under the approved bond specification. Use net container weights or calibrated dispensing and account for reusable returns, staged stock and purge.

- Selected flow: Water-based polyurethane footwear adhesive
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted pairs
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-footwear-decision-2016`, `jrc-footwear-background-2013`

###### Low-voltage electricity (`assembly_electricity`)

Read coverage-verified line meters and allocate measured support loads for ventilation and any onsite compressed air. Include actual equipment use, starts, attributable idle demand and cleaning. Avoid repeating any load contained in a parent reading.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable cohort total divided by accepted pairs
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-footwear-decision-2016`, `jrc-footwear-background-2013`

###### Municipal water for adhesive applicator cleaning (`cleaning_water`)

Use this exchange only where the declared site uses municipal water for wet applicator cleaning. Measure actual fresh water drawn by dedicated meter or calibrated container, tracking recirculation as an internal transfer.

- Selected flow: Municipal water for adhesive applicator cleaning
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort total divided by accepted pairs
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-footwear-decision-2016`, `jrc-footwear-background-2013`

###### Disposable cotton cleaning wipe (`cotton_wipe_input`)

If the line uses disposable cotton wipes to remove wet adhesive, weigh clean issued wipes and reconcile unused returns. Record other wipe materials separately if used.

- Selected flow: Disposable cotton cleaning wipe
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted pairs
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-footwear-decision-2016`, `jrc-footwear-background-2013`

#### Outputs

##### Product flows

###### Contract adhesive assembly service for adult casual shoes (`footwear_assembly_service`)

A unique accepted left–right pair at documented factory release completes one item of the service.

- Selected flow: Contract adhesive assembly service for adult casual shoes
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `eu-footwear-decision-2016`

###### Released adult casual footwear pair (`accepted_footwear_return`)

Reconcile the customer's accepted shoe handoff against the released pair records. Weigh net unpacked shoes on the cohort basis and declare any matched, representative sampling and uncertainty.

- Selected flow: Released adult casual footwear pair
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted pairs
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `eu-footwear-decision-2016`

###### Unused finished textile shoe upper (`unused_upper_return`)

Record lot and side, net weight and custody handoff for unused uppers returned to the customer. Closing stock awaiting future use stays in inventory until actual disposition.

- Selected flow: Unused finished textile shoe upper
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted pairs
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `eu-footwear-decision-2016`

###### Unused preformed rubber outsole (`unused_outsole_return`)

Record lot and side, net weight and custody handoff for unused outsoles returned to the customer. Reconcile stock and exclude components undergoing in-line rework.

- Selected flow: Unused preformed rubber outsole
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted pairs
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `eu-footwear-decision-2016`

##### Waste flows

###### Discarded textile shoe upper (`scrapped_upper`)

Weigh unbonded uppers written off to actual waste handling, separately recording count, lot, reject cause and destination. Record a return under customer custody separately if the part leaves as a return.

- Selected flow: Discarded textile shoe upper
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted pairs
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `eu-footwear-decision-2016`

###### Discarded rubber outsole (`scrapped_outsole`)

Weigh unbonded outsoles written off to actual waste handling, with counts, lot and destination. Keep separately dispositioned components out of the bonded reject stream.

- Selected flow: Discarded rubber outsole
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted pairs
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `eu-footwear-decision-2016`

###### Discarded bonded casual shoe (`scrapped_bonded_shoe`)

Track discarded bonded shoes by reason and actual disposition, including any destructive test samples discarded. Weigh them as complete rejects when they leave together. Keep held or returned rejects in their own custody state.

- Selected flow: Discarded bonded casual shoe
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted pairs
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-footwear-decision-2016`, `jrc-footwear-background-2013`

###### Collected water-based polyurethane adhesive residue (`bulk_adhesive_residue`)

Weigh separately collected unusable adhesive from dispensing and cleanup. Identify wet or cured state and actual treatment. Avoid including residue managed with wipes or in washwater again.

- Selected flow: Collected water-based polyurethane adhesive residue
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted pairs
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-footwear-decision-2016`, `jrc-footwear-background-2013`

###### Cotton wipe contaminated with polyurethane adhesive (`contaminated_cotton_wipe`)

When used, weigh the used wipes sent to actual treatment. Retain clean wipe mass and contamination evidence for the adhesive balance, and count treatment of the combined residue once.

- Selected flow: Cotton wipe contaminated with polyurethane adhesive
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total divided by accepted pairs
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-footwear-decision-2016`, `jrc-footwear-background-2013`

###### Adhesive-bearing applicator washwater for treatment (`aqueous_cleaning_effluent`)

Record measured wastewater routed to a sewer or treatment provider if wet cleaning generates it. Retain actual receiving path and validated concentration or composition where needed. This row represents a treatment transfer.

- Selected flow: Adhesive-bearing applicator washwater for treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort total divided by accepted pairs
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-footwear-decision-2016`, `jrc-footwear-background-2013`

##### Elementary flows

###### Adhesive carrier water vapour to outdoor air (`adhesive_carrier_water_vapour`)

Include material carrier-water release from actual aqueous polyurethane adhesive drying or activation when outdoor delivery is evidenced. Account separately for water retained in film or substrates, recovered as condensate, or sent with waste and wastewater.

- Selected flow: Water vapour to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable net outdoor adhesive carrier-water mass in kg by the matched cohort's positive number of first-accepted pairs.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `adhesive_carrier_water_release`
- Sources: `covestro-dispercoll-u2710`; `jrc-footwear-background-2013`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_measured_loads` | shared line and supports | Subdivide and assign order-level readings before allocating shared electricity. Reconcile interval submeter reads to their parent, then allocate measured shared loads using the actual load and time or independent compressed-air draw at comparable supply conditions. For ventilation, use evidenced station airflow and occupied operating time where applicable. Use time alone only when loads are demonstrated comparable and report sensitivity. | `jrc-footwear-background-2013` |
| `allocate_failed_runs` | setup, rework and failed releases | Assign setup, interruptions, waiting and cleaning to the order or eligible line cohort causing the load. Include repeat handling and incremental adhesive and energy. Track pairs and component movements through rework and count their final accepted release only once. Retain failed lots in the matched order or justify assignment to a production pool serving the same scoped style. Report any unsupported assignment or zero-acceptance cohort as unresolved. | `eu-footwear-decision-2016`, `jrc-footwear-background-2013` |
| `allocate_custody_and_residues` | service, materials and treatment | Attribute the service to the reference output and assign no co-product credit to customer-owned shoes or unused components. Record returned rejects with the actual owner transfer and purpose. For residues sent to treatment, follow actual route and documented responsibility and count the burdens once. Require a separately justified multi-output model if a real saleable co-product arises. Do not allocate by the fee or value of the shoes. | `unsd-cpc-3-2025`, `jrc-footwear-background-2013` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Maintain the following ledgers independently of any verified native flow linkage. Align times, order identifiers and opening and closing cutoffs across ledgers. Retain readings, calibration or sampling records, meter coverage, assumptions and uncertainty. Accept only a cohort with a traceable positive release count for normalized results.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ownership_and_release` | `bond_press_release` | Customer custody and accepted service output | Contract, custody, pairing and inspection ledger | Fee and ownership terms; site and line ID; order and component lot IDs; shoe or controlled lot ID and side; style, size, width and colourway; inspection and release status; disposition | Keep fee and ownership terms, custody receipts, site and line ID, approved bill of materials and bonding specification, order and component lot IDs, completed shoe side and pair records, inspection method and acceptance criteria, test results and sampling plan, exceptions, and signed release or eligible electronic confirmation. Track each shoe or controlled lot by side and style, size, width and colourway. Separately keep hold, re-pairing, sample, rejection and custody-return records. | Item(s) of service per accepted matching pair; individual shoe counts for custody | Each agreement and lot at receipt, inspection and release on the declared line | Reporting period and cohort from receipt through signed release and related disposition closure | Declared fixed assembly line and its receipt, inspection and release points | Match left and right shoes by the approved criteria and record one service item per unique released pair. Keep hold, sample, rejection and custody-return records separate. Reconcile re-pairing without recounting either shoe. | Contract and custody receipts, approved bill of materials and bonding specification, documented inspection and sampling results, and signed or eligible electronic release |
| `component_and_process_balance` | `bond_press_release` | Customer component custody, work in process and final disposition | Material movements, calibrated weighings and piece-count ledger | Part, side, specification and lot ID; opening and closing work in process; receipt and issue counts; in-process movements; net mass; disposition and sample custody | Record opening work in process, receipts, issues by side and design, in-process transfers, accepted shoe mass and counts, unpaired items, samples, rejects, recovered or returned stock, and closing work in process. Use calibrated mass data and count records matched to the component configuration. Keep balances for uppers and outsoles individually and preserve origin when re-pairing. For any retained reject sample, record its continuing custody. | pieces by part and side; kg net mass | Each issued lot, run, rework cycle and final disposition | Matched cohort from opening stock through final disposition and closing stock | Declared line and its component stock, in-process transfer and final disposition points | Balance uppers and outsoles separately by lot, side and configuration. Keep net mass and count as separate measurements. Record each destination once and track retained samples as stock. | Calibrated scale records, lot movement and count records, re-pairing trace and retained sample custody evidence |
| `adhesive_and_waste` | `bond_press_release` | Adhesive use, constituent releases and residue disposition | Formulation, stock, usage, outlet measurement and residue ledger | Formulation and delivery lot; composition and solids data; net issue and return; applied amount and stock change; residue mass and state; liquid volume and composition; measured or balanced release; treatment destination | Record the formulation identifier, supplier safety and technical data and any supplementary composition evidence, net container weighings or dispenser readings, stock change, product solids, applied amount, returns, captured waste, contaminants and actual treatment receipts. Weigh residues at their recorded wet or cured state. Track any measured liquid stream by volume and composition and confirm the receiving route. Use matched outlet measurements or a justified constituent balance for actual air emissions, with the boundary, measurement coverage, and uncertainty recorded. | kg net mass by recorded state and constituent; m3 for measured liquids; composition on the documented basis | Each adhesive delivery lot, setup, application run, cleaning event and residue dispatch | Matched cohort covering opening and closing stock, delivery, use, cleaning and residue or release records | Declared line, associated adhesive use and cleaning points, and the residue or emission pathways attributable to them | Reconcile opening stock and measured incoming product with closing stock, returns, retained adhesive, residues and supported releases. Keep solids, water and any applicable organic constituents separate. | Supplier safety and technical records, net weight or dispenser evidence, treatment receipts, and outlet monitoring or supported constituent balance with measurement coverage and uncertainty |
| `utilities_and_duty` | `bond_press_release` | Attributable electricity, equipment duty and cleaning water | Metered interval, equipment operation and cleaning ledger | Meter and served footprint; unit; opening and closing readings and time; run and downtime events; actual load and occupied duty; press, ventilation and compressor coverage; cleaning water quantity and source | Record the meter and served footprint, installed units, start and end readings and timestamps, calibration, line and support operation, actual load and occupied duty, press demand where measured, and ventilation and compressor data where applicable. For shared circuits, reconcile the totals and distinguish read-through versus additional loads. Record cleaning water quantity and actual source if used. | kWh for electricity; recorded units for meter and duty records; m3 for cleaning water | Each metered interval and run, start, stop and cleaning event within the matched period | Matched meter intervals covering runs, starts, stops and cleaning within the reporting period | Declared assembly line and the measured footprint of its attributable shared supports | Reconcile interval submeters with parent totals. Attribute shared loads with measured load and duty as applicable and avoid double counting. Sum cleaning water by actual source for the matched cohort. | Time-stamped readings, calibration and meter footprint records, equipment duty data and reconciliation of shared readings |
| adhesive_carrier_water_release | bond_press_release | Adhesive carrier water mass and environmental path | Formulation and issue, drying interval and measurement or capture records | supplied lot and verified water content, actual application, matched coated and substrate weights under documented conditioning, equipment and duty, inlet and external exhaust humidity and paired flow, outdoor path, recirculation, condensate, retained and waste or wastewater water | Align actual formulation and operation to the cohort. Trace external paths and internal return and match measured mass or humidity and flow with coverage disclosed. | kg water, original humidity, flow and time units | Each relevant adhesive lot and representative bonding stage | Matched accepted pair cohort | Actual dryer or activation zone and evidenced outdoor path | per reference flow | Formulation water evidence, operating records and documented release or retention |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `released_pairs` | service denominator | Sum unique released matching pairs by the declared style and order cohort after reconciling left and right shoes with the release record. Each released shoe can support at most one accepted pair. | left and right IDs or controlled lot quantities, match criteria, recorded disposition and release | N_pairs, number of accepted matching pairs | `unsd-cpc-3-2025`, `eu-footwear-decision-2016` |
| `exchange_intensity` | all inventory rows | Divide attributable row quantity by positive N_pairs. Reconcile direct and allocated portions before division. Keep each exchange's native numerator unit. | measured and attributable exchange amount, N_pairs | exchange quantity per reference flow | `jrc-footwear-background-2013` |
| `component_reconciliation` | upper and outsole data | Reconcile opening count plus receipts by component, side and specification against accepted pieces, unused returns, rejected returns, scrap, destructive samples and closing stock or work in process. Track retained samples in closing stock. Use each destination only once. Check measured net input and outcome mass separately, preserving measurement uncertainty and changes such as retained adhesive and evaporated carrier. | component and lot count and net mass, product and reject records, stock, retained adhesive and loss evidence | unexplained count or mass difference by constituent and cohort | `eu-footwear-decision-2016`, `jrc-footwear-background-2013` |
| `adhesive_reconciliation` | wet adhesive and chemical release | Reconcile opening stock and measured incoming quantity against closing stock, unused returns, incorporated or retained amount, residues and measured or justified releases. Keep solids, water and any applicable organic constituent accounts distinct. If estimating a constituent release, use the matching formulation content and documented retention, capture and other destinations on a consistent mass basis. An unexplained difference or an SDS reporting threshold alone cannot establish the air release or absence. | net issues and returns, composition, stock, retention and residue records, outlet data | measured or evidenced quantity by identified constituent and fate, residual gap | `eu-footwear-decision-2016`, `jrc-footwear-background-2013` |
| adhesive_vapour_load | adhesive_carrier_water_vapour | Prefer representative measurements of the net adhesive-derived moisture from the final outdoor exhaust under matched conditions. For humidity and airflow measurement integrate measured inlet and outdoor exhaust moisture on a consistent dry-air mass basis and account for other water sources. For formulation and conditioned mass evidence, reconcile actual applied water with retained moisture, recovered condensate, waste and wastewater, and attribute only the independently evidenced outdoor fraction. Control for substrate moisture and other volatile constituents. Indoor evaporation, undisclosed formulation content or an unexplained residual alone provides no environmental load. Normalize under exchange_intensity for the same positive accepted pair count. | adhesive_carrier_water_release; adhesive_and_waste; adhesive_reconciliation; released_pairs | Net adhesive carrier water kg released outdoors and unresolved amount | covestro-dispercoll-u2710; jrc-footwear-background-2013 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_release_cohort` | title, paired release and allocation | Ensure records describe the same line, style, period and order cohort. Retain closure records for later rework or reject dispositions and document how carryover is attributed without counting it twice. | contract, dated order and lot ledgers, pairing and inspection records, documented allocation |
| `quality_measured_site` | material and utility values | Retain meter, scale, stock, calibration and sampling coverage together with actual completeness, metering uncertainty and unresolved differences. Disclose any failed closure, missing load data or indirect basis. Use contractual inspection requirements and a documented site measurement tolerance. | raw measurement extracts, calibration and sampling evidence, balances and treatment or custody records |
| `quality_quantitative_limits` | all quantitative assumptions | No transferable range is established for energy, adhesive use, pair mass, reject fraction or direct releases. Published case studies and label criteria inform evidence categories. Use actual measured site data and keep uncertainty and gaps explicit. | source boundary comparison and matched site evidence |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | declared applicability | Require evidence of customer title and service fee, factory custody and release, the scoped components and one water-based adhesive assembly route. A different sole-attachment method, own-account production or used-shoe repair falls outside this rule. Missing contract or route evidence requires review. | `unsd-cpc-3-2025`, `eu-footwear-decision-2016`, `jrc-footwear-background-2013` |
| `validate_positive_pairs` | reference and production amount | Require a single service output reference and strictly positive accepted pair count. Test for matching sides, eligible style, size, width and colourway, deduplication after rework, removal of held or sampled shoes, and agreement with the signed release. A gross output count, an invoice count, or a goods flow cannot substitute for the service evidence. | `unsd-cpc-3-2025`, `eu-footwear-decision-2016` |
| `validate_balance_and_energy` | normalized inventory and disposition | Check each exchange uses the matched denominator. Reconcile component piece counts and net mass, adhesive and actual release balances, electricity meters and any shared increment to the underlying totals. Investigate missing paths or material differences outside the documented uncertainty. Flag incomplete evidence and confirm custody, waste treatment and any direct release are counted distinctly. | `eu-footwear-decision-2016`, `jrc-footwear-background-2013` |
| `validate_claims_and_identity` | native linkage and use | Confirm one compatible native identity, flow property and unit for each linked exchange, and separately confirm the service identity. Record unverified identities and uncovered checks. Qualify representativeness and background links for the intended use. Any ecolabel, restricted-substance, durability or protective-performance claim requires an independent applicable assessment. | `unsd-cpc-3-2025`, `eu-footwear-decision-2016`, `jrc-footwear-background-2013` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | `secondary_dataset` or `background_dataset` for the documented assembly service after applicable evidence and review requirements are fulfilled |
| downstream_use | Link once as the assembly-service stage of a matching footwear goods model. Track the physical custody return in the product model and link upstream customer components once. |
| allowed_use | Declared fixed-line water-based polyurethane assembly of the representative adult casual style, with compatible ownership, components, metric and gate |
| excluded_use | A full footwear product model, another sole construction or complete product comparison, repair, or proof of ecolabel or technical compliance |
| required_metadata | Site, time and line, customer title and fee basis, order and style, upper and outsole specification, adhesive identity, accepted pair definition, custody gate, metering scope and disposition routes |
| required_quality_disclosure | Representative coverage, measurement and allocation uncertainty, evidence completeness, native identity verification status, customer material upstream linkage and unresolved balances or direct releases |
| update_trigger | Change in component construction, adhesive or joining technology, finish or release specification, contract or gate, metered coverage, representative acceptance, or residue route |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-2025 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 ownership and fee rule, PDF p. 473; subclasses 88231 and 88233, PDF pp. 476–477; used-shoe repair subclass 87210, PDF p. 470 |
| unsd-cpc-footwear-goods-2025 | official_guidance | [UNSD CPC Version 3.0 Division 29 detail](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/2100/29) | Separate footwear goods and parts groups 293 and 296 |
| eu-footwear-decision-2016 | official_guidance | [Commission Decision (EU) 2016/1349, consolidated 6 January 2026](https://eur-lex.europa.eu/eli/dec/2016/1349/2026-01-06/eng) | Article 2 on footwear components and assembly. Annex criteria on materials, organic constituents and fitness for use inform evidence categories for the service. |
| covestro-dispercoll-u2710 | literature | [Covestro, Dispercoll U 2710, product description and evaporation note](https://solutions.covestro.com/en/products/dispercoll/dispercoll-u-2710_000000000081070572) | Supplier example of a waterborne polyurethane raw material for footwear adhesives and evaporation of its carrier. Verify the actual finished formulation, outlet and quantity. |
| jrc-footwear-background-2013 | literature | [European Commission JRC, Preliminary Background Report for Revision of the EU Ecolabel for Footwear, 2013](https://susproc.jrc.ec.europa.eu/product-bureau/sites/default/files/contentype/product_group_documents/1581683171/EU_Ecolabel_Footwear_%20Background%20Report.pdf) | Printed pp. 51–52 and Table 10 distinguish attachment from component manufacture. Printed p. 165 describes a water-based cement case. Printed pp. 259–264 and Table 90 support monitoring and the water-based polyurethane bonding route. |
