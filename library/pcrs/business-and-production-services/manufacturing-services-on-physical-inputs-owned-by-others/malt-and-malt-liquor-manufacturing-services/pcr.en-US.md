---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.malt-and-malt-liquor-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll malting of customer-owned barley into dry brewing malt

## 1. Scope and Applicability

Use this PCR for a separately charged service that converts an identified raw barley supply lot of one declared cultivar into segregated, dry, unmilled, unflavoured brewing barley malt. The same customer retains title to the barley and the accepted malt throughout. Start at recorded acceptance of the raw lot into the malting site's processing custody. End at the first documented acceptance and net-weighed release of conforming bulk malt to the customer or its designated recipient at the site. Require an executed order or contract, ownership evidence, an actual invoice or settlement with an identifiable conversion fee, and intake, production and release records linked by lot. A contract that charges by intake mass or by batch may qualify. Use accepted output mass for the LCA reference regardless of the billing basis.

CPC Division 88 requires physical inputs and manufactured outputs owned outside the processor and values the service by its fee. Subclass 88183 includes both malting and malt liquor services. This PCR covers the barley-to-malt service only, a distinction also supported by the separate UNSD activity classes for malt and beer. The Molson Coors filing documents a brewer purchasing barley and paying a conversion fee to a malt vendor. Riverbend and Bairds report processing customers' own barley, and The Swaen describes a segregated route. These sources establish that the route exists. Each dataset must independently establish continuous customer title, fee, segregation and accepted release for the actual lot.

