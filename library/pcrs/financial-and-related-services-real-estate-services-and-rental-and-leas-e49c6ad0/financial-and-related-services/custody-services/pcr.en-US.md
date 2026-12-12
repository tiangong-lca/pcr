---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.custody-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Institutional book-entry securities custody

## 1. Scope and Applicability

Apply this PCR to a third-party custodian providing continuous safekeeping and position accounting under an institutional client's instructions for an existing portfolio of book-entry securities held through a domestic central securities depository. One completed service includes the full calendar month's records, reconciliation of holdings against depository evidence, and delivery and recorded acceptance of the month-end statement. The custodian maintains identifiable client positions even where the depository holds client securities in an omnibus account. The Apollo Tactical Income Fund–U.S. Bank agreement illustrates this distinction, the custodian's instruction handling and reporting on request. This PCR selects contracts with a monthly statement and a verifiable acceptance condition [usbank-apollo-custody-2019, dtc-settlement-guide].

The custodian's validation and transmission of authorized delivery or receipt instructions, monitoring of status, and posting or reconciliation of resulting movements are in scope when needed to maintain the custody ledger. Market-wide matching, netting and final transfer on the settlement system are different services. Exclude portfolio decisions, brokerage, trustee or issuer administration, standalone audit confirmations, vault and safe-deposit work, physical certificates, separately provided cash management, and foreign subcustody. Keep the financial records needed to demonstrate custody without treating balances, securities positions or issuer activities as physical inputs [unsd-cpc3-2025, usbank-apollo-custody-2019, dtc-settlement-guide].

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.custody-services |
| classification_refs | Proposed narrower relation to CPC 3.0 71542 Custody services. The notes also cover other safekeeping, safe deposit, trustee/fiduciary/custody contracts and custody audit confirmations. Distinguish the trustee role in 71541, portfolio decisions in 71530 and computer-based clearing and settlement in 71523 [unsd-cpc3-2025]. |
| covered_products | Contracted third-party custody of an institutional portfolio of domestic book-entry securities for a full calendar month, including ongoing position accounting, reconciliation and an accepted electronic statement. |
| excluded_products | Physical securities or safe deposit, foreign subcustody, standalone confirmations, trustee and issuer functions, portfolio management, brokerage, market infrastructure clearing and settlement, and separately provided cash management. |
| representative_product | One accepted month-end custody service for one defined client securities account and its dedicated book-entry portfolio. |
| production_route | Maintain the client ledger under mandate, capture authorized movements and resulting status, reconcile to depository records, and issue an accepted statement. |
| market_state | Contracted monthly custody service completed and accepted. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Third-party safekeeping, position accounting, reconciliation and electronic month-end statement service for an institutional book-entry securities account. |
| How much | One accepted account-month for one stable client account and its defined portfolio. Count the account-month once across positions, transactions, linked cash records, statement pages, versions and depository subaccounts. |
| How well | Require an effective custody mandate, evidence of full-month ledger coverage and documented reconciliation, a traceable version of the delivered statement, and accepted status under the contract supported by a dated client acknowledgment or other documented contractual acceptance event. Open breaks may remain only if explicitly identified, tracked and permitted by the contract at acceptance. |
| How long or cycle | Full calendar month in the declared account time zone. Include linked month-end reconciliation, statement delivery and corrections through acceptance even when they occur after the month ends. Keep the service month and delivery or acceptance dates separate. |
| reference_flow_link | `accepted_account_month` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted institutional book-entry securities custody account-month service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Custodian and custody market; depository and client-account segregation arrangement; reporting currency where applicable; security classes and comparable position or activity bands; full month, time zone and statement acceptance evidence; settlement interface and any contracted depository activity included; exceptions and retained records; office sites, hosting regions and delivery mode; account cohort, workload and status counts. |

