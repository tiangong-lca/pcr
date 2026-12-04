---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.repair-services-of-furniture
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Workshop repair of loose joints in solid-wood dining chairs

## 1. Scope and Applicability

Model the paid indoor workshop service that restores genuinely loose structural wood joints on an identified, used, customer-owned, single-seat solid-wood dining chair or similar household chair. Confirm the joint defect on intake. The existing legs, seat-support frame and back structure must be suitable for retention. The service includes inspection, authorized re-gluing and re-tightening of the affected joints, associated handling and cleanup, and first documented qualified handback of the same chair. When actually needed, compatible small joint pieces such as a replacement internal wood dowel may be consumed without replacing a leg, rail, seat-support frame or other principal member. The chair remains the customer's property throughout. [Sources: `unsd-cpc3-87240`, `fizz-chair-cases`, `fizz-repair-terms`, `chair-repair-shop`]

Fizz's completed Dining Chair A and Fanett Chair examples describe frame or leg-joint re-tightening on existing chairs and report indicative prices and custody periods. Fizz's separate price list distinguishes chair joint work, component fabrication, upholstery and carriage, and describes advance payment. The Chair Repair Shop separately prices dining-chair re-gluing, distinguishes occasional internal dowel replacement, and describes repeat work under its warranty. These sources establish a distinct commercial repair route. Verify payment, continuing title, and acceptance for each modelled order from its own transaction and handback records. Published case prices are indicative. A warranty offer supports tracking repeat work separately from the original output. A workshop handback check supports only the declared condition at handback. [Sources: `fizz-chair-cases`, `fizz-repair-terms`, `chair-repair-shop`]

