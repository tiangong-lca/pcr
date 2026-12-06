---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.knitted-and-crocheted-fabric-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract circular knitting of cotton single-jersey greige fabric

## 1. Scope and Applicability

This PCR covers fee-based circular weft knitting of customer-owned undyed 100% cotton yarn into plain single-jersey greige fabric. The customer retains ownership of the yarn and resulting fabric throughout. The knitter releases an accepted tubular piece or roll at the dry greige gate, before shipment and textile finishing. The reference product is the knitting service. Customer-owned yarn, fabric and any unused yarn returned to the customer are separate physical transfers. A roll, contract, fee or shipment is traceability evidence and does not set the functional unit.

UNSD CPC Version 3.0 subclass 88214 refers to the ownership and service-fee rule of Division 88. The scope is a narrower part of that subclass. It excludes crochet, warp and flat knitting, double jersey and plated or blended constructions. Separately classified operations include textile weaving (88212), textile finishing (88213), made-up textile articles (88215) and knitted or crocheted apparel manufacture (88223). Scouring, bleaching, dyeing, printing, coating, wet relaxation and garment assembly are outside the gate. Sale of fabric manufactured for the knitter's own account is a goods transaction outside Division 88.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.knitted-and-crocheted-fabric-manufacturing-services |
| classification_refs | CPC 3.0 88214, Knitted and crocheted fabric manufacturing services, narrower service scope |
| covered_products | Contract circular weft knitting of customer-owned undyed 100% cotton yarn into plain single-jersey greige fabric |
| excluded_products | Own-account fabric sale, weaving, other knit or crochet routes, finishing, made-up textile articles and apparel manufacture |
| representative_product | One mass-normalized knitting service for inspected and accepted customer-owned cotton single-jersey greige fabric |
| production_route | Dry feeding, needle loop formation on a single-cylinder circular machine, take-down, roll or tube handling, greige inspection and release |
| market_state | Accepted toll knitting service at the dry greige gate, before finishing and outbound transport |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Convert customer-owned undyed 100% cotton yarn to plain single-jersey greige fabric by circular weft knitting |
| How much | 1 kg of accepted net greige fabric as the throughput basis of the service |
| How well | Contract-conforming single-jersey construction, greige width and mass per unit area with the agreed conditioning and measurement procedure, and defects within the agreed grade and limits |
| How long or cycle | One completed knitting and acceptance cycle per uniquely released quantity in the matched cohort |
| reference_flow_link | `knitting_service_output` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract circular weft knitting service for plain cotton single-jersey greige fabric |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Fee-based contract and customer ownership of yarn and fabric; mill, machine group and matched production cohort; undyed 100% cotton yarn lot and yarn count; plain single-jersey stitch construction, machine gauge and actual stitch length; tube or roll form and greige width convention; agreed areal mass, moisture or conditioning basis, defect method and pass limits; dry greige acceptance and handoff point |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | Reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | The service reference is 1 kg of net accepted greige fabric at the recorded acceptance condition. Weigh each accepted piece or roll on a calibrated scale; remove core, wrapping and other tare. Deduplicate release records by accepted roll or piece identifier. |
| `fabric_acceptance_basis` | Greige acceptance and cotton reconciliation | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Record actual greige moisture or the agreed conditioning method. Record areal mass in g/m² and width with a declared laid-flat, circumference or open-width convention for quality acceptance. Never substitute nominal area, roll count or finished width for acceptance mass. Use a common measured moisture and cotton-content basis for any cotton reconciliation. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified customer-owned undyed 100% cotton yarn lot received at the knitting site with a knitting-only order and greige acceptance specification |
| starting_condition_role | Physical yarn enters custody. Its upstream production burden belongs in the customer's wider yarn-to-fabric model as a separate linked input. |
| product_classification_scope | Dry circular plain single-jersey cotton fabric knitting on the customer's physical inputs under CPC 3.0 88214 |
| recursive_input_rule | Link customer yarn to its material origin separately. If a lot is returned for correction, link previous completed service records only where actually carried forward, with the current operation modelled incrementally. |
| upstream_dataset_requirement | Use compatible upstream textile-yarn data in a whole-fabric study and actual suppliers or grid and treatment datasets for included service inputs and waste treatment. |
| disclosure | Document the entry and release gates, physical quantities and ownership, meter limits, shared auxiliaries, oil chemistry, residual destinations and any excluded upstream and downstream activities. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_scope` | Contract and release | Verify a fee-based knitting order and customer ownership at receipt and release. Start at receipt of identified cones, and stop at documented acceptance and availability for customer handoff before finishing and outbound transport. Exclude yarn spinning and upstream yarn supply burdens from the service factor. | `unsd-cpc-3-2025`; `jrc-textiles-bref-2023` |
| `boundary_knit` | Knitting and support operations | Include yarn staging, threading and setup, circular knitting, take-down, in-scope slitting or clips actually generated during roll preparation, inspection, directly related housekeeping and line support, attributable standby and setup, and incremental correction before first acceptance. Include physical use of electricity, lubricant, replaced working needles and applicable auxiliary streams. Separate any wet finishing, transport packaging and non-knitting operations. | `jrc-textiles-bref-2023`; `sitotaw-single-jersey-2017`; `astm-d5430-2026` |
| `boundary_residual` | Residual outputs and environmental exchanges | Retain separate destinations for returned yarn, fabric clips, rejected greige, sweepings or captured lint, used needles and spent oil. Audit actual auxiliary, packaging or release flows already inside the defined gate and create atomic cards for additional material exchanges, including verifiable direct air releases where applicable. Captured material follows the documented waste or return route. | `jrc-textiles-bref-2023`; `ilcd-lca-guide-2010` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `circular_knitting` | Contract greige circular knitting and release | required | Matching yarn, order, dry single-jersey equipment, and documented greige release | Receive and return customer material, knit by forming and drawing needle loops, take down the fabric, inspect and release the accepted service | 1 kg of service throughput, based on accepted net greige fabric |

### Process: Contract greige circular knitting and release (`circular_knitting`)

#### Inputs

##### Product flows

###### Customer-owned undyed cotton yarn at receipt (`customer_yarn_in`)

Customer material enters mill custody for processing.

- Selected flow: Customer-owned undyed cotton yarn at receipt
- Flow property / unit: Mass / kg
- Amount rule: Use the net accepted inbound yarn mass by lot, excluding cones and wrap. Keep receipt and stock transfers separate from the cost and production burden of the yarn.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`

