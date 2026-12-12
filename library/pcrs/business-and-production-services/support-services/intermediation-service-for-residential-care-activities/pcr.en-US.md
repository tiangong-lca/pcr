---
pcr_id: pcr.business-and-production-services.support-services.intermediation-service-for-residential-care-activities
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Facility-paid intermediation for admission to assisted living

## 1. Scope and Applicability

This PCR covers one distinct, family-initiated, facility-paid referral by an independent intermediary that results in an accepted admission and actual move-in to an independently operated US assisted living residence. The family engages with the intermediary and the intermediary makes a documented introduction. The family and the residential provider handle application and admission. The residential provider supplies accommodation and care and pays the intermediary under a separately evidenced referral agreement. Count the output after reconciling the introduction to the same admission, confirmed move-in and a cleared positive net referral fee at the declared cut-off.

A facility-specific verified family review posted on 4 August 2014 on A Place for Mom documents the family's actual interaction with the referral service and a subsequent completed move-in to the named assisted living residence. The current New Jersey facility record gives the residence type and shows a separate licensed operator. It establishes current facility scope rather than the historical licensing or ownership. The intermediary's current methodology separately describes payment from a participating residence after a referred person moves in, and explains that verification applies to the reviewer and their account. A 2017 Federal Trade Commission market analysis describes the operated third-party provider-paid model, including the move-in payment trigger. A separate 2025 legislative hearing records the operator's account of requested referrals, facility payments and the distinction between referral users and public reviewers. Participation, facility eligibility at the time, the causal referral link, commercial terms, cleared fee, attribution and any adjustment for the 2014 admission still require independently matched evidence. Treat each source's period and setting separately.

CPC 3.0 subclass 85730 covers bringing clients and residential care suppliers together for remuneration without supplying the underlying service. This PCR narrows it to a facility-paid completed assisted living admission. Exclude standalone lead transfers, advertising, inquiries followed by no admission, unpaid public referrals, ordinary housing leases or sales, clinical appointments and other health-service intermediation, and referrals solely for nonresidential or home care. Keep residential accommodation, ongoing care, facility operations, household activities and transfer logistics outside this referral inventory.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-service-for-residential-care-activities |
| classification_refs | CPC 3.0 85730 Intermediation service for residential care activities, narrower scope |
| covered_products | One independently supplied and facility-paid referral supporting accepted admission and actual move-in to an independent assisted living residence |
| excluded_products | Accommodation and residential care provision, ordinary housing brokerage, medical appointment intermediation, home care, standalone lead sales, advertising, unpaid referral and intermediate milestones without completed admission |
| representative_product | One distinct qualifying admission referral with matched family engagement, introduction, independently evidenced move-in and reconciled facility payment |
| production_route | Record the requested referral and actual introduction, verify independent application, acceptance and move-in, then reconcile the facility-paid referral fee and corrections |
| market_state | Referral performed, move-in independently confirmed and positive net compensation commercially settled at the declared cut-off |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Connect a requesting family with an independent assisted living residence and close one evidenced, facility-paid referral after admission |
| How much | One distinct completed eligible admission referral |
| How well | Match actual referral work, the independent provider's accepted admission and verified move-in, and a cleared positive net facility fee for the same episode |
| How long or cycle | From attributable engagement and introduction through admission confirmation, fee reconciliation and the declared cut-off for applicable adjustments |
| reference_flow_link | `closed_admission_referral` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Closed facility-paid assisted living admission referral |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | De-identified referral key and market; family request and independent intermediary role; residential provider eligibility and independence at service time; actual introduction and matched admission acceptance; independent move-in confirmation; applicable facility-paid contract scope and verified positive net settlement; closure and adjustment cut-off; intermediary and external supplier resource boundaries and material gaps |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_referral` | closed_admission_referral | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one eligible reconciled admission referral. An introduction, application, admission confirmation, move-in and fee records for that episode add no separate output. Care days, invoices and repeated lead records are not output measures. |
| `measure_electricity` | coordination_electricity, closeout_electricity | Energy | kWh | Use metered kWh or measured kW and actual matching operating hours for resource-side coordination and closeout. Match equipment, work, time and scope before combining measurements. |
| `measure_hosting` | referral_compute | Service time | h | Use actual attributable computing instance hours with a verified supplier and comparable capacity class. Care or occupancy duration does not measure platform resources. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Documented family initiation of a referral engagement for an eligible independently operated assisted living residence |
| starting_condition_role | foreground_start |
| product_classification_scope | Attributable intermediary operations for actual engagement, introduction and administrative follow-up, case and record management, admission confirmation and facility-fee reconciliation and corrections |
| recursive_input_rule | Link each actual purchased mediation component once under its evidenced scope. Reconcile hosting and other covered supplier resources with foreground resources. |
| upstream_dataset_requirement | Match electricity supply region, supplier capacity class, activity period, scope and physical quantity. Document all material overlaps and separately supplied functions. |
| disclosure | Declare de-identified roles, service period and cut-off, match and settlement evidence, scope of supplier resources, allocation and material gaps. Publish no participant identifiers, addresses, care information, transaction values or facility operational details. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_roles` | coordinate_referral | Include the independent intermediary's actual introduction and referral coordination at the family's request. Keep selection and admission decisions, accommodation, care and facility resources with the responsible parties. Separate health appointments, care assessments and ordinary housing transactions. | `unsd-cpc3-85730` `nj-facility-register` `apfm-terms` |
| `boundary_coordination` | coordinate_referral | Include attributable intake administration, communication, digital case records and evidenced third-party services used for actual introductions. A stand-alone listing, advertisement or lead sale does not qualify. Keep household and residence operations separate. | `apfm-2025-hearing` `apfm-terms` `ftc-2017-referral-market` `ghgp-product-standard` |
| `boundary_closeout` | reconcile_admission | Include intermediary work to document the independent admission and move-in status, reconcile payment, retain needed commercial records and process actual referral exceptions. Fee values and refunds are evidence and do not quantify exchanges. Separate the residential provider's operations and independently supplied financial clearing. | `apfm-methodology` `ftc-2017-referral-market` `ghgp-product-standard` |
| `boundary_attribution` | reconcile_admission | Require records linking family engagement, actual introduction, provider acceptance and move-in, contractual attribution and net settlement for the same episode. A first-person review may corroborate actual engagement and move-in. Its verified label alone cannot establish commissioned referral attribution or payment. | `apfm-baker-review` `apfm-methodology` `apfm-2025-hearing` |

