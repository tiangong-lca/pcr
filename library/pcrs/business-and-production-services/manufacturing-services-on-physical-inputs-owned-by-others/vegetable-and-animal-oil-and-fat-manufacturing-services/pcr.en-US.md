---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.vegetable-and-animal-oil-and-fat-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll mechanical pressing and coarse filtration of rapeseed oil

## 1. Scope and Applicability

Use this PCR for fixed-site, fee-based mechanical screw pressing and declared coarse filtration of prepared food-grade rapeseed. The customer owns the seed and useful outputs throughout, while the operator takes custody to perform the work. Start at acceptance of prepared seed and end at the first documented acceptance of conforming bulk unrefined oil at the facility gate, with the cake and residual streams reconciled separately. The Division 88 ownership and fee test and subclass 88140 establish classification. The JRC oilseed process description and Iveagh product specification support the technical distinction between pressing, cake separation and oil filtration.

Keep cultivation, harvesting, separately provided seed preparation for market such as cleaning and drying (CPC 3.0 86111 when applicable), upstream seed transport, solvent extraction, oil refining, bottling, downstream transport and use outside the service gate. Exclude own-account oil production, other oilseeds, animal fats and contracts that transfer title to the operator. A processor's custody receipt, by itself, establishes neither title nor completion.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.vegetable-and-animal-oil-and-fat-manufacturing-services |
| classification_refs | CPC 3.0 88140. This customer-owned rapeseed route is narrower than the vegetable and animal oil and fat manufacturing services subclass. See the canonical mapping for the decision record. |
| covered_products | Fee-based screw pressing and coarse filtration of prepared customer-owned food-grade rapeseed to accepted bulk unrefined oil |
| excluded_products | Own-account oil goods, other feedstocks, separate market preparation, solvent extraction, refining, and bottling |
| representative_product | Completed contract conversion measured by bulk unrefined rapeseed oil accepted under customer title |
| production_route | Prepared seed intake, mechanical screw pressing, primary coarse filtration, segregated holding, and bulk release |
| market_state | Unrefined filtered oil at first signed bulk release, with separate cake and residue records |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed toll mechanical pressing and coarse filtration of customer-owned food-grade rapeseed |
| How much | Service for 1 kg net accepted bulk unrefined rapeseed oil at measured release moisture |
| How well | Meet one declared food-grade contract specification with traceable oil moisture and coarse filtration acceptance results, such as insoluble matter where specified |
| How long or cycle | One matched work order and lot or segregated campaign from intake through the first accepted bulk release, including attributable handling before that release |
| reference_flow_link | `rapeseed_pressing_service_out` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll mechanical pressing and coarse filtration service for rapeseed oil |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | customer_title; fee_scope; prepared_seed_grade; press_filter_route; oil_acceptance_spec; net_release_moisture; release_gate; matched_lot_period; cake_fate; residue_treatment_responsibility |

Declare `customer_title` for seed and useful output, `fee_scope` for the work order, `prepared_seed_grade` for the actual intake grade and state, and `press_filter_route` for the actual equipment and filtration stage. Declare `oil_acceptance_spec` and its checks, `net_release_moisture` for net mass and wet-basis moisture, `release_gate` for the first signed bulk release, and `matched_lot_period` for the contributing lots and accounting period. Declare `cake_fate` for custody and evidenced function or treatment, and `residue_treatment_responsibility` for each treatment interface.

