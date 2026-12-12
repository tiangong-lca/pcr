---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.freight-insurance-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# First-party domestic road freight insurance services

## 1. Scope and Applicability

Model an insurer's assumption and administration of a shipper's own risk of loss of or physical damage to goods in U.S. domestic road transit. The insurer delivers cover under an in-force policy to a shipper with an evidenced insurable interest, in addition to protection the carrier provides. CPC 3.0 subclass 71333 includes freight damage or loss underwriting beyond transport-company protection. This PCR covers only the first-party U.S. domestic road route. Other transport modes, cross-border movements, and inseparable mixed cover are outside its scope. [Source: `unsd-cpc3-freight-2025`]

The U.S. District Court's 2009 opinion records that American Foods hired J&W Transport, which signed domestic bills of lading for a load bound for two Ohio destinations. Following a road accident before delivery, Great West paid American Foods under its cargo policy and became subrogated to its insured's rights. The carrier's own OOIDA cargo liability policy and towing services appear separately. This is evidence of actual shipper cover and claim handling. The opinion leaves the policy's full term, shipment-level issuance or pricing, policy portfolio, and environmental resource quantities unestablished. Use the study insurer's own records for those facts. [Source: `us-ohsd-great-west-flandrich-2009`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.freight-insurance-services |
| classification_refs | CPC 3.0 71333; narrower first-party shipper coverage for U.S. domestic road freight |
| covered_products | A documented effective policy interval of first-party insurance for a shipper's eligible U.S. domestic road freight, with attributable underwriting, administration and any eligible-occurrence claim work |
| excluded_products | Cargo production, freight movement, transit refrigeration, carrier cargo liability, vehicle or hull insurance, separately sold brokerage or claims services, reinsurance and remedial services arranged by others |
| representative_product | One evidenced effective policy interval of first-party domestic road freight insurance for an identified shipper providing the applicable shipping records |
| production_route | Review cargo exposure and terms → bind and document first-party cover → administer cover in force → perform any attributable claim and close-out work |
| market_state | Bound coverage actually in force over the identified interval, with documented service records and any later claims workload assigned to that interval |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Assume and administer the shipper's own eligible risk of physical freight damage or loss for U.S. domestic road transit under a bound policy |
| How much | One documented effective policy interval for the eligible first-party cover of one shipper |
| How well | Demonstrate actual in-force coverage, the shipper's insurable interest, covered commodities and transit conditions, applicable limits, deductibles, covered perils, exclusions and any claim disposition or outstanding status |
| How long or cycle | Count the actual continuous effective interval from inception to expiry or earlier termination. Attribute identifiable pre-bind work and handling of claims arising from that interval through documented discharge or the stated study cutoff. |
| reference_flow_link | `freight_cover_interval` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Effective first-party domestic road freight insurance policy interval |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | insurer and non-identifying insured shipper and policy keys; effective start and end with time basis; endorsements and any early termination; cargo types and domestic road eligibility with transit trigger and endpoint; qualifying exposure evidence and reporting basis; covered perils and exclusions; coverage limits and deductibles with their currency; carrier liability and included coverage components; servicing sites and external providers; claim follow-up status and observation cutoff |

