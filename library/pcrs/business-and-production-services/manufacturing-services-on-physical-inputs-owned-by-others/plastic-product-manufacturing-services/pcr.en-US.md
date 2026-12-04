---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.plastic-product-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll injection moulding of virgin polypropylene protective packaging caps

## 1. Scope and Applicability

This PCR covers one separately charged moulding service on one customer order at one site. The moulder uses a pre-existing mould and a traceable grade of customer-owned virgin polypropylene (PP) pellets to make one specification of one-piece, unlined protective cap for ordinary shipping or storage packaging. The same customer owns the resin, work in progress and formed caps throughout. The service is completed at the moulder’s handoff of the first order-conforming accepted batch to the customer or the customer’s designated pickup agent. A contract may authorize release on the customer's behalf. Release then requires linked handoff evidence before any output enters the denominator.

CPC 3.0 subclass 88520 refers to Division 88. Determine applicability from the physical inputs and output, legal title, actual order and the separately identified conversion fee. Record resin and cap title separately from who proposed the specification, supplied CAD files, owns the mould, holds custody, carries risk or arranges delivery. A customer-provided resin shipment or customer-owned tool alone is insufficient. In particular, a contract may accept customer resin while the processor sells the goods. The fee documents the character of the transaction and supplies no physical denominator or allocation driver. [unsd-cpc30-2025]; [protolabs-customer-resin]; [eck-customer-resin]; [melet-terms]; [chemical-connections-title].

UNSD’s plastic packaging goods subclass 36490 describes the type of physical cap produced. Sale of a cap by a processor owning the resin or finished cap belongs on the goods side of the classification boundary. The moulding service qualifies as a narrower instance of subclass 88520. Other plastic conversion routes and orders remain outside this method. Examples include dip or blow moulding, film production, compounding, multi-material overmoulding, pressure-retaining or safety-related hardware, and food-contact, pharmaceutical, medical or similarly regulated applications. Resin manufacture, independent design or tooling manufacture, stand-alone packing, offsite freight, downstream use and end-of-life are separate operations. [unsd-cpc30-2025]; [stockcap-tube-caps]; [mpc-virgin-pp-caps].

Public evidence demonstrates a virgin customer-supplied resin route and the existence of injection-moulded packaging closures and virgin PP caps. It does not document one order combining this exact cap, continuous title, a separate fee, acceptance, physical handoff and measured environmental results. Establish each condition from the actual order.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.plastic-product-manufacturing-services` |
| classification_refs | See the manifest and the canonical CPC 3.0 mapping for the accepted relation. |
| covered_products | Fee-based injection moulding of a single specification of unlined, one-piece virgin PP cap for temporary protective shipping or storage packaging from continuously customer-owned resin. |
| excluded_products | Sale of finished caps by the moulder, mould or resin manufacture, stand-alone design and logistics, other conversion routes, and caps with safety, pressure-retention or regulated-contact requirements. |
| representative_product | Removable push-on end cap for an ordinary protective shipping or storage tube, checked against its declared fit and condition criteria. |
| production_route | Receive identified virgin PP and use an existing tool at one site; include necessary setup, moulding, cooling, trimming, checks, authorized same-order rework and handoff preparation. |
| market_state | Completed fee-based conversion service at the moulder’s handoff gate, with traceable customer-owned caps accepted under the order. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completion of qualified toll injection moulding of one protective packaging cap specification under one customer order. |
| How much | Service for 1 kg net mass of accepted caps from the first order-conforming batch handed off at the moulder gate. |
| How well | Meet the agreed drawing revision, fit and condition criteria, disposition rules and lot traceability. Preserve the authorized acceptance record. |
| How long or cycle | One order cohort through first conforming acceptance and moulder-gate handoff, with associated residue and stock reconciliation. |
| reference_flow_link | `moulding_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll injection moulding service for virgin polypropylene protective packaging caps |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | site and country; order and run cohort; resin grade and lot; title and fee evidence; cap specification and drawing revision; ordinary protective use; inspection and acceptance authority; first accepted batch and handoff identifier and date; net mass method and uncertainty |

