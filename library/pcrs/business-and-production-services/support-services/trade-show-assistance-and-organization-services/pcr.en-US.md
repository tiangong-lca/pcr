---
pcr_id: pcr.business-and-production-services.support-services.trade-show-assistance-and-organization-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Trade show assistance and organization services

## 1. Scope and Applicability

Apply this PCR to the organizer's contracted service for one complete edition of an in-person business-to-business trade show. The organizer makes a physical exhibition floor available to exhibiting businesses and qualified trade visitors. The service includes securing and planning the exhibit space, assigning stands, administering exhibitor and visitor access, setting up and operating the show floor, coordinating move-out and closing the service. The edition may span multiple halls and days. A larger event qualifies only when the exhibit-floor function, deliverables and resource boundary can be established from records. CPC 3.0 subclass 85942 also covers stand-alone assistance and additional components that extend beyond this scope. See `un-cpc3-trade-show`.

Natural Products Expo West 2025 illustrates the delivery route. New Hope Network, identified on the exhibit-space form as a division of Informa Media, Inc., organized the event at the City of Anaheim's Anaheim Convention Center. The date-matched form schedules the exhibit halls and arena for March 5–7 and the broader program for March 4–7. It offers contracted stand space with standard drapery, exhibitor kit, directory and online listings, and badge entitlements. The March 19 organizer recap documents the completed event, and Peruvian Nature's April 2 recap describes using its stand on March 5–7 to meet industry participants and present products. GES's move-in notice identifies scheduled receiving and setup routes, including separate exhibitor freight and material-handling orders. New Hope Network separately reports pre-show review, 2,763 on-site exhibitor audits, and post-show correction notices. These are documented organizer activities within this delivery route. The date-matched booth form documents offered terms. Actual agreement, individual payment, contracted service performance and inventory quantities for a study require the corresponding records. See `expo-west-2025-contract`, `expo-west-2025-outcome`, `expo-west-2025-exhibitor`, `expo-west-2025-ges`, `expo-west-2025-standards` and `anaheim-venue`.

The central function is exhibition and buyer access. The organizer's March 5 recap distinguishes a Marriott ballroom keynote from the Anaheim Convention Center show-floor opening. Subdivide the resources of separately identifiable education, conferences and networking, including a separately delivered convention under CPC 85941. Treat floor-integrated exhibitor and buyer support as an exhibit-floor activity. At Expo West, assess the co-located Fresh Ideas Organic Marketplace by its own space, agreement and operational records before including any part. The historical example uses the Anaheim Convention Center exhibit-floor scope. The overall recap totals cover broader programming and provide event context only. See `expo-west-2025-program` and `expo-west-2025-outcome`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.trade-show-assistance-and-organization-services |
| classification_refs | CPC 3.0 85942, narrower scope covering full in-person B2B exhibit-floor organizer service |
| covered_products | Contracted floor planning, stand assignment and standard floor provisions, access administration, show-floor delivery and closeout for one professional trade show edition |
| excluded_products | Separately identifiable convention, education and networking, independent booth design and construction, exhibitor products and sales, stand-alone assistance, independently purchased freight or accommodation, attendee travel, separately delivered virtual events, and canceled or partially delivered editions |
| representative_product | Completed in-person B2B trade-show exhibit-floor organization service |
| production_route | Edition authorization and floor planning → venue setup and exhibitor move-in → live exhibit-floor operations → teardown, venue handback and service closeout |
| market_state | Delivered organizer service for a named edition contracted with exhibitors or a commissioning client |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the contracted physical exhibit-floor organizer service that connects exhibitors with qualified trade visitors |
| How much | One complete trade show edition's exhibit-floor organizer service |
| How well | Provide agreed locations and opening windows, authorized access, standard floor provisions and exhibitor support, then reconcile handback and disposition with documented exceptions |
| How long or cycle | Edition-specific planning and contracting through last contracted exhibit-floor closure, venue handback and documented service closeout |
| reference_flow_link | completed_show |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed in-person B2B trade-show exhibit-floor organization service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Named edition and unique edition ID; legal organizer and recipient roles; venue and occupied halls with floor area; dates and hours by phase; agreed floor and access deliverables; opened floor and actual attendance or badge count definition; included suppliers and separate programs; venue and contractor closeout records with exceptions and inventory cutoff |

