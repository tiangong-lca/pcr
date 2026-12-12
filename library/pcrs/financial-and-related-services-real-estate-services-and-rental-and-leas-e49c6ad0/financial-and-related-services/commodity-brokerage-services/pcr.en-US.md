---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.commodity-brokerage-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Institutional agency execution of listed crude oil futures orders

## 1. Scope and Applicability

Apply to the compensated execution service an external broker actually supplies on behalf of a legally separate institutional client for one original authorized order in an exchange-listed crude oil futures contract. Verify that the broker acted as the client's execution agent and that the original order led to actual execution, receipt of the execution confirmation by the client and reconciliation of the accepted result. The broker must have received positive compensation attributable to that execution after applicable reversals and excluding pass-through charges. Where the same entity also carries or clears the trade, identify the execution function, its remuneration and its resource boundary using matched records. Hold an inseparable bundle outside the quantified cohort.

The United States 12 Month Oil Fund FY2025 annual report records actual crude oil futures activity and brokerage commissions accrued in connection with that activity. It identifies external futures commission merchants, describes bundled fees for execution and clearing, and records custody and exchange licensing separately. Several counterparties are described as clearing-only, so the filing cannot attribute a particular execution to them. Accrued aggregate commissions establish historical activity and cost, while the original order, its execution provider, paired confirmation and received net execution compensation remain unverified. Separately, a United States Court of Appeals opinion, 871 F.2d 1402, records Farmland's appointment of Frazier-Parrott, actual execution of institutional petroleum futures orders through that broker, agreed commissions and Heinold's distinct clearing role. The opinion identifies crude oil futures as the subject of the dispute. Any single qualifying order, its final acceptance and net execution payment remain unverified. Marex's FY2024 group filing separately identifies actual agency and execution commissions and clearing activity. The three records concern distinct contexts and substantiate complementary parts of the boundary. Each study needs its own matched evidence.

CPC 3.0 subclass 71522 covers brokerage of commodities, commodity futures and financial derivatives other than options. This PCR is narrower and covers only the defined institutional agency execution of listed crude oil futures. Exclude options brokerage (71521), separately supplied clearing and settlement (71523), exchange operation (71551), custody (7154), own-account or risk-bearing principal trading, ordinary physical wholesale intermediation, physical crude oil delivery or use, and portfolio management, investment advice and standalone introductions. An execution confirmation can evidence the broker's service regardless of the later clearing or delivery status of the underlying contract.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.commodity-brokerage-services |
| classification_refs | CPC 3.0 71522 limited to verified paid institutional agency execution of listed non-option crude oil futures orders |
| covered_products | Execution for one original authorized institutional order with an evidenced distinct external broker acting on the client's behalf, accepted execution confirmation and received execution compensation after adjustments |
| excluded_products | Option brokerage, physical procurement and delivery, own-account or matched-principal trading, exchange operation, clearing, custody, portfolio management, advice and standalone introductions |
| representative_product | The external broker supplies the compensated execution component for one original crude oil futures order and both businesses' records identify the completed service |
| production_route | Receive authorized mandate and original order → provide execution on the client's behalf → deliver confirmation → reconcile accepted scope and received execution compensation |
| market_state | Actual execution is evidenced, confirmation received and reconciled by the client, and broker compensation for execution received with applicable adjustments matched |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide externally supplied agency execution of one original authorized institutional order in an exchange-listed non-option crude oil futures contract |
| How much | One confirmed, reconciled and paid original order execution service |
| How well | Match client authorization, independent execution agency role, eligible instrument class, execution record, recipient confirmation, accepted outcome and attributable compensation received |
| How long or cycle | From attributable order acceptance and execution support through delivery of the confirmation and reconciliation of the execution compensation up to the declared cutoff |
| reference_flow_link | confirmed_crude_futures_order |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Confirmed and paid institutional agency execution of one listed crude oil futures order |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Institutional client and executing legal entity roles; Masked original order and authorized brokerage scope; Listed non-option crude oil futures class; Actual execution and matched client receipt and acceptance; Fully executed or accepted terminal partial state and correction status; Received net execution compensation with pass-through exclusion; Separate clearing and facility and custody boundaries; Cohort period and cutoff and resource scope and allocation |

