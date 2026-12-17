---
pcr_id: pcr.community-social-and-personal-services.services-of-membership-organizations.services-furnished-by-business-and-employers-organizations
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Services furnished by business and employers organizations

## 1. Scope and Applicability

This PCR covers collective business-interest representation, employer negotiation, member information and associated membership administration supplied by business/employer membership organizations, including chambers of commerce, general business associations, sectoral trade associations and employer federations. It applies across organizations, sectors and delivery channels. Identify the actual interest represented and service bundle; the supplier's legal name or nonprofit status alone does not establish this category. [un-cpc95110-3; ilo-employers]

Professional-practice associations (95120), workers' trade unions (95200), political organizations and other advocacy organizations are distinct. A paid public-relations contractor's product is outside this reference service even when purchased by the association; its attributable supply chain can be an input. Independently supplied accommodation, education, health/social care, cultural, recreation and sports services are separate products under the division-95 exclusions. General business-member briefings and representation meetings within the declared membership bundle are included; a separately sold training course, exhibition, hotel night or consultancy is not automatically membership output. [un-cpc95110-3; un-cpc95-3]

Define a homogeneous member class and entitlement package before counting output. A direct enterprise member and a federation member representing multiple organizations are different strata. A federation's member association is one direct member, not every company represented through it. Branches, delegates, portal accounts, staff, mailing recipients and subsidiaries are not additional members unless they hold independently defined membership entitlements. Separate materially different tiers, service rights, representation mandates and jurisdictions. Portfolio averages require disclosed class weights and separate class results.

