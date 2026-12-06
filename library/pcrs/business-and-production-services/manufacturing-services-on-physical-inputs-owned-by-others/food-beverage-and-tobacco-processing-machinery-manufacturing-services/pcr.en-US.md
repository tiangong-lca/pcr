---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.food-beverage-and-tobacco-processing-machinery-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll assembly of new stainless-steel augers for food-processing mixing tanks

## 1. Scope and Applicability

Use this PCR for retrospective site inventory of paid, off-equipment assembly of a new stainless-steel auger dedicated to the mixing tank of a conventional civilian solid-food processing line. The released article is one complete, independently identified mechanical auger assembly that serves the specified tank's mixing function. Its prepared stainless-steel shaft and principal stainless-steel flight components are physically supplied and owned by the customer before issue, and the customer retains title to the principal inputs and assembled auger through workshop acceptance and custody handback. The assembler may supply incidental hardware identified in the order. The conversion charge is separately identifiable from any procurement or delivery charge. Establish these facts for the same order, including a site and first release record.

CPC 3.0 subclass 88775 refers to the Division 88 note. The note defines outsourced manufacture on another unit's physical inputs, with the output owned outside the provider and service value measured by its fee. ISIC Rev. 4 class 2825 places manufacture of specialized food-processing equipment within the underlying activity. CPC 3.0 goods subclass 44522 includes parts n.e.c. for industrial food or drink preparation machinery under 44516. Apply the parts anchor only when the order and fitment evidence demonstrate the dedicated function of this complete auger for machinery within 44516. The service is a narrower subset of 88775. The physical assembly is separately represented in the custody ledger (`unsd-cpc3-food-machinery-services-2025`, `unsd-cpc3-food-machinery-parts-2025`, `unsd-isic4-food-machinery`).

S&B's completed tank-auger case documents a new, separately fabricated, assembled, checked and shipped food-industry article and supplier procurement of additional hardware. It leaves the precise food application, legal title, preparation state of customer inputs and conversion fee unverified. RELY separately offers mechanical assembly of food-equipment components and documents quote-specific ownership and customer-supplied or consigned stock options. Falcon separately offers complete auger assemblies distinct from loose flighting and describes actual customer-supplied shafts, pipes or tubes and quotation. Those offers establish commercial feasibility and distinguish the physical part from standalone stock. The three sources are different engagements; eligibility requires the actual study order and release records. The published sources supply no applicable foreground quantities or default ranges (`sb-food-tank-auger-case`, `rely-assembly-ownership-faq`, `falcon-auger-assembly`).

Exclude standalone generic conveyors and loose flighting, generic hardware, portable pumps, independently classified motors and their built-in motor variants, chemical-process mixers, parts for other machinery subclasses, and manufacture on the provider's own account. Exclude other food equipment, assembly of the entire mixing tank or line, food preparation itself, repair or retrofit of used equipment, external transport, field installation and commissioning, and later operation. Describe verified workshop records for LCA; this method supplies no manufacturing settings, use instructions or hygienic, performance or safety claims.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.food-beverage-and-tobacco-processing-machinery-manufacturing-services |
| classification_refs | CPC 3.0 88775, narrower service for a new complete stainless-steel auger dedicated to a solid-food processing mixing tank |
| covered_products | Separately charged workshop assembly of a new complete stainless-steel mixing auger from a customer-owned prepared shaft and principal flight components |
| excluded_products | Generic conveyors, standalone hardware, portable pumps, motors, parts classified elsewhere, whole tanks or lines, provider-owned goods, food processing, reuse or repair, transport, field work and use |
| representative_product | New mechanically complete auger, identified by part and revision, for the mixing tank of a specified conventional solid-food processing line within the 44516 machinery scope |
| production_route | Matched custody receipt, site assembly and attributable pre-release correction, first acceptance and workshop custody handback |
| market_state | Completed paid service at the first accepted workshop handback of the new customer-owned assembly |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed toll assembly service resulting in one new dedicated stainless-steel mixing-tank auger |
| How much | 1 item of accepted assembly service |
| How well | Complete mechanical assembly with the specified tank fitment, matching part and revision, and documented first workshop acceptance |
| How long or cycle | One closed workshop cycle from custody receipt through first accepted workshop handback |
| reference_flow_link | `auger_assembly_service_out` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll assembly service for a new stainless-steel food-processing mixing-tank auger |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Customer and assembler roles; same order and separate conversion fee; continuing title to the shaft and principal flight components and new assembly; dedicated food-processing tank fitment and part identifier and revision; workshop and cohort interval and lot or unit identity; first acceptance and custody handback; rework and residual responsibilities |

