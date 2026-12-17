---
pcr_id: pcr.community-social-and-personal-services.services-of-membership-organizations.services-furnished-by-professional-organizations
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Services furnished by professional organizations

## 1. Scope and Applicability

This PCR covers representation, negotiation, information dissemination and related membership services supplied by organizations whose members share scholarly disciplines or professional practices, including technical fields. It applies across disciplines, professional bodies, learned societies, countries, organizational sizes and brands. Determine the actual function: a body that also acts as an employer association or trade union must separate those activities; its name or nonprofit status does not determine the service category (`un-cpc3-95120`).

The category includes professional-interest representation, policy consultation, technical committees, member communication, professional networks and related membership administration. Included benefits are the declared bundle actually supplied, not every product on a society's website. A discount or eligibility for a grant is not a purchased journey, insurance policy, course or laboratory operation. Independently supplied education, accommodation, health/social care, cultural and sporting outputs are outside this category. Separately supplied publishing, conferences, certification, commercial advice and third-party public relations are distinct outputs: allocate their joint resources rather than automatically loading their entire production into the membership bundle. Bundled professional information and networking remain in scope; actual constituent supplies are included once. The Royal Society of Chemistry illustrates varied membership benefits and classes, not a universal bill of materials or a restriction to chemistry (`rsc-benefits`; `rsc-classes`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.services-of-membership-organizations.services-furnished-by-professional-organizations |
| classification_refs | CPC 3.0: 9 Community, social and personal services → 95 Services of membership organizations → 951 Services furnished by business, employers and professional organizations → 9512 Services furnished by professional organizations → 95120 Services furnished by professional organizations; mapping acceptance remains separate. |
| covered_products | Professional and scholarly membership representation, negotiation, information dissemination and comparable collective professional-interest services across disciplines and delivery channels. |
| excluded_products | Employer/business representation; employee work-situation trade-union services; political/religious organizations; independent education, accommodation, health/social care, cultural/sporting services; distinct publishing, certification, consulting and event outputs. |
| representative_product | One year of one declared class of professional membership entitlement, including its specified collective representation and information/networking bundle. |
| production_route | Membership eligibility and enrolment → continuing member entitlement, representation/negotiation and knowledge/network services → records, renewal/closure and responsibility-assigned retention/waste tails. |
| market_state | Delivered membership entitlement with its stated service availability, not dues revenue, lobbying success, credentials earned, employment obtained or a guaranteed change in public policy. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply a declared professional membership bundle, including the stated representation, negotiation and information/networking responsibilities. |
| How much | 1 Item(s), where one item is one full membership-entitlement year of one declared class. N is the positive finite sum of eligible active entitlement-day fractions in the annual study period. |
| How well | Declare discipline, class, individual/institutional account basis, membership eligibility, rights, actual availability and included benefit scope, territory and delivery channels; access is distinct from actual attendance or guaranteed professional outcomes. |
| How long or cycle | One declared annual period, with its actual calendar day count Y; partial memberships contribute active days / Y. Include assigned preparation, closure and retention tails without adding another output year. |
| reference_flow_link | membership_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Professional membership entitlement-year |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | professional discipline/function; organization and territorial scope; membership class and eligibility; individual or institutional account definition; included representation/negotiation/information/networking benefits and service availability; annual dates and actual Y; active entitlement counting/exclusion rules; N and partial-year treatment; free/life/student membership treatment; chapter/federation consolidation; delivery channels; allocated public-interest work and separately supplied outputs; travel and endpoint responsibility; supplier boundaries; geographic/year scope; capital, stock and retention conventions |

