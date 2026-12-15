---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-fuel-and-energy
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# First grant and provision of a Great Britain gas shipper licence

## 1. Scope and Applicability

This PCR covers Ofgem's first express grant under section 7A(2) of the Gas Act 1986 of a Great Britain gas shipper licence, through the first official provision of the granted instrument to the applicant. This is a public natural-gas licensing service within CPC 3.0 subclass 91132. The product is the first delivered licence for its documented holder and legal lineage. Gas shipping authorisation is distinct from the actual supply of gas to premises and from owning or operating a gas transport network.

A signed Ofgem notice records that EP Commodities AG was granted a gas shipper licence on 12 September 2025. Ofgem published the web notice on 16 September 2025. These records establish an actual express statutory grant and its later public notice. They do not establish that this was the holder's first licence, how or when the granted instrument was provided to the applicant, the precise assessment route or the case's resources. Use the case to document the actual formal grant and its separate public notice. Use separate licence lineage, instrument and delivery evidence before entering a particular case in a measured first-delivery count.

Ofgem's guide dated 27 February 2026 describes the later published procedure, including application completeness, risk assessment and electronic issue of the grant and licence. Apply the instrument and procedure in force for the study case. The later guide does not establish how the September 2025 case was processed. Exclude supplier and transporter licences, commodity-only trading enquiries, exemptions, transfers, renewal or replacement, changes to an existing licence, post-grant oversight and industry operations.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-fuel-and-energy |
| classification_refs | CPC 3.0 91132, narrower |
| covered_products | First express Ofgem grant of a Great Britain gas shipper licence under Gas Act 1986 section 7A(2), completed by documented official first provision of the granted instrument to the applicant. |
| excluded_products | Gas supplier and transporter licences, exemptions, refusals and unresolved applications as outputs, transfers, amendments, renewals, enforcement, gas supply or transportation operations, engineering and physical infrastructure. |
| representative_product | One first Ofgem gas shipper licence granted and officially provided to its applicant. |
| production_route | Authority case receipt and completeness assessment, applicable licence assessment, authorised positive decision and official first supply of the instrument. |
| market_state | Express statutory authority grant, first supplied in an evidenced delivery channel. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | First express Great Britain gas shipper licence granted and officially provided by Ofgem under section 7A(2). |
| How much | 1 item |
| How well | Licence and approved terms are identified, the holder and licence lineage are verified, and authority evidence documents first official provision of the complete authorised instrument. |
| How long or cycle | From Ofgem's first case-linked receipt or equivalent logged initiation for the licence application through first official provision of the express grant and instrument. |
| reference_flow_link | first_delivered_shipper_licence |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | First officially provided Ofgem gas shipper licence |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | issuing authority and Great Britain jurisdiction; gas shipper licence type and section 7A(2) rule version; case key and legal lineage with first-grant eligibility; recorded intake and applicable assessment stages; dated authorisation and first provision evidence with channel; study cohort and observed authority or supplier scopes |

