---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-special-purpose-machinery-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# First completion of new papermaking press rolls from customer-owned cores

## 1. Scope and Applicability

Apply this PCR to the separately paid first completion of a dedicated press-section roll for a civilian machine making paper or paperboard. The customer supplies the principal structural input, an unused, identifiable, incomplete metal roll core incapable of performing the specified press duty as received. The provider makes a newly functional, complete roll by integrating a permanent synthetic-resin cover with that core and completing the agreed workshop acceptance scope. The customer owns the core and resulting roll throughout the same documented order. Classify the cover stock and document its owner and how it enters the job. When the cover stock is a second principal input, the customer must acquire and issue it for the start of the qualifying conversion. The provider may buy ordinary ancillary workshop consumables included in the service costing. The service fee must be identifiable and exclude a bundled sale of principal material. A finished roll may still need routine installation in its intended machine. A roll that needs further manufacturing to become a complete press roll at handback is ineligible.

The UNSD CPC 3.0 note for other special-purpose machinery manufacturing services refers to Division 88, which covers a paid service on another unit's physical inputs with output ownership outside the service provider. ISIC Rev. 4 class 2829 includes machinery for making paper and paperboard. In CPC 3.0 the dedicated physical press roll fits the context of goods subclass 44941, parts for goods of subclass 44913. U.S. Customs ruling NY 874472 recognizes permanent covering of initially nonfunctional bodies and distinguishes dedicated press rolls under historical U.S. tariff code 8439.99.1000 from calender cylinders. It leaves the exported body material and any further post-return processing unresolved. NY 859559 independently identifies a dedicated finished press roll with a metal core and synthetic-resin cover. These rulings describe physical articles and classification. [unsd-cpc3-2025, unsd-isic4-2829, cbp-ny-874472, cbp-ny-859559]

In case (2015) 章商初字第3015号 the court found actual separately invoiced roll-body processing at a papermaking machinery builder, with accepted inspection and model-linked settlement records. The judgment leaves subtype, material, state at receipt and title unspecified. Ames and Manville separately offer new roller manufacture or covering on supplied cores and work on used rollers. Those offers establish a supplied-core commercial route for rollers in general. Establish the dedicated resin-covered part, complete first acceptance, ownership and actual separate payment for each modeled order. [zhangqiu-roll-work-2016, ames-custom-rollers, manville-covered-rollers]

Exclude paper and paperboard converting, printing, metal rolling mills, standalone covers, ceramic-covered rolls, ordinary conveyor or printing rolls and calender cylinders even when mounted on the paper machine. Exclude work on a complete or previously used roll, a previously accepted roll presented for recoating or maintenance, intermediate coating or generic machining contracted without completion of the new dedicated part, provider-owned sales, installation and subsequent use.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-special-purpose-machinery-manufacturing-services |
| classification_refs | Other special-purpose machinery manufacturing services, narrower service scope. The manifest records the service classification. The finished roll is a dedicated paper-machine part. |
| covered_products | Fee service for first completing one new papermaking press-section roll with a permanent synthetic-resin cover from its unused, incomplete, customer-owned metal core. |
| excluded_products | Calender cylinders, generic rolls, loose covers, outsourced phases that stop short of completion, used-roll restoration, own-account goods, and installation or later use. |
| representative_product | One completed, machine-specific, resin-covered press-section roll for a paper or paperboard making machine. |
| production_route | Receive and identify the unfinished customer core. Record the material and resources used in workshop completion, close any pre-release correction and document first accepted handback of the complete roll. |
| market_state | An individually identifiable new roll accepted back into the customer's custody against a settled, separate conversion charge and continuous customer ownership. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | First completion service for a new dedicated resin-covered papermaking press-section roll from its unused customer-owned metal core. |
| How much | One service for one distinct complete roll first accepted and handed back under a qualifying paid order. |
| How well | Intake, completion and acceptance documents identify the same core and press-section assignment. The release record confirms the complete agreed physical configuration, permanent functional covering, conformance under the agreed shop acceptance criteria and closure of release exceptions. |
| How long or cycle | Documented intake at the declared workshop through first accepted handback, including attributable pre-release correction. Confirm settlement when closing the retrospective service cohort. |
| reference_flow_link | completion_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | First completion service for an accepted new papermaking press roll |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | order and unique core or roll identifier; customer ownership through handback; actual separately settled conversion fee; declared site and period; intended paper-machine press section and part family; unused and functionally incomplete core at intake; core material family and permanent synthetic-resin cover family; cover stock classification with ownership and physical exchange; complete first acceptance and handback; hold and rework status; residual and custody fates; measurement coverage and allocation basis |

