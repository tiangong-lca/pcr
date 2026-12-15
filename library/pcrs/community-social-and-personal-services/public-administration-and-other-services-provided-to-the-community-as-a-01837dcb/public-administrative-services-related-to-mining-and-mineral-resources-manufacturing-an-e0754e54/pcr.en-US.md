---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-mining-and-mineral-resources-manufacturing-an-e0754e54
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# First ordinary occupation permit for a new domestic apartment block in Hong Kong

## 1. Scope and Applicability

This PCR covers the Hong Kong Buildings Department (BD), acting for the Building Authority (BA), first issuing the ordinary occupation permit under Buildings Ordinance (Cap. 123) section 21(2)(a) for one complete new domestic apartment block. Start at the authority’s first receipt of the formal BA13 application in the same case lineage. End when the authorized permit is first made available to the applicant or authorized recipient by a documented channel. Ancillary residents’ facilities or parking can be in the same statutory permit when the block is approved as domestic without a separately licensed non-domestic component.

The September 2026 BD Monthly Digest identifies HK45/2026/OP at 28 Bonham Road under Domestic in Table 5.6, one completed 27-storey apartment block with residents’ recreational facilities. The floor-area and unit-size columns describe the related building. The table establishes an issued OP with one identifier for the recorded block. A study must separately confirm the authorized document’s whole-block scope, first ordinary issue in the lineage, initial availability, actual application and inspection pathway. The November 2026 revision of APP-78 describes a later process and cannot establish historical steps or timings for the September case.

Exclude BA12 whole-building or partial temporary occupation permits, partial approvals, extensions or alterations, non-domestic or composite developments, grouped multi-block authorizations that cannot be resolved as independently issued ordinary single-block permits, replacement copies, duplicate notices, and actual occupation or residential handover. The BA13 completion certification accompanies the application as applicant evidence. The statutory service comprises the authority’s review, statutory coordination and first issue, with directly attributable administrative operations. A deemed grant under section 21(7) with no documented actual ordinary permit issue is outside this count. A previous temporary permit does not by itself bar a later first ordinary permit. Trace the two outputs and resources separately under section 21(4).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-mining-and-mineral-resources-manufacturing-an-e0754e54 |
| classification_refs | CPC 3.0 91133 Public administrative services related to mining and mineral resources, manufacturing and construction (narrower scope) |
| covered_products | First ordinary BA occupation permit for one complete new domestic apartment block in Hong Kong |
| excluded_products | BA12 or temporary or partial occupation, reissued document, conversion or extension, non-domestic or inseparable multiple-block authorizations, physical construction or fit-out, FS 172 production, private completion certification |
| representative_product | One authenticated ordinary full-block occupation permit at its first documented availability |
| production_route | Formal BA13 receipt, completion evidence review and statutory liaison, OP inspection and evidence closure, sign-off and first release |
| market_state | Completed public building-control service |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the first statutory ordinary authorization to occupy one newly completed domestic apartment block, with eligibility, approved scope and relevant review verified by BD |
| How much | One independently authorized, first made-available ordinary permit for that one block |
| How well | Document BA13 and the applicable legal edition, approved whole-block identity, required completion and statutory evidence, closure of inspection findings, authorized permit and initial availability |
| How long or cycle | First official BA13 receipt in the linked case through authorized initial availability, including regulator corrections, resubmissions and repeat inspections while the initial qualifying lineage continues |
| reference_flow_link | `issued_occupation_permit` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | First-issued ordinary domestic apartment-block occupation permit |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | BA issuing office and applicable ordinance and practice editions; stable BA13 lineage and first formal receipt; new domestic one-block approved scope; ordinary whole-block permit and issued identifier; evidence and time of first authorized availability; observed issue channel; statutory liaison and actual inspection or repeat-inspection status; separate temporary or concurrent outputs and prerequisites; completion-cohort period and declared authority/site/supplier boundaries |