The native Item(s) conversion factor is 1. Count once per original client order that meets all stated conditions. Multiple fills, amendments or confirmations under that order do not add output. A terminal partial execution counts once only when the client recognizes it as the final accepted service, unexecuted work is closed, and the retained execution compensation is reconciled. Disclose full and accepted terminal partial cohorts separately where their service scope or resource demand differs materially.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| verify_order_count | confirmed_crude_futures_order | Number of items | Item(s) | Count unique original eligible orders N using cp_execution_close. Exclude rejected, wholly unexecuted, reversed or unresolved orders and duplicate confirmations. |
| retain_physical_units | Inventory rows | Exchange-specific property | Exchange-specific unit | Divide each attributable resource's actual physical or service activity quantity by N, preserving the exchange numerator unit. Financial asset amounts, contract counts within the order, underlying commodity quantities and compensation are not physical resource quantities. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | External broker accepts an authorized institutional order in eligible crude oil futures for agency execution |
| starting_condition_role | Start of traceable brokerage work. Include demonstrably attributable shared preparation or capacity in the service cohort. |
| product_classification_scope | CPC 3.0 71522 limited to external agency execution of one reconciled and paid listed crude oil futures order |
| recursive_input_rule | Include applicable upstream coverage of actual brokerage workspace energy, procured computing and records and separately procured in-scope confirmation support |
| upstream_dataset_requirement | Verify resource amount and unit, role, technology, place, period and the boundary of bundled supplier services |
| disclosure | Declare execution mandate and institutional role, accepted order definition and corrected state, fee reconciliation boundary, excluded functions, observation window and resource gaps |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| capture_exec_work | Broker's service scope | Include actual order intake, execution work for the client, and preparation, receipt verification and reconciliation of the execution confirmation, including attributable corrections. Include only supplier activity that the broker acquired to perform this scope. | cpc-3-notes, farmland-court-1989, ghg-product-standard |
| split_neighboring_services | Execution versus market infrastructure | Separate client investment decisions and actual exchange operation, clearing, custody, funds and collateral handling, and physical delivery and logistics. Exclude same-provider activities that belong to those functions. Use confirmation data from other functions only as evidence where relevant. | cpc-3-notes, usl-annual-2025, farmland-court-1989, marex-annual-2024 |
| identify_net_execution | Execution fee and provider | Trace the execution charge and its actual receipt to the specific service. When payment is collected through another party, check the documented beneficiary and received amount net of applicable reversals and identifiable pass-through charges. Record clearance of the service fee separately from clearing the financial contract. | usl-annual-2025, marex-annual-2024 |
| screen_material_inputs | Agency operation and suppliers | Review material electricity and other facility resources, allocation of equipment use and lifetime, digital inputs, purchased support and waste. Disclose gaps where actual quantities or supplier scope are unresolved. Confirm overlap between supplier service footprints and separately counted resources. | ghg-product-standard |

## 6. Process Inventory Structure

Use the declared cohort and actual broker and supplier records. A proposed input describes how to account for the exchange if it occurs. Distinguish verified absence from unknown activity. Assess other material inputs individually, including pooled utility, equipment or consumable use. Public inventories retain aggregate quantities and masked evidence links.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| accept_agency_order | Accept and check authorized agency scope | required | Actual intake for an evidenced institutional execution mandate | Record the attributable broker workspace and scope check | Resources per completed order |
| provide_order_execution | Provide the in-scope agency execution | required | Evidence of actual execution on the authorized client's behalf | Attribute the executing broker's service resources | Resources per completed order |
| confirm_execution_close | Confirm and reconcile brokerage execution | required | Matched client confirmation, terminal accepted scope and received attributable compensation | Count one completed original service | 1 completed order |

### Process: Accept and check authorized agency scope (`accept_agency_order`)

#### Inputs

##### Product flows

###### Brokerage workspace electricity (`brokerage_workspace_electricity`)

Use actual workspace consumption for the included broker activities through closure, with the applicable share of common workspace loads. Exclude colocated unrelated desks and supplier electricity covered separately.

