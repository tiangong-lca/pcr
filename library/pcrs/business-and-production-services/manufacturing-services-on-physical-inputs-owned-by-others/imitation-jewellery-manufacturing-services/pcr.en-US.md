---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.imitation-jewellery-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Fee-based manufacture of new costume necklaces from customer-owned wooden beads

## 1. Scope and Applicability

Apply this rule to a separately paid workshop job that first makes a complete, ordinary human-wearable costume necklace by assembling previously loose, finished wooden beads owned and supplied by the commissioning customer onto a nonprecious carrier, with a nonprecious closure. The customer retains title to the wooden beads and the complete necklace through the job. The burden of the service covers attributable workshop work through signed first acceptance and release into the customer's or authorized recipient's custody. Declare the source and ownership of every other component. The documented Simple Graces project from a client's loose wooden beads supports the physical route. The separate JewelryAssembly service describes physical customer supply, per-piece fee, return and client examination. Evidence for each modelled job must establish its own title, fee, materials and gate. [unsd-cpc3-2025, simple-graces-wood, jewelryassembly-services, coaoco-assembly]

CPC 3.0 subclass 88903 and Division 88 govern the manufacturing service. ISIC Rev. 4 class 3212 provides activity context, and CPC 3.0 subclass 38997 describes the physical imitation-jewellery goods. UNSD's HS 711790 listing shows that imitation jewellery can be made of materials other than base metal, which supports the goods context for wood as the decorative material. Precious-metal, precious- or semiprecious-stone, and pearl jewellery manufacturing is outside this route. Also exclude re-stringing, repair, redesign of a previously complete article, separate fitting of a charm to an already complete necklace, bead and other component manufacture, unfinished strands, sales of completed goods or parts for the workshop's own account, bundled transactions with no identifiable separate manufacturing fee, design-only, classes and DIY kits. Separately sold goods and maintenance or repair are distinct activities. Shipment after release and wear and end-of-life of the necklace lie outside the service gate. [unsd-cpc3-2025, unsd-isic4-3212, unsd-cpc3-38997, unsd-hs-711790, simple-graces-wood, pearls-direct-stringing]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.imitation-jewellery-manufacturing-services |
| classification_refs | CPC 3.0 subclass 88903, Imitation jewellery manufacturing services, narrower scope. The manifest records the classification reference. |
| covered_products | Fee-based first complete workshop manufacture of an ordinary costume necklace from customer-owned loose finished wooden beads with a nonprecious carrier and closure. |
| excluded_products | Precious jewellery, previously completed items for maintenance or redesign, unfinished strands, separate manufacture of beads or other parts, own-account goods sales, inseparable goods-and-service sales, design-only, teaching, and DIY kits. |
| representative_product | A completed wearable wooden-bead costume necklace, first accepted against a documented owner specification and released under continuing customer title. |
| production_route | Receive and record the previously loose beads and other parts, perform first workshop assembly and attributable corrections, verify the completed article, then obtain signed first acceptance and release to the owner or authorized recipient. |
| market_state | New complete costume necklace in the commissioning owner's title and a delivered, separately paid physical manufacturing service. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | First paid workshop manufacture of a new ordinary wooden-bead costume necklace from previously loose customer-owned beads, a nonprecious carrier and a nonprecious closure. |
| How much | One delivered workshop manufacturing service for one uniquely identified complete necklace first accepted and released to the owner or authorized recipient. |
| How well | Record conformance to the agreed specification for bead identity and arrangement, finished length and appearance, complete closure function, and bead retention at the agreed check. Close any holds and obtain dated, signed first acceptance and actual release. |
| How long or cycle | From documented workshop receipt of the loose owner components to signed first acceptance and release. Include attributable earlier work and corrections. Verify the separately settled fee for the same job and retain the original qualifying gate date. |
| reference_flow_link | necklace_manufacturing_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Fee-based manufacturing service for one first-accepted new wooden-bead costume necklace |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Work order and necklace IDs, workshop and reporting period, previously loose bead intake and first manufacture, title to the principal inputs and finished necklace, separately stated and settled manufacturing fee, declared bead carrier and closure identities, agreed specification and completed checks, signed first acceptance and release, measured inventory coverage, residual disposition and exclusions |

