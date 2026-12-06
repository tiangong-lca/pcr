---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-wood-product-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Workshop fabrication of empty picture frames from customer-owned solid wood

## 1. Scope and Applicability

This PCR covers a separately paid workshop service that cuts and joins prepared dry solid-wood stock into one new ordinary rectangular picture-frame surround. The commissioning customer retains title to the principal wood and the finished surround. The provider receives custody at the workshop and releases the accepted, assembled surround at its first documented workshop handoff to the customer or an authorized recipient. It is empty and unglazed, with no artwork, mount, backing or hanging hardware. Joinery fasteners are part of the surround when used.

CPC 3.0 subclass 88319 refers to the Division 88 note, which treats manufacturing on others' physical inputs as a fee-based service with output owned outside the provider. ISIC Rev. 4 class 1629 expressly includes wooden picture-frame manufacture, and CPC 2.1 subclass 31914 illustrates the corresponding goods boundary. Together these support a narrower service relation for this specific owner-stock route [unsd-cpc30, unsd-isic4-1629, unsd-cpc21-31914].

Mulbury explicitly offers to work customer-supplied timber and shows a completed example made from a customer's farm red gum and another from wood supplied by a school. It describes quoting on the work required on the customer's wood. AWISA records workshops taking customers' timber and discussing the charge and the finished results, while Soho Frames separately offers fabrication with customer wood. The public examples substantiate a commercial route and machining activities. An executed order, separate fabrication charge, materials and output title, and actual acceptance for the modeled jobs must come from the site [mulbury-faq, mulbury-customer-wood, awisa-picture-frames, soho-customer-wood].

Exclude workshop-owned wood sales even when made to order, repair or regluing of an existing frame, replacement glazing, matting, artwork mounting, finish-only jobs, carved or curved frame routes, in-situ joinery and installation, cabinetry and furniture, and separately contracted transport or timber preparation. Routine sanding and documented surface treatment integrated with eligible manufacture follow the same workshop boundary. The site discloses the actual finish and models each material and applicable direct release separately.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-wood-product-manufacturing-services |
| classification_refs | CPC 3.0 88319, narrower |
| covered_products | Separately paid workshop fabrication of a new empty, unglazed rectangular picture-frame surround from prepared customer-owned dry solid wood |
| excluded_products | Provider-owned stock sales, repair, glazing, artwork mounting, finish-only work, special curved or carved frames, installed joinery, cabinetry, furniture, separate preparation and transport |
| representative_product | Accepted service to produce one assembled empty unglazed rectangular solid-wood picture-frame surround to a recorded opening, profile and squareness specification |
| production_route | Custody intake of prepared dry stock, cutting and any required profile machining, assembly and integrated finish, documented inspection and first accepted workshop handoff |
| market_state | Completed manufacturing service charged independently of any sale of goods, with physical output retained in customer ownership |

## 3. Reference Flow

### Functional Unit

| Field | Value |
| --- | --- |
| What | Complete the paid workshop fabrication of a new ordinary empty rectangular picture-frame surround from the customer's prepared dry solid wood. |
| How much | One distinct assembled unglazed surround at the first accepted handoff. Count its frame key against the closed job, with one key per accepted surround. |
| How well | Verify agreed clear opening length and width, rectangular squareness by the recorded diagonal criterion, and joint integrity and specified finish by the documented acceptance criteria. |
| How long or cycle | One cycle from recorded workshop intake of the eligible stock through the first accepted workshop handoff. Include pre-handoff rework in the same cycle. |
| reference_flow_link | `reference_product` |

### Reference Flow Definition

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Paid workshop fabrication of an empty picture frame from customer-owned solid wood |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | site and interval; separate charge and title evidence; traceable job and stock lot and frame keys; timber species or declared timber grouping and reuse status and stock condition and moisture basis; specified opening and profile and diagonal criterion and joint and finish route; individual first acceptance and handoff evidence; operational pool and residual route evidence where shared |

