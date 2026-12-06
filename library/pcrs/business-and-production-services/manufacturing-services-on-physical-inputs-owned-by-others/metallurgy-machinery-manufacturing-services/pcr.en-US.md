---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.metallurgy-machinery-manufacturing-services
status: candidate
language: en-US
sync_with: pcr.zh-CN.md
---

# Toll manufacture of a new metal rolling mill work roll

## 1. Scope and Applicability

Apply this rule to a separately charged workshop service that completes one new, individually identified cast-iron work roll dedicated to a civil metal rolling mill, using a traceable near-net new roll blank already owned by the customer. Ownership of the input blank and resulting roll stays with the customer from issue through first accepted handback. Accept either a contractor shop or a bounded contractor work area at the customer's site when custody, responsibility, and attributable environmental loads are documented separately. Eligibility rests on matching ownership, invoice, completed-article acceptance, and custody records from the same order.

The UNSD notes place paid conversion of inputs owned by another unit in CPC 88773 when the provider does metallurgy machinery manufacturing work and does not own the output. ISIC Rev.4 class 2823 explicitly includes rolls for metal rolling mills. The finished roll has physical goods context CPC 44320. Ministry of Commerce findings in India explicitly distinguish the finished roll from the blank, and the UK Competition and Markets Authority and Gontermann-Peipers document commercial work-roll manufacture and its dedicated article identity. Sources `unsd-cpc-explanatory-2025`, `unsd-cpc-structure-2025`, `unsd-isic-2823`, `india-dgtr-rolls-2003`, `cma-ampco-akers-2016`, and `gp-metal-mill-rolls`.

The 2025 KÜZOCM procurement notice for a single upper roll requests manufacture from its cast-iron blank, a conformity certificate and quality passport, and payment upon delivery. The declared smooth-roll form is eligible only if acceptance establishes that it is the complete dedicated article for the order. The purchaser's separate March notice combines manufacture of an upper roll with work on an existing lower roll. The AMR notices also illustrate why a later recutting description cannot establish new blank status. The public notices establish procurement intent and counterexamples. Apply the rule only once the particular order establishes separate paid conversion, continuous title and first accepted release. Breitenbach's complete contract-machining offer corroborates customer blank supply as a commercial service arrangement. Sources `kuzocm-upper-roll-2025`, `kuzocm-combined-rolls-2025`, `amr-work-roll-bids-2023`, `amr-recut-bids-2023`, and `breitenbach-contract-machining`.

Exclude ordinary vendor sale or resale, contractor-origin blanks, generic shafts, blanks still requiring article-defining completion, complete mills, back-up rolls, paper rolls, separately delivered treatment or inspection, maintenance or regrinding of a previously released roll, installation, and production of metal rolled by the customer. Charge environmental burdens against the verified workshop service. Hold an open, mixed, or unidentified order outside this rule until its qualifying portion is documented.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.metallurgy-machinery-manufacturing-services |
| classification_refs | CPC 3.0 88773, narrower. CPC 44320 describes the physical article and ISIC Rev.4 2823 describes the activity. |
| covered_products | Paid first completion of one new dedicated cast-iron work roll for a civil metal rolling mill on a customer's own near-net new roll blank. |
| excluded_products | Goods sale, generic shafts or blanks, back-up and paper rolls, used roll repair or regrinding, inspection- or treatment-only work, complete mill supply, installation and metal rolling output. |
| representative_product | One accepted dedicated work-roll manufacturing service with matching release and customer custody record for one complete new roll. |
| production_route | Recorded external custody issue, attributed workshop conversion, acceptance, and handback to the customer. |
| market_state | Separate work fee for the accepted conversion with title continuously held by the customer. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete a new dedicated metal rolling mill work roll from a customer-owned new cast-iron blank under a paid work order. |
| How much | 1 item of accepted manufacturing service linked to one complete newly released work roll. |
| How well | The signed acceptance identifies the roll and records release as a complete article for the documented fitment category and revision. |
| How long or cycle | One order-linked workshop cycle from documented blank custody to first accepted handback, including attributable corrections before release. |
| reference_flow_link | `roll_manufacture_service_out` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll manufacturing service for a new dedicated metal rolling mill work roll |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Fee line and contract scope, owner and provider roles across both gates, traceable blank and roll identifiers, new input and complete new article states, work-roll fitment category and revision, site and reporting dates, accepted release and custody handback, dispositions and environmental attribution. |

