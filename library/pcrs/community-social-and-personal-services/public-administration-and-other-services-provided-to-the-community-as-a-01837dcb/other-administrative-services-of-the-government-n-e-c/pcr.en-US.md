---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.other-administrative-services-of-the-government-n-e-c
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# First activation of a central government common-supply purchasing framework lot

## 1. Scope and Applicability

This PCR covers the establishment and first operational availability of one separately authorized UK central government purchasing framework lot for common office supplies available to multiple eligible public bodies. The output is the central administrative capability made available to those bodies under that lot's first effective framework version. Begin with the first documented authorized common purchasing specification or traceably related preparation for the procurement exercise. Include only lot-attributable public-authority work and directed preparation or commissioned support. Finish once the qualifying version is binding and first officially available to eligible buyers for use.

Crown Commercial Service (CCS) supplied the central RM6299 Office Solutions framework before the agency name changed to Government Commercial Agency (GCA). The replacement award notice MAY478570 states that Lot 1 was awarded and records contract conclusion on 23 April 2024. The GCA agreement identifies the awarded multisupplier Lot 1 and the same date as framework start. These records evidence an actually launched service. They do not establish its exact first operational buyer availability time, initial supplier population or casewise resource amounts. Obtain the operative signed award instruments and first authorized buyer access or equivalent contemporaneous activation record for a study. The replacement publication and its earlier version refer to the same traced award lineage.

The tender specification and latest tender notice can precede the final authorized lot configuration. Reconcile branch, scope and version changes and assign actual work to the activity responsible for them. The Lot 1 award notice reports an eAuction in its lot-specific account as well as a procurement-wide statement of intended method. Verify actual task and platform data for the model, including when a different documented route was used. The notice's 13 submitted electronic tenders are bid events, not central activated lots, deliveries or verified individual appointments. A Northern Ireland collaborative call-off under this lot is a separate downstream purchase. Later changes, individual call-off or goods supplied do not add a central lot.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.other-administrative-services-of-the-government-n-e-c |
| classification_refs | CPC 3.0 91199 Other administrative services of the government n.e.c. (narrower scope) |
| covered_products | Original first operationally available lot in the defined public central purchasing framework for common supplies |
| excluded_products | General government-wide policy and fiscal decisions, individual end-user purchases, vendor award events counted alone, subsequent framework management, physical trade, delivery and consumed supplies |
| representative_product | First-activated central government common-supply purchasing framework lot |
| production_route | Common specification and lot authority, issued competition, bid and price evaluation, approvals and appointments, first evidenced availability |
| market_state | Binding, first authorized usable central lot |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Make one legally established, usable lot available to eligible public bodies for common office supply purchasing under a central framework |
| How much | Count one distinct initial lot at first effective authorized operational availability, across all linked supplier appointments |
| How well | Verify the central government authority, public buyer group and supplies scope, approved lot award, initial effective version and official activation with buyer eligibility enabled |
| How long or cycle | From the first linked authorized common-supply procurement preparation through first operational availability of the central lot. Operational resource use after that point is excluded. |
| reference_flow_link | `first_available_framework_lot` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | First-activated central government common-supply purchasing framework lot |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | central purchasing authority and public role; procurement jurisdiction and applicable regime; eligible multi-agency buyer scope and common supplies; distinct framework identifier and final lot identity; linked draft lots and decision record with first effective award version; required appointment execution and approval records; verified first eligible buyer availability; covered cohort and preparation with actual applicable route; resource site and provider with lifecycle coverage |

