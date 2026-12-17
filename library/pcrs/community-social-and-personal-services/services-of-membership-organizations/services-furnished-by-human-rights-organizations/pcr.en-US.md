---
pcr_id: pcr.community-social-and-personal-services.services-of-membership-organizations.services-furnished-by-human-rights-organizations
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Services furnished by human rights organizations

## 1. Scope and Applicability

This PCR covers membership organizations' human-rights advocacy services delivered through information dissemination, political influence, fundraising and citizen initiatives/protest organization (`un-cpc30-95991`). It covers different organizations, issues, jurisdictions, brands and combinations of channels. Recipients may be the public, affected communities, supporters or decision-makers; paid membership is not an eligibility requirement. Classify the actual supplied function, not the organization's name.

Human-rights organizations may also provide direct assistance or litigation as distinct products; campaigning and individual assistance are different modes of work in `coe-human-rights-activism`. Separate actual legal representation/advice, clinical care, social care, accommodation, independently supplied education and cultural/sport services. General awareness communication and advocacy briefings are not automatically separate formal education products (`un-cpc30-95`). Human-rights advocacy involving public authorities is not automatically a political-party service aimed at placing candidates in office. Standalone grant administration or professional public-relations services supplied by other parties retain their own product identity. An investigation performed to prepare an advocacy report is attributable preparation; an independent research product is separated. Evidence gathering, strategic-case support and legal analysis that actually serve the public advocacy function remain attributable support; do not blanket-exclude them because they are legal in nature. Identify independently supplied legal outputs by their actual recipient/function and separate or allocate their resources. External professional support can be an advocacy input using its verified supplier-native R/function/stages.

The reference measures documented service provision, not changes in legislation, case outcomes, human-rights effectiveness, fundraising revenue or an estimated population influenced. No human-rights position, named campaign or organization is certified by this environmental inventory.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.services-of-membership-organizations.services-furnished-by-human-rights-organizations |
| classification_refs | CPC 3.0 95991, Services furnished by human rights organizations; classification context only |
| covered_products | Membership-organization human-rights advocacy: public information, political engagement, citizen action and fundraising for that function |
| excluded_products | Separately supplied legal advice/representation, health/social care, accommodation, independent education, culture/sport, party election services and grant administration; independent research or commercial PR outputs |
| representative_product | One equivalent service-day of a defined human-rights advocacy function/capability/channel profile |
| production_route | Plan and verify rights-related information; prepare and deliver public communication, policy/citizen engagement and/or advocacy fundraising; digital/field/office support; end-of-life management |
| market_state | Intangible public/member/supporter-facing service; in-person, postal, digital or a declared mixture; payment is optional |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provision of a specified human-rights advocacy function with recorded delivery or sustained service availability |
| How much | One equivalent service-day = 86400 elapsed seconds for one defined service instance; countable as one item |
| How well | A declared function/capability/channel profile: rights topic and jurisdiction; intended audience; accessible channels/languages; service commitments; measured activity/capacity band; evidence-verification/publication rules. No guaranteed influence, donations or case success |
| How long or cycle | Actual timestamped provision intervals within the study window, retaining timezone, partial windows, interruptions and suspension; do not substitute calendar-date counts |
| reference_flow_link | advocacy_service_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Human-rights advocacy service-day |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Organization type and consolidated responsibility; rights issue/jurisdiction; actual function; delivery versus maintained availability; service/capability/channel profile and service commitments; intended audience without claiming unique public reach; study window/timezone; actual timestamped intervals and interruptions; equivalent 86400-second definition; allocation/outsourcing; upstream/end-of-life and asset scope; geographic/temporal representation |

Declare these qualifiers in dataset metadata. The equivalent 86400-second unit is authored here, not mandated by an external source. Under cp_service, Q = deduplicated actual provision seconds / 86400 for the same profile. A single eight-hour event counts at most its eight actual service hours, not one full service-day. Staff-hours, donations, clicks, signatures and estimated unique viewers are not this reference denominator. Function, duration and quality must be explicit for service units (`ghg-product-standard-2011`).

