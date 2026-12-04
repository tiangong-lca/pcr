---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.fluid-power-equipment-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contract final assembly of customer-owned pneumatic linear cylinders

## 1. Scope and Applicability

Apply this PCR to separately paid final shop assembly of a complete new conventional pneumatic linear cylinder for civil industrial use. The principal supplies the purpose-made parts that define the cylinder, including the cylinder body and piston rod, and holds title to those parts and the resulting cylinder throughout the order. Require the same work order to link the physical receipt, distinct service fee, first agreed functional acceptance and acknowledged handback of the complete cylinder to its owner or designated recipient. Confirm the currency, charge line and service scope from the billing record. Evidence of delivery alone does not establish the acceptance or title conditions. [unsd-cpc3-2025; unsd-isic4-2812]

American Cylinder describes assembly on customer-supplied parts as a distinct option and identifies value-added subassembly services in its pneumatic cylinder manufacturing offering. Its public descriptions leave the exact supplied parts, whether the outsourced output is a complete cylinder, and individual order terms unspecified. Parker documents conventional complete cylinders assembled and tested by certified distribution partners. Nason independently attests to factory assembly and testing of its complete pneumatic cylinders. Camozzi documents a completed job in which it built and dispatched a new cylinder for a civilian production line. Those technical comparators support the physical assembly, inspection and dispatch stages without establishing the qualifying fee or title terms. HÖHN documents complete contract assemblies that can use customer-supplied parts and confirms pneumatic assembly capability, without identifying a standalone cylinder order. Together these sources support specifying the candidate method, while the service classification of a concrete job depends on its own evidence. [american-cylinder-faq; american-cylinder-special; parker-express-2014; nason-pneumatic; camozzi-cylinder-case; hoehn-component-assembly]

CPC 3.0 Division 88 describes outsourcing on another party's physical inputs with the resulting output owned by a party other than the service provider and the fee as the value of the service. The fluid power equipment subclass refers to this general note. ISIC Rev. 4 class 2812 directly includes manufacture of pneumatic cylinders. This PCR selects only the final assembly of this particular complete cylinder type within the broader CPC subclass. Separately track the physical cylinder leaving custody. [unsd-cpc3-2025; unsd-isic4-2812]

Exclude provider-owned finished goods sales, kit resale or packing alone, component-only production, standalone inspections, repairs and in-place adaptation, hydraulic cylinders, whole-machine or lifting-equipment integration, non-fluid-power process valve manufacture, later pneumatic supply installation, transport outside the handback gate and end use. Exclude defense, weapons and unknown applications. The protocol uses retrospective evidence and provides no engineering, installation or test procedure. [unsd-cpc3-2025; unsd-isic4-2812]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.fluid-power-equipment-manufacturing-services |
| classification_refs | CPC 3.0 Fluid power equipment manufacturing services, narrower. See the manifest and canonical mapping for the acceptance decision. |
| covered_products | Independently paid final assembly of a new complete conventional pneumatic linear cylinder for civil industrial use from its owner's purpose-made principal components, through accepted physical handback. |
| excluded_products | Goods sale, loose kits, parts-only manufacturing, repair, adaptation, independent inspection, hydraulic products, process valves, machine or lifting integration, supply installation and end use. |
| representative_product | One final assembly service for a newly completed principal-owned pneumatic linear cylinder for a documented civilian packaging line, handed back before machine integration. |
| production_route | Contractor receipt and custody, qualifying shop assembly and support, recorded functional acceptance and authorized physical handback at the shop. |
| market_state | A separately billed service completed when the conforming cylinder is physically handed back under the same order. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Perform the final shop assembly service on the owner's new purpose-made parts and hand back the complete owner-titled pneumatic linear cylinder. |
| How much | One service for one unique first-accepted and physically handed-back complete cylinder. |
| How well | The job has a recorded conforming result against the previously agreed functional criteria, an authorized signed acceptance, and an acknowledged physical handback linked to the same order and item or traceable sublot. |
| How long or cycle | One final assembly job history from first attributable receipt through first agreed acceptance and actual handback for that cylinder, including all attributable attempts before first acceptance and handback. |
| reference_flow_link | cylinder_assembly_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract final assembly service for one accepted and handed-back pneumatic linear cylinder |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Site and handback reporting window, order and distinct fee evidence, continuous principal title to inputs and finished cylinder, identifiable cylinder family and revision, civil application, parts genealogy, agreed acceptance record and authorized handback evidence, cohort coverage, utilities attribution and residual dispositions |