Declare all qualifiers in dataset metadata, process descriptions, reference-flow documentation or equivalent fields. Use tracked case keys without tender contents or account details.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| measure_first_lot | Original effective lot and actual activation | Count of distinct initial operationally available lots | item | Count the first time both binding framework authority, including required appointing instruments, and authorized operational availability for eligible buyers are evidenced. Use the later documented gate if they are separate. Link framework, final lot and tracked version. A signing, advance notice, new attachment, reissued notice, change in supplier listing, separate award notice or call-off is not a second activation. |
| measure_lot_lineage | Predecessor scopes, bids, auction and evaluation activity | Stage-specific authority workload and physical quantities | recorded source unit | Bridge earlier lot definitions to final work and record unsuccessful and cancelled branches. Distinguish bid version/event counts from evaluation time, quality checking and auction or sealed price workload, and operational measures for each actual resource. Count or decision time alone cannot proxy all activity. Avoid exposing individual tender responses. |
| measure_physical | Facilities, platform, travel and authority samples or media | Separate physical quantities with compatible allocation drivers | row unit | Measure actual meter use, room occupation, route transport, observed physical media and samples, and specific platform workload of the relevant stage. Keep material inspection, consumable use, return or discard separately documented. Do not infer quantities from catalogue amounts, framework values, supplier submission counts or catalogue goods. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | First documented authorized cross-government common purchasing preparation linked to the reference lot's procurement lineage. |
| starting_condition_role | Opens the authority's shared framework work and identifies contributing providers and commissions. Include early scoping only when case-linked and actual. |
| product_classification_scope | Internal common-supply purchasing administration of a central public authority. Provisional CPC 91149 positively included central supply and purchasing operations. Whole UN correspondence runs via 1.1 91149 to 2 and 2.1 91199. CPC 3.0 group 911 retains the residual 91199, with separate overall, fiscal, personnel, sector and environmental administration. The bounded interpretation of comparable modern central purchasing in 91199 is an inference from these sources and functions. The sources do not supply an exact official crosswalk into CPC 3.0. |
| recursive_input_rule | Carry common specifications, evaluation and execution records forward once. Track input works by the central purchasing authority, documented time of participating public staff and separable directed supplier work. Use a delivered service dataset or its disjoint underlying work stages and exchanges. Exclude private staff bid preparation and downstream buyer activity. |
| upstream_dataset_requirement | Reference geographically appropriate real facilities, business transport, actual samples and printed media, host and data transmission services, and relevant capital and treatment. Reconcile contracting-body, platform, building and transport provider stages explicitly. |
| disclosure | Publish anonymized role, framework and lot identity, version and recorded evidence states for first access, observed tender and provider routes, date and quantity gaps and regional resource boundaries. Do not include protected bidder documentation, credentials or price sheets. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| common_scope_authority | Authorized common procurement preparation | Include actual category definition, cross-agency shared specification, lot design, approval and documented preparatory meetings or market engagement attributable to the central work. Distinguish government-wide policy or sovereign overall affairs (91111/91119), general government finance and fiscal services (91112), diversified sector and environmental programme administration (9112, 9113, 9114), and personnel services (91191). A publicly consumed product that happens to be tendered does not determine the CPC class of the authority's shared procurement service. | unsd-cpc3-2025, unsd-cpc-provisional-91149, unsd-cpc-provisional-to-11, unsd-cpc-11-to-2, unsd-cpc-2-to-21, ccs-office-solutions-award, gca-rm6299-framework |
| authority_competition | Invitation, authority evaluation and actual procurement modalities | Include the central issuance of tender resources, actual qualifying receipt, clarifications, eligibility checks, quality scoring, moderation, evidenced price evaluation or eAuction activity, and authorized technical verification if used. Include the authority-controlled platform and contracted evaluators in attributable stages. Exclude independent vendor preparation, travel, general marketing and product development. Evidenced samples delivered for central evaluation enter only for the accepted scope and actual receipt, testing, return, retention or treatment. Do not include all shipment quantities that may eventually be supplied. | ccs-office-solutions-award, gca-rm6299-framework, ccs-annual-report-2023-24, eu-pef-2021 |
| award_activation | Binding version, suppliers and first official availability | Include the central award record, required internal approvals, applicable pause/review work and initial appointment instruments, eligible buyer instructions, and the actual first authority release enabling eligible buyers to use the awarded lot. Publication of the award and the framework start date may corroborate but do not alone confirm time and mode of usable availability. Include the contemporaneous evidence record needed for first activation and exclude later support, administration, supplier changes, reopened issues and duplicate reports. | ccs-office-solutions-award, gca-rm6299-framework |
| stage_disjoint | Public authority and provider operations through activation | Keep goods procurement at bidder or user end, wholesale and distribution, user call-off decisions and supplier fulfilment outside. Count documented common framework-stage authority effort and the fraction of agencies supplying joint specifications, approval or launch. Disclose actual electricity, water, meeting and travel, office media, evaluation samples, digital platform and treatment only in distinct roles and stage scopes. Partition actual all-user and lot workloads before attributing central digital or physical support. | gca-rm6299-framework, ni-dof-rm6299-calloff, ccs-annual-report-2023-24, eu-pef-2021, itu-l1410-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| scope_lot | Common-supply requirement and lot lineage | required | Central authority and linked multi-agency requirement | Specify common supplies and identify related framework lots and predecessor branches | One linked and authorized specification dossier |
| run_competition | Central competition, bid review and moderation | required | Traceable published or otherwise officially authorized competition | Collect case-linked tender issues, queries and actual received bids, stage workload and documented evaluation mode | One validated evaluation dossier with final lot trace |
| approve_award | Framework award approvals and initial supplier appointments | required | Documented authority lot decision in the final operative version | Record verifiable lawful award, relevant appointees and all necessary approvals and instrument versions | One authorized initial awarded lot dossier |
| activate_lot | Authorized first eligible-buyer lot availability | required | First binding and verifiably usable original lot | Issue actual operative buyer access, reconcile framework control and first availability event | One original framework lot first made usable |
| support_lot | Physical and digital support before first availability | required | Measured attributable public or commissioned support through activation | Reconcile facility, ICT, travel, equipment lifecycle and materials work across cases and lots | One set of measured exchanges per first available lot |

Match the three internal dossier pairs within the same lot or traceable lineage and prevent duplicate attribution of common work. Conditional exchanges require evidence of actual occurrence. Add a distinct atomic exchange and collection protocol for each other material energy carrier, sample, consumable, transport mode, asset or waste where observed, with nonoverlapping boundary and supplier coverage.

### Process: Common-supply requirement and lot lineage (`scope_lot`)

#### Outputs

##### Product flows

###### Authorized lot specification dossier (`authorized_common_specification`)

Pass the identified common requirements, primary buyer scope and allocated initial work to the tender stage. Trace older versions to a final lot or cancelled branch.

- Selected flow: Authorized lot specification dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_scope` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_scope`
- Sources: `ccs-office-solutions-award`, `gca-rm6299-framework`

### Process: Central competition, bid review and moderation (`run_competition`)

#### Inputs

##### Product flows

###### Authorized lot specification dossier (`received_common_specification`)

Match the delivered framework specification and actual issued tender version. Use a single traceable version lineage even when multiple lots share an issue.