Report separate results for different information, engagement and fundraising functions or materially different capability, issue/jurisdiction and channel profiles. A combined programme is allowed only with its explicitly fixed function mixture and actual service specification; do not add unlike durations to make a generic organization-day. The profile is reusable across providers and campaigns; it is not restricted to one case or organization. Preparation, failed undelivered activities and idle resources retain burdens but cannot fabricate delivered Q. Actual advocacy activity can still be delivered despite failing to achieve a policy goal. A continuously maintained information service requires evidence of current content and the declared availability/capability; mere organizational existence, a dormant webpage or unobserved online time is insufficient. Q = 0 or an unsupported duration produces no normalized result.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_duration | reference product | Number of items | Item(s) | Under cp_service, clip timestamped service intervals to the study window, subtract verified interruptions and deduplicate overlapping intervals for the same service instance/profile; S is elapsed seconds and Q = S / 86400. Timezone and partial windows are mandatory. Do not substitute person-hours, a calendar day count or the number of events. |
| same_basis | all inventory rows | Row-specific property | Row-specific unit per item | Raw physical or native-service quantities are attributed to the selected profile first; normalize to the reference flow by dividing by its Q exactly once. |
| energy_conversion | office_electricity | Net calorific value | MJ | Convert actual meter readings by MJ = 3.6 × kWh before attribution/normalization; preserve the verified energy reference. |
| water_conversion | tap_water | Mass | kg | For volumetric primary records use kg = m3 × documented supply-specific density rho in kg/m3, retaining conditions and source. No silent kg/m3 equivalence or default density. |
| transport_basis | rail_travel; air_travel | Passenger transport work | passenger-km | Sum passengers × actual distance by leg, mode and class; return travel has separate legs; fares alone cannot supply activity. |
| supplier_unit_bridge | cloud_hosting; postal_delivery; card_processing | Actual supplier-native service property | Supplier-native unit | Retain positive native R, its unit/configuration/function/stages and a verified conversion to the row activity; a hosted server-hour, letter item and payment transaction are different services. Monetary bills cannot establish these units. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Acquisition and preparation of supplies, evidence and support services for the selected human-rights advocacy profile, through delivery/maintained availability and attributable end-of-life |
| starting_condition_role | cradle_to_service_delivery |
| product_classification_scope | Membership-organization human-rights advocacy under CPC 3.0 95991; actual direct-assistance/legal/education/care outputs remain separately classified |
| recursive_input_rule | Consolidate the same coalition/branch service once. A membership fee, donation or partner transfer is financing, not a second physical advocacy input. Disaggregate the actual partner service or use one non-overlapping supplier dataset; do not recurse into the already consolidated service. |
| upstream_dataset_requirement | Link appropriate supply, transport, ICT, venue, asset and treatment stages with their true native references; verify function/configuration/geography/time and purchased-service scope before combining with self-operated components |
| disclosure | Service profile; included preparation and unsuccessful activity; consolidated partners; functional allocation; access/availability evidence; capital and donated assets; outsourced/bundled scope; inventory tails; exclusions; data gaps and uncertainty |

Include documentation/verification work that prepares the advocacy product, content production, public dissemination, policy meetings, citizen-action organization, relevant fundraising operations, governance and their attributable office/digital/field support. These activities form one selected service profile only when its functional mixture is declared. Independently supplied care or legal services are separate outputs even when funded by the same appeal. Fundraising for several outputs requires a complete shared-beneficiary allocation; a human-rights label does not assign the whole organization's footprint to advocacy. General service-delivery and allocation principles follow `ghg-product-standard-2011`; the elapsed-time unit and detailed physical protocols here are authored modelling choices.

Physical goods and services received free or as in-kind donations still have an upstream burden. Money received, dues, grants and donations are financial transfers, not material/service quantities. Payment handling, postal delivery, print, hosted computing and journeys are actual support inputs only when they occur. Failed/aborted work, verification rejected before release and idle committed resources remain assigned to their responsible service/period; they cannot create fictitious Q or disappear by changing the service window. Keep preparation/closing-tail records spanning the window so a campaign can neither hide earlier preparation nor charge it again in a later result. Actual service responsibility and resource attribution are separate from audience reach and success.

For each supplier impact B_R covering positive native reference R units U, retain stage, function and configuration compatibility and a documented activity-to-U bridge. Attributed raw period use x in U gives contribution B_R × (x/R) / Q. If the inventory already stores x/Q per reference flow, multiply only by B_R/R. Unknown native R or missing bridges remain unresolved. A complete purchased venue/hosting/printing/travel service and overlapping self-operated energy, assets or material must be mutually exclusive for that responsibility slice.

For each capital asset retain lifetime burden B_life, total evidenced lifetime use U_all across all historical/current/future beneficiary services and the selected-profile use u in the study window. Attribute B_life × u/U_all, then divide by Q once. Commissioning, idle/failed capacity, maintenance and retirement remain in B_life; donated or leased assets are not burden-free. Do not invent full-capacity U_all, allocate all historic burden to today's campaign or omit previous beneficiaries. Keep expected lifetime use, changes, uncertainty and ownership/service coverage. Separate owned and rented/outsourced routes for the same burden. Include separate atomic asset/service rows where actually needed and not included by an upstream supplier.