Match contracted scope with halls and operating logs, completion or exception evidence, and handback. If a principal commissioning client exists, retain its acceptance or settlement evidence. For an organizer selling access to many exhibitors, retain the organizer's dated closeout tied to executed agreements and delivery and handback evidence. Count the complete edition once. Booth numbers, floor days, registered people, badges and exhibitor agreements describe its size and performance.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items | Item(s) | Use cp_delivery to verify one complete edition. Consolidate the halls, days and orders registered to its edition ID. |
| edition_basis | all inventory rows | Declared reference flow | Item(s) | Use amounts per declared reference flow. Keep actual measured numerator units and retain the physical drivers used to attribute shared quantities. |
| freight_basis | organizer_freight and return_freight | Mass × distance | t·km | For each applicable road leg, multiply the attributable carried mass in tonnes by actual kilometers. Document how shared payload and applicable empty return movement are represented in the transport model. |
| area_basis | shared metered hall loads | Area × time | m²·h | Use affected zone area and actual service hours for area-driven loads only after checking differences in service intensity. Use the same area and time definition for numerator and denominator. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Authorized edition with named organizer, exhibitor or commissioning relationship, planned exhibit space, physical floor deliverables and contracted supplier responsibilities |
| starting_condition_role | Start of edition-specific foreground activity, with upstream inventories for attributable supply, transport, reusable equipment and treatment |
| product_classification_scope | CPC 3.0 85942 limited to a complete contracted organizer service for the physical B2B exhibit floor |
| recursive_input_rule | Link a purchased in-scope organization or support package once using its documented activity boundary, or expand supplier records into the stage inventory. Map overlapping service, meter and route coverage before adding residual quantities. |
| upstream_dataset_requirement | Match place, period and technology for utilities, actual materials, reusable assets or rental, hosted services, organizer freight and waste treatment. Declare the cut points of purchased bundles. |
| disclosure | Report sites, floor and access scope, allocation drivers, provider responsibilities, included return and waste routes, separately modelled or excluded activities, limitations and final evidence cutoff. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_delivered_cycle | all show processes | Include edition work for bookings, floor design, contracted access and directory administration, setup, exhibitor assistance, daily operation, teardown, handback and documentation. Include work on failed setup or opening steps that contributed to the completed edition. Include edition-specific off-site office and registration-system support, plus physical inputs at the venue. | un-cpc3-trade-show; expo-west-2025-contract; expo-west-2025-ges; expo-west-2025-standards; ghgp-product-standard |
| boundary_client_purchases | venue, organizer, exhibitors and their agents | Identify the buyer and controller of each service element from executed orders. Include organizer-contracted common floor infrastructure, standard drapery, included material handling and organizer-supplied services when applicable. Exclude separately bought custom booth design, construction and removal, exhibitor product and sample production, separately commissioned decoration and freight, buyer product purchases, and independent exhibitor or visitor lodging and travel. Capture organizer-controlled logistics, attributable deliveries and waste routes as distinct exchanges. | expo-west-2025-contract; expo-west-2025-ges; expo-west-2025-stand; ghgp-product-standard |
| boundary_other_outputs | shared site and mixed programs | Identify own deliverables and resource boundaries for separately commissioned education, convention, networking, marketplace, virtual content, sponsorship media and travel services. Isolate their attributable inventory and disclose it. Allocate causally shared resources only once. Include in-floor buyer interaction and support integral to the contracted physical show. | un-cpc3-trade-show; expo-west-2025-program; expo-west-2025-outcome; ghgp-product-standard |
| boundary_handback | setup, live operation and teardown | Follow reusable organizer assets through return, repair, reuse or disposal. Use rental returns to close the asset custody record and represent return transport as its own exchange. Record waste that the organizer or its in-scope providers actually manage, including any separately collected exhibitor discard transferred to an in-scope waste service. Keep the item's upstream manufacture outside the organizer inventory when independently supplied. Follow each waste stream to documented treatment. Track donations or reusable handovers separately from waste and isolate later recipient use. | expo-west-2025-ges; expo-west-2025-stand; anaheim-venue; ghgp-product-standard |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| planning | Edition planning and exhibitor and visitor administration | required | All eligible editions | Scope freeze, floor schedule, supplier commissioning, contracted stand and access administration | per declared reference flow |
| setup | Venue setup and exhibitor move-in coordination | required | All eligible editions | Prepare contracted floor, install common infrastructure and coordinate incoming materials | per declared reference flow |
| live | Exhibit-floor operation | required | All eligible editions | Admit authorized visitors, operate the trade floor and provide contracted exhibitor support | per declared reference flow |
| closeout | Show move-out, venue handback and closeout | required | All eligible editions | Dismantle common infrastructure, reconcile return and waste routes and record completed delivery | per declared reference flow |

