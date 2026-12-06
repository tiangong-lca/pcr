---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.battery-and-accumulator-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract assembly of customer-owned stationary backup battery packs

## 1. Scope and Applicability

Apply to paid factory assembly that first commercially completes a new, individually identifiable rechargeable battery pack of one declared model for ordinary stationary civil backup power. The customer supplies already manufactured, sealed commercial cells and owns those cells and the job's other principal components at issue. Require continuous customer ownership of work in progress and the finished pack. The provider may supply minor consumables under documented terms. The same order must link the ownership and issue records, a separately identifiable assembly charge, and the first documented acceptance of the complete pack at the factory gate.

The qualifying release article is the completed battery pack delivered under the assembly order, identified and accepted as a battery in its own right. Loose cells, an unfinished subassembly awaiting completion as a pack, a complete backup power supply or storage cabinet, and separately sold goods are different deliverables. Exclude cell manufacture or opening, repairs or rebuilding of existing packs, cell resale, provider-owned goods sales, prototype work, standalone design or testing, installation, distribution, use and end of life. Exclude portable, vehicle and defence applications. Record the job's approved release decision and reference to its agreed criteria. The inventory requires no battery settings, procedures or performance modelling.

Prime Energy Contract Services describes pack contract assembly using customer-supplied sealed cells and invites UPS assembly enquiries. Taimatsu's pack manufacturing offer identifies realised industrial backup applications and accepts customer-supplied cells. These offers establish a credible route for the declared product. Tongrun's filed reply documents actual separately priced stationary storage pack work on purchaser-supplied cells and distinguishes pack processing from cabinet integration. Tongrun describes its paid deliverable as a module. Use that filing as comparable commercial evidence for charging and custody interfaces. To qualify a modeled order, obtain its own complete-pack, ownership, fee and acceptance records.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.battery-and-accumulator-manufacturing-services |
| classification_refs | CPC 3.0 subclass 88752, Battery and accumulator manufacturing services. Division 88 requires work on another unit's physical inputs, output ownership outside the service provider and valuation by the service fee. ISIC Rev. 4 class 2720 supplies the battery manufacturing activity context. The route defined here is narrower than subclass 88752. |
| covered_products | First commercial factory assembly for a fee of a complete new stationary civil backup battery pack from customer-owned sealed commercial cells and other customer-owned principal components. |
| excluded_products | A separately marketed complete rechargeable battery pack has goods context in CPC 46420, Electric accumulators. Parts belong in their applicable goods classes, including 46430, and primary cells and primary batteries are separately identified by 46410. Unfinished pack hardware, standalone battery testing or design, existing pack repairs and complete cabinet or power-system work fall outside this route. |
| representative_product | One assembly service for one newly completed battery pack of the declared stationary civil backup model at its first accepted factory release. |
| production_route | Associated custody and material issue, contracted factory conversion, recorded disposition and first factory acceptance. |
| market_state | Separately charged assembly service completed. The accepted physical pack is released to the customer or held for the customer under authorized custody. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Fee-based first commercial factory assembly of a complete new battery pack for the declared stationary civil backup application. |
| How much | 1 item of accepted assembly service, corresponding to one uniquely identified completed pack first accepted at the factory gate. |
| How well | Match the ordered pack model and intended application to the contractually authorized first release decision and evidence that the deliverable is a complete new pack. |
| How long or cycle | One job cycle from documented issue to first accepted factory release. Include attributable pre-release attempts and close out their stock and residuals. |
| reference_flow_link | `accepted_pack_assembly_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Fee-based assembly service for one accepted stationary backup battery pack |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Site and reporting period; matched job cohort and final pack identifier; ordered model and stationary civil backup application; new pack and sealed premanufactured cell status; principal material lot and title records; distinct assembly fee evidence; first authorized complete-pack factory release; stock and residual and external resource evidence; allocation and coverage disclosures. |

Record these qualifiers in dataset metadata and linked source records. The customer-owned finished pack is a separate physical custody transfer measured by its net mass.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `meas_pack_count` | service output | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count distinct completed pack identifiers with first qualifying acceptance. Join replacements and alternate identifiers to the original lineage. Exclude held or rejected packs and duplicate approvals, packing records or subsequent shipments. |
| `meas_material_mass` | physical materials and residuals | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Retain gross, tare, net, original unit and verified scale or traceable lot evidence. Measure pack net mass separately from service count. Use count times verified same-lot net mass per item only with documented lot equivalence, sampling and uncertainty. Keep the accepted pack mass free of handling and dispatch packaging. |
| `meas_factory_electricity` | attributable purchased electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Retain measured activity intervals and original electricity units. Convert kWh by 1 kWh = 3.6 MJ. Use facility electricity attributable to the job and retain the reconciliation to the meter. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Documented issue to the qualifying factory order of customer-owned new sealed cells and other customer-owned principal components, identified by lot and physical state. |
| starting_condition_role | Physical material interfaces to a gate-to-gate service. Storage without issue is outside the job numerator. |
| product_classification_scope | Separately charged first assembly for one complete stationary civil backup pack model under continuous customer ownership. The pack reaches its first authorized factory acceptance. |
| recursive_input_rule | Stop the service inventory upstream at physical issue and purchased-input interfaces. Keep internal stock movement and repeated attempts within the original lineage. Continue outside the factory through separate, traceable upstream and residual-treatment interfaces when building a wider model. |
| upstream_dataset_requirement | Use compatible data for actual delivered components and converter supplies by source, time and geography. In a wider pack model include the original upstream burdens of customer stock actually used or lost, converter inputs and actual treatment once, with disjoint boundaries or documented reconciliation. |
| disclosure | Declare the fee and title evidence, site and cohort, recorded start and first acceptance, stock and waste closure, attributed resources, screened exchanges, missing measurements, and which upstream or downstream burdens are linked separately. |

### Factory issue and release

Follow the same declared pack model and site throughout the matched job cohort. Include job-related onsite work up to the first authorized complete-pack acceptance, plus the stock closure of work attributable to that job. Record the dated release decision under the contract and use lot and unit records to trace the accepted article to the issue records.

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `bound_same_order` | scope eligibility | Match the signed order, separately identifiable paid assembly charge, custody and title records, ordered complete-pack model, and first authorized factory acceptance. Check title to cells and other principal components at issue and continuous customer title to work in progress and finished packs. Establish handoff rights for every material disposition. | `unsd-cpc3-division88`, `prime-customer-cells`, `prime-backup-offer`, `taimatsu-backup-pack`, `tongrun-pack-pricing`, `tongrun-pack-contract` |
| `bound_job_gate` | assembly and acceptance | Include issued inputs, documented attributable factory activity and integral release checks, on-site custody, eligible pre-release rework and residual segregation. Use receiving evidence to close residual disposition. Place logistics outside the gate, along with cell manufacture, separate engineering, system integration, installation, use and end of life. | `prime-customer-cells`, `taimatsu-backup-pack` |
| `bound_physical_interfaces` | transfers and upstream treatment | Identify customer materials, accepted pack, returns and actual waste by distinct interface and owner. Transfer the recorded lot burdens through the wider model once. Link separately modeled residual treatment by the actual authorized receiver and route. | `unsd-cpc3-division88`, `ghg-inventory-method` |
| `bound_inventory_coverage` | site completeness | Screen additional documented materials, purchased utilities, direct releases by receiving medium and residual dispositions. Record confirmed absence, measured amounts and unknowns separately. Add an identified exchange for each active flow, with physical basis and source. | `ghg-inventory-method` |

## 6. Process Inventory Structure

Use one foreground process for the paid factory service. Each inventory row is a separate exchange. Add actual additional materials separately by resolved physical identity and fate. Track each lot and disposition in the ledgers. Exchange amounts other than the fixed service reference are normalized in Section 8.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `contract_stationary_pack_assembly` | Contract factory assembly of stationary backup packs | required | Same declared model, converter site and qualifying commercial order or matched cohort | Documented issue to first accepted complete-pack factory release | 1 item of accepted assembly service |

### Process: Contract factory assembly of stationary backup packs (`contract_stationary_pack_assembly`)

#### Inputs

##### Product flows

###### Issued new sealed commercial cells (`issued_sealed_cells`)

Confirm documented customer title and separate issues from unissued custody stock.

- Selected flow: Customer-owned commercially manufactured sealed cells
- Flow property / unit: Mass / kg
- Amount rule: Net mass actually issued, by verified lot. Include documented replacement issue and record usable returns separately.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `prime-customer-cells`

###### Issued pack enclosure (`issued_pack_enclosure`)

Trace the enclosure to the approved model and its own inventory lot.

- Selected flow: Customer-owned pack enclosure for the declared model
- Flow property / unit: Mass / kg
- Amount rule: Net mass issued for the same job. Record each additional principal component as its own identified product exchange.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `taimatsu-backup-pack`

###### Separately issued pack-level battery management system assembly (`issued_pack_bms`)

Record the customer-owned BMS hardware assembly issued separately for the declared pack model. Match the actual part, revision and lot to the pack bill of materials and installation or other disposition. Hardware embedded in another recorded incoming assembly stays in that parent item. Track any delivered external controller outside the pack inventory.

- Selected flow: Separately issued pack-level battery management system assembly
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 item reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_pack_electronics_and_busbar`
- Sources: prime-backup-architecture, ul-pack-test