Declare every qualifier in the data package. Keep classes with different entitlements separate until an explicit composition model is disclosed; institutional accounts and individuals have no automatic equivalence. A fully entitled life/free member counts by active entitlement time rather than payment. Multiple chapter enrolments, renewals, database duplicates and lapsed/cancelled access do not create extra years. Activity counts, employee hours and income do not replace N. Member-years express availability of the declared collective service, not consumption of an identical number of meetings. Entitlement withheld or not delivered contributes no delivered days; incurred failed enrolment/readiness burdens remain assigned to the responsible service cohort. A bounded identity search has not verified a matching service flow; the human-readable reference and count dimension do not establish a Tiangong service identity.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| entitlement_basis | membership_output | Number of items | Item(s) | Use cp_membership; N = sum of nonduplicated active entitlement days / Y in the same class and annual period; N > 0. One reference flow is one full entitlement-year. |
| period_alignment | all inventory rows | Native property | Native unit | Collect one aligned period and responsibility-assigned tails; allocate quantities to the membership stratum before dividing by N. Every card and collection aggregation uses per reference flow. |
| energy_conversion | electricity | Net calorific value | MJ | Use this flow only for the Chinese (CN) grid consumption mix of alternating current delivered below 1 kV to the user. Split supplies by meter and route. Convert attributed AC kWh to MJ once using 1 kWh = 3.6 MJ. |
| stock_consumption | natural_gas | Mass or energy | kg or MJ | Gas consumed supply, including loss responsibility, = opening usable gas + external gas receipts - closing usable gas - disjoint external gas returns/transfers; internal movements cancel. Supply consumption is not gas burned; separate actual leakage, venting and other non-combustion fates under calc_combustion. Purchases alone are not consumption; volume needs actual state and supplier calorific value. Refrigerant is excluded from this generic usable-stock formula and uses its external-origin unused-batch supply and independent closed physical release balance in calc_refrigerant. |
| paper_consumption | copy_paper | Mass | kg | For paper, all external raw-paper receipts include donated paper and unused paper returned from outside. Deduct only unused raw-paper closing stock and disjoint unused raw-paper external returns/transfers; internal moves cancel. Distributed printed documents, rejects and losses are consumed paper, not unused transfers. Reconcile embodied paper in opening/closing work-in-progress and finished documents by service cohort; carry forward future-cohort burden and count delivery/disposal tails once under calc_paper. |
| quality_identity | membership_output | Declared service attributes | Item(s) | Equal member-years, dues or staff time do not establish equivalent professional scope, rights or quality. Do not convert money into a physical service/material flow. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Accepted membership eligibility/class, annual entitlement roster, professional remit and opening resource/asset/retention stocks. Members' pre-existing qualifications and professional practice are context. |
| starting_condition_role | Start of responsibility for providing the stated professional membership bundle; no manufactured human expertise or assumed policy outcome. |
| product_classification_scope | Professional/scholarly-interest organization service across disciplines and organizations, with actual functional separation from employer and trade-union roles. |
| recursive_input_rule | Chapter/federation or outsourced same-category contributions have one responsibility and native supplier boundary; consolidate internal transfers and avoid adding both the complete supplied service and its component inventories. |
| upstream_dataset_requirement | Actual utilities, physical communications, ICT, travel, professional service suppliers, facilities and equipment supply/maintenance/end-of-life, plus delivered documents' disposal and retained-record tails, each represented once. |
| disclosure | Bundle and separate outputs; free/life/classes; collective and public-benefit attribution; shared/federated boundaries; home and supplier endpoints; inventory gaps/proxies; asset life and stock treatment; travel, retention and waste assumptions. |

Include enrolment, governance, negotiation/consultation, professional committees, information preparation/dissemination and networking that form the declared membership bundle. Collective work may benefit non-members incidentally: retain its burden in the responsible bundle without an invented beneficiary denominator or avoided-impact credit. Separately commissioned public-interest work, grants and commercial products have documented disjoint activity ledgers. Grant payments and dues are financial transfers; actual grant administration belongs to the service, while funded laboratory/travel activity belongs only where this organization actually supplies it under the declared responsibility.

Map actual offices, chapters, homeworking endpoints, printing/delivery, meeting venues, cloud hosts, network services and travel. Exclude unrelated private consumption and members' subsequent professional work. Employee commuting, member access travel, capital manufacture and retention are explicit boundary choices in the data package; this PCR requires responsibility-assigned facilities/equipment and service travel and disclosure of access/commuting extensions. Necessary bundled meeting travel/endpoints are measured where within the chosen supplied-access responsibility; absence of data is not zero. No remote-versus-physical substitution or avoided-trip credit is assumed.

Purchased complete venue/cloud/transport/print services and their corresponding component energy/material inventories are alternative representations for the same contribution. Reconcile coverage before adding own components. Add distinct atomic cards for every actual additional fuel, cleaning chemical, toner, refrigerant, material, supplier service, waste and elementary emission. Conditional cards require actual occurrence or documented absence, not a generic zero default. No numerical intensity range is imposed without representative evidence. Capital supply already embedded in a complete purchased service is not charged again as an own asset. Initial refrigerant charge embodied in equipment manufacture and later maintenance additions are reconciled separately; charge retention is not a direct air emission. GHG Product Standard provides service reference, process-map and allocation architecture; the operational choices here are this PCR's disclosed adaptation, not a claim of full environmental-impact compliance with a carbon standard (`ghg-product-2011`).

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_professional_function | whole category | Determine professional/scholarly interest by actual function and retain representation, negotiation and information duties across disciplines. | un-cpc3-95120 |
| b_bundle | service boundary | Specify rights, optional use and distinct outputs; eligibility/discount is not evidence of supplying the discounted product. | rsc-benefits; rsc-classes |
| b_disjoint_supply | all processes | Preserve responsibility-assigned supplier, office, travel, equipment and tail boundaries once with disclosed exclusions. | ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_membership | Enrolment, governance and delivered professional entitlement | required | Every supplied bundle, including collective duties | Final service output and membership ledger | 1 Item(s) |
| p_support | Premises, utilities, equipment and downstream waste | conditional | Actual own/shared/supplier support allocated to the bundle | Disjoint support contribution | 1 Item(s) |
| p_information | Professional information and digital networks | conditional | Actual paper/digital communication and retained records | Disjoint dissemination contribution | 1 Item(s) |
| p_representation | Professional representation and network participation travel | conditional | Actual service-owned consultation/committee/network trips | Disjoint travel contribution | 1 Item(s) |

Each card is a single concrete candidate exchange. Confirm actual occurrence, specification and native supplier coverage before use. The reference-output card is the sole final output; process map contributions are not extra member-years.

### Process: Enrolment, governance and delivered professional entitlement (`p_membership`)

#### Inputs

##### Product flows

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Professional membership entitlement-year (`membership_output`)

This PCR authors one full declared-class entitlement-year as its reporting reference; reference amount is 1 Item(s). UNSD supports category scope, not this annual denominator. The GHG method source supports defining service magnitude and duration; it does not prescribe this PCR's one-entitlement-year or N/Y convention.

