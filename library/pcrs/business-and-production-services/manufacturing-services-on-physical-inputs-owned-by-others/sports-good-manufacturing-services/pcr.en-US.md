---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.sports-good-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract first stringing of new tennis rackets

## 1. Scope and Applicability

Apply this rule to paid workshop first stringing of a conventional lawn-tennis racket. The customer delivers a new frame that has never been strung and the new, compatible string for the order. The customer retains title to both principal inputs and the completed racket throughout. The service makes one complete racket ready for play at its first verified physical handoff. Require the job record to distinguish the paid service from a sale of goods, prove the frame's original unstrung state and match the supplied string and completed racket to the order.

The UNSD CPC 3.0 subclass 88905 and Division 88 place fee-based manufacture on another party's physical inputs within the manufacturing-service classification. Subclass 38440 in group 384 covers tennis rackets as goods. This first-stringing route is one subset of 88905. The original California Board of Equalization letter for Annotation 435.1700 records paid original stringing with a customer's new frame and new string and distinguishes it from work on a used racket. Its account supports the physical and transaction distinction. The classification follows UNSD. Merchant of Tennis distinguishes unstrung and factory-strung goods and shows separate stringing charges and labour-only service for customer-supplied string. Ipontennis distinguishes new-store sales from work on owner rackets and describes workshop compatibility review. The contemporary terms do not document one completed job meeting both input ownership and first-stringing conditions. Verify those conditions for each job.

