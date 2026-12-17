---
pcr_id: pcr.community-social-and-personal-services.services-of-membership-organizations.cultural-and-recreational-associations-other-than-sports-or-games
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Cultural and recreational associations (other than sports or games)

## 1. Scope and Applicability

This PCR covers association services for pursuing non-sport, non-game cultural/recreational hobbies: poetry/literature/book reading, history, gardening, film/photography, music/art, craft/collecting, social and carnival interests (`un-cpc30-95997`). It spans providers, brands, hobbies and delivery channels; it is not limited to one club, age group or a named event. Declare the actual association function and service configuration rather than assuming every activity or purchase of its members belongs to the club service.

Sports and games are outside this category, with sports-club services specifically excluded to CPC 96512; professional artistic-organization services belong to 962. Separate actual independently supplied education, care, accommodation, market performances, horticultural produce, craft/art goods and other market products (`un-cpc30-95`). Amateur group discussion, skill-sharing, demonstrations and making/using materials that actually constitute the association service are not automatically deleted as education, professional art or independent manufacturing. Conversely, paying a membership fee or purchasing a professional guest's input does not make all of a club's work a professional artistic-organization output. Identify the supplied function and contractual responsibility, including any independently delivered products and their shared inputs.

First-party NAFAS and Wilton u3a descriptions illustrate organized hobby meetings, shared interests, floral/garden activities, group reading/history and venue use (`nafas-club-activities`; `wilton-u3a-groups`). They also describe other activities which may have separate boundaries. These are real multi-provider examples, not a brand definition, universal programme, quantity or environmental factor. The category remains broad enough for all listed eligible hobbies without importing a whole provider, members' private household consumption or every private hobby purchase into its footprint.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.services-of-membership-organizations.cultural-and-recreational-associations-other-than-sports-or-games |
| classification_refs | CPC 3.0 95997, Cultural and recreational associations (other than sports or games); context only |
| covered_products | Association organization, shared participation/access and facilitation of the listed non-sport/non-game cultural, recreational and hobby interests |
| excluded_products | Sports/games; professional artistic-organization services 962; sports clubs 96512; independent teaching/performance/care/accommodation/goods products; unrelated private member activities |
| representative_product | One equivalent association-activity hour of a specified hobby/function/capacity/quality/channel configuration |
| production_route | Programme and member/guest coordination; prepare shared resources; actual group activity or maintained specified association access; venue/digital/field support; resource reuse and residual handling |
| market_state | Intangible membership/guest-facing association service; on-site, off-site, digital or mixed; a free, donated or paid input has the same physical identity |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provision of a defined non-sport/non-game cultural/recreational association activity or maintained access function |
| How much | One equivalent association-activity hour = 3600 actual elapsed provision seconds for one defined same-configuration group/service instance |
| How well | Declare hobby and association function; organized activity versus maintained access; numeric group/capacity/resource scale; participant eligibility and access schedule; venue/equipment/material configuration; channels; quality/acceptance criteria; actual attendance as context, not person-time weighting |
| How long or cycle | Actual start/end intervals in the study window with timezone/offset, partial intervals and interruption; do not count scheduled-but-undelivered time or members' independent hobby-hours |
| reference_flow_link | association_activity_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Non-sport cultural and recreational association activity-hour |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Association role; hobby/function and explicit sports/games/professional-art exclusion test; numeric group/capacity/resource scale; participant eligibility; actual delivery/access specification and quality; venue/material/equipment/channel configuration; actual timestamps/timezone/interruptions; authored 3600-second equivalent; responsibility/partner consolidation; membership/private-activity split; native supplier bridges; asset/stock/tail allocation; study period and representativeness |

Declare these in dataset metadata. This 3600-second equivalent is authored here; the providers do not prescribe a functional unit or resource rate. Under cp_service, Q = deduplicated same-configuration actual service seconds S / 3600. Attendance may describe quality/scale but is not multiplied into Q: a one-hour shared group does not produce twenty hours because twenty people attend. Member staff-hours, fees, merchandise revenue and private independent participation are not this denominator. Service units require explicit function, magnitude, quality and duration (`ghg-product-standard-2011`).

