---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.tyre-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Cold retreading service for customer-owned commercial road tyres

## 1. Scope and Applicability

Use this PCR for a paid workshop service that cold retreads one declared type of used commercial truck or bus pneumatic road tyre. The customer supplies and retains title to the identifiable casing and finished tyre. The workshop takes documented custody of the unmounted casing, screens it and applies a pre-cured tread with an uncured bonding layer. The service ends at the agreed workshop gate when the same casing first passes the agreed acceptance checks as a finished retread and is handed back to the owner or authorized representative. Include attempted work, rework, failed casings and attributable handling through that gate. This service is a subset of tyre manufacturing on inputs owned by others. See unsd-cpc-2025 and unsd-isic4-2211.

Exclude new tyre manufacture, hot mould-cure retreading, separately sold repair and regrooving, wheel mounting and rim service, casing purchase, sale or exchange, purchases of finished retreads, passenger-car, aircraft and off-road tyres, external pickup and delivery, use and eventual end of life of the returned tyre. Include repairs integral to a qualifying retread order. Separate bundled external carriage, wheel work and separately sold repair or disposal services by actual activity records. Review applicability if the package cannot be separated or first contractual acceptance requires off-site carriage or vehicle work.

Miami-Dade's award sheet distinguishes pre-cured cap work on county-supplied casings from vendor-supplied casing work. Washington's Michelin contract confirms retained purchaser title and documents return of casings rejected by nondestructive testing within a wider bundle. Wake County's solicitation specifies pre-cure and same-casing return by unique code, alongside other work and substitution provisions. These sources ground the proposed scope. Use the actual site's title, fee, custody, route and acceptance records for eligibility. Procurement estimates, warranty terms and bidder performance claims provide no measured workshop inventory or service-life equivalence. See miami-dade-retread-2014, washington-michelin-2021 and wake-county-retread-2026.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.tyre-manufacturing-services |
| classification_refs | See the manifest and canonical classification mapping for this narrower service scope. |
| covered_products | Fee-based cold-pre-cure retreading for one declared commercial truck or bus pneumatic road tyre type using the customer's own used casing. |
| excluded_products | New tyres, mould-cure work, vendor or exchange casings, finished tyre sales, separate repair or regrooving, wheel work, external carriage and vehicle use. |
| representative_product | One accepted workshop retread service on the same customer-owned casing. |
| production_route | Custody receipt and screen → buff and inspect → permitted integral repair where needed → fit pre-cured tread with uncured cushion gum → cure under pressure in an envelope → finish, inspect and hand back. |
| market_state | Unmounted finished retread accepted and handed back at the workshop gate under the retreading order. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete a paid cold-pre-cure retread and return the same customer-owned casing as an accepted finished commercial pneumatic road tyre. |
| How much | One completed service for one casing of the declared tyre type. |
| How well | The uniquely identified retread passes the order-specific condition, configuration and finish checks against the applicable acceptance specification. |
| How long or cycle | One qualifying order and first accepted workshop handback for each qualifying casing in that order. |
| reference_flow_link | retread_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Customer-owned commercial road tyre cold retreading service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | workshop and period; job and charge scope; input and output title and casing ID; vehicle application, size, construction, fitment, load index, speed symbol and specified tread; received condition and known casing history; actual cold-pre-cure route; inspection and cure and handback evidence; intake and rejected casing disposition; opening and closing carryover; burden assignment and coverage gaps |