The item is a completed manufacturing service. Capture the physical return separately in kilograms with independent quantity and custody evidence. Record the unresolved product-flow identity until a compatible native service flow is verified.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_first_handback | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each identified cylinder once when its first conforming acceptance and first physical handback after that acceptance are both evidenced under the same order. Resolve partial deliveries by item or traceable disjoint sublot. Exclude failed, open, pending-handback and duplicate records from the count. |
| shared_denominator | all inventory rows | Recorded exchange property | Declared row unit per reference flow | Match site, cylinder family and revision, route and handback cohort. Normalize each attributed exchange once by Q, the positive count of unique accepted and handed-back cylinders, leaving raw quantities and billing units intact. |
| physical_net_mass | owner material, completed cylinder and residues | Mass | kg | Use documented net mass, excluding tare and packaging from component and complete-cylinder mass. Preserve custody counts independently and record mass reconciliation by part and material on a consistent basis. An item count alone does not imply a net mass. |
| power_and_air_basis | workshop electricity and metered compressed air | Energy and volume on their own reported bases | MJ and m3 | Preserve the original electricity reading and use 1 kWh = 3.6 MJ. Preserve the meter's stated volume reference conditions for air. Combine air volumes only on a verified common basis. Keep air volume and electricity as separate measured quantities. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | New purpose-made principal-owned cylinder components received into documented shop custody under the distinct service work order. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Final shop assembly of a complete new conventional pneumatic linear cylinder through first conforming functional acceptance and physical handback under the same order. |
| recursive_input_rule | Retain the owner's component transfers, substitutions and internal movements on the existing physical genealogy. Do not treat staged work or a repeated attempt as a new service or duplicate the original received part. A separately ordered production step has its own verified linkage. |
| upstream_dataset_requirement | Link prior component production and separately scoped transport through the owner model once. Link actual external utility production or waste treatment at the recorded interfaces. Reconcile transferred material and any dedicated or internally generated utility burden across the contractor and owner models. |
| disclosure | Declare transfer points, title and fee evidence, completion and handback records, actual shop activities, utility supply boundaries and shared attribution, stock and rework, each residual fate, data gaps and excluded activities. |

| rule_id | Applies to | rule | source_ids |
| --- | --- | --- | --- |
| b_order | qualifying order | Require the actual contract and fee line, principal title to physical inputs and complete output, custody receipt and acknowledged return. Include handoff to an agent only when authorized and the owner's title remains evidenced. | unsd-cpc3-2025; american-cylinder-faq |
| b_shop | cylinder_assembly | Include receipt and staging, attributable final assembly and associated support, already-performed first inspection and functional checks, repeats before handback and any necessary preparation for the accepted handback. End at the physical shop handoff after verified acceptance. Transport after this custody event is separate. | parker-express-2014; nason-pneumatic; hoehn-component-assembly |
| b_cohort | handback and unsuccessful attempts | Select one site, family and revision, route and handback period. Trace accepted unit events and eligible closed rejects and losses to that cohort, including documented earlier-period burdens, and carry forward open work and accepted units awaiting handback. Hold unassignable burdens visible. | ec-pef-2021 |
| b_fates | material and releases | Separate accepted custody, unchanged part returns, nonconforming custody returns, retained stock, discarded items, recovery or treatment transfers and actual direct releases. Add one exchange per identified substance and receiving compartment for evidenced direct environmental releases. | ec-pef-2021; usdoe-compressed-air-2016 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| cylinder_assembly | Contract pneumatic cylinder final shop assembly and handback | required | Include one qualifying work order and its full attributable receiving, assembly, functional acceptance and handback history. | foreground | cylinder_assembly_service |

