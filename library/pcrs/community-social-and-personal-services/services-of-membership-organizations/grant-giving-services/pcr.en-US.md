---
pcr_id: pcr.community-social-and-personal-services.services-of-membership-organizations.grant-giving-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Grant-giving services

## 1. Scope and Applicability

This PCR covers grant-giving services by membership organizations or foundations, commonly supporting education, research or general community/social-interest activities. It applies across providers, brands, countries, endowed/donation-funded arrangements, individual/institutional recipients, open/invited routes and actual grant types. Membership eligibility or fees do not define the category. Credit granting is explicitly outside this category; classify loans and other repayable credit by their actual financial function, not by a foundation's label (`un-cpc3-95996`).

The service is actual grantmaking and administration: programme/call preparation where supplied, enquiries and application intake, screening/review and decision, award agreement and actual payment administration, amendments, monitoring and reporting, reconciliation/termination/closeout and assigned post-award records. Identify which stages a particular delivered service includes. Rejecting an application is not making an award, but the completed decision work and the resources used on unsuccessful applications are real. The same case can span periods, multiple payments and subsequent reports; none automatically creates another grant service.

Funds transferred to recipients are financial transfers, not physical output. Funded research, education, construction, healthcare, community work and their effects are separate activities. Do not automatically import a recipient's entire project or capital life into the grant-administration inventory. Actual grant-admin contributions from applicants/recipients or external reviewers, legal/accounting suppliers, payment processors and visits are bounded explicitly. Independently supplied fundraising, endowment/investment management, credit, consultancy, education and other products retain their own functions; a grantmaker's whole corporate footprint is not this category's single output (`un-cpc3-95`; `un-cpc3-95996`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.services-of-membership-organizations.grant-giving-services |
| classification_refs | CPC 3.0: 9 Community, social and personal services → 95 Services of membership organizations → 959 Services furnished by other membership organizations → 9599 Other services furnished by membership organizations → 95996 Grant-giving services; accepted mapping is separate governance. |
| covered_products | Actual grant-giving/administration by membership organizations or foundations, including declared decision and awarded-case stewardship stages for education, research and community/social-interest grants. |
| excluded_products | Credit granting 7113; funds themselves; independently supplied fundraising/endowment management or professional services; funded recipient research, teaching, treatment, construction and project effects as automatic grantmaking output. |
| representative_product | One delivered grant-administration case of a declared function, stage span, decision branch, complexity/extent, quality, channel and duration. |
| production_route | Programme/call and enquiry → application intake/screening → review and decision → if awarded: agreement and actual payment administration → monitoring/amendment/report review → reconciliation/closure and assigned continuing records; actual non-award/withdrawn branches are recorded. |
| market_state | Delivered administrative service, not currency awarded, a payment instruction alone, successful project outcome, return on invested funds or a generic recipient-year. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the specified grantmaking/administration case, with its actual stage responsibilities and documented branch/outcome; include awarded-case payment, monitoring and closure where within the declared scope. |
| How much | 1 Item(s), one unique delivered case within a predeclared homogeneous function/stage-span/branch/complexity/quality/channel/duration stratum. Q is the finite positive delivered-case count, not grant amount, funds disbursed, applicants, instalments, reports or research outputs. |
| How well | Declare grant purpose/type, provider/applicant/recipient roles, actual stages, review and decision responsibilities, service acceptance/completeness, requested versus supplied extent, branch and current obligations, payment/report/amendment complexity, access/channel and actual delivery status. No scientific or legal approval is inferred from an administrative output. |
| How long or cycle | Actual case interval and declared stage span, with historical preparatory work and assigned future monitoring/record-retention tails. A decision-only case ends at the recorded decision; a full awarded-case lifecycle includes the specified stewardship/closure obligations. No fixed grant term or reporting period is prescribed. |
| reference_flow_link | grant_service_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Delivered grant-administration case |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | membership-organization/foundation role and grant purpose/type; case and programme/call identifiers in privacy-safe form; function/stage span and decision branch; grouping/acceptance/completeness; actual complexity and task extent; received/rejected/withdrawn/approved/cancelled/open/closed states; Q; stage start/end, funding and service dates; instalment/amendment/report/closure responsibilities; applicant/recipient/admin supplier boundary; monetary transfers versus actual resource inputs; cohort/WIP/common pools; channel/access/travel; native supplier R/unit/function/configuration/stages; stocks/assets/retention; region/year, exclusions and uncertainty |

One completed application decision, an awarded grant managed to the declared closure, and a later monitoring task are not equivalent cases. A decision-only stratum may contain a completed refusal or approval decision, classified by its declared branch, but no refusal is counted as an awarded-grant output. A full awarded-case lifecycle stratum includes its actual agreement/payment/stewardship/closeout span. Stage-specific service datasets and a complete-case dataset must reconcile their shared tasks: do not stack the same intake/decision burden or count one internal stage as another complete grant. Multiple instalments, amendments or reports are complexity/extent records unless a separately commissioned disjoint administrative service is defined.

Trace preparation, review and rejection/withdrawal work, cancelled or unsuccessful award execution, idle readiness and zero-award rounds to their original responsible case/cohort/common pool. A completed administrative refusal/termination can fulfil its predefined service function; an unperformed or unfinished task does not create a completed Q. Keep unfinished cases as WIP with existing attributed burdens and identified future responsibilities; do not discard them, force them into Q, or push their entire cost to the year's successful awards without an explained allocation. When Q is zero there is no per-case normalization: retain absolute resource records or define a genuinely delivered decision-service stratum. Never divide only the current year's inputs by cases that closed that year while omitting their earlier stages.