Declare these qualifiers in the foreground dataset, in metadata or linked case records. Use a traceable non-personal case key in public documentation.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| delivered_licence_count | reference product | Completed first grant delivery count | item | Count one verified qualifying licence per competent authority, holder lineage and licence identifier. Link the approval and initial provision evidence using cp_grant. Do not count an application, duly-made letter, public notice, portal copy, duplicated delivery, amended licence or failed dispatch as another output. A merely authorised or published licence without recorded first provision remains outside the measured eligible output count. |
| classify_actual_route | assessment and delivery | Actual stage and exchange unit | documented stage and row unit | Preserve actual dates, assessment tier and checks from the governing case records. Measure workload and physical resource quantities separately. Regulator target processing times, statutory notice windows, fees, licence terms and gas market volumes give no administrative flow amounts. |
| period_normalization | case and supplier resources | Attributed exchange and confirmed output count | physical row unit per item | Link all relevant stages to their actual case across periods and normalize the cohort's distinct exchanges once by its positive evidenced first-delivery count. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | First documented receipt or authority initiation of a case for an identifiable applicant/entity and eligible new shipper licence lineage. |
| starting_condition_role | Links intake work, incomplete submissions and relevant resubmissions to the docket before formal acceptance or final approval without giving them reference output credit. |
| product_classification_scope | Public fuel administration for an Ofgem gas shipper licence under Gas Act 1986 section 7A(2). |
| recursive_input_rule | Match internal assessment and grant records at the appropriate gate. Model an outsourced authority task through either a matching supplier profile or its documented constituent exchanges, with one attributed inventory. |
| upstream_dataset_requirement | Match physical electricity, office utilities, relevant equipment and premises, service delivery data, actual travel and waste treatment profiles to the recorded case channel, period, authority and supplier scopes. |
| disclosure | Identify statutory basis, actual licence and lineage, initial provision record, route and stage coverage, authority or commissioned activity, case-period bridges and allocation or data gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| intake_gate | first new-licence case and duly-made review | Include case receipt, identity and type routing, completeness check, requests and decisions on acceptance and applicable authority work facilitating pre-grant notice and handling representations. Exclude applicant business planning, applicant-financed submissions and publication outside the authority supplier boundary. Keep incomplete and combined intake visible with the actual docket split. | gas-act-section-7a, gas-act-section-7b, ofgem-licence-guide-2026 |
| assessment_gate | eligibility, further review and commissioned services | Model only authority work actually performed. Evidence screening, licence-specific assessment and active review of responses before decision, including additional review or specialist input only if the record supports it. Do not infer an assessment tier, duration, financial review or inspection from the fact of grant. Physical gas assets and operational assurance belong outside this administrative process. | ofgem-licence-guide-2026, ofgem-ep-grant-2025, unsd-cpc-3-2025 |
| grant_handoff | express authorisation and first provision | Include approval, authorised version assembly and first usable provided instrument. Match a dated case-linked delivery or notified official availability record to the authorised licence. Retain failed attempts in the actual work ledger until a qualifying first provision occurs. Keep a website grant notice, public-register publication and any separate notice to affected licence holders distinct from the applicant’s first provision. Subsequent publication, ongoing supervision, enforcement and replacement licences are outside the first-delivery gate. | gas-act-section-7b, ofgem-licence-guide-2026, ofgem-ep-grant-2025, ofgem-grant-web-2025 |
| support_scope | physical and digital administrative activity | Include relevant authority and commissioned staff facilities, case systems, actual digital delivery, relevant capital and waste and any documented print or official journey. Record physical exchanges regardless of whether a contractor or landlord supplies them. Separate operating and capital coverage and actual overlaps before pooling. | ofgem-licence-guide-2026, eu-pef-2021, itu-l1410-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| case_intake | Licensing case receipt and completeness | required | Case-linked authority intake of a potentially eligible application | Identify new shipper application scope, support actual pre-grant notices and record completeness disposition | One forwarded internal intake record where supported |
| shipper_assessment | Case-specific shipper licence assessment | required | Documented assessment work, including additional stages only where actually used | Assess the applicable licence criteria and record first-grant recommendation and its verified case stages | One reviewed decision dossier for a case continuing to grant |
| grant_provision | Express grant and first official provision | required | Documented positive express grant and first provision of authorised instrument | Match authorised outcome, issue version and evidence of first recipient availability | One documented first provided gas shipper licence |
| shared_support | Licensing physical, platform and capital support | required | Traceable competent authority or commissioned support | Assign actual physical and digital supply and relevant capital by the matching beneficiary and time basis | Attributable resources per qualifying first supplied licence |

Link internal dossier transfers once using the authority case. The physical and service cards represent specific monitored exchanges and conditional routes. Expand each additional material evidenced carrier, waste or asset as a separate row. Identify which charges represent a full supplier profile and omit their duplicate constituents. Use observed presence or absence and mark unavailable physical records separately.

### Process: Licensing case receipt and completeness (`case_intake`)

#### Outputs

##### Product flows

###### Linked gas shipper licensing intake record (`case_screen_record`)

Link the recorded completeness and type decision to the continuing application. Retain stopped work in its own status records, with no separate market exchange for the internal dossier.