Exclude farming and prior handling, separately contracted drying, storage, cleaning or grading of unmalted grain, seed treatment or germination for sowing, own-account malt manufacture or sale, barley exchange for equivalent inventory, mixed or topped-up lots, other cereals, wet green malt supply, separately roasted or flavoured specialty malt, milling of finished malt, malt extract, brewing and other beer or malt-liquor production, fruit beverage or cider production, distilling and transportation outside the gate. Include receipt and segregation, internal handling, the malting stages, rootlet separation, testing and release, and attributable on-site support.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.malt-and-malt-liquor-manufacturing-services |
| classification_refs | CPC 3.0 88183, Malt and malt liquor manufacturing services, narrower route under the Division 88 ownership and fee criteria. See the canonical classification mapping for the applicable acceptance decision. |
| covered_products | Paid conversion of a traceable customer-owned raw barley lot into the same customer's segregated dry brewing barley malt |
| excluded_products | Standalone grain and seed services, own-account malt goods, mixed lots, other crops, green malt, downstream processing and beverage manufacture |
| representative_product | Toll malting service measured by conforming net bulk brewing malt at first accepted release |
| production_route | Intake and segregated holding, in-line cleaning as applicable, steeping, germination, kilning, rootlet separation, inspection and net-weighed release |
| market_state | Identifiable toll fee and customer-owned dry, unmilled, unflavoured bulk barley malt at the malting site release gate |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete paid conversion of the declared customer raw barley lot to traceable, conforming brewing barley malt |
| How much | Service for 1 kg net accepted brewing barley malt as released |
| How well | Customer-specified brewing grade and physical state, verified release moisture with test method and basis, and any acceptance test specified by the order with its actual value, method and reporting basis |
| How long or cycle | Completed lot or matched release cohort from processing intake through first accepted bulk release, including attributable rework and carried stock |
| reference_flow_link | `malting_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll malting service for customer-owned barley into dry brewing malt |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | site and line; dated intake and release cohort; customer title and separately identified fee evidence; barley species and declared cultivar; crop year and supply lot or origin identifier; custody and split-lot links; intake net mass and moisture method and basis; release lot and unmilled dry bulk state; contracted brewing grade and supporting tests with method and basis; release moisture with method and basis; calibrated net mass and first acceptance; rework and residual disposition |

When constructing a foreground package, record these qualifiers in its metadata and traceable supporting records. The service reference expresses performance measured by the accepted goods mass. The separately reported barley input and malt return are customer material movements. Count neither as a second service nor as a merchant sale.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | Malting service and accepted malt movement | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use calibrated net release mass in the actual as-released state or subtract actual tare from gross on the same weighing basis. Exclude vehicles, containers, held or rejected product and repeat release entries. Retain scale, native unit, gross, tare and net evidence, weighing time and release ID. |
| `moisture_basis` | Intake barley, accepted malt, residues and stocks | Mass and moisture fraction | kg and declared moisture basis | Keep the original as-weighed mass, sample interval, matrix, method and whether moisture is expressed per wet mass or per dry solids. Use moisture-corrected dry mass for comparable material reconciliation and retain the as-released denominator. Extract or protein on a dry basis is a quality result, independent of the moisture measurement. |
| `energy_units` | Electricity, fuel and metered purchased heat | Energy | MJ, retaining original units | Retain each carrier and original meter unit. Convert kWh by 3.6 MJ per kWh. For gas use metered normalisation conditions and actual supplier calorific evidence with higher or lower heating value identified. For purchased steam use metered heat or validated mass with delivered-minus-return enthalpy. Include each delivery path once. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Customer-owned raw malting barley of one declared cultivar and supply lot admitted into site processing custody with traceable intake condition and net mass |
| starting_condition_role | Physical movement of customer input into processing custody |
| product_classification_scope | Separately charged, identity-preserving conversion into first accepted bulk brewing barley malt before milling, beverage production or shipment |
| recursive_input_rule | Model underlying barley and returned malt as distinct customer material movements. Keep green malt, intermediate stocks and same-lot rework inside the site ledger without a recursive service input. |
| upstream_dataset_requirement | Link the site's attributed utility, consumable and controlled treatment burdens to the service once. Where a customer product life cycle is studied, link upstream barley and external transport through the customer system once. |
| disclosure | Record approved order, fee and title evidence, gates, stock cutoffs, segregated batches and transfers, support and shared meter basis, wastewater and residual ownership and fate, direct releases and exclusions. |

### Boundary Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `gate_and_title` | Commercial and physical gates | Require documentary linkage of customer title, an actual separate conversion fee and the admitted raw lot with first accepted net-weighed release of its own malt. If custody is lost, grain is substituted or title transfers to the processor, the service falls outside the scope. | `unsd-cpc3-2025`, `molson-coors-2007-10k`, `the-swaen-toll`, `bairds-toll-malt`, `blacklands-ttab-exhibit` |
| `site_activities` | Attributable foreground | Include segregated receiving and internal holding, in-line grain cleaning, steeping, germination, kilning and separation, on-site movement, sampling, release testing, weighing and necessary on-site cleaning and controls. Use actual recorded facility activity for utilities and releases. | `jrc-fdm-bref-2019`, `the-swaen-toll`, `asbc-malt-methods` |
| `post_gate` | Activities outside the service | Keep cultivation, independent grain handling and external transport in the relevant separate systems. End before malt milling or further processing. Distinguish plain brewing malt from beer, malt liquor, cider, fruit beverage and distilled spirit production. | `unsd-cpc3-2025`, `unsd-isic5`, `admiral-malt-guide` |
| `environmental_edges` | Physical exits from the site | Distinguish drain collection, internal treatment, transfer to sewer or an off-site facility and discharge to the environment. Trace each physical discharge at its actual exit and assign on-site emissions only to operations in the site boundary. | `jrc-fdm-bref-2019` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `toll_malting` | Segregated malting and first release | `required` | All in-scope material movements, operations and attributable support from intake to first qualified release | Track service performance, physical custody, resources, treatment and actual direct releases | 1 kg reference flow |

Collect exchanges on the matched cohort and express each per 1 kg reference flow. Qualification is site-specific. Add one atomic row per verified carrier, water source, in-gate consumable, waste stream or released substance when absent from this list. Use `not_applicable` only when route evidence establishes absence. Missing records or unavailable native identities remain explicit gaps. The public route and sector sources do not establish usable ranges for an eligible metered cohort. Use no generic yield, utility, discharge, release-grade, recovery or loss defaults.

### Process: Segregated malting and first release (`toll_malting`)

#### Inputs

##### Product flows

###### Customer-owned raw malting barley (`raw_barley`)

Record the calibrated net intake weight in its as-received state with the customer custody, cultivar and moisture evidence for the admitted lot. Keep earlier supply-system burdens separate.

- Selected flow: Customer-owned raw malting barley
- Flow property / unit: Mass / kg
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `the-swaen-toll`, `cgc-barley-methods`

###### Grid electricity delivered to the malting site (`grid_electricity`)

Record the measured grid draw attributable to covered stages and support. Retain supply voltage, region and interval. Separate any on-site generation and corresponding fuel from delivered grid supply.

- Selected flow: Grid electricity delivered to the malting site
- Flow property / unit: Energy / MJ
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Pipeline natural gas delivered for on-site thermal use (`natural_gas`)

Include only pipeline gas delivered for installed site combustion and attributable to the cohort. Retain original meter and heating-value evidence. Apply calc_malt_gas_supply to supply, actual burn and documented attributable nonburn losses and calc_malt_gas_release to direct exhaust.

- Selected flow: Pipeline natural gas delivered for on-site thermal use
- Flow property / unit: Energy / MJ
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Purchased process steam delivered to the malting site (`purchased_steam`)

Include when steam is purchased across the site boundary and metered for covered thermal duty. Document net transferred heat and keep the supplier combustion in the background system.

- Selected flow: Purchased process steam delivered to the malting site
- Flow property / unit: Energy / MJ
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Municipal supply water delivered to the malting site (`municipal_water`)

Collect metered fresh municipal supply attributable to process and in-scope support. Track internal reuse separately without adding it again to external intake. Separate non-municipal water by actual source and exchange type.

- Selected flow: Municipal supply water delivered to the malting site
- Flow property / unit: Volume / m3
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

#### Outputs

##### Product flows

###### Toll malting service for customer-owned barley into dry brewing malt (`malting_service`)

Quantify the service by first accepted as-released net mass, tied to a unique release and actual conversion charge. This row expresses service performance.

- Selected flow: Toll malting service for customer-owned barley into dry brewing malt
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-2025`, `molson-coors-2007-10k`, `riverbend-toll`