Count the distinct accepted services. The customer's roll is weighed for physical reconciliation and recorded as custody handback. The roll mass, work fee, service visits, and customer throughput do not determine the service count.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_accepted | service reference output | Number of items | item | Count each first accepted workshop handback once using the order and unique roll identifier. Deduplicate inspection and billing entries. Exclude rejections, unusable partial completion, and pending release. |
| custody_net_mass | customer-owned roll metal and residues | Mass | kg | Weigh using traceable calibrated records with tare. Reconcile accepted article mass separately from packaging and segregated residue. Subtract liquid or other material from a wet weighed residue only when independently quantified on the same sample or load and link both records. |
| electric_unit | workshop alternating-current electricity | Energy | kWh, MJ | Preserve metered interval energy and the supply boundary. When required, convert 1 kWh to 3.6 MJ once. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Traceable new near-net cast-iron roll blank issued from the customer's own stock against the fee-bearing work order, with recorded new state at custody. |
| starting_condition_role | Customer material entering documented provider custody and the attributed environmental inventory boundary. |
| product_classification_scope | First completed workshop toll manufacture of a new dedicated cast-iron work roll for a civil metal rolling mill. |
| recursive_input_rule | Track the same identified blank and work in progress through internal moves, correction and holds. Cancel internal transfers from the consolidated gate inventory. |
| upstream_dataset_requirement | The customer's system links the actual incoming blank manufacture and inbound transport once. Link purchased foreground inputs and environmental treatment to compatible providers separately, with original geography, period and unit. |
| disclosure | Declare both gates and custodians, matched period, actual scope, segregated utilities, rejects and residues, external provider links, and any unresolved evidence. |

Facility boundaries alone do not distinguish employer-owned production from work commissioned to an outside contractor. Compare the transaction documents and meter footprints before applying the following rules.

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_title_and_fee | scope at receipt and handback | Match external-to-provider title of the issued near-net blank and new article through both gates against a distinct conversion charge for the same contract. A customer drawing, presence at a buyer site, or description of the article in a quote does not establish title or an earned fee. | `unsd-cpc-explanatory-2025`, `kuzocm-upper-roll-2025` |
| b_workshop_gate | attributable site inventory | Include receiving, attributed shop conversion and support, acceptance, corrective work before release, attributable residue handling, and any required handback protection within the custody interval. End at signed accepted workshop release to customer custody. Exclude incoming blank manufacture, external freight, mill installation and later use. Record third-party treatment separately at the transfer point. | `kuzocm-upper-roll-2025`, `eu-pef-2021` |
| b_finished_state | eligibility on release | Require records proving new blank intake and a complete new dedicated work roll at handback. Exclude generic or incomplete blanks, a previously released roll under recutting, and a partially completed roll that still needs separate article-defining work. If a contract bundles manufacture and repair, apply only to the separately charged and physically attributable new-roll scope. | `india-dgtr-rolls-2003`, `kuzocm-combined-rolls-2025`, `amr-recut-bids-2023` |
| b_site_exchanges | intake, retention, external discharge | Add one atomic exchange per evidenced flow, including each actual energy or material input, residue and emitted species. Classify captured material sent for treatment separately from a measured boundary emission. Mark an exchange absent only with evidence. Preserve unresolved items and withhold complete-inventory status when material data are missing. | `epa-metal-working`, `eu-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `roll_workshop` | Workshop custody, conversion and first release | required | One bounded order cohort with traceable initial issue and first accepted handback plus attributable environmental records. | foreground | per reference flow |

### Process: Workshop custody, conversion and first release (`roll_workshop`)

Record receipt, conversion and release as linked evidence stages within the one foreground process. Site quantities come from actual records. No default yield, mass, energy, water, emission or residue range is specified.

#### Inputs

##### Product flows

###### Customer-owned blank entering custody (`roll_blank_in`)

This input identifies the customer's stock issue. Its prior production belongs to the customer's linked goods system.

- Selected flow: New near-net cast-iron work-roll blank
- Flow property / unit: Mass / kg
- Amount rule: Traceable net received blank mass per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `kuzocm-upper-roll-2025`

###### Workshop electricity (`workshop_electricity_in`)

Record only electricity attributed to the eligible cohort. Verify supply and market with the meter boundary, including if the supply is provided by the customer.

- Selected flow: Electricity, alternating current
- Flow property / unit: Energy / kWh
- Amount rule: Total measured and physically attributed electrical energy per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-2021`

#### Outputs

##### Product flows

###### Delivered toll manufacturing service (`roll_manufacture_service_out`)

The paid conversion is the quantitative reference. Match each service item to one first accepted, identified roll. Record the physical article separately in the custody ledger.