Declare all qualifiers in dataset metadata, process notes, the reference flow comment or an equivalent field. Missing qualifiers leave the reference flow definition incomplete.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| first_permit_count | reference output | Number of completed independent ordinary permits | item | Count the first eligible whole-block ordinary permit once by legal identity, case lineage and authorized release. Multiple housing units, floors, permits for different purposes, attached conditions or plans, administrative records, duplicate notices and replacement copies do not add ordinary reference outputs. Verify a distinct ordinary one-block authorization before counting any grouped or split development. |
| document_and_site_basis | case evidence and field inspection | Version and scope linkage, observed extent | original record and physical units | Record approved plan and completion record revisions, case and block linkage, visit scope, inspection findings and their closure. Measured physical work relates to the permitting team and actual in-boundary host support. Floor area, floors, units and statutory elapsed days describe case context and do not establish per-case resources. |
| physical_quantities | source flow and circulation records | Exchange-specific physical unit | row unit | Keep resource quantities in measured source units through attribution, conversions and a common completion cohort. Specify metering point, exchange technology and covered stage. Account for electricity source, delivered charge and losses disjointly. Keep material flow balances and lifetime utilization shares distinct. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | BD’s first official receipt of a formal BA13 application in an identifiable new domestic single-block case lineage. Link earlier submitted evidence consumed by the formal review. |
| starting_condition_role | Starts attributable BA13 case activity. Trace supporting information previously lodged so that authority review within the gate is counted once. |
| product_classification_scope | Public administration of building standards through issuing an occupation certificate is expressly within CPC 3.0 91133. Housing programme administration (91123), fuel administration (91132) and physical construction are distinct scopes. |
| recursive_input_rule | Trace BA13 and plan evidence through BD intake, statutory check, inspection closeout and approval without building a second market supply for internal records. Cover directly attributable commissioned authority work by either a compatible provider dataset or underlying quantities with disjoint stages. |
| upstream_dataset_requirement | Model demand-side office electricity, charge and fuel, transport, intake and inspection devices, hosting, media, treatment, relevant manufacture and maintenance on compatible upstream boundaries. Prerequisite information and independent authority outputs need explicit coverage so no underlying work is duplicated. |
| disclosure | Document statutory permission, edition and observed workflow, block/cohort, BA13 lineage and evidence reuse, applicable consultation and site activity, eligible decision scopes and first release, office and provider boundaries, residuals and all shared or lifetime drivers. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| statutory_dependencies | BA13 review and statutory coordination | Include BD review of completion certificates, approved and record plans and case-specific schedules, and qualified verification of applicable statutory prerequisites, communications and decision readiness. Record the Fire Services Certificate FS 172 when applicable. Independently issued FS 172 and its underlying Fire Services Department inspections and tests are a separate service. Include BD review and shared liaison only once. Independently supplied private completion certification, compliance testing and unrelated permits remain outside the regulator’s service. Document BD’s review of applicable water connections or access, lift installation/protection or geotechnical evidence separately where section 21(6) and the issued scope call for them. The actual building supply or installation and the separately issued authority certificate remain outside. | hk-buildings-cap123, bd-new-building, bd-app78-2026, hk-fsd-approval |
| field_work | actual permit inspection, reinspection and support | Include actual BD-directed scheduling, regulator travel, examination of completed work, site audit measurements, recorded deficiencies, review of documentary or photographic closure and reinspection as needed. Include only evidenced incremental site access or demonstration requested for the statutory visit, with separately measured electricity, materials or other physical exchanges. Exclude contractor defect rectification and remediation, general commissioning, construction plant or electricity, erection or removal of scaffolds, and delivery of the physical development. | bd-new-building, bd-app78-2026, eu-pef-2021 |
| pre_gate_evidence | advance submissions and optional comprehensive inspection | Use the BA13 receipt as the gate. Include regulator review after receipt of relevant advance material, including records from any critical-stage comprehensive inspection. Earlier plan approvals, construction oversight and facilitation are outside the ordinary gate. Where an earlier regulator task is demonstrably a substituted portion of this same distinct OP assessment and its physical activity is separable, attribute it once as prior-stage decision support and disclose its date, evidence, allocation and impact. Otherwise record the earlier evidence as a dependency only. | bd-app78-2026, eu-pef-2021 |
| release_and_support | approval, first delivery and supporting systems | Include permit decision authorization, immediate registry entry required for issue, first authenticated transmission or access, first dispatch or collection handling, and linked case-working provider supply. Separate permit application from actual delivery channel. Stop at first authorized availability. Keep later public records lookup, certified copies, retention after release, tenant handover, and authority enforcement outside. Treat shared agency and site loads with distinct user and producer boundaries. | hk-buildings-cap123, bd-ba12-ba13, bd-app78-2026, bd-environment-2025, itu-l1410-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| ba13_intake | BA13 case registration and completion-document check | required | One linked formal BA13 application for an eligible new domestic apartment block | Identify application and approved block, verify the received submission and acquire missing or advance material | One linked validated BA13 dossier |
| op_review | Technical review, statutory liaison and joint OP inspection | required | All eligible cases with actual inspection and reinspection route recorded | Check statutory evidence, inspect approved work, review follow-up and certify readiness for decision | One assessed OP case record with findings closed or dispositioned |
| op_issue | Authority sign-off and first available ordinary permit | required | Positive ordinary permit covering the single approved domestic block | Authorize and link the operative permit to first delivery evidence | One issued ordinary permit |
| op_support | Case travel, physical site support, office and provider operations | required | Observed resources attributable to the authority's qualifying activities | Reconcile travel, charger, office, site, IT and capital loads, excluding matched supplies already booked directly | Reconciled physical quantities per first ordinary permit |

Match the two internal record handovers on the same case lineage. Count each physical exchange once across direct and support stages. Apply the conditional cards to supported observed activities. Add individual atomic physical rows with the applicable unit, protocol, provider stage and evidence whenever the actual route includes other material flows. This includes any procured travel or postal transport, office water, other site material, alternate vehicle fuel, dedicated capital asset, emission or waste. Document absent activity and evidence gaps.

### Process: BA13 case registration and completion-document check (`ba13_intake`)

#### Outputs

##### Product flows

###### Validated BA13 occupation permit dossier (`validated_ba13`)

The retained BA13 application, operative plan references and submitted completion evidence form one identified package handed to the regulator’s review team.

- Selected flow: Validated BA13 occupation permit dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_intake` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_intake`
- Sources: `bd-ba12-ba13`, `bd-app78-2026`
- Range: Validated BA13 handoff record reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: item/item
  - Basis: Divide the number of distinct operative BA13 dossier keys delivered to the regulator review team by the positive gross count of recorded complete handoff events in the same queue. Verify that each unique key has one qualifying initial handoff. Attachments belong to the operative dossier, and repeated transfers of that same dossier add events but no unique output. Log incomplete submissions separately.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `bd-ba12-ba13`

### Process: Technical review, statutory liaison and joint OP inspection (`op_review`)

#### Inputs

##### Product flows

###### Validated BA13 occupation permit dossier (`validated_ba13_received`)

Match case, building and revision across the intake handover. Carry the linked dossier once as an internal record.

- Selected flow: Validated BA13 occupation permit dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_intake` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_intake`
- Sources: `bd-ba12-ba13`, `bd-app78-2026`

#### Outputs

##### Product flows

###### Assessed occupation permit decision dossier (`assessed_op_case`)

Record the eligible completed block, evidence checks, consultation, actual inspections and closure of relevant findings in one versioned dossier for authorization.

