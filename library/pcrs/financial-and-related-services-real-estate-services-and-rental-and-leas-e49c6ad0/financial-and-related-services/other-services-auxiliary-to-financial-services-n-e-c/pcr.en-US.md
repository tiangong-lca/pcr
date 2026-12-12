---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-services-auxiliary-to-financial-services-n-e-c
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Borrower-engaged UK residential repayment mortgage brokerage

## 1. Scope and Applicability

Use this PCR for one completed arrangement of a UK residential capital-and-interest repayment mortgage by a broker engaged by the borrower and distinct from the lender. The broker must perform identifiable intermediation, such as submitting or coordinating the application and connecting the borrower and lender through completion. Require a matched lender release of funds, a documented broker handoff or closeout, and evidence of actual remuneration attributable to the brokerage. An initial mortgage or a remortgage can qualify if the financed scope and repayment form are evidenced. A referral, recommendation, application, offer or payment alone does not establish the completed service.

In decision DRN-3029058, the UK Financial Ombudsman Service records that the borrower appointed a broker, the application identified the broker as intermediary and included its registration, and the repayment mortgage was funded on 27 September 2004. The four other loans were considered separately. The decision quotes the successor lender confirming that the original lender made a separate intermediary payment outside the loan account. The Ombudsman lacked original payment proof and the exact amount and assessed payment as likely. The decision does not supply a direct transaction receipt. In the separate decision DRN-4566029, the Ombudsman records completion of a borrower-engaged remortgage and finds that the borrowers paid the distinct broker fee in instalments. DRN8591442 independently records a completed remortgage, a completion statement and an application fee already paid by the borrower. Its conditional lender compensation and later protection-related fee dispute are separate from that paid application fee. The comparator decisions corroborate brokerage completion and payment as distinct events. They do not establish the first case's payment or the comparators' exact repayment form.

The frozen CPC 3.0 notes place mortgage and loan brokerage in subclass 71599 and mortgage or loan advice in 71591. This PCR covers only the borrower-engaged arrangement defined above. Exclude advice-only engagements, direct origination and underwriting by the lender (71131), property appraisal, conveyancing, insurance or protection intermediation, loan servicing and unrelated lending. Count the broker's performed service. Use funding, repayment form and application status only to verify that the service qualified and was completed.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-services-auxiliary-to-financial-services-n-e-c |
| classification_refs | CPC 3.0 71599 Other services auxiliary to financial services n.e.c., narrower scope |
| covered_products | Completed borrower-engaged UK residential repayment mortgage brokerage with one matched funded mortgage and separately evidenced broker remuneration |
| excluded_products | Advice alone, lender origination or underwriting, valuation, conveyancing, insurance intermediation, other lending and servicing |
| representative_product | One completed brokerage service for an identified and funded residential repayment mortgage |
| production_route | Establish the broker engagement → coordinate and submit the application → verify lender completion and hand off the result |
| market_state | Performed separate brokerage through confirmed funding and documented broker handoff, with actual linked remuneration evidence |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Arrange and complete the documented intermediation for one funded UK residential repayment mortgage |
| How much | 1 completed brokerage arrangement for one funded declared mortgage |
| How well | Match the broker mandate, active intermediation and lender funding record to the same scope. Retain dated handoff and actual separate remuneration evidence and identify related services and supplier boundaries. |
| How long or cycle | From commencement of the arrangement work through funding verification and the broker's completion handoff. Record the work, funding, handoff and remuneration evidence dates separately. A later payment record may qualify the earlier service without extending its physical boundary. |
| reference_flow_link | completed_repayment_arrangement |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed borrower-engaged residential repayment mortgage brokerage arrangement |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Pseudonymous case identifier; borrower mandate; broker and separate lender roles; UK residential repayment mortgage scope; matched application and arrangement activity; lender funds-release evidence; broker closeout or completion handoff; actual remuneration proof and payer role; broker work time and locations; inventory and supplier coverage |