### Process: Contract pneumatic cylinder final shop assembly and handback (`cylinder_assembly`)

#### Inputs

##### Product flows

###### Principal-supplied pneumatic cylinder body (`owner_body`)

Record the received purpose-made body as its own exchange. Use the identified lot and its measured net mass, then link the original receipt to issue or disposition.

- Selected flow: Principal-supplied pneumatic cylinder body
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: american-cylinder-faq; american-cylinder-special

###### Principal-supplied pneumatic cylinder piston rod (`owner_rod`)

Record the received purpose-made piston rod as a separate net mass and maintain lot-level identity through the work order.

- Selected flow: Principal-supplied pneumatic cylinder piston rod
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: american-cylinder-faq; american-cylinder-special

###### Principal-supplied pneumatic cylinder piston (`owner_piston`)

Use when an individual piston enters shop custody. If delivered as part of an inseparable identified preassembly, account for that specific exchange once instead of counting the same mass again.

- Selected flow: Principal-supplied pneumatic cylinder piston
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: american-cylinder-faq; american-cylinder-special

###### Principal-supplied pneumatic cylinder head (`owner_head`)

Use for the separately issued cylinder head identified as such in the actual bill of materials. Record net mass independently of any other closure or preassembly.

- Selected flow: Principal-supplied pneumatic cylinder head
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: american-cylinder-faq; american-cylinder-special

###### Principal-supplied pneumatic cylinder rear end cap (`owner_rear_cap`)

Use when the rear end cap is separately supplied and distinct in the bill of materials. Use its actual net mass without including the cylinder body.

- Selected flow: Principal-supplied pneumatic cylinder rear end cap
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: american-cylinder-faq; american-cylinder-special

###### Principal-supplied molded polyurethane pneumatic piston seal (`owner_polyurethane_piston_seal`)

Use only for a separately issued actual polyurethane piston seal with material and part revision documented. Keep integral piston or seal kit components inside their parent stock item.

- Selected flow: Principal-supplied molded polyurethane pneumatic piston seal
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable net mass in kg divided by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: parker-p1d-seal-options

###### Principal-supplied nitrile rubber pneumatic body-joint O-ring (`owner_nbr_body_joint_o_ring`)

Use only when a separately received O-ring actually fitted at the body joint is verified as nitrile rubber (NBR) for the eligible cylinder revision. Keep it distinct from the rod seal, piston seal and seals already supplied with the cylinder body.

- Selected flow: Principal-supplied nitrile rubber pneumatic body-joint O-ring
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable net mass in kg divided by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: parker-p1d-seal-options

###### Klübersynth AR 34-402 synthetic pneumatic assembly grease (`ar_34_402_assembly_grease`)

Use only where the assembly order independently records this supplied formulation and actual usage. Manufacturer suitability is not evidence of approval or use for a particular order. Pre-lubricated bodies use their documented supplied scope.

- Selected flow: Klübersynth AR 34-402 synthetic pneumatic assembly grease
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable net mass in kg divided by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: klueber-synthetic-pneumatic-grease

###### Principal-supplied pneumatic cylinder rod seal (`owner_rod_seal`)

Record each actual rod seal material and variant using verified part identity and net mass. Record separately any other specific seal that crosses custody independently.

- Selected flow: Principal-supplied pneumatic cylinder rod seal
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: american-cylinder-faq; american-cylinder-special

###### Electricity, alternating current (low voltage, <1 kV end-use supply) (`shop_power`)

Use where actual purchases match the verified low-voltage end-use supply, including the eligible site compressor share. For other supplies add the verified actual exchange separately, and avoid duplicating parent and submeter amounts.

- Selected flow: Electricity, alternating current (low voltage, <1 kV end-use supply) `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_electricity`
- Sources: usdoe-compressed-air-2016; ec-pef-2021