- Selected flow: Assessed occupation permit decision dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_review` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_review`
- Sources: `bd-app78-2026`, `hk-fsd-approval`

### Process: Authority sign-off and first available ordinary permit (`op_issue`)

#### Inputs

##### Product flows

###### Assessed occupation permit decision dossier (`assessed_op_received`)

Accept the assessed dossier into sign-off once and match the exact authorized scope and internal transfer.

- Selected flow: Assessed occupation permit decision dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_review` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_review`
- Sources: `bd-app78-2026`, `hk-fsd-approval`

###### A4 uncoated office paper for permit issue (`op_issue_paper`)

Measure consumed paper when printed documentation was produced for first issue. Separate A3 plan sheets and other actual media by grade and mass when material. Use the specified at-plant product for matching uncoated copy stock. Verify the grade and model delivery beyond the plant once. Track other stock separately by its actual grade.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `bd-environment-2025`, `eu-pef-2021`
- Range: Provisional dry A4 sheet mass
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00436
  - Upper: 0.00624
  - Unit: kg/sheet
  - Basis: For occupation permit print stock only where the actual stock is dry uncoated A4 (210 × 297 mm) and provisional grammage is 70–100 g/m². Multiply by the attributable physical sheet count or evidenced whole-sheet equivalents of cuttings. Weigh actual net mass or use purchase specifications for other sizes and grades. Exclude sheets still stored, delivered or sent to a different waste route from discarded counts.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Paper envelope for initial permit dispatch (`op_issue_envelope`)

Record actual envelopes dispatched for the first permit, using a measured mass or matched unit weight. Add the separate mail-transport stage when actually provided and material.

- Selected flow: Paper envelope for initial permit dispatch
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `bd-environment-2025`, `eu-pef-2021`

###### Black laser printer toner used for permit issue (`op_black_toner`)

Measure apportioned toner consumption against observed print jobs or replacement mass. Use a cartridge profile or distinct toner and container exchanges without double counting.

- Selected flow: Black laser printer toner used for permit issue
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `bd-environment-2025`, `eu-pef-2021`

#### Outputs

##### Product flows

###### First-issued ordinary domestic apartment-block occupation permit (`issued_occupation_permit`)

Document one statutory ordinary permit for the whole eligible block at first authorized availability. Attach evidence of identity, issue, eligible coverage and initial channel without transferring personal information to the public model.

