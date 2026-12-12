---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.credit-and-surety-reinsurance-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Inward quota-share reinsurance of waste-sector surety bonds

## 1. Scope and Applicability

Use this method for an assuming reinsurer's delivery of in-force proportional coverage to the original surety carrier for a separately identifiable portfolio of waste-sector surety bonds. The original carrier issues the bond to guarantee the principal's obligation to the obligee and remains responsible under the bond. The reinsurer accepts the agreed share of the carrier's eligible exposure. A producing or administering agent may support the work. Trace who bears the assumed risk and who performs each task. Count one completed and accepted accounting interval for one assuming legal entity, one original cedent, one effective treaty and one separately reconciled portfolio. A mixed arrangement qualifies only if its waste-sector surety risks and delivery work can be separated. CPC 3.0 subclass 71436 includes surety bond reinsurance. This method has a narrower scope limited to inward first-assumption quota share on the defined waste-sector portfolio. Sources `unsd-cpc3-surety-reinsurance-2025` and `bancinsurance-2007-10k`.

The Bancinsurance FY2007 filing identifies Ohio Indemnity Company as its operating insurer and records actual assumption from two carriers under a waste surety quota-share arrangement. It began in the second quarter of 2004 with a 50% share on bonds with liability limits up to USD 4 million. The share changed to 25% on 1 January 2005, and on 1 August 2006 the amended arrangement assumed 50% on bonds with limits up to USD 1.2 million. On 1 August 2007 a separate one-carrier arrangement began at 5% for bonds with limits above USD 1.2 million through USD 10 million. The filing separately describes Ohio Indemnity issuing waste surety bonds and ceding half of that directly written business. Both direct and assumed bonds in that program were produced and administered by a general insurance agent affiliated with a participating carrier. The FY2007 filing reports program-level assumed and ceded earned premiums of USD 2,958,794 and USD 1,529,148 for 2007, respectively. The FY2008 filing also discusses contract and escrow surety written, assumed or ceded under other arrangements and explains their grouping with waste surety because of the common agent. Its Note 15 reports revised 2007 program-level figures of USD 3,827,564 assumed and USD 1,934,920 ceded earned premiums for that wider grouping. Do not use these figures, historical terms or bond-limit thresholds as defaults for a treaty account, an accepted interval, a physical exchange or a resource allocation. The public filings establish actual risk assumption and these distinctions. A study needs its own matched coverage and acceptance evidence for the selected cedent account. Sources `bancinsurance-2007-10k` and `bancinsurance-2008-10k`.