- Selected flow: Purchased grid electricity at the brokerage workspace
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured brokerage workspace electricity in kWh divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_workspace_energy`
- Sources: `ghg-product-standard`

### Process: Provide the in-scope agency execution (`provide_order_execution`)

#### Inputs

##### Product flows

###### Purchased execution computing service (`purchased_execution_compute`)

Use the provider's comparable physical activity basis for attributable virtual processor use. Apply a matching inventory factor for the provider's measured service. Where virtual processor hours cannot be verified, document a distinct compatible measured service basis or a gap.

- Selected flow: Purchased hosted computing service attributable to the broker's execution activity
- Flow property / unit: Virtual processor time / vCPU-h
- Amount rule: Attributable supplier-metered virtual processor hours divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_execution_compute`
- Sources: `ghg-product-standard`

### Process: Confirm and reconcile brokerage execution (`confirm_execution_close`)

#### Inputs

##### Product flows

###### Purchased execution confirmation record storage (`purchased_confirmation_storage`)

Use actual occupied volume over the declared attributable retention period. Remove overlaps with storage included in hosting or purchased support.

- Selected flow: Managed storage service for execution confirmation and reconciliation records
- Flow property / unit: Stored volume over time / GB-month
- Amount rule: Attributable purchased record occupancy in GB-month divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_confirmation_storage`
- Sources: `ghg-product-standard`

###### Purchased execution confirmation support (`purchased_confirmation_support`)

Use supplier-verified work to match and reconcile the agency confirmation. Separate clearing, fund administration or custody supplied by the same organization.

- Selected flow: External execution confirmation reconciliation support procured by the broker
- Flow property / unit: Service operator time / h
- Amount rule: Attributable actually purchased and verified confirmation support hours divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_confirmation_support`
- Sources: `usl-annual-2025`, `ghg-product-standard`

#### Outputs

##### Product flows

###### Confirmed and paid agency crude oil futures order execution (`confirmed_crude_futures_order`)

Count one reconciled original order only after verifying actual agency execution, the institutional client's receipt and accepted outcome, and execution compensation received.