The reference item counts one service for each uniquely identified assembly that first meets the workshop handback gate. The physical assembly has a measured net mass in the custody ledger. Mass, number of principal pieces, billed hours and currency do not define the service denominator.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_first_handback` | service reference | Number of items | item | Count only unique complete assemblies at verified first accepted workshop handback. Use a serial or a signed non-overlapping lot and released count. Count a corrected then first accepted assembly once. Exclude holds, rejects, duplicates, and transport or installation records from the count. |
| `measure_auger_net_mass` | physical custody handback | Mass | kg | Link to the same release identity. Use the calibrated net weight of the complete as-released assembly, excluding crates and removable shipping supports. If only gross weights are retained, subtract measured tare for the same lot and configuration. Do not substitute catalog weights or derive a service count from mass. |
| `preserve_meter_units` | attributable purchased electricity | Energy | kWh, MJ | Keep the original reading unit and observe meter resets, multipliers and interval alignment. Convert kWh to MJ using 1 kWh = 3.6 MJ only when selecting the corresponding energy representation. Record the same electricity once. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Acceptance into workshop custody of the identified, physically present customer-owned prepared shaft and flight components under a qualifying separate-fee order |
| starting_condition_role | Entry of customer property to the provider's assembly-service foreground |
| product_classification_scope | A completed new assembly dedicated to the mixing tank of qualifying conventional solid-food processing machinery, released and handed back at the workshop |
| recursive_input_rule | Cancel internal issues, holds and routings against the original lot. Trace any earlier work outside the gate without expanding the service foreground. |
| upstream_dataset_requirement | In the assembled-article model, link manufacture of the customer-owned inputs once. Link provider-supplied ancillary inputs and attributable residual treatment to the service once. Check custody exchanges for any auto-linked upstream burden before adding the service. |
| disclosure | State site, period, order and part revision, title, fee, receipt and release, stock and mass reconciliation, meter allocation, and physical return and waste fate evidence. |

### Qualifying order and first handback

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_title_and_fee` | dedication, title and commercial scope | If the same order shows that the customer owns the physical prepared shaft and principal flight components at issue and the new assembly throughout processing and handback, record the actual separate conversion charge and classify the corresponding workshop activity as a service. If the principal inputs or assembly are acquired or sold on the provider's own account, or only a drawing, sample or incidental hardware was supplied by the customer, exclude the order. | `unsd-cpc3-food-machinery-services-2025`, `unsd-isic4-food-machinery`, `rely-assembly-ownership-faq` |
| `boundary_workshop_only` | site activity | Include attributable receiving and handling, assembly, in-shop correction and repeat inspection before first release, required workshop gate protection, and residual handling. Exclude antecedent manufacture of the prepared customer pieces, field activities and later use. | `sb-food-tank-auger-case`, `falcon-auger-assembly` |
| `boundary_first_handback` | first accepted gate | If the complete new assembly passes agreed workshop acceptance and the matching custody release is recorded, close the cycle at that workshop handback. If either record is missing, hold the unit outside the denominator pending evidence. An invoice, a shipment without release evidence, or a later field check alone cannot establish this gate. | `unsd-cpc3-food-machinery-services-2025`, `sb-food-tank-auger-case` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `auger_workshop` | Auger workshop assembly and first handback | required | Every qualifying closed site cohort | Customer material custody, paid assembly, attributable correction, acceptance and disposition | 1 item reference flow |

Capture each additional observed exchange under its actual material, energy carrier or emission identity. Include applicable site utility and residual burdens through the documented responsibility boundary. Keep packaging separate from article mass, and distinguish verified absence from missing or unmeasured exchange data.

### Process: Auger workshop assembly and first handback (`auger_workshop`)

#### Inputs

##### Product flows

###### Customer-owned prepared stainless-steel auger shaft (`customer_shaft_in`)

