---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.metal-forming-machinery-and-machine-tools-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contract manufacture of manual workholders for metal-cutting machining centres

## 1. Scope and Applicability

Apply this gate-to-gate method to a separately paid workshop order for the first manufacture of a new, complete, stand-alone manual workholder for an identified civilian metal-cutting machining centre. The workholder is reusable and complete for its specified work-holding function at the first workshop handback. The purchaser issues an unused steel plate blank that becomes the workholder's principal structural base and retains title to that input, work in progress and finished workholder throughout. The processor holds custody while performing the work. Establish the principal role of the issued material by tracing it into the base in the same order. Drawings, a reference sample, borrowed tooling and minor supplied hardware cannot establish that role.

CPC 3.0 subclass 88772 refers to the Division 88 conditions for fee-based manufacturing on another party's physical inputs. CPC 3.0 subclass 44251 explicitly includes the physical workholder. ISIC Rev. 4 class 2822 includes machine-tool workholders as parts and accessories of machine tools. This PCR applies to a narrower manufacturing-service route. Exclude a seller-owned workholder supply under the goods classification, a generic fixture plate or unfinished component, and fixture manufacture for measuring, welding, assembly, transport or storage. Also exclude cutting tools, powered or integrated pallet automation, manufacture of the host machining centre, third-party inspection as a separate service, repair or remanufacture of used workholders, and fabrication of the workpieces later held by the fixture. [unsd-cpc3-2025; unsd-isic4-2822]

SENSES MOLD offers complete machining workholders through fabrication, assembly, agreed checks and workshop release. Its offer calls for confirming any customer-supplied items and agreeing physical ownership and payment terms before work. PAWS offers manually operated workholders designed for CNC milling, with a fixture build distinct from turnkey services. CAD-IS offers manufacturing from physical customer-supplied metal and advertises shop-tested complete assemblies as well as fixture plates. These sources support a candidate commercial route. The public evidence lacks an executed workholder order with a purchaser-owned principal steel base, continuous title, separately paid conversion and first accepted handback. Qiaofeng's exchange response distinguishes paid outsourced machining from purchases within the machining-centre sector. Its named base and horizontal-head spindle support work was semi-finishing, and the disclosed chuck supply was a purchase. Establish applicability from matching records of the executed order and workshop handback. [senses-machining-fixtures; paws-custom-workholding; cadis-contract-machining; qiaofeng-szse-2024]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.metal-forming-machinery-and-machine-tools-manufacturing-services |
| classification_refs | CPC 3.0 Metal-forming machinery and machine tools manufacturing services, narrower. See the manifest and canonical mapping for the acceptance decision. |
| covered_products | Workshop manufacture of one new complete stand-alone manual metal-cutting machining-centre workholder from a purchaser-owned principal steel plate blank under a separately paid order. |
| excluded_products | Seller-owned goods, generic plates, incomplete fixtures, cutting tools, automation, assembly or welding fixtures, gauges, previously used fixtures, host machine manufacture, field installation and later workpiece production. |
| representative_product | Contract manufacture service for one first-accepted manual machining-centre workholder of the declared configuration. |
| production_route | Documented purchaser-stock receipt, attributable shop conversion and assembly, closure of integral shop acceptance, first purchaser-accepted workshop handback. |
| market_state | Completed and separately paid manufacturing service, with retained purchaser title and closed workshop handback. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete an ordered shop manufacture service for a new manual workholder for a declared civilian metal-cutting machining centre. |
| How much | Service for one complete accepted manual workholder of the declared configuration. |
| How well | The complete identified workholder has passed all applicable workshop acceptance requirements under the order and the purchaser or authorized representative has signed or authenticated its unconditional acceptance and handback at the workshop. |
| How long or cycle | One service cycle from documented shop receipt of the principal purchaser blank through first accepted workshop handback, including attributable earlier attempts and pre-acceptance rework. |
| reference_flow_link | workholder_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract shop manufacture service for a first-accepted manual machining-centre workholder |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | executed order and attributable conversion charge; ownership and issue-lot trace of principal unused steel base; declared civilian host machining centre and workholder configuration and revision; unique workholder ID or traceable order-line item key; workshop and period; first complete acceptance and workshop handback evidence; closed cohort; documented scope and coverage for custody and outlet measurements |