The accepted oil mass quantifies the service. The customer-owned oil is also recorded as a physical custody transfer. Keep the transfer distinguishable from the one service reference in the ledger and any linked dataset.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_release` | Service reference and released oil | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Measure gross release mass and actual vessel tare with calibrated equipment. Count each accepted release once, including only the accepted fraction of a split lot. Exclude rejected oil, rework still in process and oil held in stock from the denominator. |
| `measure_moisture` | Seed, released oil, press cake and relevant seed/oil residues | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg; wet-basis mass fraction | Pair each as-weighed net mass W with a representative moisture fraction w for its actual condition and lot. Report dry mass as W × (1 − w) for reconciliation. Retain wet as-released oil mass for the reference. |
| `measure_electricity` | Electricity | Energy `f6811440-ee37-11de-8a39-0800200c9a66` | kWh; MJ | Retain original meter units and convert 1 kWh = 3.6 MJ if needed. |
| `measure_liquids` | Applicable cleaning water or effluent | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg; m3 | Where a mass balance requires it, convert liquid volume to mass using supported density under the measured conditions. Preserve the original quantity, density source and unit conversion. |

The technical sources document process stages. Quantities, lot moisture, utility loads, losses and acceptance limits come from the actual installation and contract. No transferable numerical ranges are specified.

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Accepted prepared, cleaned and dried food-grade rapeseed under customer title, at intake before pressing |
| starting_condition_role | Measured physical custody input; seed cultivation, upstream preparation and upstream transport remain in the customer's material chain |
| product_classification_scope | Fee-based transformation into unrefined filtered bulk oil; oil and cake are separately tracked customer material transfers |
| recursive_input_rule | Cancel internal pressed-oil transfers, recirculation and rework on consolidation; link this conversion service once in the downstream material model |
| upstream_dataset_requirement | Link actual utilities, in-scope consumables and assigned treatment once at their interfaces; reconcile responsibility for seed supply and treatment with the customer and receiver |
| disclosure | State contract scope, title, site, line, period, intake and release gates, mass and moisture records, cake and residue destinations, treatment responsibility and shared-load drivers |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_toll_title` | Contract and customer material | Verify title and separately identified service fee against contract and release records. Keep customer seed and useful oil/cake quantities in the custody balance. If the dataset keeps customer material in an accompanying ledger, preserve the physical quantities there and keep customer seed production in the customer's material chain. | `unsd-cpc3-manufacturing-services-2025`; `eu-pef-method-2021` |
| `boundary_press_filter` | Route and release | Include attributable intake handling, segregation, screw pressing, crude oil transfer, declared coarse filtration, bulk holding and loading, associated cleaning, and eligible start-up, run-out and rework. Close the service with a positive signed release of the declared unrefined oil. Track all cake and residues through their custody or treatment interfaces regardless of the oil acceptance date. | `jrc-fdm-bref-2019`; `iveagh-rapeseed-oil-spec` |
| `boundary_waste` | Residue and treatment interfaces | Preserve separate transfers of useful cake, discarded cake, rejected oil and collected filtration solids. Locate treatment physically and document who links it. Where observed, show site treatment inputs and outputs separately from external treatment transfers. Record direct elementary releases at the environment interface only. | `jrc-fdm-bref-2019`; `eu-pef-method-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `intake_press` | Intake and mechanical screw pressing | required | Every eligible lot | Seed custody, pressing and cake separation | kg net seed and separately measured crude oil and cake at separation |
| `filter_release` | Coarse filtration and accepted bulk release | required | Every eligible release | Filtration, holding, quality acceptance and bulk handover | 1 kg reference flow |
| `line_support` | Line utilities, cleaning and residual routing | required | Actual attributable operation, cleaning and residual handling | Meter attribution and treatment interface | Exchanges per 1 kg reference flow |

Keep crude oil before filtration, same-lot rework and held oil in the process ledger. Link stage transfers once when stages are modelled separately and cancel those transfers from the consolidated service. Record actual condensate, water, individual cleaning materials, spent media, emissions or site-treatment exchanges only where they occur, with one exchange per evidenced identity and no overlap between transferred waste and environmental releases.

### Process: Intake and mechanical screw pressing (`intake_press`)

#### Inputs

##### Product flows

###### Prepared food-grade rapeseed (`prepared_rapeseed_in`)

Weigh and sample accepted seed before conversion and keep the customer's supply and transport links with the material chain.

- Selected flow: Prepared food-grade rapeseed
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `iveagh-rapeseed-oil-spec`

#### Outputs

##### Product flows

###### Returned unpressed rapeseed (`unchanged_rapeseed_return`)

Record net unchanged seed returned to the customer once when a signed receipt confirms its identity, condition and handover.

- Selected flow: Returned unpressed rapeseed
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `iveagh-rapeseed-oil-spec`

###### Rapeseed press cake for verified use (`useful_press_cake_out`)

Record net cake transferred under customer title with evidence of actual function and receiver acceptance. Keep unresolved fate in the ledger pending evidence.

- Selected flow: Rapeseed press cake for verified use
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

##### Waste flows

###### Discarded rapeseed press cake (`discarded_press_cake_out`)

Record separately when cake is directed to treatment and retain net mass, moisture, recipient and destination. Keep this mass outside the useful-cake transfer.

- Selected flow: Discarded rapeseed press cake
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

### Process: Coarse filtration and accepted bulk release (`filter_release`)

#### Outputs

##### Product flows

###### Toll mechanical pressing and coarse filtration service for rapeseed oil (`rapeseed_pressing_service_out`)

Declare the completed service against the unique accepted bulk oil release under the fee-based work order.

- Selected flow: Toll mechanical pressing and coarse filtration service for rapeseed oil
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Generic (`generic`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-manufacturing-services-2025`

