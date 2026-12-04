---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-transport-equipment-manufacturing-services-n-e-c
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# First assembly of new hand-pull steel-mesh garden carts from customer-owned parts

## 1. Scope and Applicability

Apply this PCR to a separately charged service that first mechanically joins one customer's complete set of separate new parts into one functional four-wheel steel-mesh garden utility cart. At intake the load bed and its supporting frame are separate from the wheel and axle assemblies and the hand-pull handle. Identify any prefabricated bed-and-frame subassembly as received. The customer owns the principal parts and the resulting cart throughout. The cart is solely hand-pulled, nonmotorized, nontowable, and intended for ordinary garden or yard cargo.

The UNSD CPC subclass for other transport equipment manufacturing services n.e.c. refers to the Division 88 rule for services on other units' physical inputs. The service is valued by its fee and the provider never owns the cart. ISIC Rev. 4 class 3099 covers the manufacture of hand-propelled vehicles such as handcarts. CPC goods subclass 49930 provides context for the physical cart as a non-mechanically propelled vehicle. This PCR covers one narrower assembly route. Exclude factory-type works trucks and industrial handling carts under ISIC 2816, including industrial hand trucks and wheelbarrows, as well as furniture and serving carts, agricultural equipment with a processing function, towable carts and trailers, baby carriages, passenger equipment and motorized carts. Exclude manufacture of the principal parts, provider-owned cart sales, unpacking, unfolding, tightening or commissioning an already complete cart, separately contracted delivery, and any after-use repair, rebuilding or conversion. [unsd-cpc3-2025, unsd-isic4-3099, unsd-cpc3-cart-goods]

Walmart lists an independently priced Angi assembly service for a customer-supplied utility cart. Redhawk independently offers assembly of customer-provided boxed garden carts and utility wagons and quotes the applicable assembly for the specified product. Gorilla's GOR410 documentation illustrates the qualifying cart configuration and assembly from discrete parts. These sources support the route and product boundary. Establish the actual order terms, component state and ownership, identifiable fee settlement, work performed and first acceptance from the job documents. The brand and model are illustrative.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-transport-equipment-manufacturing-services-n-e-c |
| classification_refs | Other transport equipment manufacturing services n.e.c., narrower service scope. The manifest records the classification reference. |
| covered_products | A separate fee for making one new four-wheel hand-pull-only nontowable steel-mesh garden utility cart from its complete set of separate customer-owned new principal parts. |
| excluded_products | Own-account sales, parts manufacture, incidental setup of an already complete cart, used-cart work, factory works trucks, furniture carts, towing or powered equipment, passenger equipment and trailers. |
| representative_product | First assembly of a new standalone steel-mesh yard cargo cart with four wheels and a hand-pull-only handle. |
| production_route | Match parts to the order at intake, perform substantive mechanical joining, document the agreed completeness and basic function checks, close any qualifying pre-release correction and record the first authorized acceptance and handover. |
| market_state | One accepted new cart in the owner's custody with a separately identifiable assembly charge and unchanged ownership. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | The paid first mechanical assembly service for one qualifying customer-owned garden cart. |
| How much | One service for one uniquely identified new cart accepted complete for the first time. |
| How well | Match the received specification and actual component identities to the completed configuration. Record completeness, attachment and retention of the required parts, a basic unloaded rolling and steering check under the applicable manufacturer or agreed specification, closure of exceptions and acceptance by the owner or authorized recipient. |
| How long or cycle | From documented intake at the place of work through first accepted handover, including attributable pre-release correction. Verify fee settlement when constructing the retrospective cohort. |
| reference_flow_link | assembly_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | First assembly service for an accepted new hand-pull steel-mesh garden cart |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | order ID; unique kit or cart ID; owner and continuity of title; separate settled assembly charge; site and reporting period; received new discrete parts and matched configuration; four-wheel hand-pull-only nontowable garden cargo design; assembly and signed or equivalent first acceptance and handover; handling of held and failed jobs and disposition of residuals; inventory coverage and allocation |