One item represents the accepted account-month defined above. For a Tiangong foreground data package using the verified count support, the formal unit is Item(s).

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| month_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Use cp_months to count unique accepted client account and service-month pairs. Retries, subledger splits, amended statements and omnibus registrations supply activity or control evidence and cannot increase the count. Do not prorate partial months into this reference. |
| energy_units | metered electricity | Energy | kWh | Retain metered energy by site and period. Where needed convert kWh to MJ by multiplying by 3.6. Keep IT-only kWh separate from facility-total kWh until the measurement and allocation boundaries have been reconciled. |
| hosting_units | purchased virtual compute and storage | Workload activity | vCPU-hour or GiB-hour as applicable | Preserve provider definitions, region, configuration and covered workload. For storage, sum average occupied GiB multiplied by the hours in each observed interval. Retain the supplier's decimal or binary size distinction and convert only with documented compatible definitions. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The in-scope client account is already under a documented custody mandate and its opening book-entry positions and any unresolved breaks carry into the declared calendar month. |
| starting_condition_role | Opening positions, mandate and carried breaks establish responsibility and evidence of the ledger opening. The financial assets and account balances are outside the physical inventory. |
| product_classification_scope | Instruction-based, domestic book-entry institutional safekeeping, recordkeeping, reconciliation and accepted monthly reporting by a third-party custodian. |
| recursive_input_rule | If the custodian purchases a defined depository safekeeping or records service necessary for the in-scope account, link its attributable unit process with service and resource coverage verified. Do not substitute a full custody account-month for that component or attach the depository's unrelated clearing and settlement activity. |
| upstream_dataset_requirement | Link energy supply and other observed materials, treatment, hardware life-cycle shares and externally supplied compute, storage, network or custody components using compatible units, regional and temporal scope and explicit coverage. |
| disclosure | State account and timing boundary, operating sites, hosted and depository portions, settlement interface split, retention and late work, materiality, and the basis and uncertainty of supplier estimates or exclusions. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| custody_work | Custodian services | Include maintaining opening and current positions, required controls and reconciliation against available depository records during the month, investigating and recording breaks, maintaining custody audit records, and issuing the approved statement. Include attributable retries, correction work and linked late activity. A month with no movements can still use safekeeping, storage and control resources. | usbank-apollo-custody-2019, dtc-settlement-guide |
| settlement_interface | Custodian and the depository or settlement system | Include actual custodian effort to check and route authorized instructions, receive status and reconcile or account for movements. Identify posting of income or linked cash movements only to the extent used in contracted custody records. The depository's custody and records activity may be a distinct purchased input. Exclude separately identifiable market clearing, netting and final transfer, issuer distribution and payment execution, and client or manager decision-making and independent verification. Where an external bundle cannot be separated, disclose the coverage gap and do not claim a complete in-scope supply model. | usbank-apollo-custody-2019, dtc-settlement-guide, unsd-cpc3-2025 |
| physical_resources | Custodian and contracted support | Include material office and IT operations, site electricity and any separate space-conditioning supply, cooling, operated and purchased compute and storage, network, backup and recovery capacity, ICT manufacture and end-of-life shares, and observed physical materials, wastes and on-site releases. Include measurable retention required by the mandate and trace attributable support after statement close. Disclose evidence for any cut-off, including materially relevant capital or facility infrastructure. | ec-pef-2021, itu-l1410-2024 |
| financial_records | Ledger, statement and service invoices | Treat holdings, settlement amounts, fees, market values, dividends, collateral and financial account balances as descriptors or evidence only. Use neither the value of assets nor estimated emissions attributable to ownership of those assets as a physical exchange, burden credit or allocation driver. | unsd-cpc3-2025, ec-pef-2021 |
| coverage_once | Inventory boundary | Record the resource owner, site, provider and covered activities for each direct and supplier record. Retain separately measured foreground resources and add only the supplier portions outside those records. Use either matched IT electricity plus an identified facility overhead or a facility-total share covering both. A supplier process including hardware, cooling, network or end-of-life displaces separate rows covering the same resources. | itu-l1410-2024, iso-pue-2026, ec-pef-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| maintain_ledger | Maintain custody ledger and records | required | Covered book-entry portfolio under mandate for the full month | Keep holdings identifiable, record confirmed movements and preserve auditable custody records | One client account and service month |
| reconcile_positions | Reconcile positions and investigate exceptions | required | Custody control run for the account | Match positions and movements to depository records and resolve or document exceptions | Same client account and service month |
| deliver_statement | Review and deliver statement | required | Output depends on the monthly statement and evidenced acceptance | Approve, transmit and retain the delivered statement and linked corrections | 1 accepted account-month |
| account_support | Office, ICT and contracted custody support | required | Include direct and attributable shared resources that serve the custody stages | Collect and attribute common resources and defined purchases once | per reference flow |