- Selected flow: Professional membership entitlement-year
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: fixed_value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_membership`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows


### Process: Premises, utilities, equipment and downstream waste (`p_support`)

#### Inputs

##### Product flows

###### Alternating current (`electricity`)

Only metered Chinese (CN) grid consumption mix delivered to users below 1 kV qualifies. Verify location, voltage, period, supply mix and the provider boundary. For other regions, voltage levels or dedicated supplies, use a separately matched flow and provider. Model self-generation from actual inputs and releases once. Do not add generation or network losses a second time when the delivered supply includes them. Leave unmatched supplies unresolved and retain their measured quantities.

- Selected flow: Alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Actual disjoint attributable native quantity for the declared period / N; cp_utilities.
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
- Amount rule: Actual disjoint attributable native quantity for the declared period / N; cp_utilities.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ghg-product-2011`

###### Tap water (`tap_water`)

Actual treated at-plant tap-water supply, not the user-meter quantity. Reconcile source-specific factory output, all users' deliveries, network imports/exports, losses and opening/closing stock on compatible units/states before attributing plant demand under calc_water. Measured delivered volume needs actual compatible density to obtain mass; that unit bridge is not a distribution yield. Missing network/source evidence leaves plant demand incomplete, not equal to metered delivery. Model uncovered distribution once as its separate service, or use a matching complete delivered-water service without duplicating plant/distribution components.

- Selected flow: Tap water `3a8411b6-e476-4f98-9d77-0d492661a07f`
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint attributable native quantity for the declared period / N; cp_utilities.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ghg-product-2011`

###### Potable tap-water distribution service (`water_distribution`)

Only the actual plant-to-user distribution stages not already covered by complete supply. Record delivered-volume reference, pumping/network/capital coverage and loss conventions; reconcile factory water production and distribution together without charging the same production/loss resource twice. The actual positive native R and all-user attribution require evidence; no default delivery yield or distribution intensity.

- Selected flow: Potable tap-water distribution service
- Flow property / unit: Delivered water volume / m3
- Amount rule: Actual disjoint attributable native quantity for the declared period / N; cp_utilities.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ghg-product-2011`

###### Natural gas, pipeline quality (`natural_gas`)

Actual upstream pipeline-gas supply consumed within the responsibility boundary, including gas lost through leakage/venting and other non-combustion use; keep the supply burden. This stock-derived supply quantity is not automatically the amount burned. Reconcile actual burner use separately with losses and other fates; state/NCV/unit bridges need actual evidence. Record actual unburned atmospheric species separately; unknown quantities/composition/fate leave the inventory incomplete, never all burned or zero leakage by default.

- Selected flow: Natural gas, pipeline quality
- Flow property / unit: Net calorific value / MJ
- Amount rule: Actual disjoint attributable native quantity for the declared period / N; cp_stock.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: `ghg-product-2011`

###### 1,1,1,2-Tetrafluoroethane (R134a), supply (`refrigerant_input`)

Only equipment actually using R134a. Upstream supply follows external-origin unused-batch receipts/stocks and unused external returns; internally recovered material neither creates nor subtracts external procurement. Keep that supply ledger independent of the complete free-stock/installed-charge/recovery/export/destruction release balance under calc_refrigerant. Equipment initial charge already covered in asset supply is excluded only from overlapping upstream supply, not from physical charge accounting. Other species require separate cards. Separate charged equipment from bulk receipts. Use calc_refrigerant for the lifetime share of initial manufacture. Do not add physical kg to manufacturing equivalents.

- Selected flow: 1,1,1,2-Tetrafluoroethane (R134a), supply
- Flow property / unit: Mass / kg
- Amount rule: Attributed physical bulk supply consumed in the period (kg) / N once, from cp_stock.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: `ghg-product-2011`

###### Portable computer, complete laptop (`laptop_supply`)

Manufacture/maintenance/end-of-life share of the actual configured laptop across all lifetime users; charging electricity separately when not in supplier coverage.

- Selected flow: Portable computer, complete laptop
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual disjoint attributable native quantity for the declared period / N; cp_assets.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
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
- Amount rule: Actual disjoint attributable native quantity for the declared period / N; cp_waste.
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
- Amount rule: Actual disjoint attributable native quantity for the declared period / N; cp_waste.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

###### Sanitary wastewater to sewer (`wastewater`)

Actual site sanitary wastewater routed to sewer, measured at the declared discharge point. Keep site discharge distinct from plant influent, collection leakage/diversion, infiltration, other mixed inputs and network stock changes. Collect each stream's actual volume/state and pollutant-specific concentration/load, with matched species and elemental/compound basis; use calc_wastewater for the collection/plant/native-reference bridge. Site volume is not automatically all delivered water, plant volume or plant mass. Missing composition/collection evidence is incomplete; no assumed 1,000 kg/m3 or duplicate treatment.

- Selected flow: Sanitary wastewater to sewer
- Flow property / unit: Volume / m3
- Amount rule: Actual disjoint attributable native quantity for the declared period / N; cp_waste.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

##### Elementary flows

###### Methane, fossil, unburned, to air (`unburned_methane_air`)

Conditional on actual fossil methane released unburned from responsible gas leakage/venting or other evidenced non-combustion release. Record actual species mass from measurement or compatible released-gas mass and composition. This is not automatically the whole gas loss or a combustion CO2 equivalent; add other actual species separately. Missing release/composition evidence is incomplete, not zero.

