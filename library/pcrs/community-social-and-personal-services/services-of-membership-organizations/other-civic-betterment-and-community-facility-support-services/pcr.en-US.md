---
pcr_id: pcr.community-social-and-personal-services.services-of-membership-organizations.other-civic-betterment-and-community-facility-support-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Other civic betterment and community facility support services

## 1. Scope and Applicability

This PCR covers all three function families in `un-cpc30-95994`: membership-organization support for public causes/issues through public information/education and influence; patriotic association services including war-veteran associations; and organizational support for community, social and educational activities and facilities. It applies across providers, brands, communities, issues and delivery channels. Recipients may be members, committees, volunteers or the public; payment or paid membership is not a general eligibility requirement. Select by the actual supplied function, not by an organization's name or a political-advocacy label.

Public awareness and supporting a community learning activity are not automatically an independently supplied course. Separate independently supplied teaching, clinical care/social care, lodging, cultural/sport performances, facility construction/repair, commercial property management or venue rental products (`un-cpc30-95`). Coordination, volunteer mobilization, information, referral and governance support remain within the actual association-support function when they form its deliverable; their procured legal/technical/venue support can be upstream inputs with verified native references. Do not erase actual internal support merely because it involves a facility, or absorb the recipient facility's entire operation into the supporting association service. Respect more specific membership-service categories for separately classified human-rights, environmental and other special-group advocacy; preserve the explicit patriotic/veteran-association inclusion here.

Actual provider descriptions show different forms of support: local remembrance/community links (`rbl-branch-services`), volunteer connections and programme information (`american-legion-volunteer-services`), and advice/network support for hall committees (`acre-community-building-support`). These are examples of activities, not a brand boundary, mandatory delivery model, environmental rate or proof that every service a provider offers falls in this category. A hospital, house, class or legal case directly delivered by such an organization still needs its actual product boundary.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.services-of-membership-organizations.other-civic-betterment-and-community-facility-support-services |
| classification_refs | CPC 3.0 95994, Other civic betterment and community facility support services; context only |
| covered_products | Other public-cause/issue association services; patriotic and war-veteran association services; organizational support for community/social/educational activities and facilities |
| excluded_products | Independently supplied construction/repair, property management/hire, education, care, accommodation and culture/sport outputs; more specifically classified advocacy products; financial transfers and the supported facility's downstream product system |
| representative_product | One equivalent service-day of a specified civic/association/community-facility support function and scale/quality/channel configuration |
| production_route | Assess community/association need; verify information and responsibilities; coordinate volunteers/committees/partners and support delivery; actual meetings, communication and follow-up; shared office/digital/field support |
| market_state | Intangible support supplied to members, volunteers, committees or the public; subscription-funded, donation-funded, publicly funded or unpaid access does not change physical quantity |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Actual delivery or maintained availability of a specified civic-betterment or community-facility support function |
| How much | One equivalent service-day = 86400 elapsed seconds for one defined same-configuration service instance |
| How well | Declare function family and actual tasks; community/issue or patriotic/veteran context; supported activity/facility type and number; numeric scale/capability and service commitments; recipient eligibility; channels/languages and quality/acceptance evidence. No promised policy victory, social outcome or facility improvement |
| How long or cycle | Actual start/end timestamps within the study window, including timezone/offset, partial intervals, interruption and suspension; do not count calendar dates or employee shifts |
| reference_flow_link | civic_support_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Civic betterment and community-facility support service-day |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Actual provider/association role; function family and tasks; community/issue/context; supported activity/facility type/count; numeric scale/capability and acceptance criteria; recipient eligibility; access schedule/channels/languages; delivery versus maintained availability; dated intervals/timezone/interruption evidence; authored 86400-second unit; consolidated responsibility; allocation/partner/supplier and native-unit bridges; asset/stock/tail boundary; study period and representativeness |

Declare these in dataset metadata. This equivalent duration is authored here, not prescribed by the cited providers. Under cp_service, Q = actual same-configuration service seconds S / 86400. An eight-hour support session is at most one-third of the equivalent unit. Do not use public population, estimated unique attendees, donations, a committee's staff-hours, floor area alone or an organization's existence as Q. Service units require explicit function, magnitude, duration and quality (`ghg-product-standard-2011`).