###### Separately issued bare Cu-ETP copper pack busbar (`issued_bare_cu_etp_busbar`)

Apply to a customer-owned battery pack interconnect verified by the drawing and received lot to be a bare Cu-ETP copper busbar and issued as its own article. Record the actual conductor grade and finish. Give busbars with another identified material or plating their own article identity. Keep embedded interconnects on the source assembly's account.

- Selected flow: Separately issued bare Cu-ETP copper pack busbar
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 item reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_pack_electronics_and_busbar`
- Sources: prime-backup-architecture, ems-battery-busbars

###### Purchased factory electricity (`purchased_electricity`)

Use net purchased factory supply at the declared meter boundary and avoid duplicate accounting of internal electricity use.

- Selected flow: Purchased electricity attributed to factory assembly
- Flow property / unit: Net calorific value / MJ
- Amount rule: Measured job-attributable electricity including attributable attempts and release checks.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ghg-inventory-method`

#### Outputs

##### Product flows

###### Accepted pack assembly service (`accepted_pack_assembly_service`)

Use the first approved factory release and its job record to substantiate the service output.

- Selected flow: Fee-based assembly service for one accepted stationary backup battery pack
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-division88`

###### Accepted pack custody transfer (`accepted_pack_transfer`)

Connect customer custody evidence to the same complete pack identified at first acceptance.

- Selected flow: Accepted customer-owned stationary backup battery pack
- Flow property / unit: Mass / kg
- Amount rule: Net mass of first-accepted complete packs, released or held on behalf of the customer. Count the service separately.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-division88`