The service unit counts once per qualifying roll. Record received core mass and the finished physical roll's return separately as custody exchanges. Neither physical mass nor the fee defines the service quantity.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_count | completion_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count the first complete and accepted handback of each distinct qualified roll. Preserve the original accepted handback date when fee settlement is confirmed later. Corrections, repeat checks and transport events add no count. |
| net_physical_mass | Owner articles, supplied materials and residuals | Mass | kg | Use verified net weights or traceable same-article net records with declared tare and composition scope. Exclude removable packaging, supports and handling devices from article weights. Record the metal and synthetic-resin cover families without requiring supplier formulation details. Weigh returned or wasted material separately. Keep independent item counts for custody. |
| matched_exchange_basis | All exchanges | Declared row property | Declared row unit | Retain each numerator's original dimension. Sum attributable quantities over the same eligible cohort and divide once by its positive count of first accepted services. Use only quantities commensurate within each material balance. |
| electricity_conversion | grid_electricity_in | Energy | kWh, MJ | Capture attributable electricity in its original meter unit and interval. If converting, 1 kWh equals 3.6 MJ. Retain the reading and convert once. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An unused incomplete metal core identified to one order and one intended papermaking press-section position enters workshop custody. The uncompleted core cannot perform the specified press duty. The customer already holds title. Where the cover stock is also principal, customer acquisition and issue are documented at the start of conversion. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | First conversion of that principal component into a complete dedicated new resin-covered papermaking press-section roll, under a separately paid service with continuous customer title. |
| recursive_input_rule | Trace reissues and internal corrections by identity in the custody ledger without repeating boundary inputs. When a customer core is an independently made intermediate, record its received condition and disclose upstream provenance without linking a prior completion service for the same finished roll. |
| upstream_dataset_requirement | Include attributable workshop resources, applicable provider ancillary-input supply, and on-site residual handling. Record each waste transfer at the workshop gate with its destination and treatment responsibility. Link off-site treatment once as a separate downstream process when it falls within the wider model boundary. Record the customer core, issued customer cover stock where applicable, and returned roll as custody exchanges. Link upstream production and transport of customer inputs once in the combined finished-roll model. Link the service to the existing roll inventory without creating a second roll supply. |
| disclosure | Declare site, work order gate, part and material family, receipt condition, acceptance and fee evidence, actual sources of environmental loads, shared attribution, excluded logistics and downstream activities, and responsibility and fates for returned materials and wastes. Separately report cover-stock classification, ownership and the physical exchange. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| intake_qualification | press_roll_completion | Match the owner's supplied metal core, new and incomplete condition, and specified press-section-only assignment to the same order. Establish continuing customer title to the principal incomplete core and finished part on the same order, and identify settlement of the conversion fee. Record the classification, owner and physical exchange of cover stock. When it is a second principal input, verify customer acquisition and issue by the start of the qualifying conversion. Document the basis for any ancillary classification separately from fee records. A sale of a provider-owned roll or a bundled sale of principal material makes the order ineligible. Sole cover supply, intermediate coating and work beginning with a functional or used roll fall outside the scope. | unsd-cpc3-2025, unsd-isic4-2829, cbp-ny-874472, ames-custom-rollers, manville-covered-rollers |
| completion_gate | completion_service | Include on-site receipt, staging, integration and completion of the permanent cover and roll, agreed shop inspection, attributable pre-release correction and handback. Count only a roll shown to be complete for its dedicated role and first accepted by the customer or authorized recipient at the declared gate. A roll requiring further manufacture or awaiting acceptance remains ineligible. Keep routine downstream installation, operation and end of life outside the service. | cbp-ny-874472, cbp-ny-859559, zhangqiu-roll-work-2016, triosim-new-rolls |
| workshop_limits | press_roll_completion | Include attributable handling, metered utilities, stock use and on-site residual handling through the declared service gate. Record waste transfer and off-site treatment responsibility separately. Separate inbound and outbound freight beyond the gate, manufacture of the customer core, off-site installation and separate trials or services. An external completion stage required for acceptance falls outside this single-workshop PCR. | unsd-cpc3-2025, ghg-protocol-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| press_roll_completion | Workshop first completion and accepted return of a dedicated press roll | required |  | Foreground service with separately recorded intake, conversion and release activities | One first accepted completion service |

