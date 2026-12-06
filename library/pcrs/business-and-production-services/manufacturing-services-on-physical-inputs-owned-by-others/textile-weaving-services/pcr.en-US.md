---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.textile-weaving-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contract air-jet weaving of greige plain-weave cotton fabric

## 1. Scope and Applicability

This PCR covers a mill that weaves undyed cotton warp supplied on pre-sized, ready-to-mount beams and undyed cotton weft supplied on packages into plain-weave greige rolls. The customer owns the yarn and cloth throughout and pays for weaving. The mill runs air-jet looms supplied by on-site electric compression and hands over cloth accepted against the customer's declared construction and inspection criteria. The output sold by the mill is the contracted service. The roll is a physical transfer of customer property. [unsd-cpc3-2025; jrc-textiles-bref-2023; toyota-air-jet]

The match is narrower than the UNSD textile weaving services subclass because it selects one fibre, weave, loom technology, prepared-input condition, and release state. Division 88 bases classification on ownership of inputs and outputs and valuation of the service fee. A mill selling fabric made from its own yarn supplies goods. Fibre preparation or spinning services, knitting and textile finishing are separately scoped operations. Cotton cultivation and ginning, spinning, upstream warping and sizing, non-air-jet weaving, blends, dyed yarn, complex weaves, and any following desizing, scouring, bleaching, dyeing or other finishing fall outside this PCR. [unsd-cpc3-2025; jrc-textiles-bref-2023]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.textile-weaving-services |
| classification_refs | CPC 3.0 textile weaving services; narrower; see manifest and unsd-cpc3-2025 |
| covered_products | Fee-based air-jet weaving of customer-owned pre-sized cotton warp and cotton weft into accepted undyed plain-weave greige rolls. |
| excluded_products | Own-account cloth production; cotton cultivation and ginning; fibre preparation and spinning; warping and sizing before receipt; knitting; other weaves, fibres or loom routes; wet finishing, and later transport. |
| representative_product | Weaving service performed on one declared cotton yarn and fabric construction at an identified weaving site. |
| production_route | Receive yarn; mount or tie in warp, load weft, set up and trial; weave, take up, inspect, and release before wet finishing. |
| market_state | Completed weaving service at the mill's first positive greige acceptance gate, with cloth available for return to the owner. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the contracted air-jet weaving service on customer-owned yarn, evidenced by the accepted greige cloth. |
| How much | Service for 1 kg net accepted greige cloth. The mass includes residual size and moisture at the documented gate and excludes the roll core, wrapping, rejected cloth and free yarn. |
| How well | Meet the declared plain-weave construction, width, warp and weft counts, areal mass, and purchaser-agreed visual grading and acceptance criteria under identified method revisions and test conditions. [astm-d3775; astm-d3776; astm-d5430] |
| How long or cycle | Receipt of ready-to-weave inputs through first positive release of the finished greige run, including attributable setup and rework. No service life is assigned. |
| reference_flow_link | weaving_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract air-jet weaving service for accepted greige plain-weave cotton fabric |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | customer ownership of input yarn and output cloth; service order and fee basis; site and reporting period; lot and roll links; loom configuration and air supply boundary; pre-sized warp and sizing state; cotton composition and yarn linear density in both directions; plain weave, agreed width and selvedge convention, warp ends and weft picks per length, areal mass; moisture and conditioning at gate and in tests; specification revision, sampling, visual grading option and accepted disposition; Q cohort, WIP and utility attribution; residual destinations and linked material boundary |