Exclude every restring, including a new racket that was factory-strung or had its first strings removed before receipt. Repair and maintenance of sporting goods fall under subclass 87290 where applicable. Work to adjust, upgrade or modify an existing racket, manufacture the bare frame or string, prepare a provider-owned racket for sale, or string any other type of sporting equipment falls outside this rule. Exclude offsite transport, coaching, play, later service and end of life.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.sports-good-manufacturing-services |
| classification_refs | CPC 3.0 Sports good manufacturing services, narrower first-stringing route under subclass 88905 |
| covered_products | Fee-based first stringing of a new, never-strung conventional tennis frame using the new compatible string supplied by the owner |
| excluded_products | Complete goods and component sales, own-stock manufacture, all restrings, repair, adjustments and upgrades, other types of rackets and downstream activities |
| representative_product | One first-stringing service resulting in one complete customer-owned tennis racket accepted for first use |
| production_route | Receive and identify the unstrung frame and new string, check fit, install the first string bed, inspect and record physical handoff |
| market_state | First accepted physical handoff at the workshop to the owner or authorized receiver, with documented service fee and continuing owner title |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | First stringing and handoff of a conventional tennis racket made playable from the owner's new, never-strung frame and compatible new string |
| How much | One completed service for one unique accepted racket |
| How well | The declared frame and string match the work order. The shop records that the complete string bed, frame condition and assembly fit pass the order's documented release checks before physical handoff. |
| How long or cycle | From workshop custody receipt to first accepted physical handoff. Include attributable pre-release rework and close related stock and reject dispositions within the declared cohort, with carryovers reconciled. |
| reference_flow_link | `first_stringing_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract first-stringing service for a new tennis racket |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | workshop and station; fee and continuing customer title; order and unique racket ID; original never-strung intake evidence; frame model and condition; string type and construction with lot or packet ID; order acceptance criteria and physical handoff time; measured activity period and scope; rework and routes for returns and waste; utility coverage and allocation |

One service item corresponds to one accepted racket. The finished racket's physical return is a separate custody movement. Ready for play refers to documented completion and work-order fit at the gate.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_item_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one item for each unique frame with verified eligibility, required release checks and first accepted physical handoff. A hold, rejected job, duplicate scan, extra pull, repeated attempt or replacement after handoff adds no reference item. |
| `matched_service_basis` | all inventory rows | Number of items | Item(s) | Normalize each attributable exchange by the accepted service item count for the same workshop, defined cohort and reporting cutoffs. Keep the measured numerator in its own unit. A positive release count is required to report normalized results. |
| `string_quantity_basis` | issued string, retained string, unused returns and trimmings | Length `838aaa23-0117-11db-92e3-0800200c9a66` | m | Record actual net quantities for each string separately on a common measurement state including matched measurement conditions. If reporting mass on a separate row, weigh it directly or use an independently measured lot-specific kg per m for the same string and measurement state. Preserve original readings and uncertainty. Keep only one burden link for the same physical string portion. |
| `electricity_basis` | metered electricity | Energy `f6811440-ee37-11de-8a39-0800200c9a66` | kWh | Retain interval meter readings and convert kWh to MJ using the factor 3.6 if required. Resolve overlap between station and shared meters before normalization. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified customer-owned never-strung new tennis frame and matching customer-owned new string physically received at a declared workshop |
| starting_condition_role | Custody receipt of finished components ready for the first stringing operation |
| product_classification_scope | A fee-paid first stringing on owner inputs under subclass 88905, ending with an accepted complete racket under continuing owner title |
| recursive_input_rule | Keep physical frame, string and completed-racket custody records distinct from the service. Keep staging, pre-release rework and work in process internal to the service. Link the completed service once in a downstream racket goods model. |
| upstream_dataset_requirement | Link provider supplies and attributable actual treatment in the service model. Pass receipts, returns and measured losses of owner components to the racket model so its upstream component burdens are recorded once, including extra material consumed by losses. |
| disclosure | Declare receipt and handoff evidence, ownership and fee, included workshop loads, separate upstream linkage and the treatment or custody responsibility for residuals. |

### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_eligibility` | actual order | Confirm paid first stringing, continuing owner title, a new never-strung frame and compatible new owner string. A physically empty used or previously factory-strung frame is ineligible. Identify title and the paid service from the order and fee receipt or settlement evidence. | `unsd-cpc-3-2025`, `california-boe-tennis-1954`, `merchant-tennis-stringing-faq` |
| `boundary_workshop_gate` | provider foreground | Include custody intake, compatibility and condition checks, staging, first string-bed installation, trimming, inspection, attributable cleanup, correction and actual handoff. Count only the first accepted physical transfer after the order checks pass. If work is held or rejected, record the cause, custody and fate and keep the activity separate from an accepted transfer. | `california-boe-tennis-1954`, `ipontennis-stringing-terms`, `yonkers-tennis-pro-shop` |
| `boundary_physical_linkage` | material ownership and outside stages | Keep title and custody evidence for the frame, string, completed racket and unused returns. Document separate physical goods, repair and transport stages. Link each material supply and waste treatment once and keep any owner-retained residual in its actual state with custody recorded. | `unsd-cpc-3-2025`, `california-boe-tennis-1954` |
| `boundary_claims` | release and product performance | Use work-order inspection and handoff to confirm completion. Product durability, playability beyond the defined handoff checks, improvement over another racket and standards compliance require independent evidence. | `ipontennis-stringing-terms` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `string_and_release` | First stringing, inspection and handoff | `required` | Every eligible paid first-stringing order at the declared workshop | Workshop foreground from custody intake through accepted handoff | 1 Item(s) of first-stringing service |

The row examples for string and trimmings apply only to documented polyester monofilament. For another compatible string or a mixed string bed, record each actual product and its matching residues as individual exchanges by identity and lot, with separate quantities. Keep releases of unused string under customer custody separate from waste. Record each actual ancillary supply, waste and identified direct emission separately if present. Reusable workshop tools remain equipment, with any study-required equipment burden declared separately. Distinguish documented absence from a missing record.

### Process: First stringing, inspection and handoff (`string_and_release`)

#### Inputs

##### Product flows

###### New unstrung tennis racket frame (`frame_received`)

Count distinct eligible frames that enter the defined order cohort, including frames subsequently rejected or lost after intake. Record the opening stock separately and reconcile it with new receipts and returns.

- Selected flow: New unstrung tennis racket frame
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable cohort quantity divided by accepted service items
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `california-boe-tennis-1954`