Count the accepted service by workholder. Record the independent physical handback in kg and disclose the native service product flow as unresolved until a compatible count-based native identity is verified.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each unique eligible workholder once at first complete accepted workshop handback. Link any batch-level acceptance to the complete list of accepted item keys. |
| net_custody_mass | steel substrate, complete workholder and material residuals | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Preserve net weights, tare and recorded material condition. Report finished workholder mass excluding packing and the attributable principal steel mass separately. Distinguish the as-transferred mass of wet chips from the evidenced steel mass used in the principal steel balance. |
| cohort_basis | all normalized foreground exchanges | Declared row property | Declared row unit | Define positive N as the number of distinct accepted workholders in a closed cohort for the same order, configuration and workshop. Divide matched attributable quantities by N once. Intake counts, billed weight and sample trials are not denominators. |
| energy_conversion | purchased electricity | Energy | kWh or MJ | Keep original meter units, timing and conversion. Use 1 kWh = 3.6 MJ when reporting measured purchased electricity in MJ. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Traceable workshop receipt of unused purchaser-owned steel plate blanks for the principal workholder base under the executed conversion order. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Paid first manufacture of a complete stand-alone manual workholder dedicated to the identified civilian metal-cutting machining centre. |
| recursive_input_rule | Treat internal movement, unfinished work and pre-acceptance rework as activity within the same service. Link the principal steel as a separate upstream supply in the wider product study and prevent double linkage. |
| upstream_dataset_requirement | A wider product study links evidenced steel, supplemental hardware, energy supply and waste-treatment datasets once, matching the real material, process, geography and time. |
| disclosure | Declare purchaser title, basis and separation of the conversion fee, stock and workholder keys, gate records, offsite exclusions, shared-source attribution, material balance and observed outlet routes. |

A workshop release is eligible only when the first complete handback is documented under the same conversion order. If a complete unit was released internally but remains subject to purchaser approval elsewhere, keep it outside the accepted cohort for this gate.

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_scope | contractual and physical applicability | Require traceable purchaser-owned principal steel plate, retained purchaser title through work in progress and finished workholder, and an identifiable actual job-work payment. Determine eligibility on the same executed order. Treat commercial offers as context for that assessment. | unsd-cpc3-2025; unsd-isic4-2822; senses-machining-fixtures; cadis-contract-machining; qiaofeng-szse-2024 |
| b_workshop | shop activity | Include intake and in-shop handling, attributable conversion and assembly, integral workshop checks, pre-acceptance rework, and onsite collection and segregation of actual residuals. Keep upstream production, independent design or independent inspection, offsite conversion or acceptance, transport, installation, commissioning, fixture use and post-acceptance work outside. If eligible in-shop activity cannot be separated from out-of-scope activity, record the service inventory as incomplete. | senses-machining-fixtures; paws-custom-workholding; jrc-ilcd-2010 |
| b_accepted_gate | complete workholder handback | Match the complete workholder ID or order-line item key to the authenticated first unconditional workshop acceptance and transfer record. Keep finishing-only work, partial handbacks, held items and units accepted only after shipment outside the reference count. | senses-machining-fixtures; cadis-contract-machining; jrc-ilcd-2010 |
| b_residue_routes | physical transfers and environmental outlets | Record remaining stock, usable owner returns, rejects and discards by actual fate. Identify captured material as a waste flow when discarded and document any measured or supported direct emissions separately. Link offsite treatment separately with its evidenced destination. | jrc-ilcd-2010 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| shop_manufacture | Workshop manufacture through first accepted workholder handback | required | Executed conversion order, retained purchaser title, declared complete manual workholder and first accepted workshop handback | Account for attributable shop quantities, custody and accepted service | workholder_service |