- Selected flow: Toll manufacturing service for a new dedicated metal rolling mill work roll
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-explanatory-2025`, `kuzocm-upper-roll-2025`

###### Accepted new roll handed back (`accepted_work_roll_custody_out`)

Record the customer's complete article after acceptance outside the service quantity. Keep this entry in the physical reconciliation ledger.

- Selected flow: Complete new cast-iron metal rolling mill work roll
- Flow property / unit: Mass / kg
- Amount rule: Net mass of the identified accepted work roll handed back per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-structure-2025`, `gp-metal-mill-rolls`

###### Unused blank returned in customer custody (`unused_roll_blank_return`)

Where an issued blank leaves unworked, match the original blank identifier to the return. Keep count and physical custody separate from accepted release and scrap.

- Selected flow: Unused near-net cast-iron work-roll blank
- Flow property / unit: Mass / kg
- Amount rule: Recorded net mass of unworked blanks returned per reference flow where present.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-2021`

###### Rejected work roll returned to the customer (`rejected_work_roll_custody_out`)

Record a rejected roll returned intact under the customer's custody while the customer retains disposition. The unresolved rejection contributes no accepted service item. A formally documented waste transfer uses the waste row.

- Selected flow: Rejected intact cast-iron work roll
- Flow property / unit: Mass / kg
- Amount rule: Recorded net mass of intact rejected rolls returned under customer custody per reference flow where present.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-2021`

##### Waste flows

###### Cast-iron chips sent to a documented receiver (`cast_iron_chips_waste`)

Use for cast-iron chips segregated by material and managed as waste. Disclose weighing basis and independently track any entrained liquid. Sale or return of a demonstrable separate product requires a different role and review.

- Selected flow: Waste cast-iron chips
- Flow property / unit: Mass / kg
- Amount rule: Net measured mass of segregated waste cast-iron chips per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-metal-working`

###### Rejected roll transferred as waste (`rejected_work_roll_waste`)

Use only for an identified rejected cast-iron roll documented as an intact waste transfer. A held or returned rejected article remains tracked in its own custody state until actual disposition.

- Selected flow: Discarded cast-iron work roll
- Flow property / unit: Mass / kg
- Amount rule: Net measured waste mass of rejected intact rolls per reference flow where present.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-2021`

## 7. Allocation and Co-product Handling

