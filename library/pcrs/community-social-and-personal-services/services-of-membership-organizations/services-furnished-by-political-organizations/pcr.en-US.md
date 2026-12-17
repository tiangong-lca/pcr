---
pcr_id: pcr.community-social-and-personal-services.services-of-membership-organizations.services-furnished-by-political-organizations
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Services furnished by political organizations

## 1. Scope and Applicability

This PCR covers information dissemination, public relations, fundraising and similar services supplied by political parties or comparable organizations whose function is placing their members or sympathizers in political office. It spans organizations, political affiliations, jurisdictions, routine operations and election-related projects. Classify the actual service and organizational purpose, not the legal name, donor status or delivery medium. The category is broader than paid membership and is not restricted to one party, election, event or communication product (`un-cpc3-95920`).

Issue-based human-rights, environmental or other public-cause advocacy is a neighboring service when it does not meet this political-office function. Government electoral administration, the public officeholder's governing service, third-party commercial public relations supplied to a party, independent education, accommodation, health/social care, cultural, recreational and sporting outputs are separate products. A purchased third-party contribution may be an input to an actual party service without reclassifying its supplier as the party. Routine party governance, organization and administrative work belong to the function they support; no assumption makes every activity of a political legal entity a 95920 output (`un-cpc3-95`; `un-cpc3-95920`).

This is resource accounting for observed service delivery. It defines no political messaging, audience selection, campaigning tactics, vote-conversion assumptions or effectiveness targets. Political opinions and outcomes are service context; donations, votes, offices won and subsequent policies are not physical reference flows or avoided-emission credits.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.services-of-membership-organizations.services-furnished-by-political-organizations |
| classification_refs | CPC 3.0: 9 Community, social and personal services → 95 Services of membership organizations → 959 Services furnished by other membership organizations → 9592 Services furnished by political organizations → 95920 Services furnished by political organizations; accepted mapping is separate governance. |
| covered_products | Political-party or similar-organization information, public-relations, fundraising and comparable political-office-related services, including actual physical, digital, event and continuing delivery responsibilities. |
| excluded_products | Pure issue advocacy without the stated political-office function; electoral administration; governing in public office; standalone commercial PR; independent education/accommodation/health/social/culture/sport outputs; financial transfers as physical products. |
| representative_product | One accepted delivered service work package of a specified function, scope, deliverables, scale, quality, channel and duration, supplied by any qualifying political organization. |
| production_route | Define actual service responsibility and package → prepare and obtain supplies → perform specified information/PR/fundraising service → document delivery/close financial administration where included → retain records and assign waste/asset tails. |
| market_state | Actual delivered organizational service, whether paid, free or donation-supported; not dues entitlement alone, campaign expenditure, public support, money raised or electoral success. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver a defined political-organization information, public-relations, fundraising or similar service package with its actual documented responsibilities. |
| How much | 1 Item(s), meaning one accepted delivered package within one declared homogeneous function/deliverable/scale/channel/duration stratum. Q is the finite positive count of those packages, not donations, voters, members or monetary proceeds. |
| How well | Specify actual function; organizational responsibility; deliverable type and extent; service availability or verified completion; physical/digital/event components; language/accessibility where supplied; quality acceptance criteria and actual outcome. Acceptance concerns service delivery, not agreement with content or political success. |
| How long or cycle | The declared start/end and finite service interval of one package, including linked preparation/administration/closure and assigned retention/disposal tails. Continuing provision uses a specified service period with bounded responsibility and extent; it is not automatically one year. |
| reference_flow_link | political_service_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Delivered political-organization service package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | political-office service function and organizational role; package grouping and acceptance criteria; component deliverables and measured extent; homogeneous stratum; actual channels and locations; start/end/duration and retained-record period; requested versus actually delivered scope; completed/failed/cancelled state; Q; joint-party/chapter/supplier responsibility; paid/donated/volunteer resource coverage; monetary pass-through treatment; travel/access/endpoints; stocks/assets and native supplier references; geography/year, exclusions and uncertainty |

Declare all qualifiers before interpreting results. A single post, a meeting and a complete service programme are not equivalent packages. Do not change grouping after observing votes or fundraising outcomes. Information work is recorded by the specified released/delivered outputs; public-relations work by its specified performed tasks/deliverables; fundraising work by the actually provided solicitation/event/receipt-processing/closure responsibilities. A delivered fundraising package with no money received may still be complete. A cancelled/unperformed package produces no completed output, but its preparation, failure and readiness burdens remain in the responsible service cohort. A delivered task with disappointing political or monetary outcome remains delivered. Repeated versions/messages and internal party transfers do not create additional final packages without a disjoint commissioned output. Routine continuing service must disclose the period's actual availability, scope and supplied extent; an arbitrary project label is insufficient.

