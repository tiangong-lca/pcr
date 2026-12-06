---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.fur-apparel-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Custom manufacture of lined furskin mittens from customer-owned furskin

## 1. Scope and Applicability

This PCR covers separately charged workshop manufacture of a new matching left and right pair of lined mittens for ordinary apparel use. The back and palm of each mitten are made from the customer's natural furskin, already garment-dressed on receipt with hair or wool retained. A separate lining is required. The customer owns the principal stock and both finished mittens continuously. One fee-based service is complete at the first documented conforming return of the matched pair to that owner. Require the actual order, separate conversion charge, material custody and acceptance evidence, including a component-level record of palm construction and material.

This is a narrower part of CPC 3.0 subclass 88222 under Division 88. ISIC Rev. 4 class 1420 supports the clothing-accessory boundary, while CPC 3.0 subclass 28320 describes the associated goods. For the finished goods boundary, WCO HS 2022 Chapter 43 Note 2(c) places gloves, mittens and mitts consisting of leather with either furskin or artificial fur in heading 42.03. Exclude leather-and-furskin combinations. The USA Foxx beaver mittens with buckskin leather palms are an example of this excluded construction. Exclude own-account goods manufacture or sale, dressing and dyeing services (88231), other apparel manufacturing services (88221), raw furskin production, headgear, articles merely trimmed with fur, artificial fur, repair or alteration of an existing item, unlined articles, other fur accessories and products with protective or specialist use claims. Coverage starts from existing legally documented stock. Unidentified, legally undocumented or protected-species stock, and sourcing, animal handling and acquisition processes are outside this PCR.

