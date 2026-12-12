---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-machinery-equipment-and-supplies
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Straight-commission auction intermediation for used tracked construction excavators

## 1. Scope and Applicability

Use this PCR for a live auction of one complete used non-road tracked construction excavator at the auctioneer's yard. The principal consigns the machine for sale to an independent business buyer. The auctioneer acts for the seller under a pre-agreed percentage commission on the sale proceeds, takes neither title nor economic ownership of the machine, and manages cataloguing, award of the lot, settlement and handoff. An online bidder may participate in the same live auction. The qualifying output requires a valid award, reconciled payment and seller commission, evidence of ownership passing directly from seller to buyer, and actual handoff to the buyer or its authorized carrier at the yard.

CPC 3.0 subclass 85518 covers wholesale trade intermediation for machinery, equipment and supplies. This PCR narrows that scope to the stated auction route and machine type. Exclude the auctioneer's own resale inventory, guaranteed proceeds and other underwriting, flat-fee and listing-only arrangements, consumer retail intermediation, highway vehicles, small tools, parts-only lots, new machines, multi-machine lots, weapons and military equipment. Standalone appraisal, refurbishment, repair, financing and separate freight or freight brokerage are separate services. An event open to the public may contain qualifying lots. Establish the business purchase and agency roles from the lot records.

Ritchie Bros. listed lot 2175, a 2023 Cat 395 VG tracked excavator with 1,117 recorded operating hours at Davenport, Florida, as sold on February 20 at its February 17–21, 2025 Orlando auction. Its public schedule places the tracked excavator lots in the day-four live ring. The event page describes photo-based sales without moving machines onto a ramp. For another tracked excavator at the same event, lot 2435, the lot page records that an auctioneer employee conducted limited function checks and that the engine started and ran. It also specifies full payment before removal and a release ticket for collection. Its bidding-terms link points to the latest edition, so the signed February 2025 buyer terms for either lot must be verified with transaction records. The February 2025 seller terms describe sale by an agent, seller delivery and ownership documents, optional machine operation for demonstration, and collection and remittance of proceeds. RB Global's 2025 Form 10-K describes actual straight-commission business and distinguishes guarantees and inventory sales. This evidence establishes a real auctioned machine and an operating agency route at portfolio level. It supplies neither the signed lot agreement, buyer's business status, realized commission or title and handoff records for lot 2175 nor physical inventory amounts. The event announcement reports a featured machine of the same model and site without a lot identifier. Do not assign its price or buyer location to lot 2175.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-wholesale-trade-of-machinery-equipment-and-supplies |
| classification_refs | CPC 3.0 85518 Intermediation services for wholesale trade of machinery, equipment and supplies, narrower scope |
| covered_products | An auctioneer's straight-commission intermediation of a live sale by the principal seller of one complete used non-road tracked construction excavator to an independent business buyer, through settlement and physical handoff |
| excluded_products | Own-account wholesale of construction machinery (CPC 61087 where applicable), retail machinery intermediation (85528), construction materials and hardware intermediation (85516), underwritten or other fee routes, highway vehicles, small tools, parts, new or multi-machine lots, weapons and military equipment, repair, appraisal, credit and freight as separate services |
| representative_product | One completed and reconciled business-to-business excavator auction intermediation service |
| production_route | Accept a seller mandate → check in and catalogue the excavator → run live bidding and award → reconcile ownership transfer, buyer payment and seller settlement → document physical handoff at the yard |
| market_state | Supplied auction intermediation recorded at completion of all award, net settlement, transfer and physical handoff conditions |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Act as the seller's straight-commission auction agent for one used tracked construction excavator sold to an independent business buyer and delivered at the auctioneer's yard |
| How much | 1 completed auction intermediation service |
| How well | The same machine and engagement link the valid award, principal ownership and direct transfer to the independent business buyer, reconciled seller commission and proceeds, and documented physical handoff to the buyer or its authorized carrier. |
| How long or cycle | From recorded acceptance of the eligible seller mandate to the last qualifying award, transfer, settlement or physical handoff event. Reconcile outcomes and later adjustments through the study evidence cut-off. |
| reference_flow_link | completed_excavator_auction |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed straight-commission excavator auction intermediation service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Market and governing contract editions, agent and independent business counterparties, consigned machine type and condition, event and lot, yard and auction channel, agent capacity and commission basis, award and transfer evidence, settlement and adjustments, release and actual handoff, start and end dates, matched cohort and cut-off, condition-report scope, servicing sites and digital suppliers, coverage and unresolved evidence |

