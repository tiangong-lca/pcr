---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.repair-services-of-footwear-and-leather-goods
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Workshop outsole replacement on a pair of leather boots

## 1. Scope and Applicability

Model a paid workshop service that replaces both worn outsoles on one identified matching pair of customer-owned, nonprotective used leather boots. At intake confirm the left and right boots belong to the same pair, the style and construction support resoling, and the original leather uppers and sole-supporting structure are sound enough to retain. Authorize replacement of the two outsoles to an agreed compatible specification. Include removal, preparation of the retained attachment surfaces, fitting and attachment, necessary edge finishing, inspection, and the documented first qualified handback of both original boots. Danner and Red Wing document workshop intake, choice of service, repair eligibility and return. Their bundled offers can include tasks beyond the scope of this PCR. [Sources: `danner-resole-service`, `danner-work-order`, `red-wing-repair-form`]

Use the attachment method actually recorded for the construction and replacement part. Compare jobs within a declared stratum of boot construction, old and new sole material and structure, sole size band, and attachment route, such as bonded, stitched or both. Establish sole type, left-right fit and supply identity from actual specifications, work orders or equivalent records. Split materially different strata. Separate unauthorized changes and any optional work with its own work-order line and measurable resources. If the outsoles cannot be replaced without an inseparable broader rebuild, exclude that job from the comparable scope. This PCR supplies no bonding formula, machine settings or universal inspection tolerances. [Sources: `danner-resole-service`, `danner-work-order`, `red-wing-repair-form`]

The CPC 3.0 notes for 87210 include specialized footwear repair, along with luggage and handbag repair. Replacing worn components on the original used boots meets the footwear repair description. Restriction to paid workshop resoling of eligible pairs supports a `narrower` relation. Exclude luggage and other leather goods, single-boot work, heel-only or patch repairs, stand-alone conditioning, full rebuilds, and work intended to qualify protective footwear. New footwear, including assembly on a fee basis under 88233, is a separate route. Exclude resale of refurbished stock, substitution of a new or different pair, and the customer's subsequent use, maintenance and final disposal. [Sources: `unsd-cpc3-87210`, `danner-resole-service`, `red-wing-repair-form`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.repair-services-of-footwear-and-leather-goods |
| classification_refs | CPC 3.0 87210 (narrower) |
| covered_products | Paid workshop replacement of both worn outsoles on an identified matching original pair of eligible customer-owned nonprotective leather boots through qualified handback |
| excluded_products | Stand-alone inspection or care, heel-only work, partial sole repair, single-boot work, broader rebuild, protective footwear certification, new footwear manufacture, replacement with a different pair, second-hand sale and post-handoff use |
| representative_product | One accepted workshop resole of an original pair of used nonprotective leather boots with compatible moulded rubber outsoles |
| production_route | Identify and screen the pair → authorize both outsole replacements → remove and prepare → fit and attach → finish and inspect → hand back the original pair |
| market_state | Completed paid workshop service at first qualified handback to the customer or the customer's authorized recipient |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Replace the worn outsoles of both boots while retaining the original customer-owned pair and its sound leather uppers and sole-supporting structure. |
| How much | One accepted and handed-back repair of one matching original pair. |
| How well | Verify both boots carry the agreed compatible replacement outsoles with correct orientation, alignment and seating. Check the attachment and finished edges by the documented workshop method. Require intact attachment without unintended separation, no loose or missed stitches where stitching is used, and no new visible damage to retained parts. |
| How long or cycle | One service episode from workshop intake to documented first qualified handback, including correction of the same job before handback. Record actual elapsed time. Inspection represents condition at handback. |
| reference_flow_link | accepted_resole |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted workshop outsole replacement service for one pair of leather boots |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | workshop and cohort dates; anonymized order and left and right boot identifiers; customer ownership and fee authorization; construction and eligibility; retained structure; size and old and new outsole specifications; attachment route; service acceptance checklist and handback receipt; rework and unsuccessful episodes; shared shop resources; residual custody and evidence gaps |