Screen all actual channels and add one specific row per missing fuel, refrigerant, material, ingredient, packaging, transport mode, asset service, waste and elementary emission. Public rallies do not automatically make independently procured performances, food or medical care into advocacy outputs; retain actual delivery-support inputs and separate independently supplied products. Staff/volunteer effort is an allocation/workload record, not a material flow. Default scope excludes personal consumption and unrelated commuting; disclose and assess material excluded activities. Do not subtract avoided emissions attributed to political influence, rights protection or alleged behaviour change. Site sewage is recorded at the sewer connection; treatment-plant volume requires an evidenced stage/volume bridge and disjoint conveyance/loss/infiltration responsibility, never an assumed default density or site=plant relation.

For tap_water, the verified identity is at the production factory gate. Metered site/landlord supply does not establish the required factory-gate quantity or downstream delivery burden. Establish a documented network loss/quantity and stage bridge, including relevant stock/time changes and full-user allocation, then model missing distribution stages once with real native units. Inspect supplier bundles to avoid charging production, network energy or losses twice; a delivered-to-site dataset must have a verified compatible delivered reference. Unknown bridge or network coverage stays incomplete, not an assumed zero-loss or one-to-one link.

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| advocacy_delivery | Human-rights documentation, public information, engagement and fundraising | required | All selected service profiles | reference service delivery | 1 item reference flow |
| field_delivery | Advocacy field visits, engagement meetings and citizen-action logistics | conditional | Attributable travel occurs | field support; no duplicate advocacy output | per reference flow |
| office_support | Offices, utilities and waste handling | required | Screen every occupied or contracted delivery site | common support | per reference flow |

### Process: Human-rights documentation, public information, engagement and fundraising (`advocacy_delivery`)

#### Inputs

##### Product flows

###### Paper for advocacy evidence and public communication (`office_paper`)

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

When advocacy evidence, public appeals or supporter information is actually posted, record addressed-letter items by destination/service class, including failed delivery attempts and return legs actually charged or performed. Keep postage money separate from item counts; inspect whether printing, packaging and transport are bundled before adding their burdens.

- Selected flow: Addressed letter delivery service
- Flow property / unit: Number of letter deliveries / item
- Amount rule: Attributed addressed-letter delivery quantity per reference flow; collect under cp_distribution and divide the attributed study-period quantity once by Q.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_distribution`

###### Card-payment processing for actual fundraising transactions (`card_processing`)

When card processing supports the selected human-rights fundraising function, collect actual processed transactions and service configuration, including failed or refunded operations that actually consume the provider service. The donation amount and processor fee are not physical quantity; a monetary-only supplier factor cannot identify a count-based transaction service.

- Selected flow: Card-payment processing transaction service
- Flow property / unit: Number of processed transactions / item
- Amount rule: Attributed processing transaction quantity per reference flow; collect under cp_distribution and divide the attributed study-period quantity once by Q.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_distribution`

###### External legal analysis supporting advocacy (`legal_analysis_support`)

Include when an external legal professional supplies analysis of evidence, policy proposals or strategic-case material for the declared advocacy function. The supplier's legal service is an input, not a second advocacy output. Keep independently delivered client representation/advice separate or allocate an actually shared brief; preserve the contracted function, scope and native reference, and do not assume every invoiced hour belongs to advocacy.

- Selected flow: External legal-analysis service
- Flow property / unit: Supplied professional service time / h
- Amount rule: Attributed externally supplied legal-analysis service time per reference flow; collect under cp_professional_support and divide the attributed study-period quantity once by Q.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_professional_support`

#### Outputs

##### Product flows

###### Reference advocacy service-day (`advocacy_service_output`)

1 item is the PCR-authored equivalent of 86400 actual provision seconds for one defined advocacy function/capability/channel profile. The fixed normalized output uses the service-interval ledger underlying Q; no external source mandates this exact unit.

- Selected flow: Human-rights advocacy service-day
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_service`

### Process: Advocacy field visits, engagement meetings and citizen-action logistics (`field_delivery`)

#### Inputs

##### Product flows

###### Passenger rail travel (`rail_travel`)

When rail travel occurs for the selected advocacy service, sum travelled leg passenger-km and attribute the selected-profile share; do not use freight transport UUIDs.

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

