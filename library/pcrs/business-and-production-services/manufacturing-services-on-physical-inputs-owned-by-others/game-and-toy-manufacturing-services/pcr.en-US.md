---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.game-and-toy-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Fee-based first assembly of new electric toy cars from customer-owned kits

## 1. Scope and Applicability

This PCR covers separately paid, first physical manufacture of a complete conventional hobby-scale, nonautonomous electric toy car from a new unassembled customer-owned kit and associated new customer-owned principal parts. The owner retains title to these inputs and the completed car throughout the job. The workshop holds them in custody and returns the complete independently inspected and accepted car to the same owner or an authorized recipient. [unsd-cpc3-2025, unsd-isic4-3240]

The frozen CPC 3.0 notes for Game and toy manufacturing services (88906) refer to Division 88, which defines outsourced manufacture on another unit's physical inputs, output owned by a unit other than the processor, and a service valued by its fee. ISIC Rev. 4 class 3240 includes manufacture of scale models and similar recreational models. CPC 3.0 subclass 38540 provides goods context for the incoming scale-model assembly kit. Classify any physical goods separately for the actual configuration. The kit context establishes neither the delivered service code nor a goods code for every outgoing assembled car. This PCR covers a narrower route within 88906. [unsd-cpc3-2025, unsd-isic4-3240]

Uncle Jerry's Speed Shop separately prices new-kit assembly and requests shipment of the customer's kit. Mindock independently offers ground-up builds with the entire kit and required components provided by the customer. SHO-Room publishes a distinct charge for chassis and body work, specifies customer-supplied kit and parts, and describes contracting, payment at completion and delivery. WPL documents a separate fee and pre-packing checks for new build work paired with its own kit sale. Use WPL only as evidence of workshop checking practice. Each foreground study must establish actual job eligibility from matched fee, ownership, assembly, independent inspection and owner handback records. The public offers do not provide a matched paid job file. [res-new-build, mindock-builds, sho-room-builds, wpl-build-check]

Exclude complete goods resale, own-account manufacture, chassis-only or other incomplete outputs, work on a previously completed car, repair, upgrades, and a provider's manufacture of principal parts. Exclude aircraft, drones, watercraft, ride-on or full-size vehicles, and autonomous or networked products. Existing-toy maintenance or repair is a separate repair activity within the CPC maintenance and repair division. Software or network services, separate programming and configuration, performance tuning, consumer operation, and transport after handback are outside the scope. This PCR addresses retrospective environmental reporting of physical production and its release checks. [unsd-cpc3-2025, unsd-isic4-3240]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.game-and-toy-manufacturing-services |
| classification_refs | CPC 3.0 Game and toy manufacturing services, narrower scope. The manifest records the classification reference. |
| covered_products | The separately paid first complete workshop assembly of one conventional hobby-scale, nonautonomous electric toy car from the owner's new unassembled kit and new principal parts. |
| excluded_products | Own-account or ready-to-run goods sales, incomplete chassis or subcontracted component production, previously completed car repair or upgrade, aircraft, drones, watercraft, ride-on and full-size vehicles, autonomous or networked products, and separately provided programming, configuration, performance tuning, and delivery. |
| representative_product | A complete electric toy car first assembled from a new customer-owned kit and all required new owner-supplied principal parts, with documented first independent inspection, acceptance and handback. |
| production_route | Documented workshop receipt and staging, complete physical assembly, independent production checks and attributable pre-release rework, then acceptance and handback of the complete toy to the owner or authorized recipient. |
| market_state | A complete first-accepted car returned under continuous owner title and a separately settled physical assembly fee. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | First paid workshop assembly of the complete conventional electric toy car from the owner's previously unassembled new kit and newly supplied principal parts. |
| How much | One delivered assembly service for one uniquely identified complete toy car first accepted and handed back to the owner or authorized recipient. |
| How well | The complete toy conforms to the agreed physical build specification. A person independent of assembly signs the completeness and basic functional check record, verifies closure of any holds, and links the result to the owner's or authorized recipient's acceptance and handback. |
| How long or cycle | From documented workshop custody of the unassembled kit and parts to the first independently inspected, accepted handback. Include attributable retries and pre-release inspection. Verify fee settlement against the same job and retain the original qualifying gate date. |
| reference_flow_link | toy_assembly_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Fee-based assembly service for one first-accepted new electric toy car |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Order and car IDs, workshop and reporting period, declared hobby-scale nonautonomous electric configuration and new unassembled intake, owner title to all principal inputs and the finished car, separately stated and settled fee, documented incorporated battery status and separate test battery custody, independent checker and release evidence, first acceptance and handback, materials and energy coverage, pre-release rework and residual disposition |