- Selected flow: Authorized lot specification dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_scope` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_scope`
- Sources: `ccs-office-solutions-award`, `gca-rm6299-framework`

###### Uncoated A4 photocopier paper supplied as a lot evaluation sample (`a4_evaluation_sample`)

Use only verified samples designated and received for authority evaluation. Record accepted units, consumed trial sheets, retained balance, returns and actual disposition. An item on a bidder's price schedule does not establish sample delivery.

- Selected flow: Uncoated A4 photocopier paper supplied as a lot evaluation sample
- Flow property / unit: Number of items / sheet
- Amount rule: Attributable quantity from `cp_samples` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_samples`
- Sources: `ccs-office-solutions-award`, `eu-pef-2021`

#### Outputs

##### Product flows

###### Validated lot bid evaluation dossier (`validated_lot_evaluation`)

Transfer the traceable authority evaluation and actual route to initial award. Include adverse and successful bid-review work with the same lot or shared pool.

- Selected flow: Validated lot bid evaluation dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_review` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_review`
- Sources: `ccs-office-solutions-award`, `gca-rm6299-framework`

###### Unused uncoated A4 evaluation sample paper returned to its supplier (`returned_a4_evaluation_sample`)

Record actual released returns with transfer evidence, distinguishing in-scope reverse transport from retained and discarded materials. Returned sheets yield no automatic avoided production credit.

- Selected flow: Unused uncoated A4 evaluation sample paper returned to its supplier
- Flow property / unit: Number of items / sheet
- Amount rule: Attributable quantity from `cp_samples` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_samples`
- Sources: `ccs-office-solutions-award`, `eu-pef-2021`
- Range: Verified sample return fraction
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: sheet/sheet
  - Basis: Returned unused A4 sheets divided by the independently counted positive accepted sample lot for that tender. Reconcile test consumption, retained sheets and disposal in the same lot. Exclude routine office paper and resupplied replacement lots.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `ccs-office-solutions-award`, `eu-pef-2021`

##### Waste flows

###### Uncoated paper from evaluation sample tests sent for evidenced paper recycling (`discarded_evaluation_paper`)

Measure discarded sample paper only when evidence confirms this recycling destination. Record other outcomes separately and preserve unresolved waste quantity or destination.

- Selected flow: Uncoated paper from evaluation sample tests sent for evidenced paper recycling
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_samples` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_samples`
- Sources: `ccs-office-solutions-award`, `ccs-annual-report-2023-24`, `eu-pef-2021`
- Range: Documented paper discard balance
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: Divide the measured mass in kg of the separately ledgered A4 evaluation sample lot discarded through this exchange’s documented treatment route by the independently reconciled positive mass in kg of matching paper issued to the same work. Use dry paper substrate mass for both quantities and match the lot and period. Include opening stock actually used, exclude returns, and reconcile retained records, dispatched records and other treatments separately. Remove or correct for toner, moisture, bindings and contaminants. Enter zero only when the disposition ledger confirms zero discarded mass for this exchange’s route. Paper sent to another documented route is recorded there.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `ccs-office-solutions-award`, `eu-pef-2021`

### Process: Framework award approvals and initial supplier appointments (`approve_award`)

#### Inputs

##### Product flows

###### Validated lot bid evaluation dossier (`received_lot_evaluation`)

Accept the corresponding lot evaluation. Align authorized award version to earlier scoring and moderation records without copying amounts across lots.

- Selected flow: Validated lot bid evaluation dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_review` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_review`
- Sources: `ccs-office-solutions-award`, `gca-rm6299-framework`

#### Outputs

##### Product flows

###### Authorized original framework lot award dossier (`authorized_lot_award`)

Transfer final lot scope, recorded approval and required signed appointments or equivalent recognized award records to activation. Treat all those instruments as one lot dossier.

- Selected flow: Authorized original framework lot award dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_award` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_award`
- Sources: `ccs-office-solutions-award`, `gca-rm6299-framework`

### Process: Authorized first eligible-buyer lot availability (`activate_lot`)

#### Inputs

##### Product flows

###### Authorized original framework lot award dossier (`received_lot_award`)

Match the award party and initial binding version to the internal lot activation approval. Later supplier transfers or notices use a separate provenance state.

- Selected flow: Authorized original framework lot award dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_award` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_award`
- Sources: `ccs-office-solutions-award`, `gca-rm6299-framework`

#### Outputs

##### Product flows

###### First-activated central government common-supply purchasing framework lot (`first_available_framework_lot`)

Output one lot when the initial operative terms and authoritative proof of actual eligible-buyer availability are matched for the same final lot.

- Selected flow: First-activated central government common-supply purchasing framework lot
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_activation`
- Sources: `ccs-office-solutions-award`, `gca-rm6299-framework`

### Process: Physical and digital support before first availability (`support_lot`)

#### Inputs

##### Product flows

###### Hosted virtual compute for central framework tender casework (`tender_ordinary_compute`)

Use observed authority tender setup, submission acceptance, eligibility checks and approval workload. Exclude other lots, duplication from separately charged eAuction workload and supplier bid preparation.

- Selected flow: Hosted virtual compute for central framework tender casework
- Flow property / unit: Compute time / vCPU·h
- Amount rule: Attributable quantity from `cp_platform` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_platform`
- Sources: `ccs-office-solutions-award`, `ccs-annual-report-2023-24`, `itu-l1410-2024`