The mass measures the service through the accepted physical output. Declare the physical cap handoff separately in the custody ledger, with no second supplied reference and no allocation share. The service requires a compatible native service flow before it can be bound to a native dataset. A plastic cap or PP resin identifier represents a different physical flow.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `net_reference` | Reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use accepted net cap mass from the same first conforming handed-off cohort. Weigh bare caps, or subtract independently measured container and packaging tare on a calibrated scale. Exclude runners, purges, damaged pieces, samples retained or destroyed and stock not handed off. |
| `accepted_count` | Documented count used to determine accepted mass | Mass | kg | Count accepted handed-off pieces by documented mass class within the same specification, lot and run. Derive each class mean from a representative verified net-mass sample of that class and retain sampling, scale and uncertainty evidence. Reconcile counts to release and handoff. Never use catalogue mass, nominal cavity count or resin mass as the conversion. |
| `energy_units` | Metered electricity | Energy | kWh or MJ | Retain the original metered kWh and its meter boundary. If reporting in MJ, convert using 1 kWh = 3.6 MJ. Do not report or add both representations as separate flows. |
| `independent_balance` | Physical PP custody and conversion balance | Mass | kg | Keep separately measured component masses, including origin in mixed purge where evidenced. Determine closure against documented scale, sampling and stock-accounting uncertainty. Do not use the closure residual to estimate an unmeasured exchange. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified virgin PP received into documented customer custody stock at the moulding site for an agreed cap specification, an existing mould and a separable moulding fee. |
| starting_condition_role | Physical customer material enters the site account without transfer of title; eligibility is established before measuring the service. |
| product_classification_scope | A subset of fee-based plastic product conversion services on another unit’s input; the physical cap is a plastic packaging article. |
| recursive_input_rule | Keep same-order internal transfers and authorized same-cohort regrind inside the foreground. Link any independently incurred external activity once at its own boundary with evidence, and leave repeated service linkage or circular relationships unresolved. |
| upstream_dataset_requirement | Disclose resin grade, origin and actual net supply requirement; bind compatible external resin, electricity, consumables, packaging and treatment datasets once where applicable to the chosen system model. |
| disclosure | State accepted and handed-off quantities, cohort dates and remaining stocks, treatment responsibilities, data coverage, and how the physical customer material and its upstream supply are carried in the linked study. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_order_eligibility` | Every order | Match the actual specification, agreed title terms and separately identified fee to the custody receipt, order, acceptance and handoff. Obtain evidence for work in progress and finished cap title through the entire order. Hold eligibility when title or the qualifying charge cannot be determined. | `unsd-cpc30-2025`; `eck-customer-resin`; `melet-terms`; `chemical-connections-title` |
| `boundary_conversion_gate` | Site foreground | Include agreed receipt and handling, ordinary operation of the existing mould, setup and shutdown, failed attempts, energy draws while the order occupies the equipment, attributable cooling and auxiliaries, inspection, authorized rework, in-gate handoff preparation and attributable residue handling. End the foreground at moulder-gate handoff and exclude subsequent freight. Keep offsite treatment as a separately linked burden where applicable. | `protolabs-order-materials`; `nist-injection-energy-2010`; `ifc-plastics-2007` |
| `boundary_material_link` | Customer material and finished caps | Keep gross receipt, stocks, unused return and accepted physical cap handoff visible. For the service foreground, disclose the customer PP requirement grossed up for attributable losses and adjusted for unused returns and stock changes by the ledger. In a linked cradle-to-gate cap study account for net consumed customer PP once with a compatible background dataset. Document whether the service data already carry that supply before combining results. Apply the same check to transport packaging included with upstream resin. | `unsd-cpc30-2025`; `eu-pef-2021` |
| `boundary_exchanges` | Utilities, consumables and residues | Inventory crossing flows at the actual gate, separately by identifiable exchange. Record cooling-loop makeup and actual discharge, with circulating water internal. Screen polymer residuals, shipping packaging, auxiliaries, releases and treatment from site evidence. Record pollutant and receiving compartment individually if present; keep unresolved quantities visible. | `ifc-plastics-2007`; `pp-cooling-audit-2018` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `mould_order` | Single-order PP protective cap toll moulding | `required` | Qualifying order from gate receipt through first accepted handoff and attributable closeout | Fee-based service with separate physical custody ledger | 1 kg accepted-cap service at the handoff gate |

### Process: Single-order PP protective cap toll moulding (`mould_order`)

#### Inputs

##### Product flows

###### Customer virgin PP receipt (`resin_received`)

Enter the net receipt of the order’s documented virgin pellet grade as a physical custody movement. Use the supplier grade sheet and lot label. Record contained compounding constituents only within the supplied formulation.

- Selected flow: polypropylene granulate (PP) `4f19f11d-7b3b-11dd-ad8b-0800200c9a66`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Report gross net-of-packaging PP receipt for the order.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_resin`
- Sources: `protolabs-customer-resin`

