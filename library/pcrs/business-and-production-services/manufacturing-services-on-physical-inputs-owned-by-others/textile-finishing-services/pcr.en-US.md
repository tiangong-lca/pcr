---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.textile-finishing-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Contract enzymatic desizing of starch-sized woven cotton greige fabric

## 1. Scope and Applicability

This PCR covers stand-alone aqueous enzymatic desizing of customer-owned woven greige fabric whose textile fibre is entirely cotton and whose declared warp size is starch-based. The finisher receives the identified rolls under contract, degrades the starch with an amylase formulation, washes the degraded size out, tests desizing quality and returns the accepted cloth at the service site's dispatch gate. The customer retains title before and after treatment. The gate is either drained wet cloth or cloth dried and conditioned solely to meet the desizing handoff specification. Model each gate separately.

The UNSD explanatory notes classify textile finishing on others' physical inputs as a manufacturing service. JRC identifies desizing as an initial wet-finishing operation on woven fabric and distinguishes enzyme treatment of starch from other desizing mechanisms (`un-cpc3-notes`, `jrc-textiles-bref`). The declared service is narrower than the classification leaf. Fibre and yarn manufacture, warp sizing and weaving are upstream operations. Scouring, bleaching, mercerising, dyeing, printing, coating and functional finishing are separate from this modeled stage, including when supplied by the same finisher. Knitted-fabric manufacture and made-up textile article manufacture are separate manufacturing services. Owner-manufactured fabric sales and laundering of textiles in use are distinct activities. Separate billing alone cannot isolate a combined pretreatment bath. Oxidative, synthetic-size wash-only, blend-fabric and inseparable combined routes are outside scope.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.textile-finishing-services |
| classification_refs | See manifest; narrower contract desizing route supported by `un-cpc3-notes` and `jrc-textiles-bref`. |
| covered_products | Outsourced aqueous amylase desizing of declared starch-sized customer-owned woven cotton greige rolls. |
| excluded_products | Fabric sales, upstream sizing and weaving, laundry, other textiles and desizing mechanisms, other finishing stages and inseparable combined pretreatment. |
| representative_product | Service for one kilogram of accepted moisture-free-equivalent desized woven cotton cloth at a declared service gate. |
| production_route | Intake and lot segregation; amylase treatment; wash and rinse; dewater; dry and condition only for the conditioning gate; acceptance test and release. |
| market_state | Separately specified wet or conditioned desizing service at the finisher gate, with customer-owned cloth returned under the same work order. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Contract enzymatic starch desizing on customer-owned woven cotton greige fabric. |
| How much | 1 kg of accepted desized cloth on a moisture-free-equivalent mass basis. |
| How well | Pass the agreed residual-starch test and fabric-integrity release criteria. Declare test method, sampling plan and acceptance thresholds or ratings. A desized roll can retain an allowed starch residue and remains a prepared intermediate. |
| How long or cycle | One completed treatment-and-release cycle from receipt, including attributable repeat passes. The recorded handoff marks completion. |
| reference_flow_link | `desizing_output` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract enzymatic starch desizing of woven cotton greige fabric |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | customer ownership and contract scope; woven cotton construction and starch-size declaration; aqueous amylase route and equipment mode; wet or conditioned dispatch gate and moisture measurement method; residual-starch method and release criterion; fabric-integrity method and release criterion; site and line; reporting period; wastewater treatment route and boundary |

