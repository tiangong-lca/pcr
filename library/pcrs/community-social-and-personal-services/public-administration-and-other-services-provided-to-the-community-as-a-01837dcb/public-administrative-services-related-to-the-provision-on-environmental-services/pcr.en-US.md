---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-the-provision-on-environmental-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Initial issue of an EPA Track I environmental project grant

## 1. Scope and Applicability

This PCR measures the U.S. Environmental Protection Agency (EPA) administrative service that first signs and officially issues a new Environmental and Climate Justice Community Change Track I project Grant Agreement to an eligible applicant. The legal instrument is a project grant, federal assistance type 04. The programme-specific public administrative service falls within CPC 3.0 subclass 91140. The agreement authorises assistance. The grants administration inventory ends at the initial issuing action.

The award record for Treasure Island Mobility Management Agency (FAIN 97T24301) provides the representative case. The EPA selections summary identifies Treasure Island Connects as Track I. The filed EPA award face records an application date of 22 May 2024 and identifies the action as New, modification 0, and records the EPA signature and award date as 25 November 2024 and the mailing date as 29 November 2024. USAspending assigns type 04. The mailing-date field supports recorded official issuance. Actual delivery channel, recipient receipt, oral presentation, named attendance, exact review steps and physical quantities require separate case evidence. The public filing itself does not enter the issuing inventory.

The August 2024 funding notice describes programme procedures and prospective instruments. Use the applicable dated instructions and actual records of each stage, including the procedure version under which a case was processed across any change of review cycles. Programme plans for cooperative agreements do not identify the instrument actually signed for an individual case. Exclude assistance type 05, other grant tracks, applicant proposal preparation, selection-only notices as outputs, downstream project activities, transfers of money and all post-issue stages.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-the-provision-on-environmental-services |
| classification_refs | CPC 3.0 91140, narrower |
| covered_products | An EPA Track I project Grant Agreement first signed and officially issued under the Environmental and Climate Justice Community Change programme, federal assistance type 04. |
| excluded_products | Cooperative agreements, other grant tracks, duplicate copies or replacement notices, recipient activities, cash transfers, permitting, municipal water and waste administration, post-issue monitoring, amendments and closeout. |
| representative_product | Initial EPA Track I project Grant Agreement for Treasure Island Connects, FAIN 97T24301. |
| production_route | Authority case intake and eligibility handling, applicable Track I review and selection, case-specific award preparation, EPA signature and recorded first official issuance. |
| market_state | New authorised project grant with a documented first issuing action. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | First officially issued EPA Track I project Grant Agreement. |
| How much | 1 item |
| How well | The Track I case, type 04 instrument, new award action, EPA signature and first official issuance are linked through the same grant identifier and action lineage. |
| How long or cycle | From documented receipt of the linked application by the authority through the supported first official issue of the signed initial grant. |
| reference_flow_link | first_issued_grant |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | First officially issued EPA Track I project Grant Agreement |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | authority and Track I programme; funding and applicable review instructions with version; non-personal study case key and linked FAIN with initial action and type 04; application and recorded stage dispositions; EPA signature date and first official issuance date and evidence basis; actual channel or its unknown status; award cohort and data coverage for authority and supplier resources |