Separate the three function families, materially different scale/capability, communities/issues, supported facility/activity scopes and channels. A fixed mixed package is possible only with an explicit substantive mixture and evidence that its duration realizes that same package; do not add unlike support intervals to make a generic association-day. The physical service instance is not multiplied by logos, volunteers, attendee count or co-delivering branches. A community hall being open for twenty-four hours does not prove twenty-four hours of the association's defined support service; require actual support delivery/availability evidence and responsibility. A dormant advice page or an unexecuted plan cannot establish time. Failed/cancelled/idle/preparatory activity retains attributable burdens but creates no fictitious Q; support actually supplied may count despite an unsuccessful wider civic goal. If Q is zero or unsupported, report the resource burden and uncertainty without normalized output.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| support_duration | reference product | Number of items | Item(s) | Under cp_service, clip actual support intervals to the window; subtract evidenced interruptions; deduplicate overlapping intervals of the same instance/configuration before summing elapsed seconds S; Q = S / 86400. Retain timezone, partial windows and actual function/scale. |
| same_basis | all inventory rows | Row-specific property | Row unit per reference item | Attribute physical/native-service period quantities to the selected support configuration, then divide by its Q once; retain unsupported quantities as unknown. |
| energy_conversion | office_electricity | Net calorific value | MJ | Convert measured kWh by MJ = 3.6 × kWh before normalization. Preserve the selected electricity flow's verified energy reference. |
| water_conversion | tap_water | Mass | kg | Convert volumetric primary supply records only with a documented supply-specific density rho and conditions: kg = m3 × rho. No default density or silent mass/volume substitution. |
| transport_basis | rail_travel; air_travel | Passenger transport work | passenger-km | Sum actual passengers × leg distance by mode/class, with separate return legs; fares alone do not establish quantity. |
| supplier_basis | cloud_hosting; postal_delivery; venue_hire | Actual supplier-native service property | Native unit | Keep positive native R/unit, actual function/configuration/geography/stages and an evidence-backed bridge from activity to that unit. Room-hour, server-hour, letter and monetary payment are distinct bases. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Upstream acquisition/preparation for the defined support configuration, actual delivery/availability and follow-up, through attributable asset and waste end-of-life |
| starting_condition_role | cradle_to_service_delivery |
| product_classification_scope | All three CPC 3.0 95994 families, selected by actual function; independently supplied facility/education/care/other products are separated |
| recursive_input_rule | Consolidate the same association/partner support once. Dues, grants and donations are financing, not physical recursive service inputs; disaggregate actual partner work or use a verified non-overlapping native-reference dataset |
| upstream_dataset_requirement | Suitable supply/venue/ICT/travel/asset/treatment stages with compatible native R/unit/function/configuration; exclude already bundled foreground components and reject unsupported bridges |
| disclosure | Function/scale/channel and responsibility; supported facilities versus independently operated products; partners/beneficiaries; preparation/closing/failed/idle burdens; donated assets/materials; supplier scope and historical asset use; physical stocks/tails; exclusions and uncertainty |

Include needs assessment and information preparation, public-cause information/influence where actually supplied, patriotic/veteran-association coordination, committee/volunteer/partner support, activity/facility support information, delivery meetings and follow-up, and actual shared administration. The relative mix is selected and disclosed, not assumed identical across these functions. Actual providers describe both direct programmes and support activity; no source permits assigning an entire provider or recipient facility footprint to this one service. General service-boundary/allocation principles follow `ghg-product-standard-2011`; the equivalent day, configurations and detailed physical protocols are authored methods.

Supporting a facility through advice, volunteer coordination or fundraising does not automatically include constructing the building or every activity held there. If those are independently supplied outputs, assign their own resources/products and account for shared support completely. Support staff actually operating a booked meeting use the real venue-service input, not the whole venue's life cycle for every support instance. If the association itself supplies an independent construction/repair/hire/teaching/care product, separate it even when no fee is charged. Procured professional, cleaning or technical work actually used to deliver support can be a specific input; funds passed onward are not a physical exchange. In-kind donations have real upstream and downstream responsibilities, not zero burden because their purchase price is zero.

For supplier impact B_R covering positive native R units U, verify function, scale/configuration, geography/time and included stages; retain a documented activity-to-U bridge. Attributed raw period use x in U contributes B_R × (x/R) / Q. If the inventory already stores x/Q per reference flow, multiply only by B_R/R. Unknown R, a whole-provider total, fee or unsupported unit conversion remains unverified. For each responsibility slice use either the complete purchased service or disaggregated self-operated components, excluding duplicate materials, energy, venue/ICT assets or treatment stages.

For tap_water, the verified identity is at the production factory gate. Metered site/landlord supply does not establish the required factory-gate quantity or downstream delivery burden. Establish a documented network loss/quantity and stage bridge, including relevant stock/time changes and full-user allocation, then model missing distribution stages once with real native units. Inspect supplier bundles to avoid charging production, network energy or losses twice; a delivered-to-site dataset must have a verified compatible delivered reference. Unknown bridge or network coverage stays incomplete, not an assumed zero-loss or one-to-one link.

