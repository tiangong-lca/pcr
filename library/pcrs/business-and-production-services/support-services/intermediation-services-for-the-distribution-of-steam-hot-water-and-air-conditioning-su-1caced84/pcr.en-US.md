---
pcr_id: pcr.business-and-production-services.support-services.intermediation-services-for-the-distribution-of-steam-hot-water-and-air-conditioning-su-1caced84
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Third-party matching of geothermal hot-water trades through a heat network

## 1. Scope and Applicability

Apply this method to the paid third-party matching of a connected greenhouse grower's surplus geothermal hot-water entitlement with demand from a different grower on the same mains network. Both have eligible delivery points. A separate source supplier provides the heat and the network operator delivers it. The intermediary facilitates the trade and its reconciliation without acquiring economic ownership of the heat or rendering the underlying heat supply or distribution in that role. Verify the actual matching mandate and fee or commission, including the matching share if the contract bundles other services. A documented fixed service fee can cover several matches. A separate charge on each trade is unnecessary. CPC 3.0 85685 also covers other steam, hot-water and air-conditioning supply intermediation through mains. This method covers a subset of that subclass.

Juva reports that in November 2019 the connected growers used the hot water produced by Trias Westland and offered individual surpluses at zero through E-Web Geo, facilitated by Anexo. Anexo reports that participants matched after trading went live and that the control system then delivered heat to the required destination. It describes the platform's support for the source holder's settlement. Trias Westland describes heat trading and participant heat delivery agreements as separate activities. Juva reports a maintenance and management contract between Anexo and Trias Westland. These reports establish live facilitation and delivery. The matching compensation and mandate, economic ownership for each trade, transaction keys, final settlement and meter evidence require actual case records. A zero heat offer is consistent with a remunerated matching service and cannot establish its fee.

Exclude a software license, portal access without live matching, an advice-only or referral service, trials without delivery, own-account heat sales, baseline heat supply, network engineering and construction, telemetry and dispatch that physically control heat supply, general network operation and retail heat billing. Exclude steam, district cooling, off-mains heat, and electricity, gas or water trading. Include only a separately evidenced matching activity when a supplier also sells other services. Use the evidence roles in `unsd-cpc3-heat-2025`, `unsd-cpc3-intro`, `juva-2019`, `anexo-trias-live`, `trias-team` and `trias-mains`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.intermediation-services-for-the-distribution-of-steam-hot-water-and-air-conditioning-su-1caced84 |
| classification_refs | CPC 3.0 85685, Intermediation services for the distribution of steam, hot water and air-conditioning supply through mains (narrower scope) |
| covered_products | One completed third-party match reassigning geothermal hot-water delivery between eligible greenhouse growers through the same heat network |
| excluded_products | Standalone software, listings alone, own-account resale, direct heat supply, network engineering or physical control, other utility markets and off-mains supply |
| representative_product | Reconciled geothermal hot-water trade matching service |
| production_route | Receive eligible participant orders → match assignable surplus to demand → transmit confirmation → reconcile allocation with meter-backed delivery and final settlement evidence |
| market_state | Operational mains network with separate third-party matching, connected seller and buyer, and recorded delivery and case closure |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Facilitate and close one geothermal hot-water trade match between two connected greenhouse growers on the same mains network |
| How much | One unique completed match for one selling participant, one buying participant and its documented delivery interval |
| How well | Reconcile the mandate, remuneration basis, trade key, parties, accepting order records, final delivered allocation, meter records and settlement status. Use recorded authority and ownership to distinguish matching and physical supply. |
| How long or cycle | From eligible order intake through final reconciliation and handoff of the match. Include attributable corrections up to recorded closure. Declare the delivery interval and closure cutoff individually. |
| reference_flow_link | `matched_trade` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Reconciled geothermal hot-water trade matching service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Network and jurisdiction; geothermal hot-water source and role links to the physical distributor and participants; matching mandate and fee or commission basis and payer; participant connection and delivery point scope; trading procedure and delivery interval; final match version and metered allocation and settlement status; observation and closure dates; resource and supplier scope |

