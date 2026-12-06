---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.power-driven-hand-tool-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract assembly of customer-owned handheld electric drills

## 1. Scope and Applicability

Apply this rule to fee-paid factory assembly of a new, ordinary non-impact handheld drill with a self-contained electric motor. The customer supplies the prepared motor-drive and housing as principal physical articles and retains title to them, the work in progress and the completed drill through first documented factory acceptance and physical handback. Identify the actual power-supply configuration from the accepted product record, and use one configuration per cohort. The self-contained motor defines the product family. Do not infer a mains or battery-powered configuration from a catalogue illustration. [unsd-cpc30-notes-2025] [unsd-isic4-2818] [wco-hs2022-ch84]

Match the actual paid conversion charge, customer material receipt and issues, and first accepted physical return to the same order and lot. Confirm continuing ownership from contract and stock records. A provider's quotation, customer-owned drawings, tooling, a supplied accessory, or an invoice for finished goods gives insufficient evidence of this service. Customer acceptance may be delegated where signed documents connect the acceptance, transfer authority and actual handback. Apply the method to existing factory records for environmental and custody accounting. Other powered hand tools, hammer and impact drills, stationary drilling machines, drill bits, separate motors or parts, battery manufacture and processing, provider-owned goods sales, repair or refurbishment, standalone inspection or packing, design, installation, field drilling and subsequent tool use fall outside the scope. [unsd-cpc30-notes-2025] [unsd-isic4-2818] [wco-hs2022-ch84]

Biazet lists drills and describes power-tool assembly and testing. Its images illustrate solutions close to its production implementations. Its separate Polish manufacturing offer distinguishes assembly from the customer's physical parts from turnkey sourcing and mixed sourcing. Manufacturing Partners independently offers complete electromechanical assembly and testing from customer-supplied components. These offers support the feasibility of the selected route. Biazet's standard customs-backed contract instead gives the provider title to components and products until sale. Fumax describes an actual power-tool project with a customer-supplied display and battery holder, with most materials sourced by Fumax. Kangping discloses paid subcontract processing of parts using company-purchased materials, with work-order issue, acceptance, return and settlement. The public sources establish neither a qualifying complete accepted drill lot under continuing customer title nor a measured environmental range. [biazet-power-tools] [biazet-assembly-service] [biazet-customs-ownership] [manufacturing-partners-assembly] [fumax-power-tool-supply] [kangping-ipo-2020]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.power-driven-hand-tool-manufacturing-services` |
| classification_refs | See the manifest and canonical mapping for the CPC 3.0 service relation and decision. CPC 3.0 44232 and HS 8467.21 identify the physical drill family only. |
| covered_products | Paid initial factory assembly from customer-owned principal prepared motor-drive and housing articles into a complete new ordinary non-impact handheld electric drill, with continuing customer title. |
| excluded_products | Goods sales, other powered hand tools, hammer or impact drills, drill parts and accessories alone, stationary drilling equipment, battery manufacture or processing, repair, engineering design, downstream use and packing or inspection alone. |
| representative_product | New complete non-impact handheld drill with integral electric motor in the declared configuration at first accepted factory handback. |
| production_route | Receipt of customer stock, physical conversion into a complete drill, conforming inspection and first workshop handback under one fee-paid order. |
| market_state | Completed, accepted and returned factory conversion service on a new complete drill prior to downstream use. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed paid factory assembly service for a new customer-owned ordinary non-impact handheld electric drill. |
| How much | Service for one distinct complete drill of the declared configuration first accepted and physically handed back at the factory. |
| How well | An authorized acceptance record confirms a conforming complete new tool and joins to the actual custody transfer for the same order and serial or uniquely attributable lot. |
| How long or cycle | One closed, site-specific cohort of comparable paid conversion work from receipt through linked first acceptance and handback with reconciled inputs, resource use and dispositions. |
| reference_flow_link | `drill_conversion_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract assembly service for an accepted customer-owned handheld electric drill |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | customer order and paid conversion record; title and receipt identifiers for principal motor-drive and housing articles; factory and dates; accepted model revision and power-supply configuration; continuous customer ownership from principal articles through finished tool including work in progress; serials or deduplicated lot counts; linked first factory acceptance and physical handback; included accessories or separate transfers; cohort coverage with stock reconciliation and utility attribution |