### Process: Workshop manufacture through first accepted workholder handback (`shop_manufacture`)

#### Inputs

##### Product flows

###### Purchaser-issued principal blank (`principal_steel_blank`)

This purchaser-owned, unused stock becomes the main structural base of the handed-back fixture.

- Selected flow: Steel plate blank
- Flow property / unit: Mass / kg
- Amount rule: Net steel received into custody for the closed cohort divided by N. Trace any steel issued to the job from earlier incoming stock to its original receipt and count it once. Retain the grade and custody ledger. Use separate exchanges when distinct grades occur.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `cadis-contract-machining`

###### Purchased shop electricity (`grid_electricity`)

Record the actual workshop supply at the metered boundary. Identify consumption from unrelated jobs before assigning any shared source.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Direct plus supported shared purchased electricity attributable to the cohort divided by N. Include evidenced pre-acceptance rework and integral checks.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

###### Supplementary steel bolts (`steel_bolt`)

Record bolts incorporated into the ordered unit where the site issues this specified type of hardware.

- Selected flow: Steel hex-head bolt
- Flow property / unit: Mass / kg
- Amount rule: When used, divide net issued steel hex-head bolt mass attributable to the cohort by N. Identify the supplier and the purchase or issue relation. List other actual component types as separate rows.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `senses-machining-fixtures`

###### Consumed metalworking fluid concentrate (`coolant_concentrate`)

Record this purchased or issued input only when site records identify its use. Capture and spent fluid have separate fate records.

- Selected flow: Water-miscible metalworking fluid concentrate
- Flow property / unit: Mass / kg
- Amount rule: When used, divide actual attributable concentrate consumption by N, net of recorded unused returns. Identify the product used and account separately for any water.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

###### Purchased mains water (`mains_water`)

This row is for supplied tap water crossing the foreground boundary. A direct abstraction requires an appropriate elementary flow and its own evidence.

- Selected flow: Tap water
- Flow property / unit: Mass / kg
- Amount rule: When supplied by the public mains, divide attributable net intake by N. If source data are volumetric, preserve readings and the evidence supporting any conversion to mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

###### Corrugated box for workshop handback (`corrugated_box`)

Record documented boxes used within the declared service before handback. Any further transport packing is outside this shop gate.

- Selected flow: Corrugated cardboard box
- Flow property / unit: Mass / kg
- Amount rule: When used before the workshop gate, divide net box mass issued for the accepted cohort by N. Keep this quantity separate from net workholder mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

#### Outputs

##### Product flows

###### Accepted workshop service (`workholder_service`)

This is the quantitative service reference for the complete order outcome. The physical custody return is recorded in its own mass row.

- Selected flow: Contract shop manufacture service for a first-accepted manual machining-centre workholder
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-2025`

###### Physical finished workholder handback (`workholder_handback`)

The identified finished assembly returns to the purchaser. Link the physical item to the service event for custody reconciliation and avoid duplicate demand for a separately purchased workholder.

- Selected flow: Manual machining-centre workholder
- Flow property / unit: Mass / kg
- Amount rule: Divide the traceable, net unwrapped physical workholder mass for accepted items by N. Record the purchaser's custody return with no new ownership transfer.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-2025`

###### Unused steel returned in usable condition (`usable_blank_return`)

The purchaser receives surplus stock still suitable for use. When reusability is unsupported, preserve the unresolved disposition.

- Selected flow: Steel plate blank
- Flow property / unit: Mass / kg
- Amount rule: Divide net mass documented as returned to the purchaser as usable plate blanks by N. Retain material state, destination and the linked issue key.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

##### Waste flows

###### Discarded steel chips (`discarded_steel_swarf`)

Assign only separately captured chips that leave this system for recovery or disposal. Trace wet and dry mass bases without counting either twice.

- Selected flow: Steel machining chips
- Flow property / unit: Mass / kg
- Amount rule: Divide batch-attributed as-transferred net chip mass by N. Retain entrained fluid state and the evidenced steel fraction separately for custody balance. Document the actual receiving route.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