###### Grid electricity delivered to the knitting site (`electricity`)

Purchased grid electricity powers knitting, inspection and support within the gate.

- Selected flow: Grid electricity delivered to the knitting site
- Flow property / unit: Energy / kWh
- Amount rule: Use attributable metered grid kWh for the machine and its supporting work. Record electricity supply geography and voltage, and distinguish separately generated supply where applicable.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-textiles-bref-2023`

###### Ester-based knitting needle oil (`ester_needle_oil`)

An ester formulation enters as an auxiliary where specified for the knitting machine.

- Selected flow: Ester-based knitting needle oil
- Flow property / unit: Mass / kg
- Amount rule: Record only the ester-based formulation actually issued and consumed. Match the safety data sheet and batch; determine consumption from stock and issue records, and keep any carryover in fabric distinct from oil collected as waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-textiles-bref-2023`

###### Mineral-oil-based knitting needle oil (`mineral_needle_oil`)

A mineral-oil formulation enters as an auxiliary where used on knitting needles and working parts.

- Selected flow: Mineral-oil-based knitting needle oil
- Flow property / unit: Mass / kg
- Amount rule: Record only the mineral-oil-based formulation actually issued and consumed. Use actual stock and issue records and separate any formulations actually consumed.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-textiles-bref-2023`

###### Steel circular-knitting latch needle (`steel_latch_needle`)

Steel latch needles are consumable working parts when replaced within the service boundary.

- Selected flow: Steel circular-knitting latch needle
- Flow property / unit: Number of items / Item(s)
- Amount rule: If replaced, count issued working needles by model and deduct unused returns. Keep replacements separate from equipment capital goods and tie the counts to the actual machine and intervention.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `sitotaw-single-jersey-2017`

#### Outputs

##### Product flows

###### Contract circular weft knitting service for plain cotton single-jersey greige fabric (`knitting_service_output`)

This reference exchange represents conversion work contracted by the customer and released at acceptance. Use accepted net fabric mass to quantify the service and record the physical fabric transfer separately.

- Selected flow: Contract circular weft knitting service for plain cotton single-jersey greige fabric
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`

