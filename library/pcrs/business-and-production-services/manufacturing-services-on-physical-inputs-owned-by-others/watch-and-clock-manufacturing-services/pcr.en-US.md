---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.watch-and-clock-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# First assembly of a customer-owned mechanical wristwatch

## 1. Scope and Applicability

This method covers paid first assembly at one workshop of a new conventional hand-wound or automatic analog wristwatch. The customer owns a compatible, never-used mechanical movement, case and all principal complementary parts before assembly. The workshop builds the first complete watch for the customer, performs the agreed functional release checks and hands it back with documented acceptance. Title stays with the customer during assembly and through release.

UNSD CPC 3.0 subclass 88746, Watch and clock manufacturing services, refers to the Division 88 general note on outsourced manufacturing using inputs owned by another unit. That note assigns service value to the fee for the work and leaves ownership of the manufactured output with the customer in this route. First mechanical wristwatch assembly is a narrower route within 88746. CPC 48410, 48440 and 48490 describe physical watches, movements and other parts. CPC 87220 includes repair and alteration of existing watches, including the distinct workshop route for restoring a stopped analog quartz watch by battery replacement. [Sources: `unsd-cpc3-88746`, `unsd-cpc3-division88`, `unsd-cpc3-watch-goods`, `unsd-cpc3-87220`]

Lucius Atelier advertises paid bench assembly with customer-provided case and movement and describes case fitting, alignment and bench checks. Its FAQ lists the assembly fee separately and also offers parts alongside assembly. WEEZMODS lists a paid full-assembly service separately from the compatible component purchases. These offers support the commercial and process distinction. Actual work orders, ownership and acceptance records establish eligibility for an individual build. Exclude inseparable parts-and-assembly sales. A separately itemized parts purchase from the workshop qualifies only with independently effective evidence that the customer acquired the eligible parts before any assembly and kept title to the work in progress and finished watch. Separate prices alone are insufficient. [Sources: `lucius-watch-assembly`, `lucius-assembly-faq`, `weezmods-full-assembly`]

Exclude parts manufacture, sale or sourcing alone, part-only fitting, design-only work, own-account manufacture, and alteration, recasing or repair of any already assembled watch, whether new, used, running or stopped. Exclude clocks, jewelry, quartz and electronic watches, specialist dive or chronometer certification, and work outside the documented assembly scope.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.watch-and-clock-manufacturing-services |
| classification_refs | CPC 3.0 88746 (narrower) |
| covered_products | Paid workshop first assembly of one conventional mechanical wristwatch from the owner's compatible new movement, case and principal complementary parts |
| excluded_products | Own-account goods manufacture and sales, stand-alone parts and fitting work, prior-watch modification and repair, clocks, electronic and quartz watches, standalone certification |
| representative_product | One first-assembly service accepted on release of a complete working mechanical wristwatch to its owner |
| production_route | Verified parts and title at intake → fitting and casing → documented release checks → accepted handback to the owner and tracked residuals |
| market_state | Separately chargeable first assembly completed and accepted, with the client's finished property handed back |

## 3. Reference Flow

### Functional Unit

| Field | Value |
| --- | --- |
| What | First workshop assembly of a customer-owned conventional mechanical wristwatch from new compatible principal parts |
| How much | One qualifying completed paid assembly service for one newly assembled watch |
| How well | Verify part and configuration match, case closure, clear hand travel, winding and setting, and secure fitting of the specified strap or bracelet, and sustained running or measured rate under the applicable documented manufacturer procedure or pre-agreed technically justified release criteria. Record instrument or comparison reference, winding state, observation duration and applicable positions, results, release decision and accepted handback. |
| How long or cycle | One build from verified workshop intake through first documented accepted release, with attributable residuals tracked through first recorded transfer or evidenced closing holding |
| reference_flow_link | `accepted_first_assembly` |