One native `Item(s)` represents the service episode for the pair. The two boots remain customer property. Record their physical receipt and return in the custody ledger as transfers under one order.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_pair_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one service per unique qualifying original pair and episode at the first documented accepted handback. A left boot, a right boot, a bench check and a correction ticket contribute no separate count. Require a positive matched cohort count. |
| `parts_and_residual_mass` | outsole inputs and residuals | Mass | kg | Record part number and number by side. Use calibrated net weighing or a verified lot-matched net unit mass and exact issue count. Independently weigh old soles and segregated discards. Keep removed original material and rejected new material distinguishable in the ledgers. |
| `as_supplied_mass` | chemical and finishing inputs | Mass | kg | Keep actual net consumption by supplied formulation and lot. Use tared weighing or volume with supplier density for the same formulation and measurement conditions. Determine constituent release only with independently justified composition and fate. |
| `metered_electricity` | workshop_electricity | Energy | kWh | Use attributable metered kWh. Where reported in MJ, multiply matched kWh by 3.6. Use measured machine load and duration or another justified causal driver for the applicable shared electrical load. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An identified matching original pair of customer-owned used leather boots arrives with worn outsoles and retainable original uppers and sole-supporting structure. |
| starting_condition_role | foreground_start |
| product_classification_scope | Paid workshop replacement of the two worn outsoles on an eligible nonprotective pair through first qualified handback. |
| recursive_input_rule | Track the incoming boots as existing customer assets. Separate any independent subcontracted service with an explicit provider and boundary. Count each operation only once. |
| upstream_dataset_requirement | Link actual incremental outsole and auxiliary production, relevant inbound supply transport, and workshop utilities with verified provider scope. Include packaging supply only once. Link downstream waste providers by verified stream when the study includes treatment beyond first receiver. |
| disclosure | Declare the site, intake and follow-up dates, actual boot and sole specifications, covered attachment route, allocated utilities, any disaggregated ancillary work, failed jobs, and missing supply or destination links. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `workshop_gate` | workshop_resole | Include intake screening for the defined service, authorization, removal and preparation, fitting and attachment, finishing, site checks, cleanup, attributable setup and standby, in-episode rework and first documented handback. Include resources consumed by enrolled jobs that close without an accepted handback. | danner-resole-service; danner-work-order; red-wing-repair-form |
| `same_pair_custody` | workshop_resole | Keep both original boot identities and customer ownership traceable through handback. Count documented collection or dispatch of the accepted original pair to the customer's designated recipient or carrier as the workshop gate. Model customer travel and inbound and outbound parcel transport separately. Original boot production, pre-intake wear, later use and fixed workshop capital are outside this operating profile. | unsd-cpc3-87210; danner-work-order; red-wing-repair-form |
| `incremental_consumption` | workshop_resole | Include actual incremental sole components, applicable bonding, stitching and finishing supplies, attributable utility use and incoming supply packaging. Confirm which items the input provider already includes. Add one row for each other physically identified input the workshop actually uses. | danner-resole-service; ghgp-product-allocation |
| `separate_residuals` | workshop_resole | Record removed original soles, discarded new sole pieces, sanding capture and chemical residues by observed stream and custody. Trace receipt or retained stock without assuming disposal or recovery. Measure actual direct releases by substance and compartment with adequate site evidence and keep captured material separate. | ghgp-product-allocation |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| workshop_resole | Workshop outsole replacement and original-pair handback | required | The declared workshop performs the eligible replacement and follows each enrolled service episode through disposition. | foreground_production | per reference flow |

### Process: Workshop outsole replacement and original-pair handback (`workshop_resole`)

Use the applicable atomic exchanges below for the declared construction and supply route. They include concrete rubber and leather examples. For another verified outsole composition, supply, auxiliary, packaging component or residual, add a distinct flow for that physical stream. Keep mixed or unverified material as a segregated measured residual in the site ledger until its exchange identity and fate can be justified.

#### Inputs

##### Product flows

###### Moulded rubber replacement outsole (`new_rubber_outsole`)

When using a moulded rubber outsole, reconcile net mass consumed to left and right parts, lot, intact returns and all accepted and failed attempts.

- Selected flow: Moulded rubber replacement outsole
- Flow property / unit: Mass / kg
- Amount rule: Net kg of moulded rubber replacements consumed, including failed and reworked installs.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `danner-resole-service`

###### Leather replacement outsole (`new_leather_outsole`)

