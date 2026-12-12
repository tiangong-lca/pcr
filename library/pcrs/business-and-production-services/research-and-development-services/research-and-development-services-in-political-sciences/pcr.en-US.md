---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-political-sciences
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Independent commissioned evaluation of completed electoral administration

## 1. Scope and Applicability

Use this PCR for an independent research supplier commissioned to produce an original empirical political-science evaluation of the administration of one completed election or referendum and deliver a final analytical report to the commissioning body. The study compares evidence across administering bodies or levels of administration using stated questions and criteria. It documents evidence coverage, limitations, the supplier's independence and the roles of the bodies studied. The conclusion and final report address the completed event. Study design and independently attributable observations may start earlier. The dataset describes the resource use of the research service.

The UK Electoral Commission states that it commissioned Alistair Clark and Toby S. James to independently evaluate its own role and the administration of the 2016 EU referendum, then published their report. The authors' report dated 22 August records research-only surveys and interviews with administrators, explains limitations from duplicate and joint survey submissions, and acknowledges independent observation. The University of East Anglia records 13 September 2016 as the Commission's publication date. This example establishes commissioning, performance and a delivered output. A study's signed acceptance terms, resources, travel modes and amounts require separate evidence.

CPC 3.0 subclass 81215 includes wider political-science research such as comparative government, citizenship, international relations and political theory. This PCR covers the commissioned empirical evaluation route described above. Exclude election administration and operations, campaigning and political targeting, stand-alone polling or market research, routine compliance audits, passive monitoring without original analysis, research in a different discipline and the commissioning body's own subsequent oversight report. Downstream inventory evidence must omit current voter or polling-place information and protected records.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-political-sciences |
| classification_refs | CPC 3.0 81215 Research and development services in political sciences, narrower scope |
| covered_products | Independent commissioned empirical evaluation comparing the observed administration of a completed election or referendum, with one final report delivered to the commissioning body |
| excluded_products | Election operations, campaigns, public-opinion or market polling as a separate supply, compliance or observation alone, theoretical or other political-science R&D outside the declared route, commissioning-body oversight and reuse |
| representative_product | One independently produced and delivered study evaluating the administration of one completed election or referendum |
| production_route | Document commission and protocol → obtain original research evidence → compare and substantiate findings → quality check and deliver the final report |
| market_state | Research service completed at documented delivery of the final report to the commissioning body |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply one independent commissioned empirical evaluation of electoral administration and deliver its final analytical report |
| How much | 1 completed and delivered study |
| How well | Records establish a defined commission and independent supplier, an original empirical comparison of administration across bodies or levels, stated evidence coverage and limitations, and documented delivery of the final report |
| How long or cycle | From documented authorization of study work through delivery of its final report. Record the observed event period separately from the study work period. |
| reference_flow_link | completed_evaluation |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed independent commissioned electoral administration evaluation service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Commissioning body; supplier and independence arrangements; completed event and aggregate jurisdiction; periods for commissioning / research / delivery; evaluated administrative levels; methods with evidence coverage and comparison limitations; final report identifier and evidence of delivery; provider and supplier boundary; actual activity coverage and material gaps |