Use these cards as atomic exchange patterns when the specified exchange is present. For a purchased facility, registration or installation bundle, choose either a scope-matched purchased-service inventory or the corresponding site and supplier exchanges. Keep a coverage ledger keyed by site, equipment or meter, time, responsible party and work order. Screen other actual material inputs and emissions, including stage-specific electricity, thermal service, fuels, refrigerant loss, staff duty trips, equipment, signs, cleaning agents, returned assets, catering under organizer responsibility and distinct wastes. Add each actual material exchange as a separate flow with traceable measurement and identity. Determine whether fuel combustion emissions and treatment emissions are already represented by a linked process. Assign a zero only when traceable evidence confirms absence or zero use. Report missing material observations and proxy uncertainty before claiming completeness.

### Process: Edition planning and exhibitor and visitor administration (`planning`)

#### Inputs

##### Product flows

###### Office electricity (`planning_electricity`)

Organizer-office electricity supports edition planning and access administration.

- Selected flow: Electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attribute edition planning and access administration electricity by matched meter intervals and workstation log. Exclude separate hosting electricity already upstream.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_planning_power`
- Sources: `ghgp-product-standard`

###### Registration hosting (`registration_hosting`)

A supplier may operate the registration and access platform used by the organizer.

- Selected flow: Hosted event registration processing service
- Flow property / unit: Service use / platform-hour
- Amount rule: Use the contracted and documented in-scope platform hours for registration and access. Separate shared modules by actual usage and record the supplier's inventory coverage.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_registration`
- Sources: `expo-west-2025-contract`

### Process: Venue setup and exhibitor move-in coordination (`setup`)

#### Inputs

##### Product flows

###### Move-in electricity (`setup_electricity`)

The venue or a temporary electrical feed supplies move-in work before the show opens.

- Selected flow: Electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attribute measured hall and temporary supply electricity to the move-in phase using meter intervals. Reconcile temporary supply against the venue meter.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_setup_power`
- Sources: `expo-west-2025-ges`; `ghgp-product-standard`

###### Common stand drapery (`exhibit_drape`)

The standard stand provision draws on a reusable drape stock where that service is contracted.

- Selected flow: Reusable exhibit booth drape
- Flow property / unit: Mass / kg
- Amount rule: Record actual installed drape mass, material and asset ID. If shared across editions, apply the documented lifetime service share to upstream embodied burden while retaining installed mass and handling the actual return separately.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_drape`
- Sources: `expo-west-2025-contract`; `ghgp-product-standard`

###### Inbound road freight for common floor equipment (`organizer_freight`)

The organizer may procure a carrier to deliver its common equipment to the venue receiving point.

- Selected flow: Road freight transport service
- Flow property / unit: Mass × distance / t·km
- Amount rule: Calculate load-attributed tonne-kilometres by carrier and leg. Count only organizer-scope inbound movements not already captured by a supplier inventory. Separate warehouse, road and hall-floor handling by their actual interfaces.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_inbound_freight`
- Sources: `expo-west-2025-ges`; `ghgp-product-standard`

###### Diesel for floor handling (`setup_diesel`)

Organizer-controlled handling equipment may consume diesel during make-ready.

- Selected flow: Diesel fuel
- Flow property / unit: Volume / L
- Amount rule: If organizer-scope diesel equipment is modelled with its constituent flows, record measured fuel delivered to that equipment during setup. Link corresponding combustion once using actual equipment and emissions coverage.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_handling_fuel`
- Sources: `expo-west-2025-ges`; `ghgp-product-standard`

### Process: Exhibit-floor operation (`live`)

#### Inputs

##### Product flows

###### Live show electricity (`hall_electricity`)

Live floor electricity serves lighting, ventilation, access and other in-scope loads.