- Selected flow: Methane, fossil, unburned, to air
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint attributable native quantity for the declared responsibility / N; cp_emissions.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_emissions`
- Sources: `ghg-product-2011`

###### Carbon dioxide, fossil, to air (`fossil_co2`)

Only actual own combustion of the evidenced gas quantity burned creates this combustion CO2 contribution. Gas supply consumption includes losses and is not the combustion quantity. Reconcile leaks, venting and other non-combustion fates separately; unburned methane and each other actually released species are separate elementary rows, not combustion CO2.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint attributable native quantity for the declared period / N; cp_emissions.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_emissions`
- Sources: `ghg-product-2011`

###### 1,1,1,2-Tetrafluoroethane (R134a), to air (`r134a_air`)

Only actual R134a loss reconciled across equipment charges, additions, recovered refrigerant and closing charge; top-up alone is not automatically leakage.

- Selected flow: 1,1,1,2-Tetrafluoroethane (R134a), to air
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint attributable native quantity for the declared period / N; cp_emissions.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_emissions`
- Sources: `ghg-product-2011`

### Process: Professional information and digital networks (`p_information`)

#### Inputs

##### Product flows

###### Uncoated copy paper (`copy_paper`)

Only actual paper consumption for bundle information/administration. Include all external raw-paper receipts regardless of purchase or donation; deduct only unused raw-paper returns/transfers and closing unused stock. Paper embodied in distributed documents and rejects/losses remains consumed; reconcile work-in-progress/finished-document carryover by cohort under calc_paper. Separate ink, envelopes and external complete printing when used.

- Selected flow: Uncoated copy paper
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint attributable native quantity for the declared period / N; cp_stock_information.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_stock_information`
- Sources: `ghg-product-2011`

###### Cloud virtual-machine computing service (`cloud_compute`)

Actual specified vCPU allocation and usage, region and provider coverage; not a generic hour interchangeable across hardware configurations.

- Selected flow: Cloud virtual-machine computing service
- Flow property / unit: Computing time / vCPU-hour
- Amount rule: Actual disjoint attributable native quantity for the declared period / N; cp_digital.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: `ghg-product-2011`

###### Internet data transmission service (`network_data`)

Actual membership communication traffic; declare decimal GB and provider coverage, including endpoint and storage gaps separately.

- Selected flow: Internet data transmission service
- Flow property / unit: Data quantity / GB
- Amount rule: Disjoint attributable inventory transmission decimal GB / N, with raw transmitted bytes divided by 1,000,000,000 exactly once or already converted decimal GB used directly. Already per-reference GB is not divided by N again; supplier-native unit conversion is only for supplier expansion and does not redefine the inventory GB; cp_digital.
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

### Process: Professional representation and network participation travel (`p_representation`)

#### Inputs

##### Product flows

###### Passenger air transport, economy class (`air_travel`)

Actual service-owned economy trips; record route, distance convention, cabin and purpose; other cabins have separate cards.

