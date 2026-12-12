---
pcr_id: pcr.business-and-production-services.support-services.other-security-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Third-party civil administrative fingerprinting with confirmed receipt

## 1. Scope and Applicability

Apply to one independently supplied fingerprinting service actually performed for non-criminal civil administration, with the competent authority or its authorized recipient confirming that the same original service event was validly received. A separate contracted provider supplies the service. The acceptance requirement concerns the filing event only. Use only anonymous attestations or aggregate reconciliation that the provider and recipient can substantiate. The environmental study uses ordinary resource data and aggregate activity records.

In the retrospective sections of procurement RFP 2025-02, the New York State Division of Criminal Justice Services reported actual civil receipts for 2024 and stated that the existing statewide third-party service accounted for about 85% of all civil receipts at year end. This establishes an operating service and receipt by the authority at aggregate level. It leaves individual valid receipt, corrections, fees and physical resource quantities unverified. The prospective procurement provisions are separate evidence. In Minnesota, the Department of Human Services identifies IDEMIA as its separately contracted provider, reports overseeing its performance and distinguishes the provider's service charge from the agency's background study fee. Minnesota is a different delivery arrangement, and the source does not isolate a standalone fingerprinting charge.

CPC 3.0 subclass 85290 expressly includes fingerprinting services. This PCR narrows that scope to a performed third-party civil administrative fingerprinting service with verified receipt. Exclude criminal and forensic work, independent background studies and eligibility decisions, other security services, standalone software, setup, and appointment-only services. Keep a broader service package outside the quantified cohort unless the fingerprinting output and its resources can be separately evidenced. Necessary ordinary shared support belongs to the service only to its attributable extent.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.other-security-services |
| classification_refs | CPC 3.0 85290 limited to performed non-criminal civil administrative fingerprinting by a separate provider with authority-confirmed receipt |
| covered_products | One independently delivered civil fingerprinting service with verified receipt of the same original event and duplicate and correction reconciliation |
| excluded_products | Criminal or forensic work, eligibility or background decisions, standalone software, commissioning, appointment-only service and inseparable substantive bundles |
| representative_product | A contracted civil fingerprinting provider performs one required service, and the competent recipient confirms one valid filing event |
| production_route | Confirm the contracted civil service scope → perform the service → verify recipient acceptance and reconcile the original event |
| market_state | The service was performed and received, the eligible original event is closed, and relevant duplicate and correction outcomes are accounted for |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply an independent fingerprinting service for one civil administrative event with valid receipt confirmed by the competent recipient |
| How much | One completed and accepted original service event |
| How well | Verify the civil service and contracted provider roles, actual completion, recipient confirmation of the same valid filing event and deduplicated final status |
| How long or cycle | From attributable provision of service capacity for the declared cohort through verified receipt and closeout including applicable corrections by the declared cutoff |
| reference_flow_link | accepted_civil_fingerprint_event |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Third-party civil administrative fingerprinting service with confirmed receipt for one original event |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Non-criminal civil administrative service scope; Distinct contracted provider and competent recipient roles; Actual service delivered; Anonymous evidence of valid receipt of the same original event; Final state after duplicates and rework and cancellations; Declared reporting and closeout cutoff; Provider and supplier resource boundary and allocation; Separate treatment of bundled services |

