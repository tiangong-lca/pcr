---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-specialized-construction-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Paid intermediation for residential exterior siding installation

## 1. Scope and Applicability

Apply this PCR to one compensated introduction of a homeowner or authorized residential project representative seeking exterior siding installation to an independent installer, where the parties confirm the introduction and directly agree on the installation engagement. The intermediary verifies the authorized request, identifies a willing installer for the requested trade and location, hands off the request, and reconciles a separately earned and paid referral fee. The installation agreement, performance and payment remain between the client and installer. Limited pre-engagement measurement can be included when performed as part of the introduction.

CPC 3.0 subclass 85810 covers fee- or commission-based intermediation that brings clients and specialized construction providers together. This PCR narrows that scope to residential exterior siding installation referrals with verified direct engagement and fee settlement. It excludes brokerage for other trades, bundled whole-building contracts, installed siding supplied by the intermediary, material sales or hardware retail intermediation, separately sold engineering or inspection, and standalone advertising, directory listings, lead lists and subscriptions. Classify the actual installation separately, for example, within CPC 54760 when the work is installation of clapboard or panelling. Building materials retail intermediation (CPC 85526) supplies a goods transaction.

The New Jersey Appellate Division's opinion in *Coronel v. Brigati* describes an actual residential siding engagement. The owners acted as general contractors, Perin arranged the siding handoff after measuring the work and advising on quantities, and the owners paid LNC directly for the work. The opinion distinguishes LNC's performance from Perin's brokerage role. It records the trial judge's description of a percentage for the handoff and Perin's position that it was paid, although Perin's testimony as summarized in Part I refers to what LNC would have paid. The public opinion does not supply a referral settlement receipt, the exact commission, signed standalone referral terms or resource quantities. Confirm those conditions from original records before using a transaction as a foreground observation. Industry-level evidence on paid matching separately identifies advertising, memberships and pre-priced job offerings. It supplies no proof of the siding transaction or an individual match.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-specialized-construction-services |
| classification_refs | CPC 3.0 85810 Intermediation services for specialized construction services, narrower scope |
| covered_products | A separately paid referral for an authorized residential exterior siding installation request, confirmed with both parties and followed by direct engagement of an independent installer |
| excluded_products | Construction supply and subcontracting as principal, other trades, mixed whole-building contracts, material retail or resale, advertising, directories, lead lists, bundled memberships and pre-priced installation sold on the intermediary's own account |
| representative_product | One verified, paid residential exterior siding referral |
| production_route | Accept authorized request → verify trade and installer eligibility → introduce parties and confirm direct engagement → reconcile the associated fee and adjustments |
| market_state | Supplied referral evidenced by the joint engagement record and positive net fee settlement |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Bring the authorized client for one residential exterior siding installation request together with one independent installer, resulting in verified direct engagement and a separately settled referral fee |
| How much | 1 verified paid referral service |
| How well | Evidence for the same request and installer identifies client authority, an eligible specialty and site, affirmative two-sided confirmation of the introduction, a direct client–installer agreement and a positive net paid referral fee. |
| How long or cycle | From the intermediary's recorded intake to verified engagement and fee settlement, whichever occurs last. Track later disputes and adjustments through a declared evidence cut-off. |
| reference_flow_link | completed_siding_referral |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Verified paid residential exterior siding referral service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Residential siding trade and market, authorized client and independent installer roles, intermediary role and applicable terms, intake date and channel, any bundled measurement scope, two-sided confirmation and direct engagement evidence, fee payer and net settlement status, completion date, intake cohort and cut-off, operational sites and digital scope, unresolved evidence |

