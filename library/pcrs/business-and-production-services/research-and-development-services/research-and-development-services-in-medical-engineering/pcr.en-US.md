---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-medical-engineering
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Research and development services in medical engineering

## 1. Scope and Applicability

This PCR covers externally commissioned or authorized experimental development of a physical slope-adaptive prosthetic ankle-foot prototype. The primary research question concerns function at the interface between the assistive device and its intended users, such as whether a novel passive hydraulic mechanism adapts ankle alignment across uneven terrain. Specify the known baseline, novel question, creative test approach, uncertainty at authorization, systematic work and transferable or reproducible documentation. Require actual prototype construction or adaptation, traceable engineering bench tests and authorized prototype-specific usability evidence. Qualifying evidence may include failed builds, unsuccessful runs and adverse or inconclusive usability findings when the recipient accepts the documented research scope and limitations.

The Minneapolis VA and Motion Control, Inc. supply a documented example of actual collaborative development. The VA describes the earlier Northwestern prototype, the separate Minneapolis VA phase with VA funding from 2011, the November 2017 VA–Motion Control cooperative research and development agreement for the hydraulic version with U.S. Department of Defense support, and the September 2021 VA patent license to Fillauer. The federal Phase II STTR award names Motion Control as awardee and the Minnesota Veterans Medical Research and Education Foundation as research institution under contract W81XWH18C0314. The award abstract describes intended prototype development, standards-based tests and field trials. Use the signed scope and dated as-tested bench records to establish what the selected package actually included. The 2014 measured lab study concerns an earlier cam-clutch prototype with a single study participant and cannot supply the bench record or resource totals for the later hydraulic work. See `va-prosthetic-foot-transfer-2026`, `sbir-saf-phase-ii-award` and `nickel-clutch-2014`.

Fillauer's R&D lead reports that prototype units were supplied to Hansen’s Minneapolis VA team for pilot testing. The investigator reports acknowledge the same DoD contract and document two separate hydraulic prototype pilots. Six participants completed the first pilot with a take-home period of at least one week and questionnaires and interviews. Nine participated in the second four-week pilot with before-and-after surveys, participant-submitted photographs and interviews. The Minneapolis VA FY2021 annual report corroborates six users testing the slope-adaptive system and industry licensing in that fiscal year. These accounts establish delivered prototypes and performed prototype usability work. Keep the studies separate and only include attributable campaigns and activities identified by the package. The award, public reports, prototype pilot participation and patent license each serve different purposes. Establish exact delivered content and recipient acceptance from the package's own delivery and acceptance records. The Fillauer Traverse AV went on sale on 29 September 2026 and is downstream and cannot supply a proxy weight, bill of materials or operating profile for a research prototype. See `hale-fillauer-development-2026`, `minneapolis-va-annual-2021`, `lloyd-saf-pilot-2024`, `dyreson-saf-pilot-2025` and `fillauer-traverse-av`.

Classify by the principal engineering question. Generic hydraulic component research without the medical device and user-interface question belongs outside this scope, including general mechanical engineering R&D under CPC 81127. Exclude ordinary fitting, prescription, therapy and rehabilitation, routine certification or quality control, series manufacture, retail and ordinary service life. Include only the incremental preparation, device handling and follow-up that are documented parts of the research evidence. Establish boundaries with any later, independently authorized research, even where it uses a related device. This PCR models resource use for the research service.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-medical-engineering |
| classification_refs | CPC 3.0 81128, narrower scope of externally commissioned or authorized physical slope-adaptive prosthetic ankle-foot experimental development |
| covered_products | Commissioned or authorized experimental development of a physical slope-adaptive prosthetic ankle-foot prototype with traceable bench and authorized usability evidence delivered in an accepted research package |
| excluded_products | Generic hydraulic and mechanical component R&D, routine fitting and rehabilitation, clinical treatment, routine certification, recurring manufacture, retail and ordinary device use |
| representative_product | Accepted slope-adaptive prosthetic ankle-foot research package |
| production_route | Authorized question and baseline → physical build or adaptation → bench and authorized usability investigation → evidence handoff and attributable disposition |
| market_state | Versioned research package accepted by the named authorized recipient |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the engineering and usability evidence package of a slope-adaptive prosthetic ankle-foot prototype |
| How much | One accepted research package |
| How well | Agreed research question and test coverage, identified as-built and as-tested configurations, traceable bench records, privacy-safe usability evidence, documented deviations and results, and acceptance of the identified version |
| How long or cycle | One authorized campaign through recipient acceptance, with campaign-caused disposition followed through the declared inventory cutoff |
| reference_flow_link | accepted_package |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted slope-adaptive prosthetic ankle-foot research package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Authorization and recipient; package ID and accepted version; principal engineering question and baseline; build and tested configuration; engineering and usability campaign identifiers and sites; agreed and actual evidence coverage with deviations; outcome and applicability limits; dated acceptance; supplier scope; disposition and allocation with inventory cutoff |