- Selected flow: Electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attribute grid delivery and any separately metered exhibit-floor sockets to the live floor by interval and zone. Reconcile landlord and tenant readings and keep separately bought booth loads out of the organizer service.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_live_utilities`
- Sources: `anaheim-venue`; `ghgp-product-standard`

###### Live hall potable water (`hall_water`)

The venue supplies potable water to fixtures supporting the in-scope floor service.

- Selected flow: Delivered potable water
- Flow property / unit: Volume / m³
- Amount rule: Use water submeter or a documented fixture-based share for the exhibit-floor service. Reconcile water for independently operated food service and other venue tenants.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_live_utilities`
- Sources: `anaheim-venue`; `ghgp-product-standard`

###### Natural gas for hall heating (`hall_heating_gas`)

Where a fuel-fired venue system is included, the fuel crosses the foreground as a utility input.

- Selected flow: Natural gas
- Flow property / unit: Volume / m³
- Amount rule: If the organizer inventory directly represents venue gas-fired heating, use metered fuel for matched hall zones and hours and document the volume reference conditions. Use the heat service instead where that is the purchased interface.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_live_utilities`
- Sources: `anaheim-venue`; `ghgp-product-standard`

###### Paper credential stock (`badge_stock`)

Paper substrate consumed in the organizer's access control is an edition input where used.

- Selected flow: Paper badge stock
- Flow property / unit: Mass / kg
- Amount rule: When actual badges use this substrate, weigh issued and spoiled organizer stock, accounting for unopened stock returned. Log other substrates and separately supplied components separately.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_badges`
- Sources: `expo-west-2025-contract`; `ghgp-product-standard`

#### Outputs

##### Waste flows

###### Sanitary wastewater (`hall_wastewater`)

Discharge from in-scope sanitary use leaves the venue through the documented collection interface.

- Selected flow: Sanitary wastewater to treatment
- Flow property / unit: Volume / m³
- Amount rule: Use metered discharge or a supported water balance for the same hall period. Account for water retained, otherwise discharged or separately operated before attributing sewer flow. Link treatment once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_live_utilities`
- Sources: `anaheim-venue`; `ghgp-product-standard`

### Process: Show move-out, venue handback and closeout (`closeout`)

#### Inputs

##### Product flows

###### Move-out electricity (`teardown_electricity`)

Dismantling and inspection continue to draw electricity after the exhibit floor closes.

- Selected flow: Electricity
- Flow property / unit: Energy / kWh
- Amount rule: Assign metered intervals for dismantling and venue handback. Reconcile against live operation and other uses of the same meter.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_closeout_power`
- Sources: `expo-west-2025-ges`; `ghgp-product-standard`

###### Return road freight for common equipment (`return_freight`)

Organizer-controlled return of common equipment can require an outbound road carrier.

- Selected flow: Road freight transport service
- Flow property / unit: Mass × distance / t·km
- Amount rule: Use actual return weight, destination and route for organizer-scope equipment. Reconcile return transport already included in rental and supplier inventories and identify disposal haulage separately.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_return_freight`
- Sources: `expo-west-2025-stand`; `ghgp-product-standard`

#### Outputs

##### Product flows

###### Delivered exhibit floor (`completed_show`)

This is the sole quantitative reference output after edition closure.

- Selected flow: Completed in-person B2B trade-show exhibit-floor organization service
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delivery`
- Sources: `expo-west-2025-outcome`; `expo-west-2025-exhibitor`

##### Waste flows

###### Corrugated cardboard to recycling (`cardboard_recycling`)

Separately collected organizer-scope corrugated board crosses into a verified recycling route.

- Selected flow: Discarded corrugated cardboard
- Flow property / unit: Mass / kg
- Amount rule: Use net weight of the separated corrugated cardboard lot transferred to recycling under organizer responsibility. Include live collections recorded at final pickup only once. Track recipient and reject fractions.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: `anaheim-venue`; `ghgp-product-standard`

###### Non-recyclable residual show waste (`residual_waste`)

Remaining non-recyclable waste crosses to the contracted receiving treatment process.