###### Bulk unrefined filtered rapeseed oil (`unrefined_rapeseed_oil_custody_out`)

Record measured net accepted oil and its release moisture as a customer custody transfer distinct from the service reference.

- Selected flow: Bulk unrefined filtered rapeseed oil
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `iveagh-rapeseed-oil-spec`

##### Waste flows

###### Discarded rejected rapeseed oil (`discarded_rapeseed_oil_out`)

Measure rejected oil sent to treatment. Internal rework remains in the process ledger and eligible material enters the reference only on its first accepted release.

- Selected flow: Discarded rejected rapeseed oil
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

###### Oily rapeseed filtration solids (`rapeseed_filter_solids_out`)

Weigh separated filter solids sent to treatment. If solids are collected with another stream, represent the observed combined treatment stream once and keep internal capture records.

- Selected flow: Oily rapeseed filtration solids
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `iveagh-rapeseed-oil-spec`

### Process: Line utilities, cleaning and residual routing (`line_support`)

#### Inputs

##### Product flows

###### Grid electricity (`grid_electricity_in`)

Use measured or causally attributed supply for the covered press, filter line, pumps, holding, and their supporting equipment. Identify the actual electricity supply and keep alternative sources separate.

- Selected flow: Grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Supplied potable water for equipment cleaning (`supplied_cleaning_water_in`)

Record metered potable supply only when the actual sanitation route draws it. Keep internal recirculation in the cleaning ledger.

- Selected flow: Supplied potable water for equipment cleaning
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

#### Outputs

##### Waste flows

###### Rapeseed line cleaning wastewater sent to external treatment (`external_cleaning_wastewater_out`)

Record only where wastewater is sent to external treatment. Preserve measured amount and paired pollutant samples where relevant. Distinguish actual site discharges and the receiver's emissions.