When using a leather outsole, verify construction and lot and measure the net mass consumed, including failed attempts.

- Selected flow: Leather replacement outsole
- Flow property / unit: Mass / kg
- Amount rule: Net kg of leather replacements consumed, including failed and reworked installs.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `danner-resole-service`

###### Polychloroprene contact cement (`polychloroprene_cement`)

Where confirmed by the supplier, record the actual formulation and lot and measure the net as-supplied mass used, including trials and correction. Inventory other adhesives individually.

- Selected flow: Polychloroprene contact cement
- Flow property / unit: Mass / kg
- Amount rule: Net kg of as-supplied contact cement consumed.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

###### Vibram 07170 LISK outsole repair rubber sheet (`vibram_lisk_rubber_sheet`)

Use for verified Vibram 07170 LISK sheet actually issued to an eligible workshop job authorized to replace both whole outsoles. Match the supplier article, lot, approved part and tared issue. Retain stock and usable returns, the actual number of installations and separately evidenced cuttings. Match both replacements on the original pair before counting a service, and keep the attributable consumption of unsuccessful work in the cohort. Account for the sheet input once.

- Selected flow: Vibram 07170 LISK outsole repair rubber sheet
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable kg divided by the accepted original-pair count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `vibram-repair-rubber-sheet`

###### Barge All Purpose TF DA071/DA081 contact adhesive (`barge_tf_contact_adhesive`)

Use only for an actual as-supplied net issue of this verified adhesive product for a covered pair, linked to the matching lot SDS and order. Keep one physical formulation input and exclude duplicate component purchases or a second generic adhesive row for that same issue.

- Selected flow: Barge All Purpose TF DA071/DA081 contact adhesive
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable kg divided by the accepted original-pair count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `barge-tf-formulation`

###### Ethyl acetate purchased for surface preparation (`ethyl_acetate_cleaner`)

Measure net consumption when ethyl acetate is supplied separately for preparation. Ethyl acetate within a purchased formulation remains within that formulation's purchase mass.

- Selected flow: Ethyl acetate purchased for surface preparation
- Flow property / unit: Mass / kg
- Amount rule: Net kg of separately purchased ethyl acetate consumed.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

###### Polyester outsole sewing thread (`polyester_outsole_thread`)

When attachment uses verified polyester thread, record attributable net consumption including tests, trimming and correction. Record other thread materials individually.

- Selected flow: Polyester outsole sewing thread
- Flow property / unit: Mass / kg
- Amount rule: Net kg of polyester thread attributable to the cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `danner-resole-service`

###### Silicon carbide abrasive belt (`silicon_carbide_belt`)

If used, measure net mass consumed or retired and attribute it over the documented use interval. Track still-serviceable stock separately.

- Selected flow: Silicon carbide abrasive belt
- Flow property / unit: Mass / kg
- Amount rule: Attributable net kg of abrasive belts consumed or retired.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

###### Workshop low-voltage electricity (`workshop_electricity`)

Record actual supply and voltage. Include direct metered kWh and justified shares of residual shop electricity for extraction, support and standby once.

- Selected flow: Workshop low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable direct and shared kWh from the matched metered intervals.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

###### Corrugated fibreboard outsole supply carton (`outsole_carton`)

Where used, weigh the net carton and allocate its actual cohort share. Verify packaging coverage before adding a separate provider for the carton.

- Selected flow: Corrugated fibreboard outsole supply carton
- Flow property / unit: Mass / kg
- Amount rule: Attributable net kg of corrugated cartons entering with soles.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Accepted workshop outsole replacement service for one pair of leather boots (`accepted_resole`)

Count one service after both original boots pass inspection and are handed back together. Track the physical pair in the custody ledger.

- Selected flow: Accepted workshop outsole replacement service for one pair of leather boots
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `red-wing-repair-form`

##### Waste flows

###### Discarded original rubber outsole (`removed_rubber_outsole`)

Measure discarded net mass when removed material is verified as rubber. Track original parts returned to the owner separately.

- Selected flow: Discarded original rubber outsole
- Flow property / unit: Mass / kg
- Amount rule: Net kg of original rubber outsoles entering the verified waste stream.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

###### Discarded original leather outsole (`removed_leather_outsole`)

Measure discarded net mass when removed material is verified as leather. Track original parts returned to the owner separately.

