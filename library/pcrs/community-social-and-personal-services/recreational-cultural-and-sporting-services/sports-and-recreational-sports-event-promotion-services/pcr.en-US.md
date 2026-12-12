---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.sports-and-recreational-sports-event-promotion-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Commissioned promotion of a public road-race edition

## 1. Scope and Applicability

This PCR covers an independent sports event promoter's commissioned and accepted promotion of one actually held public road-race edition. The holder of the event rights authorizes the promoter to administer the approved public offer, deliver and coordinate outreach and organizer communications, and operate or take accountable oversight of the edition's official registration interface. The promoter hands over the edition's released materials and reconciled registration status to the commissioning party. A combined event contract qualifies only where the authorization, activities, actual delivery and acceptance of the promotion scope can be identified. Promotional activities executed or paid for by other parties enter once where they are part of that scope. Course production, permits for race operations, timing, results, medical and aid stations, facility operation, pack/bib supply, spectator and runner transport and training are outside this service. Sources: `unsd-96511`; `spectrum-appointment`; `nycruns`; `road-manual`.

The Singapore Sports Council (now Sport Singapore) announced on 19 July 2013 that it retained ownership and oversight of Standard Chartered Marathon Singapore and commissioned Spectrum Worldwide Events following a tender, including sponsorship interfaces and marketing alongside broader race organization. Its 34,709 registrations were an interim report at announcement. A separate July 4 release records actual launch registrations; its date precedes the public appointment announcement and does not establish the scope accepted from Spectrum. The 2026 Singapore International Marathon's own rules name Sport Singapore as owner and SG International Marathon Pte. Ltd. as organizer. Its official rules provide for electronic registration, applicable payment and a confirmation number, with separate email notices and an ability to update the announced schedule. Its organizer FAQ supplies the actual October closure, the terms distinguish unused corporate links from completed registrations, and the race was actually held in December as documented on the official post-event site. These originals provide public evidence of the transaction roles, execution and delivery interfaces. No signed promotion-only order, client acceptance certificate, attribution of the event's entire field to promotion, or foreground operating quantities are established by these publications. Sources: `spectrum-appointment`; `spectrum-launch`; `sgim-rules`; `sgim-faq`; `sgim-results`.