### Process: Maintain custody ledger and records (`maintain_ledger`)

Preserve links between opening positions, authorized instructions, depository status, postings and records for the same account. Track activity and support resources in `account_support`.

### Process: Reconcile positions and investigate exceptions (`reconcile_positions`)

Use the applicable depository records to check movements, daily activity where required by the operating arrangement, and month-end positions. Compare against the custodian's own ledger, retain the reconciliation outcome and follow up using exception identifiers.

### Process: Review and deliver statement (`deliver_statement`)

#### Outputs

##### Product flows

###### Accepted custody account-month (`accepted_account_month`)

Count the completed service only when the contract's monthly reporting and acceptance conditions are met.

- Selected flow: Accepted institutional book-entry securities custody account-month service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_months`
- Sources: `usbank-apollo-custody-2019`, `dtc-settlement-guide`

### Process: Office, ICT and contracted custody support (`account_support`)

#### Inputs

##### Product flows

###### Office electricity (`office_electricity`)

Record actual workplace consumption. Allocate direct device load and measured shared workplace loads to custody work.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Trace the attributable metered quantity for workstations and office support. Include electric space conditioning only in the applicable electricity total.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office`
- Sources: `ec-pef-2021`, `itu-l1410-2024`

###### Custodian-operated data-centre electricity (`datacentre_electricity`)

Use this row for custodian-operated facilities measured at medium-voltage grid delivery. Represent other actual sources or delivery voltages in their own exchanges.

- Selected flow: Medium-voltage grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Account-month share of facility electricity from a matching meter and time interval, including electrical overhead once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_datacentre`
- Sources: `iso-pue-2026`, `itu-l1410-2024`, `ec-pef-2021`

###### Custodian-operated server manufacture share (`server_hardware`)

Use the actual rack-server model or a justified equivalent. Link manufacture only here. Track electricity and end-of-life separately when these are outside the hardware dataset.

- Selected flow: Rack server
- Flow property / unit: Number of devices / item
- Amount rule: Attributable equipment service hours divided by the evidenced lifetime service hours for each server.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hardware`
- Sources: `itu-l1410-2024`, `ec-pef-2021`

###### Custodian workstation manufacture share (`workstation_hardware`)

Use for desktop computers with model and usage logs. Represent laptops or other actual equipment using their own model-specific exchanges.

- Selected flow: Desktop computer
- Flow property / unit: Number of devices / item
- Amount rule: Attributable operation hours divided by evidenced lifetime service hours for each desktop. Link manufacture only here.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hardware`
- Sources: `itu-l1410-2024`, `ec-pef-2021`

###### Purchased virtual machine compute (`hosted_compute`)

Use when externally hosted virtual machines perform custody workloads and their usage and supplier process boundary are verified.

- Selected flow: Regional virtual machine compute service
- Flow property / unit: Compute activity / vCPU-hour
- Amount rule: Provider-recorded compute hours weighted by configured virtual CPU count, matched to the specific machine class, region and coverage of the supplier unit process.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hosting`
- Sources: `itu-l1410-2024`, `ec-pef-2021`

###### Purchased hosted custody archive storage (`hosted_storage`)

Use for externally supplied block storage for the custody ledger or retained records where this activity is separate from the selected compute dataset. Distinguish any separately supplied storage technology as its own exchange.

