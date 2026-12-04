---
pcr_id: pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.publishing-on-a-fee-or-contract-basis
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Contract publishing of reflowable EPUB books

## 1. Scope and Applicability

This PCR covers a service provider paid a fee to publish a single-language, reflowable EPUB 3.3 book edition on behalf of a commissioning author or rightsholder. The route starts with the customer's approved manuscript and cover. It includes edition production, validation, release metadata and submission, correction of release-blocking issues, verification of first public availability through one declared channel, and documented customer acceptance. The edition is offered to the intended public in the declared territory through purchase or free access. The provider is responsible for this complete publication job.

The customer retains ownership of or existing usage rights in the manuscript, cover and supplied assets. The provider receives only permission to handle and publish those inputs on the customer's behalf for the commissioned edition. Any distribution authorization to the channel is recorded separately under the customer's authority. A provider that acquires the work for its own catalogue or publishes and sells it on its own account follows a different business arrangement. The UNSD Group 891 note describes the transfer of intangible inputs in outsourcing without retained rights for the service provider. Subclass 89110 describes fee-based publishing, giving printed matter and software as examples. A complete contract EPUB release meets the same publishing and rights tests and represents a narrower subset. Sources `unsd-cpc30-notes` and `unsd-cpc30-online-books`.

Exclude writing and creation of original content or cover artwork, standalone editing, file conversion or proof delivery without publication responsibility, print prepress and proofing, printing, binding and recorded-media duplication. Also exclude rights-only transactions, own-account publishing, online-book retail or resale, post-launch promotion, hosting and fulfilment, reader downloads and reading. Integrated copy corrections and digital preview in the release job remain in scope. Print prepress, printing and reproduction have their separately described CPC scopes. Supply of an online book to readers is distinct from the commissioned service. Sources `unsd-cpc30-notes` and `unsd-cpc30-online-books`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72.publishing-on-a-fee-or-contract-basis |
| classification_refs | CPC 3.0 89110, narrower scope, see canonical mapping for the acceptance decision |
| covered_products | Fee-based first public release of a single-language reflowable EPUB 3.3 book edition on behalf of the commissioning author or rightsholder |
| excluded_products | Standalone authoring, editing, conversion or proof; print work, reproduction, own-account publishing, resale, later hosting, delivery and reading |
| representative_product | One customer-accepted contract publishing job for a first publicly available EPUB book edition |
| production_route | Approved material and authority check, EPUB build and quality checks, channel submission and revisions, first public availability, customer acceptance |
| market_state | Completed publication service delivered back to the customer with a validated EPUB package and evidence of first availability |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete the first public release of the declared EPUB edition on the rightsholder's behalf and provide the validated package and release evidence for customer acceptance |
| How much | 1 item, one accepted first-release service for one EPUB edition |
| How well | The delivered edition matches the approved manuscript and cover, passes the documented EPUB 3.3 conformance and preview checks, matches the channel listing and is available on the declared channel in the specified territory |
| How long or cycle | One job from accepted materials to first verified availability and customer sign-off, including release corrections and retries |
| reference_flow_link | `accepted_epub_release` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted first-release EPUB book publishing service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Customer and service role; fee and retained rights; project permission and channel authority; work and edition identifiers and language; accepted manuscript and cover revisions; EPUB version and reflowable layout; final package hash and validator/version; launch channel and territory; channel release identifier and availability timestamp; job acceptance; cohort window; resource geography and provider scope |