###### Externally supplied compressed air (`external_air`)

Use only if compressed air crosses the foreground boundary as a supplied utility. Measure on the confirmed metering basis and link the supplier's air inventory. Keep internally generated air out of this exchange.

- Selected flow: Externally supplied compressed air
- Flow property / unit: Volume / m3
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: usdoe-compressed-air-2016; ec-pef-2021

###### New corrugated fibreboard box (`corrugated_box`)

Record the actual mass if used at or before handback. Keep any reusable owner's packaging identifiable in custody and inventory and add independent rows for other disposable materials.

- Selected flow: New corrugated fibreboard box
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ec-pef-2021

#### Outputs

##### Product flows

###### Contract final assembly service for one accepted and handed-back pneumatic linear cylinder (`cylinder_assembly_service`)

Count once after the first agreed successful acceptance and physical handback under the same independently charged order.

- Selected flow: Contract final assembly service for one accepted and handed-back pneumatic linear cylinder
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; parker-express-2014; nason-pneumatic

###### Accepted complete pneumatic linear cylinder handed back to its owner (`accepted_cylinder`)

Report the net mass of physical custody handed back. Match the item or disjoint sublot to the same acceptance and handback records used for the separate count.

- Selected flow: Accepted complete pneumatic linear cylinder handed back to its owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; parker-express-2014

###### Unused pneumatic cylinder body returned to owner (`unchanged_body_return`)

Use when the documented body returns unused in its received condition. Match its entry and exit and record its net mass. This custody movement earns no accepted service count.

- Selected flow: Unused pneumatic cylinder body returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; ec-pef-2021

###### Nonconforming complete pneumatic cylinder returned to owner (`nonconforming_cylinder_return`)

Record an actual nonconforming assembly handed back for owner disposition as a separate custody transfer. Exclude it from Q and use disposal only for evidence of an actual waste transfer.

- Selected flow: Nonconforming complete pneumatic cylinder returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; ec-pef-2021

##### Waste flows

###### Discarded complete pneumatic cylinder (`discarded_cylinder`)

Use only when the complete item is consigned as waste. Keep it distinct from a nonconforming owner custody return and record its actual destination, including recycling if documented.

- Selected flow: Discarded complete pneumatic cylinder
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ec-pef-2021

###### Scrap aluminum pneumatic cylinder body (`aluminum_body_scrap`)

Use when an identifiable, verified aluminum body is discarded separately. Record its weighed net material and actual authorized destination. Keep quantities already held in a discarded complete cylinder out of this row.

- Selected flow: Scrap aluminum pneumatic cylinder body
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ec-pef-2021

###### Discarded corrugated fibreboard (`corrugated_board_waste`)

Record separately segregated corrugated board, its net mass and actual handover destination. Keep boxes continuing in circulation in the custody record.

- Selected flow: Discarded corrugated fibreboard
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ec-pef-2021

###### Separately discarded Klübersynth AR 34-402 grease (`discarded_ar_34_402_grease`)

Count only separately weighed identified grease received by a verified waste outlet. Keep unused returned grease, embodied amount and grease already in a separately recorded mixed waste or rejected cylinder disjoint.

- Selected flow: Separately discarded Klübersynth AR 34-402 grease
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable net mass in kg divided by Q.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: klueber-synthetic-pneumatic-grease

###### Oily compressed-air condensate sent for treatment (`oily_condensate`)

Use only when records identify oily condensate from the in-scope air supply and an actual separate treatment transfer. Attribute the evidenced shop share and record receiver and disposition. Keep any observed direct release on its own substance and compartment basis.

- Selected flow: Oily compressed-air condensate sent for treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort exchange amount divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: usdoe-compressed-air-2016; ec-pef-2021

