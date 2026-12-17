---
pcr_id: pcr.community-social-and-personal-services.services-of-membership-organizations.services-furnished-by-trade-unions
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Services furnished by trade unions

## 1. Scope and Applicability

This PCR covers employee-membership organizations' continuing service of representing workers' employment interests: bargaining, workplace representation, communicating members' positions, and organizing concerted action. It applies across unions, federations, sectors, countries and delivery channels; it does not prescribe a named organization or campaign. The category boundary follows `un-cpc30-95200`; collective bargaining concerns the employment relationship (`ilo-collective-bargaining-2014`).

The reference product is a continuing membership service package, including access and readiness as well as actual activity. Record its service entitlements and activity mix. One union's membership package is not automatically functionally equivalent to another's. Separately supplied accommodation, education, health/social care and cultural/sport services use their own categories (`un-cpc30-95`); separately marketed legal, insurance and financial products are also separated. Employer/business and professional association services are outside this employee-union category. Include internal representative briefings needed to deliver union services; do not relabel separately supplied courses as representation.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.services-of-membership-organizations.services-furnished-by-trade-unions |
| classification_refs | CPC 3.0 95200, Services furnished by trade unions; classification context only |
| covered_products | Continuing trade-union membership representation, negotiation, information and concerted-action organization services |
| excluded_products | Employer associations; professional associations; separately supplied accommodation, education, health/social care, culture/sport, legal, insurance and financial products |
| representative_product | One membership-year service package with documented workplace-representation and collective-service entitlements |
| production_route | Member intake and governance; representation/bargaining and information work; conditional collective action; office/digital/field support |
| market_state | Intangible service delivered over a defined eligibility period, face-to-face, remotely or through a disclosed mixture |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Continuing availability and delivery of the declared trade-union membership representation service package |
| How much | One membership-year service package: one eligible member for 365 eligible days |
| How well | Disclosed entitlement rules, representation jurisdiction and channels; documented access and activity mix; no guarantee of a settlement, wage gain or strike outcome |
| How long or cycle | 365 eligible member-days; the actual study window, joining/leaving dates and leap days are retained |
| reference_flow_link | union_service_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Trade-union membership-year service package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Service entitlement and exclusions; jurisdiction/sector; organization levels consolidated; study dates; eligibility definition and member-days; representation/information/collective-action mix; channel; member/nonmember beneficiary scope; allocation pools/drivers; upstream scope; geographic/temporal representativeness |

Declare these qualifiers in the foreground dataset. The item is the defined 365-day package, not one person, dues payment, staff-hour or monetary amount. A service UUID with a monetary denominator cannot identify this reference flow.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| membership_basis | reference product | Number of service packages | item | Under cp_membership, count each eligible person once per day within the actual window; sum eligible member-days D; Q = D / 365. Q must be positive. A 366-day window is not silently treated as 365 days. |
| same_basis | all inventory rows | Row-specific property | Row-specific unit per item | Every inventory amount is per reference flow. Raw period quantities are attributed to the membership product before division by Q under calc_normalize. |
| energy_conversion | office_electricity | Net calorific value | MJ | Metered electricity in kWh is converted by MJ = 3.6 × kWh before normalization. Preserve the verified electricity flow's energy property; do not enter kWh as MJ. |
| water_conversion | tap_water | Mass | kg | If primary supply records are volumetric, collect a documented density rho in kg/m3 for that supply and calculate kg = m3 × rho. Retain its source and conditions; never silently equate kg and m3. |
| transport_basis | rail_travel; air_travel | Passenger transport work | passenger-km | Sum actual passenger count × travelled distance for each leg; a return journey has two legs; retain mode and class. No conversion from fares without activity evidence. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Procurement of upstream supplies and support services for the defined union membership package, followed by union operations and attributable waste management |
| starting_condition_role | cradle_to_service_delivery |
| product_classification_scope | Employee-union services under CPC 3.0 95200; separately supplied category-excluded services remain separate outputs |
| recursive_input_rule | Consolidate local/regional/national union delivery once. A federation affiliation fee is a financial transfer; include its attributable actual support service once, by disaggregation or a non-overlapping upstream dataset. Do not re-input the same consolidated union service. |
| upstream_dataset_requirement | Link region/time/technology-appropriate supply and treatment datasets using their real physical/service units; inspect bundled heat, ICT, transport and waste scope before adding foreground exchanges |
| disclosure | State consolidated levels, beneficiary coverage, capital and leased-site treatment, outsourced activities, exclusions, cut-offs, data gaps and overlap checks |