Declare the qualifiers in the foreground package or linked records. Preserve the original first-issue indicator and identify any public reproduction separately.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| issued_grant_count | reference product | First officially issued grant count | item | Count one matched type 04 first issuing action with EPA signature per FAIN and initial award lineage. Duplicate copies, a selection announcement, an unsigned draft, signed-only evidence, a failed dispatch, an amendment and recipient acceptance do not add an output. |
| physical_row_measure | administrative exchanges | Row quantity in its stated physical property | physical unit stated on the row | Measure the actual operational or asset exchange at the matched activity boundary. Retain verified zero use, missing data and inapplicability separately. Grant face amount, the date interval and proposed recipient activities provide no conversion to physical inventory. |
| normalize_first_issue | award case and workload cohorts | Attributed exchange per issued grant | physical row unit per item | Reconcile activity and shared-resource records across periods before dividing the distinct attributed exchanges by the positive evidenced count of first issues in the same defined cohort. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | First documented authority receipt of a case-linked application under EPA Track I. |
| starting_condition_role | Identifies government intake work before completeness or eligibility is determined and preserves links to any actual resubmission. |
| product_classification_scope | Initial issuance of an environmental programme project-grant instrument by EPA under Track I. |
| recursive_input_rule | Link evidenced case records internally. For authority-commissioned support, use one matching supplier footprint or its underlying attributable physical exchanges with reconciled boundaries. |
| upstream_dataset_requirement | Match each energy, water, consumable, asset, communication or treatment dataset to physical unit, actual technology and covering site, region and period. Separate provider footprints from constituent inventories for the same service. |
| disclosure | Report eligible award type and issuance status, procedure version, actual or unknown modality, includable activities, exclusions, case-cohort and period links, shared operating and capital coverage and allocation uncertainty. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| case_intake_boundary | receipt, completeness and eligibility | Include authority receipt, checking and recording of completeness and eligibility and communications supporting the decision. Retain actual nonqualifying, withdrawn and repeat submissions by docket status. Exclude applicant-side preparation, access to general assistance before case receipt and recipient activities. | epa-nofo-mod3-2024, epa-track-i-oig |
| case_review_boundary | actual programme review and award preparation | Include only evidenced authority or commissioned activities, for example merit review, quality verification, selection preparation, and any applicable, evidenced pre-award administrative or technical check. Require a dated instruction and case or workload records for each activity. An oral-presentation requirement alone does not evidence that the activity occurred, its modality or the workers and equipment involved. Model a commissioned review on its actual task and matched supplier boundary. | epa-nofo-mod3-2024, epa-track-i-oig |
| first_issue_boundary | initial signature and official first issue | Include preparing the authorised agreement, signing, administering the instrument and first official issuance to the applicant or recorded availability to the applicant in an authorized channel. Retain case-linked failed attempts as work. Use separately evidenced receipt or delivery media where available. Exclude private receipt and acceptance actions, payments, implementing any recipient activity, permit decisions, subsequent oversight, litigation and closeout. | epa-nofo-mod3-2024, epa-award-documentation, court-doc-29-8, treasury-timma-97t24301, unsd-cpc-3-2025 |
| support_boundary | attributable service and assets | Include physical exchanges during authority and commissioned activity, including premises, endpoints, case systems and host infrastructure, any actual print and dispatch, and material support assets. Separate operational activities from equipment and building life-cycle burdens. | eu-pef-2021, itu-l1410-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| grant_intake | Track I receipt and eligibility handling | required | Documented intake and actual receipt, completeness or eligibility work | Open the case and record applicable dispositions | One case-linked intake decision record for the continuing case |
| programme_review | Environmental programme review and pre-award decision | required | Documented review or pre-award processing under the applicable case route | Match actual reviewer, quality and decision work and any authorized commissioned review | One linked award decision dossier for the continuing case |
| initial_issuance | New project grant signature and first official issuance | required | Signed new type 04 award with a supported first official issuing action | Prepare the authorised agreement and link the first issue and its distinct administration activities | One first officially issued EPA Track I project Grant Agreement |
| administrative_support | Award administration premises, digital operations and capital | required | Recorded authority or supplier support serving one or more of the processes | Attribute actual resources and equipment across the full sharing population | Physically attributed support per first issued grant |

Internal record cards represent information exchange and carry no independent supplier footprint. Add separately identified atomic exchanges when a study verifies additional material resources. Route-specific monitoring cards do not assign an amount or a channel to the Treasure Island case.

### Process: Track I receipt and eligibility handling (`grant_intake`)

#### Outputs

##### Product flows

###### Linked Track I intake decision record (`track_i_intake_record`)