Add a separate atomic row for each other observed part, consumable, utility, waste or directly emitted substance, with its physical identity, basis and destination. Document unchanged returns of other individual parts with the same precision as the body return. Treat on-site generated air volume as an internal activity record and distinguish evidence of actual contaminated releases from ordinary bench air discharges. No public source gives a defensible quantity range for component masses, shop energy, air, losses, yield or waste for the qualifying cohort. Use measured records and disclose their uncertainty and any measured-zero or evidenced-absence decisions. [ec-pef-2021; usdoe-compressed-air-2016]

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct_then_shared | electricity and other measured shared resources | Attribute dedicated amounts directly and partition overlapping parent and submeter readings. Allocate only the remaining shared pool using a measured physical driver reflecting use across all users in the same interval, including unrelated jobs. Show the pool, driver, coverage and any unresolved remainder. | ec-pef-2021; usdoe-compressed-air-2016 |
| a_air_supply | final assembly and recorded functional checks | Account for on-site compressed air through disjoint direct and attributed compressor and air-treatment electricity once. Use measured air demand on a common volume basis to split a shared pool when it represents physical use, including attributable distribution losses once and identifying unassigned losses. For externally supplied air, link the purchased air exchange to its supplier inventory. Count verified local distribution losses in the air volume reconciliation at the purchase boundary; record additional local electricity only for separate measured local loads outside the supplier inventory. | usdoe-compressed-air-2016; ec-pef-2021 |
| a_rework | failed attempts and open work | Roll repeat work and retesting into the same identified cylinder's history. Retain eligible closed cohort losses in the numerator; exclude them from Q. Hold unsupported allocations separately and carry open jobs and accepted cylinders awaiting return with their burdens until disposition. | ec-pef-2021 |
| a_custody | accepted goods, returns and recovery | Keep the service as the single reference flow. Record owner material, unaccepted returns and waste without assigning an additional service output or presuming a credit. Model treatment and any evidence-backed separate recovered product function only once in the linked system and document its handling. | unsd-cpc3-2025; ec-pef-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_gate | cylinder_assembly | Qualifying work and handback | Order, title, inspection and release records | Site, order, title, fee line and currency, part revision, civil application, component receipt, unique item or sublot, acceptance criteria reference and outcome, signature, authorized recipient and custody handoff date | Join original title, fee, acceptance and acknowledged custody records. Resolve partial handbacks and duplicates using the article identifier and original event key. Keep retries on the same item record. | item | Each receipt, attempt, acceptance and handback | Each contributing job history through the handback window or terminal verified disposition | Declared workshop and shop handoff point | Count each eligible first acceptance plus matched physical handback once as Q | Specific title terms, fee record, recorded functional result and authorized recipient's handback record |
| cp_parts | cylinder_assembly | Principal-owned component custody | Bill of materials, stock and weighing records | Part and revision, verified material, quantity, supplier lot, actual net mass, tare, scale, movements, authorized substitutions and ownership; separate seal position, source and configured part revision, nested kit boundary, lubricant grade, opening and closing stock, independently issued mass, unused returns and measured retained or received residue | Retrieve calibrated weigh records or weigh on a matched basis; join each received part and substitution to its actual issue, stock movement or fate. Keep reusable packaging outside component mass. | kg | Each receipt, issue, return and stock reconciliation | Full cohort history and corresponding opening and closing stocks | Declared workshop receipt, storage and assembly | Per reference flow | Lot and title chain, calibrated readings and reconciled movement identifiers |
| cp_handback_mass | cylinder_assembly | Custody of complete cylinders | Handback weight and exception ledger | Item, order, accepted or nonconforming status, net mass, tare, scale, custody document and receiving entity | Join net cylinder weight to each signed accepted or other authorized physical return; segregate accepted, rejected and pending units. Reconcile physical movements with the separate service count. | kg | Each physical return or verified change in disposition | Full cohort history including earlier work and the handback window | Declared shop handback | Per reference flow | Calibrated net weights, custody evidence and exception record |
| cp_electricity | cylinder_assembly | Actual dedicated and shared electricity | Meter and allocation ledger | Supply interface, meter hierarchy, disjoint reading intervals, job, bench and compressor loads, driver, beneficiary and coverage | Reconcile interval readings and parent-child meters. Join exclusive and shared use to production and intake of compressed air, retain the driver and unmatched amount, then convert kWh to MJ. | kWh, converted to MJ | Each recorded operating interval | Same histories as Q with open work and losses distinguished | Workshop feeders, shop and test equipment and local air plant | Per reference flow | Verified meter, source boundary, time match, coverage and driver evidence |
| cp_air | cylinder_assembly | In-house or externally supplied compressed air | Supply record and air meter ledger | Supplier or internal source, metering interface, read dates, volume and original meter basis, shared demand, measured supply loss, concurrent jobs and linked electricity | Reconcile metering to attributable workshop demand and time. Preserve original volume basis and verify any conversion before combining records. Distinguish purchased air exchange from internal distribution and document incomplete coverage. | m3 | Each metered interval or supplier record | Same histories and documented coverage as Q | Workshop point of use and supplying plant or external custody interface | Per reference flow | Meter calibration or supplier delivery record, reference basis, loss and double-count reconciliation |
| cp_residuals | cylinder_assembly | Consumables, packaging, waste and observed releases | Stock, waste and environmental records | Exact substance or material, net amount, stock movement, matched job, residual owner, stream, receiver or compartment and actual fate | Use weighed issues and verified returns for consumables. Join segregated losses, any shop air plant condensate and other observed releases to recorded amounts, receiver and actual treatment or release route. Resolve unsupported fates explicitly. | kg or verified substance-specific unit | Each issue, stock reconciliation, waste handoff or recorded release | Full cohort history with opening and closing stock and segregated unknowns | Declared workshop and handling interfaces | Per reference flow | Calibrated weight or primary observation, authenticated receipt or monitoring record and documented endpoint |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_eligible | cylinder_assembly_service | Q equals the count of unique conforming cylinders with first authorized acceptance and matched physical handback after that acceptance in the declared cohort. Require Q greater than zero before normalizing. | cp_gate | Q, and 1 item as the reference exchange | unsd-cpc3-2025; parker-express-2014; ec-pef-2021 |
| normalize_exchanges | all inventory rows | Divide each attributable cohort exchange by Q once after title, stock, metering and residue reconciliation. Keep raw values, units and precision in the evidence ledger. | Q, cp_parts, cp_handback_mass, cp_electricity, cp_air, cp_residuals | Per reference flow quantities in their declared row units | ec-pef-2021 |
| reconcile_custody | owner components and actual output mass | Opening stock plus received mass and documented additions equals accepted and unaccepted custody returns plus unchanged part returns, closing stock, verified waste and direct releases on a consistent basis, within documented measurement tolerance. Separate lubricants or other added material and do not silently absorb the unexplained balance. | cp_parts, cp_handback_mass, cp_residuals | Reconciled custody and material ledger, with unexplained difference if present | ec-pef-2021 |
| reconcile_cylinder_grease_and_seals | owner_polyurethane_piston_seal; owner_nbr_body_joint_o_ring; ar_34_402_assembly_grease; discarded_ar_34_402_grease | By BOM position and revision, reconcile independently issued seals with stock, assembly, returns and verified fates. Reconcile attributable net lubricant consumption as actual issued kg less unused returned kg and less any increase in workbench inventory. Add back any measured decrease in workbench inventory. Link supplier data once for the verified grade and known supplier stages. Reconcile applied lubricant between embodied material, documented separate waste and other actual tracked fates. Leave unexplained differences unresolved. Do not infer an airborne release from application or from an end-use leak. Pass amounts to the existing normalization after reconciliation. | cp_parts; cp_residuals; count_eligible | verified distinct attributable kg before normalization | parker-p1d-seal-options; klueber-synthetic-pneumatic-grease |
| reconcile_utilities | electricity and compressed air | Multiply attributable kWh by 3.6 to report MJ. Attribute dedicated readings directly and split remaining shared amounts by each documented beneficiary driver divided by the total of the same nonzero driver in the interval. Reconcile both pools to supply with an explicit loss and unresolved remainder and apply only the actual air supply case to the inventory. | cp_electricity, cp_air | Attributable electricity, qualifying externally supplied air and separate internal activity volumes | usdoe-compressed-air-2016; ec-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_title_gate | eligible orders and outputs | Require authenticated title, distinct fee and scope evidence for the same receipt, functional acceptance and physical handback. Report and exclude otherwise unproven cases from eligible service counts. | Contract, fee line or invoice, custody records, signed inspection result and acknowledged handback |
| dq_material | parts and fates | Reconcile consistent-basis measured custody and residue amounts within stated measurement uncertainty. Verify the material of each selected flow and isolate unknown or unsupported fates. | Parts lot history, calibrated measurements, residual stock, carrier or treatment receipt and recorded difference |
| dq_energy | electricity and air | Keep disjoint supply measurements, support common unit bases and document attribution coverage and any unresolved amounts or losses. | Verified meters, utility notes, parent/submeter totals, shared pool and beneficiary driver records |
| dq_time | normalized foreground inventory | Include earlier attributable history and closed cohort losses, while retaining open work and accepted-but-not-returned units outside the current denominator. Report missing attribution and separate evidence of zero or absence. | Cohort ledger, direct records coverage, opening and closing work records, reject status and coverage exceptions |