### Process: Workshop first completion and accepted return of a dedicated press roll (`press_roll_completion`)

Tie receipt and staging, material consumption, conversion, inspection, rework, and handback to the same order identity. The cards identify distinct boundary exchanges. Add site-specific rows for each additional attributable material, fuel, purchased heat, process water, packaging input, discharge or elementary species actually evidenced. Record unit and identity for each and keep missing quantities visible. Document verified zeros or demonstrable absence separately. Record purchased utilities as product inputs, transferred wastewater as waste, and verified direct releases as elementary outputs. Avoid counting a transfer and its downstream release as two direct discharges. Quantities and any reporting limits come from the site, as the sources do not establish transferable intensity ranges.

#### Inputs

##### Product flows

###### Unused incomplete metal core for a papermaking press roll (`owner_core_in`)

Required. Record the principal structural core's identity and net receipt mass as a custody input. Distinguish opening stock from new receipts.

- Selected flow: Unused incomplete metal core for a papermaking press roll
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributable quantity in the matched cohort by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: cbp-ny-874472, cbp-ny-859559

###### Polyurethane press-roll cover compound (`resin_cover_compound_in`)

Use for an independently identified whole supplied polyurethane press-roll cover compound actually issued to the job. Preserve actual grade, stock form and title. A second principal cover input must have been acquired and physically issued by the customer for the start of conversion. Deduct unused returns and carry opening and closing stock by lot. Do not count an as-supplied compound again by its components. A separately received hardener, uncured component or preformed cover article needs its own verified identity. Document a specific supply flow for any other eligible cover chemistry.

- Selected flow: Polyurethane press-roll cover compound
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributable quantity in the matched cohort by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: cbp-ny-859559, ghg-protocol-product-2011, valmet-polyurethane-press-cover

###### Press-roll cover bonding adhesive (`bonding_adhesive_in`)

Conditional on an independently issued adhesive. Include the attributable input once and distinguish it from material already included in the supplied compound.

- Selected flow: Press-roll cover bonding adhesive
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributable quantity in the matched cohort by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: cbp-ny-859559, ghg-protocol-product-2011

###### Grid electricity (`grid_electricity_in`)

Include when the workshop receives grid electricity attributable to eligible work. Record the actual supply, measured interval and supported share of common load.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Divide the attributable quantity in the matched cohort by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

###### Supplied process water (`process_water_in`)

Conditional on a measured external supply for the workshop conversion. Reconcile directly assigned and allocated intake. Internal circulation adds no new input.

- Selected flow: Supplied process water
- Flow property / unit: Volume / m3
- Amount rule: Divide the attributable quantity in the matched cohort by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

#### Outputs

##### Product flows

###### First completion service for an accepted new papermaking press roll (`completion_service`)

The sole quantitative reference. Count one eligible new roll once after complete first acceptance, handback and verification of separately settled service.

