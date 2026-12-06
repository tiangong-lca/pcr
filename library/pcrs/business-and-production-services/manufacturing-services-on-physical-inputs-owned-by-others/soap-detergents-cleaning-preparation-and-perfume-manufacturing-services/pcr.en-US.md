---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.soap-detergents-cleaning-preparation-and-perfume-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Toll manufacture of household liquid laundry detergent

## 1. Scope and Applicability

Apply this PCR to paid factory blending of previously manufactured physical inputs to produce one specified grade of ordinary water-based, non-disinfectant household liquid laundry detergent. The customer holds title to the principal physical inputs and the finished liquid throughout the covered order. Include primary filling and packing when performed before first release under the same paid conversion order. For bulk release, identify the actual vessel and omit packing operations absent from the order. Require an order, actual conversion fee, title records for both material states and a first qualifying factory release for the same lot. [unsd-cpc3-2025; jahen-szse-2020; aise-hdll-2019]

CPC 3.0 subclass 88426 refers to Division 88, which covers manufacturing on another unit's physical inputs when the processor does not own the resulting goods and is paid for the service. Class 2023 of ISIC Rev. 4 covers manufacture of liquid washing preparations. CPC 3.0 subclass 35322 identifies the separate detergent goods. This PCR covers one narrower route within the service subclass. Exclude own-account manufacture and merchandise sales, synthesis of principal inputs, stand-alone filling or packing, cleaning services, soap, fragrances, other cleaner or detergent forms, disinfectant, pesticidal, medical or biological products, outbound transport, retail, consumer use and downstream waste from use. [unsd-cpc3-2025; unsd-cpc3-35322; unsd-isic4-2023]

Jahen's Shenzhen Stock Exchange response documents paid processing of Shanghai Jahwa's liquid laundry detergent in 2019 and the first half of 2020, with the customer supplying principal materials and packaging and paying a processing fee. It separately reports processor-procured soap, allows mixed procurement terms and identifies processor-paid delivery with transit risk. Those disclosures establish a commercial route and identify checks for individual orders. The filing leaves the exact grade, formulation steps, complete material and finished title history and first factory release for individual lots to site evidence. The A.I.S.E. pilot and JRC representative product support the separation of factory activity, packing and downstream stages. Their use-stage basis, quantitative values and default assumptions do not transfer. [jahen-szse-2020; aise-hdll-2019; jrc-hdll-pilot]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.soap-detergents-cleaning-preparation-and-perfume-manufacturing-services |
| classification_refs | CPC 3.0 detergent manufacturing services, narrower. See the manifest and canonical mapping for the classification relation. |
| covered_products | Paid blending of previously manufactured customer-owned principal physical inputs into one grade of ordinary water-based, non-disinfectant household liquid laundry detergent. Include primary packing only under the same conversion order. |
| excluded_products | Own-account goods, initial manufacture of principal inputs, packing-only orders, cleaning services, soap, fragrances, other cleaner or detergent forms, disinfectant, pesticidal, medical or biological products and post-release lifecycle activities. |
| representative_product | Conversion service for one customer-owned grade of finished household liquid laundry detergent at first conforming factory release. |
| production_route | Segregated receipt, physical blending, inspection, attributable in-scope rework and first release in bulk or after integrated filling and primary packing. |
| market_state | Approved liquid at first documented conforming factory release under customer title, measured at the actual release condition before outbound loading or shipment. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the contracted conversion service for the customer through the first documented conforming factory release of the specified finished liquid. |
| How much | Service corresponding to 1 kg of first released net whole liquid at its measured release condition, excluding all packaging and vessel tare. |
| How well | Meet the approved order specification for the one declared household grade and the applicable acceptance criteria. Record the specification revision and actual condition, test methods, results, disposition and release authorization. |
| How long or cycle | From factory receipt to first conforming release for the same order cohort, including attributable setup, cleanout, sampling, in-scope rework and treatment of its residuals. Track later waste-treatment evidence back to the cohort. |
| reference_flow_link | laundry_detergent_toll_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll blending service for first released household liquid laundry detergent |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | actual conversion fee and separated non-conversion charges; continuing customer title to principal inputs and finished liquid; manufacturing site and line; reporting interval and order identifiers; eligible input condition and lot genealogy; one household grade and specification revision; bulk or integrated packing; release criteria, test methods and measured liquid condition; unique authorization at first factory release; calibrated net liquid mass and tare; stock and rework continuity; site utility and residual fate coverage |