Use the count of accepted services as the denominator. The physical cart is a separate custody output and retains the customer's title. A dataset must record the required qualifiers with traceable evidence.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_count | assembly_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one service per distinct cart ID first accepted and handed over under a qualified order. When settlement is confirmed later, keep the original qualified handover date. |
| physical_count | Owner components and cart custody | Number of items | item | Count as-received component units and physical cart handovers from the matched records. A received assembly includes its already fitted pieces. Do not count those pieces again as separate intake. |
| weighed_residual | Residuals recorded by mass | Mass | kg | Record net mass by specific material and fate using an appropriate verified scale and tare. When a small amount requires grouped weighing, preserve the cohort and material identity and use only its measured total. Do not use a catalogue weight, payload rating or a count-to-mass default. |
| energy_units | grid_electricity_in | Energy | kWh, MJ | Collect attributable electricity with its measured supply and interval. If conversion is required, 1 kWh equals 3.6 MJ. Record and convert the original amount once. |
| common_basis | All inventory rows | Declared row property | Declared row unit | Use the same site, configuration stratum and matched job cohort for the resource and loss numerators and the positive accepted service count. Keep item, mass, energy and activity records distinct. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A complete, identifiable set of separate new customer-owned bed or bed-and-frame subassembly, axle and wheel units, hand-pull handle and required mounting pieces is received at the declared place of work. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | First assembly on customer-owned physical inputs through accepted handover of one ordinary four-wheel hand-pull-only nontowable garden cargo cart. |
| recursive_input_rule | Trace every reissue, repeated check and supported correction to its source and recipient job. Reconcile stock and work in progress across periods without repeating either inputs or service output. |
| upstream_dataset_requirement | Keep customer parts and the finished cart as custody exchanges. Link upstream production and delivery of the customer kit once in the combined cart model. In the fee-service inventory include the direct assembly resources, applicable upstream burdens of provider inputs and the treatment assigned to the service. |
| disclosure | Identify the assembly site and first handover, ownership and fee evidence, manual or powered assembly tools, excluded travel and transport, resource attribution, residual destinations and unverified data. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_intake | cart_assembly | Verify continuing title against the order and receipt. Match the new customer kit, actual principal component state and required compatibility to manufacturer parts information or equivalent evidence. A complete cart at intake, a kit missing a principal part at intake or a principal part owned at any point from intake to handover by the provider disqualifies the job. If a received principal part is found defective and exchanged during eligible pre-release correction, require a compatible new customer-owned replacement and reconcile both parts and their disposition. | unsd-cpc3-2025, gorilla-gor410-manual, angi-cart-assembly |
| b_first_handover | assembly_service | Include receiving checks, staging, substantive joining of the bed or frame, axle and wheel units and handle into a functional cart, applicable cleanup and attributable correction before release. Require an authorized complete-cart check and the customer's or authorized recipient's dated acceptance and handover of the same cart. Keep a held or disputed job open. Basic checks establish the declared gate without certifying load capacity or in-use performance. | gorilla-gor410-manual, angi-cart-assembly, redhawk-utility-assembly |
| b_logistics | cart_assembly | Use the place of work as the service gate, including at a customer site. Include the energy attributable to assembly even if a tool battery is charged at another location. Keep separately arranged kit or cart transport, worker travel to and from the site and the cart's use and end of life outside this gate. Identify service-specific call-out travel and separately report its attribution, or disclose its absence or the data gap, so a wider service model can include it once. | redhawk-utility-assembly, ghg-protocol-product-2011 |
| b_fates | cart_assembly | Distinguish actual customer return, retained usable stock, unclosed storage, and waste assigned to the provider or customer. Include handling during the work and link verified assigned treatment once even if it occurs after handover. Keep until documented disposition any residual booked to storage. | angi-cart-assembly, ghg-protocol-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| cart_assembly | Customer-owned garden-cart assembly and first accepted handover | required | Declared place of work with matched intake, joining, checks, corrections, handover and disposition records. | foreground | assembly_service |

### Process: Customer-owned garden-cart assembly and first accepted handover (`cart_assembly`)

Record the kit components and the cart in a separately reconcilable custody schedule. The listed physical articles are individual example flows. Add distinct received assemblies, separately received panels, steering parts, and mounting pieces by actual identity. Where a bed comes with a fitted support frame, record the actual bed-and-frame assembly once and do not add separate bed and frame amounts for it. Keep already fitted tire, hub or hardware inside the measured incoming assembly. Use one atomic exchange per actual provider consumable, utility, waste stream, and direct emission by substance and compartment when observed in scope. Treat labour time, where captured, as an activity and possible causal driver only. Demonstrate a relationship to shared demand before using it to allocate measured inventory. Record evidenced absences and material gaps separately. Public evidence supplies no transferable resource, loss, residual or travel ranges.