The package reference and Q are authored reporting conventions, not amounts prescribed by UNSD or an electoral authority. Count-property support verifies a dimension only. New online service-flow identity could not be verified; a human-readable name does not establish a matching Tiangong product identity. Comparisons require matched function, extent, quality, duration, boundary and composition; equal item counts or cost do not establish equivalence (`ghg-product-2011`).

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| package_basis | political_service_output | Number of items | Item(s) | Use cp_package; Q > 0 counts unique delivered packages in one predeclared stratum. Component counts, staff hours, votes and financial receipts do not replace Q. |
| normalization_once | all inventory rows | Native property | Native unit | Collect full package/cohort responsibility, allocate native quantities to the stratum and divide by Q once; all cards and protocol aggregations are per reference flow. Native supplier reference scaling is separate from this single normalization. |
| electricity_units | electricity | Net calorific value | MJ | Use this flow only for the Chinese (CN) grid consumption mix of alternating current delivered below 1 kV to the user. Split supplies by meter and route. Convert attributed AC kWh to MJ once using 1 kWh = 3.6 MJ. |
| material_stock | copy_paper, toner, envelope | Mass | kg | Include every external receipt, including donated material and unused returns. Deduct only unused closing stock and disjoint external unused returns/transfers. Internal moves cancel; used/distributed print and rejects/losses stay consumed. Track WIP/finished carryover and responsible tails separately. |
| dimensional_bridge | all inventory rows | Supplier-native property | Supplier-native unit | Require finite positive native R and a measured same-function/configuration/unit/stage bridge; money is not a physical flow. Volume/mass and package/item bridges require actual specifications, not generic density or mass. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Documented political-service responsibility, package definition and baseline scope, with opening materials, WIP/finished documents, assets and record-retention stocks. Political beliefs and voters' choices are context. |
| starting_condition_role | Entry to observed service preparation and delivery; no assumed manufacturing of support, votes, public offices or policy effects. |
| product_classification_scope | Complete party/comparable political-office organization information, PR, fundraising and similar service category, independent of party brand, one election or membership-fee model. |
| recursive_input_rule | Central/local/joint-body or purchased same-category work has a disjoint task and native supplier boundary; consolidate internal transfers and avoid counting complete supplied services plus their same constituent resources. |
| upstream_dataset_requirement | Actual donated/purchased materials and services, utilities, printing/delivery, ICT/endpoints, venue/travel, facilities/equipment full-life shares and downstream waste/retention, once within the declared responsibility. |
| disclosure | Actual function and package scale/duration, joint/local/candidate boundaries, financial versus resource transfers, donated/volunteer activity, suppliers/own assets, unused stock, failures/idle readiness, access/travel, future tails, native R and identity/data gaps. |

Political-organization administration and fundraising records may contain money and in-kind contributions. Separate monetary cash/loan/donation transfers from actual materials, facilities or services supplied. Include actual donated goods, reimbursed and unreimbursed supplier contributions and resource use by volunteers when within service responsibility; a zero purchase price does not imply zero resources. Do not model a wage, volunteer hour or transferred currency as a mass/energy flow. Goods delivered to another body require explicit responsibility rather than both parties recording the full same burden. FEC party-receipt guidance is a US example distinguishing goods/services and receipt timing; it supplies no physical intensities, worldwide legal obligations or LCA denominator (`fec-party-receipts`).

Map actual information/PR/fundraising preparation, physical or digital distribution, supported events, receipt administration and closure. UK Electoral Commission material guidance illustrates print, digital, media/event and transport resource routes. Those examples do not prescribe campaign tactics, transfer legal spending thresholds to the PCR, or restrict the category to a regulated election period (`ec-material-resources`). Separately supplied accommodation, catering, transport, education or cultural products retain their own supplier boundaries; actual contributions necessary for the declared party service can be inputs without treating the whole supplier product category as a final party output.

Count complete purchased printing/media/hosting/venue/transport services or their own disjoint constituent supplies, with an explicit coverage matrix. An externally printed leaflet already including paper and ink must not receive an additional raw-paper/toner input. An external venue already including building/equipment and utilities must not receive the same own capital or meter burdens. Donated venue/equipment use follows the same rule. Own laptops/buildings include evidenced full-life shares across every beneficiary and idle/readiness responsibility; existing or borrowed equipment is not assumed burden-free. Add separate atomic rows for actual additional fuel, refrigerant species, meals, cleaning product, ink, transport, postal format, waste and elementary pollutants before claiming completeness.

Service-owned trips and declared necessary access/endpoints are accounted for under the stated responsibility. Unrelated household activity, attendees' unrelated travel and subsequent governing or policy implementation are outside the core service; disclose any extended boundary. Commuting/access and future retained-data scenarios cannot silently become zero. Site wastewater volume and composition are not automatically plant influent: collection losses/infiltration and changed loads require a bridge, and no assumed 1,000 kg/m3 or unresolved secondary-mass reference is adopted. No actual remediation, avoided travel, votes gained, policy benefits or funded downstream activities are credited merely because the organization claims an effect.

GHG Product Standard supplies general service functional-unit, process-map, disclosed-boundary and allocation architecture. The package, all-beneficiary asset, stock, donation and retention rules below are this PCR's authored operational adaptations; the carbon standard does not prescribe these political-service resource quantities or establish all-impact completeness (`ghg-product-2011`).

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_function | whole category | Use actual information/PR/fundraising purpose tied to placing members/sympathizers in political office; distinguish neighboring advocacy and independent products. | un-cpc3-95920; un-cpc3-95 |
| b_receipts | supplied resources | Separate currency transfers from actual in-kind goods/services; use actual supply time and responsibility rather than invoice price alone. | fec-party-receipts |
| b_routes | delivery | Screen observed physical/digital/event/transport routes; source examples are not tactics, universal routes, legal thresholds or intensity defaults. | ec-material-resources |
| b_disjoint | all processes | Reconcile complete suppliers, components, assets, actual site-to-treatment flows and future tails once; missing bridges remain gaps. | ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_service | Defined political service and administrative closure | required | Every delivered package, paid or free | Sole final reference output; package/receipt responsibility | 1 Item(s) |
| p_delivery | Physical and digital information/PR/fundraising delivery | conditional | Actual printing, mailing, digital or hosted contribution | Disjoint component contribution | 1 Item(s) |
| p_support | Premises, utilities, capital and waste | conditional | Actual own/shared/supplier support under responsibility | Disjoint resource and tail contribution | 1 Item(s) |
| p_activity | Event facilities and service travel | conditional | Actual declared event or journey, not inferred from political success | Disjoint facilities/mobility contribution | 1 Item(s) |

