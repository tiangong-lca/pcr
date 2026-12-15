---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-other-public-order-and-safety-affairs
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Completed FEMA emergency drinking-water assistance order at first authorized state acceptance

## 1. Scope and Applicability

This PCR covers one FEMA-coordinated domestic peacetime-disaster drinking-water administrative assistance order, formally approved and completed at the first verifiable custody acceptance by the authorized state recipient for the approved order scope. Begin with the first documented federal administrative receipt of the linked qualifying state request. Include case validation, authorized order preparation and approval, case-linked fulfillment administration, administrative verification and official evidence of state custody at the qualifying handover. The approved order is the reference unit. Water production, independent commodity transportation and subsequent state custody work are outside.

On 21 October 2024 FEMA reported 13.2 million liters of water delivered to states affected by Hurricane Helene. The 4 October release separately reported more than 12.6 million liters shipped to the region at that point. Those are aggregate date- and stage-specific observations, without case identifiers, matched state acceptance or physical work quantities. They corroborate actual federal relief supplies to states. Do not infer that the two quantities refer to identical orders, derive elapsed times or case burdens from them, or use one shipment as proof of order completion.

If delivery is staged, keep one approved order key and reconcile distinct receiving records. An early accepted partial shipment does not produce the reference item if the complete approved scope lacks order-level acceptance. Count one at the first date the authorized state accepts the completed approved scope as the order, including an officially revised scope only when its authorization, completed scope and level of acceptance are verifiable. If earlier incomplete states are followed by valid order acceptance, keep earlier attributable administrative work within that same order. Do not count claimant pickups, later downstream distribution, a repeat receipt, after-gate update or administrative closure as separate outputs.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.public-administrative-services-related-to-other-public-order-and-safety-affairs |
| classification_refs | CPC 3.0 91290 Public administrative services related to other public order and safety affairs (narrower scope) |
| covered_products | First officially accepted, completed FEMA-coordinated drinking-water assistance order from an eligible State request during domestic peacetime disaster response |
| excluded_products | Water production or market delivery, utility operation, independent carrier transportation, fire protection or civil defence, financial grant/payment, subsequent state and local distribution or end-user pickup |
| representative_product | FEMA domestic disaster drinking-water administrative assistance order first accepted by the authorized state recipient |
| production_route | Eligible state request, federal scope review and authorization, documented administrative verification of supply custody and acceptance, order-level matched state handover |
| market_state | Completed authorized federal relief administrative order accepted by the state |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Administer an eligible federal domestic disaster drinking-water assistance order and formally transfer custody of its authorized completed scope to the state |
| How much | One distinct authorized completed order at first verified order-level state acceptance of the approved scope |
| How well | Confirm the authorized parties and eligible type, linked request and approved order version, complete approved scope (or valid revised scope), and matched first authorized state acceptance and its order-level receiving evidence |
| How long or cycle | From official linked state request receipt to the first verified order-level state custody acceptance covering the approved scope, including contemporaneous evidence creation required to complete that handover |
| reference_flow_link | `first_completed_state_water_order` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | FEMA domestic disaster drinking-water administrative assistance order first accepted by the authorized state recipient |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | domestic peacetime disaster and FEMA authority; eligible state requesting and receiving roles; deidentified original approved order and linked versions; authorized drinking-water scope or documented revision; separate batch and quantities status; verified first complete order-level custody acceptance showing approved scope; linked receiving evidence for that first order-level state acceptance; administrative execution and disjoint outside transport or supply; declared cohort and provider stage coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| approved_order_first_acceptance | Completed custody at order scope | Distinct authorized drinking-water orders accepted at state level | item | Count once when the authorized recipient first confirms order-level acceptance of the completed approved scope and traceable receiving record, with authorized revision evidence where used. Distinguish batch, dispatch, arrival, acknowledgement, partial receipt and order closure. Unaccepted, returned or pending orders without first full qualifying acceptance add no reference output. Do not count water volume, shipments, duplicates, distribution sites or recipients as order units. |
| custody_amount_reconciliation | Separate commodity custody quantities and administrative first acceptance | Observed accepted volume or mass with records and compatible conversions | recorded source unit | Record and reconcile the actual authorized and accepted water quantities, with batch units and rejected, held or unresolved quantities distinguished. Measure physical units only from verified records with compatible conversion when needed. Keep that water flow balance separate from this product's administrative inventory count and exclude production and consumption of water. Do not infer a volume or mass from programme reporting. |
| administrative_activity_basis | Actual in-person or digital transfers and pre-acceptance administration | Measured admin physical effort and support resources | row unit | Measure actual verified office/contact, document or commissioned administrative work, recording and controls needed for order approval and state receiving. Distinguish execution actor, modality and shared pool at the acceptance edge. Use administrative observed time, asset/full-life activity and actual support, not liters delivered, quantity targets or calendar hours waiting for cargo. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | First linked documentary receipt by the federal programme from an authorized state requesting entity for the qualifying domestic disaster drinking-water order. |
| starting_condition_role | Starts the case and identifies the state and federal administrative roles that actually handled the case. General preincident stockpiles, water treatment, declarations and independent preparation are outside. |
| product_classification_scope | CPC 3.0 91290 includes public administration connected to emergency supplies for domestic peacetime disasters. The narrower output is FEMA-supported federal water order administration to state acceptance, distinct from 91250 preparedness and civil defence, 91260 actual rescue or firefighting, foreign/military aid and water utility services. |
| recursive_input_rule | Carry request, qualified authorized order and completed acceptance evidence forward once. Attribute the measured work of actual commissioned administrative providers and documented case and handover administration. Independent transport, commodities and after-state-acceptance distribution must be treated outside the administrative inventory. |
| upstream_dataset_requirement | Use actual site-region appropriate electricity, recordkeeping, office work, actual support and evidence-handling materials or services and disjoint ICT and equipment stages. No route, addresses or operational positions are required for the environmental inventory. |
| disclosure | Declare authorized authority functions, anonymized order version and scope, actual matched complete acceptance, observed administrative facilities and supplier coverage, measured physical resource status and boundaries. Do not expose recipient individuals, delivery locations, security details or tactical procedures. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| eligible_authority_request | Case intake and authorization roles | Include the actual formal request from an authorized state agency, FEMA validation of eligibility or linked evidence and approved drinking-water assistance scope. Keep disaster declaration, stock planning, civilian preparedness, broader field response, financial assistance payments and ordinary municipal water service outside. A delegated actor must be traceable to an authorized state role at the receiving decision. | unsd-cpc3-2025, fema-distribution-plan-2022, fema-helene-delivered-oct21 |
| verify_scope_and_approval | Scope, authorized revisions and fulfillment administration | Include documented case review, original approval and authorized amendments before acceptance, order tracking in the administrative programme, direct documentation and stated actor participation. Measure actual separately identifiable agency role or ordered supplier support through approval, validation and handover. Do not include commodity water production, inventory build-up, underlying dispatch or standalone carriage as that activity's physical workload. Arrival, shipment and report totals only speak to their recorded stage. | fema-distribution-plan-2022, fema-helene-shipped-oct04, fema-helene-delivered-oct21, eu-pef-2021 |
| order_custody_cut | First complete authorized state acceptance | Match original key, applicable approved scope, count of relevant supporting batch evidence, any approved amendments and documented authorized first order-level state acceptance. Actual in-person handover administration and digitally recorded receipt are both eligible when they carry authority evidence; mere notification, scans or logistics tracking do not prove state custody. Exclude first partial receipt when the approved scope remains incomplete, downstream state redistribution, routine updating and later repeated releases. | fema-distribution-plan-2022, fema-helene-delivered-oct21, fema-helene-shipped-oct04 |
| distinct_admin_support | Direct and commissioned office, document and handover support | Measure actual administrative resources at verified federal, state acceptance and directed supplier stages. Distinguish office material, administrative communication, actual inspection/record service and digital site or equipment used. Capture paper and metered or commissioned resources only when observed. Do not allocate unrelated warehousing, cargo movement, supply production or later water distribution to the activity. Record no personal identifiers, precise operational sites, routes or security information. | fema-distribution-plan-2022, eu-pef-2021, itu-l1410-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| state_order_intake | Official state drinking-water request intake and case linkage | required | Formal request and supportable state role and declared emergency case | Link eligibility and approved programme authority to a traceable request lineage | One linked eligible drinking-water request dossier |
| authorize_water_order | FEMA assistance validation and approved order scope | required | Authorized formal federal assistance order and verified effective scope | Record actual approval, authorized revision and order-level modality excluding commodity production or logistics | One approved scoped drinking-water assistance order dossier |
| accept_state_custody | First verified order-level acceptance by authorized state custodian | required | Complete approved order scope tied to first official accepting record | Verify linked batches and authority, actual scope completion and first custody proof, including contemporaneous receipt | One fully scoped completed assistance order first accepted by the authorized state |
| water_order_support | Federal and state-side acceptance administrative and provider support | required | Actual administrative support attributed before the order-level gate | Separate measured facility, document and digital workflow, administrative handover contributions and useful-life resources | One set of attributable measured resources per verified order |

