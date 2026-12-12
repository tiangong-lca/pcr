---
pcr_id: pcr.business-and-production-services.support-services.tourism-promotion-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Destination tourism promotion campaign waves

## 1. Scope and Applicability

Apply this method to a provider accountable for delivering a bounded campaign wave that promotes visiting a named country, region or community. The service includes developing or adapting a destination message and actually disseminating it through the declared media. The service recipient is the commissioning destination organization or accountable public programme that accepts delivery. For in-house programmes, identify the responsible acceptance authority. Media audiences receive the promotional content. The provider can deliver through its own team or through suppliers and partners.

CPC 3.0 subclass 85971 includes promoting tourism for countries, regions or communities. This method covers a narrower part of that subclass, namely an identifiable deployed and accepted destination campaign wave. Standalone provision of visitor information such as destination guidance and brochures falls under 85972. Exclude separately supplied advertising creative, media buying or digital ad placement sold by itself, general public relations without a destination tourism purpose, independent film production or rights licensing, travel arrangements and bookings, transport, accommodation and visitor activities. Supplier creative or media work used to deliver the accepted destination campaign remains an attributable input. Handle an ongoing programme as a series of waves only when each has an independently verifiable scope, dissemination and acceptance. Source `unsd-cpc3-85971`.

VisitBritain, the British Tourist Authority's national tourism agency, launched the first international advertising phase of Starring GREAT Britain on 20 January 2025, with a stated end in March. The launch film and advertising promoted destinations across England, Scotland and Wales in markets including Australia, the Gulf Cooperation Council countries, France, Germany and the United States. The launch announcement identifies digital billboard and social channels and credits Pablo Creative Agency, OMD Media Agency OmniGOV and Tag Worldwide for creative, media and production collaboration. The UK Government's GREAT programme provided the campaign umbrella, and VisitBritain worked with the national tourism boards and London & Partners. The authority's signed accounts record government sponsorship by the Department for Culture, Media and Sport, delivered film and advertising, observed dissemination and Expedia Group's separate, associated GOT THE SHOT promotion. The documented media activity supports this service boundary. A study must obtain its own approved scope, actual dates and acceptance records. The accounts' January–May media evaluation and the later January–June estimate of additional visitor spending use different windows from the first advertised placement period. Treat them as historical performance context. Sources `visitbritain-launch-2025`, `bta-annual-2025` and `visitbritain-evaluation-2025`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.tourism-promotion-services |
| classification_refs | CPC 3.0 85971, Tourism promotion services (narrower scope) |
| covered_products | Delivered and accepted visitor-facing destination promotion wave for a declared destination, target market or audience, media scope and dissemination period |
| excluded_products | Standalone visitor information, separately supplied general advertising or publicity, independent creative or media sales and rights, booking or travel intermediation, transport, stays, and visitor activities |
| representative_product | One accepted destination campaign wave with verified deployment of the agreed promotional content in the declared media |
| production_route | Define destination and audience → commission or create promotional content → disseminate through declared channels → reconcile delivery and record acceptance |
| market_state | Deployed and accepted destination promotion, including publicly funded or partner-supported delivery |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver a defined campaign wave that promotes visiting the declared destination to the declared target market or audience through evidenced dissemination. |
| How much | One distinct deployed and accepted destination campaign wave. |
| How well | The accountable recipient verifies actual deployment against approved destination, audience, assets, channels, geography and delivery window and records acceptance, exceptions or remediation. |
| How long or cycle | Declare the actual first and last in-scope dissemination times, the media run window and the cutoffs for attributable preparation and delivery closeout. |
| reference_flow_link | `campaign_wave` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Delivered and accepted destination tourism promotion campaign wave |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Unique wave and campaign identifiers; destination geography; target market or audience; languages and declared channels; roles across provider and recipient organizations; sponsor and supplier roles; approved and disseminated assets and placement profile; approved and actual media dates with time zone; actual delivery evidence and deviations; documented acceptance; inventory coverage from preparation through closeout including suppliers; treatment of adjacent activities |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| measure_wave | reference product | Number of items | Item(s) | Count each distinct qualifying wave once using cp_wave. Use the same accepted-wave count for the reference output and for all per-reference-flow inventory amounts. Verify the agreed service profile before pooling waves. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An identifiable provider begins attributable work under an approved or documented destination promotion brief with defined delivery roles. |
| starting_condition_role | Trace preparation, production, contracted supply, deployment, related remediation and closeout for the declared wave or matched offering. |
| product_classification_scope | Destination campaign wave delivery within part of CPC 3.0 subclass 85971. |
| recursive_input_rule | For each supplied work package use the attributable purchased service inventory or its disaggregated resource inventory. Include uncovered material layers separately and reconcile overlaps with provider and partner records. |
| upstream_dataset_requirement | Match supplied content, placement method and technology, asset operation, electricity supply, geography, period and life-cycle coverage to the actual route. |
| disclosure | State roles, media and asset coverage, supplier model layers, cutoffs, allocation, omissions and exclusions. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_delivery | Campaign development, deployment and closeout | Include attributable content design, commissioning and adaptation, production, media deployment and placement verification. Include monitoring and closeout needed to demonstrate delivery, and in-scope rework or failed placements. | visitbritain-launch-2025; bta-annual-2025; ghgp-product |
| b_route | Material assets and operating layers | For the actual deployment route, capture attributable office or venue operation, production equipment and travel, rendering, serving and delivery, display operation, event operations and printed material, when used for the wave. Follow use, maintenance and retirement for relevant equipment and materials. Inspect actual physical exchanges at each uncovered layer. | bta-annual-2025; ghgp-product |
| b_distinct | Independent activities and audience outcomes | Exclude independent visitor information, travel-trade services and bookings, pre-existing film production unrelated to the new work, destination operation and travelers' own journeys and activities. Include only evidenced parts of partner activity delivering the declared wave. A campaign click, survey, conversion, audience exposure, grant, spend or downstream revenue has no physical inventory quantity by itself. | unsd-cpc3-85971; bta-annual-2025; visitbritain-evaluation-2025; ghgp-product |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| prepare_campaign | Define and prepare the campaign | required | The provider defines the wave and traces creation or adaptation of assets and associated supplier work. | Brief, content and procurement | per reference flow |
| deploy_campaign | Disseminate and close the campaign | required | Count the wave only after verified dissemination and acceptance. | Media deployment and accepted wave output | per reference flow |
| support_campaign | Account for campaign operating resources | required | Check provider and supplier operations for material attributable layers. | Non-overlapping resource inventory | per reference flow |