Cards are atomic candidates, not compulsory campaign activities or a complete bill of materials. Document occurrence or actual absence and add all real missing exchanges. Only political_service_output is a final package; support-process references do not create more outputs.

### Process: Defined political service and administrative closure (`p_service`)

#### Inputs

##### Product flows

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Delivered political-organization service package (`political_service_output`)

Authored reporting reference: one delivered package with its predefined function, extent, quality, channel and duration. GHG source supports functional-unit framing only; UNSD defines category scope, not this package count.

- Selected flow: Delivered political-organization service package
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: fixed_value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: method_formula (`method_formula`)
- Collection protocol: `cp_package`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

### Process: Physical and digital information/PR/fundraising delivery (`p_delivery`)

#### Inputs

##### Product flows

###### Uncoated copy paper (`copy_paper`)

Own printing uses actual raw-paper consumption including donated receipts. Deduct only unused raw stock/unused external transfers; distributed documents, rejects and losses remain consumed. Track WIP/finished carryover once; exclude paper already in outsourced printing.

- Selected flow: Uncoated copy paper
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint attributable native quantity for the declared package/cohort / Q; cp_material.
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
- Amount rule: Actual disjoint attributable native quantity for the declared package/cohort / Q; cp_digital.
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
- Amount rule: Actual disjoint attributable native quantity for the declared package/cohort / Q; cp_material.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_material`
- Sources: `ghg-product-2011`

###### Uncoated paper envelope (`envelope`)

Actual envelope consumption with measured net product mass; no invented per-envelope weight and no duplication of a complete mailed-print supplier.

- Selected flow: Uncoated paper envelope
- Flow property / unit: Mass / kg
- Amount rule: Actual disjoint attributable native quantity for the declared package/cohort / Q; cp_material.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_material`
- Sources: `ghg-product-2011`

###### Printed paper leaflet, complete printing service (`outsourced_print`)

Only actual complete externally printed leaflets with declared format, pages, sides, substrate, finishing, accepted/rejected stock and supplier stages; do not add the same paper/toner again.

- Selected flow: Printed paper leaflet, complete printing service
- Flow property / unit: Number of printed items / Item(s)
- Amount rule: Actual disjoint attributable native quantity for the declared package/cohort / Q; cp_supplier.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `ghg-product-2011`

###### Postal delivery of a letter (`postal_letter`)

Actual posted letters by format, mass class, territory and service; quantities from dispatch/returned-mail records, not presumed readership or receipt of political support.

- Selected flow: Postal delivery of a letter
- Flow property / unit: Number of postal items / Item(s)
- Amount rule: Actual disjoint attributable native quantity for the declared package/cohort / Q; cp_supplier.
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

### Process: Premises, utilities, capital and waste (`p_support`)

#### Inputs

##### Product flows

###### Alternating current (`electricity`)

Only metered Chinese (CN) grid consumption mix delivered to users below 1 kV qualifies. Verify location, voltage, period, supply mix and the provider boundary. For other regions, voltage levels or dedicated supplies, use a separately matched flow and provider. Model self-generation from actual inputs and releases once. Do not add generation or network losses a second time when the delivered supply includes them. Leave unmatched supplies unresolved and retain their measured quantities.

- Selected flow: Alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Actual disjoint attributable native quantity for the declared package/cohort / Q; cp_utilities.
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
- Amount rule: Actual disjoint attributable native quantity for the declared package/cohort / Q; cp_utilities.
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
- Amount rule: Actual disjoint attributable native quantity for the declared package/cohort / Q; cp_utilities.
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
- Amount rule: Actual disjoint attributable native quantity for the declared package/cohort / Q; cp_utilities.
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
- Amount rule: Actual disjoint attributable native quantity for the declared package/cohort / Q; cp_material_support.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_material_support`
- Sources: `ghg-product-2011`

###### 1,1,1,2-Tetrafluoroethane (R134a), supply (`refrigerant_input`)

Only equipment actually using R134a; purchased refrigerant supply is distinct from the mass emitted. Other species require separate cards. Separate charged equipment from bulk receipts. Use calc_refrigerant for the lifetime share of initial manufacture. Do not add physical kg to manufacturing equivalents.

- Selected flow: 1,1,1,2-Tetrafluoroethane (R134a), supply
- Flow property / unit: Mass / kg
- Amount rule: Attributed physical bulk supply consumed in the period (kg) / Q once, from cp_material_support.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_material_support`
- Sources: `ghg-product-2011`

###### Portable computer, complete laptop (`laptop_supply`)

Manufacture/maintenance/end-of-life share of the actual configured laptop across all lifetime users; charging electricity separately when not in supplier coverage.