Use the continuing dossier's recorded receipt and disposition. Internal transfer carries no separate service inventory.

- Selected flow: Linked Track I intake decision record
- Flow property / unit: Count / item
- Amount rule: Attributable quantity calculated from `cp_intake` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_intake`
- Sources: `epa-nofo-mod3-2024`, `epa-track-i-oig`

### Process: Environmental programme review and pre-award decision (`programme_review`)

#### Inputs

##### Product flows

###### Linked Track I intake decision record (`review_intake_input`)

Match the case and intake record transferred out by grant intake once. Retain subsequent case efforts under their actual stage.

- Selected flow: Linked Track I intake decision record
- Flow property / unit: Count / item
- Amount rule: Attributable quantity calculated from `cp_intake` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_intake`
- Sources: `epa-nofo-mod3-2024`, `epa-track-i-oig`

###### Commissioned Track I case assessment report (`commissioned_case_review`)

Conditional on documented commissioned review of this case. Use the accepted report count and one matched supplier inventory, or model the verified underlying task exchanges without double counting.

- Selected flow: Commissioned Track I case assessment report
- Flow property / unit: Count / item
- Amount rule: Attributable quantity calculated from `cp_review` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_review`
- Sources: `epa-track-i-oig`, `eu-pef-2021`

#### Outputs

##### Product flows

###### Linked Track I award decision dossier (`linked_award_dossier`)

Link the documented review and decision record when transferred to prepare the eligible award. No additional market footprint is carried by this internal record.

- Selected flow: Linked Track I award decision dossier
- Flow property / unit: Count / item
- Amount rule: Attributable quantity calculated from `cp_review` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_review`
- Sources: `epa-nofo-mod3-2024`, `epa-track-i-oig`

### Process: New project grant signature and first official issuance (`initial_issuance`)

#### Inputs

##### Product flows

###### Linked Track I award decision dossier (`issue_dossier_input`)

Use the same linked decision dossier at issue preparation and retain separate attempt records without creating additional dossiers.

- Selected flow: Linked Track I award decision dossier
- Flow property / unit: Count / item
- Amount rule: Attributable quantity calculated from `cp_review` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_review`
- Sources: `epa-nofo-mod3-2024`, `epa-track-i-oig`

###### Uncoated office copy paper (`office_copy_paper`)

Apply where activity records actually show this paper is used in preparing and issuing the signed instrument. Record measured consumption, including spoiled sheets, no later than the issue gate. Link this mass flow only for actual uncoated copy stock procured for the case. Check the supplier paper grade and use the plant production boundary. Include delivery separately when outside the linked dataset.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity calculated from `cp_dispatch` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_dispatch`
- Sources: `eu-pef-2021`, `epa-award-documentation`
- Range: Provisional ordinary uncoated office sheet mass
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.004223
  - Upper: 0.006237
  - Unit: kg/sheet
  - Basis: Per blank A4 or US Letter office sheet, assuming ordinary copy stock of 70–100 g/m² and using sheet area times grammage divided by 1,000. Verify actual area and stock grammage or weigh sheets. Count physical sheets regardless of printed sides.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Letter postal delivery service (`official_letter_dispatch`)

Apply where the case was actually sent by letter. Match a physical dispatch record and compatible supplier profile and include failed attempts within the issuing boundary where evidenced. The representative face-page mailing-date field alone cannot identify this service.

- Selected flow: Letter postal delivery service
- Flow property / unit: Count / item
- Amount rule: Attributable quantity calculated from `cp_dispatch` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_dispatch`
- Sources: `court-doc-29-8`, `epa-award-documentation`, `eu-pef-2021`

#### Outputs

##### Product flows

###### First officially issued EPA Track I project Grant Agreement (`first_issued_grant`)

The verified initial issuing action for one signed project grant is the reference product. Assign one item to the matched FAIN and initial award lineage.

- Selected flow: First officially issued EPA Track I project Grant Agreement
- Flow property / unit: Count / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_issue`
- Sources: `court-doc-29-8`, `treasury-timma-97t24301`, `epa-selections-summary`