The item unit corresponds to the Tiangong count unit `Item(s)`. Count one referral service per qualifying siding request and selected installer engagement.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| measure_referral | completed_siding_referral | Number of items | item | Count the verified service from cp_engagement. Consolidate repeated submissions, introductions, quotes and fee adjustments for the same request and installer engagement. |
| measure_power | broker_office_electricity | Energy | kWh | Use metered electricity or integrate measured power over logged time by operating state. Reconcile attributable use to the intermediary's electricity supply boundary. |
| measure_hosting | broker_hosting_compute | Virtual compute time | vCPU·h | Sum metered processor-hours for the matching region, configuration and activity. Use a compatible independently measured compute service dataset. |
| measure_fuel | broker_visit_gasoline | Volume | L | Use actual gasoline consumption for evidenced intermediary-operated travel segments. Reconcile estimated segment shares based on vehicle-specific measured consumption to actual fuel totals. |
| measure_emissions | broker_visit_fossil_carbon_dioxide | Mass | kg | Use measured mass or documented fuel quantities and a compatible direct-emission factor. Record the air compartment and avoid overlap with any linked transport dataset. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The intermediary receives a residential exterior siding request in its covered referral line and records the client's authority and the known trade and location. |
| starting_condition_role | The building and proposed installation define the match. Record them using de-identified scope fields. |
| product_classification_scope | Matchmaking and handoff for residential exterior siding installation, limited to an independently supplied engagement with an actual separately settled referral fee. |
| recursive_input_rule | Link repeat contacts and settlement corrections to the original request and engagement. Link each external in-scope workload at its actual supplier boundary and remove overlap with foreground resources. |
| upstream_dataset_requirement | Match office electricity, purchased digital services and any travel to actual technology, supply geography, period and included emissions. Link material broker capital, consumables and waste to compatible supply or treatment datasets. |
| disclosure | Record roles, trade and site scope, matching and fee evidence, operating period, case outcomes, in-scope visits, resource attribution and material omissions. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| sb_match | request_matching | Include attributable intake, consent and trade screening, installer qualification, referral-related communications and necessary pre-engagement measurement supplied with the referral. Include broker travel only for a documented in-scope visit. | `unsd-cpc3-85810`, `nj-coronel-brigati-2014` |
| sb_close | engagement_fee | Include confirmed handoff, evidence of direct engagement, referral fee administration, adjustment, dispute and reversal handling through the applicable cut-off. Include actual local and purchased digital operations at their traced boundaries. | `nj-coronel-brigati-2014`, `angi-2025-form-10k` |
| sb_separate | broker and installer activity | Exclude installer quoting and site visits, construction, supervision, materials and waste, installation payments, subsequent repair and use of the building, and other independently supplied services. Account for referral fees, commission pass-throughs and credits as financial evidence. | `unsd-cpc3-85810`, `nj-coronel-brigati-2014`, `ec-pef-2021` |

## 6. Process Inventory Structure

Record any additional material and separate broker exchange with its collection method, compatible unit and supply or treatment link. Evaluate purchased communications, digital storage and data transfer, consumed office supplies, discarded records and equipment, capital shares and material facility utilities. Record separately purchased transport on the actual carrier's activity basis. For intermediary-operated travel with other fuels or electric charging, use separate actual fuel or electricity and applicable direct emission rows. Use a reconciled shared-capital service life and usage basis or supplier coverage. Include each burden once.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| request_matching | Request qualification and match | required | Applicable intake, screening, matching and any documented intermediary measurement visit | Qualify the underlying siding trade, client authority and installer eligibility, and introduce the parties | Link records to completed_siding_referral |
| engagement_fee | Engagement confirmation and referral fee | required | Confirm direct engagement and reconcile separate settlement, or document terminal disposition | Link handoff proof, direct agreement and referral fee events | completed_siding_referral |

### Process: Request qualification and match (`request_matching`)

#### Inputs

##### Product flows

###### Intermediary office electricity (`broker_office_electricity`)

Cover attributable workstations, communications devices and material premises load used for intake, matching and administration. Allocate energy that also serves settlement once using the combined measured office boundary.

- Selected flow: Office electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable office electricity for the reconciled cohort divided by its positive verified paid referral count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office_power`
- Sources: `ec-pef-2021`

###### Separately metered hosting compute (`broker_hosting_compute`)

Include independently metered virtual processor usage when messaging, matching or record maintenance for this service uses purchased hosting. If the supplier provides a verified bundled workload inventory, use that boundary once and replace the component rows it already covers.

- Selected flow: Virtual processor hosting service
- Flow property / unit: Virtual compute time / vCPU·h
- Amount rule: Attributable metered hosted processor-hours for the reconciled cohort divided by its positive verified paid referral count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hosting`
- Sources: `angi-2025-form-10k`, `ec-pef-2021`

