---
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.support-services-to-other-mining
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contract electric pit-sump dewatering at open-pit metal mines

## 1. Scope and Applicability

This PCR covers a contractor paid to pump accumulated water from the defined sump of an operating non-coal open-pit metal mine to a mine-designated, managed receiving pond inlet or separate treatment intake. The pumping train and dedicated controls are grid-powered. The mine retains control of the water and responsibility for its subsequent management. The contractor delivers a pumping service confirmed at the receiving interface. The transferred untreated water remains a separately tracked customer material.

The UN explanatory notes include mine drainage and pumping in the broader subclass. This PCR covers only the defined sump-to-receiver route. It excludes oil and gas work, all drilling and well-based drawdown, overburden removal, tunnelling, mineral exploration, geophysical services, operation of the mine, ore processing, remediation and closure, water production and supply, separate downstream treatment, and routes ending in a direct environmental discharge. Use separate service profiles for materially different duties or receiving interfaces. (`un-cpc-3-0-86219`, `wa-dwer-koolan-2025`)

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.support-services-to-other-mining |
| classification_refs | CPC 3.0 86219, narrower route within Support services to other mining |
| covered_products | Fee-based grid-electric transfer of accumulated pit-sump water at an operating non-coal open-pit metal mine to a documented managed receiving interface |
| excluded_products | Whole-mine operation, oil and gas support, well-based dewatering, drilling, site development, exploration, geophysical services, ore beneficiation, stand-alone treatment, remediation, water supply and direct environmental discharge routes |
| representative_product | Completed contract electric pit-sump dewatering service |
| production_route | Pump from the assigned sump intake through the documented grid-powered pump train and line, including any inline break tanks or booster stages, to the accepted receiving gate |
| market_state | Contract service complete on recorded acceptance at the managed pond inlet or separate treatment intake |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Contract electric pit-sump dewatering service at one open-pit metal mine |
| How much | Service associated with 1 m3 of net accepted mine water transferred at the specified receiving gate |
| How well | Delivered to the designated interface and accepted against documented route, receipt and applicable handoff water-quality requirements |
| How long or cycle | One reconciled reporting cohort of completed transfers on the same route, with the duty range, operating conditions and any linked cross-period work declared |
| reference_flow_link | accepted_dewatering_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract electric pit-sump dewatering service |
| Reference flow property | Volume `93a60a56-a3c8-22da-a746-0800200c9a66` |
| Reference unit group | Units of volume `93a60a57-a3c8-12da-a746-0800200c9a66` |
| Reference unit | m3 |
| Required qualifiers | Site and mine type; work order and reporting cohort; sump intake and receiving interface identifiers; mine responsibility and receiver acceptance evidence; pump stages and line configuration; total dynamic head and duty envelope; wet- or dry-season and storm operation coverage; water characteristics and handoff criteria with methods; grid region and supply voltage; treatment or containment destination; meter, loss, rejection and return coverage |