### Process: Award administration premises, digital operations and capital (`administrative_support`)

#### Inputs

##### Product flows

###### Office grid electricity (`office_grid_electricity`)

Use metered activity electricity or a matched occupancy share of building grid supply. Preserve the supply mix and scope of workstation and premises loads. Reconcile supplier or tenancy profiles that already contain the same consumption.

- Selected flow: Office grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity calculated from `cp_premises` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_premises`
- Sources: `eu-pef-2021`
- Range: Reconciled residual-pool share
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Divide the allocated shared case-support tenancy grid kWh reconciled to the office meter by the independently recorded matching residual total after subtracting directly assigned uses from quantity and driver. Require a positive balance, compatible site/provider, period, stage and unit, and reconcile noncase and unassigned use. Add disjoint direct use separately. Zero means a documented zero share.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Potable tap water (`office_tap_water`)

Include metered office use or the matched occupancy-related share of the potable supply. Use the measured office time and meter boundary, with any attributable wastewater treatment recorded as a separate exchange when evidenced.

- Selected flow: Potable tap water
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity calculated from `cp_premises` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_premises`
- Sources: `eu-pef-2021`
- Range: Reconciled residual-pool share
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: m³/m³
  - Basis: Divide the allocated shared potable water volume within the grant office tenancy meter and actual occupancy period by the independently recorded matching residual total after subtracting directly assigned uses from quantity and driver. Require a positive balance, compatible site/provider, period, stage and unit, and reconcile noncase and unassigned use. Add disjoint direct use separately. Zero means a documented zero share.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Data centre grid electricity (`data_centre_grid_electricity`)

When a case system uses an included hosting service, measure its attributed electricity using directly monitored service activity or a matched provider physical-use share. Use actual electricity coverage and do not repeat electricity already covered by the provider footprint.

- Selected flow: Data centre grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity calculated from `cp_digital` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: `itu-l1410-2024`, `eu-pef-2021`
- Range: Reconciled residual-pool share
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Divide the allocated shared provider electricity kWh after separating electricity already included in an external hosting bundle by the independently recorded matching residual total after subtracting directly assigned uses from quantity and driver. Require a positive balance, compatible site/provider, period, stage and unit, and reconcile noncase and unassigned use. Add disjoint direct use separately. Zero means a documented zero share.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `itu-l1410-2024`, `eu-pef-2021`

###### Packet data transmission service (`administrative_packet_data`)

Include communication service when an actual digital review or official transmission uses an identifiable data network. Measure the attributed transferred data volume with consistent directions and units and apply a geographically and technically matched provider profile, or measure its underlying physical inventory. Exclude overlap with an already complete hosted-service profile. Case or attachment count alone supplies no GB.

- Selected flow: Packet data transmission service
- Flow property / unit: Data volume / GB
- Amount rule: Attributable quantity calculated from `cp_network` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_network`
- Sources: `itu-l1410-2024`, `eu-pef-2021`

###### Notebook computer (`office_notebook_capital`)

Model the applicable asset life-cycle inventory times the verified share of attributable over total lifetime notebook service-hours. Keep embedded manufacturing and end-of-life distinct from separately metered operating electricity.

- Selected flow: Notebook computer
- Flow property / unit: Count / item
- Amount rule: Attributable quantity calculated from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`, `eu-pef-2021`
- Range: Single asset-stage allocation limit
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: item/item
  - Basis: Attributed items per verified grant-office notebook for this separate stage. Use actual cohort device-service hours divided by positive, compatible full-life all-user device-service hours. Reconcile the total of all users each time an asset or stage is split. Multiply by each asset separately before adding case quantities.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`, `itu-l1410-2024`

###### Office building (`office_building_capital`)

Use the constructed floor area at the inventory basis of the matching building asset and apportion its non-operating footprint across matched lifetime usable floor-area-hours. Reconcile capital already carried by a serviced-office profile.

- Selected flow: Office building
- Flow property / unit: Area / m2
- Amount rule: Attributable quantity calculated from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `eu-pef-2021`

###### Rack-mounted compute server (`hosting_server_capital`)

Use a server asset only when required by the case-system boundary and attributable as part of the hosting service. Allocate the same server's life-cycle inventory using compatible case and lifetime service-hours. Do not repeat capital already contained in a hosted service footprint.

- Selected flow: Rack-mounted compute server
- Flow property / unit: Count / item
- Amount rule: Attributable quantity calculated from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`, `eu-pef-2021`