Record the qualifiers in dataset metadata or equivalent fields. The named recipient verifies the version, scope and commissioned evidence. A repeat test, pilot cohort, interim submission or revised build supports delivery of the package. Count only the accepted delivered package.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items | Item(s) | Record one Item(s) for the package and version with dated acceptance under cp_delivery. |
| package_basis | all inventory rows | Package count | Item(s) | Express every exchange per declared reference flow and preserve each numerator unit. |
| electrical_energy | electricity inputs | Net calorific value | MJ | Preserve the metered supply boundary and convert electricity at 3.6 MJ per kWh. Exclude estimated changes in human effort and mechanical energy returned by the device from electrical readings. |
| material_basis | weighed component, fluid and waste inputs or outputs | Mass | kg | State dry, filled or net material condition for each record and convert to a common condition only with documented mass evidence. Reconcile distinct inputs, transferred stock, retained stock and waste. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Authorized device-in-use research question with a known baseline, defined recipient, participating sites and initial prototype and test-asset stock |
| starting_condition_role | Attributable research and upstream supply through accepted handoff, including campaign-caused disposition through the declared cutoff |
| product_classification_scope | CPC 3.0 81128 limited to authorized experimental development of a physical slope-adaptive prosthetic ankle-foot prototype and accepted research evidence |
| recursive_input_rule | Link a verified supplier inventory or capture its physical foreground activities once. Do not duplicate a parent assembly and its contents or an outsourced test and the underlying inventory. |
| upstream_dataset_requirement | Match each activity to its actual material grade or device configuration, test asset, electricity interface and geography, transport mode and waste receiving route. |
| disclosure | Report study identifiers and time windows, actual bench and usability coverage, earlier and later phase boundaries, supplier and site roles, resource gaps, physical dispositions and the cutoff. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_build | prototype engineering | Include attributable design, machining, assembly and changes to all builds that contributed to the authorized evidence, including failed or scrapped iterations. Separate dedicated purchases, carry-in assets, recipient-supplied parts and transfers between sites. | sbir-saf-phase-ii-award; oecd-frascati-2015; ghgp-product-standard-2011 |
| boundary_bench | physical bench campaign | Include setup, instrumentation, calibration attributable to the project, performed runs, investigations of failures and retests. Link bench records to the same tested configuration or a documented lineage. Retain the directly measured functional or structural end point, the actual apparatus and the conditions represented by each run. Keep award work plans and earlier clutch runs distinct from executed hydraulic-prototype bench tests. | sbir-saf-phase-ii-award; nickel-clutch-2014; ghgp-product-standard-2011 |
| boundary_usability | authorized prototype usability campaign | Include only incremental research-specific setup, device provisioning, visits or remote sessions, transport and follow-up linked to executed usability work and to the tested version. Exclude usual care and ordinary participant activities. Preserve aggregated activity evidence and protect the original records. | lloyd-saf-pilot-2024; dyreson-saf-pilot-2025 |
| boundary_closeout | handoff, disposition and downstream stages | Include attributable record analysis, reproducible evidence handoff and campaign-caused return, transfer, reuse or treatment through the cutoff. Exclude license payments, clinical follow-on usage, predicted performance benefits and commercial production. Record later research separately unless the same accepted scope explicitly includes it. | va-prosthetic-foot-transfer-2026; fillauer-traverse-av; ghgp-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| prototype_build | Design and build or adapt the prosthetic prototype | required | Each eligible package including failed iterations attributable to the research | Design records, physical prototypes and build inputs | per declared reference flow |
| bench_testing | Set up and run engineering bench investigation | required | Each eligible package with actual bench evidence | Setup, instrumentation, test activity and resource records | per declared reference flow |
| usability | Collect authorized prototype usability evidence | required | Each eligible package with executed prototype-specific research | Incremental research activity and privacy-safe evidence | per declared reference flow |
| delivery_closeout | Deliver research evidence and close material custody | required | Each eligible package, with conditional physical disposition flows | Reference output, evidence handoff and end-of-campaign disposition | per declared reference flow |