ZenoFurs describes lined natural-furskin mittens with sheepskin-fur palms and a wool lining. USA Foxx and Volk Furs illustrate the separate service of sewing with supplied fur. Use actual order records to establish that the service and eligible construction coincide for the modelled pair.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.fur-apparel-manufacturing-services |
| classification_refs | CPC 3.0 88222, Fur apparel manufacturing services, narrower service scope |
| covered_products | Paid manufacture of a new matching pair of ordinary lined mittens with the back and palm of each mitten made of the owner's already garment-dressed natural furskin |
| excluded_products | Own-account goods, leather-and-furskin combinations, other accessories, headgear, mere fur trim, artificial fur, raw furskin production, dressing and dyeing, repair, alteration, unlined and protective or specialist articles |
| representative_product | One accepted workshop conversion service for a matched left and right pair of lined natural-furskin mittens returned to the same owner |
| production_route | Matched receipt and condition review, selection and cutting, lining and sewing, inspection, any correction before acceptance, packing where used, and owner return |
| market_state | Completed paid sewing service at first documented accepted workshop handback to the same owner |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Manufacture a new matching left and right pair of ordinary lined mittens with the customer's garment-dressed natural furskin forming the backs and palms |
| How much | One service item per accepted matched pair |
| How well | Both constituent mittens meet the order's agreed size, left/right match, palm and back construction and materials, lining, workmanship and finish checks |
| How long or cycle | One complete conversion cycle through first documented acceptance and return of the matched pair to the same owner |
| reference_flow_link | `mitten_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Fee-based custom manufacture service for one accepted pair of lined natural-furskin mittens |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Quoted or invoiced manufacturing fee separated from stock and transport; Order identifier and workshop site and matched cohort; Customer title and custody linkage at intake and return; Legal provenance for the identified garment-dressed natural furskin with species and lot and grade and usable condition; Construction and material specification for each palm; Construction and material specifications for the rest of each mitten including its back and thumb and cuff and any reinforcement and lining; Verification that no separate leather component is combined with furskin; Order criteria for pair size and left/right match and seams and lining and finish; Unique first accepted handback and leftover agreement |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_count` | Reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | One service item comprises the first accepted return of a complete matching pair. Count neither single mittens, duplicate records, fees, rejected pairs, rework passes nor unmatched or open orders. |
| `material_basis` | Owner-furskin balance | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Reconcile net furskin mass at a common documented condition, exclusive of lining, thread and packaging. Document usable area in m² from traced measurements when materially relevant. Keep area separate from the mass ledger and use no mass/area conversion without paired measurements for the same actual lot and condition. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified, legally documented, garment-dressed natural furskin received from its owner under a fee-based order specifying a new matched pair with furskin backs and palms, a separate lining and owner return |
| starting_condition_role | The pre-existing furskin enters workshop custody. Record the physical transfer and retain any upstream production in the owner's separately linked goods model. |
| product_classification_scope | Fee-based manufacture of new ordinary lined mittens with the customer's already dressed natural furskin forming the backs and palms within CPC 3.0 88222 |
| recursive_input_rule | Preserve the order and lot links for the incoming stock, accepted mittens, and unused returns. Include pre-acceptance correction in the same cycle. Record already completed services used as upstream links only where relevant to a separate wider study. |
| upstream_dataset_requirement | Use compatible supply and treatment datasets for workshop inputs and waste inside the service boundary. Use separately linked owner-furskin production data for a whole-goods study with distinct scope. |
| disclosure | Identify title, fee, acceptance and custody endpoints, palm and back materials and construction, furskin condition and measurement basis, in-gate energy and aids, attributable work and actual residual fates, with excluded upstream production and outbound transport disclosed. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `order_gate` | Receipt and return | Start at workshop receipt of the identified customer stock. Require an actual separate manufacturing fee and records demonstrating that the same customer owns the principal stock and the new pair continually. Stop at its first documented accepted handback at the workshop, before offsite distribution. Match the left and right mittens to that order and verify agreed size, material match, seams, lining and finish after checking shell composition under `shell_eligibility`. | `unsd-cpc-3-2025`; `usa-foxx-sewing-2026`; `volk-furs-faq-2026` |
| `shell_eligibility` | Order and finished pair | Require the back and palm of each mitten to be made from the owner's garment-dressed natural furskin with hair or wool retained. Check the component specification against stock tags and verify each finished mitten against that specification at handback. Record the palm construction, including any facing or reinforcement, and actual material by component. Exclude combinations with a separate leather component, including a buckskin palm, leather reinforcement or leather patch. The skin side of a hair-on dressed furskin is part of that furskin. | `wco-hs43-2022` |
| `workshop_scope` | In-gate activities | Include intake inspection and grading, material staging, matching and cutting, lining and stitching, inspection, pre-acceptance rework, attributable setup, cleaning and energy, waste handling and packing actually used within the gate. Exclude upstream furskin production and dressing, independent design or treatment services, freight outside the gate and subsequent use or repairs. | `unsd-isic-4-1420`; `usa-foxx-sewing-2026`; `jrc-ilcd-2010` |
| `residual_gate` | Leftover material and losses | Record unused stock by lot and order, capture offcuts and rejected articles separately, and distinguish owner returns, documented retained stock and waste with actual destination. Require a verified composition and pathway before reporting a direct release. Distinguish disposal from storage or recovery and disclose any unresolved residual or material balance. | `usa-foxx-order-form-2017`; `volk-furs-faq-2026`; `jrc-ilcd-2010` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `mitten_conversion` | Workshop manufacture and accepted return of lined furskin mittens | required | Fee-based order, qualifying owner furskin for the backs and palms, eligible lined construction and documented first accepted return | Receive and inspect furskin, cut and assemble the lined pair, check conformance and return it to the owner | 1 item of manufacturing service for one first accepted pair |

### Process: Workshop manufacture and accepted return of lined furskin mittens (`mitten_conversion`)

#### Inputs

##### Product flows

###### Customer-owned garment-dressed natural furskin (`furskin_in`)

The customer's existing principal stock crosses the gate into temporary workshop custody.