The atomic cards provide the starting inventory. Include conditional support, supplier and physical media only when evidenced and attributable. Match the inputs and outputs of the two internal dossier transfers on linked records and eliminate them upon consolidation. Record water custody quantities separately as administrative evidence.

### Process: Official state drinking-water request intake and case linkage (`state_order_intake`)

#### Inputs

#### Outputs

##### Product flows

###### Verified state drinking-water assistance request dossier (`verified_state_request_dossier`)

Transfer the linked eligible original state request evidence once. Related corrections or supporting material belong to the same coded case. Count one linked verified original state request per distinct authoritative case lineage where this specific stage is evidenced as reached. Deduplicate amendments, re-uploads and repeat transmissions. Keep distinct cases without a final output; this stage identity does not constrain their cohort total per final output.

- Selected flow: Verified state drinking-water assistance request dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_intake` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_intake`
- Sources: `fema-distribution-plan-2022`, `fema-helene-delivered-oct21`

### Process: FEMA assistance validation and approved order scope (`authorize_water_order`)

#### Inputs

##### Product flows

###### Verified state drinking-water assistance request dossier (`received_state_request_dossier`)

Match the original linked request if accepted for federal review. Retain the documented requester role without personal details. Count one linked request accepted into review per distinct authoritative case lineage where this specific stage is evidenced as reached. Deduplicate amendments, re-uploads and repeat transmissions. Keep distinct cases without a final output; this stage identity does not constrain their cohort total per final output.