###### Discarded rejected steel bases (`discarded_steel_base`)

This stream covers traced rejected structural bases that have left for recovery or disposal. Open rework and usable returns have separate records.

- Selected flow: Rejected steel workholder base
- Flow property / unit: Mass / kg
- Amount rule: Where a rejected base is discarded as waste, divide its net accounted mass by N for the linked closed cohort. Trace recoverable items returned for further shop work in custody records until final disposition.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

###### Separately discarded used metalworking fluid (`spent_coolant`)

Use the documented waste route for this particular fluid. Discharge to a sewer or the environment requires its own evidenced exchange.

- Selected flow: Spent water-miscible metalworking fluid
- Flow property / unit: Mass / kg
- Amount rule: When transferred separately, divide the documented site-attributed net mass by N. Exclude any fluid mass already transferred with chips and keep the receiving route.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

##### Elementary flows

###### Evidenced direct PM10 release to air (`pm10_to_air`)

Record only direct releases of the evidenced size and compartment attributable to the shop boundary.

- Selected flow: Particulate matter, PM10, to air
- Flow property / unit: Mass / kg
- Amount rule: If measurements or a documented calculation support this size class and air compartment, divide attributable emitted mass over the covered period by N. Preserve measurement basis and detection limits. Keep unknown releases open and do not transfer captured residues to this row.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | order work and shared shop sources | Assign traced quantities directly to the cohort. If the meter or activity record spans other orders, subdivide by source and interval first. Allocate each remaining shared quantity using an evidenced causal driver for that source and a denominator covering all activities in the same interval. Disclose driver choice, coverage, reconciliation and sensitivity. | jrc-ilcd-2010 |
| a_rework | attempts, rejects and replacements | When rework, a failed trial or a replacement belongs to an accepted order cohort, include its attributable burden and carry its material to the documented fate. Count the previously unaccepted workholder only once after successful completion. Keep independent or wholly failed orders separate when their burdens cannot causally be assigned to the selected cohort. | jrc-ilcd-2010 |
| a_residuals | owner custody, waste and co-products | Treat custody transfers and discards according to the evidenced physical outlet. When records demonstrate a distinct usable co-product, declare its function and fate and apply the study's documented allocation procedure. Scrap proceeds, invoice fees and return of title-holder property alone do not justify an allocation or recycling credit. | unsd-cpc3-2025; jrc-ilcd-2010 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Use contemporaneous records to compile a closed order cohort. Retain raw measurements, explicit absences, unknown amounts and differences by source. Use the protocols to collect site evidence and verify native flow identities independently.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | shop_manufacture | eligibility, fee and accepted service count | executed order and signed handback log | order and line keys; purchaser and processor roles; title terms; charge reference; issue lot; workholder ID and revision; host category; event dates, disposition and signature | Match custody terms, paid conversion, complete workshop acceptance and handback on the same order and item keys. | item | every item and handback event | order receipt through first accepted workshop handback | named processor workshop | Deduplicate eligible workholder IDs to positive N for one closed configuration cohort. | Executed order, fee evidence, custody register, authenticated acceptance and handback |
| cp_steel | shop_manufacture | physical steel and finished workholder custody | weighing and stock ledger | order, lot and item keys; steel grade; gross, tare and net mass; material condition; event and destination; scale ID; steel fraction method | Tie calibrated weights or verified weight records to each receiving, conversion, status and handback record. Record the measured condition and attributable principal steel mass separately from added hardware and attached residues. | kg | every material receipt, transfer, adjustment and handback | full cohort cycle including identified earlier receipts and attempts | same workshop and documented exit | Sum each matched movement once by material and fate, record closing stock, and keep input, finished handback and residuals distinct. | Scale checks, weight tickets, component records, stock statements and residual reconciliation |
| cp_shop_use | shop_manufacture | electricity and consumed supplies | source meter, issue and activity records | source, location, interval, readings, unit, net issues and returns, associated job, shared driver and aggregate denominator | Read actual meters and shop issue records. Reconcile common sources to all uses over the same interval. | original metered or issued unit | per reading interval and issue or return | all attributable shop work and rework for the cohort | named workshop sources | Sum direct and evidenced attributed quantities per exchange. | Meter/source map, material issues and refunds, shared activities and measurement coverage |
| cp_outlet | shop_manufacture | residual disposal and direct release | fate, receiving and environmental records | cohort and outlet keys; material or substance; measured net amount and unit; destination or compartment; method; coverage; detection limit | Reconcile actual transfer or receiving evidence by stream. Use actual applicable source measurements for direct air releases and retain detection-limit treatment. | kg | every transfer and applicable monitoring interval | attributable periods up to workshop handback | onsite collection or documented outlet; external destination by record | Sum each outlet once and distinguish captured or transferred mass from direct release. | Waste transfer and treatment record, receiving confirmation, monitoring record and any calculation trail |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_count | workholder_service | N = count of distinct first accepted workshop handback item keys for the closed matching cohort. Aggregate each item once, including when acceptance records were issued against one lot. | cp_order | positive integer N for the eligible cohort | unsd-cpc3-2025; senses-machining-fixtures |
| c_custody | purchaser principal steel and residuals | For a reporting-period balance, reconcile opening assigned steel plus receipts in the period against attributable steel in accepted units, usable returns, steel in discarded chips or rejects, other separately evidenced steel losses and closing assigned stock. Use mutually exclusive fates and weights on the same steel basis. For the whole service cycle, trace earlier receipts and count each receipt only once. Record the difference and its measurement uncertainty. | cp_steel; cp_outlet | auditable custody balance and difference in kg of principal steel | jrc-ilcd-2010 |
| c_shared | electricity and other shared shop quantities | Assign direct quantity plus the sum of each shared source quantity times the eligible driver fraction for that source and interval. Reconcile eligible and other shares to the source total. | cp_shop_use | attributable source totals with allocation basis and uncertainty | jrc-ilcd-2010 |
| c_normalize | all inventory rows | Divide every attributable same-cohort numerator by positive N once. Use N as the accepted service numerator and preserve the physical row units and original totals. | cp_order; cp_steel; cp_shop_use; cp_outlet | one service item and site-specific quantities per reference flow | jrc-ilcd-2010 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_order | scope and first accepted count | Demonstrate principal-base trace and full purchaser ownership, distinguish actual conversion payment, and identify first complete accepted workshop handback per unique key. | Executed order, reconciled fee charge, stock and workholder trace, acceptance and handback |
| dq_match | attribution and completeness | Match numerator and count to the same order, configuration, site, and closed cohort, with traced earlier attempts and separate open work. Quantify balance differences and estimate their possible effect on completeness. | Closed-cohort ledger, item dates, weighing records, meter and source logs |
| dq_outlet | outlet identity and absence | Document actual return, treatment or emission fate and basis of each quantity. Distinguish measured, transparently calculated, evidenced absent, below detection and unknown. | Receiving records, applicable representative monitoring and measurement coverage |
| dq_identity | native dataset linkage | Show that each required native dataset flow matches its exchange substance or function, type, property and unit. Preserve unresolved links and acknowledge the resulting gap. | Verified native flow, property and unit records matched to the authored roles |

