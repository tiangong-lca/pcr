---
pcr_id: pcr.business-and-production-services.support-services.intermediation-service-for-real-estate
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Paid referral of home sellers to independent listing brokers

## 1. Scope and Applicability

Use this PCR for a referral service that introduces the authorized seller of an existing dwelling to an independent listing brokerage. The intermediary establishes the seller's intent and authority, confirms the receiving brokerage's willingness and authority to take the referral and records a delivered introduction. The receiving brokerage enters a separate seller engagement. A verified sale closing and positive net referral fee paid by the receiving brokerage qualify the referral as complete. The intermediary earns the referral fee in a brokerage capacity where required and does not take title to the dwelling or perform the recipient's listing engagement within the referral service.

CPC 3.0 subclass 85830 covers fee- or commission-based intermediation of real estate purchases, sales and rentals on digital or non-digital channels, including real estate agencies and listing services. This PCR covers a narrower route for referrals of sellers of existing dwellings. Exclude buyer-only referrals, rental and commercial work, ordinary listing or buyer representation, standalone advertising, directories, subscriptions, contact lists and alerts without a completed handoff. Exclude property valuation, mortgage and insurance referrals, title and settlement services, and own-account property transactions. Separate any earlier listing, later relisting, and underlying buyer and seller brokerage from work performed to supply this referral.

In *United Investors, Inc. v. Koenig & Strey, Inc.*, the Illinois Appellate Court records an actual introduction of a home seller by one licensed brokerage to another after the first firm's unsuccessful listing. The receiving listing firm and the seller signed a new agreement in April 1986 that provided for compensation to the referring firm at closing. A third brokerage procured the buyer. The sale closed and the listing firm paid the referring firm US$2,980 out of its own listing commission. The court affirmed that contractual basis despite a claim for an additional sum. The amount documents this episode only. This documents one distinct paid referral. The earlier failed listing costs and each firm's sale work are outside the referral boundary. The opinion supplies no attributable physical inventory.

News Corp's FY2020 Form 10-K describes Move's actual Opcity route, which matched screened consumers to real estate professionals with no up-front lead charge and recognized qualifying referral revenue at closing. Realtor.com's June 2021 account quotes Tracey May of Rand Realty describing her October 2018 Opcity live handoff, a separate listing agreement and a completed sale to a buyer she found while working as the listing agent. The narrative reports several transactions from that introduction. It supplies no independently issued closing record or reconciliation of a specific referral payment. The current Concierge product and support pages separately describe screening, transfer, submission of closing evidence and fee reconciliation. Use them to specify which records to seek. Apply the terms effective for the actual referral and confirm the seller-side payment from its own records.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-service-for-real-estate |
| classification_refs | CPC 3.0 85830 Intermediation service for real estate, narrower scope |
| covered_products | Seller-to-listing-broker introductions for existing dwellings with a separately confirmed engagement, independently evidenced completed sale and positive net receipt of the associated referral fee |
| excluded_products | Buyer-only, rental and commercial referrals, listing and property brokerage as the supplied output, standalone advertising and leads, valuation, mortgage, insurance and settlement services, and property supplied on the intermediary's own account |
| representative_product | A verified paid seller referral for an existing dwelling that closed |
| production_route | Record seller request → qualify seller and brokerage → deliver and confirm handoff → verify listing engagement and sale closing → reconcile the broker-side fee |
| market_state | Completed referral service evidenced by independent closing and cleared positive net referral payment |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver one confirmed introduction of an authorized home seller to an independent listing brokerage, followed by an independently verified sale and positive net referral fee paid by that brokerage |
| How much | 1 completed paid seller referral service |
| How well | Link the original seller request, qualifying brokerage and delivered handoff to the signed listing engagement, independent closing record and reconciled positive net payment for the same referral. Verify the parties' capacity for the role and period. |
| How long or cycle | From recorded seller-side intake, or the documented beginning of authorized referral activity after a change in intent, through the later of verified closing and cleared referral-fee settlement. Track subsequent adjustments through the declared evidence cut-off. |
| reference_flow_link | completed_paid_seller_referral |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed paid seller referral service for an existing dwelling |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Dwelling and seller-side scope, market and period, seller authority, referring party and independent listing brokerage capacities, applicable fee terms, intake and handoff channel and dates, linked listing and independent closing evidence, brokerage payer and net settlement status, cohort and evidence cut-off, resource coverage and missing evidence |