Exclude direct surety issuance, separate brokerage and agency placement, assumed retrocession, outward cession or retrocession, excess-of-loss and facultative placements, credit or loan insurance, unrelated contract or escrow surety, general environmental liability and other lines. Exclude the principal's bonded operations, site construction, financial assurance funding, waste handling, closure and subsequent site monitoring. For example, the period in the reference unit is a treaty accounting period. Its duration does not follow the closure or monitoring horizon of any facility covered by an underlying bond. Sources `unsd-cpc3-surety-reinsurance-2025`, `bancinsurance-2007-10k` and `bancinsurance-2008-10k`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.credit-and-surety-reinsurance-services |
| classification_refs | CPC 3.0 71436, narrower association |
| covered_products | Inward first-assumption quota-share reinsurance for one separately reconciled waste-sector surety bond portfolio |
| excluded_products | Direct bond issuance, brokerage, retrocession, facultative and excess-of-loss reinsurance, credit or loan insurance, unrelated contract and escrow surety, environmental liability, bonded operations and waste-site activities |
| representative_product | One accepted accounting interval of in-force inward waste surety quota-share coverage for one cedent account |
| production_route | Verify and maintain effective assumed cover, perform evidenced treaty-level administration, and reconcile the scoped interval with the original carrier |
| market_state | In-force assumed coverage during the accounting interval and a completed reconciliation accepted by the original cedent |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the treaty-defined gross proportional coverage of the original cedent's eligible waste-sector surety bond exposure and complete its associated period administration and reconciliation |
| How much | One accepted accounting interval for one assuming reinsurer, one original cedent, one effective treaty and one separately reconciled waste surety portfolio |
| How well | Verify that the treaty was in force on the eligible exposure within the interval. Match the applicable share and changes to a covered-bond schedule or traceable bordereau and obtain evidence of the cedent's acceptance of the scoped reconciliation. |
| How long or cycle | Use the actual accounting start and end dates, applicable coverage dates, reconciliation and acceptance dates and declared inventory cutoff. Keep opening and closing exposure states and identify attributable close work separately from work for later periods. |
| reference_flow_link | `surety_treaty_interval` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted inward waste-sector surety quota-share accounting interval |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | assuming reinsurer and original cedent legal entities and delegated roles, treaty and effective version or endorsement, coded cedent account and eligible waste surety portfolio, bond class and risk jurisdiction, actual gross quota and applicable bond-limit band, coverage dates and opening or closing status, accounting start and end dates and inventory cutoff, matched reconciliation version and cedent acceptance evidence, actual treaty-level claim activity or documented absence |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one accepted interval with verified in-force assumed coverage using native Item(s) at factor 1. Each interval has one output even if there are many bonds, reports, currencies, corrections or claims. Compare actual scopes before using the count across intervals. |
| `electricity_energy` | office_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Preserve metered kWh and the electricity delivery point. Convert attributable kWh to MJ at 3.6 MJ/kWh. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An effective inward proportional treaty, an identifiable original cedent and actual cessions for a separable portfolio of waste-sector surety bonds |
| starting_condition_role | Establish coverage attachment and opening status at the original surety carrier and the assuming reinsurer's eligible gross share |
| product_classification_scope | Inward first assumption and attributable delivery work for the qualifying waste surety quota share through one accepted account reconciliation |
| recursive_input_rule | Use original bond and prior treaty records as evidence of exposure and opening balances. Exclude earlier treaty outputs, underlying direct surety services and outward retrocession from recursive inputs. |
| upstream_dataset_requirement | Trace site and time-matched utility energy, attributable equipment and materials, document and data services, other attributable purchased work, work travel and treatment of actual waste. Retain actual quantities or match supplier inventories for their scoped delivery. |
| disclosure | Record roles, bond portfolio and size, dates, effective shares and terms, evidence of acceptance, inventory cutoff, excluded activities, claim or runoff work, shared resource allocation and unresolved foreground evidence. |

### Inclusion and Exclusion Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_assumption` | actual inward cover | Include attributable checks of treaty attachment and bond eligibility, maintenance of effective assumed exposure, endorsements, cancellations and portfolio reconciliation. For changed terms reconcile effective-dated records within the same accounting interval. End at the accepted reconciliation and allocate eligible pre-period or close work uniquely to its receiving interval within the documented observation cutoff. Exclude separate procurement and placement of the treaty. | `unsd-cpc3-surety-reinsurance-2025`, `bancinsurance-2007-10k`, `ghg-protocol-product-2011` |
| `boundary_claims` | treaty-level administration | Include actual claim review, reporting or settlement administration by the assuming party or its delegate for the scoped bonds when traceable to the delivery. Allocate any work spanning intervals only once. Record later runoff work separately outside the applicable cutoff. A no-claim interval can qualify when effective cover and an accepted reconciliation exist and the activity status is documented. | `bancinsurance-2007-10k`, `ghg-protocol-product-2011` |
| `boundary_roles` | parties, agent and bonded activities | Distinguish the original carrier, assuming reinsurer, bond principal and obligee, agent and external supplier. Where an agent works in both direct and reinsurance roles, include only evidenced task portions that deliver this inward treaty service. Exclude the original bond and any original claim handling, onward retrocession, other assumed lines and the physical work covered by the bond. | `unsd-cpc3-surety-reinsurance-2025`, `bancinsurance-2007-10k`, `bancinsurance-2008-10k`, `ghg-protocol-product-2011` |
| `boundary_financial` | scope descriptors and monetary records | Use the dated quota, liability limits, earned premiums, commissions, collateral, balances, payable losses or recoveries only to establish and reconcile the covered scope. Exclude monetary transfers, avoided losses, financed emissions and the environmental inventory of covered facilities from the physical inventory. | `bancinsurance-2007-10k`, `ghg-protocol-product-2011` |

## 6. Process Inventory Structure