###### Accepted customer-owned cotton single-jersey greige fabric (`accepted_greige_transfer`)

The accepted fabric remains customer property as it leaves mill custody.

- Selected flow: Accepted customer-owned cotton single-jersey greige fabric
- Flow property / unit: Mass / kg
- Amount rule: Record the net physical mass handed back or released for handoff. Reconcile it to the same accepted release events used for the service. This is a custody transfer and receives no separate share of service burdens.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`; `astm-d5430-2026`

###### Unused customer-owned undyed cotton yarn (`unused_customer_yarn_return`)

Reusable yarn may leave mill custody without entering the knitted fabric.

- Selected flow: Unused customer-owned undyed cotton yarn
- Flow property / unit: Mass / kg
- Amount rule: If returned unused, weigh the net yarn by original lot and record return authorization and destination. Retained usable yarn belongs in closing stock until returned or issued.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`

##### Waste flows

###### Discarded cotton yarn tails from knitting (`yarn_end_waste`)

The knitter may generate segregated yarn waste during threading and stops.

- Selected flow: Discarded cotton yarn tails from knitting
- Flow property / unit: Mass / kg
- Amount rule: If discarded, weigh segregated yarn tails from threading or breaks and record the receiver. Recoverable unused cones stay in the yarn custody ledger.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-textiles-bref-2023`

###### Cotton single-jersey greige fabric clips (`greige_clip_waste`)

Fabric removed during dry roll preparation or quality sorting can leave for treatment.

- Selected flow: Cotton single-jersey greige fabric clips
- Flow property / unit: Mass / kg
- Amount rule: Record actual separated clips from cutting out defects or from dry in-scope preparation. Weigh clips as generated and identify the origin roll or run.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `astm-d5430-2026`

###### Discarded rejected cotton single-jersey greige fabric (`rejected_greige_waste`)

Fabric rejected against the greige specification can leave the site as documented waste.

- Selected flow: Discarded rejected cotton single-jersey greige fabric
- Flow property / unit: Mass / kg
- Amount rule: Record rejected fabric committed to waste by final disposition, excluding clips already recorded separately. Track temporary holds as work in process and a documented non-waste return as a separate product transfer.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `astm-d5430-2026`

###### Captured cotton knitting lint (`captured_cotton_lint`)

Lint retained by extraction or collected during line cleaning is a physical residue.

- Selected flow: Captured cotton knitting lint
- Flow property / unit: Mass / kg
- Amount rule: Where separately captured and consigned, record the weighed lint and receiving route. Exclude packaging tare and keep any measured release to outdoor air separate.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-textiles-bref-2023`

###### Discarded steel circular-knitting latch needle (`spent_steel_latch_needle`)

Used steel latch needles removed during service are tracked as a distinct discard.

- Selected flow: Discarded steel circular-knitting latch needle
- Flow property / unit: Number of items / Item(s)
- Amount rule: Track removed steel needles by model and service event and reconcile sent, retained and missing pieces. Weigh the segregated scrap if the receiver uses a mass-based treatment dataset.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `sitotaw-single-jersey-2017`

###### Spent knitting needle oil collected separately (`spent_needle_oil`)

Oil actually removed and collected is a distinct residue of machine lubrication.

