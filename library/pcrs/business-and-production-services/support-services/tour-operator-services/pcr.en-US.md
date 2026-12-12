---
pcr_id: pcr.business-and-production-services.support-services.tour-operator-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Tour operator delivery of an overnight flight-and-hotel package

## 1. Scope and Applicability

This PCR covers a tour operator assembling and delivering, under one package agreement for one travelling party of one or more travelers and a single itinerary, passenger air travel to and from a destination and at least one overnight hotel or resort stay. The organizer bears responsibility under the package agreement for the included services, including those performed by carriers, hotels and other contracted providers. Integral components such as a resort transfer or included meal remain within the package scope when attributable. Verify the responsible entity and included components from the actual agreement and supplier records, whether the organizer sells directly or through a retailer. [Sources: `unsd-cpc3-tour-operator`, `eu-package-travel-2015`]

This scope is narrower than CPC 3.0 subclass 85961, which covers the arrangement, assembly and marketing of domestic or international package tours, including ready-made and customized group tours. Day tours, stays without included round-trip air travel, flight-only or hotel-only bookings, and stand-alone transport or lodging reservations under CPC 85610 or 85620 are outside this PCR. Exclude independent retail brokerage, separately purchased options, stand-alone guiding under 85962, destination promotion and visitor information, and guest travel or purchases outside the package agreement. [Source: `unsd-cpc3-tour-operator`]

