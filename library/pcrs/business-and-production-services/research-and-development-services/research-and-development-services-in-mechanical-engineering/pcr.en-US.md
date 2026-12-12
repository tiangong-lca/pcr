---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-mechanical-engineering
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Research and development services in mechanical engineering

## 1. Scope and Applicability

This PCR covers commissioned experimental development of a reversible heat-pump prototype for building heating and cooling. The mechanical investigation addresses an uncertainty about the coupled heat-pump and heat-distribution assembly, such as whether laboratory trials can demonstrate stable heat transfer and usable heating and cooling capacity across the commissioned conditions. Identify the known baseline, novel question, creative experimental approach, uncertain outcome at inception, systematic records, and transferable or reproducible findings. Require actual prototype build or adaptation, testing and interpretation tied to a verified research delivery. A null, unstable or capacity-limited result qualifies when it meets the accepted research terms and the package documents its evidence and limitations. See `un-cpc3-mechanical-engineering` and `oecd-frascati-2015`.

The California Energy Commission (CEC) commissioned Electric Power Research Institute (EPRI) under EPC-19-014. The August 2025 final report describes a preliminary carbon dioxide circulation test loop, a built laboratory ammonia heat pump with a carbon dioxide distribution loop, and laboratory runs at EPRI. The preliminary loop demonstrated circulation of supercritical carbon dioxide. The integrated prototype had unstable operation and low capacity, and the planned field demonstrations were canceled. Modeled rating or annual energy performance belongs to the design evidence. Pair any trial performance claim with the measured conditions, configuration and run record. The public report and deliverables list are evidence of completed research activities and public reporting. A dated acceptance record for a particular lab package must come from the commission. See `cec-epc-19-014` and `cec-prototype-report-2025`.

Select by the principal research question. Original laboratory work on coupled machine performance falls here even when motivated by decarbonization. Comparative environmental system modeling services such as life-cycle scenario assessment fall under the environmental engineering scope represented by CPC 81125. Work primarily investigating chemical or electrical energy conversion, routine HVAC design to established specifications, product certification or calibration, series manufacture, installation, and ordinary end-user heating and cooling are outside this boundary. Separate a lab package within a larger commission only when its scope, acceptance and resource records can be distinguished.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-mechanical-engineering |
| classification_refs | CPC 3.0 81127, narrower scope of commissioned reversible heat-pump prototype experimental development |
| covered_products | Commissioned build and laboratory investigation of a reversible heat-pump prototype and its distribution assembly, ending in an accepted research evidence package |
| excluded_products | Comparative environmental systems research, chemical or electrical energy-conversion research, routine HVAC design or certification, commercial heat pumps, installation, and building operation |
| representative_product | Accepted commissioned mechanical heat-pump prototype research package |
| production_route | Commissioned mechanical question and baseline → material prototype and laboratory trials → analytical interpretation and evidence handoff → attributable disposition |
| market_state | Versioned research evidence package accepted by the named commissioning recipient |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver a mechanical experimental-development package for a reversible heat-pump prototype |
| How much | One accepted research evidence package |
| How well | Agreed experiment scope and coverage, as-tested configurations, traceable measurements and uncertainty, exceptions and limits, and recipient acceptance of the identified version |
| How long or cycle | One authorized research campaign through acceptance, including campaign-caused disposition through the declared inventory cutoff |
| reference_flow_link | accepted_package |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted commissioned mechanical heat-pump prototype research package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Commission ID and recipient; package ID and accepted version; mechanical uncertainty and known baseline; prototype configurations and installed mass record; laboratory sites and dates; agreed and actual trial coverage, deviations and run outcomes; measurement and interpretation limits; dated acceptance; supplier scope; disposition and inventory cutoff |