The item unit corresponds to the Tiangong count unit `Item(s)`. It counts one supplied service.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_completion` | completed_excavator_auction | Number of items | item | Count each qualifying engagement and pre-existing machine once using cp_lot. Related relistings, duplicate channels, multiple invoices or documents, and retries do not add outputs. |
| `measure_electricity` | yard_electricity, auction_electricity | Energy | kWh | Use metered kWh or integrate measured power by actual operating state and duration. Reconcile each attributed load to its meter boundary. |
| `measure_diesel` | yard_handling_diesel, excavator_check_diesel | Volume | L | Use recorded litres consumed, with fuel type, attribution and activity matched to the lot or yard equipment. Convert to other units only using the documented properties of the supplied fuel and the matching upstream dataset. |
| `measure_compute` | auction_hosting_compute | Virtual compute time | vCPU·h | Sum the supplier-metered virtual processor count multiplied by hours for each measured active or provisioned service interval, by instance type and stated metering convention, reconciled to the declared shared or dedicated boundary. Use this unit only with compatible hosting data. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The agent accepts and records an eligible principal's mandate for the live sale of an existing used excavator. |
| starting_condition_role | The existing excavator is the subject of intermediation. Record its identity and custody in the lot ledger and account for actual resources used in supplying the service. |
| product_classification_scope | Agent services for a wholesale business purchase, including attributable listing, in-yard preparation, live award, commission settlement and yard handoff |
| recursive_input_rule | Associate internal handoffs and repeat attempts with the same engagement. For an outsourced in-scope component, link its bounded activity dataset once and remove overlap with the agent's own inventory. |
| upstream_dataset_requirement | Match electricity supply to site, voltage and period, and fuel to actual grade, geography and combustion boundary. Match hosted services to the represented region, configuration and activity. Link actual consumables, material equipment shares and waste treatment at their supplier or treatment boundaries. |
| disclosure | Record the contract and ownership boundary, mandate and completion events, yard and digital locations, in-yard activities, resource attribution, shared capital coverage and cut-offs. Disclose the missing lot-level and environmental information in the historical example. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `sb_yard` | yard_preparation_handoff | Include attributable in-gate check-in, temporary lot staging and viewing access, visual condition records and photo work, and loading assistance or gate handoff performed within the agent service. Include a start-up, functional check or machine move solely when the actual role, activity and physical use are evidenced. Document any agent-provided site support for these activities. | `rb-orlando-2025-event`, `rb-orlando-2025-guide`, `rb-orlando-2025-lot-2435`, `rb-seller-terms-2025-02` |
| `sb_auction` | auction_award_settlement | Include mandate verification and cataloguing, bidder verification and live bidding administration, hosted activity where used, award record and invoice, evidence of clearance and transfer, payment and seller ledger reconciliation, and release authorization. For each attempt end at completion, terminal failure or documented route exit. | `rb-orlando-2025-event`, `rb-seller-terms-2025-02`, `rb-2025-form-10k` |
| `sb_exclusions` | goods, distinct services and financial transfers | Exclude excavator manufacture, previous use, ordinary repair, later use and end of life, inbound and outbound freight arranged independently by the parties, independent bidder travel, separate inspection certification, refurbishment, financing, separately contracted transport or freight brokerage, and post-handoff storage. Count only the agent's part of the yard handoff when a carrier collects. Separate the sale consideration, seller remittance, fees, taxes, deposits and refunds from physical exchanges. | `rb-seller-terms-2025-02`, `rb-2025-form-10k`, `ec-pef-2021` |

## 6. Process Inventory Structure

Record any additional material input, waste or elementary emission as a separate actual exchange with its protocol, measured basis and upstream or treatment link. Check, for example, diesel exhaust fluid actually consumed in an in-scope test where applicable, consumed uncoated office paper, separately collected waste office paper, component-specific packaging and material shares of auction devices, handling equipment or yard infrastructure. For shared capital, use a documented service life and suitable measured operating hours or occupied area-time over that life, or link an evidenced supplier contribution once. Disclose missing evidence and any justified cut-off.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| yard_preparation_handoff | Yard lot preparation and handoff | required | Actual agent in-yard work, from first attributable yard activity to actual handoff or terminal disposition for an attempt | Check-in, records, staging, attributable condition capture and physical handoff | Link lot activity to completed_excavator_auction |
| auction_award_settlement | Auction award, settlement and release | required | From eligible mandate acceptance to completed settlement and handoff or attempt disposition | Catalogue, administer and record bidding and award, reconcile settlement and authorize release | completed_excavator_auction |

### Process: Yard lot preparation and handoff (`yard_preparation_handoff`)

#### Inputs

##### Product flows

###### Yard electricity (`yard_electricity`)

Include attributable yard lighting, inspection devices, gate equipment and electrically powered on-site handling when used. Reconcile any shared feed with auction premises electricity.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributed yard electricity for the reconciled cohort divided by its positive completed service count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_yard_power`
- Sources: `ec-pef-2021`