The output is access to the specified collective representation/information service during an eligible membership interval, with actual organizational delivery evidenced over the reporting cycle. It is not one successful policy change, favourable negotiation outcome, meeting attendee or unit of member revenue. Collective representation benefits may extend to nonmembers; do not fabricate extra output or avoided-emission credits for that spillover. The duration convention below is an author-defined physical reporting basis, not a UN or ILO prescribed minimum entitlement or service intensity.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.services-of-membership-organizations.services-furnished-by-business-and-employers-organizations |
| classification_refs | CPC 3.0 95110; exact |
| covered_products | Collective business/employer-interest representation, negotiation, member information and membership administration delivered by business/employer membership organizations |
| excluded_products | Professional-practice representation, worker trade-union services, other advocacy classes, separately supplied public relations, education, accommodation, health/social care, cultural/recreation/sports products |
| representative_product | One elapsed hour of a defined membership service package for one direct member in a matched class |
| production_route | Establish member rights and mandate → administer membership and governance → research/consult members → represent/negotiate and disseminate information → document delivered service cycle |
| market_state | Delivered membership-service availability with verified entitlement and delivery records; no sale of a tangible good or monetary output proxy |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Maintain and deliver the declared collective business/employer representation and information package for one direct member |
| How much | One elapsed eligible member-service hour in a homogeneous class |
| How well | Declared member rights, representation remit, information access, governance and service availability, supported by delivered outputs and complaint/continuity records |
| How long or cycle | Actual membership start/end, suspension and tier-change timestamps within a complete consecutive reporting year; prorate partial intervals |
| reference_flow_link | `member_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Defined business and employers organization membership service |
| Reference flow property | Time / Duration (h) `8f403f24-ce42-5081-a667-f8af0b830254` |
| Reference unit group | Units of time `6a7100d5-6bfe-5fc4-90ca-ff048fe9cf4e` |
| Reference unit | h |
| Required qualifiers | direct-member entity and independent entitlement; enterprise versus association/federation member; class/tier and service rights; representation mandate/sector/jurisdiction; actual start/end/suspension/tier-change intervals and timezone; collective and member-specific activities; in-person/digital channels; complete reporting cycle; geography; facility/supplier coverage; allocation drivers; capital lifetime; exclusions and uncertainty |

The duration measures service for one fixed eligible member; it is not labour time. H is the sum of eligible elapsed hours across distinct direct members of the same class. Billing, payment and renewal dates alone do not establish delivered entitlement. Nonpayment does not remove a member whose entitlement remains active; a paid but suspended or cancelled entitlement supplies no eligible hours. A technical time property cannot establish membership-service product identity. No reference-product UUID has been confirmed. [ghg-product-2011]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| member_duration | reference product | Service duration | h | cp_members verifies actual eligible intervals and positive H; annual class inventory divided by H yields per reference flow. Sleeping/weekend hours count only where the declared package remains available; this does not assert hourly staff activity. |
| duration_distinction | output denominator | Service duration | h | Do not substitute staff/delegate/attendance hours, dues, member-company turnover or employee headcount for eligible member-service hours. One physical day is 24 h; timestamps govern clock changes and no fixed hours per billed year are assumed. |
| resource_units | input and waste rows | Actual exchange dimension | declared row unit | Electricity kWh converts to MJ by 3.6 once; keep delivered heat separate. Paper uses actual mass, water and wastewater actual volume; do not infer wastewater equals all supplied water. Travel uses actual passenger distance and asset fractions use observed lifetime allocation. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Existing or newly joining direct member with verified rights and mandate; include the reporting-cycle share of enrollment and renewal work |
| starting_condition_role | foreground_start |
| product_classification_scope | Defined 95110 collective business/employer membership services across suppliers; separate other independently supplied products |
| recursive_input_rule | Purchased federation representation may enter once for a stated service scope; use a finite supplier dataset and remove overlapping native resources, without recursively recounting all downstream members |
| upstream_dataset_requirement | Utilities, actual materials, digital provision, meeting/travel supply, capital manufacture/maintenance/end-of-life and all actual waste treatment with declared stages |
| disclosure | Member class and entitlement intervals, cycle and service evidence, sites/homeworking/outsourcing, supplier stages, residual capacity, lifetime and allocation, recipient-side use and exclusions |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_function | Include enrollment/renewal, governance, member consultation, representation/negotiation, research and information dissemination within the declared bundle; separate standalone products and preserve the contractor-public-relations interface. | un-cpc95110-3; ilo-employers; un-cpc95-3 |
| boundary_physical | Include attributable office/meeting operation, preparation and failed/repeated work, digital infrastructure, printing, staff/delegate travel, relevant premises/equipment manufacture, maintenance and end-of-life, and waste treatment. Add actual fuel, refrigerant, cleaning chemical, food and material exchanges as separate atomic rows when used. No zero-resource assumption for unpaid volunteers or remote work. | ghg-product-2011 |
| boundary_overlap | Complete purchased venue/cloud/transport/representation datasets and their covered native utilities/assets are exclusive for the same stage. Record supplier stages, geographic and technical scope before substitution. A room-hour contract may omit catering, travel or building manufacture; fill those uncovered stages explicitly. Selected tap water is factory production; actual factory-to-site distribution, stocks/losses, source mix and all-user responsibility require a separate measured quantity and stage bridge. Add only uncovered actual delivery stages, avoid overlap with utility/asset/complete supplier stages, and retain unknown bridges as study gaps rather than assuming factory and meter volumes equal. | ghg-product-2011 |
| boundary_completion | Follow service-related travel and consumed materials to treatment; assess recipient-device/network use attributable to receiving information and disclose included or justified excluded scope. Do not include the member companies' entire production or speculative policy-induced economic changes in this attributional service inventory. | ghg-product-2011 |
| boundary_supplier_R | For every supplier dataset declare its native reference quantity R, reference unit, property and covered stages. Convert the actual assigned input into the same physical basis and use input / R as the dataset multiplier; if the actual and native properties differ, require the supplier-specific conversion before linkage. Divide the class cycle inventory by H exactly once: either expand cycle suppliers then normalize, or normalize their input amounts then expand, never both. | ghg-product-2011 |
| boundary_gaps | Screen all actual activities, including association-owned transport/heating, cooling leakage, printing and events. An evidenced absent route is not applicable; an applicable unmeasured route is a gap. Disclose and justify exclusions and assess their significance without imposing an invented universal cutoff. | ghg-product-2011 |

## 6. Process Inventory Structure

These atomic flow examples describe conditional resource routes, not a prescribed office kit or complete universal inventory. Use measured amounts; no transferable energy-per-member benchmark is established by the cited sources. Add other actual specific exchanges and their protocol/property/unit/evidence before claiming completeness. UUID-bearing candidates apply only to the stated identity and technical scope; other geographies or supplies require suitable independently checked identities.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| service | Membership administration and collective service | required | All covered member-service delivery | foreground_production | per reference flow |
| digital | Member information platform | conditional | Outsourced compute route actually used | foreground_support | per reference flow |
| representation | Representation meetings and travel | conditional | Actual venue and transport routes used | foreground_support | per reference flow |
| assets | Durable office equipment | conditional | Equipment lifecycle not already in supplier datasets | foreground_support | per reference flow |

### Process: Membership administration and collective service (`service`)

#### Inputs

##### Product flows

###### Office electricity (`office_electricity`)

For actual low-voltage (<1 kV) grid-average Chinese AC supply only; select the actual supply dataset for another scope. Include office equipment, lighting and attributable standby after removing supplier-covered stages.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value / MJ
- Amount rule: 3.6 times allocated metered kWh divided by H
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ghg-product-2011`