The reference unit item corresponds to the Tiangong count unit `Item(s)`. One report supplied in several versions or to multiple recipients represents one qualifying study.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_study` | completed_evaluation | Number of items | item | Count one eligible study when delivery of its final report to the commissioning body is evidenced. Count each commission and linked report once. Drafts, translations, briefings, distribution copies and delivery retries do not add reference outputs. |
| `measure_electricity` | setup_electricity, field_electricity, report_electricity | Energy | kWh | Use metered electricity or integrate measured power over logged operating time and reconcile the relevant supply boundary. Convert using 1 kWh = 3.6 MJ only when a linked dataset requires MJ. |
| `measure_travel` | passenger_rail | Passenger distance | pkm | Sum the documented actual rail segment distances for each research traveller and link to the appropriate rail service. Record only travel attributable to covered research activity. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Documented authorization of an independent commissioned evaluation of electoral administration, with the research questions, intended output and event scope recorded |
| starting_condition_role | The electoral event and administrative records are the subject and evidence of research. The study's documented protocol design and independent observation may start before event completion. |
| product_classification_scope | The independent research supplier's design, research-only collection, comparative analysis, review and delivery of the final evaluation report for one completed election or referendum |
| recursive_input_rule | Reconcile study stages and research subcontractors under one study key. Represent bounded purchased research components and digital services once. Avoid including a whole evaluation dataset again for a component already counted. |
| upstream_dataset_requirement | Match electricity to actual supplies and periods, transport to actual mode and service, digital inputs to measured or supplier-documented activity and scope, and materials and wastes to actual supply and treatment records. |
| disclosure | Declare actual work dates, event period and aggregate jurisdiction, location and temporal coverage of research and supplier activity, delivery proof, treatment of equipment manufacture and shared premises, major gaps and allocation. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `sb_commission` | study_setup | Include the supplier's authorized work on the independent study protocol, comparative scope, institutional coverage and preparation of research instruments. Separate the commissioning body's policy, procurement and general oversight functions. | `electoral-commission-2016`, `clark-james-2016`, `ec-pef-2021` |
| `sb_evidence` | research_evidence | Include supplier and subcontractor work on original survey, interview or historical administrative evidence, and research-only observations where used. Include evidence processing, platform use, printing and allocable field travel where documented. Exclude production of pre-existing administrative records and resource use for running the event. For personnel performing both functions, attribute only evidenced extra research activity and document the split. | `clark-james-2016`, `ec-pef-2021` |
| `sb_completion` | analyze_deliver | Include research-side comparison, synthesis, validation, drafting, revisions and delivery. Use a delivery record or commissioning-body publication of the identifiable report as evidence of completion. Record formal contractual acceptance separately when known. Keep downstream publication operations, oversight reuse and subsequent public debate outside this research supply boundary. | `electoral-commission-2016`, `clark-james-2016`, `uea-evaluation-2016` |
| `sb_excluded` | all stages | Exclude election operations, campaigning and other activities excluded in section 1. Treat fees, grants and reimbursements as administrative or corroborating records. Collect physical exchanges from meters, measured quantities and supplier activity evidence. Use only aggregated, retrospective methodological descriptors in the inventory and published qualifiers. | `unsd-cpc3-81215`, `ec-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| study_setup | Study scope and protocol | required | From documented commissioning through setup for the independent evaluation | Scope research question, criteria and evidence collection | Work attributable to the commissioned study |
| research_evidence | Original research evidence | required | Comparative empirical evidence gathered for the study, with in-person activities conditional on actual records | Survey, interviews, review of evidence and independent research observation as applicable | Original evidence work linked to the same study |
| analyze_deliver | Comparison, synthesis and delivery | required | Through final report delivery or closure of a qualifying attempt | Compare evidence, document limits, check and deliver final report | completed_evaluation |

### Process: Study scope and protocol (`study_setup`)

#### Inputs

##### Product flows

###### Study setup electricity (`setup_electricity`)

Include metered or physically attributed electricity for protocol development, research design and related provider work.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributed setup electricity over the covered study or cohort divided by its matching positive delivery count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_setup_power`
- Sources: `ec-pef-2021`

### Process: Original research evidence (`research_evidence`)

#### Inputs

##### Product flows

###### Evidence collection electricity (`field_electricity`)

Include research-side electricity for collection and processing at research operating locations. Reconcile supply with any university, subcontractor or platform inventory.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributed evidence-stage electricity over the covered study or cohort divided by its matching positive delivery count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_field_power`
- Sources: `ec-pef-2021`

###### External hosted survey service (`hosted_survey_service`)

Include externally hosted research survey processing when used. Use processed questionnaires as a service unit only if the supplier tally and upstream dataset match the service and tally boundary. Respondent counts cited in research reports describe sample coverage.

- Selected flow: Hosted questionnaire collection service
- Flow property / unit: Number of items / item
- Amount rule: Supplier-documented processed questionnaire count attributed to research activity divided by the matching positive delivery count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_survey`
- Sources: `clark-james-2016`, `ec-pef-2021`

###### Interview voice-call service (`voice_call_service`)

Include documented telephone interview service when separately supportable. A provider inventory that already covers the relevant calls takes precedence over overlapping separately modelled service.

- Selected flow: Telephone voice-call service
- Flow property / unit: Time / min
- Amount rule: Recorded attributable call minutes divided by the matching positive delivery count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_calls`
- Sources: `clark-james-2016`, `ec-pef-2021`

