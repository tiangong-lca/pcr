---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-transport-and-communications
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# First inspection findings report under UK port State control

## 1. Scope and Applicability

This PCR covers statutory port State control (PSC) supplied by the UK Maritime and Coastguard Agency (MCA) to the master of a foreign commercial seagoing vessel at a UK port or within its jurisdictional anchorage. One completed inspection episode ends when the competent inspector first provides the required inspection report to the master. The episode includes the documented initial, more detailed or expanded checks that feed that report. A first report qualifies whether it records no deficiencies, deficiencies without detention, or deficiencies leading to detention.

The administrative function is regulation of water transport (unsd-cpc-3-2025). The selected product is narrower than CPC 3.0 subclass 91134. The authority and inspection purpose establish eligibility. Exclude flag State surveys, classification society surveys, commercial vetting, ordinary carriage and port operations, separate customs, border and police actions, maritime rescue, repair, and post-report rectification or detention release. Identify other uses of shared travel or provider resources before attributing the PSC share.

The MCA records a PSC inspection for the Liberian bulk carrier DESPINA K (IMO 9559690) at Newport on 7 June 2024. The Paris MoU list gives the inspection date and records release separately on 19 June 2024. The 2011 Regulations in force at the time required the inspector to prepare a report and provide a copy to the master on completion. The public sources establish the inspection and findings. They do not establish the case's actual handover record, boarding mode, work duration or measured physical activity. Apply the 2011 regulation and historical MCA guidance to this case. For episodes from 23 June 2026, use the 2026 Regulations and applicable procedure. Confirm the version governing the study case.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-transport-and-communications |
| classification_refs | CPC 3.0 91134, narrower |
| covered_products | First provision of the required MCA port State control inspection report for one completed inspection episode of a foreign commercial seagoing vessel in a UK port or qualifying anchorage. |
| excluded_products | Separate rectification, release, appeal or enforcement, private vetting, flag and class surveys, commercial testing, transport, ship repair, and unrelated rescue or border action. |
| representative_product | First statutory UK MCA port State control inspection report provided to the vessel master. |
| production_route | Recorded case assignment, authorised boarding and checks, report compilation and first provision. |
| market_state | Statutory public water-transport regulation supplied under the applicable UK port State control regime. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | First statutory UK MCA port State control inspection report provided to the master. |
| How much | 1 item |
| How well | Report completed under the applicable rules and recorded as provided to the master. The record identifies the case, vessel, port call, completed scope, result and applicable initial actions. |
| How long or cycle | From assignment and preparation of the identifiable inspection case through first provision of its completed report. |
| reference_flow_link | first_psc_report |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | First issued UK MCA port State control inspection report |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | competent authority and port jurisdiction; vessel IMO number and foreign commercial status; authority case identifier and distinct port call; applicable statutory instrument and procedure versions; inspection stages and dockside or anchorage access; evidence and date of first report provision to the master; outcome and any required initial notification; observation window and case status with physical coverage of contributing resource pools |

Declare each qualifier in the dataset metadata or an equivalent case record. Protect non-public operational details while retaining auditable case keys.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| episode_count | reference product | Completed statutory report count | item | Deduplicate by authority case ID, vessel IMO number and port call. Confirm completion and first provision using cp_issue. Count one report through all initial stages, regardless of deficiency count, copy count or recorded outcome. An amended copy, revisit or release adds no output. A new eligible episode needs its own evidenced inspection and first provision. |
| physical_basis | non-reference exchanges | Physical quantity specific to the exchange | row unit | Preserve measured units and denominators at the leg, case, pool and lifetime scales. Match transport data to energy, vehicle distance or passenger distance as appropriate. Gross tonnage, duration, detained days and report pages do not define the output count. |
| cohort_scope | site and supplier inventory | Completed issue count and physical exposure per pool | item and original driver unit | Define a dated closed case cohort with traceable activity. Divide attributable exchanges once by its confirmed first-report count. Preserve unfinished and zero-output cases in the workload and reconcile their resource disposition. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The competent authority assigns or starts preparation for one identifiable PSC inspection of the eligible vessel and port call. |
| starting_condition_role | Opens the case workload and first attributable preparation activity before an officer reaches the vessel. |
| product_classification_scope | Statutory public regulation of a foreign commercial vessel in water transport. |
| recursive_input_rule | Match internal inspection work records once across processes. Represent a service incorporating the same activities once through a matching supplier inventory or its constituent exchanges. |
| upstream_dataset_requirement | Match travel and boarding modes, facility utilities, data services, field and report materials, relevant capital and waste treatment to actual technology, location, time and covered stages. |
| disclosure | State first-provision evidence, rule version, port and access route, completed inspection and initial reporting stages, physical and organisational coverage, and unresolved gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| public_case_gate | inspection assignment and boarding | Include case preparation, actual officer access, on-board checks and relevant specialist support undertaken for the competent authority, then report preparation and first provision. Increased inspection detail before the same first report remains part of one episode. Vessel particulars and observed defects inform scope and outcome. | unsd-cpc-3-2025, mca-msn1832-2021, uk-psc-si-2026, mca-mgn711-2026 |
| first_report_gate | case records and notices | Count the first report supplied to the master. Include authority case entry and initial notification work performed within the inspection and report episode. A notice accompanying the report adds no output. Separate later notifications, releases, appeals and corrections. A statutory requirement or public detention summary does not establish first provision for an individual study case. | uk-psc-si-2011-reg7, mca-msn1832-2021, mca-despina-k-2024, paris-mou-detention-june-2024, uk-psc-si-2026, imo-psc-2025 |
| ship_increment | actual request for a demonstrated check | Include an incremental, measured case-specific exchange only when the authority or operator record ties it to the completed inspection. Distinguish electricity from on-board generation fuel and linked direct emissions. Exclude routine propulsion and hotel load, repair, operator correction, release checks and detention delays. | mca-msn1832-2021, mca-mgn711-2026, eu-pef-2021 |
| resource_gate | office, field and supplier support | Include actual duty travel, officer and commissioned specialist resources, physical case and report media, and the attributable share of premises, equipment and systems including relevant capital and end-of-life stages. Reconcile overlapping scopes and use a physical driver for shared use. | mca-accounts-2024-25, mca-mgn711-2026, eu-pef-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| case_preparation | Inspection assignment and preparation | required | A traceable MCA PSC case enters the study workload | Link port call, responsible authority, recorded planned scope and preparation resources | One linked assignment record for a progressing episode |
| field_work | Arrival, boarding and field inspection | required | Actual attendance in the same intended first-report episode | Collect actual duty travel and attributable field tasks and route findings to first reporting | One field findings record for a completed inspection |
| first_report | Compilation and first provision | required | Eligible inspection completed and first report formally provided | Compile one statutory report and match the first master handoff | One first issued report for a qualifying episode |
| shared_support | Administration and equipment support | required | Documented MCA, facilities and contracted provider resource scopes | Apportion shared workload and relevant physical assets across actual uses without duplicating direct charges | Attributable physical resource inventory per first supplied report |