For each asset use lifetime burden B_life, evidenced total lifetime utilization U_all across all historical/current/future beneficiary outputs and selected-support use u in the window. Attribute B_life × u/U_all then divide by Q once. Include commissioning, maintenance, idle/failed capacity and retirement; preserve prior beneficiaries and avoid inventing full-capacity use. Free/donated/leased assets are not burden-free. State life, total use, changes, uncertainty and supplier coverage. Shared halls serve all independent users/activities, not only the supported association; owned and rented/supplier-provided asset burdens are mutually exclusive for the same duty.

Retain earlier preparation and later storage/disposal/treatment tails with a unique batch/asset/responsibility owner; cancelled or unsuccessful work remains in its responsible product/period and must not be erased by narrowing dates. Screen every actual route, and add each specific fuel, chemical, packaging, asset service, waste and elementary emission as a separate exchange when present; these minimum rows do not excuse omissions. No refrigerant identity or boiler route is presumed by association type. If onsite combustion occurs, add its actual fuel and separate pollutant-specific emissions with measured/factor evidence. For any actual refrigerant add chemical-specific consumed external supply and a separate full-stock release balance: external-origin unused stock opening + all external receipts - unused closing - disjoint unused exports/returns determines supply consumed; installed + unused + recovered opening stocks plus external bulk/charged-asset inflows less closing stocks and mutually exclusive external exports/in-boundary verified destruction determines release. Internal top-up/recovery/reuse cancels; asset-included initial charge is not new makeup supply. Off-boundary destruction shipment is one export, not also destroyed mass. Absence cannot be inferred merely because a default card is absent.

Staff/volunteer effort is a workload/allocation driver, not service Q or a material flow. Disclose default exclusion of unrelated commuting and personal consumption and assess material excluded activity. Do not credit alleged civic/policy/social effects or building energy savings as avoided emissions in this support inventory. Site sewage stays at its sewer connection; using plant-inlet data requires an evidenced volume/stage bridge and disjoint conveyance/loss/infiltration/treatment responsibility. No default secondary mass relation or site=plant shortcut is permitted.

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| civic_support | Actual civic, patriotic/association or community-facility support delivery | required | Selected same-function/scale configuration | reference support service | 1 Item(s) reference flow |
| field_support | Actual visits, meetings and community coordination travel | conditional | Attributable field travel occurs | support; no duplicate reference output | per reference flow |
| office_support | Shared premises, utilities and residual materials | required | Screen every actual delivery/support site | shared support | per reference flow |

### Process: Civic, association and community-facility support delivery (`civic_support`)

#### Inputs

##### Product flows

###### Paper for civic/community support communication (`office_paper`)

When this paper grade is actually consumed, retain unused raw stock U0/U1 and all external receipts R_raw, including purchased, donated and genuinely unused returned raw paper. Let X_raw be disjoint external unused supplier returns and transfers out. Raw depletion C_raw = U0 + R_raw - U1 - X_raw; cancel all internal transfers across consolidated sites. Used returned documents are waste, not unused receipts. Reconcile conversion into distributed documents, rejects/losses and unassigned work-in-progress/finished print by the batch responsibility ledger in cp_materials. Do not use purchases as consumption or add paper already included in purchased printing.

- Selected flow: paper, woodfree, uncoated `58075527-56bb-4c6a-a78a-7d1a3f1db2da`
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity of this specific exchange per reference flow; collect under cp_materials and divide the attributed study-period quantity once by Q.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`

###### External virtual-server hosting (`cloud_hosting`)

When outsourced, collect assigned virtual-server runtime and configuration; include storage/network separately if not bundled. Supplier footprints require a stated service basis and scope; fees are insufficient.

- Selected flow: Virtual-server hosting service
- Flow property / unit: Server runtime / server-hour
- Amount rule: Attributed quantity of this specific exchange per reference flow; collect under cp_digital and divide the attributed study-period quantity once by Q.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital`

###### Addressed letter delivery (`postal_delivery`)

When public-cause information, association notices or community-facility guidance is actually posted, record addressed-letter items by destination/service class, including failed delivery attempts and return legs actually charged or performed. Keep postage money separate from item counts; inspect whether printing, packaging and transport are bundled before adding their burdens.