The service is the sole quantitative reference. Keep a separately identified output of the customer-owned finished liquid when the factory releases it to the customer’s account. Record any later physical handover as a distinct custody event. Both quantities use the same release measurement. The owner model links the service and the material chain once without treating release as a second sale or production of the liquid. [unsd-cpc3-2025; jahen-szse-2020]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_mass | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use 1 kg of whole net liquid at first conforming factory release. Derive the cohort total Q from calibrated net weights or from calibrated gross weights less the measured actual empty vessel or all packaging tare for the same accepted mass. Count first-release lots or disjoint accepted sublots once. |
| compatible_mass | release and liquid ledger | Mass | kg | Prefer weighing. If only a measured liquid volume is available, convert it with a measured density for the same lot or validated represented liquid at the corresponding temperature. Retain instrument, method, temperature and uncertainty. Invoice tonnage, nominal fill volumes, active matter, dry mass and shipment records cannot substitute for the measured whole net mass at this gate. |
| separate_numerators | all inventory rows | Exchange-specific property | Exchange-specific unit | Keep aggregate receipts, water, power, package and residual numerators in their own units. Express electricity in kWh or convert it using 1 kWh = 3.6 MJ once. Perform cohort assignment before dividing an exchange total once by Q in kg using c_normalize. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Existing, identified, segregated customer-owned principal inputs at factory receipt, and customer-owned primary components for any integrated filling and packing. Capture input state, custody and qualifying carry-in with its accumulated burdens. |
| starting_condition_role | Foreground receipt-to-first-conforming-release manufacturing service. Link attributable cleanout and residual treatment to the responsible cohort even when its records arrive after release. |
| product_classification_scope | One paid conversion route for ordinary water-based household liquid laundry detergent within the detergent service subclass. The physical detergent is a separate goods identity. |
| recursive_input_rule | Same-order unreleased rework and recirculation stay in the corresponding lot ledger and cancel as internal transfers. Upstream manufacture of each received material stays upstream. A returned previously released lot cannot re-enter the release denominator. |
| upstream_dataset_requirement | Select actual provider-compatible datasets once for contractor-borne goods, utilities and waste treatment. Preserve owner-supplied inputs and packaging in the physical ledger. Link their production burdens once in the owner model, or use a coordinated linked model with equivalent single ownership of those burdens. |
| disclosure | Declare title and custody, fee and scope, grade, actual pack or bulk release, site and period, verification of first release, measured condition and mass, stock and carryover, and responsibility, geography and coverage for each utility, waste contractor and direct outlet. |