###### Gasoline for intermediary-operated visits (`broker_visit_gasoline`)

Include documented intermediary-operated travel for a pre-engagement referral visit when the intermediary uses gasoline. Separate the installer’s travel and construction activity.

- Selected flow: Gasoline
- Flow property / unit: Volume / L
- Amount rule: Attributable gasoline consumed on documented in-scope visits for the reconciled cohort divided by its positive verified paid referral count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_broker_travel`
- Sources: `nj-coronel-brigati-2014`, `ec-pef-2021`

#### Outputs

##### Elementary flows

###### Fossil carbon dioxide from intermediary-operated visits (`broker_visit_fossil_carbon_dioxide`)

Record the attributable mass of fossil carbon dioxide released to air by intermediary-operated travel with direct combustion. Assess other material exhaust species separately.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable direct fossil carbon dioxide mass for the reconciled cohort divided by its positive verified paid referral count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_broker_travel`
- Sources: `ec-pef-2021`

### Process: Engagement confirmation and referral fee (`engagement_fee`)

#### Outputs

##### Product flows

###### Verified paid residential exterior siding referral service (`completed_siding_referral`)

One verified referral links the eligible request, confirmed two-sided handoff, direct client–installer engagement and positive net settlement for the separately supplied referral.

- Selected flow: Verified paid residential exterior siding referral service
- Flow property / unit: Number of items / item
- Amount: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_engagement`
- Sources: `unsd-cpc3-85810`, `nj-coronel-brigati-2014`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| alloc_physical | shared intermediary resources | Subdivide first by case, activity, meter and supplier. Allocate remaining material loads by measured physical drivers that explain use, such as device load and time by work state, occupied area-time for comparable office space, or metered usage by hosting configuration. Reconcile the shares to source totals, exclude independently supplied activities and test material sensitivity. | `ec-pef-2021` |
| alloc_attempts | referral cohort | Retain real resources of in-scope rejected, duplicate, unmatched, cancelled, disputed and reversed cases up to disposition. Retain dispute handling and repeated contact within the intended route once. Exclude their nonqualifying outcomes from the completed count. Fees, gross job value, number of leads trafficked, panel area and unrelated work volume shall not allocate broker resources. | `nj-coronel-brigati-2014`, `angi-2025-form-10k`, `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Select the cohort by intake window, trade, market and operating route before screening outcomes. An attempted but invalid request within that line may consume broker resources. Link duplicate records to the original request and reconcile a single final disposition for each distinct request–installer engagement. Keep reason and retry flags separately so a rejected or fully refunded case cannot be counted as both qualifying and nonqualifying. Retain observed in-scope activities and document open cases, later adjustments and their effects on the evidence cut-off. A fee charge or posted listing alone, a one-sided contact or quote, or payment to the installer cannot prove eligible completion. A partially adjusted referral counts only if all gates hold and its net fee remains positive. Exclude unsettled or fully refunded fees, reversed engagements and unresolved disputes from the denominator. Defer representative normalization while material cohort dispositions or resource coverage remain unresolved.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_match | request_matching | Eligibility and handoff | Protected intake, qualification and handoff records | Request and attempt keys, authorized client role, trade and market, scope and location qualifiers, consent, installer qualification and availability, channel, timestamps, duplicate and retry flags, handoff evidence, disposition | Match the authorized request and installer to the same siding work and location. Link handoff and two-sided acceptance records to cp_engagement and retain failed or open attempts. | item | Every intake, attempt and status change | Intake through handoff or terminal disposition and declared cut-off | Intermediary operations and relevant project market | per reference flow | Matched logs, authorized request and eligible installer evidence, disposition ledger |
| cp_office_power | request_matching | Office electricity | Meter data and recorded occupancy or device operation | Site, dates, meter, load, device state, time, occupied area and driver totals | Submeter or measure power by state and attribute by logged operation. Subdivide cumulative load across activities and reconcile to site totals without duplicating settlement use. | kWh | Meter period and evidenced activity intervals | Cohort activity through disposition | Intermediary office sites | per reference flow | Meter and load data, scope coverage and reconciled allocation |
| cp_hosting | request_matching | Hosted compute | Supplier metering and workload logs | Tenancy, region, instance configuration, processor time, service scope, billing period and attributable workload | Collect measured use and supplier boundaries. Reconcile shared use by comparable workload and subtract overlap with any bundled inventory. | vCPU·h | Instrumented period and supplier reconciliation | Same cohort and activity period | Host and actual processing locations | per reference flow | Supplier usage and region, covered components, compatible background |
| cp_broker_travel | request_matching | Visit fuel and combustion | Broker visit log, vehicle activity, fuel measurement and emission evidence | Case, purpose, route, vehicle and powertrain, segment distance, measured consumption, fuel grade and boundary, direct fossil mass measurement or compatible factor, air compartment | Include broker-controlled travel for referral activities. Subdivide on documented trip legs or measured use, reconcile to actual consumption and derive direct fossil carbon dioxide only once. | L for gasoline, kg for fossil carbon dioxide | Each in-scope visit or applicable measurement period | Intake through pre-engagement match and disposition | Actual intermediary trip segments | per reference flow | Trip and vehicle records, fuel reconciliation, emissions measurement or documented factor |
| cp_engagement | engagement_fee | Verified paid referral output | Protected engagement and settlement records | Request and match key, parties and roles, two-sided confirmation, direct client–installer agreement, material contract terms, fee payer and basis, itemized fee, actual settlement, credits, disputes, adjustment and disposition dates | Confirm the same eligible engagement from both parties. Reconcile positive net fee settlement to the referral through the cut-off. Separate installation payment, discounts and other services. | item | Each handoff confirmation, engagement, settlement and adjustment | Intake cohort through documented closing or disposition and adjustment cut-off | Intermediary settlement operation and defined project market | per reference flow | Dated confirmations, direct engagement and cleared net settlement records, discrepancy log |