The native count unit measures one referral service. Count at most one eligible seller-side referral for a single listing engagement that leads to the same sale. The property, buyer representation, views, offers, payment instalments, repeat introductions and later purchases supply no additional reference units for that sale.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| measure_referral | completed_paid_seller_referral | Number of items | Item(s) | Count only verified completed seller referrals from cp_referral_close after reconciliation with cp_handoff. Consolidate records for the same sold dwelling and listing engagement. |
| measure_electricity | intermediary_electricity | Energy | kWh | Use disaggregated meter readings or measured power and recorded operating durations. Convert Wh to kWh by dividing by 1000. Reconcile use to the site's metered total. |
| measure_compute | hosted_processor_time | Virtual processor time | vCPU·h | Sum metered virtual processor use for the documented region and configuration. Confirm compatible usage and upstream coverage. |
| measure_voice | purchased_voice_call | Time | min | Use actual purchased connected call-leg durations across intake, handoff, follow-up and settlement. Keep repeat in-scope calls and reconcile legs and units to the provider usage boundary. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A recorded request from an existing dwelling's authorized seller reaches the referral service, including a separately recorded seller-side request following a change in the client's intent. |
| starting_condition_role | The dwelling and sale intent identify the eligible request and linked closing evidence. Record these through protected case references and general scope descriptors. |
| product_classification_scope | Separately supplied sale referrals to an independent listing brokerage with a verified closing and a positive net fee paid by that brokerage. |
| recursive_input_rule | Link retries and duplicate records to the underlying case. For sub-supplied referral work, trace the actual work and its boundary once and consolidate if already included in another supplier record. |
| upstream_dataset_requirement | Match intermediary electricity, independently purchased compute and voice service to actual technology, location, period, metrics and inventory boundaries. Identify material capital, consumables, travel and waste separately where evidenced. |
| disclosure | Describe applicable roles and fee terms, operational route, evidence and cohort period, unresolved outcomes, resource and supplier coverage, allocation and exclusions. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| sb_handoff | intake_handoff | Include intermediary case intake, authority and intent checks, eligibility and acceptance by the independent listing brokerage and delivery of the introduction. Preserve the distinction between a sent alert and mutually confirmed contact. | `unsd-cpc3-85830`, `il-united-investors-1988`, `realtor-concierge-service` |
| sb_close | close_fee | Include intermediary follow-up, verification of listing engagement and closing, fee administration and resolution of adjustments and disputes through the cut-off. Exclude independent closing and title transfer operations. | `il-united-investors-1988`, `news-corp-fy2020-10k`, `realtor-concierge-close` |
| sb_resources | referral_operations | Include attributable local and supplier operations throughout the referral. Separate services and boundaries before attribution. Match material consumables, devices, journeys and waste to actual individual exchanges and document any lack of evidence. | `ec-pef-2021` |
| sb_capacity | actors and sale | Record evidence of both firms' brokerage capacity under the applicable place and period. Exclude previous listing work, current seller or buyer representation, showings, appraisals, mortgage and title work, property life cycle and actors' independent resources. Treat fee, home price, deposits and commissions as financial evidence. | `unsd-cpc3-85830`, `il-united-investors-1988`, `cfpb-regx-brokerage` |

## 6. Process Inventory Structure

Assess other material referral resources, including purchased storage or transmission, specifically identified consumables, equipment and its use share, and intermediary-operated journeys. Where present, add separate product, waste or elementary exchanges per actual resource or emission. Document the applicable quantities, supplier or treatment, and boundaries. A measured absence is distinct from missing material evidence.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| referral_operations | Intermediary facility and digital operations | conditional | Evidence shows material use by the covered referral line | Supplies common operational resources to case delivery and reconciliation | Attributed consumption normalized to the verified paid referral count |
| intake_handoff | Seller intake, qualification and handoff | required | Recorded attempt in the declared seller-referral cohort | Screens requests, secures acceptance and delivers the handoff | Case and attempt records, with separately purchased voice use when applicable |
| close_fee | Closing and referral-fee reconciliation | required | Track referred cases through independent closing confirmation or another documented disposition | Reconciles closing and payment and delivers the reference service | 1 Item(s) of completed paid seller referral service |

### Process: Intermediary facility and digital operations (`referral_operations`)

#### Inputs

##### Product flows

###### Attributable site electricity (`intermediary_electricity`)

Include metered site electricity for material intermediary workplaces and devices serving the referral operation. Subdivide shared metered use across service lines before attribution.