Record a physically received shaft linked to the customer's lot, part revision and custody evidence.

- Selected flow: Customer-owned prepared stainless-steel auger shaft
- Flow property / unit: Mass / kg
- Amount rule: Net received shaft mass attributable to the closed cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `rely-assembly-ownership-faq`, `falcon-auger-assembly`

###### Customer-owned prepared stainless-steel auger flight section (`customer_flight_in`)

Record physically received principal flight components by actual lot, part revision and custody evidence.

- Selected flow: Customer-owned prepared stainless-steel auger flight section
- Flow property / unit: Mass / kg
- Amount rule: Net received flight-section mass attributable to the same cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `rely-assembly-ownership-faq`, `falcon-auger-assembly`

###### Stainless-steel bolt (`provider_fastener_in`)

Include this assembler-supplied incidental fastener only when it is used and identified in the order. Identify any other specific fitting separately.

- Selected flow: Stainless-steel bolt
- Flow property / unit: Mass / kg
- Amount rule: Net actual bolt issue less internal returns to supply stock.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `sb-food-tank-auger-case`

###### Grid electricity (`grid_electricity_in`)

Attribute actual site electricity from the measured supply and shop branches. Match the work and meter time windows.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Direct metered electricity plus the physically justified share of measured shared loads.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-protocol-product-standard-2011`

###### Wooden shipping crate (`wood_crate_in`)

Include a crate only if supplied and used inside the workshop gate for the qualifying order. Keep it outside the assembly's net mass and record its custody separately.

- Selected flow: Wooden shipping crate
- Flow property / unit: Mass / kg
- Amount rule: Measured net crate mass attributable to actual workshop use.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `sb-food-tank-auger-case`

###### Argon for integral assembly welding (`joining_argon_in`)

Use only if the actual prepared shaft and flight assembly requires welding and verified pure argon is metered or reconciled for that joining. Record actual supply identity for mixtures. Bolted assembly or the supplier case alone provides no evidence for gas use.

- Selected flow: Argon
- Flow property / unit: Mass / kg
- Amount rule: Attributed net mass actually delivered to covered welds divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_integral_joining`
- Sources: `niosh-stainless-joining-measurements`; `ghg-protocol-product-standard-2011`

###### Stainless-steel weld filler issued for integral joining (`stainless_filler_in`)

Use for the actual documented filler grade and form issued to join the prepared shaft and flight sections or for qualifying pre-release correction. Autogenous joining uses no filler. Keep deposited metal, usable returns and separately documented unusable discard traceable.

- Selected flow: Stainless-steel welding filler metal
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable net filler drawn into work after stock and usable returns are reconciled, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_integral_joining`
- Sources: `epa-welding-ap42`; `ghg-protocol-product-standard-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Toll assembly service for a new stainless-steel food-processing mixing-tank auger (`auger_assembly_service_out`)

This quantitative reference is the documented first accepted assembly service, with one item for each qualifying assembly.

- Selected flow: Toll assembly service for a new stainless-steel food-processing mixing-tank auger
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-food-machinery-services-2025`, `sb-food-tank-auger-case`

###### Accepted stainless-steel mixing-tank auger assembly (`accepted_auger_custody_out`)

Record the physical handback of the customer's complete assembly independently of the service item. This row describes custody.

- Selected flow: Accepted stainless-steel mixing-tank auger assembly
- Flow property / unit: Mass / kg
- Amount rule: Measured net as-released assembly mass excluding shipping protection.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-food-machinery-services-2025`, `sb-food-tank-auger-case`

###### Unused prepared stainless-steel auger shaft (`unused_shaft_return_out`)

Use this transfer only if an unused customer-owned shaft actually leaves the workshop and is returned as usable property.

- Selected flow: Unused prepared stainless-steel auger shaft
- Flow property / unit: Mass / kg
- Amount rule: Net mass transferred on the signed unused-shaft return.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `rely-assembly-ownership-faq`

###### Unused prepared stainless-steel auger flight section (`unused_flight_return_out`)

Use this transfer only if an unused customer-owned flight section actually leaves the workshop and is returned as usable property.

