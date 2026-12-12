---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.motor-vehicle-insurance-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Motor vehicle insurance services

## 1. Scope and Applicability

This PCR covers the operating service of a direct UK personal motor insurer for the separately identifiable first-party collision damage component of comprehensive cover for one private passenger car. The insurer underwrites the risk for the policyholder and administers the cover during its effective term. Claim work is contingent on a reported loss. The insurer may pay a finance company for part of the same claim without providing financing. Apply the method only where effective terms, covered risks, operations and claims can be distinguished from other coverage and where attributable work can be measured or allocated. [Sources: `unsd-cpc3-motor-insurance`, `fos-drn-5356897`, `direct-line-policy-1225`]

In DRN-5356897, a collision in October 2024 damaged a parked car that was declared a total loss. The policyholder made a claim under her own policy with U K Insurance Limited. The insurer assessed the vehicle's market value and made initial payments to the policyholder and the finance company. The Ombudsman directed a revised settlement taking account of the applicable excess and prior payment and separately addressed interest and compensation. Distinguish documented disbursements from a revised offer, a directive and any later disbursement. This decision verifies an actual first-party claim and insurance service. It supplies neither the full policy dates and terms nor a closed comparable cohort, payment confirmation for the revised settlement or environmental quantities. The insurer's December 2025 product wording illustrates separately specified accidental damage cover, coverage dates, and payment arrangements. Use the governing schedule and wording for each study term. [Sources: `fos-drn-5356897`, `direct-line-policy-1225`]