Frozen CPC 3.0 96511 comprises services of sports-event producers or promoters, with or without facilities. This method models only the event-authorized road-race promotion service. A supplier's separate media purchase, advertising production or direct marketing is an input only when the commissioned promoter's evidence brings it into the delivered scope. NYCRUNS reports delivered client road-running events and lists event marketing, registration, timing and field operation separately. True North identifies itself as a contracted marketing and communications supplier for the Aberdeen Half Marathon, supporting campaign asset examples and the distinct supply relationship. Sports club management (96512), facility operation (96520) and generic advertising (8361 or commissioned media buying 83620 as applicable) are separate services. Sources: `unsd-96511`; `nycruns`; `aberdeen-agency`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.sports-and-recreational-sports-event-promotion-services |
| classification_refs | CPC 3.0 96511, narrower. Commissioned promotion for a named public road-race edition. |
| covered_products | Authorised promoter delivery of an approved public offer, campaign contacts and official registration communication and reconciliation, with verified client handover for a held public road-race edition. |
| excluded_products | Standalone advertising, media buying or platform supply, sports club operations, course staging and timing, transport for runners, and complete event or facility operations. |
| representative_product | One accepted promoter commission for a named public road-race edition with an active and reconciled official online registration window. |
| production_route | Agree rights and scoped responsibilities → release approved promotion and official registration → administer actual intake and updates → close and reconcile the campaign and obtain commissioning party acceptance. |
| market_state | One accountable promotion package was actually executed for a held edition and accepted by or on behalf of the commissioning party. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One commissioned promotion service from an authorised independent promoter for the named public road-race edition, including official registration communication and reconciled outcome handover. |
| How much | One unique pairing of a commissioned promotion scope and its corresponding accepted edition deliverable. An order covering several editions yields one item per identifiable accepted edition. Advertisements, registrations, sponsors, entries transferred or races within the same package do not separately increase output. |
| How well | Match authority and edition, approved versions of public offer and entry conditions, execution by agreed channels and operating periods, official intake launch and truthful updates, reconciled confirmations, unresolved entries and client acceptance. Verify the edition was actually held. Impressions, sold-out status or target registrations do not certify either execution of the full scope or acceptance. |
| How long or cycle | From approval and job-specific preparation through actual campaign, intake close and agreed finite handover, including authorised rework and time spent on any linked postponement. Record the actual race occurrence separately from the promotion duration. |
| reference_flow_link | `accepted_road_race_promotion` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted commissioned public road-race promotion |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Commissioner and promoter authority; event edition and occurrence; hosted public offer and promotion scope; actual channels and dates; verified intake and registration outcome basis; transfer acceptance and failed/cancelled handling; digital scope and measurement basis; printing travel and asset attribution. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_accepted_commissions` | `accepted_road_race_promotion` | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count a single scoped, delivered, accepted edition and authorized promoter commission once. Registration status is a separate reconciliation measure. Link cases such as successful submissions, payment where due or accepted fee waiver, confirmation, transfer and cancellations using non-identifying IDs. Count eligible final verified registrations once per entrant and authorized category, with duplicate claims, bulk unredeemed reservations, unsettled payment, search hits, race results and no-shows identified separately. An accepted registration remains distinct from attendance. |
| `measure_power_and_traffic` | `campaign_preparation_power`; `registration_host_power`; `notification_host_power`; `campaign_network_transfer` | Energy and data quantity | kWh; GB | Use actual meter kWh or integrate measured W over hours divided by 1,000. For shared hosting separate actual workspace or service duty using an evidenced proportion of the matched provider load. Count traffic across the declared network boundary in decimal GB (10^9 bytes). A forwarded message and its repeated transfers are separate physical traffic only when individually observed and not already covered. Never convert clicks, email counts or subscriptions directly to kWh. |
| `measure_physical_campaign_support` | `campaign_road_travel`; `campaign_rail_travel`; `printed_campaign_paper`; `obsolete_campaign_paper`; `promoter_workstation_share`; `retired_promotion_workstation` | Distance, passenger distance, mass and count | vehicle-km; passenger-km; kg; item | Apply actual operator or separately purchased travel and matched route length. Weigh net paper purchased, stock transfer and obsolete paper separately with inventory reconciliation; durable workstation inputs are fractions of identified items, and separate waste is actual mass by destination. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An existing public road-race edition is identified and there is authority and an agreed commission for accountable public promotion and official enrollment communication. |
| starting_condition_role | Distinguish approval to promote from actual execution and subsequent acceptance. The sport event rights and financial sponsor transfers establish functions without representing material or energy. |
| product_classification_scope | Independent commissioned sports event promotion with official intake linkage through verified closure for a public road running edition. |
| recursive_input_rule | Attribute commissioned planning, launch, channel and registration operation, rejected materials, corrections and unfinished work according to actual job/cohort. Settle carrying stock, technology and waste once with a matched boundary. |
| upstream_dataset_requirement | Match actual promoter electricity, digital provider scope and network, physical travel and ordered print, desktop equipment and actual waste treatment. A provider service may substitute for its documented disaggregated resources only with the same coverage. |
| disclosure | Record commissioning scope, actual held edition, approved outreach, intake closure and handover, digital and physical supplier boundaries, allocation, carryover and failed/unused work. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `rights_and_actual_promotion` | `accepted_road_race_promotion` | Validate event owner authorization, actual coordinated public offer and contracted promotion, operation or documented oversight of official intake, and accepted handover. General organizer appointment says which activities are possible. Isolate actually procured work from the wider authorized package. Sponsor cash, role names, announced participation or an agency's ad creative alone do not qualify. | `unsd-96511`; `spectrum-appointment`; `sgim-rules`; `nycruns`; `aberdeen-agency` |
| `actual_endpoint_and_comms` | `registration_host_power`; `notification_host_power`; `campaign_network_transfer`; `accepted_road_race_promotion` | Trace official site and approved messages through actual release, updated links, registration matching and accountable owner handoff. Keep physical operation of participant-facing campaign delivery up to handover, including corrections and unsuccessful tries. Event entry fees and membership, live race operations, participant equipment, transport and unaffected recipient device use are outside scope. | `sgim-rules`; `sgim-faq`; `sgim-results`; `itu-digital` |
| `specific_support_and_endpoints` | `campaign_preparation_power`; `campaign_road_travel`; `campaign_rail_travel`; `printed_campaign_paper`; `obsolete_campaign_paper`; `promoter_workstation_share`; `retired_promotion_workstation` | Include demonstrably scoped work from promoter and contracted suppliers, such as actual office equipment duty, production of charged print and evidenced direct staff journeys to a campaign activity. Exclude unrelated work and all race-course setup or race-day support contracted by the venue or race producer outside promotion. Follow only attributable stock, asset and treatment with recorded custody. | `spectrum-launch`; `road-manual`; `itu-digital`; `aberdeen-agency` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `prepare` | Commission, campaign preparation and allocated field support | required | Determine the promoter scope from the agreement, actual offer version, printed materials where ordered and actual operator journeys. Separate permits for race operations. | promotion preparation | per reference flow |
| `operate` | Official outreach, online intake and accepted handover | required | Deliver the public offer and administer or coordinate the defined live registration service through completed handover. | campaign and reference product | per reference flow |
| `close` | Promotion material and asset accounting | required | Reconcile stock, used hardware duty and any actual obsolete materials or retirement under declared boundary. | materials and durable service inputs | per reference flow |

Each exchange is tracked by its physical quantity or the fixed reference item. Identify the actor and all covered steps to prevent double counting between the promoter and suppliers.

### Process: Commission, campaign preparation and allocated field support (`prepare`)

#### Inputs

##### Product flows

###### Electricity for promoter campaign production (`campaign_preparation_power`)

Collect attributable preparer and approver workstation, campaign asset editing, and measured campaign support circuit energy. Add together nonoverlapping work periods and explicit authorized corrections. Include provider production power only where it is separately evidenced and absent from any complete supplier service.

- Selected flow: Electricity for promoter campaign production
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital_prepare`
- Sources: `aberdeen-agency`; `itu-digital`