Report materially different hobbies, functions, capacities, quality, material/equipment arrangements and channels separately. A fixed mixed programme needs a substantive declared mixture; do not add book discussions and material-intensive craft sessions as interchangeable generic club-hours. Establish physical instances/capacity before attribution; do not split one real group into artificial subgroups to multiply Q. Joint club/area/national organization of the same activity counts once with complete resource responsibility. Maintained-access time requires actual evidence of the specified association resource and service commitment, not a dormant webpage or ordinary venue opening. Preparation/cancellation/idle burdens remain attributable but cannot fabricate delivered intervals. A delivered activity does not depend on winning a prize or a claimed wellbeing outcome; Q = 0 or unsupported provision yields no normalized result.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| activity_duration | reference product | Number of items | Item(s) | Under cp_service, clip actual intervals to the window, remove evidenced interruptions and deduplicate same-instance overlaps before summing S; Q = S / 3600. Retain timezone and true function/scale; no participant, employee-shift or scheduled-hour substitution. |
| same_basis | all inventory rows | Row-specific property | Row unit per reference item | Attribute actual physical/native-service period quantities to the selected same-configuration activity first; divide by its Q once, preserving numerator units. |
| energy_conversion | activity_electricity | Net calorific value | MJ | Convert actual kWh by MJ = 3.6 × kWh; include only measured/attributed association activity and support, not all private member electricity. |
| water_conversion | tap_water | Mass | kg | If needed, convert actual volumetric supply using kg = m3 × evidenced supply-specific density rho and conditions; this does not establish the separate factory-to-site distribution/loss bridge. |
| material_state | rose_stems; cotton_fabric; rose_residue; cotton_offcuts | Mass | kg | Keep fresh/dry/as-supplied material states and actual formulation/species/grade; weigh relevant input/stock/output states and reconcile moisture/other additions where relevant. No default yield or waste percentage. |
| supplier_basis | cloud_hosting; postal_delivery; venue_hire; film_screening | Actual supplier-native service property | Native unit | Retain positive native R/unit/function/configuration/stages and a documented bridge from activity; a screening item, room-hour, server-hour and money are not interchangeable. |
| transport_basis | rail_travel; air_travel | Passenger transport work | passenger-km | Sum actual passenger count × distance by leg/mode/class, including attributable unsuccessful trips and actual return legs; fares alone are insufficient. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Upstream preparation/procurement and association organization for the selected activity/access configuration, through actual provision, material/asset reuse and attributable end-of-life |
| starting_condition_role | cradle_to_service_delivery |
| product_classification_scope | CPC 3.0 95997 eligible non-sport/non-game hobby association functions; actual professional artistic 962, sports-club 96512 and independent market products remain separate |
| recursive_input_rule | Consolidate actual club/area/federation co-delivery once. Fees/affiliation or donations are finance, not a second physical input; disaggregate partner resources or use one verified non-overlapping native-reference service |
| upstream_dataset_requirement | Appropriate material, venue, digital, screening, equipment, transport and treatment stages with compatible positive native R/unit/function/configuration and actual scope; avoid purchased/self-operated duplication |
| disclosure | Hobby/function/capacity/channel; association versus private/independent product responsibilities; actual preparation/failed/idle activity; partner/supplier bundles; materials donated/used/retained/handed over; assets' whole-life users; stock/treatment tails; unknowns/exclusions |

Include actual programme planning, member/guest communication, resource preparation, organized mutual exchange/activity, required controlled material/equipment use, delivery-related travel, hired spaces, digital access, administration and waste treatment. Provider descriptions show discussion as well as actual making/gardening and social activity; their resource needs cannot all be modelled as office administration. What a member does privately outside the configured association function is not automatically in scope, but a participant-owned tool or donated material actually used by the association is not burden-free. Map the real duty and consumption first. Professional performers, external classes, restaurant meals or merchandise independently supplied keep their own identities; actual procured services used to realize a club activity can still be upstream inputs, with no blanket deletion of relevant hobby content.

Retain club-organized excursion transport and actual staff/volunteer delivery journeys. State the chosen participant-travel boundary consistently; if independent travel is included, collect the actual activity/scenario, not all of members' lifetime travel. Do not import all domestic gardening, household energy, private photography, book collecting or everyday meals because someone belongs to a club. Conversely, physical watering, cut materials, craft consumables, workshop energy and residues actually used/generated in an organized session must be screened. A member's garden as a venue does not make its whole landscaping life cycle an association input; actual shared use and session-related resource responsibility still need allocation. For an actual social/refreshment route, use a verified compatible catering service or split every supplied ingredient/drink, package and waste into its own specific exchange; do not add ingredients already contained in that catering dataset.

For supplier impact B_R covering positive native R units U, verify function/quality/scale/configuration/geography/stages and bridge actual attributed period use x to U. Contribution = B_R × (x/R) / Q; an already normalized x/Q is multiplied only by B_R/R. Fees or a whole-provider total cannot substitute for R/activity. Use either the complete purchased bundle or disaggregated self-operated components for each duty; do not duplicate venue utilities, equipment, screening/digital supply, printing, materials or treatment.

Tap water's selected identity is production mix at the factory gate, not delivered-to-site scope. Retain site/landlord delivery D separately and establish required gate mass G from actual network quantity/loss, period/stock changes and complete shared-user allocation. Add missing downstream distribution stages once with real native references, or use a verified compatible delivered-supply bundle that replaces overlapping gate/network components. Unknown G/D or delivery stages remain a disclosed incomplete requirement; no default density, zero loss, G = D or intensity. Site sewage remains at the sewer connection; plant-inlet data require an actual stage/volume/conveyance/loss/infiltration bridge and no unsupported secondary mass relation.