- Selected flow: Customer-owned garment-dressed natural furskin
- Flow property / unit: Mass / kg
- Amount rule: Record net lot mass under the recorded condition after receipt checks. Retain the tag, species, provenance document, grade, defects and usable area where material. Link lots to the shell components they supply and record physically distinct furskin input identities as separate exchanges. Exclude transport tare.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usa-foxx-sewing-2026`; `usa-foxx-order-form-2017`; `volk-furs-faq-2026`

###### Polyester fleece lining fabric (`polyester_fleece_lining`)

This conditional material forms the inner lining and remains distinct from the principal furskin.

- Selected flow: Polyester fleece lining fabric
- Flow property / unit: Mass / kg
- Amount rule: When used, measure the actual polyester fleece issued net of stock returned unused. For another lining record its actual atomic identity in a separate exchange.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-ilcd-2010`

###### Polyester sewing thread (`polyester_sewing_thread`)

This conditional consumed thread becomes part of the sewn pair or follows its separate residual route.

- Selected flow: Polyester sewing thread
- Flow property / unit: Mass / kg
- Amount rule: When used, measure net consumed polyester thread from issue and return or matched spool weights excluding cores. Record another thread material separately if used.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-ilcd-2010`

###### Grid electricity delivered to the workshop (`grid_electricity`)

The electricity crossing the workshop gate supplies evidenced dedicated and shared workshop loads.

- Selected flow: Grid electricity delivered to the workshop
- Flow property / unit: Energy / kWh
- Amount rule: Use measured kWh attributable to cutting, sewing, lighting and other covered work, including pre-acceptance correction where electrical loads occur. Record supply geography and voltage. Model other energy carriers separately when evidenced.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-ilcd-2010`

###### Corrugated fibreboard handback box (`corrugated_box`)

The box is an ancillary packing input only when used for this on-site handback.

- Selected flow: Corrugated fibreboard handback box
- Flow property / unit: Mass / kg
- Amount rule: If used at handback, use the measured mass of corrugated fibreboard boxes actually issued and retained with the handback. Record other packaging separately and exclude transport-only wrapping applied beyond the gate.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-ilcd-2010`

#### Outputs

##### Product flows

###### Fee-based custom manufacture service for one accepted pair of lined natural-furskin mittens (`mitten_service`)

The separately invoiced conversion service is complete upon the documented first accepted owner handback.

- Selected flow: Fee-based custom manufacture service for one accepted pair of lined natural-furskin mittens
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`; `usa-foxx-sewing-2026`

###### Matched pair of lined natural-furskin mittens returned to the owner (`mitten_pair_return`)

The owner physically receives both constituent mittens as one pair under the same order.

- Selected flow: Matched pair of lined natural-furskin mittens returned to the owner
- Flow property / unit: Number of items / item
- Amount rule: Record the one physical pair transferred per accepted service with the same order and owner. Record the actual furskin constituent mass in the owner-stock ledger separately from finished-pair mass and packaging.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`; `unsd-cpc-3-28320`

###### Unused garment-dressed natural furskin returned to the owner (`unused_furskin_return`)

Uncut unused stock is a return under the order's actual terms when sent back at the workshop gate.

- Selected flow: Unused garment-dressed natural furskin returned to the owner
- Flow property / unit: Mass / kg
- Amount rule: Use measured net mass of unused original furskin stock actually returned to the owner, matched to its lot and condition. Record returned offcuts separately from unused principal stock.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usa-foxx-order-form-2017`; `volk-furs-faq-2026`

###### Garment-dressed natural furskin offcuts returned to the owner (`furskin_offcuts_return`)

Use this exchange for documented reusable offcuts returned to the owner.

- Selected flow: Garment-dressed natural furskin offcuts returned to the owner
- Flow property / unit: Mass / kg
- Amount rule: Where the agreement requires physical return of offcuts, record measured net mass by lot and retain proof of return. Confirm whether the receiver takes it as reusable material. Model waste transfers as waste when evidenced.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usa-foxx-order-form-2017`; `volk-furs-faq-2026`

##### Waste flows

###### Discarded garment-dressed natural furskin offcuts (`furskin_cutting_waste`)

Use this exchange for furskin scraps collected and transferred as waste.

- Selected flow: Discarded garment-dressed natural furskin offcuts
- Flow property / unit: Mass / kg
- Amount rule: Weigh discarded offcuts separately and trace actual waste treatment. Offcuts held for reuse or returned as usable owner material follow their documented disposition.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usa-foxx-order-form-2017`; `volk-furs-faq-2026`; `jrc-ilcd-2010`