The finished necklace is an independently recorded physical custody transfer. Its measured net mass supports reconciliation and downstream linking.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_count | necklace_manufacturing_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one service for each distinct complete necklace with a signed first acceptance and actual release under an eligible, separately paid work order. Repeat checks, receipts of components, lots, failed pieces and repairs add no items. |
| custody_mass | Physical receipts, transfer, supplies and residues | Mass | kg | Record actual net mass using verified tare. Keep packaging out of the net necklace mass and reconcile component counts where useful by keeping separate measured mass and count accounts. |
| energy_basis | grid_electricity_in | Energy | kWh, MJ | Retain the original measured kWh and meter interval. If conversion is needed, apply 1 kWh = 3.6 MJ once. |
| matching_basis | Attributable exchanges | Declared row property | row unit | Use each matched cohort numerator in its own measured unit and divide by the positive count of qualifying services. Keep batch size, labour time, fee and the net necklace mass as separate facts. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The workshop takes custody of identified, previously loose, customer-owned finished wooden beads under an eligible fee-based order for one or more newly made necklaces, with documented other parts and ownership. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | A narrower first-manufacture service on another party's physical inputs. The resulting ordinary nonprecious costume necklace remains in the commissioning customer's title. |
| recursive_input_rule | Assign internal reissues, work in progress and rework to their actual job. Carry measured burden forward once if the job remains open through the reporting cut-off. Existing finished articles cannot enter this route. |
| upstream_dataset_requirement | Maintain owner material receipts and physical output as custody accounts, link actual operator supplies to their upstream datasets, and represent the matching owner-supplied input burdens and losses once in the complete necklace model. Place matched waste treatment once in the linked models. |
| disclosure | Declare workshop, period, material specification, chain of title and custody, service charge and actual gate, attributable supply and workload coverage, actual checks and corrective work, and first verified physical fates or unresolved quantities. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_eligible_intake | necklace_manufacture | Match the signed work order and distinct fee line to actual receipts of the owner's loose finished wooden beads and the other parts. Establish previously loose intake, actual component supply and title and the customer's continuing title to the resulting necklace. Include attributable receiving, checking, staging and handling. Exclude ambiguous title, missing separate fee and otherwise ineligible intake. | unsd-cpc3-2025, simple-graces-wood, jewelryassembly-services |
| b_work_and_gate | necklace_manufacture | Include physical first assembly, documented actual workshop use, agreed completed-piece checks and attributable pre-release corrective work. Close inspection holds and require signed first unconditional acceptance and actual release to the owner or authorized recipient. A parcel prepared for dispatch, a provisional check or a design approval cannot establish the completed gate. | simple-graces-wood, jewelryassembly-services, coaoco-assembly |
| b_gate_limits | necklace_manufacture | Keep upstream part and bead production, inbound and outbound transit outside the workshop gate, customer use and necklace end-of-life outside the fee-service foreground. Record materials and in-boundary packing actually used and the separately observable first handoff. Use later confirmation of settlement to verify the original gate against the same job. | unsd-cpc3-2025, jewelryassembly-services, pearls-direct-stringing, ghg-protocol-product-2011 |
| b_fates | necklace_manufacture | Keep usable returns, open and closing stocks, rejected pieces, documented reuse, generated waste and measured direct releases in distinct accounts. Trace physical custody and the first verified recipient or release. Include attributable workshop waste handling, and assign documented treatment once across linked models. Report unknown status, destination or treatment as incomplete coverage. | unsd-cpc3-2025, ghg-protocol-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| necklace_manufacture | Fee-based wooden-bead costume necklace manufacture and first release | required | Eligible owner-material job through first signed acceptance and actual release | manufacturing_service | 1 item of necklace_manufacturing_service |

### Process: Fee-based wooden-bead costume necklace manufacture and first release (`necklace_manufacture`)

Record each actual constituent, packaging article, operator consumable, utility, managed waste and measured direct release as a separate exchange where applicable. The cards give starting identities for this route. For example, use the wire and closure cards only where those materials are documented, add the actual alternative material as a separate flow otherwise, and keep ownership and constituent records linked to actual job and lot. For a returned reject or rejected material disposed of through a managed waste route, record the actual discrete article or segregated material on its own row and link its receiving evidence. Add only evidenced direct environmental exchanges as elementary flows and keep them distinct from transferred waste. Public commercial sources substantiate service context but supply no transferable workshop quantities, yields, energy, waste or emission ranges.