Use the items property and unit-group basis for counts. Before native modelling, verify the distinct service flow and its compatibility with that basis. Retain the required qualifiers in the dataset or linked records.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_service | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each distinct casing and eligible order once at first accepted workshop handback. Repeated signoffs, rejects, replacements, uncollected work and invoice entries alone yield no service count. |
| measure_rubber | casing and material balance | Mass | kg | Keep count and mass distinct. Weigh the casing and finished return in matching unmounted states without rim, envelope or tare. Weigh additions and removed streams for the matched order. Use mass for physical reconciliation. |
| convert_electricity | attributable electricity | Energy `f6811440-ee37-11de-8a39-0800200c9a66` | MJ | Keep raw kWh, supply, meter and interval. Convert reconciled attributable electricity at 1 kWh = 3.6 MJ. Keep distinct energy supplies separate. Before binding `route_electricity` to a native exchange, verify the selected flow's declared property slot and document how its amount basis and unit preserve the attributable metered electrical energy. Retain the native property identity and leave the binding unresolved until compatibility is verified. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Documented workshop custody of identified previously used, unmounted non-waste casings submitted for screening by their owner under an eligible order. Record intake condition and disposition. |
| starting_condition_role | Customer material in temporary custody. Record physical quantities, condition and title. Attribute inherited casing burdens in the linked owner model under its declared method. |
| product_classification_scope | Paid cold-pre-cure transformation and first accepted workshop handback for one declared commercial road tyre type. |
| recursive_input_rule | Track internal movements, failed attempts and rework by casing and order. If bought processing forms part of the order, require continuous custody, an identified received state and an upstream activity split without overlap. A bought finished retread or exchanged casing requires another method. |
| upstream_dataset_requirement | Link actual provider materials, utilities and treatments to matched datasets. Identify where owner-side casing production and prior use burdens are modelled and apply those inherited burdens once in the coupled model. |
| disclosure | Declare the gate, qualified type, ownership, charge scope, actual materials and supplies, cohort and carryover, allocation, reject and residual fates, recipient and data gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_title | casing and fee | Verify retained customer title through intake, work and handback. Match charges to the qualifying activity and separate bundled services. Keep the returned physical tyre identifiable as a custody movement. Where an exchange would double count inherited burdens, preserve the count and mass in the linked custody ledger and place the casing's inherited burdens in the owner model once. | unsd-cpc-2025, miami-dade-retread-2014, washington-michelin-2021, wake-county-retread-2026 |
| boundary_gate | workshop activities | Include intake screening, holding and handling, preparation and qualifying integral repair, tread building, enveloping and curing, finishing, checks, rework, handback and attributable control and segregation. Link treatment caused by this work once. Carry work held after workshop release as custody with its burdens through handback. | bandag-process, washington-michelin-2021, wake-county-retread-2026 |
| boundary_streams | physical flows and destinations | Track each actual supplier material or utility, non-waste return, authorized discarded casing, captured solid residual and released substance separately. Record the applicable status and destination at each handoff. Demonstrate actual absence before recording a zero. | bandag-process, washington-michelin-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| cold_retread | Workshop cold retreading and handback | required | Eligible fee-based order, one declared type and continuous customer casing identity and title. | Consolidated workshop inventory with stage-specific activity, custody, material, utility and reject ledgers. | per 1 item reference flow |

### Process: Workshop cold retreading and handback (`cold_retread`)

Maintain linked job and batch stages for receipt and screen, buffing and inspection, any integral repair, building, enveloping and cure, finishing and inspection, holding and return, and residual handling. Add a separate exchange for each further actual material, packaging part, utility, water, waste and release species. Keep captured solid residues distinct from direct releases to air.

#### Inputs

##### Product flows

###### Customer-owned used pneumatic tyre casing (`casing_in`)

Count each uniquely tagged eligible-order receipt once, including casings that fail screening. Use the verified owner status and history.

- Selected flow: Customer-owned used pneumatic tyre casing
- Flow property / unit: Number of items / item
- Amount rule: Distinct casing receipts attributed to the cohort in item
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: washington-michelin-2021, wake-county-retread-2026

###### Pre-cured rubber tread strip (`precured_tread`)

Record the actual tread grade and supplier lot and weigh the net quantity used. Include attributable trimming and material charged to unsuccessful builds.

- Selected flow: Pre-cured rubber tread strip
- Flow property / unit: Mass / kg
- Amount rule: Net verified tread use in kg
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: bandag-process

###### Uncured retreading cushion gum (`cushion_gum`)

Record stock issue by formulation and weigh net use for bonding and for integral filling with the same material, including attributable losses.

- Selected flow: Uncured retreading cushion gum
- Flow property / unit: Mass / kg
- Amount rule: Net verified cushion gum use in kg
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: bandag-process

###### Reinforced tyre casing repair patch (`repair_patch`)

Record only when the actual retread includes this integral patch. Identify the patch type and actual mass, excluding separately sold repairs.

- Selected flow: Reinforced tyre casing repair patch
- Flow property / unit: Mass / kg
- Amount rule: Net verified patch use in kg when used
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: unece-r109-2026

###### Formulated rubber retreading cement (`rubber_cement`)

Record only when the specified cement is actually applied. Trace the product formulation and stock-adjusted mass. Track any evidenced constituent releases separately.