###### Road vehicle operation for promoter activities (`campaign_road_travel`)

Only include actual promoter-controlled passenger car travel unequivocally linked to promotion planning, outreach or the in-scope launch. Record vehicle class, energy carrier, actual route, direct/assigned and return movement. Do not count both the car and riding colleagues as competing supply measures. Other event-operation trips remain outside.

- Selected flow: Road vehicle operation for promoter activities
- Flow property / unit: Distance / vehicle-km
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_physical_prepare`
- Sources: `spectrum-launch`; `road-manual`; `itu-digital`

###### Rail passenger transport for promoter activities (`campaign_rail_travel`)

When directly connected professional rail travel is actually purchased, use actual eligible segments and passengers and the matching supplier mode. Do not allocate participant, spectator, unrelated crew journeys or individual long-distance commutes to a promotion commission.

- Selected flow: Rail passenger transport for promoter activities
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_physical_prepare`
- Sources: `spectrum-launch`; `itu-digital`

###### Printed paper for a road-race campaign (`printed_campaign_paper`)

Include actual paper promotional leaflets, signs or printed registration communication only when purchased or produced for the declared promotional version. Capture grade, format and net mass received, and distinguish actual distribution, retention and operator-controlled spoilage. Use the print supplier inventory for production spoilage covered there. Exclude bibs, race packs and course signs unrelated to marketing, and any full supplier package already accounting for the same paper and printing.

- Selected flow: Printed paper for a road-race campaign
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_physical_prepare`
- Sources: `spectrum-launch`; `road-manual`; `aberdeen-agency`

#### Outputs

### Process: Official outreach, online intake and accepted handover (`operate`)

#### Inputs

##### Product flows

###### Hosted official registration workload electricity (`registration_host_power`)

Use the actual commissioned web and enrollment hosting electricity share for offer, form, validation, confirmation ID, status correction and bounded retention through transfer. Include attributable idle capacity and overhead only within the metered provider boundary. Account for repeat submissions and rejected payments or transactions actually processed. When an auditable platform service inventory substitutes for covered operations, its energy appears once.

- Selected flow: Hosted official registration workload electricity
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital_operate`
- Sources: `sgim-rules`; `sgim-faq`; `itu-digital`

###### Hosted campaign communications electricity (`notification_host_power`)

Attribute measured hosting or provider electricity for the scoped audience communications, including actual prepared and delivered event update messages and server-side send attempts. Measure separately only where the power/hosting is outside the registration provider's accounted coverage. Record retries, bounces and authorized corrections without using send counts as a generic energy factor.