Count the bound, effective interval once. Endorsements and multiple covered consignments remain within the same interval. A renewal with a new effective term is a different interval. Record the actual duration and qualifying exposure, including no-claim intervals when confirmed. Shipment count, cargo mass, tonne-kilometres, insured value, premium, and claim count are distinct descriptors or accounting fields. The study must also keep unbound quotes and intervals with no effective cover out of the service count.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `verified_cover_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Use one unique insurer–insured–policy–effective interval key for the scoped cover in `cp_policy_interval`. Verify coverage effective dates and actual domestic road exposure against dispatch or declaration records. The count is independent of the number of insured consignments, bills of lading and claims. |
| `comparable_cover` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Compare or pool intervals only when the actual duration, cover and risk qualifiers, exposure, delivery route and claim observation windows support equivalence. Keep partial and materially different intervals separate. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An identified shipper submits domestic road freight exposure and seeks additional first-party cover; include attributable operational work to assess and bind the cover that becomes effective |
| starting_condition_role | The declaration and applicable transport records establish the insurable interest and transit exposure assessed by the insurer |
| product_classification_scope | First-party historic or current shipper cover for eligible U.S. domestic road freight loss or physical damage, a narrower part of CPC 3.0 subclass 71333 |
| recursive_input_rule | The covered freight exposure and carrier records establish the risk and service boundary. For an attributable contracted operating input, link its verified supplier inventory once or model the same delivery from verified constituent records. |
| upstream_dataset_requirement | Match the actual electricity supply, office and IT assets, purchased services, travel, supplies and residual treatment to the observed site, delivery route and inventory boundary where material |
| disclosure | Identify the eligible coverage interval, underwriting and administration route, servicing sites, purchased-service boundaries, resource allocation, exclusions, and claim work included through discharge or cutoff |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_shipper_cover` | scope and service delivery | Include the insurer's attributable cargo exposure and eligibility review, terms and endorsements, binding documentation, in-force servicing and claims administration when it occurs. Verify the shipper's own interest and distinguish it from carrier responsibility, carrier liability insurance, and vehicle or hull cover. Keep unrelated regimes and coverage components separate. | `unsd-cpc3-freight-2025`, `us-ohsd-great-west-flandrich-2009` |
| `boundary_claim_and_incident` | claims and related records | Include actual review, investigation, administration of settlement and attributable post-payment recovery work for the original interval. Screen commissioned cargo surveys and other purchased adjustment work. Keep the physical cargo, its manufacture or replacement, the actual carriage with refrigeration, towing, salvage and disposal outside this insurer's service inventory when supplied separately to the carrier or insured. Claim-funded activity is insufficient to establish supplier scope. Retain premiums, deductibles, reserves, payments and subrogation recoveries in the contractual ledger. Exclude standalone brokerage and reinsurance. | `us-ohsd-great-west-flandrich-2009`, `unsd-cpc3-freight-2025` |
| `boundary_supplier` | linked upstream and internal resources | Screen actual offices, IT equipment, data hosting, communication, paper, energy, travel and waste, including material upstream manufacture and end-of-life shares when used to deliver the service. Verify the boundary of every linked provider or asset dataset. Reconcile use, maintenance and treatment once across processes and supplier handoffs. | `jrc-ilcd-detailed-guidance-2010` |

## 6. Process Inventory Structure

Inventory cards apply when the stated exchange occurs. Add separately named exchange cards with recorded units and linked protocols for other material resources or releases confirmed by `cp_other_resources`. Treat absent records as gaps until the delivery route or equivalent evidence establishes absence. Desk activity alone establishes no fixed electricity demand, travel or emissions.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `bind` | Domestic cargo underwriting and binding | required | Review the shipper's interest, transit exposure, terms and eligibility for the cover that becomes effective | foreground preparation | per reference flow |
| `administer` | In-force cargo cover administration | required | Maintain the effective cover, record policy changes, reconcile eligible declarations and produce the service output | foreground delivery | per reference flow |
| `claims` | Claims administration and follow-up | conditional | Actually performed adjustment, settlement administration or attributable follow-up for an eligible occurrence, including after its coverage interval | foreground support | per reference flow |

### Process: Domestic cargo underwriting and binding (`bind`)

#### Inputs

##### Product flows

###### Electricity for underwriting work (`bind_power`)

Measure the actual electricity used to support risk review, documentation and binding. Directly measured workstation use or metered office loads with a supported attributable share may establish the amount.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured electricity per reference flow, linked to `cp_bind_power`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_bind_power`
- Sources: `jrc-ilcd-detailed-guidance-2010`

### Process: In-force cargo cover administration (`administer`)

#### Inputs

##### Product flows

###### Electricity for cover administration (`admin_power`)

Record actual power supporting in-force records, endorsements and coverage servicing. Reconcile this share with underwriting, claim and unrelated uses of the same supply.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured electricity per reference flow, linked to `cp_admin_power`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_admin_power`
- Sources: `jrc-ilcd-detailed-guidance-2010`

###### Office copy paper (`policy_paper`)

Include office copy paper actually used for policy records when physical records are produced. Count purchase and use once, with stock changes reconciled when applicable.