- Selected flow: Formulated rubber retreading cement
- Flow property / unit: Mass / kg
- Amount rule: Net verified cement use in kg when used
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: michelin-retread-process, unece-r109-2026

###### Reusable rubber curing envelope (`curing_envelope`)

Record workshop use where applicable. Track purchased envelopes by lot, cycles and retirement, and assign their supply to actual use with a verified life record. Moves and cleaning between cycles do not consume another envelope.

- Selected flow: Reusable rubber curing envelope
- Flow property / unit: Number of items / item
- Amount rule: Attributed envelope use from actual turns in item
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: bandag-process, ec-pef-2021

###### Grid electricity (`route_electricity`)

Use readings for actually grid-supplied buffing, building, vacuum and air, curing, inspection, extraction and handling loads. Include assigned idle and failed-cycle use and reconcile shared feeders. Separate any non-grid supplies.

- Selected flow: Grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Attributed measured electricity in MJ
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: bandag-process, ec-pef-2021

###### Natural gas (`natural_gas`)

Match metered gas to actual in-boundary firing intervals for the eligible cure equipment. Keep measured or supplied fuel conditions and the supplier calorific basis. Reconcile other metered loads and any unburned quantities separately. Electricity or externally supplied heat has no on-site natural gas combustion exchange. Apply the fuel and combustion coverage rule in calc_cure_flue_air.

- Selected flow: Natural gas
- Flow property / unit: Energy / MJ
- Amount rule: Attributed natural gas in MJ when used
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: ec-pef-2021

#### Outputs

##### Product flows

###### Customer-owned commercial road tyre cold retreading service (`retread_service`)

Record a qualifying service when the finished original casing first passes acceptance and is transferred at the workshop gate. Link the same tag and order through both events.

- Selected flow: Customer-owned commercial road tyre cold retreading service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `fixed_value`
- Specificity: `generic`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: miami-dade-retread-2014, washington-michelin-2021, wake-county-retread-2026

###### Customer-owned finished retreaded pneumatic tyre (`retread_casing_return`)

Count the same unmounted physical casing once as a custody return, with net mass in the supporting ledger. Preserve this evidence even when the physical flow is represented by a linked custody ledger to avoid burden duplication.

- Selected flow: Customer-owned finished retreaded pneumatic tyre
- Flow property / unit: Number of items / item
- Amount rule: Accepted physical custody returns in item
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: washington-michelin-2021, wake-county-retread-2026

###### Rejected used pneumatic casing returned to its owner (`rejected_casing_return`)

Use for a rejected casing physically returned without a waste handoff. Track the failed stage, reason and signed return. Link any later owner-side disposition separately.

- Selected flow: Rejected used pneumatic casing returned to its owner
- Flow property / unit: Number of items / item
- Amount rule: Distinct rejected custody returns in item
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: washington-michelin-2021, wake-county-retread-2026

##### Waste flows

###### Discarded rejected pneumatic tyre casing (`authorized_casing_discard`)

Use only after actual authorized waste handoff under the service order. Record unique tag and tare-corrected mass for authorized discard and verify treatment. Use a separate outcome from non-waste return.

- Selected flow: Discarded rejected pneumatic tyre casing
- Flow property / unit: Mass / kg
- Amount rule: Weighed authorized discarded casings in kg when present
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: wake-county-retread-2026

###### Captured waste tyre buffing rubber (`captured_buffings`)

Weigh segregated worn tread buffings and associated collected solids net of bins. Identify each captured stream and use only the actual waste or verified product fate. Keep both binned and extraction-collected material out of the measured filterable release to air. Where the material is a verified separately marketed product, use its actual product identity and residual allocation rule.

- Selected flow: Captured waste tyre buffing rubber
- Flow property / unit: Mass / kg
- Amount rule: Weighed buffings routed as waste in kg
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: bandag-process, ec-pef-2021

###### Waste pre-cured rubber tread offcuts (`precured_tread_offcuts`)

Keep offcuts of new pre-cured tread separate from removed old tread and from any verified usable offcuts kept in stock. Weigh the scrap at segregation.

- Selected flow: Waste pre-cured rubber tread offcuts
- Flow property / unit: Mass / kg
- Amount rule: Weighed waste tread offcuts in kg when present
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: bandag-process

###### Retired rubber curing envelope waste (`retired_curing_envelope_waste`)