###### Hosted virtual compute for the observed central lot eAuction (`auction_compute`)

For an actually executed electronic price event, use event-specific hosted compute and disjoint boundaries, or split shared platform totals using measured activity. Omit this row on another route unless the event was evidenced.

- Selected flow: Hosted virtual compute for the observed central lot eAuction
- Flow property / unit: Compute time / vCPU·h
- Amount rule: Attributable quantity from `cp_platform` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_platform`
- Sources: `ccs-office-solutions-award`, `ccs-annual-report-2023-24`, `itu-l1410-2024`

###### Hosted digital storage for tender evaluation and activation records (`bid_document_storage`)

Use attributable data size and elapsed storage through first availability. Reconcile retained copies and other tenants, later storage and provider capacity stages.

- Selected flow: Hosted digital storage for tender evaluation and activation records
- Flow property / unit: Storage-time / GB·h
- Amount rule: Attributable quantity from `cp_platform` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_platform`
- Sources: `ccs-office-solutions-award`, `ccs-annual-report-2023-24`, `itu-l1410-2024`

###### Contracted data transmission for central tender submissions (`central_bid_data_transfer`)

If actually separated from hosted computation and storage, capture transferred data for the authority's tender acceptance and covered interactions. Distinguish measured bytes from storage size and exclude bidder networks outside the supplied interface.

- Selected flow: Contracted data transmission for central tender submissions
- Flow property / unit: Data volume / GB
- Amount rule: Attributable quantity from `cp_platform` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_platform`
- Sources: `ccs-office-solutions-award`, `ccs-annual-report-2023-24`, `itu-l1410-2024`

###### Grid electricity delivered at the central framework casework office (`lot_office_grid_power`)

Use locality-specific power quantities from actual meter and matched case stage, room or staff load. Keep ICT provider and landlords' covered stages separate.

- Selected flow: Grid electricity delivered at the central framework casework office
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity from `cp_site` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `ccs-annual-report-2023-24`, `eu-pef-2021`
- Range: Reconciled residual-pool share
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Divide the allocated shared central purchasing casework office kWh excluding supplier testing, rooms and ICT by the independently recorded matching residual total after subtracting directly assigned uses from quantity and driver. Require a positive balance, compatible site/provider, period, stage and unit, and reconcile noncase and unassigned use. Add disjoint direct use separately. Zero means a documented zero share.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Metered mains water supplied to the central framework office (`lot_office_tap_water`)

Use attributable metered water with all users and the genuine occupier share. Record purposes and compatible regional upstream supply rather than use a location average as case evidence.

- Selected flow: Metered mains water supplied to the central framework office
- Flow property / unit: Volume / m³
- Amount rule: Attributable quantity from `cp_site` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `ccs-annual-report-2023-24`, `eu-pef-2021`
- Range: Reconciled residual-pool share
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: m³/m³
  - Basis: Divide the allocated shared mains water volume from the framework office meter after excluding externally supplied venue water by the independently recorded matching residual total after subtracting directly assigned uses from quantity and driver. Require a positive balance, compatible site/provider, period, stage and unit, and reconcile noncase and unassigned use. Add disjoint direct use separately. Zero means a documented zero share.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Externally provided meeting-room service for central award moderation (`lot_meeting_room`)

Allocate verified actual attributable room area-time for market engagement, moderation or required approval where procured. Supplier energy, water and building coverage must not recur as separate quantities.

- Selected flow: Externally provided meeting-room service for central award moderation
- Flow property / unit: Area-time / m²·h
- Amount rule: Attributable quantity from `cp_site` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `ccs-annual-report-2023-24`, `eu-pef-2021`

###### Rail passenger service for documented central framework work (`official_rail_travel`)

Record actual rail legs used for attributable procurement or moderated review. Allocate shared legs by purpose, distance and persons and retain supplier system boundaries.

- Selected flow: Rail passenger service for documented central framework work
- Flow property / unit: Transport work / passenger-km
- Amount rule: Attributable quantity from `cp_travel` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`
- Sources: `ccs-annual-report-2023-24`, `eu-pef-2021`

###### Road courier service for central lot evaluation samples (`sample_road_courier`)

Where directed and attributable, measure route, sample payload and matched deliveries and returns. Allocate only actual moving load or stop service on disjoint transport stages.

- Selected flow: Road courier service for central lot evaluation samples
- Flow property / unit: Transport work / tonne-km
- Amount rule: Attributable quantity from `cp_travel` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`
- Sources: `ccs-office-solutions-award`, `ccs-annual-report-2023-24`, `eu-pef-2021`

###### Uncoated A4 office paper for procurement case documents (`tender_a4_office_paper`)

Record actual issued and consumed sheets for tender issue, evaluation and signing. Keep procurement samples and downstream call-off supplies separate from authority stationery.

- Selected flow: Uncoated A4 office paper for procurement case documents
- Flow property / unit: Number of items / sheet
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `ccs-office-solutions-award`, `ccs-annual-report-2023-24`, `eu-pef-2021`

###### Black dry printer toner used for central procurement casework (`tender_black_toner`)

When document printing actually occurs, use observed consumed toner mass with documented stock/calibration if needed. Separate empty cartridges from toner remaining and count them only as separately evidenced exchanges.

- Selected flow: Black dry printer toner used for central procurement casework
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `ccs-annual-report-2023-24`, `eu-pef-2021`

###### Laptop computer used by central procurement staff (`buyer_case_laptop`)

Apply stage-specific shares using actual relevant case time and the same all-user physical driver over the full useful life. Treat operating and retirement quantities only in disjoint stage datasets.

- Selected flow: Laptop computer used by central procurement staff
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ccs-annual-report-2023-24`, `eu-pef-2021`, `itu-l1410-2024`