Link each record to the wave or to a documented resource pool apportioned to it. The cards describe specific exchanges to test for applicability. Add separate atomic exchanges for actual material purchases, services and physical inputs or outputs beyond these cards. Examples include independently procured creative services, a verified cloud computing service with its supplied unit and region, production or campaign event travel by actual mode, the paper used in a print run, its separate ink inputs, and specific waste streams. Enter supplier quantities using the supplied units and compatible inventory data. If an actual exchange lacks a matching quantity, unit or inventory dataset, document a gap. Assign zero only where there is evidence that the exchange did not occur.

### Process: Define and prepare the campaign (`prepare_campaign`)

Link the approved brief, approved revisions, work package records and responsibilities. Document which activities are provider-operated, purchased or supplied in kind and which are covered by another output.

#### Inputs

##### Product flows

###### Commissioned campaign video production (`video_production`)

Apply to a separately evidenced production service providing a defined promotional video work package. Include only the attributable supplier output or its underlying resources. An edited version or cutdown within that package does not independently increase the count. Use cp_video and the normalize_exchange calculation. When the supplier unit differs, use supplier-specific data and an evidenced conversion or disaggregate the service.

- Selected flow: Campaign video production service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Divide the attributable count of delivered purchased video work packages by the qualifying wave count, using the same package unit as the supplier inventory.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_video`
- Sources: `visitbritain-launch-2025`, `ghgp-product`

### Process: Disseminate and close the campaign (`deploy_campaign`)

#### Inputs

##### Product flows

###### Purchased digital billboard display placement (`digital_billboard_placement`)

Apply to a verified distinct purchased or in-kind digital billboard placement service for the wave. Keep other media services in separate flows. Match the time, location and technology covered and trace the supplier's display energy and equipment scope. Use cp_billboard and the billboard_hours and normalize_exchange calculations. Account for the shared display loop. A different supplier basis requires compatible data and an evidenced conversion or disaggregation.

- Selected flow: Digital billboard display placement service
- Flow property / unit: Time / h
- Amount rule: For a dataset on the same time basis, divide the sum of verified display time for this creative across the screens by the qualifying wave count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_billboard`
- Sources: `visitbritain-launch-2025`, `ghgp-product`

#### Outputs

##### Product flows

###### Delivered destination tourism promotion campaign wave (`campaign_wave`)

Count once the qualifying wave for which the responsible organization confirms the required delivery. Media channels, reposts, translated versions and partner placements in one accepted scope do not each create an additional wave. A draft, media order or unverified placement cannot establish a delivered reference output.