- Selected flow: Discarded original leather outsole
- Flow property / unit: Mass / kg
- Amount rule: Net kg of original leather outsoles entering the verified waste stream.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

###### Discarded new rubber outsole material (`rejected_rubber_outsole`)

Measure net new rubber discards, including cut-offs accepted in the same stream. Record reusable stock and separately collected dust on their own.

- Selected flow: Discarded new rubber outsole material
- Flow property / unit: Mass / kg
- Amount rule: Net kg of discarded new rubber outsole material excluding separately measured capture.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

###### Discarded new leather outsole material (`rejected_leather_outsole`)

Measure net new leather discards including cut-offs accepted in the same stream. Record reusable stock and separately collected dust on their own.

- Selected flow: Discarded new leather outsole material
- Flow property / unit: Mass / kg
- Amount rule: Net kg of discarded new leather outsole material excluding separately measured capture.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

###### Captured rubber outsole sanding dust (`captured_rubber_dust`)

Weigh separately captured rubber dust when its composition and stream are verified. Preserve mixed sanding dust as its actual measured stream.

- Selected flow: Captured rubber outsole sanding dust
- Flow property / unit: Mass / kg
- Amount rule: Net kg of captured rubber dust in a documented residue route.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

###### Discarded polychloroprene contact cement residue (`discarded_cement`)

Weigh the separately collected residue actually routed as waste. Preserve the recorded residue state, holding stock and receiver.

- Selected flow: Discarded polychloroprene contact cement residue
- Flow property / unit: Mass / kg
- Amount rule: Net kg of separately collected cement residue in a documented waste route.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

###### Separately captured leather outsole dust sent to waste (`captured_leather_outsole_dust`)

Use only on independently identified leather outsole dust collected in the covered task and sent to a verified receiver. Measure tared net mass and keep separate held stock, mixed capture and confirmed receipt.

- Selected flow: Separately captured leather outsole dust sent to waste
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable kg divided by the accepted original-pair count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ghgp-product-allocation`

###### Discarded identifiable Barge All Purpose TF adhesive residue (`discarded_barge_tf_residue`)

Use only when the same actual product is separately verifiable in a weighed residue that physically reaches its documented waste recipient. Record residue state and keep any material on a mixed wipe or held stock recorded under its actual fate.

- Selected flow: Discarded identifiable Barge All Purpose TF adhesive residue
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable kg divided by the accepted original-pair count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `barge-tf-formulation`

###### Discarded corrugated fibreboard outsole supply carton (`discarded_outsole_carton`)

Measure attributable carton discard even if carton supply is within the upstream provider. Record returns for reuse separately.

- Selected flow: Discarded corrugated fibreboard outsole supply carton
- Flow property / unit: Mass / kg
- Amount rule: Net kg of corrugated fibreboard cartons entering the verified waste stream.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

##### Elementary flows

###### Ethyl acetate to air (`ethyl_acetate_air`)

Record actual measured mass by substance and release interval. Track captured or treated material by its documented fate and report missing emission evidence as a gap.

- Selected flow: Ethyl acetate to air
- Flow property / unit: Mass / kg
- Amount rule: Measured kg of ethyl acetate released to air in the matched operating intervals.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

###### n-Propyl acetate released to air (`n_propyl_acetate_air`)

Use only for independently supported released mass of n-propyl acetate (CAS 109-60-4) from an actual covered job and matched receiving environment. A disclosed ingredient alone supplies applicability evidence, without quantifying any release.

- Selected flow: n-Propyl acetate released to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable kg divided by the accepted original-pair count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `barge-tf-formulation`

###### n-Heptane released to air (`n_heptane_air`)

Use only for an actual verified release of n-heptane (CAS 142-82-5) with independently supported mass and receiving environment. Keep material captured or sent to treatment on its actual fate path.

- Selected flow: n-Heptane released to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable kg divided by the accepted original-pair count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `barge-tf-formulation`

###### Methyl acetate released to air (`methyl_acetate_air`)

Use only for an actual verified methyl acetate release (CAS 79-20-9). Verify the matched substance amount and receiving environment and exclude duplicate capture and treatment coverage.

- Selected flow: Methyl acetate released to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable kg divided by the accepted original-pair count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `barge-tf-formulation`

###### Filterable PM10 from rubber outsole dust released to air (`rubber_outsole_pm10_air`)

Record actual residual released mass from independently evidenced rubber outsole finishing, with a compatible filterable nominal aerodynamic size cut of 10 µm or less and a documented actual outlet. Keep captured dust and wider or overlapping particulate size groups separate.

- Selected flow: Filterable PM10 from rubber outsole dust released to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable kg divided by the accepted original-pair count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-pm-size-201a`