###### Purchased space heat (`purchased_heat`)

Include only purchased delivered heat; fuel and combustion belong upstream when already covered. Own boilers require separate actual fuel and species-emission rows.

- Selected flow: District heating, delivered hot water heat
- Flow property / unit: Energy / MJ
- Amount rule: Allocated delivered MJ divided by H
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ghg-product-2011`

###### Office tap water (`tap_water`)

The retained selected identity is Production mix, in factory with a mass reference, not a delivered-to-premises flow. Its verified secondary property is 0.001m3 per kg of that factory output only; it proves neither equal factory/site quantities nor distribution coverage. Reconcile actual per-source factory injections, distribution storage/carryover, losses and deliveries to every user before assigning factory-equivalent quantity to this service class. Add actual uncovered pumping, treatment, infrastructure, transport and distribution-loss support once; remove only proved supplier-bundled stages. Unknown source, delivery scope or quantity/stage bridge is a study gap, not assumed equal volume or a default loss factor.

- Selected flow: Tap water `3a8411b6-e476-4f98-9d77-0d492661a07f`
- Flow property / unit: Volume / m3
- Amount rule: Source- and stock-traced factory-equivalent m3 assigned to this class, including its evidenced distribution-loss responsibility, divided by H; site meter/landlord delivery volume alone does not establish this factory quantity
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ghg-product-2011`

###### Uncoated printing paper (`office_paper`)

For matching uncoated woodfree paper used in notices and representation documents. Coated paper, ink and envelopes are separate actual inputs. Apply stock_consumption to unused raw-paper stock and all external raw-paper receipts, including donations and unused returns. Printed/distributed notices and rejects/losses retain their consumed paper; they are not unused stock transfers. Reconcile work-in-progress/finished-notice carryover and original burden assignments across cycles, retaining assigned delivery/disposal tails once.

- Selected flow: paper, woodfree, uncoated `58075527-56bb-4c6a-a78a-7d1a3f1db2da`
- Flow property / unit: Mass / kg
- Amount rule: Assign C_use + B0 - B1 in kg to the class and divide by H once; C_use = U0 + E - U1 - X, with unused raw-paper stocks U0/U1, all external raw-paper receipts E and mutually exclusive external unused-stock departures X; cancel internal movements
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Completed member-service availability (`member_service`)

One eligible member of the declared class receives the bundle. Annual H is raw class output; normalized output is exactly one hour.