Keep traceable links between public dataset identifiers and the retained job evidence. The service is counted by frames handed over. The physical frame mass supports the custody and wood balance and does not add a second quantitative reference.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_frame_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one distinct frame at its first documented accepted handoff only. Open jobs, rejected attempts and duplicate handoffs contribute no additional accepted item. |
| frame_dimensions | inspection | Length | mm | Record the specified and observed clear opening sides and both diagonals in the same units. Use the actual job criteria and record joint and finish disposition. |
| wood_basis | custody and wood reconciliation | Mass | kg | Retain actual net mass at the measured moisture condition and normalize the wood-only balance to oven-dry equivalent using measured or supported representative dry-basis moisture by stream. Distinguish nonwood additions, gross mass and tare. |
| electricity_basis | purchased workshop electricity | Energy | kWh | Record meter use or verified attribution by equipment and window. When reporting electrical energy in MJ, convert kWh once using 3.6 MJ/kWh and retain the original meter unit. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Prepared dry solid-wood stock with traceable owner, lot, intake quantity, species or grouping, reuse status and measured or evidenced moisture condition at the workshop intake. |
| starting_condition_role | Customer-owned physical stock transferred into workshop custody for an independently charged service. |
| product_classification_scope | Narrower subset of CPC 3.0 88319 bounded by standalone manufacture, owner title, frame geometry, bare surround and first workshop handoff. |
| recursive_input_rule | Record the incoming stock once as a custody transfer. Keep its prior history and downstream physical frame linkage in the model. Do not use the service as the upstream dataset for the wood or feed the returned frame back into this service. |
| upstream_dataset_requirement | Link appropriate upstream datasets to actual provider purchases and consumed utilities. If the study includes stock production, earlier reclamation or preparation, inbound or outbound transport, or waste treatment, connect separately verified datasets at the corresponding interface once. |
| disclosure | Declare title and custody, starting stock condition, included machining and finish, first accepted release, packaging if present, provider utilities and inputs, and the status and destination of each residual. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| charge_and_title_gate | accepted work and customer stock | Require an executed job record with a separately evidenced paid fabrication charge and traceable title to both the principal wood and accepted surround held by the customer throughout. An estimate, offer, inventory receipt or supply of artwork alone does not establish eligibility. Exclude bundled items whose contracted manufacturing charge and scope cannot be identified. | unsd-cpc30, mulbury-customer-wood, awisa-picture-frames |
| workshop_cycle | fabrication and release | Start at recorded intake of eligible prepared dry stock. Include in-contract cutting, profiling as required, assembly, sanding or recorded integrated finish, tied pre-handoff rework, extraction and cleanup, inspection and packing necessary for workshop handoff. Stop at the first documented handoff after passing acceptance, without treating later pickup transport or reinspection as part of the count. | mulbury-customer-wood, awisa-picture-frames, hse-wood-dust |
| separate_deliverables | other routes and functions | Isolate the provider charge and physical records for the bare frame. Exclude stock sales, timber milling or drying before intake, repair, glazing, artwork fitting, separately sold finishing, installation, furniture and movement beyond the workshop gates. | unsd-cpc30, unsd-isic4-1629, unsd-cpc21-31914, mulbury-faq |
| residue_interface | solid residual, captured dust and outdoor release | Track actual segregation, site stock, receiver and observed fate. Distinguish capture at extraction from actual discharge outdoors and record later treatment separately. Missing mass does not establish an emission or an avoided treatment. | hse-wood-dust, usda-fpl-moisture |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| frame_fabrication | Workshop fabrication of a customer-owned solid-wood picture frame | required | Eligible custody intake and first documented accepted workshop handoff under separately charged terms | foreground manufacturing service | reference_product |

Connect intake, machining, joint assembly, finish, inspection and first release by the same work order. Preserve actual stock returns and in-process stock in the wood ledger. Add any other actual adhesive, fastener, finish substance, packaging material, energy carrier, waste or direct release as its own identified exchange. Confirm absence before using non-applicable status. Keep unknown quantities and unresolved native identities explicit. Protocols in section 8 collect the evidence while these candidate rows await flow verification.

### Process: Workshop fabrication of a customer-owned solid-wood picture frame (`frame_fabrication`)

#### Inputs

##### Product flows

###### Customer-owned prepared solid-wood stock (`customer_solid_wood`)

The principal physical input remains customer property at intake.

- Selected flow: Customer-owned prepared solid-wood stock
- Flow property / unit: Mass / kg
- Amount rule: Record measured net accepted intake on its original moisture basis. Link each owner lot and report oven-dry equivalent in the wood balance.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `mulbury-customer-wood`, `usda-fpl-moisture`