The count unit `item` is the factor-one `Item(s)` entry. Count the final documented match once across corrections, meter subintervals, mirror records and financial lines. Count multiple partial fills separately only when they are separate completed matches with distinct stable keys, eligible counterparties and individually reconcilable allocations. Match value, fee, contracted capacity, heat volume and delivered energy are qualifiers or supporting records.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items | item | Count one unique eligible completed match per reference flow. Reconcile final records through cp_trade before counting. |
| electricity_units | office_electricity; platform_electricity | Energy | MJ | Record electricity in metered kWh and convert using 3.6 MJ per kWh. Retain supplier region, supply interface and interval. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The platform receives an eligible order from an authorized connected participant for assignable geothermal hot-water entitlement within one heat network |
| starting_condition_role | Starts order handling. The pre-existing mains connection, heat supply entitlement and matching mandate establish eligibility. |
| product_classification_scope | Third-party matching of reconciled geothermal hot-water trades between growers through mains, a subset of CPC 3.0 85685 |
| recursive_input_rule | Include attributable purchased hosting or other delegated matching services as verified inputs, or inventory the same provider activities explicitly. Reconcile included layers and assign each resource or service once. |
| upstream_dataset_requirement | Match the observed supplier, geography, period, service unit and covered infrastructure. Record unavailable links or layers as inventory gaps. |
| disclosure | Declare party roles, service fee basis, meter and settlement linkage, interval and cutoff, service task split, resource coverage and allocation evidence. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_matching | eligible matching work | Include scope and entitlement checks, order handling, automated or assisted matching, notifications and the intermediary's share of delivery reconciliation and dispute correction through closure. Retain proof of delivery to the participant and of the settlement handoff. | anexo-trias-live; trias-team; unsd-cpc3-heat-2025 |
| b_heat | physical supply and financial records | Exclude extraction, heat production, pumping, network construction and maintenance, heat losses, network dispatch and valve control, greenhouse heat use, direct heat supply and the source holder's ongoing billing. Use the network's existing meter records as evidence. Treat the attributed delivered heat, its cash value and any tariff or subsidy as qualifiers. Exclude modelled savings and avoided heat credits. | juva-2019; anexo-trias-live; trias-team; trias-mains; unsd-cpc3-intro |
| b_resources | matching support resources | Include attributable operating electricity, data processing, storage and connectivity, staff workstation use and equipment manufacturing as used. Separate network control telemetry from platform data processing even if the same system hosts both. Reconcile facility cooling and other overhead with the metered or purchased scope. Screen for separate storage and connectivity services, premises heating or cooling, travel, dedicated equipment and associated end-of-life exchanges. Record each material exchange separately in its native unit, or disclose the missing layer. | ghg-product-standard-2011; gsf-sci-1-1-0 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| intake | Validate participant orders and eligibility | required | Identify distinct eligible participants, delivery points and authorization | Order handling | per reference flow |
| matching | Match surplus and demand and confirm allocation | required | Retain final eligible match and order linkage | Matching operations | per reference flow |
| closure | Reconcile delivery and hand off final match | required | Confirm matching record, metered allocation and settlement status at closure | Matching output | per reference flow |
| support | Provide the resources used by matching operations | required | Collect attributable workplace, platform and equipment use for included activities | Foreground support | per reference flow |

Retain order, match and reconciliation records as audit evidence. Assign environmental exchanges to support once, using activity tags for the relevant ordering, matching or closure work.

### Process: Validate participant orders and eligibility (`intake`)

#### Inputs

##### Product flows

Verify the participant connections and order authorization. Keep seller offer, buyer demand and rejected submissions in `cp_trade` as evidence of the eligible service and its resource use.

### Process: Match surplus and demand and confirm allocation (`matching`)

#### Outputs

##### Product flows

Retain the allocated entitlement and confirmation against a stable match key in `cp_trade`. Keep any instruction sent to the physical distributor as handoff evidence.

### Process: Reconcile delivery and hand off final match (`closure`)

#### Outputs

##### Product flows

###### Reconciled geothermal hot-water trade matching service (`matched_trade`)

Use final platform records and meter-backed allocated delivery to close the match. Link the final settlement or documented zero-value closure to the same trade.