Use for actually retired, identified rubber envelopes transferred as managed waste. Track tagged envelope history, actual retirement, tared discarded mass and first receiver. Keep repairable envelopes, usable spares and pending material on their actual stock or custody records. Attribute only the use-related share of a measured retirement where the envelope served several matched cohorts.

- Selected flow: Retired rubber curing envelope waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 item reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_retired_envelope`
- Sources: bandag-process, ec-pef-2021

##### Elementary flows

###### Carbon dioxide, fossil, to air (`direct_fossil_co2`)

Use only for the fossil fraction of attributable fuel actually fired in workshop equipment for the matched cure activity. Verify fuel identity and carbon origin, and quantify the fossil release under cp_cure_flue_air. If verified biogenic carbon contributes, record the supported release separately with its actual origin. Use the supplying dataset for upstream fuel supply and apply the recorded combustion coverage once.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Measured or supported direct fossil carbon dioxide in kg when present
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_cure_flue_air`
- Sources: us-epa-ap42-1-4-gas, ec-pef-2021

###### Methane, fossil, to air (`direct_fossil_ch4`)

Verify and record attributable fossil natural gas fired in the workshop, including documented startup or shutdown where covered. Metered supply leakage and process chemicals are separate sources.

- Selected flow: Methane, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 item reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_cure_flue_air`
- Sources: us-epa-ap42-1-4-gas, ec-pef-2021

###### Nitrous oxide to air (`direct_n2o`)

Verify and record measured or defensibly estimated N2O from the actual in-boundary fired equipment and operating state.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 item reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_cure_flue_air`
- Sources: us-epa-ap42-1-4-gas, ec-pef-2021

###### Nitrogen oxides as NO2 to air (`direct_nox`)

Verify and record applicable measured or factor-supported NOx on the explicitly reported NO2 mass basis. An aggregate reported this way is a single exchange.

- Selected flow: Nitrogen oxides as NO2 to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 item reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_cure_flue_air`
- Sources: us-epa-ap42-1-4-gas, ec-pef-2021

###### Carbon monoxide to air (`direct_co`)

Verify and record cO from in-boundary combustion under measured or matched equipment and operating conditions.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 item reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_cure_flue_air`
- Sources: us-epa-ap42-1-4-gas, ec-pef-2021

###### Sulfur dioxide to air (`direct_so2`)

Verify and record applicable verified combustion SO2, based on site measurement or a justified method using the actual fuel sulfur and source conditions. Resolve unknown sulfur or emission coverage explicitly.

