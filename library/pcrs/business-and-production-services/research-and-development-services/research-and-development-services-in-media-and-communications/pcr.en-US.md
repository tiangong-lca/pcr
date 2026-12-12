---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-media-and-communications
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Research and development services in media and communications

## 1. Scope and Applicability

Apply this PCR to commissioned original comparative research on the availability, measured use and traditional-media affiliations of local news websites across defined markets. The research supplier addresses an unresolved question in journalism or digital media studies using an explicit sampling frame, systematic human coding, documented classification criteria and original comparative analysis. A separately identifiable commissioning recipient receives the final research deliverable. This service is a narrower part of CPC 3.0 subclass 81214, which also includes other research and development in media and communications. Source `unsd-cpc3-media-rd`.

For the 2010 Quadrennial Media Ownership Review, the U.S. Federal Communications Commission (FCC) commissioned Study 6 to investigate online local content and affiliation with traditional media. Matthew Hindman, affiliated with The George Washington University, submitted the revised *Less of the Same: The Lack of Local News on the Internet* on June 10, 2011 under FCC PUR11000027. The FCC provided purchased comScore measurements covering February to April 2010 in the 100 largest U.S. broadcast markets. Hindman screened candidate sites using market-versus-national reach and a 1% local audience-reach threshold in at least one month. He then applied documented coding criteria for local news and affiliation, checking whether front-page information was current and whether broadcast or print distribution existed. Declare actual screening and coding rules for each study. The comparisons concern usage and affiliation within the studied sample. The report treats detailed economic analysis as outside scope. H. Iris Chyi independently reviewed the work and raised limitations around panel representativeness and the exclusion of smaller sites. The FCC released the study and review material on June 15, 2011, then discussed Study 6 and sought comments on its tentative conclusion in FCC 11-186, paragraph 182. These records show delivery and recipient use. Research uncertainty and any contractual acceptance or scientific approval require their own evidence. The case supplies no project energy, equipment use, supplier resource amounts or environmental ranges. Sources `fcc-study6-commission-2010`, `hindman-study6-final-2011`, `chyi-study6-review-2011`, `fcc-study6-release-2011`, `fcc-media-nprm-2011`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-media-and-communications |
| classification_refs | CPC 3.0 81214, Research and development services in media and communications. The commissioned local online news study is narrower than the subclass. |
| covered_products | An external commission for one original study comparing online local news availability, usage and traditional-media affiliation across defined markets, supported by systematic media coding and documented evidence |
| excluded_products | Economics or business research on revenue, pricing or commercial strategy, political-science research or public opinion polling, advertising or campaign evaluation, routine ratings and tagging, standard data resale, publisher content production and ongoing panel or website operations outside the commissioned delivery |
| representative_product | Completed commissioned comparative research study on online local news and media affiliation |
| production_route | Accept named research commission → specify sample and codebook → acquire eligible observations and code sites → compare results and assess limitations → address review and hand off verified final deliverable |
| market_state | Completed external research service with documented delivery and recipient verification of the final version and scope |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One completed commissioned comparative study of online local news availability, usage and affiliation with traditional media across defined markets |
| How much | One verified final research deliverable under one commission |
| How well | Link the original question, protocol and codebook, observations and analytical results, limitations, review responses and final version to the commission. Verify receipt of the final deliverable and coverage of the required scope separately from contractual acceptance and scientific or policy approval. |
| How long or cycle | From effective commission, including attributable study design, through the verified handoff of the in-scope final version. Record the observation window separately from the supplier production period. |
| reference_flow_link | `completed_media_study` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed commissioned comparative research study on online local news and media affiliation |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Commission key and roles of research supplier and recipient; original research question and agreed final scope; market definitions and observation window; codebook and affiliation classes; data provenance and access restrictions; coverage and uncertainty; final version and verified delivery status; separate approval status; production sites and periods plus supplier and inventory boundary |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_completed_study | reference product | Number of items | Item(s) | Count one completed commission once using cp_delivery. Use per reference flow for inventory. Markets, websites, panelists, visits, files and revisions carry no separate research-service count. |
| measure_study_power | worksite_electricity | Energy | MJ | Preserve original meter readings and their periods and sites. Convert attributed electricity from kWh to MJ using 1 kWh = 3.6 MJ. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Effective commission for original comparative research on online local news in defined markets, with an identifiable supplier and external recipient |
| starting_condition_role | The agreed research question and deliverable scope set eligibility. Include attributable design and pilot work after that point. |
| product_classification_scope | Empirical local online news and media-affiliation research, a narrower scope within CPC 3.0 subclass 81214 |
| recursive_input_rule | Treat purchased data provision and subcontracted work as supplier inputs when attributable to the study. Use applicable upstream inventories or disaggregate supported supplier operations. Reconcile overlapping resource layers. |
| upstream_dataset_requirement | Match inventory to actual supplier scope, service unit, technology, location and period. Include attributable client-furnished data services. Record access and supplier disclosure limits and unresolved material activity. |
| disclosure | Declare commission and verification, market and time scope, sampling and coding, panel provenance, exclusions, supplier responsibility, work locations, resource attribution and the closing cut-off. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_work | Commissioned research production | Include study design, data access and preparation, screening and human coding, analysis and sensitivity checks, review and in-scope corrections, and preparation and verified delivery of the final version. Include research-specific test runs and retained project work through the delivery cut-off. Declare the observation window independently of this production period. | fcc-study6-commission-2010; hindman-study6-final-2011; chyi-study6-review-2011 |
| b_external | External data and review | Include attributable access, extraction and delivery for client-furnished or separately acquired panel measurements, and any external review commissioned as part of producing the final study. Link a supplier inventory or trace the allocated operations. Exclude unrelated panel operations, general browsing activity and ordinary production of sampled news sites. Publicly accessible material may still have attributable access or processing. | hindman-study6-final-2011; fcc-study6-release-2011; ghg-product-standard |
| b_other | Adjacent activities and recipient use | Exclude detailed media economics, opinion polling, political knowledge studies, advertising, routine ratings or tagging sold as the final product, data resale and ongoing media or website production. Exclude subsequent rulemaking, respondent analysis and public redistribution after verified handoff. When a project bundles separately delivered services, identify and attribute their work independently. | unsd-cpc3-media-rd; hindman-study6-final-2011; fcc-study6-release-2011; fcc-media-nprm-2011 |
| b_resources | Resource inventory | Screen office and remote electricity, heat, equipment, purchased computing, storage and network activity, attributable data provision and review, and any print, travel, waste treatment or direct emissions from actual work. Represent each material applicable exchange separately. Cover metered local operation and supplier layers once. Declare measured zero, justified inapplicability and unresolved amounts separately. | ghg-product-standard |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| media_research | Deliver the commissioned comparative media study | required | Agreed eligible commission and verified final delivery | Design, acquire observations, code sites, analyze, review and deliver | per reference flow |