Include organizing, bargaining preparation and unsuccessful negotiations, governance, member communication, workplace visits, membership administration, delivery-related travel, occupied offices, ICT and treatment of generated wastes. Activity is included because it supports delivery, irrespective of a favourable outcome. Purchased heat and onsite boiler fuel are separate supply routes; record only their actual contributions. Attributable processes, service delivery and shared-resource allocation follow the general approach in `ghg-product-standard-2011`; detailed membership and allocation protocols here are category-specific authoring rules.

Include attributable building/ICT equipment manufacture and end-of-life through documented service-life and utilization shares; a leased office is not burden-free. Where a support dataset already covers these stages, do not add them again. Collect separate atomic rows for each additional asset service, fuel, travel mode, refrigerant, paper grade, waste stream and elementary emission actually present. The rows below are a minimum screening inventory, not permission to omit a route that occurs. Staff/volunteer labour-hours are allocation and workload records, not a material or energy flow. Employee commuting and non-service personal consumption are outside the default product boundary; disclose exclusions and assess sensitivity if the goal includes them. Funds transferred as dues, donations, strike pay or compensation are not physical exchanges; include the attributable administration and actual procured goods/services. Do not credit wage increases, avoided employer production during strikes or claimed societal benefits as avoided emissions.


For every purchased support service, preserve the supplier native reference R and unit U. Retain an evidence-backed bridge from foreground activity to U; a server-hour, passenger-km, occupied-area-year and currency are not interchangeable. If supplier impact B_R represents R units U and attributed raw period activity is x units U, its contribution per reference flow is B_R × (x / R) / Q. When the inventory already stores x / Q per reference flow, multiply that amount by B_R / R without dividing by Q again. Missing unit bridges or a supplier total with no native denominator remain unresolved; do not fill them from payment amounts. Choose either a complete non-overlapping purchased service or disaggregated self-operated components for each responsibility slice. Purchased public-relations work remains an input classified by the provider service, not a second union-service output.

For each capital asset, retain lifetime burden B_life, expected total lifetime utilization U_all across every beneficiary, and attributable utilization u_member in the study window after the full member/nonmember split. Attribute B_life × u_member / U_all and divide by Q once. Revise expected utilization when evidence changes; preserve commissioning, idle capacity, failed activity and retirement burdens rather than deleting them from B_life. U_all is evidenced lifetime use, not a fabricated full-capacity total. Owned and rented/outsourced asset routes are mutually exclusive for the same asset burden and duty. Disclose life, utilization, all beneficiaries, uncertainty, landlord/supplier coverage and any unresolved capacity shares.

For tap_water, the verified identity is at the production factory gate. Metered site/landlord supply does not establish the required factory-gate quantity or downstream delivery burden. Establish a documented network loss/quantity and stage bridge, including relevant stock/time changes and full-user allocation, then model missing distribution stages once with real native units. Inspect supplier bundles to avoid charging production, network energy or losses twice; a delivered-to-site dataset must have a verified compatible delivered reference. Unknown bridge or network coverage stays incomplete, not an assumed zero-loss or one-to-one link.

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| union_delivery | Representation, bargaining, information and membership governance | required | All packages | reference service delivery | 1 item reference flow |
| field_delivery | Workplace visits, bargaining meetings and concerted-action logistics | conditional | Attributable travel occurs | field support; no duplicate union output | per reference flow |
| office_support | Offices, utilities and waste handling | required | Screen every occupied or contracted delivery site | common support | per reference flow |

### Process: Representation, bargaining, information and membership governance (`union_delivery`)