Match internal case transfers by case ID and stage without purchasing a duplicate record. Each card is a distinct potential exchange. Include conditional rows only when evidenced. Represent any other material observed route, carrier, emissions, consumable or waste as its own measured or properly estimated exchange. Report observed absence separately from missing data. Document time and destination for a trip return directly caused by the first inspection even where the report was handed over before the officer returned.

### Process: Inspection assignment and preparation (`case_preparation`)

#### Outputs

##### Product flows

###### PSC inspection assignment record (`scheduled_case`)

Link the assigned inspection scope and port call to one case record. Match this transfer to field work, including cases stopped before completion, with no external product profile for internal records.

- Selected flow: PSC inspection assignment record
- Flow property / unit: Count / item
- Amount rule: Attributable recorded or calculated quantity from `cp_case` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_case`
- Sources: `mca-msn1832-2021`, `uk-psc-si-2026`

### Process: Arrival, boarding and field inspection (`field_work`)

#### Inputs

##### Product flows

###### PSC inspection assignment record (`scheduled_case_input`)

Match the single assignment record from the preparation stage and keep one lineage through any change in inspection depth.

- Selected flow: PSC inspection assignment record
- Flow property / unit: Count / item
- Amount rule: Attributable recorded or calculated quantity from `cp_case` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_case`
- Sources: `mca-msn1832-2021`, `uk-psc-si-2026`

###### Passenger transport by petrol passenger car (`inspect_car_leg`)

Use only for purchased passenger transport of this mode and compatible occupancy. Include actual attributable outward and return legs. Represent a directly operated vehicle fleet by its measured operation and assets or a matching vehicle-distance profile once.

- Selected flow: Passenger transport by petrol passenger car
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Attributable recorded or calculated quantity from `cp_legs` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_legs`
- Sources: `mca-accounts-2024-25`, `eu-pef-2021`

###### Passenger transport by intercity rail (`inspect_rail_leg`)

Use where an officer or commissioned specialist travels to the port by this mode. Match actual distance, route technology and reporting scope.

- Selected flow: Passenger transport by intercity rail
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Attributable recorded or calculated quantity from `cp_legs` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_legs`
- Sources: `mca-accounts-2024-25`, `eu-pef-2021`

###### Chartered passenger transfer by diesel harbour launch (`boarding_launch`)

Use only for actual launch trips supported by case and operator records. Match whole-vessel distance, included vessel operations and any shared deadhead. Never infer a launch from the visit location alone.

- Selected flow: Chartered passenger transfer by diesel harbour launch
- Flow property / unit: Vessel distance / vehicle-km
- Amount rule: Attributable recorded or calculated quantity from `cp_legs` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_legs`
- Sources: `mca-mgn711-2026`, `eu-pef-2021`

###### Disposable nitrile examination glove (`inspector_glove`)

Use actual case issues and measured or documented mass if this glove is used. Allocate opening and retained stock separately from use.

- Selected flow: Disposable nitrile examination glove
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded or calculated quantity from `cp_field` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_field`
- Sources: `eu-pef-2021`