### Calculation Rules

| rule_id | applies_to | formula_or_rule | inputs | output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_paid_referrals | completed_siding_referral | Count once per distinct qualifying request and direct installer engagement with confirmed handoff and reconciled positive net referral settlement through the cut-off. Count only an active or fulfilled direct engagement when any contractual fee trigger beyond introduction has also been evidenced. | cp_match, cp_engagement | Verified paid referral count | `unsd-cpc3-85810`, `nj-coronel-brigati-2014` |
| normalize_referral_resources | broker_office_electricity, broker_hosting_compute, broker_visit_gasoline, broker_visit_fossil_carbon_dioxide | Divide the total attributable quantity of each included exchange for the reconciled intake cohort by its positive count of verified paid referrals. Include attributable resources for nonqualifying outcomes. | Attributed exchange quantity from the linked protocol, reconciled count from count_paid_referrals | Exchange quantity per reference flow | `ec-pef-2021` |
| calculate_visit_emissions | broker_visit_fossil_carbon_dioxide | Use representative direct measurement when available. Otherwise multiply each attributed fuel quantity by a compatible direct fossil carbon dioxide factor, account for fossil fraction if needed and sum in kilograms. | cp_broker_travel, matched direct fossil emission factor or measurement | Attributed direct fossil carbon dioxide before normalization | `ec-pef-2021` |

### Data Quality Requirements