###### Office fit-out for authority framework work (`case_fitout_area`)

Allocate the documented fit-out stage by full-life area-time and observed lot use. Report lease and venue coverage and do not include a duplicate building stage.

- Selected flow: Office fit-out for authority framework work
- Flow property / unit: Area / m²
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ccs-annual-report-2023-24`, `eu-pef-2021`

#### Outputs

##### Waste flows

###### Discarded central tender working paper sent for recycling (`central_paper_recycling`)

Distinguish retained records and discarded material. Use this exchange only if the actual recipient or route confirms recycling; record material sent elsewhere or unresolved destinations independently.

- Selected flow: Discarded central tender working paper sent for recycling
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `ccs-annual-report-2023-24`, `eu-pef-2021`
- Range: Documented paper discard balance
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: Divide the measured mass in kg of routine tender working paper outside the sample trial stream discarded through this exchange’s documented treatment route by the independently reconciled positive mass in kg of matching paper issued to the same work. Use dry paper substrate mass for both quantities and match the lot and period. Include opening stock actually used, exclude returns, and reconcile retained records, dispatched records and other treatments separately. Remove or correct for toner, moisture, bindings and contaminants. Enter zero only when the disposition ledger confirms zero discarded mass for this exchange’s route. Paper sent to another documented route is recorded there.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `ccs-office-solutions-award`, `eu-pef-2021`

###### Waste laptop computer delivered to evidenced electrical equipment treatment (`case_laptop_e_waste`)

Attribute only actual or traceably specified end-of-use equipment sent for a separate treatment stage. Check that neither the ICT service dataset nor the capital inventory already includes the same treatment.

- Selected flow: Waste laptop computer delivered to evidenced electrical equipment treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ccs-annual-report-2023-24`, `eu-pef-2021`, `itu-l1410-2024`
- Range: Provisional bare office laptop mass screen
  - Range role: Default estimate (`default_estimate`)
  - Lower: 1
  - Upper: 3.5
  - Unit: kg/item
  - Basis: Per complete buyer office laptop with its integral battery and no accessories, shipment packaging or other electronics. Screening assumes a 0.2–0.6 kg battery plus 0.8–2.9 kg of display, enclosure, boards and other internals for ordinary office portables. Replace with the exact model or receiving weight. Use actual records for other device classes and separately removed batteries.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| separate_actual_roles | Authority, joint clients and physical suppliers | Assign measured authority-paid and directed sourcing support to the actual work packages by resourcing responsibility, contributor, site, time and use. Jointly specified, reviewed or approved tasks are one recorded physical event even if multiple agencies or providers record them. Model attributable central services from stage-specific supplier data or disjoint operating quantities. Distinguish participant departments' contribution to the shared lot from their later buying and vendors' own tender work. | ccs-office-solutions-award, gca-rm6299-framework, ni-dof-rm6299-calloff, eu-pef-2021, itu-l1410-2024 |
