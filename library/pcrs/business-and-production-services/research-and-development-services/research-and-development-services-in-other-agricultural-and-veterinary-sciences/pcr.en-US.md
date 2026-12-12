---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-other-agricultural-and-veterinary-sciences
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Comparative environmental research on agricultural fertilizer substitution

## 1. Scope and Applicability

This PCR covers an original comparative environmental research service on a stated agricultural fertilizer substitution question, using previously recorded evidence. It covers the production and handoff of a versioned research study. Its central contribution is a new, documented comparison of substitution and reference scenarios under specified study conditions, including uncertainties and limits to interpretation. CPC 3.0 subclass 81159 includes research on fertilizers and sustainable agricultural development. This PCR covers only the described research route. [Source: `unsd-cpc-fertilizer-research-2025`]

Wageningen UR Livestock Research completed Report 480 in May 2011 as a distinct environmental assessment within the mineral concentrates pilot. The report's foreword identifies data contributors and an interim report reviewer. The English summary and research question describe a comparison of environmental effects under substituted and reference fertilizer use, based on evidence from the pilot. The project describes separate work on monitoring, agronomic and environmental effects, user experience and economics, and the comparative life-cycle study. Wageningen's project output record lists Report 480 under BO-12.02-006-002. A related peer-reviewed paper identifies the participating Dutch ministries and agricultural industry in the funding of that project. A Dutch ministerial letter to Parliament names the exact report among the pilot research and records that Dutch pilot research was supplied to the European Commission's research centre. That record supports independent documented dissemination. The public sources establish neither final contractual signoff nor attributable operational quantities for the research team. [Sources: `wur-report-480-2011`, `wur-fertilizer-project-2011`, `devries-project-funding-2012`, `nl-parliament-pilot-report-2024`]

Require that the accepted work answers the fertilizer-specific environmental question as its own deliverable. Exclude crop or farm management research under 81152, independent process-engineering development, broader interdisciplinary programmes under 81300, and routine data checks or inventory updates that add no original research. New field or laboratory work, fertilizer production and application, material handling and practical farm recommendations fall outside this service boundary. Quantities and impacts computed for the studied scenarios are research findings. The foreground inventory instead measures the activities used to produce the study.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-other-agricultural-and-veterinary-sciences |
| classification_refs | CPC 3.0 81159, narrower than the full subclass |
| covered_products | Versioned original comparison of agricultural fertilizer substitution and reference scenarios using existing evidence, with matched recipient receipt or acceptance |
| excluded_products | Crop or farm management R&D, engineering development, inseparable mixed programmes, routine inventory verification, new trials, fertilizer production or use, and advisory recommendations |
| representative_product | One completed and independently received comparative research study of the environmental effects of a defined fertilizer substitution |
| production_route | Define and prepare evidence → conduct comparative scenario research and examine uncertainty → review, revise and hand off the identified study version |
| market_state | Completed versioned research study with documented receipt or acceptance by the intended recipient |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver one original environmental comparison for a declared agricultural fertilizer substitution question using existing evidence |
| How much | One independently received or accepted study covering the specified comparison and uncertainty analysis |
| How well | Match the delivered version to the research scope, provenance and comparison conditions, methodological review and recipient record. Obtain formal acceptance when required by the agreed scope. |
| How long or cycle | From first recorded attributable question definition or evidence preparation through handoff of the reviewed completed version and documented recipient receipt or acceptance |
| reference_flow_link | `accepted_study` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted comparative fertilizer substitution research service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Research provider and approved scope key; declared agricultural fertilizer question and reference case; version identifiers for the datasets and the analytical model and the delivered study; comparison conditions and uncertainties; data provider and reuse rights; review and recipient receipt or acceptance; resource activity period and sites; supplier coverage and allocation gaps |