The service and the physical custody handback represent the same accepted event. Count one reference unit. Retain net mass and physical object counts as separate reconciliation data. Native count support requires a compatible service flow identity for dataset binding.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_reference` | Reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Use one distinct complete drill at matched first acceptance and physical factory handback. Remove duplicate records and assign each accepted physical unit to one cohort. |
| `mass_for_custody` | Physical goods and off-gate material accounts | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Record attributable net mass separately from accepted count. Use calibrated weighing or traceable measured mass and the actual tare. Remove separate shipping packaging and loose accessories from drill net mass and account for them separately if they cross the gate. |
| `energy_units` | Purchased grid electricity | Energy | kWh or MJ | Preserve original readings and attributable electricity in kWh. Convert to MJ by multiplying by 3.6 once if MJ is the declared reporting unit. |
| `same_cohort` | Per-item reporting | Number of items | item | Use the positive, deduplicated accepted handback count and associated material, utilities and disposition account for the same closed site, period and model revision and configuration. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Traceable receipt of new customer-owned prepared motor-drive and housing articles at the assembly factory under the paid conversion order. |
| starting_condition_role | Receipt opens the foreground custody ledger. The upstream supply of those articles remains a separate background interface. |
| product_classification_scope | Fee-paid factory conversion of owner-held principal parts into a new complete ordinary non-impact handheld electric drill with integrated electric motor, through first accepted physical factory handback. |
| recursive_input_rule | Treat in-shop transfers and eligible rework of the same order as internal. A separately contracted conversion stage requires a non-overlapping boundary and linked scope evidence. |
| upstream_dataset_requirement | Keep principal-stock and other purchased goods quantities, inbound freight and background supply linkable from the actual boundary. In a linked product study count each upstream supply or treatment once. |
| disclosure | Record owner and order basis, date and site span, model revision and actual power arrangement, acceptance and handback evidence, record exclusions, uncertain material fates and background interface coverage. |

### Eligibility and ownership

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `scope_order` | Same conversion order and lot | Apply when the same closed order and lot have records of title to both principal articles, work in progress and the complete drill, a separately paid conversion fee, complete new drill classification and first accepted physical handback. Use signed order terms and consistent issue, acceptance, settlement and custody records to establish those facts. An eligible mixed supply order may include separately recorded incidental shop purchases if the customer still supplies both principal articles and always owns the completed tool. Where the provider owns the completed article pending a goods sale, exclude the order. Where the title, fee or handback facts are uncertain, treat eligibility as unresolved. | `unsd-cpc30-notes-2025`, `biazet-assembly-service`, `biazet-customs-ownership`, `wco-hs2022-ch84` |
| `gate_to_gate` | Recorded factory activities | Include receipt and internal handling, assembly activity, recorded inspection and factory verification, attributable setup and idle, same-order rework, and recorded handback materials and other outputs through the factory gate. Exclude upstream part manufacture, transport outside that gate, field work, installation and consumption in use from the foreground. Link separately modelled logistics and upstream supply where the goal requires them. | `biazet-power-tools`, `biazet-assembly-service`, `jrc-ilcd-2010` |
| `actual_fates` | Gate-crossing materials | Record usable returns, finished goods custody, rejects and collected residual streams according to measured state and actual destination. Keep in-shop rework and quarantine inventory internal until final disposition. Link downstream treatment separately from the workshop and record emissions only at their actual release boundary. | `kangping-ipo-2020`, `jrc-ilcd-2010` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `drill_order` | Contract factory conversion of a handheld electric drill | `required` | One eligible customer-owned order or closed cohort of eligible orders of the same site, model revision and configuration. | Environmental foreground and linked custody ledger. | 1 item of matched first accepted and physically handed-back drill conversion service |

### Process: Contract factory conversion of a handheld electric drill (`drill_order`)

#### Inputs

##### Product flows

###### Customer-owned prepared electric drill motor-drive assembly (`motor_drive_in`)

Trace ownership and receipt of the prepared motor-drive unit issued to the order. If the actual motor and drive arrive as separate goods, preserve their distinct exchange identities in the site dataset.

- Selected flow: Customer-owned prepared electric drill motor-drive assembly
- Flow property / unit: Mass / kg
- Amount rule: Net motor-drive assembly mass received in the closed cohort divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `biazet-assembly-service`

###### Customer-owned prepared molded drill housing assembly (`housing_in`)

Trace the separately received prepared housing article to the same order. Identify the actual material and distinguish separate gate-crossing housing parts if applicable.

- Selected flow: Customer-owned prepared molded drill housing assembly
- Flow property / unit: Mass / kg
- Amount rule: Net housing assembly mass received in the closed cohort divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `biazet-assembly-service`

###### Purchased grid electricity at the assembly workshop (`grid_electricity`)

Include actual grid supply serving the eligible activities. Identify the supply region and voltage and reconcile metered disjoint intervals or loads before attribution.

- Selected flow: Purchased grid electricity at the assembly workshop
- Flow property / unit: Energy / kWh
- Amount rule: Direct and physically attributed metered grid electricity divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `jrc-ilcd-2010`

###### Corrugated shipping box supplied to the workshop (`carton_in`)

Include when supported by receipt and issue records. Account for boxes brought with incoming material and boxes purchased for handback by their actual origin. Track reusable boxes by stock and actual transfers.

- Selected flow: Corrugated shipping box supplied to the workshop
- Flow property / unit: Mass / kg
- Amount rule: Measured net box mass entering the cohort account divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `jrc-ilcd-2010`

#### Outputs

##### Product flows

###### Contract assembly service for an accepted customer-owned handheld electric drill (`drill_conversion_service`)

This is the sole quantitative reference. Match first acceptance, new complete tool identity, custody handback and actual conversion fee.

- Selected flow: Contract assembly service for an accepted customer-owned handheld electric drill
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `unsd-cpc30-notes-2025`

###### Accepted customer-owned complete handheld electric drill (`drill_custody_out`)

Record the actual customer custody transfer once. This companion physical ledger supports mass closure. Mark the relationship to the service reference and prevent a second reference or co-product charge.

- Selected flow: Accepted customer-owned complete handheld electric drill
- Flow property / unit: Mass / kg
- Amount rule: Net mass of accepted and handed-back drills in the cohort divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `unsd-cpc30-notes-2025`

###### Unused customer-owned prepared electric drill motor-drive assembly (`motor_drive_return`)

Include where unused prepared units are returned to the owner in usable condition. Preserve the original lot, and separately account for rejects by their actual fate.

- Selected flow: Unused customer-owned prepared electric drill motor-drive assembly
- Flow property / unit: Mass / kg
- Amount rule: Net mass of evidenced usable motor-drive assemblies returned divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `kangping-ipo-2020`

###### Unused customer-owned prepared molded drill housing assembly (`housing_return`)

Include where unused prepared housings are returned to the owner as usable stock. Check the net weight and lot against actual returns.

- Selected flow: Unused customer-owned prepared molded drill housing assembly
- Flow property / unit: Mass / kg
- Amount rule: Net mass of evidenced usable housing assemblies returned divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `kangping-ipo-2020`

###### Corrugated shipping box handed back with the drill (`carton_out`)

Account only for corrugated boxes physically transferred with accepted drills. Report disposal or return of empty cartons and each other packaging article on its own evidenced line.

- Selected flow: Corrugated shipping box handed back with the drill
- Flow property / unit: Mass / kg
- Amount rule: Net mass of boxes transferred with accepted handbacks divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `jrc-ilcd-2010`

##### Waste flows

###### Discarded complete handheld electric drill (`rejected_drill_waste`)

Include a terminally rejected intact drill only where gate transfer as waste is documented. Keep repairable work in progress, usable returns and dismantled material fractions in their separate accounts.

- Selected flow: Discarded complete handheld electric drill
- Flow property / unit: Mass / kg
- Amount rule: Net mass of discarded complete drills transferred as waste divided by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `jrc-ilcd-2010`

Where records establish an additional cross-boundary exchange, add a separately named atomic row for the actual article, consumable, utility, waste or elementary flow. Account for each separately received or transferred component, including a separately transferred battery pack if present as an accessory. Where an installed article belongs to the accepted configuration, include its measured mass in the tool's net mass without repeating it as a physical output. One shared activity record may support several distinct quantities. Document evidenced absence separately from missing evidence. The available sources supply no transferable data ranges for this route.

## 7. Allocation and Co-product Handling

### Shop utilities and shared resources

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `shared_resources` | Each disjoint shared pool | Use for each disjoint utility or shared resource pool covering qualifying and other work in the measured interval. Prefer separate measurements and independently traceable issues. If a shared pool remains, define its physical causal driver with site evidence and divide by the total driver across all work actually served, including unrelated jobs. Use load-weighted logged time for a shared electrical activity only where measured load and time support the attribution. Keep sign, units, direct readings, setup, idle and test coverage auditable. Where meter and scope do not reconcile or a supported driver is absent, record unresolved coverage. Fees and tool prices do not allocate energy. | `jrc-ilcd-2010` |
| `rework_and_rejects` | Associated failed work and rework | Keep all eligible cohort attempts, attributable rework and verification, by lot, in the resource numerator. Use only the distinct first accepted handback count as denominator. Retain and qualify failed cohort costs where relevant, and leave normalization unresolved if the cohort has no accepted tool. | `jrc-ilcd-2010`, `kangping-ipo-2020` |
| `custody_and_recovery` | Physical handback, usable returns and waste | The owner's drill and unused stock are physical custody outputs. Retain their quantities without co-product allocation. Record treatment or recovery by actual fate without an assumed credit. If a genuine additional commercial output is evidenced, hold this single-service profile for a separate multifunctionality decision. | `unsd-cpc30-notes-2025`, `jrc-ilcd-2010` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Keep the following evidence ledgers as linked records at order or site level. Binding a formal exchange-level protocol requires a verified compatible native flow.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order` | `drill_order` | Reference eligibility and count | Contract, material custody, paid fee and gate record | order and lot IDs, ownership clauses, receipts and issues by article, model revision, supply configuration, acceptance ID and time, unit or mutually exclusive lot count, physical handback and recipient, invoice allocation and matched settlement | Join signed order records to paid conversion, first accepted units and authorized actual first physical handback. Reconcile canceled, duplicated and corrected records. | item | Each order, lot and gate event | From receipt through paid settlement and reconciled handback | One assembly factory and its physical handback gate | per 1 item reference flow | Signed agreement and receipt, goods-versus-service evidence, first acceptance and linked custody proof, settlement trace |
| `cp_material` | `drill_order` | Principal, supplementary and packaging articles and physical outputs | Material, weighing and custody ledger | lot, article, owner, disposition, quantities and units, opening and closing stocks including work in progress, gross, tare, calibrated net readings, measured constituent linkage if used | Check calibrated or independently traceable net mass by article and state and reconcile intake, shop issue, installation in the accepted configuration and gate movements. Keep packaging, loose accessories and reusable stock separate. | kg | Each receipt, issue, weighing or disposition and cohort close | Same order dates or supported period closing with carryover | Workshop stores, internal activity, release and handback gate | per 1 item reference flow | Scale calibration, lot and article records, tare proof and distinct stock/disposition evidence |
| `cp_electricity` | `drill_order` | Actual purchased grid electricity | Meter, activity and verification records | supply region and voltage, main and submeter IDs, disjoint load/interval IDs, kWh readings, qualifying and other jobs, directly assigned kWh, driver values, setup, standby, and factory verification coverage | Reconcile assigned direct loads and residual shared pool to the electricity account. Associate actual production, failed work and factory-verification activity with the appropriate pool or direct reading. | kWh | For each shift or decision interval with matching jobs and meter coverage | Measured job intervals and common shared intervals of the same cohort | Workshop, factory verification and measured auxiliaries | per 1 item reference flow | Meter identity and calibration, overlap check, supply evidence and documented driver support |
| `cp_disposition` | `drill_order` | Repairable quarantine, returns and residual fates | Nonconformance, weigh and gate-transfer ledger | order, articles and lots, status and disposition, authorized rework linkage, net mass, receiver, transfer date, handling destination, measured release and receiving compartment where relevant | Identify distinct gate events and reconcile waste receipts, reusable returns and workshop residuals to actual documented fates. Recover pending stock from the closing inventory. | kg by measured article or waste stream | Each failed attempt, disposition or stock close | Reconciled period for included work and actual disposition | Workshop and actual handback or waste gate | per 1 item reference flow | Rework and rejection records, weigh evidence, receiver documents and actual fate, cross-check against custody ledger |
| `cp_coverage` | `drill_order` | Remaining foreground activities and releases | Coverage and environmental measurement register | activity and supply identifier, measured quantity and unit, period, inclusion/absence/unresolved status, boundary, receiving compartment or treatment destination, coverage and uncertainty | Cross-check site accounts and actual activity records. Identify each material, utility and elementary exchange separately where present. Distinguish documented absence from missing or inadequate measurements. | Original measured exchange unit | Each cohort and any material boundary change | Matched accounting and monitoring window | Assembly workshop, identified utilities and actual release points | per 1 item reference flow | Provenance, coverage and instrument evidence, detection limits where applicable and stated omissions |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `unique_accepted_count` | Reference conversion service | N is the count of distinct eligible drills with both first acceptance and actual physical factory handback. For lot-only records require unique, mutually exclusive lot counts validated across first releases and reversals. A repeated test, rework or split handback cannot add another unit. | Matched title record; paid charge; material receipt; accepted new configuration; acceptance record; transfer record | Positive N of the closed cohort in item | `unsd-cpc30-notes-2025` |
| `attribute_pool` | Each proved shared pool | Attribute measured residual pool quantity multiplied by the qualifying measured driver divided by the positive sum of the driver for all jobs served. Close direct and allocated quantities to the complete meter or stock and record unsupported attribution as unresolved. | Reconciled residual pool; job activity; validated driver across all served work | Attributable amount in the original measured unit | `jrc-ilcd-2010` |
| `normalize_item` | All inventory rows | Divide reconciled attributable quantities by positive N. Retain original numerator units. If electricity is reported in MJ, convert the attributable kWh with factor 3.6 once. Keep the custody mass and count separate. | Attributable direct and shared quantities; N; metered units; recorded conversion | Exchange quantities per 1 item reference flow | `jrc-ilcd-2010` |
| `reconcile_materials` | Physical custody balance | Opening stock plus receipts equals accepted net articles, usable returns, other documented physical exits, verified losses and closing stock including pending units. Reconcile by article and lot before balancing the whole configuration. Use traceable constituent records to assign component amounts inside accepted tools only where available. Track packaging apart from net drill mass. Compare the residual against documented weighing uncertainty and investigate discrepancies without assuming a waste fate. | Net measurements; issues; custody; component relationships; packaging; nonconformance record; stock records | Reconciled physical mass account with an independently disclosed balance difference | `kangping-ipo-2020`, `jrc-ilcd-2010` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `qualify_order` | Each included order and lot | Match documented continuous customer title, both principal owner-stock articles, actual separate payment, complete declared drill configuration and authorized first accepted physical handback. | Contract and receipt, issue and stock ledger, paid invoice and transaction, conformance and gate record |
| `match_period` | All recorded stocks, resources and dispositions | Match each item to the cohort, account for opening and closing balances and cross-period records, and document unmatched observations, sampling and uncertainty. | Order and cohort reconciliation, dated meter interval map, material and disposition ledgers |
| `disclose_gaps` | Reported zero, exclusion or missing estimate | Establish absence from affirmative evidence. Mark missing data unresolved, and disclose scope, representativeness, measurement uncertainty and unverified exchange identities. | Evidence register, calibration and provenance, uncertainty basis and bounded coverage report |