### Process: Deliver the commissioned comparative media study (`media_research`)

Track effort and resource use by stage, site and supplier against the same commission key. Resource metering and supplier evidence establish exchange amounts. Research statistics describe the sample or results. Fees, budgets and license payments are accounting evidence.

#### Inputs

##### Product flows

###### Electricity at the research worksite (`worksite_electricity`)

Use metered worksite electricity for equipment and other attributable premises use during in-scope work. Resolve voltage and supply location before linking an upstream dataset.

- Selected flow: Low-voltage alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Convert attributable kWh to MJ using 1 kWh = 3.6 MJ.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`
- Sources: `ghg-product-standard`

###### Manufacture of the research laptop (`research_laptop`)

Allocate manufacture of the configured laptop used in the study separately from its operating electricity. Identify other material equipment separately.

- Selected flow: Laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Multiply configured device mass by attributable operating hours divided by total expected lifetime operating hours.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_device`
- Sources: `ghg-product-standard`

###### Supply of the commissioned panel extract (`panel_extract_delivery`)

Include the attributable provision of the extract used for the research when delivered by a panel supplier, including provision paid by the commissioning recipient. Check extraction, allocation of the underlying survey operations and delivery coverage.

- Selected flow: Licensed market-level website traffic measurement extract delivery service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Count distinct in-scope extract deliveries on the verified supplier unit basis. Count repeated internal access to the same release as part of research work.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_extract`
- Sources: `hindman-study6-final-2011`; `fcc-study6-release-2011`; `ghg-product-standard`

###### Hosted computing for research analysis (`hosted_compute`)

Record where the provider uses separately metered external computing for screening, analysis or reruns. Check region, instance boundaries and included services.

- Selected flow: Hosted virtual CPU compute service
- Flow property / unit: Virtual CPU time / vCPU h
- Amount rule: Sum the attributable vendor-metered vCPU hours.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_compute`
- Sources: `ghg-product-standard`

###### Hosted storage for project evidence (`hosted_storage`)

Record separately attributable supplier storage for project inputs and research outputs through verified handoff. Identify whether replication, backup or transfer is included.