- Selected flow: Portable computer, complete laptop
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual disjoint attributable native quantity for the declared package/cohort / Q; cp_assets.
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
- Amount rule: Actual disjoint attributable native quantity for the declared package/cohort / Q; cp_assets.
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
- Amount rule: Actual disjoint attributable native quantity for the declared package/cohort / Q; cp_waste.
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
- Amount rule: Actual disjoint attributable native quantity for the declared package/cohort / Q; cp_waste.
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
- Amount rule: Actual disjoint attributable native quantity for the declared package/cohort / Q; cp_waste.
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
- Amount rule: Actual disjoint attributable native quantity for the declared responsibility / Q; cp_emissions.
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
- Amount rule: Actual disjoint attributable native quantity for the declared package/cohort / Q; cp_emissions.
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
- Amount rule: Actual disjoint attributable native quantity for the declared package/cohort / Q; cp_emissions.
- Value mode: calculated_value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: calculated_from_collection (`calculated_from_collection`)
- Collection protocol: `cp_emissions`
- Sources: `ghg-product-2011`

### Process: Event facilities and service travel (`p_activity`)

#### Inputs

##### Product flows

###### Passenger air transport, economy class (`air_travel`)

Actual service-owned economy trips; record route, distance convention, cabin and purpose; other cabins have separate cards.