Use the native reference unit Item(s) with factor 1. Count the completed case once. Joint borrowers, repeat lender submissions, revised offers, administrative copies, fee instalments and separate remuneration sources do not multiply the output.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_completed_case` | completed_repayment_arrangement | Number of items | Item(s) | Count a unique financed arrangement once using cp_completion. Require all matched records for that case. Payment and submission without verified funding and broker handoff yield no completed unit. |
| `measure_electricity` | intake_electricity, submission_electricity, handoff_electricity | Energy | kWh | Use physically measured or attributed delivered electricity by site and work phase. Convert at 1 kWh = 3.6 MJ if required by the linked dataset. Reconcile device, site and supplier measurements. |
| `measure_portal` | hosted_broker_submission | Number of items | Item(s) | Count recorded processed submissions on the matching provider unit and scope. A documented resubmission consuming service capacity may be an input. It does not create an additional brokerage output. |
| `measure_storage` | hosted_case_storage | Occupied data volume over time | GB·h | Sum actual occupied decimal GB multiplied by elapsed hours. Identify the provider replication boundary and avoid double counting with submission services. Capacity or invoice value cannot quantify storage use. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A borrower engages a separate broker to arrange a specified UK residential repayment mortgage. |
| starting_condition_role | Record the mandate, permitted brokerage evidence and separate lender. Treat existing borrower and property documentation as evidence inputs and include only in-scope handling. |
| product_classification_scope | Separate borrower-engaged residential repayment mortgage intermediation through verified funding and broker completion handoff |
| recursive_input_rule | Use one case identifier across broker staff and commissioned components. Link any separately supplied in-scope component once and reconcile the underlying resources with the internal and supplier inventory. |
| upstream_dataset_requirement | Match actual supplier service, included facilities, equipment, energy, storage, network, geography, period and physical unit before linking an upstream dataset. |
| disclosure | Declare case scope, parties by role, locations and time, permissions, actual completion and remuneration sources, allocations and coverage gaps. Identify any separately required retention. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `sb_intake` | broker_intake | Include engagement setup and authorized intake and administration of information needed for the arrangement. Exclude production of the original source documents, property valuation and separately identifiable advice. Keep evidence on access and role with privacy-safe identifiers. | `unsd-cpc3-71599`, `fos-drn-3029058` |
| `sb_submission` | broker_intermediation | Include broker-side document handling, submission, communication with the lender and borrower and attributable correction or resubmission. Exclude credit checks performed by the lender, underwriting, setting rates or terms, lender processing, and separate legal or protection services. | `fos-drn-3029058`, `fos-drn-4566029`, `ec-pef-2021` |
| `sb_completion` | broker_handoff | Include verifying lender completion, broker handoff and any attributable material disposition through the case endpoint. Exclude transfer of money by the lender, conveyancing, subsequent settlement collection or arrears handling and ongoing servicing. Link later remuneration evidence without including later service operations. | `fos-drn-3029058`, `fos-drn-8591442`, `fos-drn-4566029` |
| `sb_money` | all phases | Use the separate broker fee or commission, the lender's release of funds and other charges as evidence of roles or events. Keep every fee, principal amount, interest, commission, and protection premium outside the physical exchange inventory and allocation drivers. | `fos-drn-3029058`, `fos-drn-8591442`, `fos-drn-4566029`, `ec-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| broker_intake | Broker engagement and intake | required | From commencement of actual work on the arrangement | Register mandate and authorized case evidence | Matched mandate and intake record |
| broker_intermediation | Application coordination and submission | required | Across actual brokerage submissions and replies | Document the broker's performed case activity | Case activity and submission records |
| broker_handoff | Funding verification and broker handoff | required | Through verified funding and documented broker handoff | Confirm completed case and link separate remuneration evidence | completed_repayment_arrangement |

Where material and actually used, inventory separately supplied office space, identity-verification service, network transfer, hosted processing, printing, consumables, travel by actual mode and distinct treatment streams as separate atomic exchanges with matched units and evidence. Reconcile these with the listed cards and supplier coverage. Digital and paper cases may have different exchanges. Use documented absence for non-applicability and record unmeasured activities or missing upstream coverage as gaps.

### Process: Broker engagement and intake (`broker_intake`)

#### Inputs

##### Product flows

###### Broker intake electricity (`intake_electricity`)

Include confirmed low-voltage electricity attributable to broker engagement and input handling at actual broker sites.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum eligible metered or physically attributed intake electricity by site and period.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_intake_power`
- Sources: `ec-pef-2021`

###### Brokerage paper (`brokerage_paper`)

Include this grade when actually consumed in broker-side paperwork and outside separately supplied printing.

- Selected flow: Uncoated office paper
- Flow property / unit: Mass / kg
- Amount rule: Sum measured net mass, or use actual sheet counts, area and the documented grammage of the used paper.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_broker_paper`
- Sources: `ec-pef-2021`