Screen actual delivery across all stages for material utilities, equipment use and replacement, document services, hosted computing and storage, attributable third-party administration, work travel, consumed materials and waste. Record each material exchange separately in a matching native unit. Use attributable service inventories or their covered resource exchanges once, with coverage and any gaps documented under `cp_other_exchanges`. Add a material exchange when it is present in the foreground evidence even if it is absent from the example cards below.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| assume | Verify and maintain the inward waste surety portfolio | required | In-force eligible first-assumption risk can be matched to the cedent, treaty and portfolio | Confirm coverage attachment, effective shares and portfolio changes | per declared reference flow |
| administer_claims | Perform treaty-level claim administration | conditional | Records show actual, attributable treaty-level review, reconciliation or settlement work in the defined delivery | Record administrative work separately from financial events and direct bond claims | per declared reference flow |
| reconcile | Close the waste surety treaty account with the cedent | required | The scoped period statement reconciles actual coverage changes and has evidence of cedent acceptance | Reconcile the interval and count its accepted coverage output once | per declared reference flow |

### Process: Verify and maintain the inward waste surety portfolio (`assume`)

#### Inputs

##### Product flows

###### Delivered office electricity (`office_electricity`)

Record office electricity when used in scoped work. Verify the actual delivery geography and voltage. Combine attributable electricity across stages only for the same matching supply. Record other supplies separately and remove overlaps with purchased service inventories.

- Selected flow: Grid electricity delivered to the office
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Convert attributable metered kWh to MJ for the accepted interval.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_electricity`
- Sources: `ghg-protocol-product-2011`

### Process: Perform treaty-level claim administration (`administer_claims`)

Use `cp_claim_work` to identify the actual work and delivery roles for the scoped treaty. Use `cp_other_exchanges` to record any material resources of the assuming party or its delegates attributable to those tasks. Use coded activity records and aggregated data. A ledger transfer or claim count establishes no physical quantity on its own.

### Process: Close the waste surety treaty account with the cedent (`reconcile`)

#### Inputs

##### Product flows

###### Office copy paper (`office_paper`)

Include the actual amount consumed when attributable to the interval. Identify the grade and preserve consumption evidence.

- Selected flow: Office copy paper
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Actual mass of the office copy paper consumed for the accepted interval.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper`
- Sources: `ghg-protocol-product-2011`

#### Outputs

##### Product flows

###### Accepted waste surety treaty accounting interval (`surety_treaty_interval`)

Match in-force treaty coverage of the underlying portfolio to the cedent's documented acceptance of the same scoped interval reconciliation.