###### New polyester monofilament tennis string (`polyester_string_received`)

Record the net measured length of the customer-supplied lot crossing intake when this product is actually used. Preserve lots through opening stock, issues, incorporated length, returns and trimmings. Identify packaging separately.

- Selected flow: New polyester monofilament tennis string
- Flow property / unit: Length / m
- Amount rule: Attributable cohort quantity divided by accepted service items
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `california-boe-tennis-1954`, `ghg-protocol-product-2011`

###### Low-voltage electricity (`station_electricity`)

Use the measured supply applicable to the workshop. Include attributable station draw and separately reconciled shared workshop loads. For a manual station, verify the absence of powered station draw separately from any shared load. Before linking a native exchange, verify the site supply identity and document how its actual flow property, unit and amount represent the metered electrical energy.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable cohort quantity divided by accepted service items
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-protocol-product-2011`

###### Paper handoff tag (`paper_tag_input`)

When used, record the mass of the paper handoff tags actually consumed in scope. Keep externally added shipping labels and reusable job tags outside this consumable row.

- Selected flow: Paper handoff tag
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort quantity divided by accepted service items
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `yonkers-tennis-pro-shop`, `ghg-protocol-product-2011`

#### Outputs

##### Product flows

###### Contract first-stringing service for a new tennis racket (`first_stringing_service`)

This row is the sole quantitative reference. Record one service item for each accepted first physical handoff with a unique frame and completed work order. Rework and custody transfers have separate records.

- Selected flow: Contract first-stringing service for a new tennis racket
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `california-boe-tennis-1954`

###### Accepted first-strung tennis racket (`accepted_racket_return`)

Record the matched accepted physical return under unchanged customer title. The goods custody record supplies the frame reconciliation and has no second reference output or co-product credit.

- Selected flow: Accepted first-strung tennis racket
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable cohort quantity divided by accepted service items
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `yonkers-tennis-pro-shop`

###### Unused polyester monofilament tennis string (`unused_polyester_string_return`)

Measure usable returned material from this lot at its recorded state and match the return to the owner. Keep it separate from incorporated string and trimmings.

- Selected flow: Unused polyester monofilament tennis string
- Flow property / unit: Length / m
- Amount rule: Attributable cohort quantity divided by accepted service items
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-2025`, `ghg-protocol-product-2011`

##### Waste flows

###### Discarded polyester monofilament tennis string trimming (`polyester_string_scrap`)

Measure discarded offcuts and string removed during rejected pre-release attempts by actual lot and destination. Include customer-held offcuts in this treatment exchange only if the actual treatment boundary includes their management. Keep a separate custody record otherwise.