Disaggregate supplies and task/site/partner responsibilities before allocating (`ghg-product-standard-2011`). Establish complete non-overlapping pools spanning all beneficiary functions: advocacy profiles, independently supplied legal/medical/social/education services, other campaigns and organizational support. Meter direct use; use supported area × occupied-time for shared premises, measured server/storage/traffic usage for ICT, and evidenced task effort for common preparation/governance. A day of two different capability profiles does not automatically carry the same share. Staff effort is a driver, not reference service output. Document all pool outputs, driver quantities/units, shares, uncertainty and alternative scenarios; shares sum to one. Monetary donations, number of supporters and uncertain public reach are not universal allocation drivers.

Fundraising incurred to sustain a named advocacy profile belongs to that actual beneficiary; mixed appeals supporting advocacy and direct aid must include the complete beneficiary set and a documented causal resource split. Funds passed to partners are not a physical input; independently procured partner delivery is included once with its verified native service boundary. Joint public benefits do not require inventing a unique recipient count. Where information, public engagement and assistance are indivisible with no defensible allocation, report the combined function mixture and keep a single-function result inconclusive. Consolidated coalition delivery is counted once, with contributors' resources reconciled; do not multiply Q by the number of logos, volunteers or branches.

Retain real recovered-paper output and receiving route, collection/treatment burdens and the chosen recycling approach without an automatic substitution credit or sale-value deduction. No donation, policy outcome, signature, press mention or compensation payment is an environmental co-product. Include in-kind resource burdens even where no cash changes hands.

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service | advocacy_delivery | reference service | function/profile and actual provision-interval ledger | service instance and profile IDs; rights issue/jurisdiction; functions; intended audience; channels/languages; capacity/activity band; service commitment; start/end timestamps; timezone/offset; partial window; delivery/maintained-availability evidence; interruptions/suspension; co-delivery owner; preparation/closing responsibility | Validate the substantive profile and actual delivery/availability; clip intervals to the window, subtract interruptions and take their union within the same instance/profile. S = sum of non-overlapping elapsed seconds; Q = S / 86400. Distinct same-profile service instances may be aggregated only with distinct mapped resources; shared/co-delivered instances are counted once. Separate other profiles. Preparation/failed undelivered work/idle overhead stays in the burden ledger but generates no fictitious interval; eight actual hours is at most one-third of the authored equivalent day | elapsed second; item | each interval change and interruption; window close | actual window plus linked preparation/closing tails | all consolidated delivery instances and channels of the selected profile | per reference flow | dated service specification, actual publication/access/event records, deduplication, interruptions and resource responsibility |
| cp_materials | advocacy_delivery | paper | batch stock and responsibility ledger | batch/grade; U0/U1 unused raw stock; all external purchased/donated/unused-return receipts R_raw; disjoint unused external returns/transfers X_raw; internal movements; raw depletion; paper mass in unassigned WIP/finished stocks P0/P1; disjoint unassigned printed transfers X_print; distributed documents; rejects/losses/discard; supplier printing scope; burden owner and prior attribution | Weigh or reconcile each batch; C_raw = U0 + R_raw - U1 - X_raw; cancel internal movements. For raw-paper batches in this row, C_service = C_raw + P0 - P1 - X_print. P0/P1 carry only previously unassigned WIP/finished raw-paper burdens; X_print is an unused external printed-stock transfer to another responsible producer, excluding public/supporter distribution that realizes this service, and is never also an X_raw item. Reconcile C_service to distributed/used documents plus actual rejects, losses and discarded material attributable to that service. Retain carryover and disposal tails with one owner; do not charge a previously attributed batch again. Separate incoming finished printed products under their actual supplier service, including donations; never insert them as raw paper or duplicate supplier-included paper. Convert sheet counts only with documented area/grammage; attribute C_service then divide by Q once | kg | each receipt/transfer/use; period stocktake | same study window with linked opening/closing carryover | all consolidated delivery sites and printing responsibility | per reference flow | physical batch balance; origin/return evidence; WIP/finished reconciliation; distributed/reject mass; no duplicate burden or treatment tail |
| cp_digital | advocacy_delivery | hosting | supplier usage record | service/configuration; runtime; storage; traffic; supplier scope; allocation driver | Export measured tenant usage; verify supplier scope and convert to its stated service basis; split separate storage/network/asset services into atomic rows Aggregation: attributed hosting runtime / Q per reference flow | server-hour | monthly | same study window | all advocacy tenants and suppliers | per reference flow | supplier usage report and boundary declaration |
| cp_travel | field_delivery | passenger travel | journey ledger | purpose; participants; mode; class; origin/destination; actual distance; legs; service/pool | Reconcile tickets and event/visit records; calculate each mode separately; retain unsuccessful or cancelled activity burdens actually incurred Aggregation: attributed passenger-km by mode / Q per reference flow | passenger-km | each journey | same study window | all attributable staff/volunteer/supporter journeys | per reference flow | journey evidence; distance method; no duplicate reimbursements |
| cp_utilities | office_support | electricity; heat; water | meter and landlord ledger | site; dates; meters; kWh; MJ heat; water mass/volume; rho and conditions; tenant shares; bundled scope; site delivered water D; factory-gate required water G; actual network/route; distribution stages; measured loss/quantity relationship; period/stock change; all network users/allocation; factory versus delivered supplier references | Reconcile meters/invoices and landlord totals; split each utility; convert electricity and water under section 4 Aggregation: attributed converted quantity for each utility / Q per reference flow For water, retain site D separately and establish factory-gate G from an evidenced route/quantity/loss/time-stock bridge and complete network-beneficiary allocation. Use G for the selected at-factory flow; model absent downstream distribution stages once with real native units. A complete verified delivered-supply bundle replaces overlapping factory/network components rather than duplicating them. Missing stage, loss or G/D evidence remains incomplete; no default loss, G=D, density or intensity is permitted. | kWh; MJ; kg; m3 | monthly | same study window; seasonal coverage | occupied and contracted advocacy sites | per reference flow | meter calibration/reconciliation; density evidence; tenant allocation; factory/site meters and bridge; network stages/loss/stock/all-user allocation; native supplier boundary and overlap evidence |
| cp_waste | office_support | recovered paper; refuse; site sewage | transfer and boundary-specific water-balance ledger | stream/grade; solid mass; sewer-connection volume; receiving network and plant; supply/non-sewer use; separate downstream inlet volume; bridge evidence; conveyance/loss/infiltration responsibilities; treatment scope; uncertainty. All water sources, stock change, evaporation, exports, actual nonwater mass or water fraction, mixture density and uncertainty. | Weigh solid streams separately. Measure site sewage at the outlet or use calc_sewage with full evidence. Keep it at the site sewer connection. A plant-inlet dataset requires an evidenced stage/volume bridge and disjoint conveyance, loss and infiltration/inflow burdens; absent that evidence leave the site flow identity unresolved. No site=plant shortcut or default 1000 kg/m3 relation. Attribute each stream quantity and divide by Q once; reconcile downstream services to their native reference | kg; m3 | every collection; monthly site sewage | same study window | site boundary and explicitly identified downstream interfaces | per reference flow | transfer notes; site balance; network/plant bridge evidence; treatment overlap and uncertainty |
| cp_combustion | office_support | boiler fuel and separate emissions | fuel/stack record | fuel mass/volume; conditions/density; boiler; carbon content; each pollutant factor with source/unit/version; measured emission. Record meter location, fuel grade, same-period opening and closing stocks, external receipts and unused transfers, burner readings, losses and non-fuel uses by destination, density, net calorific value and evidence. Record species mass or paired concentration and stack volume per interval, gas state, fossil carbon, oxidation, molar masses and capture. | Reconcile onsite fuel and monitoring; verify route-specific factor validity; retain each pollutant separately, upstream fuel supply separately Aggregation: attributed fuel and each separately calculated emission / Q per reference flow | kg; kg pollutant/kg fuel; kg/m3; m3 | monthly; each factor revision | same study window | actual onsite gas boilers only | per reference flow | fuel/stack records; factor applicability; upstream overlap check |
| cp_r134a_supply | office_support | external-origin R134a supply consumed | separate unused-batch ledger | batch origin; production/reclamation route; unused external-origin opening/closing stock; all external receipts including donations/unused returns; disjoint unused returns/exports; withdrawals; handling loss; internal transfer; equipment initial-charge ownership; recovered reuse. Initial fill by asset and original batch, uncovered manufacture stages, use by cohort, lifetime use and prior shares. | For external-origin bulk batches not already covered by equipment/asset supply, S_consumed = U_ext_open + R_ext - U_ext_close - X_ext_unused; cancel internal transfers and reconcile to actual withdrawals/handling loss. Do not count onsite recovered reuse as a new external receipt or duplicate initial charge. Attribute consumed external supply and divide by Q once; unused carryover remains stock. Keep physical fills separate from the lifetime manufacturing shares in calc_r134a_supply. | kg | every receipt/transfer/withdrawal and period close | same window with linked batches | bulk R134a supplied for in-scope advocacy equipment | per reference flow | supplier/batch and donation/return records; stock balance; no duplicate recovered or asset supply |
| cp_refrigerant | office_support | R134a atmospheric release | closed installed/unused/recovered physical-stock ledger | installed charge E0/E1; unused bulk U0/U1; recovered stock V0/V1; external bulk receipts; charged-equipment inflow; disjoint external unused bulk export; recovered export; charged-equipment export; verified destruction; internal top-up/recovery/reuse; pollutant identity; asset/supply owner; site share | Define T0 = E0 + U0 + V0 and T1 = E1 + U1 + V1. Release = T0 + all external bulk inflow + charged-equipment inflow - T1 - disjoint unused bulk export - recovered export - charged-equipment export - verified destruction. Internal top-up, withdrawal, recovery and reuse cancel; recovery retained onsite remains in V1 and is not also an export. All outflow terms are mutually exclusive: an off-boundary shipment to destruction is one export, not also destroyed mass; verified destruction within the closed ledger boundary is recorded only in the destruction term with its actual treatment responsibility. Reconcile batch and equipment logs; negative or unexplained balances remain unresolved, never forced to zero. Attribute release and divide by Q once; initial equipment charge is physical inflow here but not duplicated as makeup supply | kg | every service/transfer and period close | same window with all opening/closing stocks and tails | R134a equipment and all associated unused/recovered stores serving the selected advocacy service | per reference flow | maintenance/batch records; export/destruction certificates; full-stock reconciliation; asset/supply overlap proof |
| cp_professional_support | advocacy_delivery | legal_analysis_support | supplier scope/native-reference and delivered-time ledger | supplier; brief/recipient; advocacy versus independent-client function; actual professional service hours; native positive R/unit/configuration/stages; resource split; bundle/asset overlap | Reconcile contracted scope and delivered supplier time; establish the real hours-to-native-reference bridge. Distinguish client legal output from advocacy support and allocate shared work across all functions; fees alone do not establish activity. Attribute actual supplied service and divide by the matched Q once | h | each brief/delivery; period close | same window with linked preparation/tails | actual external legal-analysis suppliers | per reference flow | service scope, delivered-time proof, positive native reference/bridge, full function split and overlap check |
| cp_distribution | advocacy_delivery | postal_delivery; card_processing | supplier activity and native-reference ledger | service/configuration; actual letter items by route/class; failed/returned legs; actual processed card operations including consumed failed/refund operations; native positive R/unit/function/stages; source activity-to-unit bridge; bundle overlap; service profile | Reconcile dispatch/return records and processor activity exports without treating the donation amount or fee as quantity. Establish the actual supplier service basis and apply the native-R bridge; postal and card services stay separate. Attribute quantities to actual beneficiary profiles and divide by Q once | item by service type | each dispatch/transaction; monthly reconciliation | same window and linked tails | all actual postal/processing suppliers supporting the profile | per reference flow | dispatch/processor counts, supplier-native reference and scope, bridge, failures/returns and duplicate-control evidence |
| cp_allocation | advocacy_delivery | shared resource responsibility | functional resource-pool ledger | pool/site/partner/period; all beneficiary functions and profiles; total resource; direct and shared portions; driver quantity/unit; shares; uncertainty; preparation/closing responsibility; lifetime asset use and all beneficiaries | Disaggregate first, then justify causal shares across the full beneficiary set. Reconcile every pool to one without using money or inferred unique public reach by default. Reconcile shared coalition resources and count its service interval once. Keep historical/preparation/failed/idle and disposal tails with one owner and no invented Q. Attribute resource quantities then normalize to the matched profile Q once | resource/driver-specific; dimensionless share | each pool and period close | matched resource window with explicit carryover/tail ownership | all shared sites, partners, capital and beneficiary functions | per reference flow | complete beneficiary/driver denominator, causal rationale, coalition deduplication, sensitivity, asset lifetime and supplier overlap proof |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_service | advocacy_service_output | For the same defined profile, S = sum of the union of actual provision intervals per distinct service instance after clipping/interruption removal; Q = S / 86400;86400 seconds is the authored equivalent unit; no calendar/person/public-reach substitution | cp_service | Q item | |
| calc_attribution | all inventory rows | Assign direct resources to the profile, justify common-pool shares across all actual beneficiary outputs and reconcile shares to one; retain failed/idle/preparation and future-tail ownership without generating Q | cp_allocation; resource records | attributed resource quantity | |
| calc_normalize | all inventory rows | Non-reference amount = attributed raw period quantity / matched profile Q once; reference output = 1 Item(s). If a supplier-native amount was normalized already, multiply its B_R/R only; preserve numerator units | cp_service; relevant row protocol; cp_allocation | row unit per reference flow | |
| calc_sewage | sewage | Prefer measured site sewer m3. Otherwise close the same site and period in kg: M_water = water in all delivered and other inputs + opening water stocks - closing water stocks - evaporation - other disjoint non-sewer water outputs. Include water in mixtures once and cancel internal reuse. Derive mixed sewage mass M_mix = M_water + measured nonwater mass or M_water / evidenced water mass fraction in (0,1]. Site volume = M_mix / measured or supported positive density of that mixture in kg/m3. Never use plant inflow or factory water production in place of site discharge. Require finite nonnegative quantities and review missing terms or unexplained residuals. Allocate across all users and normalize by Q once under calc_normalize. | cp_waste; cp_allocation; site stocks and mixture evidence | m3 per reference flow | |
| calc_emission | boiler_co2; boiler_ch4; boiler_n2o | For the onsite boiler reconcile each grade before allocation. Net fuel supply = unused opening stock + external receipts - unused closing stock - disjoint unused returns and transfers out. Internal transfers cancel. On the same mass basis, consumed_kg = burned_kg + precombustion_loss_kg + other_nonburn_use_kg. Retain all net supply burdens. Measure burner input directly without another loss deduction, or subtract evidenced disjoint losses and other uses from net supply. Record leaks, spills and vents by actual species and fate separately from stack emissions. Convert volume with matched density and energy with the matching positive net calorific value, including moisture basis. Require finite nonnegative terms and review missing or unbalanced data without assuming zero loss. For each of fossil CO2, CH4 and N2O select exactly one supported route. Measure cumulative mass of that species or integrate sum(C_i × V_i) over disjoint intervals with matched temperature, pressure, moisture and oxygen basis (kg/m3 × m3). Total flue gas and concentration alone are not pollutant masses. Alternatively use burned_kg × a verified species-specific factor in kg/kg burned. For CO2 alone a third route is formed fossil CO2 kg = burned_kg × fossil carbon mass fraction × oxidation fraction × M_CO2/M_C, with fractions in [0,1] and positive molar masses in identical units. Subtract verified capture only from gross formation, never again from net release. Attribute each release and the separate fuel supply to all users and divide the assigned cohort amounts by Q once. | cp_combustion; cp_allocation; fuel balance and burner data | kg of each pollutant per reference flow | |
| calc_paper | office_paper | C_raw = U0 + R_raw - U1 - X_raw; C_service = C_raw + P0 - P1 - X_print for unassigned raw-paper batch burden; internal transfers cancel and all terms are disjoint. Reconcile distributed use, rejects/losses and WIP/finished carryover; attribute C_service and divide by Q once | cp_materials; cp_allocation | kg paper per reference flow | |
| calc_r134a_supply | r134a_supply | S_consumed = U_ext_open + R_ext - U_ext_close - X_ext_unused for actual external-origin free bulk consumed; exclude duplicate equipment charge and onsite recovered reuse, then attribute and divide by Q once. For manufacture only, separate initial fill from operating supply before attribution. Remove initial-fill kg from any bulk total used for operating manufacturing demand. For each asset, including those installed earlier, M_init_eq = uncovered initial kg × u / L. Use only manufacture not embedded in asset supply. Use the same driver for cohort use u (already including its share) and finite positive lifetime use L across all beneficiaries including assigned idle capacity. Keep 0 ≤ u ≤ L and cumulative shares ≤ 1, closing to 1 at retirement with prior shares preserved. Allocate actual operating replacements and handling losses separately. Scale each uncovered manufacturing stage by its own matching supplier reference using M_init_eq or attributed operating kg, normalized by Q once. Never charge the full initial manufacture at installation or add the physical kg again. Keep physical stock, installation, transport, release and treatment on their own event boundaries. Missing history or lifetime evidence requires review. | cp_r134a_supply; cp_allocation; initial fill and asset use history | kg R134a supply per reference flow | |
| calc_refrigerant | r134a_leak | Release = T0 + external bulk inflow + charged-equipment inflow - T1 - disjoint unused bulk export - recovered export - charged-equipment export - verified destruction; T0/T1 include installed, unused and recovered R134a. Internal servicing/recovery/reuse cancel. Attribute the closed-balance release then divide by Q once; unexplained balances remain unresolved | cp_refrigerant; cp_allocation | kg R134a per reference flow | |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_function | reference service | Profile states an actual advocacy function and capability, not organizational existence or success; retain timestamped delivered/maintained availability and quality conditions | cp_service; actual specifications/activity records |
| dq_strata | all results | Information, political/citizen engagement, fundraising and independent aid have complete responsibility and distinct profiles unless a fixed combined specification is justified; no unlike-Q pooling | functional ledger; cp_allocation |
| dq_time | service duration | Retain timezone, partial windows, overlap/interruption rules and joint-instance deduplication; no inferred public people count or staff-hour substitution | cp_service; access/event and interruption records |
| dq_inventory | all exchanges | Complete external receipts including in-kind donations; unused return/transfer deductions disjoint; paper WIP/finished/distribution/reject and R134a unused/equipment/recovered stocks conserve with one burden owner | cp_materials; cp_r134a_supply; cp_refrigerant |
| dq_identity | each exchange | Verify identity/type/native property/unit/geography and actual boundary. A count/time support is not product identity; blank UUID remains unresolved; site sewage is not assumed plant inflow | direct-read evidence; supplier records and boundary bridges |
| dq_scope | suppliers and assets | Positive native R and full function/configuration/stages, life and all beneficiary use including historical/idle responsibilities; no duplicated purchased/self-operated scope | supplier/asset/coalition ledgers |
| dq_evidence | important exchanges | Actual observations, factor applicability and measurement/attribution uncertainty are required. No universal advocacy intensity range is asserted; missing months, cycles or factors are unknown, not zero | complete-window reconciliation; relevant supplier/boiler evidence |