Record qualifiers in dataset metadata or equivalent fields. The recipient verifies the scope and evidence against the commission, including accepted omissions or a formally agreed change in scope. Count the package once. Run records, interim reports, rework, prototypes and staff time are supporting evidence or activity drivers.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items | Item(s) | Use 1 Item(s) for the single version accepted under cp_delivery. Reconcile the same commission ID across source records. |
| package_basis | all inventory rows | Package count | Item(s) | Use per declared reference flow for all inputs and outputs. Preserve each physical numerator unit. |
| electrical_energy | electricity inputs | Net calorific value | MJ | Keep the measured electrical supply boundary. Convert 1 kWh to 3.6 MJ. Thermal capacity, modeled efficiency and design power are separate evidence. |
| prototype_mass | prototype materials | Mass | kg | Record net mass and configuration from weighing or traceable supplier or build documentation. Keep installed and separately discarded material amounts disjoint within the material ledger and retain their shared source history. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Authorized commission with a known baseline, defined prototype condition and scope, participating sites and customer-supplied inputs identified |
| starting_condition_role | Foreground research work and attributable upstream supply and treatment through the inventory cutoff |
| product_classification_scope | CPC 3.0 81127 limited to the commissioned reversible heat-pump prototype experimental-development service |
| recursive_input_rule | Link a scope-matched upstream service inventory or model its primary activities in the applicable stage. Reconcile the received hardware, supplier testing and in-house work once. |
| upstream_dataset_requirement | Match electricity geography and delivery interface, component configuration or material grade, refrigerant source, instrumentation asset and actual collection and treatment routes |
| disclosure | Report actual lab phases and site roles, prior versus new prototype stock, trial outcomes, scope changes, withheld or absent records and cancelled or excluded field work, physical exchanges, allocation and cutoff |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| include_trials | commissioned work | Include scope preparation, attributable modeling for the tested prototype, actual prototype build or adaptation, rig preparation, instrument use, attempted trials, failed configurations, reruns, analysis and accepted handoff. Trace the small-scale loop and any integrated prototype separately where both contributed to the commissioned question. Allocate overlapping supplier work once. | cec-prototype-report-2025; oecd-frascati-2015; ghgp-product-standard-2011 |
| include_materials | prototype supply and shared facilities | Include attributable supplies, deliveries and material fabrication support whether procured by the contractor or supplied by the recipient. Use one supported parent assembly inventory or its actual components and fabricating resources. Include lab and reporting-site energy on disjoint meter boundaries and separately screen other actual utilities, equipment, transport and waste. | cec-prototype-report-2025; ghgp-product-standard-2011 |
| include_closeout | trial and closeout disposition | Reconcile retained, reused, returned, transferred and discarded prototype parts. Distinguish each refrigerant's recorded use, residual stock, external recovery, measured release and routed waste. Record actual destination and treatment when evidenced and disclose unresolved amounts or routes. Include affected handling and disposal in the service inventory. | cec-prototype-report-2025; ghgp-product-standard-2011 |
| boundary_field_work | larger commissions and building use | Exclude routine installation, ordinary service life, predicted customer energy savings and hypothetical field operations. Record actual preparatory work only to the extent attributable to the accepted laboratory scope. Where field work was canceled, distinguish performed preparation, excluded activity and unknown shared costs. | cec-epc-19-014; cec-prototype-report-2025; ghgp-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| build_test | Plan, prepare prototype and conduct laboratory trials | required | All eligible commissions, including interrupted and failed trials | Mechanical research, prototype and laboratory inputs, trial outputs and releases | per declared reference flow |
| closeout | Interpret, deliver and close out the experimental work | required | All eligible commissions, with disposition exchanges conditional on actual movements | Acceptance and reconciliation of prototype, refrigerant and waste records | per declared reference flow |

The cards identify specific potential exchanges for this experimental route. Screen the actual prototype bill and trials for omitted material exchanges and create separate atomic rows. Examples are a separately purchased heat exchanger, pressure transducer, supplied test nitrogen or documented oil addition. Include supplier inventories and freight where material and disjoint. Record genuine absence only from evidence and retain unresolved material quantities and flow identities as gaps.

### Process: Plan, prepare prototype and conduct laboratory trials (`build_test`)

#### Inputs

##### Product flows

###### Grid alternating-current electricity (`trial_electricity`)

Record actual prototype preparation, setup and trials at the delivered interface, including attributable auxiliary loads and unsuccessful runs. Retain the metered time boundaries of distinct test rigs and of any facility electricity share.