- Selected flow: Confirmed and paid institutional agency execution of one listed crude oil futures order
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_execution_close`
- Sources: `cpc-3-notes`, `usl-annual-2025`, `farmland-court-1989`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| trace_broker_resources | Direct and shared brokerage resources | First trace metered or logged activity to the execution service and subdivide distinct desks and supplier services. Allocate common workplace loads with observed equipment duty or causally related broker staff use, computing with attributable provider-measured use, and storage with attributable occupation over time. Reconcile directly traced, allocated and remaining activity to the same metered or supplier total. | ghg-product-standard |
| reconcile_parent_and_exceptions | Fills, partial completion and corrections | Count only original orders with a confirmed and paid final outcome. Distinguish full completion from terminal accepted partials. Relate retries, unfilled orders, cancelled work and disputes to the relevant service pool when actual work and attribution are evidenced and record no additional output. Update the original count and cohort for reversals and corrections. | ghg-product-standard |
| align_period_and_outsourcing | Cross-period work and subcontracted service | Declare the resource and closeout periods and reconcile prior and subsequent in-scope work to the original cohort once. If a subcontractor supports the broker's deliverable, include its measured service once at the attributable share. An execution record passed to another firm for clearing does not justify adding the latter's function or counting the broker's output twice. | farmland-court-1989, ghg-product-standard |
| require_causal_drivers | Monetary and activity records | Establish paid status with commercial records. Amounts paid, transaction values, underlying commodity amounts and asset holdings provide no physical allocation basis. Use a supported measured driver for material shared inputs and hold an unresolved material share out of quantitative use. Require N greater than zero. | usl-annual-2025, marex-annual-2024, ghg-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_execution_close | confirm_execution_close | One reconciled compensated brokerage execution | Agency mandate, execution and recipient confirmation, brokerage fee receipt and adjustments | Masked original and successor references, independent party roles, instrument category, order authorization, actual execution and receipt, accepted terminal state, compensation receipt, exclusions and corrections | Match the original order to the performing legal entity's confirmation and independent client acceptance or reconciliation evidence. Verify received execution compensation net of applicable reversals and pass-through charges against the matched record and close the order once. | Item(s) | Each original order and material correction | Mandate and actual service through declared closeout cutoff | Actual agency and institutional client and relevant party boundaries | per reference flow | Independently matched receipt and commercial records, with terminal status, compensation scope and deduplication evidenced |
| cp_workspace_energy | accept_agency_order | Brokerage workplace electricity | Meter and office work records | Region, supply type, scope, time interval, kWh, operation of relevant equipment and eligible work pool | Match actual office energy to broker activities using direct metering or an apportioned measured pool with cp_service_activity. Reconcile to the site total. | kWh | Each observed meter interval | Attributable order intake through close and corrections | Actual agency workplace and physical electricity supply | per reference flow | Defined meter boundary, observed driver, reproducible reconciliation |
| cp_execution_compute | provide_order_execution | Actual purchased hosted computing | Supplier consumption statement and service definition | Masked supported function group, actual use, activity basis, interval, region and resource coverage | Use provider-measured virtual processor hours for eligible broker activity. Confirm a matching technology and activity basis and screen for duplicated hosting electricity and storage within bundled resources. | vCPU-h | Each applicable supplier interval | Attributable execution and associated corrections | Actual procured computing service and reporting region | per reference flow | Metered supplier resource and matching service definition |
| cp_confirmation_storage | confirm_execution_close | Purchased confirmation and reconciliation storage | Supplier measured storage statement | Region, covered period, occupied GB, GB convention, duration and storage in other supplier packages | Match supplier-evidenced capacity occupation over time to attributable retained records. Check for overlaps with purchased computing and confirmation support. | GB-month | Each applicable usage and retention interval | Actual attributable record use and declared retention | Actual digital storage supplier and service region | per reference flow | Supplier reconciled occupancy and coverage report |
| cp_confirmation_support | confirm_execution_close | External broker confirmation support | Supplier service scope and activity records | Masked service evidence, responsibility, delivered task scope, period, relevant operator hours and included digital resources | Use actual supplier operating hours for separately evidenced execution confirmation and reconciliation. Verify that the same task was not included as a distinct paid clearing or client administrative service. | h | Each actual purchased support period | Confirmation and supported closeout and corrections | Actual purchased service and relevant operations | per reference flow | Documented same-order support and separately verified scope and hours |
| cp_service_activity | accept_agency_order | Causal resource attribution | Actual work records, equipment duty and supplier statements | Masked cohort, scope and stage, time coverage, activity driver, inventory pool and allocation evidence | Split actual agency intake, execution and confirmation work from related functions. Record observed work driving shared use, including attributable exceptions, and reconcile each pool. | h | Each activity record or evidenced representative observation | Actual work through the cutoff, with across-period reconciliation | Agency workplace and actual procured service scope | per reference flow | Actual task or duty records, documented driver and reconciled totals |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_order_count | confirmed_crude_futures_order | Count each eligible and reconciled original order once, respecting the terminal partial rule and adjustments. Require a positive N. | cp_execution_close | Eligible count N in Item(s) | cpc-3-notes, farmland-court-1989, usl-annual-2025 |
| calc_workspace_power | brokerage_workspace_electricity | Sum metered or causally apportioned brokerage workplace electricity and divide by N. | cp_workspace_energy, cp_service_activity, N | kWh per completed order | ghg-product-standard |
| calc_execution_compute | purchased_execution_compute | Sum attributable supplier-measured compatible virtual processor hours and divide by N. | cp_execution_compute, cp_service_activity, N | vCPU-h per completed order | ghg-product-standard |
| calc_record_storage | purchased_confirmation_storage | Sum attributable purchased storage occupancy over time in a consistent GB-month basis and divide by N. | cp_confirmation_storage, cp_service_activity, N | GB-month per completed order | ghg-product-standard |
| calc_confirmation_support | purchased_confirmation_support | Sum verified, non-overlapping purchased confirmation support hours and divide by N. | cp_confirmation_support, cp_execution_close, N | h per completed order | ghg-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_separate_role | Agency and institutional client | Identify the actual performing entity and client using contemporaneous records. Establish the eligible agency component independently of a combined invoice or a provider group label. | Masked mandate, original order, performing broker confirmation and distinct roles |
| quality_close_and_fee | Actual execution, customer receipt and compensation | Verify client receipt and acceptance, terminal status, attributable net payment received and corrections. Preserve private evidence in controlled records. A publicly reported annual aggregate cannot substitute for those records. | Matched time coverage, client and agency statements, confirmation, fee reconciliation and correction log |
| quality_physical_scope | Environmental resource data | Match unit, place, period, provider role and coverage for actual resource consumption. Reconcile shared and bundled supplier scope and disclose material gaps, estimates and evidence-backed allocation sensitivity. | Site measurement, supplier activity and functional scope, verification notes and pool reconciliation |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_execution_scope | Actual agency work | Confirm eligible listed crude oil futures, original mandate and distinct external agency and institutional client roles. Verify scope separation from exchange operation, clearing, custody and client decision-making. | cpc-3-notes, usl-annual-2025, farmland-court-1989, marex-annual-2024 |
| validate_paid_confirmation | Counted original order | Require actual execution, matching client receipt and final accepted outcome, net execution compensation received and one original order link. Apply the terminal partial and reversal rules. Hold inseparable orders or fees outside the quantified cohort. | usl-annual-2025, farmland-court-1989, marex-annual-2024 |
| validate_resources | Resource measurement and attribution | Require N greater than zero and source-supported resource quantities and allocation. Check numerator units, site and supplier boundaries and overlapping activities. Hold quantitative use for material unresolved identities, quantities or scopes. | ghg-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | background_dataset |
| allowed_use | After scientific review and study verification, apply per completed order for comparable institutional agency execution of listed crude oil futures, matched service and regional scope, accepted order status and resource coverage. |
| excluded_use | Commodity or fuel life cycle, exchange operator, clearing or custody footprints, options brokerage, other financial services, asset or payment estimates and trading advice |
| required_metadata | Masked mandate and parties, eligible instrument category, original order and terminal accepted status, actual execution and received broker compensation scope, resource period and sites, allocation and supplier scope |
| required_quality_disclosure | Matched confirmation and compensation completeness, partial and reversed order treatment, amounts and uncertainties, exclusions, supplier overlaps and candidate review status |
| update_trigger | Change in agency mandate or instrument scope, execution or confirmation function, fee boundary or reconciliation, resource suppliers, allocation, geography or material corrections |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| cpc-3-notes | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 389–391](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=389) | Commodity and non-option derivatives brokerage and distinct options, clearing, custody and exchange operation scopes |
| usl-annual-2025 | literature | [United States 12 Month Oil Fund, 2025 Form 10-K, Item 1 (Futures Commission Merchants), Item 7 (Portfolio Expenses) and Note 4, pp. 85–86](https://www.sec.gov/Archives/edgar/data/1405528/000110465926021509/usl-20251231x10k.htm) | Actual institutional crude oil futures and accrued bundled commissions, varied intermediary roles and separate custody and venue licensing. No specific execution attribution, fee component or order closeout. |
| farmland-court-1989 | literature | [United States Court of Appeals for the Eighth Circuit, No. 87-2653, 871 F.2d 1402 (1989), paragraphs 1–4](https://law.resource.org/pub/us/case/reporter/F2/871/871.F2d.1402.87-2653.html) | Separate institutional client, actually performed petroleum futures execution, agreed commission and a distinct clearing provider in a contested historical program. No single qualifying order closure or separate received net fee verified. |
| marex-annual-2024 | literature | [Marex Group, 2024 annual report filed with the SEC, Business Review and Note 5, pp. 178–179](https://www.sec.gov/Archives/edgar/data/1997464/000199746425000022/marexgroupplc2024groupan.htm) | Actual separate agency and execution segment commission reporting and clearing division. Group reporting does not identify the study order or its fees. |
| ghg-product-standard | standard | [WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Inventory boundaries, attributable activity data and allocations |