- Selected flow: Spent knitting needle oil collected separately
- Flow property / unit: Mass / kg
- Amount rule: If collected separately, weigh the removed oil and retain formulation, receiver and treatment evidence. Never calculate it from all oil issued because oil may remain in equipment or on fabric.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-textiles-bref-2023`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct` | Specific orders, runs and residuals | Subdivide by line, order or meter where practical and assign direct inputs and residuals to the jobs that caused them. Keep setup, stops, quality rejects and pre-release rework with the responsible order or documented production campaign. | `ilcd-lca-guide-2010` |
| `allocate_shared` | Shared shop electricity and support | Use a documented causal driver for each shared stream after separating other production. For shared electricity prefer submetering or measured machine-state power times matching state hours. Make driver intervals exclusive and reconcile all assigned and unassigned differences to the parent meter. A simple accepted-mass share requires evidence that the shared stream scales with conforming output under the same route and conditions. Never allocate by fee, fabric market price or installed motor rating alone. | `ilcd-lca-guide-2010`; `jrc-textiles-bref-2023` |
| `allocate_custody` | Yarn, greige fabric and residual destinations | Customer-owned transfers and unused yarn returns carry custody quantities. Assign all knitting burdens to the accepted service unless there is an independently demonstrated additional functional output. Segregate waste even when recycled. If a residual has documented product status and a distinct function, disclose the destination and review multifunctionality separately before claiming any allocation or credit. | `unsd-cpc-3-2025`; `ilcd-lca-guide-2010` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Choose a record window, site, and comparable machine and order family. Define the cohort by distinct originating orders and runs and follow each through final acceptance, return, rejection or disposal rather than using the same calendar dates as a proxy for matching. Follow dispositions and utility intervals that extend beyond the nominal window. Preserve starting and ending stock and work-in-process for the custody reconciliation. Hold unresolved cohorts apart from a reported factor and disclose their masses, activity and the reason for the hold. All associated failed attempts and pre-release rework belong to their originating jobs. For an accepted piece reworked before handoff, count the final release once and include every actual processing pass.

### Data Collection Protocols