## 9. Validation Rules

| rule_id | Applies to | Severity | Rule | Evidence | source_ids |
| --- | --- | --- | --- | --- | --- |
| v_eligible | service applicability | error | Reject a service claim if complete new pneumatic-cylinder assembly, separate fee, documented civil use, continuing principal title or one-to-one linkage between agreed acceptance and physical handback is absent. | Order, component receipt, authority and title terms, billing record, test outcome and handback acknowledgement | unsd-cpc3-2025; unsd-isic4-2812; parker-express-2014 |
| v_count | reference quantity and cohort | error | Require Q to be positive and reconcilable with unique first accepted and handed-back items or traceable disjoint sublots. Reject duplicate service counting, inclusion of unhanded-back or failed units in Q and duplicate charging of open work. | Gate ledger, count and normalization records, period and disposition reconciliation | unsd-cpc3-2025; ec-pef-2021 |
| v_custody | physical flows and loss records | error | Require consistent net mass and unique material responsibilities. Identify and resolve unexplained material differences beyond the documented tolerance. Keep waste fates separate from custody returns and flag an unmeasured applicable material loss or release as an evidence gap. | Weighing and custody ledgers, residue records, calibration and reconciliation | ec-pef-2021 |
| v_utility | electricity and compressed air | error | Reject unit-basis mismatches, overlapping electricity readings, duplicated electricity in an off-site air model, or presenting internally generated air as another purchased input. Require explicit treatment of unmatched utility burden. | Meter tree, electricity conversion, matched volume-basis and utility attribution records | usdoe-compressed-air-2016; ec-pef-2021 |
| v_no_defaults | numbers or identifiers | error | Require a verified source for native flow identity, foreground amounts and any documented conversion. Mark unresolved identities or missing site evidence and withhold affected publication or qualification claims. | Identity verification records, matched measurements and uncertainty disclosure | ec-pef-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground unit process for the separately contracted final assembly service through accepted physical handback, with owner-material custody separately recorded. |
| downstream_use | Link to a declared owner inventory for upstream components, separate transport and downstream use or installation; link actual utilities and external treatment once. |
| allowed_use | Retrospective contractor service inventory and clearly aligned foreground review for comparable title, site route, accepted state, period, component boundary and utility attribution. |
| excluded_use | Standalone cylinder cradle-to-grave footprint, performance or engineering specification, product safety certification, field integration, lifetime inference or comparative claim across unmatched scopes. |
| required_metadata | Site, reporting window, cylinder family and revision, documented civil use, work order and title, fee basis, eligibility and handback evidence, matched cohort, functional results reference, utility boundaries and ownership of physical transfers. |
| required_quality_disclosure | Actual record coverage, reconciliation and uncertainty, nonconforming and open work, test and utility attribution, each waste endpoint, unresolved identities, data gaps and linked outside-scope requirements. |
| update_trigger | Change to part family or revision, fee or title terms, gate, worksite, assembly activity, air supply boundary, physical assignment method or residual route that affects applicability or inventory. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 482](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=482) | Division 88 physical input and output ownership and separate fee, and the fluid power subclass distinct from the other pump, compressor, tap and valve subclass. |
| unsd-isic4-2812 | official_guidance | [UNSD, ISIC Rev. 4 class 2812, Manufacture of fluid power equipment](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2812) | Express product scope covering pneumatic cylinders and exclusion of non-fluid-power pumps and valves. |
| american-cylinder-faq | literature | [American Cylinder, FAQ question 5](https://www.americancylinder.com/faq.html) | Primary evidence for a customer-supplied-component assembly service option, distinguished from provider sourcing. |
| american-cylinder-special | literature | [American Cylinder, Special Design Cylinders](https://www.americancylinder.com/special-design-cylinders.html) | Pneumatic cylinder manufacturing context and value-added subassembly offering; exact customer-owned complete-cylinder orders remain unconfirmed. |
| parker-express-2014 | literature | [Parker, Express Cylinder Service, bulletin PDE2570LLUK-Service, June 2014](https://www.jjairsystems.co.uk/wp-content/uploads/2015/06/express-parker-cylinder-service.pdf) | Standard complete pneumatic cylinder assembly and testing by certified distribution partners; no inference of fee or title. |
| parker-p1d-seal-options | literature | [Parker P1D Series, PDE2570TCUK](https://www.parker.com/content/dam/Parker-com/Literature/Pneumatics-Division-Europe/PDE-Documents/Cylinders/Pneumatic-Cylinder---P1D-ISO-Series---Catalogue-PDE2570TCUK.pdf), pp. 16 and 53 | P1D distinguishes polyurethane piston seals from nitrile O-rings; a separate BOM record establishes actual joint location, material and issue. |
| klueber-synthetic-pneumatic-grease | literature | [Klüber Lubrication, AR 34-402](https://www.klueber.com/de/en/products-service/products/kluebersynth-ar-34-402/9909/) | Confirms one synthetic calcium-soap-thickened pneumatic grade. No site lot, dose or fate established. |
| nason-pneumatic | literature | [Nason, ISO pneumatic cylinders](https://www.nasonptc.com/products/cylinders/pneumatic/iso-15552/) | Independent manufacturer confirms factory assembly and testing of complete pneumatic cylinders. |
| camozzi-cylinder-case | literature | [Camozzi Automation UK, new custom pneumatic cylinder case](https://www.camozzi.co.uk/case-studies/custom-pneumatic-cylinder-prevents-ps4-3-million-downtime-at-pharmaceutical-manufacturer) | Actual new cylinder assembly and dispatch for a civilian production line; commercial title and fee remain case-specific. |
| hoehn-component-assembly | literature | [HÖHN, Component Assembly](https://www.hoehn-praezision.de/en/areas-of-expertise/processes/component-assembly/) | Complete assembly on supplied parts and pneumatic assembly capability, including testing, without an identified standalone cylinder order. |
| usdoe-compressed-air-2016 | handbook | [U.S. Department of Energy, Improving Compressed Air System Performance, third edition, Fact Sheet 10](https://bptraining.ornl.gov/wp-content/uploads/2022/09/Compressed-air-sourcebook-by-DOE_3rd-Edition.pdf) | Measurement boundary, matched energy and flow evidence, documented meter reference basis and identification of air supply loss. |
| ec-pef-2021 | method_factor | [European Commission Recommendation (EU) 2021/2279, Annex I, sections 4.4 to 4.6](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | Primary foreground measurements, physical allocation and distinct waste fate accounting. |