- Selected flow: Reconciled geothermal hot-water trade matching service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_trade`
- Sources: `unsd-cpc3-heat-2025`; `juva-2019`; `anexo-trias-live`; `trias-team`

### Process: Provide the resources used by matching operations (`support`)

#### Inputs

##### Product flows

###### Matching office electricity (`office_electricity`)

Use actual office electricity attributable to order support, exception resolution and reconciliation. Include workstation demand within the matching office meter once.

- Selected flow: Grid electricity supplied to the matching office
- Flow property / unit: Energy / MJ
- Amount rule: Attributable office electricity converted from kWh to MJ per reference flow. See cp_office.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office`
- Sources: `ghg-product-standard-2011`; `gsf-sci-1-1-0`

###### Separately metered platform electricity (`platform_electricity`)

Use for matching workloads on operator-controlled equipment outside the office meter and outside purchased hosting. Use measured facility energy or evidenced overhead with the matching boundary.

- Selected flow: Grid electricity supplied to operator-controlled platform equipment
- Flow property / unit: Energy / MJ
- Amount rule: Attributable operator-controlled platform electricity converted from kWh to MJ per reference flow. See cp_platform.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_platform`
- Sources: `ghg-product-standard-2011`; `gsf-sci-1-1-0`

###### Purchased virtual compute service (`purchased_compute`)

Use when the service is billed or metered in provisioned vCPU-hours. Preserve provider, region, instance class and included layers. If the actual contract uses a different native unit, match a separate actual supplier exchange and reconcile overlapping layers.

- Selected flow: Virtual CPU compute service
- Flow property / unit: Provisioned virtual compute capacity over time / vCPU-hour
- Amount rule: Attributable provisioned vCPU-hours per reference flow. See cp_cloud.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cloud`
- Sources: `gsf-sci-1-1-0`

###### Matching work laptop production share (`laptop_share`)

Where laptops support matching, collect actual model and mass and attribute their manufacturing burden by service life and use. Assess other ICT devices individually.