- Selected flow: Sulfur dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 item reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_cure_flue_air`
- Sources: us-epa-ap42-1-4-gas, ec-pef-2021

###### Filterable particulate matter from retread buffing to air (`released_buffing_filterable_pm`)

Use for filterable particulate that actually reaches external air from the measured buffing operation after any installed control. Keep ducted and independently quantified fugitive releases traceable and distinct. Binned buffings and collector residues go to their recorded material fates. Assign a particle size fraction only to a matching, measured fraction.

- Selected flow: Filterable particulate matter from retread buffing to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded mass per 1 item reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 item reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_buffing_pm`
- Sources: us-epa-retread-buffing, us-epa-method-5

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocate_direct | order activity and shared loads | Directly assign measured inputs and loads by order. Subdivide meters before attributing shared energy. Use evidenced physical drivers, such as occupied chamber positions and time for comparable simultaneous loads after checking loading and energy response, or measured machine draw and recorded runtime. Assign startup, standby, compressor and extraction energy to the causal jobs or a documented common pool. Reconcile shares and show sensitivity for material shared loads. | ec-pef-2021 |
| allocate_failure | rejects, holds and rework | Retain all attributable screening, preparation, material losses, curing and repeat work, including failed attempts. Assign unavoidable common losses across a homogeneous completed cohort when causal evidence supports it. Carry held orders with their attributable quantities. Keep a separate activity ledger and withhold normalization if no services qualify. | washington-michelin-2021, wake-county-retread-2026, ec-pef-2021 |
| allocate_fates | custody and residuals | Physical returns of customer-owned casings receive no separate service count or co-product allocation. Assign residual treatment and authorized discard to the generating activity. If recovered rubber is independently marketed, document title, status, recipient and value, subdivide where possible and use a defensible physical relationship or justified alternative if multifunctionality remains. Apply the study recycling convention once. Avoid default avoided-product credits. | unsd-cpc-2025, washington-michelin-2021, ec-pef-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody | cold_retread | Order scope, intake and closure | custody_and_order_ledger | site, order, fee scope, title terms, casing tag, type and condition, owner, movement status, timestamp, WIP carry | Scan or transcribe the unique casing tag. Match the order and title to receipt and every terminal movement. Retain hold and reject records. | item | per casing receipt and movement, plus period close | opening custody through handback or other closure, including carry-in and carry-out | receipt, staging, WIP and handback | Count distinct casing and order keys by exclusive outcome, retaining event histories. | order, charge and title evidence, tags, signed movement and opening and closing registers |
| cp_acceptance | cold_retread | First accepted service and matching physical return | inspection_and_handback_record | order, tag, specification, screening, repairs, cure cycle and batch, test and result, final release, acceptance and handback times, signer, reject reason | Link screening, cure, checks and first acceptance to signed same-casing workshop transfer. Reconcile later reversals before retaining eligibility. | item | each check and first eligible handback or rejection | all attempts through first accepted handback or closure for the same order | inspection, curing and agreed workshop gate | Count distinct qualifying handbacks. Keep failed, canceled and held work with activity records. | qualifying specification, signed acceptance and custody, tests and correction history |
| cp_material | cold_retread | Net casing and added material masses | weigh_and_stock_record | tag, incoming and finished net mass, supplier, lot, formulation, issue, unused return, stock change, scale, tare, timestamp | Weigh unmounted casing and retread on calibrated equipment and verify net use by lot with issue, unused stock and residual measurements. | kg | per casing movement, material lot issue and period close | matched jobs including material and WIP carry | intake, stores, build stations and handback | Close stock, additions and removal by material and casing before cohort normalization. | calibration and tare, stock ledger, supplier and lot records, linked custody and fates |
| cp_utility | cold_retread | Electricity, process heat and shared activity | meter_and_cycle_record | supply, meter relationship, readings and interval, machine draw, startup and idle, cure load, occupied positions and duration, tags, orders | Read meters by interval and compare submeter sums and the site totals. Match curing and auxiliary loads to production logs. Measure each fuel separately and retain its conversion basis. | kWh, MJ, m3 where applicable, h | per meter interval and cure cycle, with period reconciliation | attributable operation and control through handback, including carry | retreading line plus common air, extraction and heat | Assign disjoint direct and supported shared loads and reconcile failed cycles and any unassigned loads. | calibration and meter logs, invoices, batch and runtime records, tested physical drivers |
| cp_envelope | cold_retread | Reusable curing envelope service | equipment_custody_record | envelope tag and batch, purchase quantity, commissioning and retirement dates, actual load and cycle, reuse, discard and destination | Track actual cycles by envelope and link occupancy to job and batch. Use verified historical completed cycles of the same envelope type and conditions for open envelopes, and reconcile estimates as verified service histories mature. | item, cycle | each use, inventory close and retirement | attributable use across opening and closing envelope stock | curing and envelope storage and cleanup | Assign the purchased envelope supply by attributable use cycles over supported service cycles. Reconcile remaining uses and record end-of-life treatment separately. | purchase and asset register, matched cure logs, retirement and receiving receipts |
| cp_cure_flue_air | cold_retread | Attributable fuel fired and resulting emissions | Firing and meter log, supply specification, source test or documented factor register | Equipment and meter ID, fuel and carbon origin, volume reference conditions or calorific basis, active firing intervals, failed runs and idling, source and control state, measured species or applicable factor, units and background coverage | Match active firing and fuel to the same cure cohort. Obtain attributable measured outlet mass or use a compatible fuel-based calculation. Verify background coverage and preserve gas supply, flue gas and separate heat supplies on their own boundaries. | kg, MJ or metered gas volume | Each firing and testing interval by equipment and operating state | Matched workshop activity and cohort cutoffs | Fuel supply meter, fired equipment and actual release point | per 1 item reference flow | Meter and fuel evidence, run and control logs, source measurement or documented factor fit and coverage |
| cp_buffing_pm | cold_retread | Filterable particulate from buffing to outside air | Operation, extraction, capture and outlet test records | Buffing activity, casing or interval ID, control and bypass state, duct ID, matched concentration and gas flow basis, size or measured fraction, uncertainty and test limits, documented fugitive source and separately captured mass | Use an applicable site test at the external outlet after any control. Pair concentration with actual gas volume for the same conditions. Measure applicable fugitive emissions separately by a suitable method and capture removed solids on stock and fate records. | kg, mg/m3, m3/h, h | Each applicable source, representative operating state and matched interval | Same buffing and extraction windows and verified casing cohort | Buffing station, actual external air outlets and separately evidenced fugitive points | per 1 item reference flow | Matched outlet testing, coverage and detection limits, equipment and control logs and weighed captured solids |
| cp_retired_envelope | cold_retread | Actual waste from reusable curing envelopes | Tagged equipment history, weighing and first disposition receipt | Tag, type, lot, commissioning and retirement, full service cycles and attributable job cycles, opening and closing state, net discarded mass, date and receiver | Link retired envelope mass and recipient to the tagged actual life history. Continue tracking in stock until handoff and distinguish repair or reissue from actual waste. | kg, cycle | Every actual retirement and documented transfer | Matched use history and actual disposition | Envelope register, workshop stock and first receiver | per 1 item reference flow | Tag, verified cycle history, scale and tare, disposition and receiving records |
| cp_fate | cold_retread | Reject, residual and release fates | segregation_and_fate_record | material or species, tag or batch, count or mass, cause, authorization, status, capture, movement ID, recipient, release method and medium | Count rejected tags and weigh separate buffings and trimmings net of containers. Confirm discard by authorized transfer and recipient. Measure releases or retain supported species-specific estimates separately from captures. | item for casings, kg for materials and releases | each reject, movement, measurement and external handoff | matched jobs and documented treatment | workshop and first verified external destination | Close each physical fate and control pathway once. Retain uncertainties and unresolved quantities separately. | reject and signed return records, weights, receiving and treatment records, release and capture evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| close_casing | custody and denominator | Opening custody plus unique new receipts must equal first accepted same-casing handbacks plus rejected returns plus authorized discard or other separately documented closures plus closing custody. Use mutually exclusive outcomes. Set N to distinct qualifying same-casing first accepted handbacks for the declared type and gate. Resolve duplicated, canceled, substituted and outstanding work without increasing N. | cp_custody, cp_acceptance, cp_fate | reconciled casing ledger and completed count N | washington-michelin-2021, wake-county-retread-2026 |
| normalize_inventory | all non-reference exchanges | For each exchange separately, add traced opening activity to measured or attributed new quantities for the cohort including eligible failed attempts. Withhold closing carryover and exclude unrelated assignments. Cancel internal moves. Divide the resulting cohort quantity by positive N once. Withhold normalization if N is zero or material closure or attribution is unresolved. | cp_custody, cp_acceptance, cp_material, cp_utility, cp_envelope, cp_fate | exchange amount per 1 item reference flow | ec-pef-2021 |
| share_supply | electricity and process heat | For each disjoint interval and supply subtract separately assigned direct metering from the encompassing pool. Assign the remainder using each activity's evidenced physical driver divided by the sum for all causal activities, including other orders. Reconcile shares and any unassigned load, accounting for idle and failed cycles. Convert electricity after attribution. | cp_utility, cp_acceptance, cp_custody | attributed supply quantity per interval | ec-pef-2021 |
| calc_cure_flue_air | On-site fossil CO2 and applicable natural gas combustion species | Use site release mass or multiply active matched fuel consumption by a documented factor covering the actual equipment, fuel, control and state. Match factor and fuel units, including calorific or standard volume basis, and reconcile pilot, failed and shared firing on the same meter. Subdivide compatible site sources where metered. Use upstream-only gas supply with independently inventoried combustion, or use verified gas-use background for the same covered species. Never add both for the same coverage. Follow positive N for normalization and disclose unsupported source, state or species coverage. | cp_cure_flue_air, cp_utility, cp_acceptance | kg of each supported combustion species per reference flow | us-epa-ap42-1-4-gas, ec-pef-2021 |
| calc_buffing_pm | released_buffing_filterable_pm | Use direct emitted mass, or sum matched measured concentration in mg/m3 times actual discharged gas volume in m3 on the same reference conditions and multiply by 10^-6 for kg. Add separately quantified and nonoverlapping fugitive mass if applicable and divide by positive N. Do not reapply capture or control efficiency to a post-control measurement. Keep collected buffings out of the air mass. | cp_buffing_pm, cp_fate, cp_acceptance | kg filterable particulate to air per reference flow | us-epa-retread-buffing, us-epa-method-5 |
| calc_retired_envelope_mass | retired_curing_envelope_waste | For each actual retired envelope with verified waste handoff, multiply its measured net waste mass by cohort-attributable service cycles divided by its verified total actual service cycles before retirement. Carry unidentified life or disposal open. Close the attributed masses to the actual measured retirement once across relevant cohorts. Divide attributable waste by positive N. | cp_retired_envelope, cp_envelope, cp_acceptance | kg retired envelope waste per reference flow | bandag-process, ec-pef-2021 |
| assign_envelope | reusable envelope supply | For each envelope type, divide attributable uses by verified total actual or supported service cycles per envelope. Sum the attributed envelope quantities and pass the cohort total to normalize_inventory. Document estimated remaining uses and reconcile premature failures. | cp_envelope, cp_acceptance | attributed envelope quantity before cohort normalization | bandag-process, ec-pef-2021 |
| reconcile_material | casing, materials and separated streams | Reconcile opening stock and WIP plus new receipts with closing stock and WIP, unused returns, incorporated materials and evidenced residuals and releases. Compare incoming casing plus net applied materials with finished or rejected body mass, removed streams and evidenced releases. Use consistent net masses and a tolerance justified by measurement uncertainty. Retain unexplained differences as gaps. | cp_material, cp_custody, cp_acceptance, cp_fate | stock, casing and residual balance with uncertainty | bandag-process, ec-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_identity | title, gate and first acceptance | Link order, owner, casing tag, received condition, cure cycle, inspection, first acceptance and signed same-casing return. Declare the specification governing the order. Keep ownership and service charges separately identifiable. | title terms, work order, fee records, custody register, cure history, signed QA and return or reject records |
| quality_inventory | material, energy and residual evidence | Disclose measured coverage, period, actual site and supplies, scale limits, tare, meter hierarchy, uncertainty, residual fate and cut-off, and sensitivity of shared loads. Separate evidence gaps from supported zeros. | calibration, invoice and raw measurements, batch records, supplier data, balances and receiving evidence |
| quality_native | exchange identity and background fit | Verify distinct native product, waste and release identities and required property references. Verify the service's items compatibility and the actual geography, technology and provider of each background link. Identify affected scope for unresolved links. | native direct-read records, supplier evidence and background provenance |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_scope | ownership, fee and route | Confirm retained title of casing and returned tyre, actual service fee, pre-cured tread and uncured bonding on one commercial road tyre type, the workshop gate and a defensible split of bundled work. Flag vendor substitution, ambiguous title or a gate following external transport. | unsd-cpc-2025, unsd-isic4-2211, miami-dade-retread-2014, washington-michelin-2021, wake-county-retread-2026 |
| validate_count | reference and outcome | Match the single 1 item service output to retread_service. Reproduce positive N from first accepted same-casing handbacks and check exclusive receipts, returns, discard and closing states against opening balances. Repeated passes, holds and substitution produce no additional qualifying completion. | washington-michelin-2021, wake-county-retread-2026 |
| validate_amounts | foreground inventory | Trace quantities to evidence. Reconcile stage, meter and material ledgers and check one cohort and denominator. Include attributable losses, failed and repeat cycles, holding and residual treatment and count each captured stream, release and inherited burden once. Report discrepancies and affected scope. | bandag-process, ec-pef-2021 |
| validate_firing_buffing_and_envelope | Actual firing, buffing release and retirement | Confirm equipment and fuel actually fired, covered intervals and exclusive background coverage. Verify each combustion species, measured buffing fraction and post-control boundary. Check captured waste, released mass, held envelopes, and actual retirement and receiver on distinct records. Retain unmeasured applicable releases and unresolved retirement as evidence gaps. | us-epa-ap42-1-4-gas, us-epa-retread-buffing, bandag-process |
| validate_claims | qualification and reuse | Report performed and skipped checks, completeness, limitations and unsupported links. An unresolved material identity, title, denominator, attribution or treatment path precludes a complete inventory claim. Acceptance records establish the service event. Regulatory approval, comparative tyre safety, mileage, lifetime and avoided replacement require separate evidence. | wake-county-retread-2026, unece-r109-2026 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Workshop cold-pre-cure service inventory within a matching owner fleet or tyre product model. |
| allowed_use | One qualifying retread service with the specified type, title retention, matching acceptance and plant handback, including attributable workshop treatment. Pair with the customer casing model as applicable. |
| excluded_use | Standalone manufactured tyre supply, casing exchange or sale, hot retreading, mounting, transport, rolling resistance, mileage, life or avoided-new-tyre claims. |
| required_metadata | Site and period, one tyre type, fee scope and title evidence, casing and order criteria, route and acceptance specification, matched intake, rejection and return totals, WIP cut-off, actual utilities, destinations and status of custody and waste movements. |
| required_quality_disclosure | Data coverage and gaps, representativeness, custody and inherited burden assignment, measurement and balance uncertainty, allocation and sensitivity, and utility and treatment evidence. |
| update_trigger | Recheck after changes in title, type, acceptance gate or specification, inputs, utilities, equipment, allocation, treatment, cut-off or coverage. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-2025 | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, pp. 473 and 479. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Subclass and Division 88 treatment of outsourcing, input and output title, and fees. |
| unsd-isic4-2211 | official_guidance | United Nations Statistics Division, ISIC Revision 4, class 2211. https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2211 | Includes rebuilding and retreading as manufacture and distinguishes tyre repair, fitting and replacement. |
| miami-dade-retread-2014 | official_guidance | Miami-Dade County, award sheet 8889-1/24, §7, Group 2, Services A and C, p. 4. https://www.miamidade.gov/apps/isd/StratProc/ProcurementNAS/pdf_files/8889124/8889124_14.pdf | Award sheet distinguishes county and vendor casings for pre-cured cap work and lists repair separately. |
| washington-michelin-2021 | official_guidance | Washington Department of Enterprise Services and Michelin, Master Contract 04020, §5.3 and Exhibit A, p. 16. https://apps.des.wa.gov/contracting/04020c.Michelin.pdf | Purchaser retains title to casings and receives documented rejects. The wider bundle also distinguishes acceptance from payment. |
| wake-county-retread-2026 | official_guidance | Wake County Public Schools IFB 251-26-270, pp. 7–9, official North Carolina eVP copy. https://evp.nc.gov/_entity/annotation/68eb25e3-6307-f111-8407-001dd80bcb64/863ea987-6d3e-ed11-9daf-001dd805ec0b?t=1772236800254 | Solicitation specifies pre-cure and tracked return by original tag. It also addresses rejects, distinct charges and contract-specific substitution. |
| bandag-process | handbook | Bandag, The Bandag Retreading Process, steps 1–7. https://www.bandag.eu/en/why-retread/the-bandag-retreading-process | Primary description of inspection, buffing, repair, pre-cured tread and uncured bonding, enveloped cure and checks. |
| michelin-retread-process | handbook | Michelin Commercial Tyres Australia, Retread tyre Technologies, steps 3–9. https://business.michelin.com.au/tyres/retreading-service/what-is-retread | Independent manufacturer evidence for cement where used, preformed tread, envelope curing and final inspection. No supplier performance or savings claims adopted. |
| unece-r109-2026 | standard | UN Regulation No. 109, commercial vehicle retreaded pneumatic tyres, EU published text 2026/308, §§2–3 and 6. http://data.europa.eu/eli/reg/2026/308/oj | Example of a market-specific specification for marking, inspection and conformity evidence. Apply the specification governing the actual order and jurisdiction. |
| us-epa-ap42-1-4-gas | official_guidance | [US EPA, AP-42 §1.4 Natural Gas Combustion, §1.4.2 and Tables 1.4-1 and 1.4-2](https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf) | Natural gas boiler and furnace emissions, species and mass reporting bases, and the importance of applicable equipment and controls. |
| us-epa-retread-buffing | official_guidance | [US EPA, AP-42 §4.12 emission factor documentation, §3.4.3](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100RGEV.TXT) | Primary retread buffing source test describes solid rubber particles and the collection device and outlet. Use actual site data for quantities. |
| us-epa-method-5 | official_guidance | [US EPA, Method 5, §§ 1 and 2](https://www.epa.gov/sites/default/files/2021-05/documents/method_5_-_2020_12_07_0.pdf) | Example of a stationary-source filterable particulate method where demonstrated applicable to the actual outlet and level. |
| ec-pef-2021 | official_guidance | European Commission Recommendation (EU) 2021/2279, Annex I, §§4.2 and 4.5. https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng | Inventory and multifunctionality guidance, including subdivision and physical allocation. |