The mass property expresses the amount of material that meets the service specification. It does not identify a fabric product flow as the service. Record comparison-critical construction and conditioning even for orders within this narrow route. A commercial fee or the number of rolls can corroborate the order and cannot substitute for net mass.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_mass | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use calibrated net roll mass at first acceptance, with actual core and other non-fabric tare. Keep the release moisture condition. One accepted roll or one linear metre is not a mass conversion. |
| fabric_construction | accepted cloth | Length, fabric count and areal mass | m; ends/cm; picks/cm; g/m² | Declared test method, sample and selvedge convention must match the specification. A sample areal mass describes its method and conditioning. Do not use it to infer a roll mass at a different moisture or width basis. [astm-d3775; astm-d3776] |
| aligned_air | compressor attribution | Energy and air volume at declared reference conditions | kWh; m³ | Record integrated meter intervals. Convert gas volume readings to one documented pressure, temperature and humidity basis before forming ratios. Keep operating pressure separately. Metered kWh and metered m³ have different units and no universal conversion. [jrc-textiles-bref-2023] |
| cohort_basis | all inventory rows | Declared row property | Declared row unit | Divide actual attributable numerator totals A_i once by positive Q, the sum of net accepted roll mass for the same site, route, construction and release cohort. Preserve the physical ledgers and report material transfers alongside service results without adding their mass to Q again. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Customer-owned undyed cotton on pre-sized warp beams and undyed cotton weft packages arrive at the weaving mill ready for loom setup. Record the order, ownership, tare, supplied size state and custody handoffs. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Narrower coverage of CPC 3.0 textile weaving services on inputs owned by others, for the stated air-jet cotton greige route. |
| recursive_input_rule | The input is prepared yarn, not a purchased weaving service or finished cloth. Keep internal dry correction and reinspection in the same cohort with carried burdens; no second service output is created. |
| upstream_dataset_requirement | Link cotton cultivation, ginning, spinning, warping, sizing and ingress transport in the owner's upstream product model when included. Model actual supplier burdens of mill-purchased utilities and consumables in the service. The linked finished-fabric model includes each upstream yarn and service burden once. |
| disclosure | Report the gate and period, ownership and transport responsibilities, service contribution versus material custody, actual compression and humidification boundary, first acceptance, stock changes, rejects, waste treatment and excluded finishing. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_route | weaving | Include receipt and internal handling, beam mounting or tie-in, weft loading, loom settings and trial lengths, air-jet insertion and take-up, trimming and dry corrections, inspection, sampling and any reruns up to first acceptance. Include on-site compression, electricity and allocable room services. | jrc-textiles-bref-2023; toyota-air-jet; astm-d5430 |
| b_gate | weaving_service | Cut off service at first positive quality release before transport wrapping, storage after release, dispatch and wet treatments. Carry prior-period WIP and related burdens into the cohort once; opening finished stock or a later shipment or reinspection generates no further Q. | |
| b_owner | all material transfers | Keep order-linked custody for supplied yarn, greige cloth and returned unused materials. Report customer yarn amounts and losses without assigning yarn production impacts again when the owner's product model already carries them. A standalone product model using the service must include the actual yarn and upstream preparation burden including attributable yarn losses. | unsd-cpc3-2025 |
| b_other | all inventory rows | Report actual additional utilities, gases, chemicals, water, wastes and elementary releases as distinct exchanges if present. Trace air internally from the compressor to the loom; include its electricity once. Purchased air or on-site warp sizing changes the declared route and requires separately supported modelling. | jrc-textiles-bref-2023 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| weaving | Contract air-jet cotton weaving and greige acceptance | required | Prepared customer yarn at receipt through first acceptance; keep setup, loom, compressor, inspection and residual subledgers. | foreground | weaving_service |

### Process: Contract air-jet cotton weaving and greige acceptance (`weaving`)

#### Inputs

##### Product flows

###### Pre-sized warp supplied on a beam (`warp_on_beam`)

Weigh the net warp received and issued to the matched orders. Exclude the actual beam tare. Retain the supplied size and moisture basis and identify the lot and transfers of unused yarn.

- Selected flow: Pre-sized undyed cotton warp yarn
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-textiles-bref-2023; unsd-cpc3-2025

###### Weft supplied on packages (`weft_on_package`)

