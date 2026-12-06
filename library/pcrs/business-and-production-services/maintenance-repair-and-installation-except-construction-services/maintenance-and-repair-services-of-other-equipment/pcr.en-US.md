---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-other-equipment
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Single-deck-board repair and return of customer-owned wood pallets

## 1. Scope and Applicability

This PCR covers a separately charged repair performed at a fixed repair facility on an existing reusable customer-owned solid-wood distribution pallet. Intake establishes that one damaged deck board is the sole component needing replacement. The provider replaces that board using a purchased, pre-sized solid-wood board and steel pallet nails, assesses the repaired pallet against the agreed return grade, and hands the original pallet back to the same customer at the repair-site gate. The ticket and a durable unit identifier or cross-referenced tag establish the incoming and returned unit within the customer's segregated stock. The customer retains ownership of the pallet. The separately identifiable sale is the repair service. A customer can tender multiple pallets, but a delivery of equivalent untracked units does not qualify.

The UNSD notes for CPC 3.0 subclass 87159 expressly include repair or reconditioning of wooden pallets. This PCR selects the narrower same-unit single-board route. SD Re Pallet describes and separately prices single-board service and documents grading and return. Mobile Pallet Service distinguishes a minor repair at a service centre from remanufacture, and Pallet Supply USA distinguishes the return of customers' own tracked assets from stock swaps. Millwood reports an operating fixed-site repair-and-return facility for a specific customer, corroborating the existence of that service model. These sources establish commercial applicability. Grading, price, load and lifetime values are outside their use for this PCR. Sources: `unsd-cpc-3-2025`, `sd-re-pallet-repair`, `mobile-pallet-repair-return`, `pallet-supply-usa-repair`, `millwood-fixed-site-repair-case`.

Exclude inspection-only orders, multiple-board replacement, stringer or block repair, redecking, painting, mobile repair, pooling and equivalent-unit exchanges, own-stock repair for resale, new or remanufactured pallet production, separate pickup and haulage, phytosanitary treatment or certification, stand-alone testing or grading, and all downstream transport and eventual pallet use or retirement. Select orders with no treatment or certification in the repair scope. Record any existing treatment or marking status as an intake fact. The repair documentation makes no phytosanitary, load-rating or additional-use claim.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-other-equipment |
| classification_refs | CPC 3.0 87159, Maintenance and repair services of other equipment, narrower |
| covered_products | separately charged fixed-site single-deck-board repair and return of an existing customer-owned reusable solid-wood distribution pallet of one declared construction, size and return grade |
| excluded_products | inspection only, other repair routes, mobile repair, pooling and substitutes, own-stock resale, new or remanufactured pallets, independent haulage, independent treatment, certification, testing and grading |
| representative_product | one accepted repair service for an individually traceable original pallet |
| production_route | owner-stock intake and triage, one-board replacement with steel nails, return grading, documented accepted handover at the repair-site gate |
| market_state | completed business-to-business repair service with customer ownership unchanged |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | single-deck-board repair and return service for one existing customer-owned reusable solid-wood distribution pallet |
| How much | one completed and accepted repair service |
| How well | one damaged deck board replaced, declared configuration and agreed return grade documented as met, original unit matched to its intake identifier and customer |
| How long or cycle | one service episode from physical custody acceptance to the first accepted same-unit handover at the repair-site gate |
| reference_flow_link | `accepted_pallet_repair` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted single-deck-board repair and return service for a customer-owned wooden pallet |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | one fixed site and intake cohort window; owner account and original-unit identifier scheme; pallet construction and dimensions with incoming condition and damaged board position; repair-order line and declared charge basis; replacement wood and nail specifications with sources and wood moisture basis; agreed return grade and grading evidence; matched handover and actual acceptance dates; coverage of rework and failed returns and their residual dispositions; previous treatment or marking status and absence of a new treatment or certification claim |