- Selected flow: Linked gas shipper licensing intake record
- Flow property / unit: Count / item
- Amount rule: Attributable recorded or calculated quantity from `cp_intake` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_intake`
- Sources: `gas-act-section-7b`, `ofgem-licence-guide-2026`

### Process: Case-specific shipper licence assessment (`shipper_assessment`)

#### Inputs

##### Product flows

###### Linked gas shipper licensing intake record (`assessment_case_input`)

Match the same forwarded intake record and prior case work even if more information is required. Do not create separate intake outputs for such requests.

- Selected flow: Linked gas shipper licensing intake record
- Flow property / unit: Count / item
- Amount rule: Attributable recorded or calculated quantity from `cp_intake` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_intake`
- Sources: `gas-act-section-7b`, `ofgem-licence-guide-2026`

###### Commissioned gas shipper licence case assessment report (`commissioned_analyst_report`)

Conditional separate commissioned review. Use a matching supplier inventory by actual task, or record its underlying labour-linked physical activities separately. The internal assessment record excludes a duplicate external resource charge.

- Selected flow: Commissioned gas shipper licence case assessment report
- Flow property / unit: Count / item
- Amount rule: Attributable recorded or calculated quantity from `cp_assess` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assess`
- Sources: `ofgem-licence-guide-2026`, `eu-pef-2021`

###### Passenger transport by intercity rail (`assessor_business_rail`)

Include only actual authority or commissioned case trips using this mode. Match outbound and return legs, occupancy of other beneficiary uses where relevant, and ticket or provider boundaries. Ordinary commuting is outside this exchange.

- Selected flow: Passenger transport by intercity rail
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Attributable recorded or calculated quantity from `cp_assess` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assess`
- Sources: `ofgem-accounts-2025-26`, `eu-pef-2021`

#### Outputs

##### Product flows

###### Reviewed gas shipper licence decision dossier (`completed_assessment_record`)

Link the actual final assessment to the authorised decision using the case key. The review record conveys information and no additional market inventory.

- Selected flow: Reviewed gas shipper licence decision dossier
- Flow property / unit: Count / item
- Amount rule: Attributable recorded or calculated quantity from `cp_assess` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assess`
- Sources: `ofgem-licence-guide-2026`

### Process: Express grant and first official provision (`grant_provision`)

#### Inputs

##### Product flows

###### Reviewed gas shipper licence decision dossier (`assessment_record_input`)

Match the reviewed assessment record and approved terms for the same legal lineage once. A valid technical recommendation or approval awaiting delivery is not an eligible first-provided licence.

- Selected flow: Reviewed gas shipper licence decision dossier
- Flow property / unit: Count / item
- Amount rule: Attributable recorded or calculated quantity from `cp_assess` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assess`
- Sources: `ofgem-licence-guide-2026`

###### Fixed data network transmission service (`delivery_data_network`)

Record attributable transfer for verified first provision of the decision and granted licence. Trace failed sends and repeats to their actual case burden. Remove any repeat of case-platform network supply included by the same supplier.

- Selected flow: Fixed data network transmission service
- Flow property / unit: Data volume / GB
- Amount rule: Attributable recorded or calculated quantity from `cp_digital` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: `ofgem-licence-guide-2026`, `itu-l1410-2024`

###### Uncoated office printing paper (`first_grant_paper`)

Use only for actual in-boundary print work or evidenced physical provision. Match direct mass or the actual paper format and grammage. Paper in a delivered instrument is not producer waste. Use the specified at-plant product for matching uncoated copy stock. Verify the grade and model delivery beyond the plant once. Track other stock separately by its actual grade.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded or calculated quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `ofgem-licence-guide-2026`, `eu-pef-2021`
- Range: Provisional dry A4 sheet mass
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00436
  - Upper: 0.00624
  - Unit: kg/sheet
  - Basis: For first Ofgem grant printing only where the actual stock is dry uncoated A4 (210 × 297 mm) and provisional grammage is 70–100 g/m². Multiply by the attributable physical sheet count or evidenced whole-sheet equivalents of cuttings. Weigh actual net mass or use purchase specifications for other sizes and grades. Exclude sheets still stored, delivered or sent to a different waste route from discarded counts.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Black printer toner (`licence_print_toner`)

Use observed toner on a case or print-pool basis only where this material is actually used. Remove toner covered by a printing service profile.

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

###### First officially provided Ofgem gas shipper licence (`first_delivered_shipper_licence`)