Record the qualifiers in the foreground metadata or linked site records. The service is the reference product. The measured water volume determines how much of the service was delivered, and the physical water transfer is recorded separately.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_receipt_volume | reference product and all inventory amounts | Volume of net accepted pit-sump water at the receiving gate | m3 | Use actual liquid volume measured at the gate and matched to acceptance. Sum accepted forward increments less linked returns already counted in those increments. Exclude internal circulation, rejected or misrouted volume, spills, and water remaining within the service boundary. Convert litres to m3 by dividing by 1000. |
| electricity_basis | grid electricity | Active electrical energy | kWh | Preserve meter readings and account for documented meter multipliers. If the selected energy basis is MJ, use 1 kWh = 3.6 MJ and retain the original kWh. |
| head_duty_basis | each pump stage and operating interval | Total dynamic head and measured flow rate | m; m3/h | Derive head from the measured suction and discharge states with elevation and velocity corrections where relevant. Record simultaneous flow and pump configuration. Static lift, nameplate flow and operating time alone cannot establish transferred volume or consumed electricity. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Accumulated mine water is present at the designated sump intake of an operating open-pit metal mine under an identified pumping contract |
| starting_condition_role | Existing customer mine water accepted into the pumping circuit for physical reconciliation; the mine retains ownership and management responsibility |
| product_classification_scope | One sump-to-managed-receiver electric pumping service within CPC 3.0 86219 |
| recursive_input_rule | Link compatible grid supply, service consumables and contractor-residual treatment once. Preserve incoming and outgoing customer water in the transfer ledger if linking a native exchange would introduce mine production or downstream operation into the standalone service. |
| upstream_dataset_requirement | Select utility supply for the declared grid, voltage and period and match actual consumables and contractor-waste destinations. In the integrated mine inventory, retain any attributable abstraction and related water impacts at their originating boundary and model downstream handling at the actual receiver. |
| disclosure | Declare meter and custody gates, receiver and acceptance criteria, grid and pump duty, included operation and maintenance, direct releases, treatment links, material equipment treatment, coverage and gaps. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| dewatering_gate | contracted service | Include assigned intake screening, pumping and boosting, controls, priming, standby, service cleaning and routine maintenance, internal staging, service-induced retries and receiving checks. End at documented physical acceptance by the managed pond or treatment intake. Subdivide separate treatment, pond operation after receipt, unrelated mine work or direct environmental-discharge routes. | `un-cpc-3-0-86219`, `wa-dwer-koolan-2025`, `us-doe-pumping-sourcebook-2006` |
| custody_and_water_accounting | customer mine water | Preserve custody and physical water balance. The intake is accumulated mine water at the declared sump; the gate transfer is to another managed operation. Trace any mine-level groundwater or surface-water abstraction, drawdown and final fate to the responsible inventory. Do not infer an elementary withdrawal, consumptive use or an environmental emission from a pump total or managed handoff. | `wa-dwer-koolan-2025`, `vic-mine-water-guidelines` |
| residues_and_releases | contractor operations | Inventory service-generated wastes by actual material and recipient. Document and quantify direct losses within the service boundary where they occur. For an actual environmental release, identify the receiving compartment and distinct applicable substances or water flows from incident records and representative analyses. Do not treat concentration alone as a mass or copy limits as emitted quantities. Disclose unquantified losses and prevent double counting of released and recovered material. | `wa-dwer-koolan-2025`, `vic-mine-water-guidelines` |
| supporting_equipment | consumables and assets | Include material service consumables and replacements attributable to the route. Disclose treatment of service pump, controls, and pipe capital under the governing study method; document materiality, lifetime and attributed use when those assets are modelled. Separate pre-existing mine and receiver infrastructure with no attributable service use. | `ec-pef-method-2021` |
| handoff_evidence | managed receiving interface | Retain the receiver's time, location, route, quality records and acceptance status. An accepted handoff documents the completed contract service. Applicable site approvals and independent environmental release conditions remain separately evidenced by the responsible operator. | `wa-dwer-koolan-2025`, `vic-mine-water-guidelines` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| sump_to_receiver | Contract sump-to-receiver pumping | required | Declared electric pumping train and documented managed gate | Capture oversight, intake, pumping stages, energy, maintenance, exceptional runs and handoff in one service process | `accepted_dewatering_service`, per 1 m3 reference flow |

### Process: Contract sump-to-receiver pumping (`sump_to_receiver`)

#### Inputs

##### Product flows

###### Purchased grid electricity (`grid_electricity`)

Use the grid connection and voltage serving the pumps and dedicated auxiliaries. Meter service electricity including service-related standby and unsuccessful transfer attempts.

- Selected flow: Grid electricity supplied to the pumping installation
- Flow property / unit: Energy / kWh
- Amount rule: Cohort electricity attributable to pumping and dedicated controls divided by accepted receiving volume.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `us-doe-pumping-sourcebook-2006`, `ec-pef-method-2021`