The unit `item` displays the native `Item(s)` count at factor 1. It counts one edition-release service. Declare all qualifiers in the dataset or link an evidence record. Treat copies, listings for territories of the same declared release, file sizes, submission events, downloads and reader sessions as distinct from the reference amount.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| release_count | accepted_epub_release | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 1 item = one unique completed edition-release service. Match the final package, channel release and signed or traceable customer acceptance. |
| convert_electricity | publishing_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Preserve raw metered kWh, meter boundary and interval. Convert using 1 kWh = 3.6 MJ. W expresses power and needs the matching measured interval to calculate energy. |
| operational_activity | all inventory rows | Declared row property | Declared row unit | Record actual work time, device state, cloud workload, storage duration and transfer bytes to describe the cohort and support an evidenced attribution. Pages, bytes and time alone establish neither service output nor energy. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Customer-approved versioned digital manuscript and cover received for an authorized fee-based release |
| starting_condition_role | Intangible foreground inputs with documented provenance and limited permission |
| product_classification_scope | The contracted publication service through first availability and job acceptance |
| recursive_input_rule | Bind earlier manuscript or cover inventories to their identified source revisions. For reused layouts or assets, record the attributable use of the identified input and the new work separately. |
| upstream_dataset_requirement | Link geography-matched electricity and relevant provider, equipment and source-asset inventories when their boundaries and shares are evidenced. Disclose gaps. |
| disclosure | State owned and outsourced activities, temporary storage and launch transfer scope, release evidence, customer rights, resource attribution, included asset layers and later activities excluded from the service. |

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_rights | edition_release | Verify commissioning, retained input rights and project-specific permission to publish. Record who authorizes channel distribution and who performs each operation. The customer's files and rights are separate from the provider's service output. | unsd-cpc30-notes |
| boundary_foreground | edition_release | Include ingest, preparation of package and launch metadata, navigation and rendering checks, client proof review within the job, conformance checking, release transfer, initial availability verification and record handoff. Include attributable project storage, failed builds, corrections and resubmissions through the gate. | w3c-epub33-2026; apple-books-web-release; apple-books-status |
| boundary_gate | release_channel | Record a timestamped platform report or equivalent evidence of public availability for the identified edition in the declared territory and the customer's acceptance of that release. For example, Apple distinguishes a reviewed and scheduled book from an edition that is available to the public. Submission receipt, review pass, preorder and final proof remain intermediate states. | apple-books-web-release; apple-books-status |
| boundary_resources | edition_release | Account for owned devices and any actual pre-gate purchased compute, validation, storage and transfer segments. Add distinct atomic exchanges for actual physical consumables, fuels, cooling water, device waste or direct emissions where relevant. Record which resource layers a supplier already covers and keep non-covered layers visible. | gsf-sci110 |
| boundary_exclusions | downstream_and_adjacent | Keep independent originals and print proofing, printing and recorded-media reproduction separate. After the gate, keep platform retention, sales, distribution of additional copies, promotion and reading in separate modules. Record unavoidable waiting as elapsed time and attribute only documented supporting activity or reserved capacity to it. | unsd-cpc30-notes; unsd-cpc30-online-books; apple-books-status; gsf-sci110 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| edition_release | Contract EPUB production and first public release | required | One fee-based job covering material intake, edition build, QA, launch and acceptance | Foreground unit process; track stages and supplier interfaces in job ledger | 1 item |

### Process: Contract EPUB production and first public release (`edition_release`)

#### Inputs

##### Product flows

###### Commissioned manuscript input (`manuscript_input`)

Record the approved manuscript revision received under project permission. Retain version lineage if a correction supersedes the input and document any separately linked original creation burden once at the appropriate share.

- Selected flow: Customer-approved digital book manuscript
- Flow property / unit: Number of items / item
- Amount rule: Count the approved manuscript input once and identify superseded revisions in the job ledger.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc30-notes`

###### Approved digital cover input (`cover_input`)

Record the approved versioned cover artwork received from the customer. Track retries in the work ledger and document separately acquired physical or digital inputs individually if they occur.

- Selected flow: Customer-approved ebook cover artwork
- Flow property / unit: Number of items / item
- Amount rule: Count each approved cover artwork used in the release once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc30-notes`; `apple-books-web-release`

###### Grid electricity at the publishing facility (`publishing_electricity`)

Attribute operated workstations, displays, preview devices and any in-house storage or network equipment to the measured scope, including retry time and applicable reserved overhead. Record the site, grid region, voltage and meter boundary. Model a different supply as its own verified exchange.