In C-396/21, the Court of Justice identifies FTI Touristik as the organizer and records an actual package sold by FTI comprising round-trip air travel and a hotel stay. The travelers departed, stayed and returned earlier than planned. The recorded trip supports the service boundary, while the separate price dispute supplies no evidence of full performance, final settlement or physical inventory. In C-400/00, Club-Tour sold a combined holiday incorporating air travel and a two-week, full-board stay. Club Med supplied the lodging portion bought by Club-Tour, made the arrangements for accommodation, meals and transfers, and organized, publicized and set the price for its program. The travelers arrived but disputed performance and payment. The facts illustrate how assembly and retail sales may be attributed to different firms. Determine the full contractual scope and delivered activities from the study's own records. [Sources: `cjeu-fti-touristik-2023`, `cjeu-club-tour-2002`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.tour-operator-services |
| classification_refs | CPC 3.0 85961, narrower |
| covered_products | Delivery of one organized overnight package with included outbound and return passenger air travel and an overnight hotel or resort stay under the same agreement |
| excluded_products | Day tours, packages without included round-trip air, independent travel or lodging, stand-alone reservations, retail brokerage, separate options, stand-alone guiding, promotion and visitor information |
| representative_product | One documented flight-and-resort package delivered by the responsible organizer to one travelling party, with any contracted transfers and meals |
| production_route | Define the itinerary and supplier responsibilities → contract one combined package → coordinate and verify the actual transport, lodging and other included components → close the trip record |
| market_state | One substantively delivered package with verified outbound and return travel, an actual overnight stay and a reconciled service record identifying delivery, substitutions and shortfalls |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the contracted outbound and return air journey and overnight accommodation for one package itinerary under an identified organizer's responsibility |
| How much | One qualifying package for one travelling party on one itinerary |
| How well | Link the agreement and supplier scope to actual outbound and return legs and at least one occupied overnight stay for the delivered party. Verify an organizer-arranged equivalent ground leg if it replaced part of the contracted air journey, with at least one contracted or replacement air leg actually used. Record the actual itinerary, supplied and failed components, substitutions, and dated operational close. Disclose a shortened stay or downgraded component. |
| How long or cycle | From attributable package planning, assembly and supplier commitments through the documented operational close after the actual return, including actual organizer work for changes and reconciliation. Record later settlement status separately. |
| reference_flow_link | `delivered_package` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Delivered overnight flight-and-hotel package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Pseudonymous organizer and agreement key, seller and component-provider roles, itinerary dates and geography, contracted and actual party size, actual outbound and return legs and modes, property and accommodation category, actual occupied room-nights or evidence for conversion, included component scope, substitutions and shortfalls, operational close and separate settlement status, inventory and allocation coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `package_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one qualifying package per organizer agreement and joint itinerary in cp_delivery. Match actual use and operational close. Traveler totals, vouchers, seats, room-nights and component counts describe the package. |
| `travel_distance` | package_air_travel, package_coach_transfer | Passenger distance | pkm | Multiply each verified travel leg's distance by the party's actual passengers on that leg. When a supplier inventory uses vehicle-kilometres, use the evidenced vehicle operation and applicable allocation or occupancy for the matched leg. |
| `hotel_occupancy` | package_hotel_stay | Occupied room nights | room-night | Count each distinct occupied room on each actual lodging date. Use coincident room-level occupant evidence to link inventories reported per guest-night. Keep room-nights, guest-nights and reserved nights separate. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Authorized itinerary assembly, identified organizer and documented commitments or agreement for identified air and lodging components |
| starting_condition_role | foreground_start |
| product_classification_scope | One delivered overnight flight-and-hotel package with organizer responsibility for contracted components |
| recursive_input_rule | For a purchased ground arrangement or upstream tour bundle, trace covered operations, components and organizing work to the package ledger. Use one matching upstream inventory for the covered scope or disaggregate it into non-overlapping component inventories. Keep unresolved material coverage visible. |
| upstream_dataset_requirement | Match each supplier inventory to actual activity, location, dates, technology, basis and covered ancillary operations. Include attributable upstream supply and related waste treatment, with the allocation and end-of-life scope documented where material. |
| disclosure | Organizer, seller and provider roles, rule for operational closure and exceptions, required travel and stay evidence, supplier coverage matrix, operating conditions, non-delivery, basis changes and uncertainty |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `include_package_delivery` | Include attributable assembly, purchase and coordination, package-specific sales and customer support, actual contracted air and lodging, material included services, and organizer-arranged replacement service or remediation. Include specifically attributable resources consumed by failed attempts or reserved capacity only where there is evidence of physical use or attributable supplier burden. | `unsd-cpc3-tour-operator` `eu-package-travel-2015` `ghgp-product-standard` |
| `close_actual_trip` | Link the verified outward and return journey and occupied overnight lodging to the same agreement. Record the actually visited itinerary and component completion, including unused reservations, shortfalls and replacements. A package that fails the minimum qualifying delivery has no reference output, even when it consumed resources. Keep such activity distinct and account for shared effort under the allocation rules. | `cjeu-fti-touristik-2023` `cjeu-club-tour-2002` `ghgp-product-standard` |
| `exclude_unrelated_services` | Exclude guest-arranged journeys from home to the first included departure point or from the last included arrival point to home, extra nights and other self-procured items outside the agreement. Exclude independent retail brokerage, even if the same firm offers it alongside organizing, and downstream use of separately purchased travel products. | `unsd-cpc3-tour-operator` `eu-package-travel-2015` `ghgp-product-standard` |

## 6. Process Inventory Structure

Use one foreground process with activity tagged to assembly, procurement, performance and operational close. Model actual matched supplier services as inputs with their upstream inventories. The cards cover representative exchanges. Add an atomic row for each material evidenced component or organizer exchange, such as a rail replacement, a guided excursion, a hosting service, a coordination device, local transport, printed material, fuel or a distinct waste stream. Match the actual supply and account for nested utilities, meals, transfers, fuel, infrastructure and treatment only once. Account for any direct elementary release separately from the supplier inventory when measured or supported by a traceable calculation and receiving compartment.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| organize_package | Assemble, coordinate and deliver the contracted overnight package | required | One qualifying package with organizer responsibility, actual air travel and overnight lodging, and reconciled delivery and close | foreground_production | per reference flow |

### Process: Assemble, coordinate and deliver the contracted overnight package (`organize_package`)

#### Inputs

##### Product flows

###### Included air passenger service (`package_air_travel`)

Include actually flown outbound, connecting or return legs under the agreement and any matching flown replacements. Retain class, route, passenger counts and supplier coverage of fuel, baggage and airport activity.

- Selected flow: Air passenger transport service
- Flow property / unit: Passenger distance / pkm
- Amount rule: Attributable air passenger-kilometres per reference flow from cp_journey.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_journey`
- Source ids: `cjeu-fti-touristik-2023` `ghgp-product-standard`