- Selected flow: Verified state drinking-water assistance request dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_intake` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_intake`
- Sources: `fema-distribution-plan-2022`

#### Outputs

##### Product flows

###### Authorized drinking-water aid order scope dossier (`approved_water_order_dossier`)

Pass the approved scope and tracked authorized revisions to the state acceptance stage. The approved scope is the baseline for verification of actual completed handover, not its evidence. Count one linked approved order-scope package per distinct authoritative case lineage where this specific stage is evidenced as reached. Deduplicate amendments, re-uploads and repeat transmissions. Keep distinct cases without a final output; this stage identity does not constrain their cohort total per final output.

- Selected flow: Authorized drinking-water aid order scope dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_order` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_order`
- Sources: `fema-distribution-plan-2022`, `fema-helene-delivered-oct21`

### Process: First verified order-level acceptance by authorized state custodian (`accept_state_custody`)

#### Inputs

##### Product flows

###### Authorized drinking-water aid order scope dossier (`received_approved_water_order_dossier`)

Receive the matching authoritative order scope and documented revisions. Retain completed, incomplete and refused batch states for full-scope reconciliation. Count one linked approved order-scope package received by the accepting authority per distinct authoritative case lineage where this specific stage is evidenced as reached. Deduplicate amendments, re-uploads and repeat transmissions. Keep distinct cases without a final output; this stage identity does not constrain their cohort total per final output.

- Selected flow: Authorized drinking-water aid order scope dossier
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_order` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_order`
- Sources: `fema-distribution-plan-2022`, `fema-helene-shipped-oct04`

#### Outputs

##### Product flows

###### FEMA domestic disaster drinking-water administrative assistance order first accepted by the authorized state recipient (`first_completed_state_water_order`)

Output one order at the first verified authoritative state acceptance of its entire completed approved scope. If an earlier shipment was only partially accepted, include linkable earlier administrative activity without adding an order. Exactly one item per unique eligible administrative assistance order at the first verified state acceptance of its complete approved scope. Count split batches and corrected documents within the original order lineage.

- Selected flow: FEMA domestic disaster drinking-water administrative assistance order first accepted by the authorized state recipient
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_accept`
- Sources: `fema-distribution-plan-2022`, `fema-helene-delivered-oct21`, `fema-helene-shipped-oct04`

### Process: Federal and state-side acceptance administrative and provider support (`water_order_support`)

#### Inputs

##### Product flows

###### Commissioned order-acceptance records administration (`commissioned_order_acceptance_admin`)

When required and evidenced, use actually received administrative verification or documentation service from a commissioned provider. Exclude goods handling, independent shipping and the supplier's other work. If embedded, substantiate the distinct scoped administrative share.

- Selected flow: Commissioned order-acceptance records administration
- Flow property / unit: Duration / task-hour
- Amount rule: Attributable quantity from `cp_admin` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_admin`
- Sources: `fema-distribution-plan-2022`, `eu-pef-2021`

###### Outsourced scanning of order receiving documents (`authorized_acceptance_record_scan_service`)

Use observed delivered pages for verified actual commission. Distinguish a digital scan of a shipment from evidence of order-level acceptance, and separate energy/equipment stages from own-site operations.

- Selected flow: Outsourced scanning of order receiving documents
- Flow property / unit: Number of pages / page
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `fema-distribution-plan-2022`, `eu-pef-2021`
- Range: Accepted scan delivery reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: page/page
  - Basis: Divide attributable delivered page count for scanning commissioned in state acceptance administration by the positive total delivered pages of the same invoiced or accepted scan batch, with the same interpretation of a page for both. Deduplicate retransmissions and keep chargeable attempts and provider equipment scope separately.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Uncoated letter-size office paper (`administrative_order_paper`)

Use actual issue and net consumed sheet counts for authorization, verified receiving or contemporaneous handover record. Do not include supplier packaging, label counts or paper assumed for digital processes.

- Selected flow: Uncoated letter-size office paper
- Flow property / unit: Number of items / sheet
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `fema-distribution-plan-2022`, `eu-pef-2021`
- Range: Administrative print stock consumption share
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: sheet/sheet
  - Basis: Divide attributable consumed sheets by the positive consumed sheet count of the same letter-stock batch and period after reconciling inventories, issue, return, and documented spoilage. Subtract separately assigned print work only from the matching batch.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Black dry toner used to print authorized order records (`administrative_order_black_toner`)

