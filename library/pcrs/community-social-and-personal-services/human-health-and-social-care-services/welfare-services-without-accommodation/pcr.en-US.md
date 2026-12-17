---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.welfare-services-without-accommodation
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Welfare services without accommodation

## 1. Scope and Applicability

This PCR covers the whole non-residential welfare-service category across providers, brands and actual delivery arrangements, including BOTH eligibility determination connected with welfare aid, rent supplements and food stamps AND household budget counselling. It is not one benefit programme, agency, population, approval outcome or office kit. Declare actual function, jurisdiction/date-specific eligibility or counselling remit, household/individual unit, support/communication needs, delivered extent/quality/channel and finite duration (`un-cpc-2025`).

Public administration related to welfare benefit schemes 913 is expressly excluded. Government ownership alone does not turn an actual front-line eligibility or household-budget service into scheme administration: distinguish actual tasks/responsibilities and review mixed functions. Financial/investment/loan advice or portfolio management 715, financial-payment processing, accounting/bookkeeping/auditing/tax/legal 82, independent clinical 931, accommodation 932/933, rehabilitation 934 and child/family counselling 93520 have distinct primary functions. Using income records does not itself make welfare assessment accounting; household budget support does not automatically become investment advice. Separate actual legal representation, payment processing and other disjoint stages rather than relabel every associated function as 93530.

A completed qualified eligibility assessment may approve or refuse a claim; approval, payment, face value, improved income or resolved hardship are not the service’s sole output. Household counselling is defined by actual agreed delivered scope, not a required financial improvement. Keep unresolved cases, missing-document requests, failed/no-show/cancelled preparation and bounded follow-up resources without inventing complete delivery. No global income/age/benefit threshold, approval rate, staff ratio, counselling duration, payment amount or avoided-poverty/emission credit is prescribed. This is an environmental modelling method, not entitlement, financial, legal or clinical advice.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.welfare-services-without-accommodation |
| classification_refs | CPC 3.0 five levels: 9 Community, social and personal services → 93 Human health and social care services → 935 Other social services without accommodation → 9353 Welfare services without accommodation → 93530 Welfare services without accommodation. Whole semantic category; accepted mapping is separate governance. |
| covered_products | Welfare-aid/rent-supplement/food-stamp eligibility determination and household budget counselling without accommodation, across actual providers/brands/populations/channels. |
| excluded_products | Welfare-scheme public administration 913, independent financial/investment/payment processing 715, accounting/tax/legal 82, clinical/accommodation and other distinct social-service functions; financial transfers are not physical service outputs. |
| representative_product | One actually completed, qualified welfare service unit within a homogeneous eligibility-case OR defined household-budget-counselling function/extent/quality/channel/bounded-duration stratum. These functions are not averaged as equivalent. |
| production_route | Actual service remit/need and household-person scope → intake/evidence collection or budget review → actual eligibility assessment/decision communication or defined budget counselling → qualified delivery/closure/handover → bounded follow-up/retention and attributable preparation/facility/digital/waste responsibility. |
| market_state | Delivered qualified assessment/counselling, not approval, money/benefit face value, income improvement, staff task or physical goods quantity. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver one specified non-residential welfare-assistance service function: a qualified eligibility determination case or a defined household-budget-counselling unit, reported in separate matching-function strata. |
| How much | 1 Item(s). N is the finite positive count of unique actually completed units with matching function, household/individual definition, extent/quality, channel and bounded duration. A case, family member, interview, approval and counselling session are not automatically equivalent. |
| How well | Declare actual jurisdiction/date/remit, eligibility or counselling criteria, recipient/household scope and communication/accessibility needs, evidence completeness, actual assessment/counselling tasks and quality/acceptance, decision or delivered guidance scope; individual/group and on-site/home/remote/blended routes separately. |
| How long or cycle | Actual start, stages/contact durations, qualified completion/decision or counselling delivery, closure/handover and finite follow-up/record-retention responsibility. Pending/incomplete/request-for-documents and failed/cancelled stages retain resources but do not become a full completed case. Define any delivered partial-stage unit independently rather than silently equate it to a complete case. |
| reference_flow_link | welfare_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Non-residential welfare-assistance service unit |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Pseudonymous household/individual/case/provider-stage IDs; actual function/remit/jurisdiction/date/eligibility or counselling criteria and needs/accessibility; unit extent/quality/acceptance/channel/durations/finite follow-up; completion/decision/pending/requested-document/no-show/failure resources; family/representative/staff/all-user responsibility and inter-provider handover; cash/benefit/voucher transfer ledger distinct from each actual physical good/service quantity, stock/gross issues/returns/WIP/fates; actual native supplier R/covered stages, raw/attributed/per-unit/scaled state, period/place and all-owner asset lifetime/terminal shares. |

Required qualifiers belong in foreground metadata or equivalent process/reference comments. Completed qualifying approved and refused assessments both count within their matching assessment stratum; incomplete applications or an internal check are not automatically completed cases. Budget counselling has its own delivered task/extent/quality definition and is not counted as an eligibility decision. Count one actually defined household case once rather than once per family member; genuinely separate individual units need separate evidence. Group contacts, staff-hours and interviews do not automatically supply N. Zero-N periods retain evidenced preparation/failure/readiness responsibility and need an actual bounded-period bridge or review, never a fabricated denominator.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_unit | welfare_output | Number of items | Item(s) | Only actual matching completed eligibility-case or defined counselling delivery enters its own N stratum; approvals/money/outcome/interview/staff counts are not equivalent. |
| m_stock | paper; soap; rice; natural_gas | Mass | kg | Actual consumption follows all-unused opening/external receipts/closing/disjoint unused external returns-transfers; gross issue/internal return/WIP/future custody states are separate, with evidenced net mass/volume-state/calorific bridges. |
| m_transfer | rice_distribution; rice_waste | Mass | kg | Money/coupon face value has no kg conversion. Actual physical custody/distribution/loss has a native-unit ledger; physical quantities are not multiplied by burden-allocation shares, and future inventory/WIP is not current delivery. |
| m_energy | electricity | Net calorific value | MJ | Matching actual AC kWh×3.6; laptop charging/unused storage/actual losses/DC bridge and facility-meter overlap reconciled without assumed efficiency. |
| m_native | assessment; laptop; voice; storage; transport; building | Native service/asset quantity | Item(s); min; GB h; m2 year | Finite positive actual R must match unit and function/quality/extent/channel/capacity/period/stages. Asset native services and expanded lifetimes are exclusive; shared item or currency dimension is not functional equivalence. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual welfare function/remit, household-individual need/eligibility or counselling scope, intake/state/responsibility, unused physical stock/WIP and existing device/record history/remaining shares. |
| starting_condition_role | Entry to actual eligibility determination or household budget counselling, not manufacture of a household, entitlement, money or financial improvement. |
| product_classification_scope | Whole 93530 including both non-residential welfare eligibility and household-budget functions; actual scheme administration, financial/accounting/legal/clinical/accommodation/other social functions separated. |
| recursive_input_rule | Full purchased welfare packages or support stages match actual native R/extent/stages without repeated own tasks/materials/devices or another complete unit for nested casework. |
| upstream_dataset_requirement | Actual casework/verification/communication/record support, travel/space/energy/assets and wastes, with preparation/pending/failure/follow-up responsibility; actual goods/payment-support services only within declared actual responsibility. |
| disclosure | Actual remit/function/recipient and unit quality/duration/channel, completion and decision states, all-user/inter-provider scope, financial transfers versus physical quantities/burdens, stocks/WIP/scaling/native R and identity gaps. |