| requirement_id | applies_to | requirement | evidence |
| --- | --- | --- | --- |
| dq_service_evidence | request, match and fee | Reconcile de-identified keys across intake, confirmed contact, the direct agreement, and actual paid fee and later adjustments. Publish aggregate evidence and scope while protecting identifiable records. | Matched acknowledgments, protected original records and reconciled settlement ledger |
| dq_outcome_coverage | cohort and denominator | Report counts and resource coverage by disposition, adjustment window, excluded cases, duplicates, missing outcomes and materially revised results. Disclose sample size and avoid extending one case to a representative cohort. | Intake census, reconciled outcome register and cut-off |
| dq_physical_coverage | material exchanges | Document measured or supplier-evidenced quantities, technologies, driver and unit compatibility, geography and uncertainty. Mark missing material evidence as incomplete. | Meter, supplier, trip and facility records, reconciliation and coverage statements |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| vr_scope_and_fee | completed_siding_referral | Verify an authorized siding-only request, eligible installer, two-sided confirmation, actual direct engagement and separately earned and settled positive net fee. Reject unverified contact, charges alone, installation consideration, and contracts that make the intermediary responsible for the underlying work. | `unsd-cpc3-85810`, `nj-coronel-brigati-2014`, `angi-2025-form-10k` |
| vr_cohort | matched cohort and outcomes | Reconcile the intake window, linked attempts, disputes and payment adjustments. Count each eligible engagement once. Withhold a representative result when the denominator is zero or unresolved material coverage affects it. | `nj-coronel-brigati-2014`, `ftc-homeadvisor-order-2023`, `ec-pef-2021` |
| vr_inventory | all inventory rows | Verify attributable broker resources and background links, duplicate facility or digital energy, actual in-scope visit boundaries and direct emissions. Flag missing material quantities and any installer inventory or monetary transfers modeled as physical exchanges. | `nj-coronel-brigati-2014`, `ec-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground inventory for one verified paid referral of independent residential exterior siding installation |
| downstream_use | secondary_dataset, background_dataset |
| allowed_use | Equivalent siding referral routes with evidence of comparable independent roles, direct engagement, settlement, channel, operating region, resource coverage and cut-off |
| excluded_use | All construction intermediation, construction materials sales, advertising and generic lead generation, installed siding, installer activities, construction quantities or estimates of job outcomes |
| required_metadata | Reference qualifiers, evidence and site boundaries, closure and cut-off, cohort counts and exclusions, attribution drivers, material flow and supplier coverage |
| required_quality_disclosure | Report evidence for actual completion, treatment of visits and digital operations, material allocations and uncertainty, unresolved quantities or identities and representativeness limits. |
| update_trigger | Changes to trade and service scope, roles, eligibility, contractual fee triggers and settlement, channel and IT suppliers, visit requirements, or material operating mix |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85810 | official_guidance | United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, PDF p. 456, subclass 85810, and the notes for subclasses 54760 and 85526. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=456 | Specialized construction intermediation scope, underlying clapboard or panel installation work and adjacent goods intermediation |
| nj-coronel-brigati-2014 | official_guidance | Superior Court of New Jersey, Appellate Division, Coronel v. Brigati, No. A-1776-13T2, 12 December 2014, Part I and subsection D under Part II, 2014 WL 6991681. https://www.casemine.com/judgement/us/5914f1cdadd7b0493497ce9e | Judicial opinion documenting an actual siding handoff brokered by Perin, preliminary measurement, LNC's own performance, the owner's direct payment to LNC and the described referral fee. No signed standalone referral agreement, itemized fee settlement or physical inventory. |
| angi-2025-form-10k | literature | Angi Inc., Form 10-K for the fiscal year ended 31 December 2025, Part I Item 1, U.S. Businesses and Revenue, and Part II Item 7, Key Terms and Cost of Revenue. https://www.sec.gov/Archives/edgar/data/1705110/000170511026000011/angi-20251231.htm | Actual aggregate paid matching route distinct from advertising, subscriptions and pre-priced work. Context for hosting and shared operations without a verified individual siding referral or quantities. |
| ftc-homeadvisor-order-2023 | official_guidance | Federal Trade Commission, HomeAdvisor, Inc., Docket No. D-9407, Final Decision and Order, issued 20 April 2023, Definitions B and Provision I.A–B, pp. 2–3. https://www.ftc.gov/system/files/ftc_gov/pdf/D09407HomeAdvisorFinalConsent.pdf#page=2 | Evidence of lead-origin, eligibility and quality misrepresentation risk. No qualifying referral or quantity. |
| ec-pef-2021 | official_guidance | European Commission Recommendation (EU) 2021/2279, Annex I §§ 3.2, 4.5 and 4.6.1. https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng | Functional unit, physical subdivision and company-specific foreground data |