The service has a count basis. The complete physical car has a separate custody record and measured net mass, with a documented incorporated battery included in that mass and packaging and separately returned test batteries excluded.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_count | toy_assembly_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one qualifying service for each unique car that passes independent inspection and has first documented acceptance and handback under the same eligible work order. Join the separately settled fee to that order. Repeat checks, deposits, invoices without settlement, and incomplete cars cannot add items. |
| net_mass | Physical custody movements, consumables and residues | Mass | kg | Use net mass and direct or traceable verified tare. State whether the finished mass includes a documented incorporated battery. Account separately for any test battery and transport packaging. Keep a constituent entry and its containing kit total from both entering the same mass balance. |
| energy_units | grid_electricity_in and measured test-energy account | Energy | kWh, MJ | Preserve actual measurement, source and coverage for each interval. Convert 1 kWh to 3.6 MJ once if needed. Report the test-energy reading separately and reconcile overlaps with metered supply before any supply inventory is totalled. |
| matched_units | Attributable inventory | Declared row property | row unit | Sum each matched cohort numerator on its own measured basis then divide by the positive qualified service count. Parts counts, fee, labour hours and car mass cannot replace that count. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A workshop receives a new, previously unassembled toy car kit and all required new principal components from their documented owner under an eligible separate physical assembly order. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | A narrower games and toys manufacturing service performed on a customer's new physical inputs. The completed electric toy car remains in the owner's title. |
| recursive_input_rule | Keep internal moves, checks, retries and replacement parts within the original job until release or documented reassignment. Carry the related quantity and burden once to the receiving job. A separately completed car cannot be accepted as an input under this PCR. |
| upstream_dataset_requirement | Use the owner kit, separately supplied parts, and finished car quantities as a custody schedule in the fee service. Link owner materials and associated losses once in the full toy model and add the matching workshop service. Include upstream burdens for operator supplies actually consumed and assign verified treatment once across the linked models. |
| disclosure | Report custody, title and fee evidence, shop and period, configuration and battery status, first independent inspection, acceptance and handback, exceptions and attribution, and measurement coverage and actual residual fates. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_intake_title | toy_assembly | Match actual title and receipt for the new kit and separately supplied principal parts to the signed order and separately billed physical assembly service. Include receiving, verification, staging and handling attributable to that job. Verify continuing title to the complete car and identify the custodian at each boundary movement. Exclude mixed title or bundled goods and service where the eligible job cannot be demonstrated. | unsd-cpc3-2025, res-new-build, mindock-builds, sho-room-builds |
| b_first_handoff | toy_assembly_service | Include physical assembly, recorded supplies and electricity, independent physical completeness and basic functional review, and attributable correction before first release. A checker independent of the assembly records the outcomes and closes each hold. Count only the complete car with dated owner or authorized acceptance and actual handback at the workshop boundary. For separately arranged outbound transport, documented transfer into the authorized recipient's custody may be the handback. Hold conditional dispatch or unverified acceptance outside the denominator. | unsd-cpc3-2025, sho-room-builds, wpl-build-check |
| b_battery_boundary | toy_assembly | Record identities and disposition for any incorporated owner battery and for any separately returned test battery. Assign measured attributable production and check electricity to the job. Track physical battery custody and test electricity independently. Document evidence of zero or missing measurement and record any external supply at its actual boundary. Keep subsequent recreational use outside the gate. | wpl-build-check, ghg-protocol-product-2011 |
| b_residual_disposition | toy_assembly | Distinguish unused stock and owner returns, incomplete or failed work, confirmed reuse, waste and directly released substances. Close with the first verified physical disposition or keep it open with measured or outstanding stock. Include attributable on-site handling and assigned treatment once. Exclude outbound carriage and post-handoff activity. | unsd-cpc3-2025, ghg-protocol-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| toy_assembly | Customer-owned toy car assembly and first accepted handback | required | At the declared workshop, with matched intake, physical assembly, independently inspected acceptance, exceptions, custody and release evidence for the same cohort. | foreground | toy_assembly_service |