### Reference Flow Definition

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted first assembly service for a mechanical wristwatch |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Workshop and observation dates, unique build key and protected owner linkage, model or caliber and configuration, principal part identifiers and unused condition, title before processing and through release, separate assembly charge and payment evidence, check method and conditions, results and acceptance, same-owner release record, cohort outcomes, incremental consumables, electricity coverage and residual fate |

Use a protected build identifier linked to the part list, work order, check sheet and receipt. A durable workshop tag may join these records when the finished watch lacks a usable serial. TMI's technical guide illustrates why hand fitting and measured rate depend on the movement and prescribed measurement conditions. Horologic's new-build guide illustrates case and wrist attachment fitting and final functional checks. Use the applicable model and agreed release procedure. A bench check supports the documented conditions only. [Sources: `tmi-nh3-guide`, `horologic-new-watch-build`]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_accepted_build` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one service per unique eligible build with documented passed checks, separately paid assembly and acceptance on release to the same owner or the owner's authorized recipient. Count it once across linked tickets and repetitions. |
| `measure_parts_and_residuals` | customer-owned parts, bench consumables and waste | Number of items for parts, mass for consumables and residuals | item, kg | Reconcile discrete counts by identified part and lot. Measure consumables and residuals using tared net mass, converting g to kg by dividing by 1,000. Derive mass from item count only using measured net mass per unit matched to part, lot and material. Keep item and material-mass balances distinct for cut pieces. |
| `measure_bench_power` | bench_electricity | Energy | kWh | Read attributable kWh directly or divide measured average active power in W multiplied by elapsed operating minutes by 60,000 for each device and mode. Use kWh × 3.6 for a compatible provider requiring MJ. Keep interval and meter evidence and account for overlapping loads once. |
| `record_release_checks` | accepted_first_assembly | Elapsed time and recorded check result | s | Retain actual duration in seconds or reconstruct it from start and end. Record the method, applicable rate or running criterion and its original result unit, relevant winding state and positions, instrument or comparison reference and technician decision. No category-wide numerical release threshold is assigned. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One new, purpose-matched set of never-used customer-owned parts is identified at the workshop intake, including the mechanical movement, case and principal complements. Ownership, condition, the absence of a prior assembled watch and the separately paid work scope are evidenced before work. |
| starting_condition_role | foreground_start |
| product_classification_scope | First workshop assembly of a new conventional mechanical wristwatch on customer-owned principal parts through documented first working release to that customer |
| recursive_input_rule | Owner parts are custody and consumption records. Record installed parts and incremental failed-part consumption. In the workshop service profile the customer-side assembly model links those owner-part production burdens once using the reconciled amounts. Link actual shop consumables, packing and power when in scope. Require documented execution and checks at the selected workshop. |
| upstream_dataset_requirement | Match linked providers to site electricity, attributable shop consumables and packaging and any included supply or residue routes. For a combined watch model, use compatible part providers and account for each retained part and permanently consumed eligible replacement or trial part once, at documented condition and scope. |
| disclosure | Declare facility and dates, product configuration and eligible ownership evidence, documented check and acceptance scope, electricity and measured coverage, cohort disposition, care of owner parts and residual custody, linked background boundaries and any separate capital treatment. |

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| `first_build_gate` | watch_first_assembly | Begin at documented parts intake. Include inspection, verified fit and alignment, dial and hand fitting, seating and casing, crown and closure, wrist attachment, authorized finishing and functional checks, in-scope retries before release, and accepted handback. Evidence must tie the separate assembly payment, title and first finished working release to the same build. | unsd-cpc3-88746, unsd-cpc3-division88, lucius-watch-assembly, weezmods-full-assembly, horologic-new-watch-build |
| `release_scope` | watch_first_assembly | Record the applicable model or approved release procedure before checks. Include an incidental dry seal check only when required by the agreed scope, compatible, documented and measured. Record equipment, parameters, outcome and power and distinguish those builds from the timekeeping-only stratum. Exclude separate testing and certification. Record any other selected authorized functional check against the same build and procedure. | lucius-watch-assembly, tmi-nh3-guide, witschi-dry-seal-test |
| `customer_custody_boundary` | watch_first_assembly | Keep customer component transfers and finished-watch custody distinct from the service output. The workshop service profile covers gate-to-gate execution plus disclosed linked workshop inputs and residual processes. Retain owner part consumption data for the buyer's model, which links component production once. Exclude customer travel, owner parts and watch freight before intake and after handback, use, future repair and end-of-life. Disclose capital treatment and whether any separate shop packaging and inbound supply transport are covered. | unsd-cpc3-division88, unsd-cpc3-watch-goods, ghg-product-standard |
| `residual_custody_boundary` | watch_first_assembly | Record unused reusable returns, other non-waste reject returns, documented actual waste transfers, and evidenced controlled closing holdings as distinct custody outcomes. Count an irreversibly unusable part as a permanent loss even when returned to the owner. A returned part with unresolved condition remains a coverage gap until its status is established. Include on-site segregation to first transfer or closing holding. Verify material and owner authorization for disposal. First receipt establishes transfer only. A treatment claim requires verified treatment evidence. | unsd-cpc3-division88, ghg-product-standard |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| watch_first_assembly | First bench assembly, functional checks and accepted handback | required | Single-workshop cohort matched to authorized orders, unused customer-owned parts, check records and terminal build outcomes | foreground_production | per reference flow |

### Process: First bench assembly, functional checks and accepted handback (`watch_first_assembly`)

Keep gross custody in the parts ledger. Quantify each separately supplied part at its real issued configuration, including an independently issued crystal, caseback, seal, spring bar or retaining ring when present. For a packaged set with one linked provider, keep the individual counts in the ledger and link the supplier set once. Record other observed consumables such as specific cleaning material, packaging or non-grid power, each as its own identified exchange with actual unit and measurement. Record a material release to air, water or soil only if direct evidence identifies the released substance and medium and establishes its amount. Record uncovered exchanges explicitly.

#### Inputs

##### Product flows

###### New customer-owned mechanical wristwatch movement (`customer_movement`)

Identify the manufacturer and caliber, winding type and part or lot identifier. Record compatibility and unused condition at intake and track any replacement under the same build key.

- Selected flow: New customer-owned mechanical wristwatch movement
- Flow property / unit: Number of items / item
- Amount rule: Count net movement units installed or irreversibly consumed by eligible terminal jobs.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `lucius-watch-assembly`, `tmi-nh3-guide`

###### New customer-owned wristwatch case subassembly (`customer_case`)

Identify the case and note which components, such as the crystal or bezel, arrived already installed. Model each separately issued part distinctly and avoid overlapping the case supplier boundary.

- Selected flow: New customer-owned wristwatch case subassembly
- Flow property / unit: Number of items / item
- Amount rule: Count net case subassemblies installed or irreversibly consumed by eligible terminal jobs.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `lucius-watch-assembly`, `weezmods-full-assembly`

###### New customer-owned wristwatch dial (`customer_dial`)

Verify fit of the dial to the actual movement and case. Track the original dial and replacements by part or lot.

- Selected flow: New customer-owned wristwatch dial
- Flow property / unit: Number of items / item
- Amount rule: Count net dials installed or irreversibly consumed by eligible terminal jobs.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `weezmods-full-assembly`, `tmi-nh3-guide`

###### New customer-owned mechanical watch hour hand (`customer_hour_hand`)

Distinguish the hour hand from the minute hand and any other display hand in the fitting and fate ledger.

- Selected flow: New customer-owned mechanical watch hour hand
- Flow property / unit: Number of items / item
- Amount rule: Count net hour hands installed or irreversibly consumed by eligible terminal jobs.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `weezmods-full-assembly`, `tmi-nh3-guide`

###### New customer-owned mechanical watch minute hand (`customer_minute_hand`)

Distinguish the minute hand from other hands and reconcile any hand damaged during installation.

- Selected flow: New customer-owned mechanical watch minute hand
- Flow property / unit: Number of items / item
- Amount rule: Count net minute hands installed or irreversibly consumed by eligible terminal jobs.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `weezmods-full-assembly`, `tmi-nh3-guide`

###### New customer-owned mechanical watch seconds hand (`customer_seconds_hand`)

Use where required by the accepted configuration. Verify whether the seconds hand was issued independently or already included in a linked supplier set.

- Selected flow: New customer-owned mechanical watch seconds hand
- Flow property / unit: Number of items / item
- Amount rule: Count net seconds hands installed or irreversibly consumed by eligible terminal jobs.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `weezmods-full-assembly`, `tmi-nh3-guide`

###### New customer-owned winding stem (`customer_winding_stem`)

Use for a separately issued new stem. If trimming is required by the documented build, keep the installed stem count and record the removed mass separately without issuing another stem.

- Selected flow: New customer-owned winding stem
- Flow property / unit: Number of items / item
- Amount rule: Count net winding stems installed or irreversibly consumed by eligible terminal jobs.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `lucius-watch-assembly`, `tmi-nh3-guide`, `handson-stem-fitting`

###### New customer-owned winding crown (`customer_crown`)

Use for a separately issued crown. Identify the actual part and its compatibility with the case and stem.

- Selected flow: New customer-owned winding crown
- Flow property / unit: Number of items / item
- Amount rule: Count net winding crowns installed or irreversibly consumed by eligible terminal jobs.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `lucius-watch-assembly`, `weezmods-full-assembly`

###### New customer-owned wristwatch strap (`customer_strap`)

Use for the specified strap when supplied for the accepted build. Record actual material and part identity, and count separately issued spring bars or fastening pieces independently.

- Selected flow: New customer-owned wristwatch strap
- Flow property / unit: Number of items / item
- Amount rule: Count net units installed or irreversibly consumed by eligible terminal jobs.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `weezmods-full-assembly`, `horologic-new-watch-build`

###### New customer-owned wristwatch bracelet (`customer_bracelet`)

Use for the specified bracelet when supplied for the accepted build. Record actual material. Track usable extra links in custody and record any material discarded during fitting.

- Selected flow: New customer-owned wristwatch bracelet
- Flow property / unit: Number of items / item
- Amount rule: Count net units installed or irreversibly consumed by eligible terminal jobs.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `weezmods-full-assembly`, `horologic-new-watch-build`

###### Silicone-based wristwatch case gasket grease (`bench_seal_grease`)

Use this card when the authorized first-assembly bench actually applies a verified silicone-based grease to the wristwatch case gasket specified for the job. Verify the product grade, batch, silicone base and whole formulation from actual supplier or lot records and match it to the closure specification. Record the grease as supplied. Integral gasket material and movement lubricant remain distinct. Keep grease already present on a supplied gasket or closure subassembly within that supplier boundary. Use a separate formulation identity for any differently formulated grease actually applied.

- Selected flow: Silicone-based wristwatch case gasket grease
- Flow property / unit: Mass / kg
- Amount rule: Divide the measured fresh net silicone-based case gasket grease in kg attributed to the closed cohort by its positive count of first accepted assemblies.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_seal_grease`
- Sources: `lucius-case-seal-material`, `moebius-silicone-grease-8513`