Declare the required qualifiers in dataset metadata, process notes, a reference flow comment or equivalent fields. The mass measures completed service on accepted cloth. The returned cloth is a separately tracked custody transfer with no second quantitative reference. Its upstream fabric burdens are carried once in an assembled fabric system.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | Reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Report per 1 kg reference flow. Use final accepted desized net fabric mass corrected to a moisture-free equivalent. Remove wrappers, cores and pallets from the weighed mass. A customer shipment may remain wet or conditioned. |
| `moisture_basis` | Received, accepted and rejected cloth | Mass | kg | Weigh net cloth and measure representative moisture at each gate and state. Distinguish water fraction on a wet basis from regain on a dry basis. Retain sampling time and lab drying method. Never use receipt moisture to correct wet dispatch. |
| `heat_basis` | Electricity and purchased steam | Energy | kWh; MJ | Keep electrical demand and purchased heat separate. Convert electricity from kWh to MJ with 1 kWh = 3.6 MJ only where the energy dataset requires it. Net steam heat uses metered supply and documented outlet or condensate return enthalpy at the declared delivery boundary. |
| `effluent_basis` | Wastewater loads | Volume and mass | m3; kg | Align metered volume with flow-proportional concentration measurements and sampling points. Multiply concentration by matching volume to report load. Record pH and temperature as operating evidence, and keep chemical oxygen demand as an oxygen-equivalent load indicator. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified roll of woven cotton greige material with declared starch-based warp size and measured initial condition at the finisher intake. |
| starting_condition_role | Customer-owned custody input and pre-existing textile intermediate. |
| product_classification_scope | Outsourced wet textile finishing limited to stand-alone enzymatic starch desizing; the referenced service classification is wider than this PCR. |
| recursive_input_rule | Retain order and process scope for any subcontracted in-scope work. Link the measured contracted activity or disaggregate it. Count its utilities, consumables and treatment only once. |
| upstream_dataset_requirement | Link actual water, power, heat, chemicals, packaging and contracted treatment at appropriate supply gates. Carry greige fabric and inbound logistics as separate links in a complete fabric system. |
| disclosure | Site, line and period; custody and declared size; release gate and moisture basis; wastewater measurement and treatment interfaces; conditioning and other exclusions; any material data gaps. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `bound_service` | Intake to dispatch | Include lot handling, amylase treatment, rinses, associated startup, changes, cleans and rework, dewatering, testing, staging and service packaging. Include drying and conditioning only if needed for the separately declared conditioned gate. Outbound logistics and later textile stages are downstream. | `un-cpc3-notes`, `jrc-textiles-bref` |
| `bound_material` | Custody and downstream fabric systems | Track receipt and return on one order-level material ledger with contract owner, roll identity and state. Keep customer greige production outside the service calculation. When modeling the fabric chain, link its upstream production once and add the compatible desizing service once. | `un-cpc3-notes`, `jrc-ilcd-guide` |
| `bound_wastewater` | Process drain and receiving treatment | Identify desizing drains, makeup and reused water, pre-treatment and final outlet, bypass events, and any sewer or off-site transfer point. Capture the service share of on-site treatment inputs, residues and verified direct releases. For external treatment, record the wastewater transfer at the handoff and link the treatment provider and route. Do not report the inlet load as a direct receiving-water emission or count a linked treatment discharge a second time. | `eu-textiles-bat`, `jrc-textiles-bref` |
| `bound_inseparable` | Co-located or outsourced finishing | Disaggregate through dedicated runs or defensible step-level measurements with linked submeter records. If an overlapping bath or untraceable treatment route prevents isolation and reconciliation, report the gap and withhold this stand-alone service result. | `jrc-textiles-bref`, `jrc-ilcd-guide` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| desizing_service | Contract enzymatic desizing and release | required | One matched site, line, route and dispatch-gate cohort; include attributable service utilities and on-site effluent treatment. | foreground | `desizing_output` |

### Process: Contract enzymatic desizing and release (`desizing_service`)

Days, batches and sampling windows represented in the inventory must follow the same accepted-order cohort. The cards identify individual baseline or conditional exchanges. Their cited evidence establishes the modelling requirement; the ledger and calculations below establish each future site quantity. Verify each actual exchange identity before attaching a native data-collection protocol. Add distinct site-specific exchanges for each additional actual chemical, carrier, water source, packing item, waste output or direct emission. Segregate utility generation and treatment internally when practical, and reconcile their contributions at the declared process boundary.

#### Inputs

##### Product flows

###### Customer greige fabric intake (`owned_greige_roll`)

Record each received roll on the custody ledger, net of packaging. Retain its moisture-corrected net mass and input state for downstream linkage.