- Selected flow: Unused prepared stainless-steel auger flight section
- Flow property / unit: Mass / kg
- Amount rule: Net mass transferred on the signed unused-flight return.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `rely-assembly-ownership-faq`

##### Waste flows

###### Segregated stainless-steel offcut (`steel_offcut_waste_out`)

Use this exchange for actual discarded steel offcuts with documented materials and destination. A technically recoverable offcut does not by itself establish recycling.

- Selected flow: Segregated stainless-steel offcut
- Flow property / unit: Mass / kg
- Amount rule: Measured net offcut mass across the actual waste handoff.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-protocol-product-standard-2011`

###### Discarded stainless-steel auger assembly (`intact_reject_waste_out`)

Use this exchange if an intact rejected assembly is disposed of with documented composition and treatment responsibility. If dismantled before handoff, account for each actual separated waste instead.

- Selected flow: Discarded stainless-steel auger assembly
- Flow property / unit: Mass / kg
- Amount rule: Measured net mass of the intact discarded assembly at handoff.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `rely-assembly-ownership-faq`, `ghg-protocol-product-standard-2011`

###### Separately transferred stainless-steel welding fume solids (`captured_weld_fume_waste_out`)

Use when extraction at the covered joining operation collects identifiable welding fume solids that are weighed and separately dispatched for documented treatment. Shared collector solids require defensible attribution. If residue remains with a used filter or other mixed waste, record the actual transferred material once. Keep stock and steel offcuts separate.

- Selected flow: Captured stainless-steel welding fume solids waste
- Flow property / unit: Mass / kg
- Amount rule: Attributed net measured mass of the separate waste transfer divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_integral_joining`
- Sources: `niosh-stainless-joining-measurements`; `ghg-protocol-product-standard-2011`

##### Elementary flows

###### Particulate nickel from integral joining released to ambient air (`joining_particulate_nickel_air`)

Use only where constituent-specific monitoring establishes particulate nickel reported as Ni at the actual final outdoor outlet of in-scope stainless-steel welding. Match the actual joining method, base metal, filler if used, extraction state and sampled particle fraction. Occupational samples and measured collector solids remain outside this release quantity. A total Ni result cannot identify a particular nickel compound.