###### Unused sealed cells returned to customer stock (`returned_sealed_cells`)

Retain the original issue lot and usable stock classification on return.

- Selected flow: Unused sealed commercial cells returned as usable stock
- Flow property / unit: Mass / kg
- Amount rule: Net mass released back into the verified customer stock, with an acknowledgment.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `taimatsu-backup-pack`

###### Unused pack enclosure returned to customer stock (`returned_pack_enclosure`)

Link the original issue, material status and return receipt.

- Selected flow: Unused pack enclosure returned as usable stock
- Flow property / unit: Mass / kg
- Amount rule: Net mass of enclosures closed as usable customer returns.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `taimatsu-backup-pack`

###### Separately returned usable pack-level BMS assembly (`returned_pack_bms`)

Use for an identified BMS assembly actually transferred to authorized customer custody as usable stock. Link the issued and returned serial or lot, condition and owner. An internally held item stays in stock, and a BMS still present in a returned pack stays on that pack's custody record.

- Selected flow: Separately returned usable pack-level BMS assembly
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 item reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_pack_electronics_and_busbar`
- Sources: prime-backup-architecture, ghg-inventory-method

###### Separately returned usable bare Cu-ETP copper busbar (`returned_bare_cu_etp_busbar`)

Use for the mass of an issued bare Cu-ETP busbar actually returned as usable stock, with material and finish identity, condition and signed custody. Count the transfer once independently of intact pack handoffs.

- Selected flow: Separately returned usable bare Cu-ETP copper busbar
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 item reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_pack_electronics_and_busbar`
- Sources: ems-battery-busbars, ghg-inventory-method