- Selected flow: Starch-sized woven cotton greige fabric
- Flow property / unit: Mass / kg
- Amount rule: Use moisture-corrected net kg of received and processed lots from matched order records.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `un-cpc3-notes`, `jrc-textiles-bref`

###### Purchased water (`mains_water`)

Meter purchased mains supply used by processing, rinsing, cleaning or attributed support. Keep recirculated water on the plant water ledger as an internal transfer.

- Selected flow: Purchased mains water
- Flow property / unit: Volume / m3
- Amount rule: Use purchased supply meter increments and attributable shared volumes.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-textiles-bat`, `jrc-textiles-bref`

###### Purchased grid electricity (`grid_electricity`)

Include verified loads for line drives, pumping, dewatering, testing, drying or conditioning as applicable and allocated treatment. Match the supply to region and voltage.

- Selected flow: Grid electricity delivered to textile site
- Flow property / unit: Energy / kWh
- Amount rule: Use the submeter or reconciled causal share of same-period electrical demand.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-textiles-bat`, `jrc-textiles-bref`

###### Bought steam (`purchased_steam`)

Include when delivered steam serves the declared site boundary. Keep condensate state and return evidence to reconcile the net transferred heat.

- Selected flow: Purchased process steam
- Flow property / unit: Energy / MJ
- Amount rule: Use evidenced net delivered heat associated with desizing, rinsing and any declared conditioning.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-textiles-bat`, `jrc-textiles-bref`

###### Boiler gas (`boiler_natural_gas`)

Record the attributable metered in-boundary gas supply as gas actually fired plus documented attributable unburned supply losses once at the supply interface. Reconcile out-of-cohort use, unused stock or transfer and meter-to-equipment quantities. Retain actual fuel origin, volume conditions and heating-value basis. Use a supply-only background link for separately modeled on-site exhaust and loss. Reconcile any purchased-heat or broader dataset's included stages before modeling additional flows. Include only when the actual on-site boiler serves the covered desizing or supporting operations. Internally delivered steam indicates the matched duty and adds no purchased exchange.

- Selected flow: Natural gas supplied to an on-site boiler
- Flow property / unit: Energy / MJ
- Amount rule: Matched attributable gas supply in MJ on a stated heating-value basis, divided by the matched accepted moisture-free cloth mass in kg.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-textiles-bat`, `epa-ap42-natural-gas-2026`

###### Desizing enzyme preparation (`amylase_preparation`)

Record the particular formulated product and lot from the safety or technical sheet and dosing records. State activity or formulation basis if available to assess comparability; keep kilograms of product as issued.

- Selected flow: Amylase desizing preparation
- Flow property / unit: Mass / kg
- Amount rule: Use net kg of the recorded amylase formulation issued to the included batches.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-textiles-bref`, `eu-textiles-bat`

###### Wetting agent if dosed (`ethoxylate_wetting_agent`)

Record only if the actual batch has a separate dose of this wetting agent confirmed by product documentation. An ingredient of the already modeled enzyme preparation is counted through that preparation.

- Selected flow: Fatty alcohol ethoxylate wetting agent
- Flow property / unit: Mass / kg
- Amount rule: Use net issued kg of the confirmed wetting product.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-textiles-bref`, `eu-textiles-bat`

###### Service dispatch wrap if used (`polyethylene_dispatch_wrap`)

Include polyethylene film supplied by the finisher for the declared desizing handoff where used. Confirm film identity and account for inventory returns. Exclude it from fabric weight.

- Selected flow: Polyethylene roll wrap
- Flow property / unit: Mass / kg
- Amount rule: Use net film mass issued to the declared service.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `un-cpc3-notes`

#### Outputs

##### Product flows

###### Quantitative reference service (`desizing_output`)

Use the service reference basis defined in Section 3. Count the accepted roll once when the release criteria and specified dispatch-gate state have been recorded.

- Selected flow: Contract enzymatic starch desizing of woven cotton greige fabric
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `un-cpc3-notes`, `jrc-textiles-bref`

###### Accepted cloth custody return (`owned_desized_roll`)

Report the accepted cloth as the same customer's material at the stated dispatch moisture condition. A clothing-chain modeller connects the cloth's prior history separately and counts the service only once.

