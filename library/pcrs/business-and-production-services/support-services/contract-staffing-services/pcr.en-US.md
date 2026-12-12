---
pcr_id: pcr.business-and-production-services.support-services.contract-staffing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Placement of individual independent contractors for commercial interior fit-out

## 1. Scope and Applicability

Apply to one completed placement by a staffing agency of one individual independent contractor for an identified commercial interior fit-out client. The agency finds and supplies the person to the client and carries the duties specified in the written staffing arrangement. The separate client authorizes and accepts the assignment. Evidence must show that the contractor actually undertook and finished the agreed engagement and that the agency and client reconciled and closed the original assignment record. Check the individual's actual status, contractual responsibility and relevant payment roles in the applicable jurisdiction. A contractor label, a payroll intermediary or a deduction on a statement cannot establish status by itself.

In UK Employment Tribunal case No. 4112482/2021, FCS Recruitment Ltd, trading as MAP Recruitment, supplied an individual to Linear Projects. The tribunal reviewed the client's assignment form for a first engagement and the individual's signed agency terms. The form identifies the client as a commercial fit-out contractor. For study eligibility, confirm the actual assignment scope in addition to the client's business category. It found that the individual worked through the end of that assignment and then started a distinct second assignment for the same client. The tribunal found that the individual operated as an independent subcontractor and that contractor payments were made for the two engagements. The published decision identifies separate processing by Payformance. Its processing charge is evidence of that separate activity. The decision leaves the staffing agency's compensation, the complete private client terms and formal client closeout evidence unverified. It records findings on the evidence before the tribunal. The first assignment illustrates the service route. Each study must verify its own eligibility, completion and closeout.

CPC 3.0 subclass 85121 covers finding individual contractors for others under written contracts with terms and an accountable staffing agency. This PCR narrows the subclass to the completed fit-out placement above. Exclude agency-employed temporary staffing (85122), long-term agency-payroll staffing (85123), temporary-to-permanent placements (85124), co-employment (85125), standalone payroll processing (82223), permanent recruitment, job advertisements or marketplace access alone, and delivery of the fit-out under a construction contract. The contractor's work confirms that the placement happened and has its own product boundary.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.contract-staffing-services |
| classification_refs | CPC 3.0 85121 limited to completed placements of independent individual commercial interior fit-out contractors |
| covered_products | One client-approved placement under written terms, with the individual actually performing the engagement and the original agency assignment closed with matching client evidence |
| excluded_products | Employee supply, later employee conversion, co-employment, standalone job advertising or payroll processing, and the contractor's completed fit-out work |
| representative_product | Agency matches one independent individual to the commercial fit-out client's written assignment, hands off the approved match and closes the performed engagement |
| production_route | Receive approved request → match an available individual → reconcile client acceptance and individual agreement → hand off placement → verify performance and close the original assignment |
| market_state | Client accepted the placement and confirms the engagement took place and ended, with revisions and applicable reconciliation linked to the original assignment |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the staffing agency's service of finding and supplying one independent individual commercial interior fit-out contractor for one client-authorized engagement |
| How much | One performed, client-confirmed and closed placement |
| How well | Match written terms, agency duties, individual status, client acceptance, actual performance and effective end, and the reconciled closeout |
| How long or cycle | From the attributable search for the authorized appointment through the final agency closeout and relevant corrections to the declared cutoff |
| reference_flow_link | fitout_contractor_placement |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed agency placement of one independent individual commercial interior fit-out contractor |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Distinct agency and client and individual roles; Written staffing terms and agency duties; Documented independent status and applicable jurisdiction; Masked original assignment and commercial fit-out assignment type; Client acceptance and effective start and end; Actual performance and reconciled closeout with applicable corrections; Separation of construction and payment administration; Site and supplier coverage and causal allocation |