- Selected flow: Hosted research file storage service
- Flow property / unit: Data storage over time / GB h
- Amount rule: Sum attributable stored GB multiplied by the corresponding metered interval hours.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_storage`
- Sources: `ghg-product-standard`

###### Separately attributable internet data transmission (`study_transfer`)

Include material network delivery used to access evidence and hand off the study where it lies outside an already linked supplier inventory. Follow the actual region and direction convention in the upstream activity unit.

- Selected flow: Internet data transmission service
- Flow property / unit: Data volume / GB
- Amount rule: Sum measured allocated GB on the supplier basis and reconcile each transfer against the included service layers.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transfer`
- Sources: `ghg-product-standard`

###### Separately commissioned pre-delivery peer review (`external_review`)

Use this upstream row when a distinct supplier produces a review that informs the final research output. Track in-house review or supplier-side responses by the relevant activity and resource measurements.

- Selected flow: Peer review service for one commissioned media research report
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Count distinct completed reviews meeting the verified supplier unit. Attribute only the review service undertaken for the selected commission.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_review`
- Sources: `chyi-study6-review-2011`; `hindman-study6-final-2011`; `ghg-product-standard`

#### Outputs

##### Product flows

###### Completed external research delivery (`completed_media_study`)

The output passes the scoped final-version and recipient-verification requirements. The report, protocol and study annexes belong to the same verified output.

- Selected flow: Completed commissioned comparative research study on online local news and media affiliation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delivery`
- Sources: `hindman-study6-final-2011`; `fcc-study6-release-2011`; `fcc-media-nprm-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct | Study work and purchased services | Directly assign distinct design, coding, licensing or extraction, analysis, review and delivery activity when recorded to the commission. The analytical tables, codebook, annexes and revision of the final report constitute the single contracted deliverable. Identify separately commissioned work or independently usable outputs supplied under a distinct scope before attributing burdens. | hindman-study6-final-2011; fcc-study6-release-2011; ghg-product-standard |
| a_shared | Shared premises, assets and supplier operations | Subdivide disjoint activities first. For the remaining shared total use a documented causal driver, such as active workstation hours for a comparable group of workstations, metered job use for computing, or actual storage capacity-time. Align the driver and the total across all users in the same period and supplier boundary. Document any unsupported supplier layer and the effect of an alternative driver. | ghg-product-standard |
| a_average | Comparable service averages | Match market and observation scope, research and review design, deliverable gate and resource coverage before pooling. Select a documented commission cohort, reconcile direct resources, shared totals and open or canceled work, and count only distinct verified final outputs. For an operating average retain attributable routine effort on failed commissions from the same cohort if the estimate represents ordinary supply. Disclose that choice and do not silently transfer unresolved work or exceptional activity. | ghg-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_delivery | media_research | Completed external research delivery | Commission and delivery record | Commission key, supplier and recipient, terms and scope, report version and date, receipt or official use, scope verification, contractual acceptance and scientific approval status | Match the final report and documented handoff to the commission. Verify scope against deliverable requirements. Record receipt, acceptance and approval status independently. | Item(s) | Each delivery and verification | Commission through verified delivery | Supplier and recipient record owners | per reference flow | Effective commission, versioned artifact, receipt or institutional record of use, documented scope verification |
| cp_study | media_research | Research scope, coverage and work attribution | Protocol and project activity record | Market frame, observation period, source edition and permission, criteria, coded variables, codebook version, coding decisions and checks, analytic jobs, limitations, corrections, task hours, sites and suppliers | Link versioned methods, protected records or controlled identifiers, submissions, code, quality checks and stage logs to the same commission. Use traceable access controls and assignment records. | h for task effort | Each stage and approved change | Observation window separate from research production period | Actual sites and supplier coverage | per reference flow | Source and scope record, bounded sample and exclusion record, reproducible procedure, coding check and version trace |
| cp_power | media_research | Worksite electricity | Meter and activity records | Site, meter, supply and voltage, kWh interval, equipment and space coverage, direct use, shared and total driver | Collect submeters or premises meters and relevant activity logs at each applicable site, with overlap checks against equipment and supplier records. | kWh | Each meter interval | Eligible production and delivery period | Actual provider sites including remote sites where material | per reference flow | Meter export, supply record, operating logs, shared use reconciliation |
| cp_device | media_research | Laptop manufacture | Equipment and allocation records | Configuration, mass, inventory coverage, attributable and expected lifetime operating hours, lifetime evidence | Match equipment or vendor mass records to asset logs and documented lifetime assumptions. Check comparable driver and time units. | kg and h | Each material asset and allocation update | Service activity within asset lifetime | Actual asset locations and supply | per reference flow | Asset record, configured mass evidence, usage and lifetime record |
| cp_extract | media_research | Licensed panel extract | Data license and fulfillment record | Extract version, reporting level, coverage, supplier, furnishing party, region, delivery unit, allowed use and upstream coverage | Reconcile licensed scope, client-furnished data records and fulfillment with the supplier unit and available inventory. Use redacted or controlled identifiers. | Item(s) where the supplier unit is one delivered extract | Each qualified delivery | Actual extraction and delivery coverage for the defined study | Actual supplier and furnishing party | per reference flow | License or furnishing record, version manifest, shipment or electronic receipt and supplier scope evidence |
| cp_compute | media_research | Hosted computing | Supplier metering and job record | Job, region, instance type, tagged vCPU hours, period, retries and coverage | Match scoped job labels to measured usage for pilot, analysis and reruns. Check the host's coverage of local work and network or storage services. | vCPU h | Each measured job or invoice interval | Commission through verified final delivery | Actual hosting regions | per reference flow | Metered export, job log and supplier service boundary |
| cp_storage | media_research | Hosted storage | Supplier capacity-time record | Region, tagged GB, storage tier, metered hours, replication and backup coverage | Join measured storage intervals to study records and reconcile retention and supplier service scope. | GB h | Each measured interval | Attributable storage through verified delivery | Actual hosting regions | per reference flow | Storage usage export, tier and coverage documentation |
| cp_transfer | media_research | Internet data transmission | Transfer or supplier metering record | Site or region, service and direction, tagged GB, transfer event and covered layers | Match metered transfers to study events. Resolve supplier unit and coverage before counting any separate material service. | GB | Each tracked transfer or measured interval | Data access through verified handoff | Actual endpoints and supplied network geography | per reference flow | Metered usage, tagged records, scope reconciliation |
| cp_review | media_research | External review | Review mandate and completion record | Reviewer role, commissioning party, service unit and scope, version, review date, response and supplier coverage | Match commissioned external review and response to the study and assess which work contributed to the final delivery. | Item(s) where the supplier unit is one completed review | Each separate review | In-scope review period before verified delivery | Actual supplier sites or disclosed scope | per reference flow | Review instruction, submitted review, revision link and supplier coverage |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_count | completed_media_study | Select the distinct eligible commission key. Count its verified final delivery once. Reissues and corrections before the delivery gate retain that key. Incomplete or unverified work yields no reference count. | cp_delivery; cp_study | Verified output count | hindman-study6-final-2011; fcc-study6-release-2011; fcc-media-nprm-2011 |
| calc_attribution | all inventory rows | Use direct quantities and multiply each remaining shared total by the study driver divided by the corresponding total driver. For electricity convert attributable kWh using 3.6 MJ per kWh. For an allocated laptop multiply the actual configured mass by its attributable operating hours divided by expected total lifetime operating hours. Sum measured computing hours and independently supplied transfer volumes and integrate attributable storage GB over the metering intervals. Reject a zero or missing driver denominator. Reconcile overlap and units by supplier and interval. | cp_study; cp_power; cp_device; cp_extract; cp_compute; cp_storage; cp_transfer; cp_review | Attributable quantities per reference flow | ghg-product-standard |
| calc_average | all inventory rows | For an eligible cohort, sum reconciled attributable activity for each exchange and divide by the positive count of distinct verified final deliveries. Retain the prescribed routine unsuccessful effort for an operating average and disclose the disposition of open, failed and exceptional work. Withhold the final average while material overlap, disposition or attribution remains unresolved. | cp_delivery; cp_study; attributable quantities | Amount per reference flow for the declared cohort | ghg-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_study | Research design and comparability | Preserve market frame, coverage and evidence window, codebook and version, exclusion and handling rules, quality checks and review disposition. Disclose effects of sampling thresholds, panel selection and uncertain affiliation categories on claims. Distinguish reach or use from the amount or quality of content. | Design and codebook, documented coding and sensitivity checks, review response or limitations record |
| dq_delivery | Completion and approval status | Tie the final version and required scope to one commission and verified external delivery. Record contractual acceptance, scientific or policy approval and access authorization separately. Protect proprietary panel records and minimize identifying information in the foreground package. | Versioned deliverable, commission terms, receipt or documented use and scope check, disclosure-safe trace |
| dq_resources | Attributable inventory | Document meter periods, source of units, supplier boundaries and coverage, driver totals and omissions. Identify measured zero, justified inapplicability and unknown activity separately. Disclose uncertainty in electricity and equipment attribution and any vendor inventory gap. | Site and job records, supplier inventories or activity evidence, allocation and reconciliation logs |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_eligibility | Product identity | Require an external commission with an original comparative research question on local online news and media affiliation across declared markets, systematic media coding and original analysis. Reject a sole output for routine classification, audience rating, resale, advertising or public opinion research. | unsd-cpc3-media-rd; fcc-study6-commission-2010; hindman-study6-final-2011 |
| v_output | Research delivery and claims | Verify recipient evidence and final version against the agreed scope and count one eligible delivery. Treat reviewed work, public release, contractual acceptance and scientific or policy approval as independently evidenced statuses. Require the study's uncertainty and limits on inference to accompany final comparisons. | hindman-study6-final-2011; chyi-study6-review-2011; fcc-study6-release-2011; fcc-media-nprm-2011 |
| v_resources | Resource evidence and privacy | Verify traceability to actual foreground physical activity or supplier service units. Reject quantities inferred solely from audience, sample or file counts, study fees or license prices. Resolve material supplier and local overlaps before claiming completeness. Keep participant records and restricted data out of the distributable package. | hindman-study6-final-2011; fcc-study6-release-2011; ghg-product-standard |
| v_pool | Cohort comparison | Verify equivalent scope, sites and time coverage, a positive verified denominator and reconciled resource and case dispositions before using or comparing averages. | ghg-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional cradle-to-delivery unit process for one verified commissioned online local news and affiliation study, or a documented scope-matched average |
| downstream_use | Procured media research input in a study or service inventory with matching question, delivery gate and resource and supplier coverage |
| allowed_use | Quantify attributable resources for the defined commissioned service and compare models on aligned coverage and completion |
| excluded_use | Routine audience measurement, an advertising, economic or policy evaluation, the operational footprint of the studied media, generalized audience or content claims and reuse of restricted panel records |
| required_metadata | Commission and parties, report version and verified handoff scope, research qualifiers, separate approvals, market and production periods, locations, supplier and inventory coverage, allocation method and cut-off |
| required_quality_disclosure | Panel, coding and coverage limitations, access status, primary and estimated activity, missing material layers, overlap reconciliation, attribution uncertainty and any cohort provenance |
| update_trigger | Material change to the research route, data scope, observation and coding design, delivery gate, work location, or resource and supplier boundary |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-media-rd | official_guidance | [UNSD CPC 3.0 Explanatory Notes](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=408), June 30, 2025, p. 408, subclass 81214 | Media and communications R&D classification including journalism and digital media studies |
| fcc-study6-commission-2010 | official_guidance | [FCC Media Bureau DA 10-1084](https://docs.fcc.gov/public/attachments/DA-10-1084A1.pdf#page=2), June 16, 2010, pp. 1–2, Study 6 | Commissioning objective, local Internet content use and affiliation to traditional media |
| hindman-study6-final-2011 | literature | [Matthew Hindman, Less of the Same: The Lack of Local News on the Internet](https://docs.fcc.gov/public/attachments/DOC-307524A1.pdf), FCC PUR11000027, submitted June 10, 2011, title page and pp. 2–10, 30 | Delivered research, client-furnished panel, comparative screen and human coding criteria, sample limits and exclusion of detailed economics |
| chyi-study6-review-2011 | literature | [H. Iris Chyi, Review of Less of the Same](https://docs.fcc.gov/public/attachments/DOC-307472A1.pdf), pp. 1–3 | Independent peer review of panel representation, choice of thresholds and limits on claims |
| fcc-study6-release-2011 | official_guidance | [FCC Media Bureau DA 11-1055](https://docs.fcc.gov/public/attachments/DA-11-1055A1.pdf), June 15, 2011, pp. 1–2 | Recipient release of externally conducted studies and peer reviews, listing of Study 6 and controlled access provisions |
| fcc-media-nprm-2011 | official_guidance | [FCC 11-186, Notice of Proposed Rulemaking](https://docs.fcc.gov/public/attachments/FCC-11-186A1.pdf#page=72), p. 72, paragraph 182 | Recipient use and solicitation of comments on a tentative interpretation of the study |
| ghg-product-standard | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf), chapters 7–9 | Attributable resource boundary, data quality and subdivision or allocation of shared burdens |