- Selected flow: Accepted inward waste-sector surety quota-share accounting interval
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_interval_close`
- Sources: `unsd-cpc3-surety-reinsurance-2025`, `bancinsurance-2007-10k`
- Range: Exact count required by `reference_count` for the accepted interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: per declared reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `ghg-protocol-product-2011`

##### Waste flows

###### Waste office paper (`waste_office_paper`)

Record actual waste paper from the delivery at the documented transfer to a waste route. Record material held for reuse separately.

- Selected flow: Waste office paper
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Actual attributable mass of waste office paper transferred to the verified route.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper_waste`
- Sources: `ghg-protocol-product-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_resources` | shared office and supplier resources | Use direct measurement and process subdivision first. For remaining shared quantities, use a measured physical or causal driver tied to the same resource total, activity and observation period, such as metered workloads or verified work time for comparable administrative tasks. If work time is used, justify its relationship to resource use. Reconcile included and excluded shares to the source total and assess sensitivity for material drivers. Quotas, bond limits, premium, settlements and claim counts alone do not establish physical shares. | `ghg-protocol-product-2011` |
| `allocate_once` | mixed bond lines, delegated work and accounting intervals | Assign tasks once by portfolio, service role, party and relevant interval. Count the scoped supplier inventory or its resource exchanges once. Treat the covered-bond schedule, period statement and attributable claim administration as components of the delivered coverage interval. They generate no additional reference outputs. | `bancinsurance-2007-10k`, `bancinsurance-2008-10k`, `ghg-protocol-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_cession` | assume | effective treaty coverage and portfolio status | treaty_and_bond_schedule_record | coded parties and roles, treaty version, scoped cedent account, bond subtype and jurisdiction, effective dates and gross share, bond-limit band, coded eligible exposure schedule, dates of attachments, endorsements and cancellations, opening and closing exposure | Match executed treaty terms and endorsements to actual cession and assumption records. Reconcile the scoped schedule or traceable bordereau to the interval and distinguish adjacent arrangements, direct issuance and cover changes. | original record measures for reconciliation | each interval and material change | accounting interval and eligible coverage dates | original carrier and assuming entity records | per declared reference flow | matching treaty, effective-dated records and reconciled cedent account |
| `cp_electricity` | assume | office_electricity | meter_and_task_record | delivery point and period, geography, voltage, source meter or bill, kWh, task and owner, direct use or allocation evidence, supplier overlap | Reconcile attributable metered use and scope-compatible shared usage by delivery point, period and supply. Review the supplier inventory coverage and remove duplicate electricity use. | record kWh, report MJ | each relevant metered period | attributable work through the inventory cutoff | actual office delivery points | per declared reference flow | meter or utility bill and reviewed shares and coverage |
| `cp_claim_work` | administer_claims | attributable claim work or its documented absence | coded_treaty_claim_and_task_record | coded case and matched cession, actual task, date, role and responsible organization, evidence of resources, cutoff status and any later work | Reconcile completed treaty-level tasks to the scoped bonds, period and delivery role. Document the claim activity status even for intervals without claims. Separate direct handling and financial settlement from accountable treaty workload. | original task and reconciliation measures | each event and interval status check | attributable claim work through the inventory cutoff, with later work separately identified | assuming reinsurer or evidenced delegated service location | per declared reference flow | coded claim and task records, stated cutoff and activity reconciliation |
| `cp_interval_close` | reconcile | surety_treaty_interval | accepted_treaty_account_record | cedent account and portfolio key, treaty and effective terms, reporting dates, opening and closing exposure, movements, reconciliation version, accepted statement or equivalent confirmation, acceptance date and observation cutoff | Match the confirmed statement and acceptance to the same effective treaty and eligible schedule. Reconcile opening, attached and removed risks to closing exposure with the scoped bordereau, including corrections. Record one accepted interval. | Item(s) | each distinct accepted interval | actual accounting dates through attributable close work and inventory cutoff | original cedent and assuming reinsurer records | per declared reference flow | coverage reconciliation, acceptance evidence and version trace |
| `cp_paper` | reconcile | office_paper | material_consumption_record | paper grade, place and period, task, consumed mass or documented count and unit mass | Weigh or calculate the consumption supported by recorded count and paper grade and mass. Exclude unused stock from the consumption amount. | kg | each attributable consumption record | scoped delivery work through the inventory cutoff | actual service location | per declared reference flow | material measurement or count and documented unit mass |
| `cp_paper_waste` | reconcile | waste_office_paper | waste_weight_and_treatment_record | waste category, attributable mass, period, place, route and destination, treatment evidence | Match measured attributable waste to its recorded transfer and treatment. Keep retained reuse outside the waste quantity. | kg | each relevant waste collection period | waste generated by the scoped delivery | collection location and actual treatment route | per declared reference flow | measured mass and transfer or treatment record |
| `cp_other_exchanges` | assume | other material atomic exchanges across all stages | supplier_and_physical_activity_record | activity, stage and scope, dates and actual delivery location, task owner, supplier coverage, native exchange identity, unit and quantity, allocation basis and overlap | Screen actual utilities, device use or replacement, network or cloud service, external administration and expert work, work travel and associated material and waste. For each material exchange retain measured quantities or a traced supplier inventory for the same scope. Record confirmed non-occurrence and unresolved gaps separately. | native units for actual exchanges | each recorded task, purchase or measurement interval | in-scope delivery work through the inventory cutoff | actual delivery and supplier locations | per declared reference flow | actual measurement or supplier record, native unit scope and reviewed allocation and overlap |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_interval` | surety_treaty_interval | Assign a quantity of 1 only when the scoped cedent, treaty, portfolio, effective coverage and accepted account identify the same accounting interval. Count a corrected statement under the same output. | `cp_cession`, `cp_interval_close`, `cp_claim_work` where observed | one accepted treaty accounting interval | `unsd-cpc3-surety-reinsurance-2025`, `bancinsurance-2007-10k` |
| `sum_electricity` | office_electricity | Sum attributed non-overlapping metered kWh for each matching supply during the scoped delivery. Multiply by 3.6 MJ/kWh. For shared use, reconcile the applied causal share to the matching metered total. | `cp_electricity`, actual delivery point, attributable kWh and any causal share evidence | MJ of attributable electricity per reference flow | `ghg-protocol-product-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_coverage` | assumed treaty and account acceptance | Verify identity, effective version, bond subtype, original carrier, assuming reinsurer, eligible exposure, share and one reconciled account interval. Require specific acceptance or an equivalent record for the same boundary. | effective treaty and endorsements, linked eligible schedule and reconciled statement with cedent confirmation |
| `quality_cutoff` | activities, delegated roles and temporal coverage | Retain verified cutoff, coded work and location scope, direct versus inward responsibility, allocation across intervals and claim activity status. Minimize study data to coded records and aggregates. | traceable coded task register, cutoff and change records, scoped acceptance and activity reconciliation |
| `quality_physical` | material exchanges and allocations | Retain native identity and physical units, delivery-point records, supplier scope and allocation evidence. Distinguish missing quantities, ranges, native flow identities and supplier data from documented absences. | site or supplier evidence, item-level records with tested units, and a gap and overlap record |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | reference interval and classification boundary | Reject the output when an effective assumed quota share, eligible waste surety schedule or matched cedent acceptance is missing. Subdivide mixed accounts where the evidence supports separation. Exclude other bond lines, original issue, brokerage and retrocession. | `unsd-cpc3-surety-reinsurance-2025`, `bancinsurance-2007-10k`, `bancinsurance-2008-10k` |
| `validate_period` | cutoff, changes and claim work | Verify actual coverage and accounting dates, effective terms and attributable completion work. Reconcile changed or corrected statements without adding a count. Check the claim workload or documented absence against the cutoff and separate any later runoff. | `bancinsurance-2007-10k`, `ghg-protocol-product-2011` |
| `validate_physical` | exchange quantities, native identities and duplication | Verify actual measurements, attributable services and physical allocations for each material exchange. Reject physical estimates from monetary values or bond terms, covered waste operations and any duplicated third-party inventory. Keep study completeness unresolved where material amounts, ranges or native exchanges lack evidence. Explain documented absences separately. | `ghg-protocol-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional foreground inventory for one accepted inward waste-sector surety quota-share accounting interval |
| downstream_use | Model the assuming reinsurer and attributable supplier resources for delivery of the scoped treaty work |
| allowed_use | Compare delivery inventories only with aligned portfolio scope and size, share, effective and accounting dates, report acceptance, claim administration and physical boundaries |
| excluded_use | Facility or waste lifecycle impacts, financed or avoided emissions, prediction of losses, underwriting or pricing advice, and opinions on regulatory compliance or bond terms |
| required_metadata | Coded account and party roles, treaty version, bond class and jurisdiction, actual quota and limit band, coverage and accounting dates, accepted report version and cutoff, claim workload and actual delivery locations |
| required_quality_disclosure | Evidence coverage, exclusions, resource attribution, supplier overlap and unresolved material flow identities or amounts |
| update_trigger | Change in bond class, party roles, share or eligibility, report scope or cutoff, allocation, delivery technology or supplier coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-surety-reinsurance-2025 | official_guidance | [UN Statistics Division CPC 3.0 Explanatory Notes, 30 June 2025, PDF p. 388, subclass 71436](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=388) | Establishes the parent classification and its surety bond reinsurance coverage. |
| bancinsurance-2007-10k | dataset | [Bancinsurance Corporation FY2007 Form 10-K, Part I Item 1 pp. 3–5 and 7–8, and Part II Item 8 Note 15 pp. 52–53](https://www.sec.gov/Archives/edgar/data/276400/000095015208001693/l30401ae10vk.htm) | Primary evidence of Ohio Indemnity, original carrier and agent roles, actual quota-share assumption dates and terms, separate outward cession of direct business and program-level assumed and ceded earned premiums. It supplies no isolated accepted cedent-account period or physical inventory. |
| bancinsurance-2008-10k | dataset | [Bancinsurance Corporation FY2008 Form 10-K, PDF pp. 4, 7, 33 and 48, Items 1 and 8 and Note 15](https://www.sec.gov/Archives/edgar/vprr/0901/09011469.pdf#page=33) | Corroborates actual waste surety risk assumption and distinguishes contract and escrow surety arrangements within wider reporting under a common agent. Updated program-level totals supply no unit inventory. |
| ghg-protocol-product-2011 | standard | [WRI and WBCSD Product Life Cycle Accounting and Reporting Standard, 2011, chapters 6–10](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Supports the unit definition, attributable process boundary, inventory collection, allocation and uncertainty disclosures. |