The native Item(s) unit has conversion factor 1. Count one original service event once, after the recipient's valid receipt is substantiated and any duplicate or linked rework is reconciled. An incomplete appointment, canceled event, unresolved rejection or duplicate record yields zero output. If a later correction results in valid receipt for the original event, count that original event once.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_accepted_civil_events | accepted_civil_fingerprint_event | Number of items | Item(s) | Use cp_valid_receipt to substantiate N distinct eligible acceptances in the declared service cohort. Count receipt of an actual service rather than booked appointments, charges, or repeats. |
| preserve_resource_numerators | Agency-independent provider and supplier resources | Exchange-specific property | Exchange-specific unit | Retain the unit of each physically attributable resource or measured support activity and divide its quantity by N. Fees and public percentages are outside the resource calculation. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A separate provider is responsible for the authorized civil service and actually commits attributable delivery resources |
| starting_condition_role | Start of the provider's service foreground, including ordinary attributable readiness for the declared cohort |
| product_classification_scope | CPC 3.0 85290 narrowed to independently performed and received non-criminal civil administrative fingerprinting |
| recursive_input_rule | Cover upstream provider electricity, general-purpose equipment and purchased ordinary workspace support where actually used and material |
| upstream_dataset_requirement | Match ordinary resource unit, supplier responsibility, broad environmental representativeness and measured coverage. Reconcile already included equipment or utilities. |
| disclosure | Record the anonymous acceptance basis, aggregate scope and cutoff, treatment of rework and cancellation, and environmental coverage and allocation |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| include_provider_activity | Actual delivery and receipt reconciliation | Include provider resources for attributable readiness, actual delivery and reconciliation of accepted completion. Include actual corrective work attributable to the cohort. Use anonymous or aggregate evidence for all service counts and statuses. | ny-dcjs-receipts-2024, ghg-product-standard |
| separate_authority_functions | Recipient service boundary | Use the recipient's confirmation as evidence of the service. Exclude the recipient's adjudication, criminal or forensic work, standalone screening, credentials or other eligibility decisions. Exclude separate commissioning, licensing and independent software services as outputs. | unsd-cpc-3, ny-dcjs-receipts-2024, mn-dhs-vendor |
| separate_purchased_services | Supplier work and bundles | Include measured ordinary support used by the provider only once. Separate supplier work and in-house coverage. Verify the deliverable and split ordinary shared support with a causal driver. Hold quantitative use when another material service cannot be split from the fingerprinting delivery. | mn-dhs-vendor, ghg-product-standard |
| screen_ordinary_resources | Provider and supplier environmental resources | Screen attributable electricity, other utilities, equipment production and replacement, ordinary materials and waste, and purchased support. Match physical units and applicable geography at an aggregate level. Retain measured values, verified absence or an unresolved gap. | ghg-product-standard |

## 6. Process Inventory Structure

Assess only ordinary environmental resource use and anonymous completion evidence. Quantify input cards when actual activity falls within the declared service boundary. Add individually evidenced material resource exchanges as needed. Use aggregate provider and supplier evidence without operating details.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| provide_service_capacity | Provide ordinary delivery capacity | required | Attributable ordinary resources support the declared civil cohort | Record measured provider electricity and separately acquired ordinary support | Resources per valid receipt |
| deliver_civil_service | Provide the contracted civil service | required | The external provider actually performed the approved scope | Attribute ordinary equipment service and other relevant resource use | Resources per valid receipt |
| reconcile_civil_receipt | Reconcile accepted civil delivery | required | The competent recipient confirms valid receipt of the original qualifying event | Count one accepted original event | 1 accepted civil service event |

### Process: Provide ordinary delivery capacity (`provide_service_capacity`)

#### Inputs

##### Product flows

###### Civil service office electricity (`civil_office_electricity`)

Account for aggregate measured provider electricity across the declared civil service boundary. Subdivide shared loads and reconcile independently covered supplier electricity.

- Selected flow: Purchased grid electricity used for the civil service
- Flow property / unit: Energy / kWh
- Amount rule: Attributable civil service electricity in kWh divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_civil_electricity`
- Sources: `ghg-product-standard`

###### Purchased ordinary workspace cleaning (`purchased_workspace_cleaning`)

Use only ordinary separately purchased cleaning performed for the provider operation. Split shared supplier visits and check whether facility packages already cover them.

- Selected flow: Purchased routine workspace cleaning service
- Flow property / unit: Service operator time / h
- Amount rule: Attributable and verified purchased workspace cleaning hours divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_workspace_cleaning`
- Sources: `ghg-product-standard`

### Process: Provide the contracted civil service (`deliver_civil_service`)

#### Inputs

##### Product flows

###### General-purpose workstation equipment service (`general_workstation_service`)

Use aggregated attributable ordinary equipment use. Match the upstream embodied equipment service to documented lifetime use and avoid counting equipment operation electricity under both equipment and electricity inputs.