#### Inputs

##### Product flows

###### Loose finished wooden beads (`owner_wood_beads_in`)

Record the actual owner-supplied wooden beads by identified lot, receipt condition, count where supported and measured net mass. Include spares actually received and trace their subsequent dispositions.

- Selected flow: Loose finished wooden beads
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange amount A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: simple-graces-wood, jewelryassembly-services

###### Stainless-steel stringing wire (`stainless_wire_in`)

Use this candidate only when the job records confirm stainless-steel wire. Record the actual wire construction, source, owner and mass received or issued to the job. Reconcile embedded wire, usable remainder and offcuts separately.

- Selected flow: Stainless-steel stringing wire
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange amount A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: simple-graces-wood, jewelryassembly-services

###### Brass necklace clasp (`brass_clasp_in`)

Use this candidate only when configuration records confirm a brass clasp. Identify actual receipt or stock issue, owner and count and trace measured net mass. Record any other independently supplied fitting separately.

- Selected flow: Brass necklace clasp
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange amount A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jewelryassembly-services, coaoco-assembly

###### Corrugated fibreboard box (`corrugated_box_in`)

Record actual corrugated fibreboard packaging received with the owner lot or separately issued for protected handback. Keep inbound, reused and operator-supplied units distinguishable in the packaging ledger. Count each actual boundary receipt or external issue once.

- Selected flow: Corrugated fibreboard box
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange amount A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jewelryassembly-services, ghg-protocol-product-2011

###### Grid electricity (`grid_electricity_in`)

Record metered or explicitly attributed electricity for bench work, relevant lighting, inspection and attributable rework. Use measured shared load and time evidence where direct job readings are unavailable. Separate an unsplit amount from an evidenced absence of relevant use.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable exchange amount A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

#### Outputs

##### Product flows

###### Fee-based manufacturing service for one first-accepted new wooden-bead costume necklace (`necklace_manufacturing_service`)

Record the delivered service once for each complete necklace with the first signed owner acceptance and actual release and a linked, separately paid manufacturing fee.

- Selected flow: Fee-based manufacturing service for one first-accepted new wooden-bead costume necklace
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025, simple-graces-wood, jewelryassembly-services

###### Accepted complete wooden-bead costume necklace (`necklace_custody_out`)

Link the actual accepted article and recipient to the same job and timestamp. Weigh the complete unpackaged article with the installed carrier, closure and other recorded incorporated parts.

- Selected flow: Accepted complete wooden-bead costume necklace
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange amount A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025, unsd-cpc3-38997, simple-graces-wood

###### Returned unused wooden beads (`owner_unused_wood_beads_out`)

Document the actual unused usable wooden beads returned to the owner, with count where supported, measured mass and the recipient and lot link. Leave supplies still held in closing stock until actual movement.

- Selected flow: Returned unused wooden beads
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange amount A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jewelryassembly-services, coaoco-assembly, ghg-protocol-product-2011

###### Rejected assembled wooden-bead necklace returned to owner (`owner_rejected_necklace_out`)

Use only for a rejected piece that actually leaves the workshop as an identifiable owner return. Record condition, weight and the recipient. Keep failed inspections of a piece later accepted or held in work in progress in their own records.

- Selected flow: Rejected assembled wooden-bead necklace returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange amount A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: coaoco-assembly, ghg-protocol-product-2011

###### Released corrugated fibreboard box (`corrugated_box_out`)

Record an actual packaging box released with the accepted necklace or otherwise returned to the owner. Identify the recipient and whether the box is incoming reused packaging or operator-supplied packaging.

- Selected flow: Released corrugated fibreboard box
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange amount A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jewelryassembly-services, ghg-protocol-product-2011

##### Waste flows

###### Discarded wooden beads (`discarded_wood_beads`)

Record rejected wooden beads only when routed to waste. Record actual segregated net mass, identified material or finish, owner authorization where relevant and first verified receiving or treatment route.

- Selected flow: Discarded wooden beads
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange amount A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

###### Discarded stainless-steel wire offcuts (`discarded_stainless_wire`)