###### Bearing maintenance grease (`bearing_grease`)

Record grease issued and consumed only where the in-scope pump equipment uses grease.

- Selected flow: Pump bearing lubricating grease
- Flow property / unit: Mass / kg
- Amount rule: Attributable grease consumed, reconciled to maintenance issues and stock, divided by accepted receiving volume.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `us-doe-pumping-sourcebook-2006`

##### Waste flows

###### Customer mine water entering the circuit (`sump_water_intake`)

Track the accumulated water entering from the declared sump for managed handling. Isolate fresh circuit intake from water returned within the circuit. Where a native linkage would import additional processes, preserve the custody transfer in the site ledger.

- Selected flow: Untreated pit-sump mine water
- Flow property / unit: Volume / m3
- Amount rule: Net metered sump intake for the same cohort, including intake used in attempted transfers, divided by accepted receiving volume.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `wa-dwer-koolan-2025`, `vic-mine-water-guidelines`

##### Elementary flows

The defined route starts with accumulated mine water and has no planned direct environmental withdrawal within the service operation. Record any separately demonstrable in-boundary elementary input individually and reconcile it with the mine inventory.

#### Outputs

##### Product flows

###### Accepted contract pumping service (`accepted_dewatering_service`)

The reference quantity is the service corresponding to accepted gate volume. Customer water is a separate physical transfer.

- Selected flow: Contract electric pit-sump dewatering service
- Flow property / unit: Volume / m3
- Amount rule: 1 m3
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `un-cpc-3-0-86219`, `wa-dwer-koolan-2025`

##### Waste flows

###### Mine water transferred to the managed gate (`mine_water_handoff`)

Record the physical transfer to the declared receiver separately from the service. Identify any nonconforming water accepted into a different managed destination as a separate custody transfer with its actual fate.

- Selected flow: Untreated pit-sump mine water
- Flow property / unit: Volume / m3
- Amount rule: Net water transferred to the specified receiving interface for the same cohort divided by accepted receiving volume. Reconcile unaccepted transfers separately with their destinations.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `wa-dwer-koolan-2025`, `vic-mine-water-guidelines`

###### Collected spent bearing grease (`spent_bearing_grease`)

When separately collected, report spent grease passed to a documented waste handler. If mixed with other material, characterize the actual collected stream before creating its native exchange.

- Selected flow: Spent pump bearing lubricating grease
- Flow property / unit: Mass / kg
- Amount rule: Attributable spent grease transferred to waste handling divided by accepted receiving volume.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `us-doe-pumping-sourcebook-2006`, `ec-pef-method-2021`

###### Captured sediment from service intake screening (`screened_sediment`)

Record mineral sediment physically captured and removed by the service intake screen if present. Sediment collected in later pond or treatment operations belongs to that operation.

- Selected flow: Wet mineral sediment captured at the pit-sump pump intake screen
- Flow property / unit: Mass / kg
- Amount rule: Wet mass of removed sediment sent for managed handling divided by accepted receiving volume.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `wa-dwer-koolan-2025`, `vic-mine-water-guidelines`

##### Elementary flows