The case count and stage/branch conventions are authored here. UNSD supplies category scope; provider examples show varied workflows, and the GHG method supplies general service magnitude/duration/quality framing. None prescribes a universal case count or environmental intensity. The reference service identity remains unverified; count-property support confirms only a dimension. Comparisons require matched stage span, branch, complexity/extent, quality, duration and supply boundary (`ghg-product-2011`).

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| case_count | grant_service_output | Number of items | Item(s) | Use cp_case; Q > 0 counts unique delivered same-stratum cases, not applications, grant currency, payment/report counts or a mixture of decision-only and whole-award lifecycles. |
| normalization_once | all inventory rows | Native property | Native unit | Assign complete historical/current/future case-cohort resources and common shares once, then divide by Q once. Every card/protocol aggregation is per reference flow. Supplier R scaling never adds a second Q division. |
| electricity_units | electricity | Net calorific value | MJ | Use this flow only for the Chinese (CN) grid consumption mix of alternating current delivered below 1 kV to the user. Split supplies by meter and route. Convert attributed AC kWh to MJ once using 1 kWh = 3.6 MJ. |
| materials | copy_paper, toner | Mass | kg | All physical external raw receipts include donated goods and unused returns; deduct only unused closing raw stock and disjoint unused external returns/transfers. Printed distribution, rejects/losses remain consumed. Reconcile original embodied WIP/finished-document burdens by cohort and tail once. |
| native_services | external_review, legal_review, financial_audit, payment_processing | Supplier-native service dimension | person-hour or Item(s) | Actual professional time and processed transaction counts require defined service/configuration/stages and positive matching R. A fee, salary, transfer amount or bank balance does not establish a physical service quantity. |
| water_bridge | tap_water, water_distribution, wastewater | Mass or volume | kg or m3 | Plant-gate water and delivered water quantities/stages are distinct; require an actual source-to-delivery balance/loss bridge and distribution service scope. Site wastewater and plant influent likewise require composition/collection/native-unit bridges. No default yield 1 or density 1,000 is allowed. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual grantmaking responsibility, programme/case type and stage span, received/eligible application or assigned existing award, opening case/WIP/material/asset/record stocks and inherited obligations. Grant funds and funded project goals are financial/context records. |
| starting_condition_role | Entry to actual grant-administration work; no manufactured funding capital, guaranteed approval, scientific achievement, social benefit or debt repayment. |
| product_classification_scope | Membership organizations OR foundations giving grants for education/research/community/social purposes, across providers and funding routes; credit granting excluded. |
| recursive_input_rule | Lead/regranting/intermediary/local or purchased same-category admin contributions have disjoint case/stage responsibilities and native supplier references. Consolidate pass-through money and internal transfers; do not add complete upstream administration and the same tasks again. |
| upstream_dataset_requirement | Actual grantmaking professional/payment support, physical/digital records, utilities/endpoints, meetings/visits/travel, all-user full-life facilities/equipment and disposal/retention tails once within the declared administrative responsibility. Recipient project operations are not automatically upstream admin supplies. |
| disclosure | Case span/branch/complexity and open/closed cohorts; approved/rejected/withdrawn/failed/idle work; fundraising/endowment/recipient-project boundaries; applicant/recipient participation; money versus procured resources; regranting; supplier/native R; plant/delivery water and site/plant sewage bridges; historical capital/WIP and future tails/gaps. |

Map actual programme/call and enquiries, application preparation/intake, screening, technical/organizational/financial review, decisions and communications, agreements, bank/payment administration, reports/amendments/visits, reconciliation and closure. Ford describes proposal/review/award communication and monitoring through several actual channels. MacArthur describes a typical invited project-grant route while acknowledging variation. Wellcome documents progress information and final financial reporting/payment administration, including responsibilities after a grant's nominal end. These are provider workflow examples, not universal invitation rates, approval probabilities, report schedules, grant terms, payment percentages or legal rules (`ford-process`; `macarthur-process`; `wellcome-progress`; `wellcome-close`).

Separate the provider's administration from the recipient's funded science, education, care, construction or community project. Record whether necessary applicant proposal preparation and recipient reporting/administrative participation are included under the declared service boundary. If included, collect only the attributable application/report/task resources, endpoints and actual access/visit travel, not all recipient operations or claimed project outcomes. If excluded from a provider-core inventory, disclose that boundary and any measured extension separately; absence of an applicant record is not zero. A purchased specialist review, due-diligence legal service, accounting/audit contribution or payment-processing service can be an actual input, with its native quantity and scope, without treating professional advice or the transferred grant money as the final grantmaking product.

Grant awards, donations, endowment returns, instalments, returned unspent funds and regranting transfers are financial records. They may explain decisions and obligations but are not mass/energy/reference output or automatic material-equivalence allocation keys. Actual bought/donated goods and services consumed by administration are different and remain counted regardless of price. Fundraising and investment/endowment management are distinct supplied functions; shared administrative resources require an explained share across all beneficiaries, not an unexplained assignment of the entire investment portfolio or fundraiser to one grant. Loans/repayable credit and other financial products do not become grants because their provider is a foundation.

Shared call/readiness infrastructure must retain every responsible stage/case, including declined/withdrawn cases and calls with no awards. A case/stage ledger connects opening attributed WIP, actual new resources, completed service and continuing WIP/future obligations without creating a fresh burden when existing work carries forward. Multi-year cases include earlier real contributions and assigned remaining reports/record retention once. Continuing supervision, post-award reporting, unspent-fund reconciliation, cancellations and recoveries require their actual administrative resources, not a negative resource flow equal to money returned. An administrative closure does not imply that every financial or data obligation ceased.

Use complete external expert/platform/print/payment/venue/transport services OR their disjoint own material, energy, capital and service components for the same contribution. Maintain an overlap matrix, including donated/borrowed facilities and volunteer-driven resources. All-user equipment/building manufacture, maintenance and end-of-life uses evidenced positive whole-life drivers, historical allocations, idle/readiness and remaining fractions; a complete purchased service's same capital is not added again. Transfer of an award to another organization does not transfer all resource responsibility by cash value alone.

For tap water, the confirmed flow is at plant, not a promise of equal delivered quantity or complete distribution. Convert measured delivered volume to mass only with actual density; bridge assigned plant supply to delivery using a documented compatible source/network balance or a validated yield with 0 < yield ≤1 where the proportional model applies. No missing yield is defaulted to 1. Model missing distribution stages separately without duplicating a complete delivered-water dataset. Site sanitary wastewater volume/load and treatment-plant reference are also distinct; establish actual collection losses/infiltration, composition and native-unit allocation, never a generic site-volume-to-plant-mass bridge. No unresolved secondary-mass record or generic 1,000 kg/m3 is adopted.