###### Grid electricity delivered through shore connection (`test_shore_grid`)

Use only a separately metered incremental purchased supply for an actual inspection check. Subtract routine port-stay draw using a matched baseline. When power instead comes from the ship's generation, account for the relevant measured fuel and emissions.

- Selected flow: Grid electricity delivered through shore connection
- Flow property / unit: Energy / kWh
- Amount rule: Attributable recorded or calculated quantity from `cp_field` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_field`
- Sources: `mca-mgn711-2026`, `eu-pef-2021`
- Range: Matched test increment as measured gross load share
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: For the incremental shore-powered PSC test, divide the attributable positive draw above routine baseline by positive gross metered grid draw. Both must cover the same feeder, port-stay conditions and switching window, and routine baseline must be independently supported and nonnegative. Reconcile any other simultaneous use or meter uncertainty before computing the split. Use actual separately metered consumption if the baseline cannot be matched.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Marine gas oil (`test_generator_mgo`)

Use only documented incremental combustion of this fuel for an actual inspection check when separately measured and not included through a supplier profile. Track the matching source activity for combustion outputs.

- Selected flow: Marine gas oil
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded or calculated quantity from `cp_field` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_field`
- Sources: `mca-mgn711-2026`, `eu-pef-2021`
- Range: Matched generator fuel increment share
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: Use only if the mass of the documented grade drawn by the same generator over the test interval is positive and both baseline and other coincident fuel uses are measured or substantiated for that same generator duty. Divide attributable test fuel mass by gross consumed mass. Close output and tank balance with corrections for returns and transfer. A fuel delivery receipt alone cannot establish the test share.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

#### Outputs

##### Product flows

###### Completed PSC field findings record (`completed_field_record`)

Pass the case's actual inspection stages and evidence to first reporting. Completion of field work alone adds no service output.

- Selected flow: Completed PSC field findings record
- Flow property / unit: Count / item
- Amount rule: Attributable recorded or calculated quantity from `cp_field` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_field`
- Sources: `mca-msn1832-2021`, `mca-mgn711-2026`

##### Waste flows

###### Discarded nitrile examination glove (`discarded_inspector_glove`)

Account for actual waste generated by the included task, with the documented destination and treatment. Distinguish the waste from items remaining in service inventory.

- Selected flow: Discarded nitrile examination glove
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded or calculated quantity from `cp_field` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_field`
- Sources: `eu-pef-2021`
- Range: Provisional dry inspection glove mass
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.002
  - Upper: 0.012
  - Unit: kg/item
  - Basis: For a dry disposable inspection glove used during PSC work, assume 2–12 g for one conventional unlined disposable nitrile glove, excluding bag and tare. Multiply by observed discarded count. Use actual mass for contaminated, wet, lined or thicker stock and determine the authorized route from the waste record.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

##### Elementary flows

###### Fossil carbon dioxide to air (`test_fossil_co2`)

Record direct fossil carbon dioxide from separately modelled incremental onboard combustion once, using the specific measured activity and a documented fuel-specific relationship or direct data. Do not add the same release if embedded in a purchased complete test profile. When the release compartment is documented more specifically, use a verified flow for that compartment. Check the separately modelled activity for other material combustion emissions and account for each in a distinct exchange or in the complete process that covers it. Apply the named fossil CO₂ exchange for direct release to non-long-term air with no evidenced finer receiving compartment. Confirm the fuel fossil carbon share separately for a blend.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded or calculated quantity from `cp_field` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_field`
- Sources: `mca-mgn711-2026`, `eu-pef-2021`
- Range: IPCC fossil CO₂ factor uncertainty
  - Range role: Uncertainty range (`uncertainty_range`)
  - Lower: 72600
  - Upper: 74800
  - Unit: kg/TJ
  - Basis: Per TJ of attributed marine gas oil matching the gas/diesel oil class at net calorific value for attributed onboard combustion in the water-borne navigation inventory, IPCC Energy Table 3.5.2. Multiply by the documented fossil-fuel energy and keep all non-fossil contributions separate. Use direct measurements or a better matched fuel-specific factor where available.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-2006`

### Process: Compilation and first provision (`first_report`)

#### Inputs

##### Product flows

###### Completed PSC field findings record (`field_record_input`)

Match the findings to the actual visit and the first report. This internal flow carries no second attributed inventory.