###### Rejected assembled pack transferred as retained customer material (`returned_rejected_pack`)

This is a non-reference custody return. Any later work lies outside the accepted service case.

- Selected flow: Rejected assembled stationary backup pack returned to customer custody as material
- Flow property / unit: Mass / kg
- Amount rule: Net mass transferred as material with documented custody and one terminal outcome. Where the handoff is instead waste, record it through the waste exchange.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-division88`

##### Waste flows

###### Discarded sealed cell lot (`discarded_sealed_cells`)

Link each residual lot to its verified receiving record.

- Selected flow: Discarded sealed cells from the assembly order
- Flow property / unit: Mass / kg
- Amount rule: Recorded aggregate net mass by disposition of discarded cells, separate from whole rejected packs.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `taimatsu-backup-pack`

###### Discarded pack enclosure (`discarded_pack_enclosure`)

Record discarded enclosures separately when they cross the waste interface as distinct material.

- Selected flow: Discarded pack enclosure from the assembly order
- Flow property / unit: Mass / kg
- Amount rule: Net mass recorded for separately transferred discarded enclosures. A retained enclosure contained in a discarded whole pack is part of the pack mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `taimatsu-backup-pack`

###### Separately discarded pack-level BMS assembly (`discarded_pack_bms`)

Use for physically separate pack BMS hardware that actually leaves as an identified waste with documented receiver and route. Record state, net mass and held inventory. A board or assembly still inside an intact pack remains part of that reject's terminal waste or custody transfer.

- Selected flow: Separately discarded pack-level BMS assembly
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 item reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_pack_electronics_and_busbar`
- Sources: prime-backup-architecture, ghg-inventory-method

###### Segregated bare Cu-ETP copper busbar waste (`discarded_bare_cu_etp_busbar`)

Use for identifiable bare Cu-ETP busbar rejects or attributable offcuts actually segregated and transferred as waste. Verify the conductor grade, condition, net mass and receipt. Preserve contaminated or mixed material on the actual identified waste stream and leave embedded mass on the intact pack's account.

- Selected flow: Segregated bare Cu-ETP copper busbar waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 item reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_pack_electronics_and_busbar`
- Sources: ems-battery-busbars, ghg-inventory-method

###### Discarded assembled pack reject (`discarded_rejected_pack`)

Use verified disposition evidence to close the lot and keep constituent mass within the whole pack total.

- Selected flow: Discarded rejected assembled stationary backup pack
- Flow property / unit: Mass / kg
- Amount rule: Recorded aggregate net mass by final documented waste destination. Count each closed reject and its mass once.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ghg-inventory-method`

## 7. Allocation and Co-product Handling

### Attribution to each accepted service cohort