- Selected flow: Particulate nickel as Ni to air
- Flow property / unit: Mass / kg
- Amount rule: Verified attributed mass of particulate Ni discharged at the final outlet divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_integral_joining`
- Sources: `niosh-stainless-joining-measurements`; `ghg-protocol-product-standard-2011`

## 7. Allocation and Co-product Handling

### Shared loads and unsuccessful assembly attempts

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocation_shared_loads` | measured utility and shared workshop activities | If an activity is separately measured for the cohort, assign its measured quantity directly. If a measured pool is shared, assign its remaining share using attributable readings or a matched, physically justified load driver across all users, including any unrelated orders. If readings are already included in a parent meter, subtract the directly attributed portions before partitioning the remainder. Disclose unassigned use and uncertainty. Fees or untested mass or time shares cannot substitute for a causal utility driver. | `ghg-protocol-product-standard-2011` |
| `allocation_rework_and_residuals` | pre-release correction and documented waste disposition | If an in-scope attempt fails or requires correction before first acceptance, keep the attributable activity, repeat inspection and actual waste in the numerator. If that unit later first qualifies, count it once on handback. Assign no service count to unreleased rejects. If a residual is returned for use, record its custody transfer. If discarded, trace its measured amount, recipient, responsibility and treatment. Support any recovery treatment and credit under the whole-study method and account for it only once. | `rely-assembly-ownership-faq`, `ghg-protocol-product-standard-2011` |
| `allocation_owner_article` | matching physical output and service | If the assembly is handed back under continuing customer title, record the physical article in custody and attribute the conversion burdens to the service. When linking to the customer's product model, attach input manufacture and the service once each. The transfer itself adds no co-product allocation. | `unsd-cpc3-food-machinery-services-2025`, `ghg-protocol-product-standard-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_title` | `auger_workshop` | Eligibility and title | Contract, issue documentation and fee record | order, owner and provider, work fee line, physical input title and lot, continuing output title, dedicated tank and approved part revision, effective dates | Match signed terms and fee to the actual issued equipment parts, site work order and release. Substantiate continuous legal title through handback. | record | Each order and relevant change | Before issue through first handback | Actual workshop under the qualifying contract | Retain only orders with all eligibility records | Signed contract, fee line, custody receipts, and configuration or fitment cross-reference |
| `cp_first_gate` | `auger_workshop` | Service count and physical release | Acceptance, rejection and handback ledger | order, part and revision, serial or non-overlapping lot and quantity, acceptance and release times, disposition, custody signatures | Join first workshop acceptance to the actual same-unit handback. Resolve holds and previous attempts, and confirm complete configuration. | item | Each event | Closed qualifying order cohort | Workshop acceptance and custody gate | Count unique qualifying first handbacks | Controlled release and custody receipts, non-overlap and event history |
| `cp_material` | `auger_workshop` | Assembly and custody mass | Part and material movement ledger with weigh records | part revision, material, owner, lot, opening stock, receipts, issues, releases, returns, discarded or other dispositions, closing stock, gross and tare, scale and time | Reconcile actual lot identity, stock and exclusive fates. Use calibrated net measurements, or gross minus matched measured tare, for actual transfers. | kg | Each transfer and cohort endpoints | Include matched opening and closing inventory at cycle cutoffs | Same workshop and custody area | Record receipts, accepted articles, returns and discard by material and lot | Calibrated scale or validated weigh records, tare evidence and signed material records |
| `cp_electricity` | `auger_workshop` | Purchased power and shared loads | Meter, activity and allocation ledger | meter and parent IDs, interval endpoints, readings, units and multipliers, site and order, load and duration for shared users, gaps and resets | Align activity and acceptance cohorts. Trace direct loads, then reconcile total shared fractions against parent measurements and all users. | kWh, MJ | Interval sufficient to distinguish attributable activity | Same work cycles and documented shared meter intervals | Identified shop meters and supply boundary | Sum direct and allocated shared use for included orders | Original meter readings, validated load evidence, accounted fractions and uncertainty |
| `cp_rework_fates` | `auger_workshop` | Rework, rejection, returns and waste | Nonconformance and recipient ledger | unit or lot, original event and correction or rejection, effort, release status, material, weight, custody owner, recipient and actual treatment or return authority | Link repeat activity to the original identity. Reconcile repair-before-first-release events and route each disposition to a verified release, stock, signed usable return or waste receipt. | record, kg | Each event and affected lot | Work through first gate or cohort close, with treatment evidence linked when available | Matching shop and attributed receipt or treatment | Aggregate only evidenced qualifying activity and distinct physical fates | Hold and reinspection history, disposition approval, weights and actual receipt or treatment evidence |
| `cp_integral_joining` | `auger_workshop` | Covered joining inputs and post-control fates | Work order, weld, supply, collector and outlet records | Part, observed method, base material, filler grade and form, gas identity and delivery, stocks, returns, joint use and discard, capture and outlet state, separated waste weight and handoff, Ni mass or concentration and discharge volume, particle fraction, operating interval and detection limits | Match the eligible joint or pre-release correction to actual records and the final outlet. Reconcile a shared collector or outlet over all users on a compatible physical basis. Exclude frame work and upstream preparation. | kg, source gas volume unit or mg/m3 and m3 | Each material use, separate transfer and monitored interval | Matched cohort and time coverage | Assembly bench or cell, actual waste handoff and outdoor outlet | per reference flow | Weld log, stock and calibration records, source partition, chemical and discharge measurements, treatment receipt |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_service_count` | `auger_assembly_service_out` | Count the unique complete first accepted handbacks under the verified orders as N. Require N greater than zero. Preserve attributable unsuccessful attempts in inventory while omitting them from N unless they later achieve a first accepted handback. | `cp_order_title`, `cp_first_gate`, `cp_rework_fates` | First accepted service items N | `unsd-cpc3-food-machinery-services-2025`, `sb-food-tank-auger-case` |
| `calc_mass_balance` | inbound custody, actual incorporation, stock and residuals | Net recorded weight equals gross weight less matched tare. Per identified material and provenance, reconcile opening stock plus external receipts with net accepted assembly mass attributable to that material, unused returns, discards, closing stock and any other documented outward disposition. Cancel internal movements. Verify the independently measured accepted total against the matched material contributions, and report any variance with the site's evidenced measurement tolerance. | `cp_material`, `cp_first_gate`, `cp_rework_fates` | Reconciled physical net quantities and disclosed variance | `rely-assembly-ownership-faq`, `ghg-protocol-product-standard-2011` |
| `calc_electricity_per_service` | `grid_electricity_in` | Sum attributable direct electricity and the allocated balance of measured shared electricity, then divide by the same positive N. Preserve the original meter unit and multiply a kWh result by 3.6 only to express that same result in MJ. | `cp_electricity`, `cp_first_gate`, `cp_rework_fates` | Electricity per reference flow | `ghg-protocol-product-standard-2011` |
| `calc_integral_joining` | joining_argon_in, stainless_filler_in, captured_weld_fume_waste_out and joining_particulate_nickel_air | Measure actual net argon delivery in mass or convert compatible metered volume using verified density. Filler draw equals attributable opening stock plus issues less closing stock and usable returns. Keep separately measured unusable discards, deposited metal and fume fates distinct. Use the separately transferred net captured mass and the independently measured outlet Ni mass where each applies. For concentration data multiply compatible Ni concentration by discharge volume on the same interval and convert mg to kg. Keep Ni composition and particle basis, with no duplicate addition to a total particulate or equivalent-Ni quantity. Retain unmonitored intervals and non-detects separately. | `cp_integral_joining`, `cp_rework_fates` | Attributable kg by distinct flow before ordinary normalization | `epa-welding-ap42`, `niosh-stainless-joining-measurements`, `ghg-protocol-product-standard-2011` |
| `calc_exchange_per_service` | attributed materials, physical transfers, waste and direct releases | Divide each independently observed, attributed exchange by the same positive N, keeping its unit, material identity, direction and fate. Include pre-release corrective burdens and assign mutually exclusive stock, reuse and discard dispositions. | `cp_material`, `cp_first_gate`, `cp_rework_fates`, `cp_integral_joining` | Atomic measured or derived exchange quantities per reference flow | `ghg-protocol-product-standard-2011`, `rely-assembly-ownership-faq` |

### Data Quality Requirements

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_scope_join` | cohort inclusion | Link actual dedicated fitment, order and revision, customer title, independent conversion fee, and first release with custody handback for the same new assembly. | Ordered configuration, signed contract, linked fee, custody and release records |
| `dq_cohort_alignment` | all measured or derived quantities | Align utility activity, stock cutoffs, events and release counts by order, site and revision. Identify remaining work in progress explicitly and exclude its separable inventory from this closed cohort while retaining attributable unsuccessful attempts. | Cohort crosswalk, dated stock and utility readings, first-release ledger and variance records |
| `dq_fate_and_completeness` | residuals, untreated gaps and native links | Distinguish verified absence, pending measurement and unknown fate. Document and evaluate any unreconciled balance or proxy. Confirm compatible native identities independently before native linkage. | Material and recipient receipts, metering and uncertainty records, dataset identity evidence |