- Selected flow: Hosted campaign communications electricity
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital_operate`
- Sources: `sgim-rules`; `sgim-faq`; `aberdeen-agency`; `itu-digital`

###### Network traffic for scoped campaign delivery (`campaign_network_transfer`)

Record actual decimal GB transferred at explicit transport endpoints for landing pages, campaign media and transactional or approved notice delivery when using a matching separately modelled network. Distinguish local, content-delivery and wide-area legs, and include repeated payload only where observed in the live manifest. Do not add embedded platform traffic or use users/impressions as a conversion.

- Selected flow: Network traffic for scoped campaign delivery
- Flow property / unit: Data quantity / GB
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_digital_operate`
- Sources: `sgim-rules`; `aberdeen-agency`; `itu-digital`

#### Outputs

##### Product flows

###### Accepted commissioned public road-race promotion (`accepted_road_race_promotion`)

Use one unit for one scope-confirmed edition and promoter handover accepted by the commissioning party. Evidence actual channel releases, official registration intake, closing states and held event separately. An impression, preliminary press release, participant result or rights appointment alone is not the reference service.

- Selected flow: Accepted commissioned public road-race promotion
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `fixed_value`
- Specificity: `generic`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_promotion_operate`
- Sources: `unsd-96511`; `spectrum-appointment`; `sgim-rules`; `sgim-faq`; `sgim-results`

### Process: Promotion material and asset accounting (`close`)

#### Inputs

##### Product flows

###### Workstation life share for race promotion (`promoter_workstation_share`)

Identify a physical workstation by documented actual use, and allocate the appropriately covered asset lifecycle over attributable active duty and consistently evidenced whole-life duty across all projects. Do not rebuild provider ICT estate or workstation manufacturing already included in supplier inventory.

- Selected flow: Workstation life share for race promotion
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-digital`; `aberdeen-agency`

#### Outputs

##### Waste flows

###### Separately collected obsolete campaign paper (`obsolete_campaign_paper`)

Record actual obsolete, rejected or undistributed campaign print handed to a waste receiver. Determine weighed net mass, receiving grade and route from records. Published quantities or stock transfers and materials retained for reuse are not disposal. Do not assign a recycling credit on grounds of a recycling label.