Each asset, including books/projectors/instruments/tools/cameras and a member-provided venue or equipment, needs life-cycle burden B_life, evidenced total lifetime use U_all across all historical/current/future association and private/independent users, and attributable configured activity use u. Attribute B_life × u/U_all then divide by Q once. Retain commissioning, maintenance, idle/failed capacity and retirement; do not assume zero burden for donated/borrowed assets or charge an asset's entire life to one meeting. State life, historical users, uncertainty and owned/rented/supplier scope; exclude overlapping purchased asset burdens.

Materials received through purchase, donations or verified unused returns enter a batch ledger. Deduct only disjoint unused external returns/transfers; cancel internal movements. Keep unused raw stock, unassigned WIP/finished objects, actual session use/distribution/rejects and storage/disposal tails with one original-burden owner. A retained reusable club object becomes an asset with remaining use rather than repeated fresh supply. For participant take-home objects record quantity/state and handover, distinguishing actual independently supplied goods from material used as part of the association function. Assign any remaining original burden and end-of-life responsibility explicitly to the appropriate service/product; do not erase physical outputs, automatically credit an artifact or repeat its burden after handover. Independently marketed plants/artworks/crafts need their own output/functional allocation, not automatic inclusion in association Q. The concrete floral/textile cards below are conditional physical examples, not evidence that every hobby uses those materials.

Screen every actual route and add separate specific ingredients, fuels, chemicals, substrates, packaging, equipment services, waste and elementary emissions where present; unknown routes are not zero. No boiler or refrigerant is assumed by club type. If a specific refrigerant is actually used, consumed external-origin supply requires its independent unused-batch balance, while release closes installed/unused/recovered stocks with actual external inflows and mutually exclusive exports/in-boundary verified destruction. Internal recovery/top-up/reuse cancels; asset initial charge is not repeated makeup supply and off-boundary destruction shipment is not counted twice. Actual combustion/other direct releases need their own atomic pollutants and applicable measured/factor evidence. Alleged happiness, hobby learning, biodiversity, recycling or behavioural change is not an avoided-emission credit.

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| association_activity | Organized hobby participation/access and association coordination | required | All selected eligible same-configuration activities | reference association service | 1 Item(s) reference flow |
| field_activity | Actual activity delivery/excursion travel | conditional | Attributable journeys occur under the declared boundary | delivery support; no duplicate group output | per reference flow |
| shared_support | Shared venue/utilities and residual materials | required | Screen actual activity/support sites and equipment | shared support | per reference flow |

### Process: Organized hobby participation/access and association coordination (`association_activity`)

#### Inputs

##### Product flows

###### Actual uncoated paper for association communication/making (`office_paper`)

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

When actual association notices or hobby programme material is posted, record addressed-letter items by destination/service class, including failed delivery attempts and return legs actually charged or performed. Keep postage money separate from item counts; inspect whether printing, packaging and transport are bundled before adding their burdens.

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

When a room is hired for the actual configured association activity/coordination, record the booked-and-used room function, capacity, area, time and supplier stages; retain nonrefundable cancelled/idle booking burdens without generating service Q. If venue hire includes utilities, cleaning or asset life-cycle stages, do not duplicate those components. An separately rented private facility is not automatically this support input.

- Selected flow: Community meeting-room hire service
- Flow property / unit: Supplied room occupancy time / h
- Amount rule: Attributed actual venue-service quantity per reference flow; collect under cp_venue and divide the attributed period quantity once by Q.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_venue`

###### Fresh cut roses for actual floral activity (`rose_stems`)

Only when fresh cut roses are actually supplied/consumed for an in-scope floral session/display. Record species/grade, fresh-state mass and actual upstream production/delivery; no generic flower quantity or one-plant proxy. Other plants/materials require their own specific rows.

- Selected flow: Fresh cut rose stems
- Flow property / unit: Mass / kg
- Amount rule: Actual attributed physical/native-service quantity per reference flow; collect under cp_hobby_materials and divide the attributed period quantity once by Q.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_hobby_materials`

###### Unbleached cotton for actual textile/carnival craft (`cotton_fabric`)

Only when this actual fabric grade is used for the configured craft/carnival association activity. Reconcile batch use, retained work/finished objects, offcuts and take-home/handover responsibility. Finished independent apparel/goods remain separate outputs; other fibres/coatings/dyes require separate actual exchanges.