- Selected flow: Hosted block storage service
- Flow property / unit: Capacity-time / GiB-hour
- Amount rule: Provider-recorded storage capacity over time, with replicas and backups counted according to how the matched supplier process defines its unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hosting`
- Sources: `itu-l1410-2024`, `ec-pef-2021`

###### Contracted depository records service (`purchased_safekeeping`)

Use only for a separately evidenced depository safekeeping component, with retained securities positions traceable to the client account, including its share of any omnibus arrangement.

- Selected flow: Depository book-entry safekeeping record maintenance service
- Flow property / unit: Position count-time / position-day
- Amount rule: Count distinct in-scope client ledger positions per day and use that activity only with a compatible supplier process for attributable record maintenance. A position-day is one ledger entry for a security for one day, irrespective of the number of securities units or their value.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_depository`
- Sources: `usbank-apollo-custody-2019`, `dtc-settlement-guide`, `ec-pef-2021`

###### Paper used for custody operations (`office_paper`)

Use when the operation demonstrably consumes this stock for internal custody work despite electronic delivery.

- Selected flow: Uncoated office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Measured paper mass or traced sheet count multiplied by verified mass per sheet.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper`
- Sources: `ec-pef-2021`

#### Outputs

##### Waste flows

###### Allocated rack-server disposal (`retired_server`)

Use the observed or documented expected retirement route, including any required data-bearing device handling. A compatible hardware life-cycle inventory that already covers retirement replaces this row for the same server.

- Selected flow: Discarded rack server
- Flow property / unit: Mass / kg
- Amount rule: Documented mass per retired server or representative equivalent multiplied by the same attributable lifetime-share basis as its hardware input. Link treatment for this mass once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hardware`
- Sources: `itu-l1410-2024`, `ec-pef-2021`

###### Discarded custody office paper (`waste_office_paper`)

Use when records show this paper enters a specific separate treatment route. Retained records are not counted as waste.