- Selected flow: Intermediary site electricity
- Flow property / unit: Energy / kWh
- Amount rule: Divide attributable metered electricity for the reconciled cohort by its positive verified completed paid seller referral count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_electricity`
- Sources: `ec-pef-2021`

###### Independently purchased hosted virtual processor service (`hosted_processor_time`)

Include externally metered processor usage when material and measured for this route. Link compatible hosting inventory. Use a verified supplier bundle once for the same workload if its covered components overlap with separately recorded processor or electricity use. Add material services outside the bundle as separate exchanges.

- Selected flow: Hosted virtual processor service
- Flow property / unit: Virtual processor time / vCPU·h
- Amount rule: Divide attributable metered processor time for the reconciled cohort by its positive verified completed paid seller referral count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hosting`
- Sources: `realtor-concierge-service`, `ec-pef-2021`

### Process: Seller intake, qualification and handoff (`intake_handoff`)

#### Inputs

##### Product flows

###### Purchased managed voice calls (`purchased_voice_call`)

Include material purchased voice communications operated by the intermediary for this cohort. Reconcile case-level call legs to the carrier boundary and cover follow-up calls only once. Exclude voice use by the receiving broker or customers on their own account.

- Selected flow: Purchased managed voice call service
- Flow property / unit: Time / min
- Amount rule: Divide attributed purchased voice-call minutes of the reconciled cohort by its positive verified completed paid seller referral count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_voice`
- Sources: `realtor-concierge-service`, `ec-pef-2021`

### Process: Closing and referral-fee reconciliation (`close_fee`)

#### Outputs

##### Product flows

###### Completed paid seller referral service for an existing dwelling (`completed_paid_seller_referral`)

Count the verified referral after protected records link seller eligibility, brokerage acceptance, delivered handoff, listing engagement, closing and positive net fee settlement.

- Selected flow: Completed paid seller referral service for an existing dwelling
- Flow property / unit: Number of items / Item(s)
- Amount: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_referral_close`
- Sources: `unsd-cpc3-85830`, `il-united-investors-1988`, `realtor-concierge-close`
- Range: Exact count per completed reference service
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `il-united-investors-1988`, `ec-pef-2021`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| alloc_shared | common intermediary resources | Subdivide by measured process, device, supplier and case. Allocate remaining material shared load by measured drivers such as power by work state and time or comparable hosted workload. Reconcile to source totals across covered and other service lines and disclose material sensitivity. | `ec-pef-2021` |
| alloc_attempts | eligible intake cohort | Define the cohort before outcomes are known. Include attributable contacts, duplicate attempts, unmatched, rejected, abandoned and adjusted cases through recorded disposition. Exclude nonqualifying outcomes from the denominator. Withhold representative results while material cases or resource data are unresolved. | `realtor-concierge-close`, `ec-pef-2021` |
| alloc_separate | advertising, actual brokerage, fees and volumes | Separate advertising, listing operations and other services before attributing any shared resources. Keep sale price, listing commission, compensation split, credits and referrals' gross count as distinct record fields. Use physical attribution to assign inventory. | `il-united-investors-1988`, `news-corp-fy2020-10k`, `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Establish the seller cohort by market, operating channel and intake period. Link protected case and sale keys across independent records. Track open and unconfirmed cases, chargebacks, and multiple sale or purchase outcomes separately. Where a single handoff serves both buyer and seller interests, use activity-level evidence to separate the seller referral and count only a demonstrated seller-side fee. Hold cases with indivisible eligibility or fee attribution. Status flags, provisional charges and advertisements do not establish delivery or closing. Hold materially incomplete cohorts before normalization.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_handoff | intake_handoff | Authorized request, qualification and confirmed handoff | Protected case, consent, eligibility and introduction records | Case and attempt key, seller authority and consent, existing dwelling and seller-side scope, independent brokerage and local capacity evidence, route, time, acceptance and handoff confirmations, retries and disposition | Verify both sides and link the authorized request to the accepted introduction and subsequent cp_referral_close record. Retain dispositions for unsuccessful attempts. | Item(s) | Each request, attempt and status change | Intake through handoff or disposition | Intermediary contact operations and market | per reference flow | Protected original records and both parties' acknowledgments |
| cp_electricity | referral_operations | Site electricity | Meter data and site activity records | Site, meter, voltage and grid region, period, kWh or measured watts and time by operating state, allocation inputs and source totals | Attribute submetered loads or use measured operating state data and time. Reconcile to the same site period. | kWh | Meter interval and activity period | Full cohort including closing administration | Intermediary-operated sites | per reference flow | Metered totals, equipment measurements and allocation reconciliation |
| cp_hosting | referral_operations | Hosted virtual processor time | Supplier usage export and attributable workload | Service scope, site or region, configuration, covered workload, metered processor hours, period and supplier overhead or bundle scope | Collect supplier usage and inventory scope for the corresponding configurations. Remove duplicated coverage of bundled exchanges. | vCPU·h | Meter interval and reconciliation period | Full cohort through disposition | Processing and storage locations as applicable | per reference flow | Usage records with compatible inventory boundary and documented allocation |
| cp_voice | intake_handoff | Purchased managed voice use | Supplier and intermediary call records | Protected case key, channel, purchased leg, connected duration, supplier infrastructure and period, included overlap and totals | Aggregate linked caller legs, including in-scope repeat and fee-verification calls. Reconcile the same call identifier and metering convention to avoid counting duplicate legs. | min | Each connected leg and reporting period | Intake through settlement or other disposition | Intermediary-operated calls and supplier service area | per reference flow | Case-level call measures and reconciled supplier report |
| cp_referral_close | close_fee | Verified completed paid seller referral | Protected terms, listing engagement, independent settlement and payment records | Case, dwelling and sale keys, recipient, signed seller engagement, independent closing date and final status, fee payer and contractual basis, itemized fee, cleared payment, refunds, adjustments, dispute and final disposition | Join the signed engagement and independent closing evidence to the same seller handoff. Reconcile the fee paid by the receiving brokerage to actual positive net settlement through the cut-off. | Item(s) | Each engagement, closing, settlement and adjustment | Intake cohort through verified sale and cleared payment or disposition, and declared adjustment cut-off | Referral administration and applicable market | per reference flow | Signed engagement, protected third-party closing record and reconciled clearing ledger |