In a foreground data package, declare the qualifiers in the dataset metadata, process notes, reference exchange or equivalent fields. Protect customer identifiers in a public dataset while retaining joinable evidence for verification. Count the accepted service on the original unit; the pallet and any included replacement part are physical evidence for that service, not additional reference products.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_item_basis | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Use 1 item per accepted single-board repair service. The numerator records the closed intake cohort's in-scope activity and the denominator is the positive unique accepted item count. Preserve the native count basis, with one item equal to one observed accepted completion. |
| material_mass_basis | wood, nails and residuals | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Weigh net issues and residual streams with tare removed. Declare wood moisture on a stated wet or dry basis. Compare masses only on matched bases and retain the original measurements and any evidenced conversion. Count of boards, boxes of nails and whole pallet mass are reconciliation evidence. |
| electric_energy_basis | site electricity | Energy `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Meter electrical work in kWh and convert using 1 kWh = 3.6 MJ when the linked model requires MJ. Record meter position, supply location, voltage and the load boundary. |
| handling_fuel_basis | LPG handling when used | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Measure attributable LPG mass. If a compatible linked model uses energy, convert using the fuel lot's stated lower heating value and document units and source. Keep the fuel issue log and release coverage on the same amount. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | intake at a fixed repair site of an existing empty customer-owned solid-wood pallet, tagged or equivalently identifiable within segregated customer stock, with the reported damage, treatment state and intended return condition documented |
| starting_condition_role | customer asset in temporary custody for a separately ordered service |
| product_classification_scope | fixed-site repair consisting of replacement of a single damaged deck board and accepted handover of the original pallet |
| recursive_input_rule | track the incoming and returned customer pallet as a custody link, with no recursive charge of its past fabrication into the repair service |
| upstream_dataset_requirement | compatible supply for pre-sized solid-wood boards, steel nails, site electricity and applicable LPG, including actual supplier freight when absent from the supply link; actual residual recipient and treatment link |
| disclosure | site, cohort and accepted state; unchanged ownership and unit trace; actual material/energy basis; nonaccepted jobs, residual destinations, shared activity and direct-emission coverage; separate customer movement and treatment scope |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| intake_and_handover | service gate | Include reception, segregation, on-site handling, assessment, single-board work, grading, relevant rework, staging and handover to the owner at the service-site gate. Require the accepted grade and traceable acceptance of the original tagged unit, reconciled to the paid service line. Keep customer movement before intake and after the site handover, and separate treatment, grading and certification out of scope. | unsd-cpc-3-2025, sd-re-pallet-repair, mobile-pallet-repair-return, pallet-supply-usa-repair |
| closed_intake_cohort | included work and closure | All in-scope attempts in the declared intake cohort follow the same single-board service decision and grade. A job remains in that cohort until first accepted same-unit return or a documented terminal failure. Report any pending jobs and withhold a complete result until the intake cohort is closed. A finding of other damage during intake or work does not authorize another repair under this PCR. | sd-re-pallet-repair, mobile-pallet-repair-return |
| retained_custody | existing pallet and refused return | Carry the existing asset in the custody ledger. Do not model a new pallet supply or add the past manufacture to the service. An unrepaired original unit returned to its owner is a custody return. Include residuals handled by the provider only with documented destination and recipient responsibility. | mobile-pallet-repair-return, pallet-supply-usa-repair |
| linked_activities | supplies and treatment | Include actual board and nail production, electricity and any eligible handling fuel supply, supplier freight not already in the supply model and management of attributable residuals. Confirm linked units, material condition, geography and coverage. Keep material dispatch to treatment distinguishable from separately purchased customer pallet haulage. | usda-fpl-pallet-repair-2022 |
| onsite_releases | LPG and other attributable site releases | Document measured releases or a verified compatible integrated equipment inventory for actual LPG handling. A supply-only LPG model covers upstream fuel only. Separate direct elementary exchanges by substance and compartment when the integrated inventory does not cover them. If the integrated model already includes fuel supply, retain the measured LPG amount in the activity ledger and omit the duplicate standalone supply exchange. Keep the consumption and release bases matched, reconcile coverage once and disclose unresolved material releases as incomplete. | usda-fpl-pallet-repair-2022 |

## 6. Process Inventory Structure

The flow cards define the core foreground exchanges. Describe material ancillary inputs and direct releases actually used or observed on the route as additional atomic exchanges when supported by site evidence. State measured absence, supported exclusion or unresolved coverage for those applicable to the site.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| pallet_repair_return | Fixed-site single-deck-board repair and accepted return | required | customer retains title and the unit, repair route and return grade are verified | foreground service, with custody, task and site records by stage | 1 item |

### Process: Fixed-site single-deck-board repair and accepted return (`pallet_repair_return`)

#### Inputs

##### Product flows

###### Replacement solid-wood deck board (`replacement_deck_board`)

Record a purchased pre-sized solid-wood deck board and its actual material state and moisture. Reconcile issues and unused returns including repeat work on the same damaged board position.

- Selected flow: Solid-wood pallet deck board
- Flow property / unit: Mass / kg
- Amount rule: Net mass of issued boards attributable to the cohort, divided by the accepted count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `sd-re-pallet-repair`, `usda-fpl-pallet-repair-2022`

###### Steel pallet nails (`repair_nails`)

Use the native steel fastener identity for one declared purchased steel pallet nail specification per exchange. Record the nail material, type and coating and weigh net use. Keep other fastener types outside this route.

- Selected flow: Steel fasteners `ebfe08f5-42c8-484e-b39a-684a35981c24`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Net issued nail mass attributable to the cohort, including installed and discarded new nails, divided by the accepted count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_repair_material`
- Sources: `mobile-pallet-repair-return`, `usda-fpl-pallet-repair-2022`