## 9. Validation Rules

If ownership, payment or the complete first accepted handback cannot be jointly established for the same order and workholder, withhold applicability. If missing site records prevent attributable calculations or outlet reconciliation, mark the inventory incomplete and identify the missing records.

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_eligibility | executed order | Reject a standalone goods purchase, generic blank, prior used unit, finish-only order or fixture intended outside metal cutting. Hold applicability unresolved when continuous title, the separately paid activity or essential steel stock cannot be demonstrated. | unsd-cpc3-2025; unsd-isic4-2822; qiaofeng-szse-2024 |
| v_gate | workholder_service | Confirm a unique first unconditional workshop acceptance and handback for each item. Reconcile signs of split dispatch, repeated sign-off, unresolved conditions or prior acceptance before any unique item enters N. | senses-machining-fixtures; jrc-ilcd-2010 |
| v_boundary | same-cohort quantities and residuals | Verify positive N, finite attributable quantities, matched units, direct versus shared evidence, custody balance and measured or supported outlet routes. Leave an unsupported balance difference or jointly metered scope gap open with its reason and effect. | jrc-ilcd-2010 |
| v_identity | native dataset and comparison claim | Verify compatible native service and exchange flows before a linked native dataset claim. Compare data only for matching workholder configuration, title and fee route, workshop gate, attribution basis and completeness. | jrc-ilcd-2010 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Link the documented contract workshop activity to the purchaser's wider workholder study, with evidence for separate upstream supply, transport, installation, use and treatment. |
| allowed_use | Retrospective site-specific accounting for the same manual metal-cutting workholder service, actual purchaser-owned principal steel and first accepted workshop handback. |
| excluded_use | Goods-supply, other fixtures, host machine or workpiece inventory, design and operating guidance, fit or performance certification, and acceptance beyond the defined workshop gate. |
| required_metadata | Executed order and charge scope, purchaser title and issue-lot trail, identified host and fixture configuration, unique item keys, workshop, period and cohort, first acceptance and handback, measurement records, allocation coverage and environmental outlet evidence. |
| required_quality_disclosure | External sources establish product, activity and market context. No transferable energy, loss, waste or emission ranges are available for this exact route. Report site evidence gaps, uncertain amounts, exclusions, balance differences and unresolved native links. |
| update_trigger | Change to workholder or host category, principal substrate, ownership, fee scope, site or gate, material fate, attribution method or measurement coverage. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 233, 473 and 483](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Subclass 44251 for physical workholders, Division 88 title and fee criteria, and subclass 88772. |
| unsd-isic4-2822 | official_guidance | [UNSD, ISIC Rev. 4, class 2822](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2822) | Independent activity classification for manufacture of machine-tool workholders and exclusion of interchangeable cutting tools. |
| senses-machining-fixtures | literature | [SENSES MOLD, custom machining fixtures](https://senses-mold.com/jigs-and-fixtures/machining-fixtures/) | First-party offer for complete machining workholders, confirmation of customer-supplied items, agreed checks, workshop release and order-specific physical ownership and payment terms. No principal steel title record for an executed order. |
| paws-custom-workholding | literature | [PAWS, custom CNC machining workholding](https://pawsworkholding.com/custom-workholding/) | First-party offer for manual CNC milling fixtures, with shop manufacture of stand-alone workholders and separately available turnkey services. |
| cadis-contract-machining | literature | [CAD-IS, contract CNC machining and assemblies](https://www.cad-is.com/en/cnc-machining-low-volume) | Physical customer-stock option and complete workshop-checked assemblies as separate evidence from its fixture-plate offer. |
| qiaofeng-szse-2024 | official_guidance | [Qiaofeng and intermediaries, Shenzhen Stock Exchange enquiry response, 2024, pp. 8-1-2-94–96 and 8-1-2-103](https://reportdocs.static.szse.cn/UpFiles/rasinfodisc1/202404/RAS_202404_161500342F689A7AE6421F86F3D58C72A932EA.pdf) | Actual paid outsourcing and purchases in the machining-centre sector. Named base and horizontal-head spindle support work is semi-finishing and the chuck transaction is a purchase. |
| jrc-ilcd-2010 | official_guidance | [European Commission JRC, ILCD Handbook, Detailed Guidance, 2010, §§7.4 and 7.9](https://publications.jrc.ec.europa.eu/repository/bitstream/JRC48157/ilcd_handbook-general_guide_for_lca-detailed_guidance_12march2010_isbn_fin.pdf) | Foreground inventory, source subdivision, allocation, evidence coverage and completeness. |