###### Attributable workshop grid electricity (`bench_electricity`)

Include observed powered building, bench lighting and authorized check loads and repeats within the site boundary. Separate directly measured load from any then-remaining shared meter load.

- Selected flow: Attributable workshop grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum measured or measured-power-derived direct kWh and supported shared kWh once for the closed cohort.
- Value mode: Calculated from foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard`

#### Outputs

##### Product flows

###### Accepted first assembly service for a mechanical wristwatch (`accepted_first_assembly`)

The output is a chargeable completed service for one accepted build. Record transfer of the finished customer property in the custody ledger under the same build key.

- Selected flow: Accepted first assembly service for a mechanical wristwatch
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-88746`, `lucius-watch-assembly`, `weezmods-full-assembly`

##### Waste flows

###### Waste steel winding-stem offcut (`waste_steel_stem_offcut`)

Use only for a documented steel stem offcut discarded to an observed waste route. Retain owner authorization and identify the actual receiver or controlled closing holding. Model other materials and dispositions separately.

- Selected flow: Waste steel winding-stem offcut
- Flow property / unit: Mass / kg
- Amount rule: Use tared net mass of attributable steel stem offcuts transferred or held in closing waste stock.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `handson-stem-fitting`, `ghg-product-standard`

Record other irreversibly discarded parts, consumables, packaging and machining remnants in material- and route-specific exchanges when observed. Returns of usable material and customer property stay in the custody ledger. Measure and record residue kept at the gate without asserting onward treatment.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_closed_cohort` | watch_first_assembly | Apply these rules to the same site and agreed check stratum for every numerator and denominator. Follow all eligible attempts to terminal disposition and carry all open work in progress with its burden into the next matched cohort. | ghg-product-standard |
| `assign_direct_assembly` | watch_first_assembly | Assign directly measured parts use, materials, electricity and waste to their build including repeats and terminal eligible failures. Separate declined, unauthorized or out-of-route work and its burdens. A failed or non-accepted project yields zero accepted units. Close failures in the eligible stratum with their attributable burdens retained in the numerator. | ghg-product-standard |
| `allocate_measured_shared_power` | bench_electricity | Subdivide first. For any nonnegative shared residual, use logged energized minutes from all served jobs and modes only when measured loads establish comparable intensity. Otherwise submeter or use measured mode-specific power and time as a physical driver. Retain the direct subtotal, shared denominator, excluded loads and reconciliation against the meter. Where coverage or causal allocation fails, record a gap and withhold representative reuse. | ghg-product-standard |
| `avoid_watch_cooutput_credit` | watch_first_assembly | Supply one service reference. Deliver the assembled owner property and returned parts under custody records. Assign actual scrap burdens under the documented receiving route and keep any verified material recovery modelling explicit. This profile grants zero substitution or revenue credit for scrap and zero scrap or owner-property contribution to the reference count. Segregate a separately marketed output outside this workshop profile. | unsd-cpc3-division88, ghg-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_build_gate | watch_first_assembly | eligibility and service output | authorized work order, title and release ledger | Build key, protected owner key, order and charge, receipt or settled invoice, part identity and condition, intake time, terminal outcome, first release time and acceptance | Join signed intake and ownership evidence with build, checks and separately settled assembly payment. Verify recipient authorization and closure of each eligible job. | item | Each order at intake and disposition | Full history of each terminal eligible build in the cohort, with open balances carried | Selected workshop and documented check stratum | Count unique passed and accepted paid first builds only. Track terminal failures and carry open work separately. | Signed intake, title record, technician release, accepted receipt and payment match |
| cp_parts_custody | watch_first_assembly | component custody and net consumption | component bill, part issue and fate ledger | Build key, part and lot, owner, unused condition, opening holding, receipts, issues, installed parts, retry removals, usable returns, non-waste reject transfers, permanent losses, closing holding | Log each custody and installation change. Reconcile physical count at closure by unique part or lot. Record any linked provider boundary for supplied subassemblies or sets. | item | Every intake, issue, retry, transfer and stock close | Same eligible build history and reconciled closing interval | Identified workshop receiving, bench and stores | Compute installed plus permanently consumed parts by identity. Separately disclose non-waste reject returns and any unverified fate. | Intake and inventory match, fitted configuration evidence, stock count, returns and transfer receipts |
| cp_check_record | watch_first_assembly | authorized checks and repeats | bench inspection and instrument log | Build key, configuration and caliber, procedure and release criterion, winding state, position and duration, equipment or comparison reference, reading and unit, pass or fail, date and sign-off, linked prior attempts | Log fit, secure attachment and operation and assess running or measured rate under the approved procedure. Use verified instrument performance or a traceable comparison reference. Log each authorized incidental dry seal check independently. | s, original reading unit | Every check and repeat | From intake through terminal disposition in the eligible cohort | Selected workshop and approved equipment | Link all attempts to a single build and preserve failed results before final decision. | Procedure version and approval, instrument verification, raw observations and technician sign-off |
| cp_bench_power | watch_first_assembly | attributable electricity | device meter, shared meter and activity log | Build or served cohort, device and mode, meter interval, direct kWh or measured W and minutes, shared total, unrelated loads, operating driver | Read attributable meters or record measured active power and actual runtime by mode. Reconcile non-overlapping direct and shared scopes before allocation. | kWh, W, min | Every powered operation or matching meter interval | Full measured exposure for closed eligible histories including repeats | Bench and separately defined shared workshop circuit | Sum direct plus reconciled assigned shared energy once. Retain the site residual and other jobs' shares. | Meter identifiers and calibration or verification, clock synchronization and meter closure |
| cp_seal_grease | watch_first_assembly | Fresh silicone-based case gasket grease | Actual supplier grade, bench issue/return and tare ledger | product, silicone base and formulation, batch, supplier and owner, build and gasket site, closure specification, application and repeat event, issue and unused return weights or tared container readings, retained stock and identifiable residue | Match the grade and batch to the actual eligible gasket application. Reconcile fresh issues and unused return or container balances by build or recorded group. Record pre-greased subassemblies as received without a fresh site issue. | kg as supplied | Each issue, repeat application, stock close and supported measurement interval | Full work history of the same closed eligible cohort over its bench issue windows | Selected bench and its identified grease issue and return points | per reference flow | Supplier specification or safety data sheet, tare and scale record, approved closure specification and job or batch crosswalk |
| cp_material_fate | watch_first_assembly | consumables, packaging and residual mass | issue record, weighing sheet and custody or waste receipt | Build or assigned batch, product or material grade, lot, issued and returned quantity, scale tare, measured net mass, residue condition, owner authorization, recipient, transfer and closing balance | Weigh tared quantities or use a documented same-material lot net mass. Join residue identity and receipt or evidenced closing stock. Track actual site packaging scope and each material separately. | kg | Every material issue, attributable loss and transfer or stock close | Cohort work stages and associated first disposition or evidenced holding | Selected bench, stores and segregation handoff point | Sum actual fresh use and observed waste by material and recipient. Keep custody transfers and verified treatment distinct. | Traceable purchase and issue, scale check, material identification, owner authorization and waste or custody evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_first_assembly_count` | accepted_first_assembly | Determine N by counting unique eligible builds with passed applicable checks, separately settled assembly payment and documented first accepted handback. Count repeats and failures as zero additional services. A zero denominator prevents normalization. | cp_build_gate, cp_check_record | N, accepted assembly services | unsd-cpc3-division88, lucius-watch-assembly |
| `calc_part_closure` | watch_first_assembly | By part and lot, opening holding plus receipts equals final installations plus usable returns plus separately recorded reusable non-waste reject transfers plus irreversibly lost units plus closing holding. Record a returned irreversibly unusable part within loss once and record owner receipt separately as its custody destination. Reissue within a build is an internal movement. Preserve counts of parts trimmed and measure offcuts separately. | cp_parts_custody, cp_material_fate | Reconciled counts and separately weighed material losses | lucius-watch-assembly, weezmods-full-assembly, ghg-product-standard |
| `calc_bench_energy` | bench_electricity | Sum measured direct kWh and the eligible share of verified shared kWh after deducting separately metered and excluded load within the same parent meter interval. Derive direct W-minute observations using section 4. Reconcile the full meter interval before division by N. | cp_bench_power, cp_build_gate | Attributable kWh per accepted assembly | ghg-product-standard |
| `calc_seal_grease` | bench_seal_grease | Reconcile fresh tared issues less unused returns and any retained usable quantity. Use traceable container stock change over the same builds if direct issue mass cannot be resolved. Include measured fresh grease consumed during attributable repeats and terminal eligible failures. Carry open-build quantities with those builds and record evidenced discarded residue separately from the net input without adding its mass twice. Divide the attributable cohort mass by the same positive count of first accepted assemblies once. | cp_seal_grease, cp_build_gate, cp_material_fate | Mass of silicone-based gasket grease per accepted assembly | lucius-case-seal-material, moebius-silicone-grease-8513 |
| `calc_closed_cohort` | watch_first_assembly | Divide each included exchange total for the same closed cohort by N. Include resources and irreversible losses from eligible terminal failures and repeats. Carry open builds with all burdens. Keep retained and irrevocably lost owner components visible separately for the combined watch model. | cp_build_gate, cp_parts_custody, cp_material_fate, cp_seal_grease, cp_bench_power | Measured inventory per accepted assembly and separate owner-part reconciliation | ghg-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_route_identity` | cp_build_gate | Owner title and unused component condition precede work. The accepted watch and claim of separately paid first assembly must match the same authorized order and protected build key. | Intake, title and fee evidence, component list, check and handback records |
| `dq_measured_acceptance` | cp_check_record | Use the recorded calibrated, verified or traceable comparison procedure applicable to the configuration. Preserve unsuccessful results and all repeated attempts. Distinguish measured running or rate and ancillary checks from a certification claim. | Raw check data, approved procedures, verification status and decision record |
| `dq_physical_closure` | cp_parts_custody, cp_material_fate | Close count per part and mass per material without duplicating internal receipts or offcuts. Mark applicable missing data, evidenced zero, unused returns, closed reusable rejections, permanent losses and pending fate separately. | Reconciled balances, scale records, closing stock and receiver evidence |
| `dq_power_and_cohort` | cp_bench_power, cp_build_gate | Check dates, site and build scope for all activity data before normalization. Apply measured overlap control and preserve other jobs' meter shares. Do not replace missing observations with zero or published turnaround. | Parent and child meter coverage, verified time basis and closed cohort audit |

## 9. Validation Rules

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_applicable_evidence` | watch_first_assembly | Apply these gates to the selected study cohort. Each non-applicable conditional check needs a recorded reason. Missing evidence for an applicable required check leaves its result inconclusive and blocks representative reuse. | ghg-product-standard |
| `validate_first_build_scope` | watch_first_assembly | Reject a cohort presented as in scope when it contains work on a previously assembled watch, an inseparable goods sale, incomplete parts-only work or an ownership mismatch. Require evidence of unused owner-owned principal parts before assembly and separate payment for the completed service. | unsd-cpc3-88746, unsd-cpc3-division88, unsd-cpc3-87220, lucius-watch-assembly |
| `validate_release_link` | accepted_first_assembly | Require one unique reference item per eligible accepted output, matched to passed documented functional checks and authorized handback to the same owner. Reject duplicate outputs and undocumented implied passes. Where dry seal testing is included verify the authorized stratum and evidence. | lucius-watch-assembly, tmi-nh3-guide, witschi-dry-seal-test |
| `validate_closed_inventory` | watch_first_assembly | Require a positive count, matched closed numerators and denominator, reconciled part counts and masses, finite nonnegative inventory and traceable electricity. Fail duplicated meter loads, lost retries, mismatched observation intervals and unbalanced custody. Preserve measured zero separately from missing records or unknown downstream treatment. | ghg-product-standard |
| `validate_profile_claims` | watch_first_assembly | Check flow and provider identity and unit compatibility before any native dataset export. Require known owner-component linkage and a declared background boundary before combined watch modelling. Reject generalizations to a whole-watch footprint, waterproof rating, accuracy certification, warranty, operating life or all 88746 services based only on this service dataset. | unsd-cpc3-88746, unsd-cpc3-watch-goods, tmi-nh3-guide, ghg-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset for comparable first mechanical wristwatch assembly where this workshop profile is demonstrably applicable |
| downstream_use | Link the assembly service and actual owner component production separately in a documented combined model when scopes match. Preserve the matched site and check stratum. |
| allowed_use | One original paid assembly of a conventional mechanical wristwatch with valid title, documented functional release and accepted same-owner handback. Report whether checks include any authorized incidental dry seal test. |
| excluded_use | Whole-watch footprint by itself, repair and alteration, clock assembly, parts sales, certification, warranties, useful life and unsupported geographic or technology transfers |
| required_metadata | Site, observation coverage, configuration and movement type, paid first-build scope, reference unit, included linked inputs and residual processes, checks, acceptance, cohort denominator, and companion part custody and fate record |
| required_quality_disclosure | Meter and parts ledger coverage, owner-input linkage, allocation method, failures and carryover, actual residual destinations, uncertain fates and missing native identities. No published route-specific representative ranges for energy, consumables, failure or scrap are assigned here. |
| update_trigger | Change in configuration family, part ownership or sale structure, bench technology or site, release criteria, allocation or meter basis, residual route or representative foreground evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-88746 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, p. 481](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=481) | Subclass label and cross-reference to Division 88 |
| unsd-cpc3-division88 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, p. 473](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=473) | Ownership of physical inputs and outputs, outsourced manufacturing and service fee |
| unsd-cpc3-watch-goods | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, p. 270](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=270) | Goods subclasses for finished watches, movements and other parts |
| unsd-cpc3-87220 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, p. 470](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=470) | Separate repair and alteration subclass |
| lucius-watch-assembly | literature | [Lucius Atelier, Assemble Watch Case](https://luciusatelier.com/products/assemble-watch-case) | Separately offered labour on owner parts, documented advertised fitting and check scope |
| lucius-assembly-faq | literature | [Lucius Atelier, Installation and Assembly FAQ](https://luciusatelier.com/pages/faq) | Separate assembly pricing and the concurrent retail and assembly option |
| weezmods-full-assembly | literature | [WEEZMODS, Full Assembly Service](https://weezmods.com/en-gb/products/full-assembly-service) | Independent paid assembly offer and separate component purchases, with configurational fit |
| tmi-nh3-guide | handbook | [Time Module, NH3 Series Technical Guide and Parts Catalogue, technical guide sections 8–9](https://www.timemodule.com/uploads/attachments/download/Technical%20Guide/NH34_TG.pdf) | Example of caliber-specific hand fitting and measurement conditions, without general numerical limits |
| horologic-new-watch-build | handbook | <https://horologic.shop/pages/build-guide> | First assembly from compatible unfitted components through wrist attachment and final functional checks |
| handson-stem-fitting | handbook | <https://www.handson.watch/guides/nh35-casing> | Example of fitting a separately supplied stem to the selected movement and case, including optional trimming |
| moebius-silicone-grease-8513 | handbook | Moebius, Silicone Grease 8513, Description and Application; <https://www.moebius-lubricants.ch/sites/default/files/security_sheet/tinf_8513_en.pdf> | Manufacturer technical data identify a silicone-based seal grease and example applications. The example grade supplies no usage amount or compatibility claim for the studied watch. |
| lucius-case-seal-material | handbook | Lucius Atelier, How to Lubricate Watch Gaskets; <https://luciusatelier.com/blogs/news/how-to-waterproof-seiko-mod> | Example of silicone grease applied to a case gasket. Actual grade, closure compatibility and use must come from the eligible first-assembly job. |
| witschi-dry-seal-test | handbook | [Witschi, ProofMaster CP](https://www.witschi.com/en/products/proofmaster-cp/) | Equipment example for a dry case seal check using case deformation under pressure or vacuum |
| ghg-product-standard | standard | [WRI and WBCSD, GHG Protocol Product Life Cycle Accounting and Reporting Standard, chapters 7–9](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Attributable system boundary, primary records, subdivision and physical allocation |