- Selected flow: Addressed letter delivery service
- Flow property / unit: Number of letter deliveries / item
- Amount rule: Attributed addressed-letter delivery quantity per reference flow; collect under cp_distribution and divide the attributed study-period quantity once by Q.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_distribution`

###### Meeting-room hire actually used for support (`venue_hire`)

When a room is hired for actual support coordination/meetings, record the booked-and-used room function, capacity, area, time and supplier stages; retain nonrefundable cancelled/idle booking burdens without generating service Q. If venue hire includes utilities, cleaning or asset life-cycle stages, do not duplicate those components. An independently rented recipient facility is not automatically this support input.

- Selected flow: Community meeting-room hire service
- Flow property / unit: Supplied room occupancy time / h
- Amount rule: Attributed actual venue-service quantity per reference flow; collect under cp_venue and divide the attributed period quantity once by Q.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_venue`

#### Outputs

##### Product flows

###### Reference support service (`civic_support_output`)

One item is the authored equivalent of 86400 actual same-configuration support seconds. Q is established from the substantive delivery/availability ledger, not from calendar days, payments, staff-hours or attendance estimates. The fixed normalized output uses that collected evidence; providers do not prescribe this equivalent unit.

- Selected flow: Civic betterment and community-facility support service-day
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_service`

### Process: Visits, meetings and community coordination travel (`field_support`)

#### Inputs

##### Product flows

###### Passenger rail travel (`rail_travel`)

When rail travel occurs for the selected civic/community support service, sum travelled leg passenger-km and attribute the selected-profile share; do not use freight transport UUIDs.

- Selected flow: Passenger rail transport service
- Flow property / unit: Passenger transport work / passenger-km
- Amount rule: Attributed quantity of this specific exchange per reference flow; collect under cp_travel and divide the attributed study-period quantity once by Q.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_travel`

###### Scheduled passenger air travel (`air_travel`)

When flights occur, retain origin/destination, distance, class and passengers. Document aviation non-CO2 treatment separately and do not conceal it in the activity amount.

- Selected flow: Scheduled passenger air transport service
- Flow property / unit: Passenger transport work / passenger-km
- Amount rule: Attributed quantity of this specific exchange per reference flow; collect under cp_travel and divide the attributed study-period quantity once by Q.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_travel`

### Process: Premises, utilities and residual materials (`office_support`)

#### Inputs

##### Product flows

###### Metered office electricity (`office_electricity`)

For low-voltage grid-average supply to users, convert metered kWh to MJ and attribute the selected-profile share. This confirmed flow describes CN supply; use a verified appropriate identity for another region or supply route.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Attributed quantity of this specific exchange per reference flow; collect under cp_utilities and divide the attributed study-period quantity once by Q.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_utilities`

###### Purchased district space heating (`purchased_heat`)

Only when purchased heat is supplied; collect delivered heat and avoid boiler-fuel double counting. Do not substitute an industrial heat route without applicability evidence.

- Selected flow: District space-heating service
- Flow property / unit: Delivered thermal energy / MJ
- Amount rule: Attributed quantity of this specific exchange per reference flow; collect under cp_utilities and divide the attributed study-period quantity once by Q.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_utilities`

###### Supplied tap water (`tap_water`)

The selected flow is a production mix at the factory gate, not proof of water delivered to the support site. Collect actual site/landlord delivery D and separately establish required factory-gate water mass G from supplier/network records: document the delivery route, quantity/loss relationship, measurement-period and network-stock changes where relevant, and allocation across all network beneficiaries. Convert volumetric records with water_conversion only when needed and evidenced; a density conversion does not establish G/D or distribution scope. Link G at the factory gate to this flow, while adding actual downstream distribution stages/exchanges once when absent from the supplier data. A complete delivered-supply dataset needs a verified delivered reference/function/configuration and may replace the overlapping factory/distribution components; do not add those components again when bundled. Retain raw site D separately. Unknown delivery stages, losses, allocation or G-to-D bridge remain a disclosed incomplete study requirement; never assume G = D, zero loss or a default intensity.

- Selected flow: Tap water `3a8411b6-e476-4f98-9d77-0d492661a07f`
- Flow property / unit: Mass / kg
- Amount rule: Required factory-gate water mass for the attributed site supply, established under cp_utilities using the evidenced factory-to-site quantity/stage bridge and divided by Q once; unverified bridge or delivery stages remain incomplete.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_utilities`

#### Outputs

##### Product flows

###### Recovered paper leaving for recycling (`recovered_paper`)

Only for sorted paper accepted by a recycler as a recovered product; the verified identity is a Product flow. Collect actual handover mass and grade; do not assign it to mixed refuse or automatically credit virgin-paper substitution.