- Selected flow: Grid alternating-current electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable electrical energy from cp_trial_energy, per declared reference flow. Convert to MJ using electrical_energy.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_trial_energy`
- Sources: `cec-prototype-report-2025`; `ghgp-product-standard-2011`

###### Stainless steel tube (`prototype_tubing`)

Record tubing received as a distinct product for dedicated original and replacement build steps. Link actual grade and mass and reconcile installed amounts and offcuts. For tubing supplied as part of an inventoried assembly, retain the mass in that assembly’s build ledger only.

- Selected flow: Stainless steel tube
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable amount from cp_prototype, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_prototype`
- Sources: `cec-prototype-report-2025`; `ghgp-product-standard-2011`

###### Ammonia refrigeration compressor (`prototype_compressor`)

Record the compressor when it enters as a distinct purchased or customer-supplied component. Identify its model, measured or documented as-supplied net mass and upstream component inventory. Keep a pre-existing recoverable unit’s attributable share separate from a dedicated new build.

- Selected flow: Ammonia refrigeration compressor
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable amount from cp_prototype, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_prototype`
- Sources: `cec-prototype-report-2025`; `ghgp-product-standard-2011`

###### Laboratory electrical power meter (`trial_meter`)

Record the attributable embodied burden of a reusable power meter when it is a distinct laboratory asset. Use time records on the same basis as its supported service life and check whether setup or harsh trial conditions changed that life. The meter’s operating electricity belongs on the relevant power ledger.

- Selected flow: Laboratory electrical power meter
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable amount from cp_instrument, per declared reference flow.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated result (`calculated_from_collection`)
- Collection protocol: `cp_instrument`
- Sources: `cec-prototype-report-2025`; `ghgp-product-standard-2011`

###### Refrigerant-grade ammonia (`trial_ammonia`)

Record attributable ammonia supplied to the commission by weighing records and identify whether stock was supplied separately or already present. Keep internal transfers and recovered material reused within the same boundary in the stock ledger. Any recharge requires its own record.

- Selected flow: Refrigerant-grade ammonia
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable amount from cp_trial_refrigerant, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_trial_refrigerant`
- Sources: `cec-prototype-report-2025`

###### Refrigerant-grade carbon dioxide (`trial_carbon_dioxide`)

Record attributable carbon dioxide supplied to pre-tests and prototype trials. Reconcile supplier origin, identified circuit, changes in cylinder stock and residual inventory across separate test configurations.

- Selected flow: Refrigerant-grade carbon dioxide
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable amount from cp_trial_refrigerant, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_trial_refrigerant`
- Sources: `cec-prototype-report-2025`

###### Laboratory supplied fresh water (`trial_water`)

Record water used in an actual trial-related refrigerant handling event when it crossed as a delivered supply. Keep event metering disjoint from closeout and verify the water supply boundary.

- Selected flow: Laboratory supplied fresh water
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable amount from cp_trial_water, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_trial_water`
- Sources: `cec-prototype-report-2025`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Ammoniacal wastewater from trial handling (`trial_ammoniacal_wastewater`)

Record an actual aqueous stream sent for handling or treatment during prototype preparation or trials. Keep the measured bulk wastewater mass and its ammonia content distinct. Link the receiving route at the actual boundary.

- Selected flow: Ammoniacal wastewater from trial handling
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable amount from cp_trial_disposition, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_trial_disposition`
- Sources: `cec-prototype-report-2025`; `ghgp-product-standard-2011`

##### Elementary flows

###### Ammonia emitted to air during trials (`trial_ammonia_air`)

Record a verified release during trial preparation or runs separately from liquid waste and internal transfers. Preserve event evidence, compartment and amount method. An event estimate in the case report has no standing as a default rate.

- Selected flow: Ammonia emitted to air during trials
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable amount from cp_trial_disposition, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_trial_disposition`
- Sources: `cec-prototype-report-2025`

### Process: Interpret, deliver and close out the experimental work (`closeout`)

#### Inputs

##### Product flows

###### Grid alternating-current electricity (`closeout_electricity`)

Record actual attributable electricity for analysis, report preparation and closeout. Check common meters against the trial ledger and supplier inventories before adding a share.