CPC 3.0 subclass 71331 includes broader motor-risk underwriting, including liability, passenger transport for hire and freight motor vehicles. This method is narrower. Exclude third-party liability and its claims, noncollision perils and separately insured windscreen damage, fleet and commercial motor cover, cargo insurance, guaranteed asset protection (GAP), premium finance and vehicle loans, standalone claims adjustment, brokerage and reinsurance. Vehicle production, normal use, and independent repair, replacement or salvage belong to other product systems. Apply the supplier and claim rules to any physical activity the insurer actually purchases or performs in fulfilling the scoped component. [Sources: `unsd-cpc3-motor-insurance`, `direct-line-policy-1225`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.motor-vehicle-insurance-services |
| classification_refs | CPC 3.0 71331 (narrower) |
| covered_products | Direct UK private passenger car comprehensive first-party collision damage underwriting and attributable policy and claim administration |
| excluded_products | Other perils or policy components, third-party liability, commercial vehicle underwriting, cargo and GAP insurance, lending and finance, independent ancillary services and underlying vehicle activities |
| representative_product | First-party collision damage insurance service for one identified private passenger car over one documented, completed policy term |
| production_route | Risk review, binding and servicing the named component, plus attributable first-party claim handling when triggered |
| market_state | Effective insurer-to-policyholder risk cover with policy and, when applicable, claim disposition reconciled |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide and administer direct first-party collision damage cover for an identified private passenger car under comprehensive motor insurance |
| How much | One eligible policy–vehicle term with continuous effective protection for the documented contractual duration |
| How well | Verify risk carrier, policyholder, covered car and period, scope and terms of cover, and the attributable processing of reported claims or evidenced absence of claims through the cutoff |
| How long or cycle | One effective contractual term, with attributable pre-inception effort and follow-up for claims from that term through a declared evidence cutoff |
| reference_flow_link | `collision_cover_term` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | First-party private car collision damage insurance for one completed policy–vehicle term |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | risk carrier and market; insured private vehicle and permitted use; policy and effective wording versions; covered collision risk and territorial limits; coverage start and end; valuation basis; policy limit; excess basis; term cohort and claim cutoff; claim frequency and disposition mix; operating sites and supplier boundaries |

The verified reference unit of the unit group is `Item(s)`. Confirm the eligible duration and coverage continuously from the record. Count a renewal as another term only if it independently meets the definition. Endorsement versions, claim files, periodic premium instalments and split disbursements add no items. Preserve policyholder and vehicle evidence in controlled records. [Sources: `direct-line-policy-1225`, `fos-drn-5356897`]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `term_item` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one eligible term with cp_term and eligible_terms. Reconcile claims separately using cp_claim and preserve the same policy–vehicle–term key across valid amendments. |
| `observed_units` | exchanges and activity drivers | Observed physical property or documented supplier activity | Documented unit | Measure physical exchanges and operating activities in supported units. Keep amounts of premiums, claims, excesses and recoveries as financial reconciliation data. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The insurer begins attributable risk review for the named private car collision component, matched to its eventual term or to an unsuccessful application in the same route. |
| starting_condition_role | foreground_start |
| product_classification_scope | Operating service attributable to a separately evidenced UK private passenger car first-party collision coverage component |
| recursive_input_rule | Record an outsourced work package through its verified activity boundary once. Keep risk transfer under reinsurance and any other policy that pays separately as distinct financial and service arrangements. |
| upstream_dataset_requirement | Match material electricity, facilities, computing, equipment, supplies, outsourced inspection and waste treatment to actual suppliers, delivery regions and activities. |
| disclosure | Declare effective cover duration, claim development and cutoff, failed applications and shortened terms, outcome mix, procurement and supplier boundaries, and unresolved inventory evidence. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `underwriting_boundary` | Include attributable eligibility and risk review, issuing the contract, activation, verification, endorsements and termination administration. Reconcile the application roster and allocate attempted but unsuccessful work for this route to the corresponding issuance pool. Split work directly attributable to shortened or different supplied terms into documented separate activities and include those activities in relevant shared pool denominators. | direct-line-policy-1225; ghg-product-standard |
| `claim_boundary` | Attribute first-party collision work from notification and eligibility through appraisal, valuation, decision, any applicable appeal, payment reconciliation and documented disposition. Link work by loss date and policy–vehicle–term even when notified, paid or reopened after the term expires. Include denied or withdrawn claim processing when the records show it was incurred for the scoped cover. An open material dispute, open material payment or materially immature reporting window leaves the cohort incomplete. | fos-drn-5356897; direct-line-policy-1225 |
| `supplier_boundary` | Include actual insurer or commissioned claim-handling work such as vehicle damage appraisal once. Where the insurer actually commissions or performs recovery, repair, replacement or salvage under the component, identify and quantify any attributable material service and its distinct vehicle-system boundary before linking it once. Keep independent vehicle activity outside this inventory and do not infer physical activity from reimbursement, an invoice amount, a total-loss classification or policy options alone. Flag unresolved material scope or activity. | direct-line-policy-1225; fos-drn-5356897; ghg-product-standard |
| `financial_boundary` | Reconcile relevant premium and settlement entries for documentary control. Distinguish original indemnity, payees, excess, reversals, refunds, adjustments, later payments, recoveries, interest and compensation. Record only attributable operating work and physical or evidenced supplier activity in inventory. Exclude underwriting of other components, how the car was financed, and any investment portfolio, capital transfer or financed emissions. | fos-drn-5356897; direct-line-policy-1225 |
| `resources_boundary` | Screen all relevant sites, remote work, digital hosting and networks, owned equipment and its supply and retirement, water, distinct heating and fuel flows, refrigerant loss, office materials, mail, travel and waste. Add each material exchange individually. Match physical or supplier amounts to the actual work and omit overlap with already inventoried suppliers. | ghg-product-standard |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| underwrite | Review and bind collision cover | required | Verify application, carrier, insured car and separately supported effective cover | foreground_production | per reference flow |
| administer | Deliver and reconcile coverage term | required | Verify duration, endorsements, status and claims linkage for the reference output | foreground_production | per reference flow |
| claims | Handle first-party collision claims | conditional | Include observed in-scope reported claims, including applicable follow-up after the term | foreground_production | per reference flow |
| support | Supply operating resources and manage waste | required | Include each observed attributable material exchange at sites or suppliers | foreground_production | per reference flow |

### Process: Review and bind collision cover (`underwrite`)

Use cp_terms_work to trace risk review and setup work. Distinguish the scope of package-level work and work specifically incurred for collision cover.

### Process: Deliver and reconcile coverage term (`administer`)

#### Outputs

##### Product flows

###### First-party private car collision coverage term (`collision_cover_term`)

Recognize a term when the insured car, dates, coverage and outcome are verified. Persist the original policy–vehicle–term key.

- Selected flow: First-party private car collision damage insurance for one completed policy–vehicle term
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_term`
- Sources: `fos-drn-5356897`; `direct-line-policy-1225`

### Process: Handle first-party collision claims (`claims`)

Reconcile reports, losses, coverage decisions, case effort and settlements through cp_claim and cp_terms_work. For physical procurement confirm what the vendor did and how its dataset represents it.

#### Inputs

##### Product flows

###### Commissioned vehicle damage inspection (`damage_inspection`)

When evidenced, count actual external appraisals of damage to a scoped car as a supplier activity. Treat a database valuation without commissioned vehicle inspection as a distinct activity if material.

- Selected flow: Commissioned motor vehicle collision damage inspection service
- Flow property / unit: Number of items / item
- Amount rule: Attributable completed inspections per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_inspection`
- Sources: `direct-line-policy-1225`; `ghg-product-standard`

### Process: Supply operating resources and manage waste (`support`)

The following exchanges require actual evidence when relevant. Add individually any other material resources and wastes identified by the boundary screen. Keep owned equipment manufacture and disposal separate, and decompose on-site combustion or refrigerant loss into the actual fuel or substance and corresponding individual elementary emissions if applicable.

#### Inputs

##### Product flows

###### Purchased workplace electricity (`office_electricity`)

Use imported meter readings for actual occupied sites and match the delivered grid and voltage. Respect the supplier boundary for hosted loads.

- Selected flow: Grid electricity delivered to insurer offices
- Flow property / unit: Energy / kWh
- Amount rule: Attributable observed kWh per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_power`
- Sources: `ghg-product-standard`

###### Hosted virtual machine computing (`hosted_compute`)

When supported by contract and supplier logging, use the attributable vCPU-hours on the evidenced service boundary and region. Include the hardware and energy already represented in that service once.

- Selected flow: Hosted virtual machine computing service
- Flow property / unit: Computing time / vCPU-hour
- Amount rule: Attributable observed vCPU-hours per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_compute`
- Sources: `ghg-product-standard`

###### Delivered workplace tap water (`office_water`)

Use the delivered volume for workplaces with evidenced attributable consumption.

- Selected flow: Tap water delivered to insurer offices
- Flow property / unit: Volume / m3
- Amount rule: Attributable observed m3 per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_water`
- Sources: `ghg-product-standard`

###### Uncoated office copy paper (`copy_paper`)

Measure consumed paper mass directly or derive it from counted sheets and the recorded sheet area and grammage.

- Selected flow: Uncoated office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable observed kg per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_paper`
- Sources: `ghg-product-standard`

#### Outputs

##### Waste flows

###### Segregated office waste paper (`waste_paper`)

Record the attributable mass, recipient and actual treatment or recovery route. Record any service already including treatment and avoid a second treatment inventory.

- Selected flow: Segregated office waste paper sent to documented treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable observed kg per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_paper_waste`
- Sources: `ghg-product-standard`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `direct_assignment` | Assign separately identified term, claim and component work and resources directly first. Use coverage and claim records to distinguish other policy components and record shared stages explicitly. Treat the policy's financial entries and claim payees as reconciliation fields. | fos-drn-5356897; direct-line-policy-1225; ghg-product-standard |
| `shared_pool` | Subdivide by site or supplier, function and time. Use observed processing minutes for shared task resources, evidenced occupied workstation time for shared workplace overhead, metered usage for hosting and physically substantiated use or handoff for materials and waste. Divide the cohort driver by the total of the same driver for all activities drawing from that pool, including other coverage. Require a finite positive total driver, nonnegative shares and reconciliation of all shares to one. Disclose the driver and sensitivity to plausible alternatives when material. An unmeasured material pool stays unresolved. | ghg-product-standard |
| `linked_suppliers` | Assign evidence-matched quantities with the actual supplier's process boundary. Separate insurer appraisal or coordination from supplied recovery, repair, replacement or salvage activities and deduplicate host, equipment, travel, energy, and waste treatment where already included. | direct-line-policy-1225; ghg-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_term | administer | collision_cover_term | policy register, certificate, schedule, effective wording and claim register crosswalk | pseudonymous policy and vehicle keys, insurer, term dates, component, vehicle use, scope, limit and excess, binding and cancellation dates, amendments, status, claim links and cutoff | Match actual continuous cover through scheduled expiry and join reports and dispositions by original term key and loss date. Use a reconciled register to verify terms without claims. | item | per term, amendment and cutoff | application through expiry and claim follow-up through cutoff | actual insurer and authorized system records | per reference flow | effective dated and reconciled records |
| cp_terms_work | underwrite | term and cohort activity | case tasks, staffing and shared operating logs | term or application key, activity type, outcome, component, interval, site, measured duration, supplier, pool and full driver denominator | Join application, issued terms, servicing and claims tasks through cutoff, including measurable work for unsuccessful attempts and other cohort outcomes. Compute denominators across all users of each pool. | task minute | per task and pool interval | activity preceding inception through cutoff, including late reporting | actual insurer and contractor sites | per reference flow | task logs, auditable crosswalk and full pool reconciliation |
| cp_claim | claims | claim disposition and financial control | linked claim, valuation, appeal, cash and reconciliation ledgers | claim and term keys, loss and notice dates, peril, decision, valuation, excess, authorized payees, obligation and payment statuses, booked and paid dates, due amounts, offsets, recoveries, reopenings and closing evidence | Verify attributable claim work and trace the original own-damage obligation across linked settlement events and payees. Separate directives, revised offers and actual payments, reconcile separate compensation and interest, and identify other component work. | claim records and recorded currency | per claim event and cutoff | in-term loss with records followed to cutoff | authorized insurer and supplier records | per reference flow | matched decisions, disbursement evidence and claim ledger |
| cp_inspection | claims | damage_inspection | commissioned inspection order and completion record | supplier, claim key, date, scope, location, completed units and included travel or support | Join each completed external inspection to a scoped claim, separate desktop valuation and identify the included stages. | item | per completed inspection | actual claim activity through cutoff | supplier activity locations | per reference flow | order, completion record and supplier boundary |
| cp_power | support | office_electricity | electricity meter and utility or landlord record | site, delivery characteristics, meter, interval, kWh and usage driver | Match delivery and meter interval to actual operating scope and reconcile total metered use to site allocation. | kWh | meter interval | attributable operating intervals through cutoff | actual metered sites | per reference flow | meter, bill and full allocation |
| cp_compute | support | hosted_compute | supplier contract and usage log | supplier, service region, interval, logged vCPU-hours, covered hardware and energy, workload key | Match actual workload and service coverage. Treat different evidenced computing units as distinct exchanges when they cannot be converted on a documented basis. | vCPU-hour | usage interval | attributable computing intervals through cutoff | actual supplier facility or evidenced region | per reference flow | supplier contract and usage logs |
| cp_water | support | office_water | site water meter and utility record | site, supply, meter interval, volume and site-use driver | Reconcile actual deliveries and allocate with the substantiated use driver. | m3 | metering interval | attributable operating intervals through cutoff | actual supplied sites | per reference flow | consumption records and driver |
| cp_paper | support | copy_paper | stock and issues records | site, dates, mass or sheet count, dimensions, grammage and work attribution | Reconcile actual issues and use and retain any count to mass calculation evidence. | kg | issue and stock interval | attributable operating intervals through cutoff | actual consuming sites | per reference flow | source measurements and conversion records |
| cp_paper_waste | support | waste_paper | segregated waste handoff record | site, generation and handoff dates, stream, mass, processor, route and allocation basis | Match measured waste to the observed work, collection and treatment route. Record post-cutoff handoff where needed to evidence treatment of waste generated before cutoff. | kg | per collection | attributable generation and documented handoff | actual sites and waste processor | per reference flow | waste note and route evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `eligible_terms` | collision_cover_term | Fix a cohort before sampling by common terms, comparable completed duration, effective inception window and risk-carrier and vehicle scope. Reconcile the original term roster to actual expiry and claims through the declared cutoff. D is the finite positive count of unique eligible policy–vehicle–term keys. Count evidenced no-claim terms and terms with completed attributable claim work once. An offer, duplicate, midterm cancellation, vehicle replacement without separate continuous covered term, excluded route or unverified outcome supplies no completed term. Separate shorter delivered exposures. When material pending, reopened, unreported or unmatched cases could change the completeness of work, keep the cohort result incomplete. | cp_term; cp_terms_work; cp_claim | D eligible completed insurance terms in items | direct-line-policy-1225; fos-drn-5356897 |
| `claim_reconciliation` | claim disposition | For each claim match covered loss and contractual adjustments to the recorded own-damage obligation. Compare net due after applicable excess and authorized offsets to verified net indemnity payments across beneficiaries, reconciled remaining balance and documented reversals. Record recoveries, interest and compensation separately. Flag unexplained or pending balances and reopening. No financial figure is a physical inventory quantity. | cp_term; cp_claim | verified claim disposition and separable handling work | fos-drn-5356897; direct-line-policy-1225 |
| `exchange_per_term` | foreground inventory | For each exchange, add the directly assigned cohort quantity and the sum of each shared pool quantity multiplied by its evidenced cohort share. Divide by the same D for the roster and cutoff above. Use compatible units and reporting periods and include observed in-scope work after expiry through cutoff. Validate quantity and driver inputs as finite and physically admissible. Do not divide by claim count or payout. A missing material amount, justified share, identity or supplier boundary leaves the normalized dataset incomplete. | cp_term; cp_terms_work; cp_claim; cp_inspection; cp_power; cp_compute; cp_water; cp_paper; cp_paper_waste | attributable quantity of each exchange per reference flow | ghg-product-standard; direct-line-policy-1225 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_terms | service cohort | Verify the policy and vehicle roster, cover continuity, terms, collision separability, duration and policy versions. Retain eligibility and unsuccessful application decisions and separately record other delivered exposures. | certificate, schedule, effective wording, term and underwriting records |
| dq_claims | claims and cutoff | Report loss, notice, work, payment and closure timing separately. Reconcile no reported claim, denied, withdrawn, completed, pending and reopened statuses. Justify the cutoff using observed reporting and closure development. Revisit the whole affected cohort if later events materially alter it. | versioned term and claim ledgers and accrual and payment reconciliation |
| dq_inventory | quantities and supplier coverage | Record work locations, actual amounts, units, identity, supplier coverage and the allocation driver or absent-pathway evidence. Keep unresolved values unresolved. The public decision and wording supply no operating quantity, range, representative exposure or resource share. | operational records, unit evidence, supplier records and allocation reconciliation |
| dq_access | personal information | Use pseudonymous term and claim keys and aggregate published outputs. Keep personal, claim, payment and vehicle identifiers in access-controlled study records. | authorized records and documented evidence controls |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_cover` | Check insurer and policyholder roles, policy, private car, actual effective cover and contract dates, and distinguish the collision component from liability and other cover. Require comparable term durations and separately traceable or supportably allocated workloads. | unsd-cpc3-motor-insurance; direct-line-policy-1225 |
| `validate_claim` | Match loss dates, claim status and process records to the original term. Validate payee splits, actual payments, offsets and outstanding obligations without adding term items. Reject using an unconfirmed later directive as payment proof. Require documented closure or a cohort incompleteness finding where unresolved work or evidence is material. | fos-drn-5356897; direct-line-policy-1225 |
| `validate_basis` | Verify one item for each eligible policy–vehicle term and a finite positive denominator from the complete roster. Check that the numerator captures assigned work and the same cohort and cutoff, including materially late processing, with shared driver totals, shares, records and physical or supplier activity units reconciled. | direct-line-policy-1225; ghg-product-standard |
| `validate_exchanges` | Verify material distinct exchange identities, quantities and supplier coverage, including commissioning relationships and the vehicle-system boundary. Reject monetary proxies, unsubstantiated zeroes and duplicate supplier coverage. Leave a result incomplete if material exchanges or allocation remain unresolved. | fos-drn-5356897; ghg-product-standard |
| `validate_use` | Require comparable market, terms, cover scope, duration, claim development and activities for comparison or substitution. Exclude use as an industry average or for unrelated insurance and vehicle activities. | unsd-cpc3-motor-insurance; ghg-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional operating inventory per completed term of direct first-party private car collision damage cover |
| downstream_use | Operating insurance service input for a study with matched coverage, period and claim boundaries |
| allowed_use | Verified cohort of comparable UK private passenger car policy–vehicle terms with separately evidenced collision cover and attributable operations |
| excluded_use | General motor insurance, third-party or cargo risk, GAP, loans, financial losses or financed emissions, or a substitute inventory for cars, repair, replacement or salvage |
| required_metadata | Insurer, market and effective terms, eligible vehicle use, term duration, risks and valuation, D, cohort and cutoff, claims mix, locations and supplier boundaries |
| required_quality_disclosure | Verification coverage, claims maturity and pending or late cases, shared pool drivers and sensitivity, physical procurement boundaries and unresolved exchanges |
| update_trigger | Changed cover, renewal or claims process, material late claim or reopening, new supplier or allocation data or verified exchange identity |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-motor-insurance | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, p. 386, subclasses 71331–71334](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=386) | Motor risk underwriting scope and neighboring transport, freight and property edges |
| fos-drn-5356897 | official_guidance | [Financial Ombudsman Service decision DRN-5356897, pp. 1–2, What happened and Putting things right](https://www.financial-ombudsman.org.uk/decision/DRN-5356897.pdf) | Actual provider, insured car collision loss and private claim, initial split disbursement, case valuation and coverage, and limits on what a later directive proves |
| direct-line-policy-1225 | standard | [Direct Line car insurance policy booklet DL 1225, pp. 5, 7–8, 12–14, 21–22, 40 and 45](https://assets.directline.com/motor-docs/policy-booklet-1225.pdf) | Authentic U K Insurance Limited wording showing that actual certificate and schedule specify effective dates and cover, distinct liability and accidental damage, and claims and payment arrangements. Complementary wording only. |
| ghg-product-standard | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard, 2011, chapters 6–9](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Service unit, attributable process boundary, data quality and allocation principles |