Use one completed express grant whose original instrument was first provided to the applicant. Link the recorded approval, lineage and provision record. Website notices and separate register copies do not add to this output.

- Selected flow: First officially provided Ofgem gas shipper licence
- Flow property / unit: Count / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_grant`
- Sources: `gas-act-section-7a`, `gas-act-section-7b`, `ofgem-licence-guide-2026`

##### Waste flows

###### Discarded uncoated office printing paper (`grant_print_paper_waste`)

Treat only measured paper waste from the document production pool as waste. Reconcile physical issue and document delivery separately and match the treatment destination.

- Selected flow: Discarded uncoated office printing paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded or calculated quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `eu-pef-2021`
- Range: Provisional dry A4 sheet mass
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00436
  - Upper: 0.00624
  - Unit: kg/sheet
  - Basis: For discarded grant-office prints only where the actual stock is dry uncoated A4 (210 × 297 mm) and provisional grammage is 70–100 g/m². Multiply by the attributable physical sheet count or evidenced whole-sheet equivalents of cuttings. Weigh actual net mass or use purchase specifications for other sizes and grades. Exclude sheets still stored, delivered or sent to a different waste route from discarded counts.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

### Process: Licensing physical, platform and capital support (`shared_support`)

#### Inputs

##### Product flows

###### Grid electricity (`office_grid_electricity`)

Use direct meters or an eligible occupied workplace pool with verified relevant activities. Separate facility electricity from purchased digital or landlord coverage already recorded.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable recorded or calculated quantity from `cp_workplace` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_workplace`
- Sources: `ofgem-accounts-2025-26`, `eu-pef-2021`
- Range: Allocated residual share of a matched electricity meter
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Use for occupied Ofgem workplace circuits excluding separately supplied hosting. Divide the assigned residual kWh by positive independently metered parent kWh after subtracting every directly assigned kWh on those same circuits and intervals. Reconcile assigned uses plus idle or unassigned residual to the parent within metering uncertainty. When a bundled supplier profile already covers a load inside the parent meter, deduct its matched submeter quantity once. Otherwise confirm that the supplier load is outside the meter boundary.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Delivered district heat (`office_district_heat`)

Use this carrier only if actually supplied to in-scope premises and not embedded in their matching facility service. Use actual delivered energy and a compatible heat-use basis.

- Selected flow: Delivered district heat
- Flow property / unit: Energy / MJ
- Amount rule: Attributable recorded or calculated quantity from `cp_workplace` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_workplace`
- Sources: `ofgem-accounts-2025-26`, `eu-pef-2021`
- Range: Matched thermal supply subdivision
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: MJ/MJ
  - Basis: Divide assigned residual purchased delivered heat at the Ofgem delivery meter by positive residual metered supply after subtracting direct assignments at the same meter and over the same delivery period. Check closure among other served spaces and direct assignments, the case cohort and any unassigned residual. Keep separately supplied heat, boiler fuel and electricity in their respective pools.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Potable mains water (`office_mains_water`)

Meter or physically attribute matched occupied office water only. Reconcile direct discharge, losses and any use already embodied in a supplier service.

- Selected flow: Potable mains water
- Flow property / unit: Volume / m³
- Amount rule: Attributable recorded or calculated quantity from `cp_workplace` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_workplace`
- Sources: `ofgem-accounts-2025-26`, `eu-pef-2021`
- Range: Provisional washroom draw per observed visit
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.0045
  - Upper: 0.012
  - Unit: m³/visit
  - Basis: For observed uses of a conventional plumbed washroom in the occupied Ofgem office, assume one 4–9 L flush plus one 0.5–3 L handwash. Multiply by attributed fixture-use counts. Measure actual flush and basin draw and account for clean-up, drinking and other loads separately.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Hosted virtual compute service (`case_hosted_compute`)

Use source logs for case intake, substantive review and document processing work actually served before first provision. Partition local and vendor resources and avoid duplicate counts of the hosted computing infrastructure.

- Selected flow: Hosted virtual compute service
- Flow property / unit: Compute use / vCPU·h
- Amount rule: Attributable recorded or calculated quantity from `cp_digital` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: `ofgem-licence-guide-2026`, `itu-l1410-2024`

###### Hosted case-record storage service (`case_retained_storage`)