### Process: Application coordination and submission (`broker_intermediation`)

#### Inputs

##### Product flows

###### Submission electricity (`submission_electricity`)

Include confirmed low-voltage supply for the broker's submission, verification and communications. Distinguish lender and hosting supplier coverage.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum metered or physically attributed quantities for eligible broker activity, excluding site or vendor overlaps.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_submission_power`
- Sources: `ec-pef-2021`

###### Attributed broker workstation (`broker_workstation`)

Include the attributable production share of a desktop workstation when used by the broker and outside the coverage of a linked service.

- Selected flow: Desktop workstation
- Flow property / unit: Number of items / Item(s)
- Amount rule: Multiply the device count by eligible active device hours divided by evidenced positive lifetime active hours. Collect operating electricity separately.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_broker_workstation`
- Sources: `ec-pef-2021`

###### Hosted mortgage submission service (`hosted_broker_submission`)

Include a separately supplied and attributable hosted submission service where its processed-submission boundary is verified. Exclude the lender's own application decision systems.

- Selected flow: Hosted mortgage submission processing service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Count verified processed broker submission events on the matching supplier basis. Reconcile duplicates and vendor-included processing.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hosted_submission`
- Sources: `ec-pef-2021`

###### Hosted case file storage (`hosted_case_storage`)

Include actual separately supplied hosted object storage for in-scope case files when that storage is outside linked submission or other supplier coverage.

- Selected flow: Hosted object storage service
- Flow property / unit: Occupied data volume over time / GB·h
- Amount rule: Sum verified occupied data volume-time for the brokerage case by region and interval, accounting for replication once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_case_storage`
- Sources: `ec-pef-2021`

### Process: Funding verification and broker handoff (`broker_handoff`)

#### Inputs

##### Product flows

###### Broker handoff electricity (`handoff_electricity`)

Include confirmed low-voltage electricity used for case completion verification and communication by the broker.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum metered or physically attributed broker handoff electricity and remove overlap with earlier phases or suppliers.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_handoff_power`
- Sources: `ec-pef-2021`

#### Outputs

##### Product flows

###### Completed funded repayment mortgage arrangement (`completed_repayment_arrangement`)

Count one matched completed intermediation service with verified funding, broker handoff and actual remuneration evidence.