###### Imported grid electricity (`grid_electricity`)

Include press and attributable ancillary loads once. If a shared compressor, chiller or transformer is already captured within the supply measurement, account for its share inside that measurement. Match actual grid, voltage and period before selecting a provider.

- Selected flow: Grid electricity delivered to the moulding site
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Report attributable site-gate grid draw in MJ using the measured supply and reconciled job allocation.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `nist-injection-energy-2010`; `pp-cooling-audit-2018`

###### Tap water for moulding support (`tap_water`)

Include actual municipal tap-water makeup and separately identify actual wet-cleaning uses within the underlying water ledger. The native flow applies to supplied tap water only. Verify supply and meter basis, and document measured conversion when readings are volumetric.

- Selected flow: Tap water `d1e0e36c-07f0-4a75-bdcb-efb5d9e2ac36`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Report attributable metered tap-water mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water`
- Sources: `ifc-plastics-2007`; `pp-cooling-audit-2018`

###### Hydraulic oil top-up (`hydraulic_oil`)

Conditional on actual use in attributable equipment. Use the identified formulation and verified stock/service records for the order share.

- Selected flow: Mineral hydraulic oil formulation
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Report the attributable measured oil top-up.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `ifc-plastics-2007`

###### Handoff carton consumed (`carton_input`)

Include an actual newly used corrugated carton attributable to handoff preparation. Record verified packaging mass outside accepted cap mass. Distinguish new packaging use from reuse or custody of packaging already represented upstream.

- Selected flow: Corrugated shipping carton
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Report the verified mass of newly consumed corrugated cartons.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `stockcap-tube-caps`; `eu-pef-2021`

#### Outputs

##### Product flows

###### Reference conversion service (`moulding_service`)

The quantitative reference is the completed moulding service associated with accepted net cap mass. Its distinct goods-equivalent mass is documented in the handoff ledger.

- Selected flow: Toll injection moulding service for virgin polypropylene protective packaging caps
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: 1 kg
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `unsd-cpc30-2025`

###### Customer cap handoff memorandum (`caps_handoff`)

Physical custody memorandum for accepted caps transferred at the gate. Keep one net cap mass in the material closure and one service output in the model. This row cannot generate a separately supplied product, coproduct credit or second denominator.

- Selected flow: Customer-owned virgin polypropylene protective packaging cap
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Report the independently accepted and handed-off net cap mass on the declared basis.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `unsd-cpc30-2025`; `stockcap-tube-caps`; `mpc-virgin-pp-caps`

###### Unused customer PP returned (`resin_returned`)

Record verified same-grade unused pellets returned as a custody transfer. Identify any carryover stock separately. Exclude these outgoing kilograms from consumed customer resin and do not credit a supply displacement.

- Selected flow: polypropylene granulate (PP) `4f19f11d-7b3b-11dd-ad8b-0800200c9a66`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Report the independently verified unused PP returned.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_resin`
- Sources: `protolabs-customer-resin`; `chemical-connections-title`