### Process: Customer-owned toy car assembly and first accepted handback (`toy_assembly`)

Use the cards as an initial exchange register for the actual configuration. An incoming kit can be a single supplied article with a separate constituent register, or it can be represented by separately evidenced atomic parts. Use only one mass account for any physical part. Add each actual separately supplied principal component, consumed material, packaging article, energy supply, waste and elementary flow as its own identified row when present. For example, identify the actual formulation of any documented consumed adhesive and the material of each segregated waste. Record any packaging leaving with the car on a separate article row. A waste stream delivered to a receiver remains distinct from a measured elementary release to the environment. Record evidence of absence or a coverage gap for each material category checked. No transferable numerical inventory factors, expected yields, rework rates or operating emission ranges are available from the service sources.

#### Inputs

##### Product flows

###### New unassembled electric toy car kit (`owner_new_kit_in`)

Record the owner's new unassembled kit at intake, identifying model, lot and net mass independent of transport packaging. Preserve its constituent list and disregard separately listed constituent mass when the kit total already includes it.

- Selected flow: New unassembled electric toy car kit
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025, res-new-build, mindock-builds, sho-room-builds

###### Separately received electric toy car drive motor (`owner_motor_in`)

If separately supplied by the owner, identify and weigh the new drive motor. Keep a motor contained in the measured kit solely on its constituent ledger.

- Selected flow: Separately received electric toy car drive motor
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: mindock-builds, sho-room-builds

###### Separately received electric toy car drive control module (`owner_control_module_in`)

If separately supplied by the owner, identify and weigh the new drive control module as physical material. Record only its identity and custody status for this model.

- Selected flow: Separately received electric toy car drive control module
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: mindock-builds, sho-room-builds

###### Separately received owner battery pack for incorporation (`owner_incorporated_battery_in`)

If the owner separately supplies a new battery for incorporation into the accepted configuration, record its ID, documented chemistry where available, mass and disposition. Retain an in-kit battery in the constituent account when its mass is covered by the kit total.

- Selected flow: Separately received owner battery pack for incorporation
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: mindock-builds, ghg-protocol-product-2011

###### Owner's temporary test battery pack (`owner_test_battery_in`)

Use when the owner supplies a separately identifiable temporary battery for pre-release checking. Record its custody and mass independently of the car and of any test-energy reading.

- Selected flow: Owner's temporary test battery pack
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

###### Incoming corrugated fibreboard box (`owner_inbound_box_in`)

If documented, weigh the receiving box separately from the kit and identify the owner. Determine separately whether it is returned, retained for reuse or discarded.

- Selected flow: Incoming corrugated fibreboard box
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

###### Grid electricity (`grid_electricity_in`)

Use the actual supply and attributable workshop electricity. Reconcile bench and check intervals, direct readings and shared remainder, and any included test charging before computing the exchange.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

###### Tamiya 53042 ball differential grease (`tamiya_53042_ball_diff_grease_in`)

Apply when the workshop issues verified Tamiya item 53042 for a compatible ball differential specified in a qualifying complete first build. Measure attributable net grease consumed, including application and separately documented losses on matched attempts. Keep owner kit grease in the kit custody and coverage account. Account for replacement stock or reissued grease only once.