###### Customer-owned dry unmilled brewing barley malt (`returned_brewing_malt`)

Report the same net accepted physical malt mass as a customer custody return, with no second quantitative reference or duplicate service burden.

- Selected flow: Customer-owned dry unmilled brewing barley malt
- Flow property / unit: Mass / kg
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `the-swaen-toll`, `riverbend-toll`

###### Malt rootlets accepted for feed use (`useful_malt_rootlets`)

Include only measured rootlets segregated as a distinct material with a verified feed recipient and use. Retain owner and acceptance evidence and separately account for any discarded share.

- Selected flow: Malt rootlets accepted for feed use
- Flow property / unit: Mass / kg
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Raw malting barley screenings accepted for feed use (`useful_barley_screenings`)

Include separately identified screenings removed from this customer's raw barley before malting when the actual recipient documents accepted feed grade and use. Keep rootlets, later malt fines, discarded screenings and unverified destinations separate.

- Selected flow: Raw malting barley screenings accepted for feed use
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable net mass by positive first-accepted as-released malt mass of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_barley_screenings`
- Sources: `jrc-fdm-bref-2019`

##### Waste flows

###### Discarded malt rootlets (`discarded_malt_rootlets`)

Use only for the weighed fraction routed as waste with traceable owner, collector and actual treatment. Keep held or unverified material separately unresolved.

- Selected flow: Discarded malt rootlets
- Flow property / unit: Mass / kg
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Discarded raw barley screenings (`discarded_barley_screenings`)

Record weighed in-scope intake screenings sent to waste. Track any verified useful outlet as its own physical exchange.

- Selected flow: Discarded raw barley screenings
- Flow property / unit: Mass / kg
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Discarded nonconforming brewing barley malt (`discarded_offgrade_malt`)

Record only a verified terminal waste exit for off-grade malt. Keep same-lot rework internal and document any other distinct terminal custody movement separately.

- Selected flow: Discarded nonconforming brewing barley malt
- Flow property / unit: Mass / kg
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Malting-site process wastewater transferred for external treatment (`malting_wastewater_transfer`)

Record metered effluent leaving for an identified external treatment provider and keep separate quantities by outlet if physically split. Assign actual treatment once. Represent actual direct discharges by substance and compartment.

- Selected flow: Malting-site process wastewater transferred for external treatment
- Flow property / unit: Volume / m3
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

##### Elementary flows

###### Fossil carbon dioxide released to air (`fossil_carbon_dioxide`)

Report direct fossil carbon dioxide from installed site equipment only when monitoring or an actual fuel-activity calculation supports it. Do not add emissions from purchased electricity or steam generation to this row.

- Selected flow: Fossil carbon dioxide released to air
- Flow property / unit: Mass / kg
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Methane from actual onsite gas firing (`gas_methane_air`)

Use representative measured actual firing exhaust or a compatible factor. Track unburned gas loss and its evidenced fate separately.

- Selected flow: Methane to air
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable net mass by positive first-accepted as-released malt mass of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_malt_gas_firing`
- Sources: `epa-ap42-natural-gas-combustion`

###### Nitrous oxide from actual onsite gas firing (`gas_nitrous_oxide_air`)

