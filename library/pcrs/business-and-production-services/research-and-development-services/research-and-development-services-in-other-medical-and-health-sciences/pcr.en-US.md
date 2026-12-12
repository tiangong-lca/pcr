---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-other-medical-and-health-sciences
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Research assessment of occupational therapy delivery fidelity from existing study records

## 1. Scope and Applicability

This PCR covers one original occupational therapy fidelity research assessment that determines, from existing authorised research records, whether delivery followed a previously specified occupational therapy plan. An identifiable research team performs the assessment and delivers a versioned result to an agreed receiving party with authority to accept it. The receiving decision is distinct from the assessment team's own approval. The assessment has its own occupational therapy question, methods, coverage and outcome, with resource use separable from the larger project. This is a narrower part of CPC 3.0 subclass 81149, which explicitly includes occupational therapy research and development. General allied health, rehabilitation systems or service delivery research within 81143 remains outside this scope. [Sources `unsd-cpc3-occupational-therapy`, `walton-ot-fidelity-2019`]

Walton et al. documented an original observational assessment within the VALID programme. The team developed and piloted an assessment method, analysed selected existing study records, checked coding consistency and published an assessment specific to planned occupational therapy delivery. BMC Geriatrics records acceptance of that article on 12 December 2019 and publication of its version of record on 23 December 2019. The article names North East London NHS Foundation Trust as research sponsor, NIHR grant RP-PG-0610-10108 as programme funding, and separate researcher support from the UCL ESRC Doctoral Training Centre and Cancer Research UK. The investigators conducted the research. [Sources `walton-ot-fidelity-2019`, `valid-programme-contributions`]

The NIHR report lists the Walton article as a programme publication and documents submissions of programme outputs to the relevant NIHR programme manager for approval. Its article history describes the broader commissioning and separate acceptance for publication of the final programme report in April 2022. Public sources do not supply the version-specific acceptance of the assessment by its contractual or designated receiving party. Require actual package-specific acceptance and authorisation for reusing the records in any foreground application. Trial registration supplies context for the original study. [Sources `valid-programme-contributions`, `valid-programme-dissemination`, `valid-programme-history`, `valid-trial-register`]