##### Waste flows

###### Sprues and runners sent out (`clean_sprues`)

Record segregated sprue-and-runner material crossing the gate as residue with receiver and treatment. Keep internal same-cohort reuse in the process ledger and count its added burdens.

- Selected flow: Segregated PP sprue-and-runner scrap
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Report the independently weighed outward sprue-and-runner stream.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `ifc-plastics-2007`

###### Segregated purge sent out (`mixed_purge`)

Use this card for actual mixed purge only. Identify the distinct single-polymer purge separately if present. Record total waste sent and independently evidence only this order’s PP fraction for the PP closure. Investigate cross-order contamination and unknown composition before closing accounts.

- Selected flow: Mixed-polymer moulding purge waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Report the attributable independently weighed outgoing mixed purge.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `ifc-plastics-2007`; `melet-terms`

###### Single-polymer purge sent out (`pp_purge`)

Use only for segregated PP purge verified for this order. Keep it distinct from mixed purge and from conforming output.

- Selected flow: Segregated PP moulding purge waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Report the independently weighed outgoing segregated PP purge.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `ifc-plastics-2007`

###### Rejected PP caps sent out (`reject_caps`)

Weigh final rejected caps sent out as waste, including destructive samples sent in the same stream if verified. Trace accepted rework, pending rework, retained samples and any different waste destination separately.

- Selected flow: Rejected virgin PP protective cap scrap
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Report the independently weighed final reject mass sent out.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `ifc-plastics-2007`

###### Spent hydraulic oil sent out (`spent_oil`)

Conditional on actual service of attributable hydraulic equipment. Confirm the share over the relevant service period and record the authorized receiver and treatment independently of fresh oil.

- Selected flow: Spent mineral hydraulic oil
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Report outgoing spent oil with the verified job attribution.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `ifc-plastics-2007`

###### Cooling blowdown sent for treatment (`cooling_blowdown`)

Conditional on actual discharge to a wastewater collection or treatment system. Identify the route and meter; direct discharge instead requires observed, individually identified elementary exchanges at the receiving boundary.

- Selected flow: Cooling-loop blowdown wastewater
- Flow property / unit: Volume `93a60a56-a3c8-22da-a746-0800200c9a66` / m3
- Amount rule: Report the independently metered attributable external discharge for treatment.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `ifc-plastics-2007`

##### Elementary flows