- Selected flow: Defined business and employers organization membership service
- Flow property / unit: Service duration / h
- Amount rule: 1 h
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_members`
- Sources: `ghg-product-2011`

##### Waste flows

###### Sanitary wastewater transfer (`office_wastewater`)

Record the measured or water-balance-supported actual sewer transfer and treatment destination; transfer is not a direct elementary emission.

- Selected flow: Sanitary wastewater to sewer
- Flow property / unit: Volume / m3
- Amount rule: Allocated sewer m3 divided by H
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

###### Waste uncoated paper (`waste_paper`)

Record paper discarded during service production and its actual recycler/incinerator/landfill recipient; no automatic avoided-virgin-paper credit.

- Selected flow: Waste uncoated office paper
- Flow property / unit: Mass / kg
- Amount rule: Allocated weighed waste-paper kg divided by H
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`

##### Elementary flows

### Process: Member information platform (`digital`)

#### Inputs

##### Product flows

###### Purchased virtual CPU computation (`cloud_compute`)

Only for a supplier-metered vCPU-hour route for member portal/research/information tasks. Fix vCPU configuration, memory, region, utilization and supplier stages; storage and data transfer need separate specific exchanges when not covered. Measure computing quantity, not instance clock time alone: segment actual instance use at each vCPU-count/configuration change, and distinguish instance-hours from already metered vCPU-hour. Match CPU architecture/performance class, allocated vCPU count, memory, region, utilization basis and supplier stages; equal vCPU-hour is not automatic functional equivalence across configurations.

- Selected flow: Virtual CPU computation service
- Flow property / unit: Computing time / vCPU-hour
- Amount rule: Assigned actual computing vCPU-hour after telemetry reconciliation and one required unit conversion, divided by H
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Representation meetings and travel (`representation`)

#### Inputs

##### Product flows

###### Purchased meeting-room use (`meeting_room`)

Fix room size, capacity, location and included equipment/utilities. Include preparatory time; allocate multipurpose meetings by agenda/staff-time evidence and avoid adding covered electricity twice.

- Selected flow: Meeting-room occupancy service
- Flow property / unit: Time / h
- Amount rule: Attributed occupied room h divided by H
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_meetings`
- Sources: `ghg-product-2011`

###### Rail passenger travel (`rail_travel`)

For actual staff/delegate rail journeys attributable to representation/member consultation, including return legs. Declare train type and geography; do not count a whole train as one passenger.

- Selected flow: Rail passenger transport service
- Flow property / unit: Passenger distance / pkm
- Amount rule: Sum actual passenger km attributable to the class divided by H
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`
- Sources: `ghg-product-2011`

###### Air passenger travel (`air_travel`)

When actual flight travel occurs; record legs, passenger count, distance method, cabin and haul class, and supplier emissions scope. Do not substitute rail intensity for flights.

- Selected flow: Air passenger transport service
- Flow property / unit: Passenger distance / pkm
- Amount rule: Sum actual passenger km attributable to the class divided by H
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Durable office equipment (`assets`)

#### Inputs

##### Product flows

###### Laptop lifecycle share (`laptop_lifecycle`)

Only actual matching laptops not embedded in another supplier dataset. Include manufacture, maintenance and end-of-life once over observed service life; electricity remains separately metered. Do not charge one new laptop every member-hour. Use one full-lifetime ledger spanning all users, projects and idle intervals; borrowed/leased assets require supplier allocation rather than zero manufacture. On early retirement reconcile remaining burden and actual end-of-life responsibility, without silently transferring it to hypothetical future users. If lifetime and end-of-life data have separate native references, bridge each R to the same actual asset share; never apply a whole disposal event to every member-hour.

- Selected flow: Laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Sum asset quantities times reporting-period lifetime share times class-use share divided by H
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Office-building structure lifecycle share (`building_structure`)

For actual occupied office-building structure not included in rent/venue/supplier datasets. Fix building type, floor-area definition, locality, structural scope, construction year and expected/observed lifetime. Link actual embodied structure manufacture, structural maintenance and end-of-life once using its native area/whole-building reference; fitout and operation are separate where absent from that supplier scope. Rental payments are not square metres or lifecycle inventory.