- Selected flow: Grid alternating-current electricity
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable electrical energy from cp_closeout_energy, per declared reference flow. Convert to MJ using electrical_energy.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_closeout_energy`
- Sources: `ghgp-product-standard-2011`

###### Laboratory supplied fresh water (`closeout_water`)

Record delivered water attributable to actual closeout. Verify the measured period and supplier interface and separate this use from the earlier trial water.

- Selected flow: Laboratory supplied fresh water
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable amount from cp_closeout_water, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_closeout_water`
- Sources: `cec-prototype-report-2025`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Accepted commissioned mechanical heat-pump prototype research package (`accepted_package`)

Record the single package version whose delivery and acceptance are verified against the commission and any agreed amendments. Preserve accepted unstable or capacity-limited results with the experimental records and limitations.

- Selected flow: Accepted commissioned mechanical heat-pump prototype research package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delivery`
- Sources: `cec-prototype-report-2025`; `oecd-frascati-2015`

##### Waste flows

###### Ammoniacal wastewater from prototype closeout (`closeout_ammoniacal_wastewater`)

Record an actual aqueous waste transfer separately from direct ammonia air release. Keep bulk waste mass, measured ammonia content and receiving route in the disposition record. A description of handling by itself supplies no measured total mass or treatment confirmation.

- Selected flow: Ammoniacal wastewater from prototype closeout
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable amount from cp_closeout_disposition, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_closeout_disposition`
- Sources: `cec-prototype-report-2025`; `ghgp-product-standard-2011`

###### Spent compressor lubricating oil (`closeout_waste_oil`)

Record only a documented net quantity of spent oil sent to an identified recipient. Preserve evidence of any refrigerant carried in this stream and reconcile it to the corresponding refrigerant balance.

- Selected flow: Spent compressor lubricating oil
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable amount from cp_closeout_disposition, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_closeout_disposition`
- Sources: `cec-prototype-report-2025`; `ghgp-product-standard-2011`

##### Elementary flows

###### Carbon dioxide emitted to air at closeout (`closeout_carbon_dioxide_air`)

Record actual discharge to air and verify carbon origin and receiving compartment. The case documents venting. The initial cylinder charge is insufficient evidence for total air release.

- Selected flow: Carbon dioxide emitted to air at closeout
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable amount from cp_closeout_disposition, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_closeout_disposition`
- Sources: `cec-prototype-report-2025`

###### Ammonia emitted to air at closeout (`closeout_ammonia_air`)

Create this exchange when distinct direct air release is evidenced. Keep ammonia routed into an aqueous waste stream and refrigerant recovered to an external recipient on their separately documented transfer boundaries.