###### Diesel consumed by agent yard-handling equipment (`yard_handling_diesel`)

Include actual diesel used by the agent's handling equipment for in-yard staging, movement and handoff.

- Selected flow: Diesel fuel
- Flow property / unit: Volume / L
- Amount rule: Attributed handling equipment diesel consumption for the reconciled cohort divided by its positive completed service count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_yard_fuel`
- Sources: `rb-seller-terms-2025-02`, `ec-pef-2021`

###### Diesel consumed by the consigned excavator during the service (`excavator_check_diesel`)

Include actual diesel consumed by the consigned excavator during the agent's evidenced checks or necessary in-yard moves, including fuel drawn from its existing tank. Unconsumed fuel remaining in the tank stays with the machine. A listed engine-hour reading does not measure the agent's activity.

- Selected flow: Diesel fuel
- Flow property / unit: Volume / L
- Amount rule: Attributed diesel consumption by consigned excavators for the reconciled cohort divided by its positive completed service count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_yard_fuel`
- Sources: `rb-seller-terms-2025-02`, `ec-pef-2021`

#### Outputs

##### Elementary flows

###### Direct fossil carbon dioxide from in-yard diesel combustion (`yard_fossil_carbon_dioxide`)

Record attributable fossil carbon dioxide released to air by in-scope combustion. Count the direct emission once across the foreground and any linked combustion process. Evaluate other material exhaust species as individual exchanges.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Measured or documented fuel-based fossil carbon dioxide mass for the reconciled cohort divided by its positive completed service count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_yard_emissions`
- Sources: `ec-pef-2021`

### Process: Auction award, settlement and release (`auction_award_settlement`)

#### Inputs

##### Product flows

###### Auction premises electricity (`auction_electricity`)

Include the attributable electricity for catalogue preparation, live ring and local digital equipment, settlement desks and release administration.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributed auction premises electricity for the reconciled cohort divided by its positive completed service count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_auction_power`
- Sources: `ec-pef-2021`

###### Separately observable hosted auction compute (`auction_hosting_compute`)

Record purchased virtual compute for in-scope cataloguing, bidding or settlement where it is observable separately. For a bundled platform with an evidenced bounded inventory, model the acquired service once and reconcile its components. If actual activity uses another hosting measure, declare that atomic exchange and the matching supplier metric and dataset. Capture separately purchased storage or data transfer where material and outside the same upstream boundary.