No own boiler, refrigerant, laboratory reagent or funded construction material is imposed by this template. Add each actually present fuel, refrigerant, chemical/material, access/professional service, waste and elementary emission as a separate concrete card with a primary protocol before claiming completeness. Any actual refrigerant path requires an external-unused-batch supply ledger and full free-unused/recovered-stock plus installed-charge closed release balance; top-up is not automatically leakage. There is no avoided-emission credit for funded research, project benefits, money leveraged, rejected applications or remote visits. Specific case/stock/lifetime/tail rules are authored adaptations of a general service-accounting framework, not a carbon standard's fixed grantmaking requirements (`ghg-product-2011`).

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_scope | whole category | Include membership-organization or foundation grant-giving and actual administrative responsibilities; exclude credit and automatic recipient-project absorption. | un-cpc3-95996; un-cpc3-95 |
| b_workflow | actual lifecycle | Identify actual initiation/review/decision/award/monitor/closure branches and supplier participation; provider examples do not prescribe universal rates, timing or numeric factors. | ford-process; macarthur-process; wellcome-progress; wellcome-close |
| b_disjoint | resources and obligations | Reconcile complete suppliers, applicant/recipient admin contributions, regranting, WIP, shared all-user assets and original historical/future tails once. | ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_case | Defined grant-case decision and awarded-case administration | required | Every delivered same-span/branch case with actual responsible stages | Sole final administrative reference output and case ledger | 1 Item(s) |
| p_professional | Procured specialist review, legal/audit and payment support | conditional | Actual separately supplied admin service within responsibility | Disjoint professional/transaction contribution | 1 Item(s) |
| p_records | Application, decision, payment and monitoring records | conditional | Actual paper/digital records and assigned retention | Disjoint information contribution | 1 Item(s) |
| p_support | Premises, utilities, capital and downstream waste | conditional | Actual owned/shared/supplier support and delivery bridges | Disjoint support/tail contribution | 1 Item(s) |
| p_activity | Assessment/monitoring meetings and site/access travel | conditional | Actual necessary service meeting/visit/journey | Disjoint facility/mobility contribution | 1 Item(s) |

Cards identify concrete actual-path candidates, not a universal grantmaker bill of materials. Document occurrence or evidenced absence, add all real missing exchanges, and do not count process-map contributions as more final cases.

### Process: Defined grant-case decision and awarded-case administration (`p_case`)

#### Inputs

##### Product flows

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Delivered grant-administration case (`grant_service_output`)

Authored reference: one delivered case with predefined function/stage span, branch, complexity/extent, quality and duration. GHG supplies general functional-unit framing; UNSD and provider workflows do not prescribe this count.

- Selected flow: Delivered grant-administration case
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: fixed_value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: method_formula (`method_formula`)
- Collection protocol: `cp_case`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

### Process: Procured specialist review, legal/audit and payment support (`p_professional`)

#### Inputs

##### Product flows

###### External grant-proposal specialist review service (`external_review`)

Only actual procured proposal/monitoring specialist review, defined field, stage, deliverable and reviewer-person-time. Internal staff task time is a shared-resource driver, not a duplicate externally purchased review flow.

- Selected flow: External grant-proposal specialist review service
- Flow property / unit: Reviewer service time / reviewer-person-hour
- Amount rule: Actual disjoint attributable native quantity for the complete declared case/cohort / Q; cp_professional.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_professional`
- Sources: `ghg-product-2011`

###### Grant due-diligence legal review service (`legal_review`)

Actual supplied legal due diligence/agreement work with defined task scope and measured professional time. Do not infer recipient litigation, all legal activity or a service quantity from billed currency.

- Selected flow: Grant due-diligence legal review service
- Flow property / unit: Legal service time / lawyer-person-hour
- Amount rule: Actual disjoint attributable native quantity for the complete declared case/cohort / Q; cp_professional.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_professional`
- Sources: `ghg-product-2011`

###### Grant financial audit service (`financial_audit`)

Actual grant-administration audit contribution with defined case/recipient role, documents/stages and professional time; complete audit supplier and duplicate own components are mutually exclusive.

- Selected flow: Grant financial audit service
- Flow property / unit: Audit service time / auditor-person-hour
- Amount rule: Actual disjoint attributable native quantity for the complete declared case/cohort / Q; cp_professional.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_professional`
- Sources: `ghg-product-2011`

###### Bank payment-processing service (`payment_processing`)

Actual bank/payment-processing transaction of a declared native service type/status; distinguish requested, failed, repeated, settled and returned transactions against supplier reference. Transaction count is not funds transferred, fee currency or count of new grants.

- Selected flow: Bank payment-processing service
- Flow property / unit: Number of processed transactions / Item(s)
- Amount rule: Actual disjoint attributable native quantity for the complete declared case/cohort / Q; cp_professional.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_professional`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Application, decision, payment and monitoring records (`p_records`)

#### Inputs

##### Product flows

###### Uncoated copy paper (`copy_paper`)

Own printing uses actual raw-paper consumption including donated receipts. Deduct only unused raw stock/unused external transfers; distributed documents, rejects and losses remain consumed. Track WIP/finished carryover once; exclude paper already in outsourced printing.

- Selected flow: Uncoated copy paper
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint attributable native quantity for the complete declared case/cohort / Q; cp_material.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_material`
- Sources: `ghg-product-2011`

###### Cloud virtual-machine computing service (`cloud_compute`)

Actual specified vCPU allocation and usage, region and provider coverage; not a generic hour interchangeable across hardware configurations.

- Selected flow: Cloud virtual-machine computing service
- Flow property / unit: Computing time / vCPU-hour
- Amount rule: Actual disjoint attributable native quantity for the complete declared case/cohort / Q; cp_digital.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: `ghg-product-2011`

###### Internet data transmission service (`network_data`)

Actual service communication traffic in inventory decimal GB (1,000,000,000 bytes/GB). Retain original bytes and conversion state; supplier GiB or other native quantity is a separate evidenced unit/R bridge, not a redefinition of this inventory unit. Convert the same quantity once and keep endpoint/storage coverage separate under calc_digital.

- Selected flow: Internet data transmission service
- Flow property / unit: Data quantity / GB
- Amount rule: Disjoint attributable inventory transmission decimal GB / Q, with raw transmitted bytes divided by 1,000,000,000 exactly once or already converted decimal GB used directly. Already per-reference GB is not divided by Q again; supplier-native unit conversion is only for supplier expansion and does not redefine the inventory GB; cp_digital.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: `ghg-product-2011`

###### Black laser-printer toner powder (`toner`)

Actual specified toner consumed in own printing; record formulation and cartridge recovery separately; complete outsourced print supply is mutually exclusive for the same work.

- Selected flow: Black laser-printer toner powder
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint attributable native quantity for the complete declared case/cohort / Q; cp_material.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_material`
- Sources: `ghg-product-2011`