Use actual provider storage size and bounded retention occupancy through first provision. Remove the same physical service from bundled compute, communication or separate archive modelling. Post-delivery archive is outside the gate.

- Selected flow: Hosted case-record storage service
- Flow property / unit: Data storage exposure / GB·h
- Amount rule: Attributable recorded or calculated quantity from `cp_digital` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: `ofgem-licence-guide-2026`, `itu-l1410-2024`

###### Office laptop computer (`licensing_workstation`)

Allocate relevant manufacture and maintenance to case workload over measured or justified total lifetime equipment use. Separate charging and disposal only if absent from the matched asset profile.

- Selected flow: Office laptop computer
- Flow property / unit: Count / item
- Amount rule: Attributable recorded or calculated quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `eu-pef-2021`, `itu-l1410-2024`

###### Constructed administrative office floor area (`licensing_office_area`)

Allocate relevant premises capital by documented occupancy and facility life. Gas system facilities cannot substitute for an administration site inventory.

- Selected flow: Constructed administrative office floor area
- Flow property / unit: Area / m²
- Amount rule: Attributable recorded or calculated quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ofgem-accounts-2025-26`, `eu-pef-2021`

#### Outputs

##### Waste flows

###### Sanitary wastewater sent to municipal treatment (`office_sanitary_wastewater`)

Use matched measured office wastewater or a reconciled site water balance with consumption and treatment pathways documented. Report only the retained office share. Use the listed exchange for untreated municipal wastewater at the receiving plant inlet, where that volume and the office discharge can be reconciled. Verify the receiving route, attribute the inlet quantity to the office and count conveyance and treatment once.

- Selected flow: Untreated municipal wastewater influent `41eb8873-6852-40fe-8b5d-b792fe4d4754`
- Flow property / unit: Volume / m³
- Amount rule: Attributable recorded or calculated quantity from `cp_workplace` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_workplace`
- Sources: `eu-pef-2021`
- Range: Matched single-outlet sanitary water balance
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: m³/m³
  - Basis: For Ofgem office wastewater routed to the matched receiving works, divide measured sewer flow by positive total liquid input plus documented net storage depletion. Match site, time, physical allocation scope and volumetric conditions. Include all contributing mains and other liquid inputs, and reconcile other outlets, losses and metering uncertainty. At a treatment inlet use only the reconciled site-attributable volume. If the balance cannot close, use individual discharge records.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Discarded office laptop computer (`licensing_retired_laptop`)

Reconcile retirement records for Ofgem office laptops with receiving records for the same asset ID or traceable cohort of matching devices. Distinguish discarded equipment from units still in use, transferred for continued use or accepted for reuse. Use this count-based exchange only where the verified receiving treatment measures matching devices and treatment scope per item. For mass-native treatment, use a matching kg waste exchange. Use the net received kg on the receiver’s scale ticket for the same device or cohort. If the ticket records gross mass, subtract packaging and container tare. Account separately for removed accessories or components sent to a different treatment, deducting their mass from this exchange only if it was included in the received weight. A documented prospective scenario may estimate net kg using a mass specification for the matching configuration and handover scope. Label the result as estimated. Apply the existing lifetime-use driver once to the matching treatment burden. Model the treatment separately only when the acquisition or asset profile excludes it. Record the exchange as unresolved if the receiving route, unit or quantity lacks evidence.