- Selected flow: Rapeseed line cleaning wastewater sent to external treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_order` | Single fee-based service | Include all attributable operations once within the one service ordered, including required cake segregation and handling before custody release. Use the fee to identify the service. Keep separate physical oil and cake transfers in the custody ledger and exclude automatic avoided-product, avoided-fertiliser or avoided-treatment credits. | `unsd-cpc3-manufacturing-services-2025`; `eu-pef-method-2021` |
| `allocate_shared_load` | Shared electrical, cleaning and handling loads | Subdivide using the actual line, device or meter interval first. For unmetered shared electricity use measured operating power by state and matched occupied time when representative; for shared cleaning use actual task time and measured resource use where supported. Reconcile allocated and unassigned loads against the matching parent meter or supply record. | `jrc-fdm-bref-2019`; `eu-pef-method-2021` |
| `allocate_joint_products` | Separate customer oil and useful cake models | Verify the cake's accepted function, recipient and use. Assign oil-only filtration and cake-only handling directly. If joint pressing remains and both outputs supply a verified function, document the causal relationship for each joint load and evidence for the proxy. Test a dry-mass split only where it reasonably represents that load, report sensitivity, and route unresolved allocation to review. Exclude discarded material from the co-product allocation denominator. Link either the combined service once before customer allocation or the documented assigned shares once. | `jrc-fdm-bref-2019`; `iveagh-rapeseed-oil-spec`; `eu-pef-method-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Keep source records keyed to work order, customer, site, line, lot and period. The following protocols describe the site evidence independently of unresolved exchange UUIDs.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `record_seed_intake` | `intake_press` | Seed intake and unchanged returns | Contract, scale tickets and intake sample | Work order, customer title, fee, seed grade, lot, gross, tare, wet-basis moisture, acceptance and return status | Verify custody and acceptance, weigh at intake and return, and associate representative samples with the material's actual condition | kg; wet-basis mass fraction | Each feed receipt or return | From first accepted intake to the closing stocktake | Intake scales and segregated seed storage | Sum unique linked net movements by stream and retain opening and closing stocks | Signed intake and return records, scale calibration, sample identity |
| `record_cake_fate` | `intake_press` | Cake at separation and handover | Batch weighings, moisture tests, receiver evidence | Lot, net cake mass, moisture, storage changes, receiver, acceptance, actual use or treatment, receipt date | Weigh and sample at declared points; reconcile the difference between separation and custody release or treatment against cake holding | kg; wet-basis mass fraction | Each pressed lot and external transfer | From cake separation to verified handover or treatment | Press discharge, cake storage and documented receiver interface | Sum unique transfers by use, discard and pending stock; reconcile with production quantities | Representative moisture sample, scale check, receipt specifying use or treatment |
| `record_oil_release` | `filter_release` | Filtered oil, release and rework | Bulk weigh tickets, tank log, acceptance test and sign-off | Work order, input and split lot IDs, tank ID, crude oil movements, release ID and time, gross, vessel tare, oil moisture, test method and result, held/rejected/reworked status | Match gross and tare at the gate and pair each release with site tests; reconcile split quantities and returns from rework against preceding held stock | kg; wet-basis mass fraction; contract test units | Each custody release or stock movement | From pressing through first accepted bulk release and matched stock cutoff | Filter line, bulk tanks and calibrated gate scale | Sum accepted net weights once by unique release ID and retain other material movements separately | Traceable sample, signed release, tare and calibration, matched tank ledger |
| `record_residue_fate` | `filter_release` | Oil rejected to treatment and collected filter solids | Waste tickets, residual weighings and branch records | Stream identity, lot, net mass, moisture or solids when material, accumulation, rework and destination, receipt and treatment responsibility | Weigh separately at capture and transfer; record any documented return to process, and match each external quantity to receiver evidence | kg; wet-basis mass fraction where applicable | Each residue generation record and transfer | During matched production, cleanout and disposition | Filter, bulk holding and segregated waste points | Distinguish internal recovery from outgoing treatment and reconcile stock movements | Calibrated records, destination receipt, distinct stream IDs and waste responsibilities |
| `record_power` | `line_support` | Line electricity and shared loads | Meter, device power and operating log | Meter ID and hierarchy, endpoints, supply mix, customers and equipment, measured power, loaded and idle hours, setup, cleanout and rework times | Prefer dedicated meter deltas; otherwise integrate measured state-specific power over matched intervals and reconcile with the upstream meter | kWh; MJ; kW; h | Meter interval or matched operational state | Same production period plus attributable start-up, standby, cleanout and rework | Press, filter, pumps, holdings, handling and shared loads serving them | Sum dedicated energy and evidence-based shared shares, with unexplained remainder disclosed | Calibrated meter or load logging, synchronized clocks and signed shared-load reconciliation |
| `record_cleaning` | `line_support` | Actual sanitation and wastewater routing | Cleaning job sheet, water or effluent meter and receiver receipt | Route and cleaning task, lot or interval, actual consumable identities, water and effluent readings, density if needed, matched sample concentrations when used, disposal interface | Verify dry-only or wet activity from job logs; measure used amounts and discharge volumes and pair representative effluent samples and flow intervals when modelling pollutant loads | kg; m3; concentration units as sampled | Each relevant cleaning task, matched discharge interval or transfer | Production and chargeable sanitation and treatment periods | In-scope equipment and actual wastewater discharge or transfer points | Sum net supplied inputs and distinct discharges; keep recirculation internal and record material changes in stocks | Meter calibration, task log, representative paired samples and receiver or discharge evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_accepted_net` | Matched service denominator | M = sum of gross less actual tare for each unique eligible accepted release. Require M > 0. Keep all attributable burdens for the matched cohort, including aborts and rework. Keep open lots and unexplained stock separate pending reconciliation. | Release IDs and acceptance flags, gross and tare, cohort boundary and stock records | M in kg of accepted oil at its measured moisture; each kg of M corresponds to 1 kg of the service reference | `iveagh-rapeseed-oil-spec`; `eu-pef-method-2021` |
| `calc_mass_reconcile` | Seed-derived material and moisture | Calculate D = W × (1 − w) for each applicable stream. Reconcile net incoming seed and opening stocks against net accepted oil, all actual cake and residue exits, unchanged seed returns, measured losses and closing stocks on as-weighed and dry bases. Track added cleaning water and sanitation losses in the water balance and separate seed-derived material in effluent where material. Carry unexplained residuals for investigation with the measurement uncertainty. | Measured net weights W, moisture w, stock changes and measured losses by stream, cleaning ledger when applicable | Wet and dry reconciliation gaps and measured yields for the matched cohort | `jrc-fdm-bref-2019`; `iveagh-rapeseed-oil-spec`; `eu-pef-method-2021` |
| `calc_normalized_load` | Shared loads and inventory intensity | For a supported driver d, multiply the shared meter quantity by the order's driver value divided by the sum of all served orders' driver values. Apply only within the measured period and keep dedicated load separate. Divide attributable external exchange Q by M. For electricity use 3.6 MJ/kWh where needed. For a measured pollutant load, pair each concentration and matched volume on compatible units before summing. | Measured Q, interval meter readings, measured loads and occupied duration or other causal driver, M, optional sampled concentration and matched discharge volume | Quantity per reference kg and reconciled total, assigned portions and unassigned residual | `jrc-fdm-bref-2019`; `eu-pef-method-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_cohort` | Title, scale and release gate | Join record keys across intake, stock, rework, cake, residues, utilities and accepted oil. Record actual contract grade checks, calibrated tare and measured oil moisture. Quantify missing coverage and avoid extrapolating a partial or mixed lot without a justified review. | Work order and fee, lot genealogy, dated scale and sampling records and signed acceptance |
| `quality_mass_fate` | Mass basis, rework and disposition | Measure actual seed, oil and cake moisture on representative samples. Declare reconciliation tolerance from instrument, sampling and stock uncertainty. Investigate out-of-tolerance gaps, incomplete fates and stock; missing values require disclosure and review. | Calibrations, sample chain, mass balances, lot histories and recipient or treatment receipts |
| `quality_loads` | Load sharing and functional cake | Demonstrate that the measured driver tracks the actual load and period. Report unassigned load, cake function evidence, allocation assumptions and sensitivity. Keep each unresolved exchange identity visible until verified. | Utility reconciliation, device traces, evidence of actual cake use or treatment, allocation record and flow-identity register |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_service` | Scope and quantitative reference | Require the fee-based screw pressing and filtration route, eligible prepared customer seed, retained customer title, unique accepted bulk release, positive net accepted kg, recorded oil moisture and signed grade acceptance. Ensure separately tracked material transfers contribute no extra service reference. | `unsd-cpc3-manufacturing-services-2025`; `iveagh-rapeseed-oil-spec` |
| `validate_balance` | Materials, dispositions and rework | Reconcile the same cohort on wet and dry bases, and check tare, moisture, stocks, lot splits, and actual measured losses. Verify distinct cake function or treatment evidence and trace each residue to its receiver or processing fate. Reworked oil may contribute to M only at its unique accepted release. Refer unsupported mass-balance adjustments or unresolved fates to review. | `jrc-fdm-bref-2019`; `iveagh-rapeseed-oil-spec`; `eu-pef-method-2021` |
| `validate_links_loads` | Causality and boundary links | Reconcile direct and shared quantities and the period used for M. Check that seed supply, conversion, waste treatment and elementary discharges are each represented at their assigned interfaces once. Verify the basis and identity of each native link before claiming native dataset completeness. Accept a zero only with evidence of absence or a measured zero. | `jrc-fdm-bref-2019`; `eu-pef-method-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | `secondary_dataset` or `background_dataset` for eligible toll conversion after evidence review |
| downstream_use | Link conversion once per measured kg of accepted filtered unrefined oil and account for seed supply and treatment once at their assigned interfaces |
| allowed_use | The same fee and custody structure, prepared food-grade rapeseed, comparable screw-press and coarse-filter route, oil grade and release basis, with site-specific resources and cake fate |
| excluded_use | Merchant or cradle-to-gate oil, separately contracted seed preparation, different feedstocks, solvent extraction, refining, packaged oil, and inferred uses of press cake |
| required_metadata | Reference qualifiers, lot and meter periods, scales and moisture bases, gate and product state, cake and residue dispositions, allocation drivers and upstream or treatment responsibility |
| required_quality_disclosure | Sample and meter coverage, stock and reconciliation gaps, uncertainty, allocation sensitivity, and unresolved native identities and quantities |
| update_trigger | Change in title, fee or gate, feedstock or release specification, pressing or filtration route, utilities, records, actual cake or residue destination, or allocation basis |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-manufacturing-services-2025 | official_guidance | [UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 462, 473–474](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 ownership and fee test, subclass 88140, and separate post-harvest market preparation under 86111 |
| jrc-fdm-bref-2019 | official_guidance | [European Commission JRC, Food, Drink and Milk Industries BREF, JRC118627, §11.2.1 and adjacent §11.2.2](https://bureau-industrial-transformation.jrc.ec.europa.eu/sites/default/files/2020-01/JRC118627_FDM_Bref_2019_published.pdf) | Pressed oil and cake separation, distinction from solvent extraction and refining, and site evidence context |
| iveagh-rapeseed-oil-spec | official_guidance | [Iveagh Oils, Iveagh Rapeseed Oil product specification, §§3.4–3.5](https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/902584/iveagh-rapeseed-oil-spec.pdf) | Primary production example of segregated lots, screw pressing, cake separation, primary filtration and bulk holding before bottling; technical route evidence |
| eu-pef-method-2021 | official_guidance | [European Commission Recommendation (EU) 2021/2279, Annex I §§3.2.1–3.2.2 and 4.5](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | Reference, boundary and multifunctionality principles |