The following are standalone site records for matching orders, measuring activity and checking evidence. They can be collected while the corresponding dataset exchange identities are being verified.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_and_yarn_ledger` | `circular_knitting` | Ownership and yarn custody | Contract and stock ledger | contract and order ID; owner; yarn batch and count; receipt, issue and return IDs; scale/tare; opening and closing stock; work-in-process | Confirm ownership and map each weighed receipt, issue, return and stock entry to the work order. Reconcile internal moves without counting them as gate exchanges. | kg | Each movement and cohort close | All assigned orders from receipt through final disposition | Knitting mill and its in-scope stockrooms | per 1 kg reference flow | Signed terms, warehouse records, scale calibration and traceable tare |
| `cp_production_and_release_ledger` | `circular_knitting` | Production cohort, quality and service denominator | Run log and greige release record | order, machine and yarn lot; gauge and stitch length; start, stop and rework; roll or piece ID; gross and tare; width convention, measured width, g/m², conditioning, defect type and grade; decision and authorizer | Join operations to inspection by roll or piece ID. Weigh net conforming fabric, retain first accepted gate release and track later administrative or reinspection entries against it. Verify an actual release and applicable order limits for each reported quantity. | kg | Each run and acceptance event | Complete matched cohort | Machines, take-down and greige inspection | per 1 kg reference flow | Calibrated scales, current inspection agreement, roll tickets and signed acceptance |
| `cp_energy_meter_ledger` | `circular_knitting` | Energy and shared support | Meter and machine-state log | meter ID; source; voltage; interval start and stop readings; meter multiplier; machine, order and state hours; auxiliary equipment and shared driver | Meter machine electricity with attributable ancillary loads, including take-down, inspection, lint extraction and applicable compressed air or humidification. Map actual intervals to jobs and reconcile with site totals. Do not add energy measured at both the branch and parent meter. | kWh | Each run or meter interval and cohort close | All matched intervals including setup and rework | Machine cell, identified auxiliary systems and parent meter | per 1 kg reference flow | Meter calibration, exports, driver measurements and reconciliation |
| `cp_oil_and_needle_ledger` | `circular_knitting` | Lubrication and needle replacements | Stock, safety data and maintenance records | machine, run, oil product, batch, safety data sheet, issue and stock amounts, density and temperature if needed, unused returns; needle model, actual replacements, count and disposal IDs | Reconcile attributable oil use by formulation using stores and machine records. Use measured mass or the actual formulation density at the recorded conditions for volume conversion. Count needles from maintenance records, distinguishing installed, removed and returned unused. | kg; Item(s) | Each issue or intervention and cohort close | Machine charges and interventions attributable to the cohort | Stores and included knitting equipment | per 1 kg reference flow | Stock and issue sheets, current safety data sheet, instrument and maintenance logs |
| `cp_residual_ledger` | `circular_knitting` | Segregated residuals and their destinations | Nonconformance, waste or return records | order, roll or run ID; residual type; net mass or needle count; dates; container; stock changes; waste classification; destination and receipt | Identify actual yarn ends, removed fabric clips, rejected fabric, captured lint, spent needles and collected oil separately. Record custody returns separately from wastes and track material kept on site through final disposition. | kg; Item(s) | Each event and shipment; reconcile at cohort close | From initial defect or generation to final release or consignment | Included knitting area, inspection station and segregated stores | per 1 kg reference flow | Roll inspection and waste tickets, receiving records and inventory reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `accepted_net_fabric` | Matching customer-owned fabric releases | Sum the net mass of individually accepted unique pieces or rolls in the fully matched cohort. Net mass is gross mass less measured tare. Use the specified acceptance condition and exclude unreleased or rejected quantities. Only a strictly positive total can define service intensity. | Calibrated gross and tare weights; released roll or piece IDs; acceptance and conditioning records | Accepted net fabric mass in kg for the cohort | `astm-d5430-2026` |
| `intensity_per_reference` | Applicable exchanges | Divide each eligible cohort-total quantity by the same cohort's accepted net fabric mass in kg. Preserve the physical numerator unit and identify any actual shared-load assignment, unused return, inventory adjustment or applicable conversion separately. An accepted net mass of 1 kg represents 1 kg of service throughput. | Cohort-level attributed quantities; accepted net fabric mass in kg | Exchange quantity per 1 kg reference flow | `ilcd-lca-guide-2010` |
| `reconcile_cotton` | Cotton physical transfers and stocks | Compare opening cotton stock and work in process plus external cotton receipts with closing stock and work in process plus accepted physical fabric, yarn and fabric returns, and separately measured losses. Use comparable measured moisture and cotton-content bases. Correct for measured non-cotton additions such as transferred lubricant where material. Disclose any remaining uncertainty and measured balance difference. Never infer a waste or emission from an unexplained difference. | Owner lot stock, receipt and return records; net greige release; clips, rejects and lint records; moisture and composition or oil evidence | Cotton mass reconciliation and measurement uncertainty | `jrc-textiles-bref-2023`; `ilcd-lca-guide-2010` |
| `energy_reporting_basis` | Electricity reporting | Sum meter interval differences after applying recorded multipliers and non-overlapping allocations. Keep measured kWh and convert to MJ only when needed by multiplying kWh by 3.6. Keep on-site generation, purchased electricity and their inputs separately traced when applicable. | Meter logs, supply and allocation evidence, native energy unit conversion | Attributed electricity per 1 kg reference flow | `ilcd-lca-guide-2010` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_customer_gate` | Contract and acceptance | Link receiving, production, quality and handoff records to actual yarn batches and unique fabric pieces. Declare measurement condition, width convention, agreed grade and release rule. Inline defect detection supplements the release record. | Contract, yarn lot ledger, run record, measured greige specification and signed acceptance |
| `dq_no_unmatched_totals` | Cohort totals | Disclose the date range, originating orders, included machines, spillover intervals, rework attribution, shared-load calculation, completeness and evidence gaps. Investigate discrepancies against documented instruments, stocks and non-cotton additions. | Data join, checks against meter and custody registers, incident or correction records |
| `dq_site_values` | Production and technical quantities | Measure actual site quantities. Published examples of knitting settings and lubricant carryover lack the matched contract and gate conditions for this service and do not set its defaults or ranges. Record missing applicable observations as unavailable and justify documented absences. | Measurements with uncertainty, site maintenance and inventory records, declared exceptions |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope_and_gate` | Reference and scope | Require evidence of the customer-owned yarn and fabric and a fee-based contract, plain circular cotton single-jersey construction and written dry greige release criteria. Reject own-account fabric, wet finishing and any lot lacking a documented in-scope accepted release. | `unsd-cpc-3-2025`; `sitotaw-single-jersey-2017`; `astm-d5430-2026` |
| `validate_service_and_transfer` | Reference quantity and custody | Confirm exactly one service reference at 1 kg with the native Mass property and compatible kg unit group once the service flow is verified. Confirm fabric appears separately as a physical transfer and that neither gross shipment mass nor service value determines the denominator. Reject substitution of a greige fabric goods flow for the service. | `unsd-cpc-3-2025` |
| `validate_cohort_and_rework` | Normalized inventory | Verify positive accepted mass, scale and tare, roll-level unique release and the matched order and run ids for every numerator. Retain rejected mass, opening and closing balances, and rework energy without counting a roll or rerun twice. Investigate a balance discrepancy beyond the disclosed measurement uncertainty. | `jrc-textiles-bref-2023`; `ilcd-lca-guide-2010` |
| `validate_source_and_residual` | Dataset exchange coverage | Require a specific flow type, compatible verified identity and appropriate actual evidence for each applicable exchange before dataset finalization. Flag unresolved or unmeasured applicable flows as incomplete. Check the reported fate of known waste and returns and verify that captured materials and parent/submeter overlaps do not inflate emissions or energy. | `jrc-textiles-bref-2023`; `ilcd-lca-guide-2010` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground unit process dataset for the cotton single-jersey knitting service at the dry greige gate |
| downstream_use | Add the knitting service once and link customer yarn production and any finishing separately when modelling a complete fabric product |
| allowed_use | An identified customer-owned undyed cotton lot, plain circular single-jersey specification, comparable machine and utility context, and matching greige handoff |
| excluded_use | Fabric goods sale; other compositions and knit constructions; weaving; wet processing; finished fabric and garment modelling without separately modelled stages |
| required_metadata | PCR ID; service flow binding; fee and custody context; site and period; yarn and roll lots; machine gauge and stitch length; greige mass, width, conditioning and defect grade; acceptance point; related model links |
| required_quality_disclosure | Meter and scale limits, matched cohort and accepted net output, applicable flow coverage, waste and return destinations, shared loads, moisture and balance uncertainty, identity and data gaps |
| update_trigger | Changed contract ownership, yarn or construction, machine group, lubricant, utility geography, gate or inspection limits, residual treatment, flow identity or inventory reconciliation |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc-3-2025` | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 475–476. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Division 88 ownership and service-fee rule, subclass 88214 and neighbouring services |
| `jrc-textiles-bref-2023` | official_guidance | European Commission JRC, Best Available Techniques Reference Document for the Textiles Industry, JRC131874, 2023, §§ 2.5.2.2 and 4.3.1.1.2. https://doi.org/10.2760/355887 | Mechanical knitting, needle lubrication, oil chemistry and carryover, and separation from textile pretreatment |
| `sitotaw-single-jersey-2017` | literature | D. B. Sitotaw and B. F. Adamu, Tensile Properties of Single Jersey and 1×1 Rib Knitted Fabrics Made from 100% Cotton and Cotton/Lycra Yarns, 2017, § 2 and Tables 2–3. https://doi.org/10.1155/2017/4310782 | Primary trial of cotton yarn and the circular single-jersey configuration, with actual machine gauge, needles and loop length |
| `astm-d5430-2026` | standard | ASTM D5430-26, Standard Test Methods for Visually Inspecting and Grading Fabrics, scope and significance. https://doi.org/10.1520/D5430-26 | Agreed visual grading procedure for acceptance of individual rolls or shipments and consistency of the grading option |
| `ilcd-lca-guide-2010` | official_guidance | European Commission JRC, ILCD Handbook, General Guide for LCA, Detailed Guidance, 2010, §§ 7.9.2–7.9.3. https://publications.jrc.ec.europa.eu/repository/handle/JRC48157 | Subdivision, assignment by physical causality, allocation and traceable inventory |