###### Discarded rejected lined natural-furskin mitten (`rejected_lined_mitten_waste`)

This composite waste crosses the gate only when a rejected sewn mitten is discarded.

- Selected flow: Discarded rejected lined natural-furskin mitten
- Flow property / unit: Mass / kg
- Amount rule: Where an assembled reject is discarded, measure its actual mass and identify its furskin constituent mass separately in the material ledger. Account for recovery or continued work separately when supported.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-ilcd-2010`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `assign_service` | Workshop inventory | Attribute dedicated work directly to its order. Subdivide mixed jobs and use metered demand or another evidenced causal driver, such as measured occupied machine time with observed load for shared electricity. Document the driver, totals and uncertainty. Do not allocate by fee, value of customer fur or incidental material return. In a qualifying closed cohort include failed attempts and pre-acceptance rework in the numerator without counting extra outputs. | `unsd-cpc-3-2025`; `jrc-ilcd-2010` |
| `separate_transfers` | Finished pair, stock and residuals | Record the physical pair and any stock returned to the same owner separately from the service. Book manufacture of the incoming furskin only in a separately linked goods model. Reconcile any retained, returned, recycled or disposed leftovers by actual receiver and fate. Do not assign automatic substitution credit. If residue is sold as a separate product, document the separate transaction and reassess allocation and applicability before reporting. | `unsd-cpc-3-2025`; `usa-foxx-order-form-2017`; `volk-furs-faq-2026`; `jrc-ilcd-2010` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order` | `mitten_conversion` | Service and physical handback | Order, custody and inspection records | site; order and pair IDs; fee line; owner and stock tags; agreed size; specified and verified palm construction and materials for each mitten; back, thumb, cuff, reinforcement and lining materials; left/right match, seam, lining and finish checks; acceptance and handback date; disposition of failures | Join fee and ownership records to receipt and first accepted handback proof by order, pair and lot; compare the approved component specification and lot tags with the actual construction at acceptance; mark rework, rejected pieces, duplicate releases and open work | item | Every order and release | Full in-gate order cycle for the declared cohort | Named workshop and segregated service orders | Count unique paired handbacks; complete the cohort and express outputs per reference flow | Quote or invoice, component specification, custody tags, component inspection record and signed or equivalent first accepted handback |
| `cp_material` | `mitten_conversion` | Furskin balance and material use | Receipt, weighing and stock/disposition records | lot; species; legal provenance; garment-dressed grade; defects and usable condition; component-to-lot links for the back and palm of each mitten; stock and net furskin masses; measured usable area where material; separately measured furskin portion in accepted and rejected items; lining, thread and packaging; return, rework and waste mass and receiver | Record actual net masses from calibrated weighing or matched verifiable records before material mixing, then use same condition for the lot balance. Measure usable area independently where material. Match status and destination to the order. | kg; m² where materially relevant | Each material issue, significant activity and custody or residual transfer | Same closed order cohort as cp_order | Workshop stock and actual handback or residual destination | Sum actual net amounts by atomic exchange and normalize per reference flow | Material tags, condition record, net mass and tare, measurement uncertainty, stock register and receipt or treatment evidence |
| `cp_energy` | `mitten_conversion` | Workshop energy and shared support | Meter and work-order records | supply and voltage; meter and interval; readings; work-order status; equipment time and observed load where required; service and other loads; setup, cleaning and rework | Use recorded meter readings for dedicated work. When sharing cannot be separated by submetering, reconcile site-meter coverage to the measured workload driver and record how competing orders are assigned. Separate other measured energy supplies. | kWh | Meter interval and work order | Same closed receipt, work and handback cohort as cp_order | Included workshop and shared support covered by the meter or apportioned basis | Sum attributable energy and report per reference flow | Meter records, meter scope, attribution calculation, time/load evidence and reconciliation |
| `cp_residual` | `mitten_conversion` | Residual route and actual releases | Disposition log and environmental evidence | lot; net masses by route; rejected item and separate furskin mass; receiver and evidence of use, disposal or treatment; sampling method and reporting limit if applicable | Match measured returns, stored stock, waste and any separately evidenced local emission to the order or evidenced allocation driver. Keep captured solids out of elementary emissions. | kg | Each handback, stock movement, collection and applicable release measurement | Same closed order cohort as cp_order | Workshop boundary and actual associated treatment | Keep each destination and exchange separate and report per reference flow | Customer return receipt, stock register, waste ledger, treatment receipt or environmental measurement |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_pairs` | Attributed foreground exchanges | Let N count unique complete paired handbacks first accepted within the matched, documented cohort. When N is positive, divide each summed attributable exchange by N, including qualifying rejected attempts and correction work. A mixed or open cohort is incomplete until actual work and dispositions are reconciled. | cp_order; cp_material; cp_energy; cp_residual | Quantity of each exchange per accepted service item | `unsd-cpc-3-2025`; `jrc-ilcd-2010` |
| `balance_furskin` | Owner furskin material | Sum opening and received net furskin mass. Subtract furskin in accepted pairs at handback, original stock and offcuts returned separately, actual departing waste or other documented transfers and ending workshop furskin stock, including unfinished work. Use mutually exclusive fates; rejected pieces and internal reuse are tracked once under their final status. Report the difference and explain it against measured uncertainty on the common condition basis. | cp_order; cp_material; cp_residual | Order- and lot-linked balance difference, condition basis and uncertainty | `usa-foxx-order-form-2017`; `volk-furs-faq-2026`; `jrc-ilcd-2010` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `order_trace` | Eligibility and acceptance | Verify legal provenance and declared species and dressing grade, identify continuous title and custody, match the separate sewing fee, and retain proof of first accepted return of the complete pair to the same owner. Verify the component specification and actual palm construction and materials against the eligibility rule. | Order, fee, intake tags, provenance, component specification, inspection and handback records |
| `cohort_trace` | Metered and weighed inventory | Keep site, period, attribution driver, intake and output cohort, work in progress, rejects and actual destinations consistent. Report incomplete inventory when important balances or measurement coverage remain unresolved. | Cohort list, calibration and time logs, stock and disposition records and uncertainty assessment |
| `quantity_limits` | Yield, resource use and emissions | Derive quantities and any yield only from case records. Report unavailable measurements and critical uncertainty. Report zero only for a demonstrated absence and preserve actual emissions evidence and its observation limits. No default quantities, yields, treatment routes or emissions are supplied. | Matched site records, release tests where applicable, and disclosure of coverage and uncertainty |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_order` | Eligibility | Require evidence of the separate fee, legally documented garment-dressed stock, continuous customer title and first accepted return of one new matching pair. Verify that each mitten is lined, intended for ordinary apparel use and has a back and palm made from the owner's garment-dressed natural furskin. Treat undocumented or unverified palm construction or component materials and any leather-and-furskin combination as ineligible. | `unsd-cpc-3-2025`; `unsd-isic-4-1420`; `wco-hs43-2022` |
| `validate_denominator` | Reference flow and matching | Require one reference service item and a positive deduplicated count of completed first-accepted pairs for scaling. Verify same-cohort inputs and outputs, exclusion of any unfinished pair from the denominator, and inclusion of attributable failed or corrective work. Keep the physical returned pair in a distinct custody exchange. | `unsd-cpc-3-2025`; `jrc-ilcd-2010` |
| `validate_evidence` | Foreground completeness | Verify the common-condition mass balance and actual receipt or waste destination, separate usable stock from waste, and trace energy and any actual releases to data records. Material unexplained differences, unverified destinations or missing necessary observations make inventory coverage incomplete. Verify compatible native flow identity and units before binding exchanges. | `usa-foxx-order-form-2017`; `volk-furs-faq-2026`; `jrc-ilcd-2010` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific unit-process inventory for fee-based conversion measured per accepted pair service item |
| downstream_use | Separately linked manufacturing-service inventory in a wider study of an identified customer-owned furskin article |
| allowed_use | Matching ordinary lined mittens with backs and palms of garment-dressed owner furskin, verified component materials, separately evidenced fee, continuous title and actual conforming handback |
| excluded_use | Finished apparel goods footprints, leather-and-furskin combinations, procurement or wildlife sourcing guidance, protective performance, other production routes, generic yield factors and credits for avoided purchases |
| required_metadata | Site, time and cohort; order, fee and continuous title evidence; legally documented species, lot and dressing grade; specified and verified component materials and palm construction; pair criteria and handback; measurement and residual routing basis |
| required_quality_disclosure | Covered and missing exchanges; energy attribution and case-specific residual fates; uncertainty, unreconciled quantities and separately linked upstream burdens |
| update_trigger | Change in shell or palm construction or materials, lining, route, site, ownership, service terms, acceptance gate or material and energy accounting basis |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-2025 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 476](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Subclass 88222 and Division 88 ownership, fee and service-output criteria |
| unsd-isic-4-1420 | official_guidance | [UNSD ISIC Rev. 4 class 1420](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/1420) | Clothing-accessory scope and exclusions for fur headgear, fur trim and dressing |
| unsd-cpc-3-28320 | official_guidance | [UNSD CPC Version 3.0 subclass 28320](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/2100/28320) | Corresponding category of non-headgear furskin goods, for context |
| wco-hs43-2022 | official_guidance | [WCO HS 2022 Chapter 43, Notes 1, 2(c), 3 and 4](https://www.wcoomd.org/-/media/wco/public/global/pdf/topics/nomenclature/instruments-and-tools/hs-nomenclature-2022/2022/0843_2022e.pdf?la=en) | Definition of dressed furskin and finished goods distinction between furskin articles and leather-and-furskin mittens of heading 42.03 |
| zenofurs-lined-furskin-mittens | handbook | [ZenoFurs fur set, mitten description](https://zenofurs.com/shop/boots/double-sided-raccoon-fur-boots-fur-lining-including-insoles/) | Maker's example of a wool-lined natural-furskin mitten with sheepskin-fur palms. Evidence of article construction only. |
| usa-foxx-beaver-mittens | handbook | [USA Foxx Men's Beaver Mittens, product description](https://usafoxx.com/products/beaver-fur-mittens) | Excluded construction example with natural beaver fur and separately specified buckskin leather palms |
| usa-foxx-sewing-2026 | handbook | [USA Foxx 2026 Sewing & Manufacturing](https://usafoxx.com/pages/fur-sewing) | Separate sewing charge for mittens made from customer-provided garment-dressed fur. Palm construction is unspecified. |
| usa-foxx-order-form-2017 | handbook | [USA Foxx 2017 published customer order form, Mitts and order questions](https://www.usafoxx.com/image/data/catalog/USAFOXX_Orderform_2017.pdf) | Historical example of named-order tags, return of whole unused pelts and separate retention of scraps. Actual current terms require order evidence. |
| volk-furs-faq-2026 | handbook | [Volk Furs FAQ, Custom Fur Work, 26 August 2026](https://volkfurs.com/faq/#custom-fur-work) | Independent confirmation of mittens made from customers' own suitable fur, condition screening and order-specific leftover terms. Palm construction is unspecified. |
| jrc-ilcd-2010 | official_guidance | [European Commission JRC ILCD Handbook, Detailed Guidance, 2010](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157) | Foreground evidence, subdivision, attribution, inventory reconciliation and quality disclosure |