Use actual attributable toner consumption for printed order work where evidenced. Separate unused material and cartridge body from toner consumed.

- Selected flow: Black dry toner used to print authorized order records
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `eu-pef-2021`
- Range: Provisional dry black toner per monochrome impression
  - Range role: Default estimate (`default_estimate`)
  - Lower: 2e-05
  - Upper: 0.0002
  - Unit: kg/impression
  - Basis: Per actually printed side of standard monochrome office text near rated cartridge coverage. The provisional calculation divides 60–200 g net dry toner by 1,000–3,000 printed sides. Check net consumable and actual yields for the device and exclude cartridge housing. Observe reprints separately from delivered pages.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Externally supplied room occupancy for documented administrative handover (`actual_acceptance_room_service`)

If externally purchased and identifiable in an actual case, use attributable room area and occupied duration, with provider electricity, facility and asset coverage kept disjoint.

- Selected flow: Externally supplied room occupancy for documented administrative handover
- Flow property / unit: Area-time / m²·h
- Amount rule: Attributable quantity from `cp_admin` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_admin`
- Sources: `fema-distribution-plan-2022`, `eu-pef-2021`
- Range: Contracted room occupancy attribution check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: m²·h/m²·h
  - Basis: Actual contracted area-hours attributed to verified state acceptance administration divided by positive area-hours of the same shared room hire after removing excluded bookings and directly assigned portions. Use a compatible floor-area convention and mutually exclusive room intervals or disjoint spatial shares where concurrent users occupy the room.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Metered grid electricity for order administration (`order_admin_site_electricity`)

Separate measured office/admin work from goods warehousing and distribution operation. Use matching office case workload with meter scopes, and avoid counting hosting or venue-supplier energy twice.

- Selected flow: Metered grid electricity for order administration
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity from `cp_site` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `fema-distribution-plan-2022`, `eu-pef-2021`
- Range: Allocated quantity against the reconciled parent meter
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Electricity attributed to verified order administration through accepted handover kWh divided by the positive residual kWh of the separately verified order administration office meter, without goods handling or distribution. Subtract all separately assigned draws on that same parent meter and period first. Preserve the other compatible shares and the unassigned quantity and close the residual balance within measurement uncertainty.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Hosted compute service for order and receipt administration (`water_order_hosted_compute`)

Include observed attributable workload only if delivered as a hosted resource. Document appropriate broad provider energy and capital scope. No platform technology, deployment or quantities are assumed.

- Selected flow: Hosted compute service for order and receipt administration
- Flow property / unit: Compute time / vCPU·h
- Amount rule: Attributable quantity from `cp_ict` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ict`
- Sources: `fema-distribution-plan-2022`, `itu-l1410-2024`
- Range: Hosted compute workload reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: vCPU·h/vCPU·h
  - Basis: Divide vCPU-hours logged for administration of drinking-water orders through state acceptance by positive independently recorded all-user vCPU-hours on that same provider billing pool and interval, using the same execution or reservation definition for both. Exclude separately metered pools and reconcile all other workloads and the unassigned remainder.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `itu-l1410-2024`

###### Hosted data storage for assistance order documentation through first acceptance (`water_order_hosted_storage`)

Measure actual attributable data amount and retained hours prior to first approved order custody acceptance. Keep later archives or duplicate recipient systems separate unless they represent verified disjoint in-scope roles.

- Selected flow: Hosted data storage for assistance order documentation through first acceptance
- Flow property / unit: Storage-time / GB·h
- Amount rule: Attributable quantity from `cp_ict` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ict`
- Sources: `fema-distribution-plan-2022`, `itu-l1410-2024`

###### Fixed-network voice service for order administrative coordination (`water_order_fixed_line_voice`)

Measure actual case-linked in-gate administrative call duration. Exclude provisioning, dispatch supervision and general public information. Record no phone numbers, routes, site or persons.

- Selected flow: Fixed-network voice service for order administrative coordination
- Flow property / unit: Duration / min
- Amount rule: Attributable quantity from `cp_ict` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ict`
- Sources: `fema-distribution-plan-2022`, `itu-l1410-2024`

###### Office laptop computer for case administration (`water_assistance_office_laptop`)

Use the actual asset or a stage-defined procurement dataset and attributable workload across its full useful life. Exclude ICT capital already supplied in a covered endpoint/provider dataset.

- Selected flow: Office laptop computer for case administration
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `eu-pef-2021`, `itu-l1410-2024`

###### Tablet computer used for documented digital custody acceptance (`water_receiving_admin_tablet`)

Only include when an actual distinct tablet supported the administrative acceptance gate. Attribute measured relevant use against comparable complete life use, preserving separate office, host and material scope.

- Selected flow: Tablet computer used for documented digital custody acceptance
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `fema-distribution-plan-2022`, `eu-pef-2021`, `itu-l1410-2024`