- Selected flow: Discarded polyester monofilament tennis string trimming
- Flow property / unit: Length / m
- Amount rule: Attributable cohort quantity divided by accepted service items
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-protocol-product-2011`

###### Discarded paper tennis string packet (`paper_string_packet_waste`)

Record the actual net mass and treatment route when a paper string packet is discarded onsite. If the pack differs, use one exchange per identified material and actual destination. Keep returned packs in custody records.

- Selected flow: Discarded paper tennis string packet
- Flow property / unit: Mass / kg
- Amount rule: Attributable cohort quantity divided by accepted service items
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-protocol-product-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocation_electricity` | dedicated and shared workshop electricity | Match the service and material records to the declared cohort. Identify independent shop activities, such as regripping and retail sales, separately even where they share a meter or receipt. Subdivide measured station loads by order when possible. Subtract the directly attributed readings from a containing meter before allocating the residual. For shared workshop operation, use measured loads and the time of attributable activity across the complete served population. Use time alone only for a demonstrated comparable load and disclose sensitivity. Keep retail and unrelated repair demand out of this service. Report the gap if meter coverage or an evidenced allocation driver is missing. | `ghg-protocol-product-2011` |
| `allocation_rework` | failed attempts, holds and corrections before handoff | Keep attributable repeat string and electricity consumption, setup and cleanup with the originating job or a justified, defined workshop cohort, including eligible jobs with no accepted handoff. Partition unrelated and ineligible work. Track replacement frames with separate IDs and documented custody, and count only qualifying first handoffs. Carry unresolved holds separately, reconcile late dispositions and prevent counting across both periods. | `california-boe-tennis-1954`, `ghg-protocol-product-2011` |
| `allocation_title_and_residues` | finished racket, returns and material treatment | Attribute provider foreground burdens to the service. The completed racket, unused owner string and other custody returns earn no co-product allocation or credit. Document each actual waste destination and responsibility. Keep treatment counted once across the service and downstream goods models. Evaluate any genuine saleable output separately before use. | `unsd-cpc-3-2025`, `ghg-protocol-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Keep these ledgers independent of native exchange linkage. Match job and site records to the same cohort and meter footprint, with explicit reporting cutoffs and separately reconciled carryovers.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `order_custody_release` | `string_and_release` | Eligibility, customer custody and accepted service | Work order, receipt, inspection and handoff ledger | Job, unique frame ID and model, never-strung evidence, string product and lot, title, fee, fit criteria and result, status, dated recipient and handoff | Match the intake record and original unstrung evidence such as seller or maker documentation to the frame and physical intake observations. Retain continuing title, the work order, a settled fee record, workshop checks and dated physical acceptance acknowledgement. Reconcile substitutions, repeated attempts, holds, rejects and cancellations. | Item(s) for service and separate frame count | Each intake, change of status and handoff | Workshop cohort from intake to first handoff or other disposition, with explicit cutoffs | One declared workshop and its intake, station and release points | Match one first accepted handoff for each eligible unique frame to its job and fee. Reconcile carry-in, receipts, returns, rejects and closing custody separately. | Title and fee evidence, never-strung provenance, work-order criteria, inspection result and signed or traceable electronic handoff |
| `string_and_custody_ledger` | `string_and_release` | Issued, retained, returned and discarded string | Lot custody and measured material ledger | Material and lot, owner, measurement state and uncertainty, opening and closing stock, net received and issued amounts, installed or supported retained amount, returns, trimmings, rework and fate | Measure actual receipts, issues, usable returns and trimmings at a common documented state by lot. Reconcile retained string using an independent measurement or supported issuance balance with all other fates and uncertainty documented. If direct retained length is unavailable, keep unsupported differences unresolved. Use direct mass or measured lot-specific linear density when applicable. | m by lot, or separately justified kg by lot | Each issue, trim, rework and disposition | Matching job cohort and stock cutoffs | Workshop stock, station and custody or waste interface | Reconcile each lot by common measurement state after including attributable failed attempts. Keep internal issues distinct from boundary receipts and actual returns. | Raw measurements, tape or scale checks, lot labels, rework trace and actual treatment or return record |
| `station_and_shared_energy` | `string_and_release` | Dedicated and shared electricity | Interval meter and equipment activity ledger | Meter ID, served circuits, time and readings, equipment mode, attributable duty, other served activities and allocation evidence | Read the applicable station and shared boundary meters and log work, waiting, cleanup and corrections with aligned timestamps. Confirm meter coverage and distinguish included readings from separately attributable shared loads. For manual equipment, verify whether powered station energy is absent. | kWh for electricity, h for recorded duty | Each attributable work interval and shared meter period | Operating and ancillary intervals bound to the same cohort and declared period | Declared station, shared workshop footprint and unrelated users of the same meter | Reconcile all directly assigned quantities against the parent meter. Attribute residual with an evidenced driver and reconcile the served population total. | Meter map, time-stamped readings and equipment logs, verification of measurement uncertainty and allocation record |
| `consumables_and_residuals` | `string_and_release` | Consumed materials, waste and other actual dispositions | Stock use, calibrated weighing and disposition ledger | Item and material identity, lot, net issue and return, mass and tare, destination, treatment responsibility and receipt | Count or weigh each actually consumed auxiliary, and weigh separate packaging and other residues with tare removed. Record each component's material, whether returned or discarded and the actual destination. Preserve evidence for absent flows and classify untracked items as gaps. | kg net mass by actual material and independent stock counts as applicable | Each issue, collection and transfer | Matched workshop cohort and final disposition | Declared workshop and actual residue handoff | Sum by identified material, destination and responsibility. Deduplicate all transfers and trace both measured and unsupported entries. | Issue and return records, calibrated scale readings and treatment or custody records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_first_handoffs` | reference service denominator | N is the sum of unique eligible frames completing their first accepted physical handoff within the matched cohort. Count completed service once per frame and reconcile charge, release and custody. When N is zero, report absolute activity and missing eligible output and withhold normalized results. | Work order, title and fee, never-strung evidence, workshop inspection and first physical handoff | N accepted service items | `unsd-cpc-3-2025`, `california-boe-tennis-1954`, `yonkers-tennis-pro-shop` |
| `reconcile_frames_and_string` | physical quantities and custody | For frames, match opening custody and receipts against accepted physical returns, unworked returns, rejected-frame dispositions and closing custody. Each frame ID takes one disposition at the cutoff. For each string lot, compare opening stock plus net receipts with closing stock, returns, incorporated amount, trimmings and other evidenced losses in the same measurement state. Report differences and uncertainty and do not classify a difference as waste or incorporated string without evidence. | Frame IDs and movement states, lot-specific length or separately evidenced mass, opening and closing stock, rework and fate records | Unexplained count and string quantity differences by cohort, lot and measurement basis | `california-boe-tennis-1954`, `ghg-protocol-product-2011` |
| `normalize_exchanges` | each attributed exchange | Divide the direct plus nonoverlapping allocated quantity by positive N. Keep the original numerator measurement unit for each exchange. Report one service output item per reference flow, independent of the physical racket return. Count extra material and energy from attributable rework. | Direct and allocated quantities, related stock and waste records, positive N | Quantity per reference flow for each individual exchange | `unsd-cpc-3-2025`, `ghg-protocol-product-2011` |
| `apportion_electricity` | residual measured shared electricity | For a common interval multiply the metered residual after directly assigned loads by the cohort's evidenced driver divided by the total evidenced driver of the served population. Sum allocated intervals and add the nonoverlapping direct part. Retain uncertainty and flag an undefined driver or uncovered load. | Direct and parent readings, same-period load and time driver, complete served population | Attributable kWh before normalization | `ghg-protocol-product-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_custody_and_scope` | paid order, intake state and accepted service | Confirm customer title to the frame, string and completed racket and the service fee with order evidence. Match the new never-strung frame and compatible new customer string to dated inspection and physical handoff. Refuse unresolved substitutions or unidentified stock in the accepted cohort. | Order, title and fee evidence, frame provenance, material ID and documented release and custody receipt |
| `quality_measurement_and_coverage` | measured quantities and fate | Use measured records matched to actual equipment, site, dates and work. Disclose coverage, uncertainty, measurement state, allocation driver and open discrepancies by lot or interval. An absent reading or trace cannot become a zero. | Raw readings, calibration or verification, meter boundary, process record, balance and actual destination evidence |
| `quality_no_quantitative_defaults` | transferable amounts and interpretation | The public evidence supports the operation and accounting boundary. Site records determine string length or mass, electricity, waste fractions, rework frequency and release performance. Quantitative ranges and lifetime benefits lack transferable evidence for this route. | Source applicability and matched site records with measurements, disposition and uncertainty |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_eligible_order` | eligibility and release | Verify the actual paid job, continuous customer title, never-strung intake state, owner-provided compatible new string, work-order checks and first physical handoff. Exclude stock sales, restrings, and nonmatching activities. Treat missing qualification evidence as unresolved. | `unsd-cpc-3-2025`, `california-boe-tennis-1954`, `ipontennis-stringing-terms` |
| `validate_service_denominator` | count, cohorts and custody | Require exactly one service reference and a strictly positive eligible handoff count for normalized data. Match first physical transfers to unique frame IDs and check failed work, duplicates, substitutions and hold carryovers. Reconcile frame outcomes and actual string lot quantities on recorded measurement bases. | `california-boe-tennis-1954`, `yonkers-tennis-pro-shop`, `ghg-protocol-product-2011` |
| `validate_activity_and_linkage` | exchanges, meter support and dispositions | Reconcile interval energy coverage and attribution, actual ancillary consumption, owner component linkage and each actual waste handling route. Check that quantities use the same eligible cohort and that upstream production, allocated energy and treatment are each linked once. Distinguish supported zeros, exclusions, and unknowns. | `unsd-cpc-3-2025`, `ghg-protocol-product-2011` |
| `validate_native_and_claims` | native identities and downstream use | Require a compatible native product flow for the service and separately confirm each linked exchange's specific identity, flow property and unit. Disclose unresolved identities and uncovered checks before reuse. Limit the result to the declared workshop service and disclose any evidence gap affecting use. | `unsd-cpc-3-2025`, `ipontennis-stringing-terms`, `ghg-protocol-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | `secondary_dataset` or `background_dataset` for the documented first-stringing workshop service after applicable review and evidence requirements are fulfilled |
| downstream_use | Link one compatible service item at the stringing stage of the matching racket goods model. Model the customer's upstream material supply once and reconcile losses and treatment at the declared workshop gate. |
| allowed_use | Paid original handoff on the stated never-strung tennis frame and compatible new owner string under equivalent workshop, ownership, measurement and release conditions |
| excluded_use | Complete racket footprint, retail sale, restringing, repair, adjustment, play, durability, avoided replacement, environmental or sport performance claims and other rackets |
| required_metadata | Workshop and station, reporting period, order and unique frame identification, never-strung evidence, string lot, fees and ownership, inspections, handoff count, activity footprint, rework and material disposition, upstream responsibility |
| required_quality_disclosure | Coverage, representativeness, measurements and allocation uncertainty, unresolved quantities and identities, positive acceptance basis and the boundary of any downstream treatment or owner-material linkage |
| update_trigger | Change in route or starting condition, customer ownership, accepted endpoint, string construction, equipment duty or energy coverage, calculation basis, waste route or study scope |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-2025 | official_guidance | [UN Statistics Division CPC 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Page 191 identifies tennis rackets in goods subclass 38440. Page 471 identifies repair of articles for sport in subclass 87290. Pages 473 and 485 define owner-input manufacturing services and subclass 88905. |
| california-boe-tennis-1954 | official_guidance | [California State Board of Equalization letter for Annotation 435.1700, 25 February 1954](https://cdtfa.ca.gov/lawguides/annotations/435-1700.pdf) | Documents the separately charged first stringing of owner-furnished new frames and new string, distinguished from used-racket restringing. Historical evidence of the work and transaction only. |
| merchant-tennis-stringing-faq | extension_guidance | [Merchant of Tennis customer service FAQ, Stringing](https://www.merchantoftennis.com/pages/customer-service) | Distinguishes unstrung and factory-strung retail goods, separate new-racket stringing charges and labour-only terms with owner strings. |
| ipontennis-stringing-terms | extension_guidance | [Ipontennis Racket Stringing Terms and Conditions, sections 1–3 and 6–8](https://www.ipontennis.com/en/content/racket-stringing-terms-and-conditions) | Distinguishes store-purchased new rackets from client-owned work and documents configuration, inspection, refusal and custody practices for stringing services. |
| yonkers-tennis-pro-shop | extension_guidance | [Yonkers Tennis Center Pro Shop, drop-off, pick-up and stringing terms](https://yonkerstennis.com/proshop/) | Corroborates separate labour-only charges with owner string and traceable drop-off and pick-up records. |
| ghg-protocol-product-2011 | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard, 2011, chapters 8 and 9](https://ghgprotocol.org/product-standard) | Supports primary data quality and subdivision and causal physical allocation principles, adapted to a workshop service inventory. |
