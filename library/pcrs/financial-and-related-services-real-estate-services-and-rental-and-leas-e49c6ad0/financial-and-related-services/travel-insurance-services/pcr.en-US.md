---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.travel-insurance-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Single-trip travel cancellation insurance services

## 1. Scope and Applicability

Model the direct insurer's pre-departure cancellation protection for the policyholder or covered travelers under one effective single-trip leisure travel policy. The protection covers the insured's own documented cancellation loss on the specified trip under the applicable terms. Include a separately issued cover or an identifiable component of a bundled policy only when the study can demonstrate both contractual scope and defensible attribution of service activity. CPC 3.0 subclass 71337 includes underwriting against several travel-related expenses, commonly packaged together. This PCR covers the narrower pre-departure cancellation service. Annual multi-trip policies, group master policies spanning multiple trips, and benefits such as interruption, delay, baggage, emergency assistance and medical or repatriation cover are outside the reference scope. [Source: `unsd-cpc3-travel-2025`]

In Financial Ombudsman Service decision DRN-6033939, a customer bought single-trip cover in February 2024 for a planned September 2024 trip. Red Sands Insurance Company (Europe) Limited investigated a claim after the customer canceled and paid a settlement of about GBP 1,300. The published decision separately describes the applied policy provisions, the travel-provider cancellation charge and possible recovery elsewhere, the insurer's March 2025 complaint response and the Ombudsman's later decision to require no additional settlement. Red Sands' FY2024 report identifies that legal entity as the travel underwriter and describes UK distribution through intermediaries. The case proves the cancellation component operated under a real underwritten policy. The public record leaves the exact wording edition, sales channel, benefit allocation, handling cutoff and resources for a study to verify. [Sources: `fos-drn-6033939`, `red-sands-sfcr-2024`]