###### Research passenger rail (`passenger_rail`)

Include rail only where evidenced for a research-only interview or observation journey or the physically attributable share of a mixed-purpose leg. Where another mode is evidenced, model its actual service as a distinct exchange with its compatible activity unit.

- Selected flow: Passenger rail transport service
- Flow property / unit: Passenger distance / pkm
- Amount rule: Documented research rail passenger-distance divided by the matching positive delivery count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_rail`
- Sources: `clark-james-2016`, `ec-pef-2021`

###### Office paper consumed in research (`office_paper`)

Include uncoated office paper used and supplied by the research team for its original evidence work when evidenced. Separate paper already supplied in an external printing service.

- Selected flow: Uncoated office paper
- Flow property / unit: Mass / kg
- Amount rule: Recorded attributable mass of consumed office paper divided by the matching positive delivery count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper`
- Sources: `ec-pef-2021`

#### Outputs

##### Waste flows

###### Separately collected office paper waste (`office_paper_waste`)

Include the mass of office paper waste actually sent for separate collection and link its observed treatment route. Keep paper still retained as study material outside discarded mass.

- Selected flow: Separately collected waste office paper
- Flow property / unit: Mass / kg
- Amount rule: Recorded attributable waste paper mass divided by the matching positive delivery count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste_paper`
- Sources: `ec-pef-2021`

### Process: Comparison, synthesis and delivery (`analyze_deliver`)

#### Inputs

##### Product flows

###### Analysis and delivery electricity (`report_electricity`)

Include electricity attributable to comparative analysis, quality checks, preparation and delivery of the evaluation. Reconcile shared supplier and study resources.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributed report-stage electricity over the covered study or cohort divided by its matching positive delivery count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_report_power`
- Sources: `ec-pef-2021`

#### Outputs

##### Product flows

###### Completed commissioned evaluation (`completed_evaluation`)

Count one independently supplied and delivered evaluation of one completed event.

- Selected flow: Completed independent commissioned electoral administration evaluation service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_study`
- Sources: `unsd-cpc3-81215`, `electoral-commission-2016`, `clark-james-2016`, `uea-evaluation-2016`

Record each additional material exchange by its actual physical identity, study stage and protocol. Examples include separate external printing, digital hosting and storage, direct fuel consumption and different transport modes. Track direct emissions only where they occur within the research activity and have attributable evidence. Electricity generation, transport-operator fuel and externally supplied digital infrastructure belong to their respective upstream inventories. No default resource quantity or range is supported for this service.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `alloc_subdivide` | shared premises, devices, digital and field resources | Separate and attribute measured project resources first. For an unavoidable shared resource, use a verified physically related driver, such as measured device load over logged operating time or actual dedicated route segments. Declare the driver, jointly served uses, total and assigned shares, and sensitivity. Staff hours alone are usable only where measured resource use supports that relation. | `ec-pef-2021` |
| `alloc_study` | research intermediates and mixed commissions | Count the single delivered study as sole reference output. Keep the study's interim briefings, research data assembly and review within its inventory. Physically separate a separately contracted service or deliverable where possible. Keep shared amounts with unresolved attribution visible. Neither fees, grants, the number of researchers or survey responses, nor election turnout is a physical allocation basis. | `clark-james-2016`, `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