- Selected flow: Grid electricity at the publishing facility
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Metered or causally attributed energy for the matched cohort, converted from kWh and divided by its accepted release count.
- Value mode: Calculated from foreground data (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `gsf-sci110`; `nist-si-conversion`

###### Purchased cloud package build (`cloud_epub_build`)

Include this input only for an actual purchased cloud EPUB build. Reconcile the billed work with attributable run records, retries and the provider's compute, storage, network, cooling and equipment scope. Count each run once.

- Selected flow: Cloud EPUB package build service
- Flow property / unit: Number of items / item
- Amount rule: Attributable number of provider builds including attempted builds evidenced by the supplier.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `w3c-epub33-2026`; `gsf-sci110`

###### Purchased EPUB conformance validation (`external_epub_qa`)

Include this input only for conformance validation purchased separately from package builds and channel review. Link the checked package hash and actual provider scope, and count purchased failed and successful validation runs attributable to the job.

- Selected flow: Outsourced EPUB conformance validation service
- Flow property / unit: Number of items / item
- Amount rule: Attributable number of separately purchased validation runs.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `w3c-epub33-2026`; `gsf-sci110`

#### Outputs

##### Product flows

###### Accepted first-release EPUB book publishing service (`accepted_epub_release`)

Count the contract service after the conforming final package is matched to first public availability and the customer has accepted the completed job. Maintain scope, release identity and evidence with the job record.

- Selected flow: Accepted first-release EPUB book publishing service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc30-notes`; `w3c-epub33-2026`; `apple-books-status`

##### Waste flows

Removed drafts and caches remain digital activity records. If an actual physical discard is attributable to the job, identify its specific waste, measured amount, custody and treatment boundary as a separate waste row.

##### Elementary flows

Identify any actual direct release with substance and receiving medium. Upstream grid emissions belong in the electricity system. A digital edition supplies no evidence by itself about direct releases at a particular site.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| allocate_jobs | edition_release | Assign exclusive logged activities directly to each job. Subdivide shared devices and services by stage and provider first. Use measured device-state energy, occupied device minutes for comparable measured loads, or documented reserved processing or storage capacity-time where it causes usage. Reconcile the meter or supplier total with attributed shares and retained residual. | gsf-sci110 |
| allocate_revisions | accepted_epub_release | Keep every pre-gate build, preview, failed validation and submission retry with its originating job, including earlier reporting periods for completed jobs. Carry unresolved jobs forward. For permanently cancelled or rejected jobs report work separately and report the effect of assigning it to the closed operating cohort if causal and material. Count only accepted editions in its denominator. | apple-books-web-release; apple-books-status; gsf-sci110 |
| allocate_joint | shared_production | For work shared with a print or separately commissioned edition, attribute exclusive work first. Split the measured shared pool with an evidenced workload basis, document included beneficiaries, and report uncertainty for inseparable work. A sample generated for launch, the associated metadata and delivery receipts are parts of this service. Retained rights, electronic copies and later sales yield no co-product or allocation credit. | unsd-cpc30-notes; gsf-sci110 |
| allocate_provider | outsourced_operations | Use the purchased service inventory or disjoint measured components for the same operations. Reconcile owned and supplier coverage of storage, cooling, network transfer, equipment and embodied impacts. Use observed device provision and evidenced asset lives if linking embodied burdens. | gsf-sci110 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

These ledgers define job and site evidence. Verify individual Tiangong exchange identities and property compatibility before linking exchange-specific protocols in dataset production.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_job_gate | edition_release | Authority, edition and acceptance ledger | Contract and job records | customer role; fee and permitted acts; channel authorization; job ID; edition and language; manuscript and cover revisions; EPUB SHA-256; validator version and report; preview results; channel release ID and linked upload; first availability timestamp and territory; sign-off | Join the approved materials, final candidate and validator report to the edition listing and customer acceptance. Retain a keyed record of accepted version and one declared release channel. | item | Each job and attempt | Intake through the later of first availability and sign-off | Provider and authorized channel | per declared reference flow | Version lineage, unique evidence of live availability and documented contract acceptance |
| cp_site_energy | edition_release | Owned device and facility energy ledger | Meter readings and matching device sessions | meter and device identifiers; active and idle intervals; kWh; job stage; geography; voltage; meter coverage and calibration; other loads; overlap | Submeter directly or use contemporaneous measured device-state power integrated over attributable durations. Subdivide shared scopes and reconcile to primary data. | kWh | By metered interval and job stage | All included sessions and rework, including preceding periods | Actual publishing and test sites | per declared reference flow | Timestamp alignment, meter uncertainty and total reconciliation |
| cp_provider_scope | edition_release | Provider and transfer ledger | Supplier activity and measured scope | operation and supplier; service ID; job attempt; region; compute time or reserved capacity; storage duration; uploaded and retried bytes; supplier energy and coverage; exclusions | Match supplier evidence by job and interval. Record transfer and temporary retention for launch, provider calculation basis, documented coverage gaps and overlaps. | Provider-declared unit | Each outsourced activity and release attempt | First intake through the defined gate | Provider site or declared region, channel intake and observed transfer segment | per declared reference flow | Activity-to-job join, actual or modelled energy identified, convergence with invoices or equivalent reports |
| cp_work_disposition | edition_release | Work, rework and material disposition ledger | Job events and measured physical records | attempt ID; job stage; worker and device duration; result; cancelled or open status; digital retention or purge; measured physical exchange where actual; treatment and recipient | Tag each stage and classify accepted, failed, open or cancelled work. Trace disposal for actual segregated physical waste and distinguish it from deletion of digital intermediates. | Recorded unit | Each stage, carryover and discard | Job lifecycle within the declared closed reporting cohort and carryover window | Provider and relevant subcontractor or waste interface | per declared reference flow | Reconciled work register and applicable waste documentation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_releases | accepted_epub_release | For the declared cohort, count distinct completed job and edition identifiers linked to first availability and acceptance. Multiple builds, metadata corrections, receipts and repeated listings of that release add no count. A cohort with zero accepted releases has no normalized result. | cp_job_gate; cp_work_disposition | Accepted release count | apple-books-status |
| calculate_intensity | all inventory rows | Divide each conserved attributable exchange quantity by the positive accepted release count for the same jobs and route; retain the raw total, accepted count, covered intervals and any separate amounts for open or cancelled work. | cp_job_gate; cp_site_energy; cp_provider_scope; cp_work_disposition | Exchange amount per declared reference flow | gsf-sci110 |
| calculate_meter_energy | publishing_electricity | Convert measured kWh to MJ using 3.6 MJ/kWh. For matching measured device states, sum measured average kW multiplied by corresponding hours. Use disjoint intervals and disclose shares, coverage and residual. | cp_site_energy | Electricity attributable to the matched cohort in MJ | gsf-sci110; nist-si-conversion |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_gate | accepted_epub_release | Bind the approved EPUB to both the public launch and the signed or traceable acceptance. Check title, edition and language, package manifest, spine, navigation and reading preview. Record applicable accessibility requirements and results separately. | cp_job_gate |
| quality_temporal | edition_release | Use the same accepted-job cohort for exchange numerators and output count. Extend activity collection to responsible earlier periods, retain cut-off and carryover logic, and report sample size and differences between job configurations. | cp_job_gate; cp_work_disposition |
| quality_coverage | edition_release | Distinguish direct measurement, corroborated provider activity, model, demonstrable absence and unresolved data. Preserve inventories and evidence for physical residuals when they occur. No transferable category range is supplied for electricity, workload, duration, device life or waste. | cp_site_energy; cp_provider_scope; cp_work_disposition |

## 9. Validation Rules

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_applicability | edition_release | Verify contract scope, customer retention of manuscript and asset rights, the provider's job-limited permission, and separate channel authorization. A contract limited to editing, proofing, file conversion or delivery of a file for someone else to publish does not complete this service. | unsd-cpc30-notes; unsd-cpc30-online-books |
| validate_release | accepted_epub_release | Check the final identified EPUB for conformance evidence and preview, match the approved revision to the live listing and availability timestamp, and verify the customer's sign-off against the same edition and channel. Reject preorders, scheduled launches, uploads or review passes alone as completed items. | w3c-epub33-2026; apple-books-web-release; apple-books-status |
| validate_measurement | all inventory rows | Verify native count compatibility, one accepted service per reference, correct energy conversion, unique job identifiers and matched numerators and denominator. Investigate negative quantities, overlapping intervals, missing workload and any use of bytes or file or sales counts to substitute for accepted output. | gsf-sci110; nist-si-conversion |
| validate_boundaries | edition_release | Reconcile provider and owned stages, shared-load allocation, failed or open work, equipment layer and physical residuals. Mark unresolved identity or material evidence gaps explicitly. Structural checks establish declared consistency and evidence coverage for review. | unsd-cpc30-notes; w3c-epub33-2026; gsf-sci110 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground inventory for one first-release EPUB publishing service under contract |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Use in another product system after verifying equal publication scope, functional quality and compatible equipment/provider boundary |
| excluded_use | Impacts per readership event, sale, byte or file; print or media reproduction proxy; complete book lifecycle claim from this foreground alone |
| required_metadata | Reference qualifiers, edition and release evidence, customer/provider roles, study dates and geography, stage and supplier boundaries, actual exchange values and sources, shared allocation and retries |
| required_quality_disclosure | Evidence quality and incomplete layers, unresolved exchanges, exclusions, treatment of cancelled jobs and coverage of equipment, platform intake and temporary storage |
| update_trigger | Changed book specification or scope, publishing or rights arrangement, EPUB version or acceptance checks, site, supplier or grid, resource method, or material rework pattern |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc30-notes | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 485–486. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Intangible input and retained rights test in Group 891, fee-based publication and separation from printing, prepress and duplication |
| unsd-cpc30-online-books | official_guidance | United Nations Statistics Division, CPC Version 3.0, 84311 On-line books. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/84311 | Distinction between online book supply and commissioned publishing activity |
| w3c-epub33-2026 | standard | W3C Recommendation EPUB 3.3, 13 January 2026, §§ 2, 4, 5 and 7. https://www.w3.org/TR/2026/REC-epub-33-20260113/ | Package, rendering, metadata, navigation and documented conformance checks for the declared edition |
| apple-books-web-release | handbook | Apple Books for Authors, Learn to publish your book from the web. https://authors.apple.com/support/4574-publish-book-from-web | First-party workflow example showing package validation, release submission, metadata, cover and availability settings |
| apple-books-status | handbook | Apple Books Partner Support, How to check your book status. https://itunespartner.apple.com/books/support/23-check-book-status | First-party example of observable status evidence distinguishing review, scheduled availability and actual public release |
| gsf-sci110 | standard | Green Software Foundation, Software Carbon Intensity Specification 1.1.0, Energy, Software Boundary and Quantification Method. https://sci.greensoftware.foundation/ | Computing measurement, scope and causal attribution context for this service inventory |
| nist-si-conversion | official_guidance | NIST SP 811, Appendix B.8, kilowatt hour. https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8 | Energy conversion from kWh to MJ |