- Selected flow: Service of general-purpose office workstation equipment
- Flow property / unit: Equipment operating time / equipment-h
- Amount rule: Attributable general-purpose workstation equipment-hours divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_workstation_use`
- Sources: `ghg-product-standard`

### Process: Reconcile accepted civil delivery (`reconcile_civil_receipt`)

#### Outputs

##### Product flows

###### Accepted civil fingerprinting service event (`accepted_civil_fingerprint_event`)

Count the original performed event after the competent recipient's valid receipt and correction status are reconciled using anonymous or aggregate evidence.

- Selected flow: Third-party civil administrative fingerprinting service with confirmed receipt for one original event
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_valid_receipt`
- Sources: `unsd-cpc-3`, `ny-dcjs-receipts-2024`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| trace_ordinary_resources | Direct and shared environmental inputs | Subdivide attributable delivery resources before allocation. Assign measured use directly where possible. For shared equipment, electricity or ordinary support, use documented equipment use or observed work directly related to consumption. Reconcile assigned and residual amounts to the same measured or supplier total. | ghg-product-standard |
| reconcile_accepted_and_rework | Duplicate, rework and canceled events | Allocate actually incurred and evidenced work from unsuccessful, canceled and repeated events to the relevant service cohort where causal. Produce no separate output for that work. Reconcile all linked reports of the same original event before counting any valid receipt. | ny-dcjs-receipts-2024, ghg-product-standard |
| align_cohort_and_boundary | Cross-period and bundled activity | Match the resource observation period and the acceptance cohort. Reconcile carried work and later corrections once to the affected cohort. Keep distinct supplier functions separate. Use service fees only as evidence of commercial roles. Require positive N for resource quantities per accepted event. | mn-dhs-vendor, ghg-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_valid_receipt | reconcile_civil_receipt | One validated original civil service event | Anonymous completion and receipt attestation or matched aggregate reconciliation | Provider and recipient attested civil scope, eligible accepted total and reconciliation of excluded events | Use provider and competent recipient attestations to verify actual delivery and valid receipt of the same original events. For aggregate evidence require matched scope and confirmation that duplicates, cancellations and linked corrections were reconciled. | Item(s) | Each anonymous accepted event or each attested cohort | Declared service and acceptance period with closeout cutoff | Aggregate contracted provider and distinct competent recipient roles | per reference flow | Matched attestation or reconciled and dated acceptance total with explicit exclusions |
| cp_civil_electricity | provide_service_capacity | Aggregate provider electricity | Aggregate meter or supplier energy summary | Electricity kWh, broad geographic coverage, observation period and ordinary resource boundary | Trace measured electricity to the assessed service. For a shared pool use cp_resource_attribution and reconcile to measured total. | kWh | Each aggregate observation period | Included service activity and correction period | Aggregate provider facility coverage | per reference flow | Documented meter coverage, matched observed activity and full resource reconciliation |
| cp_workstation_use | deliver_civil_service | General-purpose workstation service | Aggregate ordinary equipment use and lifetime evidence | Equipment-hours attributable to the cohort and aggregate documented equipment lifetime use | Assign ordinary equipment use with observed activity and reconcile shared equipment. Match upstream embodied coverage to documented lifetime use and treat operational electricity once. | equipment-h | Each aggregate equipment observation period | Attributable provider service operation | Aggregate ordinary provider equipment boundary | per reference flow | Verified use measure, lifetime basis and energy overlap check |
| cp_workspace_cleaning | provide_service_capacity | Purchased ordinary workspace cleaning | Aggregate supplier activity statement | Purchased support hours and scoped service evidence | Assign actual purchased cleaning hours only to attributable activity. Verify supplier coverage against the included shared support pool. | h | Each aggregate supplier period | Actual supporting period for the declared cohort | Pooled ordinary supplier facilities | per reference flow | Supplier task scope, reconciled actual hours and overlap check |
| cp_resource_attribution | provide_service_capacity | Activity evidence for assigning shared resources | Aggregate observation or supplier resource statement | Observed support time, attributable resource total and allocation basis | Document measured or observed activity for material resource pools and reconcile the attributed and residual quantities. Use only aggregated ordinary environmental activity. | h | Each observed resource interval | Service and associated closeout periods | Aggregate assessed provider and supplier scope | per reference flow | Supported causal driver, compatible unit and reconciled total |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_accepted_events | accepted_civil_fingerprint_event | Count once per eligible original event with valid receipt after exclusion and correction reconciliation. Use only verified totals and require positive N. | cp_valid_receipt | Eligible count N in Item(s) | unsd-cpc-3, ny-dcjs-receipts-2024 |
| calc_civil_electricity | civil_office_electricity | Sum directly traced and causally allocated electricity and divide by N. | cp_civil_electricity, cp_resource_attribution, N | kWh per accepted event | ghg-product-standard |
| calc_workstation_service | general_workstation_service | Sum verified and attributable ordinary workstation equipment-hours and divide by N. Use an upstream equipment-service factor on a compatible lifetime and electricity basis. | cp_workstation_use, cp_resource_attribution, N | equipment-h per accepted event | ghg-product-standard |
| calc_workspace_cleaning | purchased_workspace_cleaning | Sum actual and separately evidenced purchased ordinary workspace cleaning hours attributable to the service and divide by N. | cp_workspace_cleaning, cp_resource_attribution, N | h per accepted event | ghg-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_anonymous_receipt | Scope and eligible output | Verify actual independent civil service delivery and valid receipt using anonymous or aggregate evidence. Confirm original-event deduplication, correction closure and compatible period coverage. | Matched provider and recipient aggregate summaries or anonymous attestation |
| quality_supplier_scope | Provider and supplier boundaries | Verify the nature of actual bought support and identify any overlapping in-house or separately supplied activity. Treat an inseparable wider service as unresolved for the scoped fingerprinting output. | Supplier scope evidence, verified ordinary resource usage and boundary reconciliation |
| quality_ordinary_inventory | Environmental resource measurements | Verify representative period, physical unit, broad geography and activity evidence. Disclose important missing quantity or identity evidence and sensitivity to alternative causal allocations where relevant. | Anonymized resource measurement summaries and resource pool reconciliation |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_civil_service_scope | Contractor and recipient roles | Confirm the actual performed third-party civil service and the competent recipient's independent confirmation. Exclude criminal, adjudication, independent software and standalone setup work. | unsd-cpc-3, ny-dcjs-receipts-2024, mn-dhs-vendor |
| validate_valid_receipt_count | Counted civil service | Require anonymous or aggregate proof of actual delivery and receipt of the same original event. Reconcile duplicate and correction states, and exclude canceled, unresolved, unperformed and appointment-only events. | ny-dcjs-receipts-2024, ghg-product-standard |
| validate_material_resource_evidence | Foreground and supplier amounts | Require N greater than zero and physically compatible and attributable quantities. Verify actual resource and supplier overlap resolution. Hold quantitative use for critical resource identity, coverage or amount gaps. | ghg-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | background_dataset |
| allowed_use | After scientific review and evidence verification, apply per accepted original civil fingerprinting service for comparable independent contracted scope, period, ordinary resource use and broad environmental geography. |
| excluded_use | Criminal services, independent screening and determinations, standalone software and setup, appointment counts or fee-based footprint estimates |
| required_metadata | Civil service scope, separate roles, anonymous evidence and aggregate acceptance coverage, cutoffs, environmental resource scope and causal allocation |
| required_quality_disclosure | Count completeness and deduplication, handling of cancellations and rework, any inseparable service bundle or shared supplier activity, and unresolved resources and review |
| update_trigger | Change in scope or provider responsibilities, confirmation or aggregate coverage, resource geography, ordinary purchased inputs or correction of material evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 448](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=448) | Subclass 85290 explicitly includes fingerprinting services |
| ny-dcjs-receipts-2024 | official_guidance | [New York State Division of Criminal Justice Services, RFP 2025-02, §§ 1.1–1.2, pp. 10–11](https://www.criminaljustice.ny.gov/pio/vendor/RFP%202025-02%20Final.pdf#page=11) | Retrospective evidence of an existing third-party service and authority-reported aggregate civil receipts. Individual acceptance and resource quantities remain unverified. |
| mn-dhs-vendor | official_guidance | [Minnesota Department of Human Services, FAQs about IDEMIA, vendor agreement, payment and oversight](https://mn.gov/dhs/background-studies/faqs/idemia-transition/) | Separate Minnesota evidence of contracted service delivery and supplier compensation distinguished from the independent agency service |
| ghg-product-standard | standard | [WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Inventory boundary, attributable physical activity and allocation |