#### Inputs

##### Product flows

###### Paper for representation and member communication (`office_paper`)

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

#### Outputs

##### Product flows

###### Reference membership service (`union_service_output`)

1 item reference flow, representing the PCR-authored equivalent of 365 eligible member-days; this duration is not an external-source mandate. Q is calculated from the membership register, not from the count of dues invoices. The fixed normalized output is one of these defined packages; its collected evidence is the eligible-day ledger underlying Q.

- Selected flow: Trade-union membership-year service package
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_membership`

### Process: Workplace visits, bargaining meetings and concerted-action logistics (`field_delivery`)

#### Inputs

##### Product flows

###### Passenger rail travel (`rail_travel`)

When rail travel occurs for union delivery, sum travelled leg passenger-km and attribute the membership share; do not use freight transport UUIDs.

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

#### Outputs

### Process: Offices, utilities and waste handling (`office_support`)

#### Inputs

##### Product flows

###### Metered office electricity (`office_electricity`)

For low-voltage grid-average supply to users, convert metered kWh to MJ and attribute the membership share. This confirmed flow describes CN supply; use a verified appropriate identity for another region or supply route.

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

###### Onsite heating fuel (`natural_gas`)

Only for an onsite natural-gas boiler; collect fuel mass or convert measured volume using documented supplier conditions and density. Purchased heat contains no second foreground fuel input. Keep the full net supply in this row. Use only burner input for combustion calculations.

- Selected flow: Natural gas for office boiler
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity of this specific exchange per reference flow; collect under cp_combustion and divide the attributed study-period quantity once by Q.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_combustion`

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

###### External R134a supply actually consumed (`r134a_supply`)

Include only when externally acquired free bulk 1,1,1,2-tetrafluoroethane is actually consumed for the in-scope equipment or its handling. Track external-origin unused batches separately: S_consumed = U_ext_open + R_ext - U_ext_close - X_ext_unused; external receipts include purchased/donated bulk and verified unused returns, and unused external exports/returns are disjoint. Cancel internal unused transfers. Reuse of onsite recovered R134a is an internal movement and does not create new upstream supply. Exclude initial equipment charge already included in the asset/supplier dataset from this makeup-supply row; keep it in the physical release ledger. Reconcile actual withdrawals and documented handling loss, rather than equating purchases or equipment top-up to new supply or release. Retain supplier production/reclamation route and burden ownership; UUID remains unassigned. Separate charged equipment from bulk receipts. Use calc_r134a_supply for the lifetime share of initial manufacture. Do not add physical kg to manufacturing equivalents.

- Selected flow: 1,1,1,2-Tetrafluoroethane (R134a), bulk supply
- Flow property / unit: Mass / kg
- Amount rule: Attributed physical bulk supply consumed in the period (kg) / Q once, from cp_r134a_supply.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_r134a_supply`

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

##### Elementary flows

###### Boiler fossil carbon dioxide (`boiler_co2`)

If onsite gas combustion occurs, calculate from measured fuel carbon or a documented factor applicable to the actual boiler and fuel. Retain factor, units, oxidation treatment and uncertainty; no generic numerical factor is supplied here.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity of this specific exchange per reference flow; collect under cp_combustion and divide the attributed study-period quantity once by Q.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_combustion`

###### Boiler methane (`boiler_ch4`)

For onsite gas combustion, collect monitoring or an applicable documented boiler emission factor; calculate methane separately from carbon dioxide. Missing evidence is an unknown, not zero.

- Selected flow: Methane, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity of this specific exchange per reference flow; collect under cp_combustion and divide the attributed study-period quantity once by Q.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_combustion`

###### Boiler nitrous oxide (`boiler_n2o`)

For onsite gas combustion, collect monitoring or an applicable documented boiler emission factor; calculate nitrous oxide separately. Do not add boiler-stack emissions to purchased heat already including combustion.

- Selected flow: Nitrous oxide, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity of this specific exchange per reference flow; collect under cp_combustion and divide the attributed study-period quantity once by Q.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_combustion`