## 6. Process Inventory Structure

Identify other material intermediary exchanges individually when supported by observed use and compatible physical quantities, including separately attributable communication, persistent case storage, asset service, office utilities and waste treatment. Record each supplier's real scope and reconcile resources already included by another exchange. Use staff work and case activity only as causal physical workload evidence for matched resources. Do not deduct credits for underlying housing or care, and do not attribute household move-in logistics or the residential provider's premises, assets or operations to the intermediary.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| coordinate_referral | Coordinate family-requested assisted living referral | required | From first attributable engagement through evidenced introduction and eligible administrative follow-up | Connect requesting family and independent residential provider | Per closed_admission_referral |
| reconcile_admission | Reconcile admitted referral and settled fee | required | Through independent move-in evidence, commission collection and adjustment closure at the declared cut-off | Confirm final disposition and count distinct eligible outputs | closed_admission_referral |

### Process: Coordinate family-requested assisted living referral (`coordinate_referral`)

#### Inputs

##### Product flows

###### Referral coordination electricity (`coordination_electricity`)

Account for electricity used by intermediary-operated resources for eligible communications, administrative coordination and case record processing. Reconcile shared loads and purchased coverage.

- Selected flow: Grid electricity delivered to the referral coordination operation
- Flow property / unit: Energy / kWh
- Amount rule: Use attributable meter kWh or measured kW times matching operating hours from cp_coordination_power.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_coordination_power`
- Sources: `ghgp-product-standard`

###### Purchased referral case computing (`referral_compute`)

Account for actual purchased compute attributable to referral work when compatible supplier records exist. Reconcile embedded electricity, supplied equipment and common storage with other covered resources.

- Selected flow: Purchased virtual computing service for referral case operations
- Flow property / unit: Service time / h
- Amount rule: Use attributable instance hours from cp_referral_compute with matching capacity class, period and supplier scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_referral_compute`
- Sources: `ghgp-product-standard`

### Process: Reconcile admitted referral and settled fee (`reconcile_admission`)

#### Inputs

##### Product flows

###### Referral closeout electricity (`closeout_electricity`)

Include separately attributable intermediary electricity for administrative move-in confirmation, fee reconciliation, electronic evidence handling and correction work. Reconcile shared and purchased load coverage with coordination.