###### Site electricity (`repair_electricity`)

Meter electricity attributable to repair tools, supplied on-site compressed air, grading, staging and electric handling where used. Attribute shared meters, including attributable idle demand, using measured workload at the equivalent duty.

- Selected flow: Low-voltage grid electricity at the repair site
- Flow property / unit: Energy / MJ
- Amount rule: Attributable kWh × 3.6 divided by the accepted count on the MJ basis.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usda-fpl-pallet-repair-2022`

###### LPG for on-site handling (`handling_lpg`)

Record the actual LPG grade used in the included on-site handler. For separately modelled equipment, use fuel-supply-only upstream data with separately evidenced foreground operation. Keep any coverage by an integrated equipment use dataset exclusive for the same fuel, operation and releases. Electric-only operation requires verified power and no combustion entry.

- Selected flow: Liquefied petroleum gas
- Flow property / unit: Mass / kg
- Amount rule: Verified attributable LPG burned plus documented attributable unburned losses, divided by N. Exclude unused fuel returned or carried forward and keep unexplained differences unresolved.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usda-fpl-pallet-repair-2022`

#### Outputs

##### Product flows

###### Accepted pallet repair service (`accepted_pallet_repair`)

Count the first accepted handover of the repaired original unit to the same owner. A grade decision, a bill, a trial or a pallet moved into dispatch on its own does not establish acceptance.

- Selected flow: Accepted single-deck-board repair and return service for a customer-owned wooden pallet
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `sd-re-pallet-repair`, `mobile-pallet-repair-return`, `pallet-supply-usa-repair`

##### Waste flows

###### Discarded solid-wood deck board (`deck_board_waste`)

Record the wood board removed at repair and discarded replacement boards from retries. Document embedded metal and other relevant condition at dispatch. Any metal still embedded belongs to the recorded board waste state and is excluded from the separate nail waste mass.

- Selected flow: Discarded solid-wood pallet deck board
- Flow property / unit: Mass / kg
- Amount rule: Actual net board-waste mass transferred, with retained amounts reconciled in waste stocks, divided by the accepted count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usda-fpl-pallet-repair-2022`

###### Segregated discarded nails (`steel_nail_waste`)

Record separately collected loose old nails and discarded new nails. Link the actual scrap recipient and downstream treatment.

- Selected flow: Discarded steel pallet nails
- Flow property / unit: Mass / kg
- Amount rule: Net mass of separately weighed nails leaving to the documented recipient, with stock reconciliation, divided by the accepted count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usda-fpl-pallet-repair-2022`