- Selected flow: Completed PSC field findings record
- Flow property / unit: Count / item
- Amount rule: Attributable recorded or calculated quantity from `cp_field` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_field`
- Sources: `mca-msn1832-2021`, `mca-mgn711-2026`

###### Uncoated office printing paper (`first_report_paper`)

Record the attributable paper actually consumed. Weigh the consumed stock or use the physical sheet count, the area of each stock format and its grammage. Count the sheets used for the delivered report and other in-scope copies and reconcile print waste separately by destination. Use the specified at-plant product for matching uncoated copy stock. Verify the grade and model delivery beyond the plant once. Track other stock separately by its actual grade.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded or calculated quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `eu-pef-2021`, `mca-accounts-2024-25`
- Range: Provisional dry A4 sheet mass
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00436
  - Upper: 0.00624
  - Unit: kg/sheet
  - Basis: For PSC report stock only where the actual stock is dry uncoated A4 (210 × 297 mm) and provisional grammage is 70–100 g/m². Multiply by the attributable physical sheet count or evidenced whole-sheet equivalents of cuttings. Weigh actual net mass or use purchase specifications for other sizes and grades. Exclude sheets still stored, delivered or sent to a different waste route from discarded counts.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Black printer toner (`printer_toner`)

Where printing occurs, use measured or reconciled toner use in the documented print pool. Exclude toner already included in a purchased print profile.

- Selected flow: Black printer toner
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded or calculated quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `eu-pef-2021`

#### Outputs

##### Product flows

###### First issued UK MCA port State control inspection report (`first_psc_report`)

This is the completed report provided for the first time to the master, supported by an issue or handoff record. The report can be supplied on paper or through an evidenced allowed digital route.

- Selected flow: First issued UK MCA port State control inspection report
- Flow property / unit: Count / item
- Amount rule: 1 item
- Value mode: Fixed reference (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_issue`
- Sources: `uk-psc-si-2011-reg7`, `uk-psc-si-2026`

##### Waste flows

###### Discarded uncoated office printing paper (`discarded_report_paper`)

Use attributable actual waste from printing or file handling, including spoiled print sheets, with the observed treatment route. Record a waste sheet once in the waste balance. Paper delivered to the master stays with the service output.

- Selected flow: Discarded uncoated office printing paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded or calculated quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `mca-accounts-2024-25`, `eu-pef-2021`
- Range: Provisional dry A4 sheet mass
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00436
  - Upper: 0.00624
  - Unit: kg/sheet
  - Basis: For spoiled PSC report prints only where the actual stock is dry uncoated A4 (210 × 297 mm) and provisional grammage is 70–100 g/m². Multiply by the attributable physical sheet count or evidenced whole-sheet equivalents of cuttings. Weigh actual net mass or use purchase specifications for other sizes and grades. Exclude sheets still stored, delivered or sent to a different waste route from discarded counts.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

### Process: Administration and equipment support (`shared_support`)

#### Inputs

##### Product flows

###### Grid electricity (`psc_office_grid`)

Submeter or apportion electricity by matched end use for case preparation, report drafting and delivery. Remove electricity already counted by a separate site or digital service provider.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable recorded or calculated quantity from `cp_office` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office`
- Sources: `mca-accounts-2024-25`, `eu-pef-2021`
- Range: Allocated residual share of a matched electricity meter
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Use for MCA case preparation and reporting office circuits. Divide the assigned residual kWh by positive independently metered parent kWh after subtracting every directly assigned kWh on those same circuits and intervals. Reconcile assigned uses plus idle or unassigned residual to the parent within metering uncertainty. When a bundled supplier profile already covers a load inside the parent meter, deduct its matched submeter quantity once. Otherwise confirm that the supplier load is outside the meter boundary.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Delivered district heat (`psc_office_heat`)

Use delivered heat only where observed and distinguish it from authority fuel combustion or electricity already in the site profile. Subdivide or allocate by matched occupancy and thermal service area.

- Selected flow: Delivered district heat
- Flow property / unit: Energy / MJ
- Amount rule: Attributable recorded or calculated quantity from `cp_office` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office`
- Sources: `mca-accounts-2024-25`, `eu-pef-2021`
- Range: Matched thermal supply subdivision
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: MJ/MJ
  - Basis: Divide assigned residual heat delivered to the MCA estate within the same subscribed thermal system by positive residual metered supply after subtracting direct assignments at the same meter and over the same delivery period. Check closure among non-inspection office occupants and separately assigned heat, the case cohort and any unassigned residual. Keep separately supplied heat, boiler fuel and electricity in their respective pools.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Potable mains water (`psc_office_water`)

Use office water only where room, site and period coverage match the case use. Shipboard baseline water remains outside the service.