- Selected flow: First-issued ordinary domestic apartment-block occupation permit
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_issue`
- Sources: `hk-buildings-cap123`, `bd-ba12-ba13`, `bd-op-case-2026-09`

##### Waste flows

###### Waste paper from permit preparation sent to recycling (`op_discarded_paper`)

Track failed or superseded in-gate prints confirmed to enter paper recycling. Account for confidential disposal through a distinct flow when used.

- Selected flow: Waste paper from permit preparation sent to recycling
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `bd-environment-2025`, `eu-pef-2021`
- Range: Provisional dry A4 sheet mass
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00436
  - Upper: 0.00624
  - Unit: kg/sheet
  - Basis: For discarded permit prints sent to recycling only where the actual stock is dry uncoated A4 (210 × 297 mm) and provisional grammage is 70–100 g/m². Multiply by the attributable physical sheet count or evidenced whole-sheet equivalents of cuttings. Weigh actual net mass or use purchase specifications for other sizes and grades. Exclude sheets still stored, delivered or sent to a different waste route from discarded counts.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

### Process: Case travel, physical site support, office and provider operations (`op_support`)

#### Inputs

##### Product flows

###### Grid electricity imported for permit office operations (`op_office_grid_power`)

Meter grid import for attributable office and equipment load. Reconcile outstations, office chargers and any provider data centres already included in the meter or dataset.

- Selected flow: Grid electricity imported for permit office operations
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity from `cp_energy` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `bd-environment-2025`, `eu-pef-2021`
- Range: Allocated residual share of a matched electricity meter
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Use for BD permit office grid imports with reconciled fleet charging and outstations. Divide the assigned residual kWh by positive independently metered parent kWh after subtracting every directly assigned kWh on those same circuits and intervals. Reconcile assigned uses plus idle or unassigned residual to the parent within metering uncertainty. When a bundled supplier profile already covers a load inside the parent meter, deduct its matched submeter quantity once. Otherwise confirm that the supplier load is outside the meter boundary.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### On-site rooftop photovoltaic electricity consumed by permit office (`op_office_rooftop_pv`)

Identify actual on-site self-consumed electricity by time and meter and use a matched photovoltaic supply profile. Exclude exported electricity from case use and partition PV infrastructure stages if already covered.

- Selected flow: On-site rooftop photovoltaic electricity consumed by permit office
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity from `cp_energy` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `bd-environment-2025`, `eu-pef-2021`
- Range: Self-consumed PV share of measured generation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Only with time-aligned inverter, export and local load records, divide attributed direct PV self-consumption by positive generation on the same AC side and over matching intervals. Reconcile exported and other uses and count conversion losses only once. Where storage shifts generation between periods, trace source and opening/closing storage before using this ratio, or keep stored PV in a separate balance.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Grid electricity used in the authority-requested site demonstration (`op_site_grid_power`)

Attribute only measured incremental electricity for an authority-requested OP visit demonstration such as running an installation for that visit. Retain the activity, duration or metered reading and a disjoint host supply boundary.

- Selected flow: Grid electricity used in the authority-requested site demonstration
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity from `cp_energy` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `bd-app78-2026`, `eu-pef-2021`
- Range: Matched test increment as measured gross load share
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: For the authority-requested permit demonstration, divide the attributable positive draw above routine baseline by positive gross metered grid draw. Both must cover the same equipment, duty, grid supply and duration, and routine baseline must be independently supported and nonnegative. Reconcile any other simultaneous use or meter uncertainty before computing the split. Use actual separately metered consumption if the baseline cannot be matched.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Grid electricity supplied to BD inspection fleet charging (`op_fleet_grid_charge`)

Assign grid-supplied charge and actual charging losses from fleet and charger records for electric vehicle legs. If the office meter includes this energy, transfer the attributed quantity from the office pool. Model demonstrated PV-sourced charging separately.

- Selected flow: Grid electricity supplied to BD inspection fleet charging
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity from `cp_route` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_route`
- Sources: `bd-environment-2025`, `eu-pef-2021`
- Range: Provisional light EV charging screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 10
  - Upper: 35
  - Unit: kWh/100 vehicle-km
  - Basis: For BD inspection EV charging, use only with a verified small or mid-size battery-electric car in ordinary moving duty. The provisional screen combines 10–28 kWh per 100 vehicle-km of battery-side demand with 0.8–0.95 session charge efficiency, rounded outward to whole kWh. Use matched grid-side measurements and actual distance, reconcile opening and closing charge and allocate real charging loss once. Track any separately measured non-grid charge.
  - Basis kind: Transport service (`transport_service`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Unleaded petrol used by an authority inspection passenger vehicle (`op_fleet_petrol`)

For an observed authority-run petrol trip trace fuel to the vehicle and route. Use separate fuel supply and tailpipe stages, or a documented transport supplier boundary disjoint from this fuel exchange. For matching unleaded motor petrol use the point-of-use fuel input. Verify supplied grade and blend, and convert recorded litres to m³ by dividing by 1,000. Verify the production and delivery coverage of the fuel supplier profile and account for direct combustion once.

- Selected flow: Petrol `1611d42e-3a3f-46ff-b994-466fa33ca65d`
- Flow property / unit: Volume / L
- Amount rule: Attributable quantity from `cp_route` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_route`
- Sources: `bd-environment-2025`, `eu-pef-2021`
- Range: Provisional conventional petrol vehicle screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 4
  - Upper: 16
  - Unit: L/100 vehicle-km
  - Basis: For the BD operated compact or mid-size conventional petrol inspection car, assume 6.25–25 vehicle-km/L for ordinary moving operation, equivalent to 4–16 L per 100 actual vehicle-km. Use matching fuel and odometer records and account for idle fuel, cold operation and deadhead in observed route totals. Apply to neither purchased transport nor electric legs.
  - Basis kind: Transport service (`transport_service`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Hosted virtual CPU service for occupation-permit case processing (`op_host_compute`)

Measure compute attributable to the actual BA13 submission, plan viewing, review and delivery system. Identify provider, facility region, machine class, operating scope, and overlapping direct office systems.

- Selected flow: Hosted virtual CPU service for occupation-permit case processing
- Flow property / unit: Compute service time / vCPU·h
- Amount rule: Attributable quantity from `cp_host` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_host`
- Sources: `bd-app78-2026`, `bd-environment-2025`, `itu-l1410-2024`

###### Hosted active block storage for the operative permit dossier (`op_host_storage`)

Track supported pre-issue capacity-time when separate from bundled compute. Long-term completed-permit storage after first availability remains outside.

- Selected flow: Hosted active block storage for the operative permit dossier
- Flow property / unit: Storage capacity-time / GB·h
- Amount rule: Attributable quantity from `cp_host` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_host`
- Sources: `bd-app78-2026`, `bd-environment-2025`, `itu-l1410-2024`

###### Tablet computer for BD site inspection (`op_field_tablet`)

Allocate the measured or evidenced life share for the tablet used to view approved plans and record inspection evidence. Keep operating electricity, repairs and waste treatment outside the manufacture stage when measured separately.

- Selected flow: Tablet computer for BD site inspection
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `bd-environment-2025`, `eu-pef-2021`, `itu-l1410-2024`
- Range: Tagged asset ledger reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: item/item
  - Basis: For the identified BD field tablet used for an actual visit, divide attributable item-equivalents by positive starting item stock of the same unit. Allocate via matched activity time per tagged tablet across its supported use life. Reconcile assigned shares, other documented uses and any residual, with each asset or treatment handover booked once. A reused unit remains in the service ledger until its verified retirement.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Office desktop computer used for occupation-permit review (`op_office_computer`)

Assign the actual office computer’s manufacturing and upkeep stages across its full-life user workload. Reconcile separately metered office and hosting electricity.

- Selected flow: Office desktop computer used for occupation-permit review
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `bd-environment-2025`, `eu-pef-2021`, `itu-l1410-2024`
- Range: Tagged asset ledger reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: item/item
  - Basis: For a tagged computer used by the occupation-permit office, divide attributable item-equivalents by positive starting item stock of the same unit. Allocate via its complete workload ledger, including other permit and non-permit work. Reconcile assigned shares, other documented uses and any residual, with each asset or treatment handover booked once. A reused unit remains in the service ledger until its verified retirement.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Battery-electric passenger car used on BD inspection duty (`op_ev_asset`)

Attribute the capital and relevant upkeep of the actual authority electric car over its total lifetime mileage. Disclose battery replacement separately if the car profile omits it, and avoid overlapping provider capital or charge.

- Selected flow: Battery-electric passenger car used on BD inspection duty
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `bd-environment-2025`, `eu-pef-2021`

###### Installed electric-vehicle charging point supporting inspection journeys (`op_charger_asset`)

Attribute the deployed charger’s asset, upkeep and relevant retirement stages across all users over its life using documented serviced charge throughput or justified equivalent load. The presence of a shared government charger does not give the study exclusive capacity.

- Selected flow: Installed electric-vehicle charging point supporting inspection journeys
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `bd-environment-2025`, `eu-pef-2021`

###### Office fit-out area supporting the building-control team (`op_office_fitout`)

Apply a distinct fit-out product and upkeep coverage only with evidence of the area, occupancies and relevant useful life. Use compatible definitions for shared installations with other departmental users.

- Selected flow: Office fit-out area supporting the building-control team
- Flow property / unit: Area / m²
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `bd-environment-2025`, `eu-pef-2021`

#### Outputs

##### Waste flows

###### Discarded inspection tablet sent to electronics treatment (`op_retired_tablet`)

Use weighed or documented tablet waste and documented treatment disposition when not covered by the tablet product dataset. Attribute mass by the same documented full-life tablet use share and track battery separation where actually performed.

- Selected flow: Discarded inspection tablet sent to electronics treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `bd-environment-2025`, `eu-pef-2021`, `itu-l1410-2024`
- Range: Tagged asset ledger reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: For a weighed BD tablet waste consignment at handover, divide apportioned waste mass by positive the independently weighed net discard mass of the same unit. Allocate via the matched full-life use balance of the same tablet. Reconcile assigned shares, other documented uses and any residual, with each asset or treatment handover booked once. A reused unit remains in the service ledger until its verified retirement.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

##### Elementary flows

###### Carbon dioxide, fossil, to air from inspection vehicle exhaust (`op_tailpipe_fossil_co2`)

Record fossil CO₂ from the attributed authority fleet fuel using compatible fuel- and technology-specific data. Keep direct exhaust outside electricity and upstream petrol supply profiles covering production alone. Add other actual material emitted constituents individually. Where the actual release environment supports a finer air compartment, use the corresponding verified fossil CO₂ exchange. Reconcile the other material combustion species to the complete combustion inventory. Apply the named fossil CO₂ exchange for direct release to non-long-term air with no evidenced finer receiving compartment. Confirm the fuel fossil carbon share separately for a blend.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_route` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_route`
- Sources: `epa-ghg-hub-2024`
- Range: IPCC fossil CO₂ factor uncertainty
  - Range role: Uncertainty range (`uncertainty_range`)
  - Lower: 67500
  - Upper: 73000
  - Unit: kg/TJ
  - Basis: Per TJ of attributed motor gasoline at net calorific value for on-road operation, IPCC Energy Table 3.2.1. Multiply by the documented fossil-fuel energy and keep all non-fossil contributions separate. Use direct measurements or a better matched fuel-specific factor where available.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-2006`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| separate_authorizations | direct work and true separate regulatory outputs | Directly assign BD staff, specific provider and incremental host work to assessed case activities. Separate ordinary permits, TOP, independent FSD and utility certification and other authorizations, including where the same staff or visit works for several offices or scopes. Use evidenced review time, itemized tests or separately metered use for genuinely common work. If an appreciable joint scope cannot be partitioned physically, withhold the study result and disclose the omitted or mixed activities. | hk-buildings-cap123, bd-app78-2026, hk-fsd-approval, eu-pef-2021 |
| case_attempts_and_non_outputs | refusals, stopped inspections, linked re-application and open cases | Count zero output for pending, withdrawn, cancelled, expired or finally refused cases and for permit deeming without actual issue. Retain their separately attributable work and shares in each all-user denominator. After refusal, determine from authority records whether correction or any fresh BA13 continues the same first ordinary permit lineage. If it does, carry the linked eligible work to first issue. An independent altered scope or final refusal with no continuation receives no issue share. Reconcile abortive scheduling, failed visits, repeat inspections and each transition once across periods. | hk-buildings-cap123, bd-app78-2026, eu-pef-2021 |
| operating_driver_partition | common BD and site operations | Use disaggregated and measured load first. Shared review and support use actual active task time where comparable. Shared visit legs use measured or recorded distances, occupant or served-stop weights and actual route purposes, including return and failed visits. For the common charging supply reconcile all departments’ delivered charge, upstream metering and losses before apportioning to eligible cases. Partition shared office base and active loads using served area/occupancy time and measured workload, and shared digital services with observed compute or capacity-time, network throughput or equivalent causal load. Retain idle and unassigned shares and avoid assigning them twice. | bd-environment-2025, eu-pef-2021, itu-l1410-2024 |
| lifetime_driver_partition | full asset service life and stage coverage | For each materially relevant vehicle, charger, tablet, computing, building-fit-out or other asset, take the case users’ fraction of all users’ physical service across its entire justified life. Use the applicable lifetime distance, charger metered throughput, effective service time or occupied area-time. Include all case and non-case work, predictive future life if evidenced, and reserved/idle capacity as applicable. Model manufacture, replacements, maintenance and retirement with allocated stage inventories, avoiding duplicates with direct energy, provider services and overlapping treatment. | bd-environment-2025, eu-pef-2021, itu-l1410-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_intake | ba13_intake | BA13 dossier linkage and handover | Authority submission and validation log | De-identified case lineage, BA13 first receipt, case and block scope, approved and record plan versions, completion evidence receipt, prerequisites and handover ID | Reconcile authority register and actual received records. Distinguish ESH material lodged earlier from formal BA13 and trace its actual reuse. Resolve correspondence, duplicate submission and separately applied TOP by lineage and output. | item | Per submission, correction and handover | First formal receipt through validated handoff | BD intake and actual processing site or supplied system | per reference flow | Timestamped records and approved block crosswalk |
| cp_review | op_review | Decision dossier, consultation and site findings | Technical and statutory coordination logs, joint inspection reports | Scope and case key, authority review and liaison minutes, approved plans, separate FS 172 when applicable, site visit work and repeat checks, deficiency/written/photographic closure, timestamps | Link technical reviewers and evidence to the complete application scope. Track independent approvals and any earlier case-specific substituted inspection. Log actual attendance, site demonstrations and response outcomes separately from physical rectification work. | item, h | Per review, visit, response and sign-off handover | BA13 receipt through decision handoff, with separately documented attributable earlier support if applicable | BD, documented statutory partners and approved case site | per reference flow | Versioned case inspection and sign-off evidence with distinct statutory certificates where relevant |
| cp_issue | op_issue | Distinct first authorized ordinary permit | Permit record and initial availability audit | Unique permit number, original permit/form type, site and complete block, parent case and attempts, actual authority issue, delivery channel, initial access/dispatch/collection proof and timing | Match signed or authenticated whole-block ordinary permit to first authorized availability. Use an actual electronic release or recorded physical issue event under the authority’s procedure. Keep refusals and pending records with zero qualifying issue, and deduplicate repeated notices. | item | Every ordinary issue and status correction | Completion cohort by first availability | Authorized BD approval and recipient release point | per reference flow | Authority decision, release record and legally identified case history |
| cp_media | op_issue | Issue print and dispatch materials; paper waste | Job logs, inventory movement and waste collection tickets | Job or permit linkage, paper grade and dimensions and unit mass, toners actually consumed, envelope count/mass, waste weight and route, completed and spoiled prints | Ascertain physical versus digital delivery from issuance evidence and reconcile purchases, stock, actual printed output and discards by material type. Use separate data for postal movement if material. | item, kg | Per job and applicable stock or waste interval | Actual case media use through first issue | BD or commissioned print/issue supplier and waste route | per reference flow | Print/mail evidence, measured weight or substantiated density, matching waste receipt |
| cp_energy | op_support | Physical electricity load and supply reconciliation | Metering register, interval readings and host demonstration use record | Meter and site, grid import, PV generation and self-use and export, timestamp and coincident loads, shared groups, site baseline and increment, coverage boundaries | Obtain attributable readings from facilities or site support. Reconcile imported, self-consumed and exported supply to measured loads and isolate documented incremental demonstration use from base operation and any independent acceptance testing. | kWh | Per interval, visit or relevant billing/meter period | Decision-gate and associated shared intervals | BD offices, metered landlord premises or specific case-host demonstration | per reference flow | Sub-meter, facility split and actor coverage, the inspection request and incremental-load evidence |
| cp_route | op_support | Duty travel, charger power, petrol and mobile emissions | Route and visit logs, fuel and charge ledger and meter map | Actual vehicle, leg distance and associated visits, riders, route, return or repeat travel, fuel L or grid charge kWh, charging meter and source, supplier coverage and compatible exhaust factor | Match completed inspection attendance and any aborted dispatch to dated route legs and transport records. Reconcile meters, trip fuel/charge, directly measured or evidenced loss and all co-users before taking the qualifying case share. Capture a distinct purchased transport route only if the authority does not separately model the same fuel and vehicle stage. | vehicle-km, passenger-km, L, kWh, kg | Every qualifying or shared dispatch leg and fuel/charge period | Actual covered trips and meter/fleet accounting intervals | BD fleet, case visit path and any actually shared charger or supplier | per reference flow | Trip and visit linkage, energy and emission conversion trace, across-department charger reconciliation |
| cp_host | op_support | Case workflow compute and storage | Service-owner work logs, telemetry and stage attestation | Workload keyed to case or queue, vCPU-hours, storage GB-hours, facilities and region, site/network or hardware and cooling scope, idle and shared workloads, cutoff and retention date | Join actual ESH or observed workflow and release activity to measured provider workload. Isolate waiting-time storage and supervisory load during the service gate, and disclose the covered host and capital boundary. Exclude later access and retention. | vCPU·h, GB·h | Per workload and provider billing interval | Through first release and reconciled shared intervals | BD systems, relevant provider and distinct delivery scope | per reference flow | Stage and geography attestation with matched case-workload ledger |
| cp_assets | op_support | Authority or provider equipment, vehicles, chargers, fit-out and end-of-life | Asset card, service and facility register, full-life driver and disposal records | Identified asset, stage inventory and use life, owned/occupied area, all users and forecast plus observed load, replacements and maintenance, staged treatment and measured retired mass | Trace acquisition and lifespan to deployment and measured case use. Use vehicle lifetime distance, full-life device use time, charger all-user lifetime delivered charge or floor area-time drivers as appropriate. Reconcile non-case use, reserved or idle capacity and stage overlaps independently of operating loads. | item, vehicle-km, kWh, m², m²·h, kg | Per installation/service/retirement and period of utilization | Complete justified useful life and corresponding served workload | Authority, case support and provider assets, distinct users and life stages | per reference flow | Asset timestamps, records of full-life actuals and projections, treatment and supplier stage statement |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| permit_cohort | qualified outputs | N = count of distinct first issued ordinary whole-block permits first made available within the completion cohort. Use one for each verified unique approval and initial issue lineage. If N = 0, report no licence intensity. | BA13 case lineage, original permit scope, first availability and deduplication record | N in item | hk-buildings-cap123, bd-ba12-ba13, bd-op-case-2026-09 |
| period_pool | shared measured physical pools | Allocate each compatible physical pool for its period by pool quantity × observed qualifying-case driver / complete user driver. Close each user balance including other authorizations, failed and open cases, genuine baseline and residual. Repeat over intervals touched by qualifying cases and transfer the linked shares to the chosen completion cohort. Segregate site generation, import, export and charger energy to maintain one physical ledger. | Measured pool quantities, coverage, linked periods, idle and other loads and physical drivers | Distinct exchange quantity attributed to the completion population | bd-environment-2025, eu-pef-2021, itu-l1410-2024 |
| case_work_bridge | cross-period case activity | For every compatible physical quantity reconcile opening linked case work + current work = work transferred to eligible completions + closed non-producing or out-of-scope work + closing linked work. Keep unrelated resources and unexplained discrepancies separate. A repeat application adds work only, unless independently evidenced as a new distinct eligible first-issue case. | Authority case status history, stage records, dated purchases/usage, first-issue lineage | Physical quantities partitioned across case outcomes and periods | hk-buildings-cap123, bd-app78-2026, eu-pef-2021 |
| meter_and_stock_conversion | energy, media and fleet physical exchanges | For conventional fleet use traced petrol volume by vehicle and leg or a compatible measured or evidenced actual fuel rate and distance. Apply the fuel- and vehicle-specific factor to attributable petrol for fossil CO₂. Reconcile charged vehicle energy and charging losses to metered input, then allocate all user and supplier load; avoid also charging electric traction energy as another import. Match media stock loss and consumption to measured or derived item mass, permit use, waste and inventory dispositions. Conversions follow exchange-specific units. | Route/fuel/meter records and factor, paper specifications, stock receipts and waste manifest | L, kWh or kg depending on the exchange | bd-environment-2025, eu-pef-2021 |
| capital_cover | lifetime allocation and unique staged coverage | For each asset stage, apply relevant measured quantity or compatible profile × study cohort driven service / all-user total lifetime driven service. Compute stage-specific user use where asset replacement or stage switches change the service denominator. Disclose any prospective life, residual and maintenance or retirement stage coverage. Use the same documented asset share for a separately inventoried waste stage. | Full-life observed and documented projected use, asset stage datasets and waste records | Attributable item fractions, area, maintenance or treatment quantity | bd-environment-2025, eu-pef-2021, itu-l1410-2024 |
| normalize_atomic | individual non-overlapping inventory exchanges | Quantity per reference flow = (dedicated case quantity + shared cohort quantity + relevant allocated asset stage quantity) / N for each exchange. Combine only compatible components of the same exchange. Declare the single reference output as one item. Balance matched intake and assessed dossiers as internal transfers. | Completion-cohort work ledger, disjoint physical and lifetime quantities, valid output count | Atomic exchange units per first ordinary occupation permit | eu-pef-2021, itu-l1410-2024 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_actual_receipt | authority issue and exact permit scope | Use a linked original permit or authoritative authenticated record and contemporaneous delivery evidence when specifying the studied cohort. A monthly digest or site address alone cannot establish first availability, premises scope or an application route. | Audit of BA13 lineage, issuer, original permit and first recipient availability |
| quality_site_and_liaison | actual authority work and independently produced prerequisites | Collect versioned plans and contemporaneous staff, consultation and visit records. Separate actual incremental site work and FSD or another authority’s independent activity, baseline building tests, commissioning and remedial construction. Record conditional earlier support and reinspection as observed evidence. | Visit/liaison audit, issue file, authority and contractor role evidence and matched case dates |
| quality_allocation_and_supply | electricity, mobility, systems, consumables and capital | Retain actual technology, time, meter identity and geography. Reconcile co-users, split provider coverage and record all useful-life drivers, material stages and physical office/site boundaries. Do not use departmental energy, paper or per-staff intensities or statutory processing time as raw case inventory. | Fuel, power, travel, supplier, site and asset ledger with matching stage records |
| quality_missing | conditional flow and factor gaps | Distinguish an evidenced unavailable pathway and zero measured consumption from missing evidence. Record unresolved flow identity and coverage gaps. Assess material uncertainties, including shared travel, chargers, capital life and ESH workload or case mix, and disclose effects and limitations. | Data quality register, life assumptions and sensitivity and residual reconciliations |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_output | first ordinary whole-block permit | Require a competent BD/BA actual ordinary issue and first availability, BA13 linked receipt, one eligible whole domestic block and one original permit. Reject table-based assumptions, multiple outputs for flats, mere passage of a statutory period, temporary or partial cases, and copies as a qualifying issued output. | hk-buildings-cap123, bd-ba12-ba13, bd-op-case-2026-09 |
| validate_path_and_cutoff | technical assessment and authorization path | Confirm matched internal dossier handovers, required statutory evidence, actual OP inspections and rechecks, scope of each issued decision, first availability and applicable protocol version. Inspect separate FS 172, building-agent and other authorization stages. Disclose and prove any earlier substitution and separate physical activity exclusions. | hk-buildings-cap123, bd-new-building, bd-app78-2026, hk-fsd-approval |
| validate_inventory_balance | physical resources and matched coverage | Check each row, direction, physical measure, coverage and dataset stage. Reconcile media stock and waste, vehicle/site fuel and electricity, solar and charge accounting, supplier/BD separation and direct emissions. Withhold results for material unsupported cases or inconsistent shared meter/asset denominators. | bd-environment-2025, eu-pef-2021, itu-l1410-2024 |
| validate_full_cohort | attribution and useful life | Verify zero qualifying output of excluded or pending branches, reuse of linked BA13 correction work exactly once, complete cross-period balances and full-life shares of user loads and stages. Require measured or documented driver bases for cross-office chargers, offices and shared site inspections. Report exclusions and incomplete shares. | bd-app78-2026, bd-environment-2025, eu-pef-2021, itu-l1410-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset representing the authority’s regulatory administration from formal BA13 receipt through first documented availability of a distinct ordinary occupation permit for one newly built domestic block |
| downstream_use | Link one qualifying permit administration service in a downstream building or project LCA, or use the same service in a standalone study. Match the authority, BA13 route, domestic block scope and first documented availability gate. |
| allowed_use | Verified BA13-to-first ordinary availability with separately identifiable public administrative work, measured resources and an independently confirmed complete domestic block |
| excluded_use | Other construction services, official or private completion tests as standalone products, building operation, inspection after first issue, all CPC 91133 and use of 28 Bonham Road document facts as environmental defaults |
| required_metadata | Authority, case and approved block, ordinance and actual workflow version, BA13 link and original ordinary permit, first availability and issue channel, actual consultation and site work, cohort, supplier and shared resource measures |
| required_quality_disclosure | Exclusions, conditional and historical evidence limits, missing flow links, shared stage and life coverage, reconciliation and uncertainty |
| update_trigger | Changes in governing law, BA13/temporary route, inspections or authority delivery, or materially new site, IT, travel or other allocation evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 490–492. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | CPC 91133 explicitly covers public building standards administration and issuing occupation certificates. Neighboring administrative subclass and construction scope distinctions. |
| hk-buildings-cap123 | official_guidance | Hong Kong Department of Justice, Buildings Ordinance (Cap. 123), 1 March 2026 English chapter XML, §21(2), (4), (6)–(8). Official chapter locator https://www.elegislation.gov.hk/hk/cap123 Bulk archive https://resource.data.one.gov.hk/doj/data/hkel_c_leg_cap_1_cap_300_en.zip (ZIP SHA-256 `c58bd196a222e02656bef36686e4bf01a5124ebf94633b2f1a50fda4ff5e7d48`). Unchanged member `cap_123_en_c\cap_123_20260301000000_en_c.xml` (member SHA-256 `f5f297444f92b43adfaba3accb159e954ea68a230765dc015dd82a831229272b`). | Ordinary occupation permit and separately issued temporary permit, possible deemed grant, applicable statutory requirements and distinct issuing powers. The chapter locator identifies the law, and the cited original member is separately extracted from the distribution. |
| bd-new-building | official_guidance | Buildings Department, New building works, Completion of building works. https://www.bd.gov.hk/en/building-works/new-building-works/index.html | BD control of private building development, completion certification, inspection, document review and official permit issue. |
| bd-ba12-ba13 | official_guidance | Buildings Department official forms for new building works, BA12 and BA13, 01/2021 form entries. https://www.bd.gov.hk/en/resources/forms/form_nbw.html | Form BA13 applies for an ordinary permit for the new building. Form BA12 applies for a temporary permit and may cover whole or part. Application route is not evidence of the actual issue channel. |
| bd-app78-2026 | official_guidance | Buildings Department, PNAP APP-78, Occupation of New Buildings under Section 21 of the Buildings Ordinance, November 2026 revision, §§2–9 and 11–14, PDF pp. 1–3. https://www.bd.gov.hk/doc/tc/resources/codes-and-references/practice-notes-and-circular-letters/pnap/APP/APP078.pdf | Formal BA13, advance documents and electronic filing, joint OP inspection, evidence closure, repeat applications and earlier comprehensive inspection conditions. This revision cannot prove historic case operations. |
| bd-op-case-2026-09 | official_guidance | Buildings Department Monthly Digest, September 2026, Table 5.6, PDF p. 27 (printed p. 23), HK45/2026/OP, 28 Bonham Road. https://www.bd.gov.hk/doc/en/whats-new/monthly-digests/Md202609e.pdf | One issued OP identifier for one completed domestic apartment block. The table has no original permit, first issue delivery audit or case resource inventory. |
| hk-fsd-approval | official_guidance | Fire Services Department, One-stop Coordination Office for New Fire Protection Facilities Acceptance, Application for Acceptance Inspection of Fire Service Installation and Equipment and FS 172. https://www.hkfsd.gov.hk/eng/fire_protection/offa/ | Separately supplied FSD acceptance inspection and FS 172, with receipt, validation or liaison by BD modeled only where part of the eligible OP decision. |
| bd-environment-2025 | official_guidance | Buildings Department Environmental Report 2025, printed pp. 17–18, 21–25 and 27. https://www.bd.gov.hk/doc/en/resources/codes-and-references/notices-and-reports/env_reports/EnvironmentalReport2025e.pdf | Department office energy, self-consumed solar power, public-service fleet, chargers shared across building users, hosted/cloud and site device activities, consumables and waste. Department values are not per-permit ranges or technology defaults. |
| eu-pef-2021 | official_guidance | European Commission Recommendation (EU) 2021/2279, corrected Annex I, §§3.2.1, 4.4.3–4.4.4 and 4.5. https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Functional and reference units, transport and capital relevance and causal attribution. Retain local physical data. |
| itu-l1410-2024 | standard | ITU-T Recommendation L.1410 (11/2024), §§7.2.3.5 and 7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Hosted platforms and network/server allocation, provider boundary and prevention of stage double counting. No service quantity defaults. |
| epa-ghg-hub-2024 | method_factor | [U.S. EPA Emission Factors for Greenhouse Gas Inventories, 5 June 2024](https://www.epa.gov/system/files/documents/2024-02/ghg-emission-factors-hub-2024.pdf) | Table 2 illustrates direct mobile CO₂ per fuel unit, and Tables 3–5 distinguish other combustion gases. Select a factor for the actual jurisdiction, fuel blend, equipment and period. Report fossil CO₂ by mass and retain the underlying source and conversions. |
| `ipcc-energy-2006` | method_factor | IPCC 2006 Guidelines for National Greenhouse Gas Inventories, Volume 2 Energy, Table 3.2.1. [Preserved full-volume copy](https://beta.ghg.inergy.vn/upload/others/2025/03/27/Vol%202%20-%20IPCC%202006%20-%20Energy%20-%20B%E1%BA%A3n%20%C4%91%E1%BA%A7y%20%C4%91%E1%BB%A7-ed024a64-eec2-4c39-a541-15fe744889cd.pdf) | CO₂ factor uncertainty for matched fuel and combustion categories on a net calorific value basis. |