### Process: Design and build or adapt the prosthetic prototype (`prototype_build`)

#### Inputs

##### Product flows

###### Grid alternating-current electricity (`build_electricity`)

Metered workshop electricity attributable to design, machining and assembly, including rework.

- Selected flow: Grid alternating-current electricity
- Flow property / unit: Net calorific value / MJ
- Amount rule: Use verified non-overlapping workshop intervals and cp_build_energy.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_build_energy`
- Sources: `ghgp-product-standard-2011`

###### Prototype hydraulic ankle assembly (`hydraulic_ankle`)

Include a hydraulic ankle assembly when received as an external product or transferred from existing stock. Reconcile its revision and filling state to the tested build.

- Selected flow: Prototype hydraulic ankle assembly
- Flow property / unit: Mass / kg
- Amount rule: Collect actual net input mass by build revision and apply its evidenced share under cp_component_mass.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_component_mass`
- Sources: `sbir-saf-phase-ii-award`; `ghgp-product-standard-2011`

###### Carbon-composite prototype footplate (`carbon_footplate`)

Include when a separately supplied carbon-composite footplate is evidenced in the material ledger for the prototype. A whole-foot supplier inventory may already cover it.

- Selected flow: Carbon-composite prototype footplate
- Flow property / unit: Mass / kg
- Amount rule: Collect actual net inputs by revision, including replacements consumed, under cp_component_mass.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_component_mass`
- Sources: `va-prosthetic-foot-transfer-2026`; `ghgp-product-standard-2011`

###### Hydraulic fluid (`hydraulic_fluid`)

Include separately received or dispensed hydraulic fluid where the build records show it, including campaign rework. Keep supplier-filled fluid with the assembly inventory where already covered.

- Selected flow: Hydraulic fluid
- Flow property / unit: Mass / kg
- Amount rule: Use recorded quantity and fill state under cp_fluid_input, with product-specific density if conversion is needed.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_fluid_input`
- Sources: `sbir-saf-phase-ii-award`; `ghgp-product-standard-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Set up and run engineering bench investigation (`bench_testing`)

#### Inputs

##### Product flows

###### Grid alternating-current electricity (`bench_electricity`)

Include measured attributable bench energy for setup, conditioning, completed runs, failures and reruns at each actual supply interface.

- Selected flow: Grid alternating-current electricity
- Flow property / unit: Net calorific value / MJ
- Amount rule: Use non-overlapping bench intervals under cp_bench_energy.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_bench_energy`
- Sources: `sbir-saf-phase-ii-award`; `ghgp-product-standard-2011`

###### Mechanical cyclic load test frame (`bench_load_frame`)

Include the campaign share of an actual shared cyclic load frame only when asset records link it to performed tests and the study boundary includes the asset inventory.

- Selected flow: Mechanical cyclic load test frame
- Flow property / unit: Number of items / Item(s)
- Amount rule: Apply the asset share from cp_bench_asset once to its verified production inventory.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_bench_asset`
- Sources: `sbir-saf-phase-ii-award`; `ghgp-product-standard-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Collect authorized prototype usability evidence (`usability`)

#### Inputs

##### Product flows

###### Grid alternating-current electricity (`usability_electricity`)

Include measured or supported electricity for additional research sessions and data collection or remote follow-up attributable to the package.