- Selected flow: Desized woven cotton fabric returned to customer
- Flow property / unit: Mass / kg
- Amount rule: Report net return kg on the moisture-free basis, with a linked dispatch state and as-returned weight.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `un-cpc3-notes`, `jrc-textiles-bref`

###### Off-spec cloth returned under custody (`owned_rejected_roll`)

Track separately if rejected rolls are returned under customer title. Confirm return or other final status through a receipt or disposition record.

- Selected flow: Off-spec treated woven cotton fabric returned to customer
- Flow property / unit: Mass / kg
- Amount rule: Report net dry-equivalent return kg of rejected rolls; omit them from the accepted denominator.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `un-cpc3-notes`

##### Waste flows

###### Wastewater dispatched for external treatment (`outsourced_desizing_wastewater`)

Use at the external treatment interface if applicable. Identify transfer point, on-site pre-treatment and receiver. Keep matched wastewater characteristics for selecting the actual treatment link.

- Selected flow: Desizing wastewater transferred to external treatment
- Flow property / unit: Volume / m3
- Amount rule: Use confirmed transferred wastewater volume and its evidenced attributable share where mixed.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-textiles-bat`, `jrc-textiles-bref`

###### Discarded cotton screenings (`cotton_screenings`)

If cotton lint is separately screened and transferred as waste, identify water or solids content and confirm actual treatment. Keep separately discharged screenings out of combined sludge totals.

- Selected flow: Cotton fibre screenings from desizing wastewater
- Flow property / unit: Mass / kg
- Amount rule: Report documented transferred kg on the stated weigh basis.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-textiles-bat`

###### Dewatered treatment sludge (`sludge_cake`)

Record if included on-site treatment generates a dewatered cake dispatched as waste. Retain measured solids fraction, custody transfer, classification and verified final fate.

- Selected flow: Dewatered textile wastewater treatment sludge cake
- Flow property / unit: Mass / kg
- Amount rule: Report custody transfer kg, state moisture basis and assign the relevant shared-treatment fraction.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-textiles-bat`

###### Discarded rejected cloth (`discarded_reject_cotton`)

Use where final disposal or recycling is documented as waste. Keep material returned to the owner and material still awaiting a decision on the custody ledger.

- Selected flow: Discarded woven cotton fabric from failed desizing
- Flow property / unit: Mass / kg
- Amount rule: Use documented transferred kg net of container, with measured moisture disclosed.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `un-cpc3-notes`, `eu-textiles-bat`

##### Elementary flows

###### Final direct-discharge COD indicator (`direct_cod_to_surface_water`)

For verified direct discharge to surface water, retain COD as an independently measured oxygen-equivalent load. Use an elementary exchange only with a compatible native identity and assessment convention. Avoid counting overlapping bulk indicators and specific substances as the same characterised impact.

- Selected flow: Chemical oxygen demand to surface water
- Flow property / unit: Mass / kg
- Amount rule: Use calculated kg oxygen equivalent from the matched final outlet and actual bypass records with service attribution.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-textiles-bat`

###### On-site fossil combustion carbon dioxide (`fossil_co2_on_site`)

Report the carbon dioxide attributable to independently supported fossil carbon in gas actually fired by the covered equipment. Match the measurement or fuel-carbon basis and oxidation to the actual source. Retain any physically evidenced biogenic share separately. The purchased steam provider’s stack belongs within its supplier inventory.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable fossil combustion CO₂ (kg) divided by the matched accepted moisture-free cloth mass (kg).
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `epa-ap42-natural-gas-2026`, `ipcc-gas-stationary-carbon`

###### Biogenic combustion carbon dioxide to air (`gas_combustion_biogenic_co2_air`)

Use only where physical supply evidence identifies biogenic carbon in the actual covered gas. Separate its combustion carbon dioxide from fossil combustion and process emissions. A contractual claim alone supplies no physical fuel share.