Include actual intake/evidence verification, eligibility assessment/decision communication or household-budget review/counselling, required accessibility/representative coordination, actual preparation/requested-documents/rework/pending/failed/cancelled tasks and bounded follow-up/retention. One contact/referral is not proof of complete or downstream delivery; actual assessment completion can be independent of approval/payment. Identify shared-family contacts, representatives, staff and other users without creating a full service for every participant. Scheme-administration, clinical/legal/accounting/financial/payment processing or accommodation stages are separately scoped by actual function/provider; public status or free price alone does not decide classification or burden.

Maintain a financial ledger for cash, rent supplements, voucher/food-stamp rights and redemptions without treating face value as kg/kWh, resource quantity, N or avoided emissions. A digital or paper voucher is not the food it might purchase: actual printing, transaction processing, device/network/storage and redemption/transport/food supply stages are recorded only when actually delivered within declared responsibility, with actual native quantities and R. No automatic beneficiary-spending basket, income-improvement credit or presumed full voucher redemption. Do not count both a complete delivery/redemption module and its repeated physical/digital components.

Actual in-kind goods are conditional separate routes, not a standard welfare package or implication that food-stamp determination supplies rice. For the concrete milled-rice example and every other actual good, preserve all-custody raw physical unused stock, WIP, actual distributed/returned/lost/spoiled fates separately from service-burden allocation. A donated/free good has real physical quantity; upstream burden ownership/stages need evidence, not a zero-price shortcut or double counting donor/retailer modules. Packaging/handling, food transformations, recipient-held future stock and transport follow actual responsibility. Physical handover to a recipient is not itself another eligibility/counselling output.

Full purchased stages exclude repeated own resources. On-site, home and remote services retain actual device/network/power, transport and preparation/closed/readiness support; each device has its own architecture rather than universal batteries. Native equipment service and expanded lifetime vectors, full-lifecycle/rental and split manufacture/terminal disposal are exclusive. Borrow/lease/donation/moving retains all-owner life history/remaining shares; actual physical retirement differs from same-share service-lifecycle terminal burden.

These minimal conditional atomic cards are not a fixed office kit or exhaustive service list. Add each actual omitted paper/voucher/package/good/food/hygiene/chemical, energy/heat/fuel/device, network/compute/payment or other supplier service, transport leg, maintenance, segregated waste and elementary release before claiming completeness. Distinguish evidenced absence from applicable missing data, close every household/individual/representative/staff/other programme and resource period, and retain unknown as review rather than zero (`ghg-product-2011`).

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_welfare | Actual eligibility or household-budget service delivery | required | Actual responsible stage and actual individual exchange | Disjoint contribution to defined welfare unit; physical custody separately recorded | 1 Item(s) |
| p_goods | Conditional actual in-kind goods custody and handover | conditional | Actual responsible stage and actual individual exchange | Disjoint contribution to defined welfare unit; physical custody separately recorded | 1 Item(s) |
| p_digital | Actual communication and record support | conditional | Actual responsible stage and actual individual exchange | Disjoint contribution to defined welfare unit; physical custody separately recorded | 1 Item(s) |
| p_support | Actual facility energy and transport support | conditional | Actual responsible stage and actual individual exchange | Disjoint contribution to defined welfare unit; physical custody separately recorded | 1 Item(s) |
| p_waste | Actual segregated waste and wastewater handling | conditional | Actual responsible stage and actual individual exchange | Disjoint contribution to defined welfare unit; physical custody separately recorded | 1 Item(s) |

### Process: Actual eligibility or household-budget service delivery (`p_welfare`)

#### Inputs

##### Product flows

###### Uncoated printing paper (`paper`)

Actual paper consumed for case evidence, household-budget work or physically printed notices; unused issues/returns and future stock are retained, and voucher face value does not establish paper mass.

- Selected flow: Uncoated printing paper
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / N; Actual paper consumed for case evidence, household-budget work or physically printed notices; unused issues/returns and future stock are retained, and voucher face value does not establish paper mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`

###### Liquid hand soap (`soap`)

Only actual hygiene formulation consumed outside complete purchased modules, with product density/concentration; not a standard office or counselling dose.

- Selected flow: Liquid hand soap
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / N; Only actual hygiene formulation consumed outside complete purchased modules, with product density/concentration; not a standard office or counselling dose.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`

###### Welfare eligibility document-verification service (`assessment`)

Actual purchased, qualified evidence-verification stage with its own native R, unit, extent, quality and duration; it is not automatically a full eligibility case or budget-counselling unit. Exclude repeated covered own checks/resources.

- Selected flow: Welfare eligibility document-verification service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Actual attributable native cohort quantity / N; Actual purchased, qualified evidence-verification stage with its own native R, unit, extent, quality and duration; it is not automatically a full eligibility case or budget-counselling unit. Exclude repeated covered own checks/resources.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_services`
- Sources: `ghg-product-2011`

###### Welfare casework laptop computer (`laptop`)

Actual device manufacturing equivalent with its own architecture/battery-charger coverage and all-owner lifetime history; charging, network and end-of-life overlap are separately reconciled, without assumed equipment per case.

- Selected flow: Welfare casework laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Actual attributable native cohort quantity / N; Actual device manufacturing equivalent with its own architecture/battery-charger coverage and all-owner lifetime history; charging, network and end-of-life overlap are separately reconciled, without assumed equipment per case.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Non-residential welfare-assistance service unit (`welfare_output`)

One actually completed qualified unit within its separately defined eligibility-case or household-budget-counselling function/extent/quality/channel/duration stratum, not money, approval, interview, income change or goods quantity.

- Selected flow: Non-residential welfare-assistance service unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_episode`
- Sources: `un-cpc-2025`; `ghg-product-2011`

##### Waste flows

##### Elementary flows

### Process: Conditional actual in-kind goods custody and handover (`p_goods`)

#### Inputs

##### Product flows

###### Milled rice (`rice`)

Conditional actual physical in-kind rice custody/distribution route only, with all-site stocks, input/WIP/moisture and upstream ownership/stages. Food-stamp eligibility or face value alone creates no rice flow; never prescribe a food basket.

- Selected flow: Milled rice
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / N; Conditional actual physical in-kind rice custody/distribution route only, with all-site stocks, input/WIP/moisture and upstream ownership/stages. Food-stamp eligibility or face value alone creates no rice flow; never prescribe a food basket.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_goods`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Milled rice handed to recipient (`rice_distribution`)

Actual physical handover kg G on the stated custody/moisture boundary, preserved in the unallocated physical ledger rather than multiplied by resource-burden shares. Report G/N once as a separately labelled physical transfer, not another welfare unit, production credit or a balance with allocated input derivatives.

- Selected flow: Milled rice handed to recipient
- Flow property / unit: Mass / kg
- Amount rule: Actual delivered physical quantity G / N; Actual physical handover kg G on the stated custody/moisture boundary, preserved in the unallocated physical ledger rather than multiplied by resource-burden shares. Report G/N once as a separately labelled physical transfer, not another welfare unit, production credit or a balance with allocated input derivatives.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_goods`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