Record the net customer weft yarn allocated to the matched orders by package and lot, excluding actual cone tare.

- Selected flow: Undyed cotton weft yarn
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025

###### Grid electricity delivered to the mill (`grid_electricity`)

Use reconciled site supply for the attributed loom, compressor, air treatment, inspection and room-service subledgers. Record the actual regional supply and voltage. Use a single external row for the same electricity supply.

- Selected flow: Grid electricity at the site supply point
- Flow property / unit: Energy / kWh
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-textiles-bref-2023; usdoe-compressed-air

###### Municipal water for room humidification (`humidifier_water`)

Include only if the relevant room humidifier uses this supply. Meter the actual feed to the served room. For another supply, model its actual distinct exchange.

- Selected flow: Municipal tap water
- Flow property / unit: Volume / m³
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-textiles-bref-2023

#### Outputs

##### Product flows

###### Completed contract weaving service (`weaving_service`)

This row is the sole reference. Use the accepted net greige mass as its quantity basis. Keep the material transfer visible on its own line.

- Selected flow: Contract air-jet weaving service for accepted greige plain-weave cotton fabric
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025

###### Accepted greige cloth for return to the owner (`greige_to_owner`)

At release record the owner's physical fabric, identified by accepted roll and order. The transferred cloth amount at this gate is the same accepted net mass used to measure the service. Subsequent transport records may lag release; reconcile them in the custody ledger without generating another service or allocating service burdens away from the reference.

- Selected flow: Undyed plain-weave greige cotton fabric
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025

###### Unused warp returned to customer stock (`warp_return`)

Record only usable unused warp physically released from the process to documented customer stock. Yarn retained for the current order stays in stock or WIP as appropriate.

- Selected flow: Unused pre-sized undyed cotton warp yarn
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025

###### Unused weft returned to customer stock (`weft_return`)

Record net usable unused weft physically released from the process to documented customer stock, without cone tare.

- Selected flow: Unused undyed cotton weft yarn
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025

##### Waste flows

###### Sized warp yarn waste (`warp_scrap`)

Weigh unusable free warp ends including threading and beam-end losses. These are yarn scrap rather than woven cloth or a usable return.

- Selected flow: Waste sized cotton warp yarn
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-textiles-bref-2023

###### Weft yarn waste (`weft_scrap`)

Weigh rejected free weft from setup, broken or removed picks and package remnants separately from warp and fabric waste.

- Selected flow: Waste undyed cotton weft yarn
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: toyota-air-jet

###### Greige offcuts and reject cloth waste (`greige_scrap`)

Record trial fabric, trimmed fabric, discarded test specimens and rejected fabric actually destined to waste, by disposition. Segments accepted on the original order are reference quantity only once. A saleable off-grade piece or an unaccepted piece returned as customer property follows its own transfer ledger, separate from waste sent for treatment.

- Selected flow: Waste undyed plain-weave greige cotton fabric
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: astm-d5430

###### Captured cotton lint waste (`cotton_lint`)

Weigh separately when captured and sent for disposal or recycling. For a measured discharge across the boundary, record the applicable elementary emission separately from captured material.

- Selected flow: Captured cotton weaving lint
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: niosh-cotton-controls-1980

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | weaving | Subdivide meters and segregate material records by service order first. Assign setup changes, trial production, failed attempts, dry correction and subsequent acceptance to the orders that caused them. Include associated meter readings and scrap even during intervals with zero accepted mass. | jrc-textiles-bref-2023 |
| a_shared | grid_electricity | Allocate shared compressor kWh with synchronized delivered air demand across all served branches within a common pressure tier, including other processes. Meter or test distinct pressure tiers and material differences in operating state. Assign branch losses directly where measured and distribute evidenced common loss and idling via the documented demand relationship. Keep non-productive intervals and an auditable residual; missing branch data or a failed reconciliation requires quantified uncertainty or review. | usdoe-compressed-air; jrc-textiles-bref-2023 |
| a_room | shared room utilities | Attribute shared lighting, humidification or inspection by measured use first. Where directly metering is not feasible, use hours of actual service with an evidenced machine, zone or station load. Check it against site totals and test material sensitivity. | jrc-textiles-bref-2023 |
| a_residue | material transfers and wastes | Accepted cloth and unused yarn remain custody outputs. Waste has measured treatment and no assumed recycling displacement credit. If separately marketed off-grade cloth or recovered material serves an independent function, identify ownership, quantity and destination and review whether subdivision or a justified allocation is necessary before using the results. The normal service fee never allocates burdens to the customer's physical property. | unsd-cpc3-2025 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

