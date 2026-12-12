---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.financial-market-operational-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Financial market operational services

## 1. Scope and Applicability

Apply this PCR to one elapsed calendar reporting month of actual organized commodity futures venue operation. A recognized exchange operator provides the live facility to member firms. Participants served through members are distinct from the direct recipients of the venue service. Identify the operator, venue, separately evidenced listed futures product scope and successor revisions of the period report. Require actual live activity for that scope and a completed, reconciled month record. The product is the operator's service supporting the scoped futures market over that period. Coverage includes availability for the declared service period and materially attributable readiness, operation and closing work. Distinguish documented periods of inactivity or interruption from missing coverage evidence.

ICE Futures Europe's statutory statement for the year ended 31 December 2024 identifies its actual operation of a futures and options exchange, access for member firms and an ICE Brent crude futures scope. Its strategic report gives annual performance for Brent futures and options together. The operator's historical archive documents actual elapsed monthly activity in the 2024 September row under Futures → Brent, with options separately reported. HMRC's exchange list as of 10 May 2024 corroborates the operator's historical recognition. These independently identifiable records establish the operator role and actual activity for a completed reporting month. The operator's monthly public table does not establish an internal signed close, account-level receipt, scope-by-function activity split or the associated facility and resource data. The operator's Directors' Report refers energy and carbon disclosures to the UK group statements. Use matched scope and environmental evidence for the modeled unit and keep restricted records access-controlled.

ICE Clear Europe Limited is a distinct legal entity in the same group. Its own FY2024 strategic report identifies the provision of clearing to several exchanges, including ICE Futures Europe, and reports cleared activity for combined Brent futures and options on an annual basis. These records establish the downstream role and actual clearing activity separately. They do not identify a matched monthly venue reporting scope or an individual transaction. The venue statement also describes independently managed data distribution and separate benchmark activities.

CPC 3.0 subclass 71551 includes the operation of commodity futures exchanges and the facilities they require. This PCR covers its narrower organized listed commodity futures operating route. Exclude brokerage and member-firm client order service (71522), downstream clearing and settlement (compare subclass 71523 for securities processing and clearing), market and participant regulation or surveillance (71552), separate options activity, independent data distribution and quotation services, benchmark administration, custody, and counterparties' trading and investment activity. Keep operational continuity of the venue distinct from conduct monitoring, even when the operator performs both. The physical production, transport or delivery of any underlying commodity is outside the venue service. Trade volumes, open interest, positions, prices and other financial quantities do not quantify physical resources.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.financial-market-operational-services |
| classification_refs | CPC 3.0 71551 Financial market operational services, narrower scope |
| covered_products | One completed and reconciled reporting month of actual venue operation for an independently identifiable listed commodity futures scope |
| excluded_products | Brokerage, client trading, options and inseparable mixed scopes, clearing and settlement, financial market regulation, data and benchmark products, custody and underlying commodity activity |
| representative_product | One recognized exchange operator's live provision of a listed commodity futures venue for a matched market scope and calendar reporting month |
| production_route | Establish attributable venue readiness → provide and maintain the facility for the active scoped period → reconcile the operator's completed monthly service record |
| market_state | Actual operation for an elapsed calendar reporting month, with documented product scope and completion evidence |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide listed commodity futures venue operations and close the matched monthly operating record |
| How much | One elapsed calendar reporting month for a single recognized operator, venue and declared, independently identifiable futures scope |
| How well | Match operator and venue authority, observed provision and activity, product-specific reported scope, known service interruptions and actual approved reconciliation. |
| How long or cycle | Declare calendar month, reporting time zone, actual service coverage and close date. Include attributable readiness, available service and close work. |
| reference_flow_link | reconciled_venue_operating_month |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Reconciled monthly listed commodity futures venue operation |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Recognized operator and venue boundary; scoped listed futures product series and coverage; authorized participant service role; calendar boundaries and time zone; actual activity evidence and report lineage; provision and interruption coverage; dated reporting close and reconciliation; operating sites and workload periods; separated adjacent services; actual resource and supplier coverage |