- Selected flow: Delivered and accepted destination tourism promotion campaign wave
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_wave`
- Sources: `unsd-cpc3-85971`, `visitbritain-launch-2025`, `bta-annual-2025`

### Process: Account for campaign operating resources (`support_campaign`)

#### Inputs

##### Product flows

###### Attributable campaign grid electricity (`grid_electricity`)

Apply to in-scope use of grid electricity outside the electricity boundary of any selected supplier service. Cover measured or supportably estimated portions of offices, editing and rendering, ad hosting, displays or campaign events actually used. Split supplies by site and service technology when necessary. Use cp_power and the normalize_exchange calculation.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Divide attributable uncovered kWh by the qualifying wave count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`
- Sources: `ghgp-product`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct | Dedicated delivery and corrections | Trace dedicated assets, invoices, actual resources and failed or repeated deployment first by wave or matched offering. Shared provider or partner responsibility for a single wave does not create additional outputs. | bta-annual-2025; ghgp-product |
| a_shared | Shared assets and delivery resources | Subdivide where possible. Otherwise use a supported causal driver such as work hours for asset adaptation, measured compute time for serving, screen playback time for display activity or occupied area-time for shared venue operations. For equipment use attributable activity relative to documented useful life, with maintenance, energy and end-of-life scope reconciled. Reconcile shares to the supplier or provider activity pool and test consequential alternative assumptions. | ghgp-product |
| a_suppliers | Supplier services, partner delivery and grant support | Reconcile bundled and in-kind services using dated delivery evidence and their included resources. Select one modelling layer per covered activity. Keep price, grant, sponsorship, audience outcome and visitor expenditure as contextual accounts. Obtain physically representative quantities and show any gap in activity-based allocation. | bta-annual-2025; visitbritain-evaluation-2025; ghgp-product |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_wave | deploy_campaign | campaign_wave | Approved brief, publication or playback records and acceptance | Campaign and wave IDs; accountable provider and recipient; destination and target market or audience; approved assets, languages and channels; planned and actual deployment dates and time zone; required and delivered media profile; disposition, exceptions and sign-off | Join the approved brief and supplier or platform deployment records to a signed or otherwise authenticated recipient disposition. For public in-house programmes use the authorized programme's documented acceptance decision. Include cancelled or failed delivery in reconciliation. | Item(s) | Each approved wave and related remediation | Declared period including linked preparation and closeout | Declared destination and market, channels and actual delivery geographies | per reference flow | Dated authorization, proof of live delivery, approved criteria and acceptance record |
| cp_video | prepare_campaign | video_production | Work order, supplier acceptance and inventory coverage | Work package ID, supplier and links to wave IDs; scope, version and unit delivered; received assets; quantities, shared use and upstream or direct stages covered | Confirm separately accepted scope, reconcile bundled editing or rendering and rights, and confirm supplier unit and upstream coverage. Log measured material resource data if using disaggregated inventory. | Item(s) | Each delivered production work package | Preparation and closeout attributable to the declared wave period | Actual production and post-production sites or matched supplier boundaries | per reference flow | Dated delivery evidence, compatible supply dataset and work package reconciliation |
| cp_billboard | deploy_campaign | digital_billboard_placement | Media order, playback or delivery statement | Wave and content IDs; supplier and screen ID and location; dated occurrences, elapsed seconds or screen hours, corrections and included infrastructure and energy | Reconcile playback for the actual creative, screen properties and supplied time basis. Use evidenced playback counts and durations or logged display time after deduplication. | h | Each placement interval with reconciliation at closeout | Declared actual placement run | Actual displays and matching supplier scope | per reference flow | Dated playback logs or validated proof-of-play statement and supplier scope reconciliation |
| cp_power | support_campaign | grid_electricity | Meter, bill or equipment-level observation | Site, supply, period, measured kWh or power and runtime, technology, allocation activity and overlap with purchased services | Prefer direct meter or supplier quantity. If supported use measured power and runtime within a defined meter boundary. Retain site-specific values and reconcile supplier scope before adding. | kWh | Each meter or matched operating interval | Declared period with attributable preparation and closeout | Provider sites and uncovered supplier facility or equipment scope | per reference flow | Meter, supplier or equipment record and allocation reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_waves | campaign_wave | D is the number of distinct wave IDs with documented dissemination and accepted delivery in the declared period and profile. Keep failed, cancelled and unverified records for burden reconciliation. Withhold normalization when D is zero or cannot be verified. | cp_wave | D | visitbritain-launch-2025; bta-annual-2025 |
| normalize_exchange | video_production; digital_billboard_placement; grid_electricity | For each exchange, divide its attributable quantity for the declared offering and period by D. Include attributable work from failed launches or placement rework in the same offering, with geographic and temporal consistency. For additional material exchanges, apply the same normalization and retain their own units and evidence. | cp_wave; cp_video; cp_billboard; cp_power | exchange quantity per reference flow | ghgp-product |
| billboard_hours | digital_billboard_placement | Sum verified seconds in which each screen displayed the scoped creative and divide by 3,600 to obtain realized screen-hours. Restate only against a compatible supplier unit and retain the match when normalizing. | cp_billboard | attributable screen-hours | visitbritain-launch-2025; ghgp-product |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_delivery | Reference denominator | Reconcile all planned waves and varied or failed deployments to disjoint outcomes. Verify actual assets, sites or platform, dates, and acceptance of delivered scope. Separate the planned schedule and broader evaluation window from actual dated delivery. | Approved brief, media logs or delivery records and recipient disposition |
| dq_profile | Wave comparability | Report destination, market, actual run length, media types and mix, placement scale and realized delivery, localization and production requirements. Subdivide substantially different service profiles or disclose and test the implications of pooling. | Actual delivery records and profile comparison |
| dq_inventory | Resource numerator | Retain quantities and units, technologies, geographies, dates, provenance, coverage, uncovered layers and material uncertainty. Resolve supplier overlaps and retain evidence for actual absence. Disclose unresolved exchange identities and withhold completeness claims where material gaps remain. | Supplier statements, direct measurements, allocation and overlap reconciliation |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_delivered | Wave identity and eligibility | Verify the tourism destination purpose, accountable service roles, actual dissemination, the approved wave boundaries and the recorded acceptance decision. Reject assets without release, unauthenticated or estimated exposure as sole proof, a plan or a booking on its own. | unsd-cpc3-85971; visitbritain-launch-2025; bta-annual-2025 |
| v_counts | Output count and resource linkage | Deduplicate multi-channel, language and partner records within the same accepted wave. Reconcile resource pools, failed delivery and cutoffs to D. Reject counting individual impressions, trips or booked sales as campaign service outputs. | bta-annual-2025; visitbritain-evaluation-2025; ghgp-product |
| v_scope | Material quantities and evidence | Verify matched units, scope and attribution for media and production purchases, measured or justified operating resources, supplier coverage and equipment or material layers. Flag unsupported quantities, omissions and any use of financial or audience outcome metrics as physical inventory. | visitbritain-evaluation-2025; ghgp-product |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Production inventory per accepted destination promotion wave for a declared provider and service profile |
| downstream_use | Model the attributable delivery of a destination tourism promotion campaign as a component of a larger system |
| allowed_use | Delivered and accepted waves with the declared destination, target markets, media scope, period and linked supplier boundary |
| excluded_use | Standalone ad sales or visitor information, trip and booking footprints, generic PR, and per-visitor or per-impression environmental claims inferred from outcomes |
| required_metadata | Accepted wave and provider roles, destination, audience, dates, media and asset profile, supplier boundaries, activity mapping and acceptance evidence |
| required_quality_disclosure | Reconciled wave count, failed and partial activity, material gaps, confirmed exclusions, allocations, sensitivity and any difference between delivery and evaluation windows |
| update_trigger | Material change in destination, audience, media route, deployment window, asset requirements, supply boundary or delivery acceptance criteria |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85971 | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 461, subclasses 85971 and 85972. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=461 | Scope of country, region or community promotion and separate visitor information. |
| visitbritain-launch-2025 | literature | VisitBritain, VisitBritain launches global screen tourism campaign with blockbuster-inspired film, first international advertising phase and editor notes on production and media collaborators, January 2025. https://www.visitbritain.org/news-and-media/industry-news-and-press-releases/visitbritain-launches-global-screen-tourism | Evidence of actual launch from 20 January, planned through March, and declared destinations, market, channels, creative roles and programme context. |
| bta-annual-2025 | literature | British Tourist Authority, Annual Report and Accounts for the year ended 31 March 2025, HC 1058, printed pp. 35–37 (performance analysis) and pp. 10 and 118 (government role). https://www.visitbritain.org/media/4869/download#page=34 | Signed account of the released film and actual advertising, associated campaigns and channels, government sponsorship, distinct always-on and travel trade activity, and broader evaluation window. Supplies no wave acceptance or resource inventory. |
| visitbritain-evaluation-2025 | literature | VisitBritain, VisitBritain/VisitEngland activity boosts economy by £562 million as agency sets out plans to drive growth, October 2025, initial campaign-phase results and notes to editors. https://www.visitbritain.org/news-and-media/industry-news-and-press-releases/visitbritainvisitengland-activity-boosts-economy-1 | Corroborates a performed initial phase and identifies January–June visitor spend as an estimate with its own evaluation window. |
| ghgp-product | standard | WRI and WBCSD, GHG Protocol Product Life Cycle Accounting and Reporting Standard, 2011, chapters 6–9, scope, boundary, data collection and allocation. https://ghgprotocol.org/product-standard | Attribution and resource inventory principles. Provides no destination campaign activity data or coefficients. |