- Selected flow: Potable mains water
- Flow property / unit: Volume / m³
- Amount rule: Attributable recorded or calculated quantity from `cp_office` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office`
- Sources: `mca-accounts-2024-25`, `eu-pef-2021`
- Range: Provisional washroom draw per observed visit
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.0045
  - Upper: 0.012
  - Unit: m³/visit
  - Basis: For observed uses of a conventional plumbed washroom in the MCA case office, away from shipboard use, assume one 4–9 L flush plus one 0.5–3 L handwash. Multiply by attributed fixture-use counts. Measure actual flush and basin draw and account for clean-up, drinking and other loads separately.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Hosted virtual compute service (`psc_records_computing`)

Measure in-scope PSC record preparation and report computing with provider logs. For a physical data-centre electricity inventory, apply it instead of the overlapping compute service profile.

- Selected flow: Hosted virtual compute service
- Flow property / unit: Compute use / vCPU·h
- Amount rule: Attributable recorded or calculated quantity from `cp_digital` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: `mca-msn1832-2021`, `imo-psc-2025`, `eu-pef-2021`
- Range: Same-provider compute billing reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: vCPU·h/(vCPU·h)
  - Basis: For a documented PSC preparation or report workload, divide attributable provider-reported vCPU·h by the positive total vCPU·h reported for the same account, metric and complete billing interval. Independently trace job identifiers, reruns and other billed workloads. A provisioned reservation, cluster core-hour or differently normalized provider metric requires a separate ledger. Count a bundled hosting profile once.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Fixed data network transmission service (`psc_report_transfer`)

Record the virtual document transfer in qualifying report production and delivery if measured. Use network coverage once where hosting already includes part of the transfer.

- Selected flow: Fixed data network transmission service
- Flow property / unit: Data transfer / GB
- Amount rule: Attributable recorded or calculated quantity from `cp_digital` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: `imo-psc-2025`, `eu-pef-2021`

###### Field tablet computer (`psc_field_tablet`)

Allocate documented manufacture and applicable maintenance of an actually deployed device over measured or supported lifetime use. Keep separate charging only if not already counted.

- Selected flow: Field tablet computer
- Flow property / unit: Count / item
- Amount rule: Attributable recorded or calculated quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `eu-pef-2021`

###### Constructed administrative office floor area (`psc_office_building`)

Record attributable relevant office space over its supported life and occupancy. Exclude port and vessel structures which only host baseline activity, and remove overlapping landlord coverage.

- Selected flow: Constructed administrative office floor area
- Flow property / unit: Area / m²
- Amount rule: Attributable recorded or calculated quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `mca-accounts-2024-25`, `eu-pef-2021`

#### Outputs

##### Waste flows

###### Sanitary wastewater sent to municipal treatment (`psc_office_wastewater`)

Use matched measured wastewater or a documented water balance adjusted for separately identified consumptive losses. Include only authority office activity in the matched pool. Use the listed exchange for untreated municipal wastewater at the receiving plant inlet, where that volume and the office discharge can be reconciled. Verify the receiving route, attribute the inlet quantity to the office and count conveyance and treatment once.

- Selected flow: Untreated municipal wastewater influent `41eb8873-6852-40fe-8b5d-b792fe4d4754`
- Flow property / unit: Volume / m³
- Amount rule: Attributable recorded or calculated quantity from `cp_office` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office`
- Sources: `eu-pef-2021`
- Range: Matched single-outlet sanitary water balance
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: m³/m³
  - Basis: For MCA administrative site, separate from port and shipboard systems, divide measured sewer flow by positive total liquid input plus documented net storage depletion. Match site, time, physical allocation scope and volumetric conditions. Include all contributing mains and other liquid inputs, and reconcile other outlets, losses and metering uncertainty. At a treatment inlet use only the reconciled site-attributable volume. If the balance cannot close, use individual discharge records.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Discarded field tablet computer (`retired_field_tablet`)

Reconcile retirement records for MCA field tablets with receiving records for the same asset ID or traceable cohort of matching devices. Distinguish discarded equipment from units still in use, transferred for continued use or accepted for reuse. Use this count-based exchange only where the verified receiving treatment measures matching devices and treatment scope per item. For mass-native treatment, use a matching kg waste exchange. Use the net received kg on the receiver’s scale ticket for the same device or cohort. If the ticket records gross mass, subtract packaging and container tare. Account separately for removed accessories or components sent to a different treatment, deducting their mass from this exchange only if it was included in the received weight. A documented prospective scenario may estimate net kg using a mass specification for the matching configuration and handover scope. Label the result as estimated. Apply the existing lifetime-use driver once to the matching treatment burden. Model the treatment separately only when the acquisition or asset profile excludes it. Record the exchange as unresolved if the receiving route, unit or quantity lacks evidence.

- Selected flow: Discarded field tablet computer
- Flow property / unit: Count / item
- Amount rule: Use verified discarded items for matched per-device treatment. Apply the existing lifetime driver and report per reference flow. For mass-native treatment, link the corresponding kg waste exchange using net received mass of the same device or cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `mca-accounts-2024-25`, `eu-pef-2021`
- Range: Per-device treatment handover reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: item/item
  - Basis: Use only when the receiver measures matching MCA field tablets and treatment scope per item. Divide attributable item-equivalents by the positive discarded item count accepted by the receiver for the same asset ID or cohort. Use the existing lifetime-use driver and reconcile other uses and the residual. Exclude equipment still in use, transferred for continued use or accepted for reuse from the discarded count. Reconcile mass-native treatment on net received kg for the matched device or cohort.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| split_before_share | shared port run, field visit or multi-purpose inspection | Subdivide independently measured activities and distinct services first. Retain the genuine user set for each unsplit pool, including other inspections and administration, separate revisits and external users where they share the pool. Apply an evidenced causal driver. Without one, disclose the unassigned resource and data gap. | eu-pef-2021, mca-accounts-2024-25 |