Use the native unit Item(s) with factor 1. Count the operator–venue–futures scope–month combination once. Versions correcting the same month share one output. The same service cannot count both a product-specific month and an overlapping bundled scope. Days, active accounts, reports, contracts and transactions can qualify or describe the scope. The output remains one month when the requirements are met. State month duration and the covered function and support scope before comparing inventories. Do not infer any session or uninterrupted service from aggregated statistics.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_month` | reconciled_venue_operating_month | Number of items | Item(s) | Count a matched completed and reconciled month once using cp_reconciled_month. A published statistic establishes activity only at its stated resolution. |
| `measure_electricity` | readiness_power, venue_operations_power, period_close_power | Energy | kWh | Sum metered or physically attributed electricity by actual sites, regions and periods. Convert 1 kWh to 3.6 MJ when linked data require it. Match included facility and supplier boundaries. |
| `measure_compute` | hosted_venue_compute | Allocated virtual processor capacity over time | vCPU·h | Sum documented, compatible allocated vCPU multiplied by elapsed hours by actual delivered resource class. Verify the provider's measured unit and scope. Do not convert compute-hours to electricity without matched physical evidence. |
| `measure_storage` | venue_reporting_storage | Occupied data volume over time | GB·h | Sum occupied decimal GB multiplied by hours for compatible storage segments. Confirm actual replication and distinguish occupied volume-time from capacity or transfer. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The operator has verified authority and a listed, independently identifiable commodity futures product scope, with evidence of live service in the declared month. |
| starting_condition_role | Operator authority and scope define eligibility. Include operator work attributable to preparing and maintaining the facility for the measured scope. |
| product_classification_scope | Actual operator-side listed commodity futures venue operation for one recognized venue, product scope and reconciled month |
| recursive_input_rule | Assign only the physical resources and procured services used for the scoped venue. Match operator and supplier activities and remove overlaps with distinct roles and products. |
| upstream_dataset_requirement | Verify supplied function, region, period, units and physical coverage. Establish included equipment, power, cooling, storage and connectivity before adding linked flows. |
| disclosure | Declare operator, venue and product scope, month and report version, actual service coverage, exclusions, close and correction dates, site coverage and resource gaps. Protect participant, infrastructure and supplier identifiers where required. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `sb_readiness` | venue_readiness | Include actual attributable work to maintain the facility and operational access for the declared service. Separate general market surveillance, member client service and adjacent business setup. Share readiness work that serves multiple periods when supported. | `unsd-cpc3-71551`, `ife-2024-operator`, `hmrc-rie-2024`, `ec-pef-2021` |
| `sb_venue` | live_venue_operations | Include making the scoped facility available to members, attributable continued service and producing operator-side operational records. Include attributable readiness loads while the service is furnished, including periods with no observed transactions when evidenced. Exclude brokerage, separately supplied market data, and post-trade processing and clearing. | `ife-2024-operator`, `ife-2024-monthly`, `ice-clear-europe-2024`, `ec-pef-2021` |
| `sb_close` | venue_period_reconciliation | Include operator work necessary to reconcile observed service and close the versioned report. Separate downstream clearing records and resources. Keep corrections linked to the original month. | `ife-2024-monthly`, `ice-clear-europe-2024`, `ec-pef-2021` |
| `sb_nonphysical` | all processes | Use operator activity statistics solely to establish occurrence, scope and comparability. Use distinct evidenced resource quantities and keep monetary records, transaction volumes and commodity quantities outside the physical inventory. | `ife-2024-operator`, `ife-2024-monthly`, `ec-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| venue_readiness | Venue operational readiness and scope maintenance | required | Include actually performed work to keep the designated service ready for this month and only its attributable share | Confirm active venue scope and prepare service facilities | Actual readiness records and matched service scope |
| live_venue_operations | Live facility provision and operational records | required | Include the actual covered month of availability and eligible operator work | Provide a facility for the declared futures market and record actual scoped operation | Matched monthly period, availability and activity evidence |
| venue_period_reconciliation | Operator month reconciliation and reporting close | required | Include operator verification and close of the elapsed month's applicable records | Reconcile the market scope and confirm the completed output | reconciled_venue_operating_month |

Model all documented material physical exchanges. Add separately measured cooling and building services, connectivity, equipment repair or retirement, consumables, travel and treatment when attributable. Identify energy already included in procured hosting and facility services before adding measurements. Distinguish operator-owned and procured activities even if a common parent provides them. Retain material omissions, unknown use and uncertain overlaps as coverage gaps.

### Process: Venue operational readiness and scope maintenance (`venue_readiness`)

#### Inputs

##### Product flows

###### Venue readiness electricity (`readiness_power`)