###### Air-conditioning refrigerant loss (`r134a_leak`)

Only if the occupied facility uses R134a: quantify release from the closed combined physical-stock ledger in cp_refrigerant, including installed charge, unused bulk and recovered stocks. Equipment top-up, recovery and reuse are internal transfers, not emissions. Distinguish actual verified exports/destruction and all remaining stocks. Other refrigerants require their own specific rows; record a blend by constituents when the modelling identity requires it.

- Selected flow: 1,1,1,2-Tetrafluoroethane (R134a), to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity of this specific exchange per reference flow; collect under cp_refrigerant and divide the attributed study-period quantity once by Q.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_refrigerant`

## 7. Allocation and Co-product Handling

Apply direct metering and task/supplier disaggregation first (`ghg-product-standard-2011`). Under cp_allocation, establish non-overlapping resource pools by site, organization level, service and period. Allocate shared electricity/heat by measured use, or documented floor-area × occupied-time shares where causally appropriate; allocate ICT by measured runtime/storage/traffic drivers, and administration by logged service effort. Do not use member count, dues or revenue for every resource by default. Shares for all outputs in a pool sum to one, including separately supplied excluded services; document allocation drivers and sensitivity.

For a bargaining/collective-service pool supporting members and nonmembers, retain the complete beneficiary population. Where covered worker-days genuinely describe the same entitlement and resource relationship, the member portion is the pool amount multiplied by eligible covered member-days / all covered worker-days; assign the remainder to a separately identified nonmember representation service. Count overlapping coverage only once within that pool. Membership Q still uses eligible member-days, never all covered workers. Different nonmember entitlements require subdivision or another supported driver, not forced equivalence. For indivisible public/collective benefits without a defensible split, report the whole pool and alternative allocation scenarios; mark the membership result inconclusive until its share is justified. Do not quietly charge all such burdens to members. Federated services and joint actions require one responsibility/allocation ledger across participating bodies.

Recovered paper is a material output with the actual recycler route; retain collection/treatment burdens and state the chosen recycling approach. Do not subtract a market credit merely because waste has sale value. Dues, donations, settlement money and strike benefits are not co-products. Publish the attribution ledger, not personal member records.

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_membership | union_delivery | reference service | eligibility ledger | pseudonymous member key; eligible start/end dates; suspension; entitlement class; window; daily status; duplicates | Reconcile daily eligible membership with access/charter records; segment joins/exits; retain leap days and deduplicate across consolidated levels Aggregation: Q = eligible member-days / 365; output 1 item per reference flow | member-day; item | daily status, period reconciliation | complete actual study window | all consolidated delivery levels and members | per reference flow | reconciled counts and independent totals without publishing personal identifiers |
| cp_materials | union_delivery | paper | batch stock and responsibility ledger | batch/grade; U0/U1 unused raw stock; all external purchased/donated/unused-return receipts R_raw; disjoint unused external returns/transfers X_raw; internal movements; raw depletion; paper mass in unassigned WIP/finished stocks P0/P1; disjoint unassigned printed transfers X_print; distributed documents; rejects/losses/discard; supplier printing scope; burden owner and prior attribution | Weigh or reconcile each batch; C_raw = U0 + R_raw - U1 - X_raw; cancel internal movements. For raw-paper batches in this row, C_service = C_raw + P0 - P1 - X_print. P0/P1 carry only previously unassigned WIP/finished raw-paper burdens; X_print is an unused external printed-stock transfer to another responsible producer, excluding member distribution that realizes this service, and is never also an X_raw item. Reconcile C_service to distributed/used documents plus actual rejects, losses and discarded material attributable to that service. Retain carryover and disposal tails with one owner; do not charge a previously attributed batch again. Separate incoming finished printed products under their actual supplier service, including donations; never insert them as raw paper or duplicate supplier-included paper. Convert sheet counts only with documented area/grammage; attribute C_service then divide by Q once | kg | each receipt/transfer/use; period stocktake | same study window with linked opening/closing carryover | all consolidated delivery sites and printing responsibility | per reference flow | physical batch balance; origin/return evidence; WIP/finished reconciliation; distributed/reject mass; no duplicate burden or treatment tail |
| cp_digital | union_delivery | hosting | supplier usage record | service/configuration; runtime; storage; traffic; supplier scope; allocation driver | Export measured tenant usage; verify supplier scope and convert to its stated service basis; split separate storage/network/asset services into atomic rows Aggregation: attributed hosting runtime / Q per reference flow | server-hour | monthly | same study window | all union tenants and suppliers | per reference flow | supplier usage report and boundary declaration |
| cp_travel | field_delivery | passenger travel | journey ledger | purpose; participants; mode; class; origin/destination; actual distance; legs; service/pool | Reconcile tickets and event/visit records; calculate each mode separately; retain unsuccessful or cancelled activity burdens actually incurred Aggregation: attributed passenger-km by mode / Q per reference flow | passenger-km | each journey | same study window | all attributable staff/volunteer/member delegate journeys | per reference flow | journey evidence; distance method; no duplicate reimbursements |
| cp_utilities | office_support | electricity; heat; water | meter and landlord ledger | site; dates; meters; kWh; MJ heat; water mass/volume; rho and conditions; tenant shares; bundled scope; site delivered water D; factory-gate required water G; actual network/route; distribution stages; measured loss/quantity relationship; period/stock change; all network users/allocation; factory versus delivered supplier references | Reconcile meters/invoices and landlord totals; split each utility; convert electricity and water under section 4 Aggregation: attributed converted quantity for each utility / Q per reference flow For water, retain site D separately and establish factory-gate G from an evidenced route/quantity/loss/time-stock bridge and complete network-beneficiary allocation. Use G for the selected at-factory flow; model absent downstream distribution stages once with real native units. A complete verified delivered-supply bundle replaces overlapping factory/network components rather than duplicating them. Missing stage, loss or G/D evidence remains incomplete; no default loss, G=D, density or intensity is permitted. | kWh; MJ; kg; m3 | monthly | same study window; seasonal coverage | occupied and contracted union sites | per reference flow | meter calibration/reconciliation; density evidence; tenant allocation; factory/site meters and bridge; network stages/loss/stock/all-user allocation; native supplier boundary and overlap evidence |
| cp_waste | office_support | recovered paper; refuse; site sewage | transfer and boundary-specific water-balance ledger | stream/grade; solid mass; sewer-connection volume; receiving network and plant; supply/non-sewer use; separate downstream inlet volume; bridge evidence; conveyance/loss/infiltration responsibilities; treatment scope; uncertainty. All water sources, stock change, evaporation, exports, actual nonwater mass or water fraction, mixture density and uncertainty. | Weigh solid streams separately. Measure site sewage at the outlet or use calc_sewage with full evidence. Keep it at the site sewer connection. A plant-inlet dataset requires an evidenced stage/volume bridge and disjoint conveyance, loss and infiltration/inflow burdens; absent that evidence leave the site flow identity unresolved. No site=plant shortcut or default 1000 kg/m3 relation. Attribute each stream quantity and divide by Q once; reconcile downstream services to their native reference | kg; m3 | every collection; monthly site sewage | same study window | site boundary and explicitly identified downstream interfaces | per reference flow | transfer notes; site balance; network/plant bridge evidence; treatment overlap and uncertainty |
| cp_combustion | office_support | boiler fuel and separate emissions | fuel/stack record | fuel mass/volume; conditions/density; boiler; carbon content; each pollutant factor with source/unit/version; measured emission. Record meter location, fuel grade, same-period opening and closing stocks, external receipts and unused transfers, burner readings, losses and non-fuel uses by destination, density, net calorific value and evidence. Record species mass or paired concentration and stack volume per interval, gas state, fossil carbon, oxidation, molar masses and capture. | Reconcile onsite fuel and monitoring; verify route-specific factor validity; retain each pollutant separately, upstream fuel supply separately Aggregation: attributed fuel and each separately calculated emission / Q per reference flow | kg; kg pollutant/kg fuel; kg/m3; m3 | monthly; each factor revision | same study window | actual onsite gas boilers only | per reference flow | fuel/stack records; factor applicability; upstream overlap check |
| cp_r134a_supply | office_support | external-origin R134a supply consumed | separate unused-batch ledger | batch origin; production/reclamation route; unused external-origin opening/closing stock; all external receipts including donations/unused returns; disjoint unused returns/exports; withdrawals; handling loss; internal transfer; equipment initial-charge ownership; recovered reuse. Initial fill by asset and original batch, uncovered manufacture stages, use by cohort, lifetime use and prior shares. | For external-origin bulk batches not already covered by equipment/asset supply, S_consumed = U_ext_open + R_ext - U_ext_close - X_ext_unused; cancel internal transfers and reconcile to actual withdrawals/handling loss. Do not count onsite recovered reuse as a new external receipt or duplicate initial charge. Attribute consumed external supply and divide by Q once; unused carryover remains stock. Keep physical fills separate from the lifetime manufacturing shares in calc_r134a_supply. | kg | every receipt/transfer/withdrawal and period close | same window with linked batches | bulk R134a supplied for in-scope equipment | per reference flow | supplier/batch and donation/return records; stock balance; no duplicate recovered or asset supply |
| cp_refrigerant | office_support | R134a atmospheric release | closed installed/unused/recovered physical-stock ledger | installed charge E0/E1; unused bulk U0/U1; recovered stock V0/V1; external bulk receipts; charged-equipment inflow; disjoint external unused bulk export; recovered export; charged-equipment export; verified destruction; internal top-up/recovery/reuse; pollutant identity; asset/supply owner; site share | Define T0 = E0 + U0 + V0 and T1 = E1 + U1 + V1. Release = T0 + all external bulk inflow + charged-equipment inflow - T1 - disjoint unused bulk export - recovered export - charged-equipment export - verified destruction. Internal top-up, withdrawal, recovery and reuse cancel; recovery retained onsite remains in V1 and is not also an export. All outflow terms are mutually exclusive: an off-boundary shipment to destruction is one export, not also destroyed mass; verified destruction within the closed ledger boundary is recorded only in the destruction term with its actual treatment responsibility. Reconcile batch and equipment logs; negative or unexplained balances remain unresolved, never forced to zero. Attribute release and divide by Q once; initial equipment charge is physical inflow here but not duplicated as makeup supply | kg | every service/transfer and period close | same window with all opening/closing stocks and tails | R134a equipment and all associated unused/recovered stores serving the union | per reference flow | maintenance/batch records; export/destruction certificates; full-stock reconciliation; asset/supply overlap proof |
| cp_allocation | union_delivery | common resource attribution | allocation ledger | pool ID; service/site/level; resource total; driver unit; all outputs; member and nonmember covered days; shares; uncertainty | Disaggregate first; verify all beneficiary services and non-overlapping responsibility; reconcile all shares and sensitivity Aggregation: sum attributed quantities then divide by Q per reference flow; shares across all pool outputs sum to one | driver-specific physical or service unit; dimensionless share | each pool and period close | same window as pool and membership | every shared site, federation and beneficiary group | per reference flow | causal rationale; full denominator; inter-level reconciliation; unresolved collective pools disclosed |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_membership | union_service_output | Q = sum of deduplicated eligible member-days / 365; 365 is the declared equivalent-package definition; joins, exits and leap days use actual dates | cp_membership | Q item | |
| calc_attribution | all inventory rows | For each resource pool, assign direct quantities to their service and multiply common quantity by a supported share; reconcile all output shares to one before normalization | cp_allocation; resource records | attributed quantity by row | |
| calc_normalize | all inventory rows | Non-reference row amount = sum of attributed period quantities for that atomic exchange / Q; reference output = 1 item. Preserve each row's numerator unit | cp_membership; relevant row protocol; cp_allocation | row unit per reference flow | |
| calc_sewage | sewage | Prefer measured site sewer m3. Otherwise close the same site and period in kg: M_water = water in all delivered and other inputs + opening water stocks - closing water stocks - evaporation - other disjoint non-sewer water outputs. Include water in mixtures once and cancel internal reuse. Derive mixed sewage mass M_mix = M_water + measured nonwater mass or M_water / evidenced water mass fraction in (0,1]. Site volume = M_mix / measured or supported positive density of that mixture in kg/m3. Never use plant inflow or factory water production in place of site discharge. Require finite nonnegative quantities and review missing terms or unexplained residuals. Allocate across all users and normalize by Q once under calc_normalize. | cp_waste; cp_allocation; site stocks and mixture evidence | m3 per reference flow | |
| calc_emission | boiler_co2; boiler_ch4; boiler_n2o | For the onsite boiler reconcile each grade before allocation. Net fuel supply = unused opening stock + external receipts - unused closing stock - disjoint unused returns and transfers out. Internal transfers cancel. On the same mass basis, consumed_kg = burned_kg + precombustion_loss_kg + other_nonburn_use_kg. Retain all net supply burdens. Measure burner input directly without another loss deduction, or subtract evidenced disjoint losses and other uses from net supply. Record leaks, spills and vents by actual species and fate separately from stack emissions. Convert volume with matched density and energy with the matching positive net calorific value, including moisture basis. Require finite nonnegative terms and review missing or unbalanced data without assuming zero loss. For each of fossil CO2, CH4 and N2O select exactly one supported route. Measure cumulative mass of that species or integrate sum(C_i × V_i) over disjoint intervals with matched temperature, pressure, moisture and oxygen basis (kg/m3 × m3). Total flue gas and concentration alone are not pollutant masses. Alternatively use burned_kg × a verified species-specific factor in kg/kg burned. For CO2 alone a third route is formed fossil CO2 kg = burned_kg × fossil carbon mass fraction × oxidation fraction × M_CO2/M_C, with fractions in [0,1] and positive molar masses in identical units. Subtract verified capture only from gross formation, never again from net release. Attribute each release and the separate fuel supply to all users and divide the assigned cohort amounts by Q once. | cp_combustion; cp_allocation; fuel balance and burner data | kg of each pollutant per reference flow | |
| calc_paper | office_paper | C_raw = U0 + R_raw - U1 - X_raw; C_service = C_raw + P0 - P1 - X_print for unassigned raw-paper batch burden; internal transfers cancel and all terms are disjoint. Reconcile distributed use, rejects/losses and WIP/finished carryover; attribute C_service and divide by Q once | cp_materials; cp_allocation | kg paper per reference flow | |
| calc_r134a_supply | r134a_supply | S_consumed = U_ext_open + R_ext - U_ext_close - X_ext_unused for actual external-origin free bulk consumed; exclude duplicate equipment charge and onsite recovered reuse, then attribute and divide by Q once. For manufacture only, separate initial fill from operating supply before attribution. Remove initial-fill kg from any bulk total used for operating manufacturing demand. For each asset, including those installed earlier, M_init_eq = uncovered initial kg × u / L. Use only manufacture not embedded in asset supply. Use the same driver for cohort use u (already including its share) and finite positive lifetime use L across all beneficiaries including assigned idle capacity. Keep 0 ≤ u ≤ L and cumulative shares ≤ 1, closing to 1 at retirement with prior shares preserved. Allocate actual operating replacements and handling losses separately. Scale each uncovered manufacturing stage by its own matching supplier reference using M_init_eq or attributed operating kg, normalized by Q once. Never charge the full initial manufacture at installation or add the physical kg again. Keep physical stock, installation, transport, release and treatment on their own event boundaries. Missing history or lifetime evidence requires review. | cp_r134a_supply; cp_allocation; initial fill and asset use history | kg R134a supply per reference flow | |
| calc_refrigerant | r134a_leak | Release = T0 + external bulk inflow + charged-equipment inflow - T1 - disjoint unused bulk export - recovered export - charged-equipment export - verified destruction; T0/T1 include installed, unused and recovered R134a. Internal servicing/recovery/reuse cancel. Attribute the closed-balance release then divide by Q once; unexplained balances remain unresolved | cp_refrigerant; cp_allocation | kg R134a per reference flow | |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_entitlement | reference service | Same entitlement, dates and consolidated membership scope govern Q and all attributed quantities; report activity intensity and readiness separately | cp_membership; charter/access description; activity register |
| dq_beneficiaries | collective services | Distinguish members, nonmembers and broad public benefit; allocation denominator includes the entire relevant beneficiary scope | cp_allocation; bargaining coverage records |
| dq_coverage | all rows | Complete study window with seasonal office demand and episodic bargaining/strike activity; identify exceptional events and missing months rather than assuming zero | meter, activity and procurement reconciliation |
| dq_identity | each exchange | Verify flow type, geography, property and unit before dataset use; blank identity is unresolved. A similar UUID or monetary service is not a substitute | direct-read identity evidence and supplier metadata |
| dq_precision | important flows | Obtain actual values and uncertainty from records; no universal per-member energy/travel range is asserted; proposed ranges require product-state and entitlement evidence | measurement and allocation uncertainty; source applicability |
| dq_capital | support assets | Retain equipment/building service life, utilization and supplier boundary; identify every omitted asset stage and assess materiality | asset or landlord/supplier records |

## 9. Validation Rules

Require complete qualifiers; Q > 0; a reproducible eligible-day ledger; reference output exactly 1 item; and each exchange normalized to the same membership package. Check all row/protocol links and compatible numerator units. Verify grid electricity conversion and water conversion evidence. Verify allocation shares sum to one and nonmember benefit is neither lost nor silently counted as membership. Reject duplicate federation inputs, duplicated heat combustion or supplier-covered ICT. Confirm actual conditional routes and required added atomic rows; absent evidence is unknown rather than not_applicable. Verify recovered paper Product flow versus residual Waste flow classification and actual treatment. Reconcile raw-paper receipts, unused returns, carryover and distribution/rejects without repeated batch burden. Reconcile independent external R134a supply consumption and the closed total physical-stock release balance; neither top-up nor recovery is automatically new supply or release. Require a stage/volume bridge before connecting site sewage to a plant-inlet identity; without it keep the UUID absent and do not apply a default secondary mass conversion. Pending identities, undocumented factors and indivisible collective pools prevent claims of a complete or database-ready result. Do not interpret the mechanical projection check as methodological approval, a labour-rights evaluation or comparability across different entitlements.

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional trade-union membership service unit process or explicitly aggregated service dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Model the declared membership-year service in compatible studies; organization-level data require explicit service attribution |
| excluded_use | Measuring bargaining success or social value; automatic comparison of unlike service entitlements; employer production footprint; monetary-dues conversion; claims of public-benefit avoided emissions |
| required_metadata | Reference package; entitlement; dates; eligibility-day method; jurisdiction/sector; consolidated levels/sites; channel and activity mix; member/nonmember coverage; allocation; supply/treatment scope; geography; asset treatment |
| required_quality_disclosure | Coverage gaps; unresolved identities; allocation uncertainty; extraordinary bargaining/strike periods; conditional routes; capital exclusions; supplier scope and source representativeness |
| update_trigger | Changed entitlement, consolidation, member/beneficiary mix, delivery route, site, supplier mix or evidence; next reporting window; important allocation correction |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc30-95200 | official_guidance | United Nations Statistics Division, CPC Version 3.0, 95200: https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/95200 | Employee-union service boundary and activity identity |
| un-cpc30-95 | official_guidance | United Nations Statistics Division, CPC Version 3.0, division 95: https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/95 | Separate accommodation, education, health/social care and cultural/sport services |
| ilo-collective-bargaining-2014 | official_guidance | International Labour Organization, What is collective bargaining? 24 May 2014: https://www.ilo.org/resource/what-collective-bargaining | Employment-relation scope of bargaining; no prescribed environmental intensity or guaranteed outcome |
| ghg-product-standard-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 6–9: https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General functional-unit, attributable-process, service-delivery and allocation principles; category-specific protocols and 365-day definition are authored here |