- Selected flow: Source-separated waste office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Measured discarded mass or accountable share of a measured collection batch, matched to the documented route.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper`
- Sources: `ec-pef-2021`


Add other material, observed activities as separate exchanges for the actual carrier, equipment, material, service, waste or elementary release. Examples include purchased district hot-water heat, measured gas use in a boiler, network transfer, separate cooling water consumption and an observed release of an identified refrigerant. Use actual meter, maintenance, purchase or treatment records. Keep direct elementary releases separate from those already in energy or treatment datasets. Reconcile paper purchases, stock held, delivered records and discarded paper where material. Record absence, quantified cut-offs and data gaps separately.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| direct_by_account | Dedicated resources | Assign logged or metered operations directly to the client account and origin month when traceable. Where several activities use the same host, meter, invoice or batch, subdivide flows first. A statement, copy, correction or ledger event is evidence for the same custody service. | usbank-apollo-custody-2019, ec-pef-2021 |
| shared_by_driver | Common office, IT and depository resources | Allocate variable compute by metered workload or power-weighted hardware activity with matched configurations, storage by capacity-time, network by appropriate transfer or capacity use, and shared occupied office space by occupied area-time where it reflects space demand. Separate fixed load, security, availability and standby or failover capacity when material. Allocate each to beneficiaries by evidenced reserved capacity, position-days where they explain ledger retention, or another justified physical driver. Include all users of the resource, including other service lines, in the matching divisor. Disclose and test proxies where measured causal allocation is unavailable. | ec-pef-2021, itu-l1410-2024, iso-pue-2026 |
| comparable_months | Service cohorts | Define comparable portfolios, custody arrangements, geography, coverage and workload bands before selecting outcomes. For the originating service months, count unique accepted full account-months and retain closed unsuccessful full account-months and their work in the same comparable stratum with zero output. Keep partial or out-of-scope months and open months as separate accounted quantities. Carry open work back to its origin month until it closes. Include ongoing idle-period controls and late corrections attributable to the same account-month. If a cohort has no accepted output, report activities and statuses without a per-unit result. | usbank-apollo-custody-2019, ec-pef-2021 |
| residuals_and_retention | Custodian support and upstream links | Reconcile each attributed resource with the original total, its other beneficiaries and any documented residual balance. Account for backup and retained records through identifiable source account-months and a disclosed observation cutoff, using attributable measured capacity-time or documented estimates for material required retention beyond that cutoff. Reconcile late realization with prior estimates before updating the original result. Use the same hardware share for manufacture and eventual retirement, and exclude any overlapping provider or retirement quantities. | itu-l1410-2024, ec-pef-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | Flow role | Record type | Raw fields | Collection method | Unit | Frequency | Temporal coverage | Site scope | Aggregation rule | Quality evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_months | deliver_statement | Accepted output and service cohort | Contract, custody ledger, depository records and signed or electronic approval | Pseudonymous account identifier, portfolio and service month, time zone, month coverage, depository and segregation route, service stratum, position or activity bands, linked instructions/status, reconciliation, break disposition, version and delivery, acceptance or closure status and date | Reconcile opening and closing positions, reconcile movements and posted adjustments to depository records, track the status of breaks and match the accepted statement to the same account-month. Deduplicate corrected versions. | item | Each account-month and revision or status event | Full month and linked late reconciliation, delivery and correction | All custody ledger, provider and reporting sites for the defined account | per reference flow | Mandate, complete ledger and month-end reconcile/delivery trail, accepted and unaccepted status totals |
| cp_office | account_support | Office electricity and shared office use | Bills, meter readings and occupancy or work logs | Site, meter, coverage, time, equipment use, occupancy or area-time and shared totals | Match bills or submeters to the workplace boundary. Assign directly measured loads and reconcile the shared portions against the full measured load. | kWh | Each meter or billing interval | Intervals covering work for the service month and identified late work | Actual workplaces and energy regions | per reference flow | Meter reconciliation, recorded usage and driver coverage |
| cp_datacentre | account_support | Operated facility electricity | Facility and IT meter records and custody workload logs | Site, delivery voltage, energy carriers and meter identifiers, periods, IT and facility consumption, shared service populations, matched compute, capacity and storage metrics | Reconcile IT and facility boundaries, actual energy supply and infrastructure overhead, including custody-attributable recovery and standby. Match measured IT and facility totals to the same interval before using any ratio. | kWh | Each metering interval | Operating and retention intervals attributable to the cohort | Actual primary and backup ICT sites and energy supply regions | per reference flow | Meters or supplier receipts, allocation reconciliation and explicit facility overhead coverage |
| cp_hardware | account_support | Manufacture and hardware retirement | Asset, operating hour and retirement records | Model, inventory identifier, utilization, accountable use shares, estimated or observed lifetime service hours, mass, custody of discarded hardware, destination and linked dataset coverage | Match device model and workload data, document the basis of lifetime and retirement mass and treatment, allocate consistent shares, and reconcile overlap with any supplier dataset. | item or kg by exchange | Each logged interval, acquisition or retirement event | Service use plus the evidenced hardware lifetime and retirement route | Workplaces, equipment sites and retirement processor | per reference flow | Asset records, lifetime and allocation sensitivity, model-specific mass and evidence of waste route |
| cp_hosting | account_support | External compute and storage | Provider usage export and supplier unit-process specification | Custody workload tag and interval, machine type and configured vCPUs, provisioned hours, storage capacity and duration under the supplier's definition, replicas and backup, provider geography and coverage of hardware, energy, cooling and network | Reconcile usage and contract to the provider region and equivalent dataset. Account for retention, reserved recovery services and separately metered support. Record infrastructure included in each purchased service. | vCPU-hour or GiB-hour by exchange | Each provider usage interval | Service month, linked late work and required retention window | Actual provider region and applicable recovery sites | per reference flow | Dated usage record, workload and region match and supplier coverage map |
| cp_depository | account_support | Purchased depository records | Contract or invoice scope, position history and supplier physical activity data | Provider and site, distinct task, supplier coverage, pseudonymous position-day records and client or omnibus shares, data and allocation basis | Segregate depository book-entry safekeeping and records services from settlement-system activity. Verify provider activity and profile by matched scope and measurable use. | position-day for the stated row | Each position day and supplier reporting interval | Full service month and attributable required retention or late correction | Depository operating geography and custodian interface | per reference flow | Task-level provider evidence or justified boundary-matched proxy, position roll-up and no duplicate account attribution |
| cp_paper | account_support | Office paper and separated paper waste | Paper usage, stock and waste collection records | Paper type, sheet counts or weights, mass per sheet, period, opening and closing stock, delivered or retained quantities, collection route, measured mass and attribution basis | Use matched paper specifications or weighing to convert sheet counts. Obtain recorded discarded mass or a reconciled share of a measured collection batch, maintaining separate identified destinations. | kg | Each measured use or waste collection interval | Service month and linked applicable late work | Relevant office and waste handling sites | per reference flow | Stock or usage evidence, weight records and treatment destination |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_month | all inventory rows | For each non-reference exchange, sum dedicated and allocated quantities for accepted and closed unsuccessful full account-months from the same originating months and comparable stratum. Divide by the strictly positive count of unique accepted full account-months. Express the reference output as one item. Keep open activity attached to the originating account-month and account separately for partial and out-of-scope months. | cp_months, cohort status ledger and attributed resource quantities from linked protocols | Exchange-specific unit per reference flow | ec-pef-2021, usbank-apollo-custody-2019 |
| attribute_shared | office_electricity, datacentre_electricity, hosted_compute, hosted_storage, purchased_safekeeping, office_paper, waste_office_paper | For each shared resource and matching site and interval, subtract separately measured dedicated use from the measured total when it is included. Multiply the remaining shared quantity by the account's measured driver divided by the total driver for all users of that shared quantity. Add the dedicated share once and reconcile to the original total. Treat unavailable or non-positive driver totals as an unresolved allocation unless there is evidence of no use. | Metered or supplied resource total, independently measured quantities, driver logs and site/time boundaries | Attributed activity by account-month before normalization | ec-pef-2021, itu-l1410-2024 |
| facility_electricity | datacentre_electricity | If using compatible separate IT and facility meters, include the measured facility electric overhead once. For an electricity-only facility with a matching measured power usage effectiveness ratio and compatible IT workload, multiply the attributed IT electricity by that ratio in place of adding overhead. A ratio mixing non-electric carriers cannot be converted into electricity by multiplication. | cp_datacentre, IT-only and total facility electricity and matched period, metered overhead or compatible ratio | Attributed data-centre electricity before normalization | iso-pue-2026, itu-l1410-2024 |
| hardware_share | server_hardware, workstation_hardware, retired_server | For each device, divide attributable service hours by evidenced lifetime service hours. Sum shares for equivalent device profiles. Where separately linking retirement, multiply that device's share by its documented representative mass and use its evidenced retirement route once. | cp_hardware, attributed device service hours, lifetime service hours and retirement mass and route | Device manufacture shares and separately linked waste mass before normalization | itu-l1410-2024, ec-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_custody_records | Reference and controls | Demonstrate full-month safekeeping, ledger continuity and traceable reconciled holdings. Retain evidence of permitted open breaks, version changes, accepted handover and any excluded partial months. | Pseudonymous account-month ledger, evidence identifiers and cohort balance |
| quality_physical_records | Activity and supplier data | Prefer primary local or supplier activity data. Test material shared drivers and equipment lifetime, and justify proxies by carrier, technology, region, time and equivalent coverage. Do not substitute fees, statement count on its own, untested service-wide ratios or assumed typical monthly values for physical activity. | Output-normalized activity data, measurement and proxy documentation, sensitivity and gap assessment |
| quality_coverage | Shared resources, settlement interface and retention | Use a coverage ledger to match each measured pool to direct, attributed, outside-cohort and residual quantities. Explain gaps, late retention, split of custodian and depository tasks, and any third-party process boundary overlap before claiming completeness. | Meter reconciliation, supplier boundary evidence, time and service attribution and exception record |
| quality_disclosure | Evidence privacy | Share only authorized redacted record references or aggregate activity. Keep security positions, account identifiers and financial values with the authorized evidence holder. | Redacted evidence index and traceable local records |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| verify_scope | Reference flow | Check an effective custody mandate, qualifying book-entry holdings, complete service-month coverage, identifiable positions, reconciled ledger and dated statement acceptance under the contract. Flag unresolved breaks without permitted status or follow-up tracking. A transaction or statement number alone is insufficient. | unsd-cpc3-2025, usbank-apollo-custody-2019, dtc-settlement-guide |
| verify_count | Account-month cohort and inventory | Verify distinct accepted account-month keys, positive output count, common stratum and time basis, and a matched numerator for each exchange. Account for unsuccessful and partial months, late or open work, and duplicates across statements and omnibus and client ledgers. | ec-pef-2021, usbank-apollo-custody-2019 |
| verify_ownership | Settlement interface and contracted work | Confirm inclusion is limited to the custodian's custody execution and recordkeeping and the evidenced attributable depository safekeeping component. Verify the boundary against separate clearing and final settlement, investment decisions, trustee functions, issuance and standalone confirmations. Keep values and cash or security balances out of the exchanges. | unsd-cpc3-2025, usbank-apollo-custody-2019, dtc-settlement-guide |
| verify_physical | Inventory and upstream links | Check actual physical activity records, allocation reconciliation, IT and facility electricity coverage, measured or modelled retention, and device and waste treatment coverage. A material unknown or duplicated supplier component requires resolution or an explicitly incomplete result. | ec-pef-2021, itu-l1410-2024, iso-pue-2026 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Custody service input per accepted institutional book-entry account-month for a compatible market and service arrangement. |
| allowed_use | Match custody mandate, market and depository scope, portfolio type, position and workload strata, time basis, statement acceptance rules and supplier coverage. Retain attribution and gap disclosures. |
| excluded_use | Physical safekeeping or audit-confirmation benchmark, class-wide custody average, clearing or settlement system inventory, value-based asset footprint, or financing or portfolio emissions proxy. |
| required_metadata | Account-month basis, regions and depository arrangement, included service components, portfolio and workload strata, acceptance method, retention, sites and provider scope. |
| required_quality_disclosure | Data coverage, share of direct and modelled quantities, driver and period reconciliation, zero-output, open and partial records, outside-scope tasks, residuals, sensitivity and material gaps. |
| update_trigger | Changes to mandate or control frequency, portfolio composition, account arrangement, statement acceptance, hosting or depository scope, retention policy, location or resource intensity. |

## 11. Data Sources

| source_id | type | reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), pp. 389–391, subclasses 71523, 71530, 71541, 71542 and 71559 | Scope of instructed safekeeping and accounting and differences from portfolio decisions, trustee functions, processing and clearing, and market administration. The account-month is this PCR's functional unit. |
| usbank-apollo-custody-2019 | handbook | [Apollo Tactical Income Fund Inc.–U.S. Bank National Association Custody Agreement, 1 March 2019, Exhibit 9(a)](https://www.sec.gov/Archives/edgar/data/1526697/000119312521162249/d179951dex999a.htm), §§3.1–3.4, 3.6, 3.8, 4(a) and 5 | Primary agreement for segregated client books, authorized handling, monthly account and custody reporting when requested, and identification of client holdings within the depository system. The PCR adds its own acceptance test and does not import case-specific bundled services. |
| dtc-settlement-guide | handbook | [The Depository Trust Company, Settlement Service Guide, 10 June 2026](https://files.dtcc.com/download/assets/Settlement.pdf/c83a99be369a11f093d0c204a2f8334f), About Settlement, p. 9 | Primary operating evidence for the participant's activity/position reconciliation and discrepancy reporting and for DTC's distinct role in participant settlement. It provides no custody resource quantities. |
| ec-pef-2021 | official_guidance | [Commission Recommendation (EU) 2021/2279, consolidated Annex I](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng), §§3.2 and 4.2–4.6 | Basis for defined service output, system boundary, data quality, and subdivision before physically justified allocation. Account-month workload drivers and cohort rules are this PCR's application. |
| itu-l1410-2024 | standard | [Recommendation ITU-T L.1410 (11/2024)](https://www.itu.int/rec/T-REC-L.1410-202411-I/en), §§7.1, 7.2.3, 7.3.3 and Annex K | ICT equipment, networks, service boundaries, end-of-life and working environment guidance. It does not supply default custody workload data. |
| iso-pue-2026 | standard | [ISO/IEC 30134-2:2026 Power usage effectiveness (PUE)](https://www.iso.org/standard/30134-2) | Definition and measurement boundary of facility and IT energy. Use a matched electricity-only boundary for the PCR's conditional electricity calculation. |