- Selected flow: Grid alternating-current electricity
- Flow property / unit: Net calorific value / MJ
- Amount rule: Use disjoint attributed intervals under cp_usability_energy and preserve the site supply interface.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_usability_energy`
- Sources: `lloyd-saf-pilot-2024`; `dyreson-saf-pilot-2025`; `ghgp-product-standard-2011`

###### Passenger car transport service (`participant_car_transport`)

Include only actual incremental passenger-car journeys attributable to authorized study activity. Treat other actual transport modes as separate exchanges and avoid representing the same trip both as a purchased service and as operated fuel.

- Selected flow: Passenger car transport service
- Flow property / unit: Transport work / passenger-km
- Amount rule: Use privacy-safe totals for attributable passenger-distance under cp_study_travel.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_study_travel`
- Sources: `lloyd-saf-pilot-2024`; `dyreson-saf-pilot-2025`; `ghgp-product-standard-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Deliver research evidence and close material custody (`delivery_closeout`)

#### Inputs

##### Product flows

###### Grid alternating-current electricity (`closeout_electricity`)

Include electricity attributable to interpreting results, preparing the evidence version and completing campaign closeout.

- Selected flow: Grid alternating-current electricity
- Flow property / unit: Net calorific value / MJ
- Amount rule: Use disjoint attributed intervals under cp_delivery_energy.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delivery_energy`
- Sources: `ghgp-product-standard-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Accepted slope-adaptive prosthetic ankle-foot research package (`accepted_package`)

The recipient accepts the documented evidence version under the research authorization.

- Selected flow: Accepted slope-adaptive prosthetic ankle-foot research package
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delivery`
- Sources: `sbir-saf-phase-ii-award`; `oecd-frascati-2015`

###### Transferred experimental prosthetic ankle-foot assembly (`prototype_transfer`)

Report a usable experimental assembly when custody actually passes outside the modeled service. Keep it separate from the evidence package and from internal test loans.

- Selected flow: Transferred experimental prosthetic ankle-foot assembly
- Flow property / unit: Mass / kg
- Amount rule: Use actual net mass from chain-of-custody records under cp_prototype_disposition.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_prototype_disposition`
- Sources: `va-prosthetic-foot-transfer-2026`; `ghgp-product-standard-2011`

##### Waste flows

###### Discarded experimental prosthetic ankle-foot assembly (`prototype_disposal`)

Use this exchange only for an intact assembly actually routed to waste management. Account separately for documented component or fluid streams removed before that handoff.

- Selected flow: Discarded experimental prosthetic ankle-foot assembly
- Flow property / unit: Mass / kg
- Amount rule: Use the actual as-delivered mass and receiving route in cp_prototype_disposition.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_prototype_disposition`
- Sources: `ghgp-product-standard-2011`

###### Discarded carbon-composite footplate (`carbon_footplate_scrap`)

Record a failed or retired footplate separately when it is actually removed and routed to waste management. Reconcile it against the original build and exclude assembly-contained material already recorded with the intact waste device.

- Selected flow: Discarded carbon-composite footplate
- Flow property / unit: Mass / kg
- Amount rule: Use measured net waste mass and receiving route in cp_prototype_disposition.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_prototype_disposition`
- Sources: `ghgp-product-standard-2011`

###### Spent hydraulic fluid (`spent_hydraulic_fluid`)

Include separately drained fluid actually handled as waste. Leave fluid in the assembly mass when waste custody receives it intact.

- Selected flow: Spent hydraulic fluid
- Flow property / unit: Mass / kg
- Amount rule: Use documented mass and receiving route in cp_prototype_disposition and reconcile with the fluid input and remaining stock.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_prototype_disposition`
- Sources: `ghgp-product-standard-2011`

##### Elementary flows