###### Included hotel stay (`package_hotel_stay`)

Include occupied overnight room service and use the hotel's matched inventory scope. Review whether catering, linen, cleaning, utilities and waste treatment are included before adding any separate exchange.

- Selected flow: Hotel room accommodation service
- Flow property / unit: Occupied room nights / room-night
- Amount rule: Attributable occupied room-nights per reference flow from cp_stay.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_stay`
- Source ids: `cjeu-fti-touristik-2023` `ghgp-product-standard`

###### Included coach transfer (`package_coach_transfer`)

Include an actually used coach transfer within the agreement when its physical operation is evidenced. Use a separate exchange for other transport modes.

- Selected flow: Coach passenger transport service
- Flow property / unit: Passenger distance / pkm
- Amount rule: Attributable coach passenger-kilometres per reference flow from cp_journey.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_journey`
- Source ids: `cjeu-club-tour-2002` `ghgp-product-standard`

###### Included catered meal (`package_meal`)

Account for evidenced meal service within the agreement. Add a separate meal exchange only for coverage outside the matched lodging or transport inventory. Keep actual number, type and service coverage.

- Selected flow: Catered meal service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Number of attributable catered meal service items per reference flow from cp_meals.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_meals`
- Source ids: `cjeu-club-tour-2002` `ghgp-product-standard`

###### Organizer's electricity use (`organizer_electricity`)

Include evidenced site and device electricity attributable to assembling and delivering the package. Reconcile shared meter coverage and externally hosted operations.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Measured and attributed grid electricity per reference flow from cp_electricity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Source ids: `ghgp-product-standard`

#### Outputs

##### Product flows

###### Delivered package (`delivered_package`)

Record one eligible package output after reconciling actual travel, overnight accommodation and the operational close. Store only de-identified evidence links and aggregate counts in shared study records.

- Selected flow: Delivered overnight flight-and-hotel package
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_delivery`
- Source ids: `unsd-cpc3-tour-operator` `eu-package-travel-2015` `cjeu-fti-touristik-2023`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `attribute_direct_consumption` | Assign each directly linked supplier activity and organizing resource to the same package once. Attribute actual in-scope changes and service-remediation work to that package. The sold package is the intended output. Its included tickets, lodging, transfers and meals are inputs or functions within it, without separate co-product credit. | `unsd-cpc3-tour-operator` `cjeu-fti-touristik-2023` `ghgp-product-standard` |
| `allocate_shared_activity` | Subdivide by provider, resource and interval first. For residual shared activity, use an evidenced physical or causal driver with a reconciled positive total for the same pool, such as measured coordinator workload or actual supplier activity. Include work for other, canceled and failed packages that used the pool. Disclose unassigned activity, justify any attribution of unused dedicated capacity and test materially plausible drivers. | `ghgp-product-standard` |
| `reconcile_supplier_coverage` | Maintain a component-by-operation coverage ledger linking the agreement, original and substitute fulfillment, and inventory basis. Use complete supplier coverage once and link any supplementary data only to documented uncovered operations. Retain prices, commissions, deposits, refunds and credits as financial evidence. They do not measure physical use or erase it. | `cjeu-fti-touristik-2023` `cjeu-club-tour-2002` `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_delivery | organize_package | delivered_package | Package file, performance ledger and close record | organizer and de-identified agreement key, seller and supplier roles, included components, planned and actual party size and itinerary, component event ids, exceptions, supplier inventory coverage, departure, return, operational close and distinct settlement status | Match the executed package scope and actual fulfillment from carrier and lodging evidence. Reconcile all other included rows to delivery, replacement, documented failure or an explicit evidence gap. Identify the single eligible output. | Item(s) | one file per agreement with each activity and status event | assembly through operational close and separately tracked financial status | organizer and actual travel and lodging locations | per reference flow | agreement, matched supplier actual-use evidence and dated operations reconciliation |
| cp_journey | organize_package | package_air_travel, package_coach_transfer | Supplier segment and performance records | segment id, original and replacement links, mode, route, date, actual party passengers, distance basis, vehicle type or cabin, vehicles or occupancy where needed, supplier inventory boundary and unit | Match operated and used legs to the same package. Distinguish actual boarded counts from reservations. Record dated evidence of a canceled leg or no-show and dedicated resources actually consumed. | pkm | each applicable leg and event | actual included travel and related disruptions | actual routes included in the contract or authorized replacement | per reference flow | traceable actual leg and distance records, supplier coverage and occupancy evidence where applicable |
| cp_stay | organize_package | package_hotel_stay | Lodging occupancy and supplier inventory | property, room category, de-identified room-date pairs, occupants if used for conversion, actual check-in and checkout, substituted occupancy, unused allotment, matched inventory unit and covered services | Match occupied room-dates to the delivered package, reconcile unused or replaced rooms and separately verify resource use or attributable burden. | room-night | each property and stay date | actual stay from arrival through departure, including approved replacements | actual contracted or substituted property | per reference flow | occupied-night evidence and supplier inventory or supported background match |
| cp_meals | organize_package | package_meal | Meal provision record | service id, date and site, included meal category, instances actually provided, lodging or transport inventory coverage | Match delivered meal instances to the package and remove duplicate records and quantities covered by linked inventories. Account separately for consumed resources of a failed meal service where evidenced. | Item(s) | per service date and meal category | actual package dates and any eligible replacement | actual provider location | per reference flow | provisioning record and component coverage ledger |
| cp_electricity | organize_package | organizer_electricity | Meter hierarchy and workload record | supply site, interval, kWh, dedicated use, nested meters, shared driver by activity, resource-pool total, hosting scope | Partition verified direct electricity, reconcile nested measurements, then attribute shared consumption using the matched workload or other demonstrated driver. | kWh | each site and supply interval | attributable package assembly through operational close | covered organizer sites and actual equipment | per reference flow | meter records, site and workload match and partition reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_delivered_package` | delivered_package | Record one item for an eligible reconciled itinerary under one agreement. Aggregate its single output with its own attributable inputs. | cp_delivery, verified travel and stay, operational close | Item(s) per reference flow | `cjeu-fti-touristik-2023` `ghgp-product-standard` |
| `sum_matched_travel` | package_air_travel, package_coach_transfer | Sum actual segment distance multiplied by actual in-scope passengers by transport mode and matched operation. Convert to a vehicle service inventory only with a verified compatible segment basis and any necessary allocation. | cp_journey, distance, boarded passengers, matched supplier basis | pkm per reference flow by transport mode | `ghgp-product-standard` |
| `sum_occupied_rooms` | package_hotel_stay | Count distinct occupied room-date pairs. If matching a guest-night inventory, sum documented actual occupants for those same occupied pairs in a separate unit-specific conversion. | cp_stay, occupied room-date pairs, relevant actual occupancy | Occupied room-nights per reference flow and documented conversions | `ghgp-product-standard` |
| `apportion_electricity` | organizer_electricity | Add directly measured in-scope kWh and the non-overlapping residual electricity multiplied by the package's measured driver share of the matched positive pool total. | cp_electricity, measured direct and shared use, package and total driver | kWh per reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `match_contract_and_trip` | delivered_package | Corroborate the organizer's role, package scope, actual outbound and return legs, occupied lodging and operational close with matched sources. Retain only aggregate or de-identified fields in the study data. | Executed terms, corresponding transport and stay records, closeout ledger |
| `verify_supply_match` | Process inventory | Prioritize primary activity and supplier coverage. Document region, technology, time, basis, ancillary coverage and limitations for each representative upstream inventory. | Reconciled coverage ledger, supplier inventory or justified secondary inventory with uncertainty evidence |
| `keep_incomplete_visible` | All material exchanges | Mark an unknown amount, inventory boundary or actual use as unresolved. Record verified absence as such. Review material shortages, reserved capacity and substitutions, and document detection and uncertainty without generating default quantities. | Exceptions and evidence register, matched measurements, proxy justification and sensitivity for material choices |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_reference_eligibility` | Flag an absent responsible organizer or missing agreement, unmatched outward or return journey, missing actual air travel, missing occupied overnight lodging, or missing operational close. Verify exactly one output for one eligible delivered booking. Bookings, cancellations and no-shows alone establish no delivered output. | `unsd-cpc3-tour-operator` `cjeu-fti-touristik-2023` `ghgp-product-standard` |
| `validate_basis_and_coverage` | Reconcile counted output with matched legs, occupied room-dates and actual components. Check passenger distance, room versus guest basis and shared-resource denominators. Reject counted overlap between bundled inventories, supplemental components, replacements and direct records. | `ghgp-product-standard` |
| `validate_unresolved_and_financial` | Flag missing evidence for material activity, actual allocation or the selected supplier boundary. Require closure or a disclosed incomplete result. Separate prices and settlement outcomes from physical units, and compare actual delivery to the planned service without inferring conformity or satisfaction. | `cjeu-fti-touristik-2023` `cjeu-club-tour-2002` `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground unit process for an actual delivered overnight flight-and-hotel package |
| downstream_use | Attributional modelling of comparable organized packages with the same included scope, comparable actual itinerary and party size, and compatible transport and lodging inventories |
| allowed_use | Package-specific environmental inventory with linked suppliers and explicitly disclosed changes and uncertainty |
| excluded_use | Stand-alone transport, hospitality or brokerage inventory, destination totals, itinerary advice or legal or commercial settlement assessment |
| required_metadata | Package and role boundaries, aggregate party size, planned and actual dates and itinerary, actual occupancy and supplier scope, operational close, shortfalls, replacements and reference basis |
| required_quality_disclosure | Coverage and exclusions, duplicate prevention, measured and secondary data, uncertainty, unresolved activities or amount and exchange identity gaps, shared-resource factors and data period |
| update_trigger | Changes to organizer responsibility, package terms, attendance or itinerary profile, included suppliers or technologies, inventory coverage or allocation |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-tour-operator | official_guidance | [UNSD, CPC version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=460), p. 460, 85961 and 85962, and p. 452, 85610 and 85620 | Package assembly and sales channels, and classification distinctions for independent guiding and intermediation |
| eu-package-travel-2015 | standard | [Directive (EU) 2015/2302, 25 November 2015](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32015L2302), Articles 3(2), 3(8), 3(9), 7 and 13(1) | Reference for package composition, organizer and retailer roles, contracted scope and responsibility. Verify actual agreement terms. |
| cjeu-fti-touristik-2023 | official_guidance | [Court of Justice, Case C-396/21, EU:C:2023:10, 12 January 2023](https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX%3A62021CJ0396), paras 2 and 10–12 | Direct purchase from the named organizer, contracted round-trip air and hotel, actual stay and shortened trip. Final settlement and supplier quantities are unavailable. |
| cjeu-club-tour-2002 | official_guidance | [Court of Justice, Case C-400/00, EU:C:2002:272, 30 April 2002](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A62000CJ0400), paras 6–9 | Historical distinction between organizer and retailer, air and lodging combination, included meals and transfers and actual arrival. Supplier coverage, liability on all components and settlement require study evidence. |
| ghgp-product-standard | standard | [GHG Protocol, Product Life Cycle Accounting and Reporting Standard](https://ghgprotocol.org/product-standard), 2011, Chapters 6–9 | Reference basis, attributable boundary, activity data and quality, and physical allocation. Provides methodological principles and no travel-specific defaults. |