| pooled_lot_work | Multiple lots, failed bids, unlaunched branches and shared reserve | Subdivide actual dedicated specifications, adjudication and release first. Allocate the remainder by comparable measured staff-work time and stage-specific platform workloads, verified venue occupancy or actual trip quantity. Include all contributing and competing lots, withdrawn and failed bids, buyer groups, noncase activity and actual idle/base load in the matched physical data. Count closed nonoutput work attributable to the eligible central service family in its reconciled resources. Separate materially unrelated work and do not use tender value, fees, bidder counts without measured equivalent workload, future purchasing or product units as allocation bases. | ccs-office-solutions-award, ccs-annual-report-2023-24, eu-pef-2021, itu-l1410-2024 |
| work_cohort_bridge | Period and case lineage accounting | Use a first-availability cohort with earlier actual case work carried forward and a disclosed complete physical pool, or a bounded period with a reconciled opening/closing work-in-progress bridge. Track pending lot and unsuccessful preparation resources and their temporal destinations. Prevent omission or duplication from applying both numerator methods to the same work. If the denominator equals zero or material cross-period or all-user pools are unresolved, show the residual physical quantities rather than per-lot results. | ccs-office-solutions-award, gca-rm6299-framework, eu-pef-2021 |
| full_life_stage | Complete useful life of assets, venue and provider stages | Use specific equipment time, full-lifetime building or fit-out area-time or documented provider processing/service availability for the matching asset stage quantity. The denominator covers every use over complete useful life including other framework stages and actors and applicable idle capacity. Document extrapolation from actual logs, stage technologies, maintenance, replacement and treatment. Site, venue and provider data must not overlap with separate assets or operation. | ccs-annual-report-2023-24, eu-pef-2021, itu-l1410-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_scope | scope_lot | Shared need, authorization and lot lineage | Authority sourcing mandate, buyer/specification and publication version register | Authority, framework, tracked original and changed lot IDs, actual requirements, versions, activity times, participant role and use, actual published tender keys | Link early consultations and specifications, precursor lot versions and revised invitations to actual later work. Preserve withdrawn and cancelled branches, actual government roles, and one active administrative specification per tracked case lineage. Split joint specification work by measured contributor task time. | item; task-hour | Per observed operation or reconciled accounting window | First linked authorization through actual tender issue | Central team, contributing buyers and commissioned offices | per reference flow | Dated linked authorization and specification versions, lot change mapping and consultations |
| cp_review | run_competition | Procurement issue, authority bid work and evaluation | Versioned tender, clarification, bid receipt and evaluation ledger | Final lot and related branches, bid event and revisions, authority reviewers and task time, channel, pricing route, witnessed auction or sealed tender record, decision trace | Join submitted, withdrawn, unsuccessful, repeated and successful bid versions to actual observed central review. Record distinct scoring or moderation activity, actual pricing route and cross-lot tasks. Keep supplier bid-file contents or costs outside the inventory. Use matching tender event and actual resource measurements. | item; task-hour | Per observed operation or reconciled accounting window | Tender issue through approval-ready evaluation | Central authority, directed reviewer sites and e-procurement service | per reference flow | Notice, independent case version log, partial and common tasks and observed tender system use |
| cp_samples | run_competition | Central evaluation material custody and disposition | Actual sample acceptance, test, use, return and treatment record | Bid or sample token, approved specification, count, paper area/grammage or actual mass, condition, retained items, test-run consumption, return destination, discarded quantity and actual treatment | Physical evaluation samples enter only if their receipt and purpose are verified within the authority's defined work. Reconcile flows by batch, the conversion basis and trial-only resources. Separate held stock, verified return and discarded material. Book recycling only with an actual treatment destination and no automatic reuse credit. | sheet; kg | Per observed operation or reconciled accounting window | Actual authority evaluation receipt through first activation | Assessing office, verified courier and reuse or treatment provider | per reference flow | Acceptance and condition register, work sheet record, verified return/retention and treatment evidence |
| cp_award | approve_award | Authorization and signing of original lot | Dated award decision and appointing instruments | Original lot and approved version, authority authorization, linked supplier appointment instruments, effective regime, review tasks, signed event/status, changes and notices | Match operative signatures and approvals, record all appointments required to activate and reconcile award notice and replacement. Retain dates of entry into force and selection or later vendor change separately where identifiable. Do not use counts of suppliers as lot units. | item; task-hour | Per observed operation or reconciled accounting window | Final adjudication through verified binding lot award | Central authority, recorded approval and actual instructed providers | per reference flow | Signed initial instruments or equivalent official execution confirmation, approval and effective-version crosswalk |
| cp_activation | activate_lot | First usable lot made available | Authority activation and authorized buyer availability evidence | Initial adopted lot/version, effective condition and date, buyer types granted access, actual release state and timing, authoritative buyer procedure, duplicate flags | Verify the first point when both binding award and actual access to use the lot are checked. Capture first authorized buyer-facing availability evidence without requiring a purchase or recording credentials. Treat changes, post-activation call-off and distribution as other operations. | item | Per observed operation or reconciled accounting window | Binding initial award preparation through first eligible availability and its contemporaneous proof | Central authority and authorized buyer interface | per reference flow | Versioned activation record, eligibility criteria and documented actual availability |
| cp_platform | support_lot | Lot-specific ordinary tender and eAuction workloads | Procurement service event logs, provider telemetry and scope declarations | Provider and region, application workload, auction/price route and non-overlap state, data transferred and stored, vCPU and occupied time, all active and idle users and lots, energy and asset stage coverage | Link actual announcement, intake, review, price event and activation work to the correct account and measuring interval. Allocate platform-wide shared stages including nonwinning and unrelated lots only by matching physical workloads. Separate hosting, retained storage and supplier-backed transmission. Do not infer per-lot compute from an eAuction intent or supplier counts. | vCPU·h; GB·h; GB | Per observed operation or reconciled accounting window | Observed lifecycle of tender work to first lot availability | Actual authority platform or provider region | per reference flow | Matched workload logs, pool idle and total reconciliation and supplier coverage |
| cp_site | support_lot | Metered authority facilities and attributed meeting space | Meter, booked/actual meeting times and asset or lease coverage | Facility and occupied spaces, energy, water, all eligible pool occupants/noncase uses, room actual floor area and use time, supplier coverage stages | Match building billed or submetered quantities to facility scope, interval and all actual users or other physical metered basis. Distinguish attributable meeting work with assigned rooms and time and avoid repeating services included in an external venue dataset. | kWh; m³; m²·h | Per observed operation or reconciled accounting window | Actual occupancy and meter/venue matching interval | Central or participant office locations and supplier venue | per reference flow | Utility or facility provider records, compatible site pool and actual room data |
| cp_travel | support_lot | Attributable official travel and qualifying sample freight | Observed trip and transport/return event records | Task, actual mode and legs, applicable rail route and passenger count, sample load and carrying vehicle or licensed provider, return and stops, dates, overlap and distance | Tie recorded official trip or directed sample shipping to preparation or evaluation work. Attribute only separable institutional shares and ascertain routing, actual load and other beneficiaries. Reconcile separately procured logistics with any wider supplier inventory. | passenger-km; tonne-km | Per observed operation or reconciled accounting window | Actual in-scope activities through first activation | Observed route/rail market and logistics pickup and delivery locations | per reference flow | Attendance and actual trip or transport proof and physical driver |
| cp_media | support_lot | Case document material, consumption and treatment | Document issue and stock, print, retained/waste and disposal records | Procurement job and actual media quantity, document issue and printing logs, sheet dimensions/grammage, toner consumption and stock checks, retained and discarded mass, receiver and disposition | Trace initial work leaves, contract documentation, actual stock use and outbound waste to the same resource period. Verify the intended medium and version and the actual discard route. Record waste by its observed handling destination and keep unresolved amounts or destinations explicit. | sheet; kg | Per observed operation or reconciled accounting window | Linked preparation through first lot availability | Authority or commissioned document provider and waste receiver | per reference flow | Lot statement with supplies and disposition records |
| cp_assets | support_lot | Capital asset stage and equipment treatment use | Asset, occupancy, workload and retirement records | Asset owner/type and documented lifetime, supply and fit-out boundaries, observed in-scope use, complete use by all users and idle or reserved capacity, stage failure and replacement, treatment asset mass and receiver | Calculate partial physical quantities per material stage from actual used equipment or premises with a full-life documented use pool. Reconcile supplier platform, office service or lease assumptions. Record verified or traceably specified end of life and maintenance without overlap with direct asset operation. | item; m²·h; use-hour; kg | Per observed operation or reconciled accounting window | Whole lifecycle for denominators; actual relevant gate use for numerator | Identified office/venue, managed hosting or waste treatment providers | per reference flow | Asset ID, full useful life/activity and real stage and receiving records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_n_lots | Distinct first lot availability | N = count of distinct verified framework and original final lot keys for which initial operative award and actual eligible-buyer availability first coexist in the cohort. Any publication, participant appointment, call-off, amendment or goods shipment contributes zero additional outputs. | Lot registry, original signed instrument and activation evidence | Eligible lots (item), one reference item per lot | ccs-office-solutions-award, gca-rm6299-framework |
| calc_cross_period | Closed family quantity and pending workload | Same-unit closed-family quantity = opening linked unfinished quantity + newly observed attributable quantity − traceable closing unfinished quantity. Reconcile cancelled and nonwinning but in-scope closed work with the cohort and stage pool. For a completion cohort track direct and applied pool shares longitudinally under the same lot/year linkage. | Work-status ledger, physical task or resource amounts and bounded period disclosures | Reconciled physical quantity by closed or still-open accounting scope | ccs-office-solutions-award, eu-pef-2021 |
| calc_shared_load | Shared lot, authority, venue and platform quantities | Attributed quantity = disjoint provider/site resource pool quantity × attributable lot physical work / complete all-user physical work for the same interval and stage. Carry independently justified base load allocations and check the sum of uses and unresolved shares against observed totals. | Meter or ICT provider quantity, active and idle time, supplier stage record and verified all-lot workloads | One shared physical resource quantity with its attributed basis | ccs-annual-report-2023-24, eu-pef-2021, itu-l1410-2024 |
| calc_physical_conversion | Physical material and travel exchanges | Reconcile accepted sample units with destructive consumption, actual returns, in-gate closing retained stock and each discard destination as disjoint outcomes. A nondestructive test is an activity rather than an extra sample quantity. Reconcile trial remnants and consumed media by mass with the actual receipt and disposition records. Paper mass kg = sheets × observed sheet area m² × grammage g/m² / 1000 when compatible. Passenger-km or tonne-km = sum of observed leg distances times observed persons or attributable mass in tonnes, with distance and load matched. | Sample batch balance, material specifications, actual legs, passengers, sample load and provider scope | Physical paper/route measures with explicit units | ccs-office-solutions-award, ccs-annual-report-2023-24, eu-pef-2021 |
| calc_lifecycle_share | Each disjoint asset lifecycle stage | Quantity attributed to the lot in one stage = documented whole-stage quantity × actual in-boundary lot use / complete-life physical use. Track all competing users and all actual and justified expected time. Keep each production, maintenance, renewal or waste outcome stage and its operation disjoint. | Life stage totals, observed allocation driver and complete physical life-use pool | Allocated physical asset stage share | ccs-annual-report-2023-24, eu-pef-2021, itu-l1410-2024 |
| calc_per_lot | Nonfixed service inventory | Quantity per lot = reconciled direct quantity plus nonoverlapping allocated quantity for the closed service scope, all divided by N. Require N > 0 and consistent cohort and all-user coverage. The reference output is one item. | Matched observed and allocated quantities, actual first lot count | One physical flow quantity per first operational lot | ccs-office-solutions-award, gca-rm6299-framework, eu-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_first_activation | Original central lot and eligibility | Identify both binding award and first actual availability with linked dated, versioned and authority-specific evidence. A general start date or a later public award notice can support evidence of operation but cannot supply an exact first-access record. | Award instruments/authority register and actual activation or eligible buyer release evidence |
| quality_branches | All relevant authority and supplier roles and lots | Verify original and withdrawn/revised options, actual price review modality, technical scope, and unrelated versus joint work allocation. Do not use stated plans as actual case or resource facts. No required evidence includes protected bidder contents. | Version crosswalk, supported workload and supplier-stage audit evidence |
| quality_pool_balance | Physical reconciliation and resource gaps | Record observed, modeled, zero, not applicable and unresolved quantities separately for samples, media, power, transport, asset, ICT and treatment. Use annual agency data for context, never for assumed lot quantities. Disclose traceable error controls and data variation. | Original evidence, site and provider workload, all-user and stage reconciliations |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_original_lot | Qualifying first central lot | Verify a central government administrative operator, common supply scope, multiple eligible public institutions and an original independently identifiable lot. Count authorized first actual lot availability only with linked initial award and activation records. Reject mixed call-off and product-boundary scopes. | unsd-cpc3-2025, ccs-office-solutions-award, gca-rm6299-framework, ni-dof-rm6299-calloff |
| validate_procurement_stages | Request, competition, evaluation and original release | Confirm matched internal specification, evaluation and award dossiers. Trace predecessor versions and actual award conditions and route. Exclude duplicate records, auction that was only planned, nonworking offerings, later management and all vendor bid preparation and operations outside directed authority supply. | ccs-office-solutions-award, gca-rm6299-framework |
| validate_atomic_stages | Independent material and supplier flows | Check atomic named exchanges, compatible units and traced data, sample return and waste balances, actual supplier scope and no double counting in direct and outsourced stages. If a flow identifier or material quantity is unresolved, preserve and disclose the issue before any dataset qualification. | ccs-annual-report-2023-24, eu-pef-2021, itu-l1410-2024 |
| validate_all_work | Whole period, users, asset life and cohort | Verify all-user denominators including documented unsuccessful and cancelled work, and trace pending resources across study periods. Require nonzero eligible output, evidenced whole life, correct geography, and full separation of central work from future purchaser and supplier operations. | ccs-office-solutions-award, gca-rm6299-framework, ccs-annual-report-2023-24, eu-pef-2021, itu-l1410-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Use the per-lot inventory as an administrative input in a broader study of UK central common procurement, or compare equivalent first-availability cohorts using the declared legal regime and contributor coverage. |
| allowed_use | Comparison of equivalent authorized framework lots with verified first availability and compatible geographic and contributor coverage. |
| excluded_use | Comparison of selected products or fulfilment, admitted supplier intensity, end-user call-off or procurement amounts, private purchasing and performance after activation. |
| required_metadata | Operating authority, procurement regime, business roles, framework and lot with approved signature/availability provenance, physical inventory, allocations, cohort and supplier stage scope. |
| required_quality_disclosure | Actual version and exact gate status, valuation-independent physical activity evidence, unresolved types and amounts, lifetime and nonoutput attribution. |
| update_trigger | Changes in operating authority, regulatory regime, mandated procurement stage, ICT and provider coverage or the relevant methodology evidence. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | UNSD CPC Version 3.0, PDF pp. 489–494, group 911, distinct public finance, overall services, personnel and sector functions, and residual subclass 91199. |
| unsd-cpc-provisional-91149 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/9/91149 | UNSD CPC Provisional 91149 explanatory note, positive historical inclusion of central supply and purchasing operations. |
| unsd-cpc-provisional-to-11 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/tables/CPC/CPCprov_CPCv11/CPCprov_CPCv11.txt | Official Provisional to CPC 1.1 comparison, line 1054 (91149 to 91149), distinct 91119 line 1039. No partial marking in these rows. |
| unsd-cpc-11-to-2 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/tables/CPC/CPCv11_CPCv2/CPCv11_CPCv2.txt | Official CPC 1.1 to CPC 2 comparison, line 2851 (91149 to 91199), distinct 91119 line 2837. The rows mark both sides nonpartial. |
| unsd-cpc-2-to-21 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/tables/CPC/CPCv2_CPCv21/cpc2-cpc21.txt | Official CPC 2 to 2.1 comparison, line 2804 (91199 to 91199), distinct 91119 line 2790. The rows mark both sides nonpartial. Does not provide a 3.0 correspondence. |
| ccs-office-solutions-award | official_guidance | https://www.sell2wales.gov.wales/search/show/search_view.aspx?ID=MAY478570 | CCS Office Solutions, replacement award notice MAY478570, §§I.2/I.4, II.2.14, IV.1, V.2 and VI.3. Establishment, performed eAuction as reported in the Lot 1 text and a 23 April 2024 contract conclusion. No original execution/activation record or resource quantities. |
| gca-rm6299-framework | official_guidance | https://www.gca.gov.uk/agreements/RM6299 | RM6299 Office Solutions, Key facts, awarded Lot 1, Buyer documents and How to buy. Framework start 23 April 2024 and current distinction of framework access, direct award and further competition for call-offs. Today's roster and amendments do not establish any original use date. |
| ni-dof-rm6299-calloff | official_guidance | https://www.finance-ni.gov.uk/articles/dof-collaborative-arrangement-provision-office-supplies | Northern Ireland Department of Finance, Contract information ID 5139006, distinct collaborative user purchase with 1 April 2025 commencement under RM6299 Lot 1. This does not mark first framework activation. |
| ccs-annual-report-2023-24 | official_guidance | https://assets.publishing.service.gov.uk/media/669e734fce1fd0da7b592a6b/CCS_annual_report_and_accounts_web_version.pdf | CCS Annual Report and Accounts 2023/24, PDF pp. 30–35, sustainability report. Actual office, travel, waste and water resource reporting, and organizational use of public cloud. Organizational coverage does not establish a specific procurement site's route or quantities. |
| eu-pef-2021 | standard | https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Corrected EU 2021/2279 Annex I, §§3.2.1, 4.4.3–4.4.4 and 4.5, functional unit, transport and capital data and physical shares. |
| itu-l1410-2024 | standard | https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ITU-T L.1410 (11/2024), §§7.2.3.5 and 7.3.3.9, device and provider stages and allocation of shared ICT resources. |