The exchange cards prescribe calculation methods; realized site quantities require the measurements and reconciliations in these standalone ledgers. Link an exchange formally only after a compatible native flow identity has been verified.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_orders | weaving | customer custody and cohort | custody and order ledger | Order, owner of yarn and output, contract/fee, delivery records, yarn lot, beam and cone identity, tare and gross mass, issue/return, fibre, yarn linear density, size status, opening/closing inventory and WIP weights and associated burdens | Join signed receipt, issue, transfer and return records to loom-run and fabric-roll IDs; use calibrated weight or traceable lot weight with actual tare | kg; tex | Each movement and period close | All orders and prior-period carry-in used by the release cohort | Receiving area through first handoff at site | Sum attributable lot masses and adjust inventory by state for the same accepted cohort | Signed order and transfer proof; no duplicated issued or returned stock |
| cp_release | weaving | roll mass and quality release | roll inspection and net mass ledger | Run, order, roll and segment IDs; gross weight and actual tare; meter ID; first disposition and time; dimensions; yarn specification; warp ends and weft picks; areal mass; inspection option, points and sampling; moisture and conditioning | Weigh and record each accepted roll or segregated accepted segment; measure contract tests using declared methods and record failed or retested segments and ultimate disposition | kg; m; ends/cm; picks/cm; g/m² | Every roll and release; tests at contract sampling rate | First positive release for the whole reporting cohort | Inspection and mill gate | Sum positive first-release net weights as Q; never add retests or dispatch mass | Calibrated scale and traceability to width/count/areal-mass results and grading evidence; document methods and agreed limits |
| cp_air | weaving | internal air and power | interval meter and operations ledger | Compressor and dryer/air-treatment kWh; branch delivered air volume at reference conditions, temperature, humidity and operating pressure; header total; load/idle/purge/leak evidence; loom run/setup/stop periods, air settings and loom kWh | Synchronize meters and clocks, separate branches and pressure tiers, reconcile dedicated and shared supply including idle operation and the site's purchases | kWh; m³; kPa; h | Metered intervals and each loom state change | All intervals supplying matched released orders, including setup and stops | Actual weaving loom bank, compressor room and each other served branch | Attribute total raw kWh of each identified service to the matched cohort, then express per 1 kg reference flow | Meter IDs, coverage, calibration, pressure/volume basis, balance against plant meter and allocation residual |
| cp_room | weaving | room and inspection services | site ancillary ledger | Zone and station loads, service hours, humidifier water meter or room use, recorded humidity and routing; any other electricity and consumables | Meter direct usage; link service hours and equipment or zone loads to orders for shared loads; distinguish consumption and transfer | kWh; m³; h | Each shift or metered interval | All matching production and inspection, including dry correction and idle loads that serve the cohort | Weaving room and acceptance area | Attribute raw quantities to the same cohort, then express per 1 kg reference flow | Bill/meter reconciliation and interval/zone coverage; document any estimate |
| cp_residues | weaving | residues and discrepancies | sorted material and disposition ledger | Yarn, trial fabric, trim, rejects, testing specimens, lint; net kg by lot, handling state, owner, temporary storage, transfer, treatment and weigh dates; evidence for retained-size or moisture changes | Weigh sorted material, separate internal rework and customer returns from exits; cross-check against waste manifests and opening/closing storage | kg | Each container, disposition event and period close | All events attributable to the cohort and carried stocks | Weaving and inspection through custody transfer or treatment handoff | Sum by measured material and destination, then express per 1 kg reference flow | Scale records, matched tickets, treatment records and disposition of unexplained residual |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| first_release_mass | weaving_service | Q equals the sum of gross mass less actual tare for each uniquely positively released roll or accepted segment at the gate. If Q is zero, carry the measured burdens by causal order or retain the failed order disclosed as a period loss by the justified sharing rule. A per-kg result requires positive Q. | cp_release; cp_orders | Q in kg | |
| net_textile_balance | all material transfers and waste | Reconcile opening stock plus receipts against closing stock plus accepted cloth, unused returns, waste and sampling, separate off-grade transfers and real textile losses. Do not count the same sample as both waste and a separate output. Compare on a common supported moisture basis and track real net moisture change separately when needed. Retained size goes with the associated measured material; partition size and fibre only with evidence. Quantify uncertainty and investigate a gap outside the justified measurement tolerance. | cp_orders; cp_release; cp_residues | Material reconciliation and residual | |
| allocate_air_power | grid_electricity | For a common pressure tier and matched interval, multiply measured shared compressor and air-treatment kWh by the order's appropriately attributed delivered volume divided by the total volume delivered to all users on the same reference basis. Reconcile monitored demand and common/branch losses without counting the same kWh twice. Separate dedicated submeter kWh. Intervals with zero measured demand require direct tracing or a supported overhead allocation that preserves these kWh. | cp_air; cp_orders | Attributed compressor and air-treatment kWh with residual and uncertainty | usdoe-compressed-air |
| divide_by_release | all inventory rows | Report each attributable numerator A_i / Q once after completing custody, material and electricity reconciliation. This also reports physical accepted cloth of 1 kg per reference flow at the same gate. Keep original units and the unnormalized numerator and Q for audit. | cp_orders; cp_release; cp_air; cp_room; cp_residues | Inventory amount per 1 kg reference flow | |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_cohort | all inventory rows | Pair records for the same owner order, grade, site, route and effective release window. Carry WIP already worked on across the reporting boundary with its material and burdens; store produced, accepted and dispatched quantities separately. | Order linkage, WIP journal, calibrated weigh tickets and release timestamps |
| dq_quality | accepted roll | Record purchaser agreement, acceptance and revisions of methods for fabric count, area mass and visual grading. Include test conditions, full-width or sample method option, selvedge basis and grading points/limits. Use actual specification and measurement. | ASTM D3775, ASTM D3776/D3776M and ASTM D5430; sampling, lab and release records |
| dq_utility | grid_electricity | Demonstrate measured or derived shares, sufficient interval coverage and the uncertainty of estimates. Keep air pressure, actual volume basis, idle demand and coverage of other branches observable. | Meter boundary diagram, calibration dates, interval data, estimation notes and supply reconciliation |
| dq_no_defaults | quantities and comparable use | Collect route-specific energy, air, material yields and reject rates. The sources support process and test selection. They supply no representative quantitative default for this particular route, fabric construction and gate. | Batch data, meter readings, residual evidence and declared sampling coverage |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | dataset | Reject applicability if inputs or finished cloth belong to the service provider, or if route, yarn state, construction or gate is incompatible. Require a signed order and traceable custody and release evidence when verifying this claim. | unsd-cpc3-2025 |
| v_reference | weaving_service | Require a unique service reference of 1 kg of accepted output basis, with positive measured Q and all qualifiers. Fail a denominator based on gross roll weight, scheduled or shipped mass, rejected or test material, or a roll counted again after reinspection. | astm-d5430 |
| v_quality | accepted roll | Verify width, fabric count, areal mass, selvedge/conditioning conventions and actual visual grading against the declared contract. Flag unsupported claims of equivalence or universal acceptance tolerances. | astm-d3775; astm-d3776; astm-d5430 |
| v_closure | material and electricity | Verify each stock, transfer, waste and loss once; check balance residual and independent submeter-to-supply reconciliation against a justified site uncertainty. Check that internal compressed air does not duplicate supply electricity, and confirm linked product models count upstream yarn burdens once. | jrc-textiles-bref-2023; usdoe-compressed-air |
| v_limits | dataset | Review incomplete native identities, material unexplained gaps, inadequately supported allocations, unmatched cohorts or untested comparability. A mechanical gate or an observed fabric transfer alone does not validate the site's measured inventory or confer approval. | |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Use an independently qualified weaving contribution in a linked customer-owned greige fabric model with separately accounted prepared yarn and later operations. |
| allowed_use | The declared single-site, same-route, pre-sized warp, plain-weave cotton and first release gate, with compatible construction, quality, reporting period and energy boundary. |
| excluded_use | Complete woven fabric, cotton or yarn supply, wet finishing, other loom or ownership arrangements, direct comparison with dissimilar fabric or geography, or quantitative defaults for factory estimates. |
| required_metadata | All reference qualifiers, ownership and gate evidence, material linkage, inventory and test method, site and period, WIP and release reconciliation, electricity supply and meter/pressure boundaries. |
| required_quality_disclosure | Report coverage and uncertainty, allocation choices, retained moisture and size, waste fate, unresolved flow identities and checks still requiring review. |
| update_trigger | Change in ownership, yarn or sizing supply, loom or pressure tier, fabric design, acceptance method, gate, material or electricity sourcing, residual outlet or evidence quality. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), pp. 473, 475–476; [subclass detail](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/88212) | Scope and classification inference; Division 88 ownership, fee and classification of the service; adjacent weaving and finishing routes. |
| jrc-textiles-bref-2023 | official_guidance | [European Commission JRC, Textiles Industry BREF, 2023](https://publications.jrc.ec.europa.eu/repository/handle/JRC131874), § 4.3.2.3, pp. 612–613 | Air-jet weaving, preparatory sizing distinction, electrical consumption, compressed air and room humidification. No site-specific performance values are adopted. |
| toyota-air-jet | handbook | [Toyota Industries, weaving machinery technical description](https://www.toyota-industries.com/products/textile/shokki/index.html) and [JAT910 technical catalogue](https://textile-machinery.toyota-industries.com/en/catalog2022/catalog/jat910_e.pdf) | Air insertion distinct from water insertion, shedding, warp beams and weft equipment, take-up and setup characteristics. No catalogue performance values are adopted. |
| usdoe-compressed-air | handbook | [U.S. Department of Energy, Improving Compressed Air System Performance, Third Edition](https://www.energy.gov/sites/prod/files/2016/03/f30/Improving%20Compressed%20Air%20Sourcebook%20version%203.pdf), chapter 10 | Measure electrical energy, delivered air flow and operating pressure; identify non-production leaks and verify volume reference conditions. |
| astm-d3775 | standard | [ASTM D3775-17(2023)](https://store.astm.org/d3775-17r23.html) | Warp ends and filling picks per length. |
| astm-d3776 | standard | [ASTM D3776/D3776M-20(2025)](https://store.astm.org/d3776_d3776m-20r25.html) | Fabric areal mass, test option and the distinction between sample and full-piece measurements. |
| astm-d5430 | standard | [ASTM D5430-26](https://store.astm.org/standards/d5430) | Visual inspection and grading for acceptance with the declared option and purchaser/supplier criteria. |
| niosh-cotton-controls-1980 | official_guidance | [NIOSH, Control Technology Assessment of Raw Cotton Processing Operations, 1980](https://stacks.cdc.gov/view/cdc/241260) | Evidence of air filtration or extraction in surveyed raw-cotton processing facilities including fabric weaving; captured lint and any measured boundary discharge require separate records. |