- Selected flow: Tamiya 53042 ball differential grease
- Flow property / unit: Mass / kg
- Amount rule: Attributable mass A_i / Q for the matched acceptance cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_ball_diff_grease`
- Sources: tamiya-ball-diff-grease-53042, ghg-protocol-product-2011

###### New corrugated fibreboard box (`new_corrugated_box_in`)

Use only for a documented workshop packaging box used to protect the released car before accepted handback. Measure net box mass and distinguish it from any owner box used again.

- Selected flow: New corrugated fibreboard box
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

#### Outputs

##### Product flows

###### Fee-based assembly service for one first-accepted new electric toy car (`toy_assembly_service`)

Register the one delivered service only when the first independently inspected complete toy is accepted and handed back under the qualifying separately paid order.

- Selected flow: Fee-based assembly service for one first-accepted new electric toy car
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025, res-new-build, mindock-builds, sho-room-builds

###### Accepted complete conventional electric toy car (`accepted_car_transfer`)

Weigh the complete car at handback without transport packaging or any separate test battery. Include a documented incorporated battery in the finished mass and record its ID within the custody ledger.

- Selected flow: Accepted complete conventional electric toy car
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025, unsd-isic4-3240

###### Returned owner test battery pack (`owner_test_battery_return`)

Match a separately handed-back test pack to its intake ID and weighed outbound mass. Record reuse or other fate only with evidence if the battery is not returned.

- Selected flow: Returned owner test battery pack
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

###### Unused returned electric toy car drive motor (`unused_owner_motor_return`)

When an unused owner motor is returned, confirm its ID, net mass and return receipt. Record other items and conditions on their identified rows.

- Selected flow: Unused returned electric toy car drive motor
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

###### Rejected incomplete electric toy car returned to owner (`rejected_incomplete_car_return`)

If an incomplete rejected car is physically returned, record its ID, net mass and recipient without creating an accepted service output. Retain the documented cause and disposition.

- Selected flow: Rejected incomplete electric toy car returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

##### Waste flows

###### Discarded corrugated fibreboard box (`discarded_corrugated_box`)

When this packaging is discarded, record the identified material, net mass and actual recipient or treatment. Keep on-site pending stock and returned or reused packaging in their distinct accounts.

- Selected flow: Discarded corrugated fibreboard box
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: wpl-build-check, ghg-protocol-product-2011

###### Separately discarded Tamiya 53042 grease (`discarded_tamiya_53042_ball_diff_grease`)

Apply to identifiable item 53042 excess or rework residue segregated as grease waste from matched work. Record measured mass, holding inventory and documented receiving route. Attribute grease in mixed waste to the actual mixed stream with evidence, without recording that grease mass again in this row.

- Selected flow: Separately discarded Tamiya 53042 grease
- Flow property / unit: Mass / kg
- Amount rule: Attributable mass A_i / Q for the matched acceptance cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_ball_diff_grease`
- Sources: tamiya-ball-diff-grease-53042, ghg-protocol-product-2011

###### Discarded owner test battery pack (`discarded_owner_test_battery`)

When the temporary pack actually exits as waste, document the battery identity, net mass, authorization, observing receiver and actual destination. Use the waste record only for the disposed pack.