###### Filterable PM10 from leather outsole dust released to air (`leather_outsole_pm10_air`)

Record actual residual released mass from identified leather outsole dust with a compatible filterable nominal aerodynamic size cut of 10 µm or less. Use separately measured or independently apportioned leather dust only when actual receiving air and source coverage are documented.

- Selected flow: Filterable PM10 from leather outsole dust released to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable kg divided by the accepted original-pair count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-pm-size-201a`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `direct_job_assignment` | workshop_resole | Assign traceable part issues, formulation use, bench time and directly metered loads to the original order and task first. Assign eligible unsuccessful work and repeated attempts to the enrolled service cohort. Split charges and physical operations for separately sold work on the same boots. Mark a bundled order ineligible for the comparison when its material burdens cannot be split on measured evidence. | red-wing-repair-form; ghgp-product-allocation |
| `shared_load_allocation` | workshop_resole | Subtract all directly assigned loads from the enclosing meter total before sharing the remainder. Use measured load-weighted equipment minutes for common powered tools or extraction, and served area times occupied hours for occupancy-driven lighting if that relation is verified. Account for all users of each load, including work outside the cohort, and record the idle or setup attribution basis. Disclose unallocated residuals and material sensitivity to plausible alternative supported drivers. | ghgp-product-allocation |
| `asset_and_waste_status` | workshop_resole | Represent the returned pair as customer custody transfer. Treat removed parts and scraps according to recorded ownership and fate. Document returns of old soles to the customer separately from disposal, recovery or reuse. If a saleable secondary output is actually demonstrated, identify its function and report its allocation method separately. Credit for replacing a new pair or for recycling is outside the service inventory. | ghgp-product-allocation |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `job_ledger` | workshop_resole | Pair custody, work scope and qualifying delivery | Intake, attempt, check and handback ledger | Anonymized order and original left and right boot tags, customer authorization and fee, style, size, construction, condition, approved specification, actual route, attempt and ancillary task IDs, check outcome and timestamp, receiver, disposition and handback timestamp | Bind shop tags or equivalent paired identity evidence to intake images and work order. Match both boots at each attempt, final check and handback. Verify unsuccessful dispositions and distinguish open cases. | Item(s) and elapsed time | At intake, each attempt, check, and final disposition | Consecutive declared intake cohort and follow-up through disposition | Declared workshop and documented authorized handback point | Count unique accepted handed-back episodes in the same cohort. Track all attempts and all failed, declined and open cases separately. | Matched intake, work record, dated check and pickup or dispatch receipt |
| `parts_ledger` | workshop_resole | Sole supply, installation and rejected material | Paired part and stock ledger | Old and new material evidence, construction, side, size, lot, part number, issue and return quantity, new installed and trimmed mass, net stock and removed original mass | Verify supplier specifications and work-order match. Weigh with tare or derive issued mass from verified lot-specific mass and count. Keep original removed mass separate from new residues and never infer old material from new part identity. For verified issued rubber sheets record article, lot, tared issued or consumed mass, installed pair, cuttings and usable returned or staged stock on the same basis. A separately received finished outsole and the raw sheet used for it have one physical supply representation. | pieces and kg | At issue, return, fitting, removal, discard and endpoint stock checks | Match all cohort attempts, including later rework | Workshop repair bench, segregated residue stores and declared sole supply stock | Reconcile by part and lot across issues, intact returns, installation, discards and stock. Track failed episodes. | Supplier specification, calibrated weighing records, photos or equivalent job records and reconciled issues |
| `chemical_ledger` | workshop_resole | Bonding and preparation products, on-boot retention and measured releases | Chemical issue, consumption and fate ledger | Formulation and lot, supplier sheet, issue and return, tare and volume or mass, documented density where used, opening and closing stock, residue mass, capture or treatment and measured plant releases by substance | Record quantities by formulation using weighed issues with taring and stock checks or a supported density conversion. Collect independently supported retained, captured, transferred and released fractions. Retain the actual product-specific SDS revision and batch, constituent identities and mass basis, measurement or validated fate balance by species and interval, capture or transfer and actual air receiving compartment. Preserve unresolved identities and quantities. | kg of formulation and kg of evidenced constituent | At issue and stock checks, residue transfer and each monitored operation | Match the actual route and measurement period including cleanup and later attempts | Declared preparation, application and finishing areas and their capture systems | Reconcile each formulation stock. Partition known constituent fate by separately substantiated paths and disclose the remainder. | Supplier technical or safety sheet, instrument checks, inventory, waste receipts and applicable release measurements |
| `power_ledger` | workshop_resole | Direct and shared shop electricity | Meter and equipment activity ledger | Meter boundaries, interval readings, voltage and supply, bench and machine use, measured loads, timing, occupancy or served area and all users | Collect direct and shared meter data with matched duty or occupancy records. Record attributable setup, extraction, standby and cleanup. | kWh | Each metered interval and applicable task or duty change | All activity periods attributable to the cohort including pre-handoff rework | Site circuits and all users served by each shared load | Use direct readings once and partition the residual shared total using a measured causal driver. | Meter records and checks, driver observations and energy reconciliation |
| `residual_ledger` | workshop_resole | Consumable use, residue storage and transfers | Issue, weighing and receiving ledger | Consumable identity and tare, retained reusable stock, waste identity and origin, net mass, opening and closing stock, separated capture, pickup, first receiver and destination, customer returns | Segregate and weigh actual streams. Reconcile issues and stock and retain the receiver receipt or custody evidence for each route. For actual abrasion keep source material and stage, capture or collection stock, involved abrasive identity and condition, actual receiver, and any independently observed released mass and size basis. Keep retired belts as their actual supplied article and actual disposal record, separate from captured dust. | kg | At issue or retirement, stock checks, transfer or handback | All cohort activity and later custody movements needed to close the balance | Workshop supply and residue stocks, handback and first receivers | Attribute direct or measured shares by stream and close the balances without counting transfers twice. | Product specifications, calibration, stock checks, waste manifests and signed or digital receipts |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `divide_by_accepted_pairs` | all inventory rows | Divide each attributable exchange total for the matched cohort by the positive count of uniquely accepted first original-pair handbacks. Keep the resources of eligible failed or cancelled episodes and each rework attempt in the numerator. Exclude ineligible intake-only jobs from this numerator and disclose them separately. Report open or unmatched cases as incomplete until closed. Apply normalization once. | job_ledger; matched attributable exchange totals | exchange amount per reference flow | danner-work-order; red-wing-repair-form; ghgp-product-allocation |
| `reconcile_outsoles` | new_rubber_outsole, new_leather_outsole, removed_rubber_outsole, removed_leather_outsole, rejected_rubber_outsole, rejected_leather_outsole, vibram_lisk_rubber_sheet | Net new material used is documented issue less intact return, adjusted for net stock still held at the bench. Reconcile it to new material installed on accepted and unsuccessful jobs, new discards and other documented losses. Tally old removed parts independently including parts returned with the customer boots. Disclose unexplained differences and never net old mass against new purchases. | parts_ledger; job_ledger; residual_ledger | matched cohort mass by physical stream in kg before normalization | danner-resole-service; ghgp-product-allocation; vibram-repair-rubber-sheet |
| `reconcile_chemical_fate` | polychloroprene_cement, ethyl_acetate_cleaner, discarded_cement, ethyl_acetate_air, barge_tf_contact_adhesive, discarded_barge_tf_residue, n_propyl_acetate_air, n_heptane_air, methyl_acetate_air | Use measured net issues excluding intact returns and unused stock, and enter the actual supplied formulation once. Use a lot-specific verified mass fraction or bounded constituent evidence, preserving any uncertainty and unsupported composition. For each applicable emitted species use measured released mass or a substantiated same-constituent balance that independently accounts for held, on-boot, captured, recovered, transferred or treated quantities. Verify the actual receiving compartment and retain the effect of the declared cutoff. A supplier formulation, a missing stock balance or a bulk solvent loss alone supplies no emitted amount. Count each monitored release, retained amount and treatment route once. | chemical_ledger; residual_ledger | matched input and measured waste or emission amounts in kg before normalization with any coverage gaps | ghgp-product-allocation; barge-tf-formulation |
| `calculate_outsole_dust` | captured_rubber_dust, captured_leather_outsole_dust, rubber_outsole_pm10_air, leather_outsole_pm10_air | Where eligible work actually abrades identified material, group observations by source material and attributable task. Weigh separately captured material with tare and verify actual recipient or held stock. For release to air require actual source and receiving compartment and measured or otherwise substantiated size-selective emitted mass, accounting for capture exactly once. Use an applicable outlet method with compatible source size, dry/wet basis and sampling coverage. A mixed sample remains a mixed result unless material contributions are independently evidenced. Removed outsole mass, abrasive loss, work-area concentration and captured weight alone cannot establish released particulate mass. Unmeasured releases remain gaps. | parts_ledger; residual_ledger; source identity and task, capture and receiving records, actual emitted-mass evidence | Separate material-specific capture and released mass in declared units before normalization | epa-pm-size-201a; ghgp-product-allocation |
| `reconcile_shop_power` | workshop_electricity | For each interval add directly metered cohort use to residual shared electricity multiplied by the cohort driver's fraction of the sum across all served users. Reconcile allocated amounts and any uncovered share to each interval's total and sum the cohort contribution across intervals. | power_ledger; job_ledger | matched cohort electricity in kWh before normalization | ghgp-product-allocation |
| `close_residual_stock` | workshop_resole | For each stream reconcile generation to transfers to receivers or the owner plus closing stock less opening stock, with separate documented adjustments for other lots and internal transfers. Reconcile reused material to actual internal reuse or a separate receiver without counting it as discarded. Keep quantities with unconfirmed destination visible. | residual_ledger; parts_ledger; chemical_ledger; job_ledger | matched net residual mass by physical stream in kg before normalization | ghgp-product-allocation |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_same_original_pair | accepted_resole | Keep identifiers for both original boots linked to authorization, work performed, the finished outsole inspection and actual handback. Report the observed distributions by construction, sole materials, attachment route and size band. | job_ledger, paired intake and release records, specifications and signed or digital handback evidence |
| dq_measurement_coverage | workshop_resole | Document weighing tare and resolution, meter boundaries, monitoring coverage, supported estimates and uncertainty. Obtain records across the same cohort and all applicable attempts. Missing amounts, unidentifiable residuals and measured results below detection require disclosure and cannot be converted to zero without evidence. | parts_ledger, chemical_ledger, power_ledger, residual_ledger, calibration and sampling evidence |
| dq_supply_and_fate | workshop_resole | Require matched suppliers and verified atomic flow identities and receiving paths for complete coverage. Disclose any missing records, unknown fate or unidentified flow. Published order forms and service descriptions establish no applicable quantitative ranges for materials, energy, rework, emissions or waste. | Supplier and receiving records, constituent release measurements and exact flow identity evidence |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_pair_release` | accepted_resole | Require a paid authorized order, evidence of two matching eligible original customer-owned boots with retainable structure, both agreed outsoles installed, route-specific recorded checks and first qualified handback. Require 1 Item(s) service output per accepted pair episode. Flag absent handback, swapped boots, single-boot work and wider rebuilds. | unsd-cpc3-87210; danner-resole-service; danner-work-order; red-wing-repair-form |
| `validate_matched_cohort` | workshop_resole | Reconcile intake, eligible cases, closed failures, open cases, each rework attempt and unique accepted handbacks. Require the same cohort for the numerator and denominator and a positive denominator for release. Flag unexplained omissions and duplicate service episodes. | danner-work-order; ghgp-product-allocation |
| `validate_balances_and_links` | workshop_resole | Check independent new and old outsole balances, measured chemical input and evidenced fate, and no duplicated electricity. Verify each material identity and its provider, each evidenced receiver and whether any part was returned to the owner. Assess completeness and qualify outputs with explicit gaps. | ghgp-product-allocation |
| `validate_formulation_and_abrasion` | Actual formulation, issued outsole and abrasion fates | Check the exact actual supplied article and the installed, retained and transferred mass balance. Keep any SDS constituent evidence distinct from an independently supported release. Check measurement size, material and air receiving basis and avoid duplicate capture, transfer, treatment or overlapping particulate coverage. Require disclosure of unresolved quantities, identities and actual fates. | vibram-repair-rubber-sheet; barge-tf-formulation; epa-pm-size-201a; ghgp-product-allocation |
| `validate_use_limit` | workshop_resole | Confirm disclosure of comparability strata and the handback-only quality gate. Keep any service-life extension, avoided manufacture or safety performance claim outside this dataset. | unsd-cpc3-87210; danner-resole-service; ghgp-product-allocation |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Workshop-specific foreground unit process for outsole replacement and first handback of an eligible original boot pair |
| downstream_use | Use as a service input to a separately evidenced maintenance scenario with the same eligibility, part scope, attachment and handback conditions. Obtain scenario frequency and any post-handoff burdens independently. |
| allowed_use | Site- and cohort-specific operating inventory per one accepted original-pair service in a disclosed comparable stratum |
| excluded_use | Average for all footwear and leather goods repair, manufacture or footprint of a pair of boots, PPE compliance, durability, avoided purchase, or recyclability claims |
| required_metadata | Reference qualifiers, eligible and unsuccessful attempts, cohort and closure dates, measured job and shared resources, actual part and chemistry records, handback, supplier and residual-receiver scope |
| required_quality_disclosure | Quantitative coverage and gaps, unresolved flow identities, unknown destinations, meter and scale precision, sensitivity of physical allocation and limits on comparison |
| update_trigger | Change in eligible construction, attachment route, supplied sole or chemical, acceptance gate, site, cohort mix, utility attribution, receiving route or available measurement evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-87210 | official_guidance | United Nations Statistics Division, Central Product Classification version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 470, 473 and 477. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Inclusion of specialized footwear repair within 87210 and distinction from fee-based new footwear manufacture in division 88 and 88233 |
| danner-resole-service | handbook | Danner, Boot Recrafting, Overview, Compare Services and eligibility FAQs. https://www.danner.com/recrafting | Replacement of worn outsoles on existing boots, retainable leather and supported construction, and separation of repair packages |
| danner-work-order | handbook | Danner Recrafting Department, Recrafting Order Form, p. 1. https://global.danner.com/media/forms/recrafting_form.pdf | Boot style and size, authorized separate resole or rebuild, paid service and the owner's collection or return dispatch |
| red-wing-repair-form | handbook | Red Wing Shoe Company Repair Shop, Repair Form, 2024, p. 1. https://www.redwingshoes.com/on/demandware.static/-/Library-Sites-UnifiedRedWingSharedLibrary/default/RWRH_RepairForm_0924.pdf | Fee-based intake and return, distinct resoling and heel-only options, additional services and construction-based eligibility |
| ghgp-product-allocation | standard | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 8 and 9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Data quality, process subdivision and causal physical allocation principles |
| vibram-repair-rubber-sheet | handbook | [Vibram Repair Catalogue, art. 07170 LISK, printed p. 118 (PDF p. 120)](https://eu.vibram.com/on/demandware.static/-/Sites-VibramEU-Library/default/dw8760b92c/pdfs/RepairCatalogue_EN.pdf#page=120) | Identifies a rubber sheet supplied for repair soles. The site still needs an actual approved full-outsole specification and a matched supply lot. |
| barge-tf-formulation | handbook | [Barge Cements, All Purpose TF DA071/DA081 SDS, §§1 and 3, PDF pp. 1–2](https://www.bargeadhesive.com/uploads/6/4/8/2/6482595/da071_da081.pdf#page=2) | Identifies the adhesive article and disclosed n-propyl acetate, n-heptane and methyl acetate for a verified matching lot. The sheet does not report workshop release amounts. |
| epa-pm-size-201a | method_factor | [US EPA, Method 201A, §§1–3 (2020), stationary source size-selective particulate measurement](https://www.epa.gov/sites/default/files/2019-08/documents/method_201a_0.pdf#page=1) | Supports an applicable outlet's documented filterable PM size basis. Does not establish a condition, size distribution, or emission rate at the repair site. |