- Selected flow: Biogenic combustion carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable supported outlet species mass (kg) divided by the matched accepted moisture-free cloth mass (kg).
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-ap42-natural-gas-2026`, `ipcc-gas-stationary-carbon`

###### Combustion methane to air (`gas_combustion_ch4_air`)

Use actual post-control methane in the operating equipment exhaust or an independently applicable fired-activity factor for the same gas and combustion duty. Separate gas-side leaks and vents using their own evidence.

- Selected flow: Combustion methane to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable supported outlet species mass (kg) divided by the matched accepted moisture-free cloth mass (kg).
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-ap42-natural-gas-2026`

###### Combustion nitrous oxide to air (`gas_combustion_n2o_air`)

Use actual exhaust nitrous oxide or a supported emission factor matching the installed burner and its documented controls and duty. Match gas and emission units and retain uncertainty.

- Selected flow: Combustion nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable supported outlet species mass (kg) divided by the matched accepted moisture-free cloth mass (kg).
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-ap42-natural-gas-2026`

###### Combustion carbon monoxide to air (`gas_combustion_co_air`)

Use measured post-control carbon monoxide or a supported factor for the actual equipment and firing condition. Keep operating states that differ from the measurement or factor coverage explicit.

- Selected flow: Combustion carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable supported outlet species mass (kg) divided by the matched accepted moisture-free cloth mass (kg).
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-ap42-natural-gas-2026`

###### Combustion nitrogen oxides as NO₂ to air (`gas_combustion_nox_air`)

Use measured outlet NOx or a factor matched to size, firing, applicable burner controls and reported NO₂-equivalent mass. If the native model uses a compatible NOx aggregate, report the same supported quantity once.