Count a complete delivered study once across reports, attachments, versions and dissemination channels. A modelled scenario, product quantity, funding amount or document page is a different measure and supplies no research service count.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `study_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one study only after the scoped research, review and documented receipt or required acceptance are matched through cp_handoff. |
| `metered_energy` | preparation_electricity, modelling_electricity, delivery_electricity | Energy | kWh | Use measured electricity for actual research work. Convert a different recorded energy unit only with a traceable factor. Preserve the distinct per-study denominator. |
| `equipment_and_services` | workstation_share, hosted_computation, external_review | Number of items or time | Item(s) or h | Match lifetime use shares and defined delivered hours to equipment or supplier inventories. Computing hours require the measured resource scope and capacity. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | First attributable definition or preparation of a distinct comparative fertilizer research question using existing datasets |
| starting_condition_role | foreground_start |
| product_classification_scope | Original data-based fertilizer substitution environmental research through handoff of one independently received or accepted version |
| recursive_input_rule | Use traceable existing evidence and include the actual resources required to access, harmonize and analyse it. Model separately obtained study support once. Avoid carrying modelled production or field impacts into the research inventory. |
| upstream_dataset_requirement | Use actual geography and technology for energy and equipment and compatible activity basis and coverage for purchased computing, data access or review. Identify missing quantities and links. |
| disclosure | Research scope and comparator identity, work version, role boundaries, periods and sites, distinct study and scenario quantities, acceptance status, allocation and inventory gaps |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `boundary_fertilizer_question` | Require an independently deliverable new environmental comparison of a specific agricultural fertilizer substitution. Use existing evidence. Match the common analytical basis, provenance, comparison boundaries and uncertainty across the scenarios. Keep the agricultural research question distinct from crop or farm management, equipment design, routine verification and a blended multidisciplinary deliverable. | unsd-cpc-fertilizer-research-2025, wur-report-480-2011 |
| `boundary_previous_work` | Distinguish study authors and providers, commissioner or funder, data owners and producers, reviewer and research recipient. Include actual work to acquire, check and harmonize existing data. Separate original data-generating pilot work and parallel modules. Study access to earlier evidence does not assign the pilot's operations to this service. | wur-report-480-2011, wur-fertilizer-project-2011, devries-project-funding-2012 |
| `boundary_research_inventory` | Include attributable data preparation, computational comparison and exploration, findings documentation, research-side review and revision, and delivery activity. Keep the analytical results and scenario inputs outside the physical inventory of performing the research. Use only actual study-side resource records. | wur-report-480-2011 |
| `boundary_delivery` | End at handoff of the completed version with documented independent receipt or required acceptance. Record later dissemination and follow-on research separately. Public listing alone does not establish contractual acceptance or substitute for the scoped handoff record. | wur-fertilizer-project-2011, nl-parliament-pilot-report-2024 |

## 6. Process Inventory Structure

Screen actual workspace, computing, storage and communications loads, device manufacture, purchased support, meeting or report delivery activity, any attributable travel by actual mode and site utilities, consumables, waste and releases. Add one specific exchange per actual material activity with compatible data and units. Document verified absence, scope exclusion and missing quantities separately. Laboratory, field and fertilizer-production activities and environmental loads represented inside the comparative model remain outside the research service inventory.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| prepare | Frame the fertilizer question and prepare existing evidence | required | Existing evidence and work scope identified | foreground_production | per reference flow |
| model | Conduct original comparative environmental research | required | Research model and exploration tied to the declared comparison | foreground_production | per reference flow |
| deliver | Document, review and hand off the completed study | required | Identified completed version with matched receipt or required acceptance | foreground_production | per reference flow |

### Process: Frame the fertilizer question and prepare existing evidence (`prepare`)

#### Inputs

##### Product flows

###### Evidence preparation alternating-current electricity (`preparation_electricity`)

Account for power actually used to compile and check existing research data. Reconcile author work sites and device loads with facility meters and other project assignments.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured evidence preparation electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_prepare_power`

### Process: Conduct original comparative environmental research (`model`)

#### Inputs

##### Product flows

###### Comparative modelling alternating-current electricity (`modelling_electricity`)

Record actual electricity consumed by the research provider during local model execution and analysis. Capture shared meter allocation and distinguish hosted computation and its supplier power.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured modelling electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_model_power`

###### Research workstation manufacture share (`workstation_share`)

When a workstation is used, assign its manufacture once using attributable use across all stages and the justified lifetime use of that configuration. Account for operational electricity in the applicable stage.

- Selected flow: Desktop research workstation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable workstation manufacturing share per reference flow.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_workstation`

###### Hosted model execution (`hosted_computation`)

When used, record the delivered remote computation service for the study. Match workload hours to the documented resource configuration, utilization and provider region. Declare energy, equipment and network already included in the service to avoid duplicate accounting.

- Selected flow: Hosted computation service
- Flow property / unit: Time / h
- Amount rule: Attributable provider computing resource hours per reference flow.
- Value mode: `foreground_record`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_hosted_compute`

### Process: Document, review and hand off the completed study (`deliver`)

#### Inputs

##### Product flows

###### Reporting alternating-current electricity (`delivery_electricity`)

Account for actual electricity required for interpretation, drafting, response to review and transfer of the completed version. Reconcile overlap with earlier stage assignments from the same meter and with independently provided services.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured reporting and handoff electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_delivery_power`

###### Purchased study methods review (`external_review`)