###### Intact failed pallet sent to waste (`failed_pallet_waste`)

Record an intact failed unit as waste only when the owner authorizes disposal and the provider handles it as a waste shipment. Use its actual condition and exclude any board or metal already recorded in separate waste streams.

- Selected flow: Discarded solid-wood distribution pallet
- Flow property / unit: Mass / kg
- Amount rule: Net mass of attributable intact failed units dispatched as waste, with stock reconciliation, divided by the accepted count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usda-fpl-pallet-repair-2022`, `pallet-supply-usa-repair`

###### Discarded separately captured solid wood dust from pallet repair (`captured_solid_wood_dust_waste`)

Use only when the included one-board work physically generates identifiable solid-wood dust that is separately captured and actually transferred for waste treatment. Record moisture basis, tare and actual receiver. Keep wood remaining on a discarded board or mixed waste with its documented combined stream.

- Selected flow: Discarded separately captured solid wood dust from pallet repair
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `usda-fpl-pallet-repair-2022`

##### Elementary flows

###### Fossil carbon dioxide from LPG handling (`handling_fossil_co2`)

For separately modelled LPG combustion, use the actual fuel's verified fossil carbon content or a compatible origin-specific measurement for that equipment and duty. Where origin is uncertain, retain the supported total and origin gap. Record a supported biogenic contribution separately if actually present. Keep the same covered emissions in a verified integrated model only once.

- Selected flow: Carbon dioxide, fossil
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or equipment-factor-calculated fossil carbon dioxide divided by the accepted count when expressly modeled.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usda-fpl-pallet-repair-2022`

###### Methane from LPG handler exhaust to air (`handling_methane`)

Record attributable exhaust CH4 from the actual equipment and interval, using measured mass or a documented compatible LPG engine factor. Keep unburned LPG and its documented loss fate separate.

- Selected flow: Methane from LPG handler exhaust to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `danish-epa-lpg-forklifts`

###### Nitrous oxide from LPG handler exhaust to air (`handling_nitrous_oxide`)

Use measured or source-compatible direct exhaust N2O with actual duty, engine fuel and aftertreatment coverage. Keep N2O separate from NOx.

- Selected flow: Nitrous oxide from LPG handler exhaust to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `danish-epa-lpg-forklifts`

###### Carbon monoxide from LPG handler exhaust to air (`handling_carbon_monoxide`)

Use direct source-specific CO mass measured or estimated on the documented LPG engine, activity and control basis.

- Selected flow: Carbon monoxide from LPG handler exhaust to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-lpg-spark-ignition`

###### Nitrogen oxides from LPG handler exhaust to air (`handling_nox`)

Use the documented NOx mass convention and verify its compatibility with the measured or factor-derived estimate and selected flow. Count a supported total or its evidenced constituents once for the same coverage.

- Selected flow: Nitrogen oxides from LPG handler exhaust to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-lpg-spark-ignition`

###### Filterable PM10 from solid wood dust emitted to air (`wood_dust_filterable_pm10_air`)

Use only for independently supported filterable mass of nominal aerodynamic diameter at most 10 µm actually released from the in-scope work. Verify particle identity, size convention and disjoint outlet coverage after any capture. Keep captured material and exhaust particulate separate. An indoor concentration or removed wood mass alone does not establish environmental emission.