| shared_leg | inspector duty travel and transfer | Reconstruct actual segmented outward and return movements, occupancy and the actual uses of each shared leg. Record a dedicated purchased movement once. Use a matching passenger or vehicle basis, assigning deadhead when it is included in the supplier scope. A vehicle-distance record does not get multiplied by passenger count. If one run serves other cases or a separate revisit, retain those users in the same compatible driver. | eu-pef-2021, mca-accounts-2024-25 |
| common_work | premises, field kit and reporting systems | Allocate pool quantity Q by Q × x / X where x is the case use and X is total compatible use on the same provider, time and unit basis. Use metered end use, device time, relevant occupied-space time or substantiated resource-specific workload. Include incomplete and ineligible users before applying output eligibility. Identify shared idle use explicitly and reconcile all assigned and unassigned shares to Q. | eu-pef-2021, mca-accounts-2024-25 |
| lifetime_use | reusable office and field assets | Attribute manufacture, maintenance and end of life using documented compatible use across the same asset life. Include relevant case time, other uses, replacement, retirement and unassigned capacity in the asset reconciliation. Keep operation separately only if absent from the capital inventory. | eu-pef-2021 |
| case_balance | closed cohort, unfinished and failed cases | Track each started inspection. Keep case work pending until resolved under the same lineage. Record abandoned non-output work separately and include its attributable workload in a closed cohort only if it belongs to that population and has not been included elsewhere. Where no eligible report is issued, report physical quantities and leave the per-report result undefined. Do not shift work to an unrelated port window or the next issued report for the vessel. | eu-pef-2021, mca-msn1832-2021, uk-psc-si-2026 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_case | case_preparation | Case lineage and schedule | Authority workload ledger | authority ID, case ID, IMO, port call, dates, scope, first workflow event and disposition | Link assignment, boarding or cancellation and disposition without using a cancelled episode as output. Separate shared preparation branches and retain uncompleted work in the linked cohort. | item by case record | Each assigned or prepared case and change | Assignment through cohort reconciliation | Competent MCA team and commissioned support | per reference flow | Traceable authority ledger and case stage crosswalk |
| cp_field | field_work | Actual boarding and field exchanges | Visit, issue and test records | case, actual visit, access mode, stage, staff time, issued materials, carrier, metered quantity, baseline, recovered or disposed mass | Match reports to actual work and use specific materials and test data only when supported. Estimate no test quantity from a defect. Disclose undocumented test or equipment activity and quantify only evidenced incremental operation. | row's physical unit | Each actual visit, material issue and check | Actual field stage to first report | Authority field team, specialist and attributable ship test boundary | per reference flow | Tagged work logs, calibration, stock and waste manifests or documented applicability |
| cp_legs | field_work | Travel and boarding movements | Trip and provider activity log | date, start and end, mode, vehicle or passenger distance, occupancy, round trip, case stops, deadhead, other users, driver | Reconstruct every relevant actual leg. Use measured fleet fuel and assets or a matched purchased transport profile, with shared journeys apportioned by documented compatible driver and all users. Keep out-of-gate revisit legs and tracking of their shares separate. | vehicle-km, passenger-km or actual fuel unit | Each actual leg | Assignment through first report, including attributable trip return | Authority and contracted routes | per reference flow | Route and itinerary, invoices and provider boundary with matched units |
| cp_issue | first_report | Original statutory report and first provision | Authority report and issue register | case, report issue ID and version, stage closure, master provision event and date, channel, outcome, associated initial notifications | Match actual completion and authority evidence for first provision. Treat revisions, duplicates, correction, future reopening, release and appeals as separate statuses without adding the same first product again. | item | Each draft status, issue and change | Report preparation to the first provision gate with subsequent status tracked separately | Competent report office and actual delivery channel | per reference flow | Authoritative signed or issued report and equivalent proof of provision such as the case handoff log |
| cp_media | first_report | Physical report and paper waste | Print and material reconciliation | case or print pool, copy count, stock format and sheet area, grammage, weighed mass or physical sheet counts, simplex/duplex settings and pages per side when reconstructing sheets, waste sheets or waste mass, toner use, delivery channel and destinations | Use weighing, a verified physical sheet count, or a reconstruction from the print record. Reconcile opening stock and receipts with closing stock, delivered and retained sheets, and recorded waste. Keep paper supplied to the master in the report inventory and out of the authority waste count. | kg | Each issue or defined meter period | Report preparation to first supply | Authority printing site and purchased print scope | per reference flow | Print records, stock, mass evidence and waste destination |
| cp_office | shared_support | Administrative site energy and water use | Meter and occupancy reconciliation | period, meter and site IDs, carrier, totals, use coverage, driver and unit, users, landlord coverage and residuals | Use direct meters where available. Otherwise use case-correlated occupied area and time or equipment metering as physically applicable, retaining all users and any residual. Separately account for observed wastewater and actual additional facility carriers. | kWh, MJ or m³ | Meter, invoice and occupancy period | Matched case-stage period and resource pool | Authority or landlord sites and suppliers | per reference flow | Disaggregated bills and meters, compatible pool use ledger and occupancy records |
| cp_digital | shared_support | Case record and report distribution systems | System and supplier resource log | system workload, case ID, job and transfer time, assigned computer processing and network data, shared use, boundary and equipment profile | Identify use through first provision and separate subsequent storage and correction. Partition local compute, hosting and network supply using matching units and actual supplier boundaries. | vCPU·h or GB | Each recorded work job or metered resource period | Case preparation to first provision | Authority PSC system and documented supplier components | per reference flow | Provider activity or direct meter, system records and deduplication crosswalk |
| cp_assets | shared_support | Reusable equipment and premises | Asset lifecycle and retirement ledger | equipment or property ID, asset unit, commissioning, maintenance, retirement, case use, full-life use, other beneficiaries and treatment, device- or cohort-level retirement and discard count, continued use, reuse or transfer, receiver and treatment scope, native treatment unit, scale ticket and tare, separately treated accessories or components, and scenario mass specification | Reconcile eligible and all other lifetime drivers for each asset and ancillary scope. Match capital and retirement flows to documented coverage. Charge operational energy or retirement separately only if not already included. Match the asset or cohort to receiving evidence and distinguish discard from transfer or reuse. Verify the receiver’s unit. For mass-native treatment obtain net received kg. Deduct tare when deriving net kg from gross weight. Adjust for separately treated accessories or components only if their mass was included in the received weight. In a documented prospective scenario, use a mass specification of matching configuration and handover scope and identify the estimate. Apply the existing life driver once and check acquisition or capital coverage. Track unsupported routes, units or quantities as unresolved. | item or m², or net received kg for matching mass-native treatment | Each use period, maintenance and retirement | Asset lifetime and linked first-report cohort | Authority and commissioned provider physical equipment and premises | per reference flow | Register, premises coverage, supported lifetime and actual disposal evidence, matching receiver ticket and native unit, net and tare weights or matched device mass specification for the documented scenario |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| report_dedup | first_psc_report | Count one distinct completed eligible episode with a record of first report provision. Copies and later corrections add zero. | cp_case, cp_issue | Eligible report count N | uk-psc-si-2011-reg7, uk-psc-si-2026 |
| physical_share | shared physical resource pool | Allocate by Q × x / X per matching unit, provider and window after subdivision. Reconcile assigned and unassigned quantities. | cp_field, cp_legs, cp_office, cp_digital | Attributable physical exchanges by case | eu-pef-2021 |
| equipment_share | capital and asset waste | Multiply the asset life cycle inventory or distinct asset count by the eligible fraction of documented lifetime use. Reconcile separate use-phase and disposal stages. | cp_assets | Allocated capital and end-of-life quantities | eu-pef-2021 |
| print_paper_mass | first_report_paper, discarded_report_paper | Use directly weighed mass when supported by the print and stock records. Otherwise calculate mass in kg by stock format as the physical sheet count multiplied by single-sheet area in m² and grammage in g/m², divided by 1,000. If only document page counts are available, reconstruct the physical sheet count from job-level copy counts, single- or double-sided settings, pages imposed per side, and any blank or inserted pages and partial sheets. Track spoiled and test sheets separately by format and disposition, and include consumed waste sheets once in input stock. Exclude stock returned unused. If the required print settings, counts or weighings are unavailable, disclose the gap. | cp_media | Attributable kg of printing paper consumed and kg sent to waste treatment, separately |  |
| material_reconcile | owned field and report materials | Reconcile beginning stock and receipts to end stock plus uses and recorded disposal by material, using the separate paper mass results for use and waste. Distinguish report paper transferred to the master from discarded paper and reusable kit still in service. Represent overlapping supplier materials and waste once. | cp_media, cp_field, cp_assets | Reconciled material quantities per cohort | eu-pef-2021, mca-accounts-2024-25 |
| completed_case_basis | non-reference exchanges | Sum direct and nonoverlapping allocated quantities by exchange for the eligible service cohort. Reconcile incomplete and excluded shares before dividing once by positive N. | cp_case, cp_issue, physical_share, equipment_share, material_reconcile | One inventory quantity per reference flow | eu-pef-2021, uk-psc-si-2026 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| case_provenance | each counted report | Verify case, actual visit, inspection stages and first provision. Identify the applicable date and procedure and disclose evidence coverage. | Authority inspection file, delivery log or equivalent authoritative issue record available for study review. |
| variation | portfolio or comparative result | Stratify by port access, inspection depth and outcome. Disclose staffing, case mix, procedure version, report channel and pooled field trips. Record ship type and findings as attributes and justify any pooling of unlike cases. | Case-stage records, route and entity links and actual activity data. |
| attributable_increment | actual ship-side check | Require a case task record and measured difference from baseline operations. Record carrier, meter and supplier boundary. A reported deficiency or detention supplies no stream amount. | Time-matched task record and baseline and measured records, or a disjoint provider process inventory. |
| shared_trace | premises, suppliers and assets | Document period, geography, coverage and overlapping service inventories. Agency-wide resources require a physical split supported by case and beneficiary records. | Matched meters, supplier data, trip logs, device and occupancy logs and reconciled pools. |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| valid_output | reference flow | Both language reference definitions and the output row represent 1 item of the first report provided in the same qualifying case. Require case first-provision evidence. Public summaries, release and deficiency totals provide no substitute. | uk-psc-si-2011-reg7, mca-despina-k-2024, paris-mou-detention-june-2024, uk-psc-si-2026 |
| validate_transfers | case transfers and physical activities | Reconcile the same case record across processes. Require a traceable provider, correct port, stage, unit and evidence for each physical activity. Separate observed absence from missing data and avoid overlap between authority, supplier and ship records. | eu-pef-2021, mca-mgn711-2026 |
| validate_pools | allocation and data usability | Require compatible driver and resource scopes, full users before attribution and no zero divisor. Resolve product and inventory identities before validated dataset use. Disclose material exclusions and align method, access route, inspection depth and outcome mix before comparison. | eu-pef-2021, mca-accounts-2024-25 |
| validate_print_stock | first_report_paper, discarded_report_paper | Verify measured mass or reconstruction from actual physical sheets by stock format. Reject page counts treated as sheet counts without job evidence. Check delivered, retained and discarded quantities against paper consumed, with spoilage and supplier scope reconciled. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Inventory of one evidenced inspection completion and first statutory report provision. |
| allowed_use | Matching administrative service portfolio or aligned port, access, inspection and outcome comparisons. |
| excluded_use | Vessel voyage, terminal handling, repair, post-inspection enforcement or detention-length footprint, general CPC 91134 average, or prediction of a regulatory outcome. |
| required_metadata | Section 3 qualifiers plus inventory scopes, source dates, conversions and allocation drivers. |
| required_quality_disclosure | Report handoff evidence, cohort and cut-off dates, exclusions, coverage and uncertainty. Agency totals supply no case factor. |
| update_trigger | Changes to reporting requirements, boarding or report delivery, case mix, supplier boundary or accounting basis. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-2025 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | UNSD CPC 3.0 explanatory notes p. 492. Confirms water-transport government operational regulation. |
| uk-psc-si-2011-reg7 | standard | https://www.legislation.gov.uk/uksi/2011/2601/regulation/7/2024-06-07/data.xml | S.I. 2011/2601 regulation 7 as at 7 June 2024. Report on completion and provision to the master. |
| mca-msn1832-2021 | official_guidance | https://www.gov.uk/government/publications/msn-1832-m-amendment-1-the-merchant-shipping-port-state-control-regulations-2011/msn-1832-m-amendment-1-the-merchant-shipping-port-state-control-regulations-2011 | Historical MCA notice §§6, 9.1, 9.4 and 12.1–12.3. Inspection scope, report handoff and separate corrective follow-up. |
| mca-despina-k-2024 | official_guidance | https://www.gov.uk/government/news/foreign-flagged-ships-detained-in-the-uk-during-june-2024-under-paris-mou | 15 July 2024 MCA notice, DESPINA K. Actual findings and distinct detention and release dates. |
| paris-mou-detention-june-2024 | official_guidance | https://parismou.org/download/2024-06-detention-lists/ | Paris MoU June 2024 THETIS detention list, PDF pp. 2 and 8. Confirmation derived from authority reporting, without providing the delivered report. |
| uk-psc-si-2026 | standard | https://www.legislation.gov.uk/uksi/2026/563/pdfs/uksi_20260563_en.pdf | As-made S.I. 2026/563 regulations 4 and 6–12, and Schedule 1. Application, inspection, copy provided to master, separate rectification. In force from 23 June 2026. |
| mca-mgn711-2026 | official_guidance | https://assets.publishing.service.gov.uk/media/6a608e1eb00f3323bf1a23ea/MGN_711__M__-_The_Merchant_Shipping__Port_State_Control__Regulations_2026.pdf | Final MCA notice §§3, 6, 8.5 and 11, PDF pp. 2–7. Field stages, report provision and separate revisits. |
| imo-psc-2025 | official_guidance | https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.1206%2834%29.pdf | IMO Resolution A.1206(34) §4.1 and Appendix 13. Report, original notifications and separate release notice. |
| mca-accounts-2024-25 | official_guidance | https://assets.publishing.service.gov.uk/media/6942a83f501cdd438f4cf507/mca_annual_report_and_accounts_2024_to_2025_print_ready.pdf | MCA Annual Report and Accounts 2024 to 2025, PDF p. 29 and pp. 42–46. Inspections and agency-wide resources. Does not establish an inspection factor. |
| eu-pef-2021 | method_factor | https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Commission Recommendation (EU) 2021/2279 Annex I §§4.4.3–4.5. Transport, relevant infrastructure and causal allocation based on documented physical relationships. |
| `ipcc-energy-2006` | method_factor | IPCC 2006 Guidelines for National Greenhouse Gas Inventories, Volume 2 Energy, Table 3.5.2. [Preserved full-volume copy](https://beta.ghg.inergy.vn/upload/others/2025/03/27/Vol%202%20-%20IPCC%202006%20-%20Energy%20-%20B%E1%BA%A3n%20%C4%91%E1%BA%A7y%20%C4%91%E1%BB%A7-ed024a64-eec2-4c39-a541-15fe744889cd.pdf) | CO₂ factor uncertainty for matched fuel and combustion categories on a net calorific value basis. |