- Selected flow: Office building structure
- Flow property / unit: Area / m2
- Amount rule: Sum actual building area times reporting-period lifetime fraction times class occupancy share divided by H; apply cp_building and the supplier R bridge
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_building`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows


## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocation_subdivide | First separate membership services from independent training, certification, events, consultancy and other output using activity records and submetering. Assign dedicated resources directly; do not remove a purchase merely because it is funded by a grant or dues. | ghg-product-2011 |
| allocation_causal | For shared facilities use submetering or justified floor-area-time/occupancy drivers; for staff-supported resources use recorded task time, for digital use measured utilization, for transport use actual trip purpose and passengers. Within one homogeneous equal-entitlement membership class, common collective-service resources are divided by H. Distinct tiers and federation/enterprise classes require recorded activity splits before normalization. | ghg-product-2011 |
| allocation_closure | For each shared resource record all class/product shares plus unassigned residual; shares must be nonnegative and sum to one. Residual capacity and consumed failed work retain documented responsibility; missing output or inactive membership cannot make consumption disappear. An assumed equal split requires justification and sensitivity testing. | ghg-product-2011 |
| allocation_fallback | If no defensible physical driver exists, disclose and justify economic or other relational allocation with sensitivity against alternatives. Dues, grants and turnover may be disclosed allocation evidence; membership payments, grants, donations and other financial transfers never create a physical flow or membership duration. No credit for lobbying success, member-company growth, donation or presumed avoided emissions. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_members | service | member_service | entitlement and delivery ledger | pseudonymous direct-member id; class; rights; start/end/suspension/tier timestamps; timezone; service-cycle outputs | Reconcile member register to entitlement contracts, governance/consultation/negotiation/information delivery and continuity records; de-duplicate overlapping intervals per member/class; compute H from actual eligible elapsed hours | h | each change; annual reconciliation | complete consecutive year and partial intervals | all covered branches and channels | per reference flow | independent count reconciliation, delivery evidence, exceptions and protected audit extract |
| cp_utilities | service | office_electricity; purchased_heat; tap_water | meter and invoice | dated meters; actual kWh/MJ/m3; site; voltage; supply; covered stages; allocation driver; water factory/source G_s, all deliveries D_j including other users/exports, distribution S0/S1 and original stock burden, actual loss L on compatible measured basis, source/user attribution and delivery-stage coverage | Reconcile invoices and meter deltas; subtract landlord/supplier overlaps; assign class share using justified drivers; retain raw totals. For factory-scope tap water, reconcile every actual external source once and all deliveries/storage/losses using water_delivery; internal movements cancel and source/stock provenance is retained. Site or landlord meter D is not factory G. Attribute the selected source and actual losses among all users/classes plus residual/carryover responsibility without duplicating closing stock or recharging opening original burden. Map assigned factory-equivalent volume through the identity-specific secondary property and actual positive native R; add actual uncovered delivery pumping/treatment/infrastructure/transport stages once, subtract only proved supplier-covered stages, and retain unknown source/quantity/loss/stage bridges as gaps, not defaults | kWh; MJ; m3 separately on declared compatible water reference conditions | monthly and water stock/movement reconciliation | same complete cycle as H with water original-burden carryover | all attributable offices, remote-work and owned meeting sites and measured factory-to-site distribution boundary, including all sources/users | per reference flow | meter coverage/calibration, missing periods, conversion and allocation worksheet; factory/source and distribution balance, stock burden ids, all-user closure, actual loss evidence, native R/property and supplied/uncovered stage matrix |
| cp_materials | service | office_paper | unused raw-stock, external-receipt and print-burden ledger | grade; unused raw U0/U1; all purchased/donated/unused-return receipt E; external unused return/transfer X with exclusive movement id; internal origin/destination; raw-paper-equivalent WIP/finished-notice B0/B1; print/distribution/reject/loss quantities; class/cycle and original burden id; delivery/disposal scope | Reconcile all external raw-paper receipts, stock and print records using stock_consumption; count each external unused departure once only when it leaves responsibility, and cancel internal movements. Do not subtract issued documents or rejects/losses as unused departures. Track WIP/finished carryover with original burdens and assign its service cycle; do not charge paper again on later distribution/disposal. Purchased printed products remain a distinct supplier product and cannot also be raw-paper receipt E; add actual ink/envelopes separately | kg | each receipt/movement/printing and annual close | same complete cycle as H with opening/closing carryover reconciliation | all own and contracted printing not already covered; consolidated internal transfers | per reference flow | receipt and donation/return evidence; scales/specification; unique movement/lot ids; raw-stock and WIP/finished balance; burden/class/cycle and delivery/disposal reconciliation |
| cp_waste | service | office_wastewater; waste_paper | destination and quantity ledger | stream; volume/mass; recipient; dates; treatment route; class share | Measure each stream separately; use documented sanitary water balance only where direct sewer metering unavailable; retain evaporation/other destinations; no automatic input-output equality | m3; kg separately | each collection; monthly balance | same complete cycle as H | actual workplaces and treatment handoff | per reference flow | transfer tickets, balance assumptions and recipient evidence |
| cp_digital | digital | cloud_compute | supplier telemetry | vCPU configuration; hours; memory; utilization; region; storage/network scope; task/class; supplier lifecycle stages; compute instance/segment ids, actual allocated vCPU counts, elapsed seconds, resize/configuration history, raw metric unit and native supplier R basis | Obtain supplier usage and stage boundary; reconcile invoices to telemetry and task allocation; separately collect uncovered storage/network/recipient-side stages; for computing only, use cloud_computing_time to reconcile actual instance intervals or already metered vCPU-hour once, with matched configuration and positive native R; never multiply metered vCPU-hour by vCPU count again | vCPU-hour | monthly | same complete cycle as H | member portals and attributable outsourced computation | per reference flow | supplier specification, usage export, overlap matrix and uncertainty |
| cp_meetings | representation | meeting_room | venue activity log | room id/size/capacity; occupied/preparation h; agenda; class; included utilities/assets | Reconcile bookings to actual use and preparation; allocate mixed-purpose meetings; compare supplied venue stages to native resources | h | each meeting | same complete cycle as H | all attributable representation/member-consultation venues | per reference flow | booking/use records, agenda/time evidence, supplier-stage matrix |
| cp_travel | representation | rail_travel; air_travel | journey ledger | person count; origin/destination; actual legs/returns; distance basis; mode; train/cabin/haul class; purpose; class share | Reconcile tickets/expense and meeting records; sum each mode separately; use measured or documented route distance; allocate multi-purpose journeys and include failed travel | pkm | each journey | same complete cycle as H | staff/delegate supplier journeys and actual travel routes | per reference flow | tickets, route evidence, purpose allocation and mode-specific scope |
| cp_assets | assets | laptop_lifecycle | asset lifecycle ledger | asset model/count; commissioning/retirement; expected/observed useful life; maintenance; class-use hours; embodied dataset stages | Allocate each matching laptop lifecycle to actual period of service and class-use share; revise life when retirement evidence changes; reconcile ownership and supplier-covered stages | Item(s) | annual and retirement | same cycle with full life evidence | actual equipment supporting class delivery | per reference flow | asset register, lifetime rationale, lifecycle dataset, retirement and residual share |
| cp_building | assets | building_structure | building lifecycle and occupancy ledger | actual area and area definition; structural scope; construction/retirement and lifetime; all occupants/classes and idle area-time; landlord stages; supplier R | Reconcile floor plans, landlord/native supplier lifecycle stages and actual occupancy; allocate over all lifetime beneficiaries and idle responsibility; leased space receives the supported supplier share, not zero embodied burden; revise residual on early demolition and keep manufacture/end-of-life scope exclusive to supplied venue datasets | m2 | annual and material building/occupancy changes | same cycle with full-lifetime and all-occupant evidence | actual covered offices excluding already supplier-covered space | per reference flow | floor plans, lease/supplier stage records, lifetime basis, all-user area-time shares and closure |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| eligible_hours | member_service | H = sum of nonoverlapping eligible elapsed member intervals in h, within one fixed member class and rights package; H > 0; normalized output = 1 h | cp_members | h | ghg-product-2011 |
| class_normalization | all inventory rows except normalized member_service | For each specific exchange i, divide its cycle quantity assigned to the class by H; retain its native numerator unit and per-reference-flow basis | actual quantity; class share; H; relevant protocol | native exchange unit per reference flow | ghg-product-2011 |
| water_delivery | tap_water | On one compatible measured volume basis, sum_s G_s + S0 = sum_j D_j + L + S1: each actual external source G_s enters once, D_j covers every user and other-network export once, S0/S1 are actual distribution stocks, and L is evidenced actual loss, not an imposed fraction. Internal transfers cancel; trace the selected factory source and original stock burdens to actual delivered classes, loss responsibility and residual/carryover across all users. Closing stock remains reserved for later responsibility; opening stock retains its original burden without recreated production. Assigned selected-source factory-equivalent volume g_class is not automatically the selected site D or total G. For this verified identity only, assigned kg = g_class / (0.001 m3/kg); a matching mass-reference supplier with positive R_kg uses assigned kg/R_kg, or a verified compatible volume-reference supplier uses g_class/R_m3. Divide by H once, never again after already normalized input. Add actual uncovered delivery stages once and exclude only proved bundled stages; missing source/stock/loss/user/stage or reference-compatibility evidence remains a study gap, no assumed G=D or default loss | cp_utilities; H | factory-equivalent m3 per reference flow and matched supplier multiplier | |
| cloud_computing_time | cloud_compute | For each actual nonoverlapping instance/configuration segment i, c_i is its allocated vCPU count and t_i its measured elapsed seconds: computing Q = sum_i(c_i × t_i / 3600) vCPU-hour. Sum concurrent instances once per actual segment. If telemetry already reports vCPU-hour, use that quantity directly, not another multiplication by c_i; if it reports instance-hours, multiply each segment by its actual c_i once. Keep the metric/availability/utilization basis and configuration matched, with no generic utilization or performance conversion. Attribute Q to the class and divide by H once. Supplier expansion requires positive native R on the same vCPU-hour/configuration/stage basis or an evidenced compatible bridge; unknown bridges remain gaps, and already normalized input is not normalized again | cp_digital; H | computing vCPU-hour per reference flow | |
| electricity_conversion | office_electricity | MJ = measured kWh × 3.6 before class share and H normalization; do not convert a second time in the supplier link | cp_utilities; H | MJ per reference flow | ghg-product-2011 |
| stock_consumption | office_paper | All terms are kg: C_use = U0 + E - U1 - X. U0/U1 are only opening/closing unused raw paper; E includes every external raw-paper receipt, whether purchased, donated or returned unused. X counts only genuine unused raw stock returned/transferred outside responsibility, in mutually exclusive outbound categories; internal movements cancel. Printed/distributed documents and rejects/losses remain consumed paper, never X. For service-cycle attribution, assigned kg = C_use + B0 - B1, where B0/B1 are opening/closing raw-paper-equivalent WIP/finished-notice carryover bearing original burdens for later assignment; exclude distributed documents, rejects/losses and already assigned burdens from carryover. Allocate assigned kg to the class and divide by H once. Carry original burden ids between cycles and retain assigned delivery/disposal tails once, without recreating raw paper on later issue/treatment; investigate negative balances and never mix purchased printed-product supply with native raw-paper receipts | cp_materials; H | kg per reference flow | ghg-product-2011 |
| lifetime_share | laptop_lifecycle | Per asset, period fraction = attributable service time in reporting cycle / total expected service lifetime in the same time unit; multiply quantity and class-use share, then divide by H; reconcile all periods and all beneficiary classes/products plus idle residual over the entire asset lifetime, cap cumulative lifecycle assignment at one whole asset and revise on retirement | cp_assets; H | Item(s) per reference flow | ghg-product-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | reference output | Verify member entity, fixed rights, actual collective delivery and nonoverlapping intervals; publish aggregated totals without personal member records | cp_members |
| dq_completeness | every process | Reconcile all sites, volunteers, remote channels, events, printing, assets and travel to the process map; distinguish absent, estimated and missing exchanges | activity screen and protocol coverage |
| dq_sources | supplier datasets | Match geography, period, technology, numerator unit, lifecycle stages and intended use; unverified candidate UUID does not establish an adequate background model | provider documents and identity evidence |
| dq_uncertainty | important resources | Collect actual readings and uncertainty/coverage; derive resource-specific intervals from meters, allocation and missing-period estimates. No generic office-resource range is supplied because the sources do not establish one | measurement and sensitivity worksheet |
| dq_reproducible | normalization and allocation | Retain raw totals, all shares and residuals, H and conversion steps for independent recalculation; carry uncertainty without replacing unmeasured actual routes by zero | protocol records and calculation workbook |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validate_scope | Verify actual business/employer interests, membership-supplier role and service bundle; classify mixed/standalone products separately rather than assuming every activity of an association belongs here. | un-cpc95110-3; un-cpc95-3; ilo-employers |
| validate_denominator | Require H > 0, actual entitlement/delivery, unique member/class intervals and complete reporting-cycle reconciliation; output must be 1 h and every inventory row per reference flow. Reconcile class splits and actual clock changes. | ghg-product-2011 |
| validate_inventory | Each row must be one specific exchange with compatible property/unit, amount, protocol and actual route. Confirm UUID identity and supplied geography/technical scope independently; missing identities, missing data or unsupported conversions remain disclosed gaps. | ghg-product-2011 |
| validate_boundary | Require supplier/native overlap and upstream/lifetime/waste checks, complete allocation shares including residual, and a justified screen of omissions. Validate output class equivalence before any aggregation or comparison. | ghg-product-2011 |
| validate_claims | Membership intensity does not measure policy effectiveness, social value, legal compliance or environmental superiority. No complete-dataset or comparative claim while applicable routes or material uncertainties remain unassessed. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional membership-service dataset with one-hour output for one declared direct-member class |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Modelling matched business/employer membership-service consumption with declared rights, geography, period and boundaries |
| excluded_use | Substitution for professional/trade-union services, standalone training/PR products, arbitrary member company production, monetary flow, policy success/avoided-emissions or unqualified comparisons |
| required_metadata | Member entity/class/rights; mandate/sector/jurisdiction; eligible H and period; channel/site coverage; supplier stages; atomic exchanges and UUID status; resource totals; allocation/residuals; asset lifetime; excluded stages |
| required_quality_disclosure | Primary coverage, estimates, missing routes/identities, uncertainty, technical/geographic matching, lifecycle completeness and noncomparable class differences |
| update_trigger | Changed membership rights/class/mandate, delivery channel, membership mix, facility/energy/travel/digital supplier, material resource usage, lifetime or improved measurements |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc95110-3 | official_guidance | United Nations Statistics Division, CPC Version 3.0, subclass 95110, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/95110 | Category activities and third-party public-relations exclusion; no inventory factors |
| un-cpc95-3 | official_guidance | United Nations Statistics Division, CPC Version 3.0, division 95, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/95 | Division-wide exclusions of separately supplied accommodation, education, health/social and cultural/recreation/sports products |
| ilo-employers | official_guidance | International Labour Organization, About the ILO Bureau for Employers' Activities (ACT/EMP), https://www.ilo.org/bureau-employers-activities/about-ilo-bureau-employers-activities-actemp | Collective business representation, social dialogue and member-service context; no universal package, entitlement denominator or mandatory resource rate |
| ghg-product-2011 | standard | WRI/WBCSD, GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), chapters 6–9, https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General service functional-unit, attributable-boundary, primary-data, allocation and uncertainty principles; the member-hour and resource protocols are this PCR's operational specification, not measured industry factors |