### Process: Actual communication and record support (`p_digital`)

#### Inputs

##### Product flows

###### Voice telephone communication service (`voice`)

Actual connected case/household/provider carrier minutes with participant responsibility and native R; one family/group carrier call is not multiplied by listeners or treated as a completed case.

- Selected flow: Voice telephone communication service
- Flow property / unit: Time / min
- Amount rule: Actual attributable native cohort quantity / N; Actual connected case/household/provider carrier minutes with participant responsibility and native R; one family/group carrier call is not multiplied by listeners or treated as a completed case.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_services_digital`
- Sources: `ghg-product-2011`

###### Welfare-case digital record storage service (`storage`)

Actual native byte-time service with stated GB convention, replica/compression/metadata and bounded retention responsibility, not a standard record size per case or the financial transfer itself. Report decimal GB in inventory and keep supplier-native quantities separate under calc_digital.

- Selected flow: Welfare-case digital record storage service
- Flow property / unit: Data volume-time / GB h
- Amount rule: Actual attributable native cohort quantity / N; Actual native byte-time service with stated GB convention, replica/compression/metadata and bounded retention responsibility, not a standard record size per case or the financial transfer itself.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_services_digital`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Actual facility energy and transport support (`p_support`)

#### Inputs

##### Product flows

###### Electricity, alternating current (low voltage, <1 kV end-use supply) (`electricity`)

Actual matching end-use AC supply, all-user preparation/closed/readiness and device storage-loss consumption; other voltage/generation and already covered supplier energy remain separate without duplication.

- Selected flow: Electricity, alternating current (low voltage, <1 kV end-use supply) `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable native cohort quantity / N; Actual matching end-use AC supply, all-user preparation/closed/readiness and device storage-loss consumption; other voltage/generation and already covered supplier energy remain separate without duplication.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_facility`
- Sources: `ghg-product-2011`

###### Municipal tap water (`water`)

Actual supplied meter-point volume with all-user responsibility and supplier overlap removed; wastewater is measured separately.

- Selected flow: Municipal tap water
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable native cohort quantity / N; Actual supplied meter-point volume with all-user responsibility and supplier overlap removed; wastewater is measured separately.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_facility`
- Sources: `ghg-product-2011`

###### Pipeline natural gas (`natural_gas`)

Only actual own heating/hot-water combustion consumption, with unused stocks and same-state density or actual MJ/matching NCV bridge; no default fuel per case.

- Selected flow: Pipeline natural gas
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / N; Only actual own heating/hot-water combustion consumption, with unused stocks and same-state density or actual MJ/matching NCV bridge; no default fuel per case.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_facility`
- Sources: `ghg-product-2011`

###### Welfare-service building area-time service (`building`)

Actual attributable area-time using positive matching native R and whole-life denominator/stages, including retained closed/readiness space; not a new full building per period.

- Selected flow: Welfare-service building area-time service
- Flow property / unit: Area-time / m2 year
- Amount rule: Actual attributable native cohort quantity / N; Actual attributable area-time using positive matching native R and whole-life denominator/stages, including retained closed/readiness space; not a new full building per period.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_facility`
- Sources: `ghg-product-2011`

###### Welfare-service passenger transport service (`transport`)

Actual responsible recipient/representative/staff/home-visit leg with actual route/mode/load and empty-return/wait scope; household travel scope explicit, complete purchased legs exclude repeated own resources.

- Selected flow: Welfare-service passenger transport service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Actual attributable native cohort quantity / N; Actual responsible recipient/representative/staff/home-visit leg with actual route/mode/load and empty-return/wait scope; household travel scope explicit, complete purchased legs exclude repeated own resources.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_services_support`
- Sources: `ghg-product-2011`

###### R134a refrigerant (`r134a_input`)

Actual external-origin batch consumption for the same system/period, retaining future unused stock and excluding internal recovery as purchase; remove initial-fill upstream overlap but preserve physical ledgers.

- Selected flow: R134a refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / N; Actual external-origin batch consumption for the same system/period, retaining future unused stock and excluding internal recovery as purchase; remove initial-fill upstream overlap but preserve physical ledgers.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cooling`
- Sources: `ghg-product-2011`; `epa-fugitive-2020`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

###### Fossil carbon dioxide to air (`combustion_co2`)

Actual own-combustion fossil release from evidenced fuel/composition or applicable native factor and capture boundary; upstream supply combustion and financial-outcome credits are distinct.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / N; Actual own-combustion fossil release from evidenced fuel/composition or applicable native factor and capture boundary; upstream supply combustion and financial-outcome credits are distinct.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_facility`
- Sources: `ghg-product-2011`

###### R134a to air (`r134a_air`)

Corroborated actual air release from complete stored-plus-installed actual-charge balance, not purchased gas, topups or nominal full capacity.