Screen actual air, water and land releases from the site and order. Add one row for each verified species or identifiable substance and actual receiving compartment. Keep capture at the site and subsequent waste shipment distinct from direct releases. A screening trigger or an unknown rate cannot establish a zero or an emission factor.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_order` | Direct and shared burdens | Assign observed direct inputs and residues to the order that causes them, including its setup, incomplete starts, and same-order checks and rework. For shared equipment, first subdivide with meters or dedicated records. For any remaining shared draw, use each job's documented time-integrated load or metered physical demand over the same site period. Reconcile assigned plus unassigned demand to the total and disclose sensitivity to plausible measured drivers. Hold significant gaps. | `eu-pef-2021`; `nist-injection-energy-2010`; `pp-cooling-audit-2018` |
| `allocate_rework` | Authorized rework and returns | Carry same-order rework input, energy and losses with the original cohort. An initially rejected cap enters the denominator only once, after its first conforming acceptance and handoff. A shipment without acceptance, reinspection of an accepted cap or reshipment supplies no new quantity. Link later acceptance reversals to the original handoff and correct the original cohort if the decision changes. | `eu-pef-2021`; `melet-terms` |
| `allocate_residues` | Internal loops and material leaving the site | Internal same-order regrind may be counted only with explicit specification approval and traceability to the original virgin feed. Cancel transfers in the consolidated account and retain the incremental collection and processing burdens. Match outgoing residues to the actual receiver and treatment route. Neither salvage revenue nor return of customer material creates a co-product, an allocation share or an avoided-virgin credit. | `ifc-plastics-2007`; `eu-pef-2021`; `chemical-connections-title` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Use one order, one specification, one site and a documented set of linked operations. Close the first accepted batch account using its own stock and dispatch records, while retaining attributable failed activity and post-handoff stock or waste reconciliation. If an allocation or stock transfer would move burdens out of the cohort, retain its traceable attributable exchange records. When these cannot be recovered or credibly partitioned, hold the unit result. Keep unverified native flow links empty. The following standalone ledgers still apply to these exchanges.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order` | `mould_order` | Service qualification and lot identity | Contract and receiving records | Order; site; customer; part and drawing revision; packaging use; resin grade and lot; title clauses for material, work in progress and formed caps; fee item; gate and authorised acceptor | Join the applicable signed terms and separately identified fee order/invoice to the resin receipt, batch record, acceptance and dispatch. Check that the documented manufacturing route uses an existing mould. | order | Once per order and at amendment | From custody receipt to final cohort reconciliation | One physical moulding site and its documented customer handoff | One verified order and cohort | Signed title clause, fee record, custody log and stock trace |
| `cp_cap_gate` | `mould_order` | Net accepted cap handoff | Scale, inspection and dispatch record | Batch/lot; release authority and date; released, rejected, retained, destroyed and handed-off counts; packaging tare; net scale readings; class counts and item mass samples where needed; gate receipt and reversal identifiers | Weigh accepted dispatched caps on a calibrated scale using measured tare or independently verify accepted count and class-specific sample mass. Confirm the same parts on first conforming release and gate handoff records. | kg | Every accepted gate handoff and every reversal | First qualifying batch and linked corrective events | Qualified order, line and gate | Determine positive cohort Q in kg and normalize per 1 kg reference flow | Calibration and verification logs; sample distribution; acceptance and handoff signatures |
| `cp_resin` | `mould_order` | Customer resin custody and internal movement | Stock and scale records | Order and virgin lot; sealed receipt net kg; opening and closing resin, work in progress and cap stocks; internal regrind movements; verified unused return kg; traceable incoming or outgoing inter-cohort transfers and their burden records | Weigh or reconcile calibrated receipts, issues, returns and physical stock counts. Track internal transfers and resin grade without pooling unrelated orders. | kg | Every movement and opening and closing reconciliation | Full cohort with documented stock cut-offs | Same site, stock and moulding cell | per 1 kg reference flow | Calibrated scale records, lot identity, stock reconciliation and customer custody evidence |
| `cp_power` | `mould_order` | Electricity and shared demand | Interval, ticket and meter hierarchy | Grid region, period and voltage; equipment and meter boundaries; start/end times; setup, production, failed run, rework and idle interval kWh; shared interval demand and job share; facility total | Read actual submeter increments for press and attributable support. Subdivide shared demand or apply measured load and job-specific duration within the same period. Match summed branches and residual loads to the supply meter. | kWh | Per run interval and utility reconciliation period | From order setup through attributable shutdown and closeout | Manufacturing cell and attributable facility branches | Reconcile cohort electricity and report per 1 kg reference flow | Calibrated meter check, boundary diagram, facility reconciliation and allocation evidence |
| `cp_water` | `mould_order` | Actual tap-water supply | Meter, service and supply records | Water source; cooling makeup; cleaning allocation if present; meter unit and period; measured density if required for conversion; recycled loop and discharge route | Compare make-up meter and supply records. Isolate the order's share by a dedicated measurement or demonstrated causal demand. Log circulating water internally and measure the external bleed separately. | kg | Per make-up event or metering interval and closeout | Same order and utility interval | Actual cooling/cleaning boundary | per 1 kg reference flow | Meter checks, municipal supply and mass-conversion evidence |
| `cp_aux` | `mould_order` | Site consumables and dispatch packaging | Issue, stock, maintenance and pack-out records | Material identity, grade, packaging article, issue/return quantities, stock correction, equipment service history and period, ownership and supplier packaging boundary | Weigh or verify attributable transfers for each actual material, including dispatch packaging and applicable oil. Distinguish loop circulation, original supply packaging and net new use. | kg | Each issue, maintenance event or dispatch | Order period and justified equipment service interval | Same site and actual resources | Reconcile each atomic exchange separately per 1 kg reference flow | Grade evidence, stock issue and weigh tickets, service and destination records |
| `cp_residue` | `mould_order` | Separate PP residues and actual treatment | Site waste, weigh and receiver records | Stream identity; clean sprues, verified PP purge, mixed purge with evidenced order fraction, final rejects and samples; opening/closing stock; weight and tare; receiver, route and date | Measure separated streams and stock independently; match dispatch to receiver records. Keep mixed or unknown-origin material separate and confirm this lot's PP share before claiming closure. | kg | Each segregation, stock change and dispatch | Same cohort with documented residue closeout | Cell, waste store and first external receiver | Compute each gross flow and independently determined PP share per 1 kg reference flow | Tare and scale checks, residue logs, chain of custody and treatment evidence |
| `cp_release_screen` | `mould_order` | Wastewater and direct-release coverage | Discharge, process screen and lab record | Stream, species or substance, measurement unit, sampling window, lab, volume or mass, concentration if used, receiving compartment, treatment, detection limit and exclusions | Trace discharge to treatment or receiving environment. Measure or support each reported flow from same-period site evidence, with separate evidence for captured material and direct release. | m3 or kg | Each discharge event or representative documented campaign | Same order or justified attributable measurement period | Site treatment/discharge boundary and receiving medium | Attribute each exchange and report per 1 kg reference flow with coverage | Meter/analytical QA, route identification, detection limits, evidenced absence and data gaps |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `accepted_mass` | `moulding_service`, `caps_handoff` | Q = sum of independently measured net conforming and accepted caps handed off from the first eligible batch. For accepted count, Q = sum over classes of N_c × m_c, with evidenced class count N_c and independently sampled net mass m_c. Reconcile the handoff to first conforming release and documented reversals. Q must be positive for a unit result. | `cp_order`; `cp_cap_gate`; actual counts, tare and mass records | Eligible accepted handoff mass Q in kg | `unsd-cpc30-2025`; `stockcap-tube-caps` |
| `close_pp_balance` | Customer PP custody and moulding | Compute D = O + R + T_in − U − T_out − C − Q − S − L. O and C are measured opening and closing PP stocks across resin, work in progress, caps and on-site residues; R is net virgin pellet receipt excluding packaging; U is unused PP returned; T_in and T_out are evidenced inter-cohort transfers with non-overlapping stock accounting; S is this order’s independently measured PP in outgoing residue; L is other independently verified PP mass leaving the boundary. Do not enter Q again as stock or service mass in this equation. Record D and its uncertainty independently; never use D as an unknown emission or waste quantity. | `cp_resin`; `cp_cap_gate`; `cp_residue`; `cp_release_screen` | Material closure residual D and net PP drawn O + R + T_in − U − T_out − C | `ifc-plastics-2007`; `eu-pef-2021` |
| `attribute_shared` | Shared energy and auxiliaries | Subdivide where possible. Otherwise multiply the metered common demand for each supported interval by this order's evidenced physical demand over the measured demand of all jobs and identified other users. Reconcile both to the same meter and period. Treat unassigned load explicitly and hold materially unsupported attribution. | `cp_power`; `cp_water`; `cp_aux` | Attributable order totals with raw units, shared-allocation reconciliation and sensitivity | `pp-cooling-audit-2018`; `eu-pef-2021` |
| `normalize_exchange` | All applicable non-reference inventory rows | Divide each attributable cohort exchange total by Q to express it per 1 kg reference flow. Record quantities in their own numerator unit. Convert measured electricity with 1 kWh = 3.6 MJ if reporting in MJ. Keep physical custody values available for reconciliation and do not count the delivered caps a second time as service. For Q = 0, retain the raw burdens and issue no normalized inventory. | Q; measured or reconciled order totals by exchange and raw units | Single service inventory on a per-kg basis with separate PP and residual results | `nist-injection-energy-2010`; `eu-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_title_gate` | Applicability | Independently match part, resin lot and actual service fee to uninterrupted title, separately authorized first conforming acceptance, and moulder-gate handoff. | Contract and fee item, customer property/stock references, manufacturing ticket, inspection release and signed handoff |
| `quality_accepted_mass` | Q and calculation basis | Demonstrate representative scale tare and calibration checks, sample representativeness and uncertainty for count conversion, and reproducible reconciliation of accepted and physically handed-off quantities. | Raw weighed masses and tare, class-level count and sampling, scale logs, order release and handoff records |
| `quality_pp_closure` | Physical PP balance | Use independent measurements or verified stock records for both sides. Define the acceptance tolerance from scale accuracy, sampling and stock uncertainty for the lot. Investigate closure outside the evidenced tolerance or any material missing term, and keep the result incomplete pending resolution. | Signed independent inventory and residue reconciliation, calibration evidence, destination records, uncertainty basis and disposition |
| `quality_utility_boundary` | Shared site loads | Maintain original meter periods and loads, site representativeness, allocation, utility geography and supplier basis. Explicitly test for double counted branch loads and offsite supplier overlap. | Meter hierarchy, job runtime and load evidence, utility statements and reproducible attribution |
| `quality_disclose_gaps` | Quantities, ranges and emissions | Disclose unresolved identities, quantified checks and remaining unknowns. Public evidence establishes process plausibility, not a compatible measured range for yield, energy, water, waste, releases or unit cap mass on this boundary. Provide site values and uncertainty and distinguish documented absence, below-detection results and incomplete coverage. | Source coverage record, site measurement and treatment records, detection criteria and unresolved-data log |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_eligibility` | Candidate dataset | Reject orders with a processor-owned resin or cap sale, ineligible application or unrelated production route. Classify missing title, separately identified fee, traceable grade/lot, declared specification, first acceptance or handoff evidence as unresolved. A purchase-order acknowledgement provides no evidence of delivered output. | `unsd-cpc30-2025`; `eck-customer-resin`; `melet-terms`; `chemical-connections-title` |
| `validate_quantity` | Service reference and inventory | Check a single service reference and one positive Q based solely on the accepted handoff cohort, with net/tare evidence or matched representative class masses. Recalculate normalized amounts and reject duplicate or failed output in Q. Do not replace the service flow with a physical resin or cap flow. | `unsd-cpc30-2025`; `eu-pef-2021` |
| `validate_stock_and_waste` | Physical balance and residual routes | Reproduce the independent PP reconciliation with units, destinations, class masses if used, opening/closing stock and linked corrections. Inspect the evidence for every mixed purge assignment, no unsupported credit, and no balancing plug. Hold the result if important destinations or quantities are missing or the residual exceeds the supported tolerance. | `ifc-plastics-2007`; `eu-pef-2021` |
| `validate_utilities` | Inventory and site coverage | Check the meter period and geography, each distinct exchange's measurement and normalization, and reconciliation to the shared demand boundary. Document which conditional activities and releases were checked or skipped, with evidence and limitations. Treat unsupported native bindings or missing material evidence as incomplete. | `nist-injection-energy-2010`; `pp-cooling-audit-2018`; `ifc-plastics-2007` |
| `validate_combination` | Downstream linking | Check that consumed resin, packaging already included upstream and applicable treatment are each represented once. Preserve the custody transfers as evidence and verify the distinction between this service and physical product supply. | `unsd-cpc30-2025`; `eu-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | `secondary_dataset` after eligibility, coverage and native reference compatibility are established |
| downstream_use | Link the verified site-gate conversion service to the customer's protective packaging cap model, with explicit treatment of net customer PP supply and custody transfers. |
| allowed_use | Same site and qualifying ordinary use for the specified PP cap order, within declared utility geography, period, drying and cooling boundaries, evidence and uncertainty. |
| excluded_use | Whole plastic product manufacture coverage, product conformity or safety claims, manufacturer-owned goods sales, another polymer, process, site, cap type or an independently supplied product footprint. |
| required_metadata | Reference quantity, service flow, order title and fee evidence, site and period, cap specification and lot, acceptance/handoff, actual net customer PP requirement, other background links, observed losses and assigned treatments. |
| required_quality_disclosure | Net mass or supported count conversion basis, scale/tare/sample uncertainty, closure and corrections, covered and skipped checks, shared-load attribution, absence evidence, data gaps and any unverified identity. |
| update_trigger | Change to material, design or use, ownership or billing, handoff gate, vintage or cohort, site or shared utility, treatment, rework approval, material allocation or native flow compatibility. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc30-2025 | official_guidance | [UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), printed pp. 178, 473 and 479 | Division 88 title and fee, narrower service scope and plastic packaging goods context |
| protolabs-customer-resin | extension_guidance | [Protolabs, Customer-Supplied Material Information](https://www.protolabs.com/materials/customer-supplied-material-information/) | Contract moulder accepts customer-supplied virgin resin and requests material identification; no output-title inference |
| protolabs-order-materials | extension_guidance | [Protolabs, Using Your Own Materials and Colors](https://protolabs.helpdocs.io/l/en/help-center/using-your-own-materials-and-colors) | Practical material setup, order, shipping to the processor, inventory, conversion and handoff sequence |
| eck-customer-resin | extension_guidance | [ECK Plastic Arts, Injection Molding Terms and Conditions, section 21](https://eckplastics.com/injection-molding-request-a-quote/) | Independent custom moulder offers a customer-supplied resin option at no resin acquisition charge; no generalization of waste disposition or title |
| melet-terms | extension_guidance | [Melet Plastics, Terms and Conditions, sections 9, 11 and 14](https://meletplastics.com/terms-and-conditions/) | Actual terms distinguish customer-supplied resin and equipment from sale and title of goods; contrast for applicability, no default scrap terms |
| chemical-connections-title | extension_guidance | [Chemical Connections, Who Owns the Finished Product?](https://www.chemicalconnections.co.uk/resources/procurement/who-owns-the-finished-product/) | Toll procurement example distinguishing continuous title, custody and risk; not evidence for a specific packaging order |
| stockcap-tube-caps | extension_guidance | [StockCap, Caps & Plugs for Packaging Tubes](https://www.stockcap.com/tube-caps/) | Packaging tube transportation application and custom injection-moulded closure route; other routes on the page remain outside this scope |
| mpc-virgin-pp-caps | extension_guidance | [Molded Precision Components, Plastic Closures](https://www.mpccomponents.com/capabilities/plastic-closures/) | Actual unlined virgin PP packaging caps; product evidence only, with no adoption of regulatory, performance or commercial specifications |
| nist-injection-energy-2010 | literature | [NIST, Accurate Profiling of Energy Consumption for Injection Molding Machines](https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=905587) | Meter boundary, injection and support electricity; no default factor adopted |
| pp-cooling-audit-2018 | literature | [Lucchetta, Masato and Sorgato, 2018, Journal of Cleaner Production](https://doi.org/10.1016/j.jclepro.2018.01.258) | Primary PP packaging plant audit identifies shared cooling load; another product and plant, so no measured intensity carried over |
| ifc-plastics-2007 | official_guidance | [IFC EHS Guidelines for Metal, Plastic, and Rubber Products Manufacturing, 2007](https://www.ifc.org/content/dam/ifc/doc/2000/2007-metal-plastic-rubber-products-ehs-guidelines-en.pdf) | Inventory screening for conversion operations, water, releases and residues; no default amount or site-compliance determination |
| eu-pef-2021 | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I](https://eur-lex.europa.eu/eli/reco/2021/2279/oj), including inventory and multifunctionality guidance | Matched system model, subdivision and causal shared-load allocation; no full-method conformance or external recycling credit claimed |