The CPC 3.0 notes for 87240 cover furniture repair and restoration, including other services such as reupholstery and refinishing. The stated chair-joint scope supports a `narrower` relation. Exclude upholstering, cosmetic refinishing, maintenance without a verified loose joint, multi-seat benches, outdoor and office seating, upholstered-frame rebuilds, reproduction of whole legs or rails, new frames, new furniture, resale of refurbished stock, and replacement with a different chair. New furniture manufacture on customer materials belongs to the separate manufacturing service route under 88901. Separately purchased pickup and delivery, goods sale and post-handoff use are outside this workshop service. Exclude mixed jobs if the eligible structural service and its resources cannot be identified separately. [Sources: `unsd-cpc3-87240`, `fizz-chair-cases`, `fizz-repair-terms`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.repair-services-of-furniture |
| classification_refs | CPC 3.0 87240 (narrower) |
| covered_products | Paid workshop structural re-gluing and re-tightening of loose wood joints on one identified original eligible customer-owned single-seat chair through first qualified workshop handback |
| excluded_products | Upholstery, refinishing, preventive treatment alone, multi-seat benches, outdoor and office seating, principal-member reproduction, new frames or furniture, resale, substituted chairs, separate carriage and post-handoff activities |
| representative_product | One accepted workshop joint repair of a used original solid-wood household dining chair with a verified loose leg-to-seat-support joint |
| production_route | Identify and screen the received chair → confirm loose joints and authorize a paid repair → restore existing joint fit → verify and document results → hand back the same chair |
| market_state | Completed charged service at first qualified workshop handback to the owner or authorized recipient |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Restore the agreed loose structural joints of an existing eligible solid-wood chair while retaining its principal members and continuing customer ownership. |
| How much | One accepted workshop service on one identified original chair at handback. |
| How well | Record the agreed repaired joints and applicable workshop method. Require restored fit at those joints, no observable unintended joint movement under the declared stability and fit checks, and no new visible structural damage. Require affirmative acceptance and actual handback by matching records. |
| How long or cycle | One episode from workshop receipt of the original chair through its first qualified handback, including all pre-handoff retries. Record elapsed days. The declared quality refers to that handback. |
| reference_flow_link | accepted_joint_repair |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted workshop loose-joint repair service for one original solid-wood dining chair |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | workshop and intake cohort dates, closure cut-off, anonymized order and chair identifiers, continuing customer ownership, authorized repair charge and evidence of fee settlement, chair construction and original members retained, affected joint type and count, initial defect, re-gluing scope and any documented small joint pieces, acceptance criteria and observations, first qualified handback receipt, attempts and final disposition, utility attribution and residual evidence coverage |

One native `Item(s)` quantifies the service on one accepted chair. The physical chair and original components follow the customer custody ledger. Declare the required qualifiers in dataset metadata, the reference flow comment, process notes or an equivalent evidence field.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_chair_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count 1 Item(s) once per qualifying chair and service episode at first qualified documented handback. Count zero outputs for closed failed episodes. Count no separate unit for another loose joint, inspection, retry, renewed work ticket or warranty correction. Release only with a positive matched count. |
| `incremental_mass` | adhesives, wood and residuals | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use tared, lot-specific net mass as supplied for additions and actual measured mass by separate waste stream at its stated measurement condition. Convert g to kg by dividing by 1000. For repetitive small wood pieces, a verified lot-matched net piece mass times its exact net issue count is acceptable. Keep wet adhesive input and dry cured residue on their measured bases. |
| `electricity_basis` | workshop_electricity | Energy `93a60a56-a3c8-11da-a746-0800200c9a66` | kWh | Measure attributable grid kWh with time-matched meter boundaries. Multiply kWh by 3.6 for MJ. |
| `mains_water_basis` | workshop_mains_water | Volume `93a60a56-a3c8-22da-a746-0800200c9a66` | m3 | Measure separately supplied mains water using attributable volume in the relevant activity or meter interval. Divide L by 1000 for m3. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One identified customer-owned, single-seat, used solid-wood household chair arrives at the workshop with an observed loose structural wood joint and retainable principal frame members. |
| starting_condition_role | foreground_start |
| product_classification_scope | Paid workshop structural restoration of loose joints on an eligible original chair through first qualified workshop handback. |
| recursive_input_rule | Track the received chair and original removable components as continuing customer property. Link only attributable incremental product inputs, utilities and separately evidenced treatment providers. |
| upstream_dataset_requirement | Link actual incremental adhesive and wood production and attributable supplies and inbound supply transport once, along with the local utility supply. Check the provider's included stages before adding separate transport or packaging. |
| disclosure | Disclose site, intake cohort and closure cut-off, eligible chair constructions and joint mix, same-chair handback evidence, attempts and failures, shared utility basis, excluded operations and residual destination coverage. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `shop_gate` | chair_joint_repair | Include intake diagnosis and authorization, necessary handling and preparation, joint restoration and attendant waiting loads, inspection, correction, attributable cleanup and first workshop handback. Include burdens of enrolled eligible jobs closed without acceptance. Prior chair manufacture and use, separate pickup and delivery, separately attributable ancillary work, fixed workshop capital, and post-handoff use and eventual disposal are outside this operating profile. | unsd-cpc3-87240; fizz-chair-cases; fizz-repair-terms; ghgp-product-allocation |
| `title_and_handoff` | chair_joint_repair | Verify continuity of the chair and ownership through intake and workshop handback. Require recorded release after the agreed stability and fit check passes and documented receipt by the owner or authorized representative at the workshop. Use the matched fee settlement, release and receipt records to substantiate the completed service. Hold uncollected chairs open. | fizz-chair-cases; fizz-repair-terms; chair-repair-shop |
| `incremental_exchanges` | chair_joint_repair | Inventory actual added materials, attributable supply items and utilities. Split each physically identified input into its own exchange. Report only separately evidenced elementary releases by substance and compartment, where applicable. Retain used chair and reused components in the custody records and record quantified discards by their actual physically identified residual stream. | fizz-chair-cases; chair-repair-shop; ghgp-product-allocation |
| `fate_boundary` | chair_joint_repair | Distinguish retained original pieces, owner returns, captured dust, discarded adhesive and other observed streams. Follow waste through tagged stock or the documented first receiving point. If separately evidenced, record cleanup wastewater by its measured discharged volume and actual receiving route, independently of mains water purchases. Add further treatment only where it is explicitly in scope and the receiving route is verified. Disclose pending destinations and unmeasured releases. | ghgp-product-allocation |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| chair_joint_repair | Workshop loose-joint repair and same-chair handback | required | Site performs the authorized eligible structural service and tracks each enrolled episode through disposition. | foreground_production | per reference flow |

### Process: Workshop loose-joint repair and same-chair handback (`chair_joint_repair`)

Apply an exchange only where the workshop documents that flow. The material and residual examples below distinguish actual product supply, customer custody and discard. Add separately identified flows only with evidence of physical identity and use or fate. Retain unresolved or mixed material in site records pending identification and disclose any quantity or link gap.

#### Inputs

##### Product flows

###### Polyvinyl acetate emulsion wood adhesive (`pva_wood_adhesive`)

Use this row only for the actual recorded polyvinyl acetate emulsion formulation approved for the declared original-chair joint and actually consumed. Match the supply identity and lot to the eligible repair episode and attempt. Keep distinct formulations separate.

- Selected flow: Polyvinyl acetate emulsion wood adhesive
- Flow property / unit: Mass / kg
- Amount rule: Net kg as supplied consumed, including rework and measured residue generation.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fizz-chair-cases`; `ghgp-product-allocation`

###### Solid hardwood internal dowel (`hardwood_dowel`)

Use only where the actual compatible internal dowel stock is identified as solid hardwood. Record species if known and distinguish retained chair parts from newly consumed stock.

- Selected flow: Solid hardwood internal dowel
- Flow property / unit: Mass / kg
- Amount rule: Net kg of dowels issued minus intact reusable returns, including pieces consumed during unsuccessful attempts.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `chair-repair-shop`; `ghgp-product-allocation`

###### Purchased workshop grid electricity (`workshop_electricity`)

Record attributable workbench loads, local extraction and the attributable portion of shared meter loads. Include direct loads only once.

- Selected flow: Purchased workshop grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Metered and causally attributed grid kWh, including corrective and failed episodes.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

###### Purchased mains water (`workshop_mains_water`)

Include separately supplied mains water only if used for the eligible workshop service. Keep water in the supplied adhesive within that formulation's mass.

- Selected flow: Purchased mains water
- Flow property / unit: Volume / m3
- Amount rule: Metered or activity-measured net m3 attributable to qualifying operations, including water for in-scope cleanup.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

###### Separately issued cloth for wet joint adhesive cleanup (`joint_pva_cleanup_cloth_in`)

Use for an identified cloth actually issued separately to remove wet PVAc during the approved joint-only repair. Record its actual supplied material, reusable status and dry net mass basis. Attribute reusable stock over observed use and keep premoistened products separate under their actual supplied identities.

- Selected flow: Cleaning cloth for wet PVAc joint adhesive
- Flow property / unit: Mass / kg
- Amount rule: Measured or supported attributed dry cloth supply mass for the eligible closed cohort divided by A.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `chair_cleanup_and_outlet`
- Sources: `veritas-chair-joint-cleanup`; `ghgp-product-allocation`

#### Outputs

##### Product flows

###### Accepted workshop loose-joint repair service for one original solid-wood dining chair (`accepted_joint_repair`)

One service output occurs at first recorded qualified workshop handback of the identified original chair. Exclude rework, duplicate receipts and failed or open episodes from the service count. The original furniture remains tracked under custody.

- Selected flow: Accepted workshop loose-joint repair service for one original solid-wood dining chair
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-87240`; `fizz-chair-cases`; `chair-repair-shop`

##### Waste flows

###### Discarded original solid hardwood dowel (`discarded_original_hardwood_dowel`)

Record a removed original internal dowel here only if identified as solid hardwood and released to a waste route. Track pieces returned to the owner in the custody ledger.

- Selected flow: Discarded original solid hardwood dowel
- Flow property / unit: Mass / kg
- Amount rule: Net kg of the segregated original dowels discarded with documented measured condition and custody.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `chair-repair-shop`; `ghgp-product-allocation`

###### Discarded new solid hardwood dowel (`discarded_new_hardwood_dowel`)

Keep newly issued hardwood dowels that were damaged or rejected and discarded distinguishable from removed original pieces and reusable returns.

- Selected flow: Discarded new solid hardwood dowel
- Flow property / unit: Mass / kg
- Amount rule: Net kg of separately measured discarded new dowels with documented custody.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `chair-repair-shop`; `ghgp-product-allocation`

###### Captured hardwood dust (`captured_hardwood_dust`)

Record captured and separately identified hardwood dust when the actual job creates it. Keep mixed capture or material of unknown composition in the site ledger until it can be identified.

- Selected flow: Captured hardwood dust
- Flow property / unit: Mass / kg
- Amount rule: Net kg of collected hardwood dust with identified collection interval and recorded stock or receiver.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

###### Discarded uncured polyvinyl acetate emulsion adhesive (`discarded_wet_pva_adhesive`)

Apply only where the workshop segregates and identifies unused wet adhesive discarded from the measured formulation. Record separately from cured residues and glue-contaminated cleaning materials.

- Selected flow: Discarded uncured polyvinyl acetate emulsion adhesive
- Flow property / unit: Mass / kg
- Amount rule: Net measured kg of segregated wet adhesive residue in its as-discarded condition.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

###### Discarded cured polyvinyl acetate adhesive (`discarded_cured_pva_adhesive`)

Apply only to separately identified cured polyvinyl acetate residue. Keep removed legacy adhesive of unknown chemistry in its measured site ledger.

- Selected flow: Discarded cured polyvinyl acetate adhesive
- Flow property / unit: Mass / kg
- Amount rule: Net measured kg of segregated cured adhesive in its as-discarded condition.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-allocation`

###### Separately discarded PVAc-contaminated joint cleanup cloth (`discarded_pva_joint_cleanup_cloth`)

Use only for the actual used cloth separately weighed and transferred as waste with a documented receiver. Report net mass in its transfer condition. Keep cloth held for reuse, returned for laundering or already included in a weighed mixed waste shipment on its observed disposition. Adhesive and liquid retained on the cloth stay with the measured waste and its constituent ledger.

- Selected flow: Discarded PVAc-contaminated chair joint cleanup cloth
- Flow property / unit: Mass / kg
- Amount rule: Attributable independently measured net waste mass at actual handoff divided by A.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `chair_cleanup_and_outlet`
- Sources: `veritas-chair-joint-cleanup`; `ghgp-product-allocation`

###### PVAc joint cleanup wastewater transferred for treatment (`pva_joint_cleanup_wastewater_to_treatment`)

Use only for measured wastewater actually leaving the workshop for a verified treatment route after eligible wet cleanup. Identify actual composition, discharge or collection point, conduit or separate dispatch, and first treatment recipient. Keep water retained in wipes, internal reuse and directly evidenced releases to the environment separate. A damp cloth alone establishes no liquid discharge.

- Selected flow: PVAc chair joint cleanup wastewater to treatment
- Flow property / unit: Volume / m3
- Amount rule: Independently measured or reconciled attributable m3 actually transferred for treatment divided by A.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `chair_cleanup_and_outlet`
- Sources: `veritas-chair-joint-cleanup`; `ghgp-product-allocation`

##### Elementary flows

###### Filterable PM10 from verified joint wood preparation released outdoors (`joint_prep_filterable_pm10_air`)

Use only for measured final outdoor filterable PM10 attributed to actual permitted bare-hardwood joint or dowel preparation. Match the operation and sampled portion to the declared repair and its ventilation and capture state. Distinguish any independently evidenced adhesive-bearing dust in the source record. Captured dust, indoor samples and a missing wood-balance quantity do not measure this release.

- Selected flow: Filterable PM10 from hardwood chair joint preparation to air
- Flow property / unit: Mass / kg
- Amount rule: Verified attributable final outdoor filterable PM10 mass divided by A.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `chair_cleanup_and_outlet`
- Sources: `osha-wood-dust-supplement`; `epa-method-201a`

Record a named volatile constituent or direct water release only when identity, attributable release quantity and actual receiving environment are verified for this operation. Adhesive product information may establish the substance but does not measure its release. Report capture-only, no-liquid and unmeasured cases using their observed evidence.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `direct_before_shared` | chair_joint_repair | Subdivide separate upholstery, refinishing, carriage or other services before making allocations. Assign directly measured resources to their episode and operation. For shared electricity use a measured physical basis appropriate to the load, such as submetered circuit readings or measured electrical draw times attributable activity hours. Allocate only the residual load after direct assignment, using all competing uses of the same pool and interval. For shared water apply a separately evidenced physical driver, such as measured cleanup volume. | fizz-repair-terms; ghgp-product-allocation |
| `comparable_job_grouping` | chair_joint_repair | Stratify by chair construction, joint family and count band, extent of intervention and use of new joint pieces. Allocate common setup and waiting loads by their demonstrated physical drivers. Include retry and unsuccessful burdens for the eligible closed intake cohort before normalization. Where a material shared load has no defensible physical basis, disclose the unassigned load and report incomplete coverage. | chair-repair-shop; ghgp-product-allocation |
| `single_service_no_credit` | accepted_joint_repair | Report one service output. Treat retained and returned chair materials as owner custody and actual discards by verified waste route. Assign no co-product to these custody events and no avoided-furniture-production or recovery credit within the foreground repair gate. | unsd-cpc3-87240; fizz-chair-cases; ghgp-product-allocation |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| chair_job_ledger | chair_joint_repair | Custody, acceptance and cohort evidence | Work order, inspection and collection record | Anonymized episode/chair IDs, ownership, intake date, construction, original member condition, affected joints and defect, approved repair, charge and payment evidence, attempt IDs, test method and observations, acceptance and collection dates, authorized recipient, disposition and follow-up link | Match intake identifiers and photographs or tags to work authorization and the actual handback record. Close unsuccessful orders with a reason and retain open statuses. | Item(s), days, timestamps | Each intake, attempt, release and handback | Declare intake cohort and follow through closure cut-off | Same workshop and eligible chair stratum | Count distinct qualifying episodes at successful first handback and distinguish closed failures and open orders | Matched record IDs, dated photos or tags, itemized charge and payment evidence, signed or digital acceptance and receipt |
| chair_supply_ledger | chair_joint_repair | Incremental material evidence | Stock issue, returns and net-weighing record | Episode, attempt, material identity and formulation or wood species if known, lot, container tare, gross mass, issue and reusable return, measurement condition | Weigh net supply issues and unused returns or measure attributable stock depletion using matched tared container readings. Check wood-piece counts and verified lot mass where used. | kg, pieces | Each material lot, issue, return or episode weigh-back | Include supply events for all included closed-cohort attempts | Eligible operations at declared workshop | Independently sum net usage by lot and flow. Exclude intact returns and include discards already removed from stock as consumed material. | Purchase identity, formulation/specification, stock receipts, scale checks and conservation records |
| chair_utility_ledger | chair_joint_repair | Measured or attributed electricity and supplied water | Meter, activity and workshop occupancy record | Meter ID, interval, before/after or logged load, job minutes, correction attempts, concurrent noncohort activities, shared load basis and meter coverage | Measure direct attributable electricity and water independently. Use actual readings and log each competing use of the shared pool. Record scale and uncertainty for measured proxies. | kWh, m3, hours | Each attributable event or shared meter interval | Cover all applicable activities through each included episode closure and align shared pool periods | Defined benches and shared circuits or water supplies | Assign direct loads once and split only remaining justified pools across their actual users. Reconcile attributed amounts to metered totals and mark gaps. | Meter boundary and coverage, calibrated readings, job times and reconciliation records |
| chair_residual_ledger | chair_joint_repair | Waste, owner return and evidenced release | Segregation, weighing and custody record | Episode or interval, origin, composition, measured condition, tare and mass, retained or returned status, tag, receiver and receipt or closing stock, any substance and compartment evidence | Weigh separately identified residues and link to custody or destination evidence. Keep captured material separate from release records. Record unknown or mixed streams without guessing composition or destination. | kg | Each waste transfer or stock movement and each relevant measurement interval | Same closed-cohort activities with subsequent retained stock or receiver reconciliation | Shop segregation and documented first receiving point | Sum independent physical streams and reconcile stock and transfers. Separate old and newly supplied materials on available evidence. | Scales and resolution, dated receiver receipt or stock tag, owner return record and direct release evidence where applicable |
| chair_cleanup_and_outlet | chair_joint_repair | Wet adhesive cleanup supplies, actual waste and independently measured dust release | Issue, cleaning, transfer, capture and outlet record | Episode, joint and attempt, approved product and lot, cloth condition and dry supply mass, reuse/disposition, actual cleanup water intake and measured volume out, stream identity, tare or density basis, first treatment party or environmental outlet, capture/recirculation and operating state, sampled fraction and concentration/mass, discharge volume, interval and detection limits | Link actual use and measured receiving fates to the same eligible preparation or cleanup. Identify separate cloth/liquid fates, and distinguish outdoor sampling from captured or room dust. Keep shared or uncertain coverage documented. | kg, L or m3, mg/m3 and compatible m3 | Each separate issue or use, transfer and monitored interval | Same closed eligible episodes and corresponding cleanup, waste and outlet periods | Declared workshop and documented treatment or outdoor receiving point | per reference flow | Verified item and adhesive records, measured amount, receiver or outlet evidence, time and source reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_accepted_outputs | accepted_joint_repair | Within the declared intake cohort and cut-off, let A be the distinct eligible original chair episodes with a matched paid repair order and settlement record, passed release check and documented first workshop handback. Join attempts by episode and chair identifiers. Closed failed or open episodes add no outputs. Require A greater than zero. | chair_job_ledger, matched fee, defect, acceptance and handback | A Item(s) | fizz-repair-terms; chair-repair-shop |
| calc_net_material | chair_joint_repair | Use issued net kg less reusable returned net kg, or equivalent measured net depletion, for each material line. Keep actual adhesive as supplied, count rejected new materials in issues, and avoid adding measured discarded masses again as purchases. Track old and newly supplied components separately. | chair_supply_ledger, chair_residual_ledger, net issue and return records | Consumed kg by supplied flow, before normalization | chair-repair-shop; ghgp-product-allocation |
| calc_attributed_utilities | chair_joint_repair | Assign direct readings, subtract portions already assigned from a shared pool, then for each interval add the remainder times the supported episode driver divided by total driver across all users in that interval. Treat electricity and water independently. Require a positive applicable driver total and preserve separate electricity and water units. | chair_utility_ledger, meter quantities, site-specific allocation evidence | Attributed kWh and m3 per episode before normalization and disclosed unattributed quantities | ghgp-product-allocation |
| calc_joint_cleanup_fates | Separate cloth supply and discard, PVAc cleanup wastewater and actual outdoor PM10 | Keep cloth issues and usable returns on a net dry basis; allocate a reusable article's attributable input once over evidenced uses. Record each separate waste transfer as measured net mass or gross less matched tare. For wastewater to treatment sum measured actual discharge volumes or divide matched net mass by verified density and convert to m3 once. Reconcile supplied water and water in adhesive, reuse, liquid held or removed with cloth and documented losses on a consistent water basis without setting discharge equal to intake. For PM10 use independently measured outdoor mass or compatible concentration times actual discharged volume and convert mg to kg. Keep captured masses separate and leave any unsupported difference, composition or interval unresolved. Normalize the distinct cohort quantities once by A. | chair_cleanup_and_outlet, chair_supply_ledger, chair_utility_ledger, chair_residual_ledger | Separated kg and m3 amounts and unresolved fates before cohort normalization | veritas-chair-joint-cleanup; osha-wood-dust-supplement; epa-method-201a; ghgp-product-allocation |
| calc_cohort_inventory | chair_joint_repair | For each flow, divide the summed burdens for all eligible closed episodes in the same intake cohort and cut-off, including failed jobs and pre-handoff retries, by A. Account separately for open episodes and their burdens through the cut-off and withhold their quantities from this calculation. Recalculate after closure or disclose any partial coverage. Never estimate zero from a missing record. | A, chair_job_ledger, chair_supply_ledger, chair_utility_ledger, chair_residual_ledger, calc_joint_cleanup_fates | Each applicable resource or residual amount per Item(s) with cohort coverage | ghgp-product-allocation |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity_and_scope | accepted_joint_repair | Retain evidence of actual ownership, authorized charge and fee settlement, the confirmed defect and original frame retention. Match each reported service with dated check and handback records and keep attempts on the same episode. | Work order, custody identifiers, workshop check method and results, fee evidence and collection receipt |
| dq_site_coverage | chair_joint_repair | Declare job population, dates, closure cut-off, scope strata, failure and open counts, and missing records or quantities. Retain actual coverage, scale and meter resolution and conditions, and allocation sensitivity for shared material loads. | chair_job_ledger, chair_supply_ledger, chair_utility_ledger, calibration and attribution records |
| dq_fate_and_no_default | chair_joint_repair | Disclose unresolved flow identities, suppliers, receivers, measurement coverage and material of unknown fate. The public service examples establish task scope but supply no representative quantities of materials, electricity, water, waste, releases or rework. Report measured absence, unavailable quantities and unsupported representation separately. | chair_residual_ledger, supplier and receiver evidence, measured release or documented applicability evidence |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_original_chair_release` | accepted_joint_repair | Require eligible same owned chair identity, confirmed loose joint, retainable original members, actual paid repair scope, pass observations at repaired joints and documented first workshop handback. Interpret 1 Item(s) as one service episode. Flag a substituted chair, reproduced principal members, separability gaps or missing acceptance. | unsd-cpc3-87240; fizz-chair-cases; fizz-repair-terms; chair-repair-shop |
| `validate_matched_cohort` | chair_joint_repair | Reconcile all enrolled intake records to accepted, closed failed and open dispositions. Require a positive accepted denominator and include the burdens of retries and closed failures once. Check date boundaries, any reopened work order or warranty repeat, and open-episode isolation. | chair-repair-shop; ghgp-product-allocation |
| `validate_resources_and_fates` | chair_joint_repair | Verify net issues and returns, measured units, utility totals and physical allocation, and evidenced product and waste links for modelled coverage. Check residual separation, stock or receiver reconciliation, separately documented direct releases and absence of duplicated supply or waste stages. Mark incomplete data when any material coverage or identity remains unsupported. | ghgp-product-allocation |
| `validate_use_limit` | chair_joint_repair | Verify comparability scope and disclose the condition at handback, method limitations and unavailable values. Exclude implied design compliance, universal durability, quantified life extension and avoided production claims. | unsd-cpc3-87240; fizz-chair-cases; chair-repair-shop; ghgp-product-allocation |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Workshop-specific foreground unit process for the repair of loose structural joints on an eligible original solid-wood dining chair |
| downstream_use | Use as a service input to a separately evidenced maintenance scenario with comparable chairs, observed joint defects, repair scope and the same handback criterion. Obtain frequency, later performance and transport independently. |
| allowed_use | Scope-matched, disclosed workshop operating inventory per first qualified chair handback within the same documented cohort and stratum |
| excluded_use | Generic furniture repair, chair manufacture or resale, material transfer, upholstery and refinishing, certification of strength or safety, durability or avoided production claims |
| required_metadata | Required reference qualifiers, supported material identities and providers, records for resources, attempts, failed and open episodes and actual receiver or closing stock |
| required_quality_disclosure | Record boundaries and eligibility, inventory and destination coverage, measured condition and uncertainty, attribution sensitivity and completeness of product and waste identity |
| update_trigger | Change in construction or relevant joint type, intervention depth, acceptance gate, materials, site, cohort mix, attribution or receiving route |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-87240 | official_guidance | United Nations Statistics Division, Central Product Classification version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 470, 473 and 485. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Furniture repair and restoration under 87240 and separation from new furniture manufacture under 88901 and Division 88 |
| fizz-chair-cases | handbook | Fizz Repair Works, completed works, Dining Chair A and Fanett Chair examples. https://www.fizz-r.com/example/#article-2419-6-0-1 and https://www.fizz-r.com/example/#article-2419-1-0-151 | Existing chairs with loose frame or leg joints, identified repair work, indicative reference fees and custody durations |
| fizz-repair-terms | handbook | Fizz Repair Works, Price List, Repair & Restoration and Delivery Area. https://www.fizz-r.com/price-list/ | Separate chair joint re-tightening, fabrication, upholstery and carriage prices and provider payment arrangements |
| chair-repair-shop | handbook | The Chair Repair Shop, Repairs, Re-glue Chairs and Dining room chairs. https://peacefultimes.org/repairs | Dining-chair re-gluing as a distinct charged service, replacement of internal dowels if needed and policy for repeat work |
| veritas-chair-joint-cleanup | handbook | [Veritas Chair Doctor Glue, material specifications and care/use](https://www.veritastools.ca/en-ca/shop/tools/supplies/adhesives/glue/30261-chair-doctor-glue) | Primary example of a PVA product for loose chair joints, damp-cloth excess removal and water cleaning of applicators. The actual product and fate require local evidence. |
| osha-wood-dust-supplement | official_guidance | [OSHA, Wood Dust, Engineering Controls](https://www.osha.gov/etools/woodworking/production/wood-dust) | Demonstrates the distinction between generation and local capture during woodworking. It supplies no environmental release mass for chair repair. |
| epa-method-201a | official_guidance | [US EPA, Method 201A](https://www.epa.gov/sites/production/files/2019-08/documents/method_201a_0.pdf#page=1) | §§1–3 describe source and filterable aerodynamic PM10 measurement basis. No rate is supplied for this route. |
| ghgp-product-allocation | standard | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 8 and 9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Site data quality, subdivision, transparent causal allocation and consistent system boundaries |