Include actual operator-site electricity attributable to preparing and maintaining the scoped facility.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum metered or physically attributed electricity for verified readiness work supporting the month.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_readiness_power`
- Sources: `ec-pef-2021`

### Process: Live facility provision and operational records (`live_venue_operations`)

#### Inputs

##### Product flows

###### Actual venue operations electricity (`venue_operations_power`)

Include confirmed operator-side delivery to equipment and operations supporting the observed service. Check the meter boundary against bundled facility and hosting inputs.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum verified in-scope electricity including evidenced attributable baseline load. Remove duplicate site, equipment and linked supplier coverage.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_venue_operations_power`
- Sources: `ec-pef-2021`

###### Hosted venue computing service (`hosted_venue_compute`)

Include separately supplied virtual computing resources for the scoped operator service only when the provider unit and boundary match.

- Selected flow: Hosted virtual processor allocation service
- Flow property / unit: Allocated virtual processor capacity over time / vCPU·h
- Amount rule: Sum verified vCPU allocation multiplied by the corresponding elapsed hours for each compatible delivered class. Separate provider services already included.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hosted_venue_compute`
- Sources: `ec-pef-2021`

###### Attributed venue server manufacture (`venue_server_manufacture`)

Include attributable manufacture of actual operator-controlled servers when hardware manufacture is outside included supplier coverage.

- Selected flow: Server
- Flow property / unit: Number of items / Item(s)
- Amount rule: Multiply each applicable device count by its eligible evidenced capacity-time divided by compatible positive lifetime capacity-time. Record separate operating power once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_venue_server_manufacture`
- Sources: `ec-pef-2021`

###### Hosted venue operation record storage (`venue_reporting_storage`)

Include storage actually attributable to operator service records outside included computing or facility service boundaries.

- Selected flow: Hosted object storage service
- Flow property / unit: Occupied data volume over time / GB·h
- Amount rule: Sum verified occupied volume-time by actual storage tier and region. Count the supplier's included replicated storage once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_venue_reporting_storage`
- Sources: `ec-pef-2021`

### Process: Operator month reconciliation and reporting close (`venue_period_reconciliation`)

#### Inputs

##### Product flows

###### Venue month reconciliation electricity (`period_close_power`)

Include verified electricity for actual operator-side period reconciliation and close.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum metered or physically attributed electricity and check earlier work and supplied service coverage.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_period_close_power`
- Sources: `ec-pef-2021`

###### Attributed venue reconciliation workstation (`period_close_workstation`)

Include the manufacturing share of an actual workstation used in the period close when outside linked supplier coverage.

- Selected flow: Desktop workstation
- Flow property / unit: Number of items / Item(s)
- Amount rule: Multiply device count by observed eligible active hours divided by documented positive lifetime active hours. Record electricity separately.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_period_close_workstation`
- Sources: `ec-pef-2021`

#### Outputs

##### Product flows

###### Reconciled listed commodity futures venue month (`reconciled_venue_operating_month`)

Record one month when actual operator service, the supported product scope and the approved period close agree.