## 9. Validation Rules

### First qualifying handback

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_acceptance` | Each first accepted physical handback | Validate the reference from title, settlement, first acceptance and actual physical handback evidence for the same complete new tool and cohort. Check both principal articles, work-in-progress and finished title, separate paid charge, configuration and the deduplicated count. Reject provider-owned goods sales, repair return, inspection-only or packing-only lots. Hold uncertain title, charges or links for review. Check that a test repeat, amended acceptance record or physical split shipment contributes at most one unit per unique accepted drill. | `unsd-cpc30-notes-2025`, `biazet-customs-ownership` |
| `validate_resources` | Unit and meter coverage | Check a single positive N and same-cohort ratios, consistent units, full meter and driver coverage and no overlap between direct and shared quantities. Report unresolved results when evidence is incomplete or materially inconsistent. | `jrc-ilcd-2010` |
| `validate_material_closure` | Physical balance and fate | Verify disjoint net stock, incoming and outgoing amounts, pending units, rework, returns and recorded waste. Check calibrated tare, actual packaging and whether discrepancies exceed the documented uncertainty. Confirm actual receiver fate and distinguish custody from a modeled co-product. | `kangping-ipo-2020`, `jrc-ilcd-2010` |
| `validate_completeness` | Dataset completion and use | Disclose checks performed, omissions and material evidence gaps. A dataset with disputed eligibility, unresolved material balances, unsupported pool attribution or unidentified required flows remains incomplete for native or linked-study use. | `jrc-ilcd-2010` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific unit-process foreground for a paid conversion service with a separate physical custody account. |
| downstream_use | Link an eligible owner-held drill study to the assembly service and trace compatible upstream components and downstream activities separately. |
| allowed_use | Attributional environmental accounting for evidenced new standard non-impact hand-drill orders with matched fee, title, acceptance and handback. |
| excluded_use | Other drill configurations pooled without subdivision, provider-owned goods, sector-average drill manufacture, full product life cycle, conformity certification, engineering or operating instructions. |
| required_metadata | Declared site and time, qualified order, model revision and power configuration, accepted count, ownership and paid settlement provenance, acceptance and handback supporting evidence. |
| required_quality_disclosure | Coverage, disjoint meter attribution and driver, material balance and closures, included retries, receipts and fate, measured uncertainty and unresolved identity or linked-activity gaps. |
| update_trigger | New owner arrangement, source route, power configuration, test or acceptance gate, site, meter attribution, dispositions or measurement coverage that materially changes the account. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc30-notes-2025 | official_guidance | [UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), pp. 232, 473, 483 | Division 88 ownership and service fee boundary, subclass 88768, and subclass 44232 for the physical tool |
| unsd-isic4-2818 | official_guidance | [UN Statistics Division, ISIC Revision 4 class 2818](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2818) | Activity class includes powered hand drills |
| wco-hs2022-ch84 | official_guidance | [World Customs Organization, HS 2022 Chapter 84](https://www.wcoomd.org/-/media/wco/public/global/pdf/topics/nomenclature/instruments-and-tools/hs-nomenclature-2022/2022/1684_2022e.pdf?la=en), 8467.21 | Exact drill subheading under tools with a self-contained electric motor, as physical goods context |
| biazet-power-tools | extension_guidance | [Biazet, Power Tools](https://www.biazet.pl/en/elektronarzedzia/) | Listed drill implementations and power-tool activity, with illustrative examples and no order-level title evidence |
| biazet-assembly-service | extension_guidance | [Biazet, Usługa montażu](https://www.biazet.pl/usluga-montazu/) | Full assembly and verification service offer using customer parts, contrasted with turnkey or mixed supply |
| biazet-customs-ownership | extension_guidance | [Biazet, Customs Services](https://www.biazet.pl/en/uslugi-celne/) | Standard provider title through goods sale and possible variation by contract |
| manufacturing-partners-assembly | extension_guidance | [Manufacturing Partners, Electromechanical Assembly](https://manufacturing.partners/en/electromechanical-assembly/) | Independent commercial offer of complete electromechanical assembly and testing from supplied customer parts, without a specific drill order |
| fumax-power-tool-supply | extension_guidance | [Fumax, Customer-Supplied Components in EMS Manufacturing](https://fumaxtech.com/customer-supplied-components-ems/) | Actual hybrid customer supply for power tools, without a qualifying drill title and fee chain |
| kangping-ipo-2020 | literature | [Kangping Technology (Suzhou) Co., Ltd., IPO prospectus](https://disc.static.szse.cn/disc/disk02/finalpage/2020-10-30/31730ac8-9e4d-4747-a3ee-5160394ad690.PDF), p. 1-1-102 | Actual fee-paid consigned processing at part level, with issue, inspection and closure records |
| jrc-ilcd-2010 | handbook | [European Commission JRC, ILCD Handbook General Guide for Life Cycle Assessment, Detailed Guidance](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf), sections 7.4–7.9 | Subdivision, physically supported attribution, foreground collection and inventory reconciliation principles |