#### Outputs

##### Waste flows

###### Segregated waste office paper (`office_paper_waste`)

Attribute actual segregated waste paper to the relevant administrative activity and identify the receiving treatment. Paper sent to the applicant and unknown treatment are tracked separately.

- Selected flow: Segregated waste office paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity calculated from `cp_waste` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `eu-pef-2021`
- Range: Documented paper discard balance
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: Divide the measured mass in kg of actual award dispatch and office paper discarded through this exchange’s documented treatment route by the independently reconciled positive mass in kg of matching paper issued to the same work. Use dry paper substrate mass for both quantities and match the lot and period. Include opening stock actually used, exclude returns, and reconcile retained records, dispatched records and other treatments separately. Remove or correct for toner, moisture, bindings and contaminants. Enter zero only when the disposition ledger confirms zero discarded mass for this exchange’s route. Paper sent to another documented route is recorded there.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| direct_and_shared | direct exchanges and each shared pool | Trace actually metered and case-linked resources directly before allocating a residual shared pool. Match the physical driver to the supplied resource and align facility, end users and time. Use all measured beneficial usage of the same pool, including use for failed or open cases, unrelated programmes and administrative support users, in the denominator. A successful grant count never describes total resource use. | eu-pef-2021, itu-l1410-2024 |
| cohort_closure | resubmissions and non-award work | Link work on incomplete, withdrawn, rejected, duplicate and resubmitted applications to actual docket records, including efforts that produced no output. Carry open case activity to the matched closure without counting it twice. Include traceable prior attempts in a qualifying lineage. Report closed non-award activity separately by status before adding it as competition overhead only if records attribute the activity to the same completed accountable contest cohort. Keep unrelated or unassignable work in a separately reported ledger and justify the coverage gap. A closed cohort with no outputs retains its absolute inventory without division or redistribution to an unrelated cohort. | epa-track-i-oig, eu-pef-2021 |
| asset_use_share | office and information technology capital | Use total lifetime beneficial capacity on the same denominator basis as the measured case activity. For an office use case floor-area-hours and documented lifetime usable floor-area-hours. For a notebook or a compute server use attributable service-hours and documented lifetime service-hours. Match asset coverage, replacements, maintenance and end-of-life against any embedded supplier profiles. Unknown life or utilization is a gap requiring bounds and sensitivity. | eu-pef-2021, itu-l1410-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_intake | grant_intake | case receipt and disposition | linked applicant docket | cohort, case key, FAIN when assigned, receipt and attempt identifiers, stage, status, transferred record | Reconcile timestamped receipt and disposition fields against the case system. Preserve fates of all attempted cases and trace same-lineage work without duplicating inventory. Match one actual transferred internal record identity. Keep non-forwarded work in the case ledger. | item and record dates | Each submission and disposition | Linked lifetime of case through cutoff, including earlier attempts | EPA and authority-appointed handlers | per reference flow | Intake register and disposition audit |
| cp_review | programme_review | actual review and commissioned work | decision docket, staffing and supplier task records | stage version, modality, record key, actual handling time where available, reviewed case linkage, validated report order and placement, provider coverage | Join work orders, review records and logged delivery certificates under one case key. Use actual verified meeting modality and system or reliable time records to collect physical exchanges separately. Separate discretionary or uncompleted stages, count a linked accepted dossier once and reconcile supplier coverage. | item, h, row units | Each review activity and actual supplier delivery | Actual review and award-preparation periods | EPA or documented commissioned work site | per reference flow | Timestamped review history, signed-off history or provider evidence |
| cp_issue | initial_issuance | authorised new award and first sending | signed instrument and official issue record | FAIN, Track, type, action and amendment lineage, signed version, signature and dated issue evidence, actual or unknown delivery modality, duplicates and failed sends | Match initial signature to the earliest recorded official issuance action of the same instrument. Record the evidence basis, including when the issue is documented only by the award face mailing-date field. Deduplicate on initial award lineage and keep failed work visible. Separate receipt and later acceptance. | item and record dates | Each issuing action or attempt | First signature through supported first issue | EPA and dispatched supplier scope | per reference flow | Signed award face and matching recorded issue evidence |
| cp_dispatch | initial_issuance | physical dispatch and printing when evidenced | printer job log, material specification and dispatch manifest | job and case link, paper type and actual sheet quantity or weighed consumption, grams per square metre, sheet dimensions, postal item count, documented dispatch scope | Match actual print jobs to physical shipment records. Weigh supplied paper or multiply measured sheet area by actual areal density. Verify postal scope separately. Add actual attributable inputs once, including process scrap. Keep ancillary material flows separate. | kg and item | Each evidenced printing or dispatch run | Through first official issue, including failed attempts | EPA print centre and dispatch supplier | per reference flow | Printer or issue log, stock or lot sheet and supplier manifest |
| cp_digital | administrative_support | data centre operating service | hosting meter and resource-usage records | tenant and service, case and operation keys, reporting window, total kWh, total matched active compute-driver units, beneficiary driver units, embedded coverage | Obtain provider metering or physically matched service inventory. Distinguish host electricity from local endpoints and from supplier footprints, and use a use driver supported by the system. Allocate eligible provider load against all matched provider use before case normalization. A portal action count alone gives no kWh. | kWh and matching compute units | Each usage or billing interval | Full matched case cohort activity intervals | Actual data-centre site or identified supplier coverage | per reference flow | Meter, service terms, time and utilization report |
| cp_network | administrative_support | observed digital traffic | network counter or provider usage record | associated case, call or transmission, time window, transfer bytes by direction, technology and geography, provider boundary | Collect network usage or activity telemetry with deduplicated counted traffic. Convert decimal GB from bytes using 10^9 bytes per GB. Compare infrastructure, network access and case-host boundaries. Assign directly monitored case traffic or use a physically justified share of matched total traffic. Avoid counting both ends of the same link twice. | GB | Each observed workflow activity or provider interval | Actual identified digital review and official transmission | Verified communications account or provider coverage | per reference flow | System-use record and provider dataset boundary |
| cp_premises | administrative_support | office electricity and tap water | utility meter, occupancy or access records | meter window, kWh, m3, administrative zones, attributable area-hours and person-hours, total corresponding driver values, embedded coverage | Reconcile utility bills or interval meter records and tenant or staff schedules at each included building. Select a causal driver by resource and keep different units in separate pools. Give priority to direct measurement. Split residual common electricity and water with independently matched beneficiary fractions. | kWh, m3, m2 h and person-h | Each meter interval | All included administrative operation dates | EPA building or verified commissioned site | per reference flow | Utility record, meter boundary, floor plan and time basis |
| cp_assets | administrative_support | notebook, compute server and office capital | asset register and service-use evidence | asset, concrete asset quantity, location, life and replacement history, lifetime use denominator, attributable use, scope of upstream profile | Match actual eligible equipment usage and footprint to support stage. Get lifetime utilization from service records or documented scenarios. Confirm replacement boundary and also covered provider capital. Prorate each distinct asset over matched lifetime use and record scenario sensitivities separately. | item, m2, h and m2 h | Each asset change and review period | Service lives spanning the recorded case activity | Authority or attributable supplier asset pool | per reference flow | Register, support records and coverage declaration |
| cp_waste | administrative_support | segregated waste office paper | actual waste docket or weighing records | net mass, grade, process origin, treatment and location, recovery boundary | Verify relevant weigh records and office fraction for mixed collection routes. Establish treatment and retain transfer evidence. Aggregate the attributable segregated office-paper stream without counting its collection or treatment twice. | kg | Each attributable waste collection | Same administrative window, including identifiable deferred collection | Authority or documented supplier office | per reference flow | Weight record, collection record and destination evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| dispatch_paper_mass | evidenced blank or spoiled and issued pages through the issue gate | If directly weighed mass is unavailable, sum actual sheet count times sheet area in m2 times the recorded areal density in g/m2, divided by 1000. Use actual print media and avoid treating electronic pages as physical sheets. | cp_dispatch count, size, media weight | kg of office paper | eu-pef-2021, court-doc-29-8 |
| matching_pool_share | ordinary shared administrative exchange i in pool k | A_i,k = X_i,k × d_case,k / D_all,k. Use a positive D_all,k for the same unit and pool, including all use, and preserve the shares of open and closed unsuccessful cases in the ledger. For an unresolvable or zero denominator, retain the residual exchange as a coverage gap. | Total pool exchange X, attributed use d, total matching use D from cp_digital or cp_premises | case-attributed physical exchange | eu-pef-2021, itu-l1410-2024 |
| capital_fraction | included asset | C_case = C_total × U_case / U_life. Use m2 h for building use and h for notebook and server use and count each asset once. | cp_assets total asset amount C, case use U_case and matched positive lifetime use U_life | m2 building or item notebook or compute server attributed to case | eu-pef-2021, itu-l1410-2024 |
| cohort_result | normalized exchange i in a closed comparison cohort | q_i = T_i / N. Build T_i by adding nonoverlapping direct exchanges, assigned shared and capital exchanges, and attributable same-competition overhead for the closed cohort. Report open, other and unassigned balances separately. N counts unique evidenced initial issues. If N = 0, report absolute workload and no per-item value. | cp_issue issue count, matching records of direct and assigned exchanges and non-award ledger | physical unit per first issued grant | eu-pef-2021, court-doc-29-8, treasury-timma-97t24301 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| authenticate_initial_issue | reference lineage and qualifying denominator | Confirm award type, programme track and matched original action, signature and first official issuing indicator. Distinguish procurement records, generic programme terms, a selection notice and termination litigation from the original initial instrument. | Official selection, signed issue face, Treasury award class and documented issuing action |
| case_route_evidence | historical programme and each process | Preserve stage provenance, applicable instructions, actually observed modality and missing data. No reconstruction from dates, grant amount or attendance assumptions. Separate measured foreground from supplier averages, documented estimates and unknown quantities. | Case audit trail or deidentified case work records, actual period and provider documentation |
| pool_reconciliation | pools, supporting assets and case-period bridge | Trace the entire measured pool to case, unresolved and outside-study users. Document relevant data completeness, double counting exclusions, uncertainty and sensitivity for asset life, meter coverage, route and open-case burden. | Pool balance and audit trail, use metric, asset lifetime support, profile coverage and sensitivity records |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| valid_issue_unit | output count | Reject an output unless its FAIN and original action link a Track I type 04 project grant to a signed instrument and verified first official issue. Count one qualifying first issue per lineage. Reject a selection announcement, a signature without issuing evidence, a repeated send or a post-award action as the reference product. | epa-selections-summary, treasury-timma-97t24301, court-doc-29-8, epa-award-documentation |
| valid_pool_normalization | attributable resource inventory | Reject per-grant results with an absent or nonpositive verified first-issue count, incompatible pool units, incomplete pool-user coverage or unreconciled resource balances. Reconcile attributable, open, closed non-award and outside-scope quantities and count each physical quantity once. | eu-pef-2021 |
| valid_supply_boundary | physical scope and data quality | Reject material exchanges with untraceable activity or unresolved overlap across technology, service, capital and treatment stages. Reject amounts converted from grant or budget values. Disclose unconfirmed case stages, medium and physical records without treating unconfirmed activity as observed. | eu-pef-2021, itu-l1410-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Use the inventory per first issue as a grant-administration input in a broader study, or compare matched EPA Track I project-grant cohorts with the same instrument and documented issuing stages. |
| allowed_use | Footprint or process analysis of first issue within the stated instrument, boundaries, route, geography and period. |
| excluded_use | Cooperative agreements, other tracks, grants management after issue, cash payment, quantified recipient project outcomes, recipient construction or adoption as an emissions factor for environmental projects. |
| required_metadata | Scope, track, version, clear first action and issue discriminator, actual route and modality status, site and period, case-cohort definitions, operating and capital coverage, evidence and attribution. |
| required_quality_disclosure | Unknown stages or channel, receipt gap, non-award and unfinished activity, direct and allocated loads, overlap checks, data completeness and sensitivity. |
| update_trigger | Change of track instrument type, issuing authority process or evidence gate, collection or allocation basis, or material procedural and supply changes. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| court-doc-29-8 | official_guidance | https://storage.courtlistener.com/recap/gov.uscourts.dcd.281951/gov.uscourts.dcd.281951.29.8.pdf | Filed original EPA Grant Agreement in D.D.C. 1:25-cv-01982, document 29-8, physical pp. 9–10. The award face records the New action, modification 0, 25 November 2024 EPA signature and 29 November 2024 Mailing Date. It does not identify the actual medium or recipient receipt. |
| treasury-timma-97t24301 | dataset | https://api.usaspending.gov/api/v2/awards/ASST_NON_97T24301_068/ | U.S. Treasury award identity, signature date and assistance type fields for FAIN 97T24301. Type 04 project grant classification. |
| epa-selections-summary | official_guidance | https://www.epa.gov/system/files/documents/2024-12/community-change-grants-program-summary-of-selections-december-2024.pdf | EPA December 2024 selections summary, physical p. 9. Identifies Treasure Island Connects and its Track I selection, before award evidence is assessed independently. |
| epa-nofo-mod3-2024 | official_guidance | https://www.epa.gov/system/files/documents/2024-08/environmental-and-climate-justice-community-change-grants-program-notice-of-funding-opportunity-nofo-august-2024.pdf | EPA Modification 3, 6 August 2024, §§II.H, III, V and VI.A. Covers planned instrument, eligibility, review and selection, and distinction between a selection notice and a signed award notification. Study-specific applicability is required. |
| epa-track-i-oig | official_guidance | https://www.epa.gov/system/files/documents/2026-03/_epaoig_20260304-26-e-0016_cert_.pdf | EPA OIG report 26-E-0016, 4 March 2026, programme workflow in physical pp. 12–17. Supports potential administrative and review stages, handling of oral presentations across review cycles and aggregate historical context. It supplies no case route for Treasure Island. |
| epa-award-documentation | official_guidance | https://www.epa.gov/grants/understanding-your-award-agreement-documentation-responsibilities-and-terms-and-conditions | EPA general award documentation distinguishing provided award agreement, recipient acceptance and later actions. Actual historical issue media remain case-dependent. |
| unsd-cpc-3-2025 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | CPC v3.0 explanatory notes pp. 493–494, environmental protection programme administration and adjacent exclusions. |
| eu-pef-2021 | method_factor | https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Recommendation (EU) 2021/2279, Annex I §§4.4.3–4.5. Supports foreground processes, representative data and allocation by measured physical relationships. |
| itu-l1410-2024 | standard | https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ITU-T L.1410 November 2024, §§7.1.5, 7.2.3.5 and 7.3.3.9. Supports ICT boundaries and infrastructure use allocation over appropriate operational or lifetime bases. |