Screen actual component lots, fabrication consumables, instruments, fitting adapters supplied for the research, freight, packaging, laboratory utilities, wastes and direct releases. Add each evidenced material exchange separately when applicable, with a traceable measurement and receiving or supply boundary. A site may document an exchange as absent, separately characterized or pending evidence. Missing records do not establish zero.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocate_direct | dedicated builds, supplier work, tests and sessions | Assign directly by package and activity record. Reconcile the physical records for subcontracted builds and tests with the purchased supply scope. Keep the attributed activities once. Assign failed builds and reruns when they informed the commissioned evidence. | sbir-saf-phase-ii-award; ghgp-product-standard-2011 |
| allocate_shared | bench assets, electrical loads and common study activity | Subdivide or meter directly where possible. For a shared bench asset use attributable setup and operating time against supported lifetime use on the same basis. Separate shared electricity by measured equipment runtime and load or by contemporaneous submeter. Use privacy-safe counts or minutes of actual like-for-like research actions only for a resource they demonstrably drive and keep baseline and comparator sessions distinct. Document a like-for-like denominator covering all uses. | ghgp-product-standard-2011; lloyd-saf-pilot-2024; dyreson-saf-pilot-2025 |
| allocate_custody | prototype retention, transfer and treatment | Track actual custody and mass by device and revision. Cancel internal loans and returns in the physical balance. Retain research-attributed use and handling even when a prototype leaves with the package. Assess independently valuable transfers as potential co-products and disclose their evidenced shares. Carry forward only documented remaining use or production burden and prevent the same production inventory being charged twice. | va-prosthetic-foot-transfer-2026; ghgp-product-standard-2011 |
| exclude_scores | licensing and clinical findings | Use measured activity, materials and energy as inventory drivers. Keep trial scores, participant preference, torque-angle response, patent royalties and funding amounts in the explanatory record. Claim no environmental credit from predicted health or mobility benefits. | lloyd-saf-pilot-2024; dyreson-saf-pilot-2025; ghgp-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_build_energy | prototype_build | fabrication electricity | meter and work log | site and supply interface; interval; kWh; job identifier; common load scope | Match submetering and work orders for dedicated and shared workshop activity. Retain observed load evidence with any runtime estimate. | kWh | Each meter interval | Design and build through completed rework | Each actual workshop and supplier included in the foreground | per declared reference flow | Register readings or logged power and runtime with non-overlap checks |
| cp_component_mass | prototype_build | components and tested configuration | bill of materials and stock ledger | build and component IDs; revision; supply source; material; mass and fill state; prior use; failed builds; replacement status | Use weighing or traceable supplier and fabrication records. Link consumed parts and replacements to as-built and as-tested versions. Reconcile transfers and failed build disposition. | kg | Each lot, build, replacement and transfer | Authorization and carry-in stock through final research build | Actual fabrication, supplier and receiving sites | per declared reference flow | Scale checks, compatible mass state, delivery plus build or transfer records |
| cp_fluid_input | prototype_build | hydraulic fluid | issue or fill ledger | fluid identity; issued quantity and unit; density and conditions when used; revision; opening stock and returns | Verify actual dispensed fluid and whether a supplier-filled assembly already includes the amount. Reconcile separately recorded rework, recovery and waste. | kg | Each verified issue, fill or return | Build and later approved rework within the campaign | Actual assembly and rework sites | per declared reference flow | Issue records, product density evidence if needed and remaining stock |
| cp_bench_record | bench_testing | engineering test activity | bench configuration and run register | as-tested revision; protocol/version; bench and instrument IDs; setup conditions; timestamp and status; output trace; failed runs and retests | Bind each performed run to documented configuration, environmental or loading conditions, calibrated instruments where relevant and preserved test evidence. | run; h | Each setup, run and retest | Full bench campaign with setup | Actual in-house and outsourced bench locations | per declared reference flow | Dated records with instrument calibration, scope exceptions and run outcomes |
| cp_bench_energy | bench_testing | test electricity | submeter and state log | site and supply interface; interval; kWh; equipment operating state; bench run ID; overlap with room loads | Reconcile meter intervals to setup, run and idle states. Derive a documented estimate from observed power and verified duration when direct metering is unavailable. | kWh | Each setup, run and meter interval | Full bench campaign and included preparation | Each bench and supply interface | per declared reference flow | Meter or observed-load logs, time alignment and common-load exclusions |
| cp_bench_asset | bench_testing | shared load frame production share | equipment record | frame identity and configuration; attributed hours; same-basis evidenced lifetime hours; refurbishment and other users | Use maintenance and booking logs to link actual equipment time to cp_bench_record. Support lifetime hours with asset evidence and state uncertainty. | h | Each qualifying setup and run | Campaign use with shared asset lifetime basis | Each actual asset location | per declared reference flow | Asset inventory, supported total hours, validated campaign hours and sensitivity |
| cp_usability_record | usability | research-only activity | privacy-safe study activity extract | authorization and study ID; prototype revision; activity class; completed, early ended or canceled status; aggregate visits or minutes; incremental resources | Map executed device provisioning and follow-up to the protocol scope. Retain only non-identifying activity totals and evidence references in the inventory. | visit; min | Each performed activity or evidenced cancellation resource | Each distinct authorized initial and follow-up study window | Actual research sites and authorized remote activity | per declared reference flow | Study linkage, documented separation from routine care and controlled evidence provenance |
| cp_usability_energy | usability | research session electricity | meter or device log | supply interface; kWh or observed equipment power and duration; attribution to study activity; shared workspace overlap | Reconcile device or room records with cp_usability_record and separate research consumption from ordinary clinic, office or home use. | kWh | Each recorded interval or evidenced session | Actually performed research-only preparation and follow-up | Actual clinic, lab and research-specific remote supply where justified | per declared reference flow | Meter or observed load trace, interval, allocation denominator and attribution evidence |
| cp_study_travel | usability | additional travel | aggregated travel logs | study activity category; mode; return legs; distance; occupancy or covered passenger count; documented incremental share | Use documented research-caused travel and delete identifying or location-level participant information from inventory exports. Reconcile shared travel and parallel transport claims. | passenger-km | Each eligible trip, aggregated before export | Authorized study visits, retrieval and follow-up only | Each actual transport route and mode, with privacy-safe geography | per declared reference flow | De-identified totals, method of distance and modes or occupancy with evidence |
| cp_delivery_energy | delivery_closeout | analysis and handoff electricity | meter or work log | site and supply interface; interval; kWh; project task; shared power scope | Use readings or observed equipment power and logged activity time for analysis and closeout. Eliminate shared intervals counted in earlier stages. | kWh | Each included task or meter interval | Analysis through completed closeout work in scope | Actual review and reporting sites | per declared reference flow | Attribution trace, meter or observed load record and interval non-overlap |
| cp_delivery | delivery_closeout | accepted research package | delivery and acceptance record | authorization; provider and named recipient; package ID and version; dated delivery and acceptance; scope and deviations; engineering and usability evidence index | Match the authoritative acceptance record to the delivered version and its relevant engineering and study evidence. Count the accepted package once. | Item(s) | Each acceptance event | Authorization through accepted delivery | Provider, commissioning authority and named recipient | per declared reference flow | Dated recipient acceptance, immutable package ID/version and evidence index |
| cp_prototype_disposition | delivery_closeout | component, fluid and prototype exits | custody and treatment records | prototype and part IDs; configuration and fluid state; internal and external transfers; mass; date; receiving route; retained stock | Reconcile transfers, returns, retained devices, externally received waste and actual destination. Use delivery or treatment documentation and reconcile against build and fluid ledgers. | kg | Each movement and at the cutoff | First build through cutoff, including campaign-related earlier scrap | Each actual site, custodian and receiving waste handler | per declared reference flow | Custody and waste receipts, mass state, opening and closing balances |