### Boundary Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_eligibility | order and custody | Verify that the same order establishes continuous customer title to principal inputs and finished liquid, independent evidence of the actual conversion fee and lot genealogy through first conforming factory release authorized by the customer or its designated release authority. Identify every procured input and its responsibility. Processor custody, damage liability, transit risk and fee-only accounting do not establish title. Separate later transport and other bundled non-conversion activities with attributable records. A downstream acceptance alone cannot establish the factory gate. | unsd-cpc3-2025; jahen-szse-2020 |
| b_work | factory activities | Include attributable receipt and handling, blending, sampling, quality authorization, eligible in-order rework, changeover and cleanout, residual treatment, and primary filling and packing when included in the same order before release. Record every material auxiliary operation. Add each verified additional preparation, utility carrier, packaging component, waste and substance-specific elementary emission as its own exchange where present. Exclude outbound logistics, retail and product use. | jahen-szse-2020; aise-hdll-2019; jrc-hdll-pilot |
| b_primary | owner and contractor models | Keep the service quantity and material movement distinct. Document the owner-supplied material and component movements even if their upstream production is modelled by the owner. Attach operator-attributable utility, material and treatment burdens once. Reconcile responsibilities and provider boundaries before linking either model. | unsd-cpc3-2025; ec-pef-2021 |
| b_fate | liquid, pack and wastewater endpoints | Follow pre-release rejects, unused inputs, cleanout liquid and failed components to internal recovery, held stock, customer transfer, treatment or an actual direct outlet. Segregate concentrated residuals from rinse water when their fates differ. Sewer or tanker transfer is a waste exchange with a provider; model onsite treatment and independently measured or validly quantified outlet emissions where they occur. Trace each named substance, incident or routine sampling window, medium and receiving compartment. Count downstream provider removals and emissions once within that provider boundary. | aise-hdll-2019; ec-pef-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| toll_conversion | Receipt, conversion and first factory release | required | Eligible fee-only order with identified customer materials and verified first release. Include pre-release filling only within contract scope. | Complete factory service inventory with operations separated in site ledgers | laundry_detergent_toll_service |

The following cards establish exchange roles for one combined foreground process. Resolve each actual preparation and packaging component to its physical record and split additional inputs and outputs into atomic exchanges. A mass or energy property does not establish a flow identity. The candidate omits generic stand-ins for direct emissions. Record an atomic row for each identified substance at its actual outlet or disclose and review the evidence gap. Keep withdrawals and water used for incorporation and washing traceable by source and disjoint meter interval.

### Process: Receipt, conversion and first factory release (`toll_conversion`)

#### Inputs

##### Product flows

###### Receipt of customer-owned detergent base (`principal_base`)

Record this representative physical input only where it matches an actual received preparation. Identify each separately received preparation by lot and physical state before summing its own weighed net receipt.

- Selected flow: Customer-owned liquid laundry detergent base
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jahen-szse-2020; aise-hdll-2019

###### Purchased electricity (`grid_electricity`)

Calculate nonoverlapping electricity attributed to the order, including attributable starting, blending, quality, filling and cleaning loads. Preserve the actual supply point and meter boundary.

- Selected flow: Grid electricity supplied to the conversion line
- Flow property / unit: Energy / kWh
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: aise-hdll-2019; ec-pef-2021

###### Metered factory water input (`service_water`)

Track source-specific supplied water once. Record separate metered incorporation and cleaning uses within the common-supply ledger, and add separate inlet rows where the actual supply sources differ.

- Selected flow: Supplied process water at factory inlet
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: aise-hdll-2019

###### Integrated bottle body input (`primary_bottle_body`)

Include only if charged as part of the same order scope and used for filling before release. Record the actual material and size, tare, quantity and disposition, and connect separate component rows for the rest of the pack.

- Selected flow: Customer-owned empty detergent bottle body
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jahen-szse-2020; aise-hdll-2019

###### Integrated bottle cap input (`primary_bottle_cap`)

Record the cap independently when present in the integrated pack, with actual material, mass, lot and disposition.

- Selected flow: Customer-owned detergent bottle cap
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jahen-szse-2020; aise-hdll-2019

#### Outputs

##### Product flows

###### Quantitative reference service (`laundry_detergent_toll_service`)

Quantify the fee-only service by the net mass of the first conforming factory release of the owner’s liquid. The mass expresses service throughput.

- Selected flow: Toll blending service for first released household liquid laundry detergent
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; jahen-szse-2020

###### First released customer material (`released_owner_detergent`)

Record the physical liquid released to the customer’s account at this gate. Match any later physical handover in the custody ledger without adding another release output. The generic native product identity applies to the physical liquid only. Suitability of the grade, no disinfectant claim, actual condition, packing and title come from the order and release evidence.