In the separate Euroins case DRN-4401522, the travelers bought an actual single-trip policy on 10 September 2022 after booking their trip. The Ombudsman records cancellation cover from purchase for that policy and later attachment of other benefits. The travelers submitted an unused accommodation claim, which Euroins declined. A declined claim can generate work even when settlement is zero. The documented timing applies to that policy only. [Source: `fos-drn-4401522`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.travel-insurance-services |
| classification_refs | CPC 3.0 71337, narrower scope covering direct first-party pre-departure cancellation under an evidenced single-trip travel policy |
| covered_products | One operationally attributable cancellation cover for one identified leisure trip and insured party or covered group, issued as standalone cover or as an identifiable policy component |
| excluded_products | Annual or multi-trip cover, inseparable bundles and other benefits, motor insurance, standalone brokerage and reinsurance, trip performance, medical care and independent dispute resolution |
| representative_product | One effective pre-departure cancellation cover in a single-trip leisure policy, with evidenced underwriting and servicing and actual attributable claim work if any |
| production_route | Verify exposure and terms → bind and issue cover → administer effective cover → handle actual linked claims and close out or report outstanding work |
| market_state | Protection actually in force for the covered trip and recipients during the declared interval, with attributable handling through the study cutoff |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Assume and administer first-party financial risk of eligible pre-departure cancellation for one identified leisure trip |
| How much | One evidenced effective cancellation-cover interval for one trip under one direct insurer's single-trip policy, covering the stated insured party or group |
| How well | Verify binding, contractual applicability, the covered trip and recipients, relevant risks and exclusions, limits and deductibles, any endorsements, and the disposition or status of linked claims |
| How long or cycle | Use the actual cancellation attachment and ending dates under the applicable terms. Attribute binding work before attachment and attributable claim work after the end of cover through documented closure or the stated observation cutoff. |
| reference_flow_link | `cancellation_cover` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Effective single-trip pre-departure cancellation insurance cover |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Risk-bearing insurer and market or jurisdiction; non-identifying keys for the policy and cancellation cover and trip; covered-party scope or group count; policy wording edition and any endorsement; booked trip timing and covered geography; actual cancellation attachment and end event with dates and time basis; covered cancellation risks and exclusions; limit and deductible with currency and basis; bundle and distribution channel scope; servicing sites and contracted roles; claim outcome or outstanding status and observation cutoff |

Count one effective cover for the policy–trip–component combination. Endorsements to the same cover, travelers within that cover, cancelled reservations, case reopenings, installments and recoveries leave the count unchanged. Include verified no-claim covers. Exclude unbound quotes, never-effective cover and duplicate records. A trip or an underlying travel booking does not by itself evidence cover.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `cover_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count effective cover by the stable insurer, policy, trip and cancellation-component key using `cp_cover`. Use the documented effective interval to confirm the single cover. Do not normalize by premium, travelers or claims. |
| `cover_comparability` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Pool only comparable jurisdiction, service channel, cover terms, trip exposures, actual duration and claims maturity. Report materially different or shortened coverage separately unless an evidenced treatment preserves equivalence. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified trip and scope of cover requested for the insured party or group. Include attributable work leading to the actual binding of cancellation protection. |
| starting_condition_role | Trip booking, inquiry and application evidence define assessed exposure, terms and the parties. |
| product_classification_scope | Direct pre-departure cancellation underwriting and administration for one insured single leisure trip within CPC 3.0 subclass 71337 |
| recursive_input_rule | Existing bookings and policies establish exposure and lineage. Link each attributable contracted operating service either as a scoped supplier inventory or through verified constituent exchanges. |
| upstream_dataset_requirement | Match the actual suppliers, locations, technology, time and boundaries for energy, office materials, capital equipment, digital operation, contracted casework, travel and waste treatment where material. |
| disclosure | Disclose insurer and delivery roles, statement of coverage and work boundaries, reporting window, claim follow-up, operating sites, provider inclusions, allocation choices and missing exchanges. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_cover` | insurance protection | Include attributable eligibility review, underwriting and binding, policy issuance, endorsements, in-force administration and expiry or early termination of cancellation cover. Verify its attachment and end against the actual policy schedule, wording, booking and relevant change records. Preserve the separation from in-trip cover, separate broker services, any reinsurance risk transfer and general investment operations. | `unsd-cpc3-travel-2025`, `fos-drn-6033939`, `fos-drn-4401522`, `red-sands-sfcr-2024` |
| `boundary_claim` | cancellation cases | Include actual insurer or delegated case intake, checking booking, cancellation and refund records, assessing the claim, recording decisions, administering payment or denial, any linked recovery, and insurer-side handling of complaints or reopened cases. Keep occurrence, report, outcome, and closure or cutoff distinct. Include actual work on declined cases. Record later claimant recovery and independent ombudsman work outside this insurer service. | `fos-drn-6033939`, `fos-drn-4401522` |
| `boundary_exposure` | underlying travel and accounts | Record bookings, penalties, refunds, excesses, premiums, reserves, indemnities, charge deductions and recoveries as exposure, contract or financial evidence. Keep actual transport, lodging, booking consumption, health care, repatriation and separately purchased distribution outside this inventory. The canceled trip creates no avoided-travel credit. A claims payment does not determine resources or prove delivery of underlying activities. | `unsd-cpc3-travel-2025`, `fos-drn-6033939`, `fos-drn-4401522` |
| `boundary_resources` | supplier and asset boundaries | Screen actual office energy, equipment use and lifecycle shares, hosted computing and storage, telecommunications, paper, dispatch, outsourced casework, travel, waste and direct releases. Include attributable delegated work purchased for delivery even if another firm performs it. Record the purchased service or its evidenced constituents once and distinguish it from a separately purchased brokerage policyholder service. | `jrc-ilcd-detailed-guidance-2010`, `red-sands-sfcr-2024` |

## 6. Process Inventory Structure

Apply each named input or waste card when the exchange actually occurs. For other material exchanges identified by `cp_other_resources`, add one verified flow per actual product, waste stream or elementary substance, with unit, source and treatment or compartment as applicable. Unavailable data remain a gap. Report an exchange as absent only when the route or records substantiate absence.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `bind` | Underwrite and issue single-trip cancellation cover | required | Review, document and bind cover that becomes effective | foreground preparation | per reference flow |
| `administer` | Administer cancellation cover | required | Maintain the effective cover, record changes and reconcile cover at its end | foreground delivery | per reference flow |
| `claims` | Handle and follow up cancellation claims | conditional | Cancellation inquiry involves actual case work, or an actual claim or related insurer-side follow-up was recorded | foreground support | per reference flow |

### Process: Underwrite and issue single-trip cancellation cover (`bind`)

#### Inputs

##### Product flows

###### Electricity for binding work (`bind_power`)

Include measured electricity for assessing eligibility, configuring the cancellation benefit and binding cover. Match each site's supply voltage and geography.

- Selected flow: Electricity, alternating current
- Flow property / unit: Energy / kWh
- Amount rule: Measured or record-supported attributable exchange amount per reference flow from `cp_bind_power`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_bind_power`
- Sources: `jrc-ilcd-detailed-guidance-2010`

### Process: Administer cancellation cover (`administer`)

#### Inputs

##### Product flows

###### Electricity for policy administration (`admin_power`)

Measure attributable office, workstation and support power for the in-force service. Reconcile loads assigned to underwriting or claims and any loads already included in a supplier's inventory.

- Selected flow: Electricity, alternating current
- Flow property / unit: Energy / kWh
- Amount rule: Measured or record-supported attributable exchange amount per reference flow from `cp_admin_power`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_admin_power`
- Sources: `jrc-ilcd-detailed-guidance-2010`

###### Hosted computing instance service (`hosting_compute`)

Use this exchange when the actual operator procures a hosted virtual instance to run in-scope workflows. Declare region, configuration, use and supplier scope. An instance-hour needs a supported supplier inventory for energy and infrastructure.

- Selected flow: Hosted virtual computing instance service
- Flow property / unit: Service use time / instance-hour
- Amount rule: Measured or record-supported attributable exchange amount per reference flow from `cp_hosting`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_hosting`
- Sources: `jrc-ilcd-detailed-guidance-2010`

###### Office computer workstation share (`workstation_share`)

Record a measured attributable share for an actual device that supports the scoped service. Match configuration and use to the supported manufacturing and end-of-life inventory and retain a shared asset ledger.

- Selected flow: Office computer workstation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Measured or record-supported attributable exchange amount per reference flow from `cp_workstation`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_workstation`
- Sources: `jrc-ilcd-detailed-guidance-2010`

###### Uncoated copy paper (`policy_paper`)

Record actual paper use for printed coverage records. Separate paper stock, consumption and waste evidence.

- Selected flow: Uncoated office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Measured or record-supported attributable exchange amount per reference flow from `cp_paper`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_paper`
- Sources: `jrc-ilcd-detailed-guidance-2010`

#### Outputs

##### Product flows

###### Effective cancellation cover (`cancellation_cover`)

Count only evidenced effective cancellation cover for the identified trip. Attach any attributable claim handling through the same reporting cutoff without repeating the output.

- Selected flow: Effective single-trip pre-departure cancellation insurance cover
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_cover`
- Sources: `unsd-cpc3-travel-2025`, `fos-drn-6033939`, `fos-drn-4401522`

##### Waste flows

###### Discarded uncoated office copy paper (`waste_policy_paper`)

Record this stream only when discarded paper arises. Verify actual weight and routed treatment. The act of printing a policy does not establish the amount or treatment of waste.

- Selected flow: Discarded uncoated office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Measured or record-supported attributable exchange amount per reference flow from `cp_paper`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_paper`
- Sources: `jrc-ilcd-detailed-guidance-2010`

### Process: Handle and follow up cancellation claims (`claims`)

#### Inputs

##### Product flows

###### Electricity for case handling (`claims_power`)

Collect energy for the actual linked cancellation casework, including documented work after the coverage interval. Count provider energy separately only to the extent it falls outside a linked supplier service inventory.

- Selected flow: Electricity, alternating current
- Flow property / unit: Energy / kWh
- Amount rule: Measured or record-supported attributable exchange amount per reference flow from `cp_claims_power`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_claims_power`
- Sources: `jrc-ilcd-detailed-guidance-2010`

###### Contracted cancellation claim file assessment (`external_assessment`)

Record a completed file assessment actually commissioned for the insurer's cancellation claim handling. Verify actual delivery and its inventory boundary. A separately provided medical evaluation for a traveler or a review by an independent ombudsman belongs outside this exchange.

- Selected flow: Contracted cancellation claim file assessment
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Measured or record-supported attributable exchange amount per reference flow from `cp_assessment`.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assessment`
- Sources: `fos-drn-6033939`, `jrc-ilcd-detailed-guidance-2010`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_bundle` | mixed benefits and routes | Directly assign resource records to the cancellation component first. For a shared underwriting, servicing or casework pool, use a substantiated use driver such as comparable measured task minutes or metered processing for the complete pool in its actual interval. Include all components and users in the denominator. Do not assume an equal split or use benefit limits, premium share or payouts as operational drivers. Without defensible attribution, report the component as unresolved and do not produce a standalone result. | `jrc-ilcd-detailed-guidance-2010`, `unsd-cpc3-travel-2025` |
| `allocate_cohort` | issued covers and conditional work | Retain both successful and unsuccessful application activity in the appropriate operational pools, reconcile the evidenced share assigned to eligible cover, and document the treatment of unsuccessfully bound business. Assign linked actual claim workload to the original cover and retain no-claim covers in the denominator. Do not model separately sold services or financial recoveries as co-products of cancellation cover. | `fos-drn-6033939`, `fos-drn-4401522`, `jrc-ilcd-detailed-guidance-2010` |
| `allocate_assets` | equipment, suppliers and support | Match equipment use to a supported total lifetime service denominator or an already evidenced manufacturing share of the observation period. Conserve the whole manufacturing burden across all user groups and periods, document any residual or uncertainty, and retain measured use energy, service supplier scope and end-of-life burdens on a reconciled basis. Do not reapply the full asset inventory each period. | `jrc-ilcd-detailed-guidance-2010` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_cover` | administer | cancellation_cover | policy and exposure register | insurer; non-identifying policy, trip and component keys; party scope; wording and versions; binding and actual attachment/end time; eligible geography; limits and deductible; channel; endorsements | Link policy schedule, booking evidence and current or historical coverage records; isolate the component and reconcile amendments and no-claim terms | Item(s) | each binding, change and actual cover end | application and binding through end of cover | insurer and delegated administrators | per reference flow | actual schedule and governing wording, scope crosswalk and deduplicated register |
| `cp_case_work` | claims | claim and follow-up tasks | case and workload register | cover key; allegation or occurrence date; reporting date; assigned work, task durations and providers; decision, closure, reopening, complaint and cutoff; recovery status | Join linked claims and insurer complaints, including declined cases and cases still pending. Record evidenced no-claim status separately and collect only non-identifying data. | task minute | each work entry and case transition | from intake to closure or observation cutoff, including post-cover work | insurer and delegated claim handlers | per reference flow | reconciled case and task logs; recoveries evidenced separately |
| `cp_bind_power` | bind | bind_power | utility and task records | site; supply and voltage; meter interval and kWh; stage and task driver totals; provider coverage; standby | Collect submetered use or meter totals with actual causal shares. Reconcile site/stage totals and remove provider-covered usage. | kWh | each meter interval, with periodic pool reconciliation | attributable work through the applicable handling cutoff | actual internal, outsourced or part-shared sites in scope | per reference flow | meter logs or invoices, power profile and positive denominator evidence |
| `cp_admin_power` | administer | admin_power | utility and task records | site; supply and voltage; meter interval and kWh; stage and task driver totals; provider coverage; standby | Collect submetered use or meter totals with actual causal shares. Reconcile site/stage totals and remove provider-covered usage. | kWh | each meter interval, with periodic pool reconciliation | attributable work through the applicable handling cutoff | actual internal, outsourced or part-shared sites in scope | per reference flow | meter logs or invoices, power profile and positive denominator evidence |
| `cp_claims_power` | claims | claims_power | utility and task records | site; supply and voltage; meter interval and kWh; stage and task driver totals; provider coverage; standby | Collect submetered use or meter totals with actual causal shares. Reconcile site/stage totals and remove provider-covered usage. | kWh | each meter interval, with periodic pool reconciliation | attributable work through the applicable handling cutoff | actual internal, outsourced or part-shared sites in scope | per reference flow | meter logs or invoices, power profile and positive denominator evidence |
| `cp_hosting` | administer | hosting_compute | contract and metered service records | provider, service region, allocated instance-hours and configuration; billing metering and upstream inventory boundary | Verify the actually used hosted compute unit, region, configuration and supplier inventory scope. Keep distinct storage and network exchanges or document their inclusion in the provider inventory. | instance-hour | each supplier activity and inventory period | applicable service intervals through cutoff | actual hosting provider and data-centre geography | per reference flow | provider usage exports, supplier inventory and service boundary reconciliation |
| `cp_workstation` | administer | workstation_share | equipment and utilization register | asset ID and configuration; attributable and total service activity; supported life or period fraction; existing allocations; repair and retirement scope | Link measured utilization to verified manufacture and lifetime or pre-attributed period share; reconcile use and assigned fraction across departments and periods. | Item(s) | each asset assignment and accounting interval | actual supporting use through cutoff, with lifetime ledger | identifiable owned or leased devices and recorded sites | per reference flow | asset ledger, actual utilization and supported denominator |
| `cp_paper` | administer | policy_paper; waste_policy_paper | materials and waste records | paper grade; unit mass or measured kg; stock and issue records; waste weight and route | Weigh paper or convert actual counts with verified unit mass. Reconcile input, stock and routed waste separately. | kg | each issue or waste collection interval | actual administration through cover close or declared cutoff | sites using or discarding the paper | per reference flow | stock reconciliation, physical measurements and treatment records |
| `cp_assessment` | claims | external_assessment | commissioned casework record | linked claim key; scope; commissioned work and actual delivery; provider location; any rework or covered constituent resources | Match delivered case review to the commissioning record and corroborate the inventory boundary. Record distinct outsourced activities as individual exchanges when required. | Item(s) | each verified assessment delivery | case handling through actual closure or observation cutoff | actual commissioned casework providers and sites | per reference flow | work order and delivered review, supplier inventory with attribution evidence |
| `cp_other_resources` | administer | other verified material exchanges | source-specific physical and service records | specific exchange, route or compartment, measured or supplier amount and native unit, scope, overlap and completeness | Audit all binding, administration and claims operations, supplier and asset records. Screen for actual transport, supplies, telecommunications, server storage, utilities, fuels, refrigerants, wastes and releases; retain each actual material exchange separately. | observed unit of each specific exchange | each event, supplier activity or meter period | all actual delivery and included follow-up | insurer and confirmed service suppliers | per reference flow | evidence for presence or absence, actual flow identity and matched supply or treatment |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_cover` | all inventory rows | For a comparable cohort with positive effective count N, divide each attributable exchange total by N. Count each effective key once, including no-claim covers. Directly attributed casework stays linked to the original cohort; record unresolved or immature tail separately. | cp_cover; cp_case_work; attributable exchange totals | amount per reference flow | `fos-drn-6033939`, `fos-drn-4401522` |
| `share_resources` | all inventory rows | Assign each same-unit pool using its measured total multiplied by the eligible driver divided by the positive driver total for all users of that pool and interval. Add direct measured amounts once. Reconcile assigned shares, other users and residual to the original total before normalizing. | cp_bind_power; cp_admin_power; cp_claims_power; cp_hosting; cp_workstation; cp_case_work; cp_other_resources; observed pool and driver totals | attributable exchange amount per reference flow | `jrc-ilcd-detailed-guidance-2010` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_terms` | cancellation_cover | Confirm actual distinct cancellation cover and policy wording for the study, source of dates, and evidence of an attributable component, especially for a bundle. A retail product description or historical decision cannot establish actual study terms. | cp_cover; fos-drn-6033939; fos-drn-4401522 |
| `quality_case` | claims | Verify presence or absence of case activity. Distinguish no claim, declined, settled, outstanding and reopened. Reconcile each case to the original cover and record closure or incomplete follow-up. Use comparable cohort maturity for comparisons and disclose unresolved tail work. | cp_case_work; cp_assessment |
| `quality_inventory` | all inventory rows | Retain raw activity, unit conversion, causal drivers, provider and asset boundaries, unknown amounts and uncertainty. Claim payments or other financial records alone cannot establish resource amounts or an environmental range. | cp_bind_power; cp_admin_power; cp_claims_power; cp_hosting; cp_workstation; cp_paper; cp_other_resources |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | reference and contract boundary | Require every qualifier and one effective insured trip-cancellation cover linked to `cancellation_cover`. Verify the named risk bearer, issued policy, separate timing of the cancellation benefit, covered party or group and traceable component. Reject non-effective quotes, annual multi-trip coverage and unsupported allocation of a mixed bundle. | `unsd-cpc3-travel-2025`, `fos-drn-6033939`, `fos-drn-4401522` |
| `validate_followup` | cases and reporting | Require observed relation to the effective cover, separate cover and claims dates, and supported case status or no-claim status. Check declined and reopened workloads where applicable. Require cutoff and remaining open-work disclosure. Prevent treating claims payments, refunds, canceled travel or independently provided assistance as physical service inputs or credits. | `fos-drn-6033939`, `fos-drn-4401522` |
| `validate_inventory` | inputs, waste and supplier coverage | Match every material flow to an appropriate technology, site, unit and supplier boundary. Reconcile allocation drivers and cohort counts, asset conservation and provider overlap. Require material gaps to be visible, and distinguish an observed lack of use from data unavailability. | `jrc-ilcd-detailed-guidance-2010` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Operational inventory for an effective single-trip cancellation cover |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | The operational contribution of evidenced direct cancellation protection in a matching service scenario with explicit cover, region and follow-up bounds |
| excluded_use | Whole travel package or annual cover, claim entitlement, travel or medical footprint, insurance-associated or financed emissions, and comparisons without equivalent coverage and observation |
| required_metadata | All reference qualifiers; scope of delegated operations and exclusions; treatment of claims after the effective interval; inventory and supplier locations; cohort definition and allocation evidence |
| required_quality_disclosure | Unresolved exchange identities, missing or imputed resource amounts, boundary overlap checks, allocation uncertainty, actual claims maturity and any outstanding work |
| update_trigger | Material change in cover terms, jurisdiction, eligibility, allocation, outsourcing, claims maturity or evidence for inventory or comparability |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-travel-2025` | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=387), PDF p. 387, subclass 71337. | Wider travel-risk underwriting boundary, example benefit package, and explicit exclusion of motor vehicle insurance |
| `fos-drn-6033939` | official_guidance | [UK Financial Ombudsman Service decision DRN-6033939](https://www.financial-ombudsman.org.uk/decision/DRN-6033939.pdf), PDF pp. 1–4. Purchase, claim, payment and insurer complaint response on p. 1, policy and eligibility provisions on pp. 2–3, settlement and final decision on pp. 3–4. | Actual single-trip purchase, insured cancellation component, insurer's role and paid outcome. The public decision gives excerpts of the actual terms and IPID. The full schedule, wording edition, channel, exact cover dates, workload and resource amounts require study records. |
| `fos-drn-4401522` | official_guidance | [UK Financial Ombudsman Service decision DRN-4401522](https://www.financial-ombudsman.org.uk/decision/DRN-4401522.pdf), PDF pp. 1–3, purchase and claim facts, policy's period-of-insurance provision, decision. | Separate actual Euroins single-trip case with evidenced cancellation timing, later attachment of other cover and declined accommodation claim. No default contract start rule, claim frequency or operating quantities. |
| `red-sands-sfcr-2024` | dataset | [Red Sands Group Solvency and Financial Condition Report for FY2024](https://redsands.gi/uploads/docs/Red_Sands_Group_SFCR_2024_FINAL.pdf#page=5), published 20 May 2025, pp. 4–6, sections A.1 and A.2. | Legal entity underwrites travel insurance and uses UK distribution partners. Group disclosures do not identify the case's retailer, contract edition, activities or per-cover inventory. |
| `jrc-ilcd-detailed-guidance-2010` | handbook | [European Commission JRC, ILCD Handbook Detailed Guidance, JRC48157](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157), §§7.9.2 and 7.9.3.2. | General subdivision and causal allocation of shared resources. Product-specific drivers, scope decisions and reconciliation need foreground evidence. |