- Selected flow: Filterable PM10 from solid wood dust emitted to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-pm-size-201a`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| separate_attribution | burden and physical quantities | Keep physical inventory and environmental attribution separate. When separating the route from other operations, use measurements from the same site and activity, including work and attributable idle loads. | usda-fpl-pallet-repair-2022 |
| retain_rework_and_failure | in-scope attempted work | Keep resources and waste from qualifying retries and terminal failures in the cohort numerator. Count no extra output for retries, unsuccessful attempts, unsettled returns, or rejected units. Where the unit switches to an excluded route, retain the in-scope work through the documented switch and separate all later work. | sd-re-pallet-repair, mobile-pallet-repair-return |
| attribute_shared_work | electricity, fuel and handling | Prefer dedicated measurements or verified directly attributable issue records. For a shared equipment pool, subtract separately measured other uses first and assign the remainder only with a documented physical driver calibrated against actual loads, such as metered work cycles for comparable duties. Reconcile the attribution to the shared total and disclose unresolved shares as incomplete. Prices are for service identification. | usda-fpl-pallet-repair-2022 |
| residue_and_asset | returns and residuals | Model the service as the single product. Customer assets remain custody transfers and discarded boards, nails and intact rejected units with authorized disposal retain their actual waste treatment burdens. Do not subtract avoided new pallet production, hypothetical service life, recycling substitution or energy recovery from foreground burdens. A genuine sale of residual products or conversion into repair stock changes this selected route and requires review. | mobile-pallet-repair-return, pallet-supply-usa-repair, usda-fpl-pallet-repair-2022 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody | pallet_repair_return | custody; acceptance; terminal outcome | intake, job, grading and release ledger | owner key; durable unit ID; lot; order line and charge basis; title retention; configuration; board position; intake time and damage; prior treatment or mark; attempt ID and status; grade required and achieved; return time and signed/electronic acceptance or failed disposition | Join actual receipt, work, grade and accepted handover records by owner, unit and job. Keep failed and switched jobs and verify chain of custody. | item | each receipt, attempt and exit | stated intake dates through terminal closure of all entries | single declared site, same route and grade | per declared reference flow | count reconciliation, no duplicates, evidence matched to owner, order and physical unit |
| cp_repair_material | pallet_repair_return | board and nail issues | receipts, lot inventory and issue records | job and attempt; board species or mix, condition and dimensions; moisture and basis; nail type, coating and mass; issued/unused returned amounts; opening and closing stock; supplier and freight boundary | Weigh net material by lot and reconcile stores with job and attempt records. Record board position and assigned nail specification. | kg | each issue, return and stock close | same closed intake cohort, all attempted work | same site and relevant supply lots | per declared reference flow | scale checks, stock reconciliation, material specifications and supply receipts |
| cp_electricity | pallet_repair_return | imported site electricity | meter readings and operating logs | meter position and timestamps; work and standby loads; supply voltage and location; equipment and actual use; shared-pool total and calibrated driver evidence | Read site meters or bounded submeters for tools, compressor and on-site handling as applicable. Attribute and reconcile shared load and verify conversion and background boundaries. | kWh; MJ | each shift or recorded pulse, reconcile at cohort close | hours serving the closed intake cohort | same site and attributable equipment | per declared reference flow | meter calibration, invoice or meter totals, load observations, no overlapping charge |
| cp_handling | pallet_repair_return | LPG and direct releases | net fuel and equipment inventory | fuel and equipment ID; fuel stock and fills; duty and measured workload; factor or integrated-model version; supply, equipment operation, substances and compartments covered | Reconcile LPG fill and stock change or metered fuel with logged equipment duty. Verify measurement factors or integrated use against actual fuel, equipment, duty and emission coverage. Record actual handler fuel grade and origin, engine or powertrain class and model, controls, load and duty, validated stock changes, returned cylinders or unused fuel, documented unburned loss and actual receiving fate. Determine applicable exhaust by actual equipment and activity. No default intensity is assigned. | kg; MJ when justified | each fill and work shift, reconcile at cohort close | loads and operating intervals serving the same cohort | same site and applicable handler | per declared reference flow | physical attribution reconciles to fuel mass; dataset boundary or measurement evidence supports release coverage |
| cp_residuals | pallet_repair_return | board waste; nail waste; failed pallet waste | waste segregation, weigh and destination ledger | job or attributable bin; origin; residual type and condition; embedded metal; wet mass/tare and wood moisture; opening/closing stock; receiver, transfer time and responsibility; treatment; owner disposal approval where needed | Weigh segregated streams and match inventory to transfer documents. Use custody return records for intact units returned to the owner. When in-scope work actually generates separately identifiable wood dust, link generation to actual work order and material. Keep captured dust and evidenced receiver, retained stock, and measured direct release distinct. Retain tare, moisture basis, capture boundary, observed outlet or fugitive path, sampling basis and actual air compartment. | kg | each bin weighing and dispatch, reconcile at cohort close | waste issued by all in-scope attempts in the cohort | declared site and actual handlers | per declared reference flow | calibrated scales, waste transfer receipts, destination and stock reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| closed_accepted_count | reference output | N is the number of distinct original physical pallets with a first accepted return on a qualifying closed job from the declared intake cohort. N = count of unique owner and unit keys with validated grade, repair service line and accepted handover. A subsequent new failure after accepted return can enter a separate intake cohort with traceable episode linkage. | cp_custody | positive N in item and one reference output per accepted item | sd-re-pallet-repair, pallet-supply-usa-repair |
| normalize_repair_cohort | each attributable exchange | Exchange per 1 item = attributable quantity over all in-scope work of the closed intake cohort divided by N. Require N > 0 and retain raw totals. With unmatched work or an open cohort, disclose the gap and withhold a complete normalized result. | cp_custody, cp_repair_material, cp_electricity, cp_handling, cp_residuals | quantity per 1 item | usda-fpl-pallet-repair-2022 |
| reconcile_material_issues | board and nail masses | Net cohort issue = attributable issues minus unused returns. Reconcile issues, return amounts and stock movement to purchases. Compare new material against installed, recovered, discarded and in-process material on compatible mass and moisture bases. Track removed original material as a separate contribution to residuals. | cp_repair_material, cp_residuals | cohort wood and nail mass in kg | sd-re-pallet-repair, usda-fpl-pallet-repair-2022 |
| convert_and_attribute_energy | electricity and LPG | Attributable electricity in MJ = attributable kWh × 3.6. Reconcile opening and closing LPG stock, fills, actual burn, unused returns and documented unburned losses on the matched pool. Include actual burned mass and any documented attributable unburned loss once in the supply-only product quantity, as physically attributable to this cohort. For energy multiply actual burned kg by applicable net calorific value when required. Keep observed noncombustion losses and their fates separate, retaining unexplained differences. Use the integrated equipment-use dataset only where its actual fuel, use and release scope is verified for the covered load, avoiding duplicate separately modelled inputs or emissions. | cp_electricity, cp_handling | Cohort attributable electricity in MJ and LPG supply and actual burn in kg, with the operation coverage retained | usda-fpl-pallet-repair-2022 |
| calculate_lpg_exhaust | handling_fossil_co2, handling_methane, handling_nitrous_oxide, handling_carbon_monoxide, handling_nox | For each applicable species, take measured mass or sum the independently attributable activity multiplied by a factor appropriate to the actual LPG handling equipment, fuel, control and duty over nonoverlapping intervals. Factors per fuel mass or energy use actual burn, with original units and compatible conversions recorded. Factors per work or time need matching measured operating evidence. Review other actual exhaust constituents where material, including particulate with known size basis and physically identified hydrocarbons. Keep exhaust distinct from handling losses and wood process dust. Use separately accounted supply and emissions or the verified integrated operation once for its covered exchanges. Demonstrated absence permits zero. Unknown nonzero or potentially material releases remain incomplete. | cp_handling; actual equipment/operation records, measured release or compatible factor and units, verified coverage | Attributable mass by species and actual air compartment before division by N | danish-epa-lpg-forklifts; epa-lpg-spark-ignition |
| reconcile_repair_wood_dust | captured_solid_wood_dust_waste, wood_dust_filterable_pm10_air | When the declared one-board work produces wood dust, sum the tared batch mass of separately collected material transferred to the evidenced receiver. Separately quantify actual emitted filterable PM10 using a compatible size-selective released mass result at the documented discharge point. Match actual time, capture and attribution to the cohort. Dust left in stock or attached to other waste stays in its actual fate. Deduplicate captured and emitted quantities, nominal size groups and overlapping transfer or treatment. Preserve unresolved actual material quantity and fate without using purchases or board cuts as salable or emitted dust estimates. | cp_residuals; actual generation tasks, capture and recipient records, applicable outlet measurement and release boundary | Disjoint captured waste kg and supported emitted particle mass kg before division by N | usda-fpl-pallet-repair-2022; epa-pm-size-201a |
| reconcile_residuals | physical wastes | Reconcile generated mass and opening stock to actual dispatch and closing stock by stream. Track remaining or unresolved amounts separately with their status and intended treatment. Link evidenced disposal only once and distinguish wood waste with embedded metal from segregated loose nail waste. | cp_residuals, cp_custody | kg by measured stream, recipient and fate | usda-fpl-pallet-repair-2022 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_unique_original | reference product | Confirm that the successful job used the original physical pallet from the same customer's intake stock, met the agreed grade and was accepted at handover. Reject aggregate evidence based only on a lot count or grade. | repair ticket and charge line, owner and unit join, grading record and acknowledged return |
| dq_closed_cohort | coverage | Declare intake window and closure date, reconcile all eligible intakes to first accepted return or documented failed closure, and preserve all in-scope work and resource data through closure. | intake, attempted work, rejection, custody exit and utility records |
| dq_site_quantities | power, fuel and materials | Retain measured quantities, basis, scope and allocation evidence. Report unknown consumption, shared coefficients or releases as incomplete; an evidenced absence can be zero. This route has no transferable default quantity ranges. | readings, stock and weighing records, condition and location qualifiers, release factors and integrated model boundaries |
| dq_fates | residuals | Document separately measured discard streams, any retained or returned material, actual destination and waste responsibility. Document why any apparent balance difference remains, using the stated mass and moisture basis and instrument uncertainty. | transfer and treatment records, scale/tare logs, owner disposal authorization and residual balance |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| val_coverage_precondition | complete result | Apply the checks to actual foreground records and the declared end state. Flag the affected finding when evidence is missing. A complete result requires positive matched output, quantified material exchanges and resolved coverage of applicable categories. |  |
| val_reference_service | declaration | Require exactly one 1 item reference product for the accepted repair service. Confirm that job, owner, original unit, single-board work, grade and acceptance evidence agree and that no replacement pallet product, failed job or duplicate denominator item was counted. | unsd-cpc-3-2025, sd-re-pallet-repair, pallet-supply-usa-repair |
| val_gate_cohort | context and period | Require one fixed site, one declared construction, dimensions and grade, and a single closed intake cohort. Verify the service line, handover point, recorded terminal outcomes and inclusion of all attributable cohort work including retries. A pooled substitution, switch to major repair presented as accepted, or untraceable same-unit return fails this reference check. | sd-re-pallet-repair, mobile-pallet-repair-return, pallet-supply-usa-repair |
| val_balance_and_coverage | inventory and linked models | Cross-check actual wood and nail issues, power, conditional LPG and wastes against the site ledgers on the same accepted denominator. Check all fuel release and waste destination links, stock changes and actual compatible units, prevent duplicate release or transport coverage and flag unknown values as incomplete. Suitability of a native identity or background model requires independent evidence. | usda-fpl-pallet-repair-2022 |
| val_handling_and_dust_sources | Actual LPG, exhaust and wood-dust paths | Verify actual handling fuel supply, source and documented burn or loss partition, compatible exhaust factors and exclusive integrated equipment coverage. Where wood dust occurs, require matched capture and measured release evidence or explicit gaps. Reconcile moisture basis, stock and actual receiver, maintaining disjoint collected and emitted amounts. | danish-epa-lpg-forklifts; epa-lpg-spark-ignition; epa-pm-size-201a |
| val_no_transferred_benefits | comparisons and claims | Require boundary-consistent comparisons with matched service, grade and closure. Forbid transferring provider cost, load or lifetime claims, or the broader repair/remanufacturing study's numerical values, to this route as foreground inputs or benefits. | sd-re-pallet-repair, pallet-supply-usa-repair, usda-fpl-pallet-repair-2022 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset or background_dataset for the declared fixed-site single-board service where an accepted, supported foreground dataset exists |
| downstream_use | model an observed repair service event in a separate pallet-use study using the accepted service count and matched gate |
| allowed_use | same solid-wood pallet construction, dimensions, damage and return grade, original-unit custody and geographic/temporal supply representativeness assessed |
| excluded_use | new or remanufactured pallet production, fleet or pool exchange, multi-board or structural routes, transport, certification, additional trips, avoided products or cradle-to-grave pallet results |
| required_metadata | site, intake and closure dates, configuration, return grade, stock trace, actual repairs and outcome records, installed material state, allocation drivers, outside activities and linked supply, release and waste coverage |
| required_quality_disclosure | counts for intake, accepted, nonaccepted and rework, measured data coverage, residual routing and outstanding evidence, uncertainty and material exclusions |
| update_trigger | change in owner-stock arrangement, damage or repair route, return grade, charging terms, site or gate, handling fuel or residual treatment |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-2025 | official_guidance | UN Statistics Division, Central Product Classification Version 3.0 Explanatory Notes, 30 June 2025, [p. 470, subclass 87159](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=470) | Official inclusion of wooden pallet repair or reconditioning; classification basis for the narrower service. |
| sd-re-pallet-repair | extension_guidance | SD Re Pallet, [Pallet Repair](https://www.sdrepallet.com/services/repair), single-board price line, board replacement, service return and quality sections | First-party evidence of a separately priced single-board service, material replacement and post-repair grading. |
| mobile-pallet-repair-return | extension_guidance | Mobile Pallet Service, [Pallet Repair & Return](https://www.mobilepalletservice.com/pallet-repair-return/) | First-party distinction between service-centre intake, minor repair, grading and owner return, and remanufacturing or sale. |
| pallet-supply-usa-repair | extension_guidance | Pallet Supply USA, [Pallet Repair and Refurbishing](https://palletsupplyusa.com/services/pallet-repair), fleet repair programmes and ownership FAQ | First-party evidence that the tracked original customer stock is returned in its repair-and-return programme; distinguishes stock swaps. |
| millwood-fixed-site-repair-case | extension_guidance | Millwood, [Pallet Recycling Program](https://www.millwoodinc.com/case-studies/pallet-recycling-program/), dedicated repair-and-return facility for a building materials customer | First-party report of a completed facility implementation and ongoing repairs, with a broader intervention than the selected single-board gate. |
| usda-fpl-pallet-repair-2022 | literature | Alanya-Rosenbaum et al., 2022, [Life cycle assessment of the wood pallet repair and remanufacturing sector in the United States](https://doi.org/10.1002/bbb.2379), 16:1342–1352, primary 2018 industry survey, modelling section and inventory tables | Identifies actual material, electricity, equipment fuel and residual exchange categories. The combined US sector cohort and modelling boundaries do not supply quantitative constraints for this selected service. |
| danish-epa-lpg-forklifts | method_factor | [Danish EPA, Fuel Use and Emissions from Non-road Machinery, Environmental Project 1092 (2006), §5.3.2](https://www2.mst.dk/udgiv/publications/2006/87-7052-085-2/html/kap05_eng.htm) | Documents CH4 and N2O as separate possible LPG forklift inventory species. Historic fleet values do not transfer to the actual handler. |
| epa-lpg-spark-ignition | method_factor | [US EPA, Exhaust Emission Factors for Nonroad Engine Modeling – Spark-Ignition, NR-010f, large SI LPG engine factors and Table 14](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P10081YF.TXT) | Supports factor applicability by actual nonroad spark-ignition fuel, duty mode, control class and pollutant. |
| epa-pm-size-201a | method_factor | [US EPA, Method 201A, §§1–3 (2020), stationary source size-selective particulate measurement](https://www.epa.gov/sites/default/files/2019-08/documents/method_201a_0.pdf#page=1) | Supports an applicable outlet's documented filterable PM size basis. Does not establish a condition, size distribution, or emission rate at the repair site. |