- Selected flow: Hosted virtual processor compute service
- Flow property / unit: Virtual compute time / vCPU·h
- Amount rule: Attributed hosted virtual processor hours for the reconciled cohort divided by its positive completed service count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hosting`
- Sources: `rb-2025-form-10k`, `ec-pef-2021`

#### Outputs

##### Product flows

###### Completed excavator auction intermediation (`completed_excavator_auction`)

An evidenced qualifying award, reconciled seller commission and settlement, ownership transfer and actual handoff together establish one service output.

- Selected flow: Completed straight-commission excavator auction intermediation service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_lot`
- Sources: `unsd-cpc3-85518`, `rb-seller-terms-2025-02`, `rb-2025-form-10k`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `alloc_physical` | shared yard, auction and digital loads | Subdivide using lot, equipment, meter and supplier boundaries first. For residual loads use an evidenced physical relationship, such as occupied area-hours for comparable yard space, measured device power weighted by logged time by state, logged handling equipment operation split by activity and consumption, or metered hosted processor hours by comparable configuration. Separate other lots and distinct services even when the same site, staff or platform supports them. Reconcile shares to source totals and test allocation sensitivity where material. | `ec-pef-2021` |
| `alloc_attempts` | eligible mandates and settlement outcomes | Retain the in-scope resources of failed, withdrawn, cancelled, disputed or reversed attempts on the intended route up to documented disposition. Retain same-route relisting and refund administration once under the same engagement. Give zero outputs to failed and reversed attempts. One completed intermediation is the only reference output, including when the auctioneer receives both seller commission and a buyer transaction fee. Sale price, gross transaction value, fees and machine mass do not allocate service loads. | `rb-seller-terms-2025-02`, `rb-2025-form-10k`, `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Select the cohort by mandate intake period and the declared site and route before screening outcomes. Reconcile each entry to completion, terminal failure, documented route exit or still-open status. Retain the observed resources of open cases and report their coverage. Defer a representative normalized cohort result until dispositions and applicable settlement adjustments are reconciled through a declared evidence cut-off. Count a qualifying completed engagement once only when its linked award, seller-to-buyer transfer, paid buyer invoice, positive net commission earned by the agent from the seller with reconciled seller settlement, and actual physical handoff are evidenced. A partial rebate can remain a completion if these conditions still hold. A void award, reversal of the sale or full reversal of the earned seller commission removes the completion from the denominator and preserves the attributable resources. Report reclassification when corrections after the cut-off materially affect the result. Use documented evidence appropriate to the machine and jurisdiction for the ownership transfer, such as an executed sale instrument matched to the serial number where no ownership certificate is issued. Funds movement, buyer-fee terms, a sold label or an unused release authorization alone cannot establish completion.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_lot | auction_award_settlement | route eligibility and qualifying service output | restricted mandate, award, ownership, financial, release and gate records | engagement, event, lot and serial keys, roles and business status, agency contract edition and terms, seller title and direct transfer evidence, award, payment and invoice, gross proceeds and itemized commission and deductions, seller settlement, release authorization, signed handoff or gate departure receipt, adjustment and status dates | Reconcile equivalent records for the same machine and parties. Confirm the pre-agreed percentage commission, no agent title or economic ownership, actual positive earned fee after adjustments, and physical collection. Carry linked retries and terminal status under the same engagement. | item | each mandate, disposition, handoff and settlement adjustment | intake through disposition and disclosed evidence cut-off | declared auctioneer yard and settlement operations | per reference flow | reconciled lot ledger, signed contract, blinded validation of financial and physical evidence, recorded exceptions |
| cp_yard_power | yard_preparation_handoff | yard electricity and comparable shared site resources | electricity submeter, measured load, lot activity and occupancy logs | meter and location, kWh, measured device power by operating state, recorded duration, occupied yard area and time, lot key, total load and excluded coverage | Submeter where feasible. Otherwise use measured loads and actual occupancy or operating intervals with an evidenced relationship to the measured equipment or physical area. Reconcile to meter totals, separating auction building and non-route loads. | kWh | meter interval and logged yard activity | matched cohort operations through disposition | agent yard, gate and lot handling equipment | per reference flow | meter and load readings, yard occupancy records and reconciled allocations |
| cp_yard_fuel | yard_preparation_handoff | diesel consumed by handling equipment or consigned excavator | machine use, calibrated fuel readings or issue and stock balance records | lot and machine key, machine role, fuel and grade, opening and closing fuel or actual issue, net litres, activity and time by state, credible fuel consumption measurements for those states | Match actual fuel consumption to in-scope activities. Where subdivision is necessary use measured consumption by operating state and recorded timing, and reconcile to source totals. Separate the agent's equipment and the consigned machine, and exclude unconsumed fuel. | L | each in-scope fuel or machine activity record | matched cohort yard activity through disposition | in-gate operation only | per reference flow | measured consumption or reconciled balances, machine-task logs, exclusions and uncertainty |
| cp_yard_emissions | yard_preparation_handoff | direct fossil carbon dioxide emissions | emissions measurement or fuel and factor records | direct measured mass or matched fuel consumed, grade, fossil fraction, conversion factor, factor source, jurisdiction and year, compartment, boundary and uncertainty | Use attributable measurements or calculate from actual in-scope combustion and a compatible documented fuel factor. Confirm the direct emission is represented once. | kg | each applicable activity or matching factor coverage period | same period and activities as matched fuel coverage | in-gate combustion only | per reference flow | measurement record or fuel evidence and verified factor provenance, duplication check |
| cp_auction_power | auction_award_settlement | auction premises electricity | electricity submeter data, timed equipment and activity records | meter site and kWh, measured device power by state and duration, auction or lot key, room and facility coverage, supplier overlap | Submeter or integrate measured load and actual time by state. Subdivide live ring and admin resources and reconcile to site totals, including the yard interface. | kWh | meter interval and logged auction or admin activity | matched cohort activities through disposition | local auction production and settlement sites | per reference flow | submeter or measured loads, recorded activities and reconciled attribution |
| cp_hosting | auction_award_settlement | hosted virtual compute | supplier metering and platform workload records | region, instance and virtual processor count, hours by metered activity or billable interval, tenancy, in-scope services and overlap, cohort share | Obtain supplier usage and boundary. For a compatible compute dataset, reconcile attributable virtual processor hours by matching instance type, region and measured period. Avoid adding component activities already included in the supplier inventory. | vCPU·h | measured interval and supplier reporting period | digital activity matched to observed cohort | service tenancy and reported hosting region | per reference flow | provider telemetry and coverage, documented configuration and unit compatibility |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_services | all inventory rows | For each applicable exchange, divide the total evidenced quantity attributable to the reconciled intake cohort by the positive count of completed services. Retain evidenced eligible failed and reversed attempt resources in the numerator. | cp_lot and matched exchange records, reconciled completion count | exchange amount per reference flow | `ec-pef-2021` |
| estimate_direct_carbon | yard_fossil_carbon_dioxide | If direct mass measurements are unavailable, sum each measured and attributed fuel quantity multiplied by a documented compatible factor for direct fossil carbon dioxide, with the relevant unit conversions and fossil fraction where the factor does not already account for it. | cp_yard_fuel and cp_yard_emissions | attributed direct fossil carbon dioxide mass before normalization | `ec-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_trace | eligibility, cohort and settlement | Link protected records to the same machine, mandate and sale. Release only de-identified qualifiers and auditable references. Report the complete cohort and counts and resources by disposition, together with the evidence cut-off and unresolved amounts. | restricted documents and reconciled lot, fee and gate ledgers |
| dq_activity | physical exchanges and attribution | Record each activity boundary, unit, measured or supplier-recorded amount, source and treatment. Report actual load or time drivers and coverage of yard support, hardware, operational emissions and purchased digital services. Treat unexplained absence or missing material activity data as incomplete. | meter, activity, supplier, duration, equipment and emissions records |
| dq_comparability | cohort representativeness | Disclose process and background geography and period, utilization and auction format, mix of lot handling and test activities, unresolved identities and amounts, data gaps, uncertainty and sensitivity. Identify a one-lot observation as such. Event totals and historical hours are contextual evidence only. | coverage and uncertainty register, reconciled cohort and source boundaries |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `vr_roles_completion` | completed_excavator_auction | Verify a single eligible machine, seller principal, no-title straight-commission agent, independent business buyer, valid award, direct seller-to-buyer conveyance, reconciled buyer payment and seller settlement with positive net seller commission, and actual physical handoff. Verify the incorporated versions of sale and bidding terms. Flag unresolved ownership, buyer status, fees or handoff. | `unsd-cpc3-85518`, `rb-seller-terms-2025-02`, `rb-orlando-2025-event`, `rb-2025-form-10k` |
| `vr_cohort` | transactions and normalization | Reconcile the full intake cohort to its observed outcomes and adjustments. Count linked listings once, verify treatment of withdrawn and reversed lots and later fees, and reject representative normalization with a zero denominator or unresolved cohort. | `rb-seller-terms-2025-02`, `ec-pef-2021` |
| `vr_inventory` | all inventory rows | Reconcile yard, auction and supplier activity to source totals and the same cohort. Verify measured amounts, compatible background links and material direct emissions and waste. Flag duplicate facility power, hosting, combustion, downstream machine operation, independent freight and use of monetary amounts as inventory or allocation factors. | `rb-orlando-2025-event`, `ec-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground inventory for one completed straight-commission wholesale auction intermediation service for a used tracked construction excavator |
| downstream_use | secondary_dataset, background_dataset |
| allowed_use | Use for a demonstrably equivalent live business-to-business agency route and yard handoff, matching cohort definition, lot handling, operating geography, platform and period. |
| excluded_use | All wholesale intermediation, consumer retail, principal resale, separately supplied transport or repair, manufacturing or using the excavator, and estimates of an avoided new machine or other reuse benefit |
| required_metadata | Reference qualifiers, documented ownership and settlement boundary, yard handoff and site boundary, mandate cohort and evidence cut-off, completion count and dispositions, yard and platform inventory and allocation basis, background datasets |
| required_quality_disclosure | Disclose single-lot versus cohort coverage, lot and supplier activity completeness, unresolved flow identities or amounts, allocation sensitivity, infrastructure and actual background coverage, and applicable exclusions. |
| update_trigger | Changes to the operating contract, lot or buyer eligibility, in-yard handling and condition capture, live auction or hosting arrangements, settlement and release workflow, or material utilization and outcome frequencies |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-85518 | official_guidance | United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, PDF p. 451, subclasses 85516, 85518 and 85528, and p. 308, subclass 61087. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=451 | Wholesale intermediation scope and the narrower machine auction route |
| rb-orlando-2025-event | handbook | Ritchie Bros. Auctioneers, Orlando FL auction no. 2025101, February 17–21, 2025, Items lot 2175, About this event, Additional info, and Schedule, Day 4 Ring 1. https://www.rbauction.com/heavy-equipment-auctions/orlando-fl-2025101 | Sold lot, location, live format, photo-based auction, viewing, buyer fee requirement, payment and release conditions. No signed lot contract or buyer receipt. |
| rb-orlando-2025-guide | handbook | Ritchie Bros., Orlando 25 Welcome Guide, February 17–21, 2025, Day 4 Ring 1, important dates and times, yard map and loadout instructions. https://www.rbauction.com/cms_assets/pdf/auctions/orlando-2025101/welcome-guide.pdf | Event-issued yard and auction operating instructions. Verify actual collection from yard records because published guidance and the event page give different removal dates. |
| rb-orlando-2025-lot-2435 | handbook | Ritchie Bros. Auctioneers, Orlando auction lot 2435, 2019 Cat 315F L CR tracked excavator, Detailed equipment information and Engine, Terms of Bidding and Sale, Payment, and Shipping and pick up. https://www.rbauction.com/pdp/2019-cat-315f-lcr-tracked-excavator/12898403 | Actual limited engine and component checks, and stated invoice-payment and release-ticket conditions. The page does not give test fuel and duration or verify collection or the February 2025 edition of the buyer's signed terms. |
| rb-orlando-2025-result | literature | RB Global, Orlando auction results announcement, February 26, 2025, opening paragraphs and featured equipment. https://investor.rbglobal.com/news/news-details/2025/Ritchie-Bros--Sells-US-250-Million-of-Heavy-Equipment-Assets-and-Vehicles-in-its-2025-Premier-Global-Auction-Event-in-Orlando-FL/default.aspx | Corroborates the completed event and sale of that model at Davenport, with no lot identifier or verified lot-specific fee, ownership and handoff. |
| rb-seller-terms-2025-02 | standard | Ritchie Bros., Seller Terms and Conditions, February 2025, §§ A.1, A.4–5, B.1.1–1.4, B.2.1–2.2 and B.3.2–3.7. https://www.rbauction.com/cms_assets/pdf/legal-policies/Ritchie-Bros-Seller-Terms-and-Conditions-English_FEB-2025.pdf | Published contemporaneous terms supplement applicable signed agreements. Identify Ritchie Bros. Auctioneers (America) Inc. as the default US live-auction contracting entity, and describe seller ownership and delivery documentation, agency, demonstration and net remittance. Verify incorporation and any variations from the actual mandate and buyer records. |
| rb-2025-form-10k | literature | RB Global, Inc., Form 10-K for year ended December 31, 2025, Part I Item 1 Contract options, Item 1A pp. 16–17 on guarantee and inventory contracts and IT systems, and Note 2 Revenue recognition. https://www.sec.gov/Archives/edgar/data/1046102/000162828026011682/rba-20251231.htm | Actual portfolio straight-commission agency model, alternative contracts, seller proceeds, digital infrastructure and separate optional services. The aggregate filing does not identify eligible individual lots or environmental inventory. |
| ec-pef-2021 | official_guidance | European Commission Recommendation (EU) 2021/2279, Annex I §§ 3.2, 4.5, 4.6.1. https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng | Declared function and system boundary, physical subdivision and allocation, and company-specific activity data |