- Selected flow: Discarded owner test battery pack
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount A_i / Q for the matched acceptance cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: ghg-protocol-product-2011

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct_shared | Electricity, supplies and shared operations | Use direct job measurements and subdivide the workshop account first. For the residual shared meter in each matched interval, allocate only the attributable share using an observed physical demand driver such as metered loads and linked occupation intervals. Document setup, shared lighting and idle use as attributable, unrelated or unassigned. Reconcile those shares with the supply total. Disclose any material unresolved remainder and the sensitivity to defensible alternative assignments. | ghg-protocol-product-2011 |
| a_custody | Completed toy, returns, reuse and wastes | Assign attributable conversion burdens to the fee service. Treat the complete toy, incorporated owner material and usable returns as custody records. Apply no co-product allocation or substitution credit to a custody transfer, reissued part or assumed future recovery. Track actual ownership and fate. If a distinct saleable co-product is demonstrated, first subdivide its process and justify any remaining allocation in a separate documented case. | unsd-cpc3-2025, ghg-protocol-product-2011 |
| a_failures | Acceptance cohort and unsuccessful production | Include all attempts and pre-release checks of ultimately accepted cars once. Link attributable failed work and consumed amounts to causal work orders or a documented homogeneous loss pool. Track open work in progress to its own eventual cohort, carrying previously measured burdens only once. Keep cancellations, unrelated jobs and failures that cannot be assigned in separate disclosed accounts. Exclude their counts from Q and disclose material unattributed burdens before publishing a result. | ghg-protocol-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody | toy_assembly | Scope, title, fee and custody | Signed order, billing and material movement ledger | Order, car, kit and part IDs, actual title, custodian, receipt condition and newness, fee line and settlement reference, lot, mass and tare, stock changes and movement IDs | Join the order, itemized assembly invoice and settlement record to job and receipt IDs. Verify new unassembled intake, continuing title through handback, and primary part provenance. Weigh the actual material and record its movement. | item, kg | Each job, receipt, transfer and stock closure | Linked intake, processing, earlier work in progress and handback | Declared workshop reception, storage and production area | Reconcile each lot, article, title and custodian by work order. Count overlapping kit constituents once. | Signed title or equivalent ownership evidence, itemized settled fee, traceable scale reading and custody reconciliation |
| cp_release | toy_assembly | Independent check, first acceptance, finished custody and exceptions | Inspection, release, rework and handback register | Order and car IDs, specification revision, specification match, complete physical configuration, basic functional outcome, checker identity and independence, inspection and handback timestamps, owner acceptance and authorization, battery dispositions, mass, holds, rework and closure | Match the independent signed check and any reinspection with first unconditional acceptance and actual handback to the owner or authorized recipient. Weigh the unpackaged finished car and verify the battery account. Preserve every failed or superseded check and its job link. | item, kg | Every check, hold, retry, handback and cohort close | From first attempt through first accepted handback, including earlier linked work | Independent workshop check and handback gate | Deduplicate first eligible accepted handbacks by car ID. Sum custody mass separately from accepted count and retain held, failed and cancelled records. | Signed check and actual release, proof of independence and recipient authority, exception history, verified scale evidence |
| cp_electricity | toy_assembly | Bench, shared and inspection electricity | Meter, load and job activity record | Supply and meter IDs, meter hierarchy and verification, readings and periods, job or activity, occupied interval, included check charging, excluded or unidentified loads | Meter direct use or read justified branch intervals, then reconcile and assign the shared remainder using measured physical demand. Mark the extent to which any electricity measured for testing is in the supply meter. | kWh, h | Each matched meter or job interval including pre-release rework | Matched processing and checks, including earlier attributable intervals | Workshop benches, release area and documented supply branches | Sum direct and defensibly attributed supply. Separate unrelated and unresolved quantities and preserve the supply total. | Traceable meter verification, coordinated logs, nonoverlap check and reconciliation |
| cp_test | toy_assembly | Independently measured inspection energy and temporary battery custody | Inspection energy and battery movement log | Job, test event and meter IDs, observation boundary, timestamps, energy reading, supply source, charging already in supply, incorporated battery ID, separate battery ID, inlet and return mass, charge state accounting basis if relevant, disposition | Use a distinct reading for the check or documented metered attributable recharge under matched conditions. Record which boundary was measured. Link any overlapping charge to the workshop meter or document pre-supplied or otherwise external attributable energy separately. Record battery mass and fate in the custody ledger. | kWh, kg | Each initial check or retry and each battery movement | Matched acceptance checks and attributable recharge, with external intervals separately identified | Workshop check and metering points, and any documented external electricity source | Sum each measured check event once in the check-energy account. Reconcile attributable supply separately and reconcile physical battery receipts and dispositions. | Timestamped check meter and source evidence, reconciliation to workshop electricity, matching battery custody records |
| cp_consumables | toy_assembly | Actual workshop consumables and packaging | Supplier and stock ledger | Material identity, job and batch, actual measured issue and return, opening and closing stock, net quantity and tare, retained quantity, packaging and owner | Identify each actual consumed formulation and packaging article against supplier and job records. Weigh or reconcile traceable stock issues, retained amounts and usable returns. | kg | Each issue, movement, return and stock closure | Matched checkout, use, return and carryover | Workshop stores, benches and in-boundary packing | Sum each material by article, job and actual disposition. Count only the amount attributable to the cohort. | Supplier evidence, traceable weights or stock records, documented source and disposition |
| cp_ball_diff_grease | toy_assembly | Compatible manufacturer-specified Tamiya 53042 grease | Build specification, supplier and issue ledger, tared weighing and residue register | Work order, compatible differential and specification revision, supplier item and lot, owner or workshop source, tared mass issued and usable returns, grease retained on the car, remaining stock or work in progress, segregated residue, other documented fate and receiver | Verify item 53042 against the actual issue and accepted build. Use tared issue or before-and-after weighing and follow the retained and residual amounts. Distinguish shop issue from grease supplied with the owner kit. Link actual waste to the first documented disposition. | kg | Each issue, application, usable return, residue transfer and stock reconciliation | Matched first assembly and attributable rework through each verified fate | Workshop stores, assembly bench and identified waste handling points | per reference flow | Manufacturer specification, job-linked lot and issue evidence, suitable verified scale and tare, stock and confirmed disposition records |
| cp_fates | toy_assembly | Unused returns, failed goods, wastes and observed releases | Custody return and waste/discharge register | Job, object, material and lot IDs, owner, mass and tare, pending stock, recipient, fate, treatment records, sampling result and compartment where applicable | Join actual generation and storage to receipt by the owner, receiver or treatment operation. Distinguish reuse or held stock from managed waste. Identify and independently measure attributable direct releases where present. | item, kg | Each movement, disposition and cohort close, plus sampling if evidenced | Matched generation, any storage and first verified disposition | Workshop stock and waste points and evidenced receiving destinations | Reconcile each material and fate, including stock change. Preserve unknown receivers or treatments as coverage gaps. | Scale and sampling coverage, transfer receipt, treatment or owner confirmation, and material balance |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| accepted_jobs | toy_assembly_service | Q is the count of distinct toy cars with a first qualifying independent pass, unconditional acceptance, actual handback, continuing title and a settled separate assembly fee for the same eligible job. Later settlement confirms the original qualifying gate date. If Q is zero, retain reported burdens and exceptions without a per-service result. | cp_custody, cp_release | Q in item and identified first handbacks | unsd-cpc3-2025, res-new-build, mindock-builds, sho-room-builds |
| custody_balance | Physical material accounts | For each actual material reconcile opening stock and work in progress plus external receipts to completed transfers, unused or rejected returns, actual disposed or released quantities, and closing stock and work in progress. Count internal movements and reissues once, include retained consumables, account separately for packaging and temporary batteries, and disclose the difference and measurement uncertainty. | cp_custody, cp_release, cp_test, cp_consumables, cp_fates | Net kg by physical fate and balance difference | unsd-cpc3-2025, ghg-protocol-product-2011 |
| shared_electricity | grid_electricity_in | For the same meter scope and intervals, use attributable direct supply plus defensibly assigned shares of the measured shared remainder. Reconcile direct, shared, unrelated and unidentified amounts to total measured supply. A separate inner check meter or already metered charge cannot be added to that supply again. | cp_electricity, cp_test | Attributable workshop supply in kWh and unresolved remainder | ghg-protocol-product-2011 |
| test_electricity | Pre-release test-energy account | Report independently measured check energy and its measured boundary by event, including attributable retests. For the supply inventory, use measured source-side energy once, including charge already in workshop supply only there. Track separately documented external supply or battery energy issued across the boundary in its own source account without adding both discharge and replenishment. A capacity label, unverified change of charge state or observed test duration cannot substitute for missing energy. | cp_test, cp_electricity, cp_release | Measured check energy and its coverage, with identifiable nonoverlapping supply quantities by source | wpl-build-check, ghg-protocol-product-2011 |
| ball_diff_grease_balance | tamiya_53042_ball_diff_grease_in, discarded_tamiya_53042_ball_diff_grease | For the matched cohort subtract usable returns and unused closing stock from attributable shop issue, including any associated issue carried into the cohort. Reconcile net consumed grease to retained grease, separately discarded grease and other documented fates. Track pending work separately through its eventual cohort and report unexplained differences. Use the reconciled input and measured separately discarded output in A_i / Q. | cp_ball_diff_grease, cp_fates, accepted_jobs | Attributable input and separate waste in kg per reference flow | tamiya-ball-diff-grease-53042, ghg-protocol-product-2011 |
| normalize_exchange | All non-reference inventory rows | For each atomic exchange, reconcile the attributable amount A_i in its original numerator unit for the selected workshop, route and release cohort. Report A_i / Q once when Q is positive. Include matched rework and defensibly assigned failures, and preserve open jobs and incompletely attributed amounts in their separate accounts. | accepted_jobs, custody_balance, shared_electricity, test_electricity, cp_consumables, cp_fates | Quantity of each exchange per accepted service item | unsd-cpc3-2025, ghg-protocol-product-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_eligibility | Fee, continuing title and first accepted handback | Tie the owner, actual fee settlement, unassembled new intake, complete first assembly and an independent check to a unique accepted car. Investigate repeated IDs, missing terms, unclosed holds, and unmatched or conditional receipt. | Joined signed terms, itemized invoice and settlement, receipt and custody log, independent check and recipient acceptance |
| dq_physical | Materials, failures and fates | Reconcile scale and tare verification, opening and closing stock, custody, retained mass, parts consumed in rework, dispositions and included batteries within the measured coverage. Declare mass measurement uncertainty, missing destinations and uncertainty in any assigned loss pool. | Scale, stock, rework, custody, authorization and receiver evidence and reconciled balance |
| dq_energy | Workshop supply, first checks and repeat checks | Verify the relevant period and meter coverage, independently measured check values, any overlapping recharge and justified attribution drivers. Mark unsourced or unsplit energy and separate it from evidenced zero. | Verified meter and readings, test-event record, matched time window and energy reconciliation |
| dq_native | Native identities and use of results | Resolve actual native service and material exchange identities and their property and unit support before definitive machine-linked reporting. Disclose incomplete measurements, justified exclusions and material uncertainty. | Native verification, source evidence and complete coverage account per inventory row |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_eligibility | Work order, ownership and fee | Require a new unassembled customer-owned kit, the same owner's principal components and completed article, an actual separate manufacturing fee, and an eligible conventional electric toy configuration. Check every link against the same job evidence and exclude unsupported jobs. | unsd-cpc3-2025, unsd-isic4-3240, res-new-build, mindock-builds, sho-room-builds |
| v_gate_count | toy_assembly_service | Reproduce the count from unique car IDs, the independent pass, closed exceptions and actual owner or authorized acceptance and handback. Verify the payment link and original gate date. Require positive Q and a 1 item service reference. Retain a separate physical custody register. | unsd-cpc3-2025, sho-room-builds, wpl-build-check |
| v_inventory | Matched quantities and batteries | Recalculate selected normalized rows, reconcile electricity once, and trace incorporated battery, returned test battery and check-energy accounts separately. Reconcile custody, work in progress, failures and actual first disposition. Material unknown masses, statuses, identities, unresolved attribution or treatment require an incomplete result. | ghg-protocol-product-2011 |
| v_ball_diff_grease | tamiya_53042_ball_diff_grease_in, discarded_tamiya_53042_ball_diff_grease | For an applicable job verify compatibility, actual issue, ownership and the measured balance. Confirm the waste is separately segregated and trace pending stock. Count kit coverage and mixed waste only on their documented bases. Identify any material unexplained difference as incomplete evidence. | tamiya-ball-diff-grease-53042, ghg-protocol-product-2011 |
| v_claim | Downstream interpretation | Limit interpretation to measured assembly and associated checks through handback. Keep full toy LCA, operating use, regulatory product certification and numerical estimates for unmeasured jobs outside the dataset claim. | unsd-cpc3-2025, ghg-protocol-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Gate-to-gate foreground inventory for a separately paid complete new toy car assembly under continuing customer title, from workshop receipt through first independent inspection and accepted handback. |
| downstream_use | Link the service item to matched physical car and owner-material records for a complete product model. Link owner materials and recorded disposition burdens once. |
| allowed_use | The same first physical assembly route, declared conventional electric configuration, eligible ownership and fee, independently checked complete output, and documented site and period. |
| excluded_use | Retail, transport beyond the gate, full toy LCA, incomplete or previously assembled inputs, repair and upgrades, installation at the owner's site, software and network functions, operating instructions, and safety or performance certification. |
| required_metadata | Site, period, order and toy IDs, title and payment evidence, configuration and battery accounts, independent check and acceptance, handback and exceptions, valid service denominator and measured exchange bases, material fates and energy attribution. |
| required_quality_disclosure | Intake and handback coverage, unverified identities, treatment and energy coverage, metering and weighing uncertainty, unresolved measurements and quantities, and allocated or unattributed shared burdens and failed work. |
| update_trigger | Change in ownership, billing, incoming or accepted state, battery disposition or supply, gate, workshop measurement, waste route, or exchange identity. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 193, 466–471, 473 and 485](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Incoming goods context for scale-model assembly kits, Division 88 physical inputs, ownership and separate fee, and 88906 reference to the general manufacturing services note. |
| unsd-isic4-3240 | official_guidance | [UN Statistics Division, ISIC Rev. 4 class 3240](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/3240) | Recognizes manufacture of scale and recreational models and distinguishes software activity from toy manufacturing. |
| res-new-build | literature | [RES Concepts, Uncle Jerry's Speed Shop, New Kit Build Service](https://www.resconcepts.us/uncle-jerrys-speedshop-new-kit-build) | Distinct paid new-kit assembly and customer shipment of the new kit. The offer also permits additional parts and custom work. |
| mindock-builds | literature | [J-Mindock IT Geek, RC Car Custom Builds & Repairs](https://mindock-it-geeks.netlify.app/rc-builds) | Independent ground-up assembly with the customer's full kit and required components. Uses individualized quotes for work and provides broader services outside this profile. |
| sho-room-builds | literature | [SHO-Room, RC car assembly service, 15 July 2025](https://note.com/enjoy_rc_life/n/n46c8ca52938e) | Independently published charges and owner-supplied kit and parts, contracted fee, physical supply workflow, and payment after completion followed by delivery. Includes work beyond this profile. |
| wpl-build-check | literature | [WPL RC Official Store, Build For You Service](https://www.wpl-rc.com/products/build-for-you-service) | Separate per-car service charge and production checks before packing within a combined purchase offer. Supports physical checking context only. |
| tamiya-ball-diff-grease-53042 | literature | [Tamiya, Ball Diff Grease, item 53042 and compatibility list](https://www.tamiya.com/english/products/53042/index.html) | Manufacturer product identity, purpose and chassis compatibility, including F103GT. Use the actual full build specification to establish applicability and workshop measurements for quantities. |
| ghg-protocol-product-2011 | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 7–10](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Boundary, site data quality, subdivision, causal allocation and uncertainty principles adapted to the workshop service. |