- Selected flow: Grid electricity delivered to the referral closeout operation
- Flow property / unit: Energy / kWh
- Amount rule: Use attributable meter kWh or measured power and matching operating hours from cp_closeout_power.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_closeout_power`
- Sources: `apfm-methodology` `ghgp-product-standard`

#### Outputs

##### Product flows

###### Closed facility-paid admission referral (`closed_admission_referral`)

Count the distinct referral episode with independently confirmed admission and physical move-in only after evidencing the intermediary's actual and contractually attributable service and positive net settled compensation.

- Selected flow: Closed facility-paid assisted living admission referral
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_closed_referral`
- Sources: `unsd-cpc3-85730` `apfm-terms` `apfm-methodology` `ftc-2017-referral-market`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct` | exclusive intermediary resources | Subdivide by actual provider and service. Attribute exclusive resources directly and reconcile supplied scope once. Separate facility activity, advertising, lead sales and nonresidential brokerage. | `apfm-terms` `ftc-2017-referral-market` `ghgp-product-standard` |
| `allocate_shared` | shared office, computing and case resources | Allocate indivisible physical totals using a documented causal driver such as measured shared compute use or observed supported work time at comparable load. Use a positive denominator spanning all relevant uses of the resource and reconcile assigned and residual amounts. Rental or care charges and referral fees do not drive allocation. | `ghgp-product-standard` |
| `allocate_exceptions` | duplicate introductions, adjustments and unsuccessful work | Deduplicate repeated introductions and commercial entries linked to one admission. Direct corrections and reversals to the original case. For a defined closed cohort retain actual resource use for comparable in-scope unsuccessful cases and count those cases as zero. Separate resource use for independent noneligible services. | `apfm-methodology` `ftc-2017-referral-market` `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Keep de-identified links between the request, the actual introduction, the independent provider's acceptance and confirmed move-in, and the contract and settled fee. Observe the applicable adjustment period and use a declared cut-off. A revised invoice or partial reversal retains one output only when the same admission and attributed intermediary service remain evidenced and the final cleared net fee is positive. An established failure to move in, cancellation, unpaid route or full reversal has zero eligible output. Pending attribution disputes, settlement or unknown status are unresolved. When a case is relisted or records are corrected, preserve version lineage and the one underlying output. For representative normalization, close the stated cohort of comparable starts and withhold the result when material status or physical resources remain unresolved.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_coordination_power | coordinate_referral | coordination_electricity | Meter and coordination workload records | Resource scope, metered kWh or measured kW and matching hours, functional workload, supplier and common load coverage | Reconcile measured use to actual administrative referral activity and document attribution | kWh | Each applicable resource period | Attributable engagement and introduction work | Intermediary-operated electricity supply region | per reference flow | Meter or measured load, observed work and allocation records |
| cp_referral_compute | coordinate_referral | referral_compute | Supplier use and coverage record | Supplier scope, service class, attributable instance hours, included assets and electricity | Match observed workload and upstream inventory to actual supply and reconcile overlap | h | Each supplier period | Actual contracted activity for eligible referrals | Supplier resource region and boundary | per reference flow | Actual resource use quantity and compatible linked supplier inventory |
| cp_closeout_power | reconcile_admission | closeout_electricity | Meter and administrative closeout activity records | De-identified case or cohort, measured kWh or measured kW and matching hours, verified closure workload and overlap | Match confirmed intermediary processing, including adjustments, with measurement and remove common or purchased scope already counted | kWh | Each applicable closeout period | Actual administrative closure through cut-off | Intermediary closeout electricity supply region | per reference flow | Meter or measured load and scoped activity records |
| cp_closed_referral | reconcile_admission | closed_admission_referral | Matched referral, acceptance, move-in and settlement evidence | De-identified case key, family request and introduction, eligible independent provider roles, linked acceptance and confirmed move-in, applicable contract version, payer role, settled positive fee status, adjustments and cut-off | Reconcile the same distinct episode using evidence from independent parties and dated settlement records. Check attribution and deduplicate revisions. | Item(s) | Each closure or evidenced correction | Actual engagement through declared final disposition | Eligible US market and independent provider scope | per reference flow | Matched introduction evidence, independent admission and move-in confirmation and reconciled fee record |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_closed` | closed_admission_referral | Count 1 Item(s) for each distinct eligible episode if actual contractually attributable referral work, accepted admission, independent move-in confirmation and cleared positive net facility compensation are evidenced at cut-off. Count confirmed non-admission or fully reversed outcomes as zero and track unresolved cases separately. | cp_closed_referral and linked introduction, admission, move-in and settlement records | Count of distinct eligible closed referral episodes | `apfm-methodology` `apfm-2025-hearing` `ftc-2017-referral-market` |
| `calculate_power` | coordination_electricity, closeout_electricity | Sum attributable metered kWh or measured kW times matching hours. Apply documented physical attribution and remove overlap before aggregating. | cp_coordination_power, cp_closeout_power and compatible allocation evidence | Attributable kWh by stage and supply | `ghgp-product-standard` |
| `normalize_inventory` | all inventory rows | Divide each reconciled physical exchange total once by the matching positive count of distinct eligible closed referrals for the same case or cohort. Reconcile separate resource and supplier scopes individually. | Verified exchange quantities and count from cp_closed_referral | Environmental inventory per declared reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_roles` | coordinate_referral | Verify actual family request and evidenced introduction, independent intermediary and residence roles and contemporaneous documented service category. | De-identified referral chain and role and provider evidence for the service period |
| `quality_closeout` | closed_admission_referral | Verify independent admission and move-in, attributable contract, actual cleared positive net fee and closure at the declared cut-off. Do not use a verified review alone. Record changes without publishing identifying or commercial values. | cp_closed_referral with matched counterparty confirmation and commercial records |
| `quality_resources` | all inventory rows | Verify physical units, measured resource and supplier period, allocation and overlap. Keep absence of use separate from unverified amount or scope. | Site or supplier resource and activity records and allocation documentation |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | coordinate_referral | Require a family-requested referral and independent assisted living provider, with actual intermediary engagement and no care supplied by the intermediary under the scoped service. Exclude advertising, standalone lead supply and medical booking. | `unsd-cpc3-85730` `apfm-terms` `apfm-baker-review` |
| `validate_closeout` | closed_admission_referral | Require 1 Item(s) only for a distinct completed admission referral with independently confirmed move-in, documented fee attribution and positive net settlement. Flag unresolved attribution, duplicate records and missing closure evidence. | `apfm-methodology` `apfm-2025-hearing` `ftc-2017-referral-market` |
| `validate_inventory` | all inventory rows | Require measured provider resources, compatible units and scope, a positive eligible count and a justified physical attribution. Flag duplicate resource coverage and monetary or occupancy proxies. | `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Environmental inventory for one closed facility-paid assisted living admission referral |
| downstream_use | background_dataset |
| allowed_use | Environmental accounting of comparable commissioned assisted living referrals with documented service, institutional independence, admission and settlement scope |
| excluded_use | Care and accommodations, housing brokerage, care outcomes or suitability, legal or admission advice, move-in logistics and financial services |
| required_metadata | De-identified reference qualifiers, jurisdiction and service scope, evidence of matched closure, response to adjustments and supplier boundaries |
| required_quality_disclosure | Role or resource gaps, physical allocation, commercial eligibility cut-off, failed-case handling and supplier overlap |
| update_trigger | Change in admission or attribution criteria, fee trigger, matching service scope, responsible providers or resource attribution |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85730 | `official_guidance` | United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, p.455, subclasses 85730 and 85720. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=455 | Remunerated residential care intermediation separated from direct supply and health-service reservations |
| apfm-baker-review | `literature` | A Place for Mom, Baker Place record 61537, Assisted Living family review titled A Place For Mom dated 4 August 2014, marked Verified Review. https://www.aplaceformom.com/community/baker-place-61537 | First-person actual family engagement and move-in to the exact residence |
| nj-facility-register | `dataset` | New Jersey Department of Health, facility record NJ25A000, Facility Type and Licensed Owner, accessed 3 December 2026. https://healthapps.nj.gov/facilities/fsFacilityDetails.aspx?item=NJ25A000 | Current assisted living type and separate operator, without establishing historical status |
| apfm-methodology | `literature` | A Place for Mom, Our Data Methodology, community cost-data and review verification sections, accessed 3 December 2026. https://www.aplaceformom.com/about/methodology | Operator's facility-paid move-in referral route and limits of the verified review label |
| apfm-terms | `literature` | A Place for Mom Terms of Use, effective 31 July 2026, Our Services and Responsibility for services and care, accessed 3 December 2026. https://www.aplaceformom.com/terms-of-use | Separate marketplace connection, independent provider admission responsibility and provider-paid route |
| ftc-2017-referral-market | `literature` | Federal Trade Commission, Red Ventures Holdco, LP and Bankrate, Inc., proposed-consent analysis, Federal Register, 14 November 2017, pp. 52729–52730, section IV The Relevant Market. https://www.govinfo.gov/content/pkg/FR-2017-11-14/html/2017-24588.htm | Primary market analysis of operating third-party paid referral suppliers and a facility payment after move-in |
| apfm-2025-hearing | `literature` | Nevada Assembly Committee on Health and Human Services, 30 April 2025 minutes, pp.4–5, operator testimony and responses. https://archive.leg.state.nv.us/Session/83rd2025/Minutes/Assembly/HHS/Final/972.pdf#page=4 | Separate first-party account of requested referrals, facility payments and distinction between public reviewers and referral users |
| ghgp-product-standard | `standard` | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Physical boundary, data collection, allocation and reporting |