### Calculation Rules

| rule_id | applies_to | formula_or_rule | inputs | output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_completed_referrals | completed_paid_seller_referral | Count one for each distinct seller-side referral with a confirmed handoff, signed independent listing engagement, independently verified sale closing and positive reconciled net fee from the receiving brokerage. Deduplicate retries and records for the same dwelling, listing engagement and closing. | cp_handoff, cp_referral_close | Count of eligible referral services | `il-united-investors-1988`, `realtor-concierge-close` |
| normalize_quantities | intermediary_electricity, hosted_processor_time, purchased_voice_call | Divide each separately attributed exchange quantity for the reconciled cohort by the positive count from count_completed_referrals. Retain resource use from nonqualifying outcomes in its numerator. | cp_electricity, cp_hosting, cp_voice, count_completed_referrals | Exchange quantity per reference flow | `ec-pef-2021` |

### Data Quality Requirements

| requirement_id | applies_to | requirement | evidence |
| --- | --- | --- | --- |
| dq_complete_chain | seller, handoff, closing and fee | Inspect matching eligibility and role, two-sided confirmation, independent sale evidence and positive net settled referral. Limit access to identifiable documents and publish de-identified or aggregated scope and uncertainty. | Linked original listing and closing records, fee terms and payment reconciliation |
| dq_representativeness | case population and operational resources | Report route, region, service period, case outcomes, sample, missing cases, allocation drivers, resource and supplier coverage and cut-off. State when one case is illustrative and withhold a representative result for unresolved material gaps. | Cohort case ledger and documented supplier and meter reconciliation |
| dq_units_and_overlap | material foreground and linked background | Confirm scope, unit matching, geography and period. Assess actual devices, consumables, intermediary travel and waste. Supply exchange-level records where material and document remaining omissions and likely significance. | Meter and supplier records, matching background inventory and materiality rationale |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| vr_referral | completed_paid_seller_referral | Verify the authorized seller, independent receiving listing brokerage, eligible roles, confirmed introduction, actual listing engagement, independently verified sale and positive net paid referral fee for that sale. Reject mismatched sale, unsettled or fully reversed fee, and unresolved fee dispute. | `unsd-cpc3-85830`, `il-united-investors-1988`, `realtor-concierge-close`, `cfpb-regx-brokerage` |
| vr_cohort | intake cohort and reference count | Reconcile dispositions, duplicates, multiple outcomes and evidence cut-off, count each verified seller referral once and include in-scope unsuccessful resources. Withhold normalization for zero verified count or unresolved material data. | `realtor-may-2021`, `realtor-concierge-close`, `ec-pef-2021` |
| vr_inventory | all material exchange quantities and sources | Confirm activity-specific supplier and site coverage, units, attributions and absence of duplicate linked inventories. Flag gaps for material exchanges and check for excluded listing, buyer, seller and settlement operations or monetary amounts recorded as exchanges. | `il-united-investors-1988`, `news-corp-fy2020-10k`, `ec-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground inventory for one verified seller referral service to an independent listing brokerage with a closed sale and paid referral |
| downstream_use | secondary_dataset, background_dataset |
| allowed_use | Comparable paid existing-home seller referrals with comparable supplier roles, operating route, market and period, closing and settlement evidence, and foreground and upstream scope |
| excluded_use | Broader CPC 85830 coverage, provision of real estate or an appraisal, underlying listing or buyer brokerage, mortgage or title services, and proxy data for property use or transfer |
| required_metadata | Reference qualifiers, eligible case and supplier definitions, documented cohort, disposition and cut-off, attributed resources, geography and technology |
| required_quality_disclosure | Evidence of actual completion and broker-side payment, temporal and market representativeness, gaps and uncertainties, allocation and material supplier coverage |
| update_trigger | Changes to brokerage eligibility, terms, closing or reconciliation trigger, referral channel, service mix, resource technology or material suppliers |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85830 | official_guidance | United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 456–457, subclass 85830. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=456 | Broker and platform intermediation, fee or commission and broader listing, sale, purchase and rental coverage |
| il-united-investors-1988 | official_guidance | Appellate Court of Illinois, United Investors, Inc. v. Koenig & Strey, Inc., 167 Ill. App. 3d 31, 32–36, 520 N.E.2d 1055, 26 February 1988. https://openjurist.org/167/illapp3d/31/united-investors-inc-v-koenig-strey-inc-7115644 | Actual residential referral between licensed brokerages, signed April 1986 terms, third-party buyer sourcing, closing, listing-side payment and affirmed fee basis. No physical inventory. |
| news-corp-fy2020-10k | literature | News Corp, FY2020 Form 10-K, Part I Item 1, Digital Real Estate Services, and Part II Item 8, Note 2, Real Estate revenues, p. 86. https://www.sec.gov/Archives/edgar/data/1564708/000156470820000022/nws-20200630.htm | Aggregate revenue mechanism for screened Opcity referrals with no upfront charge and recognition at closing. Separates listing advertisements and other channels. |
| realtor-may-2021 | literature | Realtor.com, NYC agent turns one Concierge introduction into three closed transactions, 18 June 2021, Tracey May account of October 2018 introduction, listing agreement and sale. https://www.realtor.com/marketing/resources/nyc-agent-turns-one-opcity-introduction-into-three-closed-transactions/ | Named receiving agent's account of actual live handoff and seller-side sale. No independent closing document, per-case fee evidence or physical inventory. |
| realtor-concierge-service | literature | Realtor.com PRO, ReadyConnect Concierge, Pay zero upfront costs and FAQs on routing and vetting, as accessed 3 December 2026. https://www.realtor.com/marketing/real-estate-managed-services/concierge/ | Current screening, confirmed live transfer process and fee trigger context. Supplies no historical case terms or resource quantities. |
| realtor-concierge-close | literature | Realtor.com Support, Managing Your First Contract & Close, Congratulations on your first close and Who is responsible for sending payment and closing documentation, as accessed 3 December 2026. https://support.realtor.com/s/article/What-s-Expected-of-Me-When-I-Close | Current broker documentation, payment and provider confirmation procedure. Illustrates the evidence chain without verifying any historical case. |
| cfpb-regx-brokerage | standard | Consumer Financial Protection Bureau, Regulation X, 12 CFR 1024.14(g)(1)(v). https://www.consumerfinance.gov/rules-policy/regulations/1024/14/#g-1-v | Brokerage-capacity distinction for applicable US referral arrangements and separation of mortgage broker fees |
| ec-pef-2021 | official_guidance | European Commission Recommendation (EU) 2021/2279, Annex I §§ 3.2.1, 4.5 and 4.6.1. https://environment.ec.europa.eu/document/download/680503dc-5a19-4f6a-bb92-84d9bfc8f312_en?filename=Annexes+1+to+2.pdf | Functional unit, physical subdivision and company-specific inventory |