Exclude routine occupational therapy or other care, the underlying clinical trial and its outcomes, clinical interventions, original participant recruitment and data capture, and implementation or training after the assessment. Existing study records are the starting material. Include only the authorised record preparation attributable to the assessment, including permitted transcription of existing records when performed specifically for it. The package reports alignment with the plan, coverage and uncertainty. It supplies no treatment guidance or clinical efficacy result. [Sources `unsd-cpc3-occupational-therapy`, `walton-ot-fidelity-2019`, `valid-trial-register`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-other-medical-and-health-sciences |
| classification_refs | CPC 3.0 81149, narrower |
| covered_products | Original occupational therapy fidelity research assessment from authorised existing records, delivered and accepted as a discrete versioned package |
| excluded_products | Broad allied health or rehabilitation systems research, clinical trial and outcome assessments, treatment and routine care, original data collection, general programme operations and subsequent training or implementation |
| representative_product | One accepted research package documenting the assessment of whether observed occupational therapy delivery followed the planned approach, with evidence coverage and methodological limitations |
| production_route | Confirm question and record access → design the fidelity assessment → prepare eligible existing material → assess aggregate delivery and verify the analysis → issue versioned results and document acceptance |
| market_state | One completed, traceable assessment package received and accepted by the designated research recipient |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver a versioned research assessment of occupational therapy delivery fidelity from authorised existing records |
| How much | One completed and accepted assessment package per agreed research scope and identified record corpus |
| How well | Link the received and accepted version to the agreed question, authorised corpus, applied assessment method, recorded quality review and findings with limitations |
| How long or cycle | From initiation of the separately scoped assessment to receipt and documented acceptance. Include attributable rework through the declared initial acceptance cutoff. Record the source study's dates separately from the assessment window. |
| reference_flow_link | `accepted_ot_fidelity_assessment` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted occupational therapy delivery fidelity research assessment |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | pseudonymous assessment key and agreed occupational therapy question; corpus scope and version or snapshot; reuse authority and limitations; research supplier and supporting roles; designated recipient and acceptance authority; submitted version and quality review; receipt and acceptance dates; assessment activity window and cutoff; operating locations and supplier coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_accepted_assessment` | accepted_ot_fidelity_assessment | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one accepted assessment package per unique agreed scope and corpus key using cp_acceptance. Versions, revisions, files, records coded, investigators and publications arising from the same package do not add counts. An unaccepted package gives zero outputs. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Separately agreed occupational therapy fidelity question with an identifiable existing study corpus and authority to use it for the assessment |
| starting_condition_role | foreground_start |
| product_classification_scope | Original research on whether an occupational therapy intervention was delivered as planned, using pre-existing authorised research material through accepted assessment delivery |
| recursive_input_rule | Treat existing research records and underlying protocol documentation as starting evidence. Include documented incremental access, transcription or preparation for this assessment, and avoid carrying the entire upstream study or therapy service into the assessment inventory. Count one assessment across all partners. |
| upstream_dataset_requirement | Match actual supply, device manufacture, workspace, transcription, network and other material inventories by physical scope, region, interval, technology and reference unit. Deduplicate supplier and in-house coverage. |
| disclosure | State the activity window, versioned corpus scope, authority and restrictions, preparation and review workload, contributor and recipient roles, date and scope of acceptance, and exclusions and uncertainty. Report only information compatible with the agreed confidentiality conditions. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_existing_records` | ot_fidelity_research | Include the assessment-specific design, authorised access review, selection and documented preparation of existing records. Include controlled copying, de-identification, transcription or formatting only where the work is actually performed for the assessment. Leave original recording creation, patient visits, intervention delivery, recruitment and new data collection outside the selected service. | `walton-ot-fidelity-2019` `valid-trial-register` `ghgp-product-standard` |
| `boundary_analysis` | ot_fidelity_research | Include the covered assessment design, piloting, coding or comparable analysis, consistency checks and treatment of missing or excluded material under the declared research plan. Record the actual work and attributable review and rework, including supported specialist input. Exclude clinical efficacy estimates, other programme research and participant care or training. | `walton-ot-fidelity-2019` `valid-programme-contributions` |
| `boundary_delivery` | ot_fidelity_research | Include drafting, quality review, agreed corrections, delivery of the versioned research results and recipient-side checks attributable to initial acceptance. Record internal review, publisher decisions and designated recipient acceptance separately. Exclude general dissemination, ongoing archive retention, subsequent research and changes to practice after acceptance. | `walton-ot-fidelity-2019` `valid-programme-dissemination` `valid-programme-history` `ghgp-product-standard` |
| `boundary_resources` | ot_fidelity_research | Screen actual workspace electricity, end-user and server equipment, hosted computing and storage, data transport, external transcription, materials, travel, wastes and direct releases. Include attributable and evidenced activities across partners and suppliers once. Add separate atomic exchanges for additional relevant flows. Treatment equipment and programme funding are outside the assessment's physical inventory. | `walton-ot-fidelity-2019` `itu-ict-lca-2024` `ghgp-product-standard` |

## 6. Process Inventory Structure

Track resource use separately for design and record preparation, analysis and checking, and delivery and acceptance. Cover actual assessment-specific activity at supplier, collaborators, records custodian and receiving party, including incremental external processing. Use restricted access and aggregate work metadata. Screen provider storage, backup, extra equipment, consumables, travel, waste and release flows when present. Record material unverified activities as gaps.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| ot_fidelity_research | Conduct and deliver an occupational therapy fidelity research assessment | required | Existing authorised corpus, original occupational therapy assessment, delivered version and documented recipient acceptance | foreground_production | per declared reference flow |

### Process: Conduct and deliver an occupational therapy fidelity research assessment (`ot_fidelity_research`)

#### Inputs

##### Product flows

###### Worksite and assessment electricity (`assessment_electricity`)

Use for attributable grid electricity for assessment work and self-operated digital systems. Reconcile direct, office and supplier meters and separate supplies by geography and technology.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable electricity from cp_electricity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

###### Laptop manufacture share (`assessment_laptop`)

Use for laptops actually serving assessment work when manufacture is outside linked supplier inventories. Use a manufacture-only boundary and count electricity in its actual supply once.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable laptop manufacturing share from cp_laptop.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_laptop`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

###### Hosted research workspace (`assessment_hosting`)

Use where the covered work uses a hosted research workspace and a provider inventory measures the service per workspace-month. Verify physical components and system coverage. Model uncovered storage, compute, communication or backup components separately with proven units when material.

- Selected flow: Hosted research workspace service
- Flow property / unit: Workspace service time / workspace-month
- Amount rule: Attributable hosted workspace service time from cp_hosting.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_hosting`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

###### Transcription of existing audio records (`assessment_transcription`)

Use when a separate supplier transcribes existing authorised audio for this assessment and the supplier inventory covers one source audio hour. Match its stated reference basis or model the actual separate provider activities and resources in compatible units. Exclude inherited transcripts with no attributable new transcription and record their preparation provenance.

- Selected flow: Audio transcription service
- Flow property / unit: Source audio duration / audio-hour
- Amount rule: Attributable auditable source audio duration transcribed from cp_transcription.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transcription`
- Sources: `walton-ot-fidelity-2019` `ghgp-product-standard`

###### Research data transport (`assessment_network`)

Use for attributable network traffic when a matched supplier inventory uses a documented transfer-volume basis and the transport is outside covered hosting or other service inventories. Define the link boundary and avoid duplicate traffic counts.

- Selected flow: Network data transport service
- Flow property / unit: Transferred data volume / GB
- Amount rule: Attributable transferred volume from cp_network.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_network`
- Sources: `itu-ict-lca-2024` `ghgp-product-standard`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Accepted occupational therapy fidelity assessment (`accepted_ot_fidelity_assessment`)

Use the received version with documented acceptance and matching study scope, authorised corpus and method provenance. Acceptance refers to the supplied research work regardless of the assessment result.

- Selected flow: Accepted occupational therapy delivery fidelity research assessment
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_acceptance`
- Sources: `walton-ot-fidelity-2019` `valid-programme-dissemination` `valid-programme-history`

##### Waste flows

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `separate_research_work` | ot_fidelity_research | Assign actual work by scope, activity, participant organisation and version before allocation. Separate original occupational therapy delivery, sourcing records for other purposes, research on clinical outcomes and later dissemination. Report a verified, separable share of shared project support or hold an inseparable material bundle under review. Count one package even when it yields several reports or articles. | `ghgp-product-standard` `valid-programme-contributions` `valid-programme-dissemination` |
| `allocate_shared_resources` | ot_fidelity_research | Use a justified resource driver within the same site, system and interval. Examples include measured covered device time, occupied workstation use and matched hosted component workload. Use source audio duration for a matched transcription service input and reconcile transcription rework against the supplier inventory before adding uncovered, attributable work. Verify scope and totals and reject grant values, publication counts, clinical measures and arbitrary time shares as allocation proxies. | `ghgp-product-standard` `itu-ict-lca-2024` `walton-ot-fidelity-2019` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_acceptance | ot_fidelity_research | accepted_ot_fidelity_assessment | Restricted assignment, authorisation, corpus metadata, review, issue and acceptance records | assessment key and question, corpus version and authorised coverage, analyst and recipient roles, acceptance authority, planned and actual assessment activity, method and result versions, delivery identifier, review, receipt and acceptance dates and status | Match agreed scope and corpus to the version sent. Verify documented receipt and acceptance of that version by the designated research recipient. Track corrections against the same package key. Store only protected record locators and permitted aggregate totals. | Item(s) | per defined assessment and receipt, acceptance or revision | scope initiation through initial accepted delivery | assessment team, sponsor where applicable and designated recipient | per declared reference flow | matched permissions, version and scope, research review and dated recipient evidence |
| cp_electricity | ot_fidelity_research | assessment_electricity | Meter, activity and coverage records | delivered supply, location, interval, actual kWh or measured operating power and time, activity and shared totals, nested meter and supplier scope | Match electricity to covered work and site. Calculate energy from measured operating-state power and recorded duration when equipment metering is unavailable. Reconcile nested meters and use valid drivers for shared supply. | kWh | per activity and metering interval | covered work through acceptance | work sites and self-operated assessment systems | per declared reference flow | primary meter or power and time evidence and supply coverage match |
| cp_laptop | ot_fidelity_research | assessment_laptop | Asset register, use records and manufacturing inventory | device class, use site, attributed and total use, documented lifetime-use basis and manufacture coverage | Link actual task use to the device and assign manufacture via its substantiated lifetime-use share. Separate other endpoint types. | Item(s) | per device and use interval | covered endpoint use through acceptance | actual participating work sites | per declared reference flow | asset, use, lifetime basis and upstream manufacturing records |
| cp_hosting | ot_fidelity_research | assessment_hosting | Provider workspace inventory and covered workload metadata | provider workspace, region, interval and reference unit, attributable and total activity, electricity, equipment, storage, backup and network coverage | Match actual covered research workspace use to the supplier component and period. Divide shared usage using a verified activity driver and check for overlap across vendor inventories. | workspace-month | per provider interval | covered use through acceptance | provider region and covered workspace | per declared reference flow | supplier unit, coverage, aggregate activity and reconciliation |
| cp_transcription | ot_fidelity_research | assessment_transcription | Supplier delivery and permitted duration metadata | scope of the existing audio segment, unique work reference, actual accepted duration, rework handling, provider interval, supplier unit and inventory coverage | Confirm the completed transcription was attributable to existing authorised records and aggregate source duration in hours. Check vendor coverage for staff equipment, electricity and data processing. Keep audio, transcripts and identifiers out of the inventory package. | audio-hour | per accepted batch and any covered revision | covered preparation through initial accepted delivery | contracted processing site or region | per declared reference flow | redacted service record, aggregate accepted duration and matched supplier coverage |
| cp_network | ot_fidelity_research | assessment_network | Traffic measurements and supplier service records | measured network link and endpoint, region and period, total and covered transfer volume, unit convention, other service coverage | Aggregate actual covered traffic across nonoverlapping links using the matching supplier unit convention. Reconcile repeated views of the same traffic and omit protected content. | GB | per measured link and provider interval | covered use through acceptance | covered links and provider regions | per declared reference flow | measured link activity and matching provider boundary |

### Calculation Rules

| rule_id | applies_to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `verify_accepted_assessment` | accepted_ot_fidelity_assessment | Count one distinct agreed assessment key when the authorised analysis, review, delivered version, receipt and acceptance reconcile. Corrections and revised issues for the same agreed package remain under the same key. Evidence of journal publication alone is insufficient to verify contractual or designated recipient acceptance. | cp_acceptance | accepted assessment count in Item(s) | `walton-ot-fidelity-2019` `valid-programme-dissemination` `valid-programme-history` |
| `attribute_resources` | assessment_electricity, assessment_laptop, assessment_hosting, assessment_transcription, assessment_network | Sum direct activity and the nonoverlapping share of each shared resource. Multiply each shared quantity by the covered driver divided by the positive and matched driver total. For equipment use its documented lifetime-use fraction. Keep supplier inputs in matched units with any bundled coverage recorded. | cp_electricity, cp_laptop, cp_hosting, cp_transcription, cp_network and driver evidence | attributable quantity by exchange | `itu-ict-lca-2024` `ghgp-product-standard` |
| `normalize_assessments` | all inventory rows | For one assessment use each attributable quantity. A combined dataset for a documented comparable group sums like attributable exchanges and divides by the positive count of eligible unique accepted assessments. Include supported shared and reworked activity once. Disclose the range of workload and completeness covered. | cp_acceptance, attributable quantities and compared workload scope | amount per declared reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_research_scope` | accepted_ot_fidelity_assessment | Verify occupational therapy scope, approval to use the existing corpus, actual coverage, limitations and version-specific receipt and acceptance. Verify work performed and review actions without publishing record content, personal identifiers or clinical values. | cp_acceptance and access-controlled scope, corpus, review and receipt locators |
| `quality_resources` | all inventory rows | Verify actual resource use and supplier coverage for all material included parties. Match operating region, period and numerator unit, reconcile overlap and preserve the difference between documented absence, justified exclusions and unknown quantities. | activity records, supplier inventories, allocation evidence and completeness screening |
| `quality_comparability` | ot_fidelity_research | Compare assessments only at equivalent authorised input coverage, record preparation, original analysis, verification workload and acceptance boundaries. Disclose the factors causing important variation. | version, scope, aggregate workload and covered providers |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_research_scope` | ot_fidelity_research | Require a discrete original research assessment of occupational therapy delivery against a declared plan using an authorised existing corpus. Reject undifferentiated allied health, ordinary care, clinical intervention and whole-trial datasets under this methodology. | `unsd-cpc3-occupational-therapy` `walton-ot-fidelity-2019` `valid-trial-register` |
| `validate_accepted_output` | accepted_ot_fidelity_assessment | Require exactly 1 Item(s) and matching original scope, review, received version and documented acceptance by its designated recipient. Reject drafts, duplicates and packages with missing receipt or acceptance. Verify actual accepted work without using the direction of its findings as a completion condition. | `walton-ot-fidelity-2019` `valid-programme-dissemination` `valid-programme-history` |
| `validate_inventory` | all inventory rows | Verify attributed physical resources and scope-specific supplier coverage without duplicate processes or original clinical delivery. Require a positive accepted count, matching numerator units and a disclosure of exclusions and material evidence gaps. | `itu-ict-lca-2024` `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Original occupational therapy delivery fidelity assessment service inventory |
| downstream_use | background_dataset |
| allowed_use | Model a comparable commissioned or otherwise assigned occupational therapy fidelity assessment using authorised existing research records and delivering an accepted version |
| excluded_use | Routine care, clinical trial or efficacy, treatment advice, patient-level or record-level disclosure, health-system research, training, and subsequent implementation |
| required_metadata | Assessment scope, role and corpus version metadata, permission, work coverage, quality review, receipt and acceptance evidence, inventory geography, supplier scope and allocation |
| required_quality_disclosure | Unverified source availability, activity or supplier coverage, treatment of exceptions, limits of comparison and amounts or uncertainties with material effect |
| update_trigger | Change to corpus and access scope, assessment and review design, delivery or acceptance, participating sites, or materially changed workload or supplier coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-occupational-therapy | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, p. 407, subclasses 81143 and 81149. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=407 | Occupational therapy as a field of research and development and distinction from the broader health sciences subclass. |
| walton-ot-fidelity-2019 | literature | Walton et al., BMC Geriatrics 19, 364 (2019), pp. 1, 3–4 and 11–12 and publication history, DOI 10.1186/s12877-019-1385-7. https://link.springer.com/article/10.1186/s12877-019-1385-7 | Actual observational fidelity assessment, recorded preparation and professional transcription, applied design and checks, author and sponsor/funder roles, confidential data access and dated journal acceptance and release. |
| valid-programme-contributions | literature | Wenborn et al., NIHR Programme Grants for Applied Research 11.05 (2023), Acknowledgements, Contributions of authors and Publications, DOI 10.3310/RGTJ7429. https://www.ncbi.nlm.nih.gov/books/NBK593160/?report=printable | Programme host and sponsor, identifiable assessment delivery roles and listing of the independently published Walton study. |
| valid-programme-dissemination | literature | Wenborn et al., NIHR Programme Grants for Applied Research 11.05 (2023), chapter 9, Dissemination and impact activities, DOI 10.3310/RGTJ7429. https://www.ncbi.nlm.nih.gov/books/NBK593150/ | Programme-wide submission and tracking of research outputs for the NIHR programme manager. Does not give individual acceptance records. |
| valid-programme-history | literature | Wenborn et al., NIHR Programme Grants for Applied Research 11.05 (2023), article history and colophon, DOI 10.3310/RGTJ7429. https://www.ncbi.nlm.nih.gov/books/NBK593159/ and NIHR report front matter at https://njl-admin.nihr.ac.uk/document/download/2042531#page=9 | Agreed commissioned programme, research accountability, final programme report review beginning in February 2019 and separate acceptance for publication in April 2022. |
| valid-trial-register | official_guidance | ISRCTN10748953, VALID work packages 3 and 4, sponsor, funder and ethics approval fields. https://www.isrctn.com/ISRCTN10748953 | Original study registration and governance context. It supplies no authority for access to records of a later assessment. |
| ghgp-product-standard | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 6–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Functional unit, boundaries, primary evidence and allocation by subdivision and documented physical relationships. No case-specific amount or factor. |
| itu-ict-lca-2024 | standard | ITU-T L.1410 (11/2024), Part I, section 7 and Annex E. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Equipment, operational electricity, hosted services and networks. No case-specific amount or factor. |