Use a matched closed order or cohort for each converter site and pack model. A service order with no qualifying acceptance retains its measured totals and failure status. It supplies no per-item dataset and contributes no undisclosed burden to another order.

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `alloc_direct` | resources shared across jobs | Prefer direct job records or subdivision. Use a supported physical driver for each remaining shared resource. For electricity, use time-matched submeter shares or recorded duration only when job loads are demonstrably comparable. Divide by the sum of that driver over all jobs sharing the meter and reconcile allocated and unallocated amounts to the total. A fee or pack count is insufficient as a default driver. | `ghg-inventory-method` |
| `alloc_attempts` | rework and carry-over | Attribute documented new-pack attempts, integral acceptance checks, failed checks and pre-release rework to the initiating job and one lineage. Record consumed replacements as new issue events and internal reuse as an internal movement. Carry work and its burdens across periods once. Leave partly open orders outside the normalized cohort unless their completed portions and all attributed quantities can be independently isolated and reconciled. | `taimatsu-backup-pack`, `ghg-inventory-method` |
| `alloc_single_reference` | transfer and closed residuals | Assign the conversion burdens to the accepted service. Report returned stock, accepted pack custody and documented waste separately. Record actual residual custody and treatment. Sale, collection or recycling of residuals alone earns no credit. Escalate a documented separate co-product or a scope conflict for explicit review before applying the single-service rule. | `unsd-cpc3-division88`, `ghg-inventory-method` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Use closed, linked work-order, stock, release, utility and disposition records. Preserve a source identifier for each measurement or documentary decision and anonymize confidential commercial information in shared datasets.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_title` | `contract_stationary_pack_assembly` | fee and applicability | signed order, charge and title evidence | order, customer, converter site, pack model, application, fee record, principal goods owners at issue and during work, output owner, custody terms | Inspect the signed order and matching charge and stock documents. Trace continuous title and whether the pack model and purpose are in scope. | records | per order and title or custody event | first issue through first release and closure | customer, converter and authorized receivers | Join by order and lot or unit ID and retain each evidence link. | Matched agreement, charge and custody records. |
| `cp_first_release` | `contract_stationary_pack_assembly` | denominator and genealogy | acceptance register | order, lot, pack ID, parent or replacement ID, finished state, inspection record ID, decision, time, authorized approver, duplicate or hold status | Match first positive release to the complete pack and accepted order. Preserve the criterion reference and final decision, and track rejected and replacement items separately. | item | per release or disposition event | all attempts through order closure | converter and factory gate | Count each distinct accepted finished unit once within its verified lineage. | Authorized release, inventory match, complete-state evidence and timestamp trace. |
| `cp_material_closure` | `contract_stationary_pack_assembly` | stock, transfers and residuals | inventory, weighing and destination records | order, lot, owner, material, state, event, gross, tare, net, original unit, scale or same-lot mass evidence, disposition, authorized receiver | Join actual material issue, unit mass, opening and closing stock, usable returns and closed rejects to physical handoff or signed treatment receipt. Segregate recorded net quantities by material identity and actual outcome. | kg | per issue, stock checkpoint, weighing and handoff | matched job from issue to evidenced disposition | stores, factory gate and authorized recipients | Sum each distinct event once by material and fate. Keep complete-pack mass separate from constituent entries when reconciling the common mass boundary. | Scale verification or lot-based mass with uncertainty, opening and closing records, disposition and receiver trace. |
| `cp_meter_balance` | `contract_stationary_pack_assembly` | purchased utilities | meter and activity records | meter, supplier, site, order, interval, readings, original unit, all sharing jobs, driver and method | Reconcile attributable readings to the factory totals. Include documented resources used by relevant attempts and release checks. Identify additional purchased utilities on their own measured bases. | MJ for electricity; actual unit for other identified utilities | per meter interval and matched run window | matched cohort and all co-users covered by shared intervals | converter and relevant meters | Subdivide or allocate each measured resource, reconcile allocated and unassigned amounts, and retain source units. | Meter calibration or verification, interval coverage and documented physical attribution. |
| cp_pack_electronics_and_busbar | contract_stationary_pack_assembly | Separately issued pack BMS and conductor interconnects | Approved bill of materials, inventory, weighing, release and disposition records | Order and pack ID, approved model and revision, part and lot, grade and finish, owner, parent assembly, actual issue and usable return, stock and work in progress, installed or removed parts, rejected-state and receiver records | Match actual issue and any installation to the approved pack bill of materials. Tare weights or convert recorded counts with a verified same-lot mass. Verify physically separate returns and waste. For applicable damaged lithium-ion packs, capture documented condition and authorized disposition in the actual pack record. | kg | Each physical issue, installation or removal, stock checkpoint, return and waste transfer | Matched factory cohort and first verified disposition | Converter stock, assembly and acceptance areas, customer or waste receiver | per 1 item reference flow | Approved bill of materials and release, part label or material certificate, source and weight evidence, ownership and actual recipient |
| `cp_inventory_screen` | `contract_stationary_pack_assembly` | coverage | site inventory and environmental evidence | active input, release medium, residual class, evidence ID, amount, presence status, proxy, exclusion, uncertainty | Compare actual job records, resource totals, disposition documents and environmental evidence. Record each exchange as present with evidence, confirmed absent or unknown. | records and physical unit where applicable | per cohort and when route or source changes | matched service and residual closure window | converter and authorized interfaces | Review each distinct exchange and keep a traceable record of any unverified extent. | Source registers, reconciliation and review evidence. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_accepted_count` | denominator | N equals the number of distinct complete pack identifiers with first qualifying acceptance. Join duplicate or replacement IDs to their job lineage and count the final accepted item once. Require N > 0 for normalization. | `cp_order_title`, `cp_first_release` | N in item | `unsd-cpc3-division88`, `taimatsu-backup-pack` |
| `calc_net_and_balance` | documented solids | Use net mass equal to gross mass minus tare or same-lot measured mass per item times the documented count. Reconcile opening physical stock plus external job issues to accepted pack mass, customer returns, terminal waste, separately quantified losses and closing physical stock. Count each terminal fate once. Explain residual differences and compare them with documented measurement uncertainty rather than filling a balance gap by assumption. | `cp_material_closure`, `cp_first_release`, `cp_inventory_screen` | kg by material and destination, and reconciled cohort mass difference | `taimatsu-backup-pack`, `ghg-inventory-method` |
| calc_pack_electronics_and_busbar | Separately identified BMS and busbar interfaces | For the matched closed cohort, reconcile opening stock and external issues by part and owner to closing stock, installed mass on accepted or intact rejected packs, documented separate returns and waste, and any supported other fate. Use gross minus tare or verified same-lot unit mass times count. Record a physical return as its own output on the same gross issue basis. Internal reissues and parent assembly constituents stay in the subsidiary ledger. Divide attributable exchange quantities by positive N. | cp_pack_electronics_and_busbar, cp_first_release, calc_accepted_count | kg per item by identified exchange and actual fate | prime-backup-architecture, ems-battery-busbars, ghg-inventory-method |
| `calc_assigned_electricity` | electricity | Convert recorded kWh values to MJ using 1 kWh = 3.6 MJ. Sum direct job readings and the matched physically assigned share of each common reading, with each measured quantity counted once. | `cp_meter_balance` | attributable factory electricity in MJ | `ghg-inventory-method` |
| `calc_normalized_inventory` | per-item inventory | Divide each attributable material mass or resource quantity by N for the exact same closed cohort. Preserve separate exchanges and original source records. Include measured attributable failed attempts and closure flows in the numerator. | `cp_first_release`, `cp_material_closure`, `cp_meter_balance`, `cp_inventory_screen` | kg per item, MJ per item, or actual identified exchange unit per item | `unsd-cpc3-division88`, `ghg-inventory-method` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `qa_evidence_chain` | fee, ownership and accepted product | Verify the same paid order, customer title over principal materials and the pack through release, complete article, stated application and acceptance provenance. | Agreement, charge and release records cross-referenced to issued lots and completed pack ID. |
| `qa_cohort_closure` | material and utility data | Use the same issue, activity and release cohort for numerator and denominator. Report scale and meter quality, traceable lot data, allocation uncertainty and any unmatched inventory. Resolve material residuals before declaring completion. | Matched raw event records, opening and closing balances, meter reconciliation, receiver records, and uncertainty assessment. |
| `qa_missing_and_ranges` | applicability and completeness | Document the measurement or evidence for each active or confirmed absent exchange. Carry unknown amounts and the resulting incompleteness explicitly. Public sources establish route and accounting context but provide no representative per-item site inventory ranges for this service. | Site records, a documented completeness screen and a disclosure of any unmeasured quantity or proxy. |