The first pilot supports a prototype-specific research session and follow-up route involving device provisioning, take-home evaluation and questionnaires or an interview. The second establishes a separate survey, participant-submitted material and interview route. The published pilot sizes and durations describe those studies. Use actual session records and measured resources for the selected package. Four weeks of ordinary household activity or use of an already-owned phone does not establish an incremental electricity or equipment amount. See `lloyd-saf-pilot-2024` and `dyreson-saf-pilot-2025`.

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| sum_site_electricity | build_electricity, bench_electricity, usability_electricity, closeout_electricity | Sum directly assigned and supported shared kWh over disjoint intervals within each site, interface and stage. Multiply by 3.6 MJ/kWh. For estimated intervals, multiply observed power in kW by corresponding verified hours and document uncertainty. | cp_build_energy; cp_bench_energy; cp_usability_energy; cp_delivery_energy | MJ by site supply interface and stage per declared reference flow | ghgp-product-standard-2011 |
| reconcile_custody_mass | hydraulic_ankle, carbon_footplate, hydraulic_fluid, prototype_transfer, prototype_disposal, carbon_footplate_scrap, spent_hydraulic_fluid | For each controlled item or substance, reconcile opening stock plus external receipts and actual generation or consumption where applicable against closing stock and verified external transfers or treatment. Cancel internal movements. Count whole assemblies or their constituent flows at each boundary once. Keep unexplained differences visible. | cp_component_mass; cp_fluid_input; cp_prototype_disposition | kg by material and boundary route per declared reference flow | ghgp-product-standard-2011 |
| frame_use_share | bench_load_frame | Divide attributable shared-frame setup and operating hours by supported lifetime hours defined on that same use basis. Multiply the share by the verified production inventory once. | cp_bench_record; cp_bench_asset | Shared asset contribution per declared reference flow | ghgp-product-standard-2011 |
| sum_incremental_travel | participant_car_transport | Sum each actual incremental leg's distance multiplied by the attributable passenger count. Apply a supported incremental share to dual-purpose journeys and preserve distinct modes and boundaries. | cp_usability_record; cp_study_travel | passenger-km per declared reference flow by mode | lloyd-saf-pilot-2024; dyreson-saf-pilot-2025; ghgp-product-standard-2011 |
| count_delivery | accepted_package | Reconcile one unique accepted package ID and version with the dated acceptance record. Count once across organizations and evidence copies. | cp_delivery | One accepted package per declared reference flow | sbir-saf-phase-ii-award; oecd-frascati-2015 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| prototype_traceability | prototype and bench evidence | Link tested variants and failed iterations to revision-level build records and dated, traceable bench logs. Flag open configuration joins and missing bench evidence. | As-built snapshot, bench equipment and run record, calibration evidence where applicable, and revision lineage |
| research_followup | usability evidence | Separate campaigns and ordinary care. Record performed study activities and aggregate amounts with approved data access and no personal identifiers, health records, raw photographs or participant addresses in the inventory. | Approved study scope reference, de-identified activity totals, evidence access controls and independent scope check |
| verified_handoff | reference flow | Require named recipient acceptance with verifiable date, version, scope and valid evidence index. Separate acceptance from regulatory or ethics review and manufacturing license. | Delivery and acceptance records linked to an identified version |
| resource_closure | inventory | Disclose material gaps and actual allocation denominators. Check energy overlap, supplier scope, physical balance and custody cutoff. No generic quantities or default zero for unmeasured exchanges. | Meter, runtime, mass, supplier and custody ledger with basis, cutoffs and missing-data record |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_scope | service eligibility | Confirm authorized uncertainty in slope-adaptive prosthetic ankle-foot engineering, actual physical development, as-tested bench records and authorized prototype-specific usability work. If either evidence campaign cannot be demonstrated, withhold qualification under this PCR. | un-cpc3-medical-engineering; sbir-saf-phase-ii-award; oecd-frascati-2015 |
| validate_acceptance | reference flow | Require dated acceptance of one unique evidence version from the named authorized recipient. Award, study authorization, published findings, transfer of a prototype and patent licensing alone leave acceptance unverified. | sbir-saf-phase-ii-award; va-prosthetic-foot-transfer-2026 |
| validate_resource_trace | research inventory | Reconcile accepted scope, tested build, resource intervals, actual incremental activities, transfer and waste. Flag reuse of earlier mechanical test data or commercial device specification as hydraulic-prototype inventory evidence. | nickel-clutch-2014; fillauer-traverse-av; ghgp-product-standard-2011 |
| validate_privacy | study inventory | Require separated study evidence and privacy-safe aggregation. Reject personal identifiers, raw participant photographs, or clinical outcome values as physical exchange quantities in the inventory. | lloyd-saf-pilot-2024; dyreson-saf-pilot-2025 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground research-service inventory for one accepted slope-adaptive prosthetic ankle-foot research package |
| downstream_use | Attribute eligible research work to a downstream service or innovation system that calls for this package and uses compatible boundaries |
| allowed_use | Model build, bench and prototype-usability research with matched accepted scope, tested configurations, actual activity records and disposition boundaries |
| excluded_use | Clinical advice, treatment and rehabilitation inventories, product certification, series manufacture, retail, lifetime device use and comparative clinical claims |
| required_metadata | Authorization and recipient, package version, accepted scope, sites and dates, as-tested configuration and lineage, bench and authorized study evidence, acceptance and disposition cutoff |
| required_quality_disclosure | Supplier and predecessor scope, incomplete or restricted data, calibration and measurement limitations, allocation denominators, deferred disposition, sensitivity and unapplied clinical findings |
| update_trigger | Changed package scope, tested design, pilot or bench campaign, supplier boundary, allocation basis, accepted version or physical disposition cutoff |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc3-medical-engineering | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF p. 406, subclasses 81127 and 81128. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=406 | Medical-engineering scope and adjacent mechanical engineering scope. |
| oecd-frascati-2015 | handbook | OECD, Frascati Manual 2015, chapter 2, §§2.5–2.9 and experimental development. https://doi.org/10.1787/9789264239012-en | Research characterization and the distinction between experimental development and routine work. |
| va-prosthetic-foot-transfer-2026 | official_guidance | U.S. Department of Veterans Affairs, The Ground Is Almost Never Flat, 23 November 2026, sections “A foot that finds the floor,” “Twenty-three years from sketch to shelf,” and “What Veterans noticed.” https://www.research.va.gov/currents/1126-VA-invented-prosthetic-foot-designed-for-uneven-terrain.cfm | Prior phase, VA–Motion Control agreement and hydraulic development, license date and separate user pilots. |
| sbir-saf-phase-ii-award | official_guidance | U.S. SBIR/STTR Award Portfolio, Biomimetic Slope Adaptive Foot-Ankle Prosthesis, Phase II entry 171893, Awardee, Contract Number, Abstract and Research Institution. https://www.sbir.gov/awards/171893 | Sponsor, awardee, research partner and bench/field objectives, without proof of recipient package acceptance or performed bench coverage. |
| nickel-clutch-2014 | literature | Nickel, Sensinger and Hansen, Passive prosthetic ankle-foot mechanism for automatic adaptation to sloped surfaces, J Rehabil Res Dev. 2014;51(5), pp. 803–814, abstract, methods and results. https://pubmed.ncbi.nlm.nih.gov/25333672/ | Earlier cam-clutch prototype and instrumented laboratory evaluation, with the boundary between measured antecedent and later hydraulic work. |
| lloyd-saf-pilot-2024 | literature | Lloyd et al., User Experience with a Passive Slope Adaptive Foot-Ankle Prosthesis, J Prosthet Orthot. 2024;36(2 Suppl 1), p. 34 (PDF p. 40), methods, results and funding. https://assets.noviams.com/novi-file-uploads/aaop/JOP/2024_AAOP_JOP_FINAL.pdf#page=40 | Actual short prototype pilot, research activity and DoD award linkage. |
| dyreson-saf-pilot-2025 | literature | Dyreson et al., Mixed Methods Pilot Study of a Slope Adaptive Foot, J Prosthet Orthot. 2025;37(2 Suppl 1), p. 44 (PDF p. 50), methods, results and funding. https://assets.noviams.com/novi-file-uploads/aaop/JOP/2025_AAOP_Journal_of_Proceedings_FINAL.pdf#page=50 | Distinct four-week prototype pilot, follow-up activity and same DoD award linkage. |
| hale-fillauer-development-2026 | literature | Sam Hale, Fillauer R&D and Education VP, Mitigating the Slope Effect, The O&P EDGE, 2026, “Building a Passive Slope-Adaptive Foot” and “Early Results.” https://opedge.com/mitigating-the-slope-effect/ | Supplier account of development and prototype delivery to the Minneapolis VA research team. |
| minneapolis-va-annual-2021 | official_guidance | Minneapolis VA Health Care System, Annual Report 2021, printed p. 11 (PDF p. 7), Adaptive Design & Engineering. https://www.va.gov/files/2022-05/MVAHCS_AR_2021.pdf#page=7 | Contemporaneous institutional evidence of six-person testing and industry licensing in FY2021. |
| fillauer-traverse-av | handbook | Fillauer, Traverse AV product listing, PIC10041, ordering and product specifications. https://fillauer.com/product/traverse-av/ | Downstream commercial boundary and separation of later product specifications from research-build data. |
| ghgp-product-standard-2011 | standard | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–10. https://ghgprotocol.org/product-standard | Boundary definition, quality, activity collection, subdivision, physical allocation and uncertainty disclosure. |