- Selected flow: Combustion nitrogen oxides as NO₂ to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable supported outlet species mass (kg) divided by the matched accepted moisture-free cloth mass (kg).
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-ap42-natural-gas-2026`

###### Unburned gas methane to air (`gas_unburned_ch4_air`)

Include actual methane released from a gas-side leak or vent inside the declared boundary only where source evidence establishes the release and mass. Use measured methane or measured released gas with its verified methane content and compatible conditions. Recovered, transferred or subsequently fired gas is excluded from this released mass.

- Selected flow: Unburned gas methane to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable supported outlet species mass (kg) divided by the matched accepted moisture-free cloth mass (kg).
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-ap42-natural-gas-2026`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `alloc_direct` | Shared premises and finishing stages | Trace dedicated meters, dosing and run records by order first. For unresolved shared loads use measured causal drivers such as line kWh, delivered heat, metered water volume, or verified machine-time and power estimates. Allocate cleaning and idle loads against the operations that required them. Document the split, check it reconciles to the same-period facility total and test sensitivity to plausible alternatives. | `jrc-ilcd-guide`, `eu-textiles-bat` |
| `alloc_treatment` | Shared wastewater treatment | Separate hydraulic drivers such as metered volume for pumping from load-sensitive drivers such as matched COD load for aeration only where operating evidence supports the relationship. Use unit-specific records for consumables, verified releases and residuals. Close the split across every contributing stream, account for any untreated bypass separately and disclose unresolved shares. | `jrc-ilcd-guide`, `eu-textiles-bat` |
| `alloc_custody` | Returned cloth and residuals | Assign service burdens to the accepted service, including rejected work and repeat treatment. Keep returned cloth as a custody transfer. A reject that is returned to the customer is material under custody rather than proven waste treatment. Assume no co-product credit for spent liquor, removed starch, rejects or sludge. Document recipient, acceptance specification, legal status and actual transfer and use before considering a separate recovery route under the study's explicit multifunctionality rules. | `un-cpc3-notes`, `jrc-ilcd-guide`, `jrc-textiles-bref` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody_release | desizing_service | Cohort custody and release ledger | Work orders, scale and test records | order and roll IDs; ownership; construction and size; receipts; tare; net mass and moisture method at each state; repeat passes; acceptance tests and status; dispatch gate | Reconcile weighbridge or calibrated scale records to lot IDs and representative moisture samples. Join the release decision and returned or rejected quantities to the work order. | kg; moisture fraction or regain; test result | Each order and release lot | Same cohort, from receipt through recorded disposition | Contract site and line | Sum moisture-free accepted mass once per completed lot for the reference flow. Keep conditioned and wet gates separate. | Ownership record, scale check, moisture results, rejection disposition and signed release |
| cp_line_records | desizing_service | Line and utility ledger | Batch, meter, dosing and stock records | water in, reuse and cleaning; electricity, steam supply/return and fuel; each formulation SKU, lot and actual net issue; dates, intervals, line and control basis; liquor temperature, pH and contact time by run; bath and rinse steps; packaging issue and returns | Join submeters, batch sheets and periodic supply totals to work orders. Verify formulation with technical sheet. Include cleans and attributable failures. | m3; kWh; kg; MJ; temperature and pressure as recorded | Each run and changeover; match utility billing intervals | Same accepted service and failed-work cohort | Intake, processing, support utilities and dispatch at the plant | Reconcile attributable totals and divide by the accepted kg of reference flow. | Calibrations, utility balances, equipment state and chemical issue reconciliation |
| cp_stationary_gas | desizing_service | Stationary gas supply, firing and distinct outlet or loss | Meter and burner log, supplier and stack or incident records | Supply and burner IDs, fuel origin and composition, standard volume and conditions or heating value basis, start/stop, operating state, pilot and restart, controlled outlet and units, measured or estimated factor-compatible duty, gas-side loss and actual fate, external heat coverage | Join readings and incidents to actual covered operation and beneficiary intervals. Identify the supported exhausted or released mass by source and species and retain calibration, sampling and factor applicability evidence. | MJ on declared basis or standard m3, kg emitted | Per firing, meter interval, test or incident | Covered lot and all loads sharing the same period | Installed boiler and steam distribution actually serving this desizing route. Identify purchased steam at its separate delivery boundary. | Assign direct measurements first. Reconcile residual physical allocations and quantities represented by external supply. | Supplier specification, meter conditions, source tests or compatible factor, incident and release evidence |
| cp_effluent | desizing_service | Wastewater and emissions ledger | Flow logs, lab certificates and handoff records | metered volumes by outlet and interval; COD; TSS and other relevant analytes; pH; temperature; detections; bypass; treatment operation and receiver | Meter drains and interfaces, take flow-proportional composites or justify an equivalent method, and align samples to the meter interval. Retain final outlet point and receiver separately. | m3; mg/L; pH; °C; kg | Each reported discharge interval, including documented intermittent and bypass events | Coverage matched to operation and treatment, including lag or tank stock change | Line drains, shared treatment, export or final outlet as applicable | Sum volume-matched loads and apply evidenced service splits per accepted kg of reference flow. | Sample chain of custody, detection limits, meter coverage and receiver/treatment proof |
| cp_residuals | desizing_service | Residual disposition ledger | Weights, manifests and transfer records | residual stream; batch or period; mass basis; moisture or solids; origin; storage change; classification; receiver and actual fate | Weigh or reconcile collection and final handover; verify disposal or recovery with traceable manifests and receiving records. | kg; solids or moisture fraction | Each transfer, with periodic storage reconciliation | Same cohort plus explained lag | Site and contracted receiver to documented interface | Sum actual residuals per accepted kg of reference flow, with moisture basis and stock changes. | Receiver acknowledgement, weigh slips and destination documentation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_dry_mass` | Fabric mass for each gate and disposition | For wet-basis water fraction f, multiply net mass by (1 − f). For dry-basis regain r, divide net mass by (1 + r). Convert percentages to fractions first. Sum corrected final accepted masses once per released roll for the declared gate. | net scale mass; gate-specific representative moisture; acceptance | accepted reference mass and dry-mass custody ledger | |
| `calc_inventory` | Service cohort | Divide each reconciled, attributable exchange total by the accepted moisture-free mass from the same cohort. Carry all attributable rejected and repeat-pass demand in the numerator. For a cohort with no accepted release, retain the burdens and disposition records and leave the normalized result undefined. Reconcile opening and closing in-process, water and residual stocks where a balance spans periods. | order-level totals; recorded allocation; accepted mass; stock changes | exchange totals per 1 kg reference flow | `jrc-ilcd-guide`, `eu-textiles-bat` |
| `calc_load` | Wastewater sampling interval | A matched concentration in mg/L multiplied by the interval volume in m3 and divided by 1,000 gives kg of the measured indicator. Sum interval loads at each location separately. Use disclosed, justified treatment of below-detection samples and quantify uncovered intervals as gaps. | paired concentration and flow; location; test method and detection limit | total and attributed load by sampling point | `eu-textiles-bat` |
| `calc_stationary_gas` | Metered supply, actual stationary firing and gas-side loss | Reconcile attributed supply to gas actually fired, documented unburned loss and other recorded fates and stocks. Resolve or disclose the remaining difference. Exclude unburned losses from the combustion activity. For each fired source and operating interval, use supported post-control species mass or multiply matched gas actually fired by an applicable equipment, fuel, firing and control factor. Match standard gas volume and its temperature/pressure or match energy and heating value basis before converting to kg. Attribute directly where possible, then use reconciled measured physical duty across all served loads. Split combustion CO₂ using the evidenced fossil and biogenic fuel carbon. Record supported gas-side air loss by separate source evidence, using its measured methane mass or compatible gas quantity and composition. Reconcile purchased heat or combustion-inclusive background coverage so each represented source is counted once. Record unresolved species quantities or fates as incomplete. Use the existing normalization rule once on the resulting matched totals. Internal steam, logged as a duty, helps allocate the actual boiler burden. Report purchased steam at the supplier delivery boundary with its own net heat calculation. | cp_stationary_gas, applicable outlet, custody and activity evidence | Attributed MJ of supply and kg of independently identified species by source and fate before normalization | `epa-ap42-natural-gas-2026`, `ipcc-gas-stationary-carbon` |
| `calc_net_heat` | Purchased steam | Multiply delivered steam mass by the documented specific enthalpy difference across the stated boundary and convert to MJ. Use direct billed or metered net heat instead if it matches that boundary. Include the evidenced losses between common supply and service where attributable. | mass; inlet and outlet or return enthalpy; metering boundary | net purchased heat in MJ | `eu-textiles-bat` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_custody | Representativeness | Use the same owner/contract scope, size chemistry, processing route, gate and reporting cohort for mass, utilities, release and losses. Close the lot lineage including pending orders and the recorded return, rejection or disposition. | Intake and dispatch ledger, batch tickets, specification and scale or moisture checks |
| dq_balance | Water and dry mass | Explain incoming fresh water and retained moisture, wastewater, water reused inside the boundary, evaporated or otherwise lost water, and storage change. Reconcile dry cloth and removed solids using evidence and uncertainty, including starch and fibre loss where measured. COD is not a direct starch-mass measurement. | Reconciled mass/water records, observed losses, sampling and uncertainty |
| dq_no_defaults | Data gaps and precision | Collect formulation dose, heat, water and pollution measurements at the site. BREF water/energy observations, recipe examples and size recovery observations lack a jointly matched formulation, equipment, gate and accepted-output basis for this profile. Use no generic quantitative range, recovery rate, release threshold or treatment efficiency. | Meter coverage, native records, lab methods, treatment boundaries and disclosed gaps |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `val_scope` | Dataset scope and ownership | Verify that all represented lots are customer-owned woven cotton greige, carry declared starch-based size and use separately measured aqueous amylase desizing. Require the contract and custody evidence, as well as the explicit handoff gate. | `un-cpc3-notes`, `jrc-textiles-bref` |
| `val_release` | Reference and cohort | Require one reference output and a strictly positive accepted mass. Confirm representative moisture measurements, a documented conversion and a test-backed release per counted lot. Reconcile the same-period inventory and treatment loads with accepted and failed work, and prevent duplicate counts from repeat passes and delayed dispatch. | `jrc-ilcd-guide`, `jrc-textiles-bref` |
| `val_water` | Routes and quantities | Require wastewater boundary points, actual treatment and receiver evidence, paired sampled loads and an independently reconciled water balance. Reject duplicate treatment or an unexplained conversion of sewered load to direct releases. Flag missing readings and below-detection treatment in the coverage record. | `eu-textiles-bat` |
| `val_stationary_gas` | Stationary gas supplies, outlets and results | Check that the supplied and fired quantities reconcile, actual equipment and controls are documented, factor basis matches the measured activity, known releases and other fates remain disjoint, and supplier overlap is resolved. Keep any material unsupported source or amount explicitly unresolved. Do not reuse aggregate exhaust measures as known species mass. | `epa-ap42-natural-gas-2026`, `ipcc-gas-stationary-carbon` |
| `val_transfers` | Residuals and supply links | Verify custody transfers, treatment manifests and links. Require an audited upstream link before a supply is treated as resolved. Require affirmative evidence for inapplicable exchanges and a basis, operator, time coverage and uncertainty for allocated quantities. | `un-cpc3-notes`, `jrc-ilcd-guide`, `eu-textiles-bat` |
| `val_completeness` | Dataset qualification | Report material omissions, assumptions and evidence status separately from structural checks. Withhold qualification when missing scope, quantities, identities or release evidence prevent reliable use. A method or format check does not validate an actual plant or establish compliance. | `jrc-ilcd-guide` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | `secondary_dataset` |
| downstream_use | Insert once between a compatible customer greige-fabric dataset and downstream stages, with matching gate and mass basis. |
| allowed_use | Outsourced aqueous amylase treatment of declared starch-size woven cotton with the same acceptance specification and verified gate. |
| excluded_use | Full fabric production, inseparable pretreatment, representative averages across all textile finishing, a different gate or a different size chemistry without independent evidence. |
| required_metadata | Site, line, period and cohort; fibre construction and size; route, ownership, gate, release and moisture methods; collection and treatment interfaces; material and utility supply links. |
| required_quality_disclosure | Sampling and meter coverage, balance uncertainty, allocations and tested alternative drivers, rejects, treatment coverage, limits and unresolved exchanges. |
| update_trigger | Change in declared size, route, line, gate, release test, heat source, wastewater path, site or representative reference period. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc3-notes | official_guidance | [UNSD Central Product Classification Version 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 476](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division ownership boundary and textile finishing leaf; narrower service rationale. |
| jrc-textiles-bref | official_guidance | [European Commission JRC Textiles Industry BREF, January 2023, DOI 10.2760/355887](https://doi.org/10.2760/355887), §§2.5.1.2, 2.6.1.1.2, 3.6.2.4, 3.7.2, 4.4.2 and Table 8.23 | Warp sizing, wet-finishing stage, amylase mechanism and route limits; water and energy observations and recipe examples considered for applicability. |
| eu-textiles-bat | official_guidance | [Commission Implementing Decision (EU) 2022/2508, Textile BAT conclusions](https://eur-lex.europa.eu/eli/dec_impl/2022/2508/oj/eng), definitions and BAT 2, 4, 6, 10, 18–20 and 36 | Unit-specific water, energy and chemical inventory, effluent monitoring and treatment interface, distinction from combined pretreatment. |
| jrc-ilcd-guide | handbook | [European Commission JRC ILCD Handbook, General Guide for Life Cycle Assessment, 2010](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf), §§7.4, 7.9.2 and 7.9.3 | Boundary, primary data and allocation hierarchy for multifunctional processes. |
| epa-ap42-natural-gas-2026 | official_guidance | [US EPA, AP-42 §1.4, Natural Gas Combustion, §§1.4.1–1.4.4 and Tables 1.4-1/2 (October 2026 correction)](https://gaftp.epa.gov/ap42/ch01/s04/final/c1s4_10_2026.pdf) | Nominates stationary equipment, control and fired-volume applicability for CO₂, CH₄, N₂O, CO and NOx as NO₂. Validate each site match and reporting basis. |
| ipcc-gas-stationary-carbon | official_guidance | [IPCC 2019 Refinement, Vol. 2, Ch. 2, §2.3.3.4](https://efdb.ipcc-nggip.iges.or.jp/public/2019rf/pdf/2_Volume2/19R_V2_2_Ch02_Stationary_Combustion.pdf#page=4) | Separate fossil and biogenic combustion CO₂ on the actual physical fuel carbon basis. |