Apply the allocations below after identifying the service cohort and closing the custody ledger. Evidence for one site's arrangement cannot set a default for another site.

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct_first | metered and recorded site loads | Assign disjoint direct records first. For a remaining common measured pool, use a documented physical driver that tracks consumption across every user over the same period. Reconcile direct and attributed totals to the parent measurement and show any idle or unassigned balance. A fee share or roll mass alone is insufficient. | `eu-pef-2021` |
| a_reject_and_correction | related rejects, corrections and open work | Attribute work and residues from evidenced failed attempts and corrections to the same accepted order cohort. Keep open work with its originating order for the subsequent close. Record zero accepted services for a failed-only order and assess its burdens separately unless a traceable link to an accepted order is established. | `eu-pef-2021` |
| a_custody_and_fate | retained title and residue | Treat the physical roll handback as a customer custody transfer. Assign no illustrative share of service burden to it as a saleable co-product. Keep residual custody and treatment documented even if the material has salvage value. If a genuine independent co-product is established, document its role, receiver, and study allocation rule before claiming a complete result. Do not book assumed recycling savings. | `unsd-cpc-explanatory-2025`, `epa-metal-working`, `eu-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_work_order | roll_workshop | Service eligibility and accepted count | Contract, itemized invoice and custody records | Order and work line, owner, provider, blank ID and intake state, linked roll ID and fitment revision, gate timestamps, acceptance status, custody recipient | Match initial blank issue, fee record and first signed release for each physical roll. Record exceptions independently. | item | Each issue and release | Closed cohort from first receipt through accepted handback | Actual contractor workshop or bounded contractor area at buyer site | Count distinct accepted service items in the matched closed cohort. | Signed gates, linked input and roll identifiers, itemized fee and title clauses |
| cp_roll_metal | roll_workshop | Metal custody and reconciliation | Calibrated weigh tickets and inventory records | Order and lot, article state, weighed mass and tare, retained and returned material, separate stock periods, measured uncertainty | Link intake, return and release weigh tickets to the same custody ledger. Distinguish net article or metal from packaging, entrained liquid and separately classified residues. | kg | Each transfer and stock close | Matches order receipt and close, including documented prior work in progress | Segregated stock and gate weighing records | Reconcile opening stock, receipts, article releases, returns, measured residues and closing stock by order. | Calibration, paired gross and tare, custody records and documented mass residual |
| cp_workshop_energy | roll_workshop | Electrical energy | Meter hierarchy and interval readings | Meter, parent meter, supply class, geography, interval, measured kWh, order and full served population, physical driver, uncertainty | Match meters and account for direct and shared loads once. Use direct meter data or a defensible driver for the remaining measured pool. | kWh | Each matched meter interval | Same workshop intervals contributing to the closed cohort | Contractor-attributed loads and attributable site support | Sum disjoint attributable energy before dividing by accepted cohort count. Keep unresolved energy as a data gap. | Meter records, reconciliation, served-population log and supply record |
| cp_disposition | roll_workshop | Measured residues and direct releases | Waste manifest, material register and environmental monitoring | Cohort, stream, mass and tare or species quantity, compartment, held stock, ownership and fate, receiver, measurement method | Trace each actual segregated stream to its disposition and measurement. Use separately documented environmental records for direct releases. | Recorded native unit by atomic stream | Each transfer and monitored interval | Cohort interval, with open stocks carried separately | Workshop and recorded first transfer receiver | Sum distinct quantities by specific flow and fate, without counting a physical transfer as a direct release. | Matched manifest, calibrated mass, sampling or permit record, custody handoff |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_accepted_count | roll_manufacture_service_out | N is the number of unique first accepted and handed-back rolls on proven eligible work lines. Exclude incomplete, held and rejected articles and duplicated records. Require N greater than zero for a normalized dataset. | cp_work_order | N accepted service items | `unsd-cpc-explanatory-2025` |
| c_normalize | all inventory rows | Divide each attributable cohort total by the same N. The service row is N divided by N. Preserve original measurement and the numerator unit for each row. | cp_work_order, cp_roll_metal, cp_workshop_energy, cp_disposition | Exchange quantity per reference flow | `eu-pef-2021` |
| c_metal_closure | roll_blank_in, accepted_work_roll_custody_out, unused_roll_blank_return, rejected_work_roll_custody_out, cast_iron_chips_waste, rejected_work_roll_waste | On a consistent net-metal basis, subtract accepted, unused returned, rejected returned, waste, other measured metal releases and closing stock from the sum of opening stock and issued metal. Compare the residual with documented measurement uncertainty. Keep liquids separate. | cp_roll_metal, cp_disposition | Unexplained net-metal difference in kg and its uncertainty | `epa-metal-working`, `eu-pef-2021` |
| c_meter_remainder | workshop_electricity_in | From the common measured total subtract already assigned direct measurements. Multiply the nonnegative remainder by the order's physical-driver share of the full matched pool. Add the disjoint direct quantity. Disclose and resolve any unmatched remainder before claiming completeness. | cp_workshop_energy, cp_work_order | Attributable cohort electricity in kWh | `eu-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_order | service eligibility | Match the new starting blank and complete roll to one priced work line and verify continuous customer ownership and signed first handback. Unresolved title, starting condition, charge, or completeness disqualifies the order from this inventory. | Contract, fee line, material custody and signed acceptance |
| q_quantity | denominator and every attributed exchange | Use actual records representing the same closed cohort of identified work. Report measurement coverage and uncertainty, including any temporary open allocations. A proxy for throughput, yield, or a commercial offer cannot substitute for site evidence. | Accepted count, reconciled meter and scale records, stock bridging and quality notes |
| q_native | identities, omissions and external links | Verify each native flow type, definition, property, unit and study-specific provider or receiver before assigning an exchange link. Preserve unresolved evidence and distinguish it from documented absence. | Native readback, environmental records and actual provider and receiver correspondence |

## 9. Validation Rules