- Selected flow: Liquid Detergent `c1214ed0-28a4-4273-a8c9-a4f29351747a`
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_release`
- Sources: unsd-cpc3-35322; jahen-szse-2020

###### Unused base returned to the owner (`unused_base_return`)

When returned unused and still a product, identify the original lot and weigh the net return. Exclude it from first-release mass.

- Selected flow: Unused customer-owned liquid laundry detergent base
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jahen-szse-2020

###### Off-grade liquid returned as material (`reject_liquid_return`)

Record pre-release off-grade liquid only when the owner confirms receipt as a material. If sent as waste, record its waste transfer instead. Exclude off-grade liquid from first-release mass.

- Selected flow: Off-grade household liquid laundry detergent returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jahen-szse-2020; ec-pef-2021

##### Waste flows

###### Discarded off-grade liquid (`discarded_detergent_liquid`)

Record disposed pre-release off-grade liquid separately from internally reworked stock, non-waste customer returns and dilute factory rinse effluent.

- Selected flow: Rejected liquid laundry detergent sent to waste treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: aise-hdll-2019; ec-pef-2021

###### Discarded bottle body (`discarded_bottle_body`)

Record only discarded bottle bodies at their verified material and treatment destination. Add each additional discarded packaging component as a separate exchange.

- Selected flow: Rejected empty detergent bottle body sent to waste treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: aise-hdll-2019; ec-pef-2021

###### Transferred equipment cleanout wastewater (`transferred_cleanout_liquid`)

Quantify wastewater at the actual sewer or treatment transfer. Keep each disjoint outlet, effluent characteristics, onsite treatment and provider scope traceable.

- Selected flow: Liquid-detergent equipment rinse wastewater sent to treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort total A_i / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: aise-hdll-2019; ec-pef-2021

## 7. Allocation and Co-product Handling

### Allocation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | matched line and shared operations | Attribute dedicated meter intervals, materials, treatment transfers and lot records directly. After reconciling overlapping parent and submeter readings, allocate shared remainders with measured or validated causal drivers such as equipment load integrated across operating states, metered volume or attributable cleanout events. Include all served operations in the driver denominator, document residual unallocated loads and test material uncertainty. Leave a material unassignable share open for review. The fee and finished-goods value cannot replace physical evidence for utility allocation. | ec-pef-2021; jahen-szse-2020 |
| a_rework | rejects, stock and changeover | Keep rework inside the original eligible order before first release. Retain its incremental utility, water and treatment burdens. Assign lot-specific setup, cleanout and failed attempts to the responsible release cohort when traceable. Carry quantities and associated exchange vectors for other or unreleased lots with those lots. Close permanently failed orders with their measured losses and burdens in a separate zero-output account. Do not silently distribute failed orders to unrelated released grades or divide by zero. | ec-pef-2021; aise-hdll-2019 |
| a_outputs | customer goods and residues | The released liquid is a customer material output linked to the custody ledger with no second service burden. Returned owned feed or rejected material is a recorded physical movement. Waste recovery alone earns no substitution credit. If a separately marketable coproduct actually arises, review scope and allocation with justified evidence before using the dataset. | unsd-cpc3-2025; ec-pef-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Use the site ledgers below to assemble the service inventory. Formal exchange-level links require a verified compatible flow identity.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_custody | toll_conversion | Service, ownership and receipt evidence | Order, fee, title and intake ledger | Site and line, signed order, invoiced conversion fee and bundled charges, principal material and finished title terms, purchaser and custodian, receipt lot and material state, components, calibrated net receipt and timestamps | Link independent fee and title documents to the signed order and reconcile client and contractor records to the same intake, movement and release lots. Separate post-gate delivery terms and actual activity records. | kg, actual invoiced currency | Each order, receipt, ownership or custody event | Entire lot lineage and linked payment and custody events | Site intake, controlled storage and order records | Aggregate attributable net receipts by actual preparation and lot. Keep packaging and charges in separate fields. | Signed order, independent title and fee evidence, matched weigh tickets and lot genealogy |
| cp_release | toll_conversion | Accepted whole-liquid mass | Release, acceptance and tared weighing ledger | Grade, specification revision, bulk or packing variant, release criterion and test result, actual liquid condition and temperature, lot or nonoverlapping sublot, release time and authority, earlier release status, gross and tare or calibrated net, conversion evidence if used, packing scope | Reconcile technical approval and order status with calibrated weights and same-lot actual tare. Where using measured volume, verify measured density and matching temperature. Confirm the first authorized factory gate event before outbound loading. Sum the net first conforming release of each traceable lot or disjoint sublot once for the same grade and bulk or packing variant. | kg, m3, kg/m3, degrees Celsius | Each measured and tested lot or accepted sublot at release | Release window and complete prior event history for selected lots | Site release point, scales and quality records | per 1 kg reference flow | Calibration and tare tickets, applicable density record, signed test results and timestamped release disposition |
| cp_utilities | toll_conversion | Electricity and factory water | Site meters, supply records and operations ledger | Supply source, parent and child meters, time intervals, opening and closing readings, unit, line activity and load, water purpose, shared driver, responsible cohort | Reconcile utility supply totals and disjoint submeters and match to logs. Distinguish actual intake from separately observed incorporation and wash use within the same water balance. Integrate measured power over actual durations only when needed. | kWh, kW, h, m3 | Each meter interval and operating state or cleanout event | Site meter intervals covering the complete cohort, earlier accruals and matched stock changes | Line equipment, ancillary and site supply meters | Sum nonoverlapping attributable amounts, carrying earlier burdens with the cohort. Assign shared remainder once and retain any unresolved amount. | Meter map, calibration, operating logs, supply reconciliation and supported allocation basis |
| cp_stock_packing | toll_conversion | Stock, rework, physical transfers and packaging | Physical balances and movement ledger | Opening and closing raw and work-in-progress stock, lot and parent lot, net liquid amounts, transfers, samples, rejected quantity and disposition, package component counts and tare, accumulated exchange vectors, pack variant | Trace holds, splits and same-order rework by batch. Weigh liquid separately from component quantities, and reconcile component receipts, returns, samples, fitted units and rejects by actual component. | kg, component count | Each movement or return and opening and closing count | Full cohort and period boundary inventories | Storage and conversion line, packing point and on-site hold areas | Reconcile liquid and each pack component separately. Cancel internal movements and keep amounts and accumulated burdens with held stock. | Batch trace and calibrated weights, packaging count and tare checks, dated inventory and inventory burden ledger |
| cp_residual_fates | toll_conversion | Waste transfer and direct emissions | Waste transfer, treatment and outlet ledger | Source lot or responsible cleanout, segregated residual type, waste quantity, characteristics and route, discharge flow, named pollutant and concentration or measured load, date, method, detection limit, outlet, receiving medium, receiver acceptance and provider scope | Reconcile containment and external transfers using calibrated measurements and receiving records. Link applicable flow and sampling intervals at the actual direct outlet. Review treatment boundaries, background signals and detection limits. | kg, m3, kg/m3 | Each separately tracked event or quantified outlet interval | Cohort-attributable events, including later treatment proof | Factory cleanout, segregation and onsite treatment, outfalls and custody handover | Sum disjoint quantities per actual fate and independently quantified emission. Keep waste-provider and direct-outlet boundaries distinct. | Waste receipts and treatment confirmation, sampling methods and complete outlet and interval coverage |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_gate_net | laundry_detergent_toll_service, released_owner_detergent | Q is the sum of net whole-liquid mass from unique first qualifying releases linked to one grade, one bulk or primary packing variant and eligible orders. Use actual measured net or gross less corresponding actual tare. If converted from volume, net mass equals measured liquid volume multiplied by density at the matching temperature after unit reconciliation. Require finite positive Q. | cp_order_custody, cp_release, cp_stock_packing | Matched first-release Q in kg | jahen-szse-2020 |
| c_stock_close | liquid and each packaging component | For the matched cohort, compare opening stock plus receipts and actual liquid incorporation with closing stock, accepted transfers, other transfers, consumption where appropriate, samples, and quantified residual fates. For the pack balance, count fitted components as leaving stock, including components on accepted units. Compare packaging in component counts or mass with verified same-component conversion. Carry opening and closing burdens by lot. Attribute cleaning water and effluent separately from product mass or reconcile explicitly with a common mass basis. Report the residual difference and measurement uncertainty. Avoid counting internal rework, spills or recovered material twice. | cp_order_custody, cp_release, cp_utilities, cp_stock_packing, cp_residual_fates | Liquid and component closure, dispositions, carryover and uncertainty | aise-hdll-2019; ec-pef-2021 |
| c_utility_total | grid_electricity, service_water | Add disjoint direct measurements and the attributable share of reconciled common supply. A shared pool's attributable portion equals the measured remainder times the matched driver share over the full served pool. Where already measured as electricity, do not multiply by time. Keep incorporation and cleaning water separate in the use ledger and reconcile both to intake. | cp_utilities, cp_stock_packing | Attributable electricity and water in their reporting units | aise-hdll-2019; ec-pef-2021 |
| c_fate_totals | waste transfers and direct outlet emissions | Sum net quantities by actual fate. Where concentration is used for a direct measured pollutant, multiply representative concentration by the linked discharged volume over the same interval and convert to mass using compatible units. Avoid multiplying a reported integrated load. Keep diagnostic aggregate properties in the evidence ledger and do not report them as separate substance emissions unless supported by the applicable inventory method. | cp_residual_fates | Separate waste exchanges and substantiated substance loads by medium | ec-pef-2021 |
| c_normalize | all inventory rows | After reconciliation and assignment, A_i is the total attributable amount of exchange i. Divide A_i by Q once. The service and released liquid each use Q as their measured numerator for their respective roles. The latter is counted only in the physical balance. Retain the row's own numerator unit. | cp_release, c_gate_net, c_stock_close, c_utility_total, c_fate_totals | Exchange quantity per 1 kg reference flow | |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_order | conversion eligibility | Verify the actual fee independently of custody and continuous title for inputs and finished liquid. Record purchased auxiliary supplies and isolate post-gate charges and operations that are bundled. | Signed terms, matched actual invoices and records of physical custody, charge scope and title |
| dq_release | reference mass and grade | Require positive matched net mass, one specification revision and one bulk or primary packing variant for the cohort, documented actual liquid condition and first factory release authorization. Reconcile scales, tare or density with the same lot and check for duplicate or overlapping releases. | Calibration, scale records, tare or density proof, tests and first-release authorization |
| dq_balance | physical and utility coverage | Preserve stock and accumulated burdens by lot. Review unbalanced liquid and pack totals against measurement uncertainty, verify disjoint meter boundaries and justify shared drivers. Retain unreleased lot and failed order records. | On-site inventory counts, reconciled stock and submeter ledgers, evidence of residue and quantified measurement uncertainty |
| dq_fates | treatment, discharge and completeness | Verify actual waste destination, provider service limits and direct outlet evidence. Mark unsupported coverage incomplete and leave missing quantities unfilled. Record justified nondetect treatment with measurement method and detection limit. | Receipt and treatment records, outlet flow and sampling logs, scope and support for zero or absence |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_eligibility | study scope and service eligibility | Reject paid but out-of-scope activity, own-account product or evidence of processor ownership of a principal input or the finished liquid. Hold the model incomplete if order, actual fee, continuing title, matching material genealogy or factory release evidence is missing. Document the kind of packaging included. | unsd-cpc3-2025; unsd-cpc3-35322; unsd-isic4-2023; jahen-szse-2020 |
| v_mass | laundry_detergent_toll_service | Require the sole quantitative reference to be 1 kg of service throughput based on finite positive Q of conforming net liquid. Verify first releases and actual condition, lot tests, calibrated values, measured tare and unit compatibility. The separately identified customer material output uses the same net quantity. Verify that a later physical handover did not change the release amount or create another release event. | jahen-szse-2020 |
| v_cohort | stocks, utilities and residuals | Verify input, custody transfer, residual, package, meter and treatment linkage to the same cohort. Check opening and closing amounts and burdens, rejected material, internal rework, and zero-output disposition. Keep missing major burdens and unexplained imbalances outside claims of complete coverage. | aise-hdll-2019; ec-pef-2021 |
| v_overlap | supply, service, owner and treatment models | Verify link coverage for actual supply, operator work and waste treatment. Check the client's purchased preparations and packaging are burdened once. For each waste and emission verify fate, destination and whether the chosen provider already carries the burden. Include any actual additional material exchange, or record incomplete coverage. | ec-pef-2021; unsd-cpc3-2025 |
| v_limits | approval and transferability | Report performed and skipped checks, unsupported quantity and flow identities, provider compatibility and limits. Confirm that no pilot default, aggregate cradle-to-grave dataset, commercial fee or reported shipment quantity substitutes for measured foreground observations. | jahen-szse-2020; aise-hdll-2019; jrc-hdll-pilot |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Integrate the independently qualified site conversion contribution in the customer model with single attribution of each owner-supplied input, package, utility and treatment burden. |
| allowed_use | An eligible paid conversion order with a comparable one-grade liquid state, process stages, first factory release, bulk or packing variant, units, site or representative production region, and time period. |
| excluded_use | Whole detergent product footprint, equivalent cleaning outcomes or use per wash, product claims, own-account goods, other formulation or packing routes, or post-gate transport or use. |
| required_metadata | Order and release scope, actual fee and title basis, quantified net mass and tare, liquid grade and condition, site and time, integrated package type, custody, meter coverage, responsibilities, stock and residual fate. |
| required_quality_disclosure | Measurement uncertainty and balance differences, shared attribution, meter and outlet coverage, current compatible native flows and provider links, missing or excluded datasets and justified zeros. Public sources give no cohort-specific inventory ranges for inputs, yield, electricity, water, packing losses or wastewater. |
| update_trigger | Fees, procurement or title, grade or conversion route, part of packing covered, first-release rule, mass or tare method, utility or waste provider, or actual treatment or outfall changes. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 478](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Subclass 88426, Division 88's third-party physical input and output ownership boundary and service fee valuation. |
| unsd-cpc3-35322 | official_guidance | [UN Statistics Division, CPC 3.0 subclass 35322](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/35322) | The separate detergent and washing preparation goods identity. |
| unsd-isic4-2023 | official_guidance | [UN Statistics Division, ISIC Rev. 4 class 2023](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/27/2023) | Activity classification for manufacture of liquid washing preparations and detergents. |
| jahen-szse-2020 | literature | [Jahen Household Products, response to Shenzhen Stock Exchange review inquiries, printed pp. 65–67, 70, 79 and 115](https://reportdocs.static.szse.cn/UpFiles/rasinfodisc/RAS_00017497C650C63FEF9F2048C944383F.pdf) | First-party record of fulfilled fee-only liquid detergent orders with principal inputs and packaging supplied by the customer, separate soap procurement and separately described transport risk. |
| aise-hdll-2019 | method_factor | [A.I.S.E., final pilot PEFCR for household heavy duty liquid laundry detergents, v1.2, September 2019, sections VI.1 and VI.3–VI.6](https://www.detergentseurope.eu/wp-content/uploads/2026/06/aise-pef-category-rules.pdf) | Historical product study context for factory mixing, power and water, packaging, distribution and waste boundaries. Supplies no defaults or compliance basis for this service. |
| jrc-hdll-pilot | dataset | [European Commission Joint Research Centre, household heavy duty liquid laundry detergent representative product, EF 2.0](https://eplca.jrc.ec.europa.eu/EF-node/showProcess.xhtml?stock=EF2_0_representative_products&uuid=2ad6f995-9032-4480-83aa-4ce379fbeaec&version=01.01.000) | Illustrates a distinct aggregated European market product with a full lifecycle and use-phase reference. No values from this dataset are adopted. |
| ec-pef-2021 | official_guidance | [European Commission Recommendation (EU) 2021/2279, Annex I, sections 4.2 and 4.5](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | General inventory coverage and subdivision before supported physical allocation. |