Create a separate exchange for each applicable actual direct release from the service circuit. Use `residues_and_releases` and the incident ledger to distinguish released and recovered material. An uncharacterized loss remains an evidence gap until quantified or bounded.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| direct_assignment | dedicated assets and metered energy | Attribute directly by service circuit, submeter, job and time. Include time attributable to priming, standby, failed delivery and repeat pumping for the matched cohort. In the integrated mine inventory, replace an existing duplicate pumping estimate with the attributed service burden. | `us-doe-pumping-sourcebook-2006`, `ec-pef-method-2021` |
| shared_load_assignment | shared power or assets | Subdivide shared equipment using synchronized submeter or logged active power by operating state where available. For inseparable pumping loads, use interval hydraulic work shares only within demonstrated similar drive, efficiency and fluid regimes. Derive work from stage-specific measured volume, dynamic head and applicable density. Assign separately characterized fixed demand by attributable time only if stable demand is evidenced. Close the assigned totals to the common meter and retain unexplained energy as a gap. | `us-doe-pumping-sourcebook-2006`, `ec-pef-method-2021` |
| no_water_coproduct | transferred water and wastes | Keep the water and residuals as managed physical transfers without co-product allocation or avoided-water credit. A route contracted to produce useful supply water requires a different scope and documented allocation decision. | `un-cpc-3-0-86219`, `ec-pef-method-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Use the following site ledgers to produce campaign quantities and demonstrate matching. Native exchange-level protocol links depend on verified compatible native flow identities.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| log_transfer | sump_to_receiver | Volume, custody and acceptance reconciliation | Meter, route and receiver records | Job, line, start/end time, meter ID, direction, beginning and ending counters, resets, calibration, receiver, acceptance and return IDs, diversion or rejection, internal line and tank storage at boundaries | Use suitable calibrated totalizers at intake and receiving gate, or integrate verified metered flow at the receiving gate over intervals. Check valve states and receiver acceptance. Use intake or intermediate stage data for closure rather than as a substitute for receiving evidence. | m3 | Log each transfer interval and all route, meter or status changes | Complete matched reporting cohort; capture normal, storm, interrupted and rework operation within scope | One sump, pump train and identified gate | Obtain positive net accepted receiving volume V_acc and close the full water balance including other destinations and stock change | Meter calibration and clock checks, valve and routing log, signed or electronic receiver acceptance and rework trace |
| log_power_duty | sump_to_receiver | Power and hydraulic duty | Active electrical meter and duty records | Meter ID, start/end energy, multiplier, time, pump stage, line, operating mode, flow, suction/discharge pressure, elevation and applicable fluid density, grid region and voltage | Submeter pump train and dedicated loads. Synchronize with transfer and runtime logs. Measure head and duty by stage, logging normal pumping, standby, starting, blocked lines, diversion and rework. | kWh, m, m3/h | Time-aligned intervals covering each operating state and change | Same transfer cohort plus traced enabling operation, including cross-period work allocated once | Declared pump train, controls and shared metered loads | Sum attributable electricity E_cohort and reconcile to shared meter by operating mode | Meter verification, counter-reset records, time alignment, reconciliation and operating-point plausibility |
| log_quality_release | sump_to_receiver | Water quality, receipt and incident fate | Receiver, sample and incident records | Receipt time, sample point, sample time and method, required parameters and limits, measured values, acceptance, leak or spill location, actual recipient, estimated or measured quantity, recovered portion and treatment | Sample representative water at the handoff as required by the actual criteria, linking records to route and cohort. Record incidents and diversions with measured or defensibly bounded volumes and analysis. | Parameter-specific; m3; mass of each released substance | As required for normal acceptance, with targeted sampling after relevant water changes and incidents | Same cohort, including rejection and resubmission | Receiving gate and any actual release points of the service | Confirm acceptance record for counted volume and disclose each loss, recovery or uncertain fate | Calibrated or accredited methods as applicable, sample chain of custody, detection limits and receiver acknowledgement |
| log_maintenance | sump_to_receiver | Materials and contractor residuals | Maintenance, stock and transfer records | Pump or screen ID, intervention, date, grease issued/returned, sediment or grease wet mass, carrier and destination, equipment replacements | Reconcile stock and work orders to actual use, and use measured transferred masses or validated handler records. | kg | Each service or waste transfer; opening and closing stock snapshot where relevant | Same cohort or documented attributable maintenance interval | Assigned equipment and documented waste handler | Sum attributable material inputs and each waste separately | Asset log, stock reconciliation, weigh records and recipient evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| derive_accepted_volume | receiving-gate cohort | V_acc = sum of accepted forward volumes minus linked returns of previously included water. Compute increments from corrected totalizer differences or integrated directional flow. Count final acceptance of a reprocessed volume once and require V_acc > 0. Keep rejected, diverted or unfinished volumes identifiable. | log_transfer, log_quality_release | V_acc in m3 | `wa-dwer-koolan-2025` |
| reconcile_water | service circuit | Compare net external intake with net managed transfers to all destinations, direct and collected losses, and closing less opening water held in pipes or tanks. Show separately measured additions if any. Internal recirculation and intermediate stage flow cancel as internal transfers. Resolve the residual against meter and stock uncertainty; reject unexplained material imbalances. | log_transfer, log_quality_release | Water-balance residual and uncertainty in m3 | `wa-dwer-koolan-2025`, `vic-mine-water-guidelines` |
| allocate_shared_energy | shared pumping where direct records are insufficient | For eligible shared variable pumping loads, the hydraulic work per duty is the sum of density × gravitational acceleration × volume × dynamic head over matched stages and intervals. Use each duty's share of total hydraulic work only under demonstrated comparable efficiency. Add evidenced separate fixed loads and reconcile to metered total. Hydraulic work is a driver and plausibility check, not a replacement for electrical consumption. | log_power_duty, log_transfer | E_cohort in kWh and shared meter residual | `us-doe-pumping-sourcebook-2006`, `ec-pef-method-2021` |
| normalize_operation | all site-derived exchanges | Divide the attributed cohort quantity in its native unit by the same positive V_acc. Sum site quantities first and divide once. Carry traced work and linked corrections between reporting windows only once. Keep numerator charges from rework that enables delivered service and from unsuccessful in-scope operation within the same cohort. | V_acc, E_cohort, log_transfer, log_quality_release, log_maintenance | Each exchange per 1 m3 reference flow | `wa-dwer-koolan-2025`, `us-doe-pumping-sourcebook-2006` |
| quantify_release_load | actual direct releases within the service gate | When a sample represents an incident or release interval, multiply its concentration by the matching volume that reached the receiving environment. Track interception before release and recovery after release separately. For mg/L and m3 multiply by 0.001 to obtain kg of that constituent. Preserve the sampling basis, compartment, uncertainty and handling of non-detects. | log_quality_release, log_transfer | kg by identified substance and receiving compartment | `wa-dwer-koolan-2025`, `vic-mine-water-guidelines` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| linked_gate_records | volume and cohort | Identify matched service jobs, receiver records, meter ranges and route changes. Retain coverage gaps, clock alignment, calibration, measurement uncertainty and handling of estimated quantities. | Gate and valve mapping, meter file, timing checks, receiver acceptance, rework/return log |
| distinguish_conditions | head, power and receiving water | Describe variation in pumping head, duty and receiving criteria across the reporting season. Subdivide routes with different receiver, materially different hydraulic design or incompatible acceptance conditions. | Duty profile, weather and pit water records, pump diagrams, quality and acceptance records |
| closure_before_reuse | water, power and residuals | Close the cohort water and electrical balances against declared, evidence-backed tolerances. Retain excluded periods, unquantified losses, shared-load sensitivity and residual destinations. No transferable range for energy intensity, duty, losses or quality is established for this route. | Residual and allocation ledgers, sensitivity notes, meter uncertainty and waste transfer receipts |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_gate_and_scope | dataset and reference flow | Reject a missing or incompatible route, mine type, intake or named managed receiver, or a reference that represents mine water or ore rather than a pumping service. Require one 1 m3 reference and evidence tying it to accepted receiving volume. | `un-cpc-3-0-86219`, `wa-dwer-koolan-2025` |
| validate_volume_closure | measurement and transfers | Reject a nonpositive, reconstructed without direct receiving evidence, or untraceable acceptance denominator. Reconcile returns, retries, bypass, meter reversals or resets, storage and losses. Record incomplete evidence when uncertainty prevents closure or acceptance confirmation. | `wa-dwer-koolan-2025`, `vic-mine-water-guidelines` |
| validate_power_basis | electricity and shared loads | Require energy and volume for the same cohort. Reconcile metered energy, auxiliary use and attribution, and check for implausible duty, unjustified allocation or duplicated mine power. A nameplate calculation alone cannot meet this rule. | `us-doe-pumping-sourcebook-2006`, `ec-pef-method-2021` |
| validate_actual_fate | quality, residual and elementary exchanges | Require actual receiver and applicable contractual acceptance evidence. Separate transferred mine water, contractor wastes and actual direct releases. Disclose a missing sample or unquantified incident without assigning a default emission or zero. Check links for double counting of abstraction, treatment or eventual discharge. | `wa-dwer-koolan-2025`, `vic-mine-water-guidelines` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset where an independently qualified matched route supports the use |
| downstream_use | Attributable mine-support operation in an integrated inventory that places abstraction, receiving treatment and final fate in their corresponding operations |
| allowed_use | Single-site route matching for grid-electric contracted sump dewatering at comparable head, staging, on-site controls, water characteristics and receiving conditions |
| excluded_use | Default comparison across unmatched heads or destinations; coal or oil and gas sites; direct environmental-discharge routes; water footprint or treatment claims from pump volume alone; mine construction, operations as a whole, remediation and closure |
| required_metadata | Reference basis, declaration of service and custody, site, period, sump and receiving gate, pump train, duty and quality conditions, electricity market, allocation, omissions, treatment responsibility |
| required_quality_disclosure | Cohort coverage, meter and sampling reliability, seasonal variation, shared-load sensitivity, closure residuals, measured versus estimated values, unquantified losses, dataset and native identity limitations |
| update_trigger | Change in sump or pipe stage, material change of head or pump or grid supply, changed receiver or acceptance requirements, materially different seasonal duty, or improved route measurement or inventory coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `un-cpc-3-0-86219` | Official guidance (`official_guidance`) | United Nations Statistics Division, Central Product Classification Version 3.0 Explanatory Notes, 30 June 2025, printed p. 465. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=465 | Mine pumping within the wider subclass and distinction from oil and gas support, exploration, geophysics and operation of a mining unit. |
| `wa-dwer-koolan-2025` | Official guidance (`official_guidance`) | Western Australia Department of Water and Environmental Regulation, Koolan Iron Ore Mine and Port Facility, Amendment Report L8148/2006/4, 3 June 2025, printed pp. 1–3 and 20. https://der.wa.gov.au/images/documents/our-work/licences-and-works-approvals/Decisions_/L8148/L8148%20-%20AR%20-%202025.06.04.pdf | Observed sump, break-tank and pond routing, flow records and distinction between routine and contingency destinations. Local quantities and discharge conditions apply to that case. |
| `us-doe-pumping-sourcebook-2006` | Handbook (`handbook`) | U.S. Department of Energy and Hydraulic Institute, Improving Pumping System Performance, second edition, 2006, §§1, 3 and Appendix B. https://www1.eere.energy.gov/manufacturing/tech_assistance/pdfs/pump.pdf | Flow and dynamic head, electrical power measurement, maintenance, operating-point checks and separation of bypass or recirculation from useful duty. |
| `vic-mine-water-guidelines` | Official guidance (`official_guidance`) | Resources Victoria, Guidelines for the management of water in mines and quarries, §§3–6. https://resources.vic.gov.au/legislation-and-regulations/guidelines-and-codes-of-practice/guidelines-management-of-water-in-mines-and-quarries | Mine water balance, receiving waters, storage and treatment distinction, and testing for actual receiving conditions. |
| `ec-pef-method-2021` | Official guidance (`official_guidance`) | European Commission, Recommendation (EU) 2021/2279, Annex I §§4.4–4.6. https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng | Inventory coverage, process subdivision, physically supported allocation and disclosure. |