## 9. Validation Rules

### Incomplete custody or workshop evidence

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_first_workshop_gate` | applicability and cohort identity | If title, physical issue, fee, fitment or first accepted handback cannot be matched to the same identifiable new assembly, mark applicability inconclusive and withhold the reference count for that unit. If the evidence positively shows a provider-owned article, used-equipment repair or field-only service, reject applicability. | `unsd-cpc3-food-machinery-services-2025`, `unsd-cpc3-food-machinery-parts-2025`, `rely-assembly-ownership-faq` |
| `validate_count_and_mass` | reference and physical custody | Verify that the reference is 1 item and links only to the service row. Independently reconstruct N from unique first accepted handbacks, and reconcile measured net physical mass for the same order population. If a mass variance remains beyond evidenced tolerance or the numerator and denominator populations differ, mark the related inventory check incomplete. | `sb-food-tank-auger-case`, `ghg-protocol-product-standard-2011` |
| `validate_utility_and_fates` | attribution and completeness | Check the meter interval partition and allocation evidence, and match each residual to one documented disposition. If a material utility branch, stock movement or disposal fate cannot be resolved, disclose it as missing and withhold completeness. Missing readings do not establish zero, and mere scrap sale or recoverability does not substantiate a treatment credit. | `ghg-protocol-product-standard-2011`, `rely-assembly-ownership-faq` |
| `validate_coverage` | incomplete or contradictory evidence | If submitted evidence is incomplete or contradictory, distinguish failed applicability from an applicable order with missing inventory values. Record which checks were performed and which were skipped, with their evidence or reason. | `ghg-protocol-product-standard-2011` |
| `validate_links` | downstream linkage | Preserve the distinct service and physical custody identities. Verify exchange-native compatibility before linkage and check the customer product model for duplicate input or treatment burdens. Use local evidence for site quantities. | `unsd-cpc3-food-machinery-services-2025`, `ghg-protocol-product-standard-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific retrospective workshop assembly service foreground for one first accepted dedicated auger |
| downstream_use | Link to matching customer article and cohort once, with separate upstream production of customer materials and post-handoff stages |
| allowed_use | Inventory of the qualifying toll conversion and comparisons for matched dedicated parts, gate, ownership and site scope |
| excluded_use | Whole auger or tank footprint, own-account sale, generic conveyor, field work, use of equipment, and any technical, safety or regulatory claim |
| required_metadata | Dedicated fitment and revisions, order and fee, continuing title, physical issue, site, period, unique acceptance and release, stock and mass balance, measured utility splits and residual responsibilities |
| required_quality_disclosure | Scope and order evidence, unresolved native identities, unmeasured exchanges and verified absences, meter and mass uncertainty, and actual waste fate or uncertainty |
| update_trigger | Change in title or fee, dedicated fitment or specification, input preparation or material, boundary or gate, site utility attribution or treatment responsibility |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-food-machinery-services-2025` | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 483](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=483) | Division 88's legal and fee criteria and subclass 88775 |
| `unsd-cpc3-food-machinery-parts-2025` | official_guidance | [UNSD CPC 3.0 structure, 30 June 2025, subclasses 44516 and 44522](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Structure_30Jun2025.csv) | Dedicated goods scope for the custody article and host equipment, with a distinct service output |
| `unsd-isic4-food-machinery` | official_guidance | [UNSD ISIC Rev. 4 class 2825 explanatory notes](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2825) | Food-processing machinery activity and sector exclusions |
| `sb-food-tank-auger-case` | literature | [S&B Metal Products, Food Industry Stainless Steel Tank Auger Assembly case study](https://www.sbmetal.com/case-studies/custom-metal-fabrication-of-a-stainless-steel-tank-auger-assembly-for-the-food-industry/) | Completed workshop assembly, inspection and shipment, and separate procurement of ancillary hardware. Exact application, principal input ownership and fee are unverified. |
| `rely-assembly-ownership-faq` | literature | [RELY Contract Manufacturing FAQ, questions 8, 13 and 14](https://relycm.com/frequently-asked-questions/) | Separate commercial evidence for assembly quotes, consignment and inventory ownership, and food-equipment component assembly. No specific auger delivery or legal-title chain is established by the offer. |
| `falcon-auger-assembly` | literature | [Falcon Industries, Custom Auger Screw Manufacturing and Assembly](https://falconindustries.com/products/screw-auger-flights/) | Separate offer for a complete assembly, actual customer-supplied shafts, tubes or pipes, and quotations. A generic auger offer supplies no evidence for the study's dedicated fitment, title or fee. |
| `epa-welding-ap42` | official_guidance | [US EPA AP-42 §12.19, Electric Arc Welding](https://www.epa.gov/sites/default/files/2020-11/documents/c12s19.pdf) | §§12.19.1–2 distinguish joining with or without separately supplied filler and process-specific emissions. No table factor is transferred to uncharacterized GTAW. |
| `niosh-stainless-joining-measurements` | literature | [Personal and Area Exposure Assessment at a Stainless Steel Fabrication Facility](https://stacks.cdc.gov/view/cdc/249293/cdc_249293_DS1.pdf#page=7) | Reported argon use on actual GTAW shifts and particulate metal observations, including Ni. Personal and area monitoring here is occupational evidence and supplies no outdoor outlet rate. |
| `ghg-protocol-product-standard-2011` | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard, chapters 8 and 9](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Primary records, avoidance of duplicate allocation and justified causal physical partitioning |