- Selected flow: Completed borrower-engaged residential repayment mortgage brokerage arrangement
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_completion`
- Sources: `fos-drn-3029058`, `fos-drn-4566029`, `fos-drn-8591442`

##### Waste flows

###### Discarded brokerage paper (`discarded_broker_paper`)

Include actually discarded, separately tracked uncoated office paper arising from the brokerage within the modeled work period.

- Selected flow: Discarded uncoated office paper
- Flow property / unit: Mass / kg
- Amount rule: Sum weighed or traceably attributed mass and identify the actual receiving treatment route.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_broker_paper_waste`
- Sources: `ec-pef-2021`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `alloc_case` | Direct brokerage work | Attribute identifiable work to the completed case, including its necessary corrections. Subdivide unrelated loan applications, advice engagements, protection sales, lender activity and conveyancing using activity records before allocating any common resources. | `fos-drn-3029058`, `fos-drn-8591442`, `ec-pef-2021` |
| `alloc_physical` | Shared facility, device and service use | Use a causal driver that matches the physical resource, such as metered device electricity, case-active equipment hours or actual occupied volume-time. Reconcile the defined case portions to the source total. Broker remuneration, loan balance, transaction value and document count alone do not establish a physical allocation share. | `ec-pef-2021` |
| `alloc_attempts` | Rework or other abandoned cases | Include repeat work attributable to the same completed arrangement. Keep unrelated unsuccessful files outside its direct case work and disclose how shared operational overhead was assigned. Keep supplier resources already represented by linked services out of direct totals. | `fos-drn-4566029`, `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_intake_power | broker_intake | intake_electricity | Meter and activity ledger | Site, supply interface, meter boundary, interval, kWh and broker task attribution | Match metered electricity or evidenced power and duration to intake and reconcile shared site coverage. | kWh | Each work or meter interval | Actual engagement and intake | Actual broker intake sites | per reference flow | Meter or measured device evidence and associated activity record |
| cp_broker_paper | broker_intake | brokerage_paper | Office material-use record | Grade, mass or sheet count, area, grammage, job and supplier coverage | Weigh in-scope use or reconcile used sheets with actual grade. Separate linked printing and unused stock. | kg | Each use or reconciled stock period | In-scope paperwork handling | Actual broker print and use sites | per reference flow | Material specification and measured usage or print log |
| cp_submission_power | broker_intermediation | submission_electricity | Meter and workload ledger | Actual site, supply boundary, interval, kWh, eligible broker activity and supplier coverage | Match eligible work with meter or device records and reconcile site and supplier scope. | kWh | Each measured interval | Eligible submission and communication work | Actual broker work sites | per reference flow | Meter or workload records and boundary reconciliation |
| cp_broker_workstation | broker_intermediation | broker_workstation | Verified asset and usage record | Device, configuration, eligible hours, supported lifetime active hours and supplied asset boundary | Match actual device and lifetime-use evidence to broker activity before attributing manufacturing share. | Item(s) | Each relevant device | Actual eligible use periods | Actual equipment sites | per reference flow | Asset and workload logs plus supported active-life basis |
| cp_hosted_submission | broker_intermediation | hosted_broker_submission | Supplier usage ledger | Pseudonymous case and event keys, actual type, date, region, supplier unit and included processing | Match processed events to supplier records and reconcile duplicate calls with recorded capacity use. | Item(s) | Each verified processed event | In-scope brokerage submission and correction periods | Actual hosted region or supplying site | per reference flow | Matched submission event and supplier boundary |
| cp_case_storage | broker_intermediation | hosted_case_storage | Hosted storage usage record | Case key, region, tier, occupied GB, interval, replication and overlapping services | Match occupied volume and elapsed time to supplier logs and discount supplier-included replicas or services already counted. | GB·h | Each measured occupancy period | Eligible actual storage through broker handoff | Actual hosted region | per reference flow | Provider usage report and replication and overlap documentation |
| cp_handoff_power | broker_handoff | handoff_electricity | Meter and closeout activity record | Site, interval, meter and supply boundary, kWh, handoff activity and shared coverage | Assign physically evidenced electricity to actual broker funding confirmation and completion communication. | kWh | Each applicable interval | Actual funding confirmation through handoff | Actual broker completion sites | per reference flow | Meter or device records and handoff confirmation |
| cp_broker_paper_waste | broker_handoff | discarded_broker_paper | Disposition record | Grade, date, weighed mass, attributable share, recipient and treatment | Match actual paper transfers and counted mass to receiving treatment and check collection service coverage. | kg | Each documented transfer | In-scope disposal through handoff | Actual origin and treatment sites | per reference flow | Waste record with mass and route evidence |
| cp_completion | broker_handoff | completed_repayment_arrangement | Case, funding and separate broker payment records | Case key, borrower engagement, distinct broker and lender, application and repayment form, funding date and actual funds release, broker handoff, actual remuneration source and payer | Reconcile the same case across broker work, lender disbursement, handoff and an actual payment record or equivalent confirmation. Retain authorized references without underlying personal or financial data. | Item(s) | Once per completed matched case | Broker work and handoff with separately dated payment evidence | Broker, lender and borrower roles and actual work sites | per reference flow | Matched records of performed work, funding, handoff and broker remuneration |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- |
| `calc_completed_case_count` | completed_repayment_arrangement | Count each distinct case key with consistent funded repayment mortgage, broker handoff and actual remuneration once. Exclude duplicate versions, applications without funding and additional loans. | cp_completion and case-linked evidence | Count in Item(s) | `fos-drn-3029058`, `fos-drn-4566029`, `fos-drn-8591442` |
| `calc_physical_share` | Shared resources | Multiply each eligible shared quantity by the observed case driver divided by the positive total driver for the matching resource and period. Check allocations are between zero and one and reconcile the parts to the measured total. | Metered or supplier quantity and physically matched allocation ledger | Attributed exchange amount in its native physical unit | `ec-pef-2021` |
| `calc_reference_inventory` | All inventory rows | Sum allocated amounts without duplicates and divide by the positive matched completed-case count. For one completed arrangement the denominator is 1 Item(s). Preserve the exchange numerator unit and withhold per-case results for unmatched or zero output. | Verified case count, attributed quantities and supplier records | Physical exchange amount per reference flow | `ec-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_roles | Scope and supplier roles | Verify borrower engagement and performed broker work separately from lender and ancillary activities. | Privacy-safe links to mandate, application and task records |
| dq_completion | Same-scope completion and fee | Match the actual lender-funded repayment mortgage, broker handoff and separately evidenced payment. Record payer role, confirmation type and date without private terms or balances. | Lender completion, case handoff and fee settlement or equivalent direct confirmation |
| dq_inventory | Physical inventory | Record sites, periods, units, allocation and included services. Identify unresolved amounts or scope and confirm waste disposition where applicable. | Utility, asset, usage, supplier and disposition records |
| dq_privacy | Evidence package | Preserve only authorized case metadata and access-safe provenance sufficient to verify the declared service. | Approved evidence index and access record |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `val_scope` | Broker service | Require a borrower-engaged intermediary and a matched UK residential capital-and-interest repayment mortgage. Confirm performed brokerage and separate lender roles. Advice-only, underwriting, conveyancing, protection and servicing remain separate. | `unsd-cpc3-71599`, `fos-drn-3029058` |
| `val_complete` | Completed reference | Require matched records of funding, broker handoff and actual separate remuneration. A quoted fee, a conditional payment notice, an offer and an unfunded case individually fail to prove completion. | `fos-drn-3029058`, `fos-drn-4566029`, `fos-drn-8591442` |
| `val_physical` | Measured quantities and allocation | Verify finite nonnegative amounts, matching units, positive completed count and reconciled physical resource coverage. Reject physical conversion from remuneration, interest, principal or property value. Withhold completeness when important quantities, identities or boundaries remain unresolved. | `ec-pef-2021` |
| `val_privacy` | Evidence disclosure | Use case keys that do not directly identify individuals and include only authorized provenance. Keep borrower identifiers, property details, financing terms, selection rules, underwriting and advice outside the life-cycle evidence package. | `fos-drn-3029058`, `fos-drn-8591442` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Life-cycle inventory for one completed borrower-engaged residential repayment mortgage brokerage arrangement |
| downstream_use | Model a matched purchased brokerage service with verified case, resource and supplier boundaries |
| allowed_use | Compare similarly bounded brokerage workloads with comparable case completion and inventory coverage |
| excluded_use | Mortgage selection or financing advice, lender footprint, legal or insurance advice, valuations and inference about borrower or property outcomes |
| required_metadata | Reference qualifiers, de-identified case scope, broker roles, dated funding and handoff, actual fee evidence, physical coverage, sites, quantities and record links |
| required_quality_disclosure | Evidence limits for completion, financial and role separation, physical allocation, supplier coverage, inventory gaps and any separate retention |
| update_trigger | Change to completed case scope, lender funding match, brokerage delivery, payer evidence, actual supplier coverage or material inventory |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-71599 | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 391–392, subclasses 71591 and 71599, and subclass 71131](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=392) | Distinguishes mortgage and loan brokerage from mortgage advice and direct residential mortgage lending. |
| fos-drn-3029058 | official_guidance | [Financial Ombudsman Service, DRN-3029058, pp. 1–3, What happened, Was the broker an agent for the lender, and Undisclosed commission amount](https://www.financial-ombudsman.org.uk/decision/DRN-3029058.pdf#page=1) | Identifies borrower engagement, brokerage application and actual repayment mortgage funding. Distinguishes the successor lender's payment confirmation from unavailable primary payment proof and exact amount. |
| fos-drn-4566029 | official_guidance | [Financial Ombudsman Service, DRN-4566029, pp. 1–2, What happened and Broker fees](https://www.financial-ombudsman.org.uk/decision/DRN-4566029.pdf#page=1) | Documents a separate completed remortgage and the Ombudsman's finding that the borrowers actually paid its distinct broker fee. |
| fos-drn-8591442 | official_guidance | [Financial Ombudsman Service, DRN8591442, pp. 1–3, background, completion statement and fee records](https://www.financial-ombudsman.org.uk/decision/DRN8591442.pdf#page=1) | Distinguishes a received completion statement and already-paid application fee from conditional lender remuneration and a separate protection-related dispute. |
| ec-pef-2021 | method_factor | [European Commission Recommendation (EU) 2021/2279, Annex I, sections 3 and 4](https://eur-lex.europa.eu/eli/reco/2021/2279/oj) | Supports the reference unit, system boundary, inventory and allocation. Supplies no brokerage-specific quantities or factors. |