Include a purchased methodological review only for actually delivered work attributable to the study. Recipient or publisher review that occurs independently supplies separate evidence. Do not attribute it to the provider's purchase inventory without records of procurement and scope.

- Selected flow: Comparative study methods review service
- Flow property / unit: Time / h
- Amount rule: Attributable purchased review hours per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_review`

#### Outputs

##### Product flows

###### Accepted comparative fertilizer substitution research service (`accepted_study`)

Record one completed reviewed study package when its scope, version and actual delivery link to the designated recipient's independent receipt record or the required acceptance decision. An interim review or public citation supports only its respective evidentiary role.

- Selected flow: Accepted comparative fertilizer substitution research service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_handoff`
- Sources: `wur-report-480-2011`, `nl-parliament-pilot-report-2024`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `allocation_task_direct` | Allocate measured resources directly to the research study where attributable. Separate prior data-generation and other project work. For a resource jointly used, document the other outputs and retain their shares in the total reconciliation. | ghg-product-standard-2011, wur-fertilizer-project-2011 |
| `allocation_supported_drivers` | Subdivide shared activities first and allocate residual common resources by a supported causal driver such as actual logged device use, metered computing use or documented workspace occupation. Match measured totals, total driver and study share over the same period. Reconcile supplier overlap. | ghg-product-standard-2011 |
| `allocation_study_count` | Count one accepted research service for one scoped output including associated versions. Do not assign research resources using study scenario amounts, funding, modelled savings or the wider project's costs. Keep unresolved material shares explicit. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_prepare_power` | prepare | preparation_electricity | Meter, utility and task records | Site, supply, meter, period, measured electricity, use driver and total | Reconcile attributable preparation tasks to measured or billed resource use | kWh | Each measured or billed interval | Evidence preparation period | Actual provider work locations | per reference flow | Meter or invoice, tariff scope and matched task use evidence |
| `cp_model_power` | model | modelling_electricity | Local meter and workload records | Site, supply, meter, period, kWh, scoped and total use, service overlap | Match actual local model work to measured load and partition common meter amounts | kWh | Each measured or billed interval | Actual model research period | Provider local computing scope | per reference flow | Meter or bill, activity records and compatible site electricity |
| `cp_workstation` | model | workstation_share | Asset and equipment use records | Device configuration, activity hours, attributable and lifetime usage basis | Match actual use across study stages and reconcile to supported lifetime use for the same asset | Item(s) | Each study device | Full attributable period | Verified equipment and location | per reference flow | Asset records, physical use evidence and compatible supply inventory |
| `cp_hosted_compute` | model | hosted_computation | Supplier workload and service record | Provider region and scope, capacity, actual resource hours, use and coverage | Reconcile workload records with provider computing profile and remove bundle overlaps | h | Each measured workload interval | Actual model research period | Identified supplier computing sites | per reference flow | Supplier resource records and compatible workload inventory |
| `cp_delivery_power` | deliver | delivery_electricity | Meter, bill and activity record | Work site, supply, metered period, kWh, assigned study share and total activity | Match reporting and handoff use to actual energy and reconcile other assigned meter parts | kWh | Each measured or billed interval | Reporting through confirmed handoff | Actual provider work locations | per reference flow | Bill or meter, power coverage and activity allocation evidence |
| `cp_review` | deliver | external_review | Commissioned work and delivery log | Provider role, research version, attributable hours, scope and overlap | Match completed review work to the delivered study and separate independently performed review | h | Each delivered task | Review through handoff | Purchased review provider sites | per reference flow | Redacted work evidence and compatible provider activity profile |
| `cp_handoff` | deliver | accepted_study | Approved research scope, version and handoff record | Provider, recipient and scope keys, data and model identifiers, study version, review evidence, handoff date, receipt or acceptance status | Reconcile the defined question and study with the actual completed version, review and verified recipient proof. Require formal acceptance where agreed. | Item(s) | Once per qualifying completed study | From scoped preparation through documented completion and handoff | Research provider and designated recipient records | per reference flow | Traceable scope and data roles, reviewed version, verifiable receipt or required acceptance |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_study` | accepted_study | Count one completed study when cp_handoff is satisfied. Multiple scenarios and reports representing the same study add no reference quantity. | cp_handoff | Confirmed service output in Item(s) |  |
| `attribute_research_use` | preparation_electricity, modelling_electricity, workstation_share, hosted_computation, delivery_electricity, external_review | Add separately measured activities and justified shares. For a shared resource multiply the measured whole by attributable usage divided by total corresponding usage. Use a supported device lifetime total for equipment manufacturing allocation. Divide by the accepted study count for the same scope. | cp_prepare_power, cp_model_power, cp_workstation, cp_hosted_compute, cp_delivery_power, cp_review, cp_handoff | Each exchange in its recorded physical or supplier unit per reference flow | ghg-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_research_scope` | accepted_study | Confirm a distinct fertilizer-focused question, existing evidence, actual comparison and limits, independent receipt or required acceptance. Match scope and version, preserving confidential data under controlled access. | Versioned research scope and output, assessment and receipt records |
| `quality_model_provenance` | accepted_study | Document provenance, comparator identity, model and dataset versions, scenario boundary and uncertainty within the research record. Retain the model findings separately from study resource quantities. | Dataset provenance, analytical model register, reviewed study and declared limitations |
| `quality_coverage` | all inventory rows | Confirm actual resource and supplier boundaries, applicability, geography, timing and unit. Distinguish unsupported activity from measured absence. Disclose estimates and missing upstream links. | Measurement and allocation records, supplier scope and verified unit or coverage documentation |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_narrow_scope` | Verify original comparative environmental research focused on a stated agricultural fertilizer substitution with prior data. Exclude new trials, equipment development, merged research programmes, crop-management services and routine checks as qualifying outputs. | unsd-cpc-fertilizer-research-2025, wur-report-480-2011 |
| `validate_handoff` | Check that provider, defined study, model and final version identifiers, review evidence and recipient record support one completed service. Verify acceptance where the agreement requires it. Receipt, public dissemination and contract acceptance have distinct evidence roles. | wur-fertilizer-project-2011, nl-parliament-pilot-report-2024 |
| `validate_distinct_inventory` | Verify the foreground numerator amounts are actual attributable research activities, normalized per one study. Exclude studied product quantities, scenario outcomes and whole-programme amounts. Compare common-resource allocation against traceable totals and compatible upstream inventories. | ghg-product-standard-2011 |
| `validate_completeness` | Report missing data, supplier and research boundary coverage separately from zero flows. Leave the study footprint incomplete when material attribution, quantity or upstream links are unavailable. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Unit process or linked foreground model of one completed comparative fertilizer substitution environmental research service |
| downstream_use | Inventory modelling of the delivery of a comparably scoped original research service |
| allowed_use | Equivalent research question, prior-data method, model scope, review and handoff stage with comparable research operations and supply regions |
| excluded_use | Environmental conclusions about fertilizer products, fertilizer preparation or application decisions, whole-pilot footprints, and study transfer to farm management or technology implementation |
| required_metadata | Reference qualifiers, study and provider scope, versions, recipient evidence, work period, operations and geographical coverage, shared work attribution |
| required_quality_disclosure | Provenance, data and model evidence, supplier boundaries, actual resource coverage, allocation uncertainty and unresolved completeness gaps |
| update_trigger | Changes to actual question or comparator, existing-data scope, model boundary, workflow, recipient acceptance or resource and provider evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-fertilizer-research-2025 | official_guidance | [UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=408), pp. 407–408 and 410, subclasses 81152, 81159 and 81300 | Fertilizer research and sustainable agriculture, neighboring discipline and interdisciplinary boundaries |
| wur-report-480-2011 | literature | [J. W. de Vries, P. Hoeksma and C. M. Groenestein, Wageningen UR Livestock Research Report 480, May 2011](https://edepot.wur.nl/177151#page=11), PDF p. 5 Foreword, p. 11 Summary and pp. 17–18 research context and question | Completed comparison using pilot evidence, distinct study scope, provider and contributors, interim review |
| wur-fertilizer-project-2011 | official_guidance | [Wageningen University & Research, BO-12.02-006-002, Research output](https://research.wur.nl/en/projects/onderzoek-mineralenconcentraat-bo-1202-006-002/publications/), 2011 Report 480 listing | Project link to the exact completed report and distinct other work outputs |
| devries-project-funding-2012 | literature | [J. W. de Vries, C. M. Groenestein and I. J. M. de Boer, Journal of Environmental Management (2012), DOI 10.1016/j.jenvman.2012.02.032](https://edepot.wur.nl/211021), Acknowledgements | Authors' description of Dutch ministries and agricultural industry project funding. The paper is separate from Report 480. |
| nl-parliament-pilot-report-2024 | official_guidance | [Dutch parliamentary paper 33 037 no. 534, ministerial letter dated 24 April 2024](https://zoek.officielebekendmakingen.nl/kst-33037-534.html), section Onderzoek Joint Research Centre and Bijlage entry for Report 480 | Exact independent government citation of the completed study and documented provision of pilot research. The public record does not provide a final contract signoff. |
| ghg-product-standard-2011 | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf#page=65), Ch. 9, tables 9.1–9.2 | Subdivision and causal physical resource allocation |