- Selected flow: Non-recyclable residual show waste
- Flow property / unit: Mass / kg
- Amount rule: Use the net weight on organizer-scope residual-waste tickets and link the documented treatment route. Resolve contamination and transfers without counting the same lot twice.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: `anaheim-venue`; `ghgp-product-standard`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocation_direct | venue, organizer and supplier records | Assign dedicated meters, room records, work orders and material issues directly by edition, zone and phase. Subdivide independently sold convention, accommodation, marketing, freight and exhibitor services before assigning shared loads. Reconcile summed shares against the original meter or supplier total. | ghgp-product-standard; expo-west-2025-contract; expo-west-2025-ges |
| allocation_physical | genuinely shared service inputs | Use a causal driver matched to each load and the measured interval. Use zone area-hours for comparable conditioned or lit areas, equipment load-hours or submetering where service intensity differs, dedicated work hours or metered IT use for administration, attributable payload-distance for shared haulage and measured stream mass for shared waste. Validate driver coverage against the entire shared activity, including excluded programs using the same resource. If no defensible physical basis exists, document the data gap and test a justified alternative against plausible attribution. | ghgp-product-standard; expo-west-2025-program; anaheim-venue |
| allocation_reuse | reusable floor infrastructure | Allocate manufacture and attributable repairs over documented comparable lifetime uses or use-duration across editions. If use intensity differs, justify the driver and disclose expected remaining uses and sensitivity. Use the actual use, cleaning, transport and discard for this edition. For a rental inventory already amortized to use, include its matched quantity once and reconcile the covered operations. | ghgp-product-standard; expo-west-2025-contract |
| allocation_receipts | fees, transfers and product transactions | Exhibit fees, badge fees, promotional fees, sponsorship, surcharges, deposits and refunds are monetary records. Use them to corroborate contract scope and separately reconcile any justified financial allocation. Keep the organizer service count tied to physical delivery. Record a separately marketed material co-product or reuse transfer explicitly if one exists. Disclose recycling and donation treatment and avoid unsupported substitution credits. | expo-west-2025-contract; ghgp-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_planning_power | planning | planning_electricity | Office meter and work log | Edition ID, meter, timestamp, workstation or office allocation, reconciled period total | Read actual meters and match edition work logs or measured IT time to eligible office intervals. Sum attributable office intervals per declared reference flow. | kWh | Each meter interval or documented billing interval | Edition preparation through access mobilization | Organizer offices and in-scope support sites | per declared reference flow | Meter export, time log, and shared-load reconciliation |
| cp_registration | planning | registration_hosting | Hosting contract and usage export | Supplier, platform module, tenant, actual module-hours, covered workloads, facility scope | Match signed service specification and metered usage to organizer floor registration and access modules. Sum in-scope module hours per declared reference flow, with shared usage allocated once. | platform-hour | Each billing period and service change | Registration launch to closure of in-scope access processing | Supplier hosting and contracted platform region | per declared reference flow | Contract, usage export and supplier inventory boundary |
| cp_setup_power | setup | setup_electricity | Venue interval meter and work order | Meter, served zone, interval, kWh, phase, temporary supply ID | Match readings to actual move-in work and reconcile meter hierarchy and temporary supplies. Sum non-overlapping setup intervals and allocated loads per declared reference flow. | kWh | Each measured interval | From access for setup to live-open cutoff | In-scope halls, docks and temporary supply circuits | per declared reference flow | Meter log, wiring or meter map, dated work orders |
| cp_drape | setup | exhibit_drape | Asset register and issue slip | Asset ID, textile specification, issued mass, installed mass, return, repair and evidenced uses | Use material records and verified weight or rental specification, then match issue and return. Reconcile installed mass per declared reference flow and apply reuse allocation to embodied burden once. | kg | Each issue, repair or return | Setup issuance through teardown and return | Contractor stock and in-scope stands | per declared reference flow | Asset register, rental specification, issue and return slips |
| cp_inbound_freight | setup | organizer_freight | Carrier manifest and trip record | Leg ID, buyer, carrier, vehicle, weight, origin, destination, distance, return or bundled coverage | Match organizer purchase and dispatch records to carrier legs and delivered masses. Sum actual attributable inbound legs per declared reference flow. | t·km | Each inbound leg | First organizer-controlled delivery through completed load-in | Actual organizer delivery routes and venue receiving point | per declared reference flow | Manifest, weigh record, waybill and carrier coverage explanation |
| cp_handling_fuel | setup | setup_diesel | Fuel issue or metered fuel log | Equipment ID, fuel, volume, run hours, work order, owner, coverage | Match fuel issues or consumption readings to actual in-scope equipment and task. Sum attributable diesel per declared reference flow after provider overlap check. | L | Each fuel issue or metered task | Actual installation and material handling phases | Organizer-scope venue handling equipment | per declared reference flow | Fuel and work log plus equipment and combustion boundary |
| cp_live_utilities | live | hall_electricity, hall_water, hall_heating_gas, hall_wastewater | Venue meter and treatment records | Utility kind, meter, dates, readings, served zones, occupancy, discharge, supply and treatment boundaries | Collect interval data and service boundaries from venue and suppliers. Measure discharge or document a matched water balance. Attribute each utility and discharge separately per declared reference flow. | kWh, m³, and declared gas reference conditions, recorded separately | Each interval and utility | Actual live operation including applicable start-up and shutdown | In-scope exhibit halls and connected facility interfaces | per declared reference flow | Interval exports, floor plan and services schedule, water balance and sewer arrangement |
| cp_badges | live | badge_stock | Badge issue and stock records | Substrate, lot, issued counts, spoiled count, returned stock, measured unit or lot mass | Check material specification and weigh batches or reconcile measured mass to issues and returns. Sum attributable consumed and spoiled stock per declared reference flow once. | kg | Each lot or issue batch | Manufacture receipt, issue and reconciled stock at closeout | Organizer badge counters and stockroom | per declared reference flow | Procurement, stock logs and weight evidence |
| cp_closeout_power | closeout | teardown_electricity | Venue interval meter and strike log | Meter, interval, phase, shared use, served zone, kWh | Match teardown and venue handback times to interval data and compare live and venue totals. Sum distinct teardown intervals per declared reference flow. | kWh | Each interval | Final exhibit-floor closure to handback | In-scope halls, docks and circuits | per declared reference flow | Meter export, teardown tickets and handback time |
| cp_return_freight | closeout | return_freight | Return manifest and supplier dispatch | Leg ID, carrier, vehicle, mass, actual distance, destination, reuse or waste status, rental scope | Match asset dispatch to carrier and receiving records and isolate independently supplied moves. Sum actual attributable return legs per declared reference flow. | t·km | Each return leg | Move-out through confirmed organizer equipment delivery | In-scope venue departures, routes and return destinations | per declared reference flow | Return waybill, asset receipt and bundle reconciliation |
| cp_waste | closeout | cardboard_recycling, residual_waste | Hauler weigh ticket and treatment record | Lot, type, gross and tare weight, collection phase, contractor, recipient and treatment route | Link container or collection lot to transfer, net mass and actual receiving treatment. Aggregate each waste stream per declared reference flow by lot, stream and destination. | kg | Each pickup or processor receipt | Setup through final pickup and confirmed treatment route | In-scope collection points and downstream receiving facilities | per declared reference flow | Ticket, transfer note and documented treatment or rejection |
| cp_delivery | closeout | completed_show | Executed contract and edition closeout | Edition ID, organizer, recipients, venue, halls, opening dates, delivered scope, exceptions, handback and closeout date | Verify actual opening and contract delivery against customer or show-management evidence and venue handback. Verify and record one complete edition per declared reference flow. | Item(s) | Once per completed edition | Authorization through delivery evidence and closeout | Contracted exhibit-floor scope and accountable organizer | per declared reference flow | Executed agreement, actual floor log, acceptance or organizer closeout, and venue handback |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_edition_count | completed_show | Record 1 for the unique edition ID when all agreed exhibit-floor requirements are reconciled and closeout is documented. Otherwise withhold the reference output. | cp_delivery; signed agreement; completed scope | Completed edition in Item(s) | expo-west-2025-contract; expo-west-2025-outcome; expo-west-2025-exhibitor |
| calc_shared_load | shared facility, office or supplier resources | Add direct edition readings to the uncovered shared amount times the edition's applicable driver divided by the sum of matching drivers for all activities served. Check shares against the common measured amount and leave unresolved shares visible. | direct records; shared meter or provider total; excluded program use; stage and zone driver records | Attributed physical quantity per declared reference flow | ghgp-product-standard; anaheim-venue; expo-west-2025-program |
| calc_freight | organizer_freight and return_freight | Sum actual attributable tonnes multiplied by actual kilometers for identified road legs. Record the applicable empty-distance modelling and provider overlap separately. | cp_inbound_freight; cp_return_freight; carrier and vehicle; leg mass and distance | Attributed road freight in t·km per declared reference flow | expo-west-2025-ges; expo-west-2025-stand; ghgp-product-standard |
| calc_reuse | exhibit_drape and other reusable organizer assets | Multiply the upstream embodied and shared repair inventory by this edition's share of documented comparable lifetime use. Add distinct edition operations once after reconciling rental coverage. | cp_drape; measured installation; lifetime-use records; rental inventory coverage | Allocated upstream asset inventory per declared reference flow | expo-west-2025-contract; ghgp-product-standard |
| calc_discharge | hall_wastewater | Prefer metered discharge. If a matched balance is used, deduct supported retained water and other identified outlets and correct for separate users before deriving untreated sanitary discharge. | cp_live_utilities; inflow; retained water; other outlets; user schedules | Attributed wastewater in m³ per declared reference flow | anaheim-venue; ghgp-product-standard |
| calc_waste_net | cardboard_recycling and residual_waste | Subtract matched tare from gross weight and aggregate distinct lots by stream and confirmed receiver. Represent rejects and subsequent transfers without repeating their original mass. | cp_waste; gross and tare; lot identifier; transfer and treatment receipt | Net mass by waste stream in kg per declared reference flow | anaheim-venue; ghgp-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_delivery | completed_show | Verify that contract and delivery refer to the same named entity, place, edition and scope. Identify any material difference from the scheduled floor or opening hours and retain how the contract was resolved. | Executed agreements, actual hall and access records, exceptions, acceptance or dated closeout and venue handback |
| dq_supplier_matrix | all purchases and bundled services | Trace each work order to a buyer, provider, site and phase. Check venue and supplier process boundaries, and separate independently procured exhibitor work and adjacent programs. | Scope matrix, order and meter IDs, rental and carrier records, independent programs and purchasing exclusions |
| dq_shared_resources | utilities, common infrastructure and support | Document actual numerator readings, sources, drivers, completeness and uncertainty. Compare allocations against physical totals and test sensitivity if shared venue activities differ materially. | Meter coverage and calibration or billing, area-hours or equipment logs, shared calculations and sensitivity |
| dq_disposition | in-scope returned assets and waste | Reconcile events, assets and waste lots, including subcontracted routes. Verify returns, treatment and rejected loads. Record unresolved handovers and quantify metering or route gaps when evidence permits. | Dated asset ledger, receiving records, contractor pickup tickets and treatment evidence |
| dq_evidence_grades | all rows | Declare whether site-specific data were observed, physically derived, or replaced by a geographically and technologically justified proxy. Treat missing material data as unresolved. Contextual show totals, offered fees and public marketing statements do not establish actual physical quantities. | Record provenance, period and site, actual-unit conversions, proxy rationale, evidence gaps and uncertainty |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_output | reference output | Require one unique edition ID, verified completed floor scope and documented closeout for one reference output. Reject an edition count created by summing halls, days, tickets, booths or invoices. Withhold completion for canceled, partially delivered or unverified services. | expo-west-2025-contract; expo-west-2025-outcome; ghgp-product-standard |
| validate_subdivision | stages and provider ledger | Confirm that the same scope is used for contracts, time records, metering, supplier ledgers and disposition. Verify that convention, separately purchased exhibitor services and other excluded services are traced separately, and that every material purchased bundle is reconciled once. | expo-west-2025-program; expo-west-2025-ges; expo-west-2025-stand; ghgp-product-standard |
| validate_amounts | all exchanges | Require one exchange identity, unit and applicable protocol for every material input and output. Reconcile direct and allocated amounts to the common record on the same interval, preserve separate units for each numerator and disclose all unsupported assumptions or missing records. | ghgp-product-standard |
| validate_handback | reusable assets and managed discards | Check return, repair, reuse, transfer and waste destinations against material or asset records. Mark a service inventory incomplete if a material treatment route or handback record is unresolved. | expo-west-2025-stand; anaheim-venue; ghgp-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset for a specifically documented edition of a completed in-person B2B exhibit-floor organizer service |
| downstream_use | Link one matched edition to an organizer, exhibitor or buyer life cycle model for a declared organizational or service study, reconciling duties and boundaries before attribution |
| allowed_use | Use for measured edition-level study or a justified matched comparison with equivalent function, scale, geography, operating phase coverage, service mix and allocation |
| excluded_use | Product factors for exhibiting goods, transportation or tourism factors, per-visitor average without separate modelling, general trade show or convention average, and generic Expo West 2025 footprint |
| required_metadata | PCR ID and version, named edition, sites and dates, associated delivery and acceptance, contract scope, exhibit floor and attendance definitions, allocated service coverage and dataset source versions |
| required_quality_disclosure | Per-process records and uncertainty, supplier overlaps and exclusions, deployment and technology, utilities and waste routes, allocation and sensitivity, missing observations and coverage limits |
| update_trigger | New edition or significant change in the scope, venue, supplier bundle, floor operations, shared-load driver, energy supply or waste treatment |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc3-trade-show | official_guidance | [United Nations Statistics Division, CPC Ver. 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=459), p. 459, subclasses 85941 and 85942, consulted 2026-12-03. | Trade-show organization and support boundary and adjacent convention scope. |
| expo-west-2025-contract | handbook | [New Hope Network / Informa Media, Inc., Exhibit Space Contract 2025](https://www.expowest.com/media/expowest.com/EW25-24606-Booth-Contract-1--983e71970e6a840ba21fba1311e92164.pdf#page=1), p. 1 organizer and dates, Exhibit Space and agreement terms, consulted 2026-12-03. | Date-matched evidence for offered March 5–7 floor scope, standard drapery, kit, listing, badges and distinct sponsorship terms. A blank form with no executed price or payment evidence. |
| expo-west-2025-outcome | literature | [Natural Products Expo West, organizer post-show release, 19 March 2025](https://www.accessnewswire.com/newsroom/en/consumer-and-retail-products/record-breaking-natural-products-expo-west-2025-showcases-significant-1002084), opening and attendance paragraphs, linked from the [Expo West press hub](https://www.expowest.com/press/presshub/), consulted 2026-12-03. | Confirms that the 44th edition was held. More than 3,000 exhibiting brands and more than 64,000 attendees refer to the reported event overall. These figures do not establish scoped inventory or invoices. |
| expo-west-2025-exhibitor | literature | [Peruvian Nature, Expo West 2025 recap, 2 April 2025](https://peruviannature.com/en/peruvian-nature-en-expo-west-2025-innovacion-peruana-en-ingredientes-naturales-y-superalimentos/), opening and booth sections, consulted 2026-12-03. | First-party actual exhibitor use of the physical show on March 5–7 to present products and meet trade participants. |
| expo-west-2025-program | literature | [New Hope Network, Expo West takeaways from Wednesday, March 5, 2025](https://www.newhope.com/natural-products-expos/natural-products-expo-west-takeaways-from-wednesday-march-5-2025), opening program and floor recap, consulted 2026-12-03. | Direct distinction between a keynote in a Marriott ballroom and trade-show opening in the convention center halls. |
| expo-west-2025-ges | handbook | [GES Expresso, Expo West 2025 Move-In Notice](https://ordering.ges.com/022601849/movein_notice), target floorplan, key dates and times, advance and direct shipping and exhibitor checklists, consulted 2026-12-03. | Scheduled staging from March 1–5 and separately ordered options for shipment and handling. Shows why warehouse, carrier, venue handling and buyer boundaries must be evidenced. |
| expo-west-2025-stand | literature | [Purple Exhibits, Machu Picchu Foods Booth at Expo West 2025](https://purpleexhibits.com/machu-picchu/), Hall B booth 2147 gallery and What Purple Exhibits delivered, consulted 2026-12-03. | First-party evidence of a separately delivered custom stand design, fabrication, freight, installation and dismantling for an exhibitor. |
| expo-west-2025-standards | literature | [New Hope Network, Three decades of natural gatekeepers](https://www.newhope.com/business-management/three-decades-of-natural-gatekeepers), Natural Products Expo West 2025 subsection, consulted 2026-12-03. | Organizer's first-party evidence of pre-show screening, actual show-floor checks and post-show follow-up. Reported audit count is descriptive activity evidence. |
| anaheim-venue | official_guidance | [City of Anaheim, Convention, Sports & Entertainment](https://www.anaheim.net/2595/Convention-Sports-Entertainment), convention center ownership and operator section, and [Meet in Anaheim, Green Initiatives](https://www.visitanaheim.org/meetings/anaheim-convention-center/sustainability/), venue operating and waste services, consulted 2026-12-03. | Distinct venue operator and utility and collection practices. These pages do not supply 2025 edition readings or treatment tonnage. |
| ghgp-product-standard | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf), chapters 7–10, consulted 2026-12-03. | Completeness, data quality, subdivision, physical allocation, waste treatment and uncertainty guidance for product GHG studies. |