- Selected flow: Passenger air transport, economy class
- Flow property / unit: Passenger transport / passenger-km
- Amount rule: Actual disjoint attributable native quantity for the declared package/cohort / Q; cp_travel.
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
- Amount rule: Actual disjoint attributable native quantity for the declared package/cohort / Q; cp_travel.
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
- Amount rule: Actual disjoint attributable native quantity for the declared package/cohort / Q; cp_supplier_activity.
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
| a_subdivide | packages and independent products | Trace direct resources first; subdivide information, PR, fundraising, routine organization, separate suppliers and non-95920 outputs by actual responsibility. Joint/central/local work is consolidated once; funding source does not determine physical resource ownership. | ghg-product-2011; un-cpc3-95920 |
| a_causal | shared native pools | For each one-resource pool use evidenced causal meter, task/load, room-area-time or staff-task-time shares. Partition across all recipients/outputs, including failed/idle/readiness and free services, so shares sum to one. A mixed sum of kg, MJ, items and money is never one pool. | ghg-product-2011 |
| a_residual | unseparated common burden | If causal/physical relations cannot be supported, disclose and justify another relationship with sensitivity to an alternative. Any residual economic driver is only an allocation key, excluding pass-through funds unrelated to supplied outputs; donations raised, votes or political success cannot become physical equivalence weights or reference flow amounts. | ghg-product-2011 |
| a_assets | own assets and building | Allocate actual configured equipment over positive whole-life use on one consistent driver, including every beneficiary, idle/readiness periods, historical allocated shares and future remaining fraction. Track cumulative disjoint manufacture/maintenance/end-of-life shares; no full manufacture each period, no negative/over-one shares, closed lifetime ledger reconciles to one. Building service uses evidenced whole-life area-time and matching supplier reference, not a generic service life. Complete bought-service capital and the same own capital are mutually exclusive. | ghg-product-2011 |
| a_no_effect_credit | all outputs | Do not credit avoided travel, changed behavior, votes, funds or policies. Staff and volunteer tasks are resource drivers, not purchased human metabolism or wage material flows. Political efficacy is separate from delivery and resource accounting. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_package | p_service | Delivered service package | task/delivery register | package key; function; deliverable/extent; quality/acceptance; channel; start/end; actual completion; failed/cancelled work; stratum; Q; responsibility | Predefine grouping and reconcile actual released/performed service plus linked administrative closure; de-duplicate internal/component versions | Item(s); actual duration | Each package/change and period close | Complete actual package/cohort plus assigned tails | All responsible central/local/joint units | per reference flow | Acceptance evidence, delivery log and privacy-safe reconciliation; no voter/donor personal data in PCR artifacts |
| cp_utilities | p_support | Electricity, heat, at-plant water and distribution | meter/supplier/source-network balance | separate resource; meter/date/readings/native units; voltage/heat state; each source factory output and density/state; all-user deliveries; network imports/exports; losses; opening/closing network stock; source-to-user contribution/allocation; actual distribution stages and positive R AC meter ID, location, voltage, supply route, grid mix, provider coverage and disjoint kWh by source | Reconcile each resource separately. Close source/network water balance on compatible units/state, all users and the same period before attributing plant demand; separately bridge measured volume/mass and native references. No undocumented density/yield or user-delivery=factory-output assumption; preserve distinct complete-delivery versus plant/distribution coverage Reconcile grid imports, dedicated purchases and onsite generation separately with meter and contract evidence. Apply the CN grid identity only to the matching below-1 kV user supply. | kWh; MJ; kg; m3 | Monthly and period close | Same declared package/cohort interval and matched supply-network balance; tails separate | All responsible offices/endpoints/venues plus every user/source/outlet of the relevant shared network balance | per reference flow | Meter/source/operator balance, density/state, all-user/source attribution, native R/stage and missing-data evidence |
| cp_material | p_delivery | copy_paper; toner; envelope | physical stock/batch register | material/species; unit; opening unused stock; all external receipts incl donations/unused returns; closing unused stock; disjoint unused external returns/transfers; WIP/finished embodied quantities; losses | Reconcile material-specific physical and external-origin batch stock; internal transfers cancel; separate raw consumption, finished/WIP carryover and releases; preserve actual donated goods/service dates. Use only applicable fields for p_delivery. Link shared records by source ID and count each quantity once across processes. | kg; MJ | Receipt/use and period close | Full package/cohort and carryover | All responsible stores, equipment and print suppliers | per reference flow | Physical counts, donations/receipts, batch and delivery/disposal ledger |
| cp_material_support | p_support | natural_gas; refrigerant_input | physical stock/batch register | material/species; unit; opening unused stock; all external receipts incl donations/unused returns; closing unused stock; disjoint unused external returns/transfers; losses; gas NCV/state; equipment charge. Initial fill by asset and original batch, uncovered manufacture stages, use by cohort, lifetime use and prior shares. | Reconcile gas consumption and refrigerant batch movements separately from actual releases. Cancel internal transfers and retain supply dates. Use only applicable fields for p_support. Link shared records by source ID and count each quantity once across processes. Keep physical fills separate from the lifetime manufacturing shares in calc_refrigerant. | kg; MJ | Receipt/use and period close | Full package/cohort and carryover | All responsible stores, equipment and print suppliers | per reference flow | Physical counts, donations/receipts, batch and delivery/disposal ledger |
| cp_digital | p_delivery | Computing, transmission and storage | provider/endpoint usage | workload/configuration; actual vCPU and seconds; original transmitted/stored bytes or explicitly labelled already-converted values; inventory decimal GB versus supplier GB/GiB and bytes per native unit; capacity-change timestamps; each natural calendar billing month start/end, billing time zone and actual full-month seconds; actual interval seconds; fixed-duration native-month evidence if applicable; conversion-performed flags; redundancy/region/retention cohort; positive R; supplier/endpoint coverage | Export original telemetry and preserve input units/conversion state. Inventory bytes convert to decimal GB once; separately bridge supplier native units without applying a byte conversion twice. Split storage at actual calendar billing month and capacity boundaries; calculate each segment with that full month length, then sum. Fixed-duration native months require evidence and reconstruction from the same original segments, never an assumed month or duplicate flow. Keep complete suppliers versus own endpoints/components disjoint | vCPU-hour; GB; GB-month; MJ | Workload/month and retention close | Actual use plus assigned future retention | All declared providers, chapters and endpoints | per reference flow | Logs, conventions, coverage matrix and future-tail evidence |
| cp_supplier | p_delivery | outsourced_print; postal_letter | native dispatch/supplier record | product/format; specification; accepted/rejected/returned quantity; actual area/time; supplier R/unit/function/configuration/stage; received dates; paid/donated status; overlap | Reconcile actual completed supplier service and full material/utility/asset/treatment coverage; native quantity/R requires a demonstrated same-dimensional bridge. Use only applicable fields for p_delivery. Link shared records by source ID and count each quantity once across processes. | Item(s); m2-hour; supplier-native unit | Each dispatch/event/receipt | Actual package and assigned stock/tails | Each actual print/postal/venue supplier | per reference flow | Supplier specification, dispatch/returns, hall booking/use and coverage evidence |
| cp_supplier_activity | p_activity | venue | native dispatch/supplier record | product/format; specification; accepted/rejected/returned quantity; actual area/time; supplier R/unit/function/configuration/stage; received dates; paid/donated status; overlap | Reconcile actual completed supplier service and full material/utility/asset/treatment coverage; native quantity/R requires a demonstrated same-dimensional bridge. Use only applicable fields for p_activity. Link shared records by source ID and count each quantity once across processes. | Item(s); m2-hour; supplier-native unit | Each dispatch/event/receipt | Actual package and assigned stock/tails | Each actual print/postal/venue supplier | per reference flow | Supplier specification, dispatch/returns, hall booking/use and coverage evidence |
| cp_travel | p_activity | Service-owned journeys | actual trip register | purpose/package; route; distance; passengers; mode/cabin/traction; date; supplier native R; shared beneficiaries | Reconcile actual tickets/trips; record requested versus delivered journeys, no avoided trips; add other actual modes separately | passenger-km | Each journey | Full actual responsible package/cohort | Own assigned trips and declared necessary access | per reference flow | Tickets, route, passenger and coverage/share evidence |
| cp_assets | p_support | Laptop and building shares | complete lifetime register | configured asset; quantity/area; production scope; in-service dates; period and total lifetime same-driver use; all users/idle; accumulated and remaining share; maintenance/disposal; native R | Inventory actual owned/borrowed assets; evidence positive lifetime; reconcile past/current/future shares and exclude capital embedded in the same complete supplier service | Item(s); m2-year; native driver | Annual/change/retirement | Actual period plus whole-life basis | All historical/current/future beneficiaries | per reference flow | Asset and area-time register, lifetime evidence, cumulative ledger and overlap control |
| cp_waste | p_support | Paper, residual municipal waste and site wastewater | measured transfer record | stream; mass/volume/composition; date; collector; site/plant points; actual treatment; collection losses/infiltration; supplier R | Weigh segregated waste or use operator data; measure site wastewater and bridge collection/load to plant reference without assuming density or secondary mass | kg; m3 | Each transfer/month | Actual period plus assigned disposal | Actual source and downstream receiving system | per reference flow | Weigh/collection notes, water/load balance and treatment coverage |
| cp_emissions | p_support | Actual burned-gas CO2, unburned gas species and refrigerant loss | measured closed balance | gas use; NCV; fossil carbon/oxidation; molar masses or applicable factor; free-stock and installed-charge opening/closing; external inflows/outflows; verified internal destruction ; gas consumed supply versus actual burner mass/energy; leakage/venting/other non-combustion quantities and fate; actual gas composition/species fractions and unit/state basis| Apply actual fuel release route or measured factor once; close equipment plus free-stock refrigerant balance and corroborate atmospheric loss ; reconcile supply and actual burned gas separately, preserve losses upstream and measure each actual unburned species without defaulting unknown quantities/composition to zero or full combustion| kg | Each event and close | Same boundary/period as service supply | Own controlled combustion/equipment | per reference flow | Fuel/factor provenance, equipment/refill/recovery and external batch ledger |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_package | political_service_output | Q counts unique delivered packages in one predeclared function/extent/quality/channel/duration stratum. This PCR authors the reference 1 Item(s); classify source function separately. Failed/cancelled undelivered packages do not add Q, while their actual burdens remain in the responsible cohort. | cp_package | Positive finite Q and reference 1 Item(s) | |
| calc_normalize | all inventory rows | Each native measured or derived period/cohort quantity is assigned once with a documented stratum share, then divided by Q exactly once. Reference output remains 1 Item(s). Do not add heterogeneous resource units into one physical pool. | all linked protocols; cp_package; resource-specific share | Native unit per reference flow | ghg-product-2011 |
| calc_supplier | all inventory rows | Supplier multiples = attributable same-dimension native quantity / finite positive native R. Match function, product specification, hardware/format, stages, geography/year and unit. If quantity is already per reference flow, never divide by Q again. A full supplied service and its same material/energy/capital components are mutually exclusive. No matching unit/function/configuration bridge means unavailable. | cp_supplier; cp_supplier_activity; cp_digital; cp_travel; cp_assets; native R | Dimensionless supplier multiples; native exchange per reference flow | ghg-product-2011 |
| calc_kwh | electricity | Metered kWh ×3.6 = MJ before allocation and normalization; no repeat upstream efficiency already embedded in supplied electricity. | cp_utilities | MJ per reference flow | |
| calc_material | copy_paper; toner; envelope | Consumed raw supply = opening unused raw stock + every external raw receipt incl donation/unused returns - closing unused raw stock - disjoint unused external returns/transfers. Internal moves cancel. Issued printed documents, rejects and losses remain consumption. A separate embodied WIP/finished ledger transfers existing opening burden to its responsible cohort and defers future-cohort closing burden; it does not create new raw receipts or delete the physical withdrawal. Retain actual failed-print/loss responsibility, and avoid recharging historical supply when drawing carryover. Delivery/disposal tail belongs to that cohort once. Complete external printed supply excludes the same own raw ingredients. Divide the resulting attributed supply by Q once. | cp_material; raw and embodied WIP/finished ledgers; dispatch/loss/cohort records | kg actual attributed supply per reference flow | |
| calc_print_post | outsourced_print; postal_letter; venue | Count actual supplied items with the declared format/specification; paper mass/item, page and unit bridges need actual measured product specifications. Venue m2-hour = disjoint assigned area × actual responsible elapsed seconds /3600, with complete stage coverage declared. Raw material, rejected print, unused finished stock, returned mail, repeat dispatch and disposal are reconciled without inventing an additional completed political package. Scale native R and normalize once. | cp_supplier; cp_supplier_activity; cp_material; package/stock/dispatch records | Native printed/postal items or m2-hour per reference flow | ec-material-resources |
| calc_digital | cloud_compute; network_data; cloud_storage | vCPU-hour = sum(actual vCPU times seconds)/3600 with matched configuration. Inventory transmission GB is strictly decimal: raw transmitted bytes / 1,000,000,000, converted exactly once. Preserve whether telemetry is raw bytes or an already converted quantity. Supplier-native GB/GiB units are separate: one GiB = 1,073,741,824 bytes; native demand from inventory decimal GB = inventory GB times 1,000,000,000 / actual bytes per supplier-native unit. Divide that compatible native demand by positive native R; never divide already converted GB by a byte factor again or silently display GiB as inventory GB. For storage, split every usage/retention interval at each actual natural calendar billing month boundary in the stated supplier billing time zone and at every capacity change. Inventory GB-month = sum over months m and subintervals i of (stored bytes_i / 1,000,000,000) times actual subinterval seconds_i / actual full calendar billing month seconds_m. Use the actual length of each February/March/etc month, including the declared time basis; do not divide a cross-month sum by one arbitrary month length. Already converted stored GB is used directly, not divided by the byte factor again. A supplier fixed-duration month is used only with explicit reference evidence for its duration/convention; if native month or byte conventions differ, reconstruct the same disjoint original interval/capacity records in that native convention before native R scaling. Do not convert an aggregated calendar-month result using an assumed fixed month or add both display/native representations as separate flows. Record month bounds/time zone, unit/state of every input and performed conversion. Declare redundancy, region, historical/current/future retention ownership and gaps. Measure actual endpoint AC electricity separately only when absent from supplier scope; DC/battery quantities require an evidenced AC charging/loss bridge. No default kWh/GB, endpoint power or fixed-duration month. Apply service/cohort attribution and divide by Q once; already per-reference demand is not normalized again. | cp_digital; original bytes/capacity/time segments; inventory decimal units; supplier-native byte/month evidence; actual billing month bounds/time zone; native R | vCPU-hour, decimal GB, calendar-billing GB-month or endpoint MJ per reference flow, with disjoint native supplier bridge | ghg-product-2011 |
| calc_assets | laptop_supply; building | Equipment fraction = cohort driver use / positive total lifetime same-driver use, across all beneficiaries and idle/readiness; assign fraction of the actual configured asset and its disjoint maintenance/end-of-life. Preserve historic cumulative shares and revised remaining life so closed shares sum to one. Building m2-year = disjoint responsible area × actual elapsed seconds / positive seconds per supplier year; its native service inventory must amortize whole-life manufacture/maintenance/end-of-life on a verified full-life area-time denominator. An item-referenced building needs a separately evidenced dimension/lifetime bridge. Exclude the same capital already in complete supplier services. Scale native R and normalize once. | cp_assets; lifetime/area/time; all-user ledger; native R | Asset Item(s) or building m2-year per reference flow | ghg-product-2011 |
| calc_travel | air_travel; rail_travel | Passenger-km = sum(actual leg km × actual attributed passengers), separated by declared mode/cabin/traction/territory. A shared leg is partitioned once among all beneficiaries. Complete purchased transport and the same own fuel/vehicle contributions are mutually exclusive; other actual modes require separate cards. Scale R and divide by Q once; no avoided travel. | cp_travel; leg distance; passengers; mode and native R | passenger-km per reference flow | ec-material-resources |
| calc_gas_co2 | natural_gas; fossil_co2; unburned_methane_air | Supply consumption S = opening usable external gas + external receipts - closing unused gas - disjoint unused external returns/transfers; retain upstream supply for actual leakage, venting and other losses. At one compatible mass/state boundary reconcile actual burned gas B = S - measured leakage - measured venting - other evidenced non-combustion use/fates, without subtracting unused transfers already removed from S. Independent burner metering may establish B and must reconcile the same stock/fate ledger. Convert gas energy to mass with actual compatible NCV only; do not use S energy as burned energy when non-combustion loss exists. Combustion fossil CO2 = B mass times evidenced fossil-carbon kg/kg times actual oxidized fraction times the CO2/C molar-mass ratio. A matched direct measurement or verified applicable combustion factor is an alternative, not an addition. Subtract separately evidenced captured/retained export only if absent from a net-release factor. For actual unburned releases, measure each species directly or use the actual released gas mass times its evidenced species mass fraction with a compatible composition/unit bridge; methane is not all natural gas by default, and do not convert unburned gas carbon into combustion CO2. Add each other actual species/fate as a separate atomic exchange, including incomplete-combustion pollutants where present. Unknown loss, composition or fate means incomplete, never zero loss or all gas burned; negative/unexplained balances require review, not clamping. Quantities are finite nonnegative, divisors positive and fractions within 0–1. Allocate actual upstream supply S, burned-gas emissions and each unburned species once to responsible users/stages, then divide by Q once. | cp_material_support; cp_emissions; gas stock/burner/leak/vent/fate ledger; actual NCV/carbon/composition/oxidation/molar masses or applicable factor | Separate upstream gas native supply and kg actual combustion CO2/unburned species per reference flow | ghg-product-2011 |
| calc_refrigerant | refrigerant_input; r134a_air | Closed release kg = opening free stock + opening installed charge + external free supply + charge imported in equipment - closing free stock - closing installed charge - disjoint external returns/exports/transfers - verified destruction inside boundary. Recovery to retained stock/recharge are internal and cancel; destruction after external export is not a second deduction. Missing, negative or unexplained residuals require review, never clamping or top-up-as-leakage. Corroborate actual release. Upstream new-supply consumption separately uses opening unused external-origin batch + external new free supply - closing unused external-origin batch - disjoint unused returns/transfers; internal recovered stock is not new supply. Initial-charge manufacture already in assets is removed only from overlapping upstream supply, retaining its physical charge in the closed ledger. Assign same-period all beneficiaries and normalize actual supply and release once. For manufacture only, separate initial fill from operating supply before attribution. Remove initial-fill kg from any bulk total used for operating manufacturing demand. For each asset, including those installed earlier, M_init_eq = uncovered initial kg × u / L. Use only manufacture not embedded in asset supply. Use the same driver for cohort use u (already including its share) and finite positive lifetime use L across all beneficiaries including assigned idle capacity. Keep 0 ≤ u ≤ L and cumulative shares ≤ 1, closing to 1 at retirement with prior shares preserved. Allocate actual operating replacements and handling losses separately. Scale each uncovered manufacturing stage by its own matching supplier reference using M_init_eq or attributed operating kg, normalized by Q once. Never charge the full initial manufacture at installation or add the physical kg again. Keep physical stock, installation, transport, release and treatment on their own event boundaries. Missing history or lifetime evidence requires review. | cp_material_support; cp_emissions; external-origin batches; full free-stock/equipment ledger; initial fill and asset use history | Separate kg consumed new supply and kg air release per reference flow | ghg-product-2011 |
| calc_waste_tail | waste_paper; waste_residual; wastewater; cloud_storage | Reconcile actual segregated disposal and site wastewater with downstream quantity/composition and native R, without generic site/plant volume-mass equivalence. Assign preparation, print disposal and retained-record tails to the initiating cohort once; retain a ledger of observed historical and separately modelled future contributions and update only the remaining estimate. Missing treatment or future evidence is a disclosed gap, not zero. | cp_waste; cp_digital; native R; cohort/tail ledger | Native waste/storage contribution per reference flow | ghg-product-2011 |
| calc_water | tap_water; water_distribution | On compatible measured units/state and one network interval: sum(source factory outputs) + network imports + opening stock = sum(all-user deliveries) + network exports + losses + closing stock; internal circulation cancels. Identify each source contribution and allocate production/loss responsibility across all users/exports, not only the organization. Convert each actual volume to mass only with its compatible actual density; this is not a delivery yield. A single-source proportional model is permitted only with evidenced common loss attribution, no network imports or exports and no network stock change and positive all-user delivery: assigned plant quantity = source output times responsible user delivery / all-user delivery. Multi-source or changing-stock networks need their actual source-to-user balance/contribution matrix, not that shortcut. Apply any remaining package/stratum share once, scale matched positive native R and normalize by Q once. Model uncovered distribution stages once with actual native delivered-volume R/coverage; a complete delivered service and the same plant/distribution components are mutually exclusive, including loss water already covered. Missing source/all-user/loss/stock/density bridge leaves the result incomplete; never assume delivery=production, yield 1 or density 1,000. | cp_utilities; source/all-user/network stock-loss balances; density/state; causal attribution; native R | Separate plant kg and distribution-native demand per reference flow | |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | reference and Q | Actual political-service function, complete package definition, unique delivery, stratum and period are traceable. Votes, money, attendance or arbitrary project labels do not establish equivalence. | cp_package |
| dq_actual | all inventory rows | Record actual occurrence or evidenced absence; physical supplies include paid, donated and volunteer-driven resource use. Preserve raw units, specifications, own/supplier stages and bridge gaps. | All linked protocols; stock/coverage matrix |
| dq_cohort | stocks, common pools, assets and tails | All users, failed/idle tasks, unused stock, WIP/finished carryover, historical shares and future responsibility reconcile once. Primary data versus modelled/proxy quantities are explicit. | Stock, allocation, whole-life and retention ledgers |
| dq_geo_time | complete dataset | Match actual place/year, delivered function and supplier configuration; disclose old records, territory substitutions and uncertainty. Do not publish private donor/voter identities in the methodological evidence package. | Supplier provenance, year/region and privacy-safe audit |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_reference | political_service_output | Require one output 1 Item(s), declared package function/extent/quality/duration and positive finite homogeneous Q; unresolved service identity remains explicit. Author reference conventions are not source-fixed quantities. | ghg-product-2011 |
| v_power_scope | electricity | Reject this UUID for any supply outside the CN grid consumption mix delivered below 1 kV, including self-generation. Require separate source quantities and coverage evidence before combining burdens. |  |
| v_function | complete category | Match actual political-office service rather than party name, one election, paid membership or generic issue advocacy; independent products keep their boundaries. | un-cpc3-95920; un-cpc3-95 |
| v_quantity | all inventory rows | Each row has one atomic exchange and per-reference denominator; derived quantities use calculated_value with a collection protocol. Verify finite native quantities, positive R, dimension/configuration/state bridges and one Q division. No monetary material flow or default intensity. | ghg-product-2011 |
| v_reconcile | resources and tails | Test paid/donated receipts, unused versus consumed/issued materials, WIP and historical/future tails, all-user asset fractions, shared pools, supplier components and closed refrigerant balance for overlap and completeness. | fec-party-receipts; ghg-product-2011 |
| v_identity | reference and selected flows | Use confirmed direct-read identities and official localized displays only; count and unit support do not verify a political service. Failed new authentication is no evidence of database absence. | ghg-product-2011 |
| v_outcome | dataset interpretation | No votes, money raised, office or policy success as physical product, efficacy guarantee or negative impact; mechanical pass does not approve methodology or political content. | un-cpc3-95920 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground political-organization service inventory for one fully specified delivered-package stratum and period. |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Attributional resource studies of the actually declared political-service function, extent, quality, channel, duration, region/year and supply boundary. |
| excluded_use | Unqualified factor for all parties/elections/packages; financial transfer inventory; political persuasion/strategy, predicted votes or effectiveness, governing/policy impacts or avoided-emission claims; generic paid-membership year. |
| required_metadata | All reference qualifiers; Q/grouping and delivered/failed reconciliation; physical donations/paid supply ledger; joint/chapter/supplier responsibility; native R/configuration/stages; stock/WIP/finished, whole-life/idle and retention conventions. |
| required_quality_disclosure | Unverified product/other identities; historical direct-read observation provenance; incomplete native bridges and supplier coverage; primary/modelled/proxy data; failed/idle burdens; uncertain future tails/lifetimes and geographic/year substitutions. |
| update_trigger | Actual function, deliverable scale, grouping/quality/duration, channel, responsibility or location changes; new inventory/identity evidence; supplier/asset/retention/stock or allocation changes. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-95920 | official_guidance | UNSD, CPC Version 3.0 subclass 95920 explanatory note, 2025; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Political-office organization information/PR/fundraising scope, not service denominator or resource intensity. |
| un-cpc3-95 | official_guidance | UNSD, CPC Version 3.0 division 95 explanatory note, 2025; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Independent accommodation/education/health-social/culture-recreation-sport exclusions; not an organization-wide footprint rule. |
| fec-party-receipts | official_guidance | US Federal Election Commission, Recording receipts for a party committee, observed 2026-12-14; https://www.fec.gov/help-candidates-and-committees/keeping-political-party-records/recording-receipts/ | US-specific example of actual receipts, in-kind goods/services and receipt timing; no universal legal thresholds, physical factors or donor-data publication requirement adopted. |
| ec-material-resources | official_guidance | UK Electoral Commission, Spending on campaign material, observed 2026-12-14; https://www.electoralcommission.org.uk/voting-and-elections/campaigning-your-vote/spending-campaign-material | Observed print/digital/media/event/transport resource routes; no strategy, legal spending-period/threshold or universal route/intensity requirement adopted. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 6–9; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General service functional-unit, boundary, process map and allocation background; specific package, resource, stock, asset and retention rules are authored adaptations requiring actual data, not carbon-standard all-impact certification. |