###### Printed paper grant document, complete printing service (`outsourced_print`)

Actual supplied application/decision/agreement/report document with measured format/pages/sides/paper/finishing, accepted/rejected and unused/WIP states; complete supplier paper/ink and the same own materials are mutually exclusive.

- Selected flow: Printed paper grant document, complete printing service
- Flow property / unit: Number of printed items / Item(s)
- Amount rule: Actual disjoint attributable native quantity for the complete declared case/cohort / Q; cp_supplier.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `ghg-product-2011`

###### Cloud data storage service (`cloud_storage`)

Actual retained capacity and time in inventory decimal GB-month, segmented by each actual natural calendar billing month in the declared supplier billing time zone. Use that month's full actual seconds for its own usage subintervals and capacity changes; evidence any different fixed-duration supplier-native month and bridge separately without double byte conversion or duplicate inventory. Keep redundancy, responsible retention cohort and future tails explicit under calc_digital.

- Selected flow: Cloud data storage service
- Flow property / unit: Data storage time / GB-month
- Amount rule: Disjoint attributable inventory decimal GB-month from summing storage subintervals split at every actual natural calendar billing month and capacity change, each weighted by its own full month seconds, / Q. Already per-reference GB-month is not divided by Q again; supplier-native byte/month conversion is only for supplier expansion and does not redefine this inventory quantity; cp_digital.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Premises, utilities, capital and downstream waste (`p_support`)

#### Inputs

##### Product flows

###### Alternating current (`electricity`)

Only metered Chinese (CN) grid consumption mix delivered to users below 1 kV qualifies. Verify location, voltage, period, supply mix and the provider boundary. For other regions, voltage levels or dedicated supplies, use a separately matched flow and provider. Model self-generation from actual inputs and releases once. Do not add generation or network losses a second time when the delivered supply includes them. Leave unmatched supplies unresolved and retain their measured quantities.

- Selected flow: Alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Actual disjoint attributable native quantity for the complete declared case/cohort / Q; cp_utilities.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ghg-product-2011`

###### District heating, hot water (`purchased_heat`)

Only externally supplied heat; do not also count the supplier boiler fuel or combustion as own emissions.

- Selected flow: District heating, hot water
- Flow property / unit: Energy / MJ
- Amount rule: Actual disjoint attributable native quantity for the complete declared case/cohort / Q; cp_utilities.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ghg-product-2011`

###### Tap water (`tap_water`)

Confirmed at-plant tap-water product only. Required plant-gate mass follows actual delivered demand and evidenced compatible distribution yield/network balance; do not equate plant and delivery quantities. Missing density, loss bridge or distribution scope remains unavailable, not yield 1.

- Selected flow: Tap water `3a8411b6-e476-4f98-9d77-0d492661a07f`
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint attributable native quantity for the complete declared case/cohort / Q; cp_utilities.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ghg-product-2011`

###### Portable computer, complete laptop (`laptop_supply`)

Manufacture/maintenance/end-of-life share of the actual configured laptop across all lifetime users; charging electricity separately when not in supplier coverage.

- Selected flow: Portable computer, complete laptop
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual disjoint attributable native quantity for the complete declared case/cohort / Q; cp_assets.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Building floor-area service (`building`)

Responsibility-assigned building area-time from an evidenced whole-life service basis across all users and idle periods; do not repeat full building manufacture each year or duplicate venue coverage.

- Selected flow: Building floor-area service
- Flow property / unit: Area time / m2-year
- Amount rule: Actual disjoint attributable native quantity for the complete declared case/cohort / Q; cp_assets.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Potable tap-water distribution service (`water_distribution`)

Actual missing plant-gate-to-consumer distribution stages for matched water demand, including specified network/pumping/capital coverage and loss conventions. Use only when not already inside a complete delivered-water service; do not duplicate at-plant production or quantity losses.

- Selected flow: Potable tap-water distribution service
- Flow property / unit: Delivered water volume / m3
- Amount rule: Actual disjoint attributable native quantity for the complete declared case/cohort / Q; cp_utilities.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Waste office paper, separately collected (`waste_paper`)

Actual segregated office paper to its documented treatment; no automatic avoided-virgin-paper credit.

- Selected flow: Waste office paper, separately collected
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint attributable native quantity for the complete declared case/cohort / Q; cp_waste.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

###### Residual mixed municipal office waste (`waste_residual`)

Actual residual municipal waste composition/treatment; do not absorb separately collected paper or hazardous waste.

- Selected flow: Residual mixed municipal office waste
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint attributable native quantity for the complete declared case/cohort / Q; cp_waste.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

###### Sanitary wastewater to sewer (`wastewater`)

Actual site sanitary wastewater to sewer. Bridge volume, composition and collection to treatment-plant native reference explicitly; plant influent is not automatically the site exchange and no generic mass conversion is adopted.

- Selected flow: Sanitary wastewater to sewer
- Flow property / unit: Volume / m3
- Amount rule: Actual disjoint attributable native quantity for the complete declared case/cohort / Q; cp_waste.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

##### Elementary flows

### Process: Assessment/monitoring meetings and site/access travel (`p_activity`)

#### Inputs

##### Product flows

###### Passenger air transport, economy class (`air_travel`)

Actual assessment/monitoring/service-owned economy journeys and included applicant/recipient administrative access; declare route, cabin, passengers, stage and responsibility. Funded project fieldwork is not automatically this administrative trip.

- Selected flow: Passenger air transport, economy class
- Flow property / unit: Passenger transport / passenger-km
- Amount rule: Actual disjoint attributable native quantity for the complete declared case/cohort / Q; cp_travel.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`
- Sources: `ghg-product-2011`