###### Purchased grid electricity (`grid_electricity`)

The row covers electricity used in attributable workshop operations.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attribute purchased kWh to observed machining, joint assembly, extraction and other in-scope equipment, including rework. Check parent and child meter overlap.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `awisa-picture-frames`, `hse-wood-dust`

###### Polyvinyl acetate wood adhesive (`pvac_adhesive`)

Use this row for a verified polyvinyl acetate formulation.

- Selected flow: Polyvinyl acetate wood adhesive
- Flow property / unit: Mass / kg
- Amount rule: When used, record the net issued-and-consumed adhesive from the identified product lot. Preserve adhesive mass separately from wood mass.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `awisa-picture-frames`

###### Steel V-nail frame fastener (`steel_v_nails`)

Frame joint fasteners are distinct from hanging hardware.

- Selected flow: Steel V-nail frame fastener
- Flow property / unit: Mass / kg
- Amount rule: When the fastener is verified as steel, use measured consumed mass, or actual count times the verified piece mass for the same model. Retain unused returns and failed-assembly use in the job ledger.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `awisa-picture-frames`

###### Kraft paper frame wrap (`kraft_wrap`)

This wrap protects the frame through workshop handoff.

- Selected flow: Kraft paper frame wrap
- Flow property / unit: Mass / kg
- Amount rule: When used before initial workshop handoff, weigh actual consumed kraft paper and exclude it from the physical frame's net mass.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `mulbury-faq`

###### Libéron Pure Tung Oil (`liberon_pure_tung_oil_in`)

Count only the actual separately supplied Pure Tung Oil issued for authorized in-contract finish under the same fabrication job. Use the as-supplied mass and verify product, lot and documented additions. Any other actual applied oil or thinner uses its own identifiable exchange.

- Selected flow: Libéron Pure Tung Oil
- Flow property / unit: Mass / kg
- Amount rule: Attributable evidenced net kg divided by the matched positive first accepted frame count N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `liberon-pure-tung-oil`

###### Libéron Black Bison Neutral wax polish paste (`liberon_black_bison_neutral_paste_in`)

Count only actual independently supplied Neutral paste for an included frame finish. Preserve the whole formulation as supplied. Track independently issued oil or wax by its actual grade and distinguish other paste, liquid and tinted variants.

- Selected flow: Libéron Black Bison Neutral wax polish paste
- Flow property / unit: Mass / kg
- Amount rule: Attributable evidenced net kg divided by the matched positive first accepted frame count N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `liberon-black-bison-neutral`

###### Cotton cloth for integrated frame finishing (`cotton_finish_applicator`)

Count only independently supplied and actually used documented cotton cloth serving the included finish. Reusable cloth enters the stock and use ledger and receives one supported use or replacement allocation. A coated cloth leaving as waste is identified by its actual condition and receiver.

- Selected flow: Cotton cloth for integrated frame finishing
- Flow property / unit: Mass / kg
- Amount rule: Attributable evidenced net kg divided by the matched positive first accepted frame count N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `liberon-pure-tung-oil`

#### Outputs

##### Product flows

###### Paid workshop fabrication of an empty picture frame from customer-owned solid wood (`reference_product`)

This fabrication service is the sole quantitative reference. Count a unique finished frame only at its first documented qualifying workshop handoff.

- Selected flow: Paid workshop fabrication of an empty picture frame from customer-owned solid wood
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `unsd-cpc30`, `mulbury-customer-wood`

###### Customer-owned empty solid-wood picture-frame surround (`finished_frame_transfer`)

The customer's frame crosses the workshop gate on the same order as the service.

- Selected flow: Customer-owned empty solid-wood picture-frame surround
- Flow property / unit: Mass / kg
- Amount rule: Weigh the assembled surround net of packaging at acceptance. Record separate wood-only mass on a supported common moisture basis and keep the frame key tied to the physical custody handoff.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `mulbury-customer-wood`, `usda-fpl-moisture`

###### Customer-returned solid-wood offcut for reuse (`returned_wood_offcut`)

Record a verified non-waste return intended for reuse.