#### Inputs

##### Product flows

###### New steel-mesh cart load bed (`mesh_bed_in`)

Count the separately received bed by matching the job and kit records. A bed already attached to its supporting frame is recorded as the actual combined subassembly instead.

- Selected flow: New steel-mesh cart load bed
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity A_i / N for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: gorilla-gor410, gorilla-gor410-manual

###### New garden cart support frame (`frame_in`)

Count only a separately received frame matched to this bed and job. Check whether the frame is already included in the bed assembly record.

- Selected flow: New garden cart support frame
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity A_i / N for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: gorilla-gor410, gorilla-gor410-manual

###### New garden cart front axle assembly (`front_axle_in`)

Count the matched front axle in its recorded received condition. Count a steering part separately only when received separately.

- Selected flow: New garden cart front axle assembly
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity A_i / N for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: gorilla-gor410, gorilla-gor410-manual

###### New garden cart rear axle assembly (`rear_axle_in`)

Count the separately received rear axle matched to the same cart and record its installed or other verified disposition.

- Selected flow: New garden cart rear axle assembly
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity A_i / N for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: gorilla-gor410, gorilla-gor410-manual

###### New garden cart wheel unit (`wheel_in`)

Count the received wheel units by actual specification. Four wheels must be present in the completed cart. Record the actual input count including any linked failed or returned wheel and do not automatically assume four inputs per accepted service.

- Selected flow: New garden cart wheel unit
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity A_i / N for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: gorilla-gor410, gorilla-gor410-manual

###### New straight hand-pull handle (`pull_handle_in`)

Count the matched separate hand-pull-only handle and verify that the as-built cart has no towing interface.

- Selected flow: New straight hand-pull handle
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity A_i / N for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: gorilla-gor410, gorilla-gor410-manual

###### Grid electricity (`grid_electricity_in`)

Include measured attributable grid electricity for direct equipment and for charging power allocated to the work. Keep distinct supplies in separate exchanges. Report zero only from documented absence of attributable use. A missing reading is a gap.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity A_i / N for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

#### Outputs

##### Product flows

###### First assembly service for an accepted new hand-pull steel-mesh garden cart (`assembly_service`)

Count the first accepted service only when title, assembly, matched handover and the separate settled fee are evidenced. This row is the sole quantitative reference.

- Selected flow: First assembly service for an accepted new hand-pull steel-mesh garden cart
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025, angi-cart-assembly, redhawk-utility-assembly

###### Assembled new hand-pull steel-mesh garden cart (`cart_custody_out`)

Record the accepted cart handover to the same owner or its authorized recipient under the original ID. This physical output carries continuous customer title and is distinct from the service.

- Selected flow: Assembled new hand-pull steel-mesh garden cart
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity A_i / N for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025, unsd-cpc3-cart-goods

##### Waste flows

###### Discarded corrugated fibreboard (`corrugated_board_waste`)

Measure actual discarded corrugated board where cleanup is assigned to the service. Keep any intact carton returned to the customer or retained for reuse in the custody records. Track waste transfers by actual recipient and route.

- Selected flow: Discarded corrugated fibreboard
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / N for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: angi-cart-assembly, ghg-protocol-product-2011

###### Discarded steel fastener (`steel_fastener_waste`)

When a segregated steel fastener is discarded during an attributable attempt, record its measured net mass and documented fate. Keep usable or rejected articles returned to the owner separate from waste.