- Selected flow: First completion service for an accepted new papermaking press roll
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025, zhangqiu-roll-work-2016

###### Complete new resin-covered papermaking press roll (`accepted_roll_out`)

Record the roll's net mass and a separate count at accepted handback. Match the original core identity and treat the exchange as return of customer property.

- Selected flow: Complete new resin-covered papermaking press roll
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributable quantity in the matched cohort by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: cbp-ny-874472, cbp-ny-859559

###### Unused incomplete papermaking press-roll core returned unconverted (`unused_core_return`)

Conditional on an unconverted core actually returned to its owner. Match the original receipt and measure net return mass. The return adds no service count.

- Selected flow: Unused incomplete papermaking press-roll core returned unconverted
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributable quantity in the matched cohort by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025, ghg-protocol-product-2011

###### Unaccepted resin-covered papermaking press roll returned to owner (`rejected_roll_return`)

Conditional on a covered rejected article actually returned to the owner. Preserve net mass and handback evidence separately from unconverted cores, accepted rolls and waste.

- Selected flow: Unaccepted resin-covered papermaking press roll returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributable quantity in the matched cohort by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025, ghg-protocol-product-2011

##### Waste flows

###### Cured polyurethane press-roll cover scrap (`resin_cover_scrap_out`)

Use when separately identified cured polyurethane cover offcuts or other segregated cured cover scrap actually leaves as waste. Record net mass, first recipient and responsibility. Keep uncured residues, grit, intact rejected rolls and other segregated physical streams outside this amount. Use distinct identities for other actual materials and fates.

- Selected flow: Cured polyurethane press-roll cover scrap
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributable quantity in the matched cohort by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011, valmet-polyurethane-press-cover

###### Segregated steel press-roll core scrap (`steel_core_scrap_out`)

Only for verified steel scrap from a core, segregated and transferred as waste. Record net weight, owner, recipient and treatment responsibility. Record other identified metals separately.

- Selected flow: Segregated steel press-roll core scrap
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributable quantity in the matched cohort by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

###### Transferred workshop process wastewater (`process_wastewater_out`)

Only for wastewater transferred to a documented recipient or treatment system. Use verified volume. Record evidenced direct pollutants as separate elementary exchanges.