## 9. Validation Rules

### Qualification and evidence checks

Review the signed commercial, stock, release and environmental evidence behind each declared result.

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `val_paid_complete_pack` | scope | Reject absent or inconsistent fee, ownership, new sealed commercial input status, stationary civil backup application, completed pack state or first authorized factory gate release. A shipment record, goods invoice, catalog description or separately commissioned test alone is insufficient. | `unsd-cpc3-division88`, `unsd-cpc3-service-88752`, `unsd-cpc3-accumulator-goods`, `unsd-isic-2720`, `prime-customer-cells`, `taimatsu-backup-pack`, `tongrun-pack-pricing` |
| `val_count_and_basis` | service denominator and scope match | Require a positive unique first accepted count and consistent item, kg and MJ bases. Exclude later releases and rejected or unfinished units. Confirm the counted cohort matches every normalized numerator. A count derived solely from stock or invoices fails. | `taimatsu-backup-pack`, `ghg-inventory-method` |
| `val_material_fate` | custody and completeness | Check measured net mass and cohort balance, trace stock, returns and authorized waste destination, and review open holds, reported missing amounts and uncertainty. Reject overlapping terminal fates or repeat counting of the completed pack and its constituents. Unexplained material residuals and unknown disposition preclude a complete result. | `taimatsu-backup-pack`, `ghg-inventory-method` |
| val_pack_electronics_and_busbar | Pack-level BMS, specified busbar and actual dispositions | Verify the model, classification of the part within the pack, material certificate or label, owner, part-level issue and matched acceptance record. Where a component physically leaves separately, verify the documented condition and custody or waste receipt. Prevent duplicate reporting of BMS or busbars within the parent input or intact pack reject. Keep sealed cells unbreached within the declared operations and use the actual pack condition and authorized receiver for waste cases. | prime-backup-architecture, ems-battery-busbars, ul-pack-test, us-epa-li-ion-recycling-faq |
| `val_resources_and_interfaces` | allocation and wider model | Reconcile allocated utility quantities against meters and the physical driver totals. Verify separate material custody, service and waste interfaces and prevent duplicate upstream or treatment burdens. Require evidence of absence before reporting an inactive flow as zero. | `unsd-cpc3-division88`, `ghg-inventory-method` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset or background_dataset after review of the individual factory-service dataset |
| downstream_use | Link the verified service at first qualifying factory acceptance to one matching newly completed civil stationary backup pack. Add actual upstream stock and complementary stages once inside a broader model. |
| allowed_use | Compare paid services on equivalent complete pack models and acceptance states with aligned sites, periods, responsibilities, resource allocation and physical boundaries. |
| excluded_use | Whole-pack or power-system footprint by itself, goods manufacture for provider sale, design guidance, pack operating behaviour or use-stage performance, and a transfer to another application without scope review. |
| required_metadata | Site, data period, model and application, order and lot IDs, continuous title and separately billed fee, first accepted item evidence, actual quantities and units, residual fate, resource attribution and completeness status. |
| required_quality_disclosure | Identified allocation and uncertainty, missing and absent exchanges, residual closure, rework treatment, site coverage, any proxy and separately linked upstream or downstream interfaces. |
| update_trigger | Reassess changes in principal title or fee, completeness of the released article, application, model, factory gate, meter attribution, or observed residual destinations. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-division88` | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF p. 473. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=473 | Processing on another unit's physical inputs, non-provider output title and the service-fee basis. |
| `unsd-cpc3-service-88752` | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, PDF p. 482. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=482 | 88752 label and applicability of the Division 88 general note. |
| `unsd-cpc3-accumulator-goods` | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, PDF p. 252. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=252 | Goods context for electric accumulators, primary cells and batteries, and battery parts. |
| `unsd-isic-2720` | official_guidance | United Nations Statistics Division, ISIC Rev. 4 class 2720. https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2720 | Independent manufacturing activity context for new batteries and accumulators, distinct from the modeled service and its scope. |
| `prime-customer-cells` | literature | Prime Energy Contract Services, About Us. https://primeenergycs.com/about/ | First-party contract assembly offer for battery packs using customer-supplied sealed cells. |
| `prime-backup-offer` | literature | Prime Energy Contract Services, Talk with us. https://primeenergycs.com/contact/ | Identifies UPS as an application in the provider's battery-pack and assembly offering. |
| `taimatsu-backup-pack` | literature | Taimatsu Tech, Lithium Battery Pack, examples, track record and FAQ. https://www.taimatsu.com.tw/en/lbp.html | First-party backup pack examples, customer-supplied cell option, lot traceability and outgoing pack quality records. |
| `tongrun-pack-pricing` | literature | Jiangsu Tongrun Equipment, issuance review response, 27 June 2024, printed pp. 1-178 and 1-184. https://static.cninfo.com.cn/finalpage/2024-06-27/1220483857.PDF | Named outsourced stationary storage pack processing on purchaser-supplied cells and per-piece service charges excluding cells. The filing distinguishes complete cabinet integration and provides no complete backup pack order qualification. |
| `tongrun-pack-contract` | literature | Jiangsu Tongrun Equipment, offering prospectus, 31 July 2024, printed p. 1-1-70. https://static.cninfo.com.cn/finalpage/2024-07-31/1220755507.PDF | Corroborates a named actual pack processing contract and a processing payment claim. It supplies no accepted cohort or title proof. |
| prime-backup-architecture | literature | [Prime Energy Contract Services, Battery Architecture & Pack Design, BMS & System Integration and Power Distribution & Busbars](https://primeenergycs.com/engineering/battery-architecture-pack-design/) | Contractor describes BMS and conductive interconnects within pack architectures based on sealed cells. |
| ems-battery-busbars | literature | [EMS, Battery Busbars for Accumulator Packs, and Conductor Material & Insulation](https://ems-power.com/en/battery-busbars) | Manufacturer identifies bare Cu-ETP and distinct plated or alternate busbar materials as actual interconnect product types. |
| ul-pack-test | literature | [UL Solutions, Battery Module and Pack Testing for Manufacturers, BMS functional safety and stationary applications](https://www.ul.com/services/battery-module-and-pack-testing-manufacturers) | Safety and functional check context for pack-level BMS in stationary applications. The job's own release documentation establishes its actual checks. |
| us-epa-li-ion-recycling-faq | official_guidance | [US EPA, Lithium-Ion Battery Recycling FAQ, damaged, defective or recalled batteries](https://www.epa.gov/hw/lithium-ion-battery-recycling-frequently-asked-questions) | Distinguishes intact from breached cells and applicable observed condition as waste-handling evidence for lithium-ion packs. Apply the job's actual local documentation and receiver. |
| `ghg-inventory-method` | standard | WRI and WBCSD, GHG Protocol Product Life Cycle Accounting and Reporting Standard, Chapters 8 and 9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General principles for primary site activity data, physical allocation and data-quality disclosure. |