## 9. Validation Rules

Require complete service qualifiers, substantive same-profile actual provision intervals, Q > 0 and fixed reference output 1 Item(s). Check timestamps/timezone, interruptions, per-instance overlap and coalition deduplication; preserve partial windows and separate materially different profiles. All non-reference amounts must reflect raw collection followed by justified attribution/unit conversion and one normalization, with calculated_value/calculated_from_collection metadata. Public impressions, inferred unique persons, funds and policy results cannot supply Q. Independently provided legal/care/education outputs and mixed fundraising beneficiaries require full allocation; inseparable functionality remains explicit/inconclusive.

Check atomic row/protocol links, every actual channel and added asset/fuel/waste route; actual absence differs from unavailable evidence. Reconcile paper donated/purchased/returned unused inputs, printed distribution/rejects and WIP/finished carryover. Keep actual external R134a supply consumption distinct from top-up, recovered reuse and total physical release. Reconcile all stocks and mutually exclusive external exports/destruction; unexplained balances remain unknown. For sewage require a site/downstream stage-volume bridge before using a plant-inlet dataset and prohibit an unsupported default mass factor. Inspect supplier-native R, positive unit bridges and stage exclusions, assets' all-user lifetime allocation and responsibility tails. Never double-charge donations/in-kind supplies or financial transfers. Unverified identities/factors, missing duration evidence or unsupported allocation prevent a complete/database-ready claim. Projection checks do not certify human-rights practice, political success, scientific approval or comparability of unlike services.

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional human-rights advocacy service unit process or explicitly aggregated service dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Supply the declared equivalent service-day for a compatible function/capability/channel profile; disclose actual mixed-profile aggregation |
| excluded_use | Organization-name-based whole-footprint substitution; efficacy/rights/policy certification; unique public reach or donations as service quantity; automatic avoided-emission credits; independent legal/care/education product footprint |
| required_metadata | Function/profile/issue/jurisdiction; intended audience; channels/languages/capability and commitments; intervals/timezone/interruptions; authored 86400-second unit; coalition/site/supplier boundary; native R bridges; physical stock/tails; assets; functional allocation; study period |
| required_quality_disclosure | Duration/availability evidence; exceptional/failed/idle activity; mixed-output attribution; missing values/identities/factors; supplier-stage and asset coverage; donated resource assumptions; uncertainty; sewage boundary and stock gaps |
| update_trigger | Changed substantive function, capacity/channel/jurisdiction, service availability, partners/sites, output mixture, supplier/asset mix or evidence; new period or important attribution/duration correction |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc30-95991 | official_guidance | UNSD, CPC Version 3.0, 95991: https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/95991 | Membership-organization human-rights advocacy and information/political influence/fundraising scope |
| un-cpc30-95 | official_guidance | UNSD, CPC Version 3.0, division 95: https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/95 | Separate accommodation, education, health/social and cultural/sport functions |
| coe-human-rights-activism | official_guidance | Council of Europe, Compass, Human Rights Activism and the Role of NGOs: https://www.coe.int/en/web/compass/human-rights-activism-and-the-role-of-ngos | Distinct information, campaigning/lobbying and direct-assistance activities; descriptive context only, not CPC identity or environmental intensity |
| ghg-product-standard-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 6–9: https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General explicit service function/duration/quality, attributable process and allocation principles;86400-second unit and detailed protocols are authored here |