The native Item(s) reference unit has conversion factor 1. Count the placement by original authorized assignment and individual. Invoices, partial payments, amendments and extension records under the same placement remain one item. Count a later or replacement assignment only where it was separately authorized, actually performed and closed as a distinct engagement. Keep all public record identifiers masked.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_performed_placements | fitout_contractor_placement | Number of items | Item(s) | Count unique eligible assignments against cp_assignment_close as N for the matching agency cohort. Do not count a posting, offer, signed but unperformed assignment or later payment as an output. |
| preserve_agency_units | Agency resource input rows | Exchange-specific property | Exchange-specific unit | Keep each measured exchange numerator in its respective unit and divide its attributable quantity by N. Use payments and contractor hours only as corroborating business records where relevant. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An authorized commercial fit-out request for one independent contractor and the agency's attributable search or candidate-matching work |
| starting_condition_role | Start of foreground staffing activity, including a share of earlier candidate-pool maintenance only if causally connected to the same service cohort |
| product_classification_scope | CPC 3.0 85121 narrowed to a completed written assignment of one individual independent commercial interior fit-out contractor |
| recursive_input_rule | Cover the upstream provision of verified office electricity, purchased storage, availability-check support and agency handoff travel and any other applicable material input |
| upstream_dataset_requirement | Match supplier function, physical activity unit, metering or allocated scope, technology, region and period and remove overlaps across agency and supplier records |
| disclosure | Declare service roles, written assignment and status evidence, acceptance and closeout, cutoff, links to related work outside the boundary and consequential inventory gaps |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| staff_actual_assignment | Staffing agency task ownership | Include the agency's actual work to clarify the authorized request, find an available individual, hand off the client-accepted assignment, address placement-related changes and reconcile its completion. Include only suppliers' actual tasks acquired for these agency activities. | unsd-cpc-3, uk-tribunal-85121, ghg-product-standard |
| separate_client_and_construction | Client use and construction work | Exclude the client's construction management and site operations and all contractor construction labour, site travel, tools and materials, fit-out fabrication and physical transport. Use client evidence only to establish the staffing deliverable. A visit is eligible only if the agency actually performs a distinct necessary placement handoff task. | uk-tribunal-85121, ghg-product-standard |
| split_payment_admin | Evidentiary and commercial records | Use the relevant closure records to verify performance, linked adjustments and settlement required by the studied agreement. Include agency time to reconcile assignment records. Treat standalone payment processing, disbursements and payroll or tax advice as distinct from staffing and do not translate fees into resources. | unsd-cpc-3, uk-tribunal-85121 |
| cover_material_resources | Agency and supplier activity | Screen actual workplace electricity and other utilities, equipment lifetime and use, consumables and waste, digital and purchased services and travel. Distinguish provider and subcontractor tasks and retain supported treatment or a material gap for each. | ghg-product-standard |

## 6. Process Inventory Structure

Use the activity and period covered by the declared cohort. The included agency process stages need process records. Add an input card only if the corresponding activity was performed and distinguish verified absence from missing evidence. The cards below specify the measurement of particular exchanges. Assess additional material resources individually under Section 5.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| match_individual | Match a contractor to an authorized request | required | Written staffing request and actual attributable agency work | Collect agency matching activities and applicable shared resources | Resources per completed placement |
| handoff_assignment | Hand off the accepted assignment | required | Client acceptance of the assignment and the individual's agreement | Reconcile the agreed placement and record actual handoff and assignment adjustments | Resources per completed placement |
| close_placement | Reconcile performance and close the original assignment | required | Verified performance, end and reconciled assignment closure | Count the eligible staffing service | 1 completed placement |

### Process: Match a contractor to an authorized request (`match_individual`)

#### Inputs

##### Product flows

###### Placement agency office electricity (`placement_office_electricity`)

Use measured agency electricity within the attributable work pool. Remove building or tenant loads already covered in another supplier dataset.

- Selected flow: Purchased grid electricity in the agency workspace
- Flow property / unit: Energy / kWh
- Amount rule: Attributable agency workspace electricity in kWh divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office_energy`
- Sources: `ghg-product-standard`

###### Purchased placement-record storage (`placement_record_storage`)

Use measured volumes over the authorized retention interval. Remove duplicate storage embedded in a purchased end-to-end service.

- Selected flow: Managed storage service for agency assignment records
- Flow property / unit: Stored volume over time / GB-month
- Amount rule: Attributable occupied storage GB-month divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_record_storage`
- Sources: `ghg-product-standard`

###### Purchased contractor availability check (`purchased_availability_check`)

Use actually purchased and supplier-verified availability-check work. Screen generic sourcing, unrelated screening and payment administration separately.

- Selected flow: External contractor availability confirmation for an authorized assignment
- Flow property / unit: Service operator time / h
- Amount rule: Attributable verified supplier operator hours divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_availability_check`
- Sources: `ghg-product-standard`

### Process: Hand off the accepted assignment (`handoff_assignment`)

#### Inputs

##### Product flows

###### Purchased passenger transport for an agency handoff (`agency_handoff_travel`)

Include documented agency travel to perform a required in-person staffing handoff. Exclude contractor commutes, site transport, client travel and physical delivery.

- Selected flow: Purchased passenger car transport for an actual agency placement handoff
- Flow property / unit: Vehicle travel activity / vehicle-km
- Amount rule: Attributable agency handoff vehicle-km divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_handoff_travel`
- Sources: `ghg-product-standard`