For one study, reconcile all stages to its documented commission and delivered report. Label it as a case observation. For a representative dataset, define an intake-period cohort from the full register of eligible commissioned studies before identifying outcomes. Follow each study through delivery, closure without delivery or documented exit from the covered route. Include evidenced work on failed attempts and revisions through the applicable end event. Count failed attempts and exits as zero outputs and disclose their activity separately. Keep open entries visible and defer a representative result until reconciled. Deduplicate versions and replacement deliveries of the same report.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_study | analyze_deliver | reference output and disposition | commission, scope, issued report and delivery register | study key, commissioning and delivery evidence, provider roles and independence, event and broad jurisdiction, methods and scope, report identifier, dates and outcome | Reconcile authorization, final identifiable report and recipient delivery proof or commissioner publication, and deduplicate study and report versions. | item | each commission, disposition and delivery | from documented authorization through terminal event | independent supplier and commissioning recipient | per reference flow | verified commission, final report and completion linkage, cohort reconciliation |
| cp_setup_power | study_setup | setup electricity | meter and research activity records | supply site, measured kWh or measured device power and logged time, study share and shared meter coverage | Meter attributable electricity directly or integrate measured power by recorded state and time. Reconcile with total covered electricity. | kWh | each covered metering period | documented setup period | research-side work locations | per reference flow | site and meter records, time evidence and allocation reconciliation |
| cp_field_power | research_evidence | collection electricity | work logs and meter evidence | study key, method, location, attributable kWh or measured load and time, supplier scope | Reconcile measured or attributed electricity to evidence collection and processing activities. Remove electricity already included in purchased services. | kWh | each covered metering period | covered original research activity | research-side collection and processing sites | per reference flow | measured load and duration, site and supplier boundaries |
| cp_survey | research_evidence | hosted questionnaire processing | supplier activity statement | study service key, provider region and scope, tally and usage definition, covered period, hosting and computing included | Reconcile the documented supplier tally to the research activity and compatible supplier inventory. Keep duplicate and collaborative survey responses separate from interpretation of evidential coverage. | item | each supplier usage period | actual hosted research collection | actual provider and study tenancy | per reference flow | provider usage summary with known coverage, supply linkage and duplicate checks |
| cp_calls | research_evidence | telephone voice-call service | aggregated activity and service records | service, recorded call duration, research allocation and supplier boundary | Sum actual covered interview call minutes from aggregate research and provider records and reconcile platform bundles. | min | each covered call period | recorded interviews | attributable research voice-call service | per reference flow | aggregate call activity evidence and provider scope |
| cp_rail | research_evidence | rail passenger service | aggregated study travel logs, ticket or operator evidence | study purpose, mode, segment distance, eligible traveller count and assignment basis | Reconcile journeys to research activity and operator distance records. Separate non-research travel and overlapping bundled service. Store or disclose only aggregate journey activity for the inventory. | pkm | each attributable journey | recorded interviews and observations | actual rail supply geography | per reference flow | corroborated journeys with mode and distance evidence |
| cp_paper | research_evidence | supplied research office paper | supply, issue and mass records | paper specification, study key, issued and remaining quantity and measured mass or verified grammage and area | Weigh consumed paper or use study issue records and verified unit mass, reconciling reusable or unused stock. | kg | each issuing period | covered research evidence work | actual research paper use sites | per reference flow | weighed sample or supplier specification and issue reconciliation |
| cp_waste_paper | research_evidence | collected office paper waste | separately collected waste and routing records | measured mass, study share, collection site and treatment destination | Record weighed separately collected office paper and link actual treatment. Reconcile shared waste and stock held. | kg | each applicable collection period | waste generated by covered work through delivery or closure | research collection and treatment locations | per reference flow | weight, attribution and treatment evidence |
| cp_report_power | analyze_deliver | analysis and delivery electricity | meter and research activity records | supply site, measured kWh or measured device load and duration, report activity and allocation driver | Attribute electricity to recorded analysis, drafting, quality control and delivery. Reconcile against site and subcontractor electricity totals. | kWh | each covered metering period | preparation through report delivery or closure | research and delivery work locations | per reference flow | meter readings or device measurements and scope reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_studies | all inventory rows | For each distinct non-reference exchange, sum the evidenced quantity across the scoped study or reconciled cohort and divide once by the number of distinct qualifying delivered studies in that same scope. Require a positive denominator. A normalized reference output is one item. | cp_study, supported exchange records | exchange quantity per reference flow | `electoral-commission-2016`, `ec-pef-2021` |
| sum_passenger_distance | passenger_rail | Sum the recorded research-attributable rail distance in kilometres for each researcher who used the service. When a leg is shared with other purposes, include only the physically justified research share. | cp_rail | passenger-kilometres | `ec-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_originality | research evidence | Describe the original evidence, criteria applied consistently across administering bodies or levels, and material differences or conflicting evidence. Disclose coverage, selection and non-response limitations, overlap in responses and the limits of comparability. Use aggregated retrospective descriptions, without personal records or current operational details. | final methods section, study protocol summary, aggregate coverage review |
| dq_delivered | reference output and cohort | Reconcile study identity, commissioning, observed event, independence and final report delivery with the actual activity window. Distinguish client formal acceptance, where documented, from delivery or public release. | commissioning and delivery evidence, report metadata, cohort disposition register |
| dq_exchanges | research and suppliers | Disclose which physical exchanges are measured, attributed, absent on evidence or unresolved. State site, supplier, period, cut-offs and the effect of allocation, omitted activity and background mismatches. | meter, activity, supplier and waste records, cross-boundary reconciliation |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `vr_scope` | completed_evaluation | Verify an identifiable commission, independent research supplier, completed event, original empirical research and comparison across administrators. Confirm that the documented final analytical report was delivered to the commissioning body and that the inventory covers only the eligible research. | `unsd-cpc3-81215`, `electoral-commission-2016`, `clark-james-2016`, `uea-evaluation-2016` |
| `vr_count` | reference output and normalization | Verify the unique study key and positive delivery count under cp_study, no extra output for reports or draft versions, and matching numerator and denominator scope. Reject a normalized result without a qualifying delivery. | `electoral-commission-2016`, `ec-pef-2021` |
| `vr_resources` | all inventory rows | Verify actual exchange evidence, applicable units, compatible upstream coverage and treatment, and documented handling of failed attempts, exclusions and shared resources. Check for duplicate accounting of devices, hosting, telephone service or travel. Flag unresolved material evidence and unsupported zero or default quantities. | `ec-pef-2021` |
| `vr_disclosure` | published service data | Verify neutral aggregate descriptions and explicit limitations. Check that inventory records and metadata omit protected individual records, current operational details and campaign or targeting information. | `clark-james-2016`, `ec-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground inventory of a completed independent commissioned electoral administration evaluation service |
| downstream_use | secondary_dataset, background_dataset |
| allowed_use | Use a geographically and temporally matched study inventory for the same commissioned research route, comparable empirical coverage, delivery boundary and disclosed collection modes |
| excluded_use | Election operation or oversight inventory, campaign analysis or targeting, generic political-science services, or environmental comparisons based on vote outcomes or participants |
| required_metadata | Reference qualifiers, study delivery evidence, route and positive reported count, aggregate event and administration coverage, provider and supply geography, method mix, group and observation periods, data sources and gaps |
| required_quality_disclosure | Identify case observation or reconciled cohort, representativeness, coverage limitations and cut-offs, shared-resource drivers, supplier boundaries and unresolved identities |
| update_trigger | Material change of research route, evidence collection method, administrative coverage or delivery obligation, or materially changed fieldwork, digital or electricity supply |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-81215 | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 409, subclass 81215. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=409 | Scope of political-science R&D and the narrower empirical research route |
| electoral-commission-2016 | official_guidance | Electoral Commission, The 2016 EU Referendum, September 2016, printed p. 84 (PDF p. 86), §4.156. https://www.electoralcommission.org.uk/sites/default/files/pdf_file/2016-EU-referendum-report.pdf#page=86 | Recipient's confirmation of commission, independent supplier, original empirical methods and report publication |
| clark-james-2016 | literature | Alistair Clark and Toby S. James, An Evaluation of Electoral Administration at the EU Referendum, 22 August 2016, p. 1 n. 1, p. 4 §§6–7 and p. 5 §§8–10 and nn. 5–6. https://ueaeprints.uea.ac.uk/id/eprint/60455/1/Clark_Jame_EUREF_Final_Report.pdf | Final deliverable, comparative research scope, original evidence and response limitations, in-person observations and interview modes. No travel or resource amounts. |
| uea-evaluation-2016 | literature | University of East Anglia Research Portal, An Evaluation of Electoral Administration at the EU Referendum, commissioned report entry, commissioning body, publisher and publication status fields, 13 September 2016. https://research-portal.uea.ac.uk/en/publications/an-evaluation-of-electoral-administration-at-the-eu-referendum/ | Corroboration of the final research output and its publication date |
| ec-pef-2021 | official_guidance | European Commission Recommendation (EU) 2021/2279, Annex I §§3.2, 3.3, 4.5 and 4.6.1. https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng | Reference unit and system boundary, physical attribution and collection of primary inventory data |