- Selected flow: Laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Attributable laptop net mass per reference flow. See cp_asset.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `gsf-sci-1-1-0`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct_shared | platform and office resource pools | Subdivide and assign observed matching workloads directly. Allocate supported residual pools using drivers related to resource use, such as hardware- and load-matched compute time, storage volume-duration for storage, or power-weighted staff workstation time for office equipment. Include all beneficiaries in the denominator and disclose idle, unmatched and inseparable loads. | ghg-product-standard-2011; gsf-sci-1-1-0 |
| a_attempts | cancelled, rejected and revised work | Assign corrections to the final match. Link unmatched or cancelled work with no output to the comparable matching operation and observation window that generated it, when supported by the workload records. Reconcile remaining work as a gap. | ghg-product-standard-2011; anexo-trias-live |
| a_service_split | bundled platform and thermal operations | Subdivide software development, matching, network engineering, dispatch and billing by observed functions, data paths and task/resource records. Hold inseparable material pools as gaps. Heat MWh, offer prices, provider fees and downstream crop outputs do not allocate the matching inventory. | unsd-cpc3-intro; ghg-product-standard-2011; gsf-sci-1-1-0 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_trade | closure | matched_trade | Controlled trade and delivery records | Pseudonymous trade and parent order keys; versions and timeline; participant roles and delivery points; intermediary's mandate, payer and remuneration basis; source and physical operator; delivery interval and timezone; allocation volume or energy and unit; meter-backed reconciliation, disputes, settlement and closure status | Cross-check final eligible order match against the contract and network handoff. Reconcile delivery using final allocations and the operator's interval meter records. Link signed settlement or equivalent confirmed zero-value closure. Resolve missing mappings or timestamp offsets before counting. | item | Each attempt, version and closure | Order intake through observation cutoff and final closure | One eligible mains network and its matching supplier and interfaces | Count one unique eligible completed match per reference flow. | Restricted audit trail covering separate roles, fee scope, allocation, delivery and closure |
| cp_office | support | office_electricity | Meter and work records | Meter interval, site, voltage, kWh, load boundary, operator work time, workload and direct/shared portions | Reconcile meters and bills. Match office load, workstation power and operating time to scoped tasks. | kWh | Each meter interval and matching workload | Full intervals supporting included trade operations | Matching office and evidenced remote sites | per reference flow | Meter or invoice and documented activity shares |
| cp_platform | support | platform_electricity | Meter and compute activity logs | Meter kWh and time; facility and equipment; IT and cooling scope; tagged jobs, workload and equipment load; control system and other load boundary | Reconcile facility and equipment totals and tie measured resources to matching jobs within the same period. Apply a matching overhead factor only to IT-only energy where supported. | kWh | Each meter interval and matched workload | Intervals supporting live matching and closure | Operator-controlled platform sites | per reference flow | Meter totals, job logs and facility overhead evidence |
| cp_cloud | support | purchased_compute | Usage and supplier inventory | Provider, region, instance class, vCPU count, provisioned hours, matching job tags, included layers and aggregation interval | Reconcile billed usage and job tags. Link the purchase to its inventory boundary and identify separate storage, network and overhead coverage. | vCPU-hour | Each billed interval and matched workload | Intervals supporting live matching and closure | Relevant provider regions | per reference flow | Supplier invoice or usage records and matched dataset scope |
| cp_asset | support | laptop_share | Equipment and usage records | Asset ID, observed model, net kg, expected total useful service hours and matching hours | Verify mass from actual measurement or manufacturer specification for the configuration. Reconcile logged matching workload with asset lifetime use. | kg | Each asset and observed use interval | Observed fleet and verified useful service life | Equipment serving matching activities | per reference flow | Asset register, configuration mass and use records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| shared_amount | shared resources | Subtract direct uses from each observed exchange pool. Multiply its supported residual by the matching workload driver divided by the driver for all users of that pool and period. Add direct use. Keep a reconciliation of residual and unallocated use. | cp_trade; cp_office; cp_platform; cp_cloud | Attributed amount per exchange for included matching work | ghg-product-standard-2011; gsf-sci-1-1-0 |
| convert_energy | office_electricity; platform_electricity | Multiply attributable kWh by 3.6 MJ per kWh. Count any separately justified facility overhead once. | cp_office; cp_platform | MJ per reference flow | ghg-product-standard-2011; gsf-sci-1-1-0 |
| asset_share | laptop_share | Multiply the actual net laptop mass by matching use hours divided by total useful service hours. Reconcile total allocated manufacturing share across uses. | cp_asset | kg per reference flow | gsf-sci-1-1-0 |
| match_normalization | completed match cohort | Define a comparable group by network, trading route, delivery interval length and order-entry period. Follow orders to a documented closure or failed cutoff. Sum scoped direct and attributable shared quantities for each exchange, including attributable failed work, and divide by the positive count of unique completed reconciled matches from that group. Track pending orders and associated resources explicitly. | cp_trade; cp_office; cp_platform; cp_cloud; cp_asset | Per reference flow in each exchange's native unit | ghg-product-standard-2011; anexo-trias-live |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_trade | matched_trade | Preserve restricted audit links among mandate, fee record, parties, orders, matched allocation, interval meter evidence and settlement records. Report de-identified dates, counts and coverage. Explain meter aggregation, timezone, corrections and any rounding or delivery tolerance using the applicable operating rules. | cp_trade |
| dq_resources | support | Reconcile direct and shared resources to actual meter and supplier totals. Identify gaps in resource coverage, observed activity, supplier inventories and flow identities separately. Test sensitivity to material differences in workload and asset-life attribution. | cp_office; cp_platform; cp_cloud; cp_asset |
| dq_population | match_normalization | Document accepted, failed and pending cases, inclusion dates, delivery interval lengths and observed workload. Screen representativeness by workload, season and market procedure. | cp_trade; cp_office; cp_platform; cp_cloud; cp_asset |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_market | matched_trade | Require distinct connected seller and buyer, separate physical supply and attributable matching roles, authority and documented matching fee or commission scope. Reject own-account sales, mere software access, unpaid matching without a fee basis and an inseparable service bundle. A zero heat-offer price alone neither qualifies nor disqualifies the match. | unsd-cpc3-heat-2025; unsd-cpc3-intro; juva-2019; trias-team |
| v_delivery_count | matched_trade; match_normalization | Verify that the final accepted allocation reconciles to actual interval delivery and settlement or an equivalent zero-value closure. Use metering at the participant interface and the operator's allocation records, without inferring that a specific parcel of hot water moved from seller to buyer. Exclude unfilled, cancelled, pending or fully reversed matches from the count. Deduplicate splits and corrections by match key and require a positive completed count. | anexo-trias-live; trias-mains; ghg-product-standard-2011 |
| v_inventory | support | Check that actual attributable inputs use the reference basis, conversion is explicit, hosting, electricity and overhead have no duplicated layers, and material missing amounts, identities or attribution are disclosed. Confirm that heat quantities, payments and subsidy stay in evidence records and that pump and valve energy belong to physical supply. | juva-2019; trias-mains; ghg-product-standard-2011; gsf-sci-1-1-0 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributable cradle-to-service inventory for one completed and reconciled geothermal hot-water trade match |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Separately evidenced matching service in a comparable physical mains heat market with connected greenhouse participants and auditable delivery reconciliation |
| excluded_use | Direct heat supply, heat network operation, an upstream heat production dataset, standalone software, a savings estimate or a factor per MWh of traded or generated heat |
| required_metadata | Reference qualifiers, role, authority and remuneration evidence, matched delivery and closure rules, observation scope, case counts, process and resource boundaries, supplier identities and allocation drivers |
| required_quality_disclosure | Incomplete resource or match evidence, unresolved identities, facility and purchased service overlaps, uncertainty of attribution and temporal and geographic representativeness |
| update_trigger | Material change to trade eligibility, authority or fee structure, matching mechanism, meter-to-settlement reconciliation, hosting, case mix or resource evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-heat-2025 | official_guidance | UNSD, CPC Version 3.0 explanatory notes, 30 June 2025, p.454, subclasses 85684–85686, particularly 85685; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=454 | Classification scope of intermediation through mains for steam, hot water or air-conditioning supply |
| unsd-cpc3-intro | official_guidance | UNSD, CPC Version 3.0 introduction, paragraphs 33 and 96; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Introduction.pdf | Fee or commission and separation from economic ownership and underlying supply |
| juva-2019 | literature | N.V. Juva, Jaarverslag 2019, printed pp.5 and 7, maintenance and management contract and November entry; https://jaarverslag.juva.nl/external/asset/download/project/f91ff20a-03eb-0000-6bab-ce0637085b8d/name/Juva%20jaarverslag%202019.pdf#page=7 | Actual 2019 hot-water supply, surplus offers at zero and E-Web Geo facilitation by Anexo; the maintenance and management contract does not disclose matching scope or fee |
| anexo-trias-live | literature | Anexo, Anexo live met thermal smart grid bij aardwarmteproject Trias Westland, opening and Wat is E-Web Geo?; https://anexo.energy/nieuws/anexo-live-met-thermal-smart-grid-bij-aardwarmteproject-trias-westland/ | Actual participant matching, control-system delivery, participant buy/sell activity and facilitation of the source holder's settlement |
| trias-team | literature | Trias Westland, Projectteam, Nico Tielens and Stijn Wolterink entries; https://www.triaswestland.nl/project/projectteam | Participant trading, project delivery agreements, and distinct physical operations and platform roles |
| trias-mains | literature | Trias Westland, Nieuwbouwwoningen Lierkwartier aangesloten op warmte Trias Westland, 23 February 2022, Hoe werkt het?; https://www.triaswestland.nl/nieuws/nieuwbouwwoningen-lierkwartier-aangesloten-op-warmte-trias-westland | Geothermal hot water conveyed through insulated underground mains to growers; residential supply is outside this method |
| ghg-product-standard-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 7–9; https://ghgprotocol.org/product-standard | Inventory boundaries, primary evidence and resource attribution principles |
| gsf-sci-1-1-0 | standard | Green Software Foundation, Software Carbon Intensity specification v1.1.0; https://sci.greensoftware.foundation/ | Energy, equipment and infrastructure attribution concepts without imported default factors |