- Selected flow: Customer-returned solid-wood offcut for reuse
- Flow property / unit: Mass / kg
- Amount rule: Weigh net returned offcut only with documented return custody and reuse status. Record unused stock returns separately from fabrication offcuts in the material ledger.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `usda-fpl-moisture`

##### Waste flows

###### Solid-wood fabrication offcut classified as waste (`waste_wood_offcut`)

Track unjoined waste cuttings apart from joined rejects.

- Selected flow: Solid-wood fabrication offcut classified as waste
- Flow property / unit: Mass / kg
- Amount rule: Weigh net segregated offcuts and tie the actual waste designation and transfer to the receiver or the logged on-site stock pending dispatch.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `usda-fpl-moisture`

###### Rejected joined solid-wood picture frame classified as waste (`rejected_frame_waste`)

Use this row for an intact failed assembly discarded as waste.

- Selected flow: Rejected joined solid-wood picture frame classified as waste
- Flow property / unit: Mass / kg
- Amount rule: Record an actually discarded rejected assembly at net mass. Identify its wood share separately. Record pieces from dismantled rejects once under their realized stream.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `awisa-picture-frames`, `usda-fpl-moisture`

###### Captured wood dust classified as waste (`captured_wood_dust`)

Record fine wood dust captured by extraction or collected in associated cleanup.

- Selected flow: Captured wood dust classified as waste
- Flow property / unit: Mass / kg
- Amount rule: Use net bag or container weights and a measured or otherwise supported allocation to the cohort. Record waste designation, stock and documented destination. Keep impurities separate from wood mass.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `hse-wood-dust`, `usda-fpl-moisture`

###### Separately transferred Pure Tung Oil finishing residue (`separate_tung_oil_finish_residue`)

Count measured separately transferred material when receiver evidence retains the finishing oil identity. Keep usable returns in stock and any discarded oily cloth or mixed residues in their own characterized transfer rather than this oil quantity.

- Selected flow: Separately transferred Pure Tung Oil finishing residue
- Flow property / unit: Mass / kg
- Amount rule: Attributable evidenced net kg divided by the matched positive first accepted frame count N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `liberon-pure-tung-oil`

###### Separately transferred Black Bison Neutral wax paste finishing residue (`separate_black_bison_wax_residue`)

Count only separately measured spent paste confirmed by the actual transfer and receiver. Mixed oily wax, applicators or cleaning residues remain with their characterized transfer. Keep this finish-bearing material out of any clean wood waste exchange.

- Selected flow: Separately transferred Black Bison Neutral wax paste finishing residue
- Flow property / unit: Mass / kg
- Amount rule: Attributable evidenced net kg divided by the matched positive first accepted frame count N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `liberon-black-bison-neutral`

##### Elementary flows

###### Wood dust released to outdoor air (`outdoor_wood_dust`)

Track a verified outdoor release separately from collected dust.