###### Passenger rail transport (`rail_travel`)

Actual service-owned rail journeys, actual train/region/electric or diesel traction; select matching supplier coverage.

- Selected flow: Passenger rail transport
- Flow property / unit: Passenger transport / passenger-km
- Amount rule: Actual disjoint attributable native quantity for the complete declared case/cohort / Q; cp_travel.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`
- Sources: `ghg-product-2011`

###### Indoor meeting-hall occupancy service (`venue`)

Actual occupied/assigned hall area and time with supplied furniture, utility and capital coverage disclosed; complete supplied hall and own same components are mutually exclusive.

- Selected flow: Indoor meeting-hall occupancy service
- Flow property / unit: Area time / m2-hour
- Amount rule: Actual disjoint attributable native quantity for the complete declared case/cohort / Q; cp_supplier_activity.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier_activity`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_subdivide | stages, cases and independent products | Trace actual stage resources and separate case types/decision branches, whole-award and decision-only services, fundraising/endowment management, credit and recipient projects. Lead/regranting/local administration and stage/component inventories are consolidated once with original responsibility, not by transferred cash. | un-cpc3-95996; ghg-product-2011 |
| a_causal | shared native pools | For each one-resource pool use evidenced causal meter, task/load, room-area-time or staff-task-time shares. Partition across all recipients/outputs, including failed/idle/readiness and free services, so shares sum to one. A mixed sum of kg, MJ, items and money is never one pool. | ghg-product-2011 |
| a_residual | common calls and unseparated burdens | Use actual case/stage workload or another demonstrated causal driver across all responsible users, including rejected/withdrawn/open cases and failed/idle readiness. Do not automatically allocate all call costs only to funded grants or erase zero-award rounds. If physical/causal relations cannot be supported, justify a residual other relationship and test sensitivity. Grant/donation/pass-through amounts do not establish physical equivalence; a residual monetary key, if justified, is only a disclosed allocation convention excluding unrelated transfers. | ghg-product-2011 |
| a_assets | own assets and building | Allocate actual configured equipment over positive whole-life use on one consistent driver, including every beneficiary, idle/readiness periods, historical allocated shares and future remaining fraction. Track cumulative disjoint manufacture/maintenance/end-of-life shares; no full manufacture each period, no negative/over-one shares, closed lifetime ledger reconciles to one. Building service uses evidenced whole-life area-time and matching supplier reference, not a generic service life. Complete bought-service capital and the same own capital are mutually exclusive. | ghg-product-2011 |
| a_no_effect_credit | all outputs | No negative resource flow or avoided-impact credit for money returned, declined applications, funded research/project effects, financial leverage or remote substitution. Actual staff/volunteer tasks are resource drivers, not human metabolic/wage material flows. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_case | p_case | Delivered case and lifecycle obligations | case/stage register | privacy-safe case/call key; grant type; stage span; branch/complexity; received/reviewed/rejected/withdrawn/approved/open/closed state; agreements; instalments; monitoring/amendments/reports; dates; actual acceptance; Q; opening WIP/original burden; future obligations | Predefine function/span/branch grouping; reconcile actual delivered stage and case records, original historical/WIP burdens, cancellations and remaining responsibilities; do not count payment/report events as new complete cases | Item(s); actual stage duration | Every transition and close | Full historical/current case span plus assigned future tails | Provider and declared applicant/recipient/intermediary admin contributions | per reference flow | Decision/agreement/report/closure evidence, stage-cohort ledger and privacy-safe reconciliation |
| cp_utilities | p_support | Electricity, heat, plant-gate water and distribution | meter/source-network record | separate resource; native unit; date/readings; voltage/geography; delivered volume/mass and actual density; source/plant mass; distribution loss/yield and compatible balance; pumping/network stages; native R; service share AC meter ID, location, voltage, supply route, grid mix, provider coverage and disjoint kWh by source | Reconcile each resource separately. For water establish actual source-to-delivery quantity and distribution coverage before using the at-plant product; missing density/yield/balance cannot be assumed. Complete delivered-water service and the same own plant/distribution components are mutually exclusive Reconcile grid imports, dedicated purchases and onsite generation separately with meter and contract evidence. Apply the CN grid identity only to the matching below-1 kV user supply. | kWh; MJ; kg; m3 | Monthly and case close | Actual responsible stage/cohort | Provider/supplier and declared admin endpoints | per reference flow | Meter/source/plant/delivery balance, density/state, loss bridge, native R and stage/share evidence |
| cp_material | p_records | Raw paper and toner consumption | physical stock/batch register | specification; unit; opening unused raw; all external receipts incl donations/unused returns; closing unused; disjoint unused external return/transfer IDs; embodied opening/closing WIP/finished documents; losses; dispatch/cohort | Reconcile raw consumption and embodied carryover separately; internal movements cancel; printed distribution/rejects/losses remain consumed; complete external print and the same raw ingredients are mutually exclusive | kg | Receipt/use and close | Full responsible cases/cohort and carryover | All actual stores/print providers | per reference flow | Counts, donation/supplier receipts, native specification, WIP/finished and disposal-responsibility ledger |
| cp_digital | p_records | Computing, transmission and storage | provider/endpoint usage | workload/configuration; actual vCPU and seconds; original transmitted/stored bytes or explicitly labelled already-converted values; inventory decimal GB versus supplier GB/GiB and bytes per native unit; capacity-change timestamps; each natural calendar billing month start/end, billing time zone and actual full-month seconds; actual interval seconds; fixed-duration native-month evidence if applicable; conversion-performed flags; redundancy/region/retention cohort; positive R; supplier/endpoint coverage | Export original telemetry and preserve input units/conversion state. Inventory bytes convert to decimal GB once; separately bridge supplier native units without applying a byte conversion twice. Split storage at actual calendar billing month and capacity boundaries; calculate each segment with that full month length, then sum. Fixed-duration native months require evidence and reconstruction from the same original segments, never an assumed month or duplicate flow. Keep complete suppliers versus own endpoints/components disjoint | vCPU-hour; GB; GB-month; MJ | Workload/month and retention close | Actual use plus assigned future retention | All declared providers, chapters and endpoints | per reference flow | Logs, conventions, coverage matrix and future-tail evidence |
| cp_supplier | p_records | outsourced_print | native supplier/use record | actual document format/pages/sides/paper; accepted/rejected/unused/returned states; meeting actual area/time; case/stage; native R/unit/configuration/stages; actual use; overlap | Reconcile actual supplied print/meeting and complete material/utility/capital/treatment coverage, native reference and disjoint stock/cohort responsibilities. Use only applicable fields for p_records. Link shared records by source ID and count each quantity once across processes. | Item(s); m2-hour; supplier-native unit | Each receipt/meeting and close | Full responsible case stages and tails | Actual supplier and admin participants | per reference flow | Document/use/dispatch/returns, native specification/R and coverage evidence |
| cp_supplier_activity | p_activity | venue | native supplier/use record | actual document format/pages/sides/paper; accepted/rejected/unused/returned states; meeting actual area/time; case/stage; native R/unit/configuration/stages; actual use; overlap | Reconcile actual supplied print/meeting and complete material/utility/capital/treatment coverage, native reference and disjoint stock/cohort responsibilities. Use only applicable fields for p_activity. Link shared records by source ID and count each quantity once across processes. | Item(s); m2-hour; supplier-native unit | Each receipt/meeting and close | Full responsible case stages and tails | Actual supplier and admin participants | per reference flow | Document/use/dispatch/returns, native specification/R and coverage evidence |
| cp_professional | p_professional | Specialist review, legal/audit and payment support | native supplier/task record | case/stage; role/task/deliverable; measured reviewer/lawyer/auditor person-time; native clock/person unit and configuration; payment type/status/request/retry/settlement/return count; provider R/stages; scope overlap | Reconcile actual purchased/donated supplied professional or processing service; bridge native time/count and stages. Money transferred, salary or fee is not a quantity proxy; internal staff drivers and complete bought service cannot duplicate one contribution | reviewer-person-hour; lawyer-person-hour; auditor-person-hour; Item(s) | Each task/transaction and close | Full responsible case span and assigned follow-up | Actual supplier and provider/applicant/recipient admin roles | per reference flow | Supplier task/time/transaction records, specification/R and overlap matrix |
| cp_travel | p_activity | Service-owned journeys | actual trip register | purpose/case; route; distance; passengers; mode/cabin/traction; date; supplier native R; shared beneficiaries | Reconcile actual tickets/trips; record requested versus delivered journeys, no avoided trips; add other actual modes separately | passenger-km | Each journey | Full actual responsible case/cohort | Own assigned trips and declared necessary access | per reference flow | Tickets, route, passenger and coverage/share evidence |
| cp_assets | p_support | Laptop and building shares | complete lifetime register | configured asset; quantity/area; production scope; in-service dates; period and total lifetime same-driver use; all users/idle; accumulated and remaining share; maintenance/disposal; native R | Inventory actual owned/borrowed assets; evidence positive lifetime; reconcile past/current/future shares and exclude capital embedded in the same complete supplier service | Item(s); m2-year; native driver | Annual/change/retirement | Actual period plus whole-life basis | All historical/current/future beneficiaries | per reference flow | Asset and area-time register, lifetime evidence, cumulative ledger and overlap control |
| cp_waste | p_support | Paper, residual municipal waste and site wastewater | measured transfer record | stream; mass/volume/composition; date; collector; site/plant points; actual treatment; collection losses/infiltration; supplier R | Weigh segregated waste or use operator data; measure site wastewater and bridge collection/load to plant reference without assuming density or secondary mass | kg; m3 | Each transfer/month | Actual period plus assigned disposal | Actual source and downstream receiving system | per reference flow | Weigh/collection notes, water/load balance and treatment coverage |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_case | grant_service_output | Q counts unique delivered same-function/stage-span/branch/complexity/quality/channel/duration cases. One Item(s) is authored here, not source-prescribed. A completed refusal may fulfil a decision-only service, never an awarded-case output; unfinished work remains original WIP, not Q. Reconcile stage-specific versus complete-case inventories without duplicating the same work, and retain all failed/cancelled/zero-award-round burdens in responsible ledgers. | cp_case | Positive finite Q; reference 1 Item(s), separate zero-Q absolute records | |
| calc_normalize | all inventory rows | Each native measured or derived period/cohort quantity is assigned once with a documented stratum share, then divided by Q exactly once. Reference output remains 1 Item(s). Do not add heterogeneous resource units into one physical pool. | all linked protocols; cp_case; resource-specific share | Native unit per reference flow | ghg-product-2011 |
| calc_supplier | all inventory rows | Supplier multiples = attributable same-dimension native quantity / finite positive native R. Match function, product specification, hardware/format, stages, geography/year and unit. If quantity is already per reference flow, never divide by Q again. A full supplied service and its same material/energy/capital components are mutually exclusive. No matching unit/function/configuration bridge means unavailable. | cp_supplier; cp_supplier_activity; cp_professional; cp_utilities; cp_waste; cp_digital; cp_travel; cp_assets; native R | Dimensionless supplier multiples; native exchange per reference flow | ghg-product-2011 |
| calc_kwh | electricity | Metered kWh ×3.6 = MJ before allocation and normalization; no repeat upstream efficiency already embedded in supplied electricity. | cp_utilities | MJ per reference flow | |
| calc_material | copy_paper; toner | Consumed raw supply = opening unused raw stock + every external raw receipt incl donation/unused returns - closing unused raw stock - disjoint unused external returns/transfers. Internal moves cancel. Issued printed documents, rejects and losses remain consumption. A separate embodied WIP/finished ledger transfers existing opening burden to its responsible cohort and defers future-cohort closing burden; it does not create new raw receipts or delete the physical withdrawal. Retain actual failed-print/loss responsibility, and avoid recharging historical supply when drawing carryover. Delivery/disposal tail belongs to that cohort once. Complete external printed supply excludes the same own raw ingredients. Divide the resulting attributed supply by Q once. | cp_material; raw and embodied WIP/finished ledgers; dispatch/loss/cohort records | kg actual attributed supply per reference flow | |
| calc_print_facility | outsourced_print; venue | Print quantities retain actual format/pages/sides/paper and measured mass/specification bridges. Meeting m2-hour = disjoint responsible area × actual elapsed seconds/3600, with assigned readiness where justified. Identify actual stage function; an invoice/booking does not prove delivered service. Reconcile unused/rejected/WIP/finished documents and original burden plus future delivery/disposal once; exclude the same own components already in complete supply. Scale matching native R and normalize once. | cp_supplier; cp_supplier_activity; cp_material; cp_case | Native print Item(s) or meeting m2-hour per reference flow | |
| calc_professional | external_review; legal_review; financial_audit; payment_processing | Each professional person-hour = sum(actual supplied professional seconds)/3600, with declared task/deliverable/configuration and explicit bridge if supplier R is clock-hours or complete case/items. Internal time drivers and purchased full services are not both charged. Payment-processing quantity uses actual supplier-defined transaction type/status: requested/failed/retried/settled/returned records reconcile; one instalment or retry is not a new final grant case. Fees and transferred principal do not establish transaction service quantity. Scale positive same-function/unit/stage R and divide by Q once. | cp_professional; native time/task/transaction record; supplier R | Professional person-hours or actual processing Item(s) per reference flow | |
| calc_digital | cloud_compute; network_data; cloud_storage | vCPU-hour = sum(actual vCPU times seconds)/3600 with matched configuration. Inventory transmission GB is strictly decimal: raw transmitted bytes / 1,000,000,000, converted exactly once. Preserve whether telemetry is raw bytes or an already converted quantity. Supplier-native GB/GiB units are separate: one GiB = 1,073,741,824 bytes; native demand from inventory decimal GB = inventory GB times 1,000,000,000 / actual bytes per supplier-native unit. Divide that compatible native demand by positive native R; never divide already converted GB by a byte factor again or silently display GiB as inventory GB. For storage, split every usage/retention interval at each actual natural calendar billing month boundary in the stated supplier billing time zone and at every capacity change. Inventory GB-month = sum over months m and subintervals i of (stored bytes_i / 1,000,000,000) times actual subinterval seconds_i / actual full calendar billing month seconds_m. Use the actual length of each February/March/etc month, including the declared time basis; do not divide a cross-month sum by one arbitrary month length. Already converted stored GB is used directly, not divided by the byte factor again. A supplier fixed-duration month is used only with explicit reference evidence for its duration/convention; if native month or byte conventions differ, reconstruct the same disjoint original interval/capacity records in that native convention before native R scaling. Do not convert an aggregated calendar-month result using an assumed fixed month or add both display/native representations as separate flows. Record month bounds/time zone, unit/state of every input and performed conversion. Declare redundancy, region, historical/current/future retention ownership and gaps. Measure actual endpoint AC electricity separately only when absent from supplier scope; DC/battery quantities require an evidenced AC charging/loss bridge. No default kWh/GB, endpoint power or fixed-duration month. Apply service/cohort attribution and divide by Q once; already per-reference demand is not normalized again. | cp_digital; original bytes/capacity/time segments; inventory decimal units; supplier-native byte/month evidence; actual billing month bounds/time zone; native R | vCPU-hour, decimal GB, calendar-billing GB-month or endpoint MJ per reference flow, with disjoint native supplier bridge | ghg-product-2011 |
| calc_assets | laptop_supply; building | Equipment fraction = cohort driver use / positive total lifetime same-driver use, across all beneficiaries and idle/readiness; assign fraction of the actual configured asset and its disjoint maintenance/end-of-life. Preserve historic cumulative shares and revised remaining life so closed shares sum to one. Building m2-year = disjoint responsible area × actual elapsed seconds / positive seconds per supplier year; its native service inventory must amortize whole-life manufacture/maintenance/end-of-life on a verified full-life area-time denominator. An item-referenced building needs a separately evidenced dimension/lifetime bridge. Exclude the same capital already in complete supplier services. Scale native R and normalize once. | cp_assets; lifetime/area/time; all-user ledger; native R | Asset Item(s) or building m2-year per reference flow | ghg-product-2011 |
| calc_travel | air_travel; rail_travel | Passenger-km = sum(actual leg km × actual attributed passengers), separated by declared mode/cabin/traction/territory. A shared leg is partitioned once among all beneficiaries. Complete purchased transport and the same own fuel/vehicle contributions are mutually exclusive; other actual modes require separate cards. Scale R and divide by Q once; no avoided travel. | cp_travel; leg distance; passengers; mode and native R | passenger-km per reference flow | |
| calc_water | tap_water; water_distribution; wastewater | Delivered-water mass = measured delivered volume × actual compatible density. Required at-plant mass follows an evidenced compatible source/network balance; only where proportional yield applies, plant mass = delivered mass / finite positive actual yield, with yield≤1 and losses/returns/intermediate supplies reconciled once. Missing yield/balance/density is unavailable, not assumed 1/1000. Distribution demand keeps its actual delivered-volume native reference and stage coverage, avoiding duplicate production/loss accounting. For site wastewater establish actual collection/plant flow and composition/load bridge independently; a plant-mass reference is not a generic conversion of site m3. Scale matched native R, allocate and divide by Q once. | cp_utilities; cp_waste; source/delivery/collection balances; actual density/yield; supplier R | Distinct plant kg, distribution m3 and site/treatment-native wastewater demand per reference flow | |
| calc_waste_tail | waste_paper; waste_residual; wastewater; cloud_storage | Reconcile actual segregated disposal and site wastewater with downstream quantity/composition and native R, without generic site/plant volume-mass equivalence. Assign preparation, print disposal and retained-record tails to the initiating cohort once; retain a ledger of observed historical and separately modelled future contributions and update only the remaining estimate. Missing treatment or future evidence is a disclosed gap, not zero. | cp_waste; cp_digital; native R; cohort/tail ledger | Native waste/storage contribution per reference flow | ghg-product-2011 |
| calc_case_tail | all inventory rows | Link original case/stage burden IDs across opening WIP, new actual administrative work, delivered case and closing continuing WIP/future obligations. Carrying an existing burden forward is not new procurement and cannot be recharged on completion. Allocate common call/readiness resources across all responsible branches/stages once. Whole-case demand includes earlier actual stages and explicit remaining monitoring/record/disposal tails, separating observed from modelled future use. Do not use one calendar-year input pool divided by closing cases while dropping earlier/open/declined duties. Zero-Q cohorts retain absolute records, not division or a fabricated output. | cp_case; all task/stock/asset/retention ledgers | Disjoint full-span case/cohort resources and remaining obligations per reference flow | ghg-product-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | reference and Q | Grantmaking type, actual function/span/branch/complexity, service delivery and historical/remaining obligations reconcile. Decision-only and whole-award cases are not automatically equivalent, and cash/instalment/report counts do not establish Q. | cp_case |
| dq_actual | all inventory rows | Record actual occurrence or evidenced absence; physical supplies include paid, donated and volunteer-driven resource use. Preserve raw units, specifications, own/supplier stages and bridge gaps. | All linked protocols; stock/coverage matrix |
| dq_cohort | stocks, common pools, assets and tails | All users, failed/idle tasks, unused stock, WIP/finished carryover, historical shares and future responsibility reconcile once. Primary data versus modelled/proxy quantities are explicit. | Stock, allocation, whole-life and retention ledgers |
| dq_geo_time | complete dataset | Match actual place/year, case span and supplier configuration, identify applicant/recipient admin scope, old records/proxies and future estimates. Keep confidential application, review and banking identifiers out of methodological evidence. | Provider provenance and privacy-safe quality audit |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_reference | grant_service_output | Require one output 1 Item(s), declared case function/extent/quality/duration and positive finite homogeneous Q; unresolved service identity remains explicit. Author reference conventions are not source-fixed quantities. | ghg-product-2011 |
| v_power_scope | electricity | Reject this UUID for any supply outside the CN grid consumption mix delivered below 1 kV, including self-generation. Require separate source quantities and coverage evidence before combining burdens. |  |
| v_function | complete category | Membership organizations and foundations are both included; credit 7113 excluded. Actual provider/recipient administration is distinguished from funds, fundraising/endowment products and the funded project itself. | un-cpc3-95996; un-cpc3-95 |
| v_quantity | all inventory rows | Each row has one atomic exchange and per-reference denominator; derived quantities use calculated_value with a collection protocol. Verify finite native quantities, positive R, dimension/configuration/state bridges and one Q division. No monetary material flow or default intensity. | ghg-product-2011 |
| v_reconcile | resources and obligations | Preserve rejected/withdrawn/open/cancelled/idle/zero-award resources, case-stage WIP and original burden, all-user historical assets, paid/donated material stock and future tails. Reconcile complete suppliers, native R, plant/delivered water and site/plant wastewater without unsupported identities or factor defaults. | ghg-product-2011 |
| v_identity | reference and selected flows | Use confirmed direct-read identities and official localized displays only; count and unit support do not verify a grant-giving service. Failed new authentication is no evidence of database absence. | ghg-product-2011 |
| v_outcome | dataset interpretation | Do not model funds, grant principal, money returned, recipient achievements or alleged project benefits as physical service output or negative resource credits. Mechanical checking is not scientific, legal or funding approval. | un-cpc3-95996 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground grant-giving administrative service inventory for one declared case-function/span/branch/complexity stratum and lifecycle responsibility. |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Attributional studies matching actual grant-service type, stage span, decision branch, task extent, quality, duration, applicant/recipient admin boundary and supplier region/year. |
| excluded_use | Generic factor per currency/grant/recipient-year across unlike stages; credit/loan product; all recipient research/construction/project impacts; fundraising/endowment full footprint without scope; financial-return or funded-benefit credits. |
| required_metadata | All reference qualifiers; Q and received/decided/awarded/open/closed reconciliation; whole-case versus stage inventories; native expert/payment service time/count and R; original WIP/common-call resources; applicant/recipient admin responsibility; actual water/stock/asset/tail bridges. |
| required_quality_disclosure | Unverified service/other identities and historical observation provenance; incomplete source-to-delivery/native reference bridges; unsuccessful/open/idle allocations; earlier-period/remaining obligations; primary versus proxy/future quantities, stock/lifetime uncertainty and exclusions. |
| update_trigger | Grant type, process/stage span, decision/report/payment complexity, obligation/retention or case grouping changes; new source/identity evidence; supplier/native reference, water balance, asset life or allocation changes. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-95996 | official_guidance | UNSD, CPC 3.0 subclass 95996 explanatory note, 2025; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Grant-giving by membership organizations OR foundations, common education/research/community-social purposes and explicit credit 7113 exclusion; not a physical amount denominator. |
| un-cpc3-95 | official_guidance | UNSD, CPC 3.0 division 95 explanatory note, 2025; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Distinct education/health-social/accommodation/culture-sport products; not automatic inclusion of every funded recipient activity. |
| ford-process | official_guidance | Ford Foundation, How we make grants, observed 2026-12-14; https://www.fordfoundation.org/work/our-grants/how-we-make-grants/ | Proposal/review/award and visits/convenings/written reporting examples, plus distinction of grants from repayable investment; no current programme eligibility/rate, payout percentage or fixed intensity adopted. |
| macarthur-process | official_guidance | MacArthur Foundation, An Opportunity for Transparency: Illustrating Our Grant Process, observed 2026-12-14; https://www.macfound.org/press/perspectives/an-opportunity-for-transparency-illustrating-our-grant-process | Typical invited project-proposal, review and determination workflow with provider/programme variation; no universal invitation, duration or case unit. |
| wellcome-progress | official_guidance | Wellcome, How to report grant progress, observed 2026-12-14; https://wellcome.org/research-funding/guidance/managing-grant/how-report-grant-progress | Actual monitoring, cumulative reporting, post-end and regranting administrative responsibilities; no universal schedule, funded-project footprint or effectiveness claim. |
| wellcome-close | official_guidance | Wellcome, How to get the final 10% of grant funds, observed 2026-12-14; https://wellcome.org/research-funding/guidance/how-to-claim-funds-from-Wellcome/final-payment-expenditure-reports | Final financial report, reconciliation and payment/closure example; title's percentage and provider deadlines are not generic PCR quantities or rules. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 6–9; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General service magnitude/duration/quality, disclosed boundary/process map and allocation architecture; case count, WIP/lifetime/stock/water/tail implementation is authored and requires actual evidence, not all-impact certification. |