Use these rules to decide whether a data package represents the same scoped service. A checked measurement relationship by itself establishes neither article applicability nor inventory completeness.

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_eligible | contract and gate | Require same-order new-blank provenance, retained title, separate paid work, and first signed completion and handback of the dedicated work roll. Fail eligibility on a supplier goods purchase, previous roll service, incomplete output, or unknown ownership. | `unsd-cpc-explanatory-2025`, `kuzocm-upper-roll-2025`, `kuzocm-combined-rolls-2025` |
| v_count | reference and cohort | Require one service item per qualifying first handback and verified positive cohort count. Check every normalized numerator uses that denominator with a consistent period, independently of the physical mass. | `eu-pef-2021` |
| v_reconcile | mass, energy and dispositions | Reject negative or duplicated quantities. Require net-metal closure within evidenced uncertainty, direct and shared energy reconciliation, and one documented fate per measured transfer. Report measured release separately from wastes and retained custody. | `epa-metal-working`, `eu-pef-2021` |
| v_completion_claim | dataset limits | Disclose actual omissions and unresolved native or provider links, plus whether the customer links its blank inventory separately. An unresolved material gap rules out a complete result. No unearned service item, implicit credit or anonymous industry mean is permitted. | `unsd-cpc-explanatory-2025`, `eu-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Gate-to-gate foreground of a bounded work-roll toll manufacturing service, with a separate material custody ledger. |
| downstream_use | `secondary_dataset` or `background_dataset` only for a confirmed comparable customer work order with complete eligible evidence and verified compatible links. |
| allowed_use | Add site-attributed service inventory once to the matching customer's supplied-blank and finished-article system. |
| excluded_use | Full cradle-to-gate roll goods, rolled metal output, repair service, generic shaft or blank work, and cross-site estimates lacking comparable eligibility and physical evidence. |
| required_metadata | Site and period, contract model and fee link, blank and roll identity and state, title and gates, accepted count, meter boundaries, waste fate and link evidence. |
| required_quality_disclosure | Report unresolved identities, missing measured flows, shared-load method, mass residual and uncertainty, and any incomplete upstream or downstream links. No public source establishes an attributable numeric default. |
| update_trigger | Different site, custody or fee model, material or article state, changed acceptance gate, load attribution, residue fate or native links requires reassessment. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-explanatory-2025 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 483](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 ownership, consideration and 88773 service scope. |
| unsd-cpc-structure-2025 | official_guidance | [UNSD CPC 3.0 Structure, 30 June 2025, 44320](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Structure_30Jun2025.csv) | Goods classification of the physical article. |
| unsd-isic-2823 | official_guidance | [UNSD ISIC Rev.4 class 2823](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2823) | Includes manufacture of metal rolling mills and their rolls. |
| india-dgtr-rolls-2003 | official_guidance | [Government of India, Final Findings of 2 July 2003, section C.4(ii)–(iii)](https://dgtr.gov.in/sites/default/files/2024-06/Final-Finding_8.pdf) | Distinct finished article and blank. Goods supply is separate context. |
| cma-ampco-akers-2016 | official_guidance | [UK CMA, Ampco-Pittsburgh/Åkers, §§25–30](https://assets.publishing.service.gov.uk/media/5704d9bd40f0b6038500004b/Decision_160226_-_AmpcoAkers.pdf) | Actual commercial work-roll categories and custom manufacture. |
| gp-metal-mill-rolls | extension_guidance | [Gontermann-Peipers, Rolls product portfolio, Work Rolls](https://www.gontermann-peipers.de/en/rolls/) | First-party commercial manufacture and distinct work-roll article category. |
| kuzocm-upper-roll-2025 | extension_guidance | [KÜZOCM, Tender.Pro procurement notice 1040850, 6 May 2025, first item and payment conditions](https://www.komtender.ru/tender/2316417706) | Buyer-authored notice reproduced in the linked original export. Single upper roll from buyer blank with request for conformity records. No award or executed release evidenced. |
| kuzocm-combined-rolls-2025 | extension_guidance | [KÜZOCM, Tender.Pro procurement notice 1017928, 13 March 2025, first item](https://www.komtender.ru/tender/2351027508) | Buyer-authored notice reproduced in the linked original export. Distinguishes new upper work from work on an existing lower roll in the combined scope of the requested offer. |
| amr-work-roll-bids-2023 | extension_guidance | [AMR, B2B-Center notice 3468400, 23 October 2023](https://www.b2b-center.ru/market/view.html?id=3468400) | Solicitation of work-roll manufacture from a toll blank and quoted work consideration. Archive reports zero bids. |
| amr-recut-bids-2023 | extension_guidance | [AMR, B2B-Center notice 3478505, 1 November 2023](https://www.b2b-center.ru/market/view.html?id=3478505) | Related recutting solicitation. An order description alone leaves the new-blank condition unverified. |
| breitenbach-contract-machining | extension_guidance | [Breitenbach, Contract Machining, Partial and Complete Manufacturing](https://www.breitenbach.de/en/turning) | General offer for complete machining with customer blanks. |
| epa-metal-working | official_guidance | [US EPA, Guide to Industrial Assessments for Pollution Prevention and Energy Efficiency, §§5.4.1–5.4.2](https://www.epa.gov/system/files/documents/2021-07/pretreatment_industrial_assessments.pdf) | Contract shop context, separate waste and measured environmental inventory categories, without quantity defaults. |
| eu-pef-2021 | method_factor | [Commission Recommendation (EU) 2021/2279, Annex I §§3.2, 4.2, 4.5–4.6](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A32021H2279) | General foreground inventory, subdivision, physical attribution and data quality methods. |