Include representative measured N2O or a factor matched to the actual device, duty and controls. Keep N2O separate from NOx.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable net mass by positive first-accepted as-released malt mass of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_malt_gas_firing`
- Sources: `epa-ap42-natural-gas-combustion`

###### Biogenic carbon dioxide released to air (`biogenic_carbon_dioxide`)

Record directly released process biogenic carbon dioxide where supported by a relevant measurement or documented site-specific calculation. Keep it distinct from fossil carbon dioxide and from any upstream carbon accounting.

- Selected flow: Biogenic carbon dioxide released to air
- Flow property / unit: Mass / kg
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Nitrogen oxides as nitrogen dioxide released to air (`nitrogen_oxides_air`)

Record this release only when the site monitoring or documented calculation uses the stated reported species basis. Preserve the actual discharge compartment and reporting method.

- Selected flow: Nitrogen oxides as nitrogen dioxide released to air
- Flow property / unit: Mass / kg
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Particulate matter of aerodynamic diameter at most 10 micrometres released to air (`particulates_pm10_air`)

Use an actual PM10 measurement or a compatible activity-and-factor model for releases after controls. Do not relabel total particulate matter as PM10.

- Selected flow: Particulate matter of aerodynamic diameter at most 10 micrometres released to air
- Flow property / unit: Mass / kg
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Ammonium ions discharged directly to freshwater (`ammonium_to_freshwater`)

Use only for monitored direct freshwater discharge on a matching ammonium mass basis. Distinguish results expressed as nitrogen from ammonium mass and document any conversion. Keep sewer transfers in the waste route.

- Selected flow: Ammonium ions discharged directly to freshwater
- Flow property / unit: Mass / kg
- Amount rule: Measured or documented cohort amount
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `separate_custody` | Customer barley and malt | Disclose customer material movements without allocating on barley value, malt value or toll revenue. Assign the measured malting burden once when linking the customer's malt system. | `unsd-cpc3-2025`, `molson-coors-2007-10k` |
| `allocate_shared_supply` | Shared assets and support loads | Prefer subdivision or direct measurement. For a remaining shared interval, use a verified physical driver tied to demand, such as matched metered circuit use or equipment operating time under comparable load. Reconcile allocated shares to the whole measured load across all beneficiaries. Record the rationale, coverage and uncertainty. | `jrc-fdm-bref-2019` |
| `residual_fate` | Rootlets, screenings and rejects | Track quantity, ownership and fate by lot, receiver and transfer. Classify rootlets and raw barley screenings as distinct useful outputs only with documented acceptance and use. Treat waste as waste with its actual treatment. Keep unverified fate open. Count each physical amount once, with separate quantities when a stream is split. | `jrc-fdm-bref-2019` |
| `joint_burdens` | Confirmed useful residual | Subdivide separately identifiable burdens first. If a genuine joint output receives any inseparable site burden, require a justified causal allocation and sensitivity disclosure, preserving the total. If the evidence cannot justify the share, disclose the unresolved allocation and limit use. Apply no avoided-product, recovery or waste-treatment credits. | `jrc-fdm-bref-2019` |
| `stock_and_failures` | Work in progress, repeats and failed lots | Carry stock and its attributable burdens by lot across dates. Charge same-lot rework once with no new accepted output until actual release. Keep non-released jobs and rejects in the records, including attributable costs of failed attempts for a qualifying job and site-level failure burdens that demonstrably support the reported pool. Account separately for unrelated failed orders. A failed-only job has no per-kg service result. | `the-swaen-toll`, `jrc-fdm-bref-2019` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_title_intake | toll_malting | Order eligibility and physical intake | Executed order, settlement and intake ticket | customer and processor, title clauses, fee line and currency, intake ID, cultivar, crop year, supply lot, timestamp, gross, tare, net, scale, moisture sample | Match the actual conversion charge and ownership documents to the intake scales and lot receipt. | kg, original fee currency and record IDs | Each order and intake transfer | Admission through matching release | Named intake scales and receiving location | Retain a chain of custody for each lot and sum each admitted net weight once. | Executed contract, invoice or settlement, custody evidence and calibrated scale ticket |
| cp_lot_stock | toll_malting | Batch segregation, rework and stock | Lot genealogy, stock and incident register | intake and run IDs, split and parent IDs, locations and stages, timestamps, opening and closing stock, measured amounts and moisture basis, reject, retry and correction links | Reconcile physical location and genealogy at stage transfers, including holds and returns to processing. | kg as handled and kg dry solids where supported | Each movement and reporting cutoff | All runs serving the release cohort, with open stock carried across periods | Segregated intake, process equipment, buffers and release points | Offset internal transfers. Retain stock and burden carryover and identify terminal exits once. | Movement log, lot segregation evidence, incident records and clearance at release |
| cp_moisture_grade | toll_malting | Intake, release and solids reconciliation | Sample register and laboratory result | sample ID, linked lot, sampling point and time, matrix, method, reported moisture value and basis, stated brewing grade and required quality results with units and bases | Use representative linked intake and release samples and match any residue or stock moisture used in balance. Record official methods used by the site and accepted order criteria. | Moisture fraction or percent with basis, quality test units as reported | Each admitted lot and released sublot, and each material included in dry-mass reconciliation as supported | Matched to actual weighing and release, including changes during a hold | Responsible lab and named lot sampling points | Pair mass and moisture by material and state. Retain lot-level results and use measured mass weights for any aggregation. | Lab trail, controlled specification, method and sample identity |
| cp_release | toll_malting | First accepted bulk malt release | Release decision and net-weighing record | release ID, parent lot, receiver, state and grade, test record, time, gross, tare, net, native unit, scale ID, authorisation, reversals | Match each first acceptance and weighed handoff to the original batch and effective release decision. | kg as released | Each accepted or reversed release | All eligible releases from the declared cohort | Site bulk release gate | Sum valid unique positive net masses, removing corrected, repeated and cancelled entries. | Signed acceptance or equivalent audit trail, traceable weights and custody confirmation |
| cp_energy | toll_malting | Electricity and thermal loads | Submeter, supplier and deployment records | carrier, original readings and unit, interval, supplier, gas basis, steam heat or return evidence, supported jobs, physical drivers | Record separate carrier totals and link directly measured or causally shared usage to actual activities and site support. | MJ with original meter units retained | Each meter interval and billing period | Full runtime and support coverage of the cohort, including rework | Metered site circuits, thermal plant and purchased service boundary | Convert by physical carrier and reconcile direct plus allocated loads to observed supply. | Meter calibration, invoices and interval reconciliation |
| cp_water | toll_malting | Supply, internal reuse and discharge | Meter, drainage, discharge and treatment records | water supply and outlet IDs, use and receiving path, volumes, meter interval, treatment responsibility, effluent test result and units, stock and evaporation evidence | Record incoming fresh water and actual exit paths. Track internal reuse separately and match any discharge sample to the same volume window. | m3 by stream and substance concentration in recorded native units | Each supply and discharge interval or transfer | Entire matched cohort, including cleaning and attributable treatment | Supply meters, reuse loops, treatment boundary and physical outlets | Reconcile by distinct route and interval, counting an external exit once and retaining unmeasured terms as gaps. | Meter or tanker tickets, drainage record, treatment receipt and discharge monitoring |
| cp_residuals | toll_malting | Rootlets and other residual exits | Disposition and weight records | residual material and lot, net mass and moisture basis, owner and custody, receiver and declared use, waste record, date and fate | Weigh or trace individual residual lots and obtain receiving documentation for claimed recovery, paid sale, return or disposal. | kg by material and fate | Each separation, cutoff and transfer | Cohort interval with unresolved or held residual tracked forward | Rootlet removal, other collection points and affected receiving facilities | Reconcile segregated quantities by fate and count each terminal transfer once. | Weigh ticket, title record, receiver acknowledgement and actual use or waste treatment evidence |
| cp_direct | toll_malting | Actual direct releases | Facility monitoring or approved inventory calculation | substance, compartment and source, controls, test date and method, matched activity, factor and basis if used, quantity and uncertainty | Capture site monitoring or the documented calculation for the actual equipment and discharge route. | kg per distinct substance and compartment | Monitoring interval and each inventory calculation period | Cohort-attributed operating and exit intervals | Installed combustion, process vents and environmental outlets | Sum each substance by compartment with its appropriate share, separating fossil from biogenic carbon dioxide. | Monitoring records or activity-and-factor evidence with matching periods |
| cp_malt_gas_firing | toll_malting | Malting gas supply, fuel burned and air release | Supplier and meter records, firing and monitored release or factor documentation | fuel grade and composition and carbon origin, equipment, outlet and cohort, reference gas conditions or heating value, firing, duty, controls, nonburn fates and emissions coverage or factor class | Reconcile metering with firing and nonburn paths. Match measurements or compatible factors to actual emissions and timing. | MJ or reference m³, and kg emitted | Each firing and monitoring interval | Matched release, rework and carryover | Actual malting heat devices and outlets | per 1 kg reference flow | Fuel, calibration, operation and release evidence |
| cp_barley_screenings | toll_malting | Useful raw barley screenings | Weighing, lot and receiver records | source lot and screen stage, net mass and moisture, grade specification and evidence, owner, recipient, signed acceptance and feed destination | Match actual pre-malting screens to the source lot and reconcile stored, discarded and accepted amounts through transfer. | kg | Each separation, stock change and handoff | Same first-accepted malt cohort and carryover | Raw barley intake screens, segregated stock and dispatch | per 1 kg reference flow | Weighing, lot, feed recipient acceptance and use records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_net_release | malting_service | For each effective first release obtain net mass as gross less actual tare or use verified direct net readings. Sum unique positive conforming lot releases after applying cancellations or corrections. | cp_release; cp_title_intake; cp_lot_stock; cp_moisture_grade | Positive cohort net accepted as-released malt mass in kg | `molson-coors-2007-10k`, `the-swaen-toll`, `asbc-malt-methods` |
| calc_solids_balance | Barley, malt, residuals and stocks | Multiply each compatible as-weighed mass by one minus its wet-basis moisture fraction. When moisture is reported as a dry-basis fraction, convert it to wet basis by dividing by one plus the dry-basis fraction. Inspect opening dry stock plus admitted dry solids against closing dry stock, released malt, residuals, sampled solids and documented transformation or loss on a compatible basis. Record the difference and uncertainty. Do not substitute carbon dioxide mass for grain dry-solids loss. | cp_title_intake; cp_lot_stock; cp_moisture_grade; cp_release; cp_residuals; cp_direct | Dry-solids reconciliation and disclosed difference, alongside original as-weighed masses | `cgc-barley-methods`, `asbc-malt-methods`, `jrc-fdm-bref-2019` |
| calc_shared | Shared interval use | Subtract measured direct portions from the parent interval total if it includes them. Multiply the remaining shared total by the cohort driver's share of the driver total across all beneficiaries of that remainder, using matched units. Verify that allocated shares and measured direct portions account for the observed interval. Carry forward attributable burdens with held material and include any opening carried burdens upon release. | cp_lot_stock; cp_energy; cp_water; cp_direct; cp_release | Attributed resource and release totals with stock carryover | `jrc-fdm-bref-2019` |
| calc_water_balance | Water and reported direct discharge loads | Reconcile fresh supply, moisture entering and leaving with solids, storage change, actual wastewater exit, evaporation and other supported changes on a consistent water mass basis using documented density when needed. Track internal recirculation as an internal movement. For a monitored substance in a direct discharge, multiply matched volume in m3 by representative concentration in mg/L and by 0.001 to obtain kg. Report unknown balance terms and gaps separately from measured discharge. | cp_water; cp_moisture_grade; cp_lot_stock; cp_title_intake; cp_release; cp_residuals; cp_direct | Water balance and substance-specific direct release quantities when supported | `jrc-fdm-bref-2019` |
| calc_inventory | Inventory per reference flow | Divide each reconciled and attributed cohort exchange by the same positive cohort net accepted as-released malt mass. Keep each numerator in its documented unit, with any conversions explicit. Record physical malt return once per service unit with no extra burden. Report no normalized result when the accepted release mass is zero or unresolved. | cp_release; cp_title_intake; cp_lot_stock; cp_energy; cp_water; cp_residuals; cp_direct | Inventory per 1 kg reference flow | `unsd-cpc3-2025`, `jrc-fdm-bref-2019` |
| calc_useful_screenings | useful_barley_screenings | Match the raw barley lot, verified net handoff weights, title, receiving grade, documented acceptance and feed use. Reconcile useful dispatch, waste, stock and rework once by actual fate. Apply residual_fate and joint_burdens to recognition and attribution. Normalize under calc_inventory by positive accepted as-released malt mass of the same cohort. | cp_barley_screenings; cp_title_intake; cp_residuals; cp_release | Verified net useful screenings in kg for the cohort | jrc-fdm-bref-2019 |
| calc_malt_gas_supply | natural_gas; purchased_steam | Reconcile supply and opening stocks with actual burn, other uses, documented nonburn losses, returns and ending stock by equipment on a common basis. Use burner readings as burned fuel only during evidenced firing and with downstream purge, bypass, return and nonburn paths resolved. Supply covers actual burn and documented attributable losses. Trace the actual loss fate separately. Keep site-generated steam internal and net purchased steam at the external delivery boundary. | cp_malt_gas_firing; cp_energy; calc_shared | Attributable gas supply MJ and actual burn by equipment | epa-ap42-natural-gas-combustion; jrc-fdm-bref-2019 |
| calc_malt_gas_release | Actual onsite gas combustion releases | Prefer representative measured mass for the same species, outlet and interval or integrate concentration, flow and time with compatible wet or dry, reference conditions and applicable oxygen bases. Multiply only uncovered actual burn by a factor matched to device, fuel, duty and controls and align standard volume or higher/lower heating value. Keep germination CO2 and combustion origins separate and count species or particle fractions covered by shared outlet measurements once. Trace nonburn gas fate separately and use supply-only background when direct onsite firing is modelled separately. Normalize under calc_inventory. | cp_malt_gas_firing; cp_direct; calc_malt_gas_supply | Attributed emitted kg by species, device and interval | epa-ap42-natural-gas-combustion; jrc-fdm-bref-2019 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_custody_title | Service eligibility | Establish continuous customer title and actual separately charged work plus one declared barley cultivar and supply lot per processing order. Trace every split to the same parent lot and confirm segregation throughout. | Executed agreement, ledger and service fee evidence, intake, routing and first release records |
| dq_release_measurement | Functional unit | Require a positive calibrated net mass and release evidence matching the eligible lot. Record dry unmilled state, actual moisture with stated basis and method, contracted brewing grade and actual required test results. | Sample-to-lot audit trail, controlled specification, calibrated scale record and release authorisation |
| dq_matched_inventory | Quantity coverage | Reconcile stock, failures and resource coverage to matched cutoffs. Report uncertainty, missing periods and any site-derived estimates with method. An unknown quantity, identity, fate or unsupported zero requires disclosure and incomplete coverage. | Meter and stock reconciliation, allocation basis, evidence ledger and gap report |
| dq_verified_exits | Residuals and emissions | Verify each terminal handling path and keep actual treatment and direct discharge separate. Confirm useful rootlet classification with documented destination and use. | Transfer and receipt, waste or recovery record, site monitoring and treatment responsibility |
| dq_normalization | Dataset usability | Preserve original readings and conversions, identify recovered corrections, and link every inventory denominator to the same valid release set. No external benchmark may replace missing activity, nor may results be extrapolated to other products, sites or ownership models. | Calculation ledger, source record crosswalk and comparability disclosure |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_eligible_service` | Ownership, payment and segregation | Require actual documentary evidence of customer title for raw barley and dry malt through first release, an identifiable paid service and a single declared barley cultivar and supply lot tied through production to receipt by the customer or its nominee. Exclude mixed, substituted and own-account production. | `unsd-cpc3-2025`, `molson-coors-2007-10k`, `the-swaen-toll` |
| `validate_accepted_kg` | Reference amount and unit | Check one 1 kg as-released service reference, a supported positive cohort denominator and a separately traced physical return. Reject gross weights, assumed moisture, repeat releases and unaccepted outputs from the denominator. Check the order's brewing-grade criteria against actual sample and approval records. | `asbc-malt-methods`, `cgc-barley-methods`, `riverbend-toll` |
| `validate_balance` | Material and utility inventory | Check cohort and interval links, opening and closing stock, rework, carryover, measured moisture and conversions, carrier-specific totals and reconciled shares. Investigate unexplained differences against a documented uncertainty allowance. Report missing or incompatible evidence as incomplete. | `jrc-fdm-bref-2019`, `cgc-barley-methods` |
| `validate_destinations` | Residual treatment and direct releases | Check the owner, mass and final disposition of rootlets and other residuals and actual wastewater outlet routes. Reject double-counted transfers and treatment, unsupported recovery claims and avoided credits. Mark unresolved actual exits and unverified native flow compatibility. | `jrc-fdm-bref-2019` |
| `validate_limits` | Report and dataset use | State the service boundary, unresolved identity or evidence, uncertainty and excluded downstream activities. Use site data only within its demonstrated sampling and route coverage. Release documentation establishes the reported acceptance for the lot and supplies no independent food-compliance finding. | `unsd-cpc3-2025`, `asbc-malt-methods`, `jrc-fdm-bref-2019` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset once independently qualified for a comparable gate-to-gate toll malting service |
| downstream_use | Link the service once in a customer's brewing-malt system. Link eligible barley supply and external freight separately where included in the study. |
| allowed_use | Segregated, independently verified customer-barley service with comparable grade and release basis, route, site technology, energy mix, water system and residue fates |
| excluded_use | Merchant malt goods proxy, generic malting or beverage production, malt with a different intended route or material, full brewing-malt life cycle, extrapolation to other sites or proof of regulatory compliance |
| required_metadata | Site and study period, contract title and charge, raw and accepted lot linkage, scale and test methods and bases, quality and acceptance, utility and stock basis, allocation and verified exit routes |
| required_quality_disclosure | Measurement and attribution coverage, documented route and scope exclusions, balance differences and uncertainty, affected releases or stock, unverified flow identities and missing evidence |
| update_trigger | Change in contract or title, cultivar or eligible material, segregation, release grade or moisture basis, facility or utility supply, stock treatment, residual ownership or disposal route |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), pp. 473, 475 | Division 88 title and processing fee criteria and subclass 88183 scope |
| unsd-isic5 | official_guidance | [UNSD ISIC Revision 5 Explanatory Notes](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/ISIC5_Exp_Notes_11Mar2024.pdf), pp. 41–42, classes 1101–1105 | Distinguishes malt manufacture from beer, other fermented beverages, distillation and soft drinks. Used as activity context. |
| molson-coors-2007-10k | literature | [Molson Coors Brewing Company FY2007 Form 10-K](https://www.sec.gov/Archives/edgar/data/24545/000104746908001563/a2182586z10-k.htm), p. 13, Brewing Raw Materials | First-party filed evidence of customer-purchased barley and a conversion fee to a vendor for external brewing malt |
| riverbend-toll | extension_guidance | [Riverbend Malt House, Capturing the Taste of Home with Contract Malting](https://riverbendmalt.com/capturing-the-taste-of-home-with-contract-malting/), Pretoria Fields project | Maltster and customer account of a completed project malting estate-grown barley for brewing |
| the-swaen-toll | extension_guidance | [The Swaen, Toll malting](https://theswaen.com/our-craft/toll-malting/), description of segregated processing | Operator description of keeping customer grain apart and returning the resulting malt. Its separately offered grain supplementation is outside this PCR. |
| bairds-toll-malt | extension_guidance | [Bairds Malt, Toll Malt](https://www.bairds-malt.co.uk/other-malts/toll-malt/), service description and customer account | Operator and customer evidence of actual traceable processing of customer-provided barley. The named distilling application supports the tolling model only. |
| admiral-malt-guide | extension_guidance | [Admiral Maltings, Product Guide](https://d1237yf7h6llog.cloudfront.net/wp-content/uploads/2024/05/03130753/Admiral_ProductBrochure_SS_Release_LT_May_2024.pdf), p. 02 | First-party listing distinguishing tolling of customer grain from milling, custom malting and other grain offerings |
| blacklands-ttab-exhibit | extension_guidance | [Blacklands Malt purchase page filed with USPTO TTAB](https://ttabvue.uspto.gov/ttabvue/ttabvue-91243647-OPP-26.pdf), proceeding 91243647, entry 26, PDF p. 13 | Historical first-party offer to malt customer-provided grain to specification. A marketing exhibit only. |
| asbc-malt-methods | standard | [American Society of Brewing Chemists, Malt Methods](https://www.asbcnet.org/methods/malt-methods), Malt 1, Malt 3 and Malt 4 | Representative lot sampling, moisture method and distinction between as-is and dry-basis extract |
| cgc-barley-methods | official_guidance | [Canadian Grain Commission, Malting barley methods used to measure quality](https://www.canada.ca/en/grain-commission/services/science/methods/methods-tests-barley.html), moisture and reporting-basis entries | Distinct barley and malt moisture evidence and explicit analytical reporting basis |
| epa-ap42-natural-gas-combustion | official_guidance | [US EPA AP-42 §1.4, Natural Gas Combustion](https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf), §1.4.3 and Tables 1.4-1 and 1.4-2 | Species and factor basis. Verify actual malting equipment and duty. |
| jrc-fdm-bref-2019 | official_guidance | [European Commission JRC118627, Food, Drink and Milk Industries BREF](https://bureau-industrial-transformation.jrc.ec.europa.eu/reference/food-drink-and-milk-industries), section 16.9 | Identifies malting-site separation, thermal and electrical demand, water uses and exits, rootlets, dust and combustion sources. Site records determine eligible quantities and fates. |