- Selected flow: Wood dust released to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Record a release only for a demonstrated outdoor pathway. Use a matched measurement or justified method that identifies the air compartment and particle fraction. Follow verified separate fractions as separate native exchanges where available. Do not infer release from captured dust, an occupational concentration or an unexplained balance difference.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `hse-wood-dust`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| direct_assignment | job-linked use and material | Assign individually measured wood, consumables, electricity, outputs and rework to the originating job or frame. Keep lost or rejected attempts that lead to a qualifying handoff in its numerator. Separately register cancelled, open and out-of-scope jobs and disclose the environmental quantities kept outside the completed cohort. | mulbury-customer-wood, awisa-picture-frames |
| shared_equipment | overlapping uses of machinery, extraction or compressed air | Prefer disjoint submeter measurements. For a genuinely shared pool, use a physical driver validated for the same device and operating mode, such as logged active time under comparable load or logged extraction branch demand and duration where loads differ. Retain all users, operating modes, idle energy and common overhead in the reconciliation. Keep each pool exclusive of energy already counted at its child meters. If attribution is still unsubstantiated, disclose the unmatched amount and withhold a complete result. | awisa-picture-frames, hse-wood-dust |
| transfers_and_fates | custody transfers, product and waste | Hold the fabrication service as the sole reference. Record the customer-owned frame and returned wood as physical transfers. Verify receiver, waste or reuse status and realized route. Keep workshop waste handling in scope, link any external treatment once at the interface if the study includes it, and assign no avoided wood production, treatment or fuel credit based on a proposed outlet. A distinct jointly produced saleable output outside the defined route requires separation or specific review. | unsd-cpc30, mulbury-customer-wood, hse-wood-dust |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Preserve the following standalone evidence records even while an exchange's native identity is unresolved. Link an individual exchange to a collection protocol only after confirming its native flow and compatible measurement chain.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_acceptance | frame_fabrication | paid eligibility and completed service | contract, settlement and signed inspection or handoff | order, customer and frame keys, authorizer, separate fabrication fee line and settlement evidence, intake and accepted-output title, handoff, opening sides and diagonals, specified limits and measured values, joint and finish sign-off, rejection or rework history | Join contract and charge records to custody, inspection and signed first acceptance at the workshop. Mask personal details in the public dataset and maintain controlled links. | item and mm per record | intake, each inspection or rework and first release | intake through first accepted workshop handoff | declared workshop and its custody boundary | Count each unique eligible frame key once after qualifying handoff. Keep rejected, open and excluded work visible separately. | retained executed order, title statements, paid invoice or settlement, signed handoff and inspection |
| cp_stock_frame_mass | frame_fabrication | owner wood and assembled frame mass | lot ledger, scale and moisture readings | job and stock lot, frame key, species or grouping, reuse state, stock grade and geometry, time, instrument, gross and tare, net, moisture convention, moisture method, component quantities, closing and opening stock | Weigh intake and accepted frame at the corresponding events, excluding packaging. Obtain representative wood-only moisture and wood component quantities, retain actual moisture basis and separate joint materials and finish from wood. Reconcile pre- and post-assembly records with the frame key. | kg, percent dry-basis moisture and mm | each receipt, release and inventory boundary | each matched order or cohort, with date and stock change | declared workshop, segregated order, lot or evidenced cohort | Preserve actual net and oven-dry-equivalent wood masses separately. Sum like masses over the qualifying cohort after accounting for inventory change. | calibration and resolution, tare and scale tickets, species correction or dry-basis sampling records, component and custody trace |
| cp_job_equipment | frame_fabrication | electricity and workshop resource attribution | meter and equipment activity log | meter pair, time and units, equipment and device state, extraction branches, pressure-air equipment when used, job keys, active/idle times, supported load factors, calibration and pool hierarchy, rework event and operator log | Match local metering, equipment operation and extraction records. Record directly measured energy, then reconcile only the remaining shared pool with a validated physical driver covering all users. | kWh and minutes as recorded | each run or attributable meter interval | matched intake-to-handoff operations including rework and allocation windows | workshop equipment supporting the scoped work | Retain job-direct values and exclusive allocated shares, with remaining unexplained or separately assigned energy disclosed. | meter logs, verified driver and all-user denominator, pool reconciliation and limits |
| cp_job_consumables | frame_fabrication | separately identified consumed or embodied inputs | issuance, consumption and return ledger | job, supplier lot and substance or material grade, use phase, issued and returned quantities, retained mass and waste, pieces and verified piece mass where applicable, finishing and packaging applicability | Reconcile weighed or otherwise traceable issue, unused return and waste or retention amounts for each specific purchased input. Track applied finish and packaging independently of the wood and glass exclusion. | kg or verified pieces before conversion | each issue, return and rework | from eligible receipt through release | attributable workshop operations and gate packing | Aggregate net use by actual material and matching jobs, preserve embodied and waste destinations separately. | product specification, calibrated balance or piece-mass evidence, issue and return records |
| cp_integrated_finish | frame_fabrication | Integrated finish supply and its distinct fates | Supplier formulation, stock, job issue, finish and receiver logs | Work order, frame key and approved finish, exact SKU/revision and lot, actual net mass or volume and density, opening/closing stock, unused return, measured application and reuse, supported retained finish, spent residue and media by receiver, release method and outlet if independently evidenced | Trace actual separate oil, wax and applicator acquisitions to the covered job. Observe matched application and actual waste fates, and verify product/article and discharge properties separately. | kg as supplied or kg separately transferred, keeping original units and capture method | Each included application, issue/return or documented transfer, with closing stock | Same matched fabrication and accepted handoff cohort | Included workshop finishing, actual stock, receipt and any verified receiving-air interface | Reconcile each actual formulation or article independently. Count combined transfers once and link released quantities only with separate outlet evidence. | Supplier grade and safety data sheet, calibrated records, finished lots and actual receiving or discharge evidence |
| cp_residual_fates | frame_fabrication | residual wood, captured dust and verified emission pathway | segregated stream ledger, receiver record and environmental measurement | stock and stream keys, order or cohort, date, wood or contaminant fraction, gross and tare, moisture basis, waste or reuse status, receiver and receipts, holding stock, exhaust pathway, measurement and particle basis, uncertainties | Weigh separately identified streams, verify actual status and destination from receipts, retain pending stocks, and record outdoor emissions only by a documented applicable measurement or supported estimation method. | kg and percent dry-basis moisture where applicable | each residual stock change, transfer or relevant release interval | workshop cycle and measured operating intervals, plus separately dated disposition evidence | workshop and its documented receiver and outdoor-release interfaces | Match wood mass and fate by stream and cohort, distinguish environmental release from captured dust and pending stocks. | calibrated weights, destination or holding evidence, concentration and flow or other method with documented outdoor compartment, measurement limits |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| eligible_frame_count | reference_product | Let N be the number of distinct frame keys from in-scope paid orders with verified material and output ownership, passing dimensions, joint and finish criteria, and first accepted workshop handoff. One qualifying frame counts once, including after rework. | cp_order_acceptance | N, the completed frame count in item | unsd-cpc30, mulbury-customer-wood |
| wood_oven_dry | customer_solid_wood, finished_frame_transfer, returned_wood_offcut, waste_wood_offcut, rejected_frame_waste, captured_wood_dust, outdoor_wood_dust | For each measured wood-only stream at its actual condition, use m_dry = m_net_wood / (1 + MC_dry / 100), where MC_dry is the moisture percentage based on oven-dry mass. Preserve the original measured amount and basis. If the wood fraction or conversion is unsupported, report the equivalent mass as unresolved. | cp_stock_frame_mass, cp_job_consumables, cp_residual_fates | stream kg of oven-dry-equivalent wood and separately retained actual net mass | usda-fpl-moisture |
| reconcile_owner_wood | customer wood, accepted frame, residuals and stock | On the common dry wood basis, add incoming wood and opening stock, then subtract accepted frame wood, each measured onward wood stream and closing stock. Include returned unused stock separately from offcuts and incorporate verified wood-only environmental release on its own line. Use disjoint rows at one cutoff, even if stock later ships. Compare the difference to combined measurement uncertainty, investigate unmatched mass and disclose unresolved quantities. Keep adhesive, fasteners and finishes out of the wood-only balance. | wood_oven_dry, cp_stock_frame_mass, cp_job_consumables, cp_residual_fates | balance difference in kg oven-dry-equivalent wood with explanation, uncertainties and fate ledger | usda-fpl-moisture, hse-wood-dust |
| attributed_power | grid_electricity | Add direct exclusive kWh to each eligible job's share of residual metered pools. For the shared active portion, multiply pool kWh by the eligible driver's value divided by the sum of eligible and all other contributing users' driver values in that same window. Reconcile idle and overhead separately on defensible evidence. Sum each meter boundary once. | cp_job_equipment, cp_order_acceptance | attributable kWh and unresolved or excluded quantities by pool | awisa-picture-frames, hse-wood-dust |
| reconcile_integrated_finish | Actual integrated finishing oil, wax, applicators and verified fates | Reconcile actual net supplied product against unused stock and returns, documented issues and applicable same-cohort rework. Verify volume-to-mass conversion for the as-supplied products when needed. Keep application, remaining product, verified cured or retained finish and discarded residues on documented compatible bases. Retained finish is tracked separately from the dry wood ledger. Reconcile reusable cloth through its documented duty and actual replacement. Use independently measured separate waste transfers or one documented combined transfer, keeping finish-bearing material and clean wood distinct. Disclose unresolved differences; an actual speciated release requires measured or supported matching outlet, mass, duty and control evidence. Divide each raw attributable total once by the first accepted count under per_accepted_frame. | cp_integrated_finish, cp_job_consumables, cp_residual_fates, eligible_frame_count | Attributed as-supplied product or article kg and distinct waste kg, with supported separate fates | mulbury-integrated-frame-finish, liberon-pure-tung-oil, liberon-black-bison-neutral |
| per_accepted_frame | all inventory rows | For one qualifying frame use its measured or supported attributed amounts. For a matched cohort with N greater than zero, divide each separately evidenced exchange total by N, including attributable pre-handoff rework and keeping the original exchange units. Match stock, equipment pools, residuals and the accepted count to the same work orders. | eligible_frame_count, reconcile_owner_wood, attributed_power, cp_job_consumables, cp_residual_fates | exchange quantity in its own unit per accepted service item, or explicit missing quantity | unsd-cpc30, mulbury-customer-wood, usda-fpl-moisture |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_charge_title_handoff | job and frame eligibility | Require evidence that the specific fabrication charge was paid and the commissioning customer retained title to the principal material and output. Match the signed first handoff to the opening, diagonals, joints and finish criteria for that frame. | executed terms, settled standalone charge, custody and title trace, inspection and handoff |
| dq_measurement | wood mass and condition, electricity and dimensions | Preserve dates, instrument IDs and calibration, resolutions, net and tare, moisture method and convention, data uncertainty and any explicitly grounded estimate. Require compatible net wood and nonwood accounting. | raw measurement records, method, supporting lot and equipment logs |
| dq_cohort | accepted frame count and all numerators | Declare the site, work period, opening dimensions and profile class, wood grouping, stock and finish conditions, joint route and documented inclusion. Verify each numerator against eligible jobs and reconcile exclusions and all users of each shared pool. Report unmatched groups as incomplete. | order map, cohort criteria, measurement windows and allocation reconciliation |
| dq_residuals | waste, reuse, holding stock and atmospheric release | Match each measured transfer to actual custody, status and destination. Identify subsequent treatment as confirmed or unresolved. Check for double counting between captured dust, onsite stock and outdoor release and state the measurement limits for each. | stream labels, stock and weight records, transfer receipts and release method |
| dq_identity | native flow binding | Require direct native flow, reference flow property and compatible unit-group evidence before binding. A known unit-group record verifies the counting basis alone. State measurement coverage and flag unresolved rows separately. | verified native records and explicit row-by-row decisions |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_job_eligibility | included jobs and reference | Confirm an executed standalone fabrication charge and continuous customer title to the principal stock and the new frame. Require one accepted rectangular bare frame per reference item and match title, dimensions, date and qualified handoff. Exclude open jobs, provider-stock sales and inseparable bundles. | unsd-cpc30, unsd-isic4-1629, mulbury-customer-wood |
| validate_cohort_and_energy | calculation scope and measurement | Rebuild the unique accepted count and reconcile all activity windows, rejected work attempts, common load allocation, independently excluded activity and physical driver. Require original units and prevent overlapping submeter, parent meter and compressor-energy entries. | awisa-picture-frames, hse-wood-dust |
| validate_wood_and_fate | wood balance and residuals | Check net weight, moisture basis and conversion, in-process stock and physical transfers for the same cutoff. Require actual evidence for receiver and route. Verify separate captured dust versus outdoor emissions and investigate mass differences beyond documented uncertainty. | usda-fpl-moisture, hse-wood-dust |
| validate_integrated_finish | Integrated finish and characterized material fates | Verify contractual inclusion, actual ordered finish, separately supplied formulation and applicator and supported matched use. Trace unused returns, retained finish, actual separate or mixed waste and any independently substantiated release to the correct custody or receiving path. Do not infer a release from a product safety sheet or an unresolved finish balance. | mulbury-integrated-frame-finish, liberon-pure-tung-oil, liberon-black-bison-neutral |
| validate_native_readiness | coverage and reported completeness | Keep the service distinct from the physical surround and keep provider inputs separate from customer transfers. Record unverified quantities, material fates and flow identities separately. Withhold complete modelling and native exchange validation where their required measurements, identity bindings or supporting records are unresolved. | unsd-cpc30, usda-fpl-moisture, hse-wood-dust |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Model a verified outsourced fabrication service in a wider picture-frame study, with separately traceable starting wood, accepted frame custody and any downstream movement or waste management. |
| allowed_use | Site- and cohort-specific fabrication reporting, and qualified comparisons with equivalent opening and profile, wood condition, route, scope and first accepted handoff. |
| excluded_use | Full frame lifecycle, own-stock goods production, mixed frame types, framing or glazing services, furniture or installation, or a generic woodworking average. |
| required_metadata | Workshop and reporting interval, stock source and title, paid standalone scope, frame keys and total count, specifications and acceptance, finish and joinery route, materials and applicable energy, stock change, transfer and residual fates. |
| required_quality_disclosure | Measured and allocated quantities, pool coverage, moisture and mass basis, exclusions and uncertainty, first receiver and known later treatment, unresolved native flows and missing quantities. Public evidence provides no representative numerical ranges for site wood moisture, yield, electricity, consumables or wood-dust release. |
| update_trigger | Reassess on change of material ownership, charge structure, wood preparation, geometry, machining or finish, workshop perimeter, metering, or observed residual route. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc30 | official_guidance | [United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 477](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=477) | Division 88 ownership and service-fee boundary and subclass 88319. |
| unsd-isic4-1629 | official_guidance | [United Nations Statistics Division, ISIC Rev. 4 class 1629](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/1629) | Explicit inclusion of manufacturing wooden picture frames and exclusion of furniture. |
| unsd-cpc21-31914 | official_guidance | [United Nations Statistics Division, CPC Version 2.1 subclass 31914](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/1074/31914) | Wooden picture frames as goods and the correspondence to ISIC Rev. 4 class 1629. |
| mulbury-faq | extension_guidance | [Mulbury, picture-frame FAQ on supplying one's own timber](https://www.mulbury.com.au/pages/faqs) | Provider confirms it may accept the customer's physical stock. The same FAQ distinguishes fitting and glazing services. |
| mulbury-customer-wood | extension_guidance | [Mulbury, completed examples and quoting for customer-supplied timber](https://www.mulbury.com.au/blogs/helpful-tips/my-timber-picture-frames) | Customer farm and school examples, stock acceptance and quote basis, without job contract, price or measurements for the defined cohort. |
| awisa-picture-frames | literature | [AWISA Magazine no. 50, Putting recycling into the picture, pp. 26–28](https://awisa.com/brochure/50.pdf#page=27) | Direct accounts by workshops of customer-owned wood work and commercial terms, plus equipment, joinery consumables and practical manufacturing context. |
| soho-customer-wood | extension_guidance | [Soho Frames, customer wood FAQ on rounded-corner frames](https://www.sohoframes.co.uk/framing-services/rounded-corner-frames/) | Independent first-party confirmation of customer-wood manufacture. Rounded-corner products remain outside the stated route. |
| usda-fpl-moisture | handbook | [USDA Forest Products Laboratory, Wood Handbook, Chapter 13, Drying and Control of Moisture Content and Dimensional Changes](https://research.fs.usda.gov/treesearch/62261) | Wood moisture on an oven-dry-mass basis and measurement considerations. |
| hse-wood-dust | official_guidance | [UK Health and Safety Executive, Wood dust, WIS23(rev3)](https://www.hse.gov.uk/pubns/wis23.pdf) | Dust generation, capture, extraction equipment and monitoring considerations. Occupational exposure concentrations do not quantify environmental emissions. |
| mulbury-integrated-frame-finish | extension_guidance | [Mulbury, Picture Frames: The patient art of the handmade process, finisher statement](https://www.mulbury.com.au/blogs/general/picture-frames-the-patient-art-of-the-handmade-process) | Workshop confirms natural, oiled and waxed frame alternatives, without identifying actual formulation or use for the modeled job. |
| liberon-pure-tung-oil | literature | [Libéron Pure Tung Oil product profile](https://liberon.co.uk/product/pure-tung-oil/) | Identifies one supplied oil finish for bare interior wood and possible cloth application. Facility records control actual use and any other supply. |
| liberon-black-bison-neutral | literature | [Libéron Black Bison Wax Polish Paste, Neutral, safety data sheet §1](https://liberon.co.uk/wp-content/uploads/2016/11/LIBERON-WAX-POLISH-BLACK-BISON-PASTE-NEUTRAL-SDS.pdf#page=1) | Identifies the as-supplied Neutral paste variant. Its supplier information establishes potential use, not a measured recipe, component loss or site quantity. |