- Selected flow: Transferred workshop process wastewater
- Flow property / unit: Volume / m3
- Amount rule: Divide the attributable quantity in the matched cohort by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| direct_first | press_roll_completion | Assign recorded resources and residuals directly by job before sharing common loads. Where subdivision leaves a measured shared balance, assign it by an evidenced causal driver such as measured equipment electricity or documented active equipment time at comparable load. Reconcile assigned and unassigned quantities to the site total. Hold a result if a material shared load lacks a defensible driver. Fee, revenue and the customer's roll value are excluded as allocation keys. | ghg-protocol-product-2011, unsd-cpc3-2025 |
| custody_and_treatment | Returned roll, returns and wastes | The returned article is customer property, with no burden split between the service and its physical handback. Separate unused returns, internal reuse, waste sent out, treatment and verified recovered material. Record first destination, status and responsibility. Include attributable site handling in the service. If off-site treatment is in the wider model boundary, link it once as a separate process at the recorded transfer. Use a separately justified recycling method for any claimed benefit, and show unresolved fate or treatment separately. | unsd-cpc3-2025, ghg-protocol-product-2011 |
| failed_jobs | press_roll_completion | Retain pre-release correction under the same accepted job. Include losses of closed failed attempts demonstrably tied to supplying the eligible cohort without adding a service count. Keep independent failed, abandoned, unrelated and still-open jobs and their resources separately traceable. Use opening and closing work in progress to assign attributable activity to the eventual cohort once. Disclose any material unassigned loads and withhold a definitive result while they remain. | ghg-protocol-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Define the cohort by one workshop, one handback reporting period and compatible incoming core state, finished part family, cover material family and service responsibilities. Apply the same cohort to accepted services, directly measured quantities, shared-resource attribution and residuals. Carry earlier attributable activities into the accepting cohort once. Keep the date of each material event, release and confirmation of fee settlement.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | press_roll_completion | Scope, title and conversion fee | Order, ownership and settlement record | order and core or roll IDs; continuous customer title terms; cover-stock classification, ownership, acquisition and issue evidence; press-section assignment; separate invoice line; payment and adjustments | Match the actual customer-owned core and resulting roll to the signed order, ownership evidence and settled fee. Match purchase and stock issue evidence for customer-issued principal cover stock to the same order. Distinguish other fees, goods, tax and refund adjustments. | item, recorded currency | Each order, variation and settlement | Contract and receipt through handback and settlement verification | Declared workshop and contracting parties | Use matched title and payment for eligibility. Segregate unresolved orders. | Order, custody or title evidence, separate invoice line and settlement |
| cp_custody | press_roll_completion | Core and roll movements | Custody and material ledger | unique core or roll ID; receipt condition; material family; opening and closing stock; returned object and net mass; scale and tare | Verify the owner-issued unused incomplete core, map its identity to material and completed article records, and preserve separately weighed returns. | item, kg | Each received, issued, transferred or returned article and period close | Include intake and carryover for the matched cohort | Declared custody points of the workshop | Match one principal core identity to each accepted roll and reconcile net masses and internal reissues. | Receipts, material identification, scale verification and linked custody records |
| cp_release | press_roll_completion | First completion and handback | Job, inspection and acceptance register | order and roll IDs; assigned press position; configuration; completion record; exceptions; signed first acceptance and handback | Verify dedicated new complete condition against the agreed release criteria. Link corrections, holds, workshop acceptance and handback to the unique order and article identity. | item | Each inspection, correction, hold and release | From receipt through first qualified handback and later fee confirmation | Declared workshop and gate | Count each distinct first accepted and handed-back roll once after verification. | Job record, inspection disposition and authorized acceptance and custody acknowledgment |
| cp_materials | press_roll_completion | Cover stock, other material use and retained mass | Stock issue, weighing and composition-class record | stock lot and categorical material identity; principal or ancillary classification; owner; custody or supply exchange; issues and returns; scale, tare, retained and diverted fractions; opening and closing work | Use site issue and return records and net weighing or traceable same-lot records. Keep each distinct input and retained mass associated with its receiving roll, residue or stock adjustment. | kg or original measured unit | Each issue, return, release and period close | Matched jobs including attributable earlier work | Declared workshop stores and conversion activities | Reconcile by material and fate, avoiding double count of the cover and its ingredients or repeat internal issues. | Stock log, verified scales, lot record and supplier material declaration |
| cp_utilities | press_roll_completion | Attributable utilities and shared loads | Meter and activity register | dated meter intervals; resource identity; job or activity IDs; measured load or causal driver; excluded and unassigned quantities | Prefer directly measured site quantities. Reconcile measured common loads to supported causal attribution. Preserve meter boundaries and actual supply identity. | kWh, m3 or original unit | Each metered interval, job activity or utility record | Matched activities and periods serving the cohort | Declared workshop and metered supplies | Reconcile direct assignments, allocated common use, unrelated use and unresolved remainder by supply. | Meter evidence, time or load logs, allocation and reconciliation |
| cp_fates | press_roll_completion | Residuals, discharges and treatment | Disposition, discharge and storage register | order and lot; owner; material and state; net amount; generation; opening and closing storage; receiver, treatment responsibility and fate; verified direct discharge evidence | Measure by material stream and trace actual returns, reuse, residual storage and exits to records of the recipient or actual direct release. Separate attributable workshop residuals from material awaiting disposition. | kg, m3 or original unit | Each generation, transfer, direct release and period close | Match generation and documented disposition to the cohort with carryover | Declared workshop, storage and first destination | Reconcile each fate once. Preserve material with unknown disposition or unmeasured discharge as unresolved. | Weighing and transfer records, custody acknowledgment, treatment and discharge evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| first_service_count | completion_service | N is the number of distinct rolls first accepted and handed back in the cohort with a qualified starting condition, continuous customer title and separately settled conversion fee. Duplicate inspections, corrections and failed releases add zero units. If N is zero or undetermined, report accountable site totals without a normalized service result. | cp_order, cp_custody, cp_release | N in item | unsd-cpc3-2025, zhangqiu-roll-work-2016 |
| material_balance | Physical articles, supplied materials and residuals | For each material on a common measured basis reconcile opening stock and work in progress plus receipts against mass retained in handed-back rolls, other actual returns, waste and evidenced releases, and closing stock and work in progress. Record additions and losses by source and fate. Track water and packaging separately and explain differences against documented weighing uncertainty before closing the balance. | cp_custody, cp_release, cp_materials, cp_fates | Balances in kg by material and fate, with measured residual and uncertainty | ghg-protocol-product-2011 |
| utility_assignment | Attributable utilities | Add directly assigned quantities and each defensible causal share of the same measured remainder. Reconcile the sum with excluded and unassigned quantities to the total for each supply and meter interval. | cp_release, cp_utilities | Attributable utilities by supply in original measured unit | ghg-protocol-product-2011 |
| exchange_per_service | All non-reference exchanges | Sum the attributable amount of each atomic exchange within the matched cohort and divide by its positive N once. Include documented eligible pre-release attempts. Pool only compatible, non-overlapping cohorts using summed exchange amounts divided by their summed counts. | first_service_count, material_balance, utility_assignment, cp_fates | Amount in its declared exchange unit per accepted service item | unsd-cpc3-2025, ghg-protocol-product-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_eligibility | All included jobs | Establish the exact new dedicated press role, incomplete unused incoming core, continuous title, paid separate service, and complete first accepted handback on the same order. Verify cover-stock classification, owner and exchange, supported by customer acquisition and issue before conversion begins when it is principal. | Matched title, order, acquisition and issue records, receipt, itemized settlement, press assignment, release and custody evidence |
| dq_balance | Material and environmental quantities | Declare actual coverage by site, configuration, units and cohort. Close or disclose balances using traceable net weights, compatible basis, recorded uncertainty and explained residuals. Distinguish demonstrated absence, below-detection results and missing evidence. | Net and tare evidence, stock and meter records, balance and quality disclosures |
| dq_supply_and_fate | Supplies, allocation and residuals | Record actual utility supply, material and fate identities, causally justified split of common loads and any unassigned quantity. Preserve physical release as a custody movement and trace treatment to the recorded responsibility. | Meter and driver records, matched work orders, manifests and receiver evidence |
| dq_native | Reference and atomic exchange identity | Verify a compatible native service product flow and the physical, resource, waste or elementary flow identities and units before definitive exchange-based use. Identify gaps in trial datasets. | Native direct-read evidence, supplier and site records, and reported open identities |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | All counted services | Reject counted orders unless the same unique roll has a documented qualifying physical state, enduring customer ownership, separately paid conversion and first accepted complete handback. Reject solely coating an already functional article, intermediate services, other roll families, sales of provider-owned finished rolls, and bundled sales of principal material. Require evidence of customer acquisition and issue at conversion start when cover stock is principal. | unsd-cpc3-2025, unsd-isic4-2829, cbp-ny-874472, cbp-ny-859559, zhangqiu-roll-work-2016 |
| v_count | completion_service | Require positive distinct accepted count for normalized results, exact service item reference, matching site and cohort across exchange numerators, and a separate finished-roll custody output. Reject repeat counts and conversion of roll mass or fee into service units. | unsd-cpc3-2025, zhangqiu-roll-work-2016 |
| v_balances | Materials, releases, resources and fates | Check matched article identities, material and waste balances, carryover and every included shared load against the relevant original record. Fail on unexplained material differences beyond established measurement uncertainty, unclosed material dispositions, or double counting. Mark unknown coverage as unresolved. | ghg-protocol-product-2011 |
| v_readiness | Foreground inventory | Require scope and measurement evidence and verified compatible native identities before claiming a definitive foreground dataset. List exclusions and unverified or absent data and preserve the distinction between a completeness check and environmental or product qualification. | ghg-protocol-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Link the attributable completed workshop service once to the separately identified customer roll study at the matched accepted handback. Maintain separate upstream links for the customer core and any customer-issued principal cover stock, and link off-site treatment once when included in that study. |
| allowed_use | A service component in a combined product study using equivalent inlet core condition, stock and cover family, gate, geography, material fate and cohort basis. Add upstream customer-stock production and other scopes separately where relevant. |
| excluded_use | Full-roll footprint, representative data for all special-purpose machinery, cover-only work, used-roll work, dissimilar dedicated parts, or proof of finished-product performance. |
| required_metadata | Site, period, counted cohort, incoming core and outgoing roll state and identity, cover family and cover-stock classification, ownership and physical exchange, work and release gate, custody and separate payment evidence, site utility supply boundary where applicable, and treatment responsibility. |
| required_quality_disclosure | List measured and assigned loads, material and fate closure, uncertainties, open identities, missing data and excluded activities. Report only environmental inventory aggregates without supplier formulations or production specifications. |
| update_trigger | Reassess if the structural input and its ownership, material family, dedicated machine use, accepted gate, provider responsibility or environmental data basis changes. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes, pp. 241, 243, 473 and 483, 30 June 2025, https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Service and goods scope, ownership and service fee |
| unsd-isic4-2829 | official_guidance | UNSD, ISIC Rev. 4 class 2829, https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2829 | Papermaking machinery activity boundary |
| cbp-ny-874472 | official_guidance | U.S. Customs, NY 874472, 3 June 1992, https://www.customsmobile.com/rulings/docview?doc_id=NY+874472&highlight=NY+874472 | Incomplete as-received function, permanent finishing and press versus calender goods distinction |
| cbp-ny-859559 | official_guidance | U.S. Customs, NY 859559, 1 February 1991, https://www.customsmobile.com/rulings/docview?doc_id=NY+859559&highlight=8439.99.1000%2A | Dedicated press-section purpose and metal-core synthetic-resin-covered finished article |
| zhangqiu-roll-work-2016 | official_guidance | Zhangqiu People's Court, civil judgment (2015) 章商初字第3015号, 2016, https://cn.govopendata.com/caipanwenshu/2016/07/05/d9beaa15-fa0c-4475-a734-ab476f16fe3f/ | Actual accepted, separately invoiced papermaking-machinery roll-body processing |
| ames-custom-rollers | extension_guidance | Ames Rubber Manufacturing, Custom Rollers, https://www.amesrubberonline.com/services/custom-rollers/ | Supplied-core new-roll offer versus used-roll work |
| manville-covered-rollers | extension_guidance | Manville Rubber Products, Rubber Covered Rollers, https://manvillerubber.com/covered-rollers/ | Independent supplied-new-core offer and distinction from used recovery |
| triosim-new-rolls | extension_guidance | Triosim, New Rolls, Components, Reverse Engineering, and Roll Engineering Services, https://triosim.com/products-services/new-rolls-components-reverse-engineering-and-roll-engineering-services/ | New-roll workshop completion and documented release inspection |
| ghg-protocol-product-2011 | method_factor | GHG Protocol, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–10, https://ghgprotocol.org/product-standard | Inventory scope, data quality, subdivision and allocation, and disclosure |
| valmet-polyurethane-press-cover | extension_guidance | [Valmet Press Roll Cover PL, 2022](https://www.valmet.com/news/press-releases/2022/the-new-valmet-press-roll-cover-pl-leads-to-energy-savings-in-tissue-production/). | Confirms an industrial polyurethane material for the press-roll cover function. It supplies no proof of a particular order, use of a preformed article versus compound, adhesive selection, or transferable quantity. |