###### Office laser printer for order records (`water_order_record_printer`)

Relate verified printer work and lifetime impressions to the case. Keep leased print service that already includes equipment and metered office energy in disjoint stages.

- Selected flow: Office laser printer for order records
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `eu-pef-2021`
- Range: Per-asset lifetime attribution reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: impression/impression
  - Basis: Divide attributed actual impressions counted at the device, including relevant reprints for one verified office printer by positive whole-life use of the same asset, with the same unit and boundaries and all users covered. Apply the fraction to that one asset and sum across covered assets.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `itu-l1410-2024`

###### Office fit-out for order administration (`water_order_office_fitout`)

If evidenced and separately covered, attribute actual fit-out stage over documented complete-life occupancy, with disjoint responsibility between host office and procured room service.

- Selected flow: Office fit-out for order administration
- Flow property / unit: Area / m²
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `eu-pef-2021`

#### Outputs

##### Waste flows

###### Discarded order working paper sent for evidenced recycling (`order_working_paper_for_recycling`)

Class paper as discarded or retained by actual disposition. Count this exchange only when the receiving route is confirmed as recycling and disclose other or unspecified waste destinations separately.

- Selected flow: Discarded order working paper sent for evidenced recycling
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `eu-pef-2021`
- Range: Provisional mass per verified plain office sheet
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00422
  - Upper: 0.00604
  - Unit: kg/sheet
  - Basis: Per dry whole-sheet equivalent of identified plain office stock in the recorded discard stream. Use actual tared weight for mixed grades, altered moisture, attachments or other material, and verify the receiving route separately. The provisional conversion multiplies 0.2159 × 0.2794 m by 70–100 g/m².
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Waste office laptop sent for documented electronics treatment (`water_order_laptop_e_waste`)

Link each retired laptop or counted homogeneous batch to the verified electronics treatment route. Record net kg of the hardware delivered to the receiving treatment boundary, with packaging tare deducted. Include installed parts as delivered and record separately routed accessories or components separately. Allocate the compatible net mass once using the documented case share of asset use. If a separately declared prospective scenario is used, substantiate net mass for the same device configuration and match the evidenced receiving route. Keep unresolved mass or route explicit.