- Selected flow: Reconciled monthly listed commodity futures venue operation
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_reconciled_month`
- Sources: `ife-2024-operator`, `ife-2024-monthly`, `hmrc-rie-2024`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `alloc_service_task` | Shared venue, adjacent services and periods | Subdivide actual work by venue, function and report period before sharing resources. Separate operations, market oversight, data distribution and clearing even where these activities use a common facility or group supplier. Attribute common readiness work only for the scope and periods it supported. | `ife-2024-operator`, `ice-clear-europe-2024`, `ec-pef-2021` |
| `alloc_physical_use` | Shared digital and facility resources | Use measured electricity or verified causal capacity-time, active device time or other compatible physical demand. Reconcile covered and other uses to the total. Allocate genuinely shared standby load by evidenced allocated capacity or metered activity-plus-baseline, including reserved capacity only when its role in providing the service is documented. Contract or order volume, financial value and simple asset counts cannot establish the physical share. | `ec-pef-2021` |
| `alloc_supplier_coverage` | Hosted services and owned inputs | Count linked supplier resources once. Where the supplier includes power, hardware, cooling or storage, model a separate flow only for a verified distinct physical exchange. If futures cannot be separated from other product resource use on this basis, retain the unresolved scope instead of apportioning by financial activity. | `ife-2024-operator`, `ife-2024-monthly`, `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_readiness_power | venue_readiness | readiness_power | Meter and readiness records | Site, supply, period, kWh, meter scope and covered function | Match actual readings or compatible physical shares to eligible work. Check shared scope and earlier accounting. | kWh | Each covered meter segment | Actual attributable readiness work | Actual operator readiness sites | per reference flow | Dated metering and matched work |
| cp_venue_operations_power | live_venue_operations | venue_operations_power | Meter and venue work records | Supplier, country or region, period, kWh, meter coverage and allocated operating use | Use compartmented readings or a measured causal share. Verify concurrent roles and reconcile supplier coverage before summing. | kWh | Each matched metered interval | Actual observed service provision and attributable standby | Actual venue operating and equipment sites | per reference flow | Meter readings and documented physical allocation |
| cp_hosted_venue_compute | live_venue_operations | hosted_venue_compute | Supplier metered resource records | Provider service class, region, documented allocated vCPU, elapsed hours and included physical exchanges | Match actual covered allocation segments to verified supply. Check included items and remove any separately recorded overlap. | vCPU·h | Each compatible metering segment | Actual scope-matched service use | Actual supply region | per reference flow | Supplier resource telemetry and scope evidence |
| cp_venue_server_manufacture | live_venue_operations | venue_server_manufacture | Asset and hardware service records | Asset reference, configuration, service boundary, scoped capacity-time and compatible lifetime use | Verify actual equipment and check manufacturing coverage. Match the eligible and lifetime measures and record the assumptions and excluded roles. | Item(s) | Each eligible active asset | Actual assigned use and evidenced lifetime boundary | Actual deployment region | per reference flow | Asset inventory, manufacturer scope and documented lifetime use |
| cp_venue_reporting_storage | live_venue_operations | venue_reporting_storage | Supplier occupied volume records | Scoped volume, storage tier, region, occupied decimal GB, duration and replication scope | Link eligible venue records to occupied volume-time. Reconcile supplier and bundled compute records. | GB·h | Each measured occupancy segment | Actual service accounting storage through declared cut-off | Actual hosting region | per reference flow | Storage telemetry and verified replication boundary |
| cp_period_close_power | venue_period_reconciliation | period_close_power | Meter and reconciliation work records | Site, meter scope, period, kWh, matched work and supplier limits | Link readings or use shares to eligible reconciliation work and remove duplicate coverage. | kWh | Each eligible metered segment | Actual reconciliation and close | Actual operator close sites | per reference flow | Dated readings and reconciled work records |
| cp_period_close_workstation | venue_period_reconciliation | period_close_workstation | Asset and device use records | Device reference, configuration, eligible hours, lifetime active hours and included manufacture | Verify actual charged scope and use. Compare device and supply coverage before allocation. | Item(s) | Each actual eligible workstation | Observed period-end work | Actual device site | per reference flow | Asset, active use and lifetime evidence |
| cp_reconciled_month | venue_period_reconciliation | reconciled_venue_operating_month | Venue authority, service evidence, monthly report and approved close | Operator, venue, product scope, dates and time zone, activity, availability, version, approved close and known gaps | Match the operator's monthly report and actual operation to the dated reconciled scope. Retain authorized references and aggregate service evidence without transaction details. | Item(s) | Once per qualifying month | Elapsed reported month through reconciled close | Actual operator service regions | per reference flow | Verified role and scope, scoped active provision and matching reconciled report |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_venue_month_count` | reconciled_venue_operating_month | Count the unique completed month if the operator, venue, futures scope, actual delivered operation and validated period close match. Revisions, private accounts, market reports and transactions do not add outputs. | cp_reconciled_month, matched scoped activity, scope and close records | Number of reconciled venue months in Item(s) | `ife-2024-operator`, `ife-2024-monthly` |
| `calc_resource_share` | Shared physical exchanges | Multiply the eligible shared measured total by recorded attributable use divided by the compatible positive total driver. For attributable hardware manufacturing apply compatible scoped use over evidenced lifetime service. Reconcile the allocated portions to the source total. | Measured or supplier-confirmed physical totals, compatible driver and documented life where used | Attributed quantity in exchange unit | `ec-pef-2021` |
| `calc_reference_inventory` | Inventory quantities | Sum compatible nonduplicated attributed amounts and divide by the verified positive count of reconciled months. For one qualifying month the denominator is 1 Item(s). Keep each inventory exchange unit as the numerator. | Reconciled amounts and verified completed month count | Physical quantities and linked service amounts per reference flow | `ec-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_role_scope | Operator and covered futures product | Verify the legal operating role and actually provided facility for the named venue and futures scope. Cross-check recognition against applicable historical records. Identify separate clearing, customer service, oversight and data functions. | Dated authority, scoped operator evidence and activity boundaries |
| dq_complete_period | Completion, corrections and actual activity | Match the month, declared time zone, scoped actual activity and final reconciled report by the same scope. Record interruptions and disclosure gaps using independent owned or supplier records where applicable. | Versioned activity report, operator close reference and availability evidence |
| dq_resources | Physical inventory | Match location, date, compatible physical units, attributed workload and included supplier components. Compare reconciled metering and supplier records for duplication or uncovered work. | Site or supplier records, covered equipment and reconciled evidence |
| dq_confidentiality | Reporting | Collect authorized references, aggregate physical data and scope evidence. Keep participant records, internal facility design and transaction specifics out of the study outputs. | Access-controlled references and eligible aggregate disclosures |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `val_venue_boundary` | Product scope | Require actual venue service under a verified operator and product scope. Distinguish listed futures from options and other products and keep brokerage, clearing, surveillance and data services separate. | `unsd-cpc3-71551`, `ife-2024-operator`, `ife-2024-monthly`, `ice-clear-europe-2024` |
| `val_month_close` | Reference quantity | Require matched operating scope, actual completed month, observed activity and dated reconciliation. Neither an annual group statistic nor a downstream clearing aggregate can substitute for the monthly evidence. | `ife-2024-operator`, `ife-2024-monthly`, `ice-clear-europe-2024` |
| `val_role_period` | Service reporting | Distinguish actual availability, documented interruptions and unverified coverage. Check nonoverlap within the venue, scope and month and keep corrections in the original report lineage. | `ife-2024-monthly`, `ec-pef-2021` |
| `val_physical` | Units and inventory | Require finite nonnegative quantities, compatible physical units, a verified positive month count and no duplicated resource coverage. Disclose material unresolved UUIDs, quantities and supplier limitations. | `ec-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Life-cycle inventory of one reconciled monthly listed commodity futures venue operation |
| downstream_use | Model the physical footprint of the verified operator service for the scoped month |
| allowed_use | Compare equivalent operator service scopes after matching duration, readiness and actual availability, functions, and inventory coverage |
| excluded_use | Trading or financial advice, order or operational implementation, resource estimates from market statistics, clearing, benchmark, custody and data products, and physical commodity delivery |
| required_metadata | Operator, venue and futures scope, dates and time zone, actual activity evidence, reconciliation and version, availability coverage, operating sites and supplier boundaries |
| required_quality_disclosure | Attribution drivers, shared loads, provider inclusion, corrected or incomplete reporting, actual availability and unresolved physical quantities or identities |
| update_trigger | Change in operator authority, venue scope, futures coverage, service period, availability, report revision, supplier or material resource coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-71551 | official_guidance | [UNSD CPC 3.0 explanatory notes, 30 June 2025, PDF p. 391 and subclasses 71522 and 71523](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=391) | Locates operating services and distinguishes regulation, brokerage and clearing. |
| ife-2024-operator | literature | [ICE Futures Europe statutory FY2024 report, Strategic Report, printed pp. 1–2, PDF pp. 4–5, and Directors' Report, printed p. 13, PDF p. 16](https://www.ice.com/publicdocs/Annual_Report_and_Financial_Statements_for_the_Year_Ended_31_December_2024.pdf#page=4) | Identifies the actual operator, member users, futures operation, annual combined futures and options evidence and separate downstream and data roles, and the stated UK group energy reporting boundary. |
| ife-2024-monthly | literature | [ICE Futures Europe historical volumes, 2024 section, September row, Futures → Brent](https://www.ice.com/historical-volumes-ifeu) | Confirms actual activity in the completed month in the published futures scope, distinguishing the separate options column. |
| hmrc-rie-2024 | official_guidance | [HMRC STSM123030, UK recognised investment exchanges as of 10 May 2024](https://www.gov.uk/hmrc-internal-manuals/stamp-taxes-shares-manual/stsm123030) | Independently corroborates historical recognition and identifies who recognizes investment exchanges. |
| ice-clear-europe-2024 | literature | [ICE Clear Europe Limited FY2024 statutory accounts, Strategic Report, printed pp. 1–2, PDF pp. 4–5](https://www.ice.com/publicdocs/clear_europe/ICE_Clear_Europe_Limited_Statutory_Accounts_2024_UK_GAAP.pdf#page=4) | Separately documents the clearing entity's role for several exchanges and combined annual cleared activity. |
| ec-pef-2021 | method_factor | [Commission Recommendation (EU) 2021/2279, Annex I, sections 3–4](https://eur-lex.europa.eu/eli/reco/2021/2279/oj) | Supports a defined functional unit, lifecycle boundary, inventory completeness and allocation based on physical relationships. |