- Selected flow: Ammonia emitted to air at closeout
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Attributable amount from cp_closeout_disposition, per declared reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_closeout_disposition`
- Sources: `cec-prototype-report-2025`; `ghgp-product-standard-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocate_dedicated | activities, prototype materials and the supplier boundary | Assign dedicated parts, attempts, redesign, aborted runs and their attributable handling to the package investigated. Subdivide shared supplier and laboratory activities by work order, metered interval and specimen history. Reconcile externally purchased work with internal records before applying any allocation. | cec-prototype-report-2025; ghgp-product-standard-2011 |
| allocate_shared | common utilities and reusable assets | For shared variable loads use the supported physical contribution in matching meter intervals. Use occupied area and time for a demonstrably stable facility baseload only when representative, and reconcile idle loads and other users. Allocate reusable instrument production by eligible setup and use time divided by supported lifetime time on the same basis. Document wear, exceptional service, useful life and sensitivity. Keep operating energy separate. | ghgp-product-standard-2011 |
| allocate_outputs | research package, test hardware and recovered material | Treat accepted findings, datasets and supporting records as one service output. Document retention, return, transfer or discard of prototype hardware and each recovery route. For a separately delivered valuable product, subdivide its activities first, then justify any residual causal allocation. Route actual waste to actual treatment. Do not deduct assumed fabrication avoided, refrigerant substitution or projected building energy savings. | oecd-frascati-2015; cec-prototype-report-2025; ghgp-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_trial_energy | build_test | Build and trial electricity | Circuit or equipment meter and run log | Meter ID; supply interface; site; time; energy registers or power samples; operating state; run ID; facility and supplier scopes | Read matched energy registers or integrate time-stamped measured power over actual intervals. Include failed trials, tests ended early and attributable auxiliaries. Identify facility loads already covered. | kWh | Each attributable interval or run | Prototype planning and build through last trial | Each laboratory and separately metered power interface | per declared reference flow | Calibration, interval and run match, comparable base-load evidence and overlap check |
| cp_prototype | build_test | Purchased and customer-supplied prototype materials | Purchase, build, weighing and stock ledger | Part and lot or serial ID; grade and configuration; as-received net mass; installed, reused or replacement status; offcuts; physical owner and supplier scope | Join the bill of materials and installed configurations to supplier or calibrated scale records. Reconcile new additions, prior stock and removals. Keep packaging separate and avoid duplicate assembly and component mass. | kg | Each receipt or change and at reconciliation | Initial stock through final tested configuration | Each supplier and prototype build or trial site | per declared reference flow | Calibrated weight or verified configuration-specific supplier mass, stock balance and disjoint supplier scope |
| cp_instrument | build_test | Reusable laboratory electrical power meter | Asset, calibration and booking registers | Asset ID; equipment inventory; booked setup and use hours; competing project records; service history and expected operating life on matching terms | Join run logs to asset records. Verify allocation time and lifetime with utilization, calibration, service and retirement records. | Item(s) | Each assigned setup and run, with lifetime basis at closeout | Actual trial use and instrument service life | Each assigned instrument | per declared reference flow | Traceable asset inventory, support for lifetime and its uncertainty, shared use reconciliation |
| cp_trial_refrigerant | build_test | Ammonia and carbon dioxide supplies | Distinct species and cylinder ledgers | Species and source; cylinder and circuit ID; opening stock; change in cylinder weight; dated charge and recharge; reused, recovered and closing mass | Reconcile suppliers, cylinders and as-tested configuration by substance. Separate gross entries, shared stock and internal transfers. Record measured quantities where the source event is supported. | kg | Each delivery, recharge or transfer | First committed stock through last trial | Each laboratory and relevant separate test circuit | per declared reference flow | Cylinder and run provenance, calibrated weight, unit conversion and stock reconciliation |
| cp_trial_water | build_test | Fresh water supplied for trial handling | Supply meter and event record | Supply point; event ID; reading and unit; mass or measured volume basis; time, location and reference to affected trial | Collect measured water from the matching event. If using measured volume, retain a supported mass conversion for the actual water conditions. | kg | Each actual handling event | Build and trial intervals | Each affected laboratory water interface | per declared reference flow | Meter or weighing evidence and unit basis |
| cp_trial_disposition | build_test | Trial wastewater and direct ammonia release | Event, stream and receiving records | Event ID; species; flow and compartment; measured net stream mass; refrigerant mass or qualified estimate; route and recipient; residual and uncertainty | Match incidents to run records, stock checks, receiving evidence and any quantified compartment measurement. Measure waste stream mass separately from its ammonia content. | kg | Each trial handling or release event | Build and trials | Each affected laboratory and receiving route | per declared reference flow | Verified release event and compartment, calibrated measurements or supported event estimate, route evidence |
| cp_closeout_energy | closeout | Analysis and closeout electricity | Meter and workload record | Meter ID; site and supply interface; timestamps; metered electricity; attributable workload; shared boundary | Collect metered reporting and closeout intervals or supported measured power and duration. Subtract loads already counted, and document any physical share. | kWh | Each covered work interval | Analysis through final in-scope disposition | Each reporting or closeout site | per declared reference flow | Interval and workload evidence, calibrated measurement and reconciliation with trial data |
| cp_closeout_water | closeout | Fresh water supplied for closeout handling | Supply meter and event record | Supply point; event ID; reading and unit; mass or measured volume basis; date, destination and non-overlap with trial record | Collect water actually used, using weighed amount or measured volume with a supported mass conversion. | kg | Each in-scope closeout event | Actual decommissioning and handling | Each closeout water interface | per declared reference flow | Meter or weighing evidence and separate event log |
| cp_delivery | closeout | Accepted research evidence package | Commission, handoff and acceptance record | Commission and package identifiers; recipient; baseline and question; version; experiments and deviations; instrument trace; findings, uncertainty and limitations; approved scope amendments and dated acceptance | Match the actual evidence package to delivery and to written acceptance by the responsible recipient. Check the acceptance terms for limitations or omitted work. | Item(s) | Once per accepted package | One authorized commission or separable laboratory scope through acceptance | Commissioned provider and recipient | per declared reference flow | Dated acceptance of the same delivered version and linked experimental records |
| cp_closeout_disposition | closeout | Physical prototype, refrigerant and waste fate | Stock, transfer, emissions and treatment evidence | Event ID; asset and species; opening and retained stock; component disposition; released and recovered amounts; waste stream net mass and refrigerant content; receiving facility and route | Reconcile retained assets, confirmed releases, transfers for recovery and wastes separately. Record evidence for destination and treatment. Keep unresolved differences separate from identified air emissions and transfers. | kg | Each mass transfer or disposition and at cutoff | Trial handoff through inventory closeout | Each lab and external receiving site | per declared reference flow | Matched masses, source provenance, inventory cutoff, and receiving or treatment evidence |