- Selected flow: Waste office laptop sent for documented electronics treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `eu-pef-2021`, `itu-l1410-2024`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| role_assignment | Distinct federal, state acceptance and provider work | Directly assign measured activities to the documented actor and stage: federal request/approval, provider administrative evidence, state acceptance and its contemporaneous recording. Actual in-person or digital administrative verification is used only when evidenced. Split roles and services so the same joint call, custody check, record transfer or document creation only enters once. Separate any actually commissioned administrative support from underlying supply or distribution services sold with it. | fema-distribution-plan-2022, fema-helene-delivered-oct21, eu-pef-2021 |
| complete_physical_pool | Full shared federal/state work, facilities and ICT | Where more than one use shares a physical administrative resource, subdivide or apply evidenced attributable task hours, initial administrative communications, actual occupied area-time, metered distributed loads or matching observed provider workload. Reconcile each stage-specific pool with all relevant beneficiaries and uses over the same activity scope, including other orders, products, public services, open cases and idle/basic load. Water transferred, mass of commodity and order value are not physical administrative allocation bases. End-user, warehouse or cargo service shares belong outside the represented scope. | fema-distribution-plan-2022, eu-pef-2021, itu-l1410-2024 |
| case_pool_timing | Open, rejected, expired and completed cohort chronology | Track actual eligible order administration even if requests or orders are cancelled, rejected, withdrawn or still incomplete. Closed no-output work attributable to the same service family remains in its relevant physical numerator. Pending partial stages are reconciled across periods; they create no extra output and are counted only once if later completed and accepted. Use a complete original order-acceptance cohort or a defined accounting interval with a matched work-in-progress bridge. Preserve materially untraceable activity for review without silently normalizing it. | fema-distribution-plan-2022, fema-helene-shipped-oct04, fema-helene-delivered-oct21, eu-pef-2021 |
| complete_useful_life | All-user and full-life supplier and equipment stages | Use the actual equipment/service stage type and observed case work with a comparable full-useful-life denominator on the same physical unit. Include all co-users and service life, such as non-disaster workloads, recorded idle or reserved time and replacements. Separate manufacturing, fit-out, routine work, maintenance and final treatment from purchased facility or ICT scope. Do not add facility or provider capital already included elsewhere. | eu-pef-2021, itu-l1410-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_intake | state_order_intake | Authorized state request and federal intake | Masked request and initial review ledger | Unique masked request key, authorized requesting role and disaster scope class, documented intake status, programme applicability, completeness, version dates and verified casework | Match the verified authorization and masked request and distinguish new requests, updates, linked corrected forms and rejected or still-open requests. Receipt alone provides no state acceptance. Track actual federal and state roles and resource effort without names or operational sites. | item; task-hour | Each evidenced administrative event or comparable accounting interval | First official request receipt to authorized intake handover | Relevant requesting state and federal programme casework roles | per reference flow | Anonymous factual authority, receipt/time and matched request evidence |
| cp_order | authorize_water_order | Original federal approval and recorded revised scope if applicable | Order authorization and approved scope change evidence | Linked request/order key, actual authority and applicable case edition, commodity input scope and actual accepted units to track outside the inventory, approval and revised scope/version, preparatory roles and timed administrative work | Verify new order approval, any officially modified scope and authorized state role. Track document and work status by version and case and avoid counting an instruction, amendment, several shipment events or an approval as a completed order. | item; task-hour | Each evidenced administrative event or comparable accounting interval | From verified request review through documented approved scope to the first handover check | FEMA and actual state-side approval contributors or directed service | per reference flow | Approval record, authorized scope/version ledger and accountable role evidence |
| cp_accept | accept_state_custody | Verified first order-level acceptance matching the completed scope | Masked order and authorized state custody or complete-scope acceptance ledger | Same approved order/version, current authorized scope, receiving authority/delegation, linked supporting receipt events, original acceptance status/date, approved and actually received water quantities with units, formally authorized revision where applicable, rejected, returned or pending quantities, actual administrative modality or tasks | Reconcile the original qualified approved scope with matched evidence of completed acceptance and actual date. Compare batches, shipment and arrival states as distinct records and count only the first state acceptance of the completed approved order-wide scope. Treat later notifications as corroboration, not a duplicate event. Record custody amounts separately, excluding routes and delivery particulars. | item; recorded commodity unit; task-hour | Each evidenced administrative event or comparable accounting interval | Approved scope review through first complete state custody acceptance | Verified authorized state recipient and counterpart FEMA administrative role | per reference flow | Role authority and original matched version, scope completion and earliest order-level acceptance evidence |
| cp_admin | water_order_support | In-person or digital administrative verification and receiving support | Administrative task and actual supplier/acceptance work log | Masked case key, fulfillment stage, independent administrative roles and actual in-person/digital event types, observed time, actual supplier deliverables and room use, nonoverlap with outside supply or logistics | Verify real administrative preparation, handover, evidence capture and state acceptance checking, with separate time and room/ICT workloads for actual role and administrative mode. If outsourced, attribute only the documented distinct service and avoid counting supplier tasks also reported by the state or federal provider. No logistics details necessary. | task-hour; m²·h | Each evidenced administrative event or comparable accounting interval | In-gate administrative checking and documented acceptance activities | Federal office or authorized state receiving administration, including directed administrative providers | per reference flow | Observed or evidenced scope-specific work, role match and space/ICT coverage |
| cp_media | water_order_support | Actual administrative use of documents and retention, recycling or other disposal | Administrative media/scan logs and traceable disposition record | Material form, sheets/area/observed grammage, printed quantity, actual returned/retained and waste mass and destination, actual delivered scan pages and overlap boundaries, toner consumed | Reconcile actual medium movements through the relevant order-based administrative work, separately from shipment labels and commodity packaging. Use actual documents or scans only where performed. Distinguish retained, unused and discarded paper and treatment paths with real evidence, no retrospective guess of volumes. | sheet; kg; page | Each evidenced administrative event or comparable accounting interval | Actual eligible use through the acceptance gate and corresponding verified treatment | Actual administration office and instructed record provider or waste treatment service | per reference flow | Measured issue/use, accepted external document service and waste-destination records |
| cp_site | water_order_support | Metered administrative facility use and occupied space | Actual meter and physical all-user area/time or work log | Broadly applicable facility and utility market, total metered amount and interval, documented own case and other occupiers/use or actual base/idle load, outsourced service inclusions | Verify electricity for the administrative function or allocate compatible measured shared load. Remove separate warehousing, water handling and downstream distribution as distinct physical users. Check boundaries with room and ICT supplier quantities and rely on the whole administrative activity pool without site identifiers. | kWh; m²·h | Each evidenced administrative event or comparable accounting interval | Matching actual meter and occupation period | Broad verified office function and supplier utility regions | per reference flow | Meter and physical causal allocation all uses and coverage |
| cp_ict | water_order_support | Actual order records and supporting telecommunications | Masked digital workload measures and provider coverage registry | Service provider and relevant broad electricity region, actual compute or storage quantities and duration, call-minute support, inclusion of energy or asset stages and all supported users and baseload | Measure attributable case-linked processing, first receipt records, actual communication and retention prior to gate, and allocate all-user physical workload. Treat routine retention or field tracking after acceptance as outside. Separate in-house power and services such as voice, storage and case compute to avoid counting a covered stage twice. Do not export platform configurations or actual accounts. | vCPU·h; GB·h; min | Each evidenced administrative event or comparable accounting interval | Actual administrative workload to first state acceptance | Actual broad region and service provider or government role | per reference flow | Measured compatible workload and declared provider stage boundaries |
| cp_assets | water_order_support | Disjoint asset stages for actual order support | Actual equipment or fit-out use, lifecycle and retirement records | Actual broad device type and owner role, observed workload or area-time, full use including other use and idle share, asset lifespan evidence, production/replacement and treatment coverage, physical waste amount and receiver evidence | Use the same physical driver for recorded case use and comparable observed or justified full useful-life use. Split actual manufacturing, maintenance, use and treatment stages and verify any already bought with other supplier roles, equipment services or premises. Avoid deploying site or equipment operational details in data outputs. For retired laptops, record device configuration or batch and item count, net kg with the tare measurement, and the corresponding treatment receipt or traceable configuration and receiving-route evidence for a declared scenario. | item; m²; use-hour; kg | Each evidenced administrative event or comparable accounting interval | First-order administration in-use activity; actual or documented complete useful life for denominator | Broad verified equipment ownership and supply regions and actual treatment recipient | per reference flow | Comparable complete lifespan and case usage documentation and receiving treatment if used |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_first_completed_order | Distinct complete accepted order scope | N = count of distinct eligible approved original order keys with verified first state custody acceptance for the completed authorized scope within the cohort. If the scope was revised, match approval of that scope and evidence of completing it. Receipts which do not establish completion and order-level acceptance contribute zero to N. | Matched request, approved original or revised scope and accepted authority event | Verified first completed state-accepted orders, item | fema-distribution-plan-2022, fema-helene-delivered-oct21, fema-helene-shipped-oct04 |
| reconcile_water_custody | Accepted volume or mass, only as custody evidence | Keep an order-level non-reference custody ledger. Classify each distinct batch quantity once as accepted, rejected, returned or pending. Reconcile confirmed accepted quantities against the approved scope, remove documented reversals only if already included in accepted totals, and retain all scope still incomplete. Compare any formally approved revised scope to actual completed receiving. Use actual source units and documented equivalent conversion. Leave insufficiently compatible quantities unresolved instead of assuming water density or container size. | Actual approved scope and receiving quantity per distinct validated batch, each unit | Custody reconciliation and documented scope completion, not an order multiplier | fema-distribution-plan-2022, fema-helene-delivered-oct21, fema-helene-shipped-oct04 |
| bridge_pending_and_closed | Matched administration cohort and periods | For a bounded observation interval and matching physical unit: closed-family quantity = verified opening pending quantity + observed current accrued quantity − matched closing pending quantity, adjusting explicitly for unrelated stages and pooling. A completed order cohort carries earlier observed work only once under the same lineage. Preserve closed no-output work in the corresponding service family and no output in N. | Relevant administrative workload, cross-period statuses of eligible orders and closed no-output resources | Reconciled physical quantities and traceable case-resource status | fema-distribution-plan-2022, eu-pef-2021 |
| share_resources | Partitioned administrative resource pools | Allocated case quantity = distinct provider/site pool quantity × attributable case physical work / total compatible physical work across all users. Use the same resource time and units, reconcile idle or baseline use and separately describe any unresolved balance. For verified paper when needed kg = sheets × verified sheet area m² × grammage g/m² / 1000. Compute record storage as observed occupied GB × in-scope elapsed hours, summed over disjoint intervals. | Actual resource total then matched recorded workloads and relevant compatible stored, paper or service measurements | Compatible attributed physical exchange quantities | fema-distribution-plan-2022, eu-pef-2021, itu-l1410-2024 |
| full_life_share | Asset or meeting venue stage | Allocated phase quantity = distinct stage amount × in-scope case use / total comparable use over complete useful life. Use the same physical driver and actual or documented expected full life basis. Include other users, administrative/nonadministrative activity, shared supplier stages and idle load with distinct boundary allocations. Prevent double inclusion of the same device manufacturing or end-of-life stages. | Actual site/equipment, separately evidenced stage quantity and life-use activity | One case-administrative attributed amount for the distinct stage | eu-pef-2021, itu-l1410-2024 |
| per_accepted_order | Every nonfixed inventory exchange | Result per order = (reconciled direct administrative quantity + nonoverlapping allocated administrative quantity) / N. Require N > 0 and complete material traceable physical resource coverage. Fixed reference quantity is one item. Commodity quantities and deliverable water volumes do not enter the administrative normalization. | Actual physical office/provider quantities and unique complete custody-confirmed count | Distinct physical administrative exchange per accepted completed order | fema-distribution-plan-2022, eu-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_match_complete_acceptance | Full authorized scope and actual first acceptance | Identify matched original authorization, permissible and authorized revised scope where relevant, documented actual supported state role, earliest complete approved scope at order-level acceptance, and corresponding receiving proof for that first order-level acceptance. Treat partial receipt, uncertain completion and mere acknowledgment separately. Do not assume that actual custody took place at the date of a public release. | Masked case, approval/version, eligible receiving role and actual complete case status |
| quality_record_physical_basis | Real resource data and supplier/non-disclosure scope | Collect actual administrative work and physical quantity, keeping provider and stage scopes compatible with event dates and actual modes. Mark estimates, observed zero, inapplicable and unclear data independently. Do not infer a specific administrative technology, personnel, location, or physical work from press announcements. | Physical workload and supplier acceptance, actual meter and material use evidence |
| quality_study_denominator | Complete physical pools and comparable cohort | Require an actual completed-order N and full matching physical denominators; keep material gaps open. Establish custody balance separately. Use the 4 and 21 October programme aggregates in their recorded scope only. Direct water production, transport, downstream distribution and commodity quantities do not constitute administrative burden defaults. | Linked order ledger, supply reference, no-output resource record and total physical pool evidence |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_first_eligible_completed | First documented order-level handover | Verify domestic peacetime public emergency water aid, authorization, actual complete approved scope and state recipient custody at the first complete acceptance. Require approval of any officially revised scope and completion evidence on that scope. No counted output for an earlier partial shipment receipt, rejected amount or duplicate notice. | unsd-cpc3-2025, fema-distribution-plan-2022, fema-helene-shipped-oct04, fema-helene-delivered-oct21 |
| validate_disjoint_acceptance_process | Matched request and order records, admin roles and actual milestones | Check both internal dossier transfers, FEMA authorization and government recipient role, actual case evidence and disjoint supplier-stage contribution. Distinguish order-level custody from tracking, dispatch or physical arrival status. Keep independent carrier scope, commodity production, inventories and later state or local receipt and distribution outside. | fema-distribution-plan-2022, fema-helene-shipped-oct04, fema-helene-delivered-oct21 |
| validate_water_balance_and_n | Physical custody balance versus administrative output | Check actual recorded compatible authorized and accepted quantities, batch retention and documented revisions/returns without duplicate counts. A public delivery total or water-volume denominator cannot supply an order quantity. Verify scope separately from physical fulfillment work and keep absent underlying case records as a limitation. | fema-distribution-plan-2022, fema-helene-shipped-oct04, fema-helene-delivered-oct21, eu-pef-2021 |
| validate_physical_allocation | Historical actual resources and administrative stage scope | Validate actual resource circumstances, atomic rows, compatible units, available physical denominators, same-cohort no-output work and whole-life attribution including all users. Exclude unrelated state distributions and protective or tactical information. Unresolved actual quantities and identity matches must be explicit. | eu-pef-2021, itu-l1410-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Upon publication, `secondary_dataset` for FEMA-linked administration of one domestic disaster drinking-water order through first authorized state acceptance. |
| downstream_use | Use one accepted order as an administrative input in a downstream emergency drinking-water programme LCA. Keep water production and distribution in separate inventories. |
| allowed_use | Reuse only for comparable completed orders with matching authorized state acceptance, programme scope, participating authorities, resource evidence and provider coverage. Reconcile shared administrative support already counted elsewhere. |
| excluded_use | Operational delivery or site logistics comparison, water product footprint, independent freight or storage, household receipt, claims/finance, civil defence, ongoing distribution and other separate supply services. |
| required_metadata | Authorized FEMA and recipient roles and applicable scope, original order and revision history, verified actual completion and acceptance, breadth of physical administrative workload and available bases. |
| required_quality_disclosure | Separate shipment and custody evidence, actual resource measurement completeness, any unresolved case status or supplier scope, and privacy-safe reporting boundaries. |
| update_trigger | New authorized programme or scope regime, verified receipt methods, physical supplier or operating stages, or improved case evidence availability. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Frozen CPC 3.0 Explanatory Notes original PDF pp. 496–497; 91290 peacetime domestic emergency supply public administration and distinct 91250 and 91260. |
| fema-helene-delivered-oct21 | official_guidance | https://www.fema.gov/ht/print/pdf/node/686867 | FEMA 21 October 2024 public release, English report body, physical PDF p. 2, actual 13.2 million liters delivered to states affected by Helene. Programme-level occurrence and no matched order, record-level acceptance or administrative volumes asserted. |
| fema-helene-shipped-oct04 | official_guidance | https://www.fema.gov/print/pdf/node/685851 | FEMA 4 October 2024 release, original PDF p. 1, more than 12.6 million liters shipped to the region. Different stage, date and receiving scope from the 21 October delivery report. |
| fema-distribution-plan-2022 | official_guidance | https://www.fema.gov/sites/default/files/documents/fema_distribution-management-plan-guide-2.0.pdf | FEMA Distribution Management Plan Guide 2.0, January 2022, physical PDF p. 24 §2.9 formal Federal Request Process and p. 33 §6 state/federal custody-handoff context. Planning guidance identifies roles rather than establishing a documented Helene order, actual scope completion or amount of work. |
| eu-pef-2021 | standard | https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Corrected EU Recommendation 2021/2279 Annex I §§3.2.1, 4.4.4 and 4.5 for reference unit, capital goods and physical administration-activity share. No numeric values adopted. |
| itu-l1410-2024 | standard | https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ITU-T L.1410 (November 2024), §§7.2.3.5 and 7.3.3.9, ICT provider/asset boundaries and full-use physical basis. No specified FEMA technology presumed. |