- Selected flow: Unbleached woven cotton fabric
- Flow property / unit: Mass / kg
- Amount rule: Actual attributed physical/native-service quantity per reference flow; collect under cp_hobby_materials and divide the attributed period quantity once by Q.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_hobby_materials`

###### Actual non-theatrical screening service (`film_screening`)

Only when the film association actually procures this service. Record the specific supplied content/right, screening function, audience/venue/configuration and native reference; a royalty or subscription currency alone is not a screening count. Exclude supplier-covered delivery/equipment components from duplicate inputs; do not presume an external service for every private viewing.

- Selected flow: Non-theatrical film-screening licence service
- Flow property / unit: Number of supplied screening services / item
- Amount rule: Actual attributed physical/native-service quantity per reference flow; collect under cp_hobby_suppliers and divide the attributed period quantity once by Q.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_hobby_suppliers`

#### Outputs

##### Product flows

###### Reference association activity (`association_activity_output`)

One item is the authored equivalent of 3600 actual same-configuration association-provision seconds. The fixed normalized output uses the collected activity/access interval ledger underlying Q; it is not staff-hours, aggregate member leisure time or an external-source productivity rate.

- Selected flow: Non-sport cultural and recreational association activity-hour
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_service`

##### Waste flows

###### Actual rose residues to treatment (`rose_residue`)

When discarded rose tissue leaves the activity boundary, measure its actual state/mass and real receiver/treatment; record retained/take-home material separately. Reconcile water uptake/evaporation and additions where relevant rather than assuming input fresh mass equals waste mass. Do not assign unrelated garden/food waste to this flow or assume composting is burden-free.

- Selected flow: Cut rose residues
- Flow property / unit: Mass / kg
- Amount rule: Actual attributed physical/native-service quantity per reference flow; collect under cp_hobby_waste and divide the attributed period quantity once by Q.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_hobby_waste`

###### Actual cotton offcuts to treatment (`cotton_offcuts`)

When this specific fabric generates discarded offcuts, weigh the actual stream and link real treatment. Reusable pieces remain identified stock; independently handed-over finished objects have their own responsibility and are not automatically waste or a credit.