- Selected flow: Waste paper `55842481-6771-4f13-a54b-02354a7d88de`
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity of this specific exchange per reference flow; collect under cp_waste and divide the attributed study-period quantity once by Q.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`

##### Waste flows

###### Residual mixed office refuse (`mixed_refuse`)

When present, measure residual waste after separate collection; link actual treatment. Hazardous cartridges and electronics require separate atomic rows and routes.

- Selected flow: Mixed municipal office waste
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity of this specific exchange per reference flow; collect under cp_waste and divide the attributed study-period quantity once by Q.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`

###### Sewage sent to treatment (`sewage`)

Collect volume at the office site's sewer connection and identify the receiving network/treatment. An estimate requires the full calc_sewage balance and uncertainty. This site-boundary waste flow has no selected UUID. A treatment-plant-inlet identity is usable only with a verified stage/volume bridge assigning conveyance, losses, infiltration/inflow and their treatment burdens to this site's share without overlap; never assume site discharge equals plant inlet volume. Keep the site's measured volume separate from downstream volumes. Do not use a default density or a secondary mass relation without specific evidence. This is a waste flow, not direct discharge to the environment.

- Selected flow: Untreated office sewage at site sewer connection
- Flow property / unit: Volume / m3
- Amount rule: Attributed quantity of this specific exchange per reference flow; collect under cp_waste and divide the attributed study-period quantity once by Q.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`

## 7. Allocation and Co-product Handling

Disaggregate task/site/partner responsibilities first (`ghg-product-standard-2011`). Complete pools include all actual beneficiary outputs: the selected support configuration, other civic/patriotic/community support, independently supplied education/care/construction/hire/other products and recipient activity users where genuinely sharing resources. Meter direct use; use justified area × occupied-time for premises, measured runtime/storage/traffic for ICT, and recorded support effort for common administration. All output shares sum to one with actual driver units, full denominators and uncertainty. A large hall-support programme and one local association session are not interchangeable service-days. Do not allocate by donations, uncertain public reach or membership count for every resource.

For jointly supported activities/facilities, distinguish the association's support operation from independent recipient product operations. Allocate actual shared coordination/venue/asset burdens to all relevant beneficiaries rather than charging the current support programme the whole hall, or zero because the hall belongs to someone else. An indivisible combined-support product needs an explicit fixed function/scale mixture; otherwise keep a single-function result inconclusive. Coalition/branch delivery is counted once and contributors' resources reconcile. Mixed-purpose fundraising supports all actual outputs; passing money to a partner is not a physical input, but actual procured partner support uses its native reference once.

Recovered paper retains the real grade, receiver and chosen recycling approach with collection/treatment burden; sale value alone is no automatic credit. Grants, dues, fundraising receipts, policy changes, volunteer-hours pledged, facility asset value and alleged social benefit are not environmental co-products. In-kind materials/assets and future storage/treatment tails retain one responsible owner and their real burden.

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service | civic_support | reference support | function/scale/configuration and actual service-interval ledger | service-instance/configuration IDs; family/tasks; community/issue/context; supported activity/facility type and count; numeric scale/capability; recipient eligibility; channels/languages/schedule; quality/acceptance; timestamps/timezone; interruption/suspension; delivered versus maintained availability; joint responsibility; preparation/closing ownership | Verify actual specified support, not organizational existence or recipient-hall opening; clip intervals, subtract evidenced interruptions and take the union within each same-configuration instance. S is elapsed seconds and Q = S / 86400. Distinct same-configuration instances need distinct resource mapping; shared joint instances count once. Separate heterogeneous family/scale/channel configurations. Failed/cancelled/idle/preparation burden stays assigned but creates no false interval. Retain partial windows and the actual quality specification | elapsed second; item | every interval/quality/interruption change; window close | actual window and linked preparation/closing tails | all consolidated instances for the selected function/scale | per reference flow | dated specification, actual support/access/meeting/committee logs, timestamps, deduplication, interrupted periods and responsibility mapping |
| cp_materials | civic_support | paper | batch stock and responsibility ledger | batch/grade; U0/U1 unused raw stock; all external purchased/donated/unused-return receipts R_raw; disjoint unused external returns/transfers X_raw; internal movements; raw depletion; paper mass in unassigned WIP/finished stocks P0/P1; disjoint unassigned printed transfers X_print; distributed documents; rejects/losses/discard; supplier printing scope; burden owner and prior attribution | Weigh or reconcile each batch; C_raw = U0 + R_raw - U1 - X_raw; cancel internal movements. For raw-paper batches in this row, C_service = C_raw + P0 - P1 - X_print. P0/P1 carry only previously unassigned WIP/finished raw-paper burdens; X_print is an unused external printed-stock transfer to another responsible producer, excluding public/supporter distribution that realizes this service, and is never also an X_raw item. Reconcile C_service to distributed/used documents plus actual rejects, losses and discarded material attributable to that service. Retain carryover and disposal tails with one owner; do not charge a previously attributed batch again. Separate incoming finished printed products under their actual supplier service, including donations; never insert them as raw paper or duplicate supplier-included paper. Convert sheet counts only with documented area/grammage; attribute C_service then divide by Q once | kg | each receipt/transfer/use; period stocktake | same study window with linked opening/closing carryover | all consolidated delivery sites and printing responsibility | per reference flow | physical batch balance; origin/return evidence; WIP/finished reconciliation; distributed/reject mass; no duplicate burden or treatment tail |
| cp_digital | civic_support | hosting | supplier usage record | service/configuration; runtime; storage; traffic; supplier scope; allocation driver | Export measured tenant usage; verify supplier scope and convert to its stated service basis; split separate storage/network/asset services into atomic rows Aggregation: attributed hosting runtime / Q per reference flow | server-hour | monthly | same study window | all support tenants and suppliers | per reference flow | supplier usage report and boundary declaration |
| cp_travel | field_support | passenger travel | journey ledger | purpose; participants; mode; class; origin/destination; actual distance; legs; service/pool | Reconcile tickets and event/visit records; calculate each mode separately; retain unsuccessful or cancelled activity burdens actually incurred Aggregation: attributed passenger-km by mode / Q per reference flow | passenger-km | each journey | same study window | all attributable staff/volunteer/supporter journeys | per reference flow | journey evidence; distance method; no duplicate reimbursements |
| cp_utilities | office_support | electricity; heat; water | meter and landlord ledger | site; dates; meters; kWh; MJ heat; water mass/volume; rho and conditions; tenant shares; bundled scope; site delivered water D; factory-gate required water G; actual network/route; distribution stages; measured loss/quantity relationship; period/stock change; all network users/allocation; factory versus delivered supplier references | Reconcile meters/invoices and landlord totals; split each utility; convert electricity and water under section 4 Aggregation: attributed converted quantity for each utility / Q per reference flow For water, retain site D separately and establish factory-gate G from an evidenced route/quantity/loss/time-stock bridge and complete network-beneficiary allocation. Use G for the selected at-factory flow; model absent downstream distribution stages once with real native units. A complete verified delivered-supply bundle replaces overlapping factory/network components rather than duplicating them. Missing stage, loss or G/D evidence remains incomplete; no default loss, G=D, density or intensity is permitted. | kWh; MJ; kg; m3 | monthly | same study window; seasonal coverage | occupied and contracted support sites | per reference flow | meter calibration/reconciliation; density evidence; tenant allocation; factory/site meters and bridge; network stages/loss/stock/all-user allocation; native supplier boundary and overlap evidence |
| cp_waste | office_support | recovered paper; refuse; site sewage | transfer and boundary-specific water-balance ledger | stream/grade; solid mass; sewer-connection volume; receiving network and plant; supply/non-sewer use; separate downstream inlet volume; bridge evidence; conveyance/loss/infiltration responsibilities; treatment scope; uncertainty. All water sources, stock change, evaporation, exports, actual nonwater mass or water fraction, mixture density and uncertainty. | Weigh solid streams separately. Measure site sewage at the outlet or use calc_sewage with full evidence. Keep it at the site sewer connection. A plant-inlet dataset requires an evidenced stage/volume bridge and disjoint conveyance, loss and infiltration/inflow burdens; absent that evidence leave the site flow identity unresolved. No site=plant shortcut or default 1000 kg/m3 relation. Attribute each stream quantity and divide by Q once; reconcile downstream services to their native reference | kg; m3 | every collection; monthly site sewage | same study window | site boundary and explicitly identified downstream interfaces | per reference flow | transfer notes; site balance; network/plant bridge evidence; treatment overlap and uncertainty |
| cp_distribution | civic_support | postal_delivery | postal native-reference/activity ledger | actual addressed items; destination/class; attempted delivery/returns; supplier-native positive R/unit/function/configuration/stages; bundle scope; activity-to-unit bridge; supported configuration | Reconcile dispatch/return records; include actual consumed unsuccessful delivery service; distinguish letter count from postage money. Validate native service reference and stage overlap; attribute actual support quantities then divide by Q once | item | each dispatch/return; monthly reconciliation | same window with responsibility tails | all actual postal suppliers used for support | per reference flow | dispatch counts, return evidence, supplier native reference/bridge and bundled print/packaging/transport scope |
| cp_venue | civic_support | venue_hire | actual room-service and native-reference ledger | room/site; function; area/capacity; booked/used/cancelled/idle times; supplier scope; native positive R/unit/configuration/stages; consumed cancellation service; all shared users; activity bridge | Reconcile actual support meeting/booking records. Distinguish delivered support Q from room-service burdens consumed for cancellation/idle bookings. Verify room-hour or other true native unit with capacity/stages and add only non-overlapping supplier/owned components; attribute across all actual beneficiaries and divide by Q once | h | each booking; period close | same window with preparation/closing duties | real support venues and all relevant shared users | per reference flow | booking/use/cancellation evidence, native service basis, capacity/asset/utility coverage, complete shared-user denominator |
| cp_allocation | civic_support | shared functional resource responsibility | complete-beneficiary pool and lifetime ledger | all function/scale configurations and independent outputs; community/activity/facility users; total resource; direct/shared drivers with units; shares; coalition duplication; preparation/failed/idle/tail owner; B_life/U_all/u and historical beneficiaries; supplier overlap | Disaggregate first, then justify causal shares for all pool beneficiaries and reconcile to one. Keep support separate from recipient's independent facility/product footprint while including real shared burden. Preserve historical/idle/full-life responsibilities and future stock/treatment tails once. Attribute raw physical/native-service quantities to matched configuration, then divide by Q once | resource/driver-specific; dimensionless share | each pool/asset and window close | same resource window with explicit historical and future ownership | all shared sites, partners, recipient functions and assets | per reference flow | full denominator/units, causal mapping, joint-instance/resource reconciliation, lifecycle/ownership and supplier scope, sensitivity and unresolved splits |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_service | civic_support_output | S = sum of non-overlapping actual same-configuration support intervals per distinct physical service instance, clipped with interruption removal; Q = S / 86400. The equivalent unit is authored; no calendar-day, staffing, public-count or recipient-hall-opening substitution | cp_service | Q item | |
| calc_attribution | all inventory rows | Assign direct quantities and justified common-pool shares to all real beneficiary outputs, reconciling shares to one and preserving preparation/failed/idle/historical and future-tail responsibilities without creating Q | cp_allocation; row records | attributed physical/native-service quantity | |
| calc_normalize | all inventory rows | Non-reference amount = attributed raw period quantity / matched support-configuration Q once; reference output = 1 Item(s). An already normalized supplier-native amount is multiplied only by B_R/R; preserve each numerator unit | cp_service; row protocol; cp_allocation | row unit per reference flow | |
| calc_sewage | sewage | Prefer measured site sewer m3. Otherwise close the same site and period in kg: M_water = water in all delivered and other inputs + opening water stocks - closing water stocks - evaporation - other disjoint non-sewer water outputs. Include water in mixtures once and cancel internal reuse. Derive mixed sewage mass M_mix = M_water + measured nonwater mass or M_water / evidenced water mass fraction in (0,1]. Site volume = M_mix / measured or supported positive density of that mixture in kg/m3. Never use plant inflow or factory water production in place of site discharge. Require finite nonnegative quantities and review missing terms or unexplained residuals. Allocate across all users and normalize by Q once under calc_normalize. | cp_waste; cp_allocation; site stocks and mixture evidence | m3 per reference flow | |
| calc_paper | office_paper | C_raw = U0 + R_raw - U1 - X_raw; C_service = C_raw + P0 - P1 - X_print for unassigned raw-paper batch burden; internal transfers cancel and all terms are disjoint. Reconcile distributed use, rejects/losses and WIP/finished carryover; attribute C_service and divide by Q once | cp_materials; cp_allocation | kg paper per reference flow | |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | function and boundary | Retain all three eligible families, select actual supplied support, distinguish independent recipient products and more specific categories; provider examples cannot define the whole footprint | function/recipient map; CPC notes; actual service records |
| dq_profile | reference service | Real function/scale/capability/channel specification and quality; timestamped actual delivery/maintained availability with interruptions/partial windows; co-delivered instance count once | cp_service and acceptance/access/support logs |
| dq_quantity | all rows | Raw collection, actual stock consumption/attribution/conversion and one normalization; donations/payments/public effects are not quantity | physical and supplier-native records; cp_allocation |
| dq_materials | office_paper and tails | All external raw receipts including donations/unused returns; disjoint unused exports, internal cancellation, distributed/rejected paper and unassigned WIP/finished carryover with one burden/treatment owner | cp_materials; batch/return/distribution/stock/tail records |
| dq_supplier_asset | suppliers/assets | Positive native R/function/unit/configuration/stages and complete all-user/historical/full-life use; owned versus purchased overlap explicit; no automatic full hall footprint | native-reference and asset responsibility ledger |
| dq_routes | conditional exchanges | Screen real sites/channels/fuels/refrigerants and add specific exchanges/protocols only where real; absent data is not route absence or zero; full consumed-supply versus release balances required if a refrigerant is actually used | site/plant/utility/maintenance/supplier records |
| dq_identity | flow identity | Match actual type/property/unit/geography/boundary; count/time support is not reference-product identity; site sewage and plant inflow are distinct without proof | direct-read identity evidence and boundary bridge |
| dq_precision | important exchanges | Complete actual study window and linked earlier/later burdens; uncertainty and applicable factors required; no unsupported universal intensity/range | metering, supplier data, factor/source and allocation uncertainty |

## 9. Validation Rules

Require actual eligible function, same-configuration function/scale/quality/channel specification and complete qualifiers. Verify delivered/maintained-availability timestamps, timezone/partial windows, interruption and co-delivery overlap rules, S/Q and Q > 0. The normalized reference is exactly 1 Item(s); no policy/civic outcome, money, attendee estimate, staff shift or building opening can replace it. Do not pool unlike families/scales or double-count joint service instances. Check every actual row amount against their raw protocols rather than assuming a fixed number of exchanges; required additions depend on actual routes.

All non-reference quantities use calculated_value/calculated_from_collection, native compatible numerator units, full attribution and one Q normalization. Reconcile paper raw/donated/unused-return receipts, unused transfers, distributed/rejected material and WIP/finished/storage/disposal tails. Reconcile all supplier-native R bridges, asset life/all beneficiaries/history/idle ownership and non-overlapping self-operated/purchased scope. If a route requires extra fuel/refrigerant/chemicals, actual consumed supply and separate emissions/stocks must be added, verified and normalized before completeness is claimed. A default absent card is not not_applicable evidence. For sewage require site-to-downstream stage/volume proof and no unsupported default mass conversion. Verify complete beneficiary allocation across support and independent recipient products; unsupported splits, identities, factors or service duration keep the result incomplete. Mechanical projection checks do not certify civic benefit, patriotism, community outcomes, scientific approval or comparability of unlike services.

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional civic-betterment, patriotic/association or community-facility support unit process, or explicitly aggregated support dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Supply the declared same-function/scale/quality/channel equivalent support service-day within a compatible study; explicit mixed configurations only |
| excluded_use | Entire association/recipient facility footprint by organization name; direct construction/education/care/property product substitution; efficacy/policy/civic-value certification; monetary/population reference quantities; alleged avoided emissions |
| required_metadata | Function family/tasks/community/context; supported activities/facilities/type/count; numeric capability/scale/quality; recipients/channels/languages; actual intervals/timezone/interruptions; authored equivalent unit; coalition/site/supplier/asset responsibility; native R bridges; physical stock and tails; full beneficiary allocation; period/representation |
| required_quality_disclosure | Actual support-duration evidence; exceptional/cancelled/idle/preparation burdens; independent-product and shared-user scope; missing identities/factors/routes; native-unit and asset coverage; donated inputs and tails; uncertainty and sewage boundary |
| update_trigger | Actual function/scale/channel/quality or supported-facility scope changes; recipient/partner/supplier/asset mixture change; new period; important duration, stock, attribution or evidence correction |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc30-95994 | official_guidance | UNSD, CPC 3.0, 95994: https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/95994 | Three eligible function families; category context, not an intensity or duration factor |
| un-cpc30-95 | official_guidance | UNSD, CPC 3.0, division 95: https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/95 | Independent accommodation/education/health-social/culture-sport product boundaries |
| rbl-branch-services | literature | Royal British Legion, Branches: https://www.britishlegion.org.uk/get-involved/membership/branches | Actual patriotic-association local community/remembrance support example; broader provider activities require separate classification |
| american-legion-volunteer-services | literature | The American Legion, Volunteer Opportunities: https://www.legion.org/get-involved/community-programs/volunteering/volunteer-opportunities | Actual volunteer coordination, referral and programme-information examples; independent medical/construction/other programmes not automatically this support product |
| acre-community-building-support | literature | ACRE, Vibrant village halls: https://acre.org.uk/vibrant-village-halls/ | Actual information, advice, governance/volunteer/funding and network support to community facilities; recipient-building operation and independent finance/construction not a universal support inventory |
| ghg-product-standard-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 6–9: https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General explicit service-unit, attributable-process and allocation principles; equivalent day and detailed stock/asset/bridge protocols are authored here |