The CEC report’s laboratory build chapter distinguishes estimated design charge (table 9) from cylinder weighing during commissioning. Its reported 85 lb of ammonia charged during one documented stage (printed p. 33) is evidence for that stage and apparatus only. The report also identifies power monitoring and measurement during tests and selected trial outcomes. Collect the calibrated time-series or energy register and configuration history to establish the cumulative inventory. Individual charge measurements, report estimates, design values and ratings have different bases and cannot fill an unmeasured total. The report describes the decommissioning events but supplies no complete mass balance for them. See `cec-prototype-report-2025`.

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| sum_electricity | trial_electricity, closeout_electricity | Sum the attributable kWh over verified intervals for each stage and multiply by 3.6 MJ/kWh. Add only non-overlapping common loads and keep the electricity interfaces distinct. | cp_trial_energy; cp_closeout_energy | MJ per declared reference flow and supply interface | cec-prototype-report-2025; ghgp-product-standard-2011 |
| reconcile_material | prototype_tubing, prototype_compressor | Sum dedicated net amounts received and any supported shares of existing assets. Follow transfers, replacements and scraps by component. Cross-check what remains installed, transferred, retained or disposed against the source mass. Keep any mass already captured in a supplied parent assembly from being added again. | cp_prototype; cp_closeout_disposition | kg per declared reference flow and material | cec-prototype-report-2025; ghgp-product-standard-2011 |
| calculate_instrument_share | trial_meter | Divide campaign-attributed instrument setup and operating time by the supported total lifetime time on the same basis. Apply the fraction to the relevant production inventory once and disclose sensitivity to ageing and useful life. | cp_instrument | Item(s) fraction per declared reference flow | ghgp-product-standard-2011 |
| reconcile_refrigerant | trial_ammonia, trial_carbon_dioxide, trial_ammoniacal_wastewater, trial_ammonia_air, closeout_ammoniacal_wastewater, closeout_waste_oil, closeout_ammonia_air, closeout_carbon_dioxide_air | For each substance, reconcile opening stock and net external additions against closing stock, verified external recovery, measured releases and the refrigerant content of documented outgoing waste. Cancel internal transfers. Keep unresolved residuals with their uncertainty. Record evidenced external recovery as a separate product or waste exchange according to the actual recipient and route and distinguish it from reuse within the foreground. | cp_trial_refrigerant; cp_trial_disposition; cp_closeout_disposition | kg per declared reference flow, by substance and fate, plus unresolved mass | cec-prototype-report-2025; ghgp-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_traceable_runs | applicability and research results | Retain evidence of the original mechanical question and R&D criteria, the actual assembly and test configuration, traceable recorded conditions, missing intervals, unsuccessful runs and accepted scope changes. Keep modeling predictions and experimental conclusions distinguishable. | Baseline, as-built material record, run log, instrument calibration, data, versioned report and acceptance |
| dq_inventory_provenance | trial and closeout records | Preserve the measured interval, physical boundary and provenance of the electricity, mass, asset life and disposition records. If site utilities or supplier activities are estimated, justify the basis and label the estimate. Leave material unsupported quantities or receiving paths unresolved. | Meter and purchase ledgers, scope reconciliation, asset history, report of gaps and sensitivity, treatment documentation |
| dq_case_limit | use of historical case evidence | Use the case to guide collection and scope selection. Do not use historical model ratings, defaults for leakage, costs, or staff hours as replacement physical quantities. Record a measured amount or a specifically supported estimate only with its own basis, event and uncertainty. | Identified source page or primary record, scenario versus measurement label, event and normalization metadata |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_scope_and_acceptance | reference product | Require a known recipient, original commissioned mechanical uncertainty, actual prototype evidence and ordered trial records. Match delivery and dated acceptance to the package version and agreed research scope. A published report, technical success, or a model prediction cannot establish these records. | un-cpc3-mechanical-engineering; oecd-frascati-2015; cec-epc-19-014; cec-prototype-report-2025 |
| validate_reference | system boundary and inventory | Check 1 Item(s) output and consistent package ID, tested system, sites, period and cutoff across exchanges. Each inventory row shares the reference basis, including recorded failed or repeated tests. Keep any independently excluded field or follow-on activity and its common-load handling explicit. | cec-prototype-report-2025; ghgp-product-standard-2011 |
| validate_physical_records | supply, instrumentation and disposition | Check metered energy by interface and test period, configuration-specific prototype mass without parent and component overlap, equipment share and lifetime basis, and distinct refrigerant fates and actual waste routes. Report material unresolved amounts, identities or routes and withhold a completeness claim. | cec-prototype-report-2025; ghgp-product-standard-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Service inventory for one accepted commissioned mechanical heat-pump prototype research package |
| downstream_use | Research supply inventories and comparable experimental-development contracts |
| allowed_use | Compare packages with equivalent mechanical question, experimental coverage, prototype responsibility, acceptance requirements and inventory boundaries |
| excluded_use | Commercial equipment footprint, product certification, commercial deployment, field operation, projected building energy savings and avoided impacts |
| required_metadata | Commission and acceptance, sites and periods, uncertainty, prototype configuration and mass, experimental coverage and results, supplier and facility scope, equipment attribution, refrigerant fate, and disposition cutoff |
| required_quality_disclosure | Measured and estimated activity coverage, missing and excluded work, case versus foreground status, allocation and service-life sensitivity, unresolved release or treatment quantities and limits on comparability |
| update_trigger | Material change in the commissioned scope, configuration, delivery terms, laboratory boundary, supplier share or actual treatment routes |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc3-mechanical-engineering | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), printed pp. 405–406, subclasses 81122, 81123, 81125 and 81127 | Mechanical engineering scope and distinctions from chemical, electrical and environmental engineering research. |
| oecd-frascati-2015 | handbook | [OECD Frascati Manual 2015](https://doi.org/10.1787/9789264239012-en), §§2.5–2.20 and 2.47–2.50 | R&D criteria, experimental prototypes and distinction from subsequent routine activity. |
| cec-epc-19-014 | dataset | [CEC EPIC publication and contract record EPC-19-014](https://www.energy.ca.gov/publications/2025/zero-gwp-heat-pump-and-distribution-system-all-electric-heating-and-cooling), publication details and abstract | Identifies CEC, project contract and EPRI authorship. Summarizes the lab outcomes and canceled planned field work without a contractual acceptance record. |
| cec-prototype-report-2025 | literature | [Tam and Robinson, CEC-500-2025-041, August 2025](https://www.energy.ca.gov/sites/default/files/2025-08/CEC-500-2025-041.pdf), front-matter disclaimer and preface p. ii, printed pp. 8–10, 18–26, 27–45 and 59–60, p. 64 deliverables and appendix B | Actual prototype and test loop, build and test evidence, power monitoring, measured and estimated charge distinctions, performance uncertainty and outcomes, decommissioning and deliverables. No closed foreground inventory or dated contractual acceptance. |
| ghgp-product-standard-2011 | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard](https://ghgprotocol.org/product-standard), chapters 6–9 and 11 | Service unit, attributable-process boundary, physical records, allocation and separate treatment of avoided impacts. |