- Selected flow: Discarded office laptop computer
- Flow property / unit: Count / item
- Amount rule: Use verified discarded items for matched per-device treatment. Apply the existing lifetime driver and report per reference flow. For mass-native treatment, link the corresponding kg waste exchange using net received mass of the same device or cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ofgem-accounts-2025-26`, `eu-pef-2021`
- Range: Per-device treatment handover reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: item/item
  - Basis: Use only when the receiver measures matching Ofgem office laptops and treatment scope per item. Divide attributable item-equivalents by the positive discarded item count accepted by the receiver for the same asset ID or cohort. Use the existing lifetime-use driver and reconcile other uses and the residual. Exclude equipment still in use, transferred for continued use or accepted for reuse from the discarded count. Reconcile mass-native treatment on net received kg for the matched device or cohort.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| licence_scope_split | shared or combined applications | Separate distinct licence types, legally distinct grants and separately metered work by actual record before allocating. Attribute common intake or cross-supplier support to the shipper licence only on an evidenced physical workload basis, keeping all actual users. Fees, licence pages and corporate ownership confer no default weights. Where the gas shipper portion cannot be isolated, declare the limitation and do not assert an equivalent eligible inventory. | gas-act-section-7a, ofgem-licence-guide-2026, eu-pef-2021 |
| shared_physical_pool | office, case platforms, contracted assessment or dispatch | Allocate a resource total Q using Q × x / X for compatible actual case driver x and a positive total X covering all users of the same resource, period and unit. Subdivide before allocation. Include compatible use by other licence types and by refused, withdrawn, incomplete and other zero-output cases. Keep unassigned resource, idle capacity and any unsupported share visible. Reconcile the whole pool before taking the eligible share. | eu-pef-2021, itu-l1410-2024 |
| capital_and_disposal | relevant equipment and premises | Attribute actual manufacture, maintenance, replacement and end-of-life profiles over a single matching asset life. Record case or cohort use and the same compatible user measure across the full life, including shared or unassigned capacity. Operating resources and disposal may be booked separately only when omitted from the corresponding supplier or capital profile. | eu-pef-2021, itu-l1410-2024 |
| closed_cohort | different dates and non-output cases | Maintain linked opening, newly received, completed first deliveries, closed without delivery and closing open dossiers. Do not redirect direct case burden to an unrelated first delivery or to a later licence. Retain non-delivering work in a separate reconciliation and include it in a declared closed-cohort service burden only if the work belongs to that population and is not counted elsewhere. Close or carry forward work using dated evidence for the same lineage. If no eligible delivery exists, report quantities with no defined per-licence result. | ofgem-licence-guide-2026, eu-pef-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_intake | case_intake | Docket identity and intake decisions | Licensing authority workflow register | case key, licence type, holder key, lineage, receipt, status, requested updates, formal acceptance, pre-grant notice support and close dates | Tie the first case-linked work and corrections to the same authorised docket. Cross-link combined applications and unfinished or withdrawn work without counting application events as deliveries. | item by docket | Every received or updated case | First linked receipt through cohort reconciliation | Competent authority and scoped intake supplier | per reference flow | Versioned case register and channel logs |
| cp_assess | shipper_assessment | Actual case assessment stages | Work logs, supplier evidence and travel records | case, actual tier if known, activity key, staff time, commissioned task, recorded platform use, trip mode and physical unit, other uses | Identify actual screening, dedicated assessment, response and approval preparation. Split or reconcile common work across all participating cases and supplier tasks. A documented positive outcome alone does not supply workload. | case record, participant or staff time, passenger-km or provider unit | Each actual task or event | Acceptance and substantive work through approved decision | Authority assessors and actual in-scope suppliers | per reference flow | Dated activity logs, provider coverage, itineraries and authorised assessment record |
| cp_grant | grant_provision | Authorisation and first complete provision | Approved licence and authorised delivery log | case key, holder lineage, shipper licence number, issue version, approval date, first provision date, recipient channel and evidence, failed or duplicate events, publication date if observed | Cross-match the original approved instrument to the first documented successful dispatch or notified official availability. Trace failed attempts and later duplicate or public notices separately, with no additional count. | item | Each approval, delivery attempt or status change | Approval preparation through first complete provision | Authority approver and actual provision channel | per reference flow | Authorised licence and recipient-level authority delivery or availability record |
| cp_digital | shared_support | Docket computing, storage and first provision data | Platform and provider usage records | system, case, job time, processor, storage size and time, actual data transfer, lawful delivery channel, scope and shared users | Meter or document platform and provider use through first provision and allocate across all end uses. Partition issue data, general platform use and embedded transit. Do not use platform account or attachment counts as material quantities. | vCPU·h, GB·h or GB | Each task, transfer or metered period | First linked intake through first official provision | Authority platform and evidenced data providers | per reference flow | Recorded system usage, provider system boundary and partition ledger |
| cp_media | grant_provision | Conditional paper delivery and waste | Physical media ledger and print supplier data | issue ID, used printing paper format and mass, toner, beginning and closing stock, delivered material, actual waste and treatment | Trace actual use and retained or transferred material separately from disposal. Reconcile purchases and stock. For a supplier profile remove material, transport or waste that are already included. | kg | Each actual print or media period | Authorised document preparation and provision only | Authority office or qualifying supplier scope | per reference flow | Material invoices, print or weighing records and waste treatment evidence |
| cp_workplace | shared_support | Shared office and leased estate operation | Direct metering and occupancy records | provider, meter, site, period, carriers, consumption, water and sewer, activities served, compatible user driver, unused allocation and landlord coverage | Subdivide metered end uses where available. Reconcile the whole compatible activity pool before taking the eligible share. Exclude overlapping digital, venue or estate consumption. | kWh, MJ, m³ or observed carrier unit | Each physical meter or bill period | Actual resource period matched to study case stage | Occupied authority and provider sites | per reference flow | Utility and landlord statement, occupancy and compatible allocation evidence |
| cp_assets | shared_support | Relevant administrative assets | Capital and lifetime-use register | asset ID and unit, start and end of life, case use and total compatible users, maintenance and replacement, measured provider scope and treatment route, device- or cohort-level retirement and discard count, continued use, reuse or transfer, receiver and treatment scope, native treatment unit, scale ticket and tare, separately treated accessories or components, and scenario mass specification | Use only relevant administrative assets. Reconcile full-life shares of case use and other actual users. Separate operating loads and retirement from the asset profile only when not covered. Match the asset or cohort to receiving evidence and distinguish discard from transfer or reuse. Verify the receiver’s unit. For mass-native treatment obtain net received kg. Deduct tare when deriving net kg from gross weight. Adjust for separately treated accessories or components only if their mass was included in the received weight. In a documented prospective scenario, use a mass specification of matching configuration and handover scope and identify the estimate. Apply the existing life driver once and check acquisition or capital coverage. Track unsupported routes, units or quantities as unresolved. | item, m² or recorded asset unit, or net received kg for matching mass-native treatment | Use period and retirement | Full asset life linked to selected case cohorts | Authority and non-overlapping vendor or landlord assets | per reference flow | Device and estate registry, asset treatment and lifetime ledger, matching receiver ticket and native unit, net and tare weights or matched device mass specification for the documented scenario |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| unique_first_delivery | first_delivered_shipper_licence | Count one qualifying licence where the identified original grant and first official provision of that granted version are evidenced. A repeat message or later public notice adds zero. | cp_intake, cp_grant | Positive eligible count N for the normalized result | gas-act-section-7a, gas-act-section-7b, ofgem-licence-guide-2026 |
| attributed_resource | shared operating and supplier exchanges | Subdivide directly measured uses first. Allocate the remaining physical load by Q × x / X on a matching unit and time scope where X is evidenced and positive. Preserve other and unresolved shares. | cp_assess, cp_grant, cp_workplace, cp_digital | Attributed operating quantities by case | eu-pef-2021, itu-l1410-2024 |
| material_and_life | material exchanges, equipment and waste | Reconcile starting stock and receipts with ending stock, issued materials and separately documented loss or disposal. Treat paper provided to the holder as transferred material. Allocate only relevant capital stages over supported lifetime use and remove overlap with operating or disposal profiles. | cp_media, cp_assets | Reconciled materials, allocations and transfers | eu-pef-2021, itu-l1410-2024 |
| per_delivered_licence | non-reference inventory | Sum disjoint direct and allocated physical exchanges for the linked study cohort and reconcile all case states. Divide each included exchange once by positive N. | cp_intake, cp_grant, attributed_resource, material_and_life | One quantity per reference flow for each exchange | ofgem-licence-guide-2026, eu-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| separate_publication | eligible grant and chronology | Verify the legal lineage, instrument and first effective provision separately from a website publication. Document evidence for actual delivery channel and timing without publishing private application contents. | Authorised instrument and authority issue log, or equivalent case-linked evidence of actual provision. |
| actual_case_assessment | preparation and active review | Use applicable procedure and trace actual completeness, recorded scrutiny, team work, supplier support and electronic or other handling. Preserve unavailable stage records as missing. | Relevant rule edition, dated case status log, scoped work orders and processing logs. |
| compatible_resources | physical, digital and capital pools | Match resource coverage, measurement period and compatible actual users. Reconcile carrier and data bases, supplier overlaps, idle shares and capital life. Preserve documented absence separately from missing values. | Utility, physical activity, system and asset records with scope and primary measurement basis. |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_lineage | reference output | Confirm one delivered original section 7A(2) shipper licence. A public grant notice is evidence of grant, and by itself does not qualify as a first applicant delivery. Retain grant and delivery dates as separate fields. | gas-act-section-7a, gas-act-section-7b, ofgem-ep-grant-2025, ofgem-grant-web-2025, ofgem-licence-guide-2026 |
| validate_route | case stages and physical activity | Align cases to the historical procedure and correct licence family. Require traceable case-end evidence and qualifying actual process activities. Reject applicant supply, physical gas/network operation and post-grant administration from the service scope. | unsd-cpc-3-2025, ofgem-licence-guide-2026, gas-act-section-7a |
| validate_pool | inventory and comparison | Require compatible scope, complete beneficiary set, reproducible cohort attribution and nonzero documented divisors. Resolve flow identities for validated dataset use. Report all material coverage gaps separately from confirmed absence. | eu-pef-2021, itu-l1410-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Attributable administrative inventory for one first officially delivered Great Britain gas shipper licence. |
| allowed_use | Matching regulatory administrative supply or comparison with aligned licensing authority, screening route and delivery conditions. |
| excluded_use | Brand or operator assurance, eligibility predictions, physical gas supply, carriage or infrastructure footprint, or general CPC 91132 average. |
| required_metadata | Reference qualifiers, actual case scope and date, resources and boundaries, supplier coverage, study cohort and allocation basis. |
| required_quality_disclosure | Grant versus provision evidence, actual stage coverage, uncertainties, shared use, incomplete case workload and scope exclusions. |
| update_trigger | Material change to licence type, law, delivery channel, authority processing or resource and asset scope. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-2025 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | UNSD CPC 3.0 explanatory notes p. 492, government administration of fuel and natural gas. |
| gas-act-section-7a | standard | https://www.legislation.gov.uk/ukpga/1986/44/section/7A/data.xml | Gas Act 1986 section 7A(1)–(2). Separate legal bases for gas suppliers and gas shippers. |
| gas-act-section-7b | standard | https://www.legislation.gov.uk/ukpga/1986/44/section/7B/data.xml | Gas Act 1986 §§7B(1)–(3) and 7B(9)(c). Application requirements, written instrument, and separate post-grant provision to affected licence holders. |
| ofgem-ep-grant-2025 | official_guidance | https://www.ofgem.gov.uk/sites/default/files/2025-09/EP-Commodities-AG-Notice-of-grant-of-a-gas-shipper-licence.pdf | Signed Ofgem section 7B(9)(c) notice, PDF p. 1. Records the 12 September 2025 express grant to EP Commodities AG under 7A(2). |
| ofgem-grant-web-2025 | official_guidance | https://www.ofgem.gov.uk/publications/ep-commodities-ag-notice-grant-gas-shipper-licence | Ofgem public announcement page dated 16 September 2025. Public release of the grant notice, distinct from applicant provision. |
| ofgem-licence-guide-2026 | official_guidance | https://www.ofgem.gov.uk/sites/default/files/2025-06/Guidance_on_how_to_apply_for_a_gas_or_electricity_licence.pdf | Apply for a gas or electricity licence version 2.2, 27 February 2026. PDF pp. 15–19, 26–27 and 68–69. Completeness, assessment and separate issuance and publication steps. |
| ofgem-accounts-2025-26 | official_guidance | https://www.ofgem.gov.uk/sites/default/files/2026-07/Ofgem-annual-report-and-accounts-2025-to-2026.pdf | Ofgem Annual Report and Accounts 2025 to 2026, PDF pp. 37–40. Agency estate, travel and activity coverage, without case-level factors. |
| eu-pef-2021 | method_factor | https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Commission Recommendation (EU) 2021/2279 Annex I §§4.4.3–4.5. Resource-specific allocation, relevant capital stages and transport accounting principles. |
| itu-l1410-2024 | standard | https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ITU-T L.1410, edition 11/2024, §§7.2.3.5 and 7.3.3.9. ICT equipment, network and service coverage. |