- Selected flow: Uncoated office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Measured or record-supported attributable paper mass per reference flow, linked to `cp_office_paper`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_office_paper`
- Sources: `jrc-ilcd-detailed-guidance-2010`

#### Outputs

##### Product flows

###### Delivered first-party domestic road freight cover (`freight_cover_interval`)

Count a reconciled effective interval with qualifying insured exposure under the attributable policy component. Record evidence from binding to the actual end of cover and the status of any subsequent attributable work.

- Selected flow: Effective first-party domestic road freight insurance policy interval
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `product_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_policy_interval`
- Sources: `unsd-cpc3-freight-2025`, `us-ohsd-great-west-flandrich-2009`

##### Waste flows

###### Discarded policy copy paper (`waste_policy_paper`)

Include attributable discarded copy paper when it leaves the insurer's boundary. Match the actual treatment route, including securely shredded paper where evidenced. Papers still held in archive have yet to cross that boundary.

- Selected flow: Waste office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured discard per reference flow, linked to `cp_office_paper`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_office_paper`
- Sources: `jrc-ilcd-detailed-guidance-2010`

### Process: Claims administration and follow-up (`claims`)

#### Inputs

##### Product flows

###### Electricity for insurer claim work (`claims_power`)

Record actual electricity supporting incident review, communication, payment administration or recovery work. Include measured run-off resources for the originating effective interval.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured electricity per reference flow, linked to `cp_claims_power`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_claims_power`
- Sources: `jrc-ilcd-detailed-guidance-2010`

###### Purchased cargo-damage field survey (`cargo_damage_survey`)

Include the delivered inspection and report only when the insurer commissioned the field survey for a covered-transit claim. Record the agreed delivery scope and match its underlying resources to the actual supplier boundary. Check for multiple visits included in one survey and avoid duplicate recording of those visits.

- Selected flow: Cargo damage field survey service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Reconciled number of attributable delivered surveys per reference flow, linked to `cp_survey_delivery`.
- Value mode: `foreground_record`
- Specificity: `product_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_survey_delivery`
- Sources: `jrc-ilcd-detailed-guidance-2010`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct_then_shared` | shared service resources | Assign separately measured tasks, suppliers and records directly. For each remaining homogeneous site or supplier pool, use a verified causal driver for that resource, such as matched workstation operating hours for comparable electrical loads, or compute job time for comparable measured jobs. Include the full population served by the pool in the driver total. Use a different supported driver when loads or duties differ. Record measurement, pool, denominator, all shares and residuals. Report a missing material share when there is no defensible basis. | `jrc-ilcd-detailed-guidance-2010` |
| `allocate_claim_origin` | claim cohort and renewals | Link claim and any recourse work to the interval providing cover for the actual occurrence. Keep different incident dates, duplicate notices, split payments and reopened files reconciled under the same occurrence and policy linkage. Preserve actual differences in workload. Record distinct workloads and allocation shares when one activity serves multiple covers. | `us-ohsd-great-west-flandrich-2009`, `jrc-ilcd-detailed-guidance-2010` |
| `allocate_no_finance_proxy` | shared pools and case ledger | Document deductible, loss, limits, payments, recoveries and carrier liability according to the actual case where needed for boundary verification. Exclude them from physical inventory and from the operational workload allocation basis. Deduplicate electricity, travel and other inputs already included in a contracted service inventory. | `us-ohsd-great-west-flandrich-2009`, `jrc-ilcd-detailed-guidance-2010` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_policy_interval` | administer | freight_cover_interval | coverage_record | insurer, shipper and policy keys; coverage component; bind and actual effective/end dates; eligible declarations or dispatch references; cargo type and route; limits, deductible, peril and exclusions; amendments and termination; claim status and cutoff | Reconcile signed policy or binding/issuance records and applicable amendments to the insurer's policy register and eligible manifest, bill of lading or declaration records. Verify actual cover, early cessation and separability of mixed components. | Item(s) | each effective term and amendment | inception to actual end, plus linked pre-bind work and claim observation cutoff | insurer and covered shipper | per reference flow | dated policy evidence, policy register, transport or declaration linkage and reconciliation of gaps |
| `cp_bind_power` | bind | bind_power | meter_record | site, supplier and meter; date and kWh; work activity, measured driver and full pool total | Reconcile direct readings or utility meters and facility logs to underwriting and binding. Resolve shared pools across service phases. | kWh | each meter period | attributable underwriting and binding work | actual underwriting sites | per reference flow | original reading or bill, work record, share reconciliation |
| `cp_admin_power` | administer | admin_power | meter_record | site, supplier and meter; date and kWh; work activity, measured driver and full pool total | Reconcile direct readings or utility meters and facility logs to effective cover administration. Resolve shared pools across service phases. | kWh | each meter period | attributable in-force administration and closure work | actual administration sites | per reference flow | original reading or bill, work record, share reconciliation |
| `cp_claims_power` | claims | claims_power | meter_record | site, supplier and meter; date and kWh; work activity, original interval key, measured driver and full pool total | Reconcile direct readings or utility meters and facility logs to actual claim tasks and linked intervals. Resolve shared pools across service phases. | kWh | each meter period | attributable claim and follow-up work through discharge or cutoff | actual servicing sites | per reference flow | original reading or bill, linked task record and share reconciliation |
| `cp_office_paper` | administer | policy_paper; waste_policy_paper | material_and_waste_record | paper grade, count or measured mass, stock changes, separate discard mass, collection route and dates | Use weighed or verified stock/use records and supplier sheet mass for conversion when needed. Match attributable discard to internal collection, transfer or treatment evidence; distinguish retained records and other waste. | kg | actual use period and collection event | attributable policy documentation and observed retention or discard | insurer or records-processing site | per reference flow | weighed records or stock/use reconciliation, supplier specification and waste receipt |
| `cp_claim_linkage` | claims | incident and workload attribution | claim_activity_record | pseudonymized policy and occurrence keys; applicable peril/trigger; occurrence and notice dates; disposition; case tasks, sites and hours; commissioned services; recovery/close-out status and cutoff | Match claims and work tickets to the original cover interval and reconcile task, provider and closure records. Keep any settlement and recourse amounts in their own ledger. Identify pending work or absent follow-up records. | native activity unit by task; separate currency for case ledger | per event and work interval | eligible occurrence through documented discharge or cutoff | insurer and commissioned providers where used | link each task or provider record to the original effective interval and reconcile overlaps | redacted claim and service records, dispositions, cutoff and liability-closure evidence |
| `cp_survey_delivery` | claims | cargo_damage_survey | supplier_delivery_record | work order, eligible case key, survey identifier and scope, date, delivered report, included visits, available supplier inventory | Match each verified delivery to insurer commissioning and the linked occurrence. Confirm supplier boundary and covered transport and equipment before linking it or using evidenced constituent exchanges. | Item(s) | each verified delivery | attributable claim work through discharge or cutoff | actual survey supplier and relevant work locations | per reference flow | commissioning record, delivered report or equivalent confirmation, supplier scope and reconciliation |
| `cp_other_resources` | administer | additional atomic operational exchanges | direct_or_supplier_record | activity, site, interval, exchange identity, amount and unit, supplier boundary, driver total, treatment or emission compartment where relevant | Screen and quantify material operational resources including actual hosting, equipment, communications, energy other than electricity, other supplies, field travel, waste and releases. Assign contributing phase and source and add each present atomic exchange independently. | native exchange unit | contributing site/vendor measurement, delivery or event | attributable service workload through discharge or cutoff | all evidenced contributing sites and suppliers | per reference flow | underlying readings, delivered work records, usage logs, supplier inventories, travel files or treatment records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_interval` | all inventory rows | Sum the measured or supplied amount attributable to the unique effective interval across service stages, including linked follow-up. Divide attributable totals by one verified interval. For a demonstrably comparable cohort, divide the cohort's reconciled attributable totals by its positive count of distinct effective intervals. An empty or unverified count yields no per-interval result. | cp_policy_interval; cp_bind_power; cp_admin_power; cp_claims_power; cp_office_paper; cp_claim_linkage; cp_survey_delivery; cp_other_resources | each exchange per reference flow | `jrc-ilcd-detailed-guidance-2010` |
| `apportion_shared_resource` | shared material resources | Multiply the observed shared resource total by the ratio of the eligible interval's measured driver activity to the corresponding full pool driver total. Check that the denominator is positive and that assigned shares plus documented residuals reconcile to the measured total. Then apply the reference normalization. | measured total; eligible driver activity; full pool driver activity; allocation records | attributable exchange quantity in its measured unit | `jrc-ilcd-detailed-guidance-2010` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_effective_cover` | freight_cover_interval | Verify the insurer, shipper interest, actual effective interval and documented domestic cargo exposure. Retain privacy-preserving join keys for policy, cargo and claim evidence. Trace endorsements and any early termination. | cp_policy_interval; policy and qualifying freight records |
| `quality_complete_inventory` | service resource records | Screen every phase and contributing supplier for material exchanges. Verify each matched native flow, property, unit and upstream boundary. Quantify from actual records or defensible bounded evidence for the study; report unresolved identities, quantities or access gaps. No public case quantity is available for the insurer's physical resources. | original records, matched flow identities, supplier inventories and coverage reconciliation |
| `quality_claim_follow_up` | insured occurrences | Reconcile open, denied and closed claim work to original effective intervals. Include actual review work for an applicable notice even when it yields no payment. For open claims or unresolved recourse, state the observation cutoff and mark unobserved material work as incomplete. A review of the recorded route may establish absence of work; missing records cannot do so. | cp_claim_linkage; claim registers, task and close-out records and observation coverage |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_cover` | freight_cover_interval | Require an actual effective interval of first-party coverage and linked eligible U.S. domestic road exposure. Verify the documented terms, qualifiers, and separability from the carrier's own liability and other products. Count the original interval once across endorsements, declarations and incidents. Verify a new effective term before counting a renewal. | `unsd-cpc3-freight-2025`, `us-ohsd-great-west-flandrich-2009` |
| `validate_tail_and_transfers` | claim work and contractual records | Match claim activities to the originating interval and reconcile follow-up at the stated cutoff. Flag unobserved material work. Reject treating payments, premiums, reserves, recoveries, cargo materials or carrier transport as inventory for the underwriting service. Require evidence of scope and commissioning before linking outsourced tasks. | `us-ohsd-great-west-flandrich-2009` |
| `validate_inventory` | all contributing processes | Require a traceable collection path and unit for every material exchange, reconcile shared pools and upstream duplication, and mark material gaps as incomplete. Require comparability evidence before pooling or applying a result to another policy interval. | `jrc-ilcd-detailed-guidance-2010` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground inventory for one effective, attributable first-party domestic road freight insurance policy interval |
| downstream_use | `secondary_dataset` or `background_dataset` for the verified purchased insurer service within a shipper or comparable organizational boundary |
| allowed_use | Use with matching cover, interval, eligible exposure, service route, geography and claim follow-up scope; keep the insurance service distinguishable from the physical freight supply chain |
| excluded_use | Estimation of freight transport, commodity manufacture, cargo losses, insurance-linked emissions, monetary obligations, or assurance of policy terms or claim eligibility |
| required_metadata | Reference qualifiers, actual coverage dates, documented exposure, operating sites, collection and allocation basis, suppliers and open-claim observation cutoff |
| required_quality_disclosure | Unresolved flow identities, missing or allocated resource amounts, supplier boundaries, incomplete follow-up, omissions and comparability limits |
| update_trigger | Material change in eligibility, claims handling, outsourcing, service route, inventory source, comparability, or observed tail activity |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-freight-2025` | official_guidance | [UNSD CPC Version 3.0 explanatory notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=386), PDF p. 386, subclasses 71331–71334; p. 387, group 714 | Freight damage or loss cover additional to that provided by transport companies, its distinction from vehicle/hull insurance and reinsurance, and narrower PCR coverage. |
| `us-ohsd-great-west-flandrich-2009` | dataset | [Great West Casualty Co. v. Flandrich et al., S.D. Ohio Case 2:07-cv-01002, D.E. 58, 31 March 2009](https://www.govinfo.gov/content/pkg/USCOURTS-ohsd-2_07-cv-01002/pdf/USCOURTS-ohsd-2_07-cv-01002-1.pdf#page=2), PDF pp. 2–6, Sections II.A.1–5, transport agreement, bills of lading, casualty, claim payment and OOIDA policy; pp. 9–10, Sections IV.A and IV.A.1.a, subrogation and insurable interest | Documents active shipper cargo cover, actual paid claim and separate carrier liability and recovery. Does not establish the full policy interval, shipment pricing or issuance basis, servicing workload, insurer-commissioned survey, or inventory quantities. |
| `jrc-ilcd-detailed-guidance-2010` | handbook | [European Commission JRC, ILCD Handbook Detailed Guidance, JRC48157](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157), March 2010, §§7.9.2 and 7.9.3.2 (PDF pp. 276–277) | General guidance for direct subdivision and causal allocation of shared measured resources. The resource-specific drivers, equivalence conditions and equations in this PCR require study evidence. |