- Selected flow: Discarded steel fastener
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity A_i / N for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: gorilla-gor410-manual, ghg-protocol-product-2011

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct_shared | Assembly resources | Measure or directly trace job resources first and subdivide shared processes. Allocate any measured shared remainder using a verified causal driver, such as measured power by tool state and each job's corresponding operating time. Subtract embedded or already metered use before allocating. Reconcile measurement totals to the attributed, unrelated and unresolved shares. Treat labour minutes as an activity record and use them only where this relation is demonstrated. Fees and cart weight do not drive physical allocation. | ghg-protocol-product-2011 |
| a_owner | Cart, returns and waste | Assign the assembly burden to the service. Accompany the owner parts and cart with their custody ledger and give them no share of the conversion burden or default credit as co-products. Assign each material loss, waste handoff and treatment once at its actual responsibility and outlet. Keep usable returns and reuse separate, with no automatic salvage or displacement credit. Subdivide any independently demonstrated commercial co-output and document the accounting before using a combined result. | unsd-cpc3-2025, ghg-protocol-product-2011 |
| a_failures | Rework and cohort | Retain matched pre-release correction within the original job until its first acceptance. Show open orders and their linked resources as carried work in progress. Include closed unsuccessful attempts in the numerator only through a traceable causal assignment or a documented loss pool for the same eligible configuration, site and cohort. Exclude them from the accepted count. Report abandoned, unrelated and unassigned work and unresolved quantities separately. Do not issue a result where material burden remains unassigned. | ghg-protocol-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | cart_assembly | Route, title and fee | Order, receipt and fee records | order and cart or kit identifiers; owner; receipt state; title terms; assembly scope; distinct fee line and settlement reference | Match platform order or work order and payment evidence to the actual kit. Verify customer title through the accepted handover and retain proof of actually paid assembly separately from goods, delivery and refunds. | item and recorded currency | Each order, scope change, fee adjustment and settlement | From contract and intake to acceptance and settlement verification | Declared workstation or actual customer site | Admit only the documented route and preserve fee and title evidence separately from amounts used in inventory. | Itemized order and proof of settlement, title evidence, dated receipt and work log |
| cp_custody | cart_assembly | New parts, assembled cart, returns and stock | Component and custody ledger | kit and part identities; quantities and unit boundaries; new condition, fit and compatibility; opening and closing work; transfers; actual disposition and responsibility | Match the received parts to the parts list and cart ID. Record component receipts, assembled state, additional issues, reissues and verified exits by lot or article. Flag substituted, missing or incompatible principal parts. | item and kg where measured independently | Each intake, issue, return, reassignment and close | Matched incoming, outgoing and carry-over movements | Declared physical custody and work points | Reconcile each part identity and preserve one cart custody transfer per accepted handover. Count parent assemblies without also counting their included parts as incoming exchanges. | Dated receipts, observed configuration, joined stock and custody logs and signed recipient evidence |
| cp_release | cart_assembly | First completion and accepted handover | Inspection, correction and handover register | work order, kit and unique cart IDs; actual joining operations; configuration; guide revision; signed checks; corrections, holds and first handover; recipient authority | Join the actual assembly record to the agreed configuration and results of completeness, retention, unloaded rolling and steering checks. Record the first qualifying release and customer or authorized recipient acceptance and handover as linked events. | item | Each completion, failure, correction, acceptance and handover | Matched release cohort with earlier attempts and subsequent fee confirmation | Declared place of work and handover point | Deduplicate by cart and order, include only the first qualifying acceptance and handover, and retain unresolved events as holds. | Work evidence, inspection record, exception closure, signed or equivalent first acceptance and custody acknowledgment |
| cp_resources | cart_assembly | Attributable energy and supplies | Job activity, meter, charging and supply logs | job and site; grid supply and metered interval; tool, charger and state; readings; occupancy; actual consumable issues, returns and losses; exclusion evidence | Collect the smallest reliable direct readings or reconcile a shared meter with measured causal demand. Attribute actual charger input once across jobs, including charged energy consumed away from the charging point. Trace and reconcile individual supplies from purchase or inventory records. | kWh, h and actual supply unit | Each material event and metered work or charge interval | Matched jobs and their attributed earlier or off-site charge events | Declared worksite and separately identified charging supply | Total the verified direct and shared parts by supply and exchange, excluding duplicate charging or embedded quantities and preserving unassigned use. | Meter verification, matching job or battery logs, energy reconciliation, actual stock ledger and evidence of absence |
| cp_fates | cart_assembly | Return, reuse, disposal and treatment | Material and first-disposition register | job, material, owner, physical state, net and tare readings, count, generation, storage, recipient, transfer date and treatment responsibility | Record unused or rejected parts and packaging under their actual custodian. Weigh actual waste by material, record contamination where relevant and match quantities to signed transfer and receiver or treatment evidence. | item and kg as applicable | Each generation, custody transfer and period close | Matched generation and later disposition evidence including open storage | Site, named temporary storage and first documented recipient | Reconcile opening and closing stocks, return and waste separately, and preserve unknown treatment as unknown. | Verified scale, material evidence, owner return receipt, documented destination and storage reconciliation |
| cp_travel | cart_assembly | Separately reported service call-out travel | Trip or service dispatch ledger | job, trip ID, travel mode, distance or consumption, other stops, service purpose and share | Link actual trip or dispatch evidence to the assembly job. Establish the dedicated or shared share from documented trip scope, and mark separate cart transport or unrelated travel separately. | km or actual measured consumption unit | Each applicable trip | Linked visits for the declared cohort | Declared assembly site and identified journeys | Report only service-specific travel and its basis separately for wider modelling and avoid counting shared journeys twice. | Trip and job links, documented measurement and assignment, or evidence of absence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| first_services | assembly_service | N is the distinct count of cart IDs first accepted and handed over in the matched cohort with a qualifying order, complete assembly, continuous title and verified settlement of the separate fee. Later settlement confirms eligibility at the original gate. Duplicate checks, unaccepted jobs and deposits add no units. If N is zero, report cohort balances and no normalized result. | cp_order, cp_custody, cp_release | N in item | unsd-cpc3-2025, gorilla-gor410-manual, angi-cart-assembly |
| custody_reconcile | Owner component and cart movements | For each component identity, reconcile opening stock plus receipts against components included in handed-over carts, verified returns, loss or waste, and closing stock and work in progress. Use the matched parts list for embedded counts. Log internal reissues once and keep measured mass separate from item counts. | cp_custody, cp_release, cp_fates | Reconciled custody balances and exceptions by identity | gorilla-gor410-manual, ghg-protocol-product-2011 |
| attributable_energy | grid_electricity_in | Sum directly traced amounts and verified fractions of the shared remainder over the same job and meter intervals. Reconcile supply, direct and indirect attribution to the declared meter boundary. Report charging once at its supply and retain all unrelated and unresolved amounts separately. | cp_resources, cp_custody, cp_release | Attributable electricity in kWh by supply and unresolved amounts | ghg-protocol-product-2011 |
| normalize_exchanges | All non-reference inventory rows | For each atomic exchange sum the attributable quantity A_i in its own numerator unit and divide by positive N once. Use the same cohort and include supported rework and qualifying losses. Keep unclosed work and unmatched amounts separate. Pool comparable non-overlapping cohorts using their summed attributable quantities divided by their summed N. | first_services, custody_reconcile, attributable_energy, cp_resources, cp_fates | Quantity per accepted assembly service item in the actual exchange unit | unsd-cpc3-2025, ghg-protocol-product-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_eligibility | Jobs and configuration | Verify actual first assembly from discrete new matching parts, four-wheel hand-pull-only nontowable garden specification, ongoing title, separately settled fee and gated acceptance for each included service. | Matched order, purchase or title evidence, kit identification and records of actual work and acceptance |
| dq_quantities | Energy, supplies and waste | Declare data coverage by site, period and configuration. Separate observed zero from unobserved or unresolved amounts. Reconcile actual supplies and residuals by material, and document measurement, uncertainty and any significance-based omission including shared loads and tool capital where relevant. | Verification, tare and calibration records where applicable, supply and waste logs, attribution reconciliation and cut-off assessment |
| dq_cohort | Release, failure and residuals | Close or flag every accepted, failed or held job and link any earlier work or waste to a justified cohort without duplicate use. Retain proof of first custody handover, verified waste fate and treatment assignment, and keep unresolved stock and losses visible. | Dated release, WIP and disposition records and reproducible cohort reconciliation |
| dq_native | Exchange and reference identity | Verify a compatible native service product flow and the actual physical, resource and waste exchange identities and unit support before issuing definitive exchange-based results. Report open identities, missing quantities and separately reported travel coverage. | Native identity and property records, site and supplier evidence and the residual receiver documents |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_actual_assembly | Scope and ownership | Verify the same cart from new discrete customer-owned kit through substantive joining. Reject merely unfolding, unpacking, tightening or commissioning a formed cart, ineligible models and used-cart work, provider ownership of any principal input or the finished cart during the service or an inseparable goods-sale charge. | unsd-cpc3-2025, unsd-isic4-3099, gorilla-gor410-manual, redhawk-utility-assembly |
| v_first_gate | assembly_service | Reproduce N from actual first acceptance, handover and separately settled fee evidence. Require 1 item as the quantitative reference. Fail unverified title, scope, fee or acceptance. Keep the physical return separate and reject duplicate output from follow-up checks, repeat handover or a retroactive settlement posting. | unsd-cpc3-2025, angi-cart-assembly, gorilla-gor410-manual |
| v_balance_and_basis | Inventory and custody | Reproduce row amounts from matching cohorts and native numerator units. Check for double-counted assemblies, missing observations reported as zero, duplicated electricity or waste treatment, unexplained custody differences, unsupported masses and unverified residual credits. Keep a dataset with material gaps incomplete. | ghg-protocol-product-2011 |
| v_claim | Dataset interpretation | Verify that labour, prices, payload capacity, mass and travel were not substituted for first accepted service items. Check separate reporting of travel, actual allocation and linked product boundaries before comparing or combining results. | unsd-cpc3-2025, ghg-protocol-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Gate-to-gate foreground assembly inventory per one eligible new garden-cart service with first accepted handover. |
| downstream_use | Link the service once to the matched physical cart in the owner's model. Add owner kit production, logistics, and other life-cycle stages separately with aligned custody and waste treatment. |
| allowed_use | Customer-owned first assembly with the same intake condition, eligible configuration and accepted handover, with declared site and measured resource coverage. |
| excluded_use | Full cart product footprint, own-account goods sales, factory handling equipment, transport, product safety certification, and after-use work. |
| required_metadata | Job and kit identities, continuing title, fee and settlement, assembly and acceptance evidence, site and reporting window, denominator, allocation, custody, exclusions, travel, waste and data coverage. |
| required_quality_disclosure | State measured, allocated, estimated, not applicable and unresolved portions. Disclose open native flow identities, shared supply coverage, unresolved losses and waste fates and separately reported call-out travel. |
| update_trigger | Changes to ownership or fee structure, kit state or cart configuration, supply or site, gate, material or waste route, or evidence affecting measurement and attribution. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 485](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 ownership and service fee distinction and the residual transport equipment subclass. |
| unsd-isic4-3099 | official_guidance | [United Nations Statistics Division, ISIC Rev. 4 class 3099](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/3099) | Manufacture of hand-propelled vehicles and activity exclusions for factory-type works trucks and decorative restaurant carts. |
| unsd-cpc3-cart-goods | official_guidance | [United Nations Statistics Division, CPC Version 3.0 goods subclass 49930](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/49930) | Separate goods context for non-mechanically propelled vehicles. |
| angi-cart-assembly | literature | [Walmart Business, Angi Utility Cart Assembly, item 772692788](https://business.walmart.com/ip/Utility-Cart-Assembly/772692788) | Separately priced assembly listing for a customer-supplied utility cart and packaging cleanup. A listing does not establish qualifying job records or a transferable fee. |
| redhawk-utility-assembly | literature | [Redhawk Handyman Services, Garage Storage and Utility Equipment Assembly](https://redhawkhandyman.com/garage-storage-assembly-okc) | Independent provider's published customer-supplied boxed garden cart and wagon assembly and product-specific quote. |
| gorilla-gor410 | literature | [Gorilla, GOR410 Steel Utility Cart](https://gorillamade.com/product/gor410/) | Representative four-wheel steel-mesh garden cargo cart with hand-pull-only handle, nontowable declaration and parts diagram. |
| gorilla-gor410-manual | handbook | [Gorilla, GOR410 assembly and operating manual](https://gorillamade.com/wp-content/uploads/2019/01/GOR410-Manual_2020.pdf) | Physical separation and joining of actual cart elements and limits on product use. Establishes the physical route independently of the service listings. |
| ghg-protocol-product-2011 | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 7–10](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Boundary, attributable inputs, subdivision, physical allocation and primary data quality adapted to the declared assembly service. |