Record measured wire offcuts actually discarded, including attributable pre-release rework. Distinguish them from usable wire returned to stock or owner and record the verified receiving route.

- Selected flow: Discarded stainless-steel wire offcuts
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange amount A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

###### Discarded corrugated fibreboard box (`discarded_corrugated_box`)

Record measured corrugated fibreboard packaging discarded within the gate. Split it from reused packaging and document the first receiving route and verified treatment.

- Selected flow: Discarded corrugated fibreboard box
- Flow property / unit: Mass / kg
- Amount rule: Attributable exchange amount A_i / Q for the matched release cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | Direct and shared resources | Assign directly measured materials, supplies and electricity to the actual job. Prefer subdivision of shared meters and activities. Assign only the supported share of the measured remainder using a physical driver, such as measured load and occupied bench time for the same interval. Reconcile assigned, unrelated and unassigned quantities to the total. Document the driver, uncertainty and sensitivity to material alternative allocations. | ghg-protocol-product-2011 |
| a_title | Service, custody transfers and waste | Assign attributable conversion burdens to the paid service. Record the customer-owned article and usable material returns as physical custody transfers without co-product allocation or assumed substitution credits. Retain actual treatment burdens once and document the disposition. If a job produces a separately marketed output, subdivide that operation and assess any remaining joint burdens separately from this service dataset. | unsd-cpc3-2025, ghg-protocol-product-2011 |
| a_rework | Accepted jobs, failures and work in progress | Assign all attributable attempts and pre-release checks to the original job. Assign irrecoverable losses to an eligible job or to a documented homogeneous shared loss pool with a causal driver. Track still-open work and carry its actual burdens once to later release or other documented fate. Keep unrelated, cancelled or unattributable burdens in a separate account and disclose material omissions. Neither a failed attempt nor an unusable necklace adds to the service count. | jewelryassembly-services, coaoco-assembly, ghg-protocol-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_custody | necklace_manufacture | Separate paid order and material receipts | Signed order, settlement and custody register | Job and article IDs, owner and custodian, material and lot IDs, prior loose state, supplier and title, quantity and mass, tare, fee line and settlement | Match the signed order and separately settled manufacturing charge to actual identifiable receipts and the title chain. Record receipts, stock withdrawals and returns using traceable scales and counts where supported. | item, kg | Each job opening, receipt, movement and settlement | Matched receipts, associated earlier stock or work in progress, and job settlement | Workshop intake, stock and production sites | Reconcile each distinct material, supply and custody lot by job. Disclose evidence for actual ownership and avoid overlapping stock totals. | Signed terms or equivalent title evidence, itemized charge and settlement, intake record and traceable tare and scale records |
| cp_gate | necklace_manufacture | Completed article, inspection, signed acceptance and actual release | Specification, inspection and release record | Job and article IDs, specification revision, bead specification, length, appearance, closure function, retention result, inspection time, complete net mass and tare, holds and corrective work, owner or authorization, dated acceptance and release | Compare the completed necklace with the agreed specification, record every check and verify closure of holds. Weigh the complete unpackaged piece and match the signed first acceptance and actual release to the same article and work order. | item, kg, cm | Each check, hold, correction, signed acceptance and actual release | From all attributable pre-release work through the first qualifying release | Workshop inspection point and declared custody handoff | Deduplicate first accepted releases by article ID. Keep length, physical mass, failed events and held jobs separate from the accepted service count. | Documented specifications, observed results, verified scale, signed release, recipient authority and linked hold history |
| cp_resources | necklace_manufacture | Workshop supplies, packing and energy | Meter, occupation and stock records | Site, interval, meter and hierarchy, observed demand and readings, job occupancy, material ID, packaging and supplier, stock issue and usable return, traceable net mass, observed coverage or absence | Meter direct use where available and assign shared supply using measured physical demand linked to the job intervals. Record actual supplies and packaging by material and net amount using traceable measurements or reconciled stock movements. | kWh, h, kg | Each relevant meter interval, issue, return and stock closure | Matched processing, checks, corrections and packing including earlier linked work | Declared production and packing benches, site supply and supply stores | Sum measured direct plus justified shared use. Reconcile overlapping readings once and identify unrelated and unidentified load. Balance material by article and job. | Meter and time evidence, attribution calculation, actual material and stock records, and documented coverage |
| cp_fates | necklace_manufacture | Unused items, retained material, rejects, waste and direct releases | Job material and fate register | Material, lot and article IDs, owner and custodian, net mass and tare, useful return or reuse, rejected article, rework, opening and closing stock, treatment or receiver, observed releases and compartment | Track constituent net quantities by actual movement and status. Link return or waste to the first verified receiver and track authorized disposition, or record retained stock. Measure significant direct releases when observed and record the compartment separately. | kg, item | Each movement, incident or disposition and cohort closure | Matched generation, recorded retention and first verified disposition | Workshop stocks, benches, segregated waste points and their documented first destinations | Reconcile each material and disposition. Preserve uncertainty and unknown receivers or treatment as coverage gaps. | Recipient record, authorization where relevant, receiving treatment or release measurement, and traceable custody balance |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_release | necklace_manufacturing_service | Q is the number of distinct complete necklaces with signed first unconditional acceptance and actual release plus evidenced eligible ownership and a settled separate fee under the same job. When acceptance and release have different dates, use the later date as the gate date. Later fee settlement confirms the original gate date. If Q is zero, retain absolute quantities and exceptions without a normalized result. | cp_order_custody, cp_gate | Q in item and matched eligible release IDs | unsd-cpc3-2025, jewelryassembly-services, coaoco-assembly |
| reconcile_material | Physical material accounts | For each material, reconcile opening stock and work in progress plus actual receipts or external supply to embodied quantities released, usable material and rejected-piece returns, verified waste or direct release, and closing stock and work in progress. Count internal transfers once. Compare measured total unpackaged article mass with the reconciled constituents, and disclose the difference and measurement uncertainty. Keep packing physically separate. | cp_order_custody, cp_gate, cp_resources, cp_fates | Net kg by material and fate, custody and reconciliation difference | ghg-protocol-product-2011 |
| assign_electricity | grid_electricity_in | Sum directly measured attributable supply and justified shares of the measured shared remainder, over the matched work intervals. Reconcile the direct, shared, unrelated and unassigned quantities to the source meter total and exclude overlaps between nested measurements. | cp_resources, cp_gate | Attributable kWh and the shared-supply reconciliation | ghg-protocol-product-2011 |
| normalize_inventory | All non-reference exchanges | Determine A_i for each distinct atomic exchange in its measured numerator unit for the same site, route and release cohort, including attributable earlier work, corrections and documented losses. Report A_i / Q once when Q is positive. Retain open or unmatched jobs and unallocated material uncertainties separately. | count_release, reconcile_material, assign_electricity, cp_resources, cp_fates | Quantity of each exchange per accepted service item | unsd-cpc3-2025, ghg-protocol-product-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_job | Work order, title, state and fee | Demonstrate actual receipt of previously loose customer beads and title to the finished article, first physical manufacture and separate fee settlement for the same job. Identify and exclude scope or title ambiguities. | Signed order and ownership evidence, itemized charge and settlement, and actual intake record |
| dq_gate | Completed necklace, first acceptance and release | Retain a traceable inspection of the agreed article and a first signed acceptance and actual release for each counted complete piece. Resolve duplicate IDs, inconsistent dates and unsatisfied holds. | Agreement, documented inspection record, correction history, signed acceptance and actual recipient receipt |
| dq_balance | Materials, energy and fates | Keep matched time, materials and scope, verified meters and scales, traceable allocation and physical fate coverage. Distinguish verified absence from unmeasured or unassigned quantities and quantify or describe material uncertainty. | Meter and weighing logs, stock records, allocation and balance calculations, documented transfers, and recipient or environmental evidence |
| dq_linkage | Native exchange support and linked-model use | Verify native identities and properties against actual materials, utility and service before machine-linked reporting. Disclose unresolved identities, material omissions and allocation limitations, and link each burden only once. | Native flow and property verification, custody account and linked model reconciliation |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_eligible | Work order, scope and ownership | Check matched evidence of previously loose wooden beads, their continuing customer title and that of the finished necklace, eligible nonprecious configuration, actual first physical manufacture and separate settled fee. Exclude supplies or jobs without demonstrated eligibility. | unsd-cpc3-2025, unsd-isic4-3212, simple-graces-wood, jewelryassembly-services |
| v_release | necklace_manufacturing_service | Reproduce Q using unique article IDs, documented conformity, signed first unconditional owner or authorized acceptance, actual release and payment linkage. Verify a 1 item service reference with positive Q. Reconcile against the separate physical custody records and exclude duplicates, held and failed pieces from the count. | unsd-cpc3-2025, jewelryassembly-services, coaoco-assembly |
| v_quantities | Matched accounting | Recalculate normalized rows using the matched cohort and trace actual bead and part use, materials, energy, releases and stocks. Check utilities once against source totals, distinguish rejected and unused returns from waste and confirm the first verified fate. Material unresolved measurement, attribution or fate makes the result incomplete. | ghg-protocol-product-2011 |
| v_use | Intended dataset use | Allow interpretation only for the measured gate-to-gate service. Check that the linked necklace model accounts for owner input and loss burdens and workshop burdens once each. Prohibit whole-product comparison or certification claims based only on this service. | unsd-cpc3-2025, unsd-cpc3-38997, ghg-protocol-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Gate-to-gate environmental inventory for separately paid first manufacture of a wooden-bead costume necklace under customer title. |
| downstream_use | Link one eligible service item to the matched physical necklace model using the associated owner-input, custody and fate records. |
| allowed_use | Matching owner-supply arrangement, new wooden-bead configuration and acceptance gate for the declared workshop and reporting period. |
| excluded_use | Own-account goods, repair or redesign, separate retail or training, component production, post-gate transport, consumer use, complete necklace life-cycle assessment and product certification. |
| required_metadata | Job and article IDs, site and period, specification and actual materials, property and unit, continuing title and settled fee, inspection, signed acceptance and actual release evidence, denominator, utility and material coverage and residual fates. |
| required_quality_disclosure | Site-data coverage, inventory and meter differences, unresolved native identities or quantity gaps, work-in-progress and failed jobs, justified allocations and unknown destinations or treatments. |
| update_trigger | Material change to the customer-title or fee model, loose-bead intake, nonprecious configuration, production site or method, acceptance gate, or attribution and fate assumptions. Recheck applicability and foreground coverage before reuse. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, pp. 473 and 485. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Owner-input manufacturing service classification, title to output, and separately paid service. |
| unsd-isic4-3212 | official_guidance | United Nations Statistics Division, ISIC Rev. 4 class 3212. https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/3212 | Imitation jewellery manufacturing activity context and boundaries with precious jewellery. |
| unsd-cpc3-38997 | official_guidance | United Nations Statistics Division, CPC Version 3.0 subclass 38997. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/38997 | Goods context for physical imitation jewellery. |
| unsd-hs-711790 | official_guidance | United Nations Statistics Division, HS 2012 subheading 711790. https://unstats.un.org/unsd/classifications/Econ/Detail/EN/32/711790 | Goods context for imitation jewellery with decorative materials other than base metal. |
| simple-graces-wood | literature | Simple Graces Jewelry, Custom Beaded Necklace Design Portfolio, Custom Wood Bead Necklace case. https://simplegracesjewelry.com/custom-jewelry/custom-beaded-necklace-design/ | First-party example of a newly assembled costume necklace from the customer's wooden beads, distinct from the portfolio's restoration cases. |
| jewelryassembly-services | literature | JewelryAssembly, Jewelry Assembly According to Your Specifications, process and costs. https://jewelryassembly.com/services/ | Customer-supplied physical parts, finished assembly, per-piece fee, return arrangements and payment after examination. |
| coaoco-assembly | literature | COAOCO, Jewelry Assembly Service for Component-Based Projects. https://coaoco.com/services/jewelry-assembly/ | Separate part supply, physical necklace assembly, and definition of completed-article acceptance. |
| pearls-direct-stringing | literature | Pearls Direct, Pearl & Gemstone Restringing Prices, own-material service and returns. https://pearlsdirect.co.uk/stringing-prices/ | Corroborates separately priced work from customer loose materials and return, while pearl and repair cases remain outside this route. |
| ghg-protocol-product-2011 | standard | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9. https://ghgprotocol.org/product-standard | Boundary, primary activity data, allocation and data quality principles used in the workshop foreground. |