- Selected flow: Unbleached woven cotton fabric offcuts
- Flow property / unit: Mass / kg
- Amount rule: Actual attributed physical/native-service quantity per reference flow; collect under cp_hobby_waste and divide the attributed period quantity once by Q.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_hobby_waste`

### Process: Actual delivery and excursion travel (`field_activity`)

#### Inputs

##### Product flows

###### Passenger rail travel (`rail_travel`)

When rail travel occurs for the selected hobby association service, sum travelled leg passenger-km and attribute the selected-profile share; do not use freight transport UUIDs.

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

### Process: Shared venue, utilities and residual materials (`shared_support`)

#### Inputs

##### Product flows

###### Actual shared/activity electricity (`activity_electricity`)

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

The selected flow is a production mix at the factory gate, not proof of water delivered to the association site. Collect actual site/landlord delivery D and separately establish required factory-gate water mass G from supplier/network records: document the delivery route, quantity/loss relationship, measurement-period and network-stock changes where relevant, and allocation across all network beneficiaries. Convert volumetric records with water_conversion only when needed and evidenced; a density conversion does not establish G/D or distribution scope. Link G at the factory gate to this flow, while adding actual downstream distribution stages/exchanges once when absent from the supplier data. A complete delivered-supply dataset needs a verified delivered reference/function/configuration and may replace the overlapping factory/distribution components; do not add those components again when bundled. Retain raw site D separately. Unknown delivery stages, losses, allocation or G-to-D bridge remain a disclosed incomplete study requirement; never assume G = D, zero loss or a default intensity.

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

Collect volume at the activity/association site's sewer connection and identify the receiving network/treatment. An estimate requires the full calc_sewage balance and uncertainty. This site-boundary waste flow has no selected UUID. A treatment-plant-inlet identity is usable only with a verified stage/volume bridge assigning conveyance, losses, infiltration/inflow and their treatment burdens to this site's share without overlap; never assume site discharge equals plant inlet volume. Keep the site's measured volume separate from downstream volumes. Do not use a default density or a secondary mass relation without specific evidence. This is a waste flow, not direct discharge to the environment.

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

Disaggregate group/session/site/partner and actual material/equipment duties before allocating (`ghg-product-standard-2011`). Complete resource pools span all club functions and hobbies, independent professional/education/goods/venue outputs and genuinely shared private/member users. Meter direct use; use causal room-area × actual occupancy-time, measured equipment/runtime/storage/traffic or evidenced preparation/administration effort as appropriate. Record driver units, full denominators and all shares, summing to one; staff-hours remain a driver, not reference output. A materials-intensive craft hour is not interchangeable with a reading-circle hour. Do not default every burden to membership fees, member count or an equal share per unrelated club-hour.

Participant-owned/shared resources used for an organized association session carry an evidenced association-use share, while unrelated private use stays out. If member/club/independent-product boundaries cannot be substantiated, report the uncertainty or combined configuration rather than assigning everything or zero to the association. Shared club/area/federation activity and its actual resources count once. Real guest performers, venue hire, licensed content or externally taught material used to realize the service retain supplier identity/native-unit bridges; independent market products are separately attributed, not relabelled as club output.

Keep retained reusable objects/assets, transferred unfinished/finished hobby materials and actual wastes distinct. Reconcile original material burden and future storage/use/treatment responsibility once; take-home possession is neither an automatic waste output nor a market substitution credit. When an independent tangible co-product is actually supplied, disclose full functional allocation and its physical quantity. Recovered paper and specific residues use the actual receiving/recycling/treatment approach without an automatic credit. Donations, resale price, awards, participant wellbeing and environmental claims are not physical co-products or avoided emissions.

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service | association_activity | reference association activity | hobby/function/capacity and actual activity/access intervals | physical instance/configuration; hobby/function and exclusion test; capacity/resource/quality band; eligibility; venue/material/equipment/channel; actual start/end/timezone; interruptions; actual delivery/maintained access; co-delivery owner; actual attendance context; preparation/cancellation/idle/tail owner | Verify substantive actual service and predeclared physical instance/capacity; clip and remove interruptions, deduplicate same-instance overlap, then S = elapsed provision seconds and Q = S / 3600. No multiplying by attendees, splitting one group into arbitrary instances or counting undelivered schedules/private hobby-time. Distinct same-configuration groups need distinct real resources; joint groups count once. Failed/cancelled/preparation/idle burden remains without fictitious Q | elapsed second; item | each activity/access and interruption/configuration change; window close | actual window plus linked earlier preparation/later tails | all consolidated actual same-configuration groups/access duties | per reference flow | dated programme/quality specification, actual access/session records, participant-scale context, interruption/deduplication and resource responsibility |
| cp_materials | association_activity | paper | batch stock and responsibility ledger | batch/grade; U0/U1 unused raw stock; all external purchased/donated/unused-return receipts R_raw; disjoint unused external returns/transfers X_raw; internal movements; raw depletion; paper mass in unassigned WIP/finished stocks P0/P1; disjoint unassigned printed transfers X_print; distributed documents; rejects/losses/discard; supplier printing scope; burden owner and prior attribution | Weigh or reconcile each batch; C_raw = U0 + R_raw - U1 - X_raw; cancel internal movements. For raw-paper batches in this row, C_service = C_raw + P0 - P1 - X_print. P0/P1 carry only previously unassigned WIP/finished raw-paper burdens; X_print is an unused external printed-stock transfer to another responsible producer, excluding public/supporter distribution that realizes this service, and is never also an X_raw item. Reconcile C_service to distributed/used documents plus actual rejects, losses and discarded material attributable to that service. Retain carryover and disposal tails with one owner; do not charge a previously attributed batch again. Separate incoming finished printed products under their actual supplier service, including donations; never insert them as raw paper or duplicate supplier-included paper. Convert sheet counts only with documented area/grammage; attribute C_service then divide by Q once | kg | each receipt/transfer/use; period stocktake | same study window with linked opening/closing carryover | all consolidated delivery sites and printing responsibility | per reference flow | physical batch balance; origin/return evidence; WIP/finished reconciliation; distributed/reject mass; no duplicate burden or treatment tail |
| cp_digital | association_activity | hosting | supplier usage record | service/configuration; runtime; storage; traffic; supplier scope; allocation driver | Export measured tenant usage; verify supplier scope and convert to its stated service basis; split separate storage/network/asset services into atomic rows Aggregation: attributed hosting runtime / Q per reference flow | server-hour | monthly | same study window | all association tenants and suppliers | per reference flow | supplier usage report and boundary declaration |
| cp_travel | field_activity | passenger travel | journey ledger | purpose; participants; mode; class; origin/destination; actual distance; legs; service/pool | Reconcile tickets and event/visit records; calculate each mode separately; retain unsuccessful or cancelled activity burdens actually incurred Aggregation: attributed passenger-km by mode / Q per reference flow | passenger-km | each journey | same study window | all attributable staff/volunteer/supporter journeys | per reference flow | journey evidence; distance method; no duplicate reimbursements |
| cp_utilities | shared_support | electricity; heat; water | meter and landlord ledger | site; dates; meters; kWh; MJ heat; water mass/volume; rho and conditions; tenant shares; bundled scope; site delivered water D; factory-gate required water G; actual network/route; distribution stages; measured loss/quantity relationship; period/stock change; all network users/allocation; factory versus delivered supplier references | Reconcile meters/invoices and landlord totals; split each utility; convert electricity and water under section 4 Aggregation: attributed converted quantity for each utility / Q per reference flow For water, retain site D separately and establish factory-gate G from an evidenced route/quantity/loss/time-stock bridge and complete network-beneficiary allocation. Use G for the selected at-factory flow; model absent downstream distribution stages once with real native units. A complete verified delivered-supply bundle replaces overlapping factory/network components rather than duplicating them. Missing stage, loss or G/D evidence remains incomplete; no default loss, G=D, density or intensity is permitted. | kWh; MJ; kg; m3 | monthly | same study window; seasonal coverage | occupied and contracted association sites | per reference flow | meter calibration/reconciliation; density evidence; tenant allocation; factory/site meters and bridge; network stages/loss/stock/all-user allocation; native supplier boundary and overlap evidence |
| cp_waste | shared_support | recovered paper; refuse; site sewage | transfer and boundary-specific water-balance ledger | stream/grade; solid mass; sewer-connection volume; receiving network and plant; supply/non-sewer use; separate downstream inlet volume; bridge evidence; conveyance/loss/infiltration responsibilities; treatment scope; uncertainty. All water sources, stock change, evaporation, exports, actual nonwater mass or water fraction, mixture density and uncertainty. | Weigh solid streams separately. Measure site sewage at the outlet or use calc_sewage with full evidence. Keep it at the site sewer connection. A plant-inlet dataset requires an evidenced stage/volume bridge and disjoint conveyance, loss and infiltration/inflow burdens; absent that evidence leave the site flow identity unresolved. No site=plant shortcut or default 1000 kg/m3 relation. Attribute each stream quantity and divide by Q once; reconcile downstream services to their native reference | kg; m3 | every collection; monthly site sewage | same study window | site boundary and explicitly identified downstream interfaces | per reference flow | transfer notes; site balance; network/plant bridge evidence; treatment overlap and uncertainty |
| cp_distribution | association_activity | postal_delivery | postal native-reference/activity ledger | actual addressed items; destination/class; attempted delivery/returns; supplier-native positive R/unit/function/configuration/stages; bundle scope; activity-to-unit bridge; association configuration | Reconcile dispatch/return records; include actual consumed unsuccessful delivery service; distinguish letter count from postage money. Validate native service reference and stage overlap; attribute actual support quantities then divide by Q once | item | each dispatch/return; monthly reconciliation | same window with responsibility tails | all actual postal suppliers used for support | per reference flow | dispatch counts, return evidence, supplier native reference/bridge and bundled print/packaging/transport scope |
| cp_venue | association_activity | venue_hire | actual room-service and native-reference ledger | room/site; function; area/capacity; booked/used/cancelled/idle times; supplier scope; native positive R/unit/configuration/stages; consumed cancellation service; all shared users; activity bridge | Reconcile actual association activity/booking records. Distinguish delivered support Q from room-service burdens consumed for cancellation/idle bookings. Verify room-hour or other true native unit with capacity/stages and add only non-overlapping supplier/owned components; attribute across all actual beneficiaries and divide by Q once | h | each booking; period close | same window with preparation/closing duties | real association venues and all relevant shared users | per reference flow | booking/use/cancellation evidence, native service basis, capacity/asset/utility coverage, complete shared-user denominator |
| cp_hobby_materials | association_activity | rose_stems; cotton_fabric | specific-material batch/original-burden and object ledger | exact species/formulation/grade/state; unused raw opening/closing; external purchased/donated/verified-unused-return receipts; disjoint unused external returns/exports; internal moves; actual withdrawal/handling loss; unassigned WIP/finished stock; reusable objects; member take-home/handover; independent goods; original burden owner; future storage/treatment | For each atomic material, raw depletion = unused opening + all external receipts - unused closing - disjoint unused external returns/transfers; internal moves cancel. Reconcile actual activity consumption/distribution/rejects, unassigned WIP/finished carryover and disjoint external unassigned transfer; do not deduct actual participant-use distribution as unused return. Retained reusable objects carry remaining burden/use as assets; transferred objects retain one documented original-burden/fate owner. Capture material state and water/addition changes where relevant; no default input=waste or yield. Attribute actual service consumption then divide by Q once | kg | each receipt/transfer/activity/handover; stocktake at boundaries | window with linked raw/WIP/finished/object/storage/disposal tails | actual association-controlled material use, including attributable participant-provided material | per reference flow | supplier/donation/return and grade evidence, measured stock/object/output/residue states, full transfer/burden/fate reconciliation |
| cp_hobby_waste | association_activity | rose_residue; cotton_offcuts | specific-residue and receiver ledger | actual named waste; state/moisture; measured mass; origin batch/activity; reusable/retained/take-home pieces; receiver/treatment; transport; other additions/losses; original burden and tail owner | Weigh each actual specific discarded stream; do not replace it with all garden/household waste. Reconcile kept/reusable/handed-over matter separately and investigate stock/output/moisture differences. Link actual treatment and transport without a default recovery credit or zero burden; allocate and divide by Q once | kg | each discard/collection and activity close | same activity window and assigned disposal tails | actual association residuals only | per reference flow | weighing/transfer and receiver records, material-state reconciliation, documented fate and no duplicate tail |
| cp_hobby_suppliers | association_activity | film_screening | specific content-service/native-reference ledger | supplied title/right/content; actual screening/delivery; audience/venue/configuration; positive native R/unit/function/quality/stages; actual quantity and bridge; bundled network/equipment; failed/cancelled burden | Reconcile real provider service and activity; currency alone cannot establish screening count or duration. Verify the positive native unit and compatible function/configuration/stages, include actually consumed unsuccessful service without inventing delivered Q, and exclude bundled overlap; attribute then divide by Q once | item in the true supplied screening basis | each procurement/delivery and period close | actual window with preparation/cancellation responsibility | actual procured film-club supply | per reference flow | supplier content/service description, native reference and quantity bridge, delivery/configuration proof and overlap check |
| cp_allocation | association_activity | full shared material/asset/functional responsibility | all-user resource and lifetime ledger | all same/different hobby configurations, independent goods/education/performance and private users; physical totals; full driver/unit denominator; shares; member/club/partner control; B_life/U_all/u with historical/idle users; raw/WIP/object/handover/tail owners; supplier overlap | Disaggregate actual duties first and justify causal shares across all resource users; reconcile to one. No whole member-life footprint or zero burden for personal/donated resources used by the club. Preserve full-life/historical/idle and one original burden/tail through retained objects/handover; distinct products/configurations remain explicit. Attribute physical/native period quantities then divide by matched Q once | driver/resource-specific; dimensionless share | each shared duty/asset/activity and window close | same resource window with historical/future responsibility | all true association/private/independent-product beneficiaries | per reference flow | full denominator/units, causal mapping, real joint-instance and asset/material conservation, supplier stage overlap, uncertainty and unresolved splits |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_activity | association_activity_output | S = sum of actual same-configuration association-provision intervals per physical instance after clipping/interruption/overlap control; Q = S / 3600. The equivalent item is authored; no member-hours, schedules, private hobby-time or fees substitute for actual service | cp_service | Q item | |
| calc_attribution | all inventory rows | Assign actual direct quantities and complete justified common-pool shares across all real association/private/independent users; reconcile shares to one and preserve original material/asset, failed/idle and future-tail duties without creating Q | cp_allocation; row records | attributed physical/native quantity | |
| calc_normalize | all inventory rows | Non-reference amount = actual attributed raw period quantity / matched configuration Q once; reference output = 1 Item(s). Already normalized supplier-native amount is multiplied only by B_R/R with compatible units/function/configuration/stages | cp_service; row protocol; cp_allocation | row unit per reference flow | |
| calc_sewage | sewage | Prefer measured site sewer m3. Otherwise close the same site and period in kg: M_water = water in all delivered and other inputs + opening water stocks - closing water stocks - evaporation - other disjoint non-sewer water outputs. Include water in mixtures once and cancel internal reuse. Derive mixed sewage mass M_mix = M_water + measured nonwater mass or M_water / evidenced water mass fraction in (0,1]. Site volume = M_mix / measured or supported positive density of that mixture in kg/m3. Never use plant inflow or factory water production in place of site discharge. Require finite nonnegative quantities and review missing terms or unexplained residuals. Allocate across all users and normalize by Q once under calc_normalize. | cp_waste; cp_allocation; site stocks and mixture evidence | m3 per reference flow | |
| calc_hobby_material | rose_stems; cotton_fabric | Per material, raw depletion = unused opening + all external receipts - unused closing - disjoint unused external returns/transfers. Attribute actual activity consumption after unassigned WIP/finished carryover and disjoint unassigned transfer, including real losses/distribution with one original-burden owner; divide by Q once | cp_hobby_materials; cp_allocation | kg per reference flow | |
| calc_paper | office_paper | C_raw = U0 + R_raw - U1 - X_raw; C_service = C_raw + P0 - P1 - X_print for unassigned raw-paper batch burden; internal transfers cancel and all terms are disjoint. Reconcile distributed use, rejects/losses and WIP/finished carryover; attribute C_service and divide by Q once | cp_materials; cp_allocation | kg paper per reference flow | |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_eligibility | actual output | Eligible hobby association function with explicit sports/games, professional-art and independent-product test; do not classify all activities by provider name | service/recipient/function and source applicability map |
| dq_instance | Q/configuration | Actual elapsed group/access intervals and numeric capacity/material/channel/quality specification; no arbitrary group multiplication, attendance weighting or private hobby-time | cp_service and actual provision/overlap/interruption logs |
| dq_material | all supplied/retained material | Full external receipts including donation/unused returns, disjoint unused exports, WIP/finished/reusable/handover/actual residues with one original burden/tail; no invented species/formulation/yield/quantity | cp_materials; cp_hobby_materials; cp_hobby_waste |
| dq_assets | shared equipment/venues | Lifetime all users including historical/idle/private use; real association duty and supplier overlap, not free-by-ownership or whole-member-life allocation | cp_allocation; asset/supplier/usage records |
| dq_supply | water and bought services | Exact native quantity/function/configuration/stages; plant-gate water versus site-delivered G/D bridge; actual downstream losses/stages and no double count | cp_utilities; supplier/boundary proofs |
| dq_routes | every actual activity | Actual gardening/craft/film/music/social/other route screened; extra ingredients, consumables, fuels/refrigerants and residues added separately where real; missing data is not absence | activity/material/site/supplier route inventory |
| dq_identity | every flow | Real type/property/unit/geography/boundary; support count is not service identity; unresolved fields remain explicit | direct-read identity and applicable unit/boundary evidence |
| dq_precision | important exchanges | Actual source values, applicable factors and uncertainty over the full window with linked tails; no unsupported universal hobby intensity/range | measurement, supplier/source and attribution uncertainty |

## 9. Validation Rules

Require actual eligible association function and sports/games/professional-art/independent-product distinction. Verify same hobby/function/capacity/quality/material/channel configuration, actual service intervals/timezone/partial windows/interruption and physical-instance overlap. Q must be positive and the reference output exactly 1 Item(s); attendees, staff shifts, private leisure, fees and wellbeing are not substitutes. Do not merge dissimilar material-intensive and discussion activities or multiply joint groups.

Check every actual atomic exchange/protocol, actual route coverage, calculated_value/calculated_from_collection metadata and one matched Q normalization. Reconcile all external purchased/donated/unused-return material, unused exports, WIP/finished/reusable/take-home objects, actual residues/states and original-burden/storage/treatment owners. Verify whole-life historical/idle/all-user equipment and venue allocation, positive native R/function/units/stages, and purchased/self-operated exclusions. Tap-water gate G versus site D needs evidenced quantity/stage/all-user allocation; sewage site-to-plant needs its own stage/volume bridge; no default loss/density/mass factor. Add actual missing garden/craft chemicals/ingredients/energy/fuel/refrigerant flows with specific identity and collected/derived quantities before declaring completeness. Unverified identities, unsupported allocation, unknown material handover/fate, native-unit bridges or activity duration remain incomplete. Mechanical checks do not certify artistic quality, qualifications, hobby/wellbeing benefit, scientific approval or comparability of different activities.

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional non-sport/non-game cultural/recreational association activity unit process or explicitly aggregated association-service dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Supply the declared same-hobby/function/capacity/quality/material/channel equivalent activity-hour in compatible studies; explicit fixed mixed programme only |
| excluded_use | Whole provider or member-private-life footprint; professional artistic/sports/games or independent education/performance/goods substitution; arbitrary attendance/money denominators; alleged benefit/avoided-emission credits |
| required_metadata | Eligible function/exclusion test; hobby and numeric group/capacity/resource/quality; material/equipment/channel; actual intervals/timezone/interruptions; authored 3600-second unit; member/private/partner control; supplier-native references; all-user asset and stock/object/handover/tail responsibility; study period |
| required_quality_disclosure | Actual provision evidence; cancelled/idle/preparation burdens; heterogeneous/mixed output allocation; private-resource shares; material/species/state/retention/fate; unknown identities/factors/routes; supplier/asset and water/wastewater boundaries; uncertainty |
| update_trigger | Changed hobby/function/capacity/material/channel/quality, activity provision, participant/supplier/asset/route mixture, handover/fate or evidence; new study window or material duration/stock/allocation correction |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc30-95997 | official_guidance | UNSD, CPC 3.0, 95997: https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/95997 | Full eligible hobby-association scope, sports/games and professional artistic 962/sports 96512 exclusions |
| un-cpc30-95 | official_guidance | UNSD, CPC 3.0, division 95: https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/95 | Independent education, care, accommodation and cultural/sport product boundaries |
| nafas-club-activities | literature | NAFAS, About Us: https://www.nafas.org.uk/about-us/ | Actual flower-club meetings, demonstrations/workshops/social events and garden visits; professional training/market goods and other provider services separately scoped; no species, rate or FU prescribed |
| wilton-u3a-groups | literature | Wilton and District u3a, What we do: https://wilton-district-u3a.co.uk/wiltonu3a-follow-on/ | Actual reading/history/gardening/social groups and venue/physical activity context; sports/other independent outputs not imported; no universal schedule, quantity or factor |
| ghg-product-standard-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 6–9: https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General explicit service-unit, attributable-process and allocation principles; 3600-second unit and detailed inventory/asset/stock/bridge rules authored here |