- Selected flow: R134a to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / N; Corroborated actual air release from complete stored-plus-installed actual-charge balance, not purchased gas, topups or nominal full capacity.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cooling`
- Sources: `ghg-product-2011`; `epa-fugitive-2020`

### Process: Actual segregated waste and wastewater handling (`p_waste`)

#### Inputs

##### Product flows

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Used uncoated-paper waste (`paper_waste`)

Actual segregated net paper waste and confidential-destruction/treatment destination, with no automatic recycling or monetary-benefit credit.

- Selected flow: Used uncoated-paper waste
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / N; Actual segregated net paper waste and confidential-destruction/treatment destination, with no automatic recycling or monetary-benefit credit.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

###### Discarded uncooked milled-rice waste (`rice_waste`)

Only actual matching-state segregated spoiled/lost-to-treatment rice in the conditional goods route, with measured net mass/moisture/fate; other food/package waste is separate and losses retain upstream responsibility.

- Selected flow: Discarded uncooked milled-rice waste
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / N; Only actual matching-state segregated spoiled/lost-to-treatment rice in the conditional goods route, with measured net mass/moisture/fate; other food/package waste is separate and losses retain upstream responsibility.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

###### Welfare-facility domestic wastewater to treatment (`wastewater`)

Actual collected wastewater volume/quality and destination, with actual on-site treatment resources/direct pollutants separate; not assumed equal to supplied water.

- Selected flow: Welfare-facility domestic wastewater to treatment
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable native cohort quantity / N; Actual collected wastewater volume/quality and destination, with actual on-site treatment resources/direct pollutants separate; not assumed equal to supplied water.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

##### Elementary flows

## 7. Allocation and Co-product Handling

Directly assign exclusive household/case tasks and subdivide eligibility/counselling, distinct scheme administration, actual goods handling and facility meters where possible. Only an unallocated native resource pool B receives A_j=B×w_j/W, with finite positive W=sum(w_j) and finite nonnegative evidenced weights; already attributed quantities are not shared again. Validate actual case workload/group benefit, device use-readiness, space-time and transport load separately, closing all individuals/households, family representatives, staff and other programmes. Neither approved-claim count nor money value is a universal physical allocator. Retain pending/preparation/rework/failure/cancellation/closed readiness and bounded follow-up under actual responsibility rather than attribute resources only to approved claims.

Financial transfers, physical goods quantities and service burdens are distinct ledgers. Preserve the whole unallocated custody process’s physical input/unused stock/WIP/handover/waste/release balance before any burden allocation. Physical handover G is not multiplied by burden shares; its separately labelled G/N record is not a second welfare output or a mass balance against allocated input derivatives. First subdivide genuinely different functions; unavoidable joint burdens need an underlying evidenced physical relationship. Native q/R scaling and sole/N normalization follow quantity state without further shares. Full/split, own/purchased and native asset-service/expanded-life routes are exclusive; all-owner history and manufacture/terminal shares conserve life. No automatic money/goods/approval/income/substitution credit. Economic allocation is a disclosed sensitivity only when physical relationships cannot be established, never a standard aid-amount ratio (`ghg-product-2011`).

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_episode | p_welfare | actual eligibility-case or budget-counselling delivery | case/function/stage/task ledger | pseudonymous household/person/case/unit/provider IDs, actual jurisdiction/date/remit and eligibility or budget-counselling scope/needs/communication-accessibility; actual stages/tasks/channel/quality/extent/start-end/duration/acceptance; qualified completion/approval/refusal/pending/requested-documents/no-show/failure/cancellation/rework/preparation and bounded follow-up/retention; family representatives/staff/all users; referral/handover and separate money-voucher transfer ledger | Verify actually completed matching-function units and responsibility, deduplicate family members/nested stages/full cases; approved/refused assessments can both be completed, pending/interview not automatically complete, budget counselling separately stratified, no amount/outcome-derived N | Item(s); h; counts | each task/case/counselling unit | all responsible stages/bounded follow-up/retention | all actual households/individuals/representatives/providers | per reference flow | finite positive matching-function/extent/quality N, pending/failure/preparation retained, restricted sensitive evidence |
| cp_materials | p_welfare | each actual consumable/formulation | stock/issues/weighing | product/batch; all-store/activity unused opening/external receipts/closing/disjoint unused external returns-transfers; gross issues/unused internal returns/future retention; count/net kg per item/gross-tare/liquid L/same-state temperature-density/concentration mass-volume basis, actual losses/packaging/quantity state | Count the complete boundary rather than gross withdrawals, no repeated new receipts from internal returns; calibrated weighing/evidenced unit-density-concentration conversion | kg; L; Item(s) | each issue/batch/stock period | matched service/stock period | all actual stores/activity users | per reference flow | gross-issue/net-use/return closure; future stock retained |
| cp_goods | p_goods | rice; rice_distribution | unallocated physical stock/fate ledger | each specific good/material/waste native unit/state/moisture/composition; all-custody opening/external receipts/closing/gross issues/internal unused returns/recipient-held future custody/disjoint unused external returns-transfers; disjoint unused stocks and opening-closing WIP, actual transformation inputs/added water/composition/yield, physical handover G count/same-configuration net kg/loss-spoilage-release fates; donor/retailer upstream responsibility/module coverage, goods versus eligibility/counselling function responsibility and physical burden relations; money/voucher rights/redemption amount ledger separate without kg conversion | Activate only actual routes with each concrete exchange, calibrated weighing and same-state transformation bridges; unallocated physical balance and attributed service-burden ledger separate, no food quantity from face value and no repeated internal-return deductions. Use only applicable fields for p_goods. Link shared records by source ID and count each quantity once across processes. | native goods unit; kg | each actual custody batch/handover/stock period | actual custody/handover and future-stock responsibility period | all physical custody sites/beneficiary functions | per reference flow | physical quantities not multiplied by burden shares, future stock/WIP responsibility retained, absent-goods route evidenced |
| cp_goods_waste | p_waste | residue and disposal of transferred goods | unallocated physical stock/fate ledger | each specific good/material/waste native unit/state/moisture/composition; all-custody opening/external receipts/closing/gross issues/internal unused returns/recipient-held future custody/disjoint unused external returns-transfers; disjoint unused stocks and opening-closing WIP, actual transformation inputs/added water/composition/yield, physical handover G count/same-configuration net kg/loss-spoilage-release fates; donor/retailer upstream responsibility/module coverage, goods versus eligibility/counselling function responsibility and physical burden relations; money/voucher rights/redemption amount ledger separate without kg conversion | Activate only actual routes with each concrete exchange, calibrated weighing and same-state transformation bridges; unallocated physical balance and attributed service-burden ledger separate, no food quantity from face value and no repeated internal-return deductions. Use only applicable fields for p_waste. Link shared records by source ID and count each quantity once across processes. | native goods unit; kg | each actual custody batch/handover/stock period | actual custody/handover and future-stock responsibility period | all physical custody sites/beneficiary functions | per reference flow | physical quantities not multiplied by burden shares, future stock/WIP responsibility retained, absent-goods route evidenced |
| cp_assets | p_welfare | laptop | physical provenance/whole-life ledger | device ID/configuration/physical purchase-borrow-rental-donation-transfer/in-use/retirement; laptop-specific architecture/battery-charger coverage/charge links; actual supplier R/unit/function/capacity/manufacture-maintenance-end-of-life; measured unit net kg/same-unit service-readiness h or cycles cohort-lifetime driver, all-prior-owner-user-period allocated/remaining shares/early-retirement scenario; terminal measured dry-net mass/composition/fate or supported scenario/same-lifetime disposal shares | Verify each actual device/history, no universal battery or manufacture reset on transfer; native equipment-service versus expanded life and full versus split lifecycle paths exclusive. Use only applicable fields for p_welfare. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; native driver | each asset event/allocation period | whole life or disclosed forecast scenario | all owners/users/periods | per reference flow | finite positive life/R; full history/remaining closure |
| cp_assets_digital | p_digital | asset use and shared lifetime drivers in p_digital | physical provenance/whole-life ledger | device ID/configuration/physical purchase-borrow-rental-donation-transfer/in-use/retirement; laptop-specific architecture/battery-charger coverage/charge links; actual supplier R/unit/function/capacity/manufacture-maintenance-end-of-life; measured unit net kg/same-unit service-readiness h or cycles cohort-lifetime driver, all-prior-owner-user-period allocated/remaining shares/early-retirement scenario; terminal measured dry-net mass/composition/fate or supported scenario/same-lifetime disposal shares | Verify each actual device/history, no universal battery or manufacture reset on transfer; native equipment-service versus expanded life and full versus split lifecycle paths exclusive. Use only applicable fields for p_digital. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; native driver | each asset event/allocation period | whole life or disclosed forecast scenario | all owners/users/periods | per reference flow | finite positive life/R; full history/remaining closure |
| cp_assets_support | p_support | asset use and shared lifetime drivers in p_support | physical provenance/whole-life ledger | device ID/configuration/physical purchase-borrow-rental-donation-transfer/in-use/retirement; laptop-specific architecture/battery-charger coverage/charge links; actual supplier R/unit/function/capacity/manufacture-maintenance-end-of-life; measured unit net kg/same-unit service-readiness h or cycles cohort-lifetime driver, all-prior-owner-user-period allocated/remaining shares/early-retirement scenario; terminal measured dry-net mass/composition/fate or supported scenario/same-lifetime disposal shares | Verify each actual device/history, no universal battery or manufacture reset on transfer; native equipment-service versus expanded life and full versus split lifecycle paths exclusive. Use only applicable fields for p_support. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; native driver | each asset event/allocation period | whole life or disclosed forecast scenario | all owners/users/periods | per reference flow | finite positive life/R; full history/remaining closure |
| cp_services | p_welfare | assessment | actual delivery/supplier records | each service actual R/unit/function/quality/extent/capacity/covered stages; assessment accepted counts/stages/duration; raw-attributed-per-reference quantity state | Match actual quantity/R to each service’s own native definition, not one contact/call as complete service and no repeated carrier legs/module internal resources. Use only applicable fields for p_welfare. Link shared records by source ID and count each quantity once across processes. | Item(s); s; min; GB h; native transport unit | each delivery/retention interval | actual stages/bounded support tails | all participant/staff/collaborator/supplier users | per reference flow | positive finite matching-function R; no duplicate module expansion |
| cp_services_digital | p_digital | voice; storage | actual delivery/supplier records | each service actual R/unit/function/quality/extent/capacity/covered stages; call carrier IDs/actual connected seconds/group beneficiaries; storage interval bytes/start-end seconds/bytes_per_native_unit/replica-compression billing/retention tails; raw-attributed-per-reference quantity state. Original byte log, decimal GB and separate supplier-native units, byte factors and time basis. | Match actual quantity/R to each service’s own native definition, not one contact/call as complete service and no repeated carrier legs/module internal resources. Use only applicable fields for p_digital. Link shared records by source ID and count each quantity once across processes. | Item(s); s; min; GB h; native transport unit | each delivery/retention interval | actual stages/bounded support tails | all participant/staff/collaborator/supplier users | per reference flow | positive finite matching-function R; no duplicate module expansion |
| cp_services_support | p_support | transport | actual delivery/supplier records | each service actual R/unit/function/quality/extent/capacity/covered stages; transport actual leg mode/km/passenger load-vehicle count/h/empty-return-wait/responsibility; raw-attributed-per-reference quantity state | Match actual quantity/R to each service’s own native definition, not one contact/call as complete service and no repeated carrier legs/module internal resources. Use only applicable fields for p_support. Link shared records by source ID and count each quantity once across processes. | Item(s); s; min; GB h; native transport unit | each delivery/retention interval | actual stages/bounded support tails | all participant/staff/collaborator/supplier users | per reference flow | positive finite matching-function R; no duplicate module expansion |
| cp_facility | p_support | facility energy/water/building/actual combustion | meter/space/stock/composition records | actual matching AC kWh/point/period/all-user preparation-vacancy; laptop B_ACeq_open-close_MJ/AC charging receipts/disjoint external energy transfers/batch losses/usable battery DC-state bridge/facility-meter charging overlap; water opening-closing/unit factor or measured m3; zone m2/start-end seconds/supplier-year seconds/whole-life area-time; each gas unused opening/receipts/closing/disjoint unused returns-transfers/reported-state m3-density kg-m3/T/absolute P/composition-moisture or MJ-NCV; fossil C/oxidation/same-unit molar masses or applicable factor/capture destinations; fuel grade and period, meter location, stock changes, burner or engine input, pre-combustion losses by species and destination, supporting readings and conversions | Subdivide same-state meters/stocks and reconcile all-user space-time/actual state conversion; remove facility-device charging/full-module utility overlap | MJ; kg; m3; m2 year | meter intervals/fuel batches | all preparation/delivery/failure/support periods | all zones/devices/beneficiaries | per reference flow | evidenced state/R/dimensions; unknown reviewed not zero |
| cp_cooling | p_support | each actual refrigerant | stored-installed/external-batch ledger | species/S_open C_open P_new T_in S_close C_close O_return O_export O_other D_inside kg; unused external B_ext_open B_ext_close U_return U_transfer_out kg; actual equipment charge movements/internal recovery/initial-fill overlap/same-system-period all beneficiaries/quantity state | Close actual stored+installed mass, internal recovery not purchase; external consumption distinct from corroborated release, negative/unknown residual reviewed | kg | each movement/maintenance/balance period | complete same-system responsibility period | all cooling systems/beneficiaries | per reference flow | future stock retained; no topup-only leak inference |
| cp_waste | p_waste | each actual waste/wastewater | segregated weights/fate manifests | specific waste ID/composition/contamination/moisture/gross-tare-net kg/in-kind material-goods-waste links/current physical asset retirement independent ledger/same-lifetime-share terminal-mass scenario; wastewater flow-time or measured volume-cycles/m3-quality; actual treatment native R/unit/fate/stages/on-site release/raw-attributed state | Calibrated weighing/reconcile full physical fates versus burden shares, no duplicated confidential destruction/treatment; wastewater not assumed water input, add specific split asset-disposal rows | kg; m3 | each waste batch/period | actual use/downstream tails | all actual disposal responsibility | per reference flow | native treatment R/closure evidence, physical retirement distinct from lifecycle disposal |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_state | all inventory rows | Label resource-burden quantity raw unassigned B, attributed cohort A, already per-reference I and supplier-already-scaled state. Only B receives evidenced w/W once; A divides by matching-function N once, I is not shared/divided again and already scaled supplier vectors do not repeat q/R. R scaling is distinct from N normalization. Physical stock/handover G/fates are not multiplied by burden shares; rice_distribution is separately labelled G/N once, not a claimed unallocated physical balance with attributed input derivatives. Financial amounts/rights stay separate without physical conversion. N W R/density-NCV-life/conversion denominators are finite positive, actual amounts finite nonnegative; negative/missing/unexplained residual needs review, not clamping. | cp_episode; all protocols | native service-burden quantities per reference flow and separate physical/financial ledgers | ghg-product-2011 |
| calc_episode | welfare_output | N counts unique actually qualified completed units only within matching function/household-person definition/extent/quality/channel/duration strata. Approved and refused eligibility assessments can both fulfil the defined complete assessment; pending/requested-documents/one interview/internal checks are not automatically complete. Budget counselling follows actual agreed delivered tasks/extent/acceptance in a separate stratum, not equivalent to an eligibility case or required income improvement. A jointly defined household unit is not duplicated by members; genuine individual units need evidence, and group contacts are not automatic multiple complete cases/resources. Actual stage counts/staff-hours/calls/money-voucher amounts/outcomes remain separate. Retain preparation/no-show/cancellation/rework/failure/pending/bounded follow-up under evidenced responsibility; zero N needs an actual period bridge or review, not approval-rate/amount/income-change denominator, credit or resource deletion. | cp_episode; actual unique unit/function/extent/quality/start-end; completed acceptance state; responsibility | actual qualified matching-function service count N | un-cpc-2025; ghg-product-2011 |
| calc_stock | paper; soap |For each specific externally supplied product, consumed_native = unused_open + external_receipts - unused_close - disjoint_unused_returns - disjoint_unused_transfers. Terms use one native unit and are finite nonnegative; internal issues are not new purchases. Missing/negative/unexplained residual requires review. Count-to-kg = count × evidenced_net_unit_kg; liquid kg = volume_L × same_product_density_kg_per_L, with finite positive density and declared temperature/phase; net = gross - tare. Active ingredient is formulation kg × fraction only for an evidenced mass fraction, not a substitute for whole formulation; volume percent is not assumed mass fraction. Reconcile losses/packaging/waste separately, then apply the quantity-state rule. All unused stocks include internally returned point-of-use remnants; quantities already in closing are not deducted again. Unused stock and WIP are disjoint, and future WIP follows calc_goods rather than all charged to current N. | cp_materials; all-site stock/gross issues/unused returns/net mass/density/concentration | product kg per reference flow | ghg-product-2011 |
| calc_goods | rice; rice_distribution; rice_waste; all actual added goods/waste rows |Within each identical material/state/native unit, net consumption = all unused opening + external receipts - all unused closing - disjoint unused external returns/transfers. Closing includes returned/activity-site/participant-held future stock; internal issues/returns are not new purchases. Gross issues minus unused returns/retention/transfers provide a subsidiary bridge reconciled to the whole-boundary stock without repeated deductions. Net=gross-tare; goods kg=measured count×evidenced same-configuration net kg/item. Opening WIP+actual net inputs=closing WIP+goods+waste/releases/fates, requiring same material/moisture/composition and actual added-material/transformation bridges, not unit yield. Record physical quantities/use-sale-gift-disposal separately; subdivide joint burdens then use evidenced physical relations, sharing resource-burden pools once only. Allocated service burdens are not an unallocated mass balance and goods have no automatic avoided burden. Unused stock and WIP must not overlap, and the net-input balance above has no second internal reusable-return term on its right. Bounded algebra check only: with no opening/closing unused activity-site stock, gross issue I_issue and internal unused return U_return give net withdrawal C=I_issue-U_return; opening WIP+C=closing WIP+goods+waste/releases, without U_return added again. When activity-site opening/closing unused stock exists, reconcile it through the all-site stock bridge rather than omit it. Future-unit WIP responsibility is not automatically all assigned to current delivered N. Milled rice requires real custody/handover on the same moisture/native-good basis; face value creates no rice kg. Recipient-held future goods still under this study actor custody/responsibility remain actual unused stock; effective physical/responsibility handover is G leaving the boundary, not also closing stock. Actual G forms only a labelled G/N physical record, without burden share, another welfare N or substitution credit. Actual upstream modules follow evidenced responsibility/stages and native q/R, excluding repeated stages already in food/full-distribution modules. Intended distribution G is disjoint from unused external returns/transfers U: G is not an unused-transfer deduction in C and not closing stock. Spoilage/discard losses are likewise not unused returns and retain consumed responsibility. | cp_goods; cp_goods_waste; cp_materials; gross issues; unused returns/retention; all-site stock; actual goods net mass; WIP; fates | separate native physical balance and service-burden attribution bridge | ghg-product-2011 |
| calc_assets | laptop; all actual added assets/split-disposal rows | For asset j, f_j, cohort=u_j, cohort/u_j, lifetime with identical driver definition/unit and finite positive life; manufacture-equivalent items=f_j, cohort×1 physical asset, not assumed R=1. kg references need measured same-configuration net kg/item; native equipment-service-hour R excludes expanded lifecycle vectors. Borrow/lease/donation/transfer retains all-prior-owner-user-period allocated/remaining shares; separate physical purchases/in-use/retirement from equivalents. Cumulative≤1, allocated+remaining conserved, complete actual life including readiness/idle/early retirement closes to 1. Unknown actual end-of-life needs a supported disclosed scenario reconciled with history later. For split disposal first add specific waste rows: A_disposal_cohort, r_kg=sum_j(f_j, cohort×m_terminal_j, r, drynet_kg), same manufacture share and evidenced terminal dry-net mass/composition/fate. A is already attributed, no further share/full current retirement added, then actual R and sole/N. Full-lifecycle/rental end-of-life excludes split disposal. Zero-use loss/retirement directly assigns one evidenced physical manufacture/end-of-life responsibility without zero-life division or invented mass/life. | cp_assets; cp_assets_digital; cp_assets_support; cp_waste; same-unit driver/history/remaining shares; terminal mass/fate; actual R | manufacturing equivalents/separate physical ledger/same-life disposal kg | ghg-product-2011 |
| calc_building | building | A_service_m2year = sum(area_m2 × elapsed_seconds / seconds_per_supplier_year) for disjoint declared welfare/support zones and periods including attributable readiness. Area and elapsed duration are finite nonnegative; seconds_per_supplier_year is a finite positive supplier-declared time convention. Supplier reference R_m2year must be finite positive in the same area-time dimension and cover declared building manufacture, maintenance and end-of-life amortized over an evidenced whole-life service denominator. Scaling = A_service_m2year / R_m2year; then normalize the service quantity by N once. Do not charge the full building manufacture in every year. A supplier referenced to one building, one year or another dimension requires a separately evidenced area/lifetime bridge before use. Record and remove supplier-contained utilities already metered elsewhere. | cp_facility; zone area; timestamps; seconds_per_supplier_year; R_m2year; whole-life area-time denominator | m2 year per reference flow; dimensionless supplier scaling | ghg-product-2011 |
| calc_r134a | r134a_input; r134a_air | Use a single closed boundary and period for storage S and installed charge C, all in kg. E_R134a = S_open + C_open + P_new + T_in - S_close - C_close - O_return - O_export - O_other - D_inside. P_new is externally procured free refrigerant; T_in is other external inflow including charge arriving in equipment. External outputs O_return, O_export and O_other are mutually exclusive dispatch categories; recovery/export is counted once. D_inside is verified destruction/transformation inside this boundary only; externally destroyed exported gas remains one external output, not a second D_inside deduction. Top-up from storage into equipment and recovery from equipment to retained storage are internal transfers: neither is P_new nor an external output. New installation charge remains in C_close; recovered gas retained on site remains in S_close. Record installation, replacement and decommissioning with the same terms. All masses are finite nonnegative; missing terms, a negative residual or any unexplained residual require review, never clamp to zero or infer leakage from top-ups alone. Only a reconciled, corroborated atmospheric release is assigned once to declared beneficiaries and divided by N. For the separate r134a_input upstream quantity, use an external-origin batch consumption bridge: B_ext_used_kg = B_ext_open_kg + P_new_kg - B_ext_close_kg - U_return_kg - U_transfer_out_kg. B_ext_open/B_ext_close are unused externally supplied batch stock available for future withdrawal, separately identified from internally recovered refrigerant. U_return and U_transfer_out are disjoint unused returns/external transfers, not amounts already subtracted in B_ext_close. Internal recovery and recharging create no new purchase and never enter P_new. Reconcile batch IDs and stock movements with the physical S+C ledger, but do not substitute this consumption bridge for that release balance. Assign only the resulting current-period externally supplied consumption, including its attributable losses, to beneficiaries of the same system and period, then divide by N once; purchased stock still on hand belongs to future consumption, not the current welfare-service cohort. Missing, negative or unexplained batch residuals require review. If an initial-charge manufacture burden is already in an equipment/building supplier inventory, exclude that overlapping upstream burden from this input while retaining the complete physical batch and S+C quantity ledger; any separately modelled initial-charge manufacture follows the evidenced capital-life allocation once. | cp_cooling; S_open; C_open; P_new; T_in; S_close; C_close; disjoint external outputs; D_inside; asset and maintenance ledger  B_ext_open_kg; P_new_kg; B_ext_close_kg; U_return_kg; U_transfer_out_kg; | separate externally supplied consumed kg and verified atmospheric-release kg per reference flow | ghg-product-2011; epa-fugitive-2020 |
| calc_carriers | natural_gas | For each fuel consumed_kg = unused_open_kg + external_receipts_kg - unused_close_kg - disjoint_unused_returns_or_transfers_kg, including all unused storage/use-system stock; internal filling is not purchase. Liquid kg = measured_L × same_state_density_kg_per_L; gas kg = volume_m3_at_reported_state × density_kg_per_m3_at_same_state. Retain actual/standard reported-volume T/absolute P/composition/moisture and density evidence rather than mixing standard and actual quantities. For energy measurement kg = measured_MJ / matching_NCV_MJ_per_kg with finite positive NCV on the matching net-calorific/moisture basis; routes are exclusive. Density is finite positive, no default NCV/efficiency; apply quantity-state controls to actual consumption. Use net fuel consumption for supply only. Reconcile actual combustion separately under calc_combustion. | cp_facility; stocks; liquid/gas state; volume/density; measured energy/NCV | fuel kg per reference flow | ghg-product-2011 |
| calc_combustion | combustion_co2 | For each on-site gas use, reconcile each fuel and period separately before allocation. On a common mass basis, consumed_kg = burned_kg + noncombustion_loss_kg. Keep the full net consumption in fuel supply burdens. Use measured burner or engine input without a second deduction, or derive burned_kg by subtracting verified disjoint pre-combustion losses from net consumption. Reconcile transfers and reusable returns in stock first. Track leaks, spills and venting once by actual species and destination, separating recovery, treatment and release. Require finite nonnegative terms. Flag missing evidence or imbalance for review without assuming zero losses or inferring combustion from an unexplained residual. For both carbon and factor routes set m_fuel_kg = burned_kg and use only the corresponding burned energy for E_fuel_MJ. Use one evidenced route per fuel. Carbon route: for a fuel measured as energy, m_fuel_kg = E_fuel_MJ / NCV_MJ_per_kg on the matching net-calorific and moisture basis; for measured burned mass use it directly. m_CO2_kg = m_fuel_kg × c_fossil_C_kg_per_kg × oxidation_fraction × (molar_mass_CO2 / molar_mass_C). Alternatively use a verified applicable EF_kgCO2_per_MJ × E_fuel_MJ or EF_kgCO2_per_kg × m_fuel_kg with matching native basis. Do not add alternative routes. Fuel amounts/factors are finite nonnegative; NCV and molar masses finite positive, with both molar masses in the same mass-per-mole unit; fossil-carbon and oxidation fractions lie between zero and one. Retain composition/factor provenance, technology, geography/year, capture boundary and uncertainty; no default carbon fraction or factor is supplied. For the carbon route, formed CO2 minus verified captured/exported or retained CO2 gives atmospheric release; a net-release factor already including capture must not be reduced again. Capture destinations and any negative or unexplained balance require reconciliation. Keep biogenic CO2 separate and avoid upstream supplier combustion duplication. Allocate the actual own-combustion kg pool and divide by N once. | cp_facility; net consumption; pre-combustion losses and destinations; burned mass or corresponding energy; NCV; fossil carbon; oxidation; molar masses or applicable factor | fossil CO2 kg per reference flow | ghg-product-2011 |
| calc_energy | electricity | Measured matching AC MJ=kWh×3.6. For the laptop consumed_ACeq_MJ=B_ACeq_open_MJ+actual_AC_charging_MJ-B_ACeq_close_MJ-disjoint_external_energy_transfers_MJ. B_ACeq is an unused-energy upstream AC-equivalent ledger carrying actual batch losses, not relabelled DC MJ; DC-state/actual charging-loss conversion needs evidence, no default efficiency. Retain future unused charge and review negative/unknown residual. If charging is in the total meter, for the same raw state/boundary/period facility-service MJ=total-meter MJ-included laptop-charging MJ+laptop-consumed ACeq MJ. Other loads/device energy are disjoint, not added again, before all-user attribution/sole/N. Devices without batteries use their actual architecture, not battery fields. | cp_facility; actual meters; ACeq stocks; actual charging-loss/DC bridge; all-user scope | actual consumed MJ per reference flow | ghg-product-2011 |
| calc_supplier | assessment; voice; storage; transport; all actual supplier components | Actual finite positive R_native must match native unit AND function/stage, need-quality/extent-duration/channel-capacity/covered lifecycle. Assessment counts, call minutes, vehicle/passenger-km and service units are not equivalent by similar dimension. Cohort path: supplier vector×A_native/R_native then /N once; already per-reference path: vector×I_native/R_native without another /N; exclusive. Transport native quantities use actual same-leg d_km×real passenger/vehicle count or measured hours/responsibility, preserving empty-return/wait without occupancy defaults. Full purchased versus repeated own stages and native asset-service versus lifecycle expansion are exclusive. | cp_services; cp_services_digital; cp_services_support; cp_episode; cp_assets; cp_assets_digital; cp_assets_support; actual native R/function/stages | semantic/native supplier multiplier | ghg-product-2011 |
| calc_digital | storage | Inventory GB h = sum((bytes_k / 1000000000) × elapsed_seconds_k / 3600). Split at every change of stored bytes, configuration or responsibility. Require finite nonnegative bytes and elapsed time. Match logical or physical storage, compression, metadata and replication to the supplier boundary. Count bundled replicas once. Keep bounded retention beyond completion and actual deletion evidence. Never infer bytes from service counts. Inventory uses decimal GB (1 GB = 1000000000 bytes). For each supplier, reconstruct the same segments from original bytes using its evidenced positive bytes per native unit (1 GiB = 1073741824 bytes) and matching time basis. Divide only native demand by the matching finite positive native reference R. Never label GiB as GB or sum both representations. Attribute once and divide only cohort quantities by N once. | cp_services_digital; byte/time intervals; convention; replica/retention; R | GB h per reference flow/supplier multiplier | ghg-product-2011 |
| calc_voice | voice | Minutes=sum(unique_actual_connected_seconds)/60. A group call on one carrier is not multiplied by persons; count distinct actual carrier legs once within supplier scope. Use finite nonnegative seconds/finite positive matching R_min, actual beneficiary attribution then native q/R/sole/N; already per-reference quantities are not divided again. Minutes do not imply device energy/video bytes/financial outcome. | cp_services_digital; actual carrier/seconds; native R | min per reference flow/supplier multiplier | ghg-product-2011 |
| calc_waste | paper_waste; wastewater; all actual added waste rows | Physical waste net_kg=gross_kg-tare_kg on matching material/moisture/contamination/fate basis. Close joint-goods physical fates first and use only evidenced attributed service-burden quantities with actual treatment R, not full goods outputs/allocated burdens as one physical balance. Wastewater m3=sum(actual_flow_m3_per_s×elapsed_seconds) or measured volume×cycles, exclusive with quality and not assumed water supply. Confidential destruction/full waste treatment excludes repeated own resources/releases. Durable-asset current physical retirement has a separate ledger; split lifecycle uses calc_assets same-share terminal-mass bridge, not full current retirement/N. | cp_waste; cp_goods; cp_goods_waste; cp_assets; cp_assets_digital; cp_assets_support; net weights; actual flow/time; fate; native R | native attributed treatment quantities per reference flow/separate physical fates | ghg-product-2011 |

Operational equations are authored foreground controls, not welfare industry resource rates, approval probabilities or policy indicators. EPA equipment capacity means nominal proper full charge, not assumed actual installed C without measurement/evidenced uncertainty bridge. No purchased-gas shortcut/default leakage/GWP is adopted.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | welfare_output | Cover both functions with actual eligibility versus household-budget strata; public ownership is not function, and scheme administration/financial/accounting/legal neighbors remain distinct. | un-cpc-2025; cp_episode |
| dq_delivery | welfare_output | Actual qualified completed extent/quality/channel/bounded duration; approved/refused assessments count by delivery, pending/documents/failure/preparation/follow-up retained; money/improvement creates no N/credit. | cp_episode; un-cpc-2025 |
| dq_physical | materials/goods/assets | All-site unused stock/gross issue/net consumption/returns and physical goods distinct from burden allocation; borrowed history/remaining/same-life end-of-life conserved. | cp_materials; cp_goods; cp_goods_waste; cp_assets; cp_assets_digital; cp_assets_support; cp_waste |
| dq_native | all suppliers/support | Evidence positive actual R/unit/function/scope, each device architecture/charge state, all-user preparation/vacancy, quantity-state/single normalization. | cp_services; cp_services_digital; cp_services_support; cp_facility; cp_cooling |
| dq_disclosure | applied dataset | Restrict sensitive household/income/eligibility/case evidence; add every omitted actual row, unverified identities/missing applicable quantities reviewed not zero, without financial/entitlement/legal authority. | cp_episode; ghg-product-2011 |

## 9. Validation Rules

Require one welfare_output and finite positive N of actual matching completed function/household-person/extent/quality/channel/duration. Audit BOTH welfare eligibility and household-budget category coverage while keeping applied strata separate. Public ownership, income documentation or financial vocabulary do not themselves classify scheme administration, accounting or financial advice. Verify actual front-line versus 913 administration and other financial/legal/clinical/accommodation/social functions. Approved/refused completed assessments can both qualify; pending/documents/interviews/group or family members are not automatically full cases, and budget counselling is not an eligibility decision. Retain preparation/rework/no-show/failure/cancellation/pending/closed readiness and bounded follow-up without money/approval/income-success denominators, credits or resource deletion.

Keep cash/benefit/face-value rights and redemption in financial records separate from actual physical goods and transaction-support services. Actual distribution G is not the deducted unused-transfer term and discard loss is not an unused return; verify actual native stock/gross issues/unused internal returns/closing stock and disjoint WIP, actual transformation/moisture/added-material bridge and physical releases/handover/loss fates. Do not repeat an internal return already in closing or charge all future stock/WIP to current N; effective handover and retained custody are not the same closing stock. Preserve the raw whole-custody physical ledger separately from the service-burden derivative; physical G is not multiplied by burden shares, its labelled G/N is not another welfare unit or a claimed balance against allocated input derivatives. Match actual good/service supplier quantity/R/stages without monetary-to-kg conversion or repeating complete modules/components.

Verify native R/unit/function/quality/capacity/period/covered stages, only unassigned B receiving one all-user share, attributed cohort sole/N and already-per-reference/already-scaled states without repeated division/scaling. Full/split, own/purchased and asset native-service/lifetime-expansion routes are exclusive. Preserve all-owner device history/remaining shares, same manufacture share times supported terminal dry-net composition/fate and independent current physical retirement, including zero-use evidenced responsibility without invented life/mass. Check own-device architecture, actual AC/DC/charging-loss/storage and meter overlap, building area-time/all-user closure, transport load/empty-return/wait, same-state fuel/NCV/carbon/capture and full S+C refrigerant release versus external unused-batch consumption. Negative/unexplained residuals need review, not clamping. Every actual omitted atomic resource/waste/release and unverified identity/applicable missing quantity must be added or disclosed. Environmental conformance is not entitlement, financial, legal, clinical or scientific approval. Sources: `un-cpc-2025`; `ghg-product-2011`; `epa-fugitive-2020`.

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Welfare-service LCA with homogeneous actual eligibility-case or household-budget function, household-person extent, need-quality, channel and bounded duration. |
| allowed_use | Actual completed-delivery/support responsibility, all-user stocks/physical fates and separate financial ledgers, native supplier/lifecycle evidence. |
| excluded_use | Benefit entitlement/financial/legal/clinical decisions; rankings from unmatched approval rates/aid values/counselling averages; assumed income or avoided-poverty/emissions credit, zero pending/remote resources or a fixed office/food basket. |
| required_metadata | All reference qualifiers and actual function/remit/criteria/needs/quality/N completion strata, pending-preparation-follow-up/household-person-provider scope, financial versus physical stocks/WIP/fates/burdens, native R/stages/quantity-scaled state/asset history and terminal shares. |
| required_quality_disclosure | Function/jurisdiction/criteria/delivery uncertainty, sensitive-access limits, missing actual resources/transfer responsibility/stock-WIP/asset-terminal evidence, native supplier scope and unverified identities. |
| update_trigger | Changes to actual service function/remit/criteria/needs/quality/extent/channel/duration/follow-up, transfer/goods responsibility or custody, supplier/device/facility/transport/stock/lifecycle evidence. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, PDF 390–392, 410–413, 497–498, 506, 508–512; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Whole 93530 eligibility determination connected with aid/rent supplements/food stamps AND household budget counselling, express public-administration 913 exclusion and functional financial/legal/accounting/tax/clinical/accommodation/social neighbors. No actual jurisdiction eligibility, income/benefit/approval/resource/success numbers adopted. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), printed 28–29, 36, 42, 62–63; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General functional-unit/lifecycle/data/physical allocation. Case, transfer-stock/WIP, same-lifetime terminal, native-R and quantity-state equations are authored foreground controls, not welfare intensity or policy/financial advice. |
| epa-fugitive-2020 | official_guidance | US EPA, Fugitive Emissions Guidance(December 2020), PDF 11–12, 15; https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | Stored/acquired/disbursed refrigerant and nominal-capacity balance context; actual-installed/external-origin unused-batch controls separately authored without purchased-gas shortcuts or default leakage/GWP. |