### Process: Reconcile performance and close the original assignment (`close_placement`)

#### Outputs

##### Product flows

###### Completed individual commercial fit-out contractor placement (`fitout_contractor_placement`)

Close one matching assignment after confirming the agency's role, written terms, independent status, client acceptance, performance and reconciled end.

- Selected flow: Completed agency placement of one independent individual commercial interior fit-out contractor
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_assignment_close`
- Sources: `unsd-cpc-3`, `uk-tribunal-85121`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| trace_agency_service | Agency matching and placement support | Trace assignable device use, storage, purchased services and handoff work to the authorized assignment first. Subdivide workplace, task and supplier use before assigning a verified share of a common pool. Use recorded equipment operation and metering, storage occupation time or observed task time where it causes resource use. Reconcile assigned and residual quantities to the source totals. | ghg-product-standard |
| manage_attempts_and_revisions | Aborted, amended or replaced assignments | Include actual failed matching, no-start handoff and correction work where causally connected to the assessed service cohort. Retain zero output for unperformed or cancelled placements. Record an amendment, dispute or repeated closeout once against the original identifier. Link but separately count a replacement only if it satisfies its own approved, performed and closed scope. | uk-tribunal-85121, ghg-product-standard |
| align_resource_and_output_period | Completed cohort and shared suppliers | Declare resource observation and closeout cutoffs. Carry resources for open assignments across periods with a reconciliation of opening and closing work and no duplication. Use actual scoped vehicle travel segments and activity for shared journeys. Split unrelated agency outputs and supplier services using their separate physical records. Contractor working hours, rates, payments and agency charges cannot allocate agency resources. Require N greater than zero for reported intensities. | ghg-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_assignment_close | close_placement | Accepted and closed contractor placement | Agency terms, client assignment and closeout, performance evidence | Masked original engagement and party keys, role and independent status evidence, agreed scope, client acceptance, actual start and end, performance, outcome, required reconciliation and correction links | Match agency and client records and the individual's agreement. Confirm roles, actual performance and reconciled closure with the client. Cross-check related settlement where required by the engagement. Deduplicate by original assignment and individual. | Item(s) | Each assignment and amendment | Authorization through reconciled closeout and declared cutoff | Staffing entity, individual and distinct client, all masked in published study data | per reference flow | Written terms and traceable client acceptance, performance and closeout evidence |
| cp_office_energy | match_individual | Agency electricity | Utility meter and equipment use | Region, supply type, boundary, interval, kWh, equipment duty, eligible work pool | Trace metered use or reconcile physically apportioned measured use to the compatible meter. Link measured activity to agency work with cp_agency_work. | kWh | Each observed meter interval | Matching through attributable closeout work | Actual provider office and agency-controlled workstations | per reference flow | Meter scope reconciliation with activity logs and documented residual |
| cp_record_storage | match_individual | Supplier assignment-record storage | Supplier measured resource report | Supplier region, masked record group, occupied volume, duration, GB convention, retention and service coverage | Sum supplier-verified attributable storage volume over time over the declared term. Reconcile jointly used storage and digital bundles. | GB-month | Each applicable supplier interval | Retention attributable to the assignment scope | Actual supplier account and region | per reference flow | Usage extract and supplier coverage evidence |
| cp_availability_check | match_individual | Actual separately purchased availability support | Assignment request and supplier activity record | Masked request, actual performed check, supplier role, interval and task hours | Match actual operator hours to approved requests and screen for overlapping in-house activity, other purchased checks and payroll services. | h | Each performed support activity | Scoped matching and pre-start availability | Actual supplier service function and region | per reference flow | Verified task and usage record with defined service boundary |
| cp_handoff_travel | handoff_assignment | Actual purchased agency passenger transportation | Trip and agency handoff record | Mode, actual segment distance, masked handoff purpose, route time scope, other task shares and supplier coverage | Match actual physical vehicle-km for separately procured agency travel to performed handoffs. Allocate shared segments using recorded purposes and travel activity. | vehicle-km | Each actual journey segment | Authorized handoff and related changes in scope | Actual transport supplier and operating region | per reference flow | Corroborating journey and agency activity records |
| cp_agency_work | match_individual | Causal activity for agency resource assignment | Assignment logs and task or equipment records | Masked assignment or work-pool key, provider role, performed task and stage, device operation, recorded agency time and exceptions | Separate matching, handoff and closure resources by observed task and location. Trace relevant aborted work to a supported pool, match resource period and identify residual quantities. | h | Each activity record or documented representative observation | Matching through closeout, including relevant amendments | Actual agency sites and specific procured support as applicable | per reference flow | Observed driver, scope and actual meter or supplier total |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_placement_count | fitout_contractor_placement | Count exactly one per unique approved, accepted, performed and closed placement and require a positive N. | cp_assignment_close | Count N in Item(s) | unsd-cpc-3, uk-tribunal-85121 |
| calc_office_electricity | placement_office_electricity | Sum metered or causally attributed agency electricity and divide by N. | cp_office_energy, cp_agency_work, N | kWh per placement | ghg-product-standard |
| calc_record_storage | placement_record_storage | Sum attributable supplier usage in consistent GB-month and divide by N. | cp_record_storage, cp_agency_work, N | GB-month per placement | ghg-product-standard |
| calc_availability_check | purchased_availability_check | Sum actual distinct verified supplier availability-check hours and divide by N. | cp_availability_check, cp_assignment_close, N | h per placement | ghg-product-standard |
| calc_handoff_travel | agency_handoff_travel | Sum attributable actually purchased handoff vehicle-km and divide by N. | cp_handoff_travel, cp_agency_work, N | vehicle-km per placement | ghg-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_role_independence | Contract and performance | Verify actual roles and the individual's independent status against contemporary records. Record whether a separate supplier handles payment and which party retained the underlying responsibilities. | Matched agency and client evidence and checked individual assignment records with masked links |
| quality_closed_placement | Cohort and cutoffs | Verify work performed and closure with the client or its designated authorized representative. Distinguish normal completion, changes and cancelled or disputed records and reconcile eligible adjustments by original assignment. | Client acceptance and effective end, matched performance and closure records and dated correction log |
| quality_physical_attribution | Foreground and supplier coverage | Match geography, period, measured activity and functional unit to actual service and resource boundaries. Disclose estimates, unavailable material quantities or identities and sensitivity to plausible evidence-backed allocation choices. | Resource meter or verified supplier amounts, observed tasks, allocation reconciliation and gap register |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_role_boundary | Contract staffing and adjacent services | Require a distinct client, a staffing agency with written placement obligations and an actually independent individual. Exclude employee supply, conversion, construction contracting and separate payroll administration. | unsd-cpc-3, uk-tribunal-85121 |
| validate_count_and_close | Output | Verify one original authorized and client-accepted assignment with evidence of actual performance, effective end and matched closeout. Exclude cancelled, unperformed or unresolved placements from the count and check amendments against the original key. | uk-tribunal-85121, ghg-product-standard |
| validate_agency_inventory | Resource exchanges | Require N greater than zero, compatible activity units and source-supported allocations. Reconcile against supplier or site totals, including attributable work with zero completed placement. Hold quantitative use if material quantities, scope or exchange identities are unresolved. | ghg-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | background_dataset |
| allowed_use | After scientific review and study verification, use per completed placement for comparable independent individual commercial interior fit-out contractor placements, matching agency duties, hiring arrangements, supplier coverage, time and region. |
| excluded_use | Contractor hours, worker commute, staffing agency employee occupations, fit-out goods or construction, payroll administration, payroll or employment advice and service fee or contractor payment estimates |
| required_metadata | Masked and matched roles, written assignment and effective duration, independence and client evidence, scope and cutoff, agency sites and supplier data, physical attribution and excluded activities |
| required_quality_disclosure | Completion and closure evidence, handling of cancellations and revisions, observed resource data and allocation, supplier overlap, gaps and candidate scientific review status |
| update_trigger | Change in staffing duties or engagement type, status evidence, closeout protocol, shared capacity allocation, purchased services, sites or material inventory corrections |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 446–447](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=446) | Subclass 85121, agency-employment and temporary-to-permanent boundaries, co-employment and the payroll processing cross-reference |
| uk-tribunal-85121 | literature | [UK Employment Tribunal, No. 4112482/2021, findings of fact, PDF pp. 5–9, paragraphs 13 and 19–32](https://assets.publishing.service.gov.uk/media/63dbb67ae90e075d9e6926d3/Mr_M_Diop_v_FCS_Recruitment_Limited_-_4112482.2021_-_Final.pdf#page=5), [discussion and disposal, PDF pp. 15–16, paragraphs 42–45](https://assets.publishing.service.gov.uk/media/63dbb67ae90e075d9e6926d3/Mr_M_Diop_v_FCS_Recruitment_Limited_-_4112482.2021_-_Final.pdf#page=15) | Performed first agency placement, separate second assignment and third-party payment processing, independent contractor finding, and actual contractor payments. Evidence of a private agency fee or formal client closeout is unavailable. |
| ghg-product-standard | standard | [WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Inventory boundary, activity data quality and allocation |