- Selected flow: Passenger air transport, economy class
- Flow property / unit: Passenger transport / passenger-km
- Amount rule: Actual disjoint attributable native quantity for the declared period / N; cp_travel.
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
- Amount rule: Actual disjoint attributable native quantity for the declared period / N; cp_travel.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`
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
| a_separate | bundle and distinct outputs | First trace direct resources and subdivide membership, publishing, training, certification, conferences, consulting and funded projects by actual supplied function. Separate employer/trade-union duties even within one legal organization. | un-cpc3-95120; ghg-product-2011 |
| a_driver | shared resources | Use causal meter/workload/room-area-time/staff-task-time shares for each resource; choose a driver demonstrated to explain that resource. Across every co-user and output, shares sum to one. Include failed work, idle readiness and free/life membership; do not erase them through billed hours. | ghg-product-2011 |
| a_class | class and federation | Trace direct class benefits first; allocate inseparable collective representation over entitlement exposure only when that reasonably explains supply. Unequal class rights require distinct ledgers or evidenced weighting, never dues-derived physical equivalence. Federation and chapter ledgers reconcile the same task once. | rsc-classes; ghg-product-2011 |
| a_fallback | unresolved common processes | If causal/physical allocation cannot be supported, disclose a justified other relationship, including net service-revenue allocation only for the residual shared burden. Exclude pass-through grants/taxes/donations unrelated to supplied outputs; test an alternative driver. Money remains an allocation key, not an exchange UUID or service denominator. | ghg-product-2011 |
| a_assets | facilities and equipment | For each configured asset use period use / positive total lifetime use on one consistent driver, then service share; include all users, idle periods and end-of-life. Record accumulated shares, remaining fraction and revised lifetime. Never charge full manufacture every year; cumulative disjoint shares cannot exceed one and the closed asset ledger reconciles to one. Building allocation uses consistent lifetime area-time, not an assumed generic life. | ghg-product-2011 |

This is an attributional service inventory. Representation, negotiating outcomes, volunteer time, prestige and access to member discounts create no automatic material co-product, avoided-travel credit or negative emission. Volunteer work is captured in the resource/task ledger where it drives actual service resources, not invented human metabolic or wage flows. No source establishes a universal resource intensity or class weight.

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_membership | p_membership | Delivered entitlement | membership register | anonymous account key; class; rights; active from/to; suspension; overlap; Y; chapter links | Reconcile accepted rights with active service access and deduplicate enrolments; clip days to the annual interval | Item(s); day | Each change and annual close | Complete declared annual interval | All included chapters/accounts of one class | per reference flow | Reconciled roster, rights catalogue and privacy-safe change/closure logs |
| cp_utilities | p_support | Electricity, heat, at-plant water and distribution | meter/supplier/source-network balance | separate resource; meter/date/readings/native units; voltage/heat state; each source factory output and density/state; all-user deliveries; network imports/exports; losses; opening/closing network stock; source-to-user contribution/allocation; actual distribution stages and positive R AC meter ID, location, voltage, supply route, grid mix, provider coverage and disjoint kWh by source | Reconcile each resource separately. Close source/network water balance on compatible units/state, all users and the same period before attributing plant demand; separately bridge measured volume/mass and native references. No undocumented density/yield or user-delivery=factory-output assumption; preserve distinct complete-delivery versus plant/distribution coverage Reconcile grid imports, dedicated purchases and onsite generation separately with meter and contract evidence. Apply the CN grid identity only to the matching below-1 kV user supply. | kWh; MJ; kg; m3 | Monthly and period close | Same annual interval and matched supply-network balance; tails separate | All responsible offices/endpoints/venues plus every user/source/outlet of the relevant shared network balance | per reference flow | Meter/source/operator balance, density/state, all-user/source attribution, native R/stage and missing-data evidence |
| cp_stock | p_support | natural_gas; refrigerant_input | physical stock ledger | Species and unit, gas state and calorific value, opening and closing stocks, external receipts and unused returns or transfers, equipment charge, unused external-origin refrigerant batches and separate recovered stocks. Initial fill by asset and original batch, uncovered manufacture stages, use by cohort, lifetime use and prior shares. | Reconcile gas consumption and emissions separately. Use the dedicated external-origin refrigerant supply and physical release ledgers. Cancel internal transfers and exclude recovered material from unused external stocks. Use only applicable fields for p_support. Link shared records by source ID and count each quantity once across processes. Keep physical fills separate from the lifetime manufacturing shares in calc_refrigerant. | kg; MJ | Receipt/use and period close | Same annual interval | Responsible store, office and equipment | per reference flow | Stock counts, supplier specification, reconciliation and missing-data flags |
| cp_stock_information | p_information | copy_paper | physical stock ledger | Raw paper grade and unit, opening and closing unused stocks, external receipts including donations and unused returns, disjoint unused returns and transfers, embodied paper in opening and closing WIP and finished documents, loss, delivery and disposal by cohort | Reconcile receipts, consumption and carryover across raw, unfinished and finished stocks. Cancel internal transfers. Distributed documents never count as unused returns. Use only applicable fields for p_information. Link shared records by source ID and count each quantity once across processes. | kg | Receipt/use and period close | Same annual interval | Responsible store, office and equipment | per reference flow | Stock counts, supplier specification, reconciliation and missing-data flags |
| cp_digital | p_information | Compute and transmission | provider telemetry | workload id; configuration; vCPU-hours; decimal GB; region; dates; storage/endpoint energy; supplier coverage | Export actual usage and coverage from provider; separate storage, compute and transmission; add missing endpoint/retention contributions as atomic rows | vCPU-hour; GB | Monthly/workload | Same annual interval plus assigned retention | Actual supplier regions, chapters and endpoints | per reference flow | Native usage logs, coverage matrix and overlap checks |
| cp_travel | p_representation | Service journeys | trip ledger | purpose; task; date; route; traveller count; mode; cabin; traction; distance convention; supplier coverage | Match tickets and participant/task records; retain actual distances; car, hotel and freight contributions require separate specific cards when actual | passenger-km | Each trip | Aligned annual service tasks including preparation/closure | Service-owned trips and declared necessary access boundary | per reference flow | Tickets, trip purpose, passenger count and route evidence |
| cp_assets | p_support | Laptop and other capital shares | asset lifetime ledger | configured asset; quantity; production scope; purchase date; total lifetime driver; period driver; all users; accumulated share; remaining fraction; maintenance and end-of-life | Inventory actual assets; evidence same-driver positive lifetime; reconcile cumulative allocation; revise remaining allocation when lifetime changes | Item(s); native driver | Annual and replacement | Period plus full asset-life basis | All users of the asset, not just membership | per reference flow | Asset register, lifetime rationale, shared-user ledger and end-of-life evidence |
| cp_waste | p_support | Segregated paper, residual waste and site sanitary wastewater | measured transfer and point-specific collection/load balance | stream and discharge/plant point; actual volume/state/mass; species-specific concentration/unit and elemental/compound basis; date; collection leakage/diversion; infiltration/other mixed inputs; opening/closing stock; native R/function/stages; treatment coverage and causal all-user share | Weigh wastes separately. Meter site wastewater and operator plant inflow independently; close collection volume and each pollutant-load balance. Derive stream load from actual compatible volume times measured concentration with unit conversion; do not assign infiltration to site discharge volume or equate site m3 with plant kg. Establish native quantity/composition and all-user treatment allocation; missing bridge is incomplete, not zero | kg; m3; pollutant-specific concentration/load units | Each transfer/month | Same period and assigned disposal tails | Actual discharge points, all collection contributions and downstream receiving plant | per reference flow | Weigh/collection/treatment records, point/stream volumes and concentrations, load/removal/stock balance, supplier R/coverage and allocation evidence |
| cp_emissions | p_support | Actual burned-gas CO2, unburned gas species and refrigerant loss | measured balance | fuel carbon; actual oxidized fraction; gas use; equipment initial/final charge; additions; recovered/transferred refrigerant; dates ; gas consumed supply versus actual burner mass/energy; leakage/venting/other non-combustion quantities and fate; actual gas composition/species fractions and unit/state basis| Fuel carbon balance or verified combustion model; refrigerant balance across equipment and external transfers; distinguish banked, recovered and released mass ; reconcile supply and actual burned gas separately, preserve losses upstream and measure each actual unburned species without defaulting unknown quantities/composition to zero or full combustion| kg | Refill/event and annual close | Same annual period | Own combustion and controlled equipment only | per reference flow | Fuel analysis/model provenance, service logs, recovery records and reconciled balances |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_entitlement | membership_output | This PCR authors the annual reporting convention: N = sum of unique active entitlement days / Y within one declared class and annual interval. Overlapping renewals/accounts for the same entitlement do not duplicate days. | cp_membership; Y | Positive finite entitlement-years; reference output is 1 Item(s) | |
| calc_normalize | all inventory rows | For each non-reference row, attributable quantity = native period quantity times the documented service/class share; normalized amount = attributable quantity / N. Reference output remains 1 Item(s). Preserve the row numerator unit. | cp_membership; cp_utilities; cp_stock; cp_stock_information; cp_digital; cp_travel; cp_assets; cp_waste; cp_emissions | Native unit per reference flow | ghg-product-2011 |
| calc_kwh | electricity | Metered kWh times 3.6 gives MJ before allocation and normalization; no efficiency multiplier when the supplied electricity dataset already includes that boundary. | cp_utilities | MJ per reference flow | |
| calc_stock | natural_gas | For gas only: opening usable gas + external gas receipts - closing usable gas - disjoint external gas returns/transfers = consumed supply; internal moves cancel. Preserve unused gas and upstream supply responsibility for losses. This S is not actual burned gas; use the independent burner/non-combustion partition in calc_combustion. This generic usable-stock formula does not apply to refrigerant_input: use calc_refrigerant external-origin unused batches for supply and its separate complete physical release balance. Internal recovery is neither a new supply nor a deduction from external supply. | cp_stock | Actual consumed gas kg or MJ before normalization | ghg-product-2011 |
| calc_paper | copy_paper | Raw-paper consumption kg = opening unused raw paper + all external raw-paper receipts, including donated paper and external unused returns - closing unused raw paper - disjoint external returns/transfers of unused raw paper. Internal movements cancel. Distributed printed member documents and rejects/losses stay in consumption. Reconcile a separate embodied-paper WIP/finished-document ledger: transfer the associated existing supply burden from opening carryover to its responsible delivered cohort, and defer closing future-cohort burden without counting it as newly acquired raw paper or deleting the physical withdrawal. Allocate attributable failed printing/losses to the responsible cohort; bridge raw consumption and embodied opening/closing states to each cohort exactly once. Retain unused raw stock and future WIP/finished-document burden for later cohorts. Delivery and document disposal remain with the responsible cohort/tail once; do not deduct distributed documents as unused paper or recount historical supply when drawing opening carryover. Divide the resulting cohort-attributed paper supply by N once. | cp_stock_information; raw-paper ledger; embodied WIP/finished-document ledger; cohort and loss records | kg paper supply attributed per reference flow, with physical stock and interperiod burden reconciliation | |
| calc_tail | cloud_compute, network_data, laptop_supply, waste_paper, waste_residual, wastewater | Assign service-owned preparation, retention and disposal to the initiating cohort once; distinguish current observed use and evidence-based future tail. Keep a continuing tail ledger and revise remaining estimates without recounting historical realized quantities. | cp_digital; cp_assets; cp_waste; cp_membership | Disjoint lifetime and tail contribution per reference flow | ghg-product-2011 |
| calc_combustion | natural_gas; fossil_co2; unburned_methane_air | Supply consumption S = opening usable external gas + external receipts - closing unused gas - disjoint unused external returns/transfers; retain upstream supply for actual leakage, venting and other losses. At one compatible mass/state boundary reconcile actual burned gas B = S - measured leakage - measured venting - other evidenced non-combustion use/fates, without subtracting unused transfers already removed from S. Independent burner metering may establish B and must reconcile the same stock/fate ledger. Convert gas energy to mass with actual compatible NCV only; do not use S energy as burned energy when non-combustion loss exists. Combustion fossil CO2 = B mass times evidenced fossil-carbon kg/kg times actual oxidized fraction times the CO2/C molar-mass ratio. A matched direct measurement or verified applicable combustion factor is an alternative, not an addition. Subtract separately evidenced captured/retained export only if absent from a net-release factor. For actual unburned releases, measure each species directly or use the actual released gas mass times its evidenced species mass fraction with a compatible composition/unit bridge; methane is not all natural gas by default, and do not convert unburned gas carbon into combustion CO2. Add each other actual species/fate as a separate atomic exchange, including incomplete-combustion pollutants where present. Unknown loss, composition or fate means incomplete, never zero loss or all gas burned; negative/unexplained balances require review, not clamping. Quantities are finite nonnegative, divisors positive and fractions within 0–1. Allocate actual upstream supply S, burned-gas emissions and each unburned species once to responsible users/stages, then divide by N once. | cp_stock; cp_emissions; gas stock/burner/leak/vent/fate ledger; actual NCV/carbon/composition/oxidation/molar masses or applicable factor | Separate upstream gas native supply and kg actual combustion CO2/unburned species per reference flow | ghg-product-2011 |
| calc_refrigerant | refrigerant_input; r134a_air | For one closed boundary, release kg = opening free stock + opening installed charge + external free refrigerant receipts + external inflow in equipment - closing free stock - closing installed charge - disjoint external returns/exports/transfers - verified destruction inside the boundary. Recovery to retained stock and recharge are internal movements and cancel. External destruction after export is not a second deduction. Missing terms, a negative or unexplained residual require review, never zero-clamping or automatic top-up leakage. Corroborate actual atmospheric loss before recording it. For upstream supplied R134a use opening unused external-origin batch stock + actual external unused refrigerant receipts (paid, donated or externally supplied reclaimed material) - closing unused external-origin batch stock - disjoint unused external returns/transfers. Internally recovered 1 kg with no external receipts changes neither external supply nor unused external-origin closing stock; keep it in the separate recovered-stock and complete physical charge/release ledger. Equipment initial-charge supply already embedded in the asset inventory is excluded from overlapping upstream supply only; retain its physical charge in the release ledger. Assign each actual supply and release pool to the same beneficiaries/period, then divide by N once. For manufacture only, separate initial fill from operating supply before attribution. Remove initial-fill kg from any bulk total used for operating manufacturing demand. For each asset, including those installed earlier, M_init_eq = uncovered initial kg × u / L. Use only manufacture not embedded in asset supply. Use the same driver for cohort use u (already including its share) and finite positive lifetime use L across all beneficiaries including assigned idle capacity. Keep 0 ≤ u ≤ L and cumulative shares ≤ 1, closing to 1 at retirement with prior shares preserved. Allocate actual operating replacements and handling losses separately. Scale each uncovered manufacturing stage by its own matching supplier reference using M_init_eq or attributed operating kg, normalized by N once. Never charge the full initial manufacture at installation or add the physical kg again. Keep physical stock, installation, transport, release and treatment on their own event boundaries. Missing history or lifetime evidence requires review. | cp_stock; cp_emissions; equipment and external-origin batch ledgers; initial fill and asset use history | separate consumed supply kg and atmospheric release kg per reference flow | ghg-product-2011 |
| calc_supplier | all inventory rows | For every purchased service or background dataset, record its native reference quantity R > 0, native unit, product/configuration, function and covered lifecycle stages, supply boundary, geography and year. Convert the attributable foreground demand into that same native unit with a traceable bridge; required dataset multiples = converted attributable demand / R. If the foreground demand is already per reference flow, do not divide by N again. If period-total demand is used, apply the class share and divide by N exactly once before or after this native-reference scaling, with the same result. A dataset expressed per 100 passenger-km, per 1,000 GB or per specified server-year must retain that R and configuration; do not assume R = 1 or equate GB, storage-GB-month, vCPU-hour and ordinary hour. Record decimal/binary byte conventions, actual time intervals and provider-specific configuration bridges. No bridge means unavailable, not an invented conversion. The cloud-compute and network cards do not cover storage automatically: add a concrete storage service row with its native volume-time basis when records are retained. Require finite R > 0 and finite nonnegative compatible demand; missing R, function/configuration/stage or conversion evidence makes the contribution unavailable/incomplete. | all linked protocols; actual supplier R/unit/function/configuration/stages; traceable conversion | Dimensionless supplier dataset multiples per reference flow | ghg-product-2011 |
| calc_water | tap_water; water_distribution | On compatible measured units/state and one network interval: sum(source factory outputs) + network imports + opening stock = sum(all-user deliveries) + network exports + losses + closing stock; internal circulation cancels. Identify each source contribution and allocate production/loss responsibility across all users/exports, not only the organization. Convert each actual volume to mass only with its compatible actual density; this is not a delivery yield. A single-source proportional model is permitted only with evidenced common loss attribution, no network imports or exports and no network stock change and positive all-user delivery: assigned plant quantity = source output times responsible user delivery / all-user delivery. Multi-source or changing-stock networks need their actual source-to-user balance/contribution matrix, not that shortcut. Apply any remaining service/class share once, scale matched positive native R and normalize by N once. Model uncovered distribution stages once with actual native delivered-volume R/coverage; a complete delivered service and the same plant/distribution components are mutually exclusive, including loss water already covered. Missing source/all-user/loss/stock/density bridge leaves the result incomplete; never assume delivery=production, yield 1 or density 1,000. | cp_utilities; source/all-user/network stock-loss balances; density/state; causal attribution; native R | Separate plant kg and distribution-native demand per reference flow | |
| calc_wastewater | wastewater | Keep the site-discharge and plant-inlet points distinct. At compatible actual volume/state and period: sum(site inputs) + infiltration + other mixed inflows + opening network stock = plant inflow + collection leakage/diversion + closing stock. Record each stream independently; site 8 m3 plus infiltration 2 m3 does not turn site discharge into 10 m3 or 10 t. For each named pollutant k, stream load L(j,k)=actual stream volume times its measured compatible concentration with explicit unit conversion; sum only the same species and elemental/compound basis, tracking removal/transformation, losses, additions and stored load independently through collection and plant points. Do not apply a site concentration to mixed plant volume. Bridge actual collection/composition and the supplier's native unit/function/stages and causal all-user treatment responsibility; infiltration resources are retained without relabelling them as site discharge. Site m3 is not plant kg, and no default density or unresolved secondary-mass conversion is allowed. Exclude treatment already covered by complete supply; assign the resulting disjoint contribution and normalize once. Missing point/load/native-reference evidence is incomplete, not zero. | cp_waste; point-specific volumes/concentrations/species; collection and pollutant-load balances; supplier R/stages and allocation | Site wastewater m3 and separately bridged native collection/treatment demand per reference flow | |

### Supplier Reference and Unit Bridge

Use calc_supplier for the complete positive-native-reference, configuration/stage bridge and exactly-once normalization requirements; missing evidence is an incomplete contribution.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_entitlement | reference and N | Rights, class, active days, Y and consolidation must reconcile; no financial or attendance proxy denominator. Record actual reduced availability and suspensions. | cp_membership and benefit catalogue |
| dq_resource | all inventory rows | Actual occurrence, source quantities, supplier scope, unit, conversion, driver, coverage/gap and numerator unit are traceable. Missing/conditional is not zero. | All linked protocols and coverage matrix |
| dq_time_geo | all supplied contributions | Align service year and sites; distinguish current primary records from proxies, earlier-year data, modelled future retention and geographic substitutions. | Provider/year logs, proxy assessment and uncertainty register |
| dq_complete | support and tails | Reconcile independent outputs, all users, assets, stocks, unused capacity, failed work, treatment and retained-record cohorts once. Add actual atomic rows not shown before declaring complete. | Allocation, stock, asset, tail and waste ledgers |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_reference | membership_output | Require one linked product output of 1 Item(s), the complete declared entitlement definition and positive finite N; unverified UUID identity remains explicitly unavailable. | un-cpc3-95120 |
| v_power_scope | electricity | Reject this UUID for any supply outside the CN grid consumption mix delivered below 1 kV, including self-generation. Require separate source quantities and coverage evidence before combining burdens. |  |
| v_class | cp_membership | Reject mixing incompatible membership rights, individual/institutional units or incomplete periods without an explicit disjoint composition model. Financial transfers and event attendance cannot replace delivered entitlement time. | rsc-classes |
| v_dimension | all inventory rows | Require the same per-reference-flow denominator and native numerator units; electricity MJ conversion must match 3.6; no fabricated density, calorific value, asset lifetime or intensity. | ghg-product-2011 |
| v_overlap | all processes | Check supplier/component, chapter/federation, class/output, stock/consumption and realized/future-tail overlap; every relevant allocation share reconciles over all co-users. | ghg-product-2011 |
| v_identity | all inventory rows | Use only direct-read-confirmed matching UUIDs and official Chinese displays. Count, mass and energy properties do not verify a service/product identity. Flag absent or inconsistent candidate identities; do not select by search rank. | un-cpc3-95120 |
| v_limits | published dataset | State coverage, missing flows, proxy and lifetime/tail uncertainty; scientific/methodological and service-identity approval are separate from mechanical checking. No automatic equivalence or professional/policy outcome claim. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground professional-organization membership-service inventory of one declared class and annual period. |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Attributional studies purchasing/using the explicitly described professional representation and information/network bundle, with matched rights, geography, year and boundary. |
| excluded_use | Generic factor for all professional bodies or every class; employer/trade-union service; independent education/health/accommodation/cultural/sporting output; policy success, career outcomes or avoided emissions; currency-denominated material identity. |
| required_metadata | All reference qualifiers; N/Y and roster reconciliation; active rights; stage boundaries; native supplier references; allocation drivers; stocks/assets; channels/access responsibility; service and record-retention period. |
| required_quality_disclosure | Unverified service/other flow identities; nonmatching supplier scopes; partial coverage/proxies; future-tail and lifetime assumptions; collective/public-benefit attribution; class composition and uncertainty; failed/idle burdens. |
| update_trigger | Rights, class scope, professional remit, consolidation, supply/technology, geography, annual roster, allocation drivers, asset lifetime or retention obligations change; new identity or source evidence invalidates assumptions. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-95120 | official_guidance | United Nations Statistics Division, CPC Version 3.0, subclass 95120 and division 95 explanatory notes, 2025; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Professional/scholarly-function scope and neighboring category exclusions; not an environmental intensity factor. |
| rsc-benefits | official_guidance | Royal Society of Chemistry, Membership benefits, accessed 2026-12-14; https://www.rsc.org/membership/benefits | First-party examples of professional networks, support, information and optional benefits; no universal quantities or chemistry-only boundary. |
| rsc-classes | official_guidance | Royal Society of Chemistry, Membership categories, accessed 2026-12-14; https://www.rsc.org/membership/membership-categories | Different membership rights/classes as evidence for explicit class qualification; no universal class weights. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 6–9; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Service magnitude/duration/quality, process maps, disclosed boundaries and allocation hierarchy; this PCR's broader resource/asset/retention implementation is an explicit adaptation and requires study-specific evidence. |