- Selected flow: Separately collected obsolete campaign paper
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_physical_close`
- Sources: `road-manual`; `aberdeen-agency`

###### Separately treated discarded workstations (`retired_promotion_workstation`)

Where actual retirement and treatment of separately accounted desktop/laptop assets are verified, record material mass with device custody and verified receiving route. Keep continued use, return and resale distinct. If the device lifecycle already includes end-of-life, do not repeat that treatment in foreground.

- Selected flow: Separately treated discarded workstations
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-digital`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `assign_digital_production_and_delivery` | `campaign_preparation_power`; `registration_host_power`; `notification_host_power`; `campaign_network_transfer` | First assign uniquely metered or directly observed campaign activity. For shared loads identify all users or jobs, allocated facility overhead and eligible service duty. Allocate active endpoints by measured use time where it represents actual equipment activity. For hosting use physical compute or storage duty, or evidenced workloads, traffic or processed transactions of comparable effort. Allocate network loads using actual access time or matched traffic only where it represents the relevant activity. Reconcile total server, network and cooling coverage across parent datasets without overlap. Sponsor revenue, number of accepted entries and audience reach are not generally suitable drivers for these loads. | `itu-digital`; `sgim-rules`; `aberdeen-agency` |
| `allocate_physical_campaign_support` | `campaign_road_travel`; `campaign_rail_travel`; `printed_campaign_paper`; `obsolete_campaign_paper`; `promoter_workstation_share`; `retired_promotion_workstation` | Assign uniquely evidenced business legs and identifiable distinct print jobs directly. If shared, establish measured use or documented physical causes for all projects using the trip or stocked paper. Assign eligible out and return legs once. For a durable device, multiply by attributable use duty over whole-life use duty and account for previous, current and substantiated remaining uses across the whole service life. At retirement allocated shares sum to one across clients and activities. Separately handled retirement uses the same justified life fraction; treated mass reconciles with the related device. Track return, resale, accepted transfer, spoilage and actual waste before using any model for treatment. | `itu-digital`; `spectrum-launch`; `road-manual` |
| `charge_rework_and_cancelled_promotion` | `accepted_road_race_promotion` and all related inputs and wastes | Track rejected print/digital drafts, failed submissions or sends and reopened registration intervals. Assign directly to the matching campaign where accepted or hold in work in progress and transfer that burden once to its authorized continuation on handover. A cancelled edition not held receives zero completed reference output under this scope, even if its costs were paid. Where remaining burden belongs to a documented shared operating pool within the same type and period, distribute its eligible portion over positive outcomes once. If the pool has no qualifying accepted output, retain and disclose the unnormalized consumed input without forcing a per-item value. | `sgim-rules`; `sgim-faq`; `spectrum-appointment` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_promotion_prepare` | prepare | Commissioned brief, campaign version, scope of procurement and approved versions before release | Brief, scope and approval ledger | Campaign/commission ID, approved scope and period, client and contractor roles, authorized assets and reported version changes | Match commissioned promotion boundaries and release instructions to the dated order. Connect the approved campaign to operation/close by the same ID; approvals to publish do not create accepted service counts. | record | At each scoped commission or edition approval and whenever an instruction, authorized version or responsibility changes. | From initial job-specific commissioning and planning through approval of the material handed off for actual launch, including rejected drafts and authorized rework before release. | The event rights holder or commissioner, the promoter and any tasked contractor approving or supplying the campaign for the official release channels. | per reference flow | Dated signed or equivalent scope and rights approval, versioned brief and approved assets, and traceable change orders and rejected drafts linked to the campaign ID. |
| `cp_promotion_operate` | operate | accepted_road_race_promotion | Campaign execution and unique output ledger | Commission ID and actual campaign version, publication, registration cohort and unique completion status, confirmations, failures and close acknowledgement link | Verify actual publish, notification and registration activity by eligible order/cohort. Deduplicate registrations and retain retries; count a distinct accepted campaign only after the commissioning scope and recorded closure are reconciled. | item; record | For each actual release or correction, notification batch and registration reconciliation, including reopening and subsequent changes in entry status. | From first actual public release and official intake through authorized updates, closing or reopening of intake, and reconciliation to the finite handover. | The promoter's approved public channels, official registration endpoint and authorized confirmation and notification services for the identified edition. | per reference flow | Archived as-published versions, dated release and transmission records, timestamped official transactions with opaque entry identifiers or reconciled counts, and checks for duplicate, failed, replaced or voided entries against the closing ledger. |
| `cp_promotion_close` | close | Final campaign close and return of records, with documented client acknowledgement linked to the operation count | Client campaign closeout and handback log | Campaign ID, actual closure time, delivered files and unresolved or revised components, client evidence of approval, cancellation or constrained acceptance | Match final report and client acknowledgement to the same campaign and observed operations. Annotate outstanding issues and actual scope of acceptance; provide closure evidence to the single accepted count in operation. | record | For every actual handover and client decision, and on correction, reopening, deferred resolution or cancellation. | From actual intake closure and handover preparation through documented client disposition, with any relevant authorized continuation and separate evidence of race occurrence. | The promoter's transfer point and the commissioning rights holder's authorized recipient for the edition, including the official intake-close interface. | per reference flow | Matched final report, delivered-file/version and registration status records, signed or equivalent authorized acceptance or cancellation evidence, and proof of whether the edition took place. |
| `cp_digital_prepare` | prepare | campaign_preparation_power | Stage equipment meter and activity log | Site, job, source and parent/child meter IDs, measured kWh or measured W and interval duration for campaign preparation workstations and directly metered preparation states, standby and supplier boundary | Record actual electricity for campaign preparation workstations and directly metered preparation states using meter differences or measured power integrated over compatible operating intervals. Match parent and interval IDs to other activities for closure; record this attributable branch once and exclude embedded provider loads. | kWh; W; h | For each metered preparation task or representative measured equipment state, recording active and idle intervals where attributable. | From campaign-specific workstation preparation and testing through approved release, including actual revisions, retries and attributable standby before operation. | Promoter or contracted preparation workstations and their identified outlets or device/submeter circuits, with the actual supply and site recorded. | per reference flow | Timestamped calibrated meter or measured device-state and task-duration records; document sampling basis, uncertainty and time-matched allocations against shared feeder readings and supplier inventory coverage. |
| `cp_digital_operate` | operate | registration_host_power; notification_host_power; campaign_network_transfer | Live hosting and transmission telemetry | Campaign and provider IDs, directly measured registration and notification loads or matched shared meter totals and workload evidence, actual traffic bytes, time and region, and coverage of any bundled power and transmission inventory | Assign actual in-scope hosting and transmission, using direct measurements where available. Reconcile shared loads to the actual parent meter over the matching interval using supported physical drivers across all uses, such as comparable compute or storage duty. Use actual comparable traffic where it represents the network activity. A verified supplier inventory may replace only the measured or allocated components it covers on the same boundary. Count components and network segments once. | kWh; W; h; GB | At each metered workload or provider reporting interval, and per recorded transmission or notification batch, preserving retries and bounces. | Actual release, operation, intake and reopened intervals through the finite handover, with matched compute, traffic and in-scope storage and replication periods. | Identified official intake and notification workloads at the authorized providers' technical locations or regions and the evidenced network segments carrying their traffic. | per reference flow | Dated provider telemetry and matched job/meter and traffic records, documented workload and disaggregation basis with uncertainty, and service-specific coverage for hosting, cooling, storage and network to reconcile component and provider totals once. Retain the actual shared readings, allocation driver and reconciliation for all uses, or the provider evidence showing which equivalent components the inventory replaces. |
| `cp_physical_prepare` | prepare | campaign_road_travel; campaign_rail_travel; printed_campaign_paper | Campaign travel and print issue record | Campaign, trip and print lot IDs, actual road and rail distance/occupancy, empty legs, paper grade, issued count/tared kg and supplier scope Identify print delivery and production spoilage by lot and specify whether the print inventory already covers them. | Assign actual campaign travel by mode and trace printed items by lot. Close road or rail shares to observed leg totals; link issued paper to actual stock movement and closing waste without counting the same printed item as a second input. Match actual print delivery legs and printer losses to the supplier's documented scope. Record independently procured delivery separately when outside print coverage, and retain printer production spoilage within the supplier inventory where it is covered. | vehicle-km; passenger-km; item; kg | For each actual road or rail leg and each received or issued print lot, recording rejects, reprints and stock transfers separately. | From scoped planning through actual linked journeys, including returns and positioning legs, and from first print receipt to issue or stock handover to closeout. | The actual campaign itinerary and transport providers, and the contracted printer, promoter stock point and in-scope print handover locations. | per reference flow | Trip or expense records with purpose, actual distance and users; printer job and custody documents, plus tared net batch weight or a verified representative sample with a matching mass basis and reconciliation to lot quantities. Retain dispatch or carrier receipts and print-job coverage records identifying any bundled shipping and printer losses. |
| `cp_physical_close` | close | obsolete_campaign_paper | Obsolete print stock and treatment log | Campaign and print lot IDs, remaining, returned and discarded counts, tared net kg, actual destination and receiving proof | Match outstanding print stock to issue and return history. Weigh only obsolete paper actually discarded, check destination and keep re-usable returns out of the waste exchange. Distinguish promoter-controlled discards from printer production spoilage, and reconcile quantities and treatment to the actual party and supplier coverage before any separate entry. Exclude waste already covered by the print or treatment inventory. | item; kg | For each batch reconciliation and actual return, transfer or discard, including later confirmation of receipt if required. | From the campaign's closing stock count and reconciliation with issue and opening stock through actual return, transfer or documented waste receipt. | The promoter or contractor's physical print stock and the actual return point or verified waste receiver for the batch. | per reference flow | Lot-matched opening, issue, return and discard records, tared measurement of discarded mass, and custody or waste receipts confirming actual destinations and any supplier coverage. |
| `cp_assets` | close | physical computing devices and actual retirement | asset inventory, job-use time and disposal records | equipment and provider IDs, supply stage coverage, dated use hours, aggregate period for all users, prior and projected use, actual transfer/resale, retirement and treated mass | Identify all job uses of the physical device. Specify evidence basis for projected life separately, reconcile co-use annually, link real end-of-life if excluded from all prior lifecycle coverage. Link all campaign preparation and operation use to the same persistent hardware/component ID; check aggregate allocated plus remaining share against the supported whole-life total. Reconcile any retired equipment with provider treatment and exclude overlap. | item; h; kg | actual measured or evidenced use, and any reuse or retirement | whole physical life and matched campaign periods | promoter-owned and other explicitly allocated assets only | per reference flow | purchase and asset operation records, all-job use assumptions and verified material receiver if applicable. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `reconcile_promotion_output` | `accepted_road_race_promotion` | Compute the positive number of unique scoped commission/edition pairs that are held and accepted with evidence of handover. Divide actual assigned resource and waste totals, including eligible shared and rework totals, by that count. Verify separately that closing active-confirmed registration totals represent unique actual entries after failed payments, duplicate and replacement controls, cancellations and earned or approved exempt entries. Late transfers replace or amend the existing entry when no additional valid place arose. Unused codes and withdrawals carry their verified activity but do not count as registrations or accepted commissions. | cp_promotion_prepare; cp_promotion_operate; cp_promotion_close; actual scoped inventory and recognized closeout; verified unique confirmation state | exchanges per accepted promotion item; separate registration ledger | `sgim-rules`; `sgim-faq`; `sgim-results`; `spectrum-appointment` |
| `sum_measured_digital_load` | `campaign_preparation_power`; `registration_host_power`; `notification_host_power`; `campaign_network_transfer` | Sum disjoint measured kWh or integrate real W × assigned hours ÷ 1,000 for causally linked intervals and allocations to each measured pool. For network transfer sum observed bytes by path and counted direction once in each distinct accountable segment, then divide by 10^9. Keep registration and messaging services, network, hosting facilities and local workstations distinct. Where a matching service inventory covers a subtotal, replace that subtotal rather than combining it with the exchanges for its components. | cp_digital_prepare; cp_digital_operate; cp_promotion_prepare; cp_promotion_operate; cp_promotion_close; real provider/parent measurements and attribution | kWh and GB from distinct applicable exchanges per accepted item | `itu-digital`; `sgim-rules`; `aberdeen-agency` |
| `measure_routes_print_and_waste` | `campaign_road_travel`; `campaign_rail_travel`; `printed_campaign_paper`; `obsolete_campaign_paper` | Sum actual eligible car distance once per movement and add actual separately purchased rail passenger count × matched distance per segment. For each print lot reconcile opening balance plus actual input to distributed, retained/transfer, measured rejects and verified collected paper mass. Repeat batches and approved dated corrections remain part of the actual activity, with prior unused material settled once. | cp_physical_prepare; cp_physical_close; cp_promotion_prepare; cp_promotion_operate; cp_promotion_close; actual event scope, trips, issued and discarded lots | vehicle-km, passenger-km and corresponding kg per accepted item | `spectrum-launch`; `road-manual`; `itu-digital` |
| `apportion_device_over_life` | `promoter_workstation_share`; `retired_promotion_workstation` | Multiply documented complete device items by attributed campaign active use duty divided by comparable whole-life duty. For independently inventoried actual end-of-life, apply the consistent share to measured device treatment mass and avoid any overlap with asset end-of-life or supplier coverage. | cp_assets; cp_digital_prepare; cp_digital_operate; matched hardware lifecycle | attributed asset item fractions and actual waste kg per accepted item | `itu-digital` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `actual_held_and_accepted_promotion` | `accepted_road_race_promotion` | Scope the actual job and distinguish it from a grant of organizer rights, published intention, generic advertising contract or entire race. Ensure actual public releases, official intake and close, accepted handover and demonstration of an actually held edition. Document version, alterations, retries and approval. | commission approval, operating log, reconciled registration report, authority confirmation and held-event records |
| `specific_operating_and_supplier_basis` | all inventory rows | Record supplier boundaries, material destinations, embodied allocation and actual activity, including rejected or unredeemed attempts. Distinguish observed inputs, justified shares and unsupported gaps. Report no apparent conversion from generic impressions or procurement price. | power and traffic records, real trips and stock, asset use and physical treatment evidence |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `check_event_authority_and_completion` | `accepted_road_race_promotion` | Reject unsupported rights, notice or website with no delivered promotion and actual official intake, cancelled or unheld editions, marketing supply unrelated to authorized promotion, and use of impressions, registrations, race finishers or sponsor count as reference output. Confirm scope, actual held edition and accepted commissioning party handover. | `unsd-96511`; `spectrum-appointment`; `sgim-rules`; `sgim-faq`; `sgim-results` |
| `check_inventory_and_scope` | all attributed exchanges | Reject nonpositive denominators, mixed measurement boundaries, overlapping digital or vendor energy, or print and retired assets with no recorded custody. Verify physical allocation and no race operations or participant travel carried into the amount. Compare studies only at a matching promotion mandate, closure, comparable channel/hosting duty, actual shared duties and quality evidence. | `itu-digital`; `road-manual`; `nycruns` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Model an independent promoter's completed and accepted promotion commission for a documented held road-race edition. |
| allowed_use | Attributional modeling of approved offer and official registration campaign with actual acceptance, site and provider inventory boundaries. |
| excluded_use | Complete sport event staging, stand-alone communications or advertising, race timing and scoring, digital service for unrelated uses and audience or athlete travel. |
| required_metadata | Commissioning and rights, edition and actual dates, delivered channels and approvals, official registration and status reconciliation, promoter handover scope, digital and print/transport/asset attribution. |
| required_quality_disclosure | Actual authority, campaign outputs and spent resources, closed/failed work, digital pool and network scope, actual inventory acquisition and dispositions and qualified allocation. |
| update_trigger | Material changes to authorized scope, race edition or actual delivery, approval/transfer, registration hosting and campaigns, print or physical operations, or conditions governing measurement and allocation. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-96511 | official_guidance | UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, pp.429–430 and 528, 83611/12/19/20 and 96511/12/20. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Sports-event producer or promoter scope and distinction from independently supplied advertising/agency and other sports services. |
| spectrum-appointment | official_guidance | Singapore Sports Council, SSC Announces Spectrum Worldwide Events As Its Strategic Partner, 19 July 2013, paragraphs 1–5. https://www.sportsingapore.gov.sg/media-centre/ssc-announces-spectrum-worldwide-events/ | Independent provider after procurement with sponsor and campaign responsibilities, separate ownership and oversight, and an interim reported registration count. No separate signed promotion or scope acceptance. |
| spectrum-launch | dataset | Singapore Sports Council, All 300 SCMS 2013 Ekiden Slots Snapped Up In 40 Minutes, 4 July 2013, introduction and paragraphs 1–6. https://www.sportsingapore.gov.sg/media-centre/all-300-scms-2013-ekiden-slots-snapped-up-in-40-minutes/ | Actual launch activity and sign-ups, including physical campaign preparations and planned online channel opening. This announcement predates the public announcement of Spectrum's appointment and establishes no supplier responsibility for that launch. |
| sgim-rules | official_guidance | SG International Marathon Pte. Ltd., BYD Singapore International Marathon 2026 Rules and Regulations, 31 August 2026, PDF pp.1–3, §§1–2, 4–5. https://singaporeinternationalmarathon.com/wp-content/uploads/2026/09/2026.08.31-SGIM2026-Rules-and-Regulations-.pdf | Named owner/organizer, controlled official terms, actual policy for electronic submission, payment where due, confirmation and email. The September close in this edition of the rules was still scheduled rather than observed. |
| sgim-faq | official_guidance | Singapore International Marathon 2026, official FAQs, General and Corporate/Bulk Registration sections, 10 December 2026 snapshot. https://singaporeinternationalmarathon.com/faqs/ | Actual October 31 close, official updates, corporate links, unredeemed links and transfers. No cohort transaction logs or whole-campaign acceptance evidence. |
| sgim-results | dataset | Singapore International Marathon official website, post-event headline and 2026 participation summary, 10 December 2026 snapshot. https://singaporeinternationalmarathon.com/ | Confirms the race weekend actually took place. Rounded event participation does not measure unique promotion conversions, digital activity or contracted delivery. |
| nycruns | official_guidance | NYCRUNS, Produced By NYCRUNS, provider service and client event examples, 10 December 2026 retained snapshot. https://nycruns.com/produced-by-nycruns | Existing client races and separately identified event marketing, runner registration, timing and production offerings. Actual purchased work scopes not disclosed. |
| aberdeen-agency | dataset | True North, Aberdeen Half Marathon campaign, Brief, Solution and Result, retained snapshot. https://truenorth.scot/our-work/aberdeen-half-marathon | Actual campaign agency produced sites, films and social communications for a founder-organized race, illustrating agency input and separately procured service type. Did not establish promoter appointment. |
| road-manual | handbook | International Association of Athletics Federations, Road Running Manual, 2014, printed pp.14–15, PDF pp.16–17, promotion and registration. https://worldathletics.org/download/download?filename=1d445793-24b4-4821-98e4-38fc55b9f8ef.pdf&urlslug=IAAF+Road+Running+Manual | Separately lists race promotions and participant registration, and paper/online routes. General manual with no case quantities or method defaults. |
| itu-digital | handbook | ITU-T L.1410 (11/2024), §§7.1.5, 7.2.3.5 and 7.3.3.9, PDF pp.31, 45, 58–59. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Actual ICT life and activity basis, measured provider operations, and physically grounded load sharing. No universal impact per email, registration, device or byte. |
